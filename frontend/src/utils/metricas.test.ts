// Test del formato de la pestaña Métricas. Sin runner en el frontend, se corre con
// el tsx del backend:
//   cd backend && npx tsx ../frontend/src/utils/metricas.test.ts
import assert from 'node:assert/strict';
import { valorTexto, compacto, aEntrada, deEntrada, textoEstado, anchosEmbudo, diaCorto, conSigno, mesCorto } from './metricas';

assert.equal(valorTexto(574279, 'numero'), (574279).toLocaleString('es-ES'));
assert.equal(valorTexto(0.35, 'porcentaje'), '35,0 %');
assert.equal(valorTexto(null, 'numero'), '—');

assert.equal(compacto(574279), '574 mil');
assert.equal(compacto(1250000), '1,3 M');
assert.equal(compacto(2000), '2 mil');
assert.equal(compacto(1500), '1,5 mil');
assert.equal(compacto(14), '14');
assert.equal(compacto(null), '—');

assert.equal(aEntrada(0.35, 'porcentaje'), '35');
assert.equal(aEntrada(0.055, 'porcentaje'), '5,5');
assert.equal(aEntrada(650000, 'numero'), '650000');
assert.equal(aEntrada(null, 'numero'), '');
assert.equal(deEntrada('35', 'porcentaje'), 0.35);
assert.equal(deEntrada('5,5 %', 'porcentaje'), 0.055);
assert.equal(deEntrada('650.000', 'numero'), 650000);
assert.equal(deEntrada('650000', 'numero'), 650000);
assert.equal(deEntrada('  ', 'numero'), null);
assert.ok(Number.isNaN(deEntrada('mucho', 'numero')));

assert.deepEqual(textoEstado({ avance: 0.6, esperado: 300, estado: 'delante' }, 'numero', true), { texto: 'Por delante del ritmo', tono: 'bien' });
assert.equal(textoEstado({ avance: 0.2, esperado: 300, estado: 'detras' }, 'numero', true).tono, 'mal');
assert.equal(textoEstado({ avance: 1.1, esperado: null, estado: 'cumplido' }, 'porcentaje', true).texto, 'Por encima del objetivo');
assert.equal(textoEstado({ avance: 0.9, esperado: null, estado: 'no_cumplido' }, 'numero', false).texto, 'Objetivo no cumplido');
assert.equal(textoEstado({ avance: null, esperado: null, estado: 'sin_objetivo' }, 'numero', true).tono, 'neutro');

{
  const a = anchosEmbudo([574279, 719, null, 85, 17, 14, null]);
  assert.equal(a[0], 1);
  for (let i = 1; i < a.length; i++) assert.ok(a[i] <= a[i - 1] + 1e-12, `el embudo no se ensancha (${i})`);
  assert.equal(a[2], a[1], 'el paso sin dato toma el ancho del anterior');
  assert.equal(a[6], a[5]);
  assert.ok(a[5] >= 0.22);
  assert.deepEqual(anchosEmbudo([null, null]), [1, 1]);
  assert.equal(anchosEmbudo([100, 0])[1], 0.22);
}

assert.equal(diaCorto('2026-11-30'), '30 nov');
assert.equal(mesCorto('2026-12'), 'dic 2026');
assert.equal(conSigno(20), '+20');
assert.equal(conSigno(-3), '−3');
assert.equal(conSigno(0), '0');
assert.equal(conSigno(null), '—');

console.log('metricas (frontend).test: ok');
