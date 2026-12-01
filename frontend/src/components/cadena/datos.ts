/**
 * LA CADENA DE MONTAJE: los datos de los dos diagramas de /cadena.
 *
 * Sale de la carpeta de operación del contenido (`contenido/`), al día del
 * 01/12/2026:
 *   - `rutinas.md` (la semana tipo y la tabla de rutinas, con sus horas),
 *   - `rutinas/_comun.md` y cada `rutinas/<nombre>.md` (referencias, lunes,
 *     borradores, feedback, medicion, viernes, noticias, radar, newsletter,
 *     respuestas y radar-mes),
 *   - las tareas programadas `contenido-*-auto` (las horas de su cron),
 *   - `estrategia.md` y `docs/skills/email-marketing.md` §5, §5b, §5R y §5S.
 *
 * Para actualizarlo: se cambia aquí el texto, la hora o la flecha, y la página
 * se vuelve a dibujar sola. Las posiciones no van en píxeles: cada paso dice en
 * qué columna (día o etapa) y en qué carril (quién actúa) va, y `fila` lo
 * apila dentro de su carril. Nada de lo que hay aquí se lee del backend.
 */

/** Quién actúa. Decide el color de la tarjeta (ver `ACTORES`). */
export type Actor = 'rutina' | 'web' | 'fundadores' | 'iker' | 'fuera';

export interface Paso {
  id: string;
  /** Índice en `columnas`. */
  col: number;
  /** Id del carril. */
  carril: string;
  /** Sub-fila dentro del carril, para apilar dos pasos en la misma celda. */
  fila?: number;
  actor: Actor;
  /** Decisión de una persona (si no, es automático). */
  decide?: boolean;
  cuando?: string;
  titulo: string;
  detalle: string;
}

export interface Flecha {
  de: string;
  a: string;
}

/** Un bucle de aprendizaje: se dibuja como flecha de vuelta, discontinua y numerada. */
export interface Bucle {
  n: number;
  de: string;
  /** Si es el mismo paso, el bucle se pinta en la esquina de la tarjeta (el validador). */
  a: string;
  /** Otras tarjetas que llevan el mismo bucle sobre sí mismas. */
  en?: string[];
  titulo: string;
  detalle: string;
}

export interface FilaRutina {
  rutina: string;
  tarea: string;
  cuando: string;
  deja: string;
  avisa: string;
}

export interface Diagrama {
  id: string;
  titulo: string;
  entradilla: string;
  columnas: { titulo: string; sub?: string }[];
  carriles: { id: string; titulo: string }[];
  pasos: Paso[];
  flechas: Flecha[];
  bucles: Bucle[];
  rutinas: FilaRutina[];
  /** Reglas que valen para toda la cadena, debajo del diagrama. */
  reglas: string[];
}

export const ACTUALIZADO = '01/12/2026';

export const ACTORES: Record<Actor, { nombre: string; color: string }> = {
  rutina: { nombre: 'Rutina', color: 'var(--color-data)' },
  web: { nombre: 'La web', color: 'var(--color-diamond)' },
  fundadores: { nombre: 'Fundadores', color: 'var(--color-accent)' },
  iker: { nombre: 'Iker', color: 'var(--color-text-primary)' },
  fuera: { nombre: 'Fuera', color: 'var(--color-text-muted)' },
};

/* ── LinkedIn ──────────────────────────────────────────────────────────── */

