#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""montar-aviso-semanal.py — el aviso semanal de inversiones, desde el fichero de la semana.

Es el tercer tipo de correo de la casa (email-marketing §5S, diseño del 26/11/2026): las inversiones
industriales que han salido esa semana, antes de que lleguen al Radar del mes. Lo firma Iker, lleva a
Kaixito pequeño y no pide reunión en el cuerpo: pide que respondan «quiero esta».

El fichero de la semana (`newsletter/semanas/AAAA-Wnn.md`) tiene la misma tabla que la edición del Radar
y este frontmatter: region, mes (el del lunes), semana (AAAA-Wnn), desde y hasta (AAAA-MM-DD).

  1. descarta las filas sin enlace en la fuente o con la fecha fuera de la semana (y lo dice por stderr)
  2. elige de 5 a 8: las de más importe según su fuente y, si empatan, las más recientes
  3. monta el HTML: entrada, las elegidas con su fuente, botón al Excel, la línea de «quiero esta»,
     el puente a Neety, la firma y el GIF
  Con menos de 5 inversiones válidas no monta nada y sale con error: esa semana no se rellena.

Todo enlace lleva utm_source=brevo, utm_medium=email, utm_campaign=inversiones-<semana> y su utm_content.

Uso:
  python3 scripts/montar-aviso-semanal.py <semana.md> --excel <url> --gif <url> --alt "..." [--pie] > correo.html
  Imprime por stderr el asunto A y B, la preview y las filas descartadas.

Lo que cambia cada semana (02/12/2026, el mes se planifica como un conjunto: email-marketing §5S-MES):
  --consejo "…" --consejo-url <url>   el bloque «qué hacer con ellas»: 2-3 líneas y un enlace (utm_content=consejo)
  --pd "…"                            una PD tras la firma (la felicitación de Navidad o de Año Nuevo)
  --asunto-b "…"                      sustituye al asunto B del script (el A, el de las inversiones, no cambia)
