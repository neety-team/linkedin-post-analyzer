/**
 * LA CADENA DE MONTAJE: los datos de /cadena, ordenados por fases.
 *
 * Sale de la carpeta de operación del contenido (`contenido/`), al día del
 * 01/12/2026:
 *   - `rutinas.md` (la semana tipo y la tabla de rutinas, con sus horas),
 *   - `rutinas/_comun.md` y cada `rutinas/<nombre>.md` (referencias, lunes,
 *     borradores, feedback, medicion, viernes, noticias, radar, newsletter,
 *     respuestas y radar-mes; la revisión del lunes lee el panel de Métricas
 *     desde el 01/12, paso 3b de `lunes.md`),
 *   - las tareas programadas `contenido-*-auto` (las horas de su cron),
 *   - `contenido/CLAUDE.md`, `estrategia.md` y `docs/skills/email-marketing.md`
 *     §5, §5b, §5R y §5S.
 *
 * Cada cadena son 6 o 7 fases. Cada fase dice qué actúa en ella (rutinas,
 * personas, el analizador o Brevo), con su hora, qué deja y a quién avisa.
 * Para actualizarlo se cambia aquí el texto o la hora, y la página se vuelve a
 * dibujar sola. Nada de lo que hay aquí se lee del backend.
 */

/** Quién actúa. Decide el color de la franja de cada acción (ver `ACTORES`). */
export type Actor = 'rutina' | 'web' | 'fundadores' | 'iker' | 'fuera' | 'lector';

export type IconoFase =
  | 'ideas'
  | 'planificar'
  | 'escribir'
  | 'corregir'
  | 'publicar'
  | 'medir'
  | 'entradas'
  | 'listas'
  | 'inversiones'
  | 'radar'
  | 'respuestas'
  | 'ventas';

/** Una cosa que pasa dentro de una fase: una rutina, una persona o el analizador. */
export interface Accion {
  titulo: string;
  actor: Actor;
  /** Nombre que se enseña si no es el del actor (por ejemplo, «Brevo»). */
  quien?: string;
  /** Lo decide una persona. Si no, es automático. */
  decide?: boolean;
  cuando?: string;
  /** La tarea programada, si es una rutina. */
  tarea?: string;
  /** Qué hace, en dos o tres frases. */
  hace: string;
  deja?: string;
  avisa?: string;
}

export interface Enlace {
  texto: string;
  to: string;
}

export interface Fase {
  id: string;
  icono: IconoFase;
  /** De una a tres palabras: va en grande en el bloque. */
  nombre: string;
  /** Una línea corta debajo del nombre. */
  linea: string;
  cuando: string;
  /** La entrada del panel de detalle, una o dos frases. */
  resumen: string;
  acciones: Accion[];
  /** Las páginas del analizador que tocan en esta fase. */
  enlaces?: Enlace[];
}

/** Un bucle de aprendizaje: qué fase alimenta a cuál. Al pulsarlo se resaltan sus fases. */
export interface Bucle {
  id: string;
  titulo: string;
  texto: string;
  /** Las fases que conecta, en orden: de dónde sale y a dónde llega. */
  fases: string[];
}

export interface FilaRutina {
  rutina: string;
  tarea: string;
  cuando: string;
  deja: string;
  avisa: string;
}

export interface Cadena {
  id: 'linkedin' | 'newsletter';
  titulo: string;
  entradilla: string;
  fases: Fase[];
  /** La flecha grande de vuelta, de la última fase a una anterior. */
  vuelta: { de: string; a: string; texto: string };
  bucles: Bucle[];
  rutinas: FilaRutina[];
  /** Reglas que valen para toda la cadena. */
  reglas: string[];
}

export const ACTUALIZADO = '01/12/2026';

