// Test de esMaquina: solo el token de máquina bueno marca la petición. Se corre con:
//   cd backend && npx tsx src/middleware/basicAuth.test.ts
import assert from 'node:assert/strict';
import express from 'express';
import type { AddressInfo } from 'node:net';

async function main() {
  process.env.API_TOKEN = 'token-de-prueba';
  process.env.PROXY_SECRET = 'secreto-de-prueba';
  delete process.env.APP_BASIC_USER;
  delete process.env.APP_BASIC_PASS;
  const { basicAuthMiddleware, esMaquina, identidadDe } = await import('./basicAuth');

  const app = express();
  app.use(basicAuthMiddleware());
  app.get('/quien', (req, res) => res.json({ maquina: esMaquina(req), identidad: identidadDe(req)?.email ?? null }));
  const server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/quien`;
  try {
    let r = await fetch(url, { headers: { authorization: 'Bearer token-de-prueba' } });
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { maquina: true, identidad: null });

    r = await fetch(url, { headers: { authorization: 'Bearer otro' } });
    assert.equal(r.status, 401);

    // Firmada por el Worker: es una persona, no una máquina.
    r = await fetch(url, { headers: { 'x-proxy-secret': 'secreto-de-prueba', 'x-auth-email': 'unai@neety.com' } });
    assert.deepEqual(await r.json(), { maquina: false, identidad: 'unai@neety.com' });
  } finally {
    await new Promise((r) => server.close(r));
  }
  console.log('basicAuth.test: ok');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
