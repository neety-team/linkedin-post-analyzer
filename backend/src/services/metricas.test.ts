// Test de las cuentas de la pestaña Métricas, sin base de datos. Se corre con:
//   cd backend && npx tsx src/services/metricas.test.ts
import assert from 'node:assert/strict';
import {
  rangoDelMes,
  semanasHasta,
  lunesDe,
  objetivoDelMes,
  validarObjetivo,
  evaluar,
  montarEmbudo,
  montarTarjeta,
  resumirNewsletter,
  ordenarPorDemos,
  altasDe,
  errorDeVisitas,
  notaVisitas,
  METRICAS,
  type FilaObjetivo,
  type PostMes,
} from './metricas';
import { variacionDelMes, fotoDeRespuesta, listasDeLaFoto } from './listasBrevo';
import { consultaTotal, consultaPorPublicacion, leerFilasPublicacion } from './visitasWeb';
import { esValorUtm, patronUtm } from './conversionesWeb';

// ── rangoDelMes ──
{
  // 1 de diciembre a las 13:00 en Madrid (12:00 UTC): media jornada del día 1 de 31.
  const ahora = new Date('2026-12-01T12:00:00Z');
  const r = rangoDelMes('2026-12', ahora);
  assert.equal(r.estado, 'en_curso');
  assert.equal(r.desde, '2026-12-01');
  assert.equal(r.hasta, '2026-12-31');
  assert.equal(r.hasta_datos, '2026-12-01');
  assert.ok(Math.abs(r.avance - 13 / 24 / 31) < 1e-9, `avance ${r.avance}`);

  const nov = rangoDelMes('2026-11', ahora);
  assert.equal(nov.estado, 'pasado');
  assert.equal(nov.hasta, '2026-11-30');
  assert.equal(nov.hasta_datos, '2026-11-30');
  assert.equal(nov.avance, 1);

  assert.equal(rangoDelMes('2027-01', ahora).estado, 'futuro');
  assert.equal(rangoDelMes('2028-02', ahora).hasta, '2028-02-29');
  // La medianoche de Madrid del día 1 aún es el 30 en UTC: ya es diciembre.
  assert.equal(rangoDelMes('2026-12', new Date('2026-11-30T23:30:00Z')).estado, 'en_curso');
}

// ── semanas ──
{
  assert.equal(lunesDe('2026-12-01'), '2026-11-30'); // martes → lunes 30
  assert.equal(lunesDe('2026-11-30'), '2026-11-30'); // lunes → el mismo
  assert.equal(lunesDe('2026-12-06'), '2026-11-30'); // domingo → lunes anterior

  const s = semanasHasta('2026-12-31', '2026-12-01', 8);
  assert.equal(s.length, 8);
  assert.equal(s[7].lunes, '2026-11-30');
  assert.equal(s[7].hasta_datos, '2026-12-01', 'la semana en curso se pide hasta hoy');
  assert.equal(s[7].en_curso, true);
  assert.equal(s[0].lunes, '2026-10-12');
  assert.equal(s[6].en_curso, false);
  assert.equal(s[6].hasta_datos, '2026-11-29');

  const nov = semanasHasta('2026-11-30', '2026-12-01', 8);
  assert.equal(nov[7].lunes, '2026-11-30', 'la última semana es la que contiene el último día del mes');
}

// ── objetivos ──
{
  const filas: FilaObjetivo[] = [
    { metrica: 'leads', mes: 'defecto', valor: 100, cambiado_por: null, cambiado_at: null },
    { metrica: 'leads', mes: '2027-01', valor: 150, cambiado_por: 'iker@neety.com', cambiado_at: null },
    { metrica: 'leads', mes: '2027-03', valor: 200, cambiado_por: 'iker@neety.com', cambiado_at: null },
  ];
  assert.equal(objetivoDelMes(filas, 'leads', '2026-12')?.valor, 100, 'antes de la primera fila con mes, el de por defecto');
  assert.equal(objetivoDelMes(filas, 'leads', '2027-01')?.valor, 150);
  assert.equal(objetivoDelMes(filas, 'leads', '2027-02')?.valor, 150, 'un mes sin fila usa la anterior');
  assert.equal(objetivoDelMes(filas, 'leads', '2027-06')?.valor, 200);
  assert.equal(objetivoDelMes(filas, 'altas', '2027-06'), null);

  assert.deepEqual(validarObjetivo({ metrica: 'leads', valor: 120, mes: '2026-12' }), { metrica: 'leads', mes: '2026-12', valor: 120 });
  assert.deepEqual(validarObjetivo({ metrica: 'visitas_web', valor: null }), { metrica: 'visitas_web', mes: 'defecto', valor: null });
  assert.match(String(validarObjetivo({ metrica: 'clics_enlace', valor: 100 })), /Métrica desconocida/);
  assert.equal(typeof validarObjetivo({ metrica: 'nada', valor: 1 }), 'string');
  assert.equal(typeof validarObjetivo({ metrica: 'leads', valor: -1 }), 'string');
  assert.equal(typeof validarObjetivo({ metrica: 'leads', valor: '100' }), 'string');
  assert.equal(typeof validarObjetivo({ metrica: 'leads', valor: 1, mes: '2026-13' }), 'string');
  assert.equal(typeof validarObjetivo({ metrica: 'nl_apertura', valor: 35 }), 'string', 'un porcentaje va en tanto por uno');
  assert.deepEqual(validarObjetivo({ metrica: 'nl_apertura', valor: 0.4 }), { metrica: 'nl_apertura', mes: 'defecto', valor: 0.4 });
}