export const ACTORES: Record<Actor, { nombre: string; color: string }> = {
  rutina: { nombre: 'Rutina', color: 'var(--color-data)' },
  web: { nombre: 'El analizador', color: 'var(--color-diamond)' },
  fundadores: { nombre: 'Fundadores', color: 'var(--color-accent)' },
  iker: { nombre: 'Iker', color: 'var(--color-text-primary)' },
  fuera: { nombre: 'Brevo y el CRM', color: 'var(--color-text-muted)' },
  lector: { nombre: 'Suscriptor', color: 'var(--color-linkedin)' },
};

const SEMANA: Enlace = { texto: 'Página Semana', to: '/semana' };
const METRICAS: Enlace = { texto: 'Panel de Métricas', to: '/metricas' };
const NEWSLETTER_PAG: Enlace = { texto: 'Página Newsletter', to: '/newsletter' };

/* ── LinkedIn ──────────────────────────────────────────────────────────── */

export const LINKEDIN: Cadena = {
  id: 'linkedin',
  titulo: 'LinkedIn',
  entradilla:
    'Los posts de una semana se escriben la semana anterior. El viernes se programan y la semana siguiente salen solos por Unipile.',
  fases: [
    {
      id: 'ideas',
      icono: 'ideas',
      nombre: 'Ideas y referencias',
      linea: 'Qué tira fuera y qué hay que contar',
      cuando: 'Lunes 8:45 y cada día',
      resumen:
        'Antes de planificar se mira fuera: qué tira en LinkedIn, sobre todo en EE. UU., qué evergreen vuelve y si hay una noticia que merezca post esta misma semana.',
      acciones: [
        {
          titulo: 'Referencias',
          actor: 'rutina',
          cuando: 'Lunes 8:45',
          tarea: 'contenido-referencias-auto',
          hace:
            'Refresca la base de creadores y busca los picos de las tres últimas semanas en la competencia, sobre todo de EE. UU., y lo evergreen que lleva tiempo sin hacerse. Propone tres ideas por fundador, cada una con su referencia enlazada y el material real del que saldría.',
          deja: 'inspiracion/referencias-AAAA-MM-DD.md',
          avisa: 'Iker, con notificación',
        },
        {
          titulo: 'Noticias',
          actor: 'rutina',
          cuando: 'Lunes a viernes 8:55',
          tarea: 'contenido-noticias-auto',
          hace:
            'Busca noticias de las últimas 72 horas con protagonista y comprueba cada una en su fuente. Es lo único que se escribe en la misma semana, porque caduca en 72 horas.',
          deja: 'inspiracion/noticias-AAAA-MM-DD.md, hasta 3, con fuente y ángulo por cuenta',
          avisa: 'Iker, solo si hay una que publicar',
        },
        {
          titulo: 'El buzón de cada fundador',
          actor: 'fundadores',
          decide: true,
          hace:
            'Eventos, anuncios, reflexiones y fotos nuevas, un fichero por persona. Se lee antes de planificar y antes de escribir. Lo usado se marca, no se borra.',
          deja: 'buzon/iker.md, unai.md y asier.md',
        },
      ],
    },
    {
      id: 'planificar',
      icono: 'planificar',
      nombre: 'Planificar',
      linea: 'La matriz de la semana siguiente',
      cuando: 'Lunes 10:00',
      resumen:
        'Se cierra la semana pasada y se propone la siguiente: quién publica qué día, con qué pilar y con qué objetivo.',
      acciones: [
        {
          titulo: 'Revisión del lunes',
          actor: 'rutina',
          cuando: 'Lunes 10:00',
          tarea: 'contenido-revision-lunes-auto',
          hace:
            'Mide la semana pasada y lee el panel de Métricas: la métrica que más se retrasa contra el objetivo del mes inclina el reparto. Da un veredicto por pilar (sigue, baja o se pausa) y elige el experimento. Si la semana siguiente no tiene matriz, la propone: 2 o 3 posts por fundador, más uno de Ismael y otro de José Tomás.',
          deja: 'La semana siguiente en la página Semana, en «propuesta», el calendario, inspiracion/AAAA-MM-DD.md y la pregunta semanal en avisos/',
          avisa: 'Iker, con notificación',
        },
        {
          titulo: 'Manda la pregunta',
          actor: 'iker',
          decide: true,
          cuando: 'Lunes',
          hace:
            'La rutina deja escrita la pregunta de la semana: eventos, anuncios, webinars o recursos, novedades de producto y lo que merezca contarse. La manda Iker por Google Chat, al espacio Founders.',
        },
        {
          titulo: 'Contestan',
          actor: 'fundadores',
          decide: true,
          hace:
            'Cada fundador contesta y lo suyo va a su buzón. De ahí sale el material de los posts y a dónde lleva el enlace del final.',
        },
      ],
      enlaces: [SEMANA, METRICAS],
    },
    {
      id: 'escribir',
      icono: 'escribir',
      nombre: 'Escribir',
      linea: 'Cada post con su referencia y su imagen',
      cuando: 'Martes 8:45',
      resumen:
        'El martes se escriben los posts de la semana siguiente que tienen su material. Sin material no se escribe: queda un pendiente a quien lo sabe.',
      acciones: [
        {
          titulo: 'Borradores',
          actor: 'rutina',
          cuando: 'Martes 8:45',
          tarea: 'contenido-borradores-martes-auto',
          hace:
            'Escribe cada post de la matriz que tiene material real: buzón, registro de feedback de clientes, CRM, edición del Radar o empresas del mapa. Primero la referencia, un outlier de LinkedIn con su enlace. No espera a que la semana esté aprobada.',
          deja: 'Un fichero por post en borradores/ con su validador, y la semana en la página Semana',
          avisa: 'Iker, con notificación, y pendientes en cada post',
        },
        {
          titulo: 'La imagen',
          actor: 'rutina',
          cuando: 'Dentro de los borradores',
          hace:
            'Cada post sale con su imagen: foto real del banco sin repetir, montaje por código o imagen generada con IA. Si todavía no está, la nota dice cuál lleva y quién la pone.',
        },
        {
          titulo: 'El validador',
          actor: 'rutina',
          hace: 'Cada borrador pasa el validador del cerebro antes de subirse. Si falla, se reescribe.',
        },
        {
          titulo: 'Los posts en la página Semana',
          actor: 'web',
          hace:
            'Cada post como se verá en LinkedIn, con el porqué delante. Lo que falta va en «Qué falta», a nombre de quien tiene que contestar.',
        },
      ],
      enlaces: [SEMANA],
    },
    {
      id: 'corregir',
      icono: 'corregir',
      nombre: 'Corregir',
      linea: 'Con los fundadores, en la página Semana',
      cuando: 'Martes a jueves',
      resumen:
        'Cada fundador lee los suyos y pide cambios. La rutina de feedback los aplica tres veces al día y lo que no puede decidir se lo pasa a Iker.',
      acciones: [
        {
          titulo: 'Leen y comentan',
          actor: 'fundadores',
          decide: true,
          cuando: 'Martes a jueves',
          hace:
            'Cada fundador lee sus posts en la página Semana, deja feedback en la tarjeta y contesta lo que le toca de «Qué falta».',
        },
        {
          titulo: 'Feedback',
          actor: 'rutina',
          cuando: 'Lunes a viernes 10:30, 13:30 y 17:30',
          tarea: 'contenido-feedback-auto',
          hace:
            'Clasifica cada comentario: estilo, pilar, post o calendario. Corrige, vuelve a pasar el validador y cierra el comentario diciendo qué cambió. Lo que no puede cerrar sola se lo deja a Iker como pendiente en el post.',
          deja: 'Posts corregidos, voz/feedback.md al día y los cambios de estilo en voz/',
          avisa: 'Pendientes a nombre de Iker en el post',
        },
        {
          titulo: 'Contesta sus pendientes',
          actor: 'iker',
          decide: true,
          hace:
            'Lo que la rutina no decide sola: aplazar, retirar o poner otro post, y los choques entre fundadores. Los posts no se descartan, se aplazan.',
        },
      ],
      enlaces: [SEMANA],
    },
    {
      id: 'publicar',
      icono: 'publicar',
      nombre: 'Programar y publicar',
      linea: 'Por Unipile, un post por cuenta y día',
      cuando: 'Viernes y semana siguiente',
      resumen:
        'El viernes se cierra la semana siguiente y se programa. Un post con huecos no sale nunca: ni corchetes de pendiente ni nada en «Qué falta».',
      acciones: [
        {
          titulo: 'Aviso del viernes',
          actor: 'rutina',
          cuando: 'Viernes 12:00',
          tarea: 'contenido-aviso-viernes-auto',
          hace:
            'Mira qué posts de la semana siguiente no están listos para programar y de quién depende cada uno: texto, foto, pendientes y menciones sin perfil. Solo mira y apunta.',
          deja: 'avisos/AAAA-MM-DD-pendiente.md',
          avisa: 'Iker, con notificación',
        },
        {
          titulo: 'Cierra y programa',
          actor: 'iker',
          decide: true,
          cuando: 'Viernes',
          hace:
            'Pulsa «Programar posts» en la página Semana. Solo entra lo que no tiene huecos ni nada en «Qué falta». El post del lunes queda programado ese viernes.',
        },
        {
          titulo: 'Publicación por Unipile',
          actor: 'web',
          cuando: 'A su hora, 8:30 por defecto',
          hace:
            'El analizador sube cada post a su hora, uno por cuenta y día. La subida se enciende y se apaga en la cabecera de la semana.',
        },
        {
          titulo: 'Efecto abeja',
          actor: 'web',
          cuando: 'La primera hora',
          hace:
            'Al publicarse, aviso al Chat de contenido: los otros dos fundadores dan like, comentan y repostean, y el autor responde. No es una rutina: lo hace el analizador si está encendido.',
        },
        {
          titulo: 'Radar de comentarios',
          actor: 'rutina',
          cuando: 'Martes a viernes 9:05',
          tarea: 'contenido-radar-auto',
          hace:
            'Propone comentarios en posts recientes de la gente que seguimos y de contactos con negocio abierto. No envía ninguno: los publica cada fundador a mano.',
          deja: 'radar/AAAA-MM-DD.md, hasta 5 comentarios propuestos por cuenta',
          avisa: 'Iker, solo si hay propuestas',
        },
      ],
      enlaces: [SEMANA],
    },
    {
      id: 'medir',
      icono: 'medir',
      nombre: 'Medir',
      linea: 'Cada post contra su vara',
      cuando: 'Jueves 8:45 y lunes',
      resumen:
        'Lo publicado se mide contra la vara de su pilar en esa cuenta y contra su objetivo: alcance, notoriedad o conversión.',
      acciones: [
        {
          titulo: 'Medición',
          actor: 'rutina',
          cuando: 'Jueves 8:45',
          tarea: 'contenido-medicion-auto',
          hace:
            'Mide los posts con 3 días o más contra su vara y su objetivo, con las visitas a neety.com de cada post por su UTM en PostHog (no los clics de LinkedIn). Solo de los que se salen, una frase de aprendizaje con su tamaño de muestra.',
          deja: 'El resultado en el calendario y en las notas de cada post',
          avisa: 'Iker, solo si algo se sale mucho',
        },
        {
          titulo: 'Los 7 días',
          actor: 'rutina',
          cuando: 'Lunes 10:00',
          tarea: 'contenido-revision-lunes-auto',
          hace:
            'La revisión del lunes completa la medida con los 7 días y decide cada pilar: sigue, baja de frecuencia o se pausa. Un experimento entra en rotación con 3 publicados y medidos.',
        },
        {
          titulo: 'Panel de Métricas',
          actor: 'web',
          cuando: 'Todo el mes',
          hace: 'El mes contra sus objetivos: impresiones, visitas a neety.com desde LinkedIn (PostHog), leads, altas y demos, con el embudo.',
        },
      ],
      enlaces: [METRICAS],
    },
  ],
  vuelta: { de: 'medir', a: 'planificar', texto: 'Lo aprendido decide la semana siguiente' },
  bucles: [
    {
      id: 'medicion-lunes',
      titulo: 'Medición → Revisión del lunes',
      texto: 'Cada pilar en cada cuenta, 4 semanas contra su mediana: sigue, baja de frecuencia o se pausa.',
      fases: ['medir', 'planificar'],
    },
    {
      id: 'metricas-lunes',
      titulo: 'Métricas → Revisión del lunes',
      texto: 'La métrica que más se retrasa contra el objetivo del mes inclina el reparto de la matriz.',
      fases: ['medir', 'planificar'],
    },
    {
      id: 'feedback-borradores',
      titulo: 'Feedback → Borradores',
      texto: 'Estilo va a la voz de la persona; pilar, a estrategia.md; post, solo a ese texto. Lo siguiente ya sale con el cambio.',
      fases: ['corregir', 'escribir'],
    },
    {
      id: 'publicado-medido',
      titulo: 'Publicación → Medición',
      texto: 'El jueves, los posts con 3 días o más; el lunes, con 7. Cada uno contra su vara y su objetivo.',
      fases: ['publicar', 'medir'],
    },
    {
      id: 'validador',
      titulo: 'Validador → cada entrega',
      texto: 'Cada borrador y cada corrección pasan el validador del cerebro. Si falla, se reescribe antes de subirlo.',
      fases: ['escribir', 'corregir'],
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

export const NEWSLETTER: Cadena = {
  id: 'newsletter',
  titulo: 'Newsletter',
  entradilla:
    'Las inversiones industriales de España cada martes y el Radar del mes la primera semana. Un correo por persona y semana. La respuesta es la señal.',
  fases: [
    {
      id: 'entradas',
      icono: 'entradas',
      nombre: 'Entradas',
      linea: 'Los formularios de neety.com',
      cuando: 'Siempre',
      resumen: 'Todo el que se apunta lo hace por un formulario de neety.com, y todo entra por el mismo camino: /api/lead.',
      acciones: [
        {
          titulo: 'Se apunta',
          actor: 'lector',
          decide: true,
          hace: 'En neety.com: el formulario de la newsletter, o el corto del Radar y de los mapas.',
        },
        {
          titulo: 'Formularios de neety.com',
          actor: 'web',
          quien: 'neety.com',
          hace:
            'Newsletter, Radar y mapas. Desde el 01/12, el del Radar y el de los mapas llevan una casilla opcional para recibir también las inversiones de los martes. Todo entra por /api/lead.',
        },
      ],
    },
    {
      id: 'listas',
      icono: 'listas',
      nombre: 'Listas y bienvenidas',
      linea: 'El CRM reparte y Brevo da la bienvenida',
      cuando: 'Al apuntarse',
      resumen: 'El CRM pone a cada uno en su lista y Brevo le manda la bienvenida que le toca.',
      acciones: [
        {
          titulo: 'El CRM llena las listas',
          actor: 'fuera',
          quien: 'El CRM',
          hace:
            'Newsletter: listas 15, 16 y 19. Radar: 27. Mapas: 28. Las reconcilia el CRM: quien se mete a mano en Brevo sale en la siguiente pasada.',
        },
        {
          titulo: 'Bienvenida de inversiones',
          actor: 'fuera',
          quien: 'Brevo',
          cuando: 'Días 0, 3 y 7',
          hace:
            'Automatización de Brevo al entrar en la lista 15: tres correos. Mientras dura, la lista 24 «En bienvenida» le deja sin aviso semanal.',
        },
        {
          titulo: 'Bienvenida de Radar y mapas',
          actor: 'fuera',
          quien: 'Brevo',
          cuando: 'Un correo',
          hace: 'Qué le llega y cuándo. Responde «sí» si quiere también lo de los martes, o «demo» si quiere verlo con lo suyo.',
        },
      ],
    },
    {
      id: 'inversiones',
      icono: 'inversiones',
      nombre: 'Inversiones de la semana',
      linea: 'El aviso del martes, programado',
      cuando: 'Lunes 11:00',
      resumen:
        'Cada lunes se recogen las inversiones de la semana anterior, haya correo o no. Si toca aviso, sale el martes a las 09:05.',
      acciones: [
        {
          titulo: 'Aviso semanal',
          actor: 'rutina',
          cuando: 'Lunes 11:00',
          tarea: 'contenido-newsletter-auto',
          hace:
            'Recoge siempre las inversiones de España de la semana anterior, sin tope: son la base del Radar del mes. Si esa semana hay aviso, sube el Excel a neety.com, deja el correo en la página Newsletter y programa la campaña en Brevo, solo si pasa todas las comprobaciones.',
          deja: 'newsletter/semanas/AAAA-Wnn.md siempre. Con aviso, el Excel, el correo y la campaña (en borrador si falla algo)',
          avisa: 'Iker, con notificación, siempre',
        },
        {
          titulo: 'Puede pararlo',
          actor: 'iker',
          decide: true,
          cuando: 'Hasta el martes 09:05',
          hace:
            'Lo revisa en la página Newsletter y lo suspende en Brevo. No se pulsa «Programar» en la página: crearía otra campaña.',
        },
        {
          titulo: 'Brevo envía',
          actor: 'fuera',
          quien: 'Brevo',
          cuando: 'Martes 09:05',
          hace:
            'A las listas 15, 16 y 19, sin la 24. No hay aviso la semana del Radar ni la que ya lleva otro correo: un correo por persona y semana.',
        },
      ],
      enlaces: [NEWSLETTER_PAG],
    },
    {
      id: 'radar',
      icono: 'radar',
      nombre: 'Radar del mes',
      linea: 'La edición del mes, con todas las semanas',
      cuando: 'Día 1 · 12:00',
      resumen:
        'El día 1 se monta la edición del mes anterior, se publica en neety.com y su correo sale el primer jueves que sea día 3 o posterior.',
      acciones: [
        {
          titulo: 'Radar del mes',
          actor: 'rutina',
          cuando: 'Día 1 de cada mes, 12:00',
          tarea: 'contenido-radar-mes-auto',
          hace:
            'Monta la edición del mes anterior con las semanas guardadas y una búsqueda propia de los días sin semana. La publica en neety.com con su Excel y su mapa, y programa sus dos correos en Brevo.',
          deja: 'La edición en neety.com/radar, los dos correos en la página Newsletter y sus campañas en Brevo',
          avisa: 'Iker, con notificación, y avisos/',
        },
        {
          titulo: 'Puede pararlo',
          actor: 'iker',
          decide: true,
          cuando: 'Hasta el jueves 09:05',
          hace: 'Lo revisa en la página Newsletter y lo suspende en Brevo. No se pulsa «Programar» en la página.',
        },
        {
          titulo: 'Brevo envía',
          actor: 'fuera',
          quien: 'Brevo',
          cuando: 'Primer jueves desde el día 3, 09:05',
          hace: 'Dos versiones: una a la newsletter y otra a la lista 27 del Radar, sin clientes. Esa semana no hay aviso.',
        },
        {
          titulo: 'Posts del Radar en LinkedIn',
          actor: 'rutina',
          tarea: 'contenido-revision-lunes-auto',
          hace: 'La revisión del lunes planifica tres posts de la edición, uno por fundador, en las dos semanas siguientes.',
        },
      ],
      enlaces: [NEWSLETTER_PAG, SEMANA],
    },
    {
      id: 'respuestas',
      icono: 'respuestas',
      nombre: 'Respuestas',
      linea: '«Quiero esta», «sí» o «demo»',
      cuando: 'Lunes a viernes 12:00',
      resumen: 'Lo que contesta el suscriptor es la señal. La rutina lo lee cada día laborable y deja el trabajo hecho para Iker.',
      acciones: [
        {
          titulo: 'Responde',
          actor: 'lector',
          decide: true,
          hace: '«Quiero esta», «sí», «demo» o que no le escribamos más.',
        },
        {
          titulo: 'Respuestas',
          actor: 'rutina',
          cuando: 'Lunes a viernes 12:00',
          tarea: 'contenido-respuestas-auto',
          hace:
            '«Quiero esta»: borrador con el cargo al que escribir y por qué, nunca una persona. «Sí»: alta en la newsletter por el formulario de la web. «Demo»: borrador que ofrece la invitación.',
          deja: 'Borradores en el Gmail de Iker, las altas de los «sí» y newsletter/respuestas.md',
          avisa: 'Iker, con notificación, si alguien está para reunión o hay una baja',
        },
      ],
    },
    {
      id: 'ventas',
      icono: 'ventas',
      nombre: 'Ventas',
      linea: 'Iker contesta y propone la reunión',
      cuando: 'Al momento',
      resumen: 'Ninguna rutina envía, responde ni reenvía un correo. Lo que sale hacia el suscriptor lo manda Iker.',
      acciones: [
        {
          titulo: 'Revisa y envía',
          actor: 'iker',
          decide: true,
          hace: 'Los borradores de la rutina están en su Gmail. Los repasa y los envía él.',
        },
        {
          titulo: 'Reunión con Iker',
          actor: 'iker',
          decide: true,
          hace: 'Cuando alguien responde «demo», pide su segunda empresa o pregunta por Neety, la reunión la propone Iker en persona.',
        },
      ],
    },
    {
      id: 'medir',
      icono: 'medir',
      nombre: 'Medir',
      linea: 'Apertura, clic y bajas',
      cuando: 'Jueves 8:45',
      resumen: 'Cada correo se mide dos veces y el resultado va a sus notas, para que el siguiente salga mejor.',
      acciones: [
        {
          titulo: 'Medición',
          actor: 'rutina',
          cuando: 'Jueves 8:45',
          tarea: 'contenido-medicion-auto',
          hace:
            'El aviso con 2 y con 7 días; el Radar por audiencia; la bienvenida una vez al mes. Clic único: mínimo 5 %, éxito 8 %. Si un correo pasa del 3 % de bajas, se para y se revisa.',
          deja: 'Las cifras en las notas de cada correo',
          avisa: 'Iker, si un correo pasa del 3 % de bajas',
        },
        {
          titulo: 'Panel de Métricas',
          actor: 'web',
          cuando: 'Todo el mes',
          hace: 'Altas a la newsletter, apertura, clic y bajas, contra el objetivo del mes.',
        },
      ],
      enlaces: [METRICAS, NEWSLETTER_PAG],
    },
  ],
  vuelta: { de: 'medir', a: 'inversiones', texto: 'Lo medido decide el siguiente correo' },
  bucles: [
    {
      id: 'medicion-correo',
      titulo: 'Medición → Siguiente correo',
      texto: 'El A/B de asunto se lee en acumulado, tras 3 o 4 envíos, y el Radar por audiencia. Si un correo pasa del 3 % de bajas, se para.',
      fases: ['medir', 'inversiones'],
    },
    {
      id: 'si-alta',
      titulo: '«Sí» → Listas',
      texto: 'Quien responde «sí» entra por el mismo camino que el formulario: el CRM lo pasa a la lista 15 y le salta la bienvenida.',
      fases: ['respuestas', 'listas'],
    },
    {
      id: 'respuestas-ventas',
      titulo: 'Respuestas → Ventas',
      texto: 'Un «demo», una segunda empresa o una pregunta por Neety avisan a Iker al momento: está para la reunión.',
      fases: ['respuestas', 'ventas'],
    },
    {
      id: 'semanas-radar',
      titulo: 'Semanas → Radar del mes',
      texto: 'Cada lunes se guardan todas las inversiones de la semana, haya aviso o no. Con ellas se monta el Radar.',
      fases: ['inversiones', 'radar'],
    },
    {
      id: 'metricas-entradas',
      titulo: 'Métricas → Entradas',
      texto: 'Las altas a la newsletter, la apertura, el clic y las bajas, contra el objetivo del mes que fija Iker.',
      fases: ['medir', 'entradas'],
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

export const CADENAS: Cadena[] = [LINKEDIN, NEWSLETTER];
