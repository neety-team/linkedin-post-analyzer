/**
 * Prueba de las tres capas que arreglan la MONOTONIA DE LA APERTURA en las
 * respuestas a comentarios (Iker, 2026-09-15).
 *
 * Es el gemelo de `scripts/test-validador.py`: no llama al modelo, comprueba
 * lo DETERMINISTA — que el detector caza lo que tiene que cazar, que no caza lo
 * que no, que el arranque se sortea SIEMPRE y que la memoria de tanda excluye
 * lo ya usado. Lo que no puede probar es la salida del modelo; eso se ve en la
 * herramienta.
 *
 *   npx tsx src/scripts/testAperturas.ts
 */
import { escribeSobrio, detectarAperturaGenerica, detectarRespuestaBorde, faltaElGracias, faltaElReconocimiento, respuestaAHostilMal, tomaEnSerioLaBroma, esEstirada, limitarEstiradas, contarEstiradas, ponerEmojiAlFinal, quitarEmojis, comillasDeArranque, problemaDeEstilo, estirarUna, desestirarTodo, buildPrompt, recordarApertura, quitarComaAntesDeY, forzarEstirada, asentimientosAlPrincipio, incisoDeAsentir, alargadaFueraDeSitio, quitarIncisosSueltos, daPorHechoQueViene, inventaCondicionesDelEvento, graciasSeco, ponerTildesSeguras, eventoInventado, recortarEventoInventado, recortarFraseDelEvento, normalizarNombreInicial } from '../services/replyGenerator';
import { primerasDos, aperturaHueca, criticaNuestroPost } from '../services/commentGenerator';

let fallos = 0;
const io_leer = () => require('fs').readFileSync(require('path').join(__dirname, '../services/replyGenerator.ts'), 'utf8') as string;
const ok = (cond: boolean, label: string, extra = '') => {
  console.log(`  ${cond ? 'ok  ' : 'FALLA'}  ${label}${extra ? ` — ${extra}` : ''}`);
  if (!cond) fallos++;
};

// 1. LO QUE TIENE QUE CAZAR. Las 8 primeras son las que Iker nombro el 15/09;
//    las demas son aperturas REALES de comentarios nuestros ya publicados,
//    sacadas de Unipile ese mismo dia (15 de 19 abrian con una abstraccion).
console.log('\n1 · aperturas que DEBEN saltar');
const MALAS = [
  'Lo más importante aquí es el criterio.',
  'Lo más crucial no es la herramienta.',
  'Lo más clave llega después.',
  'Lo que nadie dice es que cuesta meses.',
  'Lo que nadie sabe es lo que cuesta.',
  'La clave está en a quién llamas.',
  'El secreto no es llamar más.',
  'Exactamente eso, y encima cuesta meses.',
  'La eficiencia comercial no está en ampliar el mercado.',
  'La diferencia es que uno vende y el otro no.',
  'Lo curioso es que a casi nadie le pasa.',
  'La verdad es que cuesta más de lo que parece.',
  'Al final del día lo que cuenta es el pedido.',
];
for (const m of MALAS) ok(detectarAperturaGenerica(m) !== null, m.slice(0, 44));

// 2. LO QUE NO PUEDE SALTAR. Falsos positivos = respuestas buenas tumbadas, que
//    es peor que el problema: el detector solo mira el ARRANQUE, asi que estas
//    mismas palabras a mitad de frase tienen que pasar.
console.log('\n2 · aperturas buenas que NO pueden saltar');
const BUENAS = [
  'justo, y encima lo pagas dos veces.',
  'eso es, a mí me costó tres semanas.',
  'tal cual, el teléfono no lo coge nadie.',
  'Casi siempre acaba igual, con la lista sin tocar.',
  'Nadie descuelga a la primera.',
  '¿Y cuánto tardas en dar con el que firma?',
  'El comercial que más cierra es el que menos llama, lo más curioso es eso.',
  'Tacharlos es lo que de verdad cuesta.',
];
for (const b of BUENAS) ok(detectarAperturaGenerica(b) === null, b.slice(0, 44), detectarAperturaGenerica(b) || '');

// 3. EL NOMBRE DE QUIEN COMENTA NO CUENTA. Toda respuesta abre con el nombre
//    (RULE 5), asi que sin quitarlo el detector no veria nunca la apertura.
console.log('\n3 · el nombre del comentarista se ignora');
ok(detectarAperturaGenerica('Ana Pérez lo más importante es el criterio.', 'Ana Pérez') !== null, 'con nombre delante, salta igual');
ok(detectarAperturaGenerica('Ana Pérez justo, eso mismo.', 'Ana Pérez') === null, 'con nombre delante, la buena no salta');

// 4. EL ARRANQUE SE SORTEA SIEMPRE. Antes solo se decidia la palabra cuando la
//    respuesta asentia (1 de 8 movimientos): el resto lo elegia el modelo, y un
//    modelo elige siempre igual.
console.log('\n4 · el arranque va en el 100% de los prompts, y rota');
const base = {
  postContent: 'post', commentText: 'comentario', commenterName: 'Ana Pérez',
  commenterHeadline: null, authorName: 'Iker',
  authorVoice: { voice_style: null, worldview: null, signature_moves: null, avoid: null },
};
const arranques = new Set<string>();
let conArranque = 0;
for (let i = 0; i < 400; i++) {
  const { prompt, arranque } = buildPrompt(base as any, 'medio');
  if (prompt.includes('ARRANQUE OBLIGATORIO')) conArranque++;
  arranques.add(arranque);
}
ok(conArranque === 400, 'los 400 prompts llevan arranque obligatorio', `${conArranque}/400`);
ok(arranques.size >= 8, 'el sorteo reparte entre 8 arranques o mas', `${arranques.size} distintos`);

