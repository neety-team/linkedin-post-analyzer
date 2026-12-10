#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""logos-correo.py — «Mis señales» (10/12/2026): logo y LinkedIn de cada empresa del aviso, servidos desde neety.com.

Los logos de LinkedIn caducan (la URL lleva `e=` con fecha) y Outlook no pinta WebP, así que el correo
no puede enlazarlos. Este script, para cada empresa de la semana (y las de los suscriptores, con
--empresas):

  1. la busca en LinkedIn por Unipile (búsqueda de empresas por nombre) y solo acepta el resultado
     si el nombre coincide quitando la forma jurídica (S.L., S.A., S.A.L., Group…): un homónimo
     es peor que no poner logo
  2. baja el logo, lo pasa a PNG de 96 px sobre blanco y lo guarda en la caché
     `newsletter/logos/` de contenido (con `indice.json`: lo ya buscado no se vuelve a buscar,
     tampoco lo que no se encontró)
  3. copia los PNG a la web (`public/assets/radar/correo/<slug>.png`), que se suben a main en el
     mismo commit que el Excel de la semana (paso 5 de rutinas/newsletter.md)
  4. escribe el JSON que lee personalizar-aviso.py:
     {empresa: {"logo": "https://neety.com/assets/radar/correo/<slug>.png", "linkedin": "https://…"}}

Con --comprobar, en vez de buscar, mira que cada logo del JSON responde 200 en neety.com y quita
los que no (se hace después del despliegue y antes de escribir en Brevo).

Variables: UNIPILE_API_KEY, UNIPILE_BASE_URL, UNIPILE_ACCOUNT_ID.

Uso:
  python3 scripts/logos-correo.py newsletter/semanas/2026-W50.md --de-perfiles https://neety.com \
      --web ~/Desktop/seo/landing-x --salida logos-W50.json
  python3 scripts/logos-correo.py --comprobar logos-W50.json
