# «Mis señales»: la newsletter de inversiones filtrada para cada suscriptor

> **Lo que cambió al aprobarse (10/12/2026)**, y manda sobre lo de abajo donde choque:
> - **Nombre:** «Mis señales» (`neety.com/mis-senales?t=…`), no «Tu Radar».
> - **Tres modos**, uno elegido por defecto: «Que las elija Neety» (por defecto, también para los suscriptores actuales), «Las configuro yo» (qué vendéis, zonas, movimientos y «algo más») y «Mandádmelas todas». Más un campo opcional de feedback («¿Echas algo en falta?»).
> - **Al apuntarse**, en la misma pantalla de confirmación: la IA ya ha leído la web del dominio y enseña el filtro y la vista previa («de las 70 te habrían llegado 6»). Si cierra, se queda con «Que las elija Neety» sin pulsar nada. Con correo personal se le pide una línea con qué vende.
> - **Se lee también el perfil público de LinkedIn de la persona** (cargo y zona), además de la web y la página de empresa. Lo hace la rutina prescriptora (`contenido/rutinas/mis-senales.md`), con un agente por suscriptor. Está en la política de privacidad (apartado e.1, base de interés legítimo).
> - **Los actuales**, filtrados por defecto desde el primer martes. El aviso no va en un correo aparte: la primera semana el bloque filtrado lleva un párrafo que lo explica y enlaza a cambiarlo (`montar-aviso-semanal.py --estreno`).
> - **Brevo, comprobado el 10/12 en la vista previa:** `{{ contact.RADAR_SEMANA | safe }}` pinta el HTML del atributo y `{% if contact.RADAR_N %}` funciona. Sin `| safe` sale el HTML en crudo. Atributos creados: `RADAR_SEMANA`, `RADAR_N`, `RADAR_FILTRO`, `RADAR_TOKEN`. El plan B (transaccional por lotes) no hace falta.
> - **Piezas:** Worker `api/radar-senales.js` (tablas `radar_perfiles` y `radar_semanas`, migración 0005) · componente `components/senales/MisSenales.tsx` · `scripts/personalizar-aviso.py` (paso 4b de `rutinas/newsletter.md`) · `montar-aviso-semanal.py --personalizado [--estreno]`.

> Propuesta del 10/12/2026. Estado: **pendiente de aprobar**. Es la «fase siguiente» que dejó abierta el diseño del 26/11 (`2026-11-26-newsletter-inversiones-design.md` §2, no-objetivo «filtrar el correo por el sector de cada lector»). Prototipo navegable en local: `~/Desktop/seo/landing-mi-radar` (copia aparte de `landing`, sin commit), ruta `/radar/mi-radar`.

## 1 · Para qué

Hoy cada martes salen 5 a 8 inversiones elegidas por importe de las ~70 de la semana, iguales para todos. Quien vende válvulas en Castilla y León tiene que buscar las suyas en el Excel, y muchas semanas ninguna de las 8 del correo es para él.

La idea: **que a cada suscriptor le lleguen solo las inversiones que le pueden comprar a él, con una línea de por qué**. Es Neety en pequeño (lo que vendes → quién invierte y te puede comprar → por qué), así que cada correo es una demostración del producto, y el «quiero esta» sale de inversiones que de verdad le tocan.

El nombre de fuera es **«Tu Radar»**. «AI newsletter» o «AI magnet» es como se llama el patrón en marketing; al lector no se le dice.

## 2 · Lo que se sabe hoy (datos del 10/12)

