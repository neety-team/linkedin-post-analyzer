/**
 * Las cuentas de la semana: José Tomás (SDR, clave `jose`, 2026-11-24) es la
 * cuarta columna, se programa como los demas y se encuentra solo en Unipile por
 * su nombre de LinkedIn, pero NO entra en el efecto abeja, que es entre los tres
 * fundadores. `ismael` sale de la lista el 2026-12-04: sus posts siguen en la
 * base y se leen como historial, pero no cuentan en el listado de semanas y no
 * se puede crear, firmar ni pedir nada en su cuenta. Contra un Postgres local y
 * sin red.
 *
 *   DATABASE_URL=postgres://prueba@localhost:5544/neety_lpa_prueba npx tsx src/scripts/testCuentasSemana.ts
 */
if (!/localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL || '')) {
  console.error('Esta prueba solo corre contra un Postgres local (DATABASE_URL con localhost).');
  process.exit(1);
}
delete process.env.EFECTO_ABEJA;
delete process.env.ANTHROPIC_API_KEY;
import { z } from 'zod';
import pool from '../db';
import { runMigrations } from '../db/migrate';
import { CUENTAS, guardarSemana, leerSemana, listarSemanas, normalizarCoautores } from '../services/semana';
import { elegirCuentas, NOMBRE_EN_LINKEDIN } from '../services/publicadorLinkedin';
import { planRonda, planificarAbeja, ensayarRonda, FUNDADORES } from '../services/abeja';

let fallos = 0;
const ok = (c: boolean, m: string) => {
  console.log(`${c ? 'OK ' : 'FALLO'} ${m}`);
  if (!c) fallos++;
};
async function lanza(f: () => Promise<unknown>, contiene: string, m: string) {
  try {
    await f();
    ok(false, `${m} (no ha lanzado)`);
  } catch (e: any) {
    ok(String(e?.message).includes(contiene), `${m} · «${e?.message}»`);
  }
}

const S = '2098-W21';
const FECHA = '2098-05-20';