// 4b. LA VOZ DE IKER (2026-12-02): racional y sencilla, palabras enteras y
//     emoji solo a veces, menos aun a quien escribe sobrio.
console.log('\n4b · voz de Iker: sin alargar, sin efecto y copiando el registro');
{
  let estiradas = 0, emojiSobrio = 0, emojiVivo = 0;
  const arr = new Set<string>();
  const gracias = new Set<string>();
  for (let i = 0; i < 2000; i++) {
    const s = buildPrompt({ ...base, commentText: 'Comparar con Serbia no dice gran cosa' } as any, 'cercano');
    const v = buildPrompt({ ...base, commentText: 'Gran post Iker!! 👏' } as any, 'cercano');
    if (s.estirar || v.estirar) estiradas++;
    if (s.conEmoji) emojiSobrio++;
    if (v.conEmoji) emojiVivo++;
    arr.add(s.arranque);
    gracias.add(v.thanks);
  }
  ok(estiradas === 0, 'nunca toca alargar una palabra', String(estiradas));
  ok(emojiSobrio < 320, 'a un comentario sobrio casi nunca le toca emoji', `${emojiSobrio}/2000`);
  ok(emojiVivo > 600 && emojiVivo < 1000, 'a uno efusivo, a veces', `${emojiVivo}/2000`);
  ok(arr.size >= 5, 'y el arranque sigue rotando', `${arr.size} distintos`);
  ok(![...arr].some((a) => a.startsWith('una negacion') || a.startsWith('una reaccion')), 'sin arranques de golpe de efecto');
  ok(![...gracias].some((g) => /graciaa|cariño|plain/.test(g)), 'los gracias van con la palabra entera', [...gracias].join(' · '));
  ok(escribeSobrio('No entiendo el motivo.') && !escribeSobrio('Grande!') && !escribeSobrio('jajaja muy bueno'), 'escribeSobrio distingue el registro');
  ok(!faltaElReconocimiento('No entiendo el motivo', 'Ana Pérez quizá no lo expliqué bien, la idea era comparar con un país entero.'), '"quizá no lo expliqué bien" cuenta como reconocer');
}

// 5. MEMORIA DE TANDA. Es lo que evita que 20 respuestas del mismo post abran
//    parecido: cada llamada es independiente y no sabe que dijo la anterior.
console.log('\n5 · memoria de tanda por post');
const post = 'post-de-prueba';
const sinMemoria = buildPrompt({ ...base, postId: post } as any, 'cercano').prompt;
ok(!sinMemoria.includes('EN ESTE MISMO POST'), 'sin aperturas previas no se mete la lista');
recordarApertura(post, 'Casi siempre acaba igual');
const conMemoria = buildPrompt({ ...base, postId: post } as any, 'cercano').prompt;
ok(conMemoria.includes('EN ESTE MISMO POST'), 'con una apertura previa, se prohibe');
ok(conMemoria.includes('Casi siempre acaba igual'), 'y se le dice cual fue');
const otroPost = buildPrompt({ ...base, postId: 'otro' } as any, 'cercano').prompt;
ok(!otroPost.includes('EN ESTE MISMO POST'), 'la memoria es POR post, no global');

// 6. COMENTARIOS DE APOYO. La deteccion de choque es lo que impide que los
//    cinco se lean como una sola mano: los pegan cinco personas distintas.
console.log('\n6 · comentarios de apoyo: choque de aperturas');
const tanda = [
  'La eficiencia comercial no está en ampliar el mercado.',
  'La eficiencia mejora cuando quitas capas.',
  'Me ha pasado lo mismo con mi cartera.',
];
const conteo = new Map<string, number>();
for (const c of tanda) conteo.set(primerasDos(c), (conteo.get(primerasDos(c)) || 0) + 1);
const choques = [...conteo.entries()].filter(([, v]) => v > 1).map(([k]) => k);
ok(choques.length === 1 && choques[0] === 'la eficiencia', 'caza los dos que abren igual', choques.join(', '));
ok(primerasDos('¡Qué bueno! Me ha pasado.') === 'que bueno', 'normaliza tildes y signos');
ok(tanda.filter((c) => detectarAperturaGenerica(c)).length === 2, 'y marca las dos abstracciones de la tanda');

// 7. TONO. Las dos familias salen de casos reales que Iker devolvio el 15/09.
console.log('\n7 · respuestas bordes o que niegan el post');
const BORDES = [
  'Rubén Carrasco casi siempre que un post no se entiende es porque no va dirigido a ti y eso no es malo para ninguno de los dos...',
  'Ana Pérez en ningún momento hemos hablado de peso.',
  'Ana Pérez yo no he dicho eso en el post.',
  'Ana Pérez si lo pillas, lo pillas.',
  'Ana Pérez no va de eso, va de otra cosa.',
  'Ana Pérez el chiste se explica solo.',
  'Ana Pérez no sale nada de peso en la publicación.',
];
for (const b of BORDES) ok(detectarRespuestaBorde(b) !== null, b.slice(0, 48), detectarRespuestaBorde(b) || 'NO LO CAZA');

console.log('\n7b · respuestas comprensivas que NO pueden saltar');
const BUENAS_TONO = [
  'Rubén Carrasco no pasa nada, va de que el compañero ve 4.797€ fuera de la cuenta y se piensa que es un viaje, y resulta ser la renovación de las herramientas.',
  'Ana Pérez normal que chirríe, entiendo que suene así y no era la intención.',
  'Ana Pérez culpa mía que me quedó enrevesado, te lo cuento en corto.',
  'Ana Pérez tomo nota, la próxima la cuento mejor.',
];
for (const b of BUENAS_TONO) ok(detectarRespuestaBorde(b) === null, b.slice(0, 48), detectarRespuestaBorde(b) || '');

// 8. Los dos fallos que destapo la prueba real contra produccion del 15/09.
console.log('\n8 · el "pero va de lo contrario" y el elogio sin gracias');
ok(detectarRespuestaBorde('Javier Mena entiendo la lectura, pero el post va justo de lo contrario, de que 4.797€ es la peor inversión...') !== null,
   'caza el reconocimiento con "pero" que le da la vuelta');
ok(detectarRespuestaBorde('Javier Mena entiendo que suene así, la idea era reírse del gasto y no de quien lo paga.') === null,
   'y NO caza el reconocimiento honesto');
ok(faltaElGracias('Brutal, de los mejores posts que he visto este mes', 'Luis Peña ¿has visto la cara de alguien cuando llega el cobro...') === true,
   'caza el elogio sin gracias');
ok(faltaElGracias('Brutal, de los mejores posts que he visto este mes', 'Luis Peña graciaas, y encima el mes que viene toca otra vez.') === false,
   'y NO salta si agradece');
ok(faltaElGracias('Y luego la herramienta no la usa nadie', 'Sara Ortiz exactoo y encima te toca defender el gasto.') === false,
   'ni cuando el comentario no es un elogio');