- **Volumen suficiente para filtrar.** W49: 70 inversiones (41 ayudas concedidas, 18 tramitaciones ambientales, 4 plantas nuevas, 3 ampliaciones, 3 inversiones productivas, 1 línea nueva), en 14 sectores y 13 comunidades. Noviembre: 137. Con filtro, un proveedor típico se queda con 3 a 8 a la semana.
- **La audiencia.** El aviso semanal va a las listas 15, 16 y 19, sin la 24 (en bienvenida); los clientes de la 22 sí lo reciben. El Radar del mes va a las mismas listas, sin la 21 ni la 22, más una campaña aparte a la 27 (solo Radar). Contando las listas 15, 16, 19 y 27 sin clientes: 326 contactos, 42 en lista negra, unos 284 a los que se escribe. 228 con correo de empresa (209 dominios distintos) y 98 con Gmail, Hotmail o similares. Brevo solo tiene `EMPRESA` en 48 y ningún cargo: **de casi nadie sabemos qué vende**.
- **Línea base a batir** (panel Newsletter): correo 15 con el Excel, 32,8 % de apertura real y 5,6 % de clic; la doctrina pide 5 % de mínimo y 8 % de éxito. «Quiero esta» apuntados en `respuestas.md`: ninguno todavía.
- **El motor ya existe.** `worker/agendar/api/radar-encaje.js` (24/11) cruza «lo que vendes» con una edición y devuelve encaje alto o medio y el porqué, con Claude Haiku. Se quitó de la web el 26/11 porque no traía suscripciones (4 personas, 6 búsquedas, nadie se suscribió). En `docs/decisiones.md` quedó escrito cómo volvería: «lo que vendes o la web de tu empresa → a qué empresas atacarías y por qué → ¿te avisamos cada mes?», con la suscripción como cierre y sin respuestas de «ninguna encaja». Esta propuesta es eso mismo.
- **Prueba real (spike del 10/12).** 12 dominios de suscriptores. Se leyó la portada de su web y, con un modelo pequeño, se sacó su perfil y se cruzó con las 70 de la W49:
  - 9 de 12 portadas dieron texto. Las de Salto, Domino y Nederman no (se cargan con JavaScript o bloquean la descarga). La de Carburos dio muy poco texto. El LinkedIn de empresa por Unipile sí dio la descripción y el sector de Nederman y de Carburos.
  - El perfil acierta en todas las que se leyeron: válvulas (Phival), filtración de humos (Nederman), herramienta industrial (Unceta), protecciones de almacén (MPM), bombas y sellos (Flowserve), EPIs (Portwest), robótica (Inser).
  - Los encajes son buenos cuando el producto es concreto: Nederman → mecanizados, láser y esmaltado; Unceta → los cinco talleres de mecanizado aeronáutico; Phival → biometano, química y farma.
  - **Pero a los generalistas les encaja todo.** Portwest (EPIs) y Kaizen (consultoría financiera) llenan las 8 con cualquier planta. Ahí hace falta que la persona diga su zona o su foco.
  - **La IA no ve el puesto de quien lee.** El caso de Endesa (empresa enorme, el lector lleva la zona norte e industria) no se resuelve con la web: lo tiene que decir él.
  - Un «porqué» salió con una palabra en cirílico («потребencia»). Hace falta una comprobación de salida antes de enviar.
  - Coste medido: unos 6.000 tokens de entrada y 400 de salida por suscriptor y semana con 70 filas. 300 suscriptores son ~1,8 M de entrada a la semana, casi todo la misma tabla, que se puede cachear.
- **Fuera (informe del 10/12):**
  - Las alertas por perfil son el formato que funciona en este terreno: TED (hasta 25 búsquedas guardadas por CPV y NUTS) y Gobierto (alertas de licitaciones por palabra, CPV y lugar, desde 24 €/mes).
  - Rasa.io publica aperturas del 47 al 68 % en newsletters personalizadas por suscriptor. Son casos propios sin grupo de control.
  - Cada campo de formulario cuesta conversión: 1 campo 18,2 %, 2 campos 13,0 %, 4 campos 9,9 % (NP Digital, 404 landings). Los textarea y los desplegables son lo que más hunde.
  - HubSpot hace exactamente el patrón «solo el correo y el resto lo rellena el enriquecimiento» (form shortening).

## 3 · Objetivos, no-objetivos y lo que lo haría fracasar

