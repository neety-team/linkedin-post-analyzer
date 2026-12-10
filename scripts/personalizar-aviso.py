#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""personalizar-aviso.py — «Mis señales» (10/12/2026): el bloque de inversiones de cada suscriptor.

Corre en el paso 4b de rutinas/newsletter.md, después de escribir `newsletter/semanas/AAAA-Wnn.md` y
antes de crear la campaña. El correo de Brevo lleva:

  {% if contact.RADAR_N %} …tus N de la semana: {{ contact.RADAR_SEMANA | safe }}…
  {% else %} …las 5-8 generales de siempre… {% endif %}

(comprobado el 10/12 en la vista previa de Brevo: con `| safe` pinta el HTML del atributo y el
condicional funciona). Este script rellena esos atributos:

  1. sube las filas de la semana a neety.com (POST /api/radar/semana), para que el motor las vea
  2. lee los filtros de todos (GET /api/radar/perfiles) y la audiencia del aviso en Brevo
     (listas 15, 16 y 19 sin la 24; sin la lista negra)
  3. a quien no tiene filtro le crea uno vacío (solo para tener su enlace a «Mis señales»)
  4. para cada uno con filtro y modo «neety» o «yo», pide al motor qué filas le encajan
     (POST /api/radar/senales/vista con su token), aplica sus zonas y movimientos si eligió «yo» y
     se queda con hasta 8; si le salen 1 o 2, se completan con las más grandes de la semana hasta 5, y si
     no le sale ninguna, el correo va con el bloque general
  5. el 20 % de control (grupo «control», al azar y fijo por persona) recibe siempre el general
  6. escribe en Brevo RADAR_SEMANA (el HTML), RADAR_N, RADAR_FILTRO y RADAR_TOKEN

Variables: RADAR_RUTINA_TOKEN (el mismo secreto que el Worker), BREVO_API_KEY.

