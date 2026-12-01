// Test de las rutas de métricas, sin base de datos. Se corre con:
//   cd backend && npx tsx src/routes/metricas.test.ts
import assert from 'node:assert/strict';
import express from 'express';
import type { AddressInfo } from 'node:net';
import { crearRouter, DepsMetricas } from './metricas';
import { puedeAprobar } from '../services/newsletter';

const guardados: { o: any; quien: string }[] = [];
const pedidos: { mes: string; puedoEditar?: boolean }[] = [];

function deps(): DepsMetricas {
  return {
    construirMetricas: async (mes, opts = {}) => {
      pedidos.push({ mes, puedoEditar: opts.puedoEditar });
      return { mes, puedo_editar: !!opts.puedoEditar } as any;
    },
    guardarObjetivo: async (o, quien) => {
      guardados.push({ o, quien });
      return { ...o, cambiado_por: quien, cambiado_at: '2026-12-01T10:00:00.000Z' };
    },
    puedeAprobar, // el real: es la regla que se prueba
    // En el test, la identidad y el token llegan en cabeceras de prueba.
    identidadDe: (req) => {
      const email = req.headers['x-prueba-email'];
      return typeof email === 'string' ? { email, nombre: email.split('@')[0], rol: null } : null;
    },
    esMaquina: (req) => req.headers['x-prueba-maquina'] === '1',
  };
}

async function servir() {
  const app = express();
  app.use('/api/metricas', crearRouter(deps()));
  const server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/metricas`;
  return { base, cerrar: () => new Promise((r) => server.close(r)) };
}

async function main() {
  const { base, cerrar } = await servir();
  const put = (cuerpo: unknown, cabeceras: Record<string, string> = {}) =>
    fetch(`${base}/objetivos`, { method: 'PUT', headers: { 'content-type': 'application/json', ...cabeceras }, body: JSON.stringify(cuerpo) });
  try {
    // GET con mes
    let r = await fetch(`${base}?mes=2026-11`);
    assert.equal(r.status, 200);
    assert.equal(((await r.json()) as any).mes, '2026-11');
    // GET sin mes: el de hoy en Madrid
    r = await fetch(base);
    assert.equal(r.status, 200);
    assert.match(((await r.json()) as any).mes, /^\d{4}-\d{2}$/);
    // Mes mal escrito
    r = await fetch(`${base}?mes=2026-13`);
    assert.equal(r.status, 400);
    // Quien puede editar lo sabe la respuesta
    r = await fetch(`${base}?mes=2026-11`, { headers: { 'x-prueba-email': 'iker@neety.com' } });
    assert.equal(((await r.json()) as any).puedo_editar, true);
    r = await fetch(`${base}?mes=2026-11`, { headers: { 'x-prueba-email': 'unai@neety.com' } });
    assert.equal(((await r.json()) as any).puedo_editar, false);

    // PUT sin permiso: ni sin identidad ni con otra persona
    r = await put({ metrica: 'leads', valor: 120 });
    assert.equal(r.status, 403);
    r = await put({ metrica: 'leads', valor: 120 }, { 'x-prueba-email': 'unai@neety.com' });
    assert.equal(r.status, 403);
    assert.equal(guardados.length, 0);

    // PUT de Iker
    r = await put({ metrica: 'leads', valor: 120, mes: '2026-12' }, { 'x-prueba-email': 'iker@neety.com' });
    assert.equal(r.status, 200);
    assert.deepEqual(guardados[0], { o: { metrica: 'leads', mes: '2026-12', valor: 120 }, quien: 'iker@neety.com' });

    // PUT con el token de máquina
    r = await put({ metrica: 'clics_enlace', valor: 800 }, { 'x-prueba-maquina': '1' });
    assert.equal(r.status, 200);
    assert.deepEqual(guardados[1], { o: { metrica: 'clics_enlace', mes: 'defecto', valor: 800 }, quien: 'API_TOKEN' });

    // PUT con datos que no valen
    r = await put({ metrica: 'nl_apertura', valor: 35 }, { 'x-prueba-email': 'iker@neety.com' });
    assert.equal(r.status, 400);
    r = await put({ metrica: 'otra', valor: 1 }, { 'x-prueba-maquina': '1' });
    assert.equal(r.status, 400);
    assert.equal(guardados.length, 2);
  } finally {
    await cerrar();
  }
  console.log('metricas (rutas).test: ok');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
