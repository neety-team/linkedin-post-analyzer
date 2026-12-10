#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""subir-filtros-radar.py — sube a neety.com los filtros de «Mis señales» que prepara la rutina (10/12/2026).

Es el paso 3 de rutinas/mis-senales.md: un POST /api/radar/perfiles con todos los filtros de la pasada.
El Worker respeta lo que eligió cada persona (origen «persona») y devuelve {creados, actualizados, respetados}.
Cada correo va con su grupo (filtro o control), el mismo reparto fijo que usa personalizar-aviso.py.

Uso:
  python3 scripts/subir-filtros-radar.py <fichero.json> [--api https://neety.com]
  El fichero: {"perfiles": [{"email", "perfil": {...}, "origen": "rutina"|"ia"}]} (o la lista sola).
Variable: RADAR_RUTINA_TOKEN. No imprime tokens.
"""
import argparse, hashlib, json, os, sys, time, urllib.error, urllib.request

CONTROL = 0.20  # el mismo valor que personalizar-aviso.py


def grupo_de(email):
    h = int(hashlib.sha256(('radar-grupo:' + email).encode()).hexdigest(), 16) % 1000
    return 'control' if h < CONTROL * 1000 else 'filtro'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('fichero')
    ap.add_argument('--api', default='https://neety.com')
    a = ap.parse_args()
    token = os.environ.get('RADAR_RUTINA_TOKEN', '')
    if len(token) < 21:
        sys.exit('Falta RADAR_RUTINA_TOKEN en el entorno')
    d = json.load(open(a.fichero, encoding='utf-8'))
    perfiles = d['perfiles'] if isinstance(d, dict) else d
    for p in perfiles:
        if not p.get('email') or not isinstance(p.get('perfil'), dict):
            sys.exit(f'Filtro sin email o sin perfil: {p.get("email")}')
        p['email'] = p['email'].strip().lower()
        p.setdefault('origen', 'rutina')
        p.setdefault('grupo', grupo_de(p['email']))
    total = {'creados': 0, 'actualizados': 0, 'respetados': 0}
    for i in range(0, len(perfiles), 100):
        lote = perfiles[i:i + 100]
        req = urllib.request.Request(f'{a.api}/api/radar/perfiles', json.dumps({'perfiles': lote}).encode(),
                                     {'authorization': f'Bearer {token}', 'content-type': 'application/json',
                                      'user-agent': 'neety-rutina-mis-senales'}, method='POST')
        for intento in range(4):
            try:
                with urllib.request.urlopen(req, timeout=120) as r:
                    res = json.load(r)
                break
            except (urllib.error.URLError, OSError) as e:
                if intento == 3:
                    sys.exit(f'Subir filtros: {type(e).__name__}: {str(e)[:200]}')
                time.sleep(5 * (intento + 1))
        for k in total:
            total[k] += int(res.get(k) or 0)
    control = sum(p['grupo'] == 'control' for p in perfiles)
    print(f'Filtros enviados {len(perfiles)} (control {control}) · creados {total["creados"]} · '
          f'actualizados {total["actualizados"]} · respetados {total["respetados"]}')


if __name__ == '__main__':
    main()