**Objetivos**
- Cada suscriptor recibe, el martes y en el Radar del mes, sus inversiones con el porqué.
- El alta sigue siendo de un campo (el correo). Lo demás lo propone la IA y la persona lo corrige con clics.
- Lo prepara la máquina: el lunes no cuesta a Iker más de lo que cuesta hoy.

**No-objetivos (v1)**
- Un chat. La búsqueda tiene una sola respuesta (decisión del 24/11).
- Datos personales de fuera: ni el LinkedIn de la persona ni enriquecedores de contacto. Solo la web y el LinkedIn **de la empresa**, y lo que la persona dice.
- Más regiones que España.
- Un correo distinto cada día. Sigue el ritmo de hoy: un correo por persona y semana.

**Lo que lo haría fracasar aunque funcione**
- Que un filtro mal propuesto esconda la inversión que le tocaba. Por eso el Excel con todas va siempre y hay un «Recibirlas todas» de un clic.
- Un correo vacío o con «ninguna encaja esta semana».
- Un porqué inventado (cifra, equipo o dato que no está en la fila), o en otro idioma.
- Que parezca que espiamos: el aviso dice qué leemos (la web pública de la empresa) y para qué.
- Romper lo que ya funciona: la campaña, el A/B, la baja, las estadísticas del panel y la regla de un correo por persona y semana.

## 4 · Las dos vías y por qué se combinan

| Vía | Qué es | A favor | En contra |
|---|---|---|---|
| **A · Prescribimos** | Con el dominio del correo, la IA lee la web de la empresa (y su LinkedIn de empresa si la web no se deja) y decide qué le mandamos | Cero esfuerzo para el lector, sirve para los 228 que ya están, es la demo de Neety | No ve ni la zona ni el puesto de quien lee; con los generalistas encaja todo; no hay web con Gmail (98 de 326) |
| **B · Declaran** | Formulario de preferencias: sector, zona, tipo de señal, texto libre | Recoge lo que la IA no puede saber (el caso Endesa) | Cada campo baja la conversión; la mayoría no lo rellena; un desplegable de sectores no dice qué vende |
| **C · La IA propone y la persona confirma** (recomendada) | A + B en un solo paso: el alta es solo el correo; enseguida «esto es lo que hemos entendido de vuestra empresa», con zona y tipos de movimiento en chips y una línea libre opcional; debajo, «con esto, la semana pasada te habrían llegado estas N» | El alta sigue con un campo; la vista previa es el imán; la persona solo corrige; con Gmail se le pregunta qué vende en una línea | Hay que construir el segundo paso y guardar el perfil |

**Se elige C.** A sola falla en los dos casos que más importan (generalistas y grandes cuentas con un lector de zona). B sola choca con lo que se sabe de formularios y con la decisión del 19/11 de pedir solo el correo en recursos. En C la IA hace el trabajo y la persona solo confirma o corrige.

## 5 · Cómo funciona

### 5.1 · El perfil de cada suscriptor

Un registro por correo:
- **qué vende**: una frase;
- **sectores cliente**;
- **zona**: comunidades, o toda España;
- **tipos de movimiento**: planta nueva, ampliación, línea nueva, tramitación ambiental, ayuda concedida, inversión productiva; ninguno marcado = todos;
- **matiz libre**: «solo zona norte», «solo proyectos de más de 10 M€», «no me mandes biometano»;
- **origen**: `ia` o `confirmado`;
- **fecha de confirmación**.

Se guarda en la D1 `landing` del Worker de neety.com, en una tabla nueva `radar_perfiles`, porque ahí viven el alta (`/api/lead`) y el motor de encaje. Se copia a Brevo en dos atributos: `RADAR_FILTRO` (la frase que se enseña en el pie) y `RADAR_TOKEN` (el enlace para ajustarlo sin contraseña).

**Comprobado el 10/12:** la sincronización del CRM con Brevo (`saldu/src/brevo.js`) solo escribe `NOMBRE`, `APELLIDOS` y `EMPRESA` con `updateEnabled`, así que no pisa atributos nuevos.