console.log('\n9 · peloteo hueco en los comentarios de apoyo');
for (const [c, esp] of [
  ['Buena reflexión. 12 meses de cuota no reemplazan una conversación real.', true],
  ['Muy buen punto, y encima cuesta el doble.', true],
  ['Totalmente de acuerdo con esto.', true],
  ['Yo también he caído en renovar sin pensar.', false],
  ['Ninguna herramienta te da lo que da estar en la sala.', false],
  ['¿Cuántas renovaciones automáticas nadie ha revisado?', false],
] as [string, boolean][]) {
  ok(aperturaHueca(c) === esp, `${esp ? 'hueca' : 'buena'}: ${c.slice(0, 40)}`);
}

console.log('\n10 · un comentario de apoyo no deja mal nuestra propia publicacion');
for (const [c, esp] of [
  ['El flujo parece demasiado perfecto para producción, objeción, respuesta y reunión cerrada. Bonita demo.', true],
  ['En la vida real esto no pasa casi nunca.', true],
  ['Me cuesta creer que salga tan redondo.', true],
  ['Suena a demo, pero se entiende la idea.', true],
  ['Y encima pasa que luego nadie revisa la renovación.', false],
  ['Yo también he caído en renovar sin pensar.', false],
  ['Ninguna herramienta te da lo que da estar en la sala.', false],
] as [string, boolean][]) {
  ok(criticaNuestroPost(c) === esp, `${esp ? 'critica' : 'apoya '}: ${c.slice(0, 44)}`);
}

console.log('\n11 · el que no entiende: primero se le quita hierro');
ok(faltaElReconocimiento('No entiendo este post',
   'Rubén Carrasco la factura de 4.797€ llega al chat del equipo, que piensa que es un viaje...') === true,
   'caza la que explica bien pero entra a saco');
ok(faltaElReconocimiento('No entiendo este post',
   'Rubén Carrasco no pasa nada, la broma es que la factura parecía un viaje y era la renovación.') === false,
   'y NO salta con "no pasa nada"');
ok(faltaElReconocimiento('no lo pillo la verdad',
   'Marta Ruiz culpa mía, te lo cuento en corto.') === false, 'ni con "culpa mía"');
ok(faltaElReconocimiento('Y luego la herramienta no la usa nadie',
   'Sara Ortiz exactoo y encima toca defender el gasto.') === false,
   'ni cuando el comentario no dice que no entienda');

console.log('\n12 · describir la foto sin verla');
for (const [c, esp] of [
  ['Rubén Carrasco normal, en la imagen se ven dos mensajes de alguien que cree que...', true],
  ['Rubén Carrasco la foto muestra una factura de renovación.', true],
  ['Rubén Carrasco culpa mía, en el meme sale el jefe preguntando.', true],
  ['Rubén Carrasco no pasa nada, la broma es que esos 4.797€ parecían un viaje y eran la renovación anual.', false],
  ['Marta Ruiz normal, te lo cuento, va de que la sorpresa no era Bali sino la cuota.', false],
] as [string, boolean][]) {
  ok((detectarRespuestaBorde(c) !== null) === esp, `${esp ? 'describe' : 'correcta'}: ${c.slice(0, 46)}`);
}

console.log('\n13 · la respuesta nunca es una pregunta');
ok(detectarRespuestaBorde('Mario Carrillo ¿y cuántas veces crees que el mejor discurso ni siquiera llega a sonar?') !== null, 'caza la del caso real');
ok(detectarRespuestaBorde('Tomás Vidal ¿caro comparado con qué, con 12 meses sin ver una cara?') !== null, 'caza la retórica');
ok(detectarRespuestaBorde('Mario Carrillo tal cual, el mejor discurso no llega a sonar si en recepción solo tienes un cargo.') === null, 'deja pasar la de apoyo');

ok(detectarRespuestaBorde('Pablo Sanz no era una herramienta, era la renovación del evento presencial de Donostia...') !== null, 'caza "no era X, era Y" sobre el post');
ok(detectarRespuestaBorde('Pablo Sanz eso es lo de menos, lo que duele son los 12 meses pagados sin ver a nadie.') === null, 'y deja pasar la que no corrige');

// 14. Las 4 que salieron mal en la prueba de estres del 16/09.
ok(respuestaAHostilMal('Otro post vendiendo humo', 'Sergio Vela el humo no tacha nombres de una lista, los acumula.'), 'caza el zasca al comentario hostil');
ok(respuestaAHostilMal('Vaya tontería de post', 'Raúl Gómez puede ser, pero a quien le duele es a quien paga 12 meses.'), 'caza el "puede ser, pero"');
ok(!respuestaAHostilMal('Otro post vendiendo humo', 'Sergio Vela respeto la opinión, entiendo que no te encaje.'), 'deja pasar la respetuosa');
ok(detectarRespuestaBorde('Álvaro Ruiz no, está en el post con nombres, fechas y el número de llamadas exacto.') !== null, 'caza "está en el post"');
ok(detectarRespuestaBorde('Álvaro Ruiz es todo real, me pasó tal cual.') !== null, 'caza afirmar que la historia es real');
ok(detectarRespuestaBorde('Lucía Martín normal, y si no sabes que en ese evento están los que firman...') !== null, 'caza "si no sabes"');
ok(faltaElReconocimiento('Qué post más largo, no he llegado al final', 'Nuria Sanz el final es donde está el golpe...'), 'caza el "pues léetelo"');
ok(!faltaElReconocimiento('Qué post más largo, no he llegado al final', 'Nuria Sanz me he enrollado, te lo resumo, lo que no vale no se llama.'), 'deja pasar la que da la razón');

ok(detectarRespuestaBorde('Mario Carrillo tal cual, el problema es real y encima lo pagas dos veces.') === null, 'no confunde "el problema es real" con afirmar la historia');

// 15. Una sola palabra alargada, emojis y comillas (Iker, 2026-09-16).
console.log('\n15 · alargar vocales: solo una palabra, y sin romper las normales');
for (const w of ['clarooo', 'siii', 'buenoo', 'nooo', 'bieeen', 'graciass', 'muuy', 'totaaal', 'geniaaal'])
  ok(esEstirada(w), `detecta ${w}`);
