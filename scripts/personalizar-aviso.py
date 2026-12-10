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
     se queda con 3 a 8; si le salen menos de 3, el correo va con el bloque general
  5. el 20 % de control (grupo «control», al azar y fijo por persona) recibe siempre el general
  6. escribe en Brevo RADAR_SEMANA (el HTML), RADAR_N, RADAR_FILTRO y RADAR_TOKEN

Variables: RADAR_RUTINA_TOKEN (el mismo secreto que el Worker), BREVO_API_KEY.

Uso:
  python3 scripts/personalizar-aviso.py newsletter/semanas/2026-W50.md [--api https://neety.com] [--ensayo]
  --ensayo: hace 1 a 5 y enseña qué le llegaría a cada uno, sin escribir en Brevo.
Imprime por stderr el resumen (cuántos personalizados, cuántos generales y por qué).
"""
import argparse, hashlib, html as H, importlib.util, json, os, sys, urllib.request, urllib.error

_d = os.path.dirname(os.path.abspath(__file__))
_s = importlib.util.spec_from_file_location('radar_correo', os.path.join(_d, 'montar-radar-correo.py'))
rc = importlib.util.module_from_spec(_s)
_s.loader.exec_module(rc)

LISTAS, EXCLUIR = (15, 16, 19), (24,)
N_MIN, N_MAX = 3, 8
CONTROL = 0.20
MAX_ATRIBUTO = 9500  # Brevo corta los atributos de texto en 10.000 caracteres
BREVO = 'https://api.brevo.com/v3'


def _http(metodo, url, cuerpo=None, cabeceras=None):
    datos = json.dumps(cuerpo).encode() if cuerpo is not None else None
    req = urllib.request.Request(url, datos, {'content-type': 'application/json', 'accept': 'application/json',
                                              'user-agent': 'neety-rutina-newsletter', **(cabeceras or {})},
                                 method=metodo)
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            t = r.read().decode()
            return r.status, (json.loads(t) if t.strip() else {})
    except urllib.error.HTTPError as e:
        return e.code, {'error': e.read().decode()[:300]}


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
    return sorted(e for e, c in dentro.items() if not c.get('emailBlacklisted'))


def grupo_de(email):
    """Fijo por persona: el mismo correo cae siempre en el mismo grupo."""
    h = int(hashlib.sha256(('radar-grupo:' + email).encode()).hexdigest(), 16) % 1000
    return 'control' if h < CONTROL * 1000 else 'filtro'


def filas_semana(ruta):
    fm, _t, filas = rc.leer(ruta)
    # Las 7 columnas tal como van en la tabla, con la fuente en markdown (la lee filaDe del Worker).
    return fm, [[f['empresa'], f['sector'], f['ubicacion'], f['senal'], f['necesita'], f['fecha'],
                 f'[{f["fuente"]}]({f["url"]})' if f['url'] else f['fuente']] for f in filas]


def filtro_texto(p, modo):
    if modo == 'todas':
        return 'todas las inversiones'
    partes = [p.get('vende') or 'sin definir']
    partes.append(', '.join(p.get('zonas') or []) or 'toda España')
    partes.append(', '.join(p.get('movimientos') or []) or 'todos los movimientos')
    return ' · '.join(partes)


def bloque(encajes, campana):
    """Las tarjetas de una persona: mismo estilo que las del aviso, con el «porque» suyo."""
    trozos = []
    for i, e in enumerate(encajes, start=1):
        url = e['fuente'].get('url') or ''
        enlace = (f'<p style="margin:0;font-size:13px;"><a href="{H.escape(rc.utm(url, campana, f"fuente-p{i}"))}" '
                  f'style="color:{rc.NARANJA};">Fuente: {H.escape(e["fuente"].get("nombre") or "abrir")}</a></p>') if url else ''
        t = (f'<tr><td style="padding:8px 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" '
             f'style="background:{rc.SURF};border-radius:12px;"><tr><td style="padding:16px 20px;">'
             f'<p style="margin:0;font-size:17px;font-weight:bold;color:{rc.PLUM};">{H.escape(e["empresa"])}</p>'
             f'<p style="margin:4px 0 10px;font-size:13px;color:{rc.SUAVE};">{H.escape(e["ubicacion"])} · {H.escape(e["tipo"])}</p>'
             f'<p style="margin:0 0 8px;font-size:15px;line-height:1.5;">{H.escape(e["porque"])}</p>'
             f'{enlace}</td></tr></table></td></tr>')
        if sum(map(len, trozos)) + len(t) > MAX_ATRIBUTO:
            break
        trozos.append(t)
    return ''.join(trozos), len(trozos)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('semana')
    ap.add_argument('--api', default='https://neety.com')
    ap.add_argument('--ensayo', action='store_true')
    a = ap.parse_args()
    token = os.environ.get('RADAR_RUTINA_TOKEN', '')
    if len(token) < 21:
        sys.exit('Falta RADAR_RUTINA_TOKEN en el entorno')
    auth = {'authorization': f'Bearer {token}'}

    fm, filas = filas_semana(a.semana)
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
    for e in gente:
        p = perfiles.get(e) or {}
        perfil, modo = p.get('perfil') or {}, p.get('modo') or 'neety'
        grupo = p.get('grupo') or grupo_de(e)
        attrs = {'RADAR_TOKEN': p.get('t') or '', 'RADAR_FILTRO': filtro_texto(perfil, modo),
                 'RADAR_SEMANA': '', 'RADAR_N': 0}
        if grupo == 'control':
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
            if len(encajes) < N_MIN:
                cuenta['pocas'] += 1
            else:
                html, n = bloque(encajes, campana)
                attrs.update(RADAR_SEMANA=html, RADAR_N=n)
                cuenta['personal'] += 1
                if a.ensayo:
                    print(f'{e}: {n} · ' + ' | '.join(x['empresa'] for x in encajes[:n]))
        lotes.append({'email': e, 'attributes': attrs})

    print(f'Audiencia {len(gente)} · personalizados {cuenta["personal"]} · general: control {cuenta["control"]}, '
          f'«todas» {cuenta["todas"]}, sin filtro {cuenta["sin filtro"]}, menos de {N_MIN} {cuenta["pocas"]}',
          file=sys.stderr)
    if a.ensayo:
        return
    for i in range(0, len(lotes), 100):
        s, d = brevo('POST', '/contacts/batch', {'contacts': lotes[i:i + 100]})
        if s not in (200, 201, 204):
            sys.exit(f'Brevo, escribir atributos: {s} {d}')
    print('Atributos escritos en Brevo', file=sys.stderr)


if __name__ == '__main__':
    main()
