#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""unipile-pool.py — búsquedas de LinkedIn repartidas entre las cuentas de Neety (11/12/2026).

La rutina de «Mis señales» (rutinas/mis-senales.md) lee el cargo y la zona de cada suscriptor en su perfil
público. Para no cargar una sola cuenta de LinkedIn, cada llamada sale por la cuenta de Neety con más hueco
ese día, dentro de su tope. Si LinkedIn devuelve un límite (429 o un error de límite), esa cuenta se aparta
hasta mañana y la llamada se repite con la siguiente. Entre todas, como mucho 500 llamadas al día.

Los topes salen de lo que ya gasta cada cuenta (get_capacity del CRM, 11/12): José Tomás está en su tope
de invitaciones con la prospección, Helene prospecta poco, e Iker, Asier y Unai no prospectan desde el CRM.

Uso (salida en JSON):
  python3 scripts/unipile-pool.py buscar --nombre "Ana Pérez" --empresa "Acme" [--empresa-id 12345]
      → hasta 5 candidatos: nombre, titular, ubicación, id
  python3 scripts/unipile-pool.py perfil <id>      → cargo actual, ubicación y titular de esa persona
  python3 scripts/unipile-pool.py empresa <slug>   → nombre, descripción, sector, sedes y web
  python3 scripts/unipile-pool.py uso              → llamadas de hoy por cuenta y las apartadas