(async () => {
  await runMigrations();
  await pool.query(`DELETE FROM semanas WHERE semana = $1`, [S]);

  // ── La lista y el orden de las columnas ──────────────────────────────────
  ok(CUENTAS.join(',') === 'iker,unai,asier,jose', 'las cuentas, en orden de columnas: iker, unai, asier, jose');
  // Los enums de las tools del MCP (`cuenta`, `quien`, `coautores`) salen de CUENTAS.
  ok(z.enum(CUENTAS).safeParse('jose').success, 'el enum del MCP acepta jose');
  ok(!z.enum(CUENTAS).safeParse('ismael').success, 'el enum del MCP ya no acepta ismael');
  ok(!z.enum(CUENTAS).safeParse('mario').success, 'el enum del MCP sigue rechazando una cuenta que no es de la semana');

  // Se guardan desordenados y con claves al reves a proposito: el orden lo pone la cuenta.
  const base = { fecha: FECHA, objetivo: 'alcance', titulo: 't', texto: 'Hola, esto es un post' };
  await guardarSemana(S, {
    posts: [
      { clave: '0-jose', cuenta: 'jose', ...base },
      { clave: 'a-antigua', cuenta: 'jose', ...base },
      { clave: 'b-asier', cuenta: 'asier', ...base },
      { clave: 'c-unai', cuenta: 'unai', ...base },
      { clave: 'd-iker', cuenta: 'iker', ...base },
    ],
  });
  // Un post de antes en una cuenta que ya no esta (asi quedaron los de Ismael).
  await pool.query(`UPDATE semana_posts SET cuenta = 'ismael' WHERE semana = $1 AND clave = 'a-antigua'`, [S]);
  const sem = await leerSemana(S);
  ok(
    sem?.posts.map((p: any) => p.cuenta).join(',') === 'iker,unai,asier,jose,ismael',
    `dentro del dia, el orden de columnas y detras lo de quien ya no esta: ${sem?.posts.map((p: any) => p.cuenta).join(',')}`
  );
  const fila = (await listarSemanas()).find((x: any) => x.semana === S);
  ok(fila?.posts === 4, `el listado de semanas no cuenta los posts de quien ya no esta: ${fila?.posts}`);
  await lanza(
    () => guardarSemana(S, { posts: [{ clave: 'mal', cuenta: 'pepe', ...base }] }),
    'Cuenta no válida',
    'una cuenta que no existe se rechaza'
  );
  await lanza(
    () => guardarSemana(S, { posts: [{ clave: 'nuevo-ismael', cuenta: 'ismael', ...base }] }),
    'Cuenta no válida',
    'no se puede crear un post en la cuenta de Ismael'
  );

  // ── Colaborativos y pendientes ───────────────────────────────────────────
  ok(normalizarCoautores(['jose', 'iker'], 'unai', 'k').join(',') === 'iker,jose', 'coautores con jose, en orden de columnas');
  await lanza(
    async () => normalizarCoautores(['ismael', 'iker'], 'unai', 'k'),
    'Coautor no válido',
    'Ismael ya no puede firmar un colaborativo'
  );
  await lanza(
    () => guardarSemana(S, { posts: [{ clave: '0-jose', pendientes: [{ texto: '¿Va Ismael?', quien: 'ismael' } as any] }] }),
    'no válido',
    'no se le puede dejar un pendiente a Ismael'
  );
  await guardarSemana(S, {
    posts: [{ clave: '0-jose', coautores: ['asier'], pendientes: [{ texto: '¿José Tomás va a la feria?', quien: 'jose' } as any] }],
  });
  const pj = (await leerSemana(S))?.posts.find((x: any) => x.clave === '0-jose');
  ok(pj?.coautores?.join(',') === 'asier' && pj?.pendientes?.[0]?.quien === 'jose', 'un post de José Tomás puede ser colaborativo y tener pendientes suyos');
  const p = (await leerSemana(S))?.posts.find((x: any) => x.clave === 'a-antigua');

  // ── Unipile: se encuentra solo por su nombre de LinkedIn ─────────────────
  ok(NOMBRE_EN_LINKEDIN.ismael === undefined, 'Ismael ya no tiene cuenta para publicar');
  ok(NOMBRE_EN_LINKEDIN.jose === 'José Tomás López Cifuentes', 'el nombre de LinkedIn de José Tomás');
  const conectada = (id: string, name: string, status = 'OK') => ({ id, name, type: 'LINKEDIN', sources: [{ status }] });
  const m = elegirCuentas([
    conectada('A-iker', 'Iker Galarza Rodríguez'),
    conectada('A-ismael', 'Ismael El Bekkar'),
    { id: 'A-correo', name: 'José Tomás López Cifuentes', type: 'MAIL', sources: [{ status: 'OK' }] },
    conectada('A-jose', 'José Tomás López Cifuentes'),
  ]);
  ok(m.iker === 'A-iker' && !('ismael' in m), 'la cuenta de Ismael ya no se busca aunque siga en Unipile');
  ok(m.jose === 'A-jose', 'la cuenta de LinkedIn de José Tomás se encuentra sola (y no la de correo)');
  ok(elegirCuentas([conectada('A-jose', 'Jose Tomas Lopez Cifuentes')]).jose === 'A-jose', 'sin tildes tambien es José Tomás');
  ok(elegirCuentas([conectada('A-jose', 'José Thomás López')]).jose === null, 'el nombre de Salescaling no es el de LinkedIn');
  ok(elegirCuentas([conectada('A-jose', 'José Tomás López Cifuentes', 'CREDENTIALS')]).jose === null, 'desconectada no vale');

  // ── Efecto abeja: solo entre fundadores ──────────────────────────────────
  ok(FUNDADORES.join(',') === 'iker,unai,asier', 'la ronda es de los tres fundadores');
  const idIsmael = p!.id;
  const n = await planificarAbeja(
    { id: idIsmael, cuenta: 'ismael', texto: 'Hola' },
    { ronda: { idioma: 'es', comentarios: [] }, automatica: true, azar: () => 0.5 }
  );
  const filas = (await pool.query(`SELECT COUNT(*)::int n FROM abeja_acciones WHERE semana_post_id = $1`, [idIsmael])).rows[0].n;
  ok(n === 0 && filas === 0, 'un post antiguo de Ismael no tiene ronda: ni aviso ni acciones');
  await lanza(() => ensayarRonda(idIsmael), 'entre los fundadores', 'el ensayo de la ronda de un post antiguo de Ismael lo explica');
  const idJose = pj!.id;
  const nj = await planificarAbeja(
    { id: idJose, cuenta: 'jose', texto: 'Hola' },
    { ronda: { idioma: 'es', comentarios: [] }, automatica: true, azar: () => 0.5 }
  );
  const filasJ = (await pool.query(`SELECT COUNT(*)::int n FROM abeja_acciones WHERE semana_post_id = $1`, [idJose])).rows[0].n;
  ok(nj === 0 && filasJ === 0, 'un post de José Tomás no tiene ronda: ni aviso ni acciones');
  await lanza(() => ensayarRonda(idJose), 'entre los fundadores', 'el ensayo de la ronda de un post de José Tomás lo explica');

  const idIker = sem!.posts.find((x: any) => x.cuenta === 'iker').id;
  await planificarAbeja(
    { id: idIker, cuenta: 'iker', texto: 'Hola' },
    { ronda: { idioma: 'es', comentarios: [] }, automatica: true, azar: () => 0.5 }
  );
  const actores = (await pool.query(`SELECT DISTINCT actor FROM abeja_acciones WHERE semana_post_id = $1 AND actor IS NOT NULL`, [idIker])).rows
    .map((r: any) => r.actor)
    .sort();
  ok(actores.join(',') === 'asier,iker,unai', `en la ronda de un fundador José Tomás no actua: ${actores.join(',')}`);
  const plan = planRonda({ autor: 'unai', orden: FUNDADORES.filter((c) => c !== 'unai'), ronda: null, automatica: true, azar: () => 0.5 });
  ok(!plan.some((a) => ['ismael', 'jose'].includes(a.actor as string)), 'el plan de la ronda no lleva a José Tomás ni a Ismael');

  await pool.query(`DELETE FROM semanas WHERE semana = $1`, [S]);
  console.log(fallos ? `\n${fallos} fallo(s)` : '\nTodo OK');
  await pool.end();
  process.exit(fallos ? 1 : 0);
})();