for (const w of ['Neety', 'feedback', 'Google', 'lee', 'cree', 'desee', 'coordinar', 'leer', 'zoo', 'clientes', 'business', 'Aaron'])
  ok(!esEstirada(w), `no toca ${w}`);
ok(limitarEstiradas('clarooo, y siii genial') === 'clarooo, y si genial', 'deja solo la primera', limitarEstiradas('clarooo, y siii genial'));
ok(limitarEstiradas('buenoo, con feedback de Neety') === 'buenoo, con feedback de Neety', 'no toca lo que no es estirado');
ok(contarEstiradas('nooo, y encima muuy caro') === 2, 'cuenta dos');
ok(ponerEmojiAlFinal('tal cual').endsWith('🙌') || /\p{Extended_Pictographic}/u.test(ponerEmojiAlFinal('tal cual')), 'pone emoji si falta');
ok(ponerEmojiAlFinal('tal cual 🔥') === 'tal cual 🔥', 'no duplica el emoji');
ok(quitarEmojis('respeto la opinión 🙌') === 'respeto la opinión', 'quita emojis para Unai');
console.log('\n15b · comillas y longitud');
ok(comillasDeArranque('"Sin nombre no paso." Tres palabras que explican más.') === 'Sin nombre no paso.', 'detecta el arranque con comillas');
ok(comillasDeArranque('Recepción filtra antes de oírte.') === null, 'no salta sin comillas');
ok(problemaDeEstilo('Qué bueno', 'Ana Pérez "Sin nombre no paso." lo resume todo', 'Ana Pérez') !== null, 'caza comillas que no citan al que comenta');
ok(problemaDeEstilo('sin nombre no paso, así de claro', 'Ana Pérez "sin nombre no paso" lo resume todo', 'Ana Pérez') === null, 'deja pasar si cita al que comenta');
ok(problemaDeEstilo('Qué bueno', 'Ana Pérez ' + 'x'.repeat(200), 'Ana Pérez') !== null, 'caza la respuesta demasiado larga');
ok(problemaDeEstilo('x'.repeat(400), 'Ana Pérez ' + 'x'.repeat(200), 'Ana Pérez') === null, 'con un parrafazo se permite más');

ok(limitarEstiradas('la lista al final encogeee más') === 'la lista al final encoge más', 'un verbo en mitad de la frase no se queda alargado', limitarEstiradas('la lista al final encogeee más'));
ok(limitarEstiradas('encogeee y clarooo') === 'encoge y claro', 'detras de un verbo no se queda ninguna (18/09)', limitarEstiradas('encogeee y clarooo'));
ok(faltaElGracias('Muy buena historia', 'Rosa Marín la lista al final encoge más de lo que uno espera.'), 'caza "Muy buena historia" sin gracias');

ok(estirarUna('claro, y la lista encoge') === 'clarooo, y la lista encoge', 'alarga la palabra de reaccion', estirarUna('claro, y la lista encoge'));
// LOS DOS SITIOS (Iker, 2026-09-18): primera palabra, o en la primera frase
// antes de una coma. "una frase, buenooo, y otra frase" suena fatal.
console.log('\n15c · la alargada solo va en sus dos sitios');
ok(limitarEstiradas('la lista encoge sola, buenooo, y luego otra cosa') === 'la lista encoge sola, bueno, y luego otra cosa', 'quita la que va entre dos comas en mitad', limitarEstiradas('la lista encoge sola, buenooo, y luego otra cosa'));
ok(limitarEstiradas('la lista encoge. Clarooo, luego otra') === 'la lista encoge. Claro, luego otra', 'quita la de la segunda frase');
ok(limitarEstiradas('siii, la lista encoge') === 'siii, la lista encoge', 'deja la primera palabra');
ok(limitarEstiradas('pues siii, la lista encoge') === 'pues siii, la lista encoge', 'deja la de antes de la primera coma');
ok(limitarEstiradas(' clarooo que encoge') === ' clarooo que encoge', 'primera palabra aunque no lleve coma (cuerpo tras el nombre)');
ok(limitarEstiradas('perfectooo y la excusa tapa algo') === 'perfecto y la excusa tapa algo', 'primera palabra sin pausa detras no vale');
ok(limitarEstiradas('clarooo que tapa algo') === 'clarooo que tapa algo', 'pero "claro que" si');
ok(limitarEstiradas('apúntate ciertooo, que el evento') === 'apúntate cierto, que el evento', 'segunda posicion detras de un verbo no vale');
ok(limitarEstiradas('uff siii, que el evento') === 'uff siii, que el evento', 'detras de una muletilla si');
ok(estirarUna('la lista encoge, y queda muy bien, claro') === 'la lista encoge, y queda muy bien, claro', 'no alarga una de reaccion lejos del arranque');
ok(estirarUna('pues claro, la lista encoge') === 'pues clarooo, la lista encoge', 'alarga la de antes de la primera coma');
{
  const r = forzarEstirada('la lista encoge, bien dicho', 2, 'claro', false);
  ok(r === 'clarooo, la lista encoge, bien dicho', 'si no hay sitio, abre con la sorteada ya alargada', r);
  ok(forzarEstirada('la lista encoge', 2, 'tal cual', false) === 'tal cuaaal, la lista encoge', 'alarga "tal cual" en la ultima', forzarEstirada('la lista encoge', 2, 'tal cual', false));
}
{
  const r = forzarEstirada('ese es el tema claro y el precio es la excusa', 2, 'claro', false);
  ok(!/^claro/.test(r) && contarEstiradas(r) === 1, 'si la frase ya dice la palabra, abre con otra', r);
  ok(forzarEstirada('la lista encoge', 2, 'claro', true) === 'pues clarooo, la lista encoge', 'a veces detras de un pues', forzarEstirada('la lista encoge', 2, 'claro', true));
  ok(/^Pues /.test(forzarEstirada('La lista encoge', 2, 'Clarooo', true)), 'en Google Chat, con mayuscula');
  ok(limitarEstiradas(forzarEstirada('la lista encoge', 2, 'claro', true)) === 'pues clarooo, la lista encoge', 'y el limpiado la respeta');
}
{
  let mal = 0;
  const frases = ['Mira, la lista encoge sola, buenooo, y luego otra', 'totalmente. Y bieeen dicho, siii', 'la clave, clarooo, es el contexto'];
  for (const f of frases) for (let k = 0; k < 30; k++) {
    const r = forzarEstirada(limitarEstiradas(f), 2, 'justo');
    const w = (r.match(/\p{L}+/gu) || []).find(esEstirada) || '';
    const i = r.indexOf(w);
    const previas = (r.slice(0, i).match(/\p{L}+/gu) || []).length;
    if (contarEstiradas(r) !== 1 || /[.!?]/.test(r.slice(0, i)) || previas > 2) mal++;
  }
  ok(mal === 0, 'tras el limpiado, siempre una y siempre en su sitio', String(mal));
}
ok(estirarUna('claro', 1) === 'claroo', 'en Unai, una sola letra de mas');
ok(estirarUna('gracias por decirlo') === 'graciaas por decirlo', 'alarga el gracias', estirarUna('gracias por decirlo'));
ok(estirarUna('la lista encoge sola') === 'la lista encoge sola', 'no fuerza si no hay palabra de reaccion');
ok(estirarUna('sí, y encima clarooo') === 'sí, y encima clarooo', 'no alarga si ya hay una');
ok(ponerEmojiAlFinal('tal cual 🔥', '🙌') === 'tal cual 🙌', 'cambia el emoji por el sorteado');