Uso:
  python3 scripts/personalizar-aviso.py newsletter/semanas/2026-W50.md [--api https://neety.com] [--ensayo]
  --ensayo: hace 1 a 5 y enseña qué le llegaría a cada uno, sin escribir en Brevo.
Imprime por stderr el resumen (cuántos personalizados, cuántos generales y por qué).
"""
import argparse, hashlib, html as H, importlib.util, json, os, re, sys, time, urllib.request, urllib.error

_d = os.path.dirname(os.path.abspath(__file__))
_s = importlib.util.spec_from_file_location('radar_correo', os.path.join(_d, 'montar-radar-correo.py'))
rc = importlib.util.module_from_spec(_s)
_s.loader.exec_module(rc)

LISTAS, EXCLUIR = (15, 16, 19), (24,)
N_MIN, N_MAX = 3, 6  # con menos de 3 suyas, se completan con las más grandes hasta 5; 6 caben en los 10.000 caracteres de Brevo
CONTROL = 0.20
N_LARGAS = 3  # tarjetas con «por qué encaja» y «qué podéis ofrecerle»; el resto, en corto
MAX_ATRIBUTO = 9500  # Brevo corta los atributos de texto en 10.000 caracteres
BREVO = 'https://api.brevo.com/v3'


def _http(metodo, url, cuerpo=None, cabeceras=None):
    datos = json.dumps(cuerpo).encode() if cuerpo is not None else None
    req = urllib.request.Request(url, datos, {'content-type': 'application/json', 'accept': 'application/json',
                                              'user-agent': 'neety-rutina-newsletter', **(cabeceras or {})},
                                 method=metodo)
    # Un corte de red o un 429/5xx se reintenta (3 veces, con espera); si sigue, se devuelve el error en vez de
    # tumbar el script: así una persona cuya vista falla recibe el general y el resto sigue (10/12, ensayo W49).
    for intento in range(4):
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                t = r.read().decode()
                return r.status, (json.loads(t) if t.strip() else {})
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503, 504) or intento == 3:
                return e.code, {'error': e.read().decode()[:300]}
            fallo = (e.code, {'error': f'HTTP {e.code}'})
        except (urllib.error.URLError, OSError) as e:
            fallo = (0, {'error': f'{type(e).__name__}: {e}'[:300]})
            if intento == 3:
                return fallo
        time.sleep(5 * (intento + 1))
    return fallo


def brevo(metodo, ruta, cuerpo=None):
    return _http(metodo, BREVO + ruta, cuerpo, {'api-key': os.environ['BREVO_API_KEY']})


def audiencia():
    """Correos de las listas del aviso, sin la 24 y sin la lista negra."""
    def lista(i):
        out, off = {}, 0
        while True:
            s, d = brevo('GET', f'/contacts/lists/{i}/contacts?limit=500&offset={off}')
            if s != 200:
                sys.exit(f'Brevo lista {i}: {s} {d}')
            for c in d.get('contacts', []):
                out[c['email'].lower()] = c
            off += 500
            if off >= d.get('count', 0):
                return out
    dentro = {}
    for i in LISTAS:
        dentro.update(lista(i))
    for i in EXCLUIR:
        for e in lista(i):
            dentro.pop(e, None)
    return {e: (c.get('attributes') or {}) for e, c in sorted(dentro.items()) if not c.get('emailBlacklisted')}


def grupo_de(email):
    """Fijo por persona: el mismo correo cae siempre en el mismo grupo."""
    h = int(hashlib.sha256(('radar-grupo:' + email).encode()).hexdigest(), 16) % 1000
    return 'control' if h < CONTROL * 1000 else 'filtro'


def filas_semana(ruta):
    fm, _t, filas = rc.leer(ruta)
    # Las 7 columnas tal como van en la tabla, con la fuente en markdown (la lee filaDe del Worker).
    return fm, [[f['empresa'], f['sector'], f['ubicacion'], f['senal'], f['necesita'], f['fecha'],
                 f'[{f["fuente"]}]({f["url"]})' if f['url'] else f['fuente']] for f in filas]


def generales_de(ruta):
    """Las 5-8 del aviso general, en su orden: rellenan el bloque de quien tiene menos de 3 suyas."""
    _s2 = importlib.util.spec_from_file_location('aviso', os.path.join(_d, 'montar-aviso-semanal.py'))
    av = importlib.util.module_from_spec(_s2)
    _s2.loader.exec_module(av)
    fm, _t, filas = rc.leer(ruta)
    return av.elegir(av.filas_validas(fm, filas)[0])


def filtro_texto(p, modo):
    if modo == 'todas':
        return 'todas las inversiones'
    partes = [p.get('vende') or 'sin definir']
    partes.append(', '.join(p.get('zonas') or []) or 'toda España')
    partes.append(', '.join(p.get('movimientos') or []) or 'todos los movimientos')
    return ' · '.join(partes)


def nombre_de(attrs):
    """El nombre de pila de Brevo, bien escrito («IKER» o «iker» → «Iker»); vacío si no lo hay."""
    n = str(attrs.get('NOMBRE') or '').strip().split(' ')[0]
    return n[:1].upper() + n[1:].lower() if n.isalpha() and len(n) > 1 else ''


def asunto_de(n, empresa):
    """El asunto de quien recibe las suyas (en minúscula, como los de la casa). Vacío → el general."""
    quien = f'con {empresa.strip()}' if (empresa or '').strip() else 'con lo que vendéis'
    if n == 1:
        return f'la inversión de la semana que encaja {quien}'
    return f'{n} inversiones de la semana que encajan {quien}'


def _oferta(texto):
    """«Podéis ofrecerle piezas…» → «piezas…»: la etiqueta de la tarjeta ya dice «Qué podéis ofrecerle»."""
    t = re.sub(r'^\s*(pod[eé]is|podr[ií]ais)\s+(ofrecerle|ofrecer|venderle|entrar con)\s+', '', texto or '', flags=re.I)
    return t[:1].lower() + t[1:] if t else ''


def _logo(empresa, logo):
    """El logo (PNG alojado en neety.com: las URLs de LinkedIn caducan) o sus iniciales en un círculo."""
    if logo:
        return (f'<img src="{H.escape(logo)}" alt="{H.escape(empresa)}" width="40" height="40" '
                'style="display:block;width:40px;height:40px;border-radius:8px;border:1px solid #EEE;">')
    ini = ''.join(w[0] for w in empresa.replace(',', ' ').split() if w[:1].isalpha() and w[0].isupper())[:2] or empresa[:2]
    return (f'<table role="presentation" cellpadding="0" cellspacing="0"><tr><td width="40" height="40" align="center" '
            f'style="width:40px;height:40px;border-radius:20px;background:{rc.PLUM};color:#FFFFFF;font-size:14px;'
            f'font-weight:bold;">{H.escape(ini.upper())}</td></tr></table>')


def tarjeta(empresa, sub, texto, fuente, url, logo, campana, contenido, etiqueta=None, linkedin=None):
    enlaces = []
    if url:
        enlaces.append(f'<a href="{H.escape(rc.utm(url, campana, contenido))}" style="color:{rc.NARANJA};">'
                       f'Fuente: {H.escape(fuente or "abrir")}</a>')
    if linkedin:
        enlaces.append(f'<a href="{H.escape(linkedin)}" style="color:{rc.NARANJA};">Su LinkedIn</a>')
    enlace = (f'<p style="margin:0;font-size:13px;">' + f' <span style="color:{rc.SUAVE};">·</span> '.join(enlaces)
              + '</p>') if enlaces else ''
    eti = (f'<p style="margin:0 0 8px;"><span style="display:inline-block;padding:3px 10px;border-radius:999px;'
           f'background:#FFE3D3;font-size:12px;color:{rc.PLUM};">{H.escape(etiqueta)}</span></p>') if etiqueta else ''
    return (f'<tr><td style="padding:8px 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" '
            f'style="background:{rc.SURF};border-radius:12px;"><tr><td style="padding:16px 20px;">{eti}'
            '<table role="presentation" cellpadding="0" cellspacing="0" width="100%"><tr>'
            f'<td width="52" valign="middle" style="width:52px;">{_logo(empresa, logo)}</td>'
            f'<td valign="middle"><p style="margin:0;font-size:17px;font-weight:bold;color:{rc.PLUM};">{H.escape(empresa)}</p>'
            f'<p style="margin:2px 0 0;font-size:13px;color:{rc.SUAVE};">{H.escape(sub)}</p></td></tr></table>'
            f'<p style="margin:12px 0 8px;font-size:15px;line-height:1.5;">{texto}</p>{enlace}'
            '</td></tr></table></td></tr>')


def bloque(encajes, campana, total, relleno=(), logos=None, empresa=None, logo_empresa=None, nombre='', excel=None):
    """El bloque de una persona: cabecera a su nombre y su empresa, sus inversiones con por qué encaja cada
    empresa y qué podéis ofrecerle y, si le salen menos de 3, las más grandes de la semana hasta 5 (una
    semana floja nunca deja el correo corto). Termina con el enlace al listado entero."""
    logos = logos or {}
    n = len(encajes)
    if nombre and empresa:
        titulo = f'Las señales para {H.escape(nombre)}, afinadas para {H.escape(empresa)}'
    elif empresa:
        titulo = f'Las señales de la semana, afinadas para {H.escape(empresa)}'
    elif nombre:
        titulo = f'Las señales de la semana para {H.escape(nombre)}'
    else:
        titulo = 'Tus señales de la semana'
    logo_cab = (logos.get(empresa) or {}).get('logo') if empresa else None
    cab = (f'<tr><td style="padding:28px 32px 0;"><table role="presentation" cellpadding="0" cellspacing="0"><tr>'
           + (f'<td style="padding-right:12px;" valign="middle">{_logo(empresa, logo_cab or logo_empresa)}</td>'
              if (logo_cab or logo_empresa) else '')
           + f'<td valign="middle"><p style="margin:0;font-size:20px;line-height:1.3;font-weight:bold;color:{rc.PLUM};">'
           f'{titulo}</p></td></tr></table></td></tr>')
    frase = ('esta es la que creemos que más os interesa' if n == 1
             else f'estas {n} son las que creemos que más os interesan')
    listado = (f' Si queréis mirarlas todas, <a href="{H.escape(rc.utm(excel, campana, "excel-intro"))}" '
               f'style="color:{rc.NARANJA};">aquí está el listado entero</a>.') if excel else ''
    trozos = [cab, f'<tr><td style="padding:12px 32px 8px;font-size:16px;line-height:1.6;"><p style="margin:0;">'
                   f'De las {total} inversiones industriales que salieron la semana pasada en España, {frase}.{listado}'
                   '</p></td></tr>']
    for i, e in enumerate(encajes, start=1):
        info = logos.get(e['empresa']) or {}
        if i > N_LARGAS:
            # De la 4.ª en adelante, en corto: el correo no se alarga y las mejores van arriba.
            trozos.append(tarjeta(e['empresa'], f'{e["ubicacion"]} · {e["tipo"]}', H.escape(e['porque']),
                                  e['fuente'].get('nombre'), e['fuente'].get('url'), info.get('logo'), campana,
                                  f'fuente-p{i}', None, info.get('linkedin')))
            continue
        texto = f'<strong>Por qué encaja:</strong> {H.escape(e["porque"])}'
        if _oferta(e.get('oferta')):
            texto += (f'</p><p style="margin:0 0 8px;font-size:15px;line-height:1.5;">'
                      f'<strong>Qué podéis ofrecerle:</strong> {H.escape(_oferta(e["oferta"]))}')
        trozos.append(tarjeta(e['empresa'], f'{e["ubicacion"]} · {e["tipo"]}', texto,
                              e['fuente'].get('nombre'), e['fuente'].get('url'), info.get('logo'), campana,
                              f'fuente-p{i}', 'Encaja mucho' if e.get('encaje') == 'alto' else 'Puede encajar',
                              info.get('linkedin')))
    vistos = {e['empresa'] for e in encajes}
    extra = [f for f in relleno if f['empresa'] not in vistos][:max(0, 5 - n)] if n < N_MIN else []
    if extra:
        trozos.append(f'<tr><td style="padding:20px 32px 4px;font-size:16px;line-height:1.6;"><p style="margin:0;">'
                      '<strong>Y las más grandes de la semana</strong>, por si alguna os toca de lado:</p></td></tr>')
        for i, f in enumerate(extra, start=1):
            info = logos.get(f['empresa']) or {}
            trozos.append(tarjeta(f['empresa'], f'{f["ubicacion"]} · {f["sector"]}',
                                  f'<strong>Qué puede necesitar:</strong> {H.escape(f["necesita"])}', f['fuente'], f['url'],
                                  info.get('logo'), campana, f'fuente-g{i}', linkedin=info.get('linkedin')))
    html, total_len = [], 0
    for t in trozos:
        if total_len + len(t) > MAX_ATRIBUTO:
            break
        html.append(t)
        total_len += len(t)
    return ''.join(html), n


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('semana')
    ap.add_argument('--api', default='https://neety.com')
    ap.add_argument('--ensayo', action='store_true')
    ap.add_argument('--logos', help='JSON de logos-correo.py: {empresa: {logo, linkedin}} (logos en neety.com)')
    ap.add_argument('--excel', help='URL de la página del Excel de la semana (el listado entero)')
    a = ap.parse_args()
    token = os.environ.get('RADAR_RUTINA_TOKEN', '')
    if len(token) < 21:
        sys.exit('Falta RADAR_RUTINA_TOKEN en el entorno')
    auth = {'authorization': f'Bearer {token}'}

    fm, filas = filas_semana(a.semana)
    generales = generales_de(a.semana)
    logos = json.load(open(a.logos)) if a.logos else {}
    campana = f'inversiones-{fm["semana"]}'
    s, d = _http('POST', f'{a.api}/api/radar/semana',
                 {'clave': fm['semana'], 'etiqueta': 'la semana pasada', 'filas': filas}, auth)
    if s != 200:
        sys.exit(f'Subir la semana: {s} {d}')
    print(f'Semana {fm["semana"]}: {d.get("filas")} filas subidas', file=sys.stderr)

    s, d = _http('GET', f'{a.api}/api/radar/perfiles', None, auth)
    if s != 200:
        sys.exit(f'Leer filtros: {s} {d}')
    perfiles = {p['email']: p for p in d['perfiles']}
    gente = audiencia()

    nuevos = [e for e in gente if e not in perfiles]
    if nuevos and not a.ensayo:
        for i in range(0, len(nuevos), 100):
            s, d = _http('POST', f'{a.api}/api/radar/perfiles',
                         {'perfiles': [{'email': e, 'perfil': {}, 'origen': 'rutina', 'grupo': grupo_de(e)}
                                       for e in nuevos[i:i + 100]]}, auth)
            if s != 200:
                sys.exit(f'Crear filtros vacíos: {s} {d}')
            for e, t in (d.get('tokens') or {}).items():
                perfiles[e] = {'email': e, 'modo': 'neety', 'perfil': {}, 't': t, 'grupo': grupo_de(e)}

    cuenta = {'personal': 0, 'control': 0, 'todas': 0, 'sin filtro': 0, 'pocas': 0}
    lotes = []
    for e, contacto in gente.items():
        p = perfiles.get(e) or {}
        perfil, modo = p.get('perfil') or {}, p.get('modo') or 'neety'
        grupo = p.get('grupo') or grupo_de(e)
        attrs = {'RADAR_TOKEN': p.get('t') or '', 'RADAR_FILTRO': filtro_texto(perfil, modo),
                 'RADAR_SEMANA': '', 'RADAR_N': 0, 'RADAR_ASUNTO': ''}
        if grupo == 'control':
            # El control recibe el general sin invitación a personalizar: si no, deja de ser control.
            attrs['RADAR_TOKEN'] = ''
            cuenta['control'] += 1
        elif modo == 'todas':
            cuenta['todas'] += 1
        elif not perfil.get('vende'):
            cuenta['sin filtro'] += 1
        else:
            s, v = _http('POST', f'{a.api}/api/radar/senales/vista', {'t': p['t']}, auth)
            encajes = v.get('encajes', []) if s == 200 else []
            if modo == 'yo':
                if perfil.get('zonas'):
                    encajes = [x for x in encajes if x.get('zona') in perfil['zonas']]
                if perfil.get('movimientos'):
                    encajes = [x for x in encajes if x.get('tipo') in perfil['movimientos']]
            encajes = encajes[:N_MAX]
            if not encajes:
                cuenta['pocas'] += 1
            else:
                html, n = bloque(encajes, campana, len(filas), relleno=generales, logos=logos,
                                 empresa=perfil.get('empresa') or contacto.get('EMPRESA'), logo_empresa=perfil.get('logo'),
                                 nombre=nombre_de(contacto), excel=a.excel)
                attrs.update(RADAR_SEMANA=html, RADAR_N=n,
                             RADAR_ASUNTO=asunto_de(n, perfil.get('empresa') or contacto.get('EMPRESA')))
                cuenta['personal'] += 1
                if a.ensayo:
                    print(f'{e}: {n} · ' + ' | '.join(x['empresa'] for x in encajes[:n]))
        lotes.append({'email': e, 'attributes': attrs})

    print(f'Audiencia {len(gente)} · personalizados {cuenta["personal"]} · general: control {cuenta["control"]}, '
          f'«todas» {cuenta["todas"]}, sin filtro {cuenta["sin filtro"]}, ninguna suya {cuenta["pocas"]}',
          file=sys.stderr)
    if a.ensayo:
        return
    # RADAR_ASUNTO es un atributo de texto que se crea a mano en Brevo (Contactos → Ajustes → Atributos).
    # Mientras no exista, no se escribe: el asunto de todos es el general y el resto sigue igual.
    s, d = brevo('GET', '/contacts/attributes')
    if s != 200 or not any(x.get('name') == 'RADAR_ASUNTO' for x in d.get('attributes', [])):
        print('AVISO: falta el atributo RADAR_ASUNTO en Brevo; todos llevan el asunto general', file=sys.stderr)
        for l in lotes:
            l['attributes'].pop('RADAR_ASUNTO', None)
    for i in range(0, len(lotes), 100):
        s, d = brevo('POST', '/contacts/batch', {'contacts': lotes[i:i + 100]})
        if s not in (200, 201, 204):
            sys.exit(f'Brevo, escribir atributos: {s} {d}')
    print('Atributos escritos en Brevo', file=sys.stderr)


if __name__ == '__main__':
    main()