// ── ritmo ──
{
  const acumula = { sentido: 'min' as const, acumula: true };
  const enCurso = { estado: 'en_curso' as const, avance: 0.5 };
  // Mitad de mes con 650.000 de objetivo: tocan 325.000.
  const delante = evaluar(400_000, 650_000, acumula, enCurso);
  assert.equal(delante.estado, 'delante');
  assert.equal(delante.esperado, 325_000);
  assert.equal(evaluar(300_000, 650_000, acumula, enCurso).estado, 'detras');
  assert.equal(evaluar(700_000, 650_000, acumula, enCurso).estado, 'cumplido');
  // Mes cerrado: cumplido o no, sin ritmo.
  const cerrado = evaluar(574_279, 650_000, acumula, { estado: 'pasado', avance: 1 });
  assert.equal(cerrado.estado, 'no_cumplido');
  assert.equal(cerrado.esperado, null);
  assert.ok(Math.abs((cerrado.avance ?? 0) - 574_279 / 650_000) < 1e-9);
  // Las tasas no tienen ritmo aunque el mes esté en curso.
  assert.equal(evaluar(0.4, 0.35, { sentido: 'min', acumula: false }, enCurso).estado, 'cumplido');
  assert.equal(evaluar(0.3, 0.35, { sentido: 'min', acumula: false }, enCurso).estado, 'no_cumplido');
  // Sin objetivo o sin dato.
  assert.equal(evaluar(719, null, acumula, enCurso).estado, 'sin_objetivo');
  assert.equal(evaluar(null, 100, acumula, enCurso).estado, 'sin_dato');
  // Bajas ('max'): bien mientras no se pase del ritmo.
  const max = { sentido: 'max' as const, acumula: true };
  assert.equal(evaluar(4, 10, max, enCurso).estado, 'delante');
  assert.equal(evaluar(6, 10, max, enCurso).estado, 'detras');
  assert.equal(evaluar(11, 10, max, enCurso).estado, 'no_cumplido');
}

// ── tarjeta ──
{
  assert.equal(METRICAS.find((m) => m.clave === 'clics_enlace'), undefined, 'los clics de LinkedIn ya no son una métrica (04/12)');
  const def = METRICAS.find((m) => m.clave === 'visitas_web')!;
  const filas: FilaObjetivo[] = [{ metrica: 'visitas_web', mes: 'defecto', valor: null, cambiado_por: 'inicial', cambiado_at: null }];
  const t = montarTarjeta(def, 719, null, filas, rangoDelMes('2026-11', new Date('2026-12-01T12:00:00Z')));
  assert.equal(t.valor, 719);
  assert.equal(t.sin_objetivo, 'Objetivo sin fijar hasta tener dos meses de dato');
  assert.equal(t.evaluacion.estado, 'sin_objetivo');
  const vacia = montarTarjeta(def, null, 'falta conectar la web', filas, rangoDelMes('2026-11', new Date('2026-12-01T12:00:00Z')));
  assert.equal(vacia.sin_dato, 'falta conectar la web');
}

// ── embudo ──
{
  const e = montarEmbudo({ impresiones: 574_279, visitas: 1_247, leads: 85, solicitudes: 17, con_hora: 14 });
  assert.deepEqual(e.map((p) => p.clave), ['impresiones', 'visitas', 'leads', 'solicitudes', 'con_hora', 'celebrada']);
  assert.equal(e[0].pct, null);
  assert.ok(Math.abs((e[1].pct ?? 0) - 1_247 / 574_279) < 1e-12);
  assert.equal(e[2].sobre, 'Visitas a neety.com');
  assert.ok(Math.abs((e[2].pct ?? 0) - 85 / 1_247) < 1e-12);
  assert.equal(e[3].sobre, 'Leads');
  assert.equal(e[4].sobre, 'Solicitudes de demo');
  assert.match(e[5].sin_dato || '', /CRM no guarda el post/);
  // Sin PostHog: el paso dice por qué y los leads se calculan sobre las impresiones.
  const sinPh = montarEmbudo({ impresiones: 1000, visitas: null, sin_visitas: 'sin dato, falta la clave de PostHog (POSTHOG_API_KEY)', leads: 10, solicitudes: null, con_hora: null });
  assert.match(sinPh[1].sin_dato || '', /POSTHOG_API_KEY/);
  assert.equal(sinPh[2].sobre, 'Impresiones');
  assert.equal(montarEmbudo({ impresiones: 10, visitas: null, leads: null, solicitudes: null, con_hora: null })[1].sin_dato, 'sin dato de PostHog');
  // Sin la web: los pasos de la web sin dato y sin %.
  const sinWeb = montarEmbudo({ impresiones: 10, visitas: 0, leads: null, solicitudes: null, con_hora: null });
  assert.equal(sinWeb[2].pct, null);
  assert.equal(sinWeb[1].pct, 0);
}