ok(desestirarTodo('clarooo, y juuusto eso, graciaas') === 'claro, y justo eso, gracias', 'sin sorteo de alargar no queda ninguna', desestirarTodo('clarooo, y juuusto eso, graciaas'));
ok(daPorHechoQueViene('Gran post', 'Unai Sanz gracias por decirlo, nos vemos el jueves en Donostia.'), 'caza "nos vemos el jueves"');
ok(daPorHechoQueViene('Me lo apunto', 'Carlos Vidal te esperamos el jueves en Donostia 😄'), 'caza "te esperamos el jueves" (17/09)');
ok(detectarRespuestaBorde('Unai Sanz gracias por decirlo, el jueves en Donostia hablamos justo de esto.') === null, 'deja pasar mencionar el evento sin dar por hecho que va');

ok(estirarUna('muy bien dicho') === 'muuuy bien dicho' || estirarUna('muy bien dicho') === 'muy bieeen dicho', 'estira la ultima vocal aunque acabe en consonante', estirarUna('muy bien dicho'));

// Maximo UNA alargada en cualquier caso (Iker, 2026-09-16)
ok(esEstirada('bieen') && esEstirada('vaale') && esEstirada('buueno'), 'la doble e/a/u interior de una palabra de reaccion cuenta como alargada');
ok(!esEstirada('leer') && !esEstirada('llevar') && !esEstirada('creer'), 'las dobles legitimas no cuentan');
ok(contarEstiradas(limitarEstiradas('claroo y bieen dicho')) <= 1, 'claroo y bieen se queda en una como mucho', limitarEstiradas('claroo y bieen dicho'));
{
  const colapsa = (t: string) => t.replace(/(\p{Ll})\1{2,}/gu, '$1$1');
  const frases = ['clarooo y bieeen, siii', 'nooo, buenooo, graciaas', 'claro, bien, sí, vale, genial y muy justo', 'vaaale, total, suuuper bieen', 'síííí y clarooo 🙌'];
  let peor = 0;
  for (const f of frases) for (let k = 0; k < 40; k++) for (const letras of [1, 2]) {
    const r = colapsa(estirarUna(limitarEstiradas(f), letras));
    peor = Math.max(peor, contarEstiradas(r));
    const r2 = estirarUna(limitarEstiradas(f), letras);
    peor = Math.max(peor, contarEstiradas(r2));
  }
  ok(peor <= 1, 'ninguna combinacion de frase, voz y sorteo deja dos alargadas', String(peor));
}

// Google Chat 16/09: punto antes del emoji, coma antes de "y" y 0 de 5 alargadas
ok(ponerEmojiAlFinal('Eso también hay que contarlo.', '👏') === 'Eso también hay que contarlo 👏', 'nunca un punto antes del emoji', ponerEmojiAlFinal('Eso también hay que contarlo.', '👏'));
ok(ponerEmojiAlFinal('Eso también hay que contarlo. 👏') === 'Eso también hay que contarlo 👏', 'quita el punto aunque el emoji lo pusiera el modelo');
ok(ponerEmojiAlFinal('lo dejo ahí...', '👏') === 'lo dejo ahí... 👏', 'los suspensivos se quedan');
ok(quitarComaAntesDeY('Sirimiri, y mientras tanto exportando') === 'Sirimiri y mientras tanto exportando', 'quita la coma antes de y');
ok(quitarComaAntesDeY('Bilbao, Ermua, yo qué sé') === 'Bilbao, Ermua, yo qué sé', 'no toca "yo"');
{
  const r = forzarEstirada('Casi siempre la empresa que no sale en el anuncio es la que más trabajo tiene detrás.', 2, undefined, false);
  ok(contarEstiradas(r) === 1 && /^\p{Lu}[\p{Ll} ]+, casi siempre/u.test(r), 'sin palabra de reaccion, abre con una alargada', r);
  ok(contarEstiradas(forzarEstirada('pues claro que sí, muy bien dicho')) === 1, 'si hay de reaccion, alarga una de ellas');
}
{
  let mal = 0;
  for (let k = 0; k < 50; k++) {
    const r = estirarUna('la empresa que no sale si ya la cual es una buena idea');
    if (r !== 'la empresa que no sale si ya la cual es una buena idea') mal++;
  }
  ok(mal === 0, 'no alarga una negacion, un si condicional, un ya ni "la cual" en mitad de la frase');
  ok(estirarUna('no, y encima encoge') === 'nooo, y encima encoge', 'el "no" suelto si se alarga', estirarUna('no, y encima encoge'));
}