export const LINKEDIN: Diagrama = {
  id: 'linkedin',
  titulo: 'LinkedIn',
  entradilla:
    'Los posts de una semana se escriben la semana anterior. De lunes a viernes se planifica, se escribe y se corrige; el viernes se programa y la semana siguiente sale por Unipile. Lo único que se escribe en la misma semana es un post de noticia.',
  columnas: [
    { titulo: 'Lunes' },
    { titulo: 'Martes' },
    { titulo: 'Miércoles' },
    { titulo: 'Jueves' },
    { titulo: 'Viernes' },
    { titulo: 'Semana siguiente', sub: 'de lunes a viernes' },
  ],
  carriles: [
    { id: 'rutina', titulo: 'Rutinas' },
    { id: 'web', titulo: 'La web' },
    { id: 'fundadores', titulo: 'Fundadores' },
    { id: 'iker', titulo: 'Iker' },
  ],
  pasos: [
    {
      id: 'referencias', col: 0, carril: 'rutina', fila: 0, actor: 'rutina', cuando: '8:45',
      titulo: 'Referencias',
      detalle: 'Refresca la base de creadores. Picos de las tres últimas semanas, sobre todo de EE. UU., y evergreen que vuelve.',
    },
    {
      id: 'lunes', col: 0, carril: 'rutina', fila: 1, actor: 'rutina', cuando: '10:00',
      titulo: 'Revisión del lunes',
      detalle: 'Mide la semana pasada, da un veredicto por pilar y elige el experimento. Propone la matriz de la semana siguiente y deja escrita la pregunta a los fundadores.',
    },
    {
      id: 'propuesta', col: 0, carril: 'web', actor: 'web',
      titulo: 'Semana en «propuesta»',
      detalle: 'La matriz en la página Semana: 2 o 3 posts por fundador, más uno de Ismael y otro de José Tomás.',
    },
    {
      id: 'contestan', col: 0, carril: 'fundadores', actor: 'fundadores', decide: true,
      titulo: 'Contestan',
      detalle: 'Eventos, anuncios, webinars o recursos, novedades de producto y lo que merezca contarse. Va a su buzón.',
    },
    {
      id: 'pregunta', col: 0, carril: 'iker', actor: 'iker', decide: true,
      titulo: 'Manda la pregunta',
      detalle: 'Por Google Chat, al espacio Founders. La rutina la deja escrita; la envía Iker.',
    },
    {
      id: 'borradores', col: 1, carril: 'rutina', actor: 'rutina', cuando: '8:45',
      titulo: 'Borradores',
      detalle: 'Escribe los posts que tienen material, con su referencia y su imagen, y pasa el validador. Sin material no escribe: deja un pendiente a quien lo sabe.',
    },
    {
      id: 'escritos', col: 1, carril: 'web', actor: 'web',
      titulo: 'Posts en la página Semana',
      detalle: 'Cada post como se verá en LinkedIn, con el porqué delante y «Qué falta».',
    },
    {
      id: 'feedback', col: 2, carril: 'rutina', actor: 'rutina', cuando: 'L a V · 10:30, 13:30 y 17:30',
      titulo: 'Feedback',
      detalle: 'Clasifica cada comentario: estilo, pilar, post o calendario. Corrige, vuelve a validar y cierra el comentario.',
    },
    {
      id: 'comentan', col: 2, carril: 'fundadores', actor: 'fundadores', decide: true, cuando: 'Martes a jueves',
      titulo: 'Leen y comentan',
      detalle: 'Cada fundador lee los suyos, deja feedback en la tarjeta y contesta lo que le toca de «Qué falta».',
    },
    {
      id: 'pendientes', col: 2, carril: 'iker', actor: 'iker', decide: true,
      titulo: 'Contesta sus pendientes',
      detalle: 'Lo que la rutina no decide sola: aplazar, retirar o poner otro post, y los choques entre fundadores.',
    },
    {
      id: 'medicion', col: 3, carril: 'rutina', actor: 'rutina', cuando: '8:45',
      titulo: 'Medición',
      detalle: 'Posts con 3 días o más contra su vara y su objetivo. Lo apunta en las notas de cada post.',
    },
    {
      id: 'metricas', col: 3, carril: 'web', actor: 'web', cuando: 'Todo el mes',
      titulo: 'Panel de Métricas',
      detalle: 'El mes contra sus objetivos: impresiones, clics, leads, altas y demos, con el embudo.',
    },
    {
      id: 'viernes', col: 4, carril: 'rutina', actor: 'rutina', cuando: '12:00',
      titulo: 'Aviso del viernes',
      detalle: 'Qué posts de la semana siguiente no están listos para programar, y de quién depende cada uno.',
    },
    {
      id: 'programa', col: 4, carril: 'iker', actor: 'iker', decide: true,
      titulo: 'Cierra y programa',
      detalle: 'Pulsa «Programar posts». Solo entra lo que no tiene huecos ni nada en «Qué falta». El post del lunes queda programado ese viernes.',
    },
    {
      id: 'publica', col: 5, carril: 'web', fila: 0, actor: 'web', cuando: 'A su hora, 8:30 por defecto',
      titulo: 'Publicación por Unipile',
      detalle: 'Un post por cuenta y día. La subida se enciende y se apaga en la cabecera de la semana.',
    },
    {
      id: 'abeja', col: 5, carril: 'web', fila: 1, actor: 'web', cuando: 'La primera hora',
      titulo: 'Efecto abeja',
      detalle: 'Aviso al Chat de contenido. Los otros dos fundadores dan like, comentan y repostean, y el autor responde. Solo entre fundadores.',
    },
  ],
  flechas: [
    { de: 'referencias', a: 'lunes' },
    { de: 'lunes', a: 'propuesta' },
    { de: 'lunes', a: 'pregunta' },
    { de: 'pregunta', a: 'contestan' },
    { de: 'propuesta', a: 'borradores' },
    { de: 'contestan', a: 'borradores' },
    { de: 'borradores', a: 'escritos' },
    { de: 'escritos', a: 'comentan' },
    { de: 'comentan', a: 'feedback' },
    { de: 'feedback', a: 'escritos' },
    { de: 'feedback', a: 'pendientes' },
    { de: 'pendientes', a: 'programa' },
    { de: 'viernes', a: 'programa' },
    { de: 'programa', a: 'publica' },
    { de: 'publica', a: 'abeja' },
  ],
  bucles: [
    {
      n: 1, de: 'feedback', a: 'borradores',
      titulo: 'Feedback de los fundadores → estilo, pilar o post',
      detalle: 'Estilo va a voz/decisiones.md y a la ficha de la persona; pilar, a la nota del pilar en estrategia.md; post, solo a ese borrador. Los borradores siguientes ya salen con el cambio. Lo que cambiaría una regla del cerebro (la doctrina) se propone y lo sube Iker.',
    },
    {
      n: 2, de: 'publica', a: 'medicion',
      titulo: 'Lo publicado se mide',
      detalle: 'El jueves, los posts con 3 días o más; el lunes se completan con los 7 días. Cada uno contra la vara de su pilar en esa cuenta y contra su objetivo: alcance, notoriedad o conversión.',
    },
    {
      n: 3, de: 'medicion', a: 'lunes',
      titulo: 'Medición → revisión del lunes',
      detalle: 'Cada pilar en cada cuenta, últimas 4 semanas contra su mediana: sigue, baja de frecuencia o se pausa. Un experimento entra en rotación cuando lleva 3 publicados y medidos.',
    },
    {
      n: 4, de: 'borradores', a: 'borradores', en: ['feedback'],
      titulo: 'Validador antes de cada entrega',
      detalle: 'Cada borrador y cada corrección pasan el validador del cerebro. Si falla, se reescribe antes de subirlo.',
    },
    {
      n: 5, de: 'metricas', a: 'lunes',
      titulo: 'Panel de Métricas → objetivos',
      detalle: 'El panel enseña el mes contra los objetivos que fija Iker. El objetivo del mes inclina el reparto de la matriz, y la primera semana de cada mes se hace antes el plan del mes.',
    },
  ],
  rutinas: [
    { rutina: 'Referencias', tarea: 'contenido-referencias-auto', cuando: 'Lunes 8:45', deja: 'inspiracion/referencias-AAAA-MM-DD.md', avisa: 'Iker, con notificación' },
    { rutina: 'Revisión del lunes', tarea: 'contenido-revision-lunes-auto', cuando: 'Lunes 10:00', deja: 'La matriz de la semana siguiente (calendario y página Semana, en «propuesta»), inspiracion/ y la pregunta semanal en avisos/', avisa: 'Iker, con notificación' },
    { rutina: 'Borradores', tarea: 'contenido-borradores-martes-auto', cuando: 'Martes 8:45', deja: 'Un fichero por post en borradores/ con su validador, y la semana en la página', avisa: 'Iker, con notificación, y pendientes en cada post' },
    { rutina: 'Noticias', tarea: 'contenido-noticias-auto', cuando: 'Lunes a viernes 8:55', deja: 'inspiracion/noticias-AAAA-MM-DD.md, hasta 3, con fuente y ángulo por cuenta', avisa: 'Iker, solo si hay una que publicar' },
    { rutina: 'Radar de comentarios', tarea: 'contenido-radar-auto', cuando: 'Martes a viernes 9:05', deja: 'radar/AAAA-MM-DD.md, hasta 5 comentarios propuestos por cuenta (no envía ninguno)', avisa: 'Iker, solo si hay propuestas' },
    { rutina: 'Feedback', tarea: 'contenido-feedback-auto', cuando: 'Lunes a viernes 10:30, 13:30 y 17:30', deja: 'Posts corregidos, voz/feedback.md al día y lo que no puede cerrar como pendiente de Iker', avisa: 'Pendientes en el post' },
    { rutina: 'Medición', tarea: 'contenido-medicion-auto', cuando: 'Jueves 8:45', deja: 'El resultado en el calendario y en las notas de cada post y correo', avisa: 'Iker, solo si algo se sale mucho o hay bajas altas' },
    { rutina: 'Aviso del viernes', tarea: 'contenido-aviso-viernes-auto', cuando: 'Viernes 12:00', deja: 'avisos/AAAA-MM-DD-pendiente.md', avisa: 'Iker, con notificación' },
  ],
  reglas: [
    'Ninguna rutina publica, comenta ni envía: dejan propuestas en ficheros y en la página Semana.',
    'Un post con huecos no sale nunca: ni corchetes de pendiente, ni nada en «Qué falta».',
    'Las rutinas corren en este Mac, con la app de Claude abierta, hasta 15 minutos después de su hora.',
    'El efecto abeja no es una rutina: lo hace el analizador al publicarse un post, si está encendido.',
  ],
};