### 5.2 · El alta en neety.com (los que llegan nuevos)

`SuscripcionBloque` (Radar y mapas) y `/newsletter` mantienen el primer paso tal cual: correo y privacidad. Lo nuevo va **después** de apuntarse, en el estado «Hecho»: se le enseña algo antes de pedirle nada, como recomiendan las fuentes.

1. «Leyendo vuestra web…»: `POST /api/radar/perfil` con el correo. El Worker baja la portada del dominio (y, si no se deja, el LinkedIn de empresa por Unipile) y devuelve el perfil propuesto. Con un correo personal, se salta la lectura y se pregunta «¿Qué vende tu empresa?» en una línea.
2. Tarjeta «Esto es lo que hemos entendido de <empresa>», con qué vendéis editable, zona en chips, tipos de movimiento en chips y «¿Algo más?» opcional. El ejemplo de ese campo es la pregunta que la IA no supo contestar (en el spike, «¿Trabajáis más en proyectos nuevos o en reposición?»).
3. Debajo, la **vista previa en vivo**: «Con este filtro, de las 70 de la semana pasada te habrían llegado 8», con las tarjetas de siempre (Encaja mucho / Puede encajar, porqué, fuente). Cada chip la recalcula.
4. «Guardar mi radar». Si no lo pulsa, se queda con el perfil propuesto (origen `ia`).

El prototipo local enseña exactamente esto con tres suscriptores reales (Phival, Nederman, MPM) y la W49.

### 5.3 · Los que ya están (unos 284)

- **Una sola vez, antes del primer correo filtrado:** se propone el perfil de cada uno con la misma lectura de la web. Con correo personal, el perfil queda vacío y recibe el correo general hasta que diga qué vende.
- **Se les pregunta dentro de un correo que ya sale**, no en uno nuevo (un correo por persona y semana). En el aviso que se elija, una línea personalizada con `{{ contact.RADAR_FILTRO }}`: *«Desde enero te mando solo las que te tocan. He entendido que vendéis válvulas industriales. ¿Acierto? Ajústalo aquí»*. El enlace lleva su `RADAR_TOKEN` y abre la misma tarjeta del paso 2, ya rellena.
- Quien no conteste se queda con el perfil propuesto (la decisión abierta del §8).

### 5.4 · El correo del martes, filtrado

La rutina del lunes (`rutinas/newsletter.md`) sigue igual hasta escribir `newsletter/semanas/AAAA-Wnn.md`. Después, un paso nuevo:

0. **Subir las filas de la semana al Worker**: la rutina las manda a la D1 por una ruta nueva con `API_TOKEN` (`POST /api/radar/semana`, con la clave `AAAA-Wnn` y las filas del fichero). Así no hace falta tocar `~/Desktop/seo/landing` ni esperar a compilar la web. La vista previa del alta (§5.2) lee de ahí la última semana.
1. **Cruzar** las filas de la semana con cada perfil. Lo hace el Worker con el motor de `radar-encaje.js` (una ruta nueva con `API_TOKEN`, `POST /api/radar/personalizar`, que devuelve el bloque de cada correo): la tabla de la semana va cacheada en el prompt y cambia solo el perfil. La zona y los tipos se filtran antes, sin IA; la IA solo ordena y escribe el porqué.
2. **Comprobar** cada porqué antes de guardarlo: en español, sin cifras que no estén en su fila y con el `i` dentro de la tabla. El que falle se cae.
3. **Montar el bloque de cada persona**: de 3 a 8 inversiones con empresa, dónde, el porqué y la fuente. Va en HTML de correo, en un atributo de Brevo `RADAR_SEMANA` (máximo 10.000 caracteres por atributo; 8 filas son unas 3.000), más `RADAR_N` con cuántas son. **Los escribe la rutina del lunes** en lote por la API de contactos, con la `BREVO_API_KEY` que ya usa para programar la campaña. Así el Worker no necesita una clave de Brevo nueva entre sus secretos. Ese mismo paso pone al día `RADAR_FILTRO` y `RADAR_TOKEN` de los perfiles nuevos o cambiados esa semana.
   - **Si a alguien le salen menos de 3:** «Esta semana, en tu zona, solo hay N. Y estas son las tres más grandes de España».
   - **Sin perfil:** el bloque general de hoy, el mismo para todos.