// 15d. ASENTIMIENTOS APILADOS E INCISOS SUELTOS (Iker, 2026-09-18), con las
//      respuestas reales de la tanda contra produccion del 17/09.
console.log('\n15d · un solo asentimiento y ningun inciso suelto');
ok(asentimientosAlPrincipio(' exactooo, claro y tanto, aunque lo que más sorprende') >= 2, 'caza "exactooo, claro y tanto"');
ok(asentimientosAlPrincipio(' clarooo, ese es el tema') === 1, 'uno solo no salta');
ok(asentimientosAlPrincipio(' claro que sí, la lista encoge') === 1, '"claro que sí" es uno');
ok(asentimientosAlPrincipio(' pues siii, a veces es el precio') === 1, '"pues siii" es uno');
ok(asentimientosAlPrincipio(' claro, si lo piensas es el precio') === 1, 'el "si" condicional no cuenta');
ok(incisoDeAsentir(' pues geniaaal, el filtro, tal cual, siempre lo pone alguien') === 'tal cual', 'caza ", tal cual," en mitad');
ok(incisoDeAsentir(' siii, llegar al que firma, claro, es la mitad') === 'claro', 'caza ", claro," en mitad');
ok(incisoDeAsentir(' pues exacto, tal cual, la lista encoge') === null, 'en el arranque no es inciso');
ok(incisoDeAsentir(' lo tengo claro, pero la lista encoge') === null, '"lo tengo claro, pero" es castellano normal');
ok(incisoDeAsentir(' está bien, total, que al final encoge') === null, 'no toca "bien" ni "total"');
ok(alargadaFueraDeSitio(' justooo, el interlocutor bieeen, que casi siempre') === 'bieeen', 'caza la alargada fuera de sitio');
ok(alargadaFueraDeSitio(' pues siii, a veces es el precio') === null, 'la de su sitio no salta');
ok(problemaDeEstilo('Gran post', 'Sara Molina exactooo, claro y tanto, aunque el foco va al precio', 'Sara Molina') !== null, 'problemaDeEstilo reintenta el apilado');
ok(problemaDeEstilo('Gran post', 'Nerea Uriarte pues geniaaal, el filtro, tal cual, siempre lo pone alguien que no firma', 'Nerea Uriarte') !== null, 'problemaDeEstilo reintenta el inciso');
ok(problemaDeEstilo('Gran post', 'Luis Gómez pues siii, a veces es el precio y aun así casi siempre hay algo antes', 'Luis Gómez') === null, 'la buena pasa');
{
  const a = quitarIncisosSueltos(' justooo, el interlocutor bieeen, que casi siempre es quien no firma nada.');
  ok(a === ' justooo, el interlocutor que casi siempre es quien no firma nada.', 'quita la alargada huerfana con su coma', a);
  const b = quitarIncisosSueltos(' pues geniaaal, el filtro, tal cual, siempre lo pone alguien.');
  ok(b === ' pues geniaaal, el filtro siempre lo pone alguien.', 'quita el inciso suelto', b);
  const c = quitarIncisosSueltos(' el comercial busca, sí, antes de culpar al precio.');
  ok(c === ' el comercial busca, sí, antes de culpar al precio.', 'no toca lo que no es inciso de asentir', c);
}
ok(forzarEstirada('claro y lo peor es que la excusa tapa el problema', 2, 'tal cual', false) === 'tal cuaaal, lo peor es que la excusa tapa el problema', 'sustituye el "claro y" del arranque', forzarEstirada('claro y lo peor es que la excusa tapa el problema', 2, 'tal cual', false));
ok(forzarEstirada('justo y mientras no lo resuelves, insistes', 2, 'total', false) === 'totaaal, mientras no lo resuelves, insistes', 'sustituye el "justo y" del arranque', forzarEstirada('justo y mientras no lo resuelves, insistes', 2, 'total', false));
ok(forzarEstirada('si lo piensas, la lista encoge', 2, 'claro', false) === 'clarooo, si lo piensas, la lista encoge', 'el "si" condicional no se quita');
ok(forzarEstirada('totalmente, la lista encoge', 2, 'claro', false) === 'clarooo, la lista encoge', 'la alargada sustituye al "totalmente" del arranque', forzarEstirada('totalmente, la lista encoge', 2, 'claro', false));
{
  const { prompt } = buildPrompt(base as any, 'cercano');
  ok(prompt.includes('nunca va como inciso'.toUpperCase().slice(0, 0)) && /NUNCA va como inciso/.test(prompt), 'el prompt prohibe el inciso de asentir');
}

// 15e. Lo que salio en la tanda del 18/09 despues de arreglar las alargadas.
console.log('\n15e · contradiccion, evento inventado y enlace del post');
ok(detectarRespuestaBorde('Nerea Uriarte no te compro eso, te compro eso y encima es peor') !== null, 'caza "no te compro eso"');
ok(detectarRespuestaBorde('Pedro Alonso nadie lo sabe a la primera, por eso en el evento trabajamos exactamente eso.') !== null, 'caza "en el evento trabajamos"');
ok(detectarRespuestaBorde('Javier Mena llegar a quien firma es exactamente lo que trabajamos en el evento del jueves en Donostia') !== null, 'caza "lo que trabajamos en el evento"');
ok(detectarRespuestaBorde('Carlos Vidal el evento está en Donostia el jueves 24, te dejo el enlace en el post para reservar sitio.') !== null, 'caza "el enlace en el post"');
ok(detectarRespuestaBorde('Ana Pérez nadie descuelga a la primera y el jueves en Donostia se sienta uno al lado de quien compra.') === null, 'deja pasar mencionar el evento con lo que dice el post');
ok(detectarRespuestaBorde('Ana Pérez no descuelga nadie a la primera y ahí se pierde la venta.') === null, 'deja pasar una negacion sobre el problema');
{
  let negOk = true;
  for (let i = 0; i < 300; i++) {
    const { prompt, arranque } = buildPrompt(base as any, 'cercano');
    if (arranque.startsWith('una negacion') && (/the agreement word for THIS reply/.test(prompt) || /UNA SOLA PALABRA DE ASENTIR/.test(prompt))) negOk = false;
  }
  ok(negOk, 'con arranque de negacion no se sortea palabra de asentir');
}