"""
import argparse, importlib.util, io, json, os, re, shutil, sys, time, unicodedata, urllib.request, urllib.error

_d = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.expanduser('~/Desktop/contenido/newsletter/logos')
DESTINO_WEB = 'public/assets/radar/correo'
URL_WEB = 'https://neety.com/assets/radar/correo'
LADO = 96
JURIDICAS = {'sl', 'sa', 'sal', 'slu', 'sau', 'scl', 'scoop', 'coop', 'sll', 'slne', 'grupo', 'group', 'spain',
             'espana', 'iberia', 'iberica', 'gmbh', 'ag', 'srl', 'spa', 'inc', 'ltd', 'llc', 'bv', 'nv', 'sas', 'the',
             'de', 'del', 'la', 'las', 'los', 'y', 'e', 'and', 'cia'}


def normal(nombre):
    t = unicodedata.normalize('NFKD', nombre).encode('ascii', 'ignore').decode().lower()
    t = re.sub(r'\b([a-z])\.(?=[a-z]\.)', r'\1', t).replace('.', '')
    return [w for w in re.split(r'[^a-z0-9]+', t) if w]


def nucleo(nombre):
    return [w for w in normal(nombre) if w not in JURIDICAS]


def slug(nombre):
    return '-'.join(normal(nombre))[:60] or 'empresa'


def coincide(buscado, encontrado):
    """Mismo nombre sin la forma jurídica; como mucho una palabra de más en el de LinkedIn."""
    a, b = nucleo(buscado), nucleo(encontrado)
    if not a or not b:
        return False
    if a == b:
        return True
    if a[0] != b[0]:
        return False
    # LinkedIn con una palabra de más («Pigmea» → «Pigmea Films») o de menos («Strugal 2» → «Strugal»)
    return (set(a) <= set(b) and len(set(b) - set(a)) <= 1) or (set(b) <= set(a) and len(set(a) - set(b)) <= 1)


def unipile_buscar(nombre):
    base, key, cuenta = (os.environ[k] for k in ('UNIPILE_BASE_URL', 'UNIPILE_API_KEY', 'UNIPILE_ACCOUNT_ID'))
    req = urllib.request.Request(f'{base}/api/v1/linkedin/search?account_id={cuenta}',
                                 json.dumps({'api': 'classic', 'category': 'companies', 'keywords': nombre}).encode(),
                                 {'X-API-KEY': key, 'content-type': 'application/json', 'accept': 'application/json'},
                                 method='POST')
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode()).get('items') or []


def a_png(datos):
    """PNG cuadrado de LADO px sobre blanco (Outlook no respeta la transparencia de todos los PNG)."""
    from PIL import Image
    im = Image.open(io.BytesIO(datos)).convert('RGBA')
    im.thumbnail((LADO, LADO), Image.LANCZOS)
    fondo = Image.new('RGB', (LADO, LADO), (255, 255, 255))
    fondo.paste(im, ((LADO - im.width) // 2, (LADO - im.height) // 2), im)
    out = io.BytesIO()
    fondo.save(out, 'PNG', optimize=True)
    return out.getvalue()


def bajar(url):
    req = urllib.request.Request(url, headers={'user-agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def resolver(empresas, indice, pausa=1.0):
    """Busca las que no están en la caché. Devuelve cuántas buscó."""
    os.makedirs(CACHE, exist_ok=True)
    nuevas = 0
    for nombre in empresas:
        if nombre in indice:
            continue
        nuevas += 1
        entrada = {'buscado': time.strftime('%Y-%m-%d')}
        try:
            items = unipile_buscar(nombre)
        except Exception as e:  # noqa: BLE001 — una búsqueda fallida no tumba la semana
            print(f'  ✗ {nombre}: búsqueda {e}', file=sys.stderr)
            continue  # sin apuntar: se reintenta la próxima vez
        item = next((i for i in items if coincide(nombre, i.get('name') or '')), None)
        limpio = ' '.join(nucleo(nombre))
        if not item and limpio and limpio != nombre.lower():
            # Segundo intento sin forma jurídica ni acentos: «Exide Technologies, S.L.U.» → «exide technologies»
            time.sleep(pausa)
            try:
                item = next((i for i in unipile_buscar(limpio) if coincide(nombre, i.get('name') or '')), None)
            except Exception:  # noqa: BLE001
                item = None
        if item:
            entrada['nombre_linkedin'] = item.get('name')
            entrada['linkedin'] = item.get('profile_url')
            if item.get('logo'):
                try:
                    s = slug(nombre)
                    with open(os.path.join(CACHE, s + '.png'), 'wb') as f:
                        f.write(a_png(bajar(item['logo'])))
                    entrada['slug'] = s
                except Exception as e:  # noqa: BLE001
                    print(f'  ✗ {nombre}: logo {e}', file=sys.stderr)
        print(f'  {"✓" if entrada.get("slug") else ("·" if entrada.get("linkedin") else "—")} {nombre}'
              + (f' → {entrada.get("nombre_linkedin")}' if item else ' (sin coincidencia)'), file=sys.stderr)
        indice[nombre] = entrada
        time.sleep(pausa)
    return nuevas


def empresas_semana(ruta):
    _s = importlib.util.spec_from_file_location('radar_correo', os.path.join(_d, 'montar-radar-correo.py'))
    rc = importlib.util.module_from_spec(_s)
    _s.loader.exec_module(rc)
    _fm, _t, filas = rc.leer(ruta)
    return [f['empresa'] for f in filas if f.get('empresa')]


def comprobar(ruta_json):
    datos = json.load(open(ruta_json))
    malos = []
    for nombre, v in datos.items():
        if not v.get('logo'):
            continue
        try:
            req = urllib.request.Request(v['logo'], method='HEAD', headers={'user-agent': 'neety-rutina-newsletter'})
            with urllib.request.urlopen(req, timeout=30) as r:
                ok = r.status == 200 and 'image/png' in (r.headers.get('content-type') or '')
        except urllib.error.URLError:
            ok = False
        if not ok:
            malos.append(nombre)
            v.pop('logo')
    json.dump(datos, open(ruta_json, 'w'), ensure_ascii=False, indent=1)
    print(f'Logos que responden: {sum(1 for v in datos.values() if v.get("logo"))} · quitados: {len(malos)}'
          + (f' ({", ".join(malos)})' if malos else ''), file=sys.stderr)
    return not malos


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('semana', nargs='?')
    ap.add_argument('--empresas', default='', help='Más empresas, separadas por «;» (las de los suscriptores)')
    ap.add_argument('--de-perfiles', metavar='API', help='Añade las empresas de los suscriptores con filtro '
                    '(GET <API>/api/radar/perfiles con RADAR_RUTINA_TOKEN), p. ej. https://neety.com')
    ap.add_argument('--web', help='Carpeta de la web (worktree de landing) donde copiar los PNG')
    ap.add_argument('--salida', help='JSON para personalizar-aviso.py --logos')
    ap.add_argument('--comprobar', metavar='JSON', help='Mira que cada logo responde 200 en neety.com')
    a = ap.parse_args()
    if a.comprobar:
        sys.exit(0 if comprobar(a.comprobar) else 1)
    if not a.semana and not a.empresas and not a.de_perfiles:
        ap.error('Falta la semana, --empresas o --de-perfiles')

    empresas = (empresas_semana(a.semana) if a.semana else []) + [e.strip() for e in a.empresas.split(';') if e.strip()]
    if a.de_perfiles:
        req = urllib.request.Request(f'{a.de_perfiles}/api/radar/perfiles', headers={
            'authorization': f'Bearer {os.environ["RADAR_RUTINA_TOKEN"]}', 'accept': 'application/json',
            'user-agent': 'neety-rutina-newsletter'})
        with urllib.request.urlopen(req, timeout=60) as r:
            empresas += [(p.get('perfil') or {}).get('empresa') or '' for p in json.loads(r.read().decode())['perfiles']]
    empresas = list(dict.fromkeys(e for e in empresas if e))
    ruta_indice = os.path.join(CACHE, 'indice.json')
    indice = json.load(open(ruta_indice)) if os.path.exists(ruta_indice) else {}
    print(f'{len(empresas)} empresas, {sum(1 for e in empresas if e not in indice)} sin buscar', file=sys.stderr)
    resolver(empresas, indice)
    os.makedirs(CACHE, exist_ok=True)
    json.dump(indice, open(ruta_indice, 'w'), ensure_ascii=False, indent=1, sort_keys=True)

    salida, copiados = {}, 0
    for nombre in empresas:
        v = indice.get(nombre) or {}
        fila = {}
        if v.get('linkedin'):
            fila['linkedin'] = v['linkedin']
        if v.get('slug'):
            fila['logo'] = f'{URL_WEB}/{v["slug"]}.png'
            if a.web:
                dest = os.path.join(os.path.expanduser(a.web), DESTINO_WEB)
                os.makedirs(dest, exist_ok=True)
                shutil.copyfile(os.path.join(CACHE, v['slug'] + '.png'), os.path.join(dest, v['slug'] + '.png'))
                copiados += 1
        if fila:
            salida[nombre] = fila
    if a.salida:
        json.dump(salida, open(a.salida, 'w'), ensure_ascii=False, indent=1)
    print(f'Con LinkedIn {sum(1 for v in salida.values() if v.get("linkedin"))} · con logo '
          f'{sum(1 for v in salida.values() if v.get("logo"))} de {len(empresas)} · PNG copiados a la web {copiados}',
          file=sys.stderr)


if __name__ == '__main__':
    main()