4. **La campaña es una sola, como hoy** (mismas listas, A/B, pie con baja, `auditar-campanas-brevo.py`, programada el martes a las 09:05). El cuerpo lleva `{% if contact.RADAR_N %}{{ contact.RADAR_SEMANA }}{% else %}<bloque general>{% endif %}`. El asunto A/B pasa a ser personal donde se pueda: «{{ contact.RADAR_N }} inversiones para <empresa> esta semana».
   - Se descartó el envío transaccional por lotes, que permite un bucle de verdad por persona: se pierden las estadísticas de campaña del panel y la baja hay que montarla a mano. Queda como plan B si Brevo no pinta HTML desde un atributo (ver §7).
5. **El pie** lleva el filtro y dos enlaces: «Tu filtro: válvulas · Castilla y León · todos los movimientos. Ajustar mi radar · Recibirlas todas».
6. El «quiero esta» y la rutina de respuestas no cambian.

### 5.5 · El Radar del mes

Mismo mecanismo con las filas del mes: «Tus N de este mes» arriba, y el mapa, las tendencias y la edición completa debajo, como hoy. Así el Radar no pierde su función de edición pública.

### 5.6 · La parte de la IA, sin magia

| Paso | Cuándo | Qué modelo | Qué ve |
|---|---|---|---|
| Perfil de empresa | Al apuntarse (y una vez para los que ya están) | El del motor (`claude-haiku-5-5`, `RADAR_ENCAJE_MODEL`) | Texto de la portada del dominio o la descripción del LinkedIn de empresa |
| Encaje semanal | Lunes, tras escribir la semana | El mismo | Las filas de la semana y el perfil |
| Comprobación | Tras el encaje | Reglas en código | El porqué contra su fila |

- **El cruce no corre en el Mac:** vive en el Worker de Cloudflare, con la clave de producción. La rutina del lunes sube la semana, lo lanza, escribe los bloques en Brevo y programa la campaña. Ya dependía del Mac para programar, así que esto no añade una dependencia nueva. Pasar también la escritura en Brevo al Worker (con su clave entre los secretos, que pone una persona) es una mejora para después.
- Esto responde a la idea de llevarlo «al escritorio remoto»: es más sencillo y más fiable que un agente en una máquina remota.
- **Coste:** tokens medidos en el §2. El precio por millón del modelo se confirma al montarlo. Con la tabla cacheada, la entrada que se paga entera es solo la del perfil.

### 5.7 · RGPD y aviso

- Leer la web pública de la empresa para elegir qué inversiones mandarle es tratar datos de la empresa, no de la persona. Base legal: interés legítimo, ponderado y dicho.
- No se toca el LinkedIn personal ni un enriquecedor de contacto. La CNIL multó a Kaspr con 240.000 € en 2024 por extraer contactos de LinkedIn sin informar.
- El texto bajo el paso 2 y en la política de privacidad: qué leemos (la web pública de tu empresa), para qué (elegir qué inversiones mandarte), que lo cambias cuando quieras desde cualquier correo y que puedes pedir recibirlas todas.
- El art. 22 no aplica: filtrar un correo no produce efectos jurídicos.
- **Se lo pasa Iker a quien lleve lo legal antes de publicarlo.**

## 6 · Fases y calendario