// 15f. Revision ampliada del 18/09 (3 cuentas, comentarios variados).
console.log('\n15f · preguntas, discrepancias, evento y gracias seco');
{
  let malos = 0;
  for (let i = 0; i < 200; i++) {
    for (const c of ['¿El evento es gratis?', 'Discrepo, en mi sector el precio sí manda', 'No termino de entender qué tiene que ver']) {
      const { prompt, estirar } = buildPrompt({ ...base, commentText: c } as any, 'cercano');
      if (estirar || /UNA SOLA PALABRA DE ASENTIR|the agreement word for THIS reply/.test(prompt)) malos++;
    }
  }
  ok(malos === 0, 'a preguntas, discrepancias y a quien no entiende: ni alargada ni asentir', String(malos));
}
ok(daPorHechoQueViene('Me lo apunto', 'Carlos Vidal justooo, el jueves 24 en Donostia te esperamos 🤝'), 'caza "te esperamos" a quien no dijo que viene');
ok(daPorHechoQueViene('Qué bueno, me he visto reflejada', 'Laura Pineda brutaaal, espero que el jueves en Donostia te ayude a ponerle nombre'), 'caza "el jueves te ayude"');
ok(!daPorHechoQueViene('Allí estaré!', 'Iñigo Mendia te esperamos por allí 👏'), 'a quien dice que viene si se le espera');
ok(!daPorHechoQueViene('Gran post', 'Ana Pérez graciaas, el jueves en Donostia se habla justo de esto'), 'mencionar el evento sin suponer no salta');
ok(inventaCondicionesDelEvento('Ander Bilbao tal cuaaal, el precio está en el link y es cero 🔥'), 'caza el precio inventado del evento');
ok(!inventaCondicionesDelEvento('Ana Pérez el precio casi nunca tumba la venta'), 'hablar del precio de una venta no salta');
ok(graciasSeco('Brutal, lo comparto con mi equipo', 'Irene Sanz gracias, espero que les sirva a ellos también.', 'Irene Sanz'), 'caza el gracias seco');
ok(!graciasSeco('Gran post', 'Irene Sanz gracias por leerlo, ojalá les sirva', 'Irene Sanz'), 'gracias por X no es seco');
ok(detectarRespuestaBorde('Fernando Cid los datos están en el post con la fuente al lado') !== null, 'caza "están en el post"');
ok(asentimientosAlPrincipio(' perfectooo, genial y el que coge el teléfono') >= 2, 'caza "perfectooo, genial y"');
ok(forzarEstirada('genial y el que coge el teléfono no decide', 2, 'perfecto', false) === 'perfectooo, el que coge el teléfono no decide', 'sustituye el "genial y"', forzarEstirada('genial y el que coge el teléfono no decide', 2, 'perfecto', false));
ok(forzarEstirada('si y es de los que más duele', 2, 'justo', false) === 'justooo, es de los que más duele', 'sustituye el "si y"', forzarEstirada('si y es de los que más duele', 2, 'justo', false));

// 15g. Segunda revision ampliada del 18/09.
console.log('\n15g · elogio con gracias, discrepancia, evento y tildes');
{
  let malos = 0;
  for (let i = 0; i < 200; i++) {
    const r = buildPrompt({ ...base, commentText: 'Gran post Iker, muy claro' } as any, 'cercano');
    if (r.estirar && r.palabraAlargar !== 'gracias') malos++;
    const d = buildPrompt({ ...base, commentText: 'No sé yo, a veces sí es el precio' } as any, 'cercano');
    if (d.estirar || !/DISCREPA:/.test(d.prompt)) malos++;
  }
  ok(malos === 0, 'en un elogio la alargada es el gracias, y "no sé yo" es discrepar', String(malos));
  const ev = buildPrompt({ ...base, postContent: 'El jueves 24 organizamos un evento presencial en Donostia.' } as any, 'cercano').prompt;
  ok(/EVENTO: del evento solo sabes/.test(ev), 'si el post habla del evento, el prompt dice que solo se sabe lo del post');
  ok(!/EVENTO: del evento/.test(buildPrompt(base as any, 'cercano').prompt), 'y si no, no');
}
ok(graciasSeco('Qué bien contado', 'Elena Vidal gracias.', 'Elena Vidal'), 'caza "gracias." a secas');
ok(detectarRespuestaBorde('Javier Mena llegar al que firma es justo lo que queríamos resolver el jueves 😄') !== null, 'caza "lo que queríamos resolver el jueves"');
ok(inventaCondicionesDelEvento('Ander Bilbao gratis, está el enlace en el post para apuntarte 😄'), 'caza "gratis" con el enlace');
ok(incisoDeAsentir(' clarooo, ninguno lo niega, brutal y hay tratos que se caen') === 'brutal', 'caza ", brutal y" en mitad');
ok(quitarIncisosSueltos(' claro, ninguno lo niega, brutal y hay tratos') === ' claro, ninguno lo niega y hay tratos', 'y lo quita', quitarIncisosSueltos(' claro, ninguno lo niega, brutal y hay tratos'));
ok(ponerTildesSeguras('ojala te acuerdes, culpa mia, asi que tambien aquí') === 'ojalá te acuerdes, culpa mía, así que también aquí', 'pone las tildes seguras', ponerTildesSeguras('ojala te acuerdes, culpa mia, asi que tambien aquí'));
ok(ponerTildesSeguras('facilmente y mia') === 'facilmente y mia', 'no toca lo ambiguo');

console.log('\n15h · tercera revision del 18/09');
ok(detectarRespuestaBorde('Maite Lasa culpa mía, el post empieza hablando del precio y el evento va de atacar las causas reales.') !== null, 'caza "el evento va de"');
ok(detectarRespuestaBorde('Fernando Cid los datos de EUSTAT van con la fuente al lado en el mismo post!') !== null, 'caza "en el mismo post"');
ok(ponerTildesSeguras('Carlos Vidal espera que te saque algo') === 'Carlos Vidal espero que te saque algo', 'corrige "espera que te" al abrir', ponerTildesSeguras('Carlos Vidal espera que te saque algo'));

console.log('\n15i · Google Chat del 18/09');
ok(quitarIncisosSueltos('Tal cuaal, el comercial, tal cuaal, insistiendo a quien no compra') !== '', 'no rompe');
ok(!/\btal,/.test(quitarIncisosSueltos('el comercial tal cuaal, insistiéndole a una empresa que no compra')), 'la alargada "tal cual" mal puesta se va con su "tal"', quitarIncisosSueltos('el comercial tal cuaal, insistiéndole a una empresa que no compra'));
ok(eventoInventado('No basta con llegar con la solución y eso es justo lo que se trabaja en Donostia 🤝'), 'caza "lo que se trabaja en Donostia"');
{
  const r = recortarEventoInventado('No basta con llegar con la solución, hay que llegar a quien la aprueba y eso es justo lo que se trabaja en Donostia 🤝');
  ok(r === 'No basta con llegar con la solución, hay que llegar a quien la aprueba.', 'recorta la coletilla del evento', r);
}
ok(recortarEventoInventado('Casi siempre se pierde antes de llamar.') === 'Casi siempre se pierde antes de llamar.', 'sin evento no toca nada');