// ── visitas de PostHog ──
{
  const nov = rangoDelMes('2026-11', new Date('2026-12-04T09:00:00Z'));
  const oct = rangoDelMes('2026-10', new Date('2026-12-04T09:00:00Z'));
  const ene = rangoDelMes('2027-01', new Date('2026-12-04T09:00:00Z'));
  assert.match(errorDeVisitas(null, oct) || '', /desde el 07\/11\/2026/, 'antes de PostHog no hay dato');
  assert.equal(errorDeVisitas(null, ene), 'el mes no ha empezado');
  assert.match(errorDeVisitas({ configurado: false }, nov) || '', /POSTHOG_API_KEY/);
  assert.equal(errorDeVisitas({ configurado: true, error: 'PostHog respondió 401' }, nov), 'PostHog: PostHog respondió 401');
  const ok = { configurado: true as const, current: { visitas: 1247, personas: 1073, desde_posts: 1141, por_publicacion: [] }, por_post: {}, sin_casar: 0 };
  assert.equal(errorDeVisitas(ok, nov), null);
  assert.equal(notaVisitas(ok.current, nov), '1.073 personas · 1.141 con el enlace de un post · PostHog mide desde el 07/11');
  assert.equal(notaVisitas(ok.current, rangoDelMes('2026-12', new Date('2026-12-04T09:00:00Z'))), '1.073 personas · 1.141 con el enlace de un post');
  // Las consultas: fechas de Madrid con el último día incluido, y nada que no sea una fecha.
  const q = consultaTotal('2026-11-01', '2026-11-30');
  assert.match(q, /toDateTime\('2026-11-01 00:00:00', 'Europe\/Madrid'\)/);
  assert.match(q, /toDateTime\('2026-11-30 00:00:00', 'Europe\/Madrid'\) \+ INTERVAL 1 DAY/);
  assert.match(q, /utm_medium\), ''\) != 'dm'/, 'sin los mensajes privados');
  assert.throws(() => consultaPorPublicacion("2026-11-01' OR 1=1 --", '2026-11-30'));
  assert.deepEqual(leerFilasPublicacion([['mapa-andalucia', 'iker', 511, 463], [null, null, '3', 2]]), [
    { campana: 'mapa-andalucia', cuenta: 'iker', visitas: 511, personas: 463 },
    { campana: '', cuenta: null, visitas: 3, personas: 2 },
  ]);
}

// ── UTM para casar con el post ──
{
  assert.equal(esValorUtm('radar-espana-2026-11'), true);
  assert.equal(esValorUtm("x' OR 1=1"), false);
  assert.equal(esValorUtm(''), false);
  const re = new RegExp(patronUtm('utm_campaign', 'mapa-andalucia'), 'i');
  assert.ok(re.test('https://neety.com/blog/x?utm_source=linkedin&utm_campaign=mapa-andalucia&utm_content=iker'));
  assert.ok(re.test('…?utm_campaign=mapa-andalucia\nmás texto'));
  assert.ok(!re.test('…?utm_campaign=mapa-andalucia-01dic&utm_content=iker'), 'no casa con una campaña más larga');
  assert.ok(new RegExp(patronUtm('utm_content', 'iker'), 'i').test('&utm_content=iker'));
  assert.ok(!new RegExp(patronUtm('utm_content', 'iker'), 'i').test('&utm_content=iker-euskadi'));
}