"""
import argparse, datetime, html as H, importlib.util, os, sys

_s = importlib.util.spec_from_file_location(
    'radar_correo', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'montar-radar-correo.py'))
rc = importlib.util.module_from_spec(_s)
_s.loader.exec_module(rc)

N_MIN, N_MAX = 5, 8
LINEA_FIJA = '¿Te interesa alguna? Respóndeme «quiero esta» y te digo a quién escribir dentro.'
PUENTE = ('Estas las juntamos a mano cada semana con fuentes públicas. Con Neety ves cada día qué empresas '
          'encajan con lo que vendes y a quién escribir dentro, y también cuándo se mueven.')


def _fecha(s):
    try:
        return datetime.date.fromisoformat(s.strip())
    except ValueError:
        return None


def filas_validas(fm, filas):
    """(válidas, descartadas). Válida = enlace en la fuente y fecha entre `desde` y `hasta`."""
    desde, hasta = _fecha(fm['desde']), _fecha(fm['hasta'])
    validas, descartadas = [], []
    for f in filas:
        d = _fecha(f['fecha'])
        if not f['url']:
            descartadas.append(dict(f, motivo='sin fuente'))
        elif d is None or not (desde <= d <= hasta):
            descartadas.append(dict(f, motivo='fecha fuera de la semana'))
        else:
            validas.append(f)
    return validas, descartadas


# Sin importe, va antes lo que ya está decidido que lo que está en trámite (revisión final, W48).
PRIORIDAD_SENAL = [('planta nueva', 0), ('ampliación de planta', 0), ('línea nueva', 0),
                   ('inversión productiva', 0), ('ayuda', 1), ('tramitación', 2)]
MAX_POR_SECTOR = 2


def _prioridad(senal):
    s = senal.lower()
    return next((p for clave, p in PRIORIDAD_SENAL if s.startswith(clave)), 1)


def elegir(validas, n_min=N_MIN, n_max=N_MAX):
    """De 5 a 8: por importe, luego por tipo de señal y fecha, con un tope de 2 por sector.
    Si el tope deja menos de n_min, se rellena con las siguientes aunque repitan sector."""
    if len(validas) < n_min:
        raise SystemExit(f'menos de {n_min} inversiones válidas ({len(validas)}): esta semana no hay aviso')
    orden = sorted(validas, key=lambda f: (-rc.importe(f['senal']), _prioridad(f['senal']),
                                           -_fecha(f['fecha']).toordinal()))
    elegidas, por_sector = [], {}
    for f in orden:
        if len(elegidas) == n_max:
            break
        if por_sector.get(f['sector'], 0) < MAX_POR_SECTOR:
            elegidas.append(f)
            por_sector[f['sector']] = por_sector.get(f['sector'], 0) + 1
    for f in orden:
        if len(elegidas) >= n_min:
            break
        if f not in elegidas:
            elegidas.append(f)
    return elegidas


def _corto(empresa):
    return empresa.split(' (')[0].split(',')[0]


def asuntos(fm, validas, elegidas):
    # El asunto no lleva cifra: rc.importe() coge la mayor de la señal, y «arranca con 20 M€ y aspira
    # a 70 M€» salía como «invierte 70 M€» (ensayo W48). El importe va en la tarjeta, con su contexto.
    top = elegidas[0]
    # «la semana pasada»: sale el martes y cuenta la semana anterior. Y el B no afirma que invierte:
    # muchas filas son tramitaciones, no inversiones decididas (revisión final).
    a = f'{len(validas)} industriales que invirtieron la semana pasada'
    b = f'qué va a comprar {_corto(top["empresa"])} en {rc.provincia(top["ubicacion"])}'
    preview = f'{len(validas)} inversiones con su fuente, antes de que salgan en el Radar del mes.'
    return a, b, preview


def _tarjeta(f, campana, i):
    url = H.escape(rc.utm(f['url'], campana, f'fuente-{i}'))
    senal = f['senal'].split(' — ')
    return (f'<tr><td style="padding:8px 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" '
            f'style="background:{rc.SURF};border-radius:12px;"><tr><td style="padding:16px 20px;">'
            f'<p style="margin:0;font-size:17px;font-weight:bold;color:{rc.PLUM};">{H.escape(f["empresa"])}</p>'
            f'<p style="margin:4px 0 10px;font-size:13px;color:{rc.SUAVE};">{H.escape(f["ubicacion"])} · {H.escape(f["sector"])}</p>'
            f'<p style="margin:0 0 8px;font-size:15px;line-height:1.5;"><strong>{H.escape(senal[0])}</strong>'
            + (f' — {H.escape(" — ".join(senal[1:]))}' if len(senal) > 1 else '') + '</p>'
            f'<p style="margin:0 0 8px;font-size:15px;line-height:1.5;"><strong>Qué puede necesitar:</strong> {H.escape(f["necesita"])}</p>'
            f'<p style="margin:0;font-size:13px;"><a href="{url}" style="color:{rc.NARANJA};">Fuente: {H.escape(f["fuente"])}</a></p>'
            '</td></tr></table></td></tr>')


def html(fm, validas, elegidas, excel, gif, alt, pie=False, consejo=None, consejo_url=None, pd=None, personalizado=False, estreno=False):
    campana = f'inversiones-{fm["semana"]}'
    _a, _b, preview = asuntos(fm, validas, elegidas)
    p = [f'<div style="display:none;max-height:0;overflow:hidden;">{H.escape(preview)}{"&zwnj;&nbsp;" * 60}</div>',
         f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:{rc.SURF};">'
         '<tr><td align="center" style="padding:24px 12px;">'
         '<table role="presentation" width="600" cellpadding="0" cellspacing="0" '
         'style="width:100%;max-width:600px;background:#FFFFFF;border-radius:16px;overflow:hidden;'
         f'font-family:Arial,Helvetica,sans-serif;color:{rc.TEXTO};">',
         ]
    general = [f'<tr><td style="padding:32px 32px 8px;font-size:16px;line-height:1.6;">'
               f'<p style="margin:0 0 12px;">Estas son las inversiones industriales que salieron la semana pasada en España, '
               f'antes de que lleguen al Radar del mes.</p>'
               f'<p style="margin:0;">Cada una con lo que puede necesitar comprar y su fuente.</p></td></tr>']
    general += [_tarjeta(f, campana, i) for i, f in enumerate(elegidas, start=1)]
    if personalizado and not pie:
        # «Mis señales» (10/12/2026): el bloque de cada persona lo escribe personalizar-aviso.py en sus
        # atributos de Brevo. Sin RADAR_N (control, «todas», sin filtro o menos de 3) va el general.
        mis = H.escape(rc.utm('https://neety.com/mis-senales', campana, 'mis-senales'))
        # La cabecera con su empresa y la frase de entrada van dentro de RADAR_SEMANA (personalizar-aviso.py).
        p.append('{% if contact.RADAR_N %}')
        if estreno:
            # La primera semana filtrada lo explica una vez (un correo por persona y semana: va aquí, no aparte).
            p.append(f'<tr><td style="padding:24px 32px 0;"><table role="presentation" width="100%" cellpadding="0" '
                     f'cellspacing="0" style="border-left:3px solid {rc.NARANJA};"><tr><td style="padding:4px 0 4px 16px;'
                     'font-size:15px;line-height:1.6;"><p style="margin:0;">Desde esta semana te mandamos solo las que '
                     'encajan con lo que vendéis: hemos leído la web de tu empresa para elegirlas, y en cada una te '
                     'decimos por qué encaja y qué le podéis ofrecer. Si prefieres verlas '
                     f'todas o afinar el filtro, <a href="{mis}&amp;t={{{{ contact.RADAR_TOKEN }}}}" '
                     f'style="color:{rc.NARANJA};">lo cambias aquí</a> en un minuto.</p></td></tr></table></td></tr>')
        p.append('{{ contact.RADAR_SEMANA | safe }}')
        p.append(f'<tr><td style="padding:8px 32px 0;font-size:13px;line-height:1.5;color:{rc.SUAVE};">'
                 'Te las elegimos según lo que vendéis: {{ contact.RADAR_FILTRO }}. '
                 f'<a href="{mis}&amp;t={{{{ contact.RADAR_TOKEN }}}}" style="color:{rc.NARANJA};">Cambiar mis señales</a>'
                 '</td></tr>')
        p.append('{% else %}')
        if estreno:
            # Quien aún no tiene las suyas (sin filtro, o el motor no le encontró ninguna) recibe la invitación
            # arriba y bien visible la semana del estreno. El grupo de control no lleva token: no se le invita.
            p.append('{% if contact.RADAR_TOKEN %}'
                     f'<tr><td style="padding:24px 32px 0;"><table role="presentation" width="100%" cellpadding="0" '
                     f'cellspacing="0" style="background:#FFF1E8;border-radius:12px;"><tr><td style="padding:16px 20px;'
                     'font-size:15px;line-height:1.6;"><p style="margin:0 0 6px;font-weight:bold;color:'
                     f'{rc.PLUM};">Novedad: ahora te las podemos elegir</p><p style="margin:0 0 12px;">Dinos para qué '
                     'empresa vendes y cada martes te mandamos solo las inversiones que os encajan, con por qué encaja '
                     'cada una y qué le podéis ofrecer. Se hace en un minuto.</p>'
                     f'{rc.boton("Personalizar mis señales", "MIS_URL")}'
                     '</td></tr></table></td></tr>{% endif %}'
                     .replace('MIS_URL', f'{mis}&amp;t={{{{ contact.RADAR_TOKEN }}}}'))
        p += general
        if not estreno:
            p.append('{% if contact.RADAR_TOKEN %}'
                     f'<tr><td style="padding:8px 32px 0;font-size:13px;line-height:1.5;color:{rc.SUAVE};">'
                     '¿Prefieres solo las que encajan con lo que vendéis? '
                     f'<a href="{mis}&amp;t={{{{ contact.RADAR_TOKEN }}}}" style="color:{rc.NARANJA};">Elige tus señales</a>'
                     '</td></tr>{% endif %}')
        p.append('{% endif %}')
    else:
        p += general
    # La acción del correo (10/12/2026, medido en PostHog): de quien llega desde los correos, lo que acaba
    # en una petición es «Pide tu listado» (3 enviados en noviembre-diciembre); «quiero esta» lleva 0
    # respuestas. Va justo después de las inversiones, como botón principal, y el Excel pasa a secundario.
    # Igual en las dos ramas: entre personalizado y control solo cambian las inversiones.
    listado = rc.utm('https://neety.com/pide-tu-listado', campana, 'listado')
    p.append(f'<tr><td style="padding:24px 32px 0;"><table role="presentation" width="100%" cellpadding="0" '
             f'cellspacing="0" style="background:{rc.SURF};border-radius:12px;"><tr><td style="padding:20px;'
             'font-size:16px;line-height:1.6;">'
             f'<p style="margin:0 0 6px;font-weight:bold;color:{rc.PLUM};">¿A quién escribes en estas empresas?</p>'
             '<p style="margin:0 0 14px;">Pídenos tu listado y te pasamos la persona que decide en 20 empresas '
             'como estas, gratis. O respóndeme «quiero esta» con la que te interese.</p>'
             f'{rc.boton("Pide tu listado", listado)}</td></tr></table></td></tr>')
    p.append(f'<tr><td align="center" style="padding:20px 32px 8px;">'
             f'{rc.boton("Descargar el Excel", rc.utm(excel, campana, "excel"), relleno=False)}'
             f'<p style="margin:10px 0 0;font-size:13px;color:{rc.SUAVE};">Las {len(validas)} de la semana, '
             f'para filtrar por lo que vendes.</p></td></tr>')
    if consejo:
        # El bloque «qué hacer con ellas» (§5S, 30/11): un consejo o recurso de ventas, con un enlace como mucho.
        enlace = (f' <a href="{H.escape(rc.utm(consejo_url, campana, "consejo"))}" style="color:{rc.NARANJA};">'
                  f'neety.com</a>') if consejo_url else ''
        p.append(f'<tr><td style="padding:24px 32px 0;"><table role="presentation" width="100%" cellpadding="0" '
                 f'cellspacing="0" style="border-left:3px solid {rc.NARANJA};"><tr><td style="padding:4px 0 4px 16px;'
                 f'font-size:16px;line-height:1.6;"><p style="margin:0 0 4px;font-size:13px;font-weight:bold;'
                 f'color:{rc.SUAVE};text-transform:uppercase;letter-spacing:.04em;">Qué hacer con ellas</p>'
                 f'<p style="margin:0;">{H.escape(consejo)}{enlace}</p></td></tr></table></td></tr>')
    p.append(f'<tr><td style="padding:24px 32px 8px;font-size:16px;line-height:1.6;">'
             f'<p style="margin:0 0 16px;">{H.escape(PUENTE)}</p>'
             '</td></tr>')
    # Estilo C (27/11/2026): Kaixito pequeño y redondo junto a la firma, nunca grande en el cuerpo.
    p.append(f'<tr><td style="padding:0 32px 28px;"><table role="presentation" cellpadding="0" cellspacing="0"><tr>'
             f'<td style="padding-right:12px;vertical-align:middle;"><img src="{H.escape(gif)}" alt="{H.escape(alt)}" '
             'width="56" height="56" style="display:block;width:56px;height:56px;border-radius:50%;border:0;"></td>'
             f'<td style="font-size:14px;line-height:1.4;vertical-align:middle;">Iker Galarza<br>'
             f'<span style="color:{rc.SUAVE};">Cofundador de Neety</span></td></tr></table></td></tr>')
    if pd:
        p.append(f'<tr><td style="padding:0 32px 24px;font-size:16px;line-height:1.6;"><p style="margin:0;">{H.escape(pd)}</p></td></tr>')
    if pie:
        p.append(f'<tr><td style="padding:16px 32px 24px;font-size:12px;color:{rc.SUAVE};text-align:center;">{rc.PIE}</td></tr>')
    p.append('</table></td></tr></table>')
    return '\n'.join(p)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('semana')
    ap.add_argument('--excel', required=True, help='URL de la página del Excel de la semana en neety.com/para-ti/')
    ap.add_argument('--gif', required=True, help='URL pública del GIF de Kaixito')
    ap.add_argument('--alt', required=True, help='Texto alternativo del GIF')
    ap.add_argument('--pie', action='store_true', help='Añade el pie de Brevo, para la preview')
    ap.add_argument('--consejo', help='El bloque «qué hacer con ellas»: 2-3 líneas ligadas a las inversiones de la semana')
    ap.add_argument('--consejo-url', help='Su enlace, uno como mucho (neety.com/academia o neety.com/para-ti)')
    ap.add_argument('--pd', help='PD tras la firma: la felicitación de Navidad o de Año Nuevo')
    ap.add_argument('--asunto-b', help='Asunto B en lugar del que propone el script')
    ap.add_argument('--personalizado', action='store_true',
                    help='«Mis señales»: el bloque de cada persona desde sus atributos de Brevo (solo sin --pie)')
    ap.add_argument('--estreno', action='store_true',
                    help='Primera semana de «Mis señales»: explica el filtro y enlaza a cambiarlo')
    ap.add_argument('--min', type=int, default=N_MIN,
                    help='Mínimo de inversiones para que salga (5). Solo lo baja Iker, en su revisión')
    a = ap.parse_args()

    fm, _t, filas = rc.leer(a.semana)
    for k in ('region', 'mes', 'semana', 'desde', 'hasta'):
        if k not in fm:
            sys.exit(f'Al fichero de la semana le falta «{k}» en el frontmatter')
    validas, descartadas = filas_validas(fm, filas)
    for d in descartadas:
        print(f'DESCARTADA: {d["empresa"]} · {d["motivo"]}', file=sys.stderr)
    elegidas = elegir(validas, n_min=a.min)
    a_, b_, preview = asuntos(fm, validas, elegidas)
    if a.asunto_b:
        b_ = a.asunto_b
    print(f'ASUNTO A: {a_}\nASUNTO B: {b_}\nPREVIEW: {preview}', file=sys.stderr)
    if a.personalizado and not a.pie:
        # En Brevo, cada asunto lleva delante el de la persona (RADAR_ASUNTO, lo escribe personalizar-aviso.py):
        # quien recibe las suyas ve «5 inversiones de la semana que encajan con Betsaide»; el resto, el general.
        print('ASUNTO A (Brevo): {{ contact.RADAR_ASUNTO | default : "%s" }}' % a_.replace('"', "'"), file=sys.stderr)
        print('ASUNTO B (Brevo): {{ contact.RADAR_ASUNTO | default : "%s" }}' % b_.replace('"', "'"), file=sys.stderr)
    sys.stdout.write(html(fm, validas, elegidas, a.excel, a.gif, a.alt, a.pie, a.consejo, a.consejo_url, a.pd, a.personalizado, a.estreno))


if __name__ == '__main__':
    main()