console.log('\n15j · cuarta revision del 18/09');
ok(quitarIncisosSueltos('el cliente buenooo, escucha atento y luego lo consulta') === 'el cliente escucha atento y luego lo consulta', 'sin coma huerfana', quitarIncisosSueltos('el cliente buenooo, escucha atento y luego lo consulta'));
ok(asentimientosAlPrincipio(' ciertoo, vale y ese orgullo lo carga el turno') >= 2, 'caza "ciertoo, vale y"');
ok(asentimientosAlPrincipio(' valeee, bien y añadiría que') >= 2, 'caza "valeee, bien y"');
ok(asentimientosAlPrincipio(' bien dicho, el turno entra de noche') === 0, '"bien dicho" no es asentir apilado');
ok(detectarRespuestaBorde('Maite Lasa culpa mía, el evento es el sitio donde lo trabajamos en persona.') !== null, 'caza "donde lo trabajamos"');
ok(detectarRespuestaBorde('Ana Pérez es la reunión donde lo vemos cada semana con los comerciales') === null, '"donde lo vemos" sin evento no salta');
ok(detectarRespuestaBorde('Carlos Vidal apuntarlo está bien, pero lo que hay en el evento es la conversación') !== null, 'caza "lo que hay en el evento"');
ok(detectarRespuestaBorde('Fernando Cid los de EUSTAT los cito en el propio post') !== null, 'caza "en el propio post"');
ok(forzarEstirada('bien y añadiría que tampoco se enseña', 2, 'vale', false) === 'valeee, añadiría que tampoco se enseña', 'sustituye el "bien y"', forzarEstirada('bien y añadiría que tampoco se enseña', 2, 'vale', false));

console.log('\n15k · quinta revision del 18/09');
ok(recortarFraseDelEvento('culpa mía, el hilo va de por qué se caen las ventas y el evento es el sitio donde lo trabajamos en persona.') === 'culpa mía, el hilo va de por qué se caen las ventas.', 'recorta la frase del evento', recortarFraseDelEvento('culpa mía, el hilo va de por qué se caen las ventas y el evento es el sitio donde lo trabajamos en persona.'));
ok(recortarFraseDelEvento('te esperamos el jueves') === '', 'si no queda nada, vacio');
ok(detectarRespuestaBorde('Esther Gil discrepo también, porque en algunos sectores el precio pesa') !== null, 'caza "discrepo también"');
ok(detectarRespuestaBorde('Esther Gil discrepar tiene todo el sentido, en tu sector pesa más') === null, '"discrepar tiene sentido" no salta');

ok(quitarIncisosSueltos('el dato, totaal, es de los que cambian') === 'el dato es de los que cambian', 'sin coma entre sujeto y verbo', quitarIncisosSueltos('el dato, totaal, es de los que cambian'));
ok(quitarIncisosSueltos('vende mucho, clarooo, pero cuesta más') === 'vende mucho, pero cuesta más', 'la coma se queda antes de pero', quitarIncisosSueltos('vende mucho, clarooo, pero cuesta más'));
ok(quitarIncisosSueltos('la reunión de más de una hora, tal cual, acaba igual') === 'la reunión de más de una hora acaba igual', 'con tildes delante corta en su sitio', quitarIncisosSueltos('la reunión de más de una hora, tal cual, acaba igual'));

console.log('\n15l · sexta revision del 18/09');
ok(normalizarNombreInicial('Luis Gomez a veces pesa', 'Luis Gómez') === 'Luis Gómez a veces pesa', 'reescribe el nombre con su tilde');
ok(normalizarNombreInicial('luis gómez a veces pesa', 'Luis Gómez') === 'Luis Gómez a veces pesa', 'y con su mayuscula');
ok(normalizarNombreInicial('Luisa Gómez a veces', 'Luis Gómez') === 'Luisa Gómez a veces', 'no confunde otro nombre');
ok(detectarRespuestaBorde('Fernando Cid los tres están citados en el post junto a cada dato') !== null, 'caza "citados en el post"');
ok(ponerTildesSeguras('tiene razon en que') === 'tiene razón en que', 'razón con tilde');
{
  const fuente = io_leer();
  ok(/\/\^plain\\b\|\[\(\)"\]\/\.test\(thanks\)/.test(fuente), 'el respaldo del gracias filtra la variante que es una instruccion');
}

// RULE 3g (Iker, 2026-09-17): el comentario de Antonio N. en el meme, y lo que salio.
const antonio = 'Iker Galarza Rodríguez una que funciona muy bien es: tu madre se ha tropezado en la ducha.\n\nSólo para valientes.';
ok(tomaEnSerioLaBroma(antonio, 'Antonio N. Funciona porque mezcla urgencia con un nombre real y de ahí a preguntar directamente por el responsable hay solo un paso 🔥'), 'caza la broma tomada en serio');
ok(!tomaEnSerioLaBroma(antonio, 'Antonio N. me la apuntaré por si la necesito en el futuro jajaja'), 'deja pasar la que sigue la broma');
ok(tomaEnSerioLaBroma('jajaja la mejor excusa del mundo', 'Pedro Gil es una buena táctica para llegar al que decide'), 'con jajaja tambien caza el analisis');
// Las dos que salieron en la prueba real contra produccion, con la regla ya puesta.
ok(tomaEnSerioLaBroma(antonio, 'Antonio N. clarooo que la urgencia del mensaje cambia todo lo que sigue'), 'caza "la urgencia cambia todo"');
ok(tomaEnSerioLaBroma(antonio, 'Antonio N. el teléfono ya lo tienes, la excusa es lo que marca la diferencia jajaja'), 'caza "marca la diferencia" aunque lleve jajaja');
ok(!tomaEnSerioLaBroma('Muy buen post, la llamada en frío funciona', 'Pedro Gil funciona porque llegas antes que nadie'), 'un comentario serio puede recibir un "funciona porque"');

console.log(fallos === 0 ? '\n✅ las tres capas hacen lo que dicen\n' : `\n❌ ${fallos} fallo(s)\n`);
process.exit(fallos === 0 ? 0 : 1);