| Fase | Qué | Cuándo |
|---|---|---|
| 0 · Validar | Perfil propuesto de los ~228 con dominio, en un fichero; Iker revisa 20 al azar. Si acierta en 17 o más, seguimos | Semana del 14/12 |
| 1 · Preguntar | Línea «¿Acierto?» con `RADAR_FILTRO` y el enlace en el aviso de la W52 (martes 29/12). Antes: la página `neety.com/radar/mi-radar?t=…`, el token y los perfiles, y la revisión legal del aviso. El 15/12 no da: ese aviso se programa el lunes 14, la misma semana de la validación | 29/12 |
| 2 · Primer martes filtrado | Aviso 2027-W01 | Martes 12/01/2027 |
| 3 · Alta nueva | El paso 2 tras apuntarse en Radar, mapas y `/newsletter` | Enero |
| 4 · Radar filtrado | «Tus N de este mes» en el Radar de enero | Jueves 04/02/2027 |

**Cómo se mide** (`decidir con datos`): en los cuatro primeros martes filtrados, clic único y «quiero esta» por grupo dentro de la misma campaña.
- **Control:** un 20 % de quienes tienen perfil, elegido al azar y fijo durante las cuatro semanas, recibe el correo general. Sirve de comparación limpia; los de correo personal no valen como control porque son otra gente.
- **Grupos:** filtrado con perfil confirmado, filtrado con perfil propuesto, control.
- El grupo de cada persona se guarda en un atributo `RADAR_GRUPO` para sacar las cifras del panel.
- **Éxito:** el grupo filtrado pasa del 8 % de clic, aparecen los primeros «quiero esta» y las bajas no suben del 0,5 %.
- **Si el filtrado no supera al general en 4 semanas:** se vuelve al correo único y se deja el perfil solo para el Radar.

## 7 · Lo que hay que comprobar antes de construir

1. **Que Brevo pinte HTML desde un atributo de contacto** en una campaña, sin escaparlo. Se prueba con un envío de prueba a `iker@` en una plantilla de prueba. Si no lo pinta: plan B, transaccional por lotes con `params` y `{% for %}` (hasta 1.000 versiones por llamada), con la baja puesta a mano y cruzando antes con las bajas de marketing.
2. Que crear los atributos `RADAR_FILTRO`, `RADAR_TOKEN`, `RADAR_SEMANA` y `RADAR_N` en Brevo no choca con nada. Eso cambia la cuenta, así que se hace con el OK de Iker.
3. Que el Worker puede leer webs de fuera a tiempo (límite de CPU y de subpeticiones de Cloudflare). Si no, la lectura se hace en segundo plano y la tarjeta aparece en el correo de bienvenida.

## 8 · Decisiones

**Las que tomo yo (corregibles):**
- Nombre: «Tu Radar».
- El perfil vive en la D1 de `landing` y se copia a Brevo.
- Una sola campaña con un bloque por persona. El transaccional queda como plan B.
- Las filas de cada semana llegan al Worker por una ruta con `API_TOKEN`. Los bloques los escribe en Brevo la rutina del lunes.
- Los clientes que reciben el aviso también lo reciben filtrado si tienen perfil.
- Un 20 % de control al azar durante cuatro semanas.
- La primera pregunta, el 29/12; el primer martes filtrado, el 12/01.
- Entre 3 y 8 por persona, rellenando con las más grandes si salen menos.
- El Excel con todas va siempre.
- La IA no lee nada personal.
- El cruce corre en el Worker, no en el Mac.

**La que es de Iker:** a quien no conteste el «¿Acierto?», ¿le filtramos con el perfil que propuso la IA (recomendado: más gente prueba el formato, con el Excel y «Recibirlas todas» como red) o le seguimos mandando el correo general hasta que confirme?

## 9 · Lo que se deja al constructor

- El texto final del paso 2, de la línea «¿Acierto?» y del pie, con `email-marketing.md` y `validar-email.py`.
- El esquema de `radar_perfiles` y su migración.
- El prompt del perfil a partir del de `radar-encaje.js`.
- Los límites de `/api/radar/perfil`: los de `radar-limites.js` u otros propios.
- El orden exacto del paso nuevo dentro de `rutinas/newsletter.md` y `rutinas/radar-mes.md`.
- Ponerlo también en `cerebro/frontend/src/components/cadena/datos.ts` (la Cadena).