/* ── Newsletter ────────────────────────────────────────────────────────── */

export const NEWSLETTER: Diagrama = {
  id: 'newsletter',
  titulo: 'Newsletter',
  entradilla:
    'Las inversiones industriales de España, cada martes, y el Radar del mes la primera semana. Un correo por persona y semana. La respuesta es la señal: «quiero esta», «sí» o «demo».',
  columnas: [
    { titulo: 'Entrada' },
    { titulo: 'Listas' },
    { titulo: 'Bienvenida' },
    { titulo: 'El correo' },
    { titulo: 'Respuestas' },
    { titulo: 'Ventas y medida' },
  ],
  carriles: [
    { id: 'lector', titulo: 'Suscriptor' },
    { id: 'web', titulo: 'La web' },
    { id: 'brevo', titulo: 'CRM y Brevo' },
    { id: 'rutina', titulo: 'Rutinas' },
    { id: 'iker', titulo: 'Iker' },
  ],
  pasos: [
    {
      id: 'apunta', col: 0, carril: 'lector', actor: 'fuera',
      titulo: 'Se apunta',
      detalle: 'En neety.com: el formulario de la newsletter o el corto del Radar y de los mapas.',
    },
    {
      id: 'formularios', col: 0, carril: 'web', actor: 'web',
      titulo: 'Formularios de neety.com',
      detalle: 'Newsletter, Radar y mapas. Desde el 01/12, el del Radar y el de los mapas llevan una casilla opcional para recibir también las inversiones de los martes. Todo entra por /api/lead.',
    },
    {
      id: 'listas', col: 1, carril: 'brevo', actor: 'fuera',
      titulo: 'El CRM llena las listas',
      detalle: 'Newsletter: 15, 16 y 19. Radar: 27. Mapas: 28. Las reconcilia el CRM: quien se mete a mano en Brevo sale en la siguiente pasada.',
    },
    {
      id: 'bienvenida', col: 2, carril: 'brevo', fila: 0, actor: 'fuera', cuando: 'Días 0, 3 y 7',
      titulo: 'Bienvenida de inversiones',
      detalle: 'Automatización de Brevo al entrar en la 15: tres correos. Mientras dura, la lista 24 «En bienvenida» le deja sin aviso semanal.',
    },
    {
      id: 'bienvenida-radar', col: 2, carril: 'brevo', fila: 1, actor: 'fuera', cuando: 'Un correo',
      titulo: 'Bienvenida de Radar y mapas',
      detalle: 'Qué le llega y cuándo. «Sí» si quiere también lo de los martes; «demo» si quiere verlo con lo suyo.',
    },
    {
      id: 'aviso', col: 3, carril: 'rutina', fila: 0, actor: 'rutina', cuando: 'Lunes 11:00',
      titulo: 'Aviso semanal',
      detalle: 'Recoge siempre las inversiones de la semana anterior. Si esa semana hay aviso: Excel en neety.com, correo en la página Newsletter y campaña programada para el martes 09:05, solo si pasa todas las comprobaciones.',
    },
    {
      id: 'radar-mes', col: 3, carril: 'rutina', fila: 1, actor: 'rutina', cuando: 'Día 1 · 12:00',
      titulo: 'Radar del mes',
      detalle: 'Monta la edición del mes anterior con las semanas y una búsqueda propia, la publica en neety.com y programa sus dos correos para el primer jueves que sea día 3 o posterior.',
    },
    {
      id: 'envia', col: 3, carril: 'brevo', actor: 'fuera', cuando: 'Martes 09:05 · primer jueves 09:05',
      titulo: 'Brevo envía',
      detalle: 'El aviso, a las listas 15, 16 y 19 sin la 24. El Radar, a la newsletter y a la lista 27, sin clientes. La semana del Radar no hay aviso.',
    },
    {
      id: 'parar', col: 3, carril: 'iker', actor: 'iker', decide: true, cuando: 'Hasta la hora de salida',
      titulo: 'Puede pararlo',
      detalle: 'Lo revisa en la página Newsletter y lo suspende en Brevo. No se pulsa «Programar» en la página: crearía otra campaña.',
    },
    {
      id: 'responde', col: 4, carril: 'lector', actor: 'fuera',
      titulo: 'Responde',
      detalle: '«Quiero esta», «sí», «demo» o que no le escribamos más.',
    },
    {
      id: 'respuestas', col: 4, carril: 'rutina', actor: 'rutina', cuando: 'L a V · 12:00',
      titulo: 'Respuestas',
      detalle: '«Quiero esta»: borrador con el cargo al que escribir y por qué, nunca una persona. «Sí»: alta. «Demo»: borrador que ofrece la invitación.',
    },
    {
      id: 'contesta', col: 4, carril: 'iker', actor: 'iker', decide: true,
      titulo: 'Revisa y envía',
      detalle: 'Los borradores están en su Gmail. Ninguna rutina envía, responde ni reenvía un correo.',
    },
    {
      id: 'metricas', col: 5, carril: 'web', actor: 'web', cuando: 'Todo el mes',
      titulo: 'Panel de Métricas',
      detalle: 'Altas a la newsletter, apertura, clic y bajas, contra el objetivo del mes.',
    },
    {
      id: 'medicion', col: 5, carril: 'rutina', fila: 0, actor: 'rutina', cuando: 'Jueves 8:45',
      titulo: 'Medición',
      detalle: 'El aviso con 2 y con 7 días; el Radar por audiencia; la bienvenida una vez al mes. Clic único: mínimo 5 %, éxito 8 %.',
    },
    {
      id: 'posts-radar', col: 5, carril: 'rutina', fila: 1, actor: 'rutina',
      titulo: 'Posts del Radar en LinkedIn',
      detalle: 'La revisión del lunes planifica tres posts de la edición, uno por fundador, en las dos semanas siguientes.',
    },
    {
      id: 'reunion', col: 5, carril: 'iker', actor: 'iker', decide: true,
      titulo: 'Reunión con Iker',
      detalle: 'Cuando alguien pide demo, repite empresa o pregunta por Neety, la reunión la propone Iker en persona.',
    },
  ],
  flechas: [
    { de: 'apunta', a: 'formularios' },
    { de: 'formularios', a: 'listas' },
    { de: 'listas', a: 'bienvenida' },
    { de: 'listas', a: 'bienvenida-radar' },
    { de: 'aviso', a: 'envia' },
    { de: 'aviso', a: 'radar-mes' },
    { de: 'radar-mes', a: 'envia' },
    { de: 'parar', a: 'envia' },
    { de: 'envia', a: 'responde' },
    { de: 'bienvenida-radar', a: 'responde' },
    { de: 'responde', a: 'respuestas' },
    { de: 'respuestas', a: 'contesta' },
    { de: 'contesta', a: 'reunion' },
    { de: 'envia', a: 'metricas' },
    { de: 'radar-mes', a: 'posts-radar' },
  ],
  bucles: [
    {
      n: 1, de: 'respuestas', a: 'listas',
      titulo: '«Sí» → alta en la newsletter',
      detalle: 'La rutina da de alta a quien responde «sí» por el mismo camino que el formulario (/api/lead). El CRM lo pasa a la lista 15 y le salta la bienvenida de inversiones. Nunca se toca Brevo a mano.',
    },
    {
      n: 2, de: 'respuestas', a: 'reunion',
      titulo: 'Respuestas → ventas',
      detalle: 'Un «demo», una segunda empresa pedida o una pregunta por Neety avisan a Iker al momento: ese suscriptor está para la reunión.',
    },
    {
      n: 3, de: 'medicion', a: 'aviso',
      titulo: 'Medición → el siguiente correo',
      detalle: 'Cada resultado va a las notas del correo. El A/B de asunto se lee en acumulado, tras 3 o 4 envíos. Si un correo pasa del 3 % de bajas, se para y se revisa.',
    },
    {
      n: 4, de: 'metricas', a: 'formularios',
      titulo: 'Panel de Métricas → objetivos',
      detalle: 'Las altas a la newsletter, la apertura, el clic y las bajas, contra el objetivo del mes que fija Iker.',
    },
  ],
  rutinas: [
    { rutina: 'Aviso semanal de la newsletter', tarea: 'contenido-newsletter-auto', cuando: 'Lunes 11:00', deja: 'newsletter/semanas/AAAA-Wnn.md siempre. Con aviso: el Excel en neety.com, el correo en la página Newsletter y la campaña de Brevo programada para el martes 09:05 (o en borrador si falla una comprobación)', avisa: 'Iker, con notificación, siempre' },
    { rutina: 'Respuestas de la newsletter', tarea: 'contenido-respuestas-auto', cuando: 'Lunes a viernes 12:00', deja: 'Borradores en el Gmail de Iker, las altas de los «sí» y newsletter/respuestas.md', avisa: 'Iker, con notificación, si alguien está para reunión o hay una baja' },
    { rutina: 'Radar del mes', tarea: 'contenido-radar-mes-auto', cuando: 'Día 1 de cada mes, 12:00', deja: 'La edición en neety.com/radar con su Excel y su mapa, los dos correos en la página Newsletter y sus campañas programadas para el primer jueves que sea día 3 o posterior, 09:05', avisa: 'Iker, con notificación, y avisos/' },
    { rutina: 'Medición', tarea: 'contenido-medicion-auto', cuando: 'Jueves 8:45', deja: 'Las cifras de cada aviso y del Radar en las notas del correo', avisa: 'Iker, si un correo pasa del 3 % de bajas' },
  ],
  reglas: [
    'Un correo por persona y semana: la semana del Radar no hay aviso, ni la que ya lleva otro correo.',
    'Tres excepciones a «ninguna rutina envía»: el aviso semanal y el Radar del mes quedan programados en Brevo, y la de respuestas da de alta a quien dice «sí».',
    'Ninguna rutina envía al momento: Iker puede parar cualquier campaña programada hasta su hora.',
    'En el Radar y en el aviso no entra ningún cliente de Neety ni ninguna persona.',
  ],
};