Variables: UNIPILE_API_KEY, UNIPILE_BASE_URL. El uso del día se guarda en ~/.neety-unipile-pool.json.
"""
import argparse, datetime, json, os, sys, time, urllib.error, urllib.parse, urllib.request

CUENTAS = [  # (quién, account_id de Unipile, tope diario de llamadas de esta herramienta)
    ('Iker', 'AIDv0lADS4mubzak_8bzcQ', 120),
    ('Asier', 'tFnNGMBNQfG29z5yIF207g', 120),
    ('Unai', 'aamcUZmeRYCZ3Se9EP77DQ', 120),
    ('Helene', 'wSAjPzpDRfWzsSxlgtAL5w', 100),
    ('José Tomás', 'HufWI620Sie3jce0QU2dYA', 40),
]
TOPE_TOTAL = 500
ESTADO = os.path.expanduser('~/.neety-unipile-pool.json')
CERROJO = ESTADO + '.lock'


def _cerrojo():
    for _ in range(300):
        try:
            return os.open(CERROJO, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
        except FileExistsError:
            if time.time() - os.path.getmtime(CERROJO) > 120:  # cerrojo abandonado
                os.remove(CERROJO)
            time.sleep(0.2)
    sys.exit('No consigo el cerrojo del uso de Unipile')


def _leer():
    hoy = datetime.date.today().isoformat()
    try:
        e = json.load(open(ESTADO, encoding='utf-8'))
    except (OSError, ValueError):
        e = {}
    if e.get('dia') != hoy:
        e = {'dia': hoy, 'uso': {}, 'apartadas': {}}
    return e


def _guardar(e):
    tmp = ESTADO + '.tmp'
    json.dump(e, open(tmp, 'w', encoding='utf-8'), ensure_ascii=False)
    os.replace(tmp, ESTADO)


def _reservar(excluir):
    """Elige la cuenta con más hueco y le apunta una llamada. None si no queda ninguna."""
    fd = _cerrojo()
    try:
        e = _leer()
        if sum(e['uso'].values()) >= TOPE_TOTAL:
            return None
        libres = [(tope - e['uso'].get(q, 0), q, cid) for q, cid, tope in CUENTAS
                  if q not in e['apartadas'] and q not in excluir and e['uso'].get(q, 0) < tope]
        if not libres:
            return None
        _, q, cid = max(libres)
        e['uso'][q] = e['uso'].get(q, 0) + 1
        _guardar(e)
        return q, cid
    finally:
        os.close(fd)
        os.remove(CERROJO)


def _apartar(quien, motivo):
    fd = _cerrojo()
    try:
        e = _leer()
        e['apartadas'][quien] = motivo[:200]
        _guardar(e)
    finally:
        os.close(fd)
        os.remove(CERROJO)


def _es_limite(codigo, cuerpo):
    t = cuerpo.lower()
    return codigo == 429 or 'limit' in t or 'too many' in t or 'restricted' in t


def llamar(metodo, ruta, cuerpo=None):
    base = os.environ['UNIPILE_BASE_URL'].rstrip('/')
    cab = {'X-API-KEY': os.environ['UNIPILE_API_KEY'], 'accept': 'application/json', 'content-type': 'application/json'}
    probadas = set()
    while True:
        r = _reservar(probadas)
        if not r:
            return {'error': 'sin cupo: todas las cuentas están en su tope de hoy o apartadas'}
        quien, cid = r
        sep = '&' if '?' in ruta else '?'
        req = urllib.request.Request(f'{base}{ruta}{sep}account_id={cid}',
                                     json.dumps(cuerpo).encode() if cuerpo is not None else None, cab, method=metodo)
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                d = json.load(resp)
                d['_cuenta'] = quien
                return d
        except urllib.error.HTTPError as ex:
            texto = ex.read()[:300].decode('utf-8', 'replace')
            if _es_limite(ex.code, texto):
                _apartar(quien, f'{ex.code} {texto}')
                probadas.add(quien)
                continue
            return {'error': f'{ex.code} {texto}', '_cuenta': quien}
        except (urllib.error.URLError, OSError) as ex:
            return {'error': f'{type(ex).__name__}: {ex}'[:300], '_cuenta': quien}


def buscar(nombre, empresa, empresa_id=None):
    cuerpo = {'api': 'classic', 'category': 'people', 'keywords': f'{nombre} {empresa or ""}'.strip()}
    if empresa_id:
        cuerpo = {'api': 'classic', 'category': 'people', 'keywords': nombre, 'company': [str(empresa_id)]}
    d = llamar('POST', '/api/v1/linkedin/search?limit=5', cuerpo)
    if 'error' in d:
        return d
    return {'_cuenta': d.get('_cuenta'), 'candidatos': [
        {'nombre': x.get('name'), 'titular': x.get('headline'), 'ubicacion': x.get('location'),
         'id': x.get('public_identifier') or x.get('id')} for x in d.get('items', [])[:5]]}


def perfil(ident):
    d = llamar('GET', f'/api/v1/users/{urllib.parse.quote(str(ident))}?linkedin_sections=experience')
    if 'error' in d:
        return d
    exp = d.get('work_experience') or d.get('experience') or []
    actual = [x for x in exp if not x.get('end')][:2]
    return {'_cuenta': d.get('_cuenta'), 'nombre': ' '.join(filter(None, [d.get('first_name'), d.get('last_name')])),
            'titular': d.get('headline'), 'ubicacion': d.get('location'),
            'cargo_actual': [{'cargo': x.get('position'), 'empresa': x.get('company'), 'ubicacion': x.get('location')}
                             for x in actual]}


def empresa(slug):
    d = llamar('GET', f'/api/v1/linkedin/company/{urllib.parse.quote(str(slug))}')
    if 'error' in d:
        return d
    return {'_cuenta': d.get('_cuenta'), 'nombre': d.get('name'), 'descripcion': (d.get('description') or '')[:1500],
            'sector': d.get('industry'), 'web': d.get('website'), 'id': d.get('id'),
            'sedes': [(l.get('city'), l.get('area')) for l in (d.get('locations') or [])][:8]}


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest='orden', required=True)
    b = sub.add_parser('buscar'); b.add_argument('--nombre', required=True); b.add_argument('--empresa', default='')
    b.add_argument('--empresa-id')
    sub.add_parser('perfil').add_argument('id')
    sub.add_parser('empresa').add_argument('slug')
    sub.add_parser('uso')
    a = ap.parse_args()
    if a.orden == 'buscar':
        r = buscar(a.nombre, a.empresa, a.empresa_id)
    elif a.orden == 'perfil':
        r = perfil(a.id)
    elif a.orden == 'empresa':
        r = empresa(a.slug)
    else:
        e = _leer()
        r = {'dia': e['dia'], 'total': sum(e['uso'].values()), 'tope_total': TOPE_TOTAL, 'uso': e['uso'],
             'topes': {q: t for q, _, t in CUENTAS}, 'apartadas': e['apartadas']}
    print(json.dumps(r, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