// ── newsletter ──
{
  const enviados = [
    { id: 'a', clave: 'c15', numero: 15, fecha: '2026-11-24', hora: '09:05:00', asunto: 'uno', remitente: 'Iker',
      metricas: { entregados: 195, aperturas_reales: 63, apertura_real: 63 / 195, personas: 11, clic: 11 / 195, bajas: 1 } },
    { id: 'b', clave: 'radar', numero: null, fecha: '2026-11-27', hora: '17:00:00', asunto: 'dos', remitente: 'Iker',
      metricas: { entregados: 17, aperturas_reales: 15, apertura_real: 15 / 17, personas: 1, clic: 1 / 17, bajas: 0 } },
    { id: 'c', clave: 'oct', numero: 11, fecha: '2026-10-30', hora: '09:05:00', asunto: 'fuera', remitente: 'Kaixito',
      metricas: { entregados: 100, aperturas_reales: 50, apertura_real: 0.5, personas: 5, clic: 0.05, bajas: 2 } },
  ];
  const r = resumirNewsletter(enviados, [{ demos: 0 }, { demos: null }, { demos: 1 }], { desde: '2026-11-01', hasta: '2026-11-30' }, { apertura: 0.35, clic: 0.05 });
  assert.equal(r.correos.length, 2, 'solo los del mes');
  assert.equal(r.entregados, 212);
  assert.ok(Math.abs((r.apertura_media ?? 0) - 78 / 212) < 1e-12, 'media ponderada por entregados');
  assert.ok(Math.abs((r.clic_medio ?? 0) - 12 / 212) < 1e-12);
  assert.equal(r.bajas, 1);
  assert.equal(r.demos, 0, 'un null no suma, un 0 sí');
  assert.equal(r.correos[0].cumple_apertura, false);
  assert.equal(r.correos[0].cumple_clic, true);
  assert.equal(r.correos[1].cumple_apertura, true);
  assert.equal(r.correos[0].hora, '09:05');
  const vacio = resumirNewsletter([], [], { desde: '2026-12-01', hasta: '2026-12-31' }, { apertura: 0.35, clic: 0.05 });
  assert.equal(vacio.apertura_media, null);
  assert.equal(vacio.bajas, null);
}

// ── posts y altas ──
{
  const p = (id: string, solicitudes: number, con_hora: number, impresiones: number | null): PostMes => ({
    id, cuenta: 'x', publicado: '', del_mes: true, pilar: null, gancho: '', url: null, impresiones, visitas: null, solicitudes, con_hora,
  });
  const orden = ordenarPorDemos([p('a', 0, 0, 50_000), p('b', 1, 1, 10_000), p('c', 1, 0, 90_000), p('d', 0, 0, null)]);
  assert.deepEqual(orden.map((x) => x.id), ['b', 'c', 'a', 'd']);
  // A igualdad de demos, primero el que trae más visitas, aunque tenga menos impresiones.
  const conVisitas = ordenarPorDemos([{ ...p('a', 0, 0, 90_000), visitas: 3 }, { ...p('b', 0, 0, 5_000), visitas: 500 }]);
  assert.deepEqual(conVisitas.map((x) => x.id), ['b', 'a']);

  assert.deepEqual(altasDe({ 'webinar-clientes-ia': 14, newsletter: 8, radar: 33, mapas: 36, contacto: 2 }), { total: 77, newsletter: 8, radar: 33, mapas: 36 });
  assert.deepEqual(altasDe({}), { total: 0, newsletter: 0, radar: 0, mapas: 0 });
  assert.equal(altasDe(null), null);
}

// ── foto de las listas de Brevo ──
{
  assert.deepEqual(listasDeLaFoto(undefined), [15, 27, 28]);
  assert.deepEqual(listasDeLaFoto('15, 30'), [15, 30]);
  assert.deepEqual(listasDeLaFoto('nada'), [15, 27, 28]);
  assert.deepEqual(fotoDeRespuesta(27, { name: 'Radar', totalSubscribers: 32, uniqueSubscribers: 34, totalBlacklisted: 2 }), {
    lista: 27, nombre: 'Radar', suscritos: 32, unicos: 34, bloqueados: 2,
  });
  assert.equal(fotoDeRespuesta(27, {}).suscritos, null);

  const f = (dia: string, lista: number, suscritos: number, bloqueados = 0) => ({ dia, lista, nombre: `L${lista}`, suscritos, bloqueados });
  const filas = [f('2026-11-30', 15, 110, 15), f('2026-12-01', 15, 112, 16), f('2026-12-10', 15, 130, 18), f('2026-12-05', 27, 32), f('2026-12-09', 27, 40, 1)];
  const v = variacionDelMes(filas, [15, 27, 28], '2026-12-01', '2026-12-31');
  assert.equal(v[0].variacion, 20, 'desde la última foto anterior al mes');
  assert.equal(v[0].variacion_bloqueados, 3);
  assert.equal(v[0].parcial, false);
  assert.equal(v[1].variacion, 8);
  assert.equal(v[1].parcial, true, 'sin foto anterior, desde la primera del mes');
  assert.equal(v[2].variacion, null);
  assert.equal(v[2].hasta, null);
  // Una sola foto: no hay variación.
  assert.equal(variacionDelMes([f('2026-12-01', 15, 112)], [15], '2026-12-01', '2026-12-31')[0].variacion, null);
}

console.log('metricas.test: ok');
