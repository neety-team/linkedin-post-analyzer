# SKILL: email-marketing — La newsletter de Neety (asuntos, cuerpos, remitentes y sistema de tandas)

> **name:** email-marketing
> **description:** Cómo se escribe, planifica y entrega la newsletter de Neety. Objetivo: convertir la lista templada (leads de LinkedIn, lead magnets, webinars) en demos/diagnósticos. Define el asunto (= el hook del email), el cuerpo (hereda el formateado de posts), los 4 remitentes rotativos y el sistema de tandas de 2 semanas.
> **when-to-use:** Cargar SIEMPRE que se escriba, edite o planifique un email de la newsletter de Neety, una secuencia de bienvenida o una campaña a la base de datos. Se apoya en `aboutme` (identidad e ICP), `brand-voice` (voz y anti-IA), `global-instructions §3` (formateado del cuerpo) y `working-preferences` (entrega y validación proactiva).

---

## 0 · Qué es esto y qué NO es

- **NO es cold email.** La lista es audiencia TEMPLADA: ya nos conocen (descargaron un lead magnet, comentaron un post, vinieron de un webinar o dejaron el correo). No se escribe como desconocido pidiendo reunión.
- **La escalera:** familiaridad → confianza → conversación → diagnóstico/demo. Cada email empuja UN peldaño, no los cuatro.
- **Objetivo primario de cada campaña:** que agenden demo/diagnóstico en **`https://neety.com/solicitar-demo`** (⛔ desde el 2026-10-05 en correos y posts, Iker; antes `recursos.neety.com/agendar/`, que ya es fallo en `validar-email.py`. Donde el resto de este fichero diga `/agendar/`, léase la web nueva). **Secundario:** que RESPONDAN al email (la respuesta abre conversación Y mejora entregabilidad).
- **Nunca se vende la suscripción a Neety en el email.** Se vende el siguiente paso: el diagnóstico, la demo, la respuesta.
- La demo no se vende como "te enseñamos el software": se vende como **"revisamos dónde pierdes tiempo y oportunidades en tu proceso comercial"**. La palabra "diagnóstico" baja fricción; "demo" para leads calientes.

**Regla final (de los apuntes de expertos):** cada email cumple al menos UNA de estas funciones: enseñar algo útil · hacer consciente un problema · aumentar confianza en Neety · mostrar una oportunidad concreta · generar una respuesta · conseguir una demo. Si no cumple ninguna, no se envía.

---

## 📏 0-DATOS · LO MEDIDO MANDA SOBRE LO SUPUESTO (2026-12-10, Iker) — leer antes que el resto

Casi todo este fichero se escribió entre julio y noviembre de 2026, con corpus ajenos y criterio del equipo, para una newsletter de historias que ya no existe: desde el 09/12 la newsletter es el aviso semanal de inversiones (§5S) y el Radar del mes (§5R). **Iker lo dijo el 10/12: es conocimiento viejo, hecho de suposiciones.** Por eso:

1. **Una regla de aquí vale si tiene un dato nuestro detrás.** Las que no lo tienen son hipótesis: se pueden seguir, pero no deciden nada contra un dato nuevo ni contra una prueba. Las secciones nuevas llevan *(sin medir: criterio del equipo)* cuando lo son.
2. **Cada cambio en el correo es una prueba con una sola variable** (`5-UNA-VARIABLE`): se apunta en las `notas` del correo qué cambió y qué se espera, y a los 7 días qué pasó.
3. **Se mide con tres fuentes, y por este orden:**
   - **Respuestas** (`contenido/newsletter/respuestas.md`): la señal de intención más fuerte.
   - **PostHog** (MCP `posthog`, por `utm_campaign` y `utm_content`): quién llega a neety.com desde cada enlace y qué hace después (`listado_enviado`, `radar_mapa_empresa`, `cta_reunion`). Manda sobre el clic de Brevo.
   - **Brevo** (`scripts/metricas-brevo.py`, entregas, clics por enlace y bajas). **Las aperturas no valen**: en la W49 Brevo contó 7 aperturas y 11 personas que pulsaron.
4. **Lo que dicen los datos a 10/12/2026** (de quien llega a neety.com desde un correo, últimos 45 días, PostHog):
   - Lo que más se usa es el **mapa del Radar** (27 personas abren alguna empresa) y los **bloques del Radar** (31).
   - **Lo que acaba en una petición es «Pide tu listado»**: 4 empiezan y 3 lo envían. Reuniones desde un correo: 1 que empieza a agendar.
   - **«Quiero esta» lleva 0 respuestas** desde que salió en el correo 15 (24/11), en el Radar de noviembre y en la W49. La idea es buena (respuesta = conversación), pero así escrita no funciona.
   - El aviso W49 (9/12, correo general): 194 entregados, 3,6 % de personas que pulsan a los dos días (Brevo), 3 personas en el Excel y 2 en el consejo (PostHog).
   - Con 200 suscriptores, un mes no basta para decidir nada pequeño. Las comparaciones van con grupo de control (§5S-PERSONAL) y se suman semanas.

---

## 🔴🔴 0b · NOS CANCELARON LA CUENTA AL TERCER ENVÍO (2026-08-11) — leer antes que nada

191 correos, **0 denuncias de spam**, 46% de aperturas, cuenta de pago y dominio autenticado. Cancelada igual, por supuesta violación de la política anti-spam. **Los números buenos no protegen si el perfil de la cuenta enciende las alarmas.**

### Las seis señales, que juntas dibujan a un spammer
1. **Cuenta nueva importando 1.310 contactos por API**, sin pasar por ningún formulario de la plataforma.
2. **Los contactos entraron con `opted_in_at: null` y `optin_ip: null`** porque la migración de CRM perdió las fechas de alta. Sus términos exigen consentimiento *"activo y consciente"*: sin timestamp ni IP no hay forma de enseñarlo, y ellos lo ven en cada registro.
3. **Volumen escalando: 54 → 137 → 337 en cuatro días.** Lo hicimos bien a propósito. ⚠️ **Pero escalonar y calentar para un envío masivo tienen la misma silueta desde fuera.**
4. **3,65% de bajas** en el segundo envío (norma: 0,2-0,5%). Esperable en un re-permiso, pero el umbral no distingue intenciones.
5. 🔴 **Una baja marcó como motivo "Nunca me registré en esta lista de correo"**, a las 03:41; la cancelación llegó esa mañana. **El motivo de cada baja lo guardan ellos y NO aparece en el panel de métricas**, así que no lo ves venir.
6. 🔴🔴 **El propio texto del correo admitía que no había opt-in.** *"Me toca ordenar los correos que nos dejaron el año pasado / y no hay manera / cuál de todas, ni idea."* Cuando contestaron, el motivo fue literalmente *"su contenido no está permitido"*: **habían leído el correo.**

### ⛔ LA REGLA QUE SALE DE AQUÍ Y MANDA SOBRE CUALQUIER IDEA CREATIVA
**Nunca se escribe en un correo que no sabemos de dónde salió el contacto.** Aunque sea verdad, aunque sea la gracia del correo y aunque funcione con el lector (funcionó: 46% de aperturas y una reunión el mismo día). **El texto lo lee también un revisor de cumplimiento**, y para él es una confesión firmada.

Un re-permiso se escribe igual de bien sin admitir nada:

| ⛔ Nunca | ✅ Así |
|---|---|
| "No sé de qué te conozco" | "Queremos mandarte solo lo que te interese" |
| "Ordenando los correos del año pasado" | "Estamos reorganizando la newsletter" |
| "¿De qué nos conocemos?" | "¿Qué tema te interesa más?" |

Misma segmentación, misma respuesta del lector, cero munición.

### Qué se hace distinto la próxima vez, en orden
1. **Importar SOLO a quien tenga el tick de consentimiento**, aunque sean 50 de 1.000. Nosotros teníamos el dato en el formulario y no lo usamos como filtro. Solo eso lo habría evitado.
2. **Lista de supresión con los clientes dentro, antes de importar** (ver §9c).
3. **Verificar la lista** (~10 $/1.000) antes del primer envío, no después.
4. **No escribir que no sabemos el origen** (arriba).
5. **Empezar por 20-30, no por 54**, y subir más despacio.
6. **Presentarse a soporte ANTES del primer envío grande**, explicando el origen de la lista. Una cuenta nueva con lista importada es sospechosa por defecto; presentarte tú primero cambia quién lleva la iniciativa.

### Lo que dicen sus términos, leídos el 2026-08-11
- ✅ **Repetir la misma campaña NO está prohibido.** No aparece por ninguna parte.
- ⛔ *"Tus listas deben ser suscripciones basadas en permiso"* (§2.1.2) y *"los destinatarios deben dar su consentimiento activamente mediante un acto consciente; no se permiten casillas premarcadas"* (§7.3). **Ahí es donde nos cogieron.**
- ⛔ §9.1 (contenido prohibido: adulto, MLM, apuestas, adelgazamiento, odio, estafas) **no describe nuestro correo**. Es el único frente donde son atacables.
- ⚠️ §16.2: *"podemos cancelar en cualquier momento, con o sin causa"*. **Apelar sale barato pero las probabilidades son bajas: monta el plan B en paralelo desde el minuto uno.**

**Léete los términos del proveedor ANTES de importar. Nosotros los leímos después de que nos cancelaran.**

---

## 🔵 0c · MIGRACIÓN A BREVO — el runbook (decidido el 2026-08-18, técnica hecha el 2026-08-20)

Tras la cancelación de MailerLite (`§0b`), migramos a Brevo. Esto no es "montar la herramienta otra vez": es aplicar cada lección del post-mortem ANTES del primer envío, no después.

### ✅ Lo que YA está hecho (2026-08-20) y no hay que volver a decidir

- **Cuenta de Brevo creada, dominio conectado desde Cloudflare y verificado.**
- **API a secas, NUNCA el conector MCP.** El que llama a Brevo no es un chat: es un worker desatendido del CRM en Railway, cada 60 min. MCP es un protocolo para que un agente conversacional use herramientas; un servicio Node necesita `fetch()`. ⚠️ El conector MCP de **MailerLite** que sigue apareciendo en la sesión está **MUERTO** (cuenta cancelada): no lo uses para nada.
- **La API key vive en el CRM** (Marketing → Integraciones), guardada en `app_settings`, **nunca pegada en el chat ni commiteada**. Así se rota sin desplegar.
- **El CRM ya habla con Brevo.** `src/brevo.js` sustituye a `src/mailerlite.js` en `sales-crm-Neety`. Spec completa con el porqué de cada decisión: `docs/superpowers/specs/2026-08-20-migracion-mailerlite-a-brevo-design.md` **de ese repo**.
- **Las bajas van en los DOS sentidos**, que antes no. La dirección CRM → proveedor estaba escrita pero no se llamaba: quien se daba de baja por el enlace del correo seguía en la lista del proveedor.
- **Los contactos suben a GOTEO, no por importación masiva** — y es una decisión de riesgo, no técnica. Brevo tiene `POST /contacts/import` (una llamada, hasta 10 MB), pero **la señal nº 1 de las seis que dibujaron el perfil de spammer en MailerLite fue "cuenta nueva importando 1.310 contactos por API, sin pasar por ningún formulario"**. Ese endpoint en una cuenta recién abierta es literalmente ese patrón. El goteo de altas individuales es indistinguible de una app que da de alta gente según se registra. Con ~50 contactos tarda seis segundos: no hay nada que optimizar.

### ✅ El dominio, cerrado el 2026-08-20 (comprobado en el DNS, no solo en el panel)

`neety.com` está **autenticado de verdad**: DKIM puesto por la conexión automática de Brevo con Cloudflare, resolviendo, con dos claves RSA 2048.

- 🔴 **La trampa al comprobarlo:** la conexión **automática** deja **CNAME** en `brevo1._domainkey` y `brevo2._domainkey`; la **manual** deja **TXT** en `mail._domainkey`. Preguntar solo por TXT da "no existe" con el dominio perfectamente autenticado. Se consulta por los dos tipos y contra el NS autoritativo.
- **El SPF no necesita a Brevo:** DMARC pasa si alinea SPF **o** DKIM, y DKIM ya alinea. No es un olvido.
- **Se envía desde `neety.com` directo, no desde subdominio** (decisión de Iker). El punto 1 de abajo queda CERRADO por decisión, no por olvido: no se vuelve a proponer salvo incidente de entregabilidad. El coste asumido es que la reputación del envío masivo y la del correo comercial de los founders son la misma.
- **`hola@neety.com` va en los dos sentidos** desde que se activó el Grupo de Workspace: se le escribe y las respuestas llegan.
- 🧹 Queda quitar el `include:_spf.mlsend.com` de la cuenta cancelada. No bloquea; autoriza a un proveedor muerto (`§10`).

### 🔴 Lo que sigue pendiente y es de Iker

El estado vivo, en orden, está en `historial-newsletter.md`.

### Lo que se le pide a Iker, y por qué es él y no el compañero de marketing quien lo decide

1. **🔴 Subdominio de envío, no `neety.com` directo.** Recomendado: algo tipo `mail.neety.com` o `news.neety.com`. Aísla la reputación del envío masivo de la del dominio principal (correo comercial normal, prospección). Era un pendiente ya antes del baneo (ver `§10`) y ahora deja de ser opcional: es la corrección estructural más grande disponible. **Es lo más urgente de pedir**, porque requiere DNS y la propagación + verificación de Brevo puede tardar 24-48 h. Hay que saber YA quién tiene acceso al DNS de neety.com (¿Iker directo, o agencia/hosting?) para meter los registros el mismo día.
2. **Plan de pago activo desde el minuto uno**, con volumen de sobra para ~1.300 contactos. Una cuenta nueva en plan gratuito/trial con lista importada es exactamente el patrón que MailerLite marcó como sospechoso.
3. **La API key la genera Iker y se entrega como variable de entorno, nunca pegada en el chat ni commiteada** (regla de la casa, `CLAUDE.md`).
4. **Exportar del CRM la lista de clientes y de prospectos con conversación abierta — YA, en paralelo, sin esperar a tener Brevo montado.** Es la lista de supresión que faltó la vez pasada y la razón de que se le mandara el correo 0 a Fagor Automation.
5. **Decisión de a quién se importa primero, y es una decisión de riesgo, no operativa.** Recomendación: solo los contactos con el tick de consentimiento verificado (~50 de 1.310, los de LinkedIn) entran en la primera importación. El resto se queda fuera hasta decidir cómo se re-permisiona sin repetir el correo 0 literal.
6. **Quién procesa las respuestas a escala.** El reenvío de `hola@` a `mario@` + `iker@` funcionaba a 190 correos; no funciona a 1.000+. Se decide ahora, no cuando ya duela.

### El orden de migración

1. **Dominio primero.** Se lanza la autenticación del subdominio y se deja corriendo en paralelo a todo lo demás.
2. **Lista de supresión antes que la lista de contactos.** Se construye con: clientes actuales (CRM) + las 5 bajas y los 7 rebotes de MailerLite (`Escritorio/rescate-mailerlite-2026-08-11.md`) + prospectos con conversación abierta. Se importa ESTA primero.
3. **Importar solo el segmento con consentimiento verificado.** No la base entera.
4. **Reescribir el correo 0** sin admitir en el texto que no sabemos el origen del contacto (regla de `§0b`).
5. **Rediseñar el CTA de respuesta.** 0 de 191 contestaron la vez pasada; no se repite el mismo mecanismo sin cambiarlo.
6. **Escribirle a soporte de Brevo ANTES del primer envío real**, presentando la cuenta, el origen de la lista y el volumen esperado. Presentarse uno mismo cambia quién lleva la iniciativa frente a que te marquen primero.
7. **Empezar pequeño: 20-30 contactos**, no 54. Verificar entrega, aperturas y que las respuestas llegan de verdad al buzón que se lee.
8. **Escalar con las mismas reglas ya validadas** (`§9c`): 24 h entre tandas si el salto es ≤2x, 48 h si es mayor. Nunca la última tanda en viernes.
9. **Todo se registra en `historial-newsletter.md`** al mismo ritmo que antes.

---

## 1 · Los 4 remitentes (rotación semanal)

**Un email siempre lo firma una PERSONA, nunca "Neety".** Que te hable alguien genera más confianza que que te hable una empresa (validado por los apuntes de expertos, por Carmen/Runner Pro — "cartas del fundador" — y por Timepack, que firma persona).

| Remitente | Ángulo | Registro (escala de `brand-voice §1b`) |
|---|---|---|
| **Iker** (cofounder) | Comercial / ventas: prospección, señales, el día a día de vender | El más cercano de los 3 founders, se permite el guiño |
| **El tercer jefe** (cofounder) | Técnico / cómo está construido por dentro (pero SIEMPRE aterrizado en ventas, no en ingeniería — `aboutme §2` nota del tercer jefe) | Punto medio |
| **El primer jefe** (CEO) | Visión / mercado / hacia dónde va la venta B2B | El más sobrio. Afirma, no exclama |
| **Kaixito** (la mascota) 🦉 | Novedades de producto y del programa, entre bastidores, lo que hemos roto esta semana | **El más informal y gracioso de los 4.** Humor blanco, autodespectivo de mascota, cero corporativo. Es el único que puede ser abiertamente juguetón |

- **La sobriedad vive en el CUERPO, no en el asunto** (misma regla que el gancho de posts, `brand-voice §1b`): un asunto ganador vale para cualquier remitente; lo que cambia con el remitente es el tono del cuerpo.
- **Cada semana cambia el remitente** (rotación), y el tema va atado al ángulo del remitente: no le pongas al tercer jefe un email de cierre comercial ni a Iker uno de arquitectura.
- **Kaixito no CIERRA, pero SÍ siembra (decidido el 2026-07-27, tras mirar Duolingo y Alan).** Sus emails son de relación y producto (novedades, historias internas, encuestas "respóndeme"), y su CTA natural es la **derivación en personaje**: *"yo no vendo, que para eso está Iker: responde DEMO y te lo enseña él."* El CTA fuerte de demo lo firma siempre un founder: cerrar una demo B2B pide una autoridad que una mascota no tiene, pero prohibirle vender del todo era tirar su capacidad de convicción (abre puertas y pasa el testigo).
- **Kaixito tiene que EXISTIR antes de remitir:** presentación (quién es y por qué te escribe: el correo 0 la integra en su línea 1, ver §5c-0), avatar consistente y **humor blanco de adulto, nunca infantil** (la misma línea del registro del primer jefe en `images §0g`).
- **Personalidad de Kaixito (definida el 2026-07-27):** el aprendiz con el playbook. Siempre lleva su libro verde (su atributo fijo, como la lupa de un detective): se estudia las jugadas de ventas y los datos, y por eso "sabe cosas". Curioso, entusiasta, un punto caótico y despistado, honesto sin filtro (dice las verdades del sector que los founders no dirían). Registro: informal-gracioso, un punto por encima de Iker en cercanía, humor de oficina y de ventas, JAMÁS de guardería. **Movimiento** (para GIFs e ilustraciones): cuerpo blando con squash & stretch, brazos de fideo expresivos, parpadeo, y el libro como prop de los gags; emociones de cómic exageradas (biblioteca de gags en §3b). La evidencia de que mascota y compra seria conviven: **Alan** (salud/seguros para empresas, ~41.000 empresas según su web) tiene su marmota por toda la web; **Duolingo** manda emails firmados por personajes a usuarios de pago de todas las edades. En herramientas de prospección B2B no lo hace nadie: es HUECO, no ridículo, mientras el humor sea de sector y no de guardería. Ojo: los personajes de Duolingo funcionan porque su universo ya existe en la app; Kaixito necesita su presentación (y idealmente asomar antes en LinkedIn/web).
- **Se mide, no se discute:** en las primeras 2-3 tandas, opens/respuestas/bajas de Kaixito contra los founders, por segmento. Si abre más, gana papel; si el segmento industrial senior responde mal, se le acota la lista (p. ej. solo clientes, como los VIP de Runner Pro).
- Firma humana al final: nombre + rol real ("Iker, cofundador de Neety"). Kaixito firma como "Kaixito, la mascota de Neety".

### 🔗🔗 EN CORREO, EL UTM TIENE DOS CONVENCIONES OPUESTAS SEGÚN EL DESTINO (2026-08-28)

**Lo que pregunta Iker, y es la pregunta correcta:** *"quiero saber exactamente qué correos son los que
más convierten y a qué web llevan"*. **Eso lo responde `utm_campaign`, no `utm_source`.** Cada correo
lleva el suyo y son todos distintos (`kaixito-01-tanda-3`, `iker-02-feria`, `unai-03-evento`), así que
en GA4 se filtra por Campaña y sale la pieza exacta. `utm_source` dice el CANAL, que es siempre el
mismo.

| destino | quién lee el UTM | dónde va la identidad | ¿lo controlamos? |
|---|---|---|---|
| **Nuestras webs** (`/agendar/`, `/correo/`) | **nuestro GA4** | **`utm_campaign`** | ✅ **sí, y ya está bien** |
| **Luma** (evento) | **solo `utm_source`** | **`utm_source`** | ❌ **no: Brevo lo secuestra** |

**⛔ EL ERROR QUE ESTO EVITA, y lo cometimos los dos el 28/08:** ver `utm_source=sendinblue` en el
enlace de `/agendar/` y creer que está roto. **No lo está.** Moverle la identidad a `utm_source` para
"arreglarlo" **rompería la atribución de GA4**, que es la que sí funciona.

#### ✅ CÓMO SE CONTROLA EL `utm_source` EN BREVO (resuelto y verificado el 2026-08-28)

**Son DOS condiciones y hacen falta las dos:**
1. **Apagar la integración de Google Analytics** en los ajustes de esa campaña, en el panel. `§6.4b` ya
   decía que ese interruptor no lo expone el conector.
2. **Escribir el UTM dentro del `href`.** Y aquí está la regla que costó media tarde entenderla:

> **Con Google Analytics APAGADO, Brevo respeta el `utm_source` que ya venga en el `href`.** Con la
> integración encendida lo pisa con `sendinblue` haga lo que haga: probado escribiéndolo a mano en el
> `href`, mandando `utmSource` en el `PUT` y mandando `utmCampaign` vacío. Las tres se pierden.

**⛔ LAS TRES EXPLICACIONES QUE DI ESE DÍA ANTES DE ESTA, Y QUE ERAN FALSAS** —«se reescribe al
guardar», «es que el enlace iba pelado», «cada `PUT` reactiva Analytics»—: **las tres las tumbó la
siguiente medición.** El aprendizaje no es el mecanismo, es el método: aquí **no se razona, se mide**,
porque el estado del interruptor de Analytics no se puede leer por API y sin él ninguna teoría cierra.

**⭐ POR ESO EL CONTROL REAL NO ES ENTENDERLO, ES COMPROBARLO:** `scripts/auditar-campanas-brevo.py`
mira el `href` de todo enlace a Luma o a `forward.neety.com` y **falla si el `utm_source` es
`sendinblue`, `brevo` o no está.** Se corre SIEMPRE antes de dar una campaña por buena. Es la red que
sí aguanta aunque la teoría de turno esté equivocada.

**⛔ Y OJO CON LO QUE ME HIZO DUDAR DOS VECES: las pruebas en ráfaga chocan con el límite de ritmo
(429)** y entonces unas escrituras se aplican y otras no, así que el resultado parece incoherente.
**Entre prueba y prueba, esperar.** Si sale `429`, todo lo medido en esa tanda no vale.

**Cadena completa, verificada de punta a punta:**
```
Brevo guarda : forward.neety.com/?utm_source=unai-03-evento    (3 lecturas en 80s, aguanta)
Cloudflare   : → luma.com/ujffj66o?utm_source=unai-03-evento   (cabecera Location)
Luma lee     : utm_source = "unai-03-evento"
```

**⛔ REGLA (2026-08-28): si el enlace va a LUMA o a FORWARD (que redirige a Luma), la identidad
va SIEMPRE en `utm_source`, escrita a mano.** No se vuelve a dejar en `utm_campaign`, porque Luma no lo
lee y perdemos la atribución de los asistentes al evento.

**🏷️ Y EL NOMBRE EMPIEZA POR `correo-` (2026-09-22):** `correo-{nº}-{remitente}-{pilar}`, todo en
minúsculas y sin tildes → `correo-05-iker-objecion`. **El porqué:** en el panel de Luma los UTM de
correos y de posts salen en la MISMA lista, y los de posts empiezan por su pilar (`meme-…`,
`historia-…`). Con `correo-` delante los correos se agrupan juntos al ordenar y no se confunden con un
post, que era un riesgo real porque `historia` es pilar en los dos canales. Los dos anteriores
(`unai-03-evento-correo`, `kaixito-04-evento-correo`) se quedan como salieron: cambiarlos rompería la
atribución que ya tienen.

#### 🔴🔴 Y HAY UN TERCER EMISOR QUE ESTA TABLA NO CONTEMPLABA: **HUBSPOT** (2026-09-14)

**No somos el único correo de la casa.** Marketing manda desde **HubSpot** a la lista de **clientes**,
y ese canal apunta al mismo sitio que el nuestro. El 20/08 salió *"invitación clientes evento"* (100
entregados, 40% de apertura, 1 clic) con el enlace del evento **a pelo**: `https://luma.com/ujffj66o`,
sin `forward.neety.com` y sin UTM escrito. **HubSpot le pone entonces el suyo: `utm_source=hs_email`.**

| emisor | destino | UTM que llega | ¿identifica el correo? |
|---|---|---|---|
| Brevo (newsletter) | Luma vía `forward` | `unai-03-evento-correo` | ✅ **sí**, es el nombre del correo |
| **HubSpot (clientes)** | Luma directo | **`hs_email`** | ❌ **no**: dice el canal, no la pieza |

**✅ Y esto está comprobado a fondo, no de un vistazo:** se recorrieron **los 63 correos de marketing
de la cuenta de HubSpot** (dos páginas, no solo la primera). **Solo dos tocan el evento**: el enviado
del 20/08 y el borrador del 08/09. Los otros 61 son de 2024-2025, anteriores a que el evento
existiera. La ficha del que salió, para verla sin fiarse de mí:
`app-eu1.hubspot.com/email/145372616/details/456203534580/performance`

**⛔ El problema no es de hoy, es del segundo correo.** Con un solo envío de HubSpot al evento,
`hs_email` es legible por eliminación. **En cuanto salga el segundo, los dos serán `hs_email`** — que
es exactamente el lío de `sendinblue` que resolvimos aquí escribiendo el UTM dentro del `href`. Y hay
un segundo ya en borrador (*"Clientes new versión extensión"*, creado el 08/09, mismo asunto, misma
promesa del evento en la preview).

**⚠️ Y LA SALIDA NO SE DA POR SABIDA, SE MIDE.** No sabemos si HubSpot respeta un `utm_source` escrito
a mano en el `href` o si lo pisa, igual que hacía Brevo con Analytics encendido. **Es la misma
pregunta que costó media tarde el 28/08 y se resolvió midiendo, no razonando.** La prueba es barata:
correo de test, pulsar el enlace, mirar a dónde llega. **Si HubSpot lo pisa, la salida ya está
montada: pasar por `forward.neety.com`**, que es nuestro y está verificado que conserva el UTM.

**⚠️ Y de paso, dos cosas del canal de HubSpot que no siguen la convención de `§1`:** el remitente es
**`Helena Baviera Serigó`** (21 caracteres, nombre completo y **sin `de Neety`**, justo lo que se midió
que Gmail corta), y el `reply-to` va a **`helena@neety.io`**, un dominio distinto del `neety.com` cuya
reputación cuidamos en Brevo. **No lo he investigado y no es de este apartado**, pero conviene saber
que hay dos herramientas y dos identidades mandando marketing a la vez.

#### 🔧 `/senders` da 403 desde Python y funciona con `curl` (2026-08-28)

**Cloudflare bloquea el endpoint de remitentes según la firma del cliente**, no según la clave:

```
python (urllib)  GET /senders  -> 403  error 1010 "blocked based on your browser's signature"
curl             GET /senders  -> 200  la lista entera
python (urllib)  GET /account  -> 200  (asi que NO es la api-key ni la cuenta)
```

**La comprobación que lo separa es `/account`:** si responde 200 y otro endpoint da 403, no es un
problema de permisos, es el cliente. **Se reintenta con `curl` antes de decir «no puedo».** Estuve a
punto de contarle a Iker que era imposible tocar los remitentes cuando bastaba cambiar de herramienta.

#### ⚠️ EN BREVO, UN CAMPO VACÍO NO SIGNIFICA QUE ESTÉ VACÍO (2026-08-28)

**Dos falsas alarmas seguidas el mismo día, comprobando las campañas ya programadas:**

| Lo que leí | Lo que parecía | Lo que era |
|---|---|---|
| `recipients.listIds` → vacío | la campaña no tiene destinatarios | **el campo se llama `lists`.** `listIds` no existe, y pedir una clave inexistente devuelve vacío sin error |
| `totalSubscribers` → `0` en `/contacts/lists` | las listas se han quedado sin nadie | **ese campo solo se rellena en `/contacts/lists/{id}`**, el detalle. En el listado viene a 0 siempre |

**LA REGLA:** un `0`, un `None` o una lista vacía en la API de Brevo **no son un dato, son una pregunta**.
Antes de dar la alarma —o peor, antes de "arreglarlo"— se confirma **por un segundo endpoint**:
```
listas de una campaña : /emailCampaigns/{id}       -> recipients.lists
cuántos hay en cada una: /contacts/lists/{id}      -> totalSubscribers
    y el contraste     : /contacts/lists/{id}/contacts?limit=3  -> count + los emails
```
**El contraste es lo que cierra la duda**, porque devuelve contactos de verdad con su email y su estado
de baja. Si los tres coinciden, el dato es real.

**Y aplica igual a los checks automáticos:** un validador que mira una clave mal escrita **pasa siempre
en verde** y no protege de nada. Todo check nuevo se prueba rompiendo el dato a propósito y viéndolo
fallar. Enlaza con lo mismo que ya pasó con el HTML del auditor.

#### 🔴🔴 EL CASO MÁS CARO DE ESA MISMA REGLA: LAS ESTADÍSTICAS HAY QUE PEDIRLAS (2026-09-14)

**`GET /emailCampaigns/{id}` SIN el parámetro `statistics` devuelve el bloque `globalStats` ENTERO A
CEROS**, en vez de omitirlo. El campo está, con `sent: 0` y `delivered: 0`, **en campañas que salieron
perfectamente**. Reproducido en 3 campañas distintas (15, 18 y 11):

```
camp 15  sin parametro: sent=0   deliv=0    -> MENTIRA
camp 15  con parametro: sent=45  deliv=45   -> la verdad
camp 11  sin parametro: sent=0   deliv=0
camp 11  con parametro: sent=349 deliv=327
```

**Estuve a punto de informar de que los correos 2 y 3 habían salido a 0 personas.** Lo paró el segundo
contraste, que aquí es **la ficha del contacto**: `GET /contacts/{email}` → `statistics.messagesSent`
/ `delivered` / `opened`, con la hora exacta y el `campaignId`. **Ese es el registro por persona y no
miente.**

- **Se piden los DOS bloques, en dos llamadas:** `?statistics=globalStats` y `?statistics=linksStats`.
- **⚙️ Y ya no se hace a mano: `python scripts/metricas-brevo.py`** (con `--quien`, además, quién
  pulsó y marcando los internos `@neety.com`).
- **⛔ Y el clic que se mira es el de `linksStats`, no el de `globalStats`:** `uniqueClicks` cuenta
  también el enlace de BAJA. En el correo 3 son 4 contra 2. **El del panel está inflado por 2x-4x.**
  - **Caso del 29/10:** el correo 7 marcaba en el panel 32 clics entre 107 (un 30%) y eran **5 personas** (2 al enlace nuestro). Con dos enlaces el inflado se dispara, porque los escáneres pulsan todos. Ningún porcentaje de clics se da sin pasar por `metricas-brevo.py --quien`.
- **⛔ Y aún así hay que descontar los nuestros:** el 14/09, **2 de los 3 clics de los correos 2 y 3
  eran de `mario@neety.com`** abriéndolos para revisarlos. Un clic interno en una lista de 45 mueve el
  CTR más que cualquier decisión de copy. **Se descuenta siempre, y por eso el script lo marca.**

#### 🔴🔴 NUNCA PARCHEAR EL HTML DE UNA CAMPAÑA CON UNA EXPRESIÓN REGULAR (2026-08-28)

**El fallo, y lo cazó Iker en un correo de prueba:** para cambiar el enlace usé
`re.sub(r'https://forward\.neety\.com[^"]*', NUEVA, html)`. El enlace aparece **dos veces** —dentro de
`href="…"` y como texto visible— y en la segunda **no hay comilla detrás**, así que `[^"]*` se comió el
`</a></p><p style=` que venía después. Resultado en el correo: el enlace se fusionó con la línea
siguiente y el lector veía `…unai-03-evento"margin:0 0 20px;">Eso es lo que nadie cuenta…`.

**LAS DOS REGLAS QUE SALEN:**
1. **El HTML se REGENERA desde el texto validado**, no se parchea. El fichero `.txt` que pasa el
   validador es la fuente de verdad.
2. **Si hay que tocar el HTML ya guardado, la sustitución es QUIRÚRGICA**: solo el valor del atributo,
   anclando el patrón a `href="` y a su comilla de cierre — nunca la URL suelta.
   ```python
   re.sub(r'(href=")https://forward\.neety\.com[^"]*(")', r'' + URL + r'', html)
   ```
3. **Y SE COMPRUEBA RENDERIZANDO A TEXTO PLANO, no leyendo el HTML.** Quitando las etiquetas, si en el
   texto aparece `style=`, `margin:` o `</a>`, el markup se ha filtrado. **Es lo único que ve el
   fallo como lo ve el lector.**

#### 🔒 Con Analytics ENCENDIDO, Brevo secuestra `utm_source` y no hay API que lo evite (28/08)

Se intentó de tres formas **con la integración encendida** y las tres las pisa con `sendinblue`:
1. Escribir el UTM entero a mano dentro del `href` → lo reescribe al guardar.
2. Mandar `utmCampaign: ""` para que no inyecte → **400, `utmCampaign is missing`**: es obligatorio.
3. Mandar `utmSource` en el `PUT` → acepta el 204 y **lo ignora**: el campo se queda en `brevo`.

**⭐ LA ÚNICA SALIDA, y es un CLIC EN EL PANEL:** apagar la **integración de Google Analytics** en los
ajustes de esa campaña. Con ella apagada, Brevo deja de inyectar y respeta el UTM escrito a mano.
`§6.4b` ya decía que ese interruptor **solo existe en el panel y el conector no lo expone**.

**Y solo hace falta apagarlo en las campañas que apuntan a LUMA.** En las que van a nuestra web, la
inyección de Brevo hace justo lo que queremos.

#### ✅✅ RESUELTO DE RAÍZ EL 2026-09-28: EL SEGUIMIENTO UTM ESTÁ APAGADO EN LA CUENTA (manda sobre todo lo de abajo)

**Iker lo apagó en Configuración → Parámetros UTM → `Activar seguimiento UTM`**, que es el interruptor de toda la cuenta (según el texto de Brevo, afecta a *"campañas, plantillas y escenarios"*). **Comprobado el mismo día:** se borró la campaña 24 y se volvió a crear por API como la 27, y **el enlace se quedó tal cual lo escribimos** (`utm_source=brevo&utm_medium=email&utm_campaign=correo-06-unai-calendario`). Auditor en verde.
- **Ya no hay aviso de "apaga el UTM" al entregar un correo.** Lo de abajo queda como historia.
- **Lo que sigue siendo obligatorio: escribir el UTM a mano en cada enlace.** Con el interruptor apagado, un enlace sin UTM llega como tráfico directo. El auditor falla si un enlace a nuestra web no lleva `utm_campaign`.
- **No se tocó el seguimiento de CLICS**, que es otra cosa y es de donde salen los clics de `metricas-brevo.py`.
- ⚠️ **Si algún día se monta una automatización (escenario) de Brevo con enlaces, también necesitará su UTM escrito a mano.**

#### ⭐ EL PROCEDIMIENTO QUE CIERRA ESTO (lo midió Iker el 2026-08-28, y manda sobre lo de arriba)

Iker creó una campaña de prueba para verlo. **Dos hechos medidos, ya no hipótesis:**
1. **Al CREAR una campaña, Google Analytics viene ENCENDIDO por defecto.**
2. **Editar el correo NO lo toca.** Se cambiaron diseño, enlace y pie de la campaña 18 varias veces y
   siguió apagado. El interruptor solo se mueve a mano, en el panel.

**Por eso el aviso va en el momento de CREAR la campaña, y depende de a dónde apunte el spam ninja:**

| A dónde lleva el enlace | Analytics | Lo que tengo que decir al entregar |
|---|---|---|
| `neety.com/solicitar-demo` (nuestra web, GA4; antes `recursos.neety.com/agendar/`) | **ENCENDIDO** | nada: viene así de fábrica y es lo que queremos |
| **Luma o `forward.neety.com`** | **APAGADO** | **«acuérdate de desactivar Google Analytics en esta campaña»**, y ANTES de que yo escriba el enlace |

> 🔄 **ACTUALIZADO EL 2026-09-28 (Iker preguntó por qué había que apagarlo si ya no vamos a Luma): desde el correo 5 (22/09) se apaga SIEMPRE, también para `/agendar/`.** La fila de arriba no está mal, pero se quedó vieja. **Para `/agendar/` no es obligatorio:** con Analytics encendido el clic se atribuye igual, solo que con `utm_source=sendinblue` y el NOMBRE de la campaña como `utm_campaign` (`Correo 6  Unai  CALENDARIO`, con espacios). **Se apaga por tres motivos:** (1) **una sola regla para cualquier destino**, sin tener que acordarse de a dónde va el enlace; (2) el nombre lo elegimos nosotros (`correo-06-unai-calendario`) y es igual que en los correos 5 y siguientes, así que en GA4 y en el campo `origen` del formulario todos caen bajo `brevo`; (3) **las tandas de un mismo correo no se parten**, porque cada tanda es una campaña con otro nombre. **Por qué viene encendido:** es el valor de fábrica de Brevo al CREAR la campaña, y ese interruptor no existe en la API (ni se lee ni se escribe). El auditor lo caza en cualquier destino desde el 22/09. 🔄 **01/12/2026: las campañas creadas por API ya salen con él APAGADO** (en el editor se llama «Activar seguimiento UTM», en Configuración adicional → Envío y seguimiento; comprobado en las campañas 73 y 74). Basta con mirarlo antes de programar; no hay que tocarlo. **Y un cuarto motivo, comprobado en el código de `neety-resources` (`src/lib/gchat.js`): la tarjeta de Google Chat de cada reserva enseña `Origen` = `utm_source` y `Landing` = la URL entera.** Con el interruptor encendido sale `sendinblue` y un `Correo%206%20%20Unai…` ilegible; apagado, `brevo` y `correo-06-unai-calendario`. ⚠️ **Ninguna de las dos formas pone el correo en `Origen`**: el nombre solo se ve dentro de la URL de `Landing`. **La única casuística en la que encendido sería mejor:** que el enlace saliera SIN UTM escrito a mano. Apagado y sin UTM, el clic llega como tráfico directo y se pierde. Por eso la regla es doble (apagar + escribirlo) y el auditor mira las dos cosas.

**El aviso es obligatorio y va en la entrega, no en un comentario suelto.** Si se me olvida, el enlace
del evento sale con `utm_source=sendinblue` y los registros de Luma se quedan sin atribuir. El auditor
lo caza después, pero el clic sigue siendo de una persona.

**⛔ SE APAGA A MANO Y NO HAY MANERA DE AUTOMATIZARLO (Iker preguntó justo esto el 28/08).** Pidió que
al crear la campaña yo mirase a dónde va el enlace y apagase Analytics solo. **No puedo:** el
interruptor no está en el objeto de campaña —se enumeraron todos sus campos— así que ni se lee ni se
escribe. Lo que sí queda automatizado es lo otro: **el UTM se escribe dentro del `href` desde que se
genera el HTML**, y el auditor canta si se pierde. El clic en el panel lo tiene que dar una persona,
y va ANTES de la escritura.

**⚠️ Cuánto duele hoy, para no exagerarlo:** mientras solo haya **un** correo apuntando a Luma, en su
panel `sendinblue` significa inequívocamente *ese* correo. El problema aparece con el segundo.

### 🔴🔴 EL PIE SE RESETEA SOLO AL EDITAR UNA CAMPAÑA POR API (2026-08-28)

**El fallo, y lo vio Iker en una captura, no un error:** el correo 2 salió a revisión con el pie
genérico de Brevo — *"Si desea darse de baja de nuestro boletín de noticias, haga clic aquí"* — en vez
del nuestro, que nombra la empresa y la dirección postal. En la API el campo aparecía como
`[DEFAULT_FOOTER]`.

**Alcance real, comprobado campaña por campaña: NINGÚN correo enviado salió mal.** Las 6 tandas y la
prueba interna conservan el pie bueno. Solo lo perdieron **las dos campañas que yo había editado con
`PUT`** (correo 2 y correo 3).

**⚠️ Y EL MECANISMO EXACTO NO ESTÁ VERIFICADO, así que va como hipótesis** (`working-preferences §0c`).
La sospecha razonable es la misma trampa que la doc ya describía de MailerLite —*"`update_campaign` por
API resetea los ajustes del panel"*— y que decía expresamente que **no estaba comprobada en Brevo**.
Pero al intentar reproducirlo, **un `PUT` con solo `name` NO reseteó el pie**, así que no es "cualquier
PUT": es alguna combinación que todavía no he aislado. El intento de aislarlo campo a campo se cortó
porque la cuenta volvió a dar `402`.

**LO QUE SÍ ES SEGURO Y BASTA PARA PROTEGERSE:**
1. **Al arreglar un campo por `PUT`, se reenvía en la MISMA llamada** todo lo que no quieras perder.
   - **⛔ Y el remitente va con `id` Y `name` (14/10, correo 8):** un `PUT` con `sender: {"id": 7}` dejó el nombre VACÍO con un `204`; en la bandeja habría salido solo `hola@neety.com`. El auditor lo caza desde ese día.
2. **Y después se COMPRUEBA releyendo la campaña.** Un `204` no prueba que el resto siga en pie.
3. **⚙️ Se corre el auditor antes de dar por buena cualquier campaña:**
   ```
   python scripts/auditar-campanas-brevo.py
   ```
   Revisa todas las campañas vivas (borrador, en cola, en revisión) y canta si el pie está reseteado o
   no es el de la casa, si falta el enlace de baja, el `utm_campaign` o la preview, si no hay lista de
   destinatarios, o si el remitente pasa de 20 caracteres y se va a cortar en la bandeja.

**El pie de la casa, literal, es este y no otro:**
```
¿Prefieres que no te escriba más? {Date de baja aquí} · Neety · Miramon Pasealekua 170, Donostia, España
```
Lleva las dos cosas que un correo comercial necesita: **el enlace de baja** y **la dirección postal**.
El genérico de Brevo no trae la dirección.

**Al crear la campaña por API con `sender: {id}` el nombre sale `[DEFAULT_FROM_NAME]` (2026-11-11, campaña 36).** Se pasa siempre `sender: {name, email}` y se relee antes de mandar la prueba; en el correo 13 la primera prueba salió con el nombre vacío y hubo que reenviarla.

### ⭐ EL NOMBRE DEL REMITENTE (campo "From" de Brevo) NO ES LA FIRMA DEL CUERPO (2026-08-27)

**Son dos campos distintos y se confunden fácil.** La firma de arriba (`§1`, última línea) es texto DENTRO del correo. El remitente es el `sender.name` que Brevo pone en la bandeja de entrada, al lado del asunto, ANTES de que se abra el correo — y ahí un nombre suelto sin marca puede leerse como spam o como un desconocido.

**La convención, y ya la teníamos puesta sin saberlo: `NOMBRE de Neety`.** Es exactamente el patrón de Kaixito (`"Kaixito de Neety"`, nunca `"Kaixito"` a secas, `§5c-0`), y se extiende igual a los 3 founders: **`Iker de Neety`** · **`Unai de Neety`** · **`Asier de Neety`**.
- **⛔ Nunca el nombre completo con apellido** (`"Iker Galarza de Neety"`).

  🔴🔴 **CONFIRMADO EN NUESTRA PROPIA BANDEJA EL 2026-08-27, y ya no es "práctica del sector": es un
  defecto que se VE.** Iker se mandó las dos variantes y en Gmail salió **`Iker Galarza de Nee.`** —
  cortado, y lo que se pierde es justo **`Neety`**, la marca. Pasa en las dos vistas (con y sin panel
  lateral), así que no es cosa de una pantalla estrecha.

  | remitente | caracteres | ¿entra entero? |
  |---|---|---|
  | `Iker de Neety` | 13 | ✅ |
  | `Kaixito de Neety` | 16 | ✅ |
  | `Iker Galarza de Neety` | 21 | ❌ `Iker Galarza de Nee.` |
  | `Unai Arambarri de Neety` | 23 | ❌ peor todavía |

  **EL TOPE PRÁCTICO SON ~20 CARACTERES, y se apunta a 16 o menos.** El nombre corto + `de Neety`
  cabe siempre; en cuanto entra un apellido, se cae la marca.

  **⭐ Y EL APELLIDO NO DESAPARECE: SE MUEVE A LA FIRMA (2026-08-27).** *"Donde pone si es
  fundador o cofundador, ahí sí quiero poner el apellido, al final del cuerpo"*. El corte solo existe
  en la **lista de la bandeja**; dentro del correo abierto no hay límite de ancho. Así que el nombre
  completo se gana donde sí cabe y donde además pesa —la firma— y se ahorra donde rompe la marca.

  | dónde | qué va |
  |---|---|
  | remitente (`sender.name`) | `Iker de Neety` · `Unai de Neety` · `Kaixito de Neety` |
  | **firma del cuerpo** | **`Iker Galarza, cofundador de Neety`** · `Unai Arambarri, CEO de Neety` |

  **⛔ Y DE AQUÍ SALE UNA REGLA DE MÉTODO, que es la que más vale:** el A/B de remitente
  con-apellido contra sin-apellido **se canceló sin llegar a enviarse**. No hacía falta medirlo
  porque el defecto **se ve a simple vista**, y gastar la única tirada de A/B en algo observable
  habría tenido dos costes: no aprender nada (el test solo detecta 8-10 puntos, ver `§2`) y mandarle
  a 518 personas un remitente roto. **Lo que se puede MIRAR no se testa: se mira.** El A/B se
  reserva para lo que de verdad no se sabe. Confirmado con la práctica del sector (Brevo, Bento, MarketingProfs, 2026-08-27): nombre + empresa es el patrón dominante en B2B ("First Name at/from Company"), pero **nombre completo + empresa se corta en la vista de bandeja de la mayoría de clientes de correo** — el mismo problema del asunto en móvil (`§2`), aplicado al remitente. Se usa el nombre corto, igual que ya hacíamos con Kaixito.
- **🔴 Y HAY UN BLOQUEO REAL, NO SOLO DE NOMBRE: en Brevo solo existen DOS remitentes verificados hoy** (`GET /senders`, 2026-08-27): `Neety` (`management@neety.com`, id 1) y `Kaixito de Neety` (`hola@neety.com`, id 3). **Ningún founder tiene remitente propio dado de alta.** Antes de poder enviar el correo 2 (o cualquier correo firmado por un founder), Iker tiene que dar de alta `Iker de Neety` en el panel de Brevo (Configuración → Remitentes), verificando el email que vaya a usar. Sin eso, la API rechaza la campaña o la crea con el remitente equivocado.

---

## 2 · El ASUNTO (es el hook del email: corto, punchy, curiosidad)

El asunto es al email lo que el gancho es al post: si no abre, no existe el cuerpo. Mismas leyes psicológicas del hook (`global-instructions §1-2`), adaptadas al inbox:

- **Corto y punchy: 6-9 palabras es la zona ganadora.** Medido en los 353 asuntos de Timepack (2026-07-27): mediana 8 palabras / 43 caracteres, el 44% cae en 7-9 palabras, p90 62 chars. El grueso vive en 26-55 caracteres: **cabe entero en móvil**. Techo del validador: 62.

**⭐ EL TECHO DE 62 ES EL DE DESKTOP. EN MÓVIL SE CORTA MUCHO ANTES (2026-08-27).** ⚠️ Esto NO es una medición de nuestro corpus (como sí lo es el 43/62 de arriba): es el rango que citan de forma consistente las plataformas de email marketing (Litmus, Mailchimp) sobre cómo truncan los clientes de correo el asunto en la vista de bandeja. Se anota aquí porque **no lo teníamos escrito y es justo lo que decide si el gancho se lee entero o a medias**, que es el mismo tipo de fallo que arruinó el correo 0 con el preheader corto (`§3b`).
- **Referencia habitual: escritorio ~60-70 caracteres · móvil ~30-40 caracteres.** El hueco es grande porque la pantalla es más estrecha y la fuente por defecto más grande.
- **Y la mayoría de la lista abre desde el móvil**, así que el límite que de verdad manda no es el de 62 del validador (pensado para que el asunto quepa ENTERO en cualquier sitio): es el de móvil. Un asunto de 50 caracteres pasa el validador y aun así se corta en un iPhone.
- **Regla práctica: apunta a ≤40 caracteres cuando puedas sin forzar la frase.** No es un tope duro nuevo del validador (el asunto de 39-55 sigue siendo válido y a veces la idea no cabe más corta), pero es la zona que garantiza que el asunto se lea completo en cualquier dispositivo, no solo en el que se probó.
- **Y no vale para todos los asuntos por igual.** `no te acuerdas de mí?` (18 car) funciona corto porque juega con psicología emocional pura: no necesita contexto, la frase entera es el gancho. Un asunto de historia (`me traje 200 tarjetas y no llamé a nadie`, 40 car) necesita más recorrido porque el gancho es narrativo — cortarlo de más le quita la escena. **El objetivo es no pasarse de largo innecesariamente, no perseguir el mínimo.**

### 🪜 2-PUNCH · LA ESCALERA DEL VERBO TAMBIÉN VA EN EL ASUNTO (2026-10-29) — mecanizado
`global §2.9-ESCALERA` (28/10) es de **todo gancho**, y el asunto es el gancho del correo. Solo la pedía `validar-post.py`, así que el correo 11 salió 43/43 con `te perdiste el webinar` (el peldaño neutro) sin que nada preguntase por uno mejor.
- **En cada asunto se escribe la escalera del verbo con su objeto**, en tres peldaños: el neutro, el elegido y el que se pasa. Correo 11: `te perdiste el webinar` → **`se te escapó el webinar`** → `plantaste a mis jefes`. `Escapar` se ve (algo que se va, como un tren), se dice así en España, y el `se te` es el pronombre de complicidad (`brand-voice §3e`); `plantar` ya acusa al lector, que es la culpa del correo 0 y juzga al que compra.
- **Las mismas tres pruebas que en el post:** se entiende a la primera, pinta una imagen y no se pasa (ni víctima, ni reproche al lector).
- **El registro del asunto no cambia:** minúscula, pregunta sin `¿`, ≤40 caracteres. El punch va en el verbo o en la imagen, no en mayúsculas ni en exclamaciones.
- **Mecanizado:** `validar-email.py` falla sin `--punch "neutro -> elegido -> se pasa"` (tres peldaños con `->` o `→`).

### 🔁 2-BUCLE · TODO ASUNTO LLEVA UN BUCLE ABIERTO Y UNA PALABRA POTENTE, Y EL PREHEADER ES UNA SOLA ORACIÓN CORTA (2026-11-11) — mecanizado
Lo mismo que se pide a los ganchos de LinkedIn. El correo 13 pasó el validador con `le di a todos los botones del ascensor`: contaba la escena con un verbo de todos los días (`dar`) y no paraba a nadie. La palabra con fuerza estaba en el preheader (`me echaron`), y el preheader iba en dos oraciones.
- **Bucle:** se recorre la lista de interrogativos (`global §2.0-INTERROGATIVOS`) y se nombra el que el asunto deja sin contestar. Si no queda ninguno, el asunto cuenta el final y se rehace.
- **Palabra potente:** la que hace parar el scroll, sacada del peldaño elegido de la escalera (`§2-PUNCH`). Un verbo de todos los días (`dar`, `hacer`, `ir`, `subir`, `ver`, `pedir`…) no lo es.
- **Preheader:** una sola oración, corta (diana de 45 caracteres o menos), que completa el asunto como la segunda mitad de un mensaje sin cerrarlo. Va igual en los dos brazos del A/B de asunto, porque Brevo solo parte el asunto. Corto y bueno gana a largo y bueno.
- **Mecanizado** en `validar-email.py`: `--bucle "por qué: …"` y `--power "<palabra>"` obligatorios (fallo si faltan, si el bucle no empieza por un interrogativo, si la palabra no está en el asunto o si es un verbo flojo), y fallo si el preheader tiene más de una oración (aviso por encima de 45 caracteres). Probado con la v5 del correo 13, que cae en los tres.

**⛔ Y AL ACORTAR, LA PALABRA QUE SOBREVIVE SE COMPRUEBA, NO SOLO SE CUENTA (2026-08-27).** El primer intento de acortar este mismo asunto quitó el `me` de `me traje` y dejó `traje 200 tarjetas…`. Menos caracteres, pero **`traje` sin el `me` es ambiguo: puede leerse como el verbo o como el sustantivo (un traje de boda)**, y encima pierde fuerza la primera persona del singular (`me traje` es más marcado que `traje`). El equipo: *"tienes que pensar a este nivel"*. **El recorte correcto salió de otra palabra:** `ninguna` (7 car) → `nadie` (5 car), que ahorra los mismos 2 caracteres sin tocar el verbo. **La regla: antes de quitar una palabra para acortar, comprueba si esa palabra sola puede leerse de otra forma o si sostiene la persona gramatical — si sí, busca el recorte en OTRA palabra de la frase**, casi siempre lo hay.
- **Máximo 1 número** en el asunto (misma regla que el hook: `global §2.5`). En el corpus solo el 10% lleva número. Un porcentaje suelto de gancho suena a fake.
- **El asunto de escena no cuenta el desenlace (2026-11-11, correo 13).** `subí 7 plantas y no decidía nadie` contaba lo que pasó y no dejaba nada abierto; `le di a todos los botones del ascensor` cuenta la trastada y deja abierto qué pasó después. Antes de cerrar el asunto se mira qué interrogativo queda abierto (`global §2.0-INTERROGATIVOS`). *(sin medir: criterio del equipo)*
- **Curiosity gap que NO se cierra:** el asunto promete la historia, jamás la lección. Cero exclamaciones (0 de 353 en el corpus), como mucho UNA palabra en mayúsculas como golpe (7% del corpus: "REGALO", "DE VERDAD"), emojis prácticamente nunca (1 de 353).
- **Nunca:** el asunto entero en mayúsculas, palabras spam (GRATIS, OFERTA, ÚLTIMA OPORTUNIDAD), asuntos genéricos ("Newsletter de julio"), promesas exageradas.
- **⭐ EL PUNTO FINAL SÍ SE PUEDE, y esto corrige lo que ponía aquí (`§8g`, 2026-09-14).** Decía "nunca punto final (1 de 353 lo lleva)" apoyándose solo en Timepack. En la cuarta ventana del corpus **14 de 75 lo llevan**, y son de los mejores: `El problema no es escribir mal.` · `Lo vemos a la vuelta.` · `Hoy es día 1.` · `No escribas más.` **El punto cierra la FRASE de golpe y hace que suene a algo dicho en voz alta, no a titular.** La condición: **solo en afirmaciones secas de 2-4 palabras.** Un asunto largo con punto vuelve a leerse como titular.
- **⭐ LA MEDIANA DEL CORPUS: 43 → 36 → 36 → 31 → 36 caracteres en cinco ventanas** (8 → 7 → 7 → 5 → 7 palabras). ⚠️ **Corregido el 2026-09-21 (`§8h`):** aquí ponía que "sigue bajando" y que la diana eran 31. **Con la quinta ventana, el 31 fue una semana suelta y la banda estable del corpus es 31-37.** El techo de 62 no se mueve y **la diana sigue en ≤40**. Cuando dudes entre dos versiones del asunto, la corta, pero no se persigue el 31.
- **Sin "hola" ni saludos** — tampoco en la primera línea del cuerpo (Carmen: salirse de la norma del email corporativo es parte del efecto).
- El asunto de un email de la newsletter NO necesita ancla de ventas explícita como el hook de LinkedIn (el lector ya sabe quiénes somos: está suscrito), pero sí tiene que tocar un problema o curiosidad real del que vende.

**⭐ ORTOGRAFÍA SÍ, REGISTRO NO — la regla para desviarse del corpus (2026-08-06).** Medido sobre 565 asuntos españoles: **el 97% de los que llevan interrogación ponen la `¿` de apertura** (43 de 44) y **solo 1 de 565 empieza en minúscula**. Las dos cosas son desviaciones, pero no son iguales:
- ~~**La `¿` SE PONE.** Quitarla es una falta de ortografía, la nota un lector de 55 años y no se gana nada. **En lo correcto no nos desviamos.**~~
- **⭐ CAMBIADO POR IKER EL 2026-09-28, y ya es regla (lo había pedido en los correos 4, 5 y 6): la pregunta que empieza en MINÚSCULA va SIN la `¿`.** Su motivo: *"si empiezas con minúsculas no tiene sentido una minúscula al lado de un símbolo, y así queda más natural, como si te enviásemos un WhatsApp"*. Es la misma decisión de registro que la minúscula: el asunto tiene que parecer escrito deprisa por una persona. **Si el asunto empieza en MAYÚSCULA, la `¿` se pone.** Mecanizado en `validar-email.py`.
  - ⚠️ **El dato no lo decide, y hay que saberlo:** nuestro único asunto con `¿` es el correo 0 (`¿no te acuerdas de mí?`, 46,8%, el que más abrió), pero salió desde MailerLite, a otra lista y firmado por Kaixito, así que no se puede comparar con nada. **Con ~110 destinatarios tampoco se puede testar**: un A/B de 55 contra 55 no detecta la diferencia que pueda haber. Es una decisión de registro, no una medición.
- **Las minúsculas SE MANTIENEN** aunque sean el 0% del corpus. Es una decisión de registro, no un error, y ahí la desviación es el objetivo: en una bandeja de Asuntos Con Mayúscula, el nuestro parece escrito por una persona.
- **La regla general:** desviarse del corpus en **estilo** es diferenciarse; desviarse en **corrección** es parecer descuidado.

**⭐ A/B DE ASUNTO (verificado en nuestra cuenta el 2026-08-06, ⚰️ en MailerLite — hay que rehacerlo en Brevo):** MailerLite permitía testar **solo el asunto** manteniendo el mismo cuerpo (`type: "ab"`, `test_type: "subject"`). ⚠️ El conector MCP **no** puede configurarlo entero: solo admite un campo de asunto, así que la variante B se mete en el panel.
- **⛔ Y ojo con qué se mide.** El A/B declara ganador por APERTURAS. Si el correo tiene otra métrica (respuestas, en el correo 0), **el ganador se decide por esa métrica, no por la que declare la herramienta.** Un asunto agresivo puede abrir más y hacer responder menos.
- **No se hace A/B en las tandas de calentamiento.** Con 25-50 por variante no mide nada. El A/B va en la tanda grande, cuando ya hay volumen.
- **Sesgo de negatividad (2026-08-06):** un asunto en negativo ("¿no te acuerdas de mí?") suele abrir más que su versión neutra, y es un efecto real y documentado. El riesgo no está en la apertura sino en que un reproche baje la respuesta. **Es exactamente el tipo de cosa que hay que testar en vez de decidir a ojo.**

### ⭐ A/B DE REMITENTE, distinto del A/B de asunto (primer test de la casa, correo 2, 2026-08-27)

**El `abTesting` nativo de Brevo solo parte el ASUNTO** (`subjectA`/`subjectB`), no el remitente — así
que para testar remitente no vale ese mecanismo, hace falta montarlo a mano:

1. Leer los contactos VIVOS (no bloqueados) **por API directa de Brevo**, que es quien manda sobre
   quién recibe. ⚠️ **No vale el `member_count` del CRM, y NO porque esté desincronizado** (se comprobó
   el 27/08 y está perfecto, ver `historial-newsletter.md`), sino porque **mide otra cosa**: la
   pertenencia a la audiencia, con las bajas dentro. Para un A/B hace falta quién RECIBE, no quién
   pertenece.
2. Partir la lista al 50% **al azar, con semilla fija** (para poder auditar el reparto si algo sale
   raro), y crear DOS listas nuevas en Brevo con esos contactos ya existentes (`POST /contacts/lists`
   + `POST /contacts/lists/{id}/contacts/add`, mucho más rápido que re-subir contacto a contacto).
3. Dos campañas idénticas en todo (asunto, preview, cuerpo, enlace) salvo el campo que se está
   testando. Las dos en borrador, nunca programadas de primeras (`§9a-BIS`).
4. **Esto necesita la API key de Brevo en bruto**, no el conector MCP: crear listas y repartir
   contactos existentes entre ellas no está entre las herramientas que el conector expone (solo
   `create`/`get`/`list` de campañas). El procedimiento completo, con los números reales del primer
   test, está en `historial-newsletter.md`.
5. **No confundir con las tandas de calentamiento** (arriba, `§0c`): las tandas reparten para gestionar
   riesgo de rebote en una cuenta nueva; el split del A/B reparte para aislar UNA variable. Con el
   dominio ya caliente y verificado, un A/B no necesita ir en tandas.

**Preview text: SIEMPRE manual, nunca el automático.** Completa el asunto o estira el gap; no lo repitas. Es la segunda línea del "hook" del inbox.
- **📱 Y en el móvil se ve antes de abrir (14/10, correo 8 en Gmail del móvil):** la notificación enseña **remitente + asunto + preheader**, los tres, y nada más. Con el asunto y el preheader como dos mitades de una frase, la notificación ya se lee como un mensaje de WhatsApp. Es otra razón para no dejar nunca el preheader automático: en el móvil sería la primera línea del cuerpo y se comería el gancho.

**Taxonomía de asuntos del corpus (353 clasificados, % aprox.) — rota entre tipos, no te cases con uno:**

| Tipo | % | Ejemplo literal de Timepack |
|---|---|---|
| Historia/personaje con gancho raro | ~30% | "El emprendedor de 89 años" · "El sistema de prospección de Catalina la Grande" |
| How-to / beneficio directo | ~22% | "La frase mágica para no dar descuentos" |
| Curiosidad pura / bucle ciego | ~14% | "No leas el correo de hoy" · "Esto no lo vi venir" |
| Error / contraste / negativo | ~10% | "El error que arruina el 90% de los lead magnets" |
| Confesión / vulnerabilidad | ~8% | "Me da una vergüenza tremenda contarte esto" |
| Absurdo / humor puro | ~7% | "Enemas alucinógenos" (2 palabras) |
| Pregunta | ~6% | "¿Perdí una venta o gané una venta?" |
| Urgencia / lanzamiento | ~4% | "CIERRA EN 12 HORAS y la conversión ya no será tan fácil" |
| Series (bucle entre días) | ~4% | "El misterioso caso de la venta perdida - primera parte" |

**El mecanismo maestro: el choque de dos mundos** — cosa rara + tu negocio en el mismo asunto ("Un satélite de Neptuno te ayuda a vender más", "La Guerra Fría, el LSD y una marca con autoridad"). La plantilla "X, Y y tu negocio" es recurrente. Segundo truco: **los paréntesis como segundo golpe** ("Haz esto y factura medio millón al año (no es clickbait)", "(audio dentro)").

---

## 3 · El CUERPO (hereda el formateado de posts)

**El cuerpo de un email se formatea COMO el cuerpo de un post** (`global-instructions §3` + `brand-voice §3`), con los matices del medio:

- **⭐ EN EMAIL LA LÍNEA INDIVIDUAL ES LA NORMA, NO LA EXCEPCIÓN (medido el 2026-08-03 en los 4 corpus).** Porcentaje de bloques de UNA sola línea: **Isra Bravo 99% · Timepack 97% · Hugo López 92% · Sales Hackers 68%** (este último, el B2B con HTML pesado, es el único con bloques de 2 reales, un 21%). **Mediana de 7-9 palabras por línea en los cuatro.**
  - **⭐ PRIORIDAD DE RITMO EN EMAIL (2026-08-03): 1º líneas individuales · 2º bloques de DOS · 3º bloques de TRES.** La línea suelta es la base (el dato del corpus), pero los bloques no se prohíben: dan variedad y son nuestra firma de marca. Cuando haga falta un bloque, **antes de dos que de tres**. El resto de reglas de LinkedIn siguen vigentes: **nunca un bloque de 4** (ni siquiera enumeraciones de prosa con anáfora), nunca un bloque de 2 pegado a uno de 3, y siempre una línea individual entre bloques.
  - **Excepción del tope de 3: solo listas con MARCADOR** (`→`, guion, viñeta, numeradas), que son el bloque de empresas de los mapas. Una enumeración de prosa aunque tenga anáfora NO está exenta.
  - **⛔ Y NO PARTAS UN BLOQUE DE 3 QUE YA ESTÁ BIEN (2026-08-06).** Tres líneas con anáfora completa son un bloque de 3 legítimo: metí un blanco entre la segunda y la tercera "por si acaso" y lo rompí sin motivo. **El tope es 4, no 3.**
  - **Al montar el bloque, comprueba la ESCALERA antes de entregar.** Las mismas tres líneas iban en zigzag (37 → 30 → 47 caracteres). Se arregló **solo permutando** (30 → 37 → 47), sin tocar una palabra: siempre prueba a reordenar antes de reescribir (`global §3.2`).
  - **El porqué, en palabras de Iker (2026-08-06):** *"aunque la competencia no lo haga, los bloques de dos y de tres generan mucha mejor retención y el correo se lee más natural; si todo son líneas individuales el lector se agobia"*. **Su experiencia de meses en LinkedIn gana al corpus** en esto: el corpus dice qué hace el sector, no qué funciona mejor para nosotros.
  - **El error típico no es usar demasiadas líneas sueltas, es que las líneas sean largas.** Si una línea pasa de ~12 palabras, pártela. Diana: 7-9.
- **Párrafos de 1-3 líneas, NUNCA 4-5.** Frases cortas. Líneas que respiran.
- **Una sola idea fuerte por email.** Cinco ideas = cero ideas.
- **Legible en ~1 minuto** en móvil. Si pasa de eso, corta lo que no sirva a la idea.
- **Solo texto.** Sin imágenes, sin banners, sin botones de diseño (Carmen y Timepack coinciden; además mejora entregabilidad). El email tiene que parecer escrito a mano por una persona.
- **Anti-IA no negociable** (`brand-voice §3`): NUNCA guion largo `—`, NUNCA coma antes de "y" (registro corto hablado, igual que el post), tabla de AI-tells entera, test de leer en voz alta.
- **Cifras en dígito** (`global §3.6`) y **fuente con NOMBRE y sin año** (`global §3.5b`). El año va en la entrega interna.
- **1 enlace principal como máximo** cuando el objetivo es demo. Dos enlaces compitiendo se matan entre sí. (Los emails de Kaixito pueden no llevar ninguno.)

**Esqueleto por defecto (de los apuntes + Carmen + Timepack):**
1. **Primera línea que recompensa la apertura** — sin saludo, sin presentación, sin windup. Corta (mediana Timepack: 10 palabras) y **NUNCA resuelve el gap del asunto: lo estira** (a veces arranca aparentemente lejos: "Hablemos de lechuga" para un correo de financiación). Misma regla que la línea 2 del post (`global §2.6`): nunca "Somos Neety…", nunca credenciales. Modos que funcionan: in medias res narrativo ("El proveedor entró en la sala."), afirmación chocante en 1ª persona, continuidad con el email anterior.
2. **Historia o problema concreto** (el dolor de UNO, no la lista de todos los dolores). En Timepack el 55-60% de los correos SON una historia y ocupa el 60-70% del cuerpo.
3. **El giro / insight** — la lección aplicable aunque no compren.
4. **Puente natural a Neety: la frase-bisagra**, seca, de una línea. Literales del corpus: *"A esto en ventas se le llama prospección."* (tras contar cómo Potemkin filtraba amantes a Catalina la Grande) · *"Esto en ventas se conoce como cualificación."* · *"Esta historia va de ti, nakama."*. El truco fino: **sembrar mini-analogías de negocio DENTRO de la historia** ("Como si tu departamento cerrara muchas ventas.") para que la transición final no chirríe.
5. **CTA** (ver §4).
6. **P.S.** (ver §4b).
7. **Firma humana.** (Timepack cierra con un ritual propio: "Que el tiempo te acompañe." en el 54% — vale la pena tener una firma-mantra de la casa, distinta por remitente o común, pero NO copiar la suya. **[PENDIENTE · decisión de marca]: mientras no se elija, firma plana** — "Iker, cofundador de Neety" / "Kaixito, la mascota de Neety".)

### 🔁 3-PORTADOS · LO QUE YA MIRABA EL VALIDADOR DE POSTS, AHORA TAMBIÉN EN EL DE CORREOS (2026-10-29) — mecanizado
El correo 11 salió 45/45 con tres defectos que `validar-post.py` ya cazaba: el dolor aparecía por primera vez dentro del ninja (salto), un bloque de 2 y uno de 3 separados solo por el GIF, y un `1-2-1-2-1` al final que el check de ciclo no veía porque excluye el tramo de la venta. **Regla de método: cada mejora del validador de posts que toque forma, ritmo, ninja o marca se porta al de correos el mismo día**, salvo que dependa de LinkedIn (alcance, capado, menciones, gancho de 210).
- **Ritmo:** línea suelta entre cada bloque de 2-3, y **el GIF no separa** (fallo) · el primer bloque múltiple es de dos · más doses que treses · cada línea de un bloque es una oración cerrada (fallo) · una oración por línea (las PD quedan fuera) · líneas de ≤12 palabras · ritmo visto en el móvil con el tope de 55 · y **el ciclo y la proporción de sueltas se miden también contando el ninja**, que es lo que ve el ojo (≥60% sueltas).
- **Ninja:** la transición, con la escalera de `global §4.4b-TRANSICION` (siembra, bisagra, giro, dolor): la línea 1 tiene que repetir una palabra de las 3 de antes, o el dolor sale por primera vez dentro del bloque (aviso, imprime las líneas para leerlas en alto) · **la línea 2 recoge la 1** con un demostrativo, un sustantivo repetido, el `sí` que contesta a un `no` o un interrogativo (`cuáles`); un pronombre pegado al verbo (`ahorrártelos`) no basta (fallo, `global §4.4b-MOLDE`) · el ninja va detrás de la lista (fallo, `§4.4b-VALOR`).
- **Marca:** anglicismos con traducción llana, `prompts` incluido (fallo, `brand-voice §2b`) · Neety en masculino · la IA no sustituye al comercial · Neety una vez en el cuerpo · cifras elegidas en impar (aviso).
- **Probado contra los correos 9 y 10, aprobados:** los checks nuevos solo les dan avisos, ningún fallo. El 11 en su primera versión caía con 3 fallos.

**Una cita que ocupa dos líneas lleva una comilla al abrir la primera y otra al cerrar la segunda (2026-11-11, correo 13).** Con comillas en cada línea parecen dos personas hablando. Si de verdad hablan dos, cada una con las suyas. **Mecanizado** en `validar-email.py` (`Cita partida con comillas en cada linea`). *(sin medir: criterio del equipo)*

**El lector ventrílocuo (robar sí o sí):** en ≥34% de los correos, Timepack escribe el diálogo del lector interrumpiéndole (*"¿En domingo, Timepacker?"*, *"Al turrón..."*). Airea las objeciones antes de que existan y simula conversación en un canal unidireccional. En Neety: *"¿Otro robot que manda spam?"* y responderlo. Es la versión email del echo marketing de §5.

**Bucles entre correos (el meta-truco):** en el corpus, el 18% referencia el email de ayer y el 19% anuncia el de mañana. La newsletter no son N piezas: es UNA conversación por entregas. Series de 2-3 emails con cliffhanger para los casos gordos.

---

## 3b · Animación en el email: el sistema Duolingo (medido en 13 correos reales, 2026-07-27)

**🔄 27/11/2026 · ESTILO C: KAIXITO VA PEQUEÑO EN LA FIRMA, NUNCA GRANDE EN MEDIO DEL CORREO (manda sobre todo lo de abajo sobre dónde va el GIF).** Iker eligió entre tres estilos (`contenido/newsletter/estilos/comparar.html`: carta sin imágenes, boletín profesional y este). Se queda el texto de siempre (frases cortas, bloque de dos, PD de broma) y el fondo Alabastro, y Kaixito sale como avatar redondo de 56 px junto a la firma «Iker Galarza / Cofundador de Neety». El público del Radar son comerciales de empresas industriales tradicionales, y el GIF grande en medio leía infantil. Lo hacen solos `montar-correo-brevo.py` (el marcador `[GIF …]` del texto ya no pinta nada en su sitio: el GIF va a la línea de firma) y `montar-aviso-semanal.py`. El GIF se sigue eligiendo por el texto con la tabla de abajo. El correo del Radar (§5R) no lleva Kaixito.

- **Formato: GIF animado, SIEMPRE.** El email no ejecuta JavaScript: Lottie/JSON es imposible en correo. Duolingo usa un único GIF de cabecera (492 KB, CDN CloudFront) reutilizado en 10 de 13 correos; los demás llevan PNG estático.
- **Specs del GIF de Kaixito (MEDIDAS REALES del GIF de Duolingo, 2026-07-30 — corrigen la estimación anterior de "600 px y 8-12 fps", que era de memoria):** el suyo es **450×450 px · 492 KB · 100 fotogramas · 30 ms por fotograma (~33 fps) · 3,0 s · RGBA con fondo transparente**. Nuestro estándar: **512×512, ≤500 KB, loop perfecto de ~3 s, fondo transparente**, y el **primer frame legible por sí solo** (Outlook clásico solo enseña el frame 1). Alt text siempre. El primer GIF de Kaixito (estresado) salió en 512×512 y 352 KB: dentro de spec y más ligero que el de Duolingo.
- **⛔ Los elementos de gag van SIEMPRE en la misma línea negra que los brazos** (bombilla, destellos, vapor, garabatos, gotas). Nada de colores fuera de paleta, y nada de blanco: sobre fondo transparente el blanco desaparece.
- **⭐ EL BRAZO DERECHO CON EL LIBRO: la fórmula que funciona (2026-07-30, tras horas de intentos).** Es el punto que más se atasca en cada animación, así que va **copiado literal en todo prompt de animación de Kaixito**:
  - **"Forma de U"** es la descripción que por fin le hizo entender la curva. Fallaron: "arco cerrado", "curva con panza", "letra ce tumbada", "más curvo".
  - **La capa, tramo por tramo:** el tramo largo del brazo pasa **por detrás** del libro y se **corta justo donde entra en contacto con él**; el tramo final que toca la bola va **por delante**; la bola de la mano, **por delante**.
  - **Avisar del efecto secundario en la misma frase.** Al pedir que el tramo final vaya por delante, el generador subía el extremo izquierdo por encima del libro. La frase que lo evitó: *"que esto no haga que la línea de la parte izquierda, en vez de cortarse justo cuando entra en contacto con el libro, ahora salga más arriba"*. **Pedir un cambio y blindar a la vez lo que no debe moverse es lo que cerró el problema.**
  - **Lección general:** describir la **forma con una letra** (U) y **nombrar el efecto secundario que no quieres** vale más que diez adjetivos de curvatura.
- **⛔ LOS DOS LÍMITES DEL PERSONAJE (auditado el 2026-07-30, antes de encargar la biblioteca):**
  1. **Kaixito NO TIENE BOCA.** El asset son dos ojos y nada más. Nada de bostezos, sonrisas ni gritos: **toda emoción se expresa con ojos + cuerpo + elementos dibujados alrededor**. Si un guion pide boca, el guion está mal. (Para sonreír: los ojos se curvan en dos arcos hacia arriba.)
  2. **Solo existe el libro ABIERTO.** No hay pieza de libro cerrado, así que nada de "cierra el libro".
- **⛔ EL LIBRO NUNCA SALE DE LA MANO DERECHA.** Ni se aparta, ni se cae, ni se cierra, ni cambia de forma. Cualquier coreografía que separe el libro de la mano reabre el problema del brazo (arriba) que costó horas. Si la emoción parece pedirlo, se resuelve inclinando el libro sin soltarlo.
- **⭐ POSICIÓN — medido bien el 2026-08-06, y corrige la estimación anterior.** En Duolingo el GIF es **la imagen nº 2 de 14-16 en los 10 correos**, justo después del logo: va **de cabecera, antes del mensaje**. (La medida vieja, "~23% del HTML", era mala: contaba caracteres de HTML crudo, cabeceras y estilos incluidos.)
  - **⛔ PERO NO SE CALCA LA POSICIÓN, porque la FUNCIÓN es distinta.** Duolingo usa **el MISMO fichero en los 10 correos** (`revamp-march-2021-feature-header.gif`, `alt="Duo waving hello"`): es un **adorno de cabecera reutilizable**. Los nuestros son **5 GIFs distintos que ilustran un momento del texto**: son **narrativos**.
  - **Regla nuestra:** el GIF va **donde el texto lo monta** — después de la línea que planta la situación y antes del remate. En el correo 0: tras *"llevo toda la semana con el libro abierto buscándote"* y antes de *"y no hay manera"*. Colocarlo de cabecera, sin setup, quema el gag.
  - **Cuándo SÍ va de cabecera:** si algún día se usa un GIF genérico de marca, repetido en todos los correos (saludo de Kaixito), entonces sí va arriba como Duolingo. La posición la decide si el GIF es **decorativo** (arriba) o **narrativo** (donde lo pide el texto).
  - **UNA animación por correo, nunca más.**
- **Lo que NO se copia de Duolingo:** su correo es 100% imágenes (14 PNGs) porque llevan años de reputación de dominio. El nuestro sigue siendo texto dominante + un solo GIF, sobre todo con el dominio frío.
- **Dato que corrige una creencia:** Duolingo NO rota remitentes (los 13 correos salen de "Duolingo <hello@duolingo.com>"); el personaje vive en asunto y cuerpo. Nuestra rotación de remitentes-persona es un diferencial propio, no un calco.
- **Biblioteca de gags de Kaixito** (recursos de cómic que funcionan en flat y a miniatura): garabatos/squiggles de estrés sobre la cabeza, gotas de sudor, signos de interrogación flotando, bombilla, hojear el libro frenético, mirar a cámara con el libro del revés, esconderse tras el libro, apuntar algo y que se le caiga el boli.
- **⭐ BIBLIOTECA DE KAIXITO YA ALOJADA EN MAILERLITE (2026-08-06).** Los 5 GIF están subidos al File manager de la cuenta y tienen URL pública permanente. **Verificadas ese día: las 5 responden 200, `image/gif`, 552×552, 40-43 fotogramas, 270-325 KB.** Para cualquier correo futuro, se pega la URL que toque en el `<img>` vía API: **ya no hay que subir nada ni pedirle nada al compañero de marketing.**

**⛔ LOS GIF SALEN DEL GESTOR DE ARCHIVOS DE BREVO (`img.mailinblue.com`), NUNCA DEL DE MAILERLITE (2026-11-12).** La tabla de abajo apuntaba a `storage.mlcdn.com`, de la cuenta cancelada, y por eso los correos 12 y 13 se montaron desde ahí, cuando los correos 4 a 11 salían de Brevo. Ese servidor no es nuestro: desde noviembre sirve los GIF comprimidos (el de aburrimiento, 276 KB y 40 fotogramas en vez de 340 KB y 43), y en el correo 13 una copia interna del brazo A llegó sin el GIF a la vista. Las URL de abajo son las de Brevo, comprobadas el 12/11: responden 200, son los originales y cada una es su emoción. **Mecanizado:** `montar-correo-brevo.py` se niega a montar un `--gif` que no sea de `img.mailinblue.com`.

| Emoción | Cuándo se usa | URL |
|---|---|---|
| **Estresado** | El dolor del lector, agobio, no encontrar algo | `https://img.mailinblue.com/11927007/images/content_library/original/6a8722b7e5f747179059068f.gif` |
| **Curiosidad** (con gafas) | El correo educativo, un dato, un descubrimiento | `https://img.mailinblue.com/11927007/images/content_library/original/6a8722b7d90d741e712f9a10.gif` |
| **Alegría** | Casos de éxito, novedades, buenas noticias | `https://img.mailinblue.com/11927007/images/content_library/original/6a8722b7e5f747179059068e.gif` |
| **Aburrimiento** | El trabajo manual repetitivo (tema central nuestro) | `https://img.mailinblue.com/11927007/images/content_library/original/6a8722afd90d741e712f9a0a.gif` |
| **Enfado** | Romper una creencia, señalar lo que el sector hace mal | `https://img.mailinblue.com/11927007/images/content_library/original/6a8722b7d90d741e712f9a11.gif` |

  - **La elección de emoción la decide Claude** según el pilar del correo, sin preguntar. Una sola por correo.
  - **Snippet estándar** (280 px, centrado, con alt porque muchos clientes bloquean imágenes):
    `<p style="margin:0 0 24px;text-align:center;"><img src="URL" alt="..." width="280" height="280" style="display:block;margin:0 auto;width:280px;max-width:70%;height:auto;border:0;outline:none;text-decoration:none;"></p>`
  - ⚠️ **Antes de meter una URL nueva en una campaña, comprobar que responde 200 y `image/gif`.** Un `src` roto se envía sin que nadie lo note.
- ⚰️ **Lo de aquí abajo (sanitizador, `update_campaign`, límites del conector) es de MAILERLITE y su conector MCP, los dos MUERTOS desde el 2026-08-11.** Se conserva porque el TIPO de trampa se repite en cualquier plataforma —el editor envuelve tu HTML en su esqueleto, y tocar por API pisa lo configurado en el panel— así que hay que volver a comprobarlo en Brevo antes de fiarse. **Ninguna de estas reglas está verificada en Brevo.**
- **⚠️ EL SANITIZADOR DE MAILERLITE DUPLICABA LAS ETIQUETAS DE FUSIÓN (2026-08-06).** Si al `update_campaign` le mandas un documento completo (`<!DOCTYPE>`, `<html>`, `<head>`, `<style>`), la plataforma lo envuelve en SU esqueleto y acaba con **dos `{$body_bottom}`**, que es donde inyecta el pie legal y el enlace de baja: saldrían duplicados. **Se manda SOLO el fragmento interior** (divs y tablas), sin html, sin head, sin style y sin etiquetas de fusión. Comprobar después que `{$head_top}`, `{$body_top}` y `{$body_bottom}` salen una sola vez.
- **🔴🔴 `update_campaign` POR API RESETEA LOS AJUSTES DEL PANEL (2026-08-06, comprobado en vivo).** Al actualizar el HTML de una campaña por API, MailerLite **revierte** el idioma a inglés, el texto plano a la plantilla en inglés y **los destinatarios a "todos los suscriptores"**. Pasó con la campaña `Kaixito 01`: estaba en español, con texto plano traducido y apuntada a 53 personas, y tras un cambio de estilo volvió a inglés y a 1.333 destinatarios.
  - **REGLA: en cuanto una campaña esté configurada en el panel, NO se toca más por API.** Los retoques de HTML se hacen en el editor de código del panel.
  - Si hay que tocarla por API igualmente, **después hay que volver a poner a mano idioma, texto plano y destinatarios**, y verificar el contador de destinatarios antes de enviar.
- **Lo que el conector NO podía hacer en MailerLite** (lo hacía el usuario en el panel): subir ficheros, fijar el campo `preheader`, editar el texto plano, cambiar el idioma de la campaña y fijar los destinatarios. **El preheader se resolvía metiendo un div oculto al principio del fragmento HTML**, técnica necesaria en MailerLite porque ese campo no se podía fijar bien por API.

### 🔴🔴 EN BREVO EL DIV OCULTO DEL PREHEADER DUPLICA EL TEXTO. NO SE USA (2026-08-27)

**El fallo, ya enviado en 3 tandas antes de descubrirse:** las tandas 3, 4 y 5 llevaban a la vez (a) el parámetro `previewText` de la API de creación de campaña de Brevo, que es el mecanismo NATIVO de Brevo para el preheader, y (b) el `<div style="display:none">` heredado de la técnica de MailerLite de la línea de arriba. **Brevo SÍ resuelve `previewText` por su cuenta**, así que el div manual era pura redundancia. Gmail concatenó los dos y mostró la frase del preheader **dos veces seguidas** en la vista de bandeja. Iker lo descubrió mandándose un correo de test, no antes.

**La regla en Brevo, y es la contraria a MailerLite:**
- **Se pasa `previewText` en la creación de la campaña. Y NUNCA se añade el div oculto manual.** Brevo ya inyecta su propio preheader oculto a partir de ese campo.
- Si algún día `previewText` deja de funcionar bien por API, se soluciona ahí (o subiendo el idioma/texto a mano en el panel), **nunca volviendo a meter el div** — sería repetir exactamente este bug.
- Se comprueba mandándose un correo de test y mirando la vista de bandeja de Gmail antes de dar cualquier campaña por buena, no solo el HTML en crudo.
- **Producción del GIF (flujo del compañero de marketing, 2026-07-27):** el diseño de la mascota SE MANTIENE tal cual (el logo con ojos, brazos y libro: es marca en cada gag, no se rediseña). El prompt al generador es **UN párrafo** que pide **UN solo archivo**. Siempre: personaje entero y centrado, estilo plano sin 3D, loop perfecto 2-3 s.
- **Colores de Kaixito con el brandbook 2026 (fijados el 2026-07-29):** cuerpo **Naranja `#fe8238`** · tapas del libro **Berenjena `#431b44`** (sustituyen al verde: es el único oscuro de la paleta y da el contraste que el libro necesita contra el cuerpo naranja y contra el fondo claro) · páginas interiores del libro **Azul bebé `#a7c5f9`** (aquí sí funciona un claro, porque va rodeado del berenjena oscuro) · brazos, manos y ojos en negro. ⛔ El libro NO va en azul bebé ni en mint: a tamaño miniatura un claro sobre fondo claro se disuelve (`images §4.0`).
- **⚠️ EL FONDO DEL GIF VA EN CREMA `#f9f3ef`, NO EN TRANSPARENTE NI EN MAGENTA (corregido el 2026-07-27).** Primero se pidió magenta para recortarlo a mano, y es la técnica correcta solo si la animación tiene que ir sobre fondos distintos (web, vídeo). **Para email es peor:** el GIF solo tiene transparencia de 1 bit (opaco o invisible, sin alfa parcial), así que recortar un personaje con bordes suavizados deja dientes de sierra o halo de color. La solución limpia es **generar el GIF ya sobre el fondo del correo**, que es el Alabastro de la paleta (`images §283`): integración perfecta, cero recorte, cero halos. Corolario: **el fondo del cuerpo del email es Alabastro `#f9f3ef`**, no blanco puro.

## 4 · CTA: uno, claro, y del tamaño del calor del lead

- **CTA FUERTE** (emails de diagnóstico/demo, leads calientes): pregunta directa con acción concreta. *"¿Te encaja verlo en una demo de 20 minutos esta semana?"* · *"¿Tiene sentido que te hagamos un diagnóstico rápido?"*. Nunca "ya me dices".
- **CTA SUAVE** (emails educativos, leads fríos): pedir una respuesta pequeña. *"¿Quieres que te pase el ejemplo aplicado a vuestro caso?"* · *"Responde con 'demo' y te paso horarios."* La respuesta simple sube interacción y entregabilidad; la conversación se lleva luego a demo.
- **Mapa temperatura → CTA (para no inventar el criterio):** caliente (clicó/respondió hace poco, o pidió info) → FUERTE · **templado (descargó un lead magnet, abre pero no clica) → SUAVE por defecto**; el FUERTE le llega solo como email 3 de una mini-campaña (§5) · frío/dormido → ni fuerte ni suave: primero la reactivación de §5c.
- **Kaixito:** CTA de relación ("respóndeme y me lo cuentas") o ninguno.
- Un solo CTA por email. Varía el copy entre emails (`working-preferences §4`: nunca dos seguidos con el mismo cierre).
- **📏 En el aviso semanal y el Radar, la acción principal la deciden los datos (§0-DATOS, §5S-ACCIÓN).** Lo de arriba sobre CTA fuerte y suave es de la newsletter de historias y está sin medir en la nueva.

### 4a · 🎯 A DÓNDE LLEVA EL ENLACE DEL CORREO: LO DECIDE EL MOMENTO, IGUAL QUE EN LOS POSTS (2026-10-28)
Mismo mapa que `post-workflow §8.1b`, porque el objetivo de conversión cambia por temporadas y los correos y los posts lo siguen a la vez:
- **Evento con inscripción abierto** → su Luma (Leads). Así fue en septiembre con el presencial y en octubre con el webinar.
- ~~**Recurso recién nacido de un evento** → su gate~~ ⛔ **Retirado el 02/11 (`§4a-SIN-GATE`, abajo): en correo el recurso va DIRECTO, nunca por su gate.** La grabación solo se promete cuando esté subida. *(sin medir: criterio del equipo)*
- **Sin evento ni recurso nuevo** → `/solicitar-demo` (Oportunidades), el destino por defecto.
- 🔄 **02/11: «el destino por defecto» está superado por `post-workflow §8.1b` (30/10):** sin cuenta atrás, el destino se razona correo a correo con las mismas tres preguntas (qué continúa el tema, qué se quiere medir, cuántos van ya a cada puerta) y nunca por defecto; `/solicitar-demo` sigue siendo el más frecuente, pero como decisión razonada. Y el recurso del webinar dejó de ser «recién nacido» el 29/10.
- **🎯 La conversión que más vale es la OPORTUNIDAD (la primera reunión de `/solicitar-demo`), y en semanas de evento la newsletter no va a la inscripción por defecto (02/11).** Con el dato de abajo, mandar la lista al Luma no ha llenado eventos (7 clics y 1 inscrito en tres correos), y la gente que entra por los eventos ya ha visto uno. Se manda a la inscripción solo si ese mes la dirección pide llenar el evento, y entonces se dice en el correo cuál es la variable. Y la reunión es el único destino que ha convertido: **2 oportunidades, las dos de Kaixito 01** (07/08 en MailerLite y la tanda 6 del 28/08 en Brevo), más 2 solicitudes sin cualificar de los correos 6 y 7 (`historial-newsletter`, «CORRECCIÓN 02/11»). Ninguna desde el 28/08: el correo 12 es la vuelta de Kaixito a la reunión.
- **📊 Lo que dice nuestro dato (29/10, `historial-newsletter`):** la demo saca más clics que la inscripción al webinar (4,3% contra 2,0%, p≈0,12, dirección) y **ninguno de los dos convierte** (0 reuniones de 14 clics, 1 inscrito de 7). El correo 11 prueba por primera vez un destino de contenido inmediato, la grabación.
- ~~**⚠️ Lo que cambia en correo:** el correo que manda al gate del recurso se mide en clics y descargas…~~ Superado el 02/11 por la regla de abajo.

### ⛔⛔ 4a-SIN-GATE · LA NEWSLETTER NUNCA MANDA A UN GATE DE RECURSO NI A UN FORMULARIO DE SUSCRIPCIÓN (2026-11-02) — CANÓNICO EN EMAIL *(sin medir: criterio del equipo)*
**El porqué, en una línea:** el gate existe para conseguir un correo y un permiso, y quien lee la newsletter ya nos ha dado los dos. Mandarle a un formulario es pedirle otra vez lo que ya dio: fricción, confusión (*"¿no estaba ya suscrito?"*) y un clic que no suma ningún lead. Aunque la casilla de la newsletter sea opcional en ese formulario, el sinsentido es el mismo.
- **El contenido se le da DIRECTO:** la grabación en Loom, el PDF, la página sin formulario. Es lo que se hizo con el correo 11 (30/10): Loom directo, y sacó el mejor clic limpio desde el correo 7 (4,7%).
- **La reunión va a `/solicitar-demo`**, que no es un gate: es la puerta de la conversación, y ahí el formulario es la reserva, no la suscripción.
- **⛔ Y al revés también vale para frenar:** si alguna vez se propone (lo proponga quien lo proponga) mandar un correo de la newsletter a `neety.com/academia/…`, a `recursos.neety.com/…` o a `/newsletter`, se para y se dice por qué antes de escribir nada. *(sin medir: criterio del equipo)*
- **Solo es de correo.** En los posts el gate sigue siendo la puerta del recurso (`post-workflow §8.1b`): allí el lector todavía no nos ha dado nada.
- **Mecanizado** como fallo duro en `validar-email.py` (`Destino: la newsletter no manda a un gate`), con `recursos.neety.com/agendar` aparte porque ya tiene su propio fallo.

### ⛔ 4a-DEMO · QUÉ SE PUEDE DECIR DE LA REUNIÓN DE `/solicitar-demo` (2026-11-02, correo 12) *(sin medir: criterio del equipo)*
- **La primera reunión NO es una demo con los jefes: es una discovery de media hora** con uno de los dos compañeros de ventas, por calendario rotativo (`discovery-neety`: cómo buscáis clientes, dónde se atasca y, si no encaja, se dice). Solo si pasa esa puerta hay una segunda reunión, y esa es con el segundo jefe. Los otros dos jefes no están en ninguna. La página dice `Reserva 30 min con Iker`, pero quien atiende la primera es el equipo.
- **Por eso el ninja a la demo nunca promete a un jefe** (`con mis jefes`, `te lo enseña Iker`): para quien no encaja sería mentira. Kaixito sí puede hablar de `mis jefes` en la escena (dónde están, qué hacen); la reunión la hacen `mis compis` o va sin sujeto.
- **Lo que sí se puede prometer:** media hora, que miran contigo cómo buscas clientes y dónde se atasca, que si no encaja te lo dicen, y que no hace falta llegar preparado (`§8n`).
- **⛔ La demo no se vende como novedad.** La lista lleva meses viendo ese enlace. El asunto tiene que valer para toda la lista a la vez (el que se apuntó ayer y el que lleva desde agosto), porque los correos van a todos aunque las audiencias estén separadas. Novedad solo es lo que lo es (un webinar, un lanzamiento). *(sin medir: criterio del equipo)*
- **Si un dato del correo depende de una confirmación que no llega a tiempo (una fecha de lanzamiento, quién atiende), se escribe sin él.** Un correo de la serie no vale el riesgo: se cambia de escena y sale igual.
- **Mecanizado** como fallo duro en `validar-email.py` (`Demo: la línea del enlace no promete a un jefe`).
- **Un correo que pide la reunión no va a clientes (2026-11-09).** Antes de crear la campaña se cruzan los activos de las listas 15, 4, 16 y 19 con la lista 21 (`New Neety`, los correos a clientes de marketing) y con los contactos y dominios en etapa `customer` de HubSpot. Los que coinciden se excluyen en esa campaña, sin tocar su suscripción. El 09/11 salieron 6 de 204. *(sin medir: criterio del equipo)*

### 4b · La PD

> **⛔ EN ESPAÑOL SE ESCRIBE "PD", NUNCA "P.S." (medido el 2026-08-06).** Sobre el corpus español entero (Timepack + Hugo López + Sales Hackers + newsletters): **453 "PD" y 141 "PPD" contra CERO "P.S."**. El "P.S." es un anglicismo y delata traducción. Cuando hay dos postdatas, la segunda es **PPD**. Está en el validador.

En los emails importantes, SIEMPRE (Timepack lo lleva en el 86% de los correos, a veces PD+PPD). Usos, por orden de valor:
1. **Motor de referidos, no de venta** (el uso nº 1 de Timepack): pedir el reenvío. En B2B el reenvío interno es multithreading gratis: *"P.S. Si esto le sirve a tu director comercial, reenvíaselo."* La pila de 3 P.S. de Timepack es plantilla: gustado→reenvía / te lo reenviaron→suscríbete / ¿quieres irte?→**baja sin drama** ("Cero dramas. Aquí.").
2. **Reforzar el CTA bajando fricción:** *"P.S. No sería una demo genérica; la idea es revisar vuestro proceso."*
3. **Derivar:** *"P.S. Si no eres la persona adecuada, ¿quién lleva esto en tu equipo?"*
4. El guiño final o el recordatorio de deadline (solo si el deadline es real, ver §7).

---

## 5 · Pilares de contenido y cadencia semanal

**Cadencia:** mínimo 1 email/semana a la lista activa (una lista abandonada muere); el objetivo de crucero es 2-3/semana alternando pilares y remitentes. **Mismo día y misma hora local, religiosamente:** Timepack manda a las 06:30 hora española clavadas durante 16 meses (ajusta el UTC con el horario de verano) y esa costumbre ES el activo. Un "empleado digital que no falla" predica con el ejemplo no fallando.

**🔄 Cadencia, decidido el 02/11 (manda sobre el «2-3/semana» de arriba):** **uno por semana, y que sea muy bueno.** Un correo original a la semana rinde más que uno diario: el lector es un directivo B2B con la bandeja llena, y la frecuencia diaria de Timepack, RunnerPro o Isra es de infoproducto con lista caliente (`§5-NINJA-POSICION`). Mandar más trae bajas y denuncias, y una cuenta ya nos la cancelaron (`§0b`). **El dato propio:** la semana del 27-30/10 llevó dos correos (10 y 11) y la cohorte de la lista 16 llegó a 4 correos en 16 días; las bajas fueron 1 y 2. **Un segundo correo semanal solo como prueba declarada**, midiendo bajas y denuncias por entregado contra las semanas de uno. Diario, no.

**🎁 LA NEWSLETTER APORTA VALOR EN CADA CORREO (2026-11-23, manda sobre las dos vías del mismo día) *(sin medir: criterio del equipo)*.** Contar historias ya no es el formato: cada correo regala algo útil y **exclusivo de la newsletter**.
- **Qué es un recurso:** un Excel, una plantilla o un informe hecho con datos reales nuestros (el Radar, las reuniones, las guías) que no está publicado tal cual en la web ni en los posts. Si la lista sí está en la web, lo exclusivo es el formato de trabajo (el Excel filtrable, las columnas nuevas) y el correo lo dice así, sin inflarlo.
- **El correo es corto y va al grano:** qué se regala, para qué sirve y el enlace, directo y sin formulario (`§4a-SIN-GATE`). La historia, si aparece, es una línea, no el correo.
- **Se cuelga en `neety.com/para-ti/<slug>`** (repo `landing`: `components/para-ti/recursos.ts` y el archivo en `public/para-ti/archivos/`), sin indexar y fuera del sitemap. La puerta a la reunión va dentro del recurso, al final y en una línea.
- **Se invita a responder** (por ejemplo, «respóndeme qué vendes y te digo por cuáles empezaría»), en el cuerpo y no en la PD. Responder sube la entregabilidad y abre conversación.
- **Remitente y marca, decidido el 23/11 para todas las newsletters:** firma Iker (`Iker de Neety`, `Iker Galarza, cofundador de Neety`) y **Kaixito sigue en el correo como GIF pequeño junto a la firma** (estilo C, `§3b`), elegido por el texto. Iker, porque un lector de 45-60 años abre a personas y la invitación a responder pide una persona detrás. Kaixito, porque es la seña de la casa que la lista reconoce desde agosto. La plantilla visual es la de siempre (`montar-correo-brevo.py`). El correo del Radar (§5R) sigue con su formato propio.
- **Se mide en clic único sobre entregados** (último correo de historias: 0,5 %). Mínimo 5 %, éxito 8 % o más. Además, descargas, respuestas y bajas. El formato se juzga con 3 envíos, no con uno.
- **🔄 24/11 · Primera lectura del formato: el correo 15 (el Radar en Excel) a las 5 h.** 195 entregados, apertura real 29,2 %, 8 personas pulsaron (2 en el primer minuto, probables escáneres) y 0 bajas: ya ~3 % de clic único real, cuando el último de historias (correo 14) se quedó en 1 persona (0,5 %) y 3 bajas en toda su semana. Abre algo menos que los de historias de Kaixito, cuya apertura venía bajando (62 → 54 → 32,5 → 35 %). **Cambian a la vez el remitente y el formato**, así que es dirección y no prueba (`§5-UNA-VARIABLE`): el clic se lo lleva el recurso y la apertura no se puede atribuir al remitente. Faltan 2 envíos para juzgar el formato; el resultado de cada uno va en las `notas` del correo por el MCP.
- **🧪 A/B DE ASUNTO EN CADA ENVÍO, desde el correo del Radar del 3/12 (decidido el 23/11).** Con el A/B nativo de Brevo, 50/50 y sin ganador automático, como el correo 13. Dos asuntos que cambien una sola cosa (lista con número contra pregunta, o un titular contra otro), con el mismo preheader. Con unas 100 personas por brazo un envío no decide nada: se apunta cada resultado en el registro de A/B de `historial-newsletter.md` y se lee en acumulado tras 3-4 envíos, por apertura y por clic único. El correo del 24/11 salió sin A/B a propósito, para medir limpio el cambio de formato.
- **El Excel del Radar se genera con `scripts/radar-excel.py <edición.md> <salida.xlsx>`:** las inversiones con su familia de compra y a quién buscar dentro (una clasificación del texto publicado, no datos nuevos).

### 📡 5R · EL CORREO DEL RADAR ES OTRO CORREO, NO UNA NEWSLETTER DE KAIXITO (2026-11-23)

Hay dos tipos de correo y no se mezclan:

| | Newsletter | Radar |
|---|---|---|
| Qué es | Un recurso exclusivo que aporta valor (arriba, «la newsletter aporta valor») | La edición del mes del Radar de inversiones, para consultar |
| Cuándo | Cada semana, martes 09:05 | Una vez al mes: el primer jueves que sea día 3 o posterior, a las 09:05, con la edición del mes anterior. Desde el 01/12/2026 la monta, la publica y programa el correo la rutina `contenido-radar-mes-auto` (día 1, `contenido/rutinas/radar-mes.md`); Iker puede pararlo hasta su hora |
| A quién | La newsletter | La audiencia del Radar **y** la newsletter. Desde el 01/12/2026, **dos campañas**: la de la newsletter (listas 15, 16 y 19, sin la 21 ni la 22) y la de solo Radar (lista 27, sin la 15, 16, 19, 21 ni 22), que lleva además la línea para pasarse a las Inversiones de la semana. Esa semana no hay otro correo (`§5`, un correo por persona y semana) |
| Remitente | Una persona (`Iker de Neety` desde el 24/11) o Kaixito | `Radar de Neety`. Es la única excepción a «siempre firma una persona» (`§1`): quien se apuntó pidió el Radar, no un correo personal |
| Tono y forma | Todo lo de este documento: asunto en minúscula, bloque de dos, un enlace, PD de broma | **Sobrio y profesional**, con la marca: ni historia, ni broma, ni PD. Las reglas de forma de la newsletter no aplican, y `validar-email.py` no se le pasa |

**El asunto:** `Radar de inversiones · <mes>: <titular>`. El titular es la inversión o la tendencia más llamativa del mes, con el dato que da su fuente (empresa, qué y cuánto). Ejemplo con octubre: `Radar de inversiones · octubre: Gotion entra en la gigafactoría de Sagunto`. La preview dice cuántas empresas trae y de dónde salen.

**El cuerpo es HTML con la marca y lo genera `scripts/montar-radar-correo.py` desde el fichero de la edición**, no se escribe a mano. Lleva, en este orden:
1. **La cabecera:** el logotipo de Neety y `Radar de inversiones industriales · España · <mes>`.
2. **El titular y la entradilla** de la edición.
3. **Tres cifras del mes**, contadas en la tabla de la edición: inversiones, comunidades y cuántas salen de boletines oficiales.
4. **El mapa**, en JPG o PNG (nunca AVIF, que Gmail y Outlook no pintan), enlazado a la edición.
5. **Las tendencias del mes**, tal como las escribe la edición.
6. **Las destacadas:** 5 inversiones con empresa, dónde, qué y su fuente enlazada.
7. **Dos botones:** `Ver la edición completa` (la página de la edición) y `Descargar el Excel` (`neety.com/para-ti/radar-<región>-<mes>`).
8. **El bloque de Neety:** que estas inversiones las reunimos cada mes a mano con fuentes públicas, y que con Neety se ven cada día y filtradas por lo que vende cada uno, con a quién escribir. Botón `Reserva media hora` a `/solicitar-demo`. Se respeta el orden de siempre: abre la identificación (qué empresas encajan y a quién escribir) y la señal va detrás. Ni automatismo ni volumen (`global §4.4b-MUNICIÓN`).
9. **El pie de la casa** (baja y dirección) y, para quien llega solo por el Radar, una línea: si quiere también el correo semanal, que responda «sí».

- **Varios enlaces, sí.** Es un boletín para investigar: la edición, el Excel, cada fuente y la reunión. Todos llevan `utm_campaign=radar-<región>-<mes>` y su `utm_content`, para saber qué se pulsa.
- **Nada que no esté en la edición revisada:** empresas, cifras y fuentes salen de su fichero. Sin personas y sin clientes de Neety (las reglas del propio Radar).
- **Se mide aparte por audiencia:** apertura, clics por enlace, descargas del Excel, reuniones con su `utm_campaign` y bajas.

### 📬 5S · EL AVISO SEMANAL DE INVERSIONES: LA NEWSLETTER DESDE EL 9/12 (2026-11-26)

La newsletter pasa a ser el sitio donde la industria se entera antes que nadie de quién está invirtiendo. El correo de cada semana es el **aviso semanal**: las inversiones industriales de España que han salido esa semana, antes de que lleguen al Radar del mes y a LinkedIn. Diseño: `docs/superpowers/specs/2026-11-26-newsletter-inversiones-design.md`.

**Por qué (dato propio):** el correo 15 (el Radar en Excel, 24/11) tuvo un 3,1 % de clic real y 0 bajas. El último de historias (correo 14, 17/11) tuvo un 0,5 % y 3 bajas.

| | Aviso semanal |
|---|---|
| Cuándo | Cada martes a las 09:05, menos la primera semana del mes, que sale el Radar (§5R). Si el martes es festivo, el día laborable siguiente |
| A quién | La newsletter (listas 15, 16 y 19), sin los que están en la bienvenida (lista 24 «En bienvenida», §5b). Los clientes sí lo reciben, porque no pide reunión |
| Remitente | `Iker de Neety`, con la respuesta a `iker@neety.com` |
| Qué lleva | Dos líneas de entrada, de 5 a 8 inversiones (empresa, dónde, qué hace, qué puede necesitar y su fuente enlazada), **la caja «¿A quién escribes en estas empresas?» con el botón a «Pide tu listado» y «quiero esta» como respuesta** (desde el 10/12, §5S-ACCIÓN), el Excel con todas las de la semana como botón secundario, el puente a Neety, la firma y Kaixito como GIF pequeño |
| Lo que no lleva | Enlace a `/solicitar-demo` en el cuerpo, historia, PD de broma ni ninja. Ni automatismo ni volumen en el puente (`global §4.4b-MUNICIÓN`) |

- **🏷️ Cada correo con su nombre (2026-11-30).** Son tres productos y el lector tiene que saber a la primera cuál le llega: **«Inversiones de la semana»** (martes, `Iker de Neety`), **«Radar del mes»** (primera semana, `Radar de Neety`, §5R) y **«Aviso de tu mapa»** (solo cuando se actualiza su mapa). El nombre es el mismo en el remitente o el principio del asunto y en la primera línea. Cada bienvenida dice cuál ha pedido y qué le llega, sin parecerse a las otras dos.
- **🧰 El bloque «qué hacer con ellas» (2026-11-30) *(sin medir: criterio del equipo)*.** Al final del aviso semanal, antes de la firma: un consejo o recurso de ventas ligado a las inversiones de esa semana (qué escribirle a una empresa que acaba de anunciar una inversión, a qué cargo buscar dentro, una plantilla de mensaje). Dos o tres líneas y como mucho un enlace, con `utm_content=consejo`. Es «la newsletter aporta valor» (arriba) dentro del aviso, sin un segundo correo semanal (§5, un correo por persona y semana). Se mide su clic aparte del de las inversiones. Lo monta `montar-aviso-semanal.py --consejo "…" --consejo-url <url>` desde el 02/12/2026.

- **🗓️ §5S-MES · EL MES SE PLANIFICA COMO UN CONJUNTO (2026-12-02) *(sin medir: criterio del equipo)*.** Los correos de un mes se leen juntos: cada uno añade algo que no trajeron los anteriores y nada se regala dos veces. Se escribe el plan en `contenido/newsletter/plan-AAAA-MM.md` (el primero, `plan-2026-12.md`) antes de llenar los huecos.
  - **El Radar es el único que da el mes entero.** Su Excel va en el Radar y en la bienvenida, y en ningún aviso del mes: un aviso que vuelve a regalarlo le dice al lector que no nos acordamos de lo que le mandamos (pasó con la carta a los Reyes del 22/12/2026, retirada antes de salir).
  - **Cada aviso, un consejo distinto**, en orden de lista a reunión: qué escribirles, a qué cargo, cómo ordenarlas, cuándo escribir. Ningún enlace de consejo se repite en el mes.
  - **Las fechas señaladas (Navidad, Año Nuevo) van dentro del aviso de su semana**: la felicitación en la PD (`--pd`), el guiño en el asunto B (`--asunto-b`) y, si hay regalo, en el consejo. No son un correo aparte, así que la semana no se queda sin inversiones.
- **🎯 §5S-ACCIÓN · UNA ACCIÓN PRINCIPAL, Y ES «PIDE TU LISTADO» (2026-12-10, sale de los datos de §0-DATOS).** Después de las inversiones, una caja con fondo: «¿A quién escribes en estas empresas?», «Pídenos tu listado y te pasamos la persona que decide en 20 empresas como estas, gratis. O respóndeme «quiero esta» con la que te interese.» y el botón «Pide tu listado» a `neety.com/pide-tu-listado` (`utm_content=listado`). El Excel pasa a botón secundario debajo. Es igual en el correo personalizado y en el de control, para que entre los dos grupos solo cambien las inversiones. **Se mide** por `listado_enviado` en PostHog de quien llega con `utm_campaign=inversiones-AAAA-Wnn`; si en 4 avisos nadie lo envía, se prueba otra acción.
- **La línea fija de antes** (`¿Te interesa alguna? Respóndeme «quiero esta» y te digo a quién escribir dentro.`) salió del correo el 10/12 por 0 respuestas en tres envíos; «quiero esta» sigue dentro de la caja. Quien responde recibe el **cargo** al que conviene escribir y por qué encaja, nunca el nombre ni el contacto de una persona. Esa respuesta es la señal de intención, y la reunión la propone Iker en persona cuando alguien repite o pregunta por Neety.
- **Lo genera `scripts/montar-aviso-semanal.py`** desde `newsletter/semanas/AAAA-Wnn.md` (la tabla del Radar con `semana`, `desde` y `hasta` en el frontmatter). Descarta las filas sin fuente o con la fecha fuera de la semana y elige de 5 a 8: por importe, después lo ya decidido antes que lo que está en trámite y la fecha, con un tope de 2 por sector. **Con menos de 5 no monta nada**: esa semana no se rellena, salvo que Iker lo baje con `--min`. El asunto habla de «la semana pasada» y el B no afirma que la empresa invierte («qué va a comprar X en Y»): muchas filas son tramitaciones. El Excel sale de `scripts/radar-excel.py` con el mismo fichero.
- **Cada fila sale con su fuente abierta y comprobada por la rutina.** Desde el 01/12/2026 no espera a la revisión de Iker: el correo queda programado y Iker puede pararlo hasta el martes a las 09:05. Los ficheros de la semana se escriben **siempre**, también la semana del Radar, porque son la base del Radar del mes.
- **El asunto lleva A/B** (§5, desde el 3/12). `validar-email.py` no se le pasa al HTML; las dos líneas de entrada siguen las reglas de forma de la casa.
- **Se mide** cada lunes, con el aviso anterior ya a 6 días (`contenido/rutinas/newsletter.md`, paso 0): personas que pulsan sobre entregados (mínimo 5 %, éxito 8 %), personas por enlace en PostHog, `listado_enviado` y respuestas. Si un correo pasa del 3 % de bajas, se para y se revisa.

#### 🎯 §5S-PERSONAL · «MIS SEÑALES»: CADA UNO RECIBE LAS SUYAS, CON GRUPO DE CONTROL (2026-12-10)

Desde la W50 (15/12/2026), quien tiene filtro recibe solo las inversiones que encajan con lo que vende su empresa (`scripts/personalizar-aviso.py`, diseño en `docs/superpowers/specs/2026-12-10-tu-radar-personalizado-design.md`).
- **La prueba:** el 20 % de la audiencia (grupo `control`, fijo por un hash del correo) recibe siempre el correo general y ninguna invitación a personalizar. Lo único que cambia entre los grupos es el bloque de inversiones y el asunto.
- **Qué se compara:** personas que pulsan algo (Brevo, por grupo), `listado_enviado` y respuestas, por grupo. Con unas 150 personas personalizadas y 40 de control por envío, **un solo aviso no decide nada**: se suman semanas y se lee con `analytics-skills:sequential-monitoring` (cada lunes, sin dar por bueno un resultado que aún puede ser casualidad) y se cierra con `cro-kit:ab-test-verdict`.
- **La forma del bloque** *(sin medir: criterio del equipo, de la revisión de Iker del 10/12)*: «Las señales para {Nombre}, afinadas para {Empresa}». Las 3 primeras con «Por qué encaja» y «Qué podéis ofrecerle», y de la 4.ª en adelante solo el porqué, en corto. Como mucho 6. Cada tarjeta con su fuente y su LinkedIn.
- **El asunto personalizado** (`RADAR_ASUNTO`, p. ej. «5 inversiones de la semana que encajan con Betsaide») es la segunda variable. Se estrena con el bloque, porque los dos son «personalizado» frente a «general»; el A/B de asunto de Brevo sigue dentro de cada grupo.
- **Lo siguiente que se prueba**, uno por aviso y solo cuando el anterior tenga 2 semanas: 3 tarjetas frente a 6; el asunto con la cifra frente al asunto con una empresa concreta; la caja de acción arriba frente a abajo.
- **Lo prepara y lo programa la rutina `contenido-newsletter-auto` (lunes)** (decisión de Iker del 01/12/2026; antes lo programaba él). Solo programa si pasan sus comprobaciones: al menos 5 inversiones con fuente, enlaces en 200, auditor en verde y ningún otro correo esa semana. Si no, lo deja en borrador sin fecha y avisa. Nunca envía al momento. Los pasos están en `contenido/rutinas/newsletter.md`, que manda sobre esta sección en lo operativo.

**👀 LA PREVIEW ES EL CORREO DE VERDAD (2026-11-23).** Todo correo, sea de Kaixito o del Radar, se sube a la página Newsletter con su HTML exacto (el que genera `montar-correo-brevo.py`, `montar-radar-correo.py` o `montar-aviso-semanal.py`, con el pie), y la página lo pinta tal cual, en móvil y en escritorio. Se aprueba lo que se va a enviar, no un texto plano.

**📝 PLANIFICAR ES REDACTAR (2026-11-23).** Un correo entra en el calendario de la página Newsletter ya escrito y validado, como `borrador`, nunca como `idea`. Así se aprueba el correo y no una idea, y se ve pronto si el plan aguanta.
- **Si depende de algo que aún no existe** (un recurso, la edición del Radar, un dato), se escribe igual con lo que hay. Lo que falta se dice en el porqué del correo y el texto no lleva ninguna cifra sin fuente. Al llegar lo que falta se vuelve a pasar el validador.
- **Los borradores de un plan se escriben en orden y se cruzan entre sí**: ninjas, micro-aperturas, unidades de tiempo y GIF no se repiten dentro del plan, aunque `validar-email.py` solo conozca los ya programados.

**📬 UN CORREO POR PERSONA Y SEMANA, TAMBIÉN CON DOS AUDIENCIAS (2026-11-23).** Cuando dos audiencias tienen algo la misma semana (la newsletter y el Radar mensual), sale **una sola campaña a las dos listas** y Brevo no repite el contacto. Si tienen que ser dos campañas distintas, la segunda excluye la lista de la primera. Nadie recibe dos correos de la casa en la misma semana, salvo una prueba declarada (cadencia, arriba).

**⭐ DÍA DE LA SEMANA Y HORA — medido el 2026-08-10 sobre las fechas reales de envío de 480 correos (los nombres de fichero del corpus llevan fecha y hora).**

> ⚠️ **LAS DOS HORAS DE ESTA TABLA ESTÁN SIN VERIFICAR Y PUEDEN ESTAR CORRIDAS.** Salen del nombre de fichero, que hereda el encabezado `Date`, y **ese encabezado viene en la zona del servidor de envío, no en hora española** — el fallo que `§8g` destapó en las tres ventanas de agosto. **Los días de la semana de esta tabla SÍ valen** (un desfase de horas casi nunca cambia el día). **Las horas, no**: hay que volver a medirlas convirtiendo la zona antes de citarlas.


| | Timepack (353, 490 días) | Hugo López (127, 402 días) |
|---|---|---|
| Frecuencia | **5,0 correos/semana** | 2,2 correos/semana |
| Lunes | **20,1%** | 23,6% |
| Martes | 19,8% | **26,0%** |
| Miércoles | **20,1%** | 13,4% |
| Jueves | 19,8% | 16,5% |
| Viernes | 19,8% | 11,8% |
| Sábado + domingo | **0,3%** (1 de 353) | 8,6% |
| Hora (española) | **06:30-07:30** ⚠️ | 08:00-11:00 ⚠️ |
| Dos correos el mismo día | 1 de 352 (0%) | 3 de 122 (2%) |

- **⛔ EL LUNES NO SE EVITA EN EMAIL. Es el error de trasladar la intuición de LinkedIn.** Timepack reparte los cinco laborables **exactamente por igual** (19,8-20,1%, una diferencia de 1 correo en 490 días), y Hugo López **concentra en lunes y martes** (49,6% de sus envíos). En LinkedIn el lunes se evita; en la bandeja de entrada no hay ningún dato que lo respalde.
- **Fin de semana: no.** Timepack, con 5 envíos semanales durante 16 meses, mandó **un solo correo en domingo y ninguno en sábado**. Coincide con el criterio del compañero de marketing: se vende a empresas y las empresas trabajan de lunes a viernes.
- **Nunca dos correos el mismo día.** Prácticamente cero en los dos corpus, aunque uno mande 5 por semana.
- ⛔ **Y OJO CON DISFRAZAR UNA RESTRICCIÓN DE EXPERIMENTO.** Cuando una tanda sale a una hora rara porque es cuando se pudo, eso es una restricción operativa, no una prueba. Apuntarla como "hemos probado las 10:01" contamina el historial con conclusiones que nadie puede sostener. **Se anota la hora y se anota el porqué.**
- **⛔ NO SE TESTAN LOS DÍAS: la tabla de arriba ya los ha respondido.** Los cinco laborables rinden igual, así que el día de una tanda se elige por criterio OPERATIVO (acabar antes, no caer en viernes), nunca para medir. Y las tandas de un mismo correo **no son comparables entre sí** aunque caigan en días distintos: cambian las personas, el tamaño y la temperatura del dominio.
- **⭐ HORA DE LA CASA: 09:01, fijada el 2026-08-10.** Todos los envíos a esa hora hasta que el test de hora diga otra cosa.
  - **El minuto impar es deliberado (el compañero de marketing):** la mayoría de la gente programa a la hora en punto. Saliendo a las 09:01 llegas DESPUÉS de esa oleada, y en una bandeja ordenada por lo más reciente eso te pone encima de todos ellos. Cuesta cero y la lógica se sostiene; no está medido, pero no hay nada que perder.
  - **⚠️ El porqué original ("los corpus mandan antes de las 08:00") SE CAYÓ con el corpus de 13 remitentes (§8d).**
    - 🔴 **Y el rango que se puso en su lugar TAMBIÉN era falso** ("de las 06:00 a las 23:29"): esas horas estaban sin convertir la zona horaria del encabezado. **En hora española el corpus va de las 08:00 a las 21:30, y los tres remitentes españoles de texto puro mandan entre las 15:00 y las 16:03** (`§8g`). Las 09:01 siguen igual —la constancia manda y su lector no es el nuestro— pero **el test de hora pendiente cambia de contendiente: `09:01 contra 15:01`, no `07:01 contra 09:01`.** Las 09:01 se mantienen igualmente, ahora por otra razón: es la hora más cercana a nuestro único dato real (09:23 → 46,8%) y **lo que de verdad importa es no moverla nunca**.
  - ⛔ **No se traslada la hora de LinkedIn.** En LinkedIn las 12:00 funcionan porque se mira en un descanso; el correo se abre como tarea al empezar la jornada. Son comportamientos distintos.
  - **⭐ EL PRINCIPIO, en palabras del compañero de marketing (2026-08-10): "siempre hay que adelantarse a la hora pico".** Es la formulación correcta del mecanismo, y aplica igual a posts y a correos. Lo que cambia es DÓNDE está el pico:
    - **LinkedIn: pico a las 12:00** (se mira en un descanso) → se publica antes.
    - **Email: pico al llegar a la oficina, 08:00-09:00** (se abre como primera tarea) → se manda antes, sobre las 07:00. Es lo que hace Timepack con 490 días de constancia.
    - ⛔ **Trasladar las 12:00 de LinkedIn al correo es llegar dos picos tarde.** Toda hora a partir de las 10:00 cae ya en mitad de la jornada.
  - **La hora SÍ merece un test, pero uno de verdad:** mismo correo, mismo día, la lista partida en dos mitades equivalentes, **07:01 contra 09:01**. Nunca cambiando la hora entre tandas: cambian las personas, el tamaño y la temperatura del dominio a la vez, y el resultado no dice nada.

**El reparto que no quema la lista (medido en el corpus): ~40% valor puro sin ningún enlace · ~45% valor + siembra suave (P.S. o teaser) · ~15% venta directa concentrada en ventanas cortas.** El 47% de los correos de Timepack no lleva NI UN enlace en el cuerpo. La newsletter que agenda demos no es la que pide la demo cada día: es la que hace imposible no abrir el siguiente email, y pide la demo pocas veces con toda la confianza acumulada.

| Pilar | % | Qué es | Remitente | CTA |
|---|---|---|---|---|
| **1 · DOLOR** (el dolor de encontrarlos) | ~40% | El director comercial que no sabe a quién llamar. La lista comprada que no vale. La feria de 200 tarjetas y cero pedidos. El comercial que se pasa media semana buscando en vez de vendiendo | Iker | Suave, y fuerte 1 de cada 3 |
| **2 · HISTORIA** (con lección) | ~25% | El molde RunnerPro: una historia (propia o inventada, §7) que aterriza en el dolor y cierra con la frase-puente. Puede colgarse del calendario (agosto, vuelta de vacaciones, cierre de trimestre) | Cualquiera | Suave |
| **3 · MITO** (rompe una creencia del sector) | ~20% | El molde Isra Bravo: *"lo que te han contado sobre X está mal"*. Ej: "más leads no era tu problema", "el CRM no te va a decir a quién llamar" | El primer jefe o el segundo jefe | Suave |
| **4 · BASTIDORES** (por dentro y novedades) | ~15% | Cómo funciona algo por debajo, aterrizado en ventas · lo que hemos roto esta semana | El tercer jefe · Kaixito | Relación |

**🆕 Y HAY CUATRO PILARES CANDIDATOS MÁS, sacados del corpus el 2026-09-14 y con su runbook en `§8g`:**
**5 · el CALENDARIO** (la fecha pone el dolor y la urgencia, y es el mecanismo más usado del corpus) · **6 · la OBJECIÓN entera** (una objeción del informe de demos, en sus palabras, rebatida sin vender: es el pilar con más munición y cero invención) · **7 · la CICATRIZ propia con número pequeño** (el único donde podemos poner una cifra nuestra sin `[PENDIENTE]`, porque las de fracaso sí están medidas) · **8 · las FASCINACIONES** (la lista de bullets de curiosidad: el correo que sostiene la cadencia cuando no hay nada que contar).
**🆕 Y un 9º, del 2026-09-21 (`§8h`): 9 · la RECETA REGALADA** (el método entero para hacerlo a mano, y lo que se vende es aplicarlo a su caso; el puente nunca promete automatismo).

**🏷️ LOS NOMBRES DE LOS PILARES: UNA PALABRA, Y PUNCHY (2026-09-22).** Igual que en posts decimos `meme`, `mapa` o `peloteo`, cada pilar de correo se nombra con **una sola palabra** (dos como mucho). Es el nombre que va en el historial, en el `name` de la campaña de Brevo y en la conversación. La descripción larga se queda solo en la sección del pilar.

| nº | nombre | en una línea |
|---|---|---|
| 1 | **DOLOR** | hacer consciente el dolor de encontrarlos |
| 2 | **HISTORIA** | escena → giro → lección → enlace |
| 3 | **MITO** | lo que te han contado sobre X está mal |
| 4 | **BASTIDORES** | por dentro y novedades, casi siempre Kaixito |
| 5 | **CALENDARIO** | una fecha del año laboral pone el dolor y la urgencia |
| 6 | **OBJECIÓN** | una objeción real de las demos, se le da la razón y se le da la vuelta |
| 7 | **CICATRIZ** | un fracaso propio con número pequeño |
| 8 | **ANZUELOS** | lista de 8-10 frases de curiosidad hacia un solo enlace |
| 9 | **RECETA** | el método entero a mano; se vende aplicarlo a su caso |
⚠️ **Los cinco son n=0 y NO entran en el reparto de arriba hasta que se prueben.** El orden recomendado y el porqué de no lanzarlos a la vez, en `§8g`.

**📍 Estado a 2026-10-13:** estrenados HISTORIA (2, 3) · BASTIDORES/novedades (4) · OBJECIÓN (5) · CALENDARIO (6) · MITO (7, Kaixito, 06/10). **RECETA en borrador** (correo 8, estreno del tercer jefe, para el 14/10, ninja al webinar). 🔄 **19/10: DOLOR se estrena en el correo 9** (Kaixito, el sueño de buscar empresa a empresa, ninja al webinar). Sin estrenar: CICATRIZ. 🔄 **26/10: ANZUELOS se estrena en el correo 10** (Kaixito, víspera del webinar: las 3 preguntas que contesta la sesión, como el guion que cotillea la mascota). Lo que dicen los 7 correos cruzados (clics por pilar, asunto pregunta contra afirmación, Kaixito contra founders, las bajas de la cohorte del evento) está en `historial-newsletter`, 05/10.

**⭐ LA PROMESA CENTRAL, Y ES UNA SOLA (confirmada por el compañero de marketing con feedback de clientes, 2026-08-10):**
> **Encontrar las empresas que de verdad te pueden comprar, y la persona exacta con la que hablar dentro.**

No son las señales. No es el momento. **Es la identificación.** Los clientes industriales compran eso porque encontrar a quién venderle es su cuello de botella real (coincide con `aboutme` y con el diferenciador que corrigió Iker).

⛔ **Corolario, y es el modelo de Isra Bravo: un solo producto, ángulos infinitos.** Los cuatro pilares no son cuatro promesas: son **cuatro caminos a la misma puerta**. Isra vende el mismo libro los 7 días entrando por un capítulo distinto; nosotros vendemos la misma identificación entrando por un dolor distinto. **Nunca inventar un segundo mensaje central para "variar".**

- **Mini-campañas de 3 emails** sobre el mismo ángulo para empujar demos: (1) problema + insight + CTA demo · (2) caso/ejemplo + CTA suave · (3) diagnóstico directo + P.S. bajando fricción. Separados varios días, cada uno con ángulo nuevo, jamás el mismo mensaje repetido. Si no responde → vuelve al nurture normal.
- **Echo marketing:** los emails se escriben con las palabras del comprador, no las nuestras. Frases reales de llamadas, objeciones frecuentes ("ya hacemos LinkedIn", "la IA no me da confianza", "no es prioridad") y preguntas de demos se convierten en asuntos y cuerpos. Pídele a Iker el porqué real de cada demo agendada: ese dolor es el próximo email.

#### ⭐⭐ 5-ECO · EL ECHO MARKETING YA TIENE FUENTE, Y ES LA MISMA QUE LA DEL SPAM NINJA (2026-08-24)

> **Esto cierra el hueco que estaba abierto en `§10`** (*"cuando llegue el export del feedback de producto, pasa a ser LA fuente del echo marketing"*). Ya ha llegado: `Documentos/Mario/LINKEDIN GROWTH/FEEDBACK CLIENTES 24 AGO.html` · **258 citas literales, 63 empresas, 87 reuniones, 1 jul - 20 ago 2026**.

**⛔ NO SE COPIA AQUÍ. El inventario canónico vive en `global §4.4b-MUNICIÓN` y en `aboutme §1b`, y se lee de ahí.** Dos copias del mismo banco de dolores se desincronizan en tres semanas, y entonces el correo y el post empiezan a vender cosas distintas. **Lo que sí es de este fichero es qué cambia al pasar de un post a un email:**

1. **La promesa central no se toca: sigue siendo la identificación** (`§5`, "un solo producto, ángulos infinitos"). El informe la refuerza — la señal es ahora objeción en **12 empresas (9 del ICP)**, la más repetida de todo el documento. **Un email que abra con la señal está abriendo con el argumento del segundo tiempo** (`global §4.4b-ORDEN`).
2. **Los vetos son los MISMOS y en email pesan más, no menos.** Prometer que lo escribe la IA es objeción en 5 empresas (*"vimos tantos de estos mensajes que directamente los ignoramos"*, Innobide), y aquí el lector lo está leyendo **dentro de la bandeja donde recibe esos mensajes**. Prometer volumen es la queja literal contra Waalaxy y Apollo, también 5 empresas.
3. **Lo que el email SÍ puede hacer y el post no: una historia entera.** `§7` permite historias inventadas si el dolor es real; **el dolor real ahora tiene 77 empresas detrás y nombre de tema** (informe del 14/09). El dolor nº1 (**21 empresas, 15 del ICP**) *"eliminar un tiempo de trabajo en prospección y dedicarlo a contactar"* es un pilar 1 de manual; el nuevo del 19/08 (*"no te da el interlocutor en la empresa, lo que te da es ese posible listado de empresas"*) es un pilar 3 de manual, porque rompe la creencia de "ya tengo una base de datos". ⚠️ **Ese segundo sigue en 2 empresas el 14/09 y tiene una cita ICP en contra** (`aboutme §1b`): se usa — es el dolor de nuestro mejor CTR — pero **no se presenta como lo que dice el mercado**.
4. **Y hay un tema que es de email y de nadie más: Sales Navigator** (**7 empresas el 14/09**, eran 5; *"la licencia… realmente no le sacamos demasiado fruto"*). En un post no se puede nombrar la marca (`global §4.4b-MUNICIÓN`: nombrar a LinkedIn dentro de LinkedIn); **en la bandeja de entrada no hay ese problema**. ⭐ **Y el 14/09 este ángulo deja de ser flojo: entra Sener, que es ICP A** (`global §4.4b-LICENCIA`, desglose actualizado). ⚠️ Sigue habiendo **una cita de Fagor (también ICP A) en contra**, y **el ángulo bueno no es el precio**: es que la licencia no te da el nombre de dentro.

**⚠️ Y la regla de entrada es la misma que en el ninja:** un dolor entra en un email cuando el informe lo respalda con **3 empresas o más**. Con 1 o 2 es hipótesis, se prueba en un correo y se anota el resultado en `historial-newsletter.md`.

### ⛔⛔ 5-NINJA · EL SPAM NINJA EN EL CORREO: BLOQUE DE DOS, Y CUELGA DEL ASUNTO (2026-08-26) — CANÓNICO EN EMAIL

> **Iker, viendo el correo 2 con el enlace en una línea suelta:** *"has puesto el enlace en una línea individual separada, entonces yo creo que en cuanto lo vea una persona que lo reciba detectará que le estamos intentando vender algo, entonces no lo pulsará, generará rechazo y fricción. Es mejor que copies e inyectes en tu receta el bloque de dos de las publicaciones. Solo que en este caso de correos la primera línea del bloque, en vez de seguir la broma del gancho de la publicación, aquí seguirá la broma o el verbo punchy del ASUNTO del correo, que es el equivalente"*.

**🔴 EL FALLO QUE LO MOTIVA ES MÍO Y ES DE LIBRO:** subí el enlace desde la PPD hasta el cuerpo (bien) y lo dejé **en una línea suelta con un blanco encima**, que es exactamente lo que `global §4.4b-FORMA` lleva desde el 12/08 marcando como ❌ MAL. **La forma del ninja no es de un pilar ni de un canal: es global.** La tenía leída y la rompí al cambiar de canal. **Y la transición también es global** (`global §4.4b-TRANSICION`, 20/10): el párrafo de antes del bloque ya nombra el dolor con la palabra que recoge el enlace, para que el bloque no llegue como otro correo pegado.

#### La forma, calcada de `global §4.4b-FORMA` sin tocar una coma
```
[la BROMA o el VERBO PUNCHY DEL ASUNTO, girado contra el dolor]
[UNA oración: quién lo resuelve] + ":" + enlace     ← más corta que la de arriba
```
- **Las DOS líneas pegadas**, un solo salto entre ellas, **sin blanco en medio**.
- **Tope de 55 caracteres cada una, sin contar la URL.** Pasando de ahí la línea se parte en el móvil y el bloque de dos se lee como cuatro, que es justo lo que el bloque existe para evitar.
- **La de abajo es la más corta** (escalera invertida). Es la excepción a la escalera del cuerpo, y encima es lo que hace el corpus de newsletters entero (`§8d`).
- **La línea del enlace es UNA sola oración acabada en `:` con el enlace pegado detrás.** Ni dos oraciones, ni el enlace despegado.
- **Nunca la última línea:** detrás van la firma y las postdatas.

**El dato que lo sostiene** (auditoría de clics reales de las 3 cuentas, 12/08): bloque de dos pegadas **0,205% de CTR mediano** contra **0,069%** de la línea suelta. Y el par sin ruido posible, dos memes casi idénticos en alcance: el del 29/07 con bloque de dos hizo **142 clics** en 93.744 impresiones; el del 06/08 con línea suelta hizo **4 clics** en 95.913. **35 veces menos.**

#### ⭐ LO ÚNICO QUE CAMBIA EN CORREO: **EL ASUNTO OCUPA EL SITIO DEL GANCHO**
En LinkedIn la primera línea del bloque cuelga de la broma del gancho, y su **palabra tiene que aparecer literal** dentro del ninja (`§4.4b-FORMA`, fallo duro). **En el correo el gancho ES el asunto**, así que la palabra que se repite sale de ahí.
- Asunto `me traje 200 tarjetas y no llamé a ninguna` → objeto punchy **`tarjetas`**, verbo punchy **`traje`**.
- Ninja: `200 tarjetas te las trae cualquier feria. Ordenadas no.` → la palabra está, y el chiste se gira: **lo que la feria sí te da contra lo que no**.
- **Si el asunto no tiene broma, se sigue lo más punchy: su OBJETO y su VERBO** (`§4.4b`, la subsección del ninja sin broma). Media parrilla de correos no va a tener chiste.
- **Y repetir la palabra es el SUELO, no el techo.** Encima hay que girar la broma contra el dolor, normalmente en la forma *"eso lo hace cualquiera, lo otro no"*. Citar la palabra sin girar nada es peor que no citarla.

#### ⛔ LO QUE **NO** SE TRAE DE LINKEDIN, y se dice para no arrastrarlo por inercia
| regla de LinkedIn | ¿vale en correo? |
|---|---|
| **El enlace cae antes del carácter 650** (`§4.4b-CLICS`) | ⚠️ **El número no, pero el PRINCIPIO sí.** Ver `§5-NINJA-POSICION` justo debajo: aquí ponía que el enlace va al final del cuerpo y **nuestro propio dato lo desmintió** |
| **Dos puertas (agendar + correo)** (`§4.4e`) | ❌ **NO, jamás.** Pedirle a un suscriptor que se suscriba al correo que está leyendo no tiene sentido. **Una puerta y es `/agendar/`** |
| **UTM en el enlace** (`§4.4b-UTM`) | ❌ **No se escribe a mano.** Brevo los inyecta él en el envío. La URL del cuerpo va limpia, y lo que hay que vigilar es el `utm_campaign` de la campaña (`§9b` punto 12) |
| **No nombrar a Neety** (`§4.4b` regla 2) | ✅ **SÍ, y no por el mismo motivo.** En LinkedIn es porque nombrar la marca lo delata como publicidad ante el clasificador. En el correo no hay clasificador de alcance, pero **el bloque sigue leyendo mejor en plural sin marca**, y la firma de abajo ya dice quiénes somos |
| **Lista de frases quemadas** | ✅ **SÍ, con las mismas frases de LinkedIn dentro** y su propia lista en `validar-email.py`. El dolor no cambia y la frase sí. **Caduca a los 21 días (3 correos) y no distingue remitente**: los cuatro escriben a la misma lista de suscriptores (`global §2.0b-VENTANA`) |

#### 🔴🔴 5-NINJA-POSICION · EL ENLACE NO VA AL FINAL DEL CUERPO. NUESTRO DATO GANA AL CORPUS (2026-08-27)

> 🔴 **AQUÍ PONÍA QUE EL ENLACE VA AL FINAL DEL CUERPO, Y ERA UN ERROR MÍO DE JERARQUÍA DE FUENTES.**
> Me apoyé en que *"el 100% del corpus lo pone al final"* (Timepack, RunnerPro) para defender la
> posición… teniendo delante nuestro propio dato, que dice lo contrario.

**EL DATO NUESTRO, y es demoledor: 0 CLICS DE 336 ENTREGADOS** en las 4 primeras tandas de Kaixito 01,
con aperturas del 20-37%. El equipo: *"están teniendo muchísimas aperturas, pero nadie pulsa el enlace.
¿Por qué? Porque está al final del todo… no tiene sentido currarnos tan buenos correos para eso"*.

**POR QUÉ EL CORPUS NO APLICA, que es la parte que me salté:** Timepack y RunnerPro son
**infoproducto B2C con lista caliente y correo diario**. Su lector abre 5 correos por semana del mismo
remitente y llega al final porque ya tiene el hábito. **Nuestro lector es un director comercial de 55
años que recibe un correo nuestro cada 15 días.** No hay hábito que le lleve hasta abajo.

**Y ESTO ES LITERALMENTE LA JERARQUÍA DE FUENTES DE LA CASA** (`CLAUDE.md`, `outliers-database §4`):
**el histórico real de nuestras cuentas manda sobre el corpus prestado.** Tenía las dos fuentes y elegí
la de fuera.

**LA REGLA NUEVA:**
- **El ninja va donde la historia toca fondo**, no en el cierre. En el correo 2 eso es justo después de
  que las tarjetas acaben en el cajón: el lector siente el problema y ahí encuentra la salida.
- **Nunca pegado a la firma.** el equipo: *"a nivel psicológico me genera rechazo tenerlo tan cerca de la
  firma"*. Detrás del ninja tiene que quedar **cuerpo de verdad**, no solo firma y postdatas.
- **Referencia medida del correo 2:** el enlace pasó del **carácter 625 al 442**, con **5 bloques**
  por detrás. El cuerpo entero son ~900 caracteres.
- **⛔ Lo que NO cambia:** la forma del bloque de dos (`§5-NINJA`), el tope de 55, la escalera
  invertida y la palabra del asunto dentro. Se mueve el SITIO, no el molde.

**📏 QUÉ MEDIR, porque esto es una hipótesis con dato en contra del corpus, no una certeza:** los clics
del correo 2 (2026-09-02) contra los **0 de 336** del correo 0. Cualquier número mayor que cero
confirma la dirección; si vuelve a salir 0, el problema no era la posición y hay que buscarlo en el
cuerpo.

#### 💣 QUÉ PUEDE PROMETER EL NINJA DEL CORREO, Y NO ES OPINABLE (2026-08-26)
> **El equipo:** *"también tienes que copiar de la skill de LinkedIn que ahora tenemos nuevo feedback de los clientes, para mejorar también el spam ninja de los correos sabiendo cómo solucionar mejor su punto de dolor y cuál es"*.

**⛔ EL INVENTARIO NO SE COPIA AQUÍ. Vive en `global §4.4b-MUNICIÓN` y en `aboutme §1b`, y se lee de ahí** (🔄 **desde el 16/10 manda el informe del 15/10: 792 citas, 131 empresas, 201 reuniones**, tamaños en `global §4.4b-MUNICIÓN-1510`; antes, el del 14/09 con 359 citas). Dos copias del mismo banco de dolores se desincronizan en tres semanas y entonces el post y el correo empiezan a vender cosas distintas. **Lo que sí es de aquí es qué pesa distinto en la bandeja de entrada:**

1. **Los vetos pesan MÁS en correo, no menos.** Prometer que lo escribe la IA es objeción en **5 empresas** (*"vimos tantos de estos mensajes que directamente los ignoramos"*, Innobide), y aquí el lector lo está leyendo **dentro de la misma bandeja donde recibe esos mensajes**. Prometer volumen es la queja literal contra Waalaxy y Apollo, otras 5.
2. **La SEÑAL sigue sin poder abrir.** Es la objeción nº1 del informe (**12 empresas, 9 del ICP** · 🔄 **19 y 15 el 15/10**) y `§4.4b-ORDEN` no cambia por ser correo: **la identificación abre, la señal cierra**.
3. **La unidad de medida es MUCHO TIEMPO, y la palabra rota** (🔄 02/11, `global §4.4b-UNIDAD`: `meses` había salido en los correos 7, 8 y 10; no se repite en los 3 correos anteriores y nunca baja a semanas u horas). Viene de la palabra que usan ellos (*"puede ser un trabajo de meses"*, Composites Martiartu). Un ninja que dice "en 5 minutos" está comprando la promesa de la herramienta que ya han dejado de usar.
4. **Y hay un dolor que en correo cotiza más alto que en un post: el interlocutor.** *"No te da el interlocutor en la empresa, lo que te da es ese posible listado de empresas"* (Gaitek, 19/08). En un post la palabra `nombre` compite con el chiste; **en dos líneas de correo cabe entera y es lo que más nos separa de una base de datos**. 🔄 **El 15/10 ya es patrón: 16 empresas, 15 del ICP** (*"sabemos quién es Exxon, pero nos falta el jefe de compras y el jefe de ingeniería"*, Lointek). Y 13 empresas, las 13 del ICP, nos comparan con una base de datos de empresas: en correo es el contraste más limpio. ⚠️ Siguen dos citas ICP en contra (`global §4.4b-MUNICIÓN-1510`): no se escribe como si le pasara a todo el mundo.
5. ~~Pagar por buscar lo que no vale~~ ⛔ **RETIRADO EL 16/10.** El informe del 15/10 lo mete en *"el consumo de créditos inquieta"* (14 empresas): es miedo a gastar **nuestros** créditos, una objeción a nuestro precio, y los créditos no salen en público (`global §4.4b-NO-EXCEL`). En un asunto le recuerda al lector lo que cobramos.
5. **La regla de entrada es la misma:** un dolor entra en el ninja cuando el informe lo respalda con **3 empresas o más**. Con 1 o 2 es hipótesis: se prueba en un correo y se anota en `historial-newsletter.md`.
6. 🆕 **La cadena de 4 eslabones (2026-09-18, `global §4.4b-CADENA`) le da al correo lo que al post le cuesta: la ROTACIÓN.** Cada tanda de 2 semanas puede dedicar un correo a un eslabón (empresas · persona · cuándo · proceso) sin repetir dolor, y el asunto nombra el eslabón roto. **Pesos:** el 4 (buscar contra llamar) tiene 16 de los 22 clientes y va por defecto; el 2 (la persona) es el que más nos separa de una base de datos; el 1 (encontrar empresas) solo en correos de exportación o país nuevo, porque 62 de 71 cuentas sacan la lista fácil; el 3 (llegar tarde) se dice como PÉRDIDA y sin la palabra `señal`, y es hipótesis.

7. 🆕 **"Eso me lo hace ChatGPT" pesa el doble en la bandeja** (17 empresas, 13 ICP, el competidor nº1 del informe del 15/10). El lector recibe correos escritos con IA a diario (13 empresas dicen que el mensaje automático se nota y se ignora). ⛔ Ni `con IA` en el bloque de dos ni en el asunto. Lo que sí: lo que el chat no da (*"esos son los que ya conocemos"*, Riza; la persona de dentro).
8. 🆕 **Lo que el informe del 15/10 le pide a la NEWSLETTER y no al post:**
   - **"No es el momento"** (13 empresas, las 13 del ICP: fábricas a tope, el CRM primero, una reestructuración, *"no tengo tanta hambre"*). Es justo el lector que la newsletter mantiene caliente sin pedirle nada. Para él, el bloque de dos va a la sesión gratis o al recurso, no a pedir una demo, y el cuerpo nunca le reprocha no estar buscando (`CLAUDE.md`: al que compra no se le juzga).
   - **"¿Qué consiguen otros?"** (12 empresas piden pruebas de retorno). Un correo de caso real cotiza alto, pero solo con cifras reales y un cliente que haya dado permiso (`§7`; hoy, Arania y su `hasta el 45%`).
   - **El equipo de un comercial** (*"yo soy el único comercial dentro de la empresa"*, Bianditz). Escena para el pilar historia por correo (`§5-HISTORIA`), sin nombre de empresa ni de persona: las citas del informe son de reuniones privadas.

**El test de los 5 segundos, idéntico al de los posts:** tapa el correo entero y lee solo las dos líneas. **Si valdrían pegadas a cualquier otro correo nuestro, están mal**, aunque lleven la palabra del asunto dentro.

**Mecanizado en `validar-email.py`** con 7 checks nuevos: dos líneas pegadas · las dos ≤55 sin la URL · escalera invertida · una oración + `:` + enlace pegado · **repite una palabra del ASUNTO** (raíz de 5 letras, sin tildes) · sin frases quemadas · el enlace no es la última línea. **Probado contra la versión mala del correo 2**, que cae con 3 fallos.

### ⭐⭐ 5-HISTORIA · EL PILAR HISTORIA PERSONAL, TRASLADADO DE LINKEDIN AL CORREO (2026-08-26) — PRIMERA VERSIÓN, SIN VALIDAR

> **Iker, pidiéndolo:** *"no tenemos aún pilares de contenido para correos definidos… el que quiero medio copiar, porque realmente la idea la saqué de los correos y la apliqué a LinkedIn, es el pilar historia personal, que ahora ya tenemos nuevo feedback de los clientes y su punto de dolor real. Trasladarlo igual a los correos. Y el gancho de las publicaciones de LinkedIn se puede más o menos transferir a los correos al asunto"*.

**🔴 LO PRIMERO, PORQUE ES LO QUE MÁS FÁCIL SE OLVIDA: esto es n=0.** Se escribe el 26/08 y no ha salido ni un correo con él. **Son hipótesis con nombre, no receta** (`working-preferences §0c`) hasta que haya aperturas y clics propios.

**Y el bucle se cierra:** el pilar historia de LinkedIn nació de leer newsletters. Volver a traerlo al correo no es copiar, es devolverlo a su casa **con lo que hemos aprendido de él en 5 posts medidos**.

#### Por qué este pilar y no otro, en datos
- En LinkedIn historia es **el pilar que peor alcanza y mejor convierte**: 0,41% de CTR a la web contra el 0,022% del meme de más alcance del mes (`post-workflow §4.6-MEDIDO`). **El correo no necesita alcance** (la lista ya está), así que se queda solo con la mitad buena.
- **Es el pilar más barato de producir:** sin verificar empresas, sin CSV, sin menciones (`post-workflow §4.6-INVENTAR`). Es lo que permite sostener una cadencia semanal.
- **Y el corpus lo respalda desde fuera:** en Timepack **el 55-60% de los correos SON una historia** y ocupa el 60-70% del cuerpo (`§8`). RunnerPro, el caso más parecido al nuestro, mandó **3 historias en 8 días** en el ZIP del 26/08 (`§8f`).

#### LO QUE SE TRAE INTACTO DE `post-workflow §4.6`
1. **1ª persona del singular.** Es el default del pilar y los 4 mejores ganchos de la casa van así (`brand-voice`, la tabla de la persona del gancho).
2. **Se cuenta en PRETÉRITO.** Escena que ya pasó, no situación que se repite. La mezcla correcta: **imperfecto para la costumbre, pretérito para los hechos** (`§4.6-NOSTALGIA`).
3. **El arco:** escena → momento → desenlace → reframe (antes vs ahora) → **lección corta y universal**.
4. **La escena se puede inventar. El DOLOR, nunca** (`§4.6-INVENTAR`), y en email esa excepción ya existía desde el 27/07 (`§7`). El dolor sale de `global §4.4b-MUNICIÓN`, y la entrega dice **de qué dolor del informe sale**.
5. **El VEHÍCULO rota** y comparte lista con LinkedIn (`§4.6-VEHICULO`), porque media lista viene de ahí. No se repite en los 3 correos siguientes; después vuelve a estar libre (`global §2.0b-VENTANA`). **Usados:** el instituto y la infancia (×4), la primera venta de crío, el Excel del cliente en reunión, **la feria (correo 2, 31/08)**, **la centralita (correo 3, 07/09)**.
6. **Una sola puerta, y es `/agendar/`** (`§4.6-CORREO`). El bloque de correo no entra: en un correo sería pedirle al lector que se suscriba a lo que ya está leyendo.
7. **La línea que sitúa la escena dice QUIÉN y DÓNDE**, y no etiqueta al otro con una etiqueta que aún no le tocaba (`§4.6` 1b).

#### LO QUE CAMBIA AL PASAR AL CORREO, y son seis cosas
| | LinkedIn | Email |
|---|---|---|
| **El gancho** | primera línea, ≤210 car, 1 oración, emoji personal al final | **es el ASUNTO**: ≤62 car, 6-9 palabras, minúsculas, **cero emoji** (`§2`) |
| **La línea 2** | sitúa la escena | va **detrás de la micro-apertura** (ver abajo), así que sitúa en la línea 3 |
| **La foto** | selfie con el móvil en la mano, la firma visual del pilar | **no hay**. El correo va en texto plano, así que **toda la cercanía la carga el texto** |
| **El cierre** | lección + spam ninja de 2 líneas | lección + **frase de estado + enlace** (`§8d`) + **PD y PPD** |
| **La métrica** | conversación y clics, nunca impresiones | **clics al enlace y respuestas, nunca aperturas** |
| **El emoji** | uno personal cerrando el gancho | ninguno, ni en asunto ni en cuerpo |

#### ⭐ LA MICRO-APERTURA DE IKER: **`Te cuento.`**
El corpus español entero abre con una orden de 1-3 palabras, con punto y línea en blanco detrás (`§8d` punto 1), y **cada remitente tiene la suya y no la mueve**: Isra `Mira.`, RunnerPro `Escúchame.` / `Oye.`, Hugo `Atiende.`.
- **La nuestra no puede ser la suya** (`working-preferences §1e-COPIA`: se roba el mecanismo, no las palabras). **`Te cuento.` es la de Iker**, y encaja con el pilar mejor que ninguna de las de arriba porque **anuncia literalmente que viene una historia**.
- Va **fija en todos sus correos**. Los otros 3 remitentes necesitan la suya cuando les toque. `[PENDIENTE · decisión de marca]`
- **⭐ CORREGIDO EL 2026-09-14 (`§8g`): no es UNA fija, es un REPERTORIO corto.** RunnerPro, que es el molde de donde salió esto, rota **seis** en 11 correos: `Escúchame.` · `Escúchame bien.` · `Oye.` · `Oye, una cosa.` · `Domingo.` · `Pregunta directa.` · `Septiembre.` Con una sola apertura repetida cada semana, a la cuarta canta a plantilla. **`Te cuento.` se queda de base para Iker, y se le abren 3-4 del mismo registro.** Y hay dos familias que no teníamos y son gratis: **el NOMBRE DEL DÍA o DEL MES** (`Lunes.`, `Septiembre.`) y **el ANUNCIO del formato** (`Pregunta directa.`, `Correo corto.`).

#### ⭐ EL CIERRE ES EL SPAM NINJA, Y TIENE SU PROPIA SECCIÓN
> 🔴 **AQUÍ PONÍA QUE EL ENLACE IBA EN UNA LÍNEA SUELTA CON SU FRASE DE ESTADO DELANTE, Y ERA UN FALLO MÍO** (corregido el 26/08 por Iker). El enlace suelto con un blanco encima se lee como un banner y tiene **0,069% de CTR contra 0,205%** del bloque de dos.

**El cierre de una historia por correo es un spam ninja normal: bloque de DOS líneas pegadas, la primera colgando del ASUNTO. Receta entera en `§5-NINJA`.**
- ⚠️ **30 minutos, nunca 20.** El correo 0 prometía 20 y la página pide 30 (`corpus-correos-enviados`). Si no cabe en las dos líneas, **no se mete a la fuerza**: la página ya lo dice.

#### ⛔⛔ DESDE EL 19/10, LAS POSTDATAS NO PIDEN NADA: VAN DE BROMA (Iker) — MANDA SOBRE LO DE ABAJO
> **El equipo:** *"en los postdatas nunca pondría preguntas o CTAs que confundan… el spam ninja ya es el único CTA que debería haber, y que toda la atención se centre ahí. Los postdatas deberían tener cosas graciosas"*.

**El dato:** en toda la serie **nunca ha contestado nadie a una postdata**. El correo 0 lo pedía (0 de 191), y el correo 8, que lanzaba un reto, tampoco sacó nada. Lo de pedir el reenvío (la PD de referidos de abajo) tampoco tiene ningún resultado medido.
- **Ni preguntas, ni "contesta", ni "reenvíaselo", ni un segundo enlace.** El único CTA del correo es el enlace del ninja, igual que en los posts.
- **La PD es una broma**, mejor de Kaixito y de su mundo (el libro, sus gafas, que es una mascota que vende). ⛔ **LA FORMA DE KAIXITO NO ESTÁ CONFIRMADA (2026-11-02):** no es un búho ni un pájaro, y tampoco se le pone otra forma (un rombo, una pelota, nada con lo que compararlo). Lo único que existe es su imagen fija con ojos, brazos y el libro (`§3b`); los GIF se inventaron después por emociones. Sin género definido. Nada de plumas, alas, picos ni volar. Los gags salen de lo que tiene (el libro, los ojos, los brazos, las gafas del GIF de curiosidad) o de lo que le pasa, nunca de su silueta. **Mecanizado** como fallo en `validar-email.py` (`Forma de Kaixito inventada`). El caso que le gustó a Iker fue una PD que bromeaba con el libro de la mascota. *(sin medir: criterio del equipo)*
- **Una sola PD graciosa vale.** Dos, si las dos hacen gracia. La regla de "PD + PPD" de abajo queda como forma posible, no obligatoria.
- **Mecanizado:** `validar-email.py` falla si una postdata pregunta o pide algo (`?`, contestar, escribir, contar, reenviar, compartir, reservar, pinchar).

#### 🦉 DESDE EL 19/10, LOS CORREOS SALEN SOLO CON KAIXITO (Iker) — de momento
Por tres razones: (1) **así los A/B son limpios**, porque el remitente deja de ser una variable más (el correo 8 cambió cuatro cosas a la vez y no se pudo leer nada); (2) **la mascota es un diferencial** que ninguna marca de ventas tiene y permite un tono más divertido; y (3) **las newsletters del corpus salen con un solo remitente**. Los datos acompañan: el correo 7 (Kaixito) es el de más clics limpios de la serie (8) y el 8 (Asier, receta técnica de 240 palabras) el de menos (1). Los founders vuelven solo si Iker lo decide.
- **Y nada técnico ni largo:** la receta técnica del correo 8 fue el peor correo. Lo mismo sale en los posts del tercer jefe (`aboutme §2-ASIER-MEME`, bloque del 19/10).

#### ⭐ LA PD Y LA PPD SE REPARTEN EL TRABAJO, y ninguna de las dos vende
Es la forma medida de RunnerPro y de Timepack (`§4b`, `§8d`), y resuelve el conflicto con la regla del UNO: **el único CTA es el enlace**, así que las postdatas no pueden pedir otra cosa.
- **PD = motor de referidos.** Pedir el reenvío al director comercial o al equipo. En B2B un reenvío interno es multithreading gratis.
- **PPD = el remate de la historia**, no una oferta. RunnerPro la usa de pregunta de seguimiento; en un correo frío la pregunta compite con el clic, así que **nuestra PPD cierra el bucle de la escena** (*"La feria no era el problema. El problema era el lunes."*). Cuando la lista esté caliente y conteste, se prueba la pregunta.

#### 🎯 CÓMO SE JUZGA UNA HISTORIA POR CORREO
**Nunca por aperturas.** La apertura la decide el asunto; el pilar se juega el cuerpo.
1. **Clics al enlace de agendar** (`linksStats`, no el CTOR del panel, que cuenta el enlace de baja — `historial-newsletter`).
2. **Respuestas.**
3. Reenvíos, si algún día se pueden ver.

**La vara, y es dura:** el correo 0 lleva **0 clics de 336 entregados y 0 respuestas de 191**. Cualquier número mayor que cero es información nueva.

### 5b · Secuencia automática de bienvenida (nuevos leads)
**🔄 26/11/2026 · La bienvenida que se monta es de tres correos, y manda sobre el esquema de 14 días de abajo** (diseño `2026-11-26-newsletter-inversiones-design.md` §4.2). Es una automatización de Brevo que empieza cuando un contacto entra en la lista 15, una sola vez por contacto y para siempre:
- **Día 0:** qué va a recibir y cuándo (las inversiones de cada martes, antes de que salgan en ningún sitio) y, de regalo, el último Excel del Radar.
- **Día 3:** cómo se lee una inversión, con una fila real del Radar, y el mecanismo de «quiero esta». Sin enlace: se invita a responder.
- **Día 7:** una inversión real del Radar, con su mes dicho (la plantilla es fija: una «de esta semana» dejaría de ser verdad a los días), y «desde el martes te llegan todas». Una línea, sin vender, de que esto es lo que Neety hace a diario.
- Los firma `Iker de Neety`, con la respuesta a `iker@neety.com` y Kaixito como GIF. Se escriben con este documento y pasan `validar-email.py`.
- **Sin doble flujo, con una lista:** el primer paso mete al contacto en la lista 24 «En bienvenida» y **6 días después del correo del día 7** lo saca, para que ningún aviso le caiga la misma semana que el día 7. El aviso semanal (§5S) excluye esa lista. **El Radar (§5R) no la excluye desde el 01/12/2026:** quien se apunta al Radar lo pidió y le llega aunque esté en la bienvenida. La lista es solo de Brevo: el CRM no la toca.
- Se crea como borrador y se activa solo cuando Iker lo pide.
- **Radar y mapas tienen su propia bienvenida, de un solo correo (27/11/2026).** Quien entra en la lista 27 (Radar) o 28 (avisos de mapas), que llena el CRM, recibe qué le va a llegar y cuándo («solo eso, como te prometí») y «si también quieres las de cada martes, respóndeme sí». No reciben la de la newsletter: les prometería el correo de los martes, que no les llega. Automatizaciones 3 y 4 de Brevo (plantillas 50 y 51); textos en `contenido/newsletter/bienvenida/radar.txt` y `mapas.txt`.
- **Las listas 15, 4, 27 y 28 las reconcilia el CRM:** quien se mete a mano sale en la siguiente pasada. Para probar una automatización se usa una dirección que esté en la audiencia del CRM, no una añadida a mano en Brevo.

Día 0: entrega del lead magnet prometido · Día 1-2: quiénes somos y qué problema resolvemos (SIN pitch duro) · Día 3-5: una idea útil · Día 6-8: caso de uso · Día 9-11: error común que Neety evita · Día 12-14: invitación a diagnóstico. Valor, no presión: el lead tiene que entender solo por qué la demo tiene sentido.
- **Sin doble flujo:** mientras un lead está DENTRO de la bienvenida (días 0-14) NO recibe la newsletter normal. Al terminar la secuencia pasa al nurture semanal. Nunca los dos a la vez.
- **Referenciar el origen:** el email de día 0-2 SÍ nombra el recurso que se descargó ("la guía de X que te llevaste"); a partir de ahí, genérico, porque en la lista conviven leads de magnets distintos. Si un envío va filtrado a UN magnet concreto, se referencia; si va mezclado, no se asume ninguno.

### 5c-0 · Correo 0: el segmentador por respuesta (diseñado el 2026-07-27, pendiente de enviar)
El primer correo del sistema no vende: **segmenta la base mezclada por RESPUESTAS** y de paso entrena la entregabilidad (cada respuesta le dice a Gmail que somos legítimos, justo cuando el dominio está frío).
- **Asunto: `tú quién eres`** (decidido el 2026-07-27): 3 palabras, minúsculas, sin signos de interrogación ni emojis. Con Kaixito de remitente la broma es coherente: es ÉL quien no te encuentra en su libro.
- **Remitente: KAIXITO "de Neety" (revisado el 2026-07-27; antes decía Iker).** el primer jefe y el tercer jefe descartados por sobrios (decisión del compañero de marketing). El motivo del cambio: con el gag del GIF (Kaixito estresado sin recordar de qué te conoce), **el correo ES la presentación de la mascota**: se cumple la regla de §1 ("existir antes de remitir") dentro del propio correo. Condiciones: el From lleva la marca (*"Kaixito de Neety"*, nunca "Kaixito" a secas), la línea 1 lo presenta (*"soy Kaixito, la mascota de Neety, y tengo un problema"*), y las respuestas las contesta un humano.
- **El GIF del correo 0:** Kaixito hojeando su libro frenético, garabatos de estrés e interrogaciones creciendo sobre la cabeza, gota de sudor, y remate: para en seco y mira a cámara con el libro del revés. Loop 2-3 s, specs de §3b. Es la ÚNICA imagen del correo.
- **Cuerpo:** línea 1 desactiva la broma ("era broma, tranquilo"), quiénes somos en UNA frase, por qué te llega este correo (web / evento / LinkedIn / webinar / referido: todas las vías), y **UNA pregunta de respuesta de una palabra**: *"contéstame con una sola palabra: web, linkedin, evento, webinar o ni idea"*. La opción "ni idea" hace gracia Y también segmenta.
- **⛔ "NI IDEA" SE QUEDA COMO OPCIÓN CERRADA, no se cambia por "especifica dónde" (decidido el 2026-08-06).** La lista cerrada de UNA palabra convierte la respuesta en una decisión de 3 segundos; pedir que redacten la convierte en una tarea, y ahí se cae la gente. Además: (a) en una lista mezclada de un año entero, **los que no se acuerdan son mayoría**, y sin salida fácil simplemente no contestan; (b) "ni idea" **es un cubo accionable** (a ese hay que reintroducirle, no decirle "como viste en nuestro webinar"); (c) en un dominio recién estrenado **cualquier respuesta es señal positiva** para el proveedor de correo. Misma mecánica que la palabra clave del lead magnet: cada requisito extra se come un porcentaje de respuestas.
- **El objetivo es la RESPUESTA, no el clic:** este correo va SIN enlaces (mejora la entrega en frío) y su métrica es cuántos contestan. Cada respuesta = un contacto segmentado + activo confirmado. ⚠️ El GIF le añade algo de riesgo de spam frente a texto puro: se compensa con dominio autenticado, envío escalonado y el resto del correo en texto plano. Prueba interna (a nuestros propios correos) antes del envío real.
- **A quién:** SOLO al segmento de origen desconocido. Los que tienen origen claro (p. ej. los ~40 de recursos) NO lo reciben: a ellos se les escribe referenciando su origen cuando toque.
- **Purga:** los rebotados/direcciones rotas se borran YA. Los que no abren NO se tocan tras un correo: los opens son poco fiables (Apple los distorsiona), se juzga tras 4-6 correos por clics + respuestas.
- **Envío escalonado** en tandas pequeñas repartidas en días: hace a la vez de calentamiento del dominio.
- **🔴 RESULTADO Y LA ALTERNATIVA (2026-09-28, `§8i` punto 1):** salió y dio **0 respuestas de 191** (`historial-newsletter`). EDEM segmenta su lista con **un clic en vez de una respuesta**: 4 opciones A-D, cada una un enlace, con premio, honestidad (*"las cuatro te llevan a la misma historia"*) y la respuesta como salida para quien quiera escribir. **Si se vuelve a intentar segmentar, se prueba esa versión** con los 4 dolores de la propuesta de valor como opciones. Choca con la regla de un solo enlace (`§3`) y con el dominio (`§0b`): **lo decide Iker**, con 3-4 enlaces al mismo dominio y una sola vez.

### 5c · Segmentación (antes de enviar nada)
No se dispara lo mismo a toda la base. Mínimo separar por: **origen** (lead magnet / newsletter / webinar / LinkedIn / contacto comercial), **rol** (founder / director comercial / marketing / agencia) y **temperatura** (abrió, clicó, respondió, dormido >3 meses). Los dormidos NO reciben la campaña normal: reciben la de reactivación (recordar por qué están en la lista + una idea útil + opción clara de baja). Lista pequeña y viva > lista grande y muerta.

---

## ⛔⛔ 5-UNA-VARIABLE · CADA CORREO PRUEBA UNA SOLA COSA (2026-10-14) — CANÓNICO

> **El compañero de marketing, tras el correo 8:** *"que cada vez que hagamos un correo siempre incluyamos solo un A/B testing"*. Con cuatro cambios a la vez no se puede leer el resultado. El correo 8 cambió a la vez el remitente (estreno del tercer jefe), el pilar (estreno de receta), la longitud (240 palabras contra 116-158) y el destino (el webinar). Salga como salga, no sabremos por qué.

**La regla:** cada correo copia las variables de FORMA del correo de referencia y cambia **una sola**, que se declara antes de escribirlo. El contenido (la historia, el tema) cambia siempre: eso no es la variable.

| variable de forma | qué se mira |
|---|---|
| remitente | el segundo jefe · el primer jefe · el tercer jefe · Kaixito |
| pilar | historia · objeción · calendario · mito · receta · dolor · cicatriz · anzuelos |
| longitud | palabras del cuerpo |
| posición del enlace | % del cuerpo donde cae el bloque |
| tipo de asunto | pregunta de tú a tú contra afirmación |
| GIF | con o sin |
| la PPD | reenvío, remate o pregunta que pide contestar |
| la hora | 09:05 o la del día |

- **Correo de referencia, hoy:** el **5** (objeción, 140 palabras, asunto pregunta, enlace hacia el 45-50%, sin GIF), el de más clics de lead (5-7 de 111). Cuando otro le gane en clics limpios, pasa a ser él la referencia.
- **En la entrega va una línea:** `Variable en prueba: X (todo lo demás como el correo N)`. Y en `historial-newsletter`, en la ficha de cada correo.
- **✅ REMITENTE FIJO: KAIXITO (2026-10-14). Se acaba la rotación de `§1`.** Motivos:
  - **En correo, rotar no suma lectores.** En LinkedIn cada cuenta llega a su propia red; aquí la lista es la misma y solo cambia la firma.
  - **En el corpus, 12 de 13 newsletters las firma siempre la misma persona** y ninguna rota.
  - **Y rotar en cada correo choca con la regla de una sola variable.**
  - **⚠️ Se eligió a Kaixito por originalidad, no porque abra más.** El "abre más" (46,7% contra 35,6 y 31,1) comparaba asuntos en pregunta contra afirmaciones, así que medía el asunto. Con el asunto igualado (correos 5-7, los tres en pregunta, lista de ~110): **Iker 63,8% · Kaixito 61,7% · el primer jefe 56,8%**, sin ventaja. En clics, Kaixito 2 en 24 h contra 5-7 de los founders. Y **no lleva 0 bajas: el correo 7 tuvo 2.**
  - Lo que sí tiene Kaixito: **nadie más lo hace** (ni mascota ni GIF en el corpus) y le quedan dos GIF sin estrenar, **alegría** y **aburrimiento**.
  - Su límite sigue en pie (`§1`): **no cierra demos, deriva** (*"eso te lo enseña Iker"*).
  - **El primer correo con él es la prueba limpia de remitente:** igual que el correo 5 en todo (pregunta de tú a tú, ~140 palabras, enlace hacia el 45-50%) y cambiando solo quién firma.
  - **Los founders vuelven** si un correo necesita su autoridad (un cierre a demo fuerte), y entonces esa es su variable.
  - **Desde la semana del 19/10, siempre Kaixito salvo que se diga lo contrario** (el compañero de marketing): por ejemplo, si el primer jefe pide firmar él uno con su nombre.
- **⛔ Y NINGÚN TIPO DE ASUNTO SE CONVIERTE EN REGLA CON 2 O 3 CASOS (14/10).** Que dos o tres asuntos de FOMO o de pregunta hayan abierto bien no significa que a partir de ahora vayan todos así. Se siguen probando tipos de asunto, uno por correo y con lo demás fijo, hasta tener volumen para el A/B de Brevo. **Se podría activar ya, pero con 54 por grupo el resultado no sería fiable.**
- **Un correo no se compara antes de los 5-6 días** (`historial-newsletter`, 22/09). Una lectura a la hora del envío solo sirve para comprobar que salió.
- **Y por encima de todo, nuestro dato.** El corpus de newsletters y la psicología dan ideas para probar; lo que decide son nuestras aperturas, clics, inscritos y respuestas.
- **El A/B nativo de Brevo (dos asuntos al 50%) todavía no compensa, y no por falta de ganas:** con 108 destinatarios son 54 por brazo, y la diferencia más pequeña que se distingue en aperturas ronda los **27 puntos**. Con 200 por brazo baja a ~14 y con 500 a ~9 *(cálculo mío, aproximación normal con un 50% de apertura, no medido)*. **Se activa cuando la lista pase de ~400.** Mientras tanto, la prueba es de un correo al siguiente, con una sola variable.
- **Y el segmento ya está bien hecho para cuando toque:** cada contacto lleva en el CRM de dónde vino (`lead_origin`, `how_found`, recurso) y solo entra quien marcó la casilla. Eso permite, con volumen, probar el remitente por origen (quien llegó por LinkedIn del primer jefe, ¿abre más si le escribe el primer jefe?).

## 6 · Sistema de trabajo (el método Carmen/Runner Pro, adaptado)

Carmen lleva la newsletter de Runner Pro (B2C) entera desde Claude Code con un playbook .md y tandas programadas. Su sistema, adaptado a Neety:

0. **⭐ FASE ACTUAL (2026-07-27): CORREO A CORREO, nada de tandas todavía.** Carmen programa tandas de 2 semanas porque lleva meses de datos y pilares validados; nosotros no tenemos ni pilares propios ni una métrica. Igual que en LinkedIn se empezó probando formatos y midiendo antes de tener la receta: **cada correo se trabaja individualmente**, se revisa a fondo, se mide y va definiendo los pilares. Se pasa a tandas cuando haya (a) herramienta de envío con métricas conectada, (b) 3-4 pilares con datos propios y (c) el tono afinado tras una buena serie de correos revisados. El resto de esta sección (pregunta previa, feedback doble, historial) aplica desde el correo nº 1.
1. **Tandas de 2 semanas (el DESTINO, no el arranque).** Cuando toque: se planifica y escribe la tanda completa de una vez (con la rotación de remitentes y pilares), no email a email. Un email suelto fuera de tanda es la excepción (algo urgente que comunicar), y va sin bucles con ayer/mañana.
2. **Antes de cada tanda, SIEMPRE preguntar:** *"¿Hay algo especial que comunicar estas 2 semanas?"* (lanzamiento, oferta, evento, feria, post que ha petado). La respuesta condiciona la tanda.
2b. **🔄 Desde el 24/11/2026 el estado vive en la página Newsletter (`notas` de cada correo, `neety_usado`) y no en el repo; lo que sigue describe el ARCHIVO.** **El estado vivía en `docs/skills/historial-newsletter.md`** (equivalente al `historial-publicaciones.md` de posts): qué email salió, qué día, con qué remitente, pilar y segmento, más las palabras de CTA-respuesta ya usadas. Se LEE antes de planificar una tanda (rotación de remitentes, no repetir ángulo ni palabra) y se ACTUALIZA y commitea al aprobar la tanda. Si falta un dato, PREGUNTA; no lo adivines.
3. **Revisión humana del pool:** el usuario revisa los borradores (preview en la herramienta de envío) y da feedback por número de email.
4. **El feedback va a DOS sitios:** se corrige el email Y, si es un aprendizaje reutilizable, se escribe AQUÍ en esta skill (misma doctrina que `feedback_meter_aprendizajes_en_recetas`). Al cerrar la sesión: "guarda los cambios de hoy" = actualizar y commitear esta skill.
4b. **⭐ UTM EN TODOS LOS ENLACES, DESDE EL CORREO 1 (2026-08-06).** Sin UTM, el tráfico del correo entra en Analytics como directo y **no se puede atribuir ni una sola demo al canal**. Se activa la integración de Google Analytics en los ajustes de la campaña (en el panel; el conector no lo expone).
   - **Convención fija, que es lo que de verdad importa** (UTMs inconsistentes fragmentan los informes y son peores que no tenerlos):
     `utm_source = newsletter` · `utm_medium = email` · `utm_campaign = remitente-numero-tema`
   - Ejemplos: `kaixito-01-repermiso` · `iker-02-prospeccion-manual` · `kaixito-03-novedades`.
   - **Poner el remitente en el nombre de campaña es deliberado:** permite agrupar en Analytics y responder si Kaixito convierte mejor que los founders (`§1`, "se mide, no se discute").
   - 🔴 **Los UTM miden que llegó tráfico, NO que convirtió.** Hay que tener la reserva de demo marcada como **evento de conversión en GA4**, o se ven visitas sin saber si alguna agendó.
   - **Se activa desde el correo 1 aunque aporte poco**, porque los datos solo sirven si son comparables desde el principio.
5. **Métricas que mandan:** respuestas y demos agendadas > clics > aperturas (open rate >30% está bien como referencia, pero no se optimiza para abrir, se optimiza para conversar). Medir por segmento y por pilar; replicar los formatos que agendan.
6. **Días de envío:** empezar martes-jueves por la mañana y MEDIR. Si un día flojea sistemáticamente (a Runner Pro le pasó con los sábados), se salta ese día. No adivinar: mirar los datos propios.
6b. **⭐ LOS TESTERS SE ELIGEN POR CLIENTE DE CORREO, NO POR CARGO (2026-08-06).** MailerLite pide un mínimo de 4. Si los 4 son cuentas `@neety.com` con Google Workspace, se está probando Gmail cuatro veces y no se ha probado nada. **Hay que tener al menos un Outlook de escritorio en Windows**, que es donde más se rompe: usa el motor de Word, no un navegador, y **solo muestra el primer fotograma del GIF** (verificado el 2026-08-06; Gmail y Apple Mail sí animan). Por eso la regla de que el primer fotograma funcione como imagen fija (`§3b`) no es un adorno: para media plantilla de una empresa, ese ES el GIF.
   - **Qué se mira en la prueba, por orden:** (1) el GIF anima, o su primer fotograma se entiende solo · (2) el preheader sale en la bandeja detrás del asunto · (3) el pie legal y la baja salen **una sola vez** y en español · (4) se lee bien en móvil.
   - **El coste no es argumento:** 5 correos de prueba contra 1.333 de campaña es un 0,4%.
7. **Entregabilidad:** dominio calentado ANTES de la primera tanda (no pasar de 0 a 1.000 envíos), baja fácil y visible, pocos enlaces, solo texto, limpiar dormidos. Las bajas son limpieza, no fracaso.
8. **Programar por API NO penaliza (aclarado el 2026-07-27).** En LinkedIn publicamos a mano porque hay un algoritmo de alcance que castiga la publicación por herramientas de terceros; en email NO existe ese algoritmo: existen filtros de spam, y les da igual si la campaña se escribió en el editor o la programó Claude por API, porque sale idéntica del mismo servidor de la herramienta. Lo que decide el inbox es la reputación del dominio, la autenticación, el engagement y la lista limpia (punto 7). Carmen manda todo por Claude→API de Klaviyo con open rate >30%. La revisión humana del punto 3 se mantiene igual.

---

## 7 · Los innegociables (heredados del cerebro de posts, y uno NUEVO)

- **Historias INVENTADAS: SÍ se pueden usar (decisión de Iker, 2026-07-27), con dos condiciones.** Es el método Carmen/Runner Pro: una historia inventada que ataca un dolor REAL del cliente es herramienta legítima del email. Las condiciones: (a) **NUNCA un nombre de empresa** — ni real ni inventado; la empresa se describe genérica ("una industrial del norte", "un SaaS con 12 comerciales") — y (b) **el nombre de persona SÍ puede inventarse** (solo nombre de pila: "a Marta le pasaba que…"), así nadie puede jugárnosla pidiendo la referencia. El dolor tiene que ser real (echo marketing, §5); la historia es solo el envoltorio.
  - **🔴 Y lo inventado se REGISTRA para no repetirlo (`§8h` punto 9, 2026-09-21).** RunnerPro puso la misma cita con otro nombre a 5 días (María el 16/09 y Marta el 21/09, *"llego entera"*), y así es como se delata una historia inventada. **Antes de escribir un nombre de pila o una cita inventada, se busca en `corpus-correos-enviados.md`**, que guarda el cuerpo literal de todo lo enviado: ni el nombre ni la forma de la cita se repiten en la misma lista.
  - Lo que sigue sin inventarse dentro de la historia: **cifras presentadas como resultado medido de Neety** ("un cliente subió un 40%") — un resultado o es real y verificado, o la historia se cuenta sin cifra-prueba (o con la cifra enmarcada como ilustración: "imagina que de 2.000 filas te quedan 40"). Es la misma regla que ya tenemos con +200 PYMEs: lo que un prospecto puede preguntar en demo, o se sostiene o no se dice.
- **Toda cifra verificada contra fuente real** antes de escribirla. Nombre de la fuente en el cuerpo, año solo en la entrega interna (`global §3.5b`).
- **No prometer resultados que no podemos demostrar.** Las cifras de `aboutme §1` marcadas `[PENDIENTE · sin origen documentado]` (+200 PYMEs, +40%) siguen sin poderse usar, tampoco en emails.
- **Posicionamiento intacto** (`aboutme §1b`): los 3 pilares (listado con confianza / contacto por señal / el comercial valida), nunca "sin esfuerzo / lo hace por ti", más problema del cliente que features, el "cómo funciona exactamente" se guarda para la demo.
- **⛔ LAS TRES PROMESAS VETADAS, y no son de estilo: cada una es una objeción medida** (informe del **2026-09-14**, inventario en `global §4.4b-MUNICIÓN`). **Automatismo** ("lo escribe la IA", "va solo") → 5 empresas (4 ICP) · **volumen** ("x3 contactos", "cientos de leads") → 5 empresas, la queja contra Waalaxy y Apollo, ⚠️ **aunque solo 1 de esas 5 es ICP: el veto se mantiene, su respaldo es flojo** · **la señal como argumento de apertura** → **15 empresas (11 ICP), sube desde 12** y sigue siendo la objeción nº1 del informe. **Y uno que ha crecido hasta ser veto de pleno derecho: descubrirle un mercado que ya conoce** → **7 empresas (6 ICP)**, eran 4. En email pesan más que en un post: el lector nos lee **dentro de la misma bandeja** donde recibe los mensajes automatizados que ya ignora. **Mecanizado en `validar-email.py`: automatismo como fallo duro, volumen como aviso** — el correo sí puede nombrar el volumen como ENEMIGO, que es literalmente el pilar 3 de `§5` (*"más leads no era tu problema"*).
  - **⭐ Y DESDE EL 2026-09-14 EL VETO TIENE PRUEBA EXTERNA, NO SOLO NUESTRO INFORME (`§8g`):** lemlist, competencia directa, mandó el 09/09 un correo que promete las dos cosas en una frase — *"Claude writes the outreach, lemlist handles the sending, the replies and the follow-up, **at scale**"*. **Automatismo y volumen, firmados por el competidor, con fecha.** No es que esas frases nos parezcan feas: es que son literalmente el discurso que 10 empresas del informe nombran como motivo para ignorar mensajes. **Cuando escribamos contra ese discurso, la cita existe.**
### ⛔⛔ 7b · NUNCA UNA AFIRMACIÓN ROTUNDA SOBRE LO QUE EL LECTOR HA HECHO O NO (2026-09-15) — CANÓNICO

> **Iker, sobre el correo 4:** *"veo un pequeño peligro y es que a los pocos destinatarios a los que nos dirigimos has dado afirmaciones muy rotundas, como decir que tu nombre no está en la lista. Imagínate que de esos 40 destinatarios sí que hay varios que se han inscrito. Este correo va a ser confuso para ellos e incluso se van a asustar. Intenta en los correos nunca poner ese tipo de afirmaciones tan rotundas en cosas que afecten a nuestra conversión, o por lo menos pregúntamelo a mí"*.

**El fallo, y es mío:** el borrador decía `El tuyo no aparece.` refiriéndose a la lista de inscritos del evento. **Es una afirmación sobre el lector que yo no puedo comprobar** — la lista de invitados de Luma no es nuestra y no se puede leer (ver abajo) — y que además es FALSA para todo el que ya se apuntó. A ese le estamos diciendo que su inscripción no consta: no es que no convierta, es que **asusta al que ya había convertido**.

**LA REGLA:** una frase que afirme lo que el lector **ha hecho o no ha hecho** (apuntarse, descargar, abrir, contestar, pagar, venir) **solo se escribe si el dato se puede comprobar destinatario a destinatario en el momento del envío.** Si no se puede, hay dos salidas y ninguna es escribirla igual:

| | ⛔ lo que no se hace | ✅ lo que se hace |
|---|---|---|
| **condicional que vale en los dos sentidos** | `El tuyo no aparece.` | `Si el tuyo ya está, es que lo habré apuntado torcido.` |
| **preguntar** | dar el dato por bueno | preguntárselo a Iker antes de entregar |

- **⭐ El condicional no cuesta fuerza, la gana:** en el correo 4 la salida buena convierte el defecto en el gag de la mascota despistada, **cubre al que ya está inscrito sin confundirlo** y deja el FOMO intacto para el que no. Es el lector ventrílocuo de `§3` aplicado a un dato que no tenemos.
- **El ámbito es el estado del LECTOR, no el nuestro.** `Van 60 nombres` o `Quedan 20 sillas` son datos nuestros, medidos y verificables: esos van con cifra. Lo que no puede ir rotundo es lo que hizo ÉL.
- **Y pesa más cuanto más pequeña es la lista.** Con 40 destinatarios, si 5 están inscritos, el correo le sale mal al 12% de la base. Con una lista de 10.000 el error es el mismo, pero aquí además se nota y se contesta.
- **No es mecanizable** (haría falta saber a qué apunta cada afirmación), así que vive en el pase de criterio de `§9`: **antes de entregar, se busca toda frase en 2ª persona que afirme un hecho del lector y se pregunta si lo podemos comprobar.**

#### 🔒 Y EL DATO QUE LO MOTIVA: LA LISTA DE INVITADOS DE LUMA NO SE PUEDE LEER (comprobado el 2026-09-15)

No es que no la hayamos mirado: **no es accesible.** El evento va con `show_guest_list: false`, la API pública devuelve `guest_data` a nulo (es lo tuyo como visitante anónimo) y `api.lu.ma/event/get-guests` da **404 sin sesión de organizador**. **La cuenta de Luma no es nuestra**, así que tampoco hay export.
- **Lo que SÍ se lee sin credenciales es el contador** (`api.lu.ma/url?url=<slug>`): inscritos, plazas libres y aforo. Eso son datos nuestros y sí se pueden escribir en un correo.
- **Corolario:** cualquier correo que quiera hablarle a un inscrito o a un no inscrito **como si lo supiéramos, está escribiendo sobre un dato que no existe.**
- **⭐ Y cuando SÍ hay lista de inscritos, el correo que vende la fecha los EXCLUYE (19/10, correo 9).** Desde el 19/10 los inscritos al webinar con casilla de correo viven en `Webinar 1` (lista 19). Un correo cuyo enlace es apuntarse a esa sesión va con `exclusionListIds: [19]`: a quien ya se apuntó no se le vende otra vez. Los correos que no venden la sesión sí la incluyen, porque dio permiso de newsletter. **Por qué excluir y no dejarlo de recordatorio** (lo dudamos el 19/10): Luma ya les manda el recordatorio de 24 h y el de 1 h (`§8h`), así que el nuestro sería el tercero y ruido; su primer correo nuestro sería volver a venderles lo que acaban de hacer; y sus clics al enlace de Luma inflarían los clics del correo sin traer ningún inscrito. **La exclusión es de la CAMPAÑA, no de la lista:** no da de baja a nadie ni toca la 19 (comprobado el 19/10: 6 contactos, 0 bloqueados), y el siguiente correo los incluye solo con ponerla en destinatarios. ⚠️ Solo excluye a los de la casilla: un inscrito sin casilla que esté en otra lista por otra vía sigue recibiéndolo, y por eso el texto sigue sin afirmar nada del lector (`§7b`).

- **Aviso proactivo** (`working-preferences §2`): si una campaña no captura nada (ni respuesta, ni demo, ni dato), avisar sin que lo pregunten. Si un email va a rendir mal (segmento dormido, ángulo quemado, tercer email de venta seguido), avisar ANTES con dato.

---

## 8 · El corpus de referencia (Timepack + newsletters vivas)

**Por qué Timepack:** 353 correos reales (jul 2024 - nov 2025) de la newsletter diaria de Ibon Sarasola (timepack.co), 5/semana sin fallar ni en Navidad, ~700 correos desde 2023. No tenemos sus métricas, pero **mantener ese volumen durante años solo se sostiene si funciona** (el mismo razonamiento que los outliers de LinkedIn: supervivencia = señal). Y como es infoproducto B2C, el remix a nuestro B2B no canta (el mejor remix es coger la esencia de otro sector y traerla al nuestro). El análisis completo se hizo el 2026-07-27 (estadística de los 353 + lectura a fondo de 31 repartidos en los 16 meses); los patrones ya están integrados en §2-§5. Lo que queda aquí es el resumen de cifras y el triaje copiar/adaptar/no copiar.

**Cifras de referencia del corpus:**
- Cuerpo: media 370 palabras, zona de confort 300-450 (~90 segundos de lectura). Párrafo = frase: mediana 9 palabras/párrafo, el 72% de los párrafos ≤12 palabras. Párrafos de UNA palabra como ritmo dramático ("Flaqueé.").
- Enlaces: media 0,8/correo; 47% sin ninguno. En lanzamiento: el MISMO enlace repetido 2-3 veces con anchor distinto, nunca enlaces compitiendo.
- Texto plano total: negritas ~0, viñetas formales 7%. Anchor text con la voz del lector (*"¡Se me había pasado, voy ya a ver el vídeo!"*).
- CTA que nunca suplica: marco de indiferencia soberana (*"your call"*) + coste de inacción concreto (*"Mañana sábado ya no lo tendrás. Hoy sí."*).
- Urgencia REAL y ejecutada: los deadlines de las 23:59 se cumplen (al día siguiente ya no vende). Por eso funcionan.

**COPIAR tal cual:** cadencia religiosa a hora local fija (§5) · párrafo=frase, 300-400 palabras, texto plano (§3) · asunto 6-9 palabras que abre gap y no lo cierra (§2) · la frase-bisagra seca de una línea (§3) · el P.S. como motor de referidos con baja sin drama (§4b) · el lector ventrílocuo (§3) · bucles abiertos entre correos y series de 2-3 con cliffhanger (§3).

**ADAPTAR:**
- El reparto 40/45/15 (§5): su "lanzamiento" se convierte en Neety en ventanas de campaña de demo (caso de cliente en 2-3 partes con cliffhanger → CTA fuerte el último día).
- El *"responde con PALABRA"* como CTA suave (*"responde EMBUDO y te mando la plantilla"*): en Neety abre conversación humana, el paso previo natural a la demo. Es el comment-gate del email.
- **Autoridad por cicatrices, no por púlpito:** sus mejores correos son fracasos propios con autopsia numerada. Neety tiene el equivalente REAL (campañas que fallaron, señales mal leídas, listas mal cualificadas) y ADEMÁS puede inventar la historia-envoltorio sobre un dolor real (§7: sin nombre de empresa, persona de pila inventada vale). La cicatriz real, cuando exista, siempre gana: los números propios se pueden enseñar.
- Urgencia solo si es verdad y con coste concreto: plazas de onboarding del mes, piloto limitado, precio early adopter con fecha. Nunca el falso "solo hoy" recurrente.
- El apodo de tribu ("nakama" en el 97% de sus correos) y la firma-mantra: la lección es tener marcas de voz inimitables PROPIAS, no copiar las suyas. Kaixito es nuestra candidata natural a marca de tribu.

**NO copiar (es de infoproducto B2C):**
- El idiolecto extremo (faltas deliberadas tipo "fásil y sensillo", tacos censurados, humor escatológico): a un director comercial de 55 años le rompe la confianza. Irreverencia medida sí; circo no. (Kaixito puede acercarse un punto más, sin llegar ahí.)
- El cierre de carrito a las 23:59 con precio tachado: un SaaS con demo y ciclo de venta largo no puede abrir y cerrar el producto.
- El volumen diario con 60% de storytelling personal: exige un personaje-founder a tiempo completo. Nosotros: 2-3/semana con 4 remitentes.

**Cómo se alimenta el corpus (flujo real desde el 2026-07-27):**
- **El compañero de marketing pasa un ZIP de .eml cada pocas semanas** (el conector de Gmail solo admite una cuenta y es la de trabajo de Iker; el reenvío se descartó para no llenarle el buzón). Claude criba (fuera verificaciones y no-newsletters), inventaría por remitente y guarda las observaciones aquí.
- **El análisis cruzado gordo se hace con ~2-3 meses acumulados**, no antes: los patrones se confirman con repetición, como los outliers. Cada análisis actualiza ESTA sección.
- **Inventario a 2026-07-27 (ZIP "hasta 27 julio", 34 correos, 8 fuentes):** RunnerPro (7, el sistema de Carmen en vivo: 300-450 palabras, bienvenida con descuento día 0) · **BOGA/EDEM (2, la más cercana a nuestro género: curiosidad pura en primera persona + storytelling ~1.000 palabras)** · Cosas de Freelance (6, **bienvenida NUMERADA [1/10]…: la secuencia como producto con barra de progreso — patrón robable**) · Singularu (12, e-commerce puro: contraste, no modelo; su "chica Singularu" = truco de tribu) · lemlist (2, competencia: vigilar su discurso de señales) · Kieran Flanagan (4, ensayos 4-5k palabras: otro género) · **Aprilynne Alter (7, ZIP del 27-jul): asuntos TODOS en minúsculas y sin gancho de venta ("are creator conferences worth it?", mediana ~40 chars: valida el estilo del correo 0 desde otro nicho) · P.S. en el 100% · cuerpos educativos de 1.200-2.600 palabras con ~7 imágenes (género ensayo visual, no nuestro formato)**.
- **Faltan por suscribirse (prioridad):** ~~Isra Bravo~~ ✅ llega desde agosto · **Lavender 🔴 MAL: la suscripción cayó en "The Lavender Newsletter", una publicación queer local de Illinois, no en la herramienta de email de ventas** (`§8g`). Hay que rehacerla apuntando a `lavender.ai`. · CustomerTop, sigue sin aparecer en ningún ZIP.
- **⭐ REGLA DE INTAKE que sale de ahí: una suscripción nueva no se da por buena por el nombre, se verifica leyendo su primer correo.** La de Lavender estuvo cuatro meses en la lista de "ya suscritos" trayendo noticias municipales de Champaign-Urbana.
- ~~**🪦 Bajas del corpus:** Content Playbook / Kleo (Lara Acosta) **cerró la newsletter el 2026-08-30**.~~ **🔴 FALSO, corregido en `§8i` (2026-09-28):** el correo del 30/08 anunciaba **2 semanas de descanso**, no un cierre. Volvió el 27/09 como **The B2B Creator** y sigue en el corpus. **Una baja tampoco se da por buena por el asunto: se lee el cuerpo.**
- **⚠️ A 2026-09-28 (`§8i`): lemlist, Hoppy Copy y Tendios llevan DOS semanas sin mandar nada → toca comprobar las suscripciones (el compañero de marketing). Lavender, tercera semana llegando la mala. Alta de facto: Kakiyo (competencia, correos de ciclo de vida de producto).**
- **⚠️ A 2026-09-21 (`§8h`): Lavender sigue llegando mal** (la de Illinois, el 18/09) y **lemlist, Hoppy Copy y Tendios no mandaron nada esa semana.** Tres altas nuevas que en su segunda semana no aparecen: si a la siguiente tampoco, se comprueba que la suscripción siga viva.
- **🆕 Altas del corpus (2026-09-14):** **Hoppy Copy** (herramienta de copy con IA, jugadas de calendario) · **lemlist** (competencia directa, vigilar su discurso) · **Tendios Bid** (SaaS B2B español, su secuencia de bienvenida es la referencia de `§5b`).

### 8b · ⭐ SALES HACKERS — la referencia MÁS cercana que tenemos (50 correos, jun 2025 - jul 2026, analizado el 2026-07-27)
Javi Consuegra (`javi@saleshackers.es`, herramienta: beehiiv/Encharge) vende formación y consultoría de **IA para ventas B2B en español**: nuestro sector EXACTO y nuestro mismo comprador. Los 6 correos con "Fwd:" del ZIP los reenvió el primer jefe, no son otra fuente.

**Sus números, y el contraste con Timepack:**
| | Sales Hackers (B2B) | Timepack (B2C) |
|---|---|---|
| Asunto | **mediana 29,5 chars / 5 palabras** | 43 chars / 8 palabras |
| Cuerpo | mediana 698 palabras | 356 |
| Enlaces | mediana 6, **0 correos sin enlace** | 0,8, el 47% sin ninguno |
| P.D. | 22% | 86% |
| Imágenes | 2-12 por correo (HTML pesado) | ~0 |

- **⭐ EL HALLAZGO: su cuerpo ES nuestro formateado de posts de LinkedIn.** Una frase por línea, bloques paralelos con anáfora y escalera, líneas cortas, remate seco. Literal de *"Vi tu post y pensé en esto..."*: `Lo frío habla de ti. / Lo cálido habla de ellos.` → `Lo frío suena a copia/pega. / Lo cálido se nota que va con intención.` → `Lo frío se ignora. / Lo cálido recibe respuesta.` **Confirma desde nuestro propio sector la decisión de §3 (el email hereda el formateado del post).**
- **Asuntos aún MÁS cortos que Timepack (5 palabras).** Y el mejor truco: asuntos que imitan un correo 1-a-1 (*"Vi tu post y pensé en esto..."*, *"Re: Herramienta para automatizar Linkedin"*, *"Te escribo desde el South Summit"*). ⚠️ El *"Re:"* falso es engañoso: NO lo copiamos (quema confianza y es justo lo que nos separa del spam).
- **Firma-mantra confirmada como patrón:** cierra con *"Buenas ventas, Javi Consuegra"* igual que Timepack con *"Que el tiempo te acompañe"*. Es la 2ª fuente: refuerza que tengamos la nuestra (`§3.7`, pendiente).
- **Su P.D. hace CROSS-SELL** (el cuerpo enseña, la P.D. vende otra cosa: un evento, un descuento). Uso distinto al de Timepack (referidos). Los dos valen; elegir por objetivo.
- **Ángulos que le funcionan y son nuestros:** "las llamadas/emails en frío ya no funcionan, lo que funciona son las señales" (= nuestro pilar 2), "¿cuántas herramientas sobran en tu empresa?", "quieres IA y tu CRM apesta", "outbound como el 2016", "vender ya no va de números". **Ojo: es competencia de atención**, así que el ángulo se remixea, nunca se calca.
- **Lo que NO copiamos:** 6 enlaces y hasta 12 imágenes por correo (nuestro dominio está frío y eso es riesgo de spam directo), ni sus asuntos con corchetes tipo `[NUEVO CONTENIDO]`.

### 8c · HUGO LÓPEZ — el manual de lanzamiento (127 correos, jun 2025 - jul 2026, analizado el 2026-07-28)
`contacto@hugolopezc.com`, Meta Ads y media buying en español (LeadMadness, You Run Ads). B2C-infoproducto como Timepack, pero su valor para nosotros es otro: **es el corpus de LANZAMIENTO y de cadencia diaria en primera persona.**
- **Números:** cuerpo mediana 446 palabras (entre Timepack 356 y Sales Hackers 698) · asunto mediana **52 chars / 10 palabras, el más largo de las 4 fuentes** · **0 de 127 en minúsculas** · **P.D. en el 89%** (113/127, el ratio más alto del corpus) · enlaces mediana 3, solo 1 correo sin ninguno.
- **⭐ El P.D. queda CONFIRMADO como ley del género:** 4 fuentes independientes lo llevan (Timepack 86% · Hugo 89% · Aprilynne 100% · Sales Hackers 22%). El único que baja es el B2B con enlaces por todas partes. Refuerza `§4b`.
- **Su escalera de cierre de carrito** (asuntos literales, en orden real): *"Mañana cierro las puertas"* → *"Hoy es el último día"* → *"No entres a You Run Ads"* (reversa) → *"Últimas 4 horas y cierro plazas."* → *"60 minutos y adiós."*. Es la plantilla de una ventana de campaña. **Para nosotros aplica al webinar/evento**, nunca a la suscripción (`§8` NO copiar: un SaaS con demo no abre y cierra el producto).
- **Estructura diaria: la crónica en primera persona.** Abre con lo que ha hecho ("Ayer cerré la oficina a las 21:45", "He estado los últimos días totalmente off"), enlaza con lo que está construyendo, y de ahí sale la oferta. Es autoridad por actividad, no por consejo, y es 100% trasladable a Kaixito y a los founders contando la semana real de Neety.
- **Las cifras SON el contenido** (400 entradas, 267 piezas, 193→400 asistentes): números propios y comprobables como prueba. Es justo lo que a nosotros nos falta (`aboutme §1`: las nuestras están sin verificar) y el motivo por el que la prueba lógica manda hasta que existan.
- **Lo que NO copiamos:** el hype apilado ("épico", "bestialidad", "lo vamos a reventar") choca de frente con la voz Neety y sobre todo con el registro del primer jefe (`brand-voice §1b`), y sus asuntos de 10 palabras contradicen a las otras 3 fuentes: nos quedamos con los 5-8 de Sales Hackers y Timepack.

---

### 8d · ⭐ CORPUS TRANSVERSAL — 32 correos, 13 remitentes, 6 sectores, una semana (4-10 ago 2026)

El corpus más valioso que tenemos, porque **es el único que permite separar lo que hace UN sector de lo que hace TODO el mundo**. Remitentes: Isra Bravo (7), SINGULARU (5, joyería ecommerce), Hugo López (4), Lara Acosta/Kleo (3+2, inglés), Juan Domínguez (3), **RunnerPro (2, la empresa de Carmen)**, Cosas de Freelance (3), BOGA/EDEM, Kieran Flanagan, Sonia Ferrent.

#### Lo que hacen TODOS (esto es doctrina, no estilo)

**1. La micro-apertura imperativa de 1-3 palabras.** El patrón más fuerte del corpus español, y no lo teníamos escrito:

| Remitente | Aperturas literales |
|---|---|
| Isra Bravo | **"Mira."** ×5 · **"Una cosa."** ×2 — 7 de 7 |
| RunnerPro | **"Escúchame."** · **"Domingo."** |
| Hugo López | **"Atiende."** · **"Vale."** ×2 |
| Juan Domínguez | **"Correo rápido hoy."** |

Una orden o una palabra suelta, **con punto**, y línea en blanco. Es un freno: obliga a parar antes de leer. **Se adopta.**

**2. PD sí, P.S. no — reconfirmado en corpus nuevo e independiente: 17 de 32 llevan PD, 1 lleva P.S.**

**3. Firma-mantra fija. Esto CIERRA el pendiente de §3.7:** no es un capricho de Timepack, lo hace medio corpus.
- Isra Bravo: **"PD: Arriba."** — los 7 días, siempre igual
- RunnerPro: **"Ánimo Runner, nos vemos dentro de la App."**
- Juan Domínguez: **"Un abrazo, Juan, «el silencioso»"**

**4. Frase-puente fija al producto.** Cada remitente tiene UNA y la repite siempre:
- RunnerPro: **"Tu plan te está esperando."** → botón
  - ⚠️ **Matizado el 2026-09-21 (`§8h`): lo fijo es el OBJETO, no la frase.** En la quinta ventana RunnerPro la dice literal en 2 de 4 correos; en los otros dos rota: *"eso ya lo hace tu plan"* · *"el plan que llevas dentro de la app sí sabe qué toca cada día"*. Siempre **el plan**, nunca la misma frase cuatro veces seguidas.
- Isra Bravo: **"en el capítulo 18 de mi libro"** → enlace

**5. Un producto, ángulos infinitos.** Isra Bravo vende **el mismo libro los 7 días** entrando por un capítulo distinto. No hay catálogo: hay una puerta y muchos caminos. Es el modelo exacto para nosotros, que también vendemos una sola cosa.

#### 🔴 Lo que CORRIGE lo que teníamos escrito

**LA HORA NO TIENE CONSENSO. Lo que es religioso es el MINUTO.**

> 🔴🔴 **LAS HORAS DE ESTE APARTADO ESTÁN MAL LEÍDAS Y SE CORRIGEN EN `§8g`.** Se apuntó la hora del encabezado `Date` sin convertir la zona horaria del servidor de envío. Las reales en hora española: **Isra Bravo 15:29** (no 23:29) · **RunnerPro 15:0x** · **Juan Domínguez 16:0x** · **SINGULARU 11:30/10:30** · **Cosas de Freelance y Sonia Ferrent 08:0x**. Lo que NO cambia es la conclusión que se sacó de aquí: **cada remitente clava su minuto y no lo mueve**.


| Remitente | Hora fija |
|---|---|
| Cosas de Freelance | 06:00-06:03 |
| Sonia Ferrent | 06:01 |
| Hugo López | 07:49-08:06 |
| SINGULARU | **09:30** clavadas, 5 de 5 |
| RunnerPro | 13:00-13:03 |
| Lara Acosta / Kleo | 13:00-13:04 |
| Juan Domínguez | **14:02** clavadas, 3 de 3 |
| **Isra Bravo** | **23:29 clavadas, 7 de 7** |

- ⛔ **Se cae la regla de "mandar antes de las 08:00".** Salía de 2 corpus que casualmente madrugaban. Con 13 remitentes la hora va de las 06:00 a las 23:29, y **el mejor copywriter de email en español manda a las 23:29 todos los días**.
- ✅ **Lo que sí aguanta: cada remitente clava SU hora y no la mueve.** La constancia es el activo, no la hora concreta. Elegir una y no tocarla importa más que cuál elijas.
- ✅ **Y el minuto impar está en el corpus:** 23:29, 14:02, 06:01, 06:03, 13:01. Nadie manda en punto salvo SINGULARU. Respalda las **09:01** del compañero de marketing.

**FIN DE SEMANA: depende de a quién vendas.** Isra manda 7/7 incluido sábado y domingo; RunnerPro, Hugo y Content Playbook mandan en domingo. **Pero los 5 son B2C o infoproducto.** Nuestra regla de lunes a viernes sigue en pie porque vendemos a empresas: no es que el fin de semana sea malo, es que nuestro lector no está trabajando.

#### El molde de RunnerPro (la empresa de Carmen) — el más copiable que tenemos
~350 palabras, un solo CTA, mismo esqueleto los dos días:
1. Micro-apertura ("Escúchame." / "Domingo.")
2. Historia propia **o** consejo práctico del momento (agosto y el calor: **riden el calendario**)
3. El giro: *"El error no es ir lento en agosto. El error es dejarlo porque vas lento."*
4. Frase-puente fija: **"Tu plan te está esperando."**
5. Botón único
6. **Pd + Pd2**, y el Pd2 es SIEMPRE una pregunta personal de seguimiento: *"¿por cuántas salidas del reto vas? Deberías rondar la 4 o la 5."* — relación y presión amable a la vez
7. Firma-mantra + nombre y cargo real

⭐ **El Pd2-pregunta es lo mejor que hay aquí y no lo teníamos:** convierte un correo unidireccional en un seguimiento personal, y de paso es un CTA de respuesta encubierto.

#### ⭐ CÓMO SE VENDE EL ENLACE (extraído de los puentes literales del corpus)
1. **La última línea antes del enlace es una FRASE DE ESTADO, sin verbo imperativo.** RunnerPro: **"Tu plan te está esperando."** No dice entra, apúntate ni no te lo pierdas. Describe que el producto ya existe y está parado esperando. Cero olor a anuncio.
2. **⛔ Y va en escalera INVERTIDA: larga primero, corta después.** RunnerPro remata con 17 palabras y luego 5. **La línea más corta es la última antes del enlace**, porque es el golpe de cierre. Es la excepción a la escalera del cuerpo (`global §3.2`), y aplica solo al bloque final.
3. **El nombre del producto, solo y con punto, en su propia línea.** Isra: `ARROGANTE.` No va dentro de una frase: es una etiqueta, porque el argumento ya lo ha hecho el correo entero.
4. **La transición no argumenta, entrega.** *"En este:"* · *"Hazme caso."* · *"Al tiempo."* El porqué era el cuerpo.
5. **El enlace llega después de regalar la victoria.** El que no clica se va contento y abre el siguiente correo.
6. **El precio se ancla acusando, no defendiendo.** Isra: *"Por 18€... me estás robando."*
7. **Variantes:** enlace como promesa cumplida de ayer (Hugo: *"Te dije que hoy te contaba cómo entrar"*) · respuesta en vez de enlace (*"respóndeme con TRÁFICO"*) · **cero enlace** (Juan Domínguez cierra con una PD y ya).

**📄 Versión larga con la adaptación al spam ninja de LinkedIn: `Escritorio/como-venden-el-enlace.md`** (documento de traspaso al chat de estrategia de LinkedIn, 2026-08-10).

#### Quién firma: 12 de 13 son una PERSONA con nombre
La única excepción es SINGULARU, que es ecommerce puro de ofertas. **Cero mascotas en 13 remitentes.** RunnerPro, que es el caso más parecido al nuestro, firma **"Cristóbal, CEO de RunnerPro"**. Eso es a la vez el argumento en contra de irnos 100% a Kaixito y la prueba de que la mascota es terreno libre.

---

### 8e · ⭐ SEGUNDA SEMANA DE LOS MISMOS REMITENTES (11-17 ago 2026, 39 correos)

El corpus más útil de todos, porque **repite remitentes**: lo que aparece las dos semanas es sistema, lo que aparece una es capricho.

#### Lo que queda CONFIRMADO con dos semanas
- **La mediana del asunto no se mueve: 36 caracteres / 7 palabras**, con n=32 y n=39. Es el dato más sólido que tenemos.
- **Las horas, clavadas al minuto otra vez** (⚠️ **las cifras de abajo son del encabezado sin convertir la zona; las reales en hora española están en `§8g`**)**:** Isra Bravo 23:29 (**14 de 14 en dos semanas**) · SINGULARU 09:30 entre semana y 08:30 los domingos · Juan Domínguez 14:02 (6 de 6) · RunnerPro 13:00-13:07 · Content Playbook domingos 13:0x. **La constancia del minuto es el patrón más fuerte del corpus entero.**
- **Las micro-aperturas se repiten idénticas:** Isra abre *"Mira."*, RunnerPro *"Escúchame."*. No son variaciones: son fórmulas fijas.
- **Los paréntesis suben de 12% a 15%** de los asuntos.

#### ⭐ Lo NUEVO que merece robarse

**1. El asunto de UNA palabra.** Isra bajó su mediana de 30 a 21 caracteres, con estos: `Gordo` (5c, una palabra) · `10 detalles` · `Cállate, subnormal` · `Tu madre es peligrosa`. **Un asunto de una palabra es el máximo curiosity gap posible**: no hay nada que resolver salvo abriendo. Se puede usar cuando ya tienes relación con la lista; en frío no.

**2. Adelantarse a la ofensa.** *"Este email puede molestar a algunas personas, porque hablo de gordos y digo, gordos."* Es el lector ventrílocuo aplicado a la incomodidad: la nombras tú antes de que la sienta él, y el lector deja de estar a la defensiva.

**3. El personaje con nombre y CIFRA.** *"Germán era amigo mío... Germán tenía veinticinco años. Y veinticinco kilos de más."* La cifra concreta pegada a un nombre de pila es lo que hace real una historia (y encaja con `§7`: nombre de pila sí, empresa nunca).

**4. La universalización, que es la bisagra.** *"Pero lo interesante no es su peso. Es la distancia entre ser consciente de un problema y asumir la responsabilidad de resolverlo."* **Plantilla: "lo interesante no es X, es Y."** Convierte una anécdota de UNO en un principio que le aplica al lector. Es el puente entre historia y venta, y es reutilizable tal cual.

**5. El referido DENTRO del CTA, no en la PD.** *"Si estás en esa situación **o conoces a alguien así**, pásale el capítulo 12."* Le da salida al que no se identifica: en vez de perderlo, lo convierte en distribuidor.

**6. ⭐ El paréntesis que rescata al que no compra.** Hugo López cierra su lanzamiento con `Hoy se cierra la lista prioritaria de Mambo (léelo aunque no entres)`. **El 95% de la lista no va a comprar y ese paréntesis evita que desconecten**, que es lo que mata una secuencia de lanzamiento. Cuesta cuatro palabras.

**7. Usar la escasez y acto seguido rechazarla.** *"111 personas apuntadas para 20 sitios. Pero no quiero que te decidas por las plazas. Quiero que te decidas por esto que voy a contarte."* Pone el dato y renuncia a él en voz alta. Nombrar la manipulación y descartarla hace que el argumento de verdad pese el doble.

**8. Miedo competitivo, no FOMO.** *"Imagínate el sector dentro de seis meses. Van a existir 20 personas que habrán aprendido... y todo el resto haciendo lo de siempre. **Comparten mercado.**"* No es "te lo vas a perder": es "otros van a por tus clientes". Para B2B industrial es directamente trasladable.

**9. La fricción admitida.** RunnerPro: *"No te voy a mentir: las dos primeras semanas las pasó fatal."* Reconocer la parte dura **antes** de prometer el resultado es lo que hace creíble el resultado.

**10. El Pd2 como contador serial.** Evolucionó de una semana a otra: *"¿por cuántas salidas del reto vas?"* → *"semana dos del reto. Si vas por 4-5 salidas, vas perfecto."* **Un contador que avanza entre correos convierte la newsletter en un programa con progreso.**

**11. La PD que explica la mecánica.** Hugo dedica la PD a contar exactamente qué pasa tras rellenar el formulario, paso a paso, rematando con *"Y ojo, que reviso yo. No es un correo automático."* Baja la fricción explicando el proceso, no insistiendo.

#### El contraste que vale de ejemplo: la newsletter de MailerLite
Sus propios asuntos: *"Welcome to our newsletter! 🎉 Here's what you need to know."* Exclamación, emoji, genérico y sin gap. **La plataforma de email escribe peor que cualquier creador independiente del corpus.** Sirve para recordar que "lo hace una empresa grande" no es argumento.

#### ⛔ Lo que NO se copia, y sigue siendo nuestra ventaja
Isra Bravo es **99% líneas individuales**. Nosotros mantenemos **líneas sueltas como base pero con bloques de 2 y de 3** (`§3`), porque dan retención y son firma de marca. El corpus dice qué hace el sector; nuestra experiencia dice qué nos funciona a nosotros. **El formateado no se toca.**

---

### 8f · ⭐ TERCERA SEMANA DE LOS MISMOS REMITENTES (18-26 ago 2026, 29 correos)

Tercer ZIP consecutivo con los mismos remitentes, así que ya se puede separar el sistema del capricho con **tres** muestras. Remitentes: **Isra Bravo (7)**, **SINGULARU (7)**, **RunnerPro (4)**, **Juan Domínguez (3)**, BOGA/EDEM (2), Kieran Flanagan, Content Playbook, Sonia Ferrent, MailerLite.

#### Lo que queda confirmado por tercera vez, y ya es ley
- **Las horas, clavadas al minuto otra vez** (⚠️ **encabezado sin convertir; las reales, en `§8g`**)**:** Isra Bravo **23:29** (21 de 21 en tres semanas) · SINGULARU **09:30** entre semana y **08:30** los domingos · Juan Domínguez **14:01-14:02** (3 de 3) · RunnerPro **13:01-13:06** · Sonia Ferrent 06:01. **La constancia del minuto es el patrón más fuerte de todo el corpus**, y respalda nuestras 09:05.
- **Las micro-aperturas, idénticas:** Isra `Mira.` ×4 y `Una cosa.` · RunnerPro `Oye.` y `Esto es importante.`. **Son fórmulas fijas, no variaciones.** De aquí sale `§5-HISTORIA` (la micro-apertura de Iker).
- **La firma-mantra:** RunnerPro `Ánimo Runner, nos vemos dentro de la App.` los 4 días · Juan `Un abrazo, Juan. El simplificador.` · Isra `Pd: Arriba.`
- **PD sí, P.S. no:** cero `P.S.` en los 29.
- **Un producto, ángulos infinitos:** Isra vende **el mismo evento del día 30** los 7 días entrando por un caso distinto (membresías, precio alto, comerciales que no venden como el fundador, captación). Es literalmente el modelo de `§5`.

#### ⭐⭐ EL HALLAZGO QUE MOTIVA `§5-HISTORIA`: RUNNERPRO MANDÓ 3 HISTORIAS EN 8 DÍAS
Y **dos de ellas son historia de CLIENTE contada por el CEO**, que es exactamente la rama B de `post-workflow §4.6-TESTIGO` aplicada al correo:
| correo | rama | esqueleto |
|---|---|---|
| *"Javier no paró en agosto"* (21/08) | historia de otro, narrador dentro | micro-apertura → cliente con **nombre de pila y sin empresa** → cita literal suya → giro → *"Javier ya lo hizo. Te toca."* → frase de estado → enlace → Pd + Pd2 |
| *"María se paró un mes"* (26/08) | historia de otro, narrador dentro | idéntico, con **dos citas** (la de ella pidiendo perdón y la de la semana siguiente) |
| *"Domingo. El plan que empieza mañana"* (23/08) | reflexión en 1ª persona | micro-apertura → costumbre propia → lección → frase de estado → enlace |

- **El nombre de pila SIN empresa es exactamente nuestra regla `§7`**, y aquí se ve funcionando en una lista real y grande. Confirma que la restricción no cuesta nada.
- **⭐ EL MECANISMO NUEVO QUE MERECE ROBARSE: la escena se cuenta con la CITA del otro, no con el resumen del narrador.** RunnerPro no dice "me contó que iba lento", pega sus palabras: *"Pensaba que iba a ir muy lento todo el verano"*. Es `brand-voice §3b` (la cita se escribe como la escribió quien la dijo) aplicado al correo, y es lo que hace que una historia inventada aguante.
- **Y el molde de las dos historias de cliente es el MISMO**, palabra por palabra en su esqueleto. **No lo esconden y funciona igual.** Es el argumento contra reinventar el formato cada semana.

#### ⭐ LO NUEVO QUE MERECE ROBARSE, de los otros remitentes
1. **La escena cotidiana como espejo de un error de negocio.** Juan Domínguez abre con el camarero que pregunta *"¿todo bien?"* mientras masticas, y a mitad de correo gira: *"y he visto gente que en sus negocios hace lo mismo"*. **Es la frase-bisagra de `§3` en su versión más limpia**, y el vehículo (un restaurante) no tiene nada que ver con el producto, que es justo lo que evita que huela a promoción.
2. **⛔ La broma que se desactiva a mitad de correo, y viene con su factura.** BOGA abrió con *"He borrado BOGA"* y un texto escrito por IA a propósito, para luego decir *"vale, es medio broma"*. **Engancha, y es exactamente el mecanismo del correo 0 de Kaixito.** ⚠️ Pero el fingimiento tiene un límite que ya nos costó una cuenta (`§0b`): **la broma puede ser sobre nosotros, nunca sobre el origen de la lista.**
3. **El contador serial del Pd2.** RunnerPro sigue con *"¿Cuántas llevas ya?"* del reto de agosto. Tres semanas seguidas con el mismo contador convierten la newsletter en un programa con progreso.
4. **La rebaja de expectativa como CTA.** *"No te pido épica. Te pido 3 salidas cortas a la semana. Feas, lentas, con calor."* Bajar la petición hasta que parezca imposible decir que no es más fuerte que subir el beneficio.
5. **El miedo competitivo con fecha, sin FOMO.** *"Piénsalo dentro de 2 meses. En octubre habrá 2 tipos de corredor…"* Proyectar el futuro y poner al lector a elegir hoy. Para B2B industrial es directamente trasladable.
6. **⛔ Y lo que NO se copia de Isra Bravo, aunque sea el mejor:** la escatología y las erratas sin corregir. A un director comercial de 55 le rompe la confianza lo primero y le hace dudar de la seriedad lo segundo (`§8` NO copiar).

#### El contraste que sigue siendo útil: SINGULARU
7 de 29 correos, todos con emoji en el asunto, todos de oferta (`Por menos de 15€ 🔥`, `Tobilleras por menos 9,99€ 🔥`). **Es el único remitente del corpus que no firma una persona**, y es ecommerce puro. Sirve de recordatorio de qué pasa cuando el correo deja de tener autor.

---

### 8g · ⭐⭐ CUARTA VENTANA — 77 correos, 15 remitentes, 20 días (26 ago - 14 sep 2026)

Cuarto ZIP consecutivo con casi los mismos remitentes, así que ya hay **cuatro** muestras para separar
el sistema del capricho. Reparto: **Isra Bravo (20)**, **SINGULARU (14)**, **Juan Domínguez (11)**,
**RunnerPro (11)**, Cosas de Freelance (3), BOGA/EDEM (2), Kieran Flanagan (2), Sonia Ferrent (2),
MailerLite (2), Content Playbook/Kleo (2), **Hoppy Copy (2, NUEVO)**, The Lavender Newsletter (2,
NUEVO), **lemlist (1, NUEVO y es competencia directa)**, **Tendios (1, NUEVO: bienvenida de SaaS B2B
en español)**. Fuera del conteo: 2 notificaciones automáticas de Substack, que no son newsletters.

#### 🔴🔴 LO PRIMERO, PORQUE CORRIGE TRES VENTANAS SEGUIDAS: LAS HORAS ESTABAN MAL LEÍDAS

**`§8d`, `§8e` y `§8f` apuntaron la hora del encabezado `Date` sin normalizar la zona horaria.** El
encabezado no viene en hora española: viene en la zona del servidor de envío, y la de Isra Bravo es
**`+1000`** (Australia, su proveedor). Sus correos figuran a las `23:29` y se enviaron a las **15:29
hora española**.

**Y no es una deducción mía: lo escribe él.** El 13/09, explicando por qué el día anterior mandó a
deshora: *"Ayer te mandé el email diario a las 11:27h en vez de a las 15:27h como llevo haciendo casi
10 años. (hora de España, por ejemplo)"*. Nuestra medición de ese día anómalo da `19:22 +1000` =
**11:22 española**. Las dos cifras encajan con 4 horas de diferencia. **El dato del remitente y el
nuestro dicen lo mismo en cuanto se convierte la zona.**

| remitente | lo que decía la doc | **hora REAL en España** | offset del encabezado |
|---|---|---|---|
| **Isra Bravo** | ~~23:29~~ | **15:29** (20 de 20) | `+1000` |
| **RunnerPro** | ~~13:00-13:07~~ | **15:00-15:07** (11 de 11) | `+0000` |
| **Juan Domínguez** | ~~14:01-14:02~~ | **16:01-16:03** (11 de 11) | `+0000` |
| **SINGULARU** | ~~09:30 / 08:30~~ | **11:30** entre semana / **10:30** domingos | `+0000` |
| **Cosas de Freelance** | ~~06:00-06:03~~ | **08:01** | `+0000` |
| **Sonia Ferrent** | ~~06:01~~ | **08:00 / 09:30** | `+0000` |
| BOGA/EDEM | 12:03 | **12:03** (único que ya venía en `+0200`) | `+0200` |
| Hoppy Copy (nuevo) | — | 18:15 / 20:31 | `+0000` |
| Lavender (nuevo) | — | 18:08 / 21:26 | `+0000` |

**QUÉ SE CAE Y QUÉ AGUANTA:**
- ⛔ **Se cae la frase "el mejor copywriter de email en español manda a las 23:29 todos los días"**
  (`§8d`). Manda a las **15:29**, media tarde. La usamos como argumento de que la hora da igual
  mientras no se mueva; el argumento sigue en pie, pero **ese ejemplo concreto era falso** y era el
  más llamativo de los tres.
- ⛔ **Se cae también "la hora va de las 06:00 a las 23:29".** En hora española el corpus va de las
  **08:00 a las 21:30**, un abanico bastante más estrecho y bastante más razonable.
- 🔴 **Y aparece un dato que NO teníamos y que va en contra de nuestras 09:01: los tres remitentes
  españoles de texto puro —los tres más parecidos a nosotros— mandan entre las 15:00 y las 16:03.**
  Isra 15:29, RunnerPro 15:0x, Juan 16:0x. No es dispersión: es un bloque.
- ✅ **Lo que sí aguanta intacto, y es lo que de verdad importa: cada remitente clava SU minuto y no
  lo mueve.** 20 de 20, 11 de 11, 11 de 11. La constancia sigue siendo el patrón más fuerte de todo
  el corpus, y ahora se ve mejor porque la única excepción en 77 correos fue **deliberada y el
  remitente la explicó al día siguiente**.
- ✅ **Y el minuto impar aguanta:** 15:29, 16:01, 15:03, 08:01, 11:30. Sigue respaldando nuestras
  09:01.

**⛔ LO QUE NO SE HACE CON ESTO, y es la parte importante:** no se mueve nuestra hora. Primero porque
la regla de la casa es que la constancia vale más que la hora (`§5`), y segundo porque **estos tres
son infoproducto B2C con lista caliente y correo diario**, que es exactamente la razón por la que ya
descartamos su posición del enlace (`§5-NINJA-POSICION`). Un director comercial industrial no tiene
el mismo reloj que un lector de copywriting. **Lo que sí hace este dato es dar un contendiente real
al test de hora que `§5` deja pendiente: en vez de `07:01 contra 09:01`, el test que de verdad
separa hipótesis es `09:01 contra 15:01`.**

**⭐ Y LA REGLA DE MÉTODO, que vale más que la corrección:** una hora leída de un fichero **no es una
hora hasta que se convierte a una zona**. El error entró porque el dato parecía limpio (venía del
encabezado, no de una estimación) y se repitió tres ventanas sin que nadie lo mirase dos veces. **Es
el mismo tipo de fallo que el `listIds` de Brevo (`§1`): un campo que responde algo plausible no es
un campo verificado.** Se cierra con un segundo contraste, y aquí el segundo contraste estaba a
mano: el propio remitente escribiendo su hora.

#### Lo que queda confirmado por CUARTA vez, y ya no se vuelve a discutir
- **Micro-aperturas fijas.** Isra `Mira.` ×9 y `Una cosa.` ×3 · RunnerPro `Escúchame.` / `Oye.` /
  `Domingo.` · el resto, variantes de las mismas.
- **PD sí, P.S. no.** Cero `P.S.` en los 77. Isra lleva PD en **19 de 20**; RunnerPro **11 de 11**, y
  siempre **Pd + Pd2**.
- **Firma-mantra fija.** RunnerPro `Ánimo Runner, nos vemos dentro de la App.` los 11 días, con
  `Cristóbal, CEO de RunnerPro` debajo. Isra `Pd: Arriba.`
- **Un producto, ángulos infinitos.** Isra vende **el mismo libro** (300 palabras / ARROGANTE) 15 de
  20 días; RunnerPro **el mismo plan anual** los 11. Nadie tiene catálogo: hay una puerta y muchos
  caminos.
- **Línea individual como base**, con mediana de **7-8 palabras por línea** en los tres.
- **Fin de semana:** Isra manda 7/7 y RunnerPro los domingos, pero los dos son B2C. Nuestra regla de
  lunes a viernes no se toca.

#### ⭐ EL ASUNTO SIGUE ENCOGIENDO, Y YA SON CUATRO VENTANAS EN LA MISMA DIRECCIÓN

| ventana | n | mediana caracteres | mediana palabras |
|---|---|---|---|
| Timepack (`§8`) | 353 | 43 | 8 |
| 4-10 ago (`§8d`) | 32 | 36 | 7 |
| 11-17 ago (`§8e`) | 39 | 36 | 7 |
| **26 ago - 14 sep (esta)** | **75** | **31** | **5** |

- **El p90 es 58 y el máximo 69.** Nuestro techo de validador (62) sigue bien puesto, pero **ya no
  describe la zona ganadora: la describe la regla de `§2` de apuntar a ≤40 caracteres**, que hoy se
  queda corta de ambiciosa. En este corpus **el 61% de los asuntos cabe en 35 caracteres**.
- **Isra bajó su propia mediana a 24 caracteres** y tiene un asunto de **una sola palabra**
  (`Excusas`, 7 car). Confirma `§8e`: el asunto de una palabra es el máximo gap posible y solo vale
  con relación ya hecha.
- **Reparto medido de los 75:** empieza en minúscula 3% · lleva emoji 27% (pero **20 de esos 20 son
  SINGULARU y MailerLite**, los dos que no firman persona: entre los remitentes-persona el emoji es
  casi cero) · lleva número 19% · acaba en punto **19%** · lleva paréntesis 7% · lleva `?` 5% ·
  **cero asuntos con `:` o con ` - `**.
- 🔴 **El punto final ha dejado de ser tabú, y esto sí corrige `§2`.** Ahí pone *"nunca punto final
  (1 de 353 lo lleva)"* apoyándose en Timepack. En este corpus **14 de 75 lo llevan**, y son de los
  mejores: `El problema no es escribir mal.`, `Lo vemos a la vuelta.`, `Juan sabía muchísimo.`,
  `Hoy es día 1.`, `No escribas más.` **El punto no cierra el gap: cierra la FRASE de golpe, y suena
  a algo dicho en voz alta, no a titular.** Se desbloquea como recurso, con criterio: solo cuando el
  asunto es una **afirmación seca de 2-4 palabras**. Un asunto largo con punto sigue leyéndose a
  titular.
- ⛔ **Y una desviación del corpus que NO copiamos: la `¿` de apertura.** En el mismo corpus conviven
  `Enserio no es Tu Momento?` (Juan) y `¿Cuántos días llevas sin correr?` (RunnerPro). De las 4
  interrogaciones, **2 se saltan la `¿`**. `§2` ya lo decidió (*"en lo correcto no nos desviamos"*) y
  este corpus no cambia nada: a un director comercial de 55 años una falta le cuesta confianza.
  **Mecanizado en `validar-email.py` desde hoy.**

#### 🧠 LA PSICOLOGÍA DE LOS ASUNTOS, ordenada por lo que activan

No es la taxonomía de formato de `§2` (esa dice qué FORMA tiene). Esta dice **qué le hace al lector**,
que es lo que se elige primero:

| palanca | qué activa | literales del corpus | ¿nos sirve? |
|---|---|---|---|
| **La frase que el lector ya ha dicho** | reconocimiento: se ve retratado antes de abrir | `Lo vemos a la vuelta.` (EDEM) · `Enserio no es Tu Momento?` (Juan) | ⭐⭐ **la mejor para nosotros**: es echo marketing puro y tenemos 359 citas |
| **Acusación en 2ª persona** | incomodidad + necesidad de defenderse | `Escribes bien. Por eso no vendes` · `Eres bueno. Pero estás jugando en pequeño` | ⭐⭐ sí, con el reproche apuntando al mercado y no a él |
| **Confesión con cifra pequeña** | curiosidad + simpatía | `Ganaba 4€ la hora repartiendo pizzas` · `Me ofrecieron 10.000€` | ⭐ sí, y es donde nuestras cicatrices propias caben |
| **Negación del tópico** | conflicto con lo que ya cree | `Septiembre no es enero (por suerte)` · `El problema no es escribir mal.` · `No has perdido la forma` | ⭐⭐ es el pilar 3 de `§5`, y el molde `X no es Y` es plantilla |
| **Nombre de pila + acto raro** | narrativa, quiere saber el final | `Paula se apuntó a una 10k sin estar lista (a propósito)` · `Juan sabía muchísimo.` | ⭐ sí, con nombre inventado y sin empresa (`§7`) |
| **Orden negativa** | prohibición, que es el gap más barato | `No escribas más.` | ⚠️ funciona, pero se gasta rápido |
| **Fecha / calendario** | urgencia que no la pone el vendedor | `Se acaba agosto. Lo que viene ahora` · `Hoy es día 1.` · `Cuatro cosas que hago yo cada septiembre` | ⭐⭐ ver el pilar nuevo de abajo |
| **El personaje absurdo** | humor + gap | `El tonto que regala gasolina` · `El impostor seductor` | ⭐ sí, en Iker |
| **Promesa de ahorro con número** | interés propio directo | `Te voy a ahorrar 4 semanas` · `Los 10 minutos que te ahorran lesiones` | ⚠️ sí, pero es el más cercano a sonar a oferta |
| **Oferta pura con emoji** | nada, solo precio | `-50% en TODAS estas 👀` (SINGULARU) | ❌ es el único remitente sin autor |

**⛔ Y el patrón que atraviesa los buenos: el asunto describe una ESCENA o una FRASE, nunca un tema.**
Ninguno de los 75 dice de qué va el correo. `Cuatro cosas que hago yo cada septiembre` es lo más
cerca que está alguien de anunciar contenido, y aun así mete el `yo` dentro.

#### ⭐ EL CUERPO: ritmo medido de los tres remitentes de texto

| | bloques de 1 línea | de 2 | de 3 | de 4+ | palabras/línea | cuerpo |
|---|---|---|---|---|---|---|
| **Isra Bravo** | **100%** | 0% | 0% | 0% | 7 | 350 palabras |
| **RunnerPro** | 74% | **23%** | 2% | 2% | 8 | 363 |
| **Juan Domínguez** | 63% | **28%** | 5% | 3% | 8 | 553 |

**⭐ ESTO ES LO MEJOR QUE TRAE LA VENTANA PARA NOSOTROS, y confirma a Iker contra el corpus viejo.**
`§3` recoge su decisión del 2026-08-06: *"aunque la competencia no lo haga, los bloques de dos y de
tres generan mucha mejor retención"*, y se anotó como **experiencia propia ganando al corpus**, con
Isra al 99% de líneas sueltas como único contraejemplo. **Ahora hay dos remitentes independientes al
23% y al 28% de bloques de dos.** Deja de ser una desviación nuestra: es lo que hacen los dos
remitentes del corpus que más se parecen a nuestro formateado. La prioridad de `§3` (1º línea suelta,
2º bloque de dos, 3º de tres) queda respaldada desde fuera y **no se toca**.

#### 📏 DÓNDE CAE EL ENLACE, medido carácter a carácter

| remitente | tipo de correo | posición del primer enlace |
|---|---|---|
| RunnerPro (11 de 11) | contenido con puerta | **72-83% del cuerpo** |
| Isra (20) | contenido con puerta | mediana **78%** |
| **Juan, correos de contenido (5 de 11)** | contenido puro | **no hay enlace** |
| **Juan, correos de lanzamiento (3)** | venta declarada | **2%, 19% y 20%**, y repetido 2-3 veces |

- **Nadie lo pone al 100%.** Detrás del enlace siempre queda cuerpo: PD, PPD y firma. Eso confirma
  la regla de `§5-NINJA-POSICION` (*"nunca pegado a la firma"*) desde el corpus, no solo desde el
  rechazo de Iker.
- 🔴 **Pero el corpus lo pone al 78% y nuestro correo 2 lo pone al 49%.** Nuestro dato manda
  (`0 clics de 336` con el enlace al final, contra **6 clics en 327 entregados** con el ninja subido
  al cuerpo en la tanda 6, `historial-newsletter`), así que **no se mueve nada**. Se anota que
  seguimos siendo la excepción del corpus a propósito, y por qué.
- **⭐ Y hay un patrón nuevo y limpio: el enlace sube cuando el correo ADMITE que vende.** Los tres
  correos de lanzamiento de Juan lo ponen en el primer quinto y lo repiten; los de contenido no lo
  llevan. **Nadie pone un enlace a mitad con disimulo.** O el correo es contenido y la puerta está
  al fondo, o el correo es venta y la puerta está arriba y repetida. Para nosotros: cuando llegue
  una ventana de campaña de demo (`§8` ADAPTAR), **ese correo cambia de molde entero**, no solo de
  tono.
- **45% de los correos de Juan no llevan ni un enlace de contenido.** Coincide con el 47% de
  Timepack. El reparto 40/45/15 de `§5` sigue vivo en una cuarta fuente.

#### ⭐⭐ LOS 14 MECANISMOS NUEVOS QUE MERECEN ROBARSE

1. **⭐ La frase de estado ya no va sola: va ENGANCHADA con puntos suspensivos al final de la línea
   que resuelve el dolor.** RunnerPro, 11 de 11: *"deja que la app te diga exactamente qué hacer ese
   día. Sin pensar, sin culpa, solo salir… **tu plan te está esperando.**"* En `§8d` la habíamos
   apuntado como línea independiente. **No lo es: es el rabo de la frase anterior**, y por eso no se
   lee como eslogan. Es exactamente el mecanismo de nuestro bloque de dos, un escalón antes. **Se
   adopta en la línea 1 del ninja de correo.**
2. **El repertorio de micro-aperturas, no la micro-apertura única.** `§5-HISTORIA` dice que cada
   remitente tiene UNA y no la mueve. RunnerPro tiene **seis** y rota: `Escúchame.` · `Escúchame
   bien.` · `Oye.` · `Oye, una cosa.` · `Domingo.` · `Pregunta directa.` · `Septiembre.` **Las dos
   últimas familias son las interesantes: el NOMBRE DEL DÍA o DEL MES como apertura, y el ANUNCIO
   del formato del correo.** Corrige `§5-HISTORIA`: la de Iker (`Te cuento.`) se queda como base,
   pero se le abre un repertorio de 3-4 del mismo registro para que no cante a plantilla en la
   cadencia semanal.
3. **La cita del cliente es su punto BAJO, nunca su resultado.** RunnerPro mete nombre de pila +
   cita entrecomillada en 6 de 11 correos, y la cita siempre es la vergüenza: *"me da vergüenza, voy
   a ir de los últimos"* · *"pensaba que correr no era para mí"* · *"voy a 7 minutos el kilómetro,
   en el grupo todos van a 5"*. **El resultado lo cuenta el narrador; la humillación la cuenta el
   cliente.** Es lo que hace creíble una historia y es gratis.
4. **"Lo leo yo."** Tercera y cuarta fuente independiente. RunnerPro: *"Contesta a este correo con el
   número. En serio. Lo leo yo."* Hoppy Copy lo recomienda como jugada: *"Hit reply with the one
   thing you're trying to get done before year-end. I read every response."* Ya lo teníamos de Hugo
   López (*"reviso yo. No es un correo automático"*). **Cuatro fuentes: es ley.** Y para nosotros
   pesa el doble, porque lo que nos acusan es justo de lo contrario (`§7`, automatismo).
5. **⭐ El CTA de respuesta con UN dato, no con una palabra.** *"¿Cuántos días llevas sin correr?
   Contesta a este correo con el número."* Es nuestro correo 0 segmentador (`§5c-0`) funcionando en
   una lista grande y real: **una respuesta de 3 segundos que además le da al lector un dato sobre sí
   mismo**. La versión Neety está servida: *"¿cuántas empresas tenéis hoy en la lista de a quién
   llamar? Contéstame con el número."* **Y el remate psicológico va en la línea de después:** *"la
   gente me dice «llevo siglos» y al contar son 12 días"*. El número real casi siempre asusta menos
   que el de la cabeza, y decirlo en voz alta desactiva la vergüenza de contestar.
6. **El segundo acto, con bisagra declarada.** A mitad de ventana RunnerPro subió de ~250 a ~370
   palabras, y lo que añadió no fue relleno: un **segundo insight** introducido con una frase que
   avisa. *"Y te digo algo más, porque esto sí que me costó años entenderlo."* · *"Y una cosa más,
   que no es un consejo sino un aviso."* · *"Y hay una comparación que sí sirve, aunque parezca lo
   mismo."* **Da un segundo motivo para seguir leyendo justo donde el lector iba a irse**, y es más
   barato que escribir otro correo.
7. **La lista de "podrías ser tú" con cuatro oficios.** Juan universaliza la historia del soldador
   así: *"Un fisio buenísimo al que solo conocen en su barrio. Una peluquera que tiene una técnica
   increíble… Un entrenador que sabe más que el 90%… Un electricista que lleva 20 años solucionando
   problemas y jamás ha contado uno."* **Cuatro retratos en vez de una moraleja.** El lector se
   coloca en uno solo. Versión Neety: el director comercial que se sabe el sector de memoria pero no
   tiene la lista, el de exportación que va a la feria con las mismas 40 empresas de siempre, el
   gerente que lleva el CRM en la cabeza.
8. **La objeción como TITULAR en mayúsculas.** Juan: `"PERO A MÍ ME DA VERGÜENZA"` y debajo `Ya. Lo
   sé.` Es el lector ventrílocuo de `§3` con formato de sección. Airea la objeción y la reconoce en
   dos palabras antes de rebatirla.
9. **La negación triple antes de la petición.** *"No te digo que hagas el mono en redes. No te digo
   que bailes. Ni que hagas vídeos sensuales. Ni que te conviertas en influencer. Te digo que hagas
   algo mucho más sencillo: enseña lo que sabes."* Hermano de la rebaja de expectativa de `§8f`:
   **primero se quita de en medio todo lo que el lector teme que le pidas.** Para nosotros es casi
   literal: *no te pido que cambies de CRM, ni que montes un equipo, ni que mandes más mensajes.*
10. **⭐ La costura de la metáfora, nombrada en voz alta.** EDEM cierra su historia del niño de 10
    años y las marchas de la bici con: *"Y sí. Acabo de convertir una conversación con un niño de 10
    años sobre bicicletas en una reflexión sobre management."* **Reconocer el truco desactiva la
    sensación de que te lo están haciendo.** Es el primo de "usar la escasez y acto seguido
    rechazarla" (`§8e`) y de *"no por urgencia artificial"* (Juan, esta ventana). **Tres formas del
    mismo mecanismo: nombrar la manipulación hace que el argumento pese el doble.**
11. **El enlace anunciado como inevitable.** EDEM, justo antes de la URL: *"Y ahora sí, llega el
    enlace inevitable:"*. ⚠️ **Es la estrategia CONTRARIA a nuestro ninja** (esconder la costura
    contra enseñarla). No se adopta —nuestro dato de CTR manda (`§5-NINJA`)— pero se anota como la
    única alternativa con dignidad que hemos visto, por si algún día el ninja deja de rendir.
12. **El micrófono cedido entero.** Isra dedicó un correo completo a una carta de una fundación
    escrita por otra persona, con marco propio de 3 líneas al principio (*"Hoy haré algo muy raro. Y
    es que el email de hoy, no lo voy a escribir yo"*) y reentrada al final (*"Hola, soy Isra de
    nuevo"*). **Un testimonio largo no se resume: se cede el correo.** Y al día siguiente lo
    convirtió en un segundo correo explicando por qué había roto su hora. Dos correos de un solo
    material ajeno.
13. **Las fascinaciones con destino.** 5 de los 20 correos de Isra son **solo una lista de bullets de
    curiosidad**, cada uno rematado con dónde está la respuesta (`Capítulo 16`). Sin historia, sin
    cuerpo. *"- El error que convierte emails perfectamente escritos… en mensajes absolutamente
    olvidables."* **Es el equivalente en correo del pilar "Los 10" de LinkedIn**, y es el correo más
    barato de producir que existe: el contenido ya está hecho, solo se listan las puertas.
14. **La cifra de broma pegada a la cifra real.** EDEM, en su correo de aniversario: *"he renovado
    unas 47 veces la contraseña y he tomado aproximadamente 10.308.540.325 cafés"*, y tres párrafos
    después *"7.600 m². Espacio para 1.000 personas más. Una inversión de 25 millones"*. **La cifra
    absurda calibra al lector para que se crea la real.**

#### ⛔ Lo que NO se copia de esta ventana
- **Las erratas sin corregir**, que van a más: `testominio`, `noticas`, `Enserio`, `descubrirmucho`,
  `permanecía`, y media docena de palabras pegadas sin espacio en los correos de Juan por el editor
  de GetResponse. A nuestro lector le hace dudar de la seriedad (`§8f` punto 6), y a nosotros nos
  delata el sistema, no la prisa.
- **La política y la escatología de Isra** (un correo entero sobre feminismo rematado con
  *"Pd2: Hoy toca limpiar la lista, gracias por participar"*). ⚠️ **Ojo con el mecanismo, que sí es
  interesante: usa un correo polarizante a propósito para provocar bajas y limpiar la lista.** No es
  para nosotros —las bajas nos cuestan reputación de dominio en una lista de 46, y el tema no tiene
  nada que ver con vender— pero es la primera vez que vemos a alguien **gastar suscriptores adrede**.
- **Los 29 enlaces por correo de SINGULARU** y su emoji obligatorio en el asunto. Sigue siendo el
  único remitente de todo el corpus **sin autor persona**, y sigue sirviendo de recordatorio.
- **Dos correos el mismo día**: SINGULARU lo hizo el 31/08 (11:30 y 16:01). Es ecommerce en rebajas.
  Nuestra regla de `§5` no se toca.

#### 🆕 LOS CUATRO REMITENTES NUEVOS, y tres de ellos valen mucho

**⛔ lemlist — competencia directa, y está prometiendo exactamente lo que nuestros clientes ya
rechazan.** Correo del 09/09, asunto `Claude + lemlist = outbound forever?`, invitación a un webinar:
*"Claude builds the prospecting list… Claude writes the outreach, lemlist handles the sending, the
replies and the follow-up, **at scale**"*. **Es automatismo + volumen en una sola frase**, las dos
promesas vetadas de `§7`. **Esto sube el veto de "estilo" a "posicionamiento":** no evitamos esas
frases por gusto, las evitamos porque son literalmente lo que dice el competidor y lo que 10
empresas del informe nombran como motivo para ignorar mensajes. **Cuando escribamos contra ese
discurso, tenemos la cita del 09/09 con fecha.**

**⭐ Hoppy Copy — nos regala un pilar y confirma el ninja desde fuera.** Herramienta de copy con IA.
Su correo del 31/08 es **una jugada de calendario servida en bandeja** (ver el pilar nuevo abajo), y
dentro lleva esta frase, que es nuestra doctrina escrita por otro: *"The strategic move: don't open
with your promotion. Open by giving readers language for a problem they already feel. Your offer
becomes relevant because you've helped them name the work in front of them."* **"Darle al lector el
lenguaje de un problema que ya siente" es la definición más limpia del echo marketing que hemos
leído**, y es exactamente lo que nuestro informe de demos permite hacer con 359 citas.

**⭐ Tendios Bid — la bienvenida de un SaaS B2B español, que es justo lo que `§5b` no tenía.** Correo
del 10/09, `Bienvenido a Tendios Bid, Javier`. Estructura: promesa en una línea (*"Hoy empiezas a
ganar más licitaciones con menos esfuerzo"*) → prueba social con cifra (*"+5000 empresas ya
confían"*) → **4 tarjetas de "¿cómo empezar?" con su enlace de acción cada una** → y el remate que
más nos sirve: **una salida para el que no quiere autoservicio**, *"Prefiero que un equipo dedicado
me enseñe a sacarle partido → Agendar una reunión"*. ⚠️ **Es el molde contrario al nuestro** (HTML
con tarjetas, 12 enlaces, cero voz) y no se copia el formato. **Lo que sí se roba es esa última
puerta:** en una bienvenida, el CTA secundario no es otro tutorial, es *"o te lo enseñamos
nosotros"*.

**🇪🇸 Sonia Ferrent — nuestro sector exacto en español (ventas B2B + IA), y trae un pilar que no
teníamos: la actualidad regulatoria.** Su correo del 08/09 va marcado `[BONUS]` y explica el
**Artículo 50 del AI Act**, que obliga a transparencia cuando se usa IA en el proceso de venta. Es
literalmente nuestro terreno y toca a nuestro comprador. ⚠️ **PENDIENTE · sin verificar por
nosotros:** ni el contenido del artículo, ni las fechas, ni las cifras de multa que ella cita se han
comprobado contra la fuente oficial. **No se usa ni una palabra de esto en un correo nuestro hasta
verificarlo** (`§7`). Lo que sí se queda de aquí es el **formato**: el correo fuera de cadencia,
marcado como bonus, sobre algo que acaba de cambiar en el sector del lector. Y su otro mecanismo
robable: **abrir confesando un error operativo propio** (*"Se me fue el cursor y pulsé enviar. ¡Un
fallo garrafal!"*).

**⚠️ Lavender — nos suscribimos a la que no era.** `§8` la tenía en la lista de pendientes junto a
Isra Bravo y CustomerTop, buscando la herramienta de email de ventas. Lo que llega es **The Lavender
Newsletter, una publicación queer local de Champaign-Urbana (Illinois)**: enlaces a noticias
municipales y del condado. No tiene nada que ver con nuestro género. **Se quita del corpus y la
suscripción correcta vuelve a la lista de pendientes.** Y la lección de intake: **una suscripción se
verifica leyendo el primer correo, no dándola por buena por el nombre.**

**🪦 ~~Content Playbook (Lara Acosta / Kleo) cerró.~~ 🔴 No cerró (`§8i`): era un descanso de 2 semanas y volvió el 27/09 como The B2B Creator.** Correo del 30/08, `📘 Good bye & thank you!`. ~~Baja
del corpus.~~

#### 🎯 LOS CUATRO PILARES CANDIDATOS QUE SALEN DE AQUÍ

> **Iker pidió esto explícitamente el 26/08** (*"no tenemos aún pilares de contenido para correos
> definidos"*) y hasta hoy solo estaba `§5-HISTORIA`. Estos cuatro salen de contar qué hace el
> corpus, no de inventar. **Los cuatro son n=0 igual que historia: son hipótesis con nombre, no
> receta** (`working-preferences §0c`), y abajo va el orden en que merece la pena probarlos.

**⛔ Y antes de los cuatro, el aviso que va primero:** los cuatro son **caminos a la misma puerta**,
no promesas nuevas (`§5`, "un solo producto, ángulos infinitos"). La promesa central sigue siendo la
identificación. **Un pilar que necesite un mensaje central nuevo está mal planteado y se tira.**

---

**🗓️ PILAR 5 · CALENDARIO (la fecha pone el dolor; el más respaldado de los cuatro, y el más barato)**

**La evidencia:** es el mecanismo más usado de toda la ventana. **RunnerPro cuelga los 11 correos de
"la vuelta de septiembre"**, EDEM los 2, Hoppy Copy dedica uno entero a explicar la jugada, SINGULARU
7, Isra abre uno con *"Hoy es día 1"* y otro con *"último día de mes"*, Juan con *"me he ido unos
días de vacaciones"*. **Nadie escribió un correo de calendario en las tres ventanas de agosto; en
esta lo hace todo el mundo.**

**Qué es:** el correo cuelga de una fecha que el lector ya tiene en la cabeza, no de una noticia
nuestra. Da tres cosas gratis: **(a) motivo para escribir sin tener novedad**, **(b) el dolor ya lo
pone el calendario** —no hay que argumentar que existe— y **(c) urgencia que no fabricamos
nosotros**, que es la única clase de urgencia que `§7` permite.

**Su mecanismo interno, copiado de RunnerPro:** la fecha abre, el dolor de la fecha es el cuerpo, y
**la lección es siempre "estructura contra euforia"**: *"No arranques septiembre con euforia.
Arráncalo con estructura. La euforia te dura una semana. La estructura te lleva hasta fin de año."*

**El calendario que nos toca a nosotros, y NO es el de vuelta al cole** (ese lo va a usar todo el
mundo y no es nuestro): **el calendario INDUSTRIAL.** Cierre de trimestre · presupuesto del año
siguiente (septiembre y octubre es cuando el director comercial pelea el suyo) · la temporada de
ferias de otoño · el cierre de ejercicio · agosto parado y la lista de septiembre igual de vacía que
en julio · enero, objetivos nuevos y la misma cartera de siempre.

**Remitente:** el segundo jefe o el primer jefe. **CTA:** suave. **Coste:** el más bajo después de historia, porque no
necesita ni verificar empresas ni inventar escena.
**⚠️ El riesgo, y hay que decirlo:** es el ángulo más manido de septiembre. **Lo que nos separa es
que la fecha sea de SU calendario laboral, no del calendario general.**

---

**💬 PILAR 6 · OBJECIÓN (la objeción, entera; el que más munición tiene y cero riesgo de inventar)**

**La evidencia:** Juan dedica un correo completo a **tres objeciones entrecomilladas como las dice el
lector** (*"Es que yo no tengo tiempo ahora mismo"*, *"Es que yo no sé escribir bien"*, *"Es que
todavía no tengo un negocio"*), cada una con su rebate y ninguna con venta. Juan otra vez con el
titular `"PERO A MÍ ME DA VERGÜENZA"`. Hoppy Copy lo formula como estrategia. Es `§8e` punto 2
(adelantarse a la ofensa) convertido en pilar en vez de en truco suelto.

**Qué es:** un correo = **una objeción real del informe de demos**, escrita con las palabras exactas
del cliente, reconocida antes de rebatirla, y rebatida sin pedir nada.

**Por qué este pilar es el mejor que tenemos, y es un argumento fuerte:**
- **Es el único con munición ilimitada y verificada.** `global §4.4b-MUNICIÓN` tiene **359 citas de
  77 empresas** del informe del 14/09. No hay que inventar la escena (`§7`) porque no hay escena: hay
  una frase que alguien dijo de verdad.
- **Es el echo marketing de `§5`, que lleva escrito desde julio y nunca se convirtió en pilar.** El
  hueco estaba abierto y este corpus lo cierra con el molde.
- **La objeción es, por definición, el dolor en sus palabras**, que es literalmente lo que pide Hoppy
  Copy: darle al lector el lenguaje de su problema.
- **Y encaja con nuestro veto más caro:** la objeción nº1 del informe (**la señal, 15 empresas**) es
  precisamente lo que no podemos usar para abrir. **En este pilar sí se puede nombrar, porque la
  posición no es prometerla: es darle la razón al que desconfía de ella** y llevarle a la
  identificación, que es lo que sí compramos que compra.

**La regla de entrada, la misma de siempre:** una objeción entra cuando el informe la respalda con
**3 empresas o más**. Con 1 o 2 es hipótesis y se anota el resultado en `historial-newsletter.md`.
**⚠️ El límite duro:** las citas son de reuniones privadas. **Se usa el CONTENIDO de la objeción,
nunca la cita atribuida ni el nombre de la empresa**, ni siquiera descrito ("una industrial de
Gipuzkoa que fabrica cierres" identifica). Eso es `§7` y no cambia.

**Remitente:** Iker (es él quien las oye en las demos). **CTA:** suave o ninguno.

---

**🩹 PILAR 7 · CICATRIZ (propia y con número pequeño; el que resuelve nuestro problema de cifras)**

**La evidencia:** Juan cuenta que tardó **3 horas** en escribir un email con todas las técnicas y
sacó **2 respuestas: un amigo vacilándole y una baja**. Y que el que reescribió en **25 minutos** sin
nada fue el mejor del mes. Juan otra vez: le roban **103€** de gasoil por no elegir surtidor. Isra
rompe su hora de 10 años y lo confiesa al día siguiente. `§8` ya lo llamaba *"autoridad por
cicatrices, no por púlpito"* y lo dejaba como cosa de Timepack: **son cuatro fuentes.**

**Y aquí está el motivo por el que este pilar es nuestro y no de nadie más:** `aboutme §1` tiene las
cifras de resultado marcadas `[PENDIENTE · sin origen documentado]` y `§7` prohíbe inventarlas. **Las
cifras de FRACASO no tienen ese problema: son nuestras, están medidas y están escritas.** La cuenta
cancelada al tercer envío con 0 denuncias de spam · **0 clics de 336 entregados** · 191 correos y
**0 respuestas** · el preheader duplicado durante 3 tandas porque nadie se mandó un test · 1 acierto
de 4 al predecir qué direcciones iban a rebotar. **Es el único pilar donde hoy podemos poner una
cifra propia y verificable sin un solo PENDIENTE**, y encima es el que más confianza compra en un
comprador industrial escéptico.

**El molde, de Juan:** cicatriz con número pequeño y humillante → lo que creía que fallaba → lo que
fallaba de verdad → la regla que salió → **nunca "y por eso somos mejores"**.
**⚠️ Los dos límites:** (a) una cicatriz que toque cómo tratamos datos de terceros no se cuenta
(`brand-voice §2c-DATOS`), y (b) la de la cuenta cancelada se cuenta **sin** decir que la lista no
tenía origen claro, que es exactamente lo que nos costó la cuenta (`§0b`). **Y la elección de qué
fracaso sale en público es de Iker, no mía.**

**Remitente:** el tercer jefe para las técnicas, Iker para las comerciales. **CTA:** ninguno o de respuesta.

---

**📑 PILAR 8 · ANZUELOS (antes "las fascinaciones"; el correo de relleno de calidad, para sostener cadencia)**

**La evidencia:** **5 de los 20 correos de Isra** son solo una lista de bullets de curiosidad con su
destino. Cero historia, cero cuerpo. Y él es el que más sabe de esto de todo el corpus.

**Qué es:** el correo es una lista de 8-10 líneas, cada una **una promesa de curiosidad con su gap
abierto**, y todas apuntan al mismo sitio. Para nosotros el destino no es un capítulo: es el
diagnóstico, un recurso de `neety.com/academia` o la demo. *"— Por qué la lista que compraste el año
pasado ya no sirve, y no es por los correos rebotados."*

**Para qué sirve de verdad, y es honesto decirlo así: es el correo que se manda cuando no hay nada
que contar** y aun así toca cumplir la cadencia, que es el problema real de una newsletter semanal
(`§5`: una lista abandonada muere). **Es el más barato de todos y el único que no necesita idea.**
**⚠️ Y es el que más rápido se gasta:** dos seguidos y el lector ve el truco. Uno cada 6-8 correos.

**Remitente:** cualquiera. **CTA:** el enlace repetido al final, como Isra.

---

#### 🔢 EL ORDEN EN QUE MERECE LA PENA PROBARLOS, y por qué NO los cuatro a la vez

**⛔ El aviso que va antes de la recomendación:** hoy la lista son **46 contactos** tras la limpieza
del 28/08 (`historial-newsletter`), y `§5-HISTORIA` sigue en **n=0**. **Con 45 destinatarios ningún
pilar se va a poder validar: un pilar bueno y uno malo dan el mismo número.** Añadir cuatro pilares
ahora no es diversificar, es **quedarse sin poder atribuir nada cuando la lista crezca**. Así que la
recomendación es de orden, no de lanzamiento:

| orden | pilar | por qué ese |
|---|---|---|
| 1º | **6 · OBJECIÓN** | munición verificada, cero invención, y cierra el hueco del echo marketing que lleva abierto desde julio |
| 2º | **5 · CALENDARIO** | el más respaldado del corpus y el más barato, y el reloj no espera: septiembre y el cierre de trimestre se pasan |
| 3º | **7 · CICATRIZ** | el único con cifras propias, pero necesita el OK de Iker sobre qué fracaso se cuenta en público |
| 4º | **8 · ANZUELOS** | solo cuando la cadencia apriete. No es un pilar de mensaje, es un pilar de ritmo |

> 🆕 **2026-09-21 (`§8h`): el 9 · la receta regalada entra 3º**, por delante de la cicatriz: no necesita el OK de Iker sobre qué fracaso contar y tiene detrás la mitad de la semana de RunnerPro. La cicatriz y las fascinaciones bajan un puesto.

**Y lo que hay que medir en los cuatro es lo mismo que en historia** (`§5-HISTORIA`): clics al enlace
y respuestas, **nunca aperturas**. La apertura la decide el asunto; el pilar se juega el cuerpo.

---

### 8h · ⭐ QUINTA VENTANA — 24 newsletters, 10 remitentes, 7 días (15-21 sep 2026, analizado el 2026-09-21)

ZIP `newslettershasta21sep.zip`, 28 ficheros. **Fuera del conteo (4):** 2 recordatorios automáticos
de Luma (`Marc Ploot`, un webinar al que estaba apuntada la cuenta), 1 aviso de notas de Substack y
**1 de The Lavender Newsletter, que sigue llegando el 18/09** (la suscripción mala de `§8`, sin
rehacer). **Dentro (24):** **Isra Bravo (7)**, **SINGULARU (5)**, **RunnerPro (4)**, **Juan
Domínguez (2)**, Sonia Ferrent (2), Hugo López (1, **vuelve tras semanas callado**), BOGA/EDEM (1),
Cosas de Freelance (1), Kieran Flanagan (1). **No llegó nada de lemlist, Hoppy Copy ni Tendios.**

**Método, para que no se repita `§8g`:** las horas se han pasado a hora española (CEST, +02:00)
desde el `Date` de cada fichero, y **la única rara se ha contrastado con la cabecera `Received` de
Google**, que es de otro servidor. Las cifras de ritmo salen de un script sobre el texto plano.

#### ⏰ LAS HORAS: el bloque de las 15:00 aguanta una quinta semana, con dos matices

| remitente | hora española | de cuántos |
|---|---|---|
| **RunnerPro** | **15:00-15:08** | 4 de 4, domingo incluido |
| **Isra Bravo** | **15:29** | **6 de 7** |
| **Juan Domínguez** | **16:02** | 2 de 2 |
| BOGA/EDEM | 12:04 | 1 de 1 (ya iba a las 12:03) |
| Cosas de Freelance | 08:01 | 1 de 1 |
| SINGULARU | 11:30 · 10:30 el domingo · **11:47 · 12:32** | 3 de 5 en su minuto |
| Hugo López | 14:23 | vuelve, sin hora fija todavía |

- **La excepción de Isra, comprobada y SIN explicar:** el lunes 21/09 salió a las **03:29
  españolas**. No es un error de lectura: la cabecera `Received` de Google dice `Sun, 20 Sep 2026
  18:29 -0700`, que es lo mismo. **Es su segunda salida de hora en dos ventanas** (la otra, el 12/09
  a las 11:22, la explicó él al día siguiente). **No se teoriza el porqué**: si la explica en el
  correo siguiente, se apunta aquí. ✅ **Explicada por él el mismo 21/09 a las 15:29 (`ERROR 03:27`):
  programó AM en vez de PM (`§8i`).**
- **SINGULARU rompe su minuto por primera vez** (11:47 y 12:32, en rebajas). Es el único de todo el
  corpus sin autor persona, y es también el primero que pierde la hora.
- ⭐ **Una variante de la constancia que no teníamos: DECLARAR la cita.** Cosas de Freelance abre
  con *"todos los jueves a las 8:00 te escribo"* y llega a las 08:01. **La hora fija no solo se
  cumple: se le dice al lector**, y así el correo se convierte en una cita que él espera.

**⛔ Lo que no cambia:** nuestras 09:01 (`§5`). El test pendiente sigue siendo `09:01 contra 15:01`.

#### 🔴 EL ASUNTO: LA MEDIANA VUELVE A 36, Y ESO CORRIGE LA LECTURA DE `§8g`

| ventana | n | mediana caracteres | mediana palabras |
|---|---|---|---|
| Timepack | 353 | 43 | 8 |
| 4-10 ago | 32 | 36 | 7 |
| 11-17 ago | 39 | 36 | 7 |
| 26 ago - 14 sep | 75 | 31 | 5 |
| **15-21 sep (esta)** | **24** | **36** | **7** |

**Solo los remitentes-persona (n=18): 37 caracteres y 8 palabras.** El p90 es 47 y el máximo 83
(Kieran, en inglés). **`§8g` escribió que el asunto "sigue encogiendo" y que la diana ya eran 31.
Con una ventana más, no: el 31 fue una ventana, y la banda estable es 31-37.** La regla de apuntar a
≤40 (`§2`) sigue exactamente igual. **Lo que cae es perseguir el 31.**

- **Emoji:** solo SINGULARU, las dos de Substack y los recordatorios de Luma. **Remitentes-persona
  de texto: cero, por quinta vez.**
- **Punto final:** `Cómo conseguir suscriptores.` (3 palabras, dentro de la regla de `§2`) y **`La
  canción que no suena en la radio.` (EDEM, 8 palabras)**. Es el primer asunto largo con punto que
  vemos de un remitente bueno. **Uno solo no mueve la regla de ≤4 palabras.** Se anota por si se
  repite.
- **La mayúscula como golpe:** `GRACIAS` (asunto de una palabra, Isra) · `De aquí NO.`. Cabe en la
  regla de ≤1 del validador.

**⭐ LOS 5 MOLDES DE ASUNTO NUEVOS, en orden de lo que nos sirven:**

| molde | literal | qué hace | versión Neety (para inspirar, no para calcar) |
|---|---|---|---|
| ⭐⭐ **La pregunta del lector, que el cuerpo tumba** | `Cómo conseguir suscriptores.` → en el cuerpo: *"No es esa la pregunta."* | parece un tutorial y es una corrección. Abre el que se hace esa pregunta, que es justo el que la tiene mal planteada | `cómo conseguir más leads.` → *"no es esa la pregunta"*. Es el pilar 3 de `§5` entrando por la puerta del lector |
| ⭐⭐ **Oficio + "me ha hecho una pregunta"** | `Una ginecóloga me ha hecho una pregunta` | personaje con oficio, sin nombre, y un gap que es la pregunta | `un director de exportación me hizo una pregunta`. **La pregunta sale del informe de demos** (`§5-ECO`) y el oficio no identifica a nadie (`§7`) |
| ⭐ **Pregunta + respuesta negada** | `¿De dónde nace la confianza? De aquí NO.` | la negación cierra una puerta y deja las demás abiertas | `¿de dónde sale un cliente nuevo? De la feria no.` |
| ⭐ **Número + sustantivo, sin verbo** | `27 personas interesadas` | una cifra que suena a caso real y ninguna pista del final | (con cifra propia y verificada, `§7`) |
| **Asunto partido en dos con el preheader** | `Mi Sistema para ser más disciplinado` + preheader `(sin esfuerzo)` · `Cada vez admiro menos a la gente que factura millones` + `Y admiro a este tipo de gente` | **el paréntesis del segundo golpe (`§2`) ya no va en el asunto: va en el preheader**, que se lee justo detrás | encaja con nuestro `previewText`: el preheader como segunda mitad de la frase del asunto, no como resumen |

⚠️ **El segundo molde lleva trampa:** `sin esfuerzo` es una promesa vetada en nuestro validador
(`§7`). Juan la usa porque vende productividad; **nosotros solo le copiamos el mecanismo, no las
palabras.**

#### ⭐ EL CUERPO: lo que se confirma y lo que se matiza

- **Isra, 100% líneas sueltas por quinta vez** (7 de 7). **Juan:** 47% líneas sueltas, **33% bloques
  de dos**, 7% de tres. Es la segunda ventana seguida con Juan por encima del 25% de bloques de dos
  (`§8g`: 28%), y sigue respaldando la prioridad de `§3` desde fuera. **RunnerPro no se ha podido
  medir esta vez**: su texto plano mete espacios en blanco entre párrafos y los bloques no se separan
  con fiabilidad. Se mide en la ventana siguiente desde el HTML.
- **Longitud estable:** Isra 292-377 palabras · RunnerPro 358-385 · Juan ~600. **La banda de 300-450
  de `§8` aguanta por quinta vez.**
- **Posición del enlace:** Isra 79-96% · RunnerPro 81-84% · Juan 93% en el correo que lo lleva, y el
  otro no lleva enlace. **Igual que en `§8g`**, y nuestro dato (`§5-NINJA-POSICION`) sigue mandando
  sobre él.
- **PD:** RunnerPro 4 de 4 con **Pd + Pd2** · Isra 5 de 7. **Cero `P.S.`**, por quinta vez.

**⭐⭐ LOS 12 MECANISMOS NUEVOS QUE MERECEN ROBARSE:**

1. **⭐ UNA palabra en mayúsculas en el cuerpo, y es la del giro.** RunnerPro 4 de 4: `VEINTE`
   minutos · correr por `SENSACIÓN` · correr más `BARATO` · le faltaba `VARIEDAD`. Isra 5 de 7:
   `PRECIOSO`, `INCAPACES`, `CUALQUIERA`, `TAMBIÉN`. **Nunca dos** en los dos remitentes de texto
   puro (Juan sí mete varias, pero en titulares de sección). **La mayúscula no grita: marca la
   palabra en la que gira el correo.** `§2` ya lo tenía para el asunto; **en el cuerpo no había
   regla, y ahora está en `validar-email.py`: aviso a partir de dos.**
2. **⭐ La lista de excusas en su voz + `Te lo compro todo.`** RunnerPro: *"Ya sé lo que estás
   pensando. Que tú corres, que no quieres ir al gimnasio, que no tienes tiempo y que bastante haces
   con salir tres días. / Te lo compro todo. / Por eso no te voy a pedir una hora ni un gimnasio. /
   Te pido VEINTE minutos."* **Lector ventrílocuo (`§3`) + concesión total + rebaja de expectativa
   (`§8f`) en cuatro líneas.** La concesión es lo nuevo: no rebate ni una excusa, **las da todas
   por buenas**, y así la petición pequeña ya no tiene contra qué chocar. Versión Neety: *"Que ya
   tenéis CRM, que el comercial conoce el sector, que no hay tiempo para otra herramienta. Te lo
   compro todo."*
3. **⭐⭐ Se regala el QUÉ entero y se vende el CUÁNDO y el PARA TI.** RunnerPro da la rutina
   completa, **5 ejercicios numerados con series y repeticiones**, y solo después: *"Si quieres los
   días concretos, las repeticiones y que se ajuste solo según cómo llevas la semana, eso ya lo hace
   tu plan."* **El lector se va con la receta aunque no pague**, que es la regla de `§8d` (*"el
   enlace llega después de regalar la victoria"*) llevada al extremo. ⚠️ **Y la frase que no se
   copia es justo la del puente:** `que se ajuste solo` es la promesa de automatismo vetada (`§7`).
   Nuestro puente habla de **identificación**: el método para encontrarlas a mano, gratis; **las
   empresas de tu caso ya encontradas y con la persona de dentro**, en el diagnóstico.
4. **⭐ El autodiagnóstico de 30 segundos, dentro del cuerpo.** *"Cuenta tus pasos durante 30
   segundos y multiplica por dos. Ese es tu número."* Y la regla que va después: *"Si sale por debajo
   de 165…"*. **Es el primo de `§8g` punto 5 (contestar con un número), pero sin pedir respuesta:
   el lector se mide solo, ahora, y sale con un dato suyo.** Versión Neety: *"Cuenta las empresas a
   las que llamó tu equipo el mes pasado que no estaban ya en tu lista de enero. Ese es tu
   número."* ⚠️ **Sin afirmar qué le va a salir** (`§7b`): la regla del número la pone el correo,
   el número lo pone él.
5. **⭐⭐ El caso del evento, un correo por caso.** Isra vendió **La Firma del domingo 27** con **4
   correos de 7**, y cada uno entra por **UN caso que se analizará allí**: la inmobiliaria que cobra
   el doble que su competencia, los 27 interesados que no hicieron clic, el que quiere más
   suscriptores, la ginecóloga con 3 opciones. **Esqueleto:** `Mira.` → el caso en tres líneas → la
   respuesta obvia descartada → *"no te cuento más. Hasta el domingo."* → enlace → PD con la fecha
   límite. **Es `§5` (un producto, ángulos infinitos) aplicado a una cuenta atrás.** Para nosotros:
   **el molde de los correos previos a un evento o a una ventana de demos.** Llega tarde para el
   del 24/09 y a tiempo para el siguiente.
6. **⭐ Las tres opciones, y la tercera no se cuenta.** *"Una, es una alternativa vulgar. La
   descartamos. / La otra es totalmente equivocada, aunque no lo parezca. Le dará más trabajo, pero no
   más dinero. Esta es la que casi todo el mundo elige. / Y hay una tercera…"* **La del medio es la
   que hace el lector**, y por eso le duele. Versión Neety, pilar calendario: *para llenar el embudo
   del último trimestre hay 3 opciones: comprar una base (vulgar), poner a más gente a buscar (más
   horas, no más pedidos, y es la que casi todos eligen) y una tercera.*
7. **⭐ `27 personas interesadas… ninguna hizo clic`.** El caso de Isra es, casi palabra por
   palabra, **el nuestro**: aperturas del 29-36% y 0-3 clics de lead en 45 entregados
   (`historial-newsletter`). **Su hipótesis:** *"un mercado que tiene interés, pero no suficiente
   urgencia para pagar"*. ⚠️ **Es la hipótesis de otro sobre un caso de otro, no un diagnóstico
   nuestro**, y con 45 destinatarios no se puede separar de las otras (`§5-NINJA-POSICION`). Se
   apunta porque **da un contendiente que no teníamos**: el problema puede no ser el sitio del
   enlace sino **que el correo no ponga urgencia**, y eso sí se puede probar con el pilar calendario.
8. **La cita del cliente: el punto bajo o un resultado PEQUEÑO, nunca el grande.** Afina `§8g` punto
   3. Esta semana: Pablo *"corro más que nadie de mi grupo y soy el más lento"* (punto bajo) ·
   Marta *"no voy más rápido, pero llego entera al final"* (resultado modesto, con un **pero**
   dentro). **La cifra grande la dice siempre el narrador:** *"En nueve semanas se quitó casi un
   minuto por kilómetro."* En boca del cliente sonaría a testimonio comprado.
9. **🔴 Y LA CITA REPETIDA, que es el aviso más útil de la ventana.** RunnerPro, 16/09: María,
   *"voy igual de rápido pero llego entera"*. RunnerPro, 21/09: Marta, *"no voy más rápido, pero
   llego entera al final"*. **La misma frase con otro nombre, a 5 días.** Y `María` ya había salido
   el 26/08 (`§8f`). **Es lo que delata una historia inventada**, y el que lee dos correos seguidos
   lo ve. Consecuencia para nosotros en `§7`: **antes de escribir una cita o un nombre inventado, se
   busca en `corpus-correos-enviados.md`.**
10. **La PD cambia de trabajo cuando se acaba el reto.** En agosto el Pd2 de RunnerPro era un
    contador serial (`§8e`, `§8f`). Acabado el reto, **las PD pasan a ser consejos de uso**: *"Pd: si
    solo te quedas con una idea de este email, que sea esta:"* (un resumen en una línea) · *"Pd2: si
    solo puedes hacer uno de los cinco, haz el puente de glúteo"* (la versión mínima). **Y cuando el
    correo es historia, el Pd2 cierra la escena**: *"Pablo sigue corriendo cuatro días. Lo único que
    cambió fue el orden."* **Es exactamente nuestra PPD de `§5-HISTORIA`**, ahora confirmada desde
    fuera.
11. **Lo que va DETRÁS del enlace, en dos formas.** `§5-NINJA-POSICION` dice que detrás del ninja
    tiene que quedar cuerpo, pero no decía cuál. Esta ventana trae dos: **Juan** cierra con una línea
    de *"podrías ser tú"* en broma (*"Y si eres de los que tiene un Notion precioso con 74 tareas
    atrasadas… Este vídeo te va a venir bien"*) y **EDEM** remata la metáfora del principio (*"imagina
    descubrir demasiado tarde… esa 11 que, encima, era malísima y duraba siete minutos"*). **Las dos
    dan una última razón para volver a subir al enlace**, y ninguna vuelve a pedirlo.
12. **El enlace que elige a quién va.** EDEM: *"Y si has entendido lo de M&A a la primera, te dejo
    un enlace pensado específicamente para quienes participan, lideran o tienen que tomar
    decisiones en…"* **El enlace se presenta como para unos pocos, y el que se reconoce clica
    sintiéndose elegido.** Y el tecnicismo, explicado en la misma línea: *"(M&A: comprar, vender o
    fusionar empresas. Dicho rápido.)"*. ⚠️ **No sustituye a nuestro ninja** (su primera línea
    cuelga del asunto, `§5-NINJA`); se anota como variante de la línea de arriba.

**Y dos confirmaciones de mecanismos que ya teníamos:**
- **La costura nombrada, por segunda vez y de nuevo de EDEM**, ahora ANTES del giro: *"Y hoy en
  día… (ahora viene el girito)…"*. En `§8g` punto 10 iba después. **Las dos posiciones valen.**
- **El chiste que se desactiva en la línea siguiente.** Hugo: *"Me he levantado con una resaca
  increíble. / Resaca emocional, me refiero."* Isra: *"¿Impotencia eréctil? / No…"*. **La segunda
  línea deshace el malentendido que la primera ha provocado a propósito.** (El registro de Isra no
  se copia, `§8f` punto 6; el mecanismo de Hugo sí.)

#### ⭐⭐ EL MOLDE DEL CORREO DE DESPUÉS DE UN EVENTO — y el nuestro es el jueves 24/09

**Hugo López volvió el 21/09 tras semanas sin escribir, y el correo es la crónica de su evento del
fin de semana.** Es el único correo post-evento de las cinco ventanas y llega justo cuando nos
hace falta: **NEETY FORWARD es el 24/09** (`project-evento-septiembre`).

**Su esqueleto, literal:**
1. **Un chiste que se deshace en la línea 2:** `Me he levantado con una resaca increíble.` →
   `Resaca emocional, me refiero.`
2. **Admite el silencio antes de que se lo digan:** *"Ya sé que llevo semanas desaparecido por aquí.
   / Y hay un motivo gordo detrás."*
3. **La cifra de lo que pasó:** *"Vinieron más de 700 personas"* y el tiempo que costó montarlo
   (*"desde noviembre. Casi un año."*).
4. **Una idea del evento, no un resumen:** *"lo que más les llamó la atención no solo fue el
   contenido, fue la narrativa… Esa capa casi nadie la trabaja."*
5. **Las gracias, sin pedir nada:** *"Solo quería darte las gracias por seguir ahí."*
6. ⭐ **El condicional para el que vino y el que no:** *"Y si pudiste venir… Ojalá lo disfrutaras
   tanto como nosotros."* **Es nuestra regla `§7b` escrita por otro:** no afirma si el lector vino, y
   así el correo vale igual para las dos listas.
7. **Cero enlaces.** Solo el de baja.
8. **La PD que confiesa y deja un bucle abierto:** *"La primera edición… la montamos medio a lo loco…
   Y es justo lo que quiero contarte con calma pronto."*

**Isra hizo lo mismo en pequeño con `GRACIAS` (16/09):** abre con `Hola.` (rompe su `Mira.` de
siempre, y eso ya avisa de que el correo es otra cosa), pega el mensaje de otra persona agradeciendo
lo que hicieron sus lectores, y cierra sin enlace: *"Llevo 10 años escribiendo a diario. Me quedan
otros 1000."*

**⚠️ Lo que hay que resolver ANTES de escribir el nuestro, y no es de estilo:**
- **La cifra de asistentes tiene que ser de gente que VINO.** El contador de Luma (`§7b`) da
  **inscritos**, no asistentes, y en un evento con aprobación la diferencia puede ser grande. **Se le
  pide a Iker la cifra real de la sala.** `Vinieron 65` con 45 en la sala es un dato falso (`§7`).
- **Las personas y empresas que aparezcan** (ponentes, mesa redonda) **siguen el filtro de las
  menciones de `CLAUDE.md`** y el OK que gestiona el primer jefe (commit del 18/09).
- **Remitente:** el primer jefe, que es quien firmó el correo 3 del evento. **Kaixito no**: el tono del correo
  es de gratitud y la mascota lo convertiría en gag.
- **Día:** el 25/09 cae en viernes. El `§5` no veta el viernes para un correo suelto, solo para la
  última tanda. **Se decide con Iker**, no se da por hecho.

#### 🧩 LOS PILARES DE LA SEMANA, contados

| remitente | qué pilares usó | lo que dice |
|---|---|---|
| Isra (7) | **4 casos del evento** · 2 del libro · 1 de gracias sin enlace | con fecha a la vista, **el pilar lo pone la fecha** y el ángulo lo pone cada caso |
| RunnerPro (4) | **2 consejos con receta** · 1 historia de cliente · 1 reflexión personal de domingo | la mitad de la semana es **enseñar algo que se puede hacer hoy** |
| Juan (2) | 1 reflexión **sin enlace** · 1 reflexión que lleva a su vídeo semanal | se reparte igual que en `§8g`: la mitad no vende |
| Hugo (1) | crónica del evento, sin enlace | el correo de después de una fecha no vende |
| EDEM (1) | anécdota con su hija → programa de M&A | historia personal con giro nombrado |

**🆕 Y DE AQUÍ SALE UN CANDIDATO MÁS, el 9:**

**🧰 PILAR 9 · RECETA (la receta regalada; candidato, n=0, como los otros cuatro)**
- **La evidencia:** 2 de los 4 correos de RunnerPro de esta semana, y es el mismo molde las dos
  veces (fuerza y cadencia). Timepack ya tenía el how-to en el 22% de sus asuntos (`§2`).
- **Qué es:** el correo enseña un método entero y utilizable (pasos numerados, con cifras), incluido
  **cómo medirse** (punto 4), y **el producto es aplicarlo a SU caso**, no el método.
- **Por qué no es el pilar 1 (el dolor):** el 1 hace consciente el problema; este **lo resuelve a
  mano** y deja que el lector descubra lo que cuesta hacerlo cada semana.
- **⛔ El límite, y es el que más fácil se cruza:** el puente no puede prometer que "se ajusta solo"
  ni que "lo hacemos por ti" (`§7`, automatismo). **La receta es cómo encontrar empresas a mano; lo
  que se vende es la identificación ya hecha para su caso**, con la persona de dentro.
- **⛔⛔ EL REMITENTE NUNCA DICE QUE HOY LO HACE A MANO (2026-10-13, correo 8).** La primera versión ponía en boca del tercer jefe `Antes de programar una búsqueda, la hago así a mano.` el equipo: *"¿por qué vamos a estar a día de hoy programando búsquedas de clientes potenciales a mano si tenemos nuestra propia herramienta que lo soluciona?"*. Es el autogol de `global §4.4b-AUTOGOL`: la receta manual contada como el método de la casa HOY dice que el producto no nos sirve ni a nosotros. **La receta a mano se cuenta como ORIGEN** (`brand-voice`, canónico, 01/10): así se hacía antes de que existiera el software → `Antes de programar nuestro buscador, lo hacíamos así a mano.` Y detrás del enlace, donde la receta enseña su límite, una línea que deja ver que el producto nació para eso sin prometer automatismo: `Encontrar esas fue lo que más nos costó programar.` **Así la receta vende la herramienta de forma indirecta**, que es su trabajo.
- **Remitente:** el tercer jefe (es el pilar más técnico de los cinco candidatos) o Iker. **CTA:** el ninja,
  después de la receta.
- **En el orden de `§8g`, va 3º, por delante de la cicatriz:** no necesita el OK de Iker sobre qué
  fracaso contar, y tiene la mitad de la semana de RunnerPro detrás.

#### ⛔ Lo que NO se copia de esta ventana
- **Las erratas**, que siguen: `está asociada` por *esta*, `hacho`, `uqe`, `uan`, `bien ayudarte`
  (Isra) · `vivecon`, `ansiedadque`, `queno`, `semanahe` (Juan, el editor pega las palabras).
- **El testimonio con coletilla de Isra:** *"Pd2: 'Isra, por favor, no dejes nunca la firma'. Imanol
  C. / \*Este testimonio podría ser mentira, pero no lo es."* **El mecanismo es bueno** (la broma
  desactiva la sospecha de testimonio inventado), **pero nosotros no tenemos testimonios
  publicables**: las citas del informe son de reuniones privadas (`§5-ECO`). **Sin permiso escrito
  del cliente, no existe.**
- **La política y los ataques personales de Isra.** Igual que en `§8g`.
- **El año de la fuente en el cuerpo** (Kieran: *"Gartner's 2026 CMO survey"*). En nuestro cuerpo va
  el nombre y nunca el año (`global §3.5b`).
- **El lanzamiento de Sonia Ferrent:** 131 palabras, dos exclamaciones y un emoji en el asunto
  (`¡Ya está aquí: Hackea tus Ventas! 🚀`), *"Early Bird"* y *"yo no le daría demasiadas vueltas
  😜"*. Es **nuestro sector y nuestro comprador en español**, y es el lanzamiento más flojo de las
  cinco ventanas al lado del de Hugo (`§8c`) o de la cuenta atrás de Isra de esta semana.
- **Cosas de Freelance:** *"Si quieres hablar conmigo no contestes a este correo"*. **Es lo contrario
  de lo que queremos** (`§0`: la respuesta es el objetivo secundario y mejora la entrega), y lo
  hace con 43 enlaces y un bloque de patrocinio. Sí vale su línea 1, que declara la cita (arriba).

#### 🔔 Y UN APUNTE OPERATIVO PARA EL EVENTO, que viene de los recordatorios de Luma
Luma manda solo, a cada inscrito, **dos correos automáticos: uno a las 24 h y otro 1 h antes**, con
el asunto `⏰ {título del evento} empieza mañana` y `… empieza dentro de 1 hora` (medido en un evento
de las 16:00: salieron a las 16:00 del día antes y a las 15:01). **Consecuencias para NEETY FORWARD:**
el inscrito ya recibe dos recordatorios con el nombre del evento en el asunto, así que **un tercero
nuestro el mismo día sobra** y cuenta como ruido para él. Lo que sí le falta a la lista es **el
correo de después** (arriba), porque Luma no lo manda.

---

### 8i · ⭐ SEXTA VENTANA — 21 newsletters, 8 remitentes, 7 días (21-27 sep 2026, analizado el 2026-09-28)

ZIP `newslettershasta28sep.zip`, 24 ficheros. **Fuera del conteo (3):** 1 aviso de notas de Substack,
**1 de The Lavender Newsletter (tercera semana llegando la mala)** y **1 correo de ciclo de vida de
Kakiyo**, que no es newsletter y se analiza aparte porque es competencia. **Dentro (21):** **Isra
Bravo (7)**, **SINGULARU (4)**, **RunnerPro (3)**, **Juan Domínguez (3)**, BOGA/EDEM (1), Content
Playbook (1, **vuelve**), Sonia Ferrent (1), Cosas de Freelance (1). **No llegó nada de** Hugo López
(volvió el 21/09 y vuelve a callar), Kieran Flanagan, lemlist, Hoppy Copy ni Tendios.

**Método, igual que `§8h`:** horas pasadas a +02:00 desde el `Date`, cifras de ritmo con script sobre
el texto plano. **Y se cierra el pendiente de `§8h`: el ritmo de RunnerPro ya se ha medido.** Su
plantilla separa los bloques con una línea de espacios duros (`\xa0\xa0`) y los párrafos de dentro con
una línea vacía; separando por la primera sale limpio.

#### 🔴 DOS CORRECCIONES A LO ESCRITO, antes que nada

1. **Content Playbook NO cerró.** `§8` y `§8g` leyeron el asunto `📘 Good bye & thank you!` (30/08)
   como cierre. **El cuerpo decía otra cosa:** dos semanas de descanso y vuelta el domingo 20/09.
   Volvió el 27/09, una semana tarde, **renombrada The B2B Creator**, y abre confesándolo: *"Oops! I
   said we'd take 2 weeks off. We took 3."* **Vuelve al corpus.** Es la regla de intake de Lavender
   (`§8`) al revés: **una baja tampoco se da por buena por el asunto. Se lee el cuerpo.**
2. **La salida de Isra a las 03:29 del 21/09 (`§8h`, "sin explicar") la explica él.** Ese mismo día,
   a las 15:29, manda `ERROR 03:27`: *"por error mío… mi email ha salido a las 03:27h pero AM en vez
   de PM"*. **Un AM/PM al programar.** Lo reescribe y lo manda a su hora el mismo día. **Pendiente
   cerrado sin haber teorizado nada, que era lo que pedía `§8h`.** Dos salidas de hora en tres
   semanas, y las dos las ha confesado él.

#### ⏰ LAS HORAS: sexta semana del bloque de las 15:00, y aparece el DÍA fijo

| remitente | hora española | días | de cuántos |
|---|---|---|---|
| **RunnerPro** | **15:00-15:07** | mié · vie · dom | 3 de 3 |
| **Isra Bravo** | **15:29** | los 7 | 7 de 7 |
| **Juan Domínguez** | **16:01-16:02** | lun · mié · vie | 3 de 3 |
| BOGA/EDEM | 12:03 | martes | 1 de 1 |
| Cosas de Freelance | 08:01 | jueves | 1 de 1 (y lo vuelve a declarar en la línea 1) |
| SINGULARU | 11:30 · 11:31 · 10:31 dom · **12:05** | mar · mié · jue · dom | 3 de 4 en su minuto |
| Content Playbook | 16:17 | domingo | antes del parón salía a las 15:01 |
| Sonia Ferrent | 09:57 | viernes | sin hora fija |

- **⭐ Lo nuevo: la constancia no es solo de minuto, también es de DÍA.** Juan manda **lunes,
  miércoles y viernes**; RunnerPro **miércoles, viernes y domingo** (con algún lunes: el 21/09).
- **⭐⭐ Y RunnerPro reserva el domingo a UN pilar.** Los tres domingos que tenemos documentados con
  texto (23/08, 20/09 y 27/09) son **reflexión personal en primera persona**, abren con `Domingo.` y
  los dos últimos lo llevan **también en el asunto** (`Domingo. El día que dejé el reloj en casa` ·
  `Domingo. Yo empecé a correr para adelgazar`). **El lector sabe qué correo le llega antes de
  abrirlo.** Nosotros mandamos uno por semana y ese recurso no nos aplica hoy. **Si algún día pasamos
  a dos, el equivalente es un día fijo para un pilar**, no dos días al azar.
- **⛔ Lo que no cambia:** nuestras 09:01 (`§5`). El test pendiente sigue siendo `09:01 contra 15:01`.

#### ✉️ EL ASUNTO: la banda aguanta, y esta semana nadie pregunta

| ventana | n | mediana caracteres | mediana palabras |
|---|---|---|---|
| Timepack | 353 | 43 | 8 |
| 4-10 ago | 32 | 36 | 7 |
| 11-17 ago | 39 | 36 | 7 |
| 26 ago - 14 sep | 75 | 31 | 5 |
| 15-21 sep | 24 | 36 | 7 |
| **21-27 sep (esta)** | **21** | **30** | **6** |

**Solo los remitentes-persona (n=16): 33 caracteres y 7 palabras.** Dentro de la banda 31-37 de `§8h`
por segunda vez. El 30 del total lo bajan los 4 de SINGULARU (12-30 car). **La regla de ≤40 (`§2`) no
se toca.** Isra sale **bimodal**: `2 mujeres` (9), `ERROR 03:27` (11), `Ganador del concurso.` (21)…
y `El peligro de pagar para que más gente vea algo que todavía no sabes vender` (75), el más largo de
la ventana y por encima de nuestro techo de 62.

- **🔴 CERO asuntos con `?` en 21.** En `§8g` eran el 5%. **Choca con nuestra hipótesis de
  `historial-newsletter` (correo 5)**, que dice que nuestros dos asuntos que más abrieron son
  preguntas cortas en 2ª persona. **No se corrige nada:** son listas distintas, la nuestra es n=2
  contra n=2, y nuestro dato gana al corpus. **Se apunta que la pregunta es terreno nuestro, no del
  corpus**, y que por eso no hay de dónde copiarla: se prueba con nuestras cifras.
- **Punto final:** `Cambiamos.` (1 palabra) y `Ganador del concurso.` (3). **Los dos dentro de la
  regla de ≤4 palabras de `§2`.**
- **⭐ NUEVO: el punto DENTRO del asunto, que lo parte en dos golpes.** `Domingo. Yo empecé a correr
  para adelgazar` (RunnerPro) · `Último día. Y 9 poderosas razones` (Isra). **La primera mitad es una
  micro-apertura subida al asunto** (RunnerPro abre el cuerpo también con `Domingo.`), y la segunda
  abre el gap. Es el asunto de una palabra de `§8e` con la explicación pegada detrás.
- **⭐ El asunto + preheader como dos mitades de una frase ya es SISTEMA, no un caso.** `§8h` lo
  vio una vez. Ahora Juan lo hace **en los 3 correos de la semana** (5 de 5 en dos ventanas) y EDEM
  también:

| asunto | preheader |
|---|---|
| `Mis amigos no saben a qué me dedico` | `Y me da bastante igual` |
| `Si nadie te valora` | `¿cuánto vales?` |
| `Hacemos un Podcast en directo este viernes (Madrid)` | `Últimas entradas!` |
| `Cambiamos.` (EDEM) | `Lo fácil sería dejarlo todo cómo está.` |

  **Es exactamente lo que hizo nuestro correo 5** (`tú lo abrirías?` + `Yo tampoco. Y eso que me
  dedico a esto.`). Queda confirmado desde fuera. **Y la otra forma, la de Isra y RunnerPro: NO
  llevan preheader**, y el cliente de correo enseña la primera línea, que es su micro-apertura
  (`Mira.`, `Escúchame.`). **Las dos valen. La que no aparece en ningún remitente bueno es el
  preheader que resume el correo.**
- **Emoji:** SINGULARU (4 de 4) y Content Playbook. **Remitentes-persona: cero, por sexta vez.** Sonia
  Ferrent lo lleva **en el nombre del remitente** (`Ventas con Sonia Ferrent 🚀`), no en el asunto.

**🧠 LAS PALANCAS NUEVAS DE ESTA SEMANA** (se suman a la tabla de `§8g`; las versiones Neety son para
inspirar, no para calcar, y cualquier cifra o fecha pasa por `§7`):

| palanca | literal | qué activa | versión Neety |
|---|---|---|---|
| ⭐⭐ **La causa desplazada en el tiempo** | `Lo que cenas hoy lo corres mañana` | el lector culpa a lo que ve (sus piernas) y el asunto le señala lo que hizo ayer | `la lista de enero se hace en octubre` · encaja con el pilar CALENDARIO |
| ⭐⭐ **La paradoja: lo que haces bien te hace perder** | `Explicar te hace vender menos` · `El mercado no paga el esfuerzo` | ataca algo de lo que el lector está orgulloso | `conocer bien tu sector te hace ver menos empresas` (las 40 de siempre, `§8g` punto 7) |
| ⭐ **El fallo propio en mayúsculas** | `ERROR 03:27` | curiosidad + simpatía (efecto *pratfall*: el competente que falla cae mejor) | solo con un fallo real y con OK de Iker (pilar 7) |
| ⭐ **Número + sustantivo, sin verbo** (2ª ventana) | `2 mujeres` (tras `27 personas interesadas`) | suena a caso y no da ninguna pista | cifra propia y verificada, `§7` |
| **Nombre + escena con hora** | `Javier sale a las ocho y ya es de noche` | la fecha se ve en una persona, no en un calendario | nombre inventado sin empresa (`§7`) y comprobado contra el corpus enviado |
| ⚠️ **El anuncio** | `Hacemos un Podcast en directo este viernes (Madrid)` · `Hackea tus Ventas nunca volverá a estar tan barato` | nada: dice el tema | ❌ **Isra vendió 10 días seguidos sin poner el tema en el asunto** (abajo) |

#### ⭐ EL CUERPO: lo que se confirma y lo que se mide por fin

| | líneas sueltas | bloques de 2 | de 3 | de 4+ | palabras |
|---|---|---|---|---|---|
| **Isra Bravo** (7) | **100%** | 0% | 0% | 0% | 219-498 (mediana 443) |
| **RunnerPro** (3) · **medido por primera vez** | **62%** | **31%** | 6% | 0% | **335-346** |
| **Juan Domínguez** (3) | 43-86% | **14-37%** | 0-9% | 0-11% | 308-516 |

- **RunnerPro: 31% de bloques de dos.** `§8g` le había medido 23% sobre el texto que se podía
  separar. **Tercera ventana con los dos remitentes de texto más parecidos a nosotros por encima del
  20%.** La prioridad de `§3` (1º suelta, 2º bloque de dos, 3º de tres) sigue respaldada desde fuera.
- **La longitud más estable del corpus es la de RunnerPro: 335-346 palabras en 3 correos**, dentro de
  la banda 300-450 de `§8` por sexta vez.
- **Enlace:** RunnerPro 87-89% · Isra 68-95% · Juan 84% en el correo del evento y **sin enlace en los
  otros dos**. Nada nuevo frente a `§8g`, y nuestro dato (`§5-NINJA-POSICION`) sigue mandando.
- **Mayúscula única, la del giro:** RunnerPro **2 de 3** (`LUZ`, `HIDRATOS`), y **el que no la lleva
  es el personal del domingo**: una reflexión no tiene giro técnico que marcar. Isra 2 de 7 (`ANTES`,
  `AVANZAS`). **EDEM mete cuatro, pero como VOZ de un personaje** (`NO TOQUÉIS NADA. Ni la caja, ni el
  producto, ni el cable. NADA.`): es otro uso, el grito puesto en boca de alguien. El aviso del
  validador a partir de dos sigue bien puesto.
- **PD:** RunnerPro 3 de 3 con Pd + Pd2 · Isra 7 de 7 · Juan 2 de 3 (escrito `P.D::` y `P. D.`).
  **Cero `P.S.` en español por sexta vez** (solo el `PS` de Kakiyo, en inglés).
- **⭐ En la cuenta atrás, la PD de Isra ES el reloj.** 5 de los 6 correos de venta de la semana llevan
  la fecha límite en la PD (el sexto, la subida de precio) (*"Altas hasta mañana a las 23:59h"*, *"Pd: No habrá más emails ni habrá
  excepciones. Es hasta las 23:59h. Después, se acabó."*). **Y lo cumple:** el domingo ya no vende La
  Firma. Es la *"urgencia real y ejecutada"* de Timepack (`§8`), vista en vivo.

#### ⭐⭐ LA CUENTA ATRÁS COMPLETA DE ISRA, reconstruida con las dos ventanas

`§8h` vio la mitad. Con esta ventana se ve entera: **La Firma, evento del domingo 27, 10 correos de
venta en 9 días y uno de después.**

| día | asunto | qué trabajo hace |
|---|---|---|
| vie 18 | `EVENTO SEPTIEMBRE, Apertura abierta.` | anuncio |
| sáb 19 | `27 personas interesadas` | caso |
| dom 20 | `Cómo conseguir suscriptores.` | caso |
| lun 21 | `Una ginecóloga me ha hecho una pregunta` (salió a las 03:29 por error) | caso |
| lun 21 | `ERROR 03:27` | **confiesa el fallo y lo aprovecha para las 3 preguntas que le hacen** (¿es un curso? ¿hay comunidad? ¿qué opinas de Netflix?) |
| mar 22 | `El mercado no paga el esfuerzo` | caso (480 vídeos, 3 libros, <1.000 €) |
| mié 23 | `2 mujeres` | caso |
| jue 24 | `El peligro de pagar para que más gente vea algo que todavía no sabes vender` | caso (la escritora desconocida) |
| vie 25 | `Explicar te hace vender menos` | caso (el método que parece una tontería antes de probarlo) |
| sáb 26 | `Último día. Y 9 poderosas razones` | **el índice: 9 viñetas, y al menos 6 son los casos de los correos anteriores** |
| dom 27 | `Ganador del concurso.` | cerrado ya: **no vende lo suyo, cede el correo a otro** |

**Lo que enseña, en orden de lo que nos sirve:**
1. **⭐⭐ El último día no trae argumento nuevo: es el ÍNDICE de la campaña.** Cada caso que ya contó
   vuelve como una línea de fascinación (*"Por qué un negocio puede publicar 480 vídeos… para acabar
   facturando menos de 1.000"*). Al que no abrió los anteriores le da el resumen; al que sí, se los
   recuerda todos juntos. **Esto afina el pilar 8 (anzuelos) de `§8g`:** su mejor uso no es rellenar
   cadencia, es **cerrar una campaña**.
2. **⭐ La FAQ entra por la puerta de un error.** Las objeciones se contestan como preguntas que le
   hacen, cada una con guion y rebatida en dos o tres líneas (*"-¿La Firma es un curso? / No tiene
   nada que ver."*). **Es el pilar 6 (objeción) en formato de preguntas frecuentes**, y es la primera
   vez que un referente lo hace así.
3. **Cada caso se corta antes de la respuesta.** *"hay dos caminos muy diferentes. / 1 / Y / 2"* ·
   *"una de ellas es bastante peor que 'no sabemos comunicar'"*. La respuesta está en el evento
   (`§8h` punto 5).
4. **El correo de después no vende nada suyo.** Justo cuando el lector espera "última oportunidad",
   llega un regalo a un tercero. Es la misma lógica que el post-evento de Hugo (`§8h`).
5. **Ningún asunto dice "evento", "plazas" ni "último aviso"** salvo el de apertura y el del último
   día. Diez correos del mismo producto y **ninguno repite caso**, y por eso la lista lo aguanta.

**Para nosotros, la plantilla de una ventana de campaña (demos o evento):** anuncio → **un caso por
correo** → FAQ con las objeciones reales del informe → **último día = índice de los casos** → después,
un correo que no pide. Con nuestra cadencia son 4-5 correos, no 10: **lo que se copia es la regla de
un caso por correo, no el volumen.** ⚠️ Y no se copia el ancla de precio (*"el precio no tardará en
subir a 300€… tú mantienes tu precio para siempre"*): un SaaS con demo no abre y cierra (`§8`).

**🔀 EL CONTRASTE QUE REGALA LA SEMANA: dos lanzamientos cerrando el mismo fin de semana.** Isra
(sábado 26, 23:59) y **Sonia Ferrent, que vende ventas + IA en español, nuestro sector y nuestro
comprador** (early bird hasta el domingo 27, *"+50€"*). Sonia manda **un correo de ~60 palabras**:
`Hola, ¿cómo estás?`, dos emoji, *"¡este es el momento de decidir! 💪🏾"* y la landing *"de nuevo"*.
**No tenemos métricas de ninguno** y no se sabe quién vendió más. **Lo que sí se ve: el de Sonia no
da ni una razón nueva para decidir, solo la fecha.** Lección: **el cierre de una ventana es un
argumento, no un recordatorio del precio.**

#### ⭐⭐ LOS 12 MECANISMOS NUEVOS QUE MERECEN ROBARSE

1. **⭐⭐ La encuesta de UN clic que segmenta (EDEM, `Cambiamos.`).** Cuatro opciones, **cada una un
   enlace**: *"A) Nada, lo dejaría así. / B) Lo haría más corto… / C) Iría más al grano… / D) Al
   contrario que 'C'…"*. Sin formulario (*"no hay 14 preguntas ni una barra que se va completando y
   que nunca avanza"*), con **premio** (*"se te abrirá un BOGA que nunca llegó a publicarse. Como si
   fuera una escena eliminada del contenido extra de un DVD"*), con **honestidad** (*"las cuatro
   opciones te llevan a la misma historia, así que no hagas clic en las demás… porque me destrozarás
   las métricas"*), con **salida por respuesta** (*"dale a responder… escrito por ti, tiene muchísimo
   más valor"*) y **atendiendo a los dos lectores** (*"Ahora que ya has votado, o me has ignorado y
   sigues leyendo, como el que deja a alguien en visto…"*).
   **Es nuestro correo 0 segmentador (`§5c-0`) en su versión de menos fricción.** El nuestro pedía
   RESPONDER con una palabra y dio **0 respuestas de 191** (`historial-newsletter`). **Un clic cuesta
   menos que escribir, y en Brevo el clic de cada enlace se lee por contacto**: segmenta sin que nadie
   escriba nada. La versión Neety sale sola de los 4 dolores de la propuesta de valor: *¿qué te frena
   más? A) no sé qué empresas me faltan · B) sé cuáles, pero no con quién hablar · C) llego cuando ya
   han comprado · D) no tengo tiempo de buscar*, y las cuatro llevan al mismo recurso.
   **El dato que da no lo tenemos hoy: el dolor dominante de la lista.**
   **⚠️ Tres límites antes de hacerlo:** (a) **rompe la regla de un solo enlace (`§3`)** y nuestro
   dominio tiene historial (`§0b`): si se hace, con 3-4 enlaces al mismo dominio, una sola vez, y lo
   decide Iker; (b) **un clic no es consentimiento**: se manda solo a quien ya está en la lista con
   casilla; (c) con 46-110 destinatarios, **cada opción saldrá con 1-5 clics**: da dirección, no prueba.
2. **⭐⭐ El puente que admite lo que el producto NO hace.** RunnerPro, en el de la cena: *"El plan te
   dice qué corres cada día. Lo de la noche anterior depende de ti, pero ya sabes qué mirar."*
   **Delimitar el producto en voz alta lo hace creíble**, y para nosotros es el antídoto exacto del
   veto de automatismo (`§7`): *Neety te dice a qué empresa y con quién. Lo que le dices, lo decides
   tú.* **Es además nuestro posicionamiento real** (lo que compran los clientes es la identificación y
   el comercial valida). Se anota como variante de la línea 2 del ninja de correo.
3. **⭐ Anunciar el pilar dentro del correo: `Hoy toca uno de los personales.`** (RunnerPro, domingo,
   línea 2). Le dice al lector qué tipo de correo tiene delante y convierte la newsletter en un
   programa con secciones. Es el primo de nuestro `Una frase.` del correo 5 (que anuncia el formato):
   **aquí se anuncia el pilar.**
4. **⭐ El consejo por adelantado: `te doy el plan B ahora, antes de que lo necesites`.** RunnerPro
   predice el problema que el lector va a tener la semana que viene (se va la luz a las ocho) y le da
   el arreglo antes de que llegue. **Es el pilar CALENDARIO en su versión más útil**: no comenta la
   fecha, **se adelanta a ella.**
5. **⭐ La fecha que nadie ha registrado.** *"Esta semana ha pasado algo y casi nadie lo ha registrado.
   / Se acabó el verano. De verdad, no en el calendario de tu cabeza."* **Resuelve el riesgo que
   `§8g` le puso al pilar calendario** (*"el ángulo más manido"*): no usa la vuelta al cole, que usa
   todo el mundo, sino **la fecha real que el lector no ha visto venir**. Para nosotros: la del
   calendario industrial que no sale en las noticias (`§8g`, pilar 5). ⚠️ **Toda fecha de ese
   calendario se verifica antes de escribirla (`§7`).**
6. **⭐ La pregunta de un dato en la línea 2, sin pedir respuesta.** *"Oye. / Pregunta rápida: ¿a qué
   hora cenaste ayer?"* La respuesta está en la cabeza del lector y el correo entero explica por qué
   importa. Primo del autodiagnóstico de `§8h` punto 4, pero **abriendo** en vez de a mitad. Versión
   Neety: *"Pregunta rápida: ¿cuándo entró en tu lista la última empresa que no conocías ya?"*
7. **La cita del punto bajo, y el narrador la desactiva en la línea siguiente.** Javier: *"Salí ayer y
   a mitad de vuelta ya no veía el suelo. Me he desanimado tonto."* → *"No es tonto. Es la primera
   semana de cada otoño y le pasa a todo el mundo."* **Afina `§8g` punto 3:** la vergüenza la dice el
   cliente y **la normaliza el narrador al instante**, que es lo que convierte la historia de uno en la
   de todos. Laura, en el otro: resultado pequeño (*"los entrenos de la mañana ya no me dan miedo"*),
   como pedía `§8h` punto 8.
8. **🔴 Y OTRA VEZ EL NOMBRE REPETIDO.** El `Javier` del 25/09 **ya había salido el 21/08** (`§8f`,
   *"Javier no paró en agosto"*), y en `§8h` fueron María y Marta con la misma cita. **Segundo caso en
   dos ventanas. Desde hoy lo caza `validar-email.py`**: aviso si un nombre de pila común del borrador
   ya está en `corpus-correos-enviados.md`. La búsqueda a mano sigue, porque la lista del validador no
   tiene todos los nombres.
9. **⭐ La confesión sin épica.** *"Yo empecé a correr para adelgazar. / Ya está. No hay historia
   bonita detrás. No fue un médico, ni una promesa, ni un documental. / Me vi en una foto y me puse a
   correr."* **La negación triple de `§8g` punto 9 aplicada al ORIGEN de una historia personal:** le
   quita la épica antes de que el lector sospeche de ella. Y el esqueleto es robable para el pilar
   historia de un founder: **motivo inicial → se cumple → lo dejas → aparece el motivo real** (*"El
   motivo con el que empiezas casi nunca es el motivo que te sostiene"*).
10. **Nombrar la costura, cuarta forma, y en EDEM ya es firma.** Juan: *"La sala tiene las butacas que
    tiene; aquí la urgencia no me la he inventado yo 🤣"* + *"Será el único evento presencial… No
    tenemos otra fecha ni otra ciudad"* (la escasez, con su motivo). EDEM, **tercera ventana
    seguida**: *"Y aquí es donde, con sutileza, te hablo de un curso"* (antes: *"(ahora viene el
    girito)"* y *"el enlace inevitable"*). **Tres correos de EDEM, tres costuras nombradas: ya no es
    un truco, es su voz.**
11. **La firma con el apodo del día (Juan).** `Juan, el que ya está un poco nervioso`, y antes `«el
    silencioso»` y `El simplificador`. **El hueco de la firma-mantra es fijo; el apodo cambia con el
    ánimo del correo.** Tercera ventana. Encaja en Kaixito mejor que en los founders.
12. **La vuelta tras un fallo, confesada en la primera línea.** Content Playbook *"Oops! I said we'd
    take 2 weeks off. We took 3."* · Isra `ERROR 03:27` · Hugo en `§8h` (*"llevo semanas
    desaparecido"*) · Sonia en `§8g` (*"se me fue el cursor"*). **Cuatro remitentes abren confesando un
    fallo operativo propio.** Es el efecto *pratfall* y es el pilar 7 (cicatriz) en miniatura, con una
    ventaja: el fallo ya ha pasado, no hay que elegirlo. **Qué fallo sale en público sigue siendo de
    Iker** (`§8g`, pilar 7).

**Y dos confirmaciones de mecanismos que ya teníamos:**
- **"Lo leo yo"**, quinta fuente: RunnerPro *"si te da por contestar a este email con tu segundo
  motivo, lo leo. Los leo todos."* · Juan *"Contéstame a este correo, que me apetece saber qué opinas
  sobre esto."* · EDEM *"escrito por ti, tiene muchísimo más valor"*.
- **La cesión del correo entero**, segunda vez de Isra (`§8g` punto 12): `Ganador del concurso.` Le
  regala un correo a la persona que más le han recomendado sus lectores, *"NO me llevo nada… Nada, pago
  yo."* ⚠️ **Para nosotros solo con persona real, filtro de menciones (`CLAUDE.md`) y su permiso
  escrito.** Los ponentes de NEETY FORWARD serían el caso natural; lo decide Iker.

#### 🆕 KAKIYO — competencia, y es la segunda que promete lo que nuestros clientes rechazan

SaaS de SDR con IA para LinkedIn (Tallinn). No es newsletter: es un **correo de ciclo de vida** a la
cuenta del corpus, que se dio de alta y no terminó la configuración. Asunto `The 2 minute part you
haven't done yet`, 07:01.
- **La promesa:** *"you get to watch how it would actually message your prospects and book
  meetings"* + *"PS campaigns running on Kakiyo tend to land around a 30% reply rate."* **La IA escribe
  y agenda por ti: automatismo puro.** Con el lemlist del 09/09 (`§8g`) son **dos competidores
  diciendo lo mismo en tres semanas.** Nuestra contraposición está en el mecanismo 2 de arriba.
  ⚠️ **El 30% no está verificado y no se cita.**
- **⭐ Lo robable, y es de producto, no de newsletter:** el **progreso dotado** (*"You set the workspace
  up back at the start, so you're closer than you think"*), la **tarea diminuta con su tiempo** (*"2
  minutes"*) y **el ensayo sin riesgo** (*"before anything goes live"*). Es el molde del correo al que
  empezó algo y no lo terminó. **Nos sirve el día que haya un flujo así** (un diagnóstico a medias,
  un recurso sin descargar): va a `§5b`, no a la newsletter.

#### 🧩 LOS PILARES DE LA SEMANA, contados

| remitente | qué pilares usó |
|---|---|
| Isra (7) | 4 casos del evento · 1 FAQ (objeciones) · 1 índice de último día · 1 cesión sin venta propia |
| RunnerPro (3) | 1 receta (la cena) · 1 calendario + receta + cliente (la luz) · 1 personal de domingo |
| Juan (3) | 2 reflexiones **sin enlace** · 1 venta de evento |
| EDEM (1) | encuesta de un clic + historia (Apple) + curso |
| Cosas de Freelance (1) | receta larga, **en serie** (*"léelo antes de seguir si no lo has leído"*) con índice arriba (*"Hoy te cuento:"* y 3 viñetas) |
| Content Playbook (1) | plantillas + caso (Clay) |
| Sonia (1) | cierre de precio |

**Cómo quedan los candidatos de `§8g`/`§8h` después de esta ventana:**
- **9 · RECETA: el más respaldado de la semana** (RunnerPro 2 de 3, Cosas de Freelance y Content
  Playbook). Y ya tiene dueño: **es el estreno del tercer jefe** (`historial-newsletter`, correo 5).
- **6 · OBJECIÓN:** primer referente que la hace como FAQ (Isra). La nuestra ya salió (correo 5, 23/09).
- **5 · CALENDARIO:** RunnerPro enseña cómo evitar lo manido (mecanismos 4 y 5).
- **8 · ANZUELOS:** cambia de uso, **de relleno a cierre de campaña** (el índice de Isra).
- **7 · CICATRIZ:** cuatro remitentes abren con un fallo propio (mecanismo 12).
- **⛔ No sale ningún pilar nuevo.** La encuesta de un clic no es un pilar: **es el correo 0 hecho
  mejor**, y va a `§5c-0`.

#### ⛔ Lo que NO se copia de esta ventana
- **Las erratas**, que siguen: `lso`, `comenten`, `mercaso`, `qeu`, `aminal`, `nevento`, `Instragran`,
  `parasiempre`, `mchas`, `pagaria` (Isra) · las preguntas de Juan sin `¿` (*"Cuánto hace que no te
  escapas…?"*) · `cómo está` con tilde de más en el preheader de EDEM.
- **Los tacos y el registro de Isra.**
  peonces"*) y su **testimonio con coletilla, segunda vez** (*"Ana L. / \*Este testimonio podría ser
  mentira, pero no lo es"*): igual que en `§8h`, sin permiso escrito del cliente no tenemos testimonio.
- **La amenaza de subida de precio** y el precio congelado *"para siempre"* (`§8`).
- **Las cifras sin verificar de otros:** el 30% de Kakiyo y las de Clay en Content Playbook (*"$7.1B"*).
- **SINGULARU:** 27-28 enlaces por correo y un `Tu calendario de adviento 🎄` **el 23 de septiembre**.
  El calendario adelantado tres meses es ecommerce, no nosotros.
- **El cierre de Sonia Ferrent** (arriba).

#### 📥 INTAKE: lo que hay que tocar en las suscripciones (lo hace el compañero de marketing)
- **Lavender:** tercera semana llegando la de Illinois. Sigue pendiente rehacerla contra `lavender.ai`.
- **lemlist, Hoppy Copy y Tendios: segunda semana sin nada.** `§8` decía que a la segunda se
  comprueba. **Toca mirar en la bandeja del corpus si están en Promociones o Spam o si la suscripción
  se cayó.**
- **Kakiyo:** entra por un alta de producto, no por la newsletter. Se deja como vigilancia de
  competencia.
- **Content Playbook → The B2B Creator:** vuelve al corpus (arriba).

---

### 8j · ⭐ SÉPTIMA VENTANA — 21 newsletters, 9 remitentes, 8 días (28 sep - 5 oct 2026, analizado el 2026-10-05)

ZIP `newslettershasta5oct.zip`, 30 ficheros. **Fuera del conteo (9):** SINGULARU (7, contraste de siempre), Lavender (2, **cuarta semana llegando la mala**), 1 aviso de notas de Substack y 1 correo de alta de producto de **HappyScribe** (no es newsletter). **Dentro (21):** **Isra Bravo (7)**, **RunnerPro (4)**, **Juan Domínguez (3)**, Cosas de Freelance (2), Hugo López (1), BOGA/EDEM (1), Kieran Flanagan (1), The B2B Creator (1). **lemlist, Hoppy Copy y Tendios: tercera semana sin nada** → las suscripciones están caídas o en Spam: lo comprueba el compañero de marketing.

**Método:** horas a +02:00 desde el `Date`; ritmo por script sobre el texto plano (RunnerPro sale 100% suelto porque su texto plano separa cada párrafo: **no se toma como medida**, igual que en `§8h`).

#### ⏰ Horas: séptima semana del bloque de las 15:00
RunnerPro **15:01-15:07** (lun · mié · vie · dom) · Isra **15:29** (7 de 7) · Juan **16:01-16:03** (lun · mié · vie) · EDEM 12:06 (martes) · Hugo 12:05 · Cosas de Freelance **08:01** el jueves y **un domingo extra a las 12:03 que anuncia él mismo** (*"Rara vez hago esto, pero ya verás que lo hago por un buen motivo"*). **Nada cambia en nuestras 09:01/09:05.**

#### ✉️ Asunto
- **Remitentes-persona (n=19): mediana 34 caracteres y 6 palabras.** Dentro de la banda 31-37 por tercera ventana. La regla de ≤40 no se toca.
- **🔄 Vuelven las preguntas: 4 de 19** (`¿Has terminado?` · `¿Magia?` · `Una pregunta rara: ¿te gusta correr?` · `Y si eso que no compartes, es justo lo que te diferencia?`) tras 0 de 21 la semana pasada. Coincide con nuestro dato (las preguntas de tú a tú son nuestros 4 asuntos que más abren, `historial-newsletter`, 05/10).
- **Punto dentro del asunto, segunda ventana:** `Domingo. La carrera que no terminé`. **RunnerPro, quinto domingo seguido con `Domingo.` y pilar personal**: el día fijo para un pilar ya es sistema.
- **Asunto + preheader como dos mitades, tercera ventana:** Juan 3 de 3 (`Con 18 años compré el negocio perfecto` + `Y me estafaron 🤣`) y EDEM (`Ahora lo entiendo.` + `Entonces no tenía ni idea.`). Juan mete el emoji **en el preheader**, nunca en el asunto.
- **La cifra pequeña y rara:** `Le quité 16 segundos a un anuncio (y mira qué pasó)` (Hugo), con el paréntesis de segundo golpe.

#### 🧩 LOS PILARES DE LA SEMANA, y el que domina es el MITO
| remitente | pilares |
|---|---|
| **Juan (3)** | **mito** (el gurú que vende la tienda que *"vende sola"*) · **mito de calendario** (`No intentes salvar ahora el año`, contra el *"quedan 90 días"*) · reflexión personal |
| **RunnerPro (4)** | **mito** (`¿te gusta correr?`: *"te han estado vendiendo la película equivocada"*) · **calendario** (`Mañana es uno de octubre`) · **receta** (`La regla de los 10 grados`) · **cicatriz** de domingo (la media maratón que abandonó) |
| **Isra (7)** | 6 de 7 venden el mismo libro (Storytelling Salvaje) · **anzuelos** como cierre de semana (`Montoya, no huyas`, 9 viñetas con su capítulo) · un **mito** (*"eso de que nada es imposible es un gran eslogan de marketing"*) |
| Kieran (1) | **mito**: la IA escribe mejor y por eso todo suena igual |
| The B2B Creator (1) | lo da como plantilla de lunes: **"Myths I Had To Unlearn"**, *"open by admitting how long it took you to learn something, then list false beliefs you used to hold"* |
| Cosas de Freelance (2) | anuncio de masterclass **con un tercero** · receta larga |
| EDEM (1) | historia personal (el abuelo) → curso |
| Hugo (1) | crónica con cifra propia → programa |

**⭐ Cinco remitentes independientes rompen una creencia esta semana.** Es la primera ventana en la que el pilar 3 (`§5`, MITO) es el más usado del corpus. **Y su molde es el mismo en los cinco:** la creencia la dice OTRO (*"te han vendido"*, *"te repiten"*, *"te cuentan"*), el narrador confiesa que **él también se la creyó**, y la verdad llega con **un matiz que no tira la categoría entera** (Juan: *"Esto no va contra los cursos online. Yo sigo comprándolos"*). **Ese matiz es lo que separa un mito de un ataque**, y encaja con `brand-voice` (no criticamos a nadie): se rompe la creencia, no a quien la vende.

**🗓️ Y el calendario del trimestre llegó a dos remitentes a la vez que a nosotros** (RunnerPro el 30/09, Juan el 02/10; nuestro correo 6 salió el 29/09). **Las dos lecturas opuestas son robables:** RunnerPro (*"octubre no tiene épica, por eso es el mejor mes para empezar"*) y Juan (*"no conviertas los 3 meses en una carrera desesperada"*). **Nuestro correo 6 llegó el primero**, que es lo que el pilar CALENDARIO pide: adelantarse a la fecha.

#### ⭐⭐ LOS 8 MECANISMOS NUEVOS QUE MERECEN ROBARSE
1. **⭐⭐ El mito confesado: "yo también me lo creí".** Juan: *"Yo veía esos vídeos y pensaba: Juanito, tú también puedes"*. RunnerPro: *"yo soy del segundo grupo"*. **La creencia rota en primera persona no acusa al lector**: le deja reconocerse solo (`brand-voice`, YO > NOSOTROS > TÚ). Es el molde del correo 7.
2. **⭐ El matiz que salva al mito.** *"Esto no va contra los cursos online"* · *"No te digo que no la compres"*. Una línea que delimita el mito evita que el lector que sí usa esa cosa se sienta tonto.
3. **⭐⭐ El CTA de respuesta con DOS opciones de identidad.** RunnerPro: *"Dale a responder… y escríbeme una de las dos: «Me gusta correr.» «Me gusta haber corrido.» Con eso me vale. Una línea. Las leo todas."* **Dos opciones, no cinco** (nuestro correo 0 dio 5 y sacó 0 respuestas de 191), y cada opción **le dice al lector algo de sí mismo**. Versión Neety para cuando un correo vaya sin enlace: *«Busco yo.» / «Busca otro.»*.
4. **La venta declarada, con la costura nombrada.** RunnerPro, el único correo de venta dura de su semana: *"Te lo pongo directo porque hoy sí toca… Si llevas meses leyéndome y aún no has entrado, este es el email."* Quinta forma de nombrar la costura (`§8g` punto 10). ⚠️ Su puente promete *"el plan que se ajusta solo"*: automatismo, no se copia.
5. **La regla única con número.** *"Vístete como si hiciera 10 grados más"* y *"tres cosas más, rápido"* numeradas. **El pilar RECETA en su forma mínima: una regla que cabe en una línea**, y luego tres matices. Es el formato para el estreno del tercer jefe.
6. **La cicatriz con la causa desplazada.** *"Ese día no me falló la cabeza. Me falló el kilómetro uno."* El fallo que se ve al final se causó al principio. Es la palanca `§8i` (*"lo que cenas hoy lo corres mañana"*) dentro de una historia.
7. **El índice como cierre de la semana de venta, otra vez.** Isra `Montoya, no huyas` el sábado: 9 viñetas con su capítulo, el día antes de cerrar. Tercera ventana: **los anzuelos cierran campañas, no rellenan.**
8. **Los números propios como contenido.** Hugo: *"El CTR subió un 28%. Y el CPL bajó un 22%. Con un recorte de 16 segundos."* Cifra grande del resultado, cifra pequeña de la causa. Para nosotros solo con cifra propia verificada (`§7`).

#### 🤝 CÓMO METE EL CORPUS LA LLAMADA A LA ACCIÓN DE UN TERCERO (y es lo que pedía el correo 7)
Cuatro formas en la misma semana, y **ninguna pone dos enlaces compitiendo en el cuerpo**:
| quién | cómo |
|---|---|
| **The B2B Creator** | bloque de patrocinio **arriba del todo**, marcado (`Together with KLEO`), separado por una raya del contenido |
| **EDEM** | el CTA propio va en el cuerpo; los eventos ajenos, en un bloque `Eventos gratuitos` **detrás de la firma** |
| **Cosas de Freelance** | el tercero es **el origen del regalo** (*"Los culpables de lo que te voy a contar son los chicos de Raiola"*) y en la **PD3** lo elogia y abre la puerta a otras marcas |
| **Hugo López** | nombra el evento y al organizador de otro (Raiola, Álvaro Fontela) **sin enlace**: autoridad por asociación |

**De aquí sale `§5-COLABORACION`** (abajo, en `§9`). ⚠️ El corpus pone el del tercero aparte, pero **Iker lo quiere en el cuerpo, separado del nuestro y antes de la firma**: nuestro dato de clics manda sobre el corpus.

#### ⛔ Lo que NO se copia de esta ventana
- **Las erratas**, que siguen (`Froma` en un asunto de Isra, `te de su dinero`, `huega`, `qeu`, `directamenteno`).
- **El registro y la política de Isra** (*"perruflautas"*, *"huelga, perros"*): ya estaba en `§8f`.
- **El puente de automatismo de RunnerPro** (*"se ajusta solo"*) y las cifras sin verificar de otros (*"+14.000 freelancers"*, *"850.000 freelancers"* de Malt).
- **Los 15+ enlaces y el menú de "3 formas en las que puedo ayudarte"** de Cosas de Freelance: es la lista de CTA que nuestra regla de uno evita.

### 8k · ⭐ OCTAVA VENTANA — 27 newsletters, 11 remitentes, 9 días (5-13 oct 2026, analizado el 2026-10-13)

ZIP `newslettershasta13oct.zip`, 35 ficheros. **Fuera del conteo (8):** SINGULARU (5, contraste), Lavender (2, **quinta semana llegando la mala**) y 1 aviso de Substack. **Dentro (27):** **Isra Bravo (8)**, **Hugo López (5, vuelve en modo lanzamiento)**, Juan Domínguez (3), RunnerPro (2), BOGA/EDEM (2), Sonia Ferrent (2), Lara Acosta / The B2B Creator (2), Cosas de Freelance (1), **lemlist (1) y Tendios (1): vuelven tras tres semanas**, así que esas dos suscripciones siguen vivas. **Hoppy Copy, cuarta semana sin nada.**

**Por qué esta ventana pesa más que las otras:** es la primera en la que **tres remitentes venden una FECHA a la vez** (Hugo abre la lista de su mentoría el martes 13, Isra lanza un libro el jueves 8, Tendios invita a una demo en directo el jueves 15). Llega justo cuando nosotros empezamos a vender el webinar del 28/10.

#### ⏰ Horas y asunto (método de siempre: `Date` pasado a +02:00, ritmo por script)
- **Isra 15:29 (8 de 8)** · Juan 16:01-16:02, pero ahora **lunes y jueves** (antes lun/mié/vie) · RunnerPro 15:02-15:04, **solo 2 correos** (antes 3-4) · BOGA 12:03, martes, 2 de 2 · Sonia 08:01 · **Hugo sin hora fija (12:08-19:08), 5 correos en 6 días, domingo y festivo incluidos**: en lanzamiento rompe su propia cadencia. Nada cambia en nuestras 09:05.
- **Remitentes-persona (n=25): mediana 38 caracteres y 7 palabras**, en el borde alto de la banda 31-37. La regla de ≤40 no se toca.
- **⚠️ El punto final en asuntos LARGOS se repite por segunda ventana:** `El día que murió mi infancia.` · `Cómo echar a las visitas.` · `Resultado de la encuesta.` (EDEM). `§2` lo limita a 2-4 palabras y `§8h` apuntó el primero largo de EDEM. **Con este son 3 largos de remitentes buenos en dos ventanas: es hipótesis, no regla, y se le propone a Iker** (`working-preferences §0c`).
- **Asunto + preheader como dos mitades, cuarta ventana:** Juan 3 de 3 y ahora **el paréntesis de segundo golpe vive en el preheader** (`La forma más rara de hacerte viral` + `(sin depender del algoritmo)`), EDEM 2 de 2. Isra, RunnerPro y Hugo siguen sin preheader. Ya es sistema.

#### 🚀 CÓMO SE VENDE UNA FECHA SIN QUE EL CORREO SE CONVIERTA EN ANUNCIO (lo que nos sirve para el webinar)
1. **⭐⭐ Hugo López, la cuenta atrás de 6 días: cada correo entra por un ÁNGULO distinto y ninguno dice el producto en el asunto.** Crónica del cierre de la edición anterior (`Tenía esta fecha marcada en el calendario`) → un evento de otro donde él da la charla (`¿Te veo en el PPC Fest?`) → una tesis de mercado con fecha (`2027 va a ser el año de la purga`) → **un reto** (`Reto para media buyers…`: bloquea 2 horas, contesta 3 preguntas) → **la frase que el lector teme recibir** (`¿Tienes un momento? tenemos que hablar (mañana es el día)`). Es `§8i` (un caso por correo) con otros ángulos. **Para nosotros:** los correos que quedan hasta el 28/10 no repiten ángulo; cada uno entra por un dolor distinto del banco (`global §4.4b-ROTACION`).
2. **⭐⭐ El asunto que es una frase que el lector ya ha recibido** (`¿Tienes un momento? tenemos que hablar`), y en el cuerpo las tres que vienen después, entrecomilladas: *"Vamos a pausar las campañas"*, *"Hemos decidido llevarlo internamente"*, *"Estamos revisando presupuestos"*. **Es la palanca nº1 de `§8g` (la frase que el lector ya ha dicho) en su versión de miedo.** Versión Neety, del informe de demos: lo que oye el comercial cuando llega tarde (*"ya trabajamos con otro"*) o lo que le dice su jefe (*"¿y a quién llamamos este mes?"*). ⚠️ Una cita del informe nunca va atribuida (`§8g`, pilar 6).
3. **⭐ El autodiagnóstico de UNA pregunta, con la regla puesta por el correo:** *"¿Cuántos clientes tendrían que irse para que tu negocio se tambalease? Si la respuesta es uno o dos… Tienes un problema."* Y el giro de identidad: *"Ya no piensas: ¿y si se va? Piensas: ¿a quién cojo?"*. Primo de `§8h` punto 4. ⚠️ Sin afirmar qué le sale al lector (`§7b`).
4. **⭐ El reto en la PD, con la respuesta como CTA:** *"Si haces el ejercicio, respóndeme con lo que te salga en la tercera pregunta. No hace falta que sea bonito… Con una frase vale… Te leo."* Hugo lo usa EN LUGAR del enlace mientras la lista no está abierta (CTA de respuesta con palabra: `respóndeme… KAIROS`, en 4 de 5). **Sexta fuente de "lo leo yo".**
5. **El evento de OTRO se vende contando de qué va a hablar, con un giro:** *"Vamos a hablar de números. Pero no de los de las campañas. De los tuyos."* y *"Aunque fuese solo de asistente, iría con los ojos cerrados"*. Para nosotros: decir **qué se lleva el que vaya**, no el programa.
6. **Isra lanza el libro de otro en 4 correos:** el día del lanzamiento (el objeto y por qué le importa a él) → **una lección sacada de la historia de detrás** (`Negociar por Dale Carnegie`: cómo negoció el prólogo, en 7 puntos numerados) → **la prueba social real** (`Agotado`: *"el jueves mandé un email y el viernes por la mañana se había agotado"*) → **el extracto cortado** (`Página 213...`: cita un párrafo y corta justo antes de la lección). ⭐ **El extracto cortado es el molde más limpio para un webinar:** se da un paso del método entero y se corta antes del siguiente. Y en `Agotado` nombra la costura: *"Pensaba mandarte otro email, el tercero y último de esta serie… Pero no lo haré"*.
7. **⛔ El contraste: Tendios invita a su demo en directo** (jueves 15, 12:00, online) con `Hola,`, viñetas con emoji (📅 ⏰ 📍), banner, *"diseñada específicamente para empresas como la tuya"* y firma `El equipo de Tendios`. **Es nuestro formato exacto (SaaS B2B español, sesión online y gratis) escrito sin voz.** Lo único robable: **la fecha con su día de la semana**, que ya es nuestra regla (`global §4.4b-EVENTO-FECHA`).

#### ⭐ LO DEMÁS QUE MERECE ROBARSE
8. **⭐ "Has descrito a medio Instagram" (Juan).** Ante la típica definición de cliente (*"Mujeres de entre 25 y 45 años interesadas en el bienestar"*) remata con *"Muy bien, has descrito a medio Instagram."* **Es el dolor nº1 de nuestra propuesta de valor (definir al cliente por sector y tamaño) dicho con una broma.** Versión Neety, ya usada en el correo 8: *"Eso, metido en un filtro, es medio polígono."* (mecanismo robado, palabras nuestras: `§1e-COPIA`).
9. **La receta numerada con un "no nos flipemos" delante (Juan, 5 pasos):** *"Pero antes, no nos flipemos… Si no sabes hacer absolutamente nada… lo vas a tener más complicado."* La rebaja va ANTES de la receta. Y RunnerPro, en `Marta corre con dos niños y sin tiempo`: la objeción en boca del cliente (*«Yo correría, pero no tengo tiempo.»*), la concesión (*"Y era verdad. No es una excusa cuando es verdad."*), el giro (*"no fue encontrar tiempo. Fue dejar de buscar el hueco perfecto"*), una lista de 3 y **la cuenta** (*"hora y media a la semana, seis horas al mes, más de setenta al año"*).
10. **⭐ "Ninguna de las dos." (RunnerPro, `No estás estancado, estás asimilando`):** la cita del lector (*«Llevo semanas igual»*), *"Te explico lo que está pasando, porque no es lo que crees"*, las **dos salidas que toma todo el mundo** (1. aprieta más · 2. lo deja) y *"Ninguna de las dos."* Es las tres opciones de `§8h` punto 6 en versión corta. Y la Pd2 como **predicción**: *"casi todos los que se «estancan» en octubre son los que en diciembre me escriben…"*.
11. **La cicatriz con objeto físico (Juan, `Lo que le diría al Juan de hace 4 años`):** las cajas del primer negocio en el garaje de sus padres, una cifra pequeña (*"sus únicos 2000€ ahorrados… se quedó con 100 € en la cuenta"*), 3 lecciones numeradas y **la PD vuelve al objeto** (*"Las cajas siguen en el garaje. No las he tirado a propósito"*). Pilar 7 de libro.
12. **EDEM cierra el bucle de su encuesta de un clic (`Resultado de la encuesta.`, `§8i` punto 1):** enseña los resultados y la decisión (*"Mantendremos el estilo y cuidaremos la extensión"*) y se ríe de sí mismo (*"soy consciente de la ironía de anunciarlo después de soltarte una chapa sobre miniaturas"*). **Si algún día hacemos la encuesta de un clic, el correo siguiente enseña el resultado.** Y en `Cómo echar a las visitas.`: *"Publicar más no siempre lo arregla. Un desconocido que te grita quince veces sigue siendo un desconocido. Solo que ahora te cae mal."* (el volumen como enemigo, en una línea) y el CTA con referido y fecha real: *"el último grupo empieza el 23 de octubre. Por si estabas en duda, por si conoces a alguien que se lo estaba pensando."*
13. **Sonia Ferrent cede su newsletter a Víctor Garcés (`[BONUS]`), y es la tesis de una newsletter B2B pequeña:** *"en B2B, si en tu lista hay 80 personas y 30 son responsables de compras de tu sector, la cosa va bien"* · *"Termina cada edición con una pregunta o encuesta"* · *"Responde todos los emails"* · un cliente le llegó *"después de leerme durante 3 años"*. **Respalda desde fuera nuestra lista de ~107** y la PPD de pregunta. ⚠️ Sus cifras (+27k suscriptores) no se citan.
14. **La firma con apodo del día, cuarta ventana:** Juan `el hierbas` · `el ex-perdido (bueno, a ratos todavía)`.

#### 🆕 Competencia
- **lemlist (08/10), `Your website visitors have names now`:** identifica a la PERSONA que visita la web (solo EE. UU., con un proveedor externo) y le monta *"an AI-generated campaign… launch automated outreach"*. **Tercera vez en cinco semanas que un competidor promete automatismo** (lemlist 09/09, Kakiyo 28/09). Nuestra contraposición sigue siendo el puente que admite lo que no hacemos (`§8i` punto 2). ⚠️ Lo de identificar visitas de la web toca a nuestro caso de Arania (`global §4.4b-ORDEN`): si algún correo lo usa, va con su `hasta`.

#### 📱 Un dato de LinkedIn que no es de correo, pero hay que saberlo
**Lara Acosta (05/10):** la semana anterior *"every single person… had the worst impression week of their entire LinkedIn journey"*, con días de 9 y 76 impresiones en su cuenta, y la hipótesis (de otro creador, sin pruebas) de un **techo semanal de impresiones**. ⚠️ **Es una afirmación de fuera, no un dato nuestro.** Si en la revisión de posts aparecen caídas raras entre el 28/09 y el 04/10, se cruza con esto antes de culpar a un gancho o una palabra (`feedback capado: primero el texto`).

#### ⛔ Lo que NO se copia
- El registro de Isra (tacos, sexo, *"si te caigo mal no lo compres"*) y sus erratas (`vinera`, `Haber, haver, aver`, `demediado`, `ordenado` por *ordenador*). Las de Juan (`simple.Porque`, `díaviviendo`).
- La escasez de Hugo (*"Solo 10."* ×3 por correo): es real para él y **para nosotros sería falsa** (el webinar no tiene aforo, `global §4.4b-WEBINAR`).
- El correo-plantilla de Tendios (arriba) y las 23-31 enlaces de SINGULARU y Cosas de Freelance.

#### 📥 Intake (el compañero de marketing)
Lavender: quinta semana llegando la de Illinois. Hoppy Copy: cuarta semana sin nada. lemlist y Tendios: vivas.

### 8l · ⭐ NOVENA VENTANA — 21 newsletters, 8 remitentes, 7 días (13-19 oct 2026, analizado el 2026-10-19)

ZIP `newslettershasta19oct.zip`, 27 ficheros. **Fuera del conteo (6):** SINGULARU (4, contraste), Lavender (1, **sexta semana llegando la mala**) y 1 aviso de notas de Substack. **Dentro (21):** **Isra Bravo (6)**, **Hugo López (5)**, Lara Acosta / The B2B Creator (5, en inglés), Juan Domínguez (2), Cosas de Freelance (2), Kieran Flanagan (1). **🔴 RunnerPro y BOGA/EDEM no mandaron nada esta semana** (primera vez desde agosto); lemlist, Tendios y Hoppy Copy tampoco. Si la semana que viene siguen sin llegar, el compañero de marketing comprueba las suscripciones.

**Por qué esta ventana pesa:** **tres remitentes venden una FECHA a la vez y con tres relojes distintos**, justo cuando a nosotros nos queda un correo antes del webinar del 28/10: Isra (su evento mensual del domingo 25, el precio sube el sábado 24 a las 23:59), Hugo (la lista de su mentoría cierra el martes 20) y Lara (su programa en grupo cierra el domingo 18 por la noche).

#### ⏰ Horas y asunto (método de siempre: `Date` a +02:00)
- **Isra 15:29, 6 de 6** (novena ventana sin moverse) · Juan 16:01-16:02, miércoles y viernes · Cosas de Freelance **08:02 el jueves y un lunes a las 06:01** · **Hugo sin hora fija en lanzamiento (10:19-19:35, domingo incluido)**, igual que en `§8k`. Nada cambia en nuestras 09:05.
- **Remitentes-persona en español (n=15): mediana 36 caracteres.** Dentro de la banda 31-37 por quinta ventana. **Hugo es la excepción que confirma la regla: 41-79 caracteres y 3 de 5 con paréntesis de segundo golpe** (`Hoy abro la lista (y elijo yo una a una a las 10)`). Es el único que se pasa de nuestro techo de 62 y es el que vende con más presión.
- **Asunto + preheader como dos mitades, sexta ventana:** Juan 2 de 2 (`Me compré un coche para fardar` + `(y me di cuenta de la tontería que estaba haciendo)` · `Cuánto dinero tiraste el mes pasado?` + `Te regalo mi excel 🎁`). **El paréntesis de segundo golpe vive en el preheader**, y el emoji también, nunca en el asunto.
- **Asunto de una palabra con un sitio:** `Japón` (Isra, 5 car). El asunto más corto de la ventana y no tiene nada que ver con lo que vende.

#### 🚀 CÓMO SE VENDE UNA FECHA, tercera ventana con el mismo patrón
1. **⭐⭐ Hugo, 5 correos en 6 días y cada uno abre DESDE UN SITIO, en tiempo real:** `Te escribo desde el tren.` · `Llevo un par de días en Andorra.` · `Aprovecho que es mi último día en Andorra`. Y cierra igual: *"Bueno, te dejo, que el tren no espera"*, *"te dejo, que me están esperando y llego tarde"*. **La crónica del momento convierte un correo de venta en una carta**, y la salida con prisa cierra sin presionar al lector (la prisa es del que escribe). **Para Kaixito es gratis: su sitio es el libro** (dormido encima, buscando en él, con las gafas), y es lo que usa el correo 9.
2. **⭐⭐ Hugo desactiva en la PD el miedo del indeciso:** *"Hay gente que se queda mirando la pantalla, pensando «¿y si no encajo?», «¿y si mi negocio es demasiado pequeño?»… Lo peor que puede pasar es que te diga que ahora no es tu momento. Y te lo diré con cariño."* **Nombra la duda con sus palabras y le pone el techo al riesgo.** Para nuestro webinar la duda equivalente es *"¿me van a vender algo?"* o *"¿esto es para empresas como la mía?"*. ⚠️ En nuestra PD no va una pregunta (`§5`, 19/10): la duda se nombra en el CUERPO y en afirmativo, o no se nombra.
3. **⭐ Un caso real por correo, con nombre de pila y su frase literal** (Hugo: Marcos, Lorena, Yusep y Sergio, Sonia · Isra: la doctora con demasiadas opciones, la pareja que ha eliminado todas las situaciones de venta, la academia de inglés con 200 clientes que no ve su segundo negocio). **Es el molde de `§8i` confirmado por cuarta ventana**: cada correo de una cuenta atrás entra por un caso distinto que se resolverá en la fecha. ⚠️ Nosotros no tenemos casos con permiso: el caso es una ESCENA inventada sin empresa (`§7`) o la mascota.
4. **⭐ La pregunta reformulada (Isra):** *"Es probable que no sea la pregunta adecuada. La buena podría ser: ¿Qué cojones tengo ya delante de mi cara que todavía no estoy cobrando?"*. Coge la pregunta que se hace el lector y le da una mejor. Versión Neety sin taco: *no es «¿dónde encuentro más empresas?», es «¿cuáles de las que ya tengo delante me pueden comprar?»*. Es el molde de `§8h` (la pregunta del lector que el cuerpo tumba) con la pregunta buena dicha en voz alta.
5. **El reloj en la PD, en todos los correos de la semana (Isra, PD2 y PD3):** *"El sábado 24 de octubre, a las 23:59, subo el precio de 250 € a 400 €"*. Tercera ventana. ⛔ **No se copia:** nuestro webinar no tiene aforo ni precio (`global §4.4b-WEBINAR`). Nuestro reloj es la fecha y el día de la semana, y va en la línea de contexto del ninja, no en la PD.
6. **Lara: cada día del programa con lo que tendrás ESE día** (*"By Tuesday, their LinkedIn profile is optimised. By the end of week 2… By week 4…"*). **El resultado partido en fechas concretas se cree más que el resultado entero.** Para una sesión de 30 minutos no hay semanas, pero sí minutos: lo que te llevas en la primera parte, en la segunda y en la tercera (la escalera gratis → Claude → Neety). Sin prometer automatismo (`§7`).
7. **Lara pone NOMBRE al dolor:** *"I call this posting into the void"*. Una etiqueta corta para algo que el lector vive y no sabía nombrar. Es Hoppy Copy (`§8g`, *"darle al lector el lenguaje de su problema"*) hecho marca. ⚠️ Lara también afirma que LinkedIn publicó en 2025 un estudio de su algoritmo y lo retiró, y que lee el titular del perfil para repartir: **sin verificar, no se cita**. Interesa a los posts (titular de los jefes): queda como pregunta.

#### ⭐ LO DEMÁS QUE MERECE ROBARSE
8. **⭐⭐ El gag que se repite entre correos (Isra, 3 de 6):** *"Haber, haver, a ver…"*, siempre igual y siempre a mitad de correo. **Un tic de humor fijo es una marca de voz que el lector espera**, como su `Pd: Arriba.`. El de Kaixito ya existe y está a medio usar: **el libro** (lo apunta todo en él, se enfada con él, se duerme encima). Cada correo de la mascota lleva una broma del libro, y la PD es su sitio natural (`§5`, 19/10).
9. **La pregunta final de reflexión que no pide respuesta (Juan):** *"Si nadie pudiera ver lo que compras, ¿seguirías gastando tu dinero en las mismas cosas?"*. El correo acaba en la cabeza del lector sin pedirle que conteste. **Encaja con la regla de las postdatas del 19/10**: si se pregunta, se pregunta en el cuerpo y para pensar, nunca en la PD ni para que conteste.
10. **El regalo en el preheader (Juan):** `Te regalo mi excel 🎁` debajo de un asunto de dolor (`Cuánto dinero tiraste el mes pasado?`). Es nuestro lead magnet dentro del correo. ⚠️ Para posts, `regalo` es familia de riesgo (`brand-voice §2c`); en correo no hay clasificador, pero es la palabra de las ofertas de SINGULARU.
11. **El correo de recompromiso de 89 palabras (Cosas de Freelance, `Una pregunta`, día 60 del suscriptor):** *"¿Sigues queriendo un negocio freelance que te dé libertad? Si es que sí, respóndeme con un «sí»."*. ⚠️ **Nuestro dato dice que pedir respuesta da cero** (correo 0, correo 8). Si algún día se hace, en versión de un clic (`§8i` punto 1).
12. **La cifra que se le ve al propio sector (Hugo, PD):** *"Casi el 95% dijo lo mismo: recomendaciones y boca a boca. ¿Y publicidad? Un 23%. Media buyers que viven de la publicidad… y casi no la usan para ellos."* **El zapatero sin zapatos, con cifra.** Versión Neety: comerciales que viven de encontrar clientes y los buscan como hace diez años. Solo con cifra propia verificada (`§7`).
13. **Isra cuenta un dato sin fuente y deja el bucle abierto:** *"la gente se da de baja en mucho mayor porcentaje de las listas de emails que no les venden nada, que de las que les venden cosas… si quieres lo hablamos otro día"*. ⚠️ **Sin fuente: no se usa.** Contra nuestro dato no cuadra del todo: nuestras bajas viven en la cohorte del evento, no en los correos que no venden (`historial-newsletter`, 05/10).

#### 🦉 LO QUE ESTA VENTANA LE DA A KAIXITO, y es la regla nueva del día
**Iker, 19/10:** *"al usar la mascota solemos jugar bastante con la psicología emocional… pero no caigamos en la trampa de repetir otra vez… algo parecido pero diferente, variado, nuevo, que sorprenda"*.

**Las palancas emocionales que ya ha gastado Kaixito, una por correo:**
| correo | asunto | palanca |
|---|---|---|
| 0 | `¿no te acuerdas de mí?` | culpa: el olvido, con reproche de broma |
| 4 | `te guardo la silla o no?` | FOMO: perderse la sala |
| 7 | `cuántas empresas tiene tu lista?` + `No me lo digas, que me enfado.` | enfado de broma: romper una creencia |
| **9** | `a ti también te entra sueño?` + `Yo anoche me quedé frito encima del libro.` | **complicidad y torpeza propia** (la mascota falla y cae mejor, `§8i` punto 12) sobre el dolor de buscar |
| **10** | `no se lo digas a mis jefes, vale?` + `He cotilleado su guion de mañana.` | **travesura y secreto compartido**: cotillea el guion que sus jefes se dejaron en la mesa (víspera del webinar). GIF curiosidad |
| **11** | `se te escapó el webinar? no pasa nada` + `Te lo paso por la puerta de atrás.` | **alivio**: la grabación directa, sin formulario. GIF alegría |
| **12** | `me colé en la maleta de mis jefes` + `Se iban a San Francisco sin mí.` | **ternura**: quería ir a San Francisco con sus jefes, se cuela en su maleta y la cremallera no cierra (`Lo que sobraba era yo.`). GIF estresado |

#### ⭐⭐ KAIXITO CUELGA DE UNA TRASTADA SUYA, DEL ASUNTO A LA PD (2026-10-26, correo 10)
> **Iker, sobre la v1:** *"me falta un poco de chispa, un poco de gracia… con esta mascota tenemos un tono… gracioso, travieso, pícaro"*. **Sobre la final:** *"me parece brutal… súper divertido, súper chulo. Sin jugarnos a la contra"*.

- **La v1 informaba:** una chuleta de 3 preguntas con Kaixito de narrador, abierta con `Martes.` y un guiño al correo anterior. Pasaba el validador (46/46) y era plana.
- **La final ACTÚA:** Kaixito cotillea el guion de sus jefes y todas las piezas cuelgan de esa trastada. El asunto pide guardar el secreto, la apertura es `Shhh.`, las 3 preguntas son "lo que pone el guion", el cuerpo siembra `Y yo soy una mascota muy cotilla.` y el ninja lo gira contra el dolor (`Cotillear empresa por empresa a mano te lleva meses.`). Cierra con `Tú haz como que no has visto nada.` y la PD echa la culpa al libro. **El contenido no cambió** (las 3 preguntas reales de la sesión): cambió que la mascota hace algo.
- **La regla:** antes de escribir un correo de Kaixito se decide su trastada (cotillear, esconderse, liarla, colarse) y se pasa por todas las piezas. Una trastada por correo, inocente, con el lector de cómplice. Nunca a costa del que compra, ni con datos o conversaciones de terceros (lo que cotillea es de casa).
- *Lectura mía, sin medir:* lo que la hace funcionar es que el lector participa en un secreto (complicidad), no que la mascota cuente un chiste. Se mide en el correo 10.
- **⛔ La mascota habla en su registro; lo que cuenta de la EMPRESA va en el del lector (2026-11-02, correo 12).** El lector es un director industrial de más de 50: `mis compis` (el equipo que atiende la reunión) y `te lo dicen a la cara` (si no encaja) se leen como poco serios o bruscos. Quedó `lo miramos contigo` y `Y si no encaja, te lo decimos.` La broma vive en la escena de Kaixito; la reunión y el equipo se cuentan como los contaría la empresa. *(sin medir: criterio del equipo)*
- **⛔ Si el correo se queda en «correcto», no se entrega (2026-11-02).** Las versiones de la silla pasaban 59/59 y eran planas: la trastada (sentarse en una silla) no sorprendía y el asunto no tenía ninguna palabra con fuerza (`ocupa`). Lo que funcionó: una trastada con un objeto universal y cargado (`el sueldo`), con giro absurdo (`De 0 € a 0 €.` / `Por algo se empieza.`), y esa misma palabra llevada hasta el dolor (`El que no tiene gracia es otro.` → el sueldo del comercial que se pasa meses buscando) y al ninja. El test: ¿lo podría mandar otra newsletter cambiando la firma? Si sí, falta trastada. *(sin medir: criterio del equipo)*
- **⛔ La broma no se explica (2026-11-02, correo 12).** `Lo de mi sueldo es de broma.` avisaba al lector de que lo de arriba era un chiste: si hace falta decirlo, no funciona. El giro tiene que llevar al dolor sin pasar por una línea que aclare. **Mecanizado** como fallo en `validar-email.py` (`Broma explicada`). *(sin medir: criterio del equipo)*
- **⛔ El dinero de la casa no es trastada (2026-11-02, correo 12).** El sueldo o la nómina de la mascota se leen como la empresa bromeando con lo que paga, aunque firme Kaixito: puede volverse en contra dentro de casa. La v4 (`adivina cuánto me he subido el sueldo?`) era original y se cambió por eso. **Mecanizado** como fallo en `validar-email.py` (`Dinero de la casa como trastada`). *(sin medir: criterio del equipo)*
- **El correo se cruza con lo que publican las tres cuentas esos días (2026-11-11, correo 13).** Antes de entregar, se mira en `historial-publicaciones` lo publicado y lo programado de la víspera al día siguiente del envío. Si un post ya cuenta el mismo ángulo, el correo busca otro; y si un post dice lo contrario (un lead magnet que usa la IA para saber a quién vender frente a un correo que se ríe de quien copia la lista de la IA), el correo cambia. La lista y LinkedIn comparten lectores. *(sin medir: criterio del equipo)*
- **La IA que falla, siempre en casa ajena (2026-11-09, correo 13).** Si una escena cuenta a alguien que saca una lista con la IA y le sale mal, ese alguien es de otra empresa inventada, descrita sin nombre (`en una fábrica de válvulas`). Nunca la mascota ni sus jefes: se leería que nuestros resultados son los de cualquier IA, y la creencia tiene que quedar como ajena. Kaixito se queda de observador con su propia trastada (aquí, poner notas en su libro). Vale igual para posts (`brand-voice`, NO CRITICAMOS). **Mecanizado** como fallo en `validar-email.py` (`IA en la escena de casa`). *(sin medir: criterio del equipo)* **🔄 Matiz del 16/11 (correo 14):** la regla es para la IA que da una lista **mal**. Si la mascota usa la IA y le sale **bien**, y lo que no llega es la escala (empresa a empresa frente a todo el mercado), es el nivel 2 de la escalera de `brand-voice` (CANÓNICO «IA genérica») y vale en casa: queda gracioso y no dice que nuestros resultados sean los de cualquier IA. Se declara con `--ia-nivel2` en `validar-email.py`. El check ahora caza también `chat` y `Claude`. *(sin medir: criterio del equipo)*
- **Con un mismo hecho, se busca la perspectiva antes que el chiste (2026-11-02).** Con los jefes en San Francisco salieron dos versiones de lo mismo (la oficina vacía: la silla, el sueldo) y la buena llegó cambiando de punto de vista: la mascota que quería ir con ellos. Antes de escribir, se apuntan tres perspectivas del hecho (quien se queda, quien quiere ir, lo que se llevan) y se elige la que da una trastada con objeto físico. La que funcionó es una escena que cualquiera ha vivido (la maleta que no cierra) y una palabra que hace de hilo hasta el ninja (`sobrar`), con la salida de la discovery rematando la trastada (`A mí ya me lo dijo la maleta.`). La escena sale de lo que le pasa a Kaixito, no de su forma, que no está confirmada (`§4b`).
- **⛔ La micro-apertura rota de FRASE y de MOLDE (2026-11-02, correo 12).** `Aviso de mascota.` (4) y `Confesión de mascota.` (9) ya gastaron el molde `X de mascota`, así que `Ascenso de mascota.` era la tercera vez aunque la frase fuera nueva. Antes de elegir una, se mira la lista de `historial-newsletter` (aperturas usadas) buscando el molde, no solo la frase. **Mecanizado** como fallo en `validar-email.py` (`Apertura gastada`): cada apertura enviada se añade a `APERTURAS_USADAS` al programar. *(sin medir: criterio del equipo)*
- **La micro-apertura no se elige por el corpus si no dice nada:** `Martes.` venía del `Domingo.` de RunnerPro, que funciona porque su domingo es siempre el mismo pilar. Aquí el día no decía nada (El equipo: *"me parece un poco flojo"*). Ninguna de nuestras aperturas está medida.
- **Y la fecha va en relativo coherente con el envío:** en la víspera `mañana miércoles`, nunca `el miércoles 28` si la PD dice `mañana` (Iker, mismo día).

- **⛔ La misma palanca no vuelve en los 3 correos siguientes de Kaixito**, igual que el ángulo y la frase del ninja (`global §2.0b-VENTANA`). Y el **FOMO de evento** (perdérselo, quedarse fuera, `sin ti`) ya salió dos veces (correos 3 y 4): **para el webinar no se usa**, porque además no hay aforo.
- **El GIF va con la palanca:** culpa → estresado · FOMO → curiosidad · enfado → enfado · torpeza/complicidad → **aburrimiento** (estreno). **Queda alegría sin estrenar**: es la de las buenas noticias (un caso, una novedad de producto, el correo de después del webinar).
- **Palancas sin gastar, para cuando toque:** orgullo de la mascota (le han sacado en la portada, se le ha ocurrido algo), ternura o petición pequeña (*me acompañas?*, solo si no huele a FOMO), alivio (el problema tenía arreglo), sorpresa (un dato que no esperaba) y vergüenza ajena de broma.

#### ⛔ Lo que NO se copia
- El registro y el humor sexual de Isra (`Japón`), sus tacos y sus erratas (`acer`, `esuna`, `entodavia`, `vences` por *veces*, `avazar`). Las de Juan (`decómo`, `dinerodel`).
- **La escasez de Hugo y Lara** (*"solo voy a escoger a 10"*, *"FINAL 24 hours"*): real para ellos, falsa para un webinar sin aforo (`global §4.4b-WEBINAR`).
- El testimonio con coletilla de Isra (cuarta vez): sin permiso escrito del cliente, no tenemos testimonio.
- Los enlaces repetidos 3-4 veces por correo (Hugo, Juan): nuestra regla es uno (`§3`).
- Las cifras de otros sin fuente (Lara: *"1,520%"*, *"150,998 impressions"*; Hugo: el 95%; Isra: el dato de las bajas).

#### 📥 Intake (el compañero de marketing)
Lavender: sexta semana llegando la de Illinois. **RunnerPro y EDEM: primera semana sin nada.** lemlist, Tendios y Hoppy Copy: sin nada esta semana.

### 8m · ⭐ DÉCIMA VENTANA — 21 newsletters, 8 remitentes, 7 días (19-26 oct 2026, analizado el 2026-10-26)

ZIP `newslettershasta26oct.zip`, 30 ficheros, descomprimido en una carpeta nueva y leído como datos. **Fuera del conteo (9):** SINGULARU (6, contraste), Lavender (2, **séptima semana llegando la mala**) y 1 aviso de notas de Substack. **Dentro (21):** **Isra Bravo (7)**, **Hugo López (6)**, Juan Domínguez (3), Lara Acosta / The B2B Creator (1), Sonia Ferrent (1), Cosas de Freelance (1), BOGA/EDEM (1, vuelve) y **🆕 WaLead (1, competencia directa: es su número 1)**. **🔴 RunnerPro: segunda semana sin nada**; lemlist, Tendios y Hoppy Copy, tampoco. **El compañero de marketing comprueba la suscripción de RunnerPro** (lo dejamos dicho el 19/10).

**Por qué esta ventana pesa más que ninguna:** **Hugo vende una CLASE EN DIRECTO Y GRATIS** (miércoles 4 de noviembre, 19:00), **nuestro formato exacto**, y en esta ventana está su secuencia entera de calentamiento, del primer correo a la invitación. Isra cierra su evento mensual con un correo por día. Y un competidor de prospección B2B en español arranca newsletter.

#### ⏰ Horas y asunto (Date pasado a hora española; ⚠️ **desde el domingo 25/10 es +01:00**, ya no +02:00)
- **Isra 15:29 hora española, 7 de 7**, también después del cambio de hora (su envío sigue la hora local, no la UTC). **Hugo, en modo clase, por la mañana** (09:13 el 22/10, 09:36 la invitación del 26/10); en modo mentoría iba de 10:07 a 19:35 · Juan 16:01-16:02 · WaLead 09:00 del martes · Sonia 08:01 · Cosas de Freelance 08:02. Nada cambia en nuestras 09:05, **pero ahora son 09:05 +01:00** (`§9c`).
- **Asuntos:** Isra sigue entre 9 y 31 caracteres (`No es No.`, `NO existe`). **Hugo alarga en la cuenta atrás, 54-84 caracteres, con corchete o paréntesis** (`[Invitación] Solo para media buyers y agencias (y una lección…)`): es el único que pasa de nuestro techo de 62, como en `§8l`. La regla de ≤40 no se toca.

#### 🎓 CÓMO SE CALIENTA UNA CLASE GRATIS EN DIRECTO (Hugo, 4 correos en 5 días), lo que nos sirve para el próximo webinar
1. **⭐⭐ Día 1, el autodiagnóstico por niveles** (`Del 1 al 5, ¿dónde está tu negocio hoy?`): cinco momentos, cada uno con una escena que se reconoce (*"te vas de vacaciones con el portátil en la maleta"*), y luego el giro: en los cinco frena lo mismo, tres cosas. **El lector se coloca solo antes de que le vendan nada.** Versión Neety: cinco momentos del comercial industrial (busca él a mano, tiene una lista que no se acaba, tiene equipo y no sabe a quién llamar…), sin afirmar en cuál está el lector (`§7b`).
2. **⭐⭐ Día 2, la pregunta que decide el temario** (`Pregunta rápida…`): tres dolores numerados más *"Es otra cosa"*, y la promesa *"según lo que me respondas, la clase va a poner más foco"*. **El lector co-diseña la clase, y eso ya es inscribirse a medias.** Cuenta tres conversaciones de un evento: los tres decían que necesitaban más clientes y *"Ninguno de los tres necesitaba más clientes."* ⚠️ **Él lo pide por respuesta, y a nosotros responder nos da cero** (correos 0 y 8, `§5` del 19/10): si se hace, **en versión de un clic** (tres enlaces, `§8i` punto 1).
3. **Día 3, el teaser con el número y sin el contenido:** *"Son 3 palancas"* · *"Mañana te cuento cuáles son"*. Nombra cuántas son y para el correo antes de decirlas.
4. **⭐⭐ Día 4, la invitación: fecha y hora en la 2ª línea y el enlace en el 3er párrafo**, antes de contar por qué la hace. **Y la promesa es lo que harás AL DÍA SIGUIENTE**, no el temario: *"que cuando cierres el Zoom sepas qué palanca vas a tocar"*. La PD es un caso real con nombre de pila y su frase entre comillas (Sonia: *"ahora sí que tengo un negocio"*). **Para nosotros:** el correo que vende el webinar promete lo que el comercial hará el jueves por la mañana (a quién llamar primero), y la fecha y el enlace van arriba.
5. **Lo que NO se copia de la secuencia:** el aforo de 500 (nuestro webinar no tiene, `global §4.4b-WEBINAR`), los 3 enlaces por correo y la palabra para que Gmail no lo mande a Promociones (*"Respóndeme… MELÓN"*, *"arrástralo a la pestaña Principal"*): nuestras aperturas (55-63%) no tienen ese problema.

#### 🗓️ EL CIERRE DE UN EVENTO CON UN CASO POR CORREO (Isra, 6 correos)
6. **⭐⭐ Cada correo, UN caso real de un asociado y una contradicción universal:** el producto que encanta y no se vende, la audiencia que confía y no compra (*"Atención no significa clientes."*), 20.000 € en cursos para recuperar 4.000, el negocio con millones de clientes que no saben que lo quieren. Siempre con la pregunta de cierre *"¿Te está pasando a ti?"*. **Es la mitad de `§8l` punto 3 con la otra mitad puesta: la contradicción.** Versión Neety: *una lista de 2.000 empresas y ni un nombre al que llamar*, *el comercial que nunca falla y no sabe explicar por qué* (sin cliente con nombre, `§7`).
7. **⭐⭐ La víspera, la lista de lo que se verá, escrita como las preguntas del lector** (`MAÑANA evento. Altas dentro.`): nueve guiones que empiezan por *"Qué hacer cuando…"*, *"Cómo…"*, *"Por qué…"*. **Es el temario sin parecer un temario.** Para el correo de la víspera de un webinar: 3 preguntas (impares, `global §2.5b`) que el comercial se hace y que la sesión contesta.
8. **⭐ La PD que quita el miedo a no poder ir:** *"Si no puedes asistir no pasa nada, queda subido en tu zona privada."* Para nosotros vale **solo si la sesión se graba y se manda** (duda abierta con Iker, `historial-publicaciones`: los inscritos de México no pueden a las 3:00).
9. **⛔ Lo de Isra que no se copia, otra vez:** el precio que sube (`Pd2`, ×6), los tacos y el registro sexual, las erratas (`arriva`, `absurso`, `parasiempre`) y el *"no me seas socialista"* (opinión política: nunca en la casa). *(criterio de marca, sin medir)*

#### 🆕 WALEAD, COMPETENCIA DIRECTA (`[GTM#1] HubSpot ha comprado una herramienta para cerrarla`, 20/10)
10. **Lo que venden:** **señales** («toda señal tiene tres partes»: qué vigilas, de dónde sale y cada cuánto, qué haces cuando salta) y que montarlas es barato (*"2,40 € al mes"*). Su frase: *"Las herramientas te dan hecha la segunda parte."* **Para nosotros es el contraste, no el molde:** nuestros clientes compran la identificación, no la señal (`aboutme`, memoria del diferenciador), y el ninja nunca promete la señal (`CLAUDE.md`). No se entra en su guerra.
11. **⭐ Lo que sí se roba, el formato:** una caja arriba con **«¿Por qué te llega este email?»** y los tres motivos (usas la herramienta, viniste a un evento o webinar, te apuntaste a la lista); **«Para hacer esta semana»** con 3 pasos; **«La pregunta»** de un lector con su respuesta; **«La noticia»** con *"Qué significa para ti"*. ⭐ **La caja de «por qué te llega» es la respuesta a nuestro problema de bajas:** las bajas de los correos 6 y 9 son de la cohorte de Neety Forward (5 de 6), que no pidió una newsletter. ~~Desde hoy, el correo que vaya a la lista 16 lleva una línea que recuerda el motivo~~ 🔄 **02/11: no es de todos los correos, solo de casos puntuales** (el primer correo a una cohorte nueva, o cuando el contenido depende de su origen, como la exclusividad de la grabación del 11). Una lista que ya lleva varios correos no duda de por qué le llega, y la línea repetida suena a excusa. A/B cerrado en `historial-newsletter`, 02/11.

#### ⭐ LO DEMÁS QUE MERECE ROBARSE
12. **⭐ El reencuadre en mayúsculas como título de sección (Juan):** *"NO TE FALTA INFORMACIÓN, TE FALTA CLARIDAD"*. Y *"No siempre necesitas más disciplina. A veces necesitas un sistema que no dependa de ella."* Versión Neety, sin prometer automatismo (`§7`): *no te faltan empresas, te falta saber cuáles*.
13. **⭐ La IA como ingrediente mágico (EDEM, `IA para todo.`):** un diálogo que se repite (*"¿Cómo mejoramos las ventas? — Con IA."*) hasta el absurdo, y el giro: lo que no funcionaba *"era lo que esperábamos de ella"*. **Es la complicidad con el escéptico que pide nuestro comprador industrial**, sin juzgarle (`CLAUDE.md`). Vale para un MITO de correo o un post de Iker.
14. **El caso de una línea con su embudo en números (Cosas de Freelance):** *"mandó 50 paquetes… Seis fueron a posibles clientes… Tres acabaron contratándola."* Tres cifras en una frase y se entiende el método entero. Solo con cifras nuestras y verificadas.
15. **La maldición del conocimiento (Juan):** borraba preguntas por creerlas obvias y *"el problema es mi percepción"*. Escribe *"para el Juan de hace 3-4 años"*. **Para nosotros:** el comercial que nunca ha usado una herramienta de búsqueda es el lector; lo básico no sobra.

#### 📥 Intake (el compañero de marketing)
Lavender: séptima semana llegando la de Illinois. **RunnerPro: segunda semana sin nada (comprobar la suscripción).** EDEM vuelve. **WaLead: nueva, se queda en el corpus como competencia** (cada 15 días).

### 8n · UNDÉCIMA VENTANA — 16 newsletters, 7 remitentes, 7 días (26 oct - 2 nov 2026, analizado el 2026-11-02)

ZIP `newslettershasta2nov.zip`, 22 ficheros, leídos como datos. **Fuera (6):** SINGULARU (2), Lavender (3, **octava semana llegando la mala**) y 1 aviso de Substack. **Dentro (16):** Isra Bravo (7), Juan Domínguez (3), Hugo López (2), Cosas de Freelance (1), BOGA/EDEM (1), Lara Acosta (1), Kieran Flanagan (1, en inglés). **Sin nada:** RunnerPro (tercera semana), lemlist, Tendios, Hoppy Copy; WaLead va cada 15 días.

**Por qué pesa:** es la semana en que la newsletter vuelve a `/solicitar-demo` (correo 12) después de tres correos de evento, y la serie lleva **14 clics a la demo y 0 reuniones** (`historial-newsletter`, 29/10). Lo que se buscó es cómo vende el corpus un compromiso (una llamada, un directo con venta dentro).

#### ⏰ Horas y asunto (Date a +01:00)
Isra 15:29, 7 de 7 · Juan 16:01 lunes y miércoles · Hugo sin hora fija (19:44 y 10:01) · Cosas de Freelance 08:02 · BOGA 12:03. **Remitentes-persona en español (n=13): mediana 32 caracteres y 6 palabras**, dentro de la banda 31-37 por sexta ventana; Hugo vuelve a ser el único por encima de 62. **Asunto + preheader como dos mitades:** Juan 3 de 3, y BOGA con una palabra de asunto y la curiosidad en el preheader (`Factos` + una frase). Nada cambia en nuestras 09:05.

#### 🗓️ CÓMO SE VENDE UN COMPROMISO SIN QUE PAREZCA ANUNCIO (lo que usa el correo 12)
1. **⭐⭐ Nadie promete «sin venta». Lo que hacen es decir qué pasa, cuánto dura, quién está y para quién NO es** (Juan, directo de 60 minutos con un máster detrás: avisa de que habrá venta, da tres «sí te merece la pena» y dos «no es para ti», y cierra con que prefiere decirlo a que pierdas la hora). **Para nosotros:** la reunión se cuenta por su duración, con quién es y la salida honesta que ya promete la página (`si no encajamos, te lo digo yo mismo`). El «para quién no es» encaja con el anti-ICP (`neety-icp`: compradores concentrados) y se dice sin juzgar al lector.
2. **⭐ Quitar el deber de llegar preparado** (BOGA: no hace falta llegar con todas las respuestas). Versión Neety: `no hace falta traer ninguna lista preparada`.
3. **⭐ Lo que se lleva aunque no compre** (Juan regala una calculadora al apuntarse; Hugo promete la herramienta con la que trabaja con cada cliente). Para la demo solo con lo que de verdad se ve en ella: empresas de su mercado y con quién hablar dentro (la página enseña ese buscador en directo).
4. **El después del clic en verbos cortos** (Isra: lo pides, te llega, lo lees). Versión Neety, como bloque de tres: `Eliges hora. / Le cuentas qué vendes. / Y ves qué empresas encajan.` Sin estrenar.
5. **La reunión como visita y no como venta** (Cosas de Freelance, el único que pide una reunión explícita: *"te muestro por dentro"*), y con una alternativa al vendedor (hablar con un cliente). ⚠️ Nosotros no tenemos clientes con permiso para eso.
6. **La sesión 1:1 en condicional** (Isra: lo que haría si te tuviera delante). Molde de cuerpo para un correo de demo: `Si te tuviera delante, te preguntaría qué vendes…`.

#### ⭐ LO DEMÁS QUE MERECE ROBARSE
7. **El reloj del año** (BOGA: las semanas que quedan para cerrar el año). Pilar CALENDARIO de noviembre: el cierre del año como fecha, sin escasez inventada.
8. **Vender sin caso de éxito** (Cosas de Freelance: se pierde la venta por falta de confianza, no de casos). Mientras no haya casos con permiso, la confianza la pone quién está detrás y el «si no encaja, te lo digo».
9. **Desmontar el «esto no es para mí»** (Isra: un oficio pequeño puede tener mejor historia que una multinacional). Para la duda «¿es para una empresa como la mía?», sin cifras.
10. **El usuario intensivo de IA que deja de usarla para escribir** (Kieran, en inglés). Refuerza la complicidad con el escéptico de `§8m` punto 13 y el veto del automatismo.

#### ⛔ Lo que NO se copia
Los tacos, el registro sexual y la opinión política de Isra; las erratas (Isra, Juan, BOGA); el aforo y el contador de Hugo y el «ya está lleno» de Cosas de Freelance (escasez que para nosotros sería falsa); el *"la IA ya está haciendo una purga"* de Hugo (choca con la visión de la casa) y su *"auténtica basura"* (juzga al sector); las cifras sin fuente (ROI en 30 días, el 50% de conversión, el «ocho de cada diez»); los 54 enlaces de Cosas de Freelance.

#### 📥 Intake (el compañero de marketing)
**RunnerPro: tercera semana sin nada, comprobar la suscripción ya.** Lavender: octava semana con la de Illinois, darse de baja o corregirla. Sonia Ferrent: solo llegan sus notas de Substack, falta la suscripción a la newsletter. lemlist, Tendios y Hoppy Copy: comprobar si siguen vivas.

### 8o · DUODÉCIMA VENTANA — 26 newsletters, 9 remitentes, 8 días (2-9 nov 2026, analizado el 2026-11-09)

ZIP `newslettershasta9nov.zip`, 35 ficheros, leídos como datos. **Fuera (9):** SINGULARU (6), Lavender (2, novena semana llegando la mala) y 1 aviso de Substack. **Dentro (26):** Isra Bravo (8), Lara Acosta y Jake / The B2B Creator (5), Juan Domínguez (4), WaLead (3 invitaciones de Luma), Hugo López (2), BOGA/EDEM (1), Sonia Ferrent (1, primera newsletter suya que llega), Cosas de Freelance (1) y Vibe Prospecting (1, aviso de cierre). **Sin nada:** RunnerPro (cuarta semana), lemlist, Tendios, Hoppy Copy y Kieran Flanagan.

**Por qué pesa:** el correo 12 volvió a `/solicitar-demo` y dejó 5 personas en el enlace, 0 solicitudes y el máximo de bajas de la serie (`historial-newsletter`, lectura ampliada del 09/11). Lo que se buscó es cómo pide el corpus algo a quien acaba de llegar, y qué cambiar en el siguiente correo a la reunión.

#### 🧳 LO QUE ENSEÑA EL CORREO 12 (la maleta), leído contra su dato y contra el corpus *(hipótesis, n=1)*
1. **Pedimos la reunión en el segundo correo de su vida.** 4 de las 6 bajas y 4 de las 5 personas que pulsaron llevaban 2 correos o menos (altas del 28/10 al 02/11). La cohorte nueva es a la vez la que responde y la que se va, unas 80 personas de 198. `§5b` ya colocaba la invitación al diagnóstico en los días 12-14 y prohibía el doble flujo; esa secuencia no está montada y la cohorte entró directa a la newsletter.
2. **El que vino por contenido y se fue:** 2 de las 6 bajas pulsaron la grabación en el correo 11 y se dieron de baja en el siguiente. Recibieron lo que pidieron y lo siguiente fue una reunión.
3. **El lector no aparece hasta el enlace.** El dolor va en primera persona de la mascota (`me pasaba igual`, `se me iba la vida`) y el primer `contigo` llega en la línea del enlace, hacia el 75% del correo. Juan abre su correo de negociación con la escena del lector y un `te suena` sin afirmar nada (compatible con `§7b`).
4. **La línea del enlace y la siguiente tiran en sentidos opuestos.** Se promete mirar lo que sobra en una lista y justo después se dice que no hace falta traer nada. Falta decir con qué se queda el lector tras esa media hora (`§8n` punto 3, que este correo no usó).
5. **Kaixito no es el sospechoso que parece.** El remitente es fijo desde el 14/10 (`§5-UNA-VARIABLE`, que manda sobre la rotación de `§1`), así que cuatro Kaixitos seguidos es la regla y no un error. Lo que sí sigue en pie es que `§1` le reserva derivar y no cerrar, y que el dato del 12 no separa destino y cansancio. Además fueron 3 correos en 8 días (27/10, 30/10 y 03/11), justo lo que `§5` limitó el 02/11.
6. **3,0% de bajas.** La señal 4 de `§0b` fue un 3,65%. Un correo aislado no es un perfil, pero dos seguidos en esta banda sí empezarían a dibujarlo.
7. **Lo que sí funcionó:** el bloque `El libro, dentro. / Yo, dentro. / La cremallera, no.` y `Lo que sobra en una maleta se ve, en una lista no.` Abrió un 68,2%, en la banda de la serie. La escena no es lo que falló; lo que está en duda es el salto de la escena a la petición.

#### ⏰ Horas y asunto (Date a +01:00)
Isra 15:29, 8 de 8, también en fin de semana · Juan 16:01-16:02, ahora lunes, miércoles y viernes · Hugo sin hora fija (viernes 15:17, domingo 19:27) · BOGA 12:03 · Sonia y Cosas de Freelance 08:01 · WaLead de 10:01 a 14:08. **Asunto de remitentes-persona en español (n=15): mediana 40 caracteres y 7 palabras**, por encima de la banda 31-37 por primera vez en siete ventanas; lo empujan Isra y Hugo con asuntos de 55 a 80. Una ventana no mueve la regla de ≤40. Asunto + preheader como dos mitades: Juan 3 de 4. Nada cambia en nuestras 09:05.

#### 🎯 CÓMO SE PIDE ALGO SIN ROMPER LA CONFIANZA (para el siguiente correo a la reunión)
8. **⭐⭐ Pedir para un tercero (BOGA).** El aviso del máster no se dirige al lector sino a alguien de su entorno que lo esté valorando, se aclara que no hace falta tener nada decidido y se reconoce que no se quiere añadirle tareas. Baja la presión y abre el reenvío. Versión Neety: `si tienes cerca a quien lleva lo comercial…`, útil porque parte de la lista no decide.
9. **⭐⭐ La objeción dicha antes que el lector (Hugo).** Reconoce que ya te habrán llegado decenas de correos de Black Friday y que estarás con la guardia alta, y solo después sigue. Y el fundador reticente: al principio no lo veía y cuenta qué le hizo cambiar. Versión Neety: reconocer que esa lista lleva meses viendo el mismo enlace.
10. **⭐ Lo que está cerrado se nombra por lo que NO es (Hugo).** Una caja sellada descrita solo por negación, hasta el directo. Para un webinar: una parte de la sesión que no se cuenta, siempre que exista de verdad.
11. **⭐ Dosificar (Isra, dos correos).** Defiende que lo persuasivo es lo que decides no explicar todavía, y lo practica cortando el correo a mitad de explicación. Encaja con correos cortos y con no contar la reunión entera.
12. **La venta siempre al final y en una palabra (Isra, 7 de 8).** Última línea, solo el nombre del producto como enlace y una PD que apunta hacia arriba; el octavo no vende nada. Dato para la fila de posición del ninja (el correo 11, con el enlace al 82%, saca el mejor clic desde el correo 7), sin aislar.

#### ⭐ ÁNGULOS QUE MERECE ROBAR
13. **⭐⭐ El viaje como veta (Isra).** Tres correos de la misma semana salen de un viaje a Japón: cada concepto local es una lección de negocio distinta. **Nosotros tenemos San Francisco y lo gastamos en un chiste.** Al volver los jefes, una serie corta firmada por el primer jefe con lo que vio de verdad, solo con hechos comprobados.
14. **⭐⭐ La cifra de debajo (Juan).** Le entusiasma un número grande, mira debajo y encuentra otro mucho menor, porque ha cambiado la forma de contar. Cierra preguntándose qué está celebrando. Versión Neety: empresas en la lista contra empresas a las que de verdad se les puede vender; las cifras, solo verificadas.
15. **⭐⭐ No tener que aprender medio oficio (Juan, la hipoteca).** Contratas a alguien para que te ayude y acabas estudiando su trabajo. Encaja con el comercial industrial que compra una herramienta y acaba de técnico. ⚠️ Solo esa mitad: la otra (yo solo firmé) sería prometer automatismo (`§4.4b-MUNICIÓN`).
16. **⭐ Montarlo cuando va bien (Cosas de Freelance).** La imagen de los dos aviones: el que vuela paga el combustible del que despega, y el peor momento para arrancar es cuando ya te ha fallado el cliente gordo. Para CALENDARIO de noviembre: buscar la lista de enero cuando el trimestre aún va bien.
17. **⭐ Black Friday en contra (calendario: viernes 27/11).** El corpus entero se llena de descuentos desde el 02/11. Kaixito puede ser el que no tiene nada que rebajar. No se inventa oferta ni fecha.
18. **⭐ Nominar (Kleo, K100).** Cinco correos en ocho días con una sola petición: propón a alguien o a ti mismo y recibes una imagen para publicar. **Es la mecánica de nuestros peloteos llevada al correo:** `¿qué empresa debería estar en el próximo mapa?` da candidatos reales y autoidentifica al ICP. Responder nos ha dado cero (correos 0 y 8), así que sería en un clic y sin formulario de suscripción (`§4a-SIN-GATE`).
19. **Lo que dejé de hacer con la IA y lo que hago ahora (Sonia).** Estructura de dos mitades y la idea de que lo que delegas deja de entrenarse. Refuerza `§8m` punto 13 y la visión de la casa. Su uso de transcribir reuniones no se copia (`brand-voice §2c-DATOS`).

#### 🥊 COMPETENCIA
20. **WaLead acelera en directos:** 3 invitaciones en 8 días (base de datos, clase para agencias, señales el miércoles 11/11). Compite por volumen (presume de millones de profesionales y empresas) y por señal: justo lo que el ninja no promete, y nuestro contraste sigue siendo la identificación. **Usa la invitación de Luma como canal**, unas 100 palabras y un botón de aceptar. Nosotros no: invitar en frío choca con `§0b` y con que un clic no es consentimiento.
21. **Vibe Prospecting (Explorium) anuncia su cierre para el 02/12/2026** y que la empresa deja de operar. Correo firmado con DKIM de su dominio; sin contrastar fuera. Posible noticia para Iker, verificando antes en una segunda fuente.

#### Lo que NO se copia
Tacos, registro sexual y desprecio al lector de Isra; sus erratas; el superlativo de Hugo; el `Re:` de Kleo en un recordatorio masivo, que simula una conversación (`§0b`); las 1.700-2.400 palabras de Sonia, Cosas de Freelance y B2B Creator; las cifras sin fuente.

#### 📥 Intake (el compañero de marketing)
**RunnerPro: cuarta semana sin nada.** Lavender: novena semana con la de Illinois. **Sonia Ferrent ya llega** (cerrado el pendiente de `§8n`). lemlist, Tendios y Hoppy Copy siguen sin dar señal. El ZIP trae correos fechados el 09/11 por la tarde: la ventana llega hasta hoy.

### 8p · DECIMOTERCERA VENTANA — 21 newsletters, 9 remitentes, 8 días (9-16 nov 2026, analizado el 2026-11-16)

ZIP `newslettershasta16nov.zip`, 28 ficheros, leídos como datos. **Fuera (7):** SINGULARU (4, comercio), Lavender (3, **décima semana llegando la mala**). **Dentro (21):** Isra Bravo (6), Hugo López (4), Juan Domínguez (2), Cosas de Freelance (2), WaLead (1, la newsletter `[GTM#2]`), Sonia Ferrent (1), BOGA/EDEM (1), The B2B Creator / Kleo (2), Kieran Flanagan (1, en inglés), HappyScribe (1, producto). **Sin nada:** RunnerPro (quinta semana), lemlist, Tendios, Hoppy Copy.

**Por qué pesa:** el correo 13 abrió un 44% (el 12, un 68%) con las mismas ~5 personas en el enlace y 2 bajas en vez de 6. La pregunta era si la caída venía del asunto, del pilar o de otra cosa.

#### 📉 LA CAÍDA DEL CORREO 13 NO ES DEL ASUNTO: ES DE MICROSOFT 365 *(medido contacto a contacto, n pequeño)*
1. **Las aperturas de Apple no se mueven (28 → 27) y las de los escáneres tampoco** (aperturas en los 2 primeros minutos: 18 → 17). Lo que cae son las aperturas humanas: `trackableViews` 69 → 50.
2. **La caída es igual en todas las cohortes** (antigua 19% → 15%, evento 38% → 26%, altas desde el 28/10 37% → 28%, webinar 50% → 36%): no es cansancio de un grupo.
3. **Por proveedor del buzón está toda en un sitio.** Aperturas humanas en los 3 últimos correos, mismos destinatarios: **Microsoft 365 corporativo (51 buzones) 7 · 10 · 2**; Google (Gmail y Workspace) 7 · 9 · 7, plano; resto de servidores, 9 · 8 · 6. Gmail personal, 24% → 22%. **Los buzones de Microsoft dejaron de ver el correo 13**, casi seguro en correo no deseado, cuarentena o la pestaña «Otros».
4. **Los dos brazos del A/B abrieron igual (26,3% contra 26,3% de aperturas rastreables)**, así que el tipo de asunto no lo explica. Lo que cambió en el 13 respecto al 12, aparte del texto: primer envío A/B de la serie, jueves en vez de martes y el GIF servido desde el CDN de la cuenta cancelada de MailerLite (el 12 también, así que eso solo no lo explica). **Sin comprobar cuál de los tres.**
5. **Lo bueno del 13 era aparente:** más clic por apertura porque cayó el denominador, no porque pulsara más gente (~5 personas, como el 12). Y menos bajas porque lo vieron menos y porque los que querían irse se fueron en el 12.
5b. **🔄 Mismo día, más tarde: Microsoft 365 tuvo una caída mundial el 12-13/11** (Exchange Online y Teams, más de 70 países; fuentes: Wikipedia «2026 Microsoft outage», On-Site Technology, TechRepublic). Microsoft da como inicio del impacto las 05:05 hora del este, **11:05 en España**; el pico visible fue entre las 18:00 y las 19:00, y el correo entrante se quedó en cola hasta la tarde del 13 (retrasado, no perdido). **Explica una parte, no toda:** el 13 salió a las 09:09, y en los correos 11 y 12 entre el 85% y el 90% de las aperturas humanas de Microsoft llegan antes de las 11:05 (10 de 11 y 9 de 11). En el 13, en esa franja, hubo 1. La caída sí se come las aperturas de la tarde y de los días siguientes, y deja el dato del 13 en Microsoft **sin valor para comparar**: no prueba un problema de entrega nuestro. **Lo decide el correo 14** (sin caída, sin A/B y con el GIF de Brevo). Antes de leer una caída de aperturas, se mira el estado de Microsoft y de Google esos días.
6. **Cómo se mira desde ahora:** `metricas-brevo.py` da el total; el reparto por proveedor sale de las estadísticas de contacto de Brevo (aperturas con hora) más el MX del dominio. Si Microsoft vuelve a caer en el 14 sin A/B y con el GIF de Brevo, se mira la reputación del dominio en Microsoft (SNDS) y se manda una prueba a un buzón de Outlook antes del 15.

#### ⏰ Horas y asunto (Date a +01:00)
Isra 15:29, 6 de 6 · Juan 16:01 · Hugo sin hora fija (15:55 a 20:22) · WaLead jueves 09:01 · Cosas de Freelance y Sonia 08:01 · BOGA 12:03. **Asunto de remitentes-persona en español (n=15): mediana 31 caracteres**, vuelve a la banda 31-37 tras el 40 de `§8o`. Nada cambia en nuestras 09:05.

#### ⭐ LO QUE MERECE ROBARSE
1. **⭐⭐ Hacer visible un problema que el lector no ve (Isra, la pasta de dientes de Hopkins).** El problema no es tenerlo, es estar tan acostumbrado que parece normal. Versión Neety: el comercial que da por hecho que su mercado son las empresas que ya conoce. Encaja con la objeción del chat (`global §4.4b-MUNICIÓN`, 17 empresas): el lector no sabe cuántas le faltan.
2. **⭐⭐ «Calcula cuántas empresas podrían comprarte. Casi nadie lo sabe» (WaLead, competencia, tarea para esta semana).** Es nuestra promesa central dicha por otro. Para nosotros, sin cifra inventada: el número lo da la demo, no el correo.
3. **⭐ El testimonio que llega sin pedirlo (Isra, el pódcast de los vinos).** Alguien cuenta en público que aplicó lo suyo y le cambió el negocio, y el correo solo lo relata. Para nosotros, solo con un cliente que lo haya dicho en público y con permiso.
4. **⭐ Hacer con la IA el trabajo aburrido sin soltar la decisión (Juan, la IA que pasa sus gastos al Excel).** «La IA me quita trabajo, pero no la responsabilidad». Es la misma frontera de la casa: propone y decide el comercial (`brand-voice` CANÓNICO «IA genérica»).
5. **El propósito revisado a final de año (Juan, los 11 errores de enero comprobados en noviembre).** Pilar CALENDARIO de diciembre: lo que nos prometimos para la prospección de 2026 y lo que se cumplió.
6. **El ejemplo de la señal que ya trae la conversación hecha (WaLead, la oficina recién abierta).** Para nosotros, la señal cierra y no abre (`global §4.4b-ORDEN`).
7. **La caja cerrada de Hugo, cuarta semana:** cuenta atrás de 4 correos en 4 días hacia un directo con venta. Confirma `§8o` punto 10; no aplica sin evento.

#### 🥊 COMPETENCIA
WaLead pasa de invitaciones de Luma a newsletter quincenal propia (beehiiv, unas 1.500 palabras, índice, tarea de la semana, pregunta de un lector, noticia y reserva de demo al final). Su tesis: el outbound clásico murió por escribir a todo el mundo, y la salida es la señal y el GTM Engineer. Sigue sin competir en la identificación del mercado, que es lo nuestro, aunque la nombra en su tarea 3.

#### ⛔ Lo que NO se copia
Los tacos, el registro sexual y el tono despectivo con el lector de Isra; sus erratas; el superlativo y la escasez de Hugo («la más bestia», «última oportunidad»); las 1.500-3.400 palabras de WaLead, Cosas de Freelance y B2B Creator; las cifras sin fuente.

#### 📥 Intake (el compañero de marketing)
RunnerPro: quinta semana sin nada. Lavender: décima semana con la de Illinois. lemlist, Tendios y Hoppy Copy siguen sin dar señal.

## 9 · Entrega y validación (cada email, sin excepción)

### 🤝 5-COLABORACION · CUANDO EL CORREO DIFUNDE ALGO DE UN TERCERO (2026-10-05, correo 7)
Hay correos en los que, además del nuestro, toca dar visibilidad a algo de otra entidad con la que colaboramos (el primero: los Premios de Marketing de Euskadi de AMA, con quien el primer jefe y la compañera de diseño ya dieron una sesión en mayo, `aboutme §2`). **Se hace sin regalarle el correo y sin estropear el nuestro:**
1. **El correo se escribe con nuestro pilar y nuestro ninja, como cualquier otro.** Lo del tercero no es el tema: va de añadido.
2. **⛔ CORREGIDO POR IKER EL MISMO DÍA: LOS DOS VAN EN EL CUERPO, ANTES DE LA FIRMA.** La primera versión mandaba el del tercero a la PD y Iker lo tumbó: *"ponerlo después de la despedida y entre las postdatas queda fatal… si no, nadie va a pulsar en la web de la otra empresa"*. Es nuestro propio dato aplicado al tercero: **con el enlace al final, 0 clics de 336** (`§5-NINJA-POSICION`). Si el compromiso es difundir, el enlace tiene que estar donde se pulsa.
3. **Bien separados entre ellos:** el nuestro donde la historia toca fondo, el del tercero **al final del cuerpo**, con al menos dos bloques de por medio (una frase que lo presente en la voz del remitente, p. ej. Kaixito: *"Y un recado que apunto con letra grande."*). Juntos se roban el clic (`§3`).
4. **El bloque del tercero tiene la MISMA FORMA que nuestro ninja:** 2-3 líneas pegadas, **cada una ≤55 caracteres sin la URL** para que ninguna se parta en dos en el móvil, y la última es UNA oración + `:` + enlace. El equipo: *"cada línea del bloque es corta; nunca hacemos líneas tan largas que caigan en dos líneas"*. Lo que no cabe ahí (el plazo, el reenvío) va a la PD, sin enlace.
5. **Siempre en positivo y con su nombre completo** (`brand-voice §5`), con el dato que le sirve al lector (para quién es, si cuesta algo, cuándo cierra), **verificado en la fuente del tercero**. Si dos fuentes del tercero no coinciden, **manda lo que nos ha dicho el tercero directamente** (su mensaje, y su web si coincide) sobre un documento suyo más viejo, y no se le pide confirmación a nadie (05/10: *"lo que nos han dicho será la realidad"*). En el correo 7 el PDF de bases decía 15/10 y el mensaje y la web 30/10: vale el 30.
6. **Su enlace lleva un UTM en ESPAÑOL y que se entienda sin explicación**, porque quien lo va a leer es el que lleva la web del tercero, no nosotros: `utm_source=newsletter-neety&utm_medium=correo&utm_campaign=correo-07`. Así ven en su analítica que el tráfico les llega de nuestra newsletter, y nosotros lo contamos en `linksStats` para poder darles el número.
6b. **Mecanizado:** `validar-email.py <fichero> --colaboracion` exige que el primer enlace sea el nuestro, que los dos vayan antes de la firma, separados por al menos dos bloques, y que el del tercero sea un bloque de 2-3 líneas ≤55 acabado en oración + `:` + enlace. Probado rompiéndolo en los tres sentidos (en la PD, pegado al nuestro, línea larga).
7. **Es excepción, no pilar:** un correo con dos llamadas a la acción como mucho cada 6-8 correos, y nunca dos seguidos.

- **Cada email va en su bloque cercado** (` ``` ` sin lenguaje), formato exacto:
  ```
  REMITENTE: Iker
  ASUNTO: …
  PREVIEW: …

  (cuerpo del email, con sus saltos de línea reales)

  (firma)
  P.S. …
  ```
- **Sin markdown dentro del bloque** (los emails van en texto plano).
- Fuera del bloque: pilar, segmento objetivo, el porqué del ángulo, los avisos 🔴 y los datos con su año (entrega interna).
- **Validador mecánico:** `python scripts/validar-email.py <fichero.txt>` y pegar el resultado en la entrega, como con los posts. Si esa línea falta, es que se ha saltado.
  - **🆕 Checks añadidos el 2026-09-14 con el corpus de `§8g`** (los 5 probados rompiendo el dato a propósito y viéndolos caer): **la `¿` de apertura** si el asunto pregunta (fallo duro) · **aviso a partir de 40 caracteres de asunto**, que es la diana nueva, no el techo · **el punto final deja de avisar** en asuntos de ≤4 palabras y sigue avisando en los largos · **la micro-apertura** de 1-4 palabras con punto en la línea 1 (aviso) · **PPD** cuando hay PD y no hay segunda (aviso).
  - **🆕 Checks de RITMO añadidos el 2026-09-15** (El equipo: *"nunca puedes poner un ritmo predecible de bloques ni en el correo ni en las publicaciones, y nos faltaría un bloque de tres"*). Estaban en `validar-post.py` desde el 06/08 y **en el correo no los miraba nadie**, así que el correo 4 salió con `1-2-1-2` de apertura y sin un solo bloque de 3, y lo cazó él a ojo en dos iteraciones. Ahora: **al menos un bloque de TRES** (fallo duro) · **ciclo de 2 o de 4** (aviso) · **tramo en espejo `1-1-X-1-1`** (aviso) · **la línea suelta domina, ≥55%** (aviso).
  - **🆕 Checks del WEBINAR y de LUMA añadidos el 2026-10-13** (correo 8, el primero que enlaza la sesión del 28/10). La regla de `global §4.4b-WEBINAR` solo estaba en `validar-post.py`: **línea suelta de encima con miércoles 28, online y gratis** (fallo duro) · **el ninja no vende escasez** (fallo duro) · **sin `webinar`** (aviso) · y para cualquier enlace a Luma, **la identidad va en `utm_source` y empieza por `correo-`** (fallo duro, `§1`). Probados rompiendo el borrador en los tres sentidos. Los del webinar caducan solos el 28/10.
  - **🆕 Longitud del cuerpo (2026-10-19):** sin firma, PD, URL ni GIF. **Fallo duro por encima de 180 palabras y aviso entre 159 y 180**; la diana es 116-158, la de los correos 0-7. El correo 8 (240) fue el peor de la serie (1 clic limpio, 0 inscritos) y ningún check lo veía. Probado: el texto del correo 8 cae con 237 y el 9 pasa con 116.
  - **🆕 Racha de sueltas (2026-10-13):** aviso a partir de **5 líneas sueltas seguidas** sobre lo que ve el lector (la lista con marcador no cuenta). Lo cazó Iker a ojo en el correo 8: seis sueltas entre el primer par y la lista, y ningún check lo veía porque el ciclo y el espejo miden otra cosa. Probado con esa versión.
    - **⛔ El tramo de la venta NO entra en el patrón del ciclo**, y no es una excusa: su forma la impone otra regla (`global §4.4b-EVENTO-CONTEXTO`, línea de contexto + bloque de dos), así que contarlo sería medir una regla contra otra. **El espejo sí se mide sobre el texto completo**, porque es un patrón que ve el ojo.
    - **⚠️ Y el ciclo es AVISO y no fallo duro por un dato nuestro:** el **correo 3**, publicado y aprobado, lleva `1-2-1-3-1-2-1-2-1`. Tumbarlo sería silenciar a un ganador, que es justo lo que `global §3.2` dice que no se hace. **Probado rompiendo el dato**: la versión vieja del correo 4 cae con "falta un bloque de TRES".
- **Pase de criterio en silencio** (lo que el script no ve): ¿el asunto abre un gap real o describe? ¿la primera línea recompensa? ¿una sola idea? ¿el remitente encaja con el tema? ¿el caso es real? ¿el ángulo no está quemado de emails anteriores (mirar `historial-newsletter.md`)? **🆕 16/11 (correo 14, primera versión 67/67 con dos fallos de criterio):** ¿la casa suena necesitada de clientes (`mis jefes necesitaban clientes`)? ¿el lector aparece antes del enlace o solo en el ninja? ¿si se pide la reunión, se regala algo antes (el nivel 2 entero, `brand-voice` CANÓNICO «IA genérica»)? Las dos primeras ya son aviso en `validar-email.py`; la tercera sigue siendo criterio. **Y el pase de criterio se escribe en la entrega, no se hace en silencio.**

### ⛔⛔ 9a-BIS · TODA CAMPAÑA NACE EN BORRADOR Y CON LA PRUEBA ENVIADA; SE PROGRAMA SOLO DESPUÉS DE QUE IKER LA REVISE (2026-08-27 · aclarado el 26/10) — CANÓNICO *(criterio de proceso, no se mide)*

> **🔄 Aclaración de Iker (26/10):** *"los correos primero siempre se dejan en borrador y se me envía la prueba. Y cuando yo reviso que está todo ok, claro que tú sí que lo programas. La regla dice que de primeras nunca se deja programado."* El "nunca, ni aunque lo pida" es **de primeras**: una vez que Iker ha revisado la prueba y da el OK, programarlo es lo que toca. El título anterior ("nunca programada, ni aunque lo pida") llevó a frenar un envío ya revisado el 26/10.

> **Iker, literal, tras descubrir el bug del preheader duplicado (`§3b`) mandándose su propio test:** *"a partir de ahora nunca me dejes de primeras las cosas en programado, siempre me las tienes que dejar en borrador hasta que yo no valide con un correo de test que me envío a mí mismo... nunca lo puedes programar, aunque yo te lo diga. O sea, siempre me tienes que frenar, a menos que ya haya revisado."*

**La regla, y es la excepción a "hazlo si te lo pide":** al crear cualquier campaña de Brevo, **nunca se pasa `scheduledAt`**, sin importar que Iker diga explícitamente "prográmala ya" o dé fecha y hora. Se crea en borrador, se le dice claramente que está en borrador y qué falta (mandarse el test y confirmarlo), y solo se programa cuando él dice que ya ha revisado el test — eso sí es la validación que pide, no hace falta que repita la frase exacta cada vez.

**Por qué:** el bug del `§3b` (preheader duplicado) llevaba **3 tandas enviadas** antes de que nadie lo viera, porque nadie se había mandado un test. El validador mecánico y el pase de criterio no lo cazan — es justo el tipo de fallo que solo se ve abriendo el correo de verdad en una bandeja real.

**Flujo de envío con el panel (20/11/2026):** el correo validado se sube con `neety_newsletter_publicar`, Iker lo aprueba en `https://contenido.neety.team/newsletter`, y al crear la campaña de Brevo (siempre en borrador, con la prueba enviada) se vincula con `neety_newsletter_vincular`.

### ⭐ 9b · AVISOS DE PRE-ENVÍO — se pegan SIEMPRE debajo del texto entregado (2026-08-06)
Igual que en LinkedIn se avisa de adjuntar la imagen o de pasarle las tipografías al diseñador, **toda entrega de un correo termina con esta lista**. No es opcional y no se resume: se pega entera, porque es lo que se olvida cuando hay prisa.

```
🔴 ANTES DE ENVIAR A NADIE:
0. Una sola variable en prueba, declarada (§5-UNA-VARIABLE).
   Y `python scripts/salud-suscriptores.py` en verde: si no, faltan suscriptores.
1. Prueba a `testers` (mínimo 4, y que NO sean los 4 el mismo cliente de correo).
2. RESPONDER a esa prueba y comprobar que la respuesta llega al buzón que se lee.
3. Abrirlo en MÓVIL y en modo OSCURO.
4. Que el pie legal y la baja salgan UNA sola vez y en ESPAÑOL.
5. Que el GIF anime, y que su primer fotograma se entienda solo (Outlook lo congela).
6. Que los enlaces del cuerpo y de la PD lleven donde tienen que llevar.
7. Test de spam (Mail-Tester o equivalente) antes del primer envío masivo del dominio.
8. Comprobar si cae en Principal o en Promociones.
9. Destinatarios apuntados al GRUPO correcto, no a "todos los suscriptores".
10. Envío ESCALONADO: nunca la lista entera de golpe.
11. Texto plano con las MISMAS frases que el HTML (son dos capas, §9c).
12. Cuenta → Rastreo del enlace: que `utm_campaign` sea el de ESTE correo.
    Se hereda del envío anterior (§9c).

🔴 Y DESPUÉS DE DARLE A ENVIAR (o de programar):
13. RECARGAR el panel y confirmar que la campaña está en Enviadas y no ha
    vuelto a Borradores. Ha pasado 2 de 2 veces (§9c).
```

- **El nº 2 es el más importante y el que más se olvida:** si las respuestas no llegan al buzón, un correo de re-permiso no vale absolutamente nada, y no te enteras hasta que es tarde.
- **El nº 9 ha estado a punto de fallar de verdad** (2026-08-06): la campaña se quedó apuntada a "todos los suscriptores" con 1.333 contactos mientras el plan era mandar a 50.
- **Resumen al final** de cada entrega (`working-preferences §0b`).

---

## ⭐ 9c · OPERAR LA HERRAMIENTA — todo lo aprendido montando el correo 0 (2026-08-06)

Un día entero de fricción, destilado. **Léelo antes de montar cualquier campaña.**

> ⚰️⚠️ **ESTA SECCIÓN SE ESCRIBIÓ SOBRE EL PANEL DE MAILERLITE, y desde el
> 2026-08-20 el proveedor es Brevo (`§0c`). Ninguno de los pasos concretos de
> panel está verificado en Brevo.**
>
> Lo que SIGUE VALIENDO es el **tipo** de trampa, porque se repite en cualquier
> plataforma y es lo que costó un día descubrir: los UTM cuelgan de la cuenta y
> no de la campaña · el pie legal no se puede quitar · hay ajustes que se
> resetean al tocar por API · darle a enviar no es haber enviado · la
> verificación gratuita de listas no cubre nuestro caso · la lista de supresión
> se monta ANTES que nada.
>
> **Cada apartado hay que volver a comprobarlo en Brevo la primera vez que se
> use, y corregir aquí lo que cambie.** Lo que NO depende del proveedor —la
> lista de supresión (`§9c` LISTA DE SUPRESIÓN), el ritmo de tandas, los
> testers por cliente de correo, el dominio que no dice el país— vale tal cual.

### Lo que se edita SIEMPRE por duplicado
**⛔ Un correo tiene DOS capas y hay que tocar las dos.** El HTML es lo que ve la gente; el **texto plano** es una versión alternativa oculta que **leen los filtros de spam**. Si el HTML va en español y el texto plano se queda en la plantilla inglesa por defecto, es una incoherencia que puntúa en contra. Cada vez que se cambia una frase, se cambia en los dos sitios.
- **Dónde está el texto plano:** paso *Enviar o programar* → flecha desplegable junto a **"Editar contenido"** → **"Editar versión de texto plano"**. No está dentro del editor.
- Debe terminar siempre con el `{$unsubscribe}`.

### Los dos pies de página
Hay **dos** y hay que repartirlos, o salen duplicados:
- **Pie de la CUENTA** (Configuración de la cuenta → *Detalles de la empresa y descargo de cancelación*): nombre, dirección y aviso legal. Es el que se añade solo a todo.
- **Pie de la CAMPAÑA** (formulario "Pie de página" dentro del editor): **solo los textos de los enlaces**. Se vacían *Nombre de la compañía*, *Detalles de la empresa* y *Aviso legal* para que no se repitan.
- **⛔ No se puede quitar el pie de la campaña:** es el que lleva el enlace de baja, y MailerLite bloquea el envío sin él.
- **Si los campos de texto de enlace están vacíos, sale `you_unsubscribe`**, una clave de traducción sin resolver. Hay que rellenar *Texto del enlace para cancelar suscripción* (`Darme de baja`) y *Texto de enlace del centro de preferencias* (`Cambiar mis preferencias`).
- 🔴 **Y marcar las casillas "Forzar la actualización… en borradores"**, o los cambios NO llegan a la campaña ya creada. **Esta fue la causa de que pareciera que nada se guardaba.**

### Ajustes que se olvidan y muerden
- **Idioma: por CAMPAÑA, no por cuenta.** No se hereda de una campaña a otra ni de la cuenta. Controla el pie legal y la página de baja.
- **Zona horaria: ✅ `Europe/Madrid (+02:00)`, verificado en el panel el 2026-08-11.** Se programa en hora española directamente, sin ajustar nada. ⚠️ **26/10: desde el domingo 25/10 España está en +01:00 (CET).** Si se programa por API con la hora escrita a mano, va `09:05+01:00`; el `+02:00` de los correos 6-9 mandaría el correo a las 08:05. Vuelve a `+02:00` el último domingo de marzo.
  - ⚠️ **Pero la API SIEMPRE devuelve UTC**, tenga la cuenta la zona que tenga. Un envío para las 09:01 de Madrid aparece como `scheduled_for: 07:01`. **Eso es correcto, no es un fallo**: son el mismo instante. Al verificar por API hay que restar las 2 horas (1 en invierno) antes de dar nada por roto.
- **Banner "Sent by MailerLite":** se quita en Configuración de la cuenta → *MailerLite branding*. Incluido desde el plan Comfort.
- **Los correos de PRUEBA no generan enlaces de baja ni de preferencias reales**: no se pueden pulsar. Es lo único del checklist que solo se verifica enviando de verdad.

### 🔴🔴 DESDE LA WEB NUEVA, LOS CONSENTIMIENTOS NO LLEGAN A BREVO (detectado el 2026-10-14)

**La tubería que funcionaba:** formulario de `recursos.neety.com` → Postgres de recursos (`leads.consent_comms`) → el CRM lo lee cada hora (`sales-crm-Neety/src/resources_leads.js`) → audiencia `📥 Recursos · Todos` → lista 15 de Brevo.

**Lo que cambió:** desde la web nueva, todos los formularios de neety.com (`/solicitar-demo`, `/contacto`, `/newsletter`, las fichas de `/academia`) guardan el consentimiento en **la D1 `landing` de neety.com** (`leads.consent_comms = 1`, `origin = 'neety'`), y **el CRM no la lee**. La sincronización solo va de recursos a neety.com (`neety-resources/src/lib/sync-landing.js`), nunca al revés, y el 13/10 se retiraron las APIs públicas de recursos (410).

**Medido el 14/10:** el último contacto que entró a la lista 15 fue el **22/09**. En la D1 hay **5 consentimientos de neety.com (06/10-13/10) que no están en Brevo**. Se leen con `npx wrangler d1 execute landing --remote` desde el repo `landing` (la sesión tiene acceso a Cloudflare).

~~**Mientras no se arregle la tubería,** antes de cada envío se cruzan los `consent_comms = 1` de la D1 con Brevo y los que falten se suben a mano.~~ Ya no hace falta (arreglado el 14/10, abajo). Antes de un envío basta con comprobar que el último alta de la lista 15 es reciente.

**⭐ MANDA LA DECISIÓN MÁS RECIENTE DE LA PERSONA (2026-10-14, CRM 4c9d7ed).** Una casilla marcada DESPUÉS de una baja la deja sin efecto: el CRM borra la baja, la desbloquea en Brevo y sube a la persona. ⛔ **Salvo una queja de spam**, que nunca vuelve sola: una segunda queja es lo que más pesa para que un proveedor cierre la cuenta. Caso: Jonathan, bloqueado en agosto, volvió a marcar la casilla el 13/10 y entró el 14/10 a las 12:19. Una baja posterior a la casilla sigue mandando. **Brevo sigue siendo la fuente de verdad de las bajas** (allí se registra quien pulsa "darse de baja"); lo que manda sobre una baja es una casilla nueva, nunca un dato viejo del CRM.

**✅ RESUELTO Y EN PRODUCCIÓN EL 14/10 a las 11:32** (web `landing` a53d938 en `main`, CRM `saldu` fd56817 en `master`). Comprobado en producción: a las 11:33, al arrancar el CRM, entraron solos en la lista 15 los 4 consentimientos atascados (42 → 46). El quinto **no entra, y es correcto**: estaba bloqueado desde agosto (`Desktop/BREVO-CONTACTOS-BORRADOS/bloqueados-no-volver-a-escribir.txt`), así que la baja manda aunque volviera a marcar la casilla. El aviso al momento de la web está probado en las pruebas y desplegado (el endpoint responde 401 sin clave); falta verlo con la primera casilla real.

**🔧 El arreglo (14/10):**
- **Web nueva** (`landing`, rama `claude/crm-leads-sync`): `GET /api/crm/leads` con el secreto de la atribución, y aviso al CRM al momento cuando alguien marca o desmarca la casilla o se borra un lead en el admin.
- **CRM** (`saldu`, rama `claude/leads-web-nueva`): lee los leads de neety.com (el Postgres de recursos queda de respaldo) y sube a Brevo en la misma vuelta. **Brevo manda en las bajas:** antes de subir a alguien nuevo se le pregunta a Brevo y, si está bloqueado, se apunta la baja en el CRM. Repaso diario de bloqueados de la cuenta.
- **El circuito queda:** formulario de neety.com → D1 → aviso al CRM (al momento) y lectura cada 6 h (14/10: cada hora era gastar llamadas para uno o dos altas al día) → audiencia `📥 Recursos · Todos` → lista 15 de Brevo. De vuelta: el webhook de Brevo (bajas, rebotes, spam) más el repaso diario → `mkt_unsubscribes` del CRM → nunca se vuelve a subir.
- Probado: web 120/120 y CRM 630/630. **Falta la prueba en producción tras fusionar:** ver que los 5 entran en la lista 15.

### 📬 DE DÓNDE ENTRAN LOS SUSCRIPTORES DESDE EL 2026-08-18: LA LANDING DE CORREO
**Hasta ahora la lista se alimentaba de la base del CRM y de los gates de recursos. Desde el 18/08 hay una puerta propia: `recursos.neety.com/newsletter/` (alias `/correo/`), que es un formulario y nada más.** 🔄 Desde el 22/11/2026 esa puerta es `https://neety.com/newsletter` (`recursos.neety.com` ya no existe).
- **Le llega tráfico desde el SEGUNDO spam ninja de los posts** (`global §4.4e`): el bloque de correo que va en historia, despiece, insight, evento y meme corto. No va en mapa, ni en "Los 10", ni en el post del lead magnet.
- **El formulario pide nombre, correo y el desplegable de "¿cómo nos conociste?"**, que es lo que permite segmentar: la mayoría vendrán de LinkedIn, pero no todos. **Ese campo y los UTM se validan mutuamente**, igual que ya pasó el 10/08 con el `origen: newsletter` del que vino del correo 0.
- **El consentimiento de newsletter es obligatorio ahí, y esa página es la ÚNICA donde lo es** (`lead-magnet-web §3b`): en un gate de recurso o en `/agendar/` la casilla siempre es voluntaria, porque obligar a suscribirse para descargar otra cosa convierte peor y además es consentimiento agrupado, que por RGPD no vale. En `/correo/` sí, porque ahí el servicio que se pide **es** el correo. Consecuencia buena para nosotros: todo el que entra por esta vía es alta limpia y querida, no hay que filtrar después.
- ⚠️ **Al planificar una tanda, estos NO son la base fría del CRM**: han pedido el correo ellos. Van a su propio grupo y no se mezclan con los grupos de origen del warm-up.

### 🔴 LOS UTM SON DE LA CUENTA, NO DE LA CAMPAÑA (2026-08-10)
El rastreo de enlaces vive en **Configuración de la cuenta → Rastreo del enlace**, y sus tres campos se inyectan en **TODAS** las campañas. Si no se tocan, el correo nº 2 llega a GA4 con el `utm_campaign` del correo nº 1 y los datos se mezclan sin que nadie lo note.

- ⚠️ **CORREGIDO EL 2026-08-20 AL MIGRAR A BREVO.** La regla de abajo (`utm_source = newsletter`) era de MailerLite, donde el valor se podía editar. **En Brevo NO se puede**: `utm_source` y `utm_medium` están fijos en `brevo` y `email`, sin lápiz ni en la campaña ni en Configuración → Parámetros UTM. Solo son editables `utm_campaign`, `utm_content`, `utm_term` y `utm_id`.
  - **No se pelea con la herramienta: se cambia la regla.** `brevo` es incluso más preciso que `newsletter`, porque dice qué herramienta lo mandó.
  - 🔴 **Al leer GA4, la atribución está partida en dos:** hasta el **2026-08-11** la fuente es `newsletter` (MailerLite) y desde el **2026-08-20** es `brevo`. Para comparar periodos hay que filtrar las dos. El campo `origen` de los leads de `recursos.neety.com` hereda ese mismo corte.
  - **Lo que SÍ se controla es `utm_campaign`**, y es lo que importa: `remitente-numero-tanda` en minúsculas y con guiones (`kaixito-01-tanda-1`). Sin eso, todas las tandas caen en el mismo cubo y se pierde justo lo que hay que medir. **Al DUPLICAR una campaña para la tanda siguiente, se arrastra el de la anterior: hay que cambiarlo a mano.**
- ~~`utm_source` = `newsletter` y `utm_medium` = `email` — **fijos, no se tocan nunca.**~~ (histórico, MailerLite)
- `utm_campaign` = **el CORREO**, en kebab-case (`kaixito-01-segmentar`). **Se cambia cuando cambia el correo, NO cuando cambia la tanda:** las tandas son el mismo correo y deben agregarse juntas en GA4.
- `utm_content` = **la tanda** (`tanda-2`). Así GA4 agrega por campaña y deja desglosar por tanda. Es el campo que estaba vacío y resuelve el conflicto.
- **Va al checklist de pre-envío (§9b, punto 12): antes de CADA envío, comprobar que `utm_campaign` es el del correo que se manda.**
- ✅ Funciona de punta a punta, verificado el 2026-08-10: el formulario de `recursos.neety.com` recogió `origen: newsletter` y `cómo nos conoció: email` de una persona que vino del correo 0. **El campo `origen` del formulario y los UTM del enlace se validan mutuamente.**

### Cómo se monta la tanda N (probado el 2026-08-10)
**El cupo se hace con un GRUPO; la exclusión, con el selector de destinatarios de la campaña.** No hace falta calcular a mano quién ya lo recibió:
1. Crear el grupo `warmup-tanda-N` (vacío).
2. En Suscriptores, filtrar por el grupo origen y **añadir al grupo N páginas enteras** (100 por página). Da igual si caen repetidos de tandas anteriores.
3. Duplicar la campaña anterior y en destinatarios: **incluir** `warmup-tanda-N` y **excluir** `warmup-tanda-1…N-1`, `testers` y los grupos de origen conocido. MailerLite resuelve el solape solo.
4. Verificar el contador antes de enviar: saldrá algo menos que el cupo, y esa diferencia son los repetidos que ha quitado.
- ⛔ **Los `testers` NO se incluyen a partir de la tanda 2:** ya lo recibieron y falsean el denominador (en la tanda 1 fueron 5 de 54, un 9% de la muestra).
- ⚠️ **Los segmentos por API no aplican la exclusión de grupos.** Se probó `not_in_all` sobre `groups` y el segmento salió con la lista entera (1.310 en vez de ~1.236). Si hace falta un segmento con exclusiones, se configura en el panel.

### ⛔ LA VERIFICACIÓN GRATUITA DE LISTAS NO SIRVE PARA NUESTRO CASO (probado el 2026-08-10)
Se comprobaron por DNS los 71 dominios únicos de la tanda 2 buscando dominios muertos (sin MX ni A). **Resultado: 1 de 71.**
- **Por qué:** en una lista de un CRM de hace un año los rebotes NO son dominios caídos, son **buzones que ya no existen porque la persona cambió de empresa**. El dominio sigue vivo y respondiendo. Detectar eso exige verificación SMTP a nivel de buzón, que es justo lo que cobran los servicios.
- **Lo gratuito que SÍ vale la pena hacer siempre (y es gratis):** sintaxis, dominios desechables (`qvmao.com` y similares), y direcciones de rol (`marketing@`, `info@`) — MailerLite ya rechaza estas últimas al importar.
- **Recomendado: MailerCheck**, que es de los mismos que MailerLite y por eso entra sin exportar CSV. **0,01 $ por correo, mínimo 1.000 (10 $), los créditos no caducan** y da 10 gratis de prueba (verificado en su web el 2026-08-10). Las alternativas gratuitas (ZeroBounce 100/mes, y 100-500 créditos de alta única en el resto) obligarían a registrarse en cinco sitios para cubrir 1.000 y devolverían criterios distintos: no compensa por 10 $.

### 🔴🔴 LA LISTA DE SUPRESIÓN PERMANENTE — se monta ANTES que nada (2026-08-11)
**Antes de importar un solo contacto a cualquier plataforma, se crea un grupo de EXCLUSIÓN y se excluye en TODAS las campañas, sin excepción.** No se decide caso por caso ni se confía en acordarse.

Qué entra, por orden de gravedad:
1. **CLIENTES ACTUALES.** Mandarle a un cliente un correo que dice *"no sé de qué te conozco"* es el peor error posible: el cliente no se da de baja, llama al comercial. Pasó el 2026-08-11 con **Fagor Automation** (`a***@fagorautomation.es`, 4 clics: probablemente alucinando de que no le reconociéramos) y se evitó por poco con **Telpark**.
2. **Los que se dieron de baja.** Requisito legal, y reimportarlos es la vía más rápida a otro baneo.
3. **Los rebotados.**
4. **Prospectos en conversación comercial abierta**, que tampoco deben recibir correo de lista fría.

⛔ **Y el aviso de método: la lista de clientes NO la puede reconstruir Claude.** Los 5 nombres que aparecen en `project-personas-clientes` (Fagor Automation, Telpark, OJMAR, Arania, Betsaide) salieron de UN post de Iker, no de la cartera. **Cualquier cliente que no saliera en ese post es invisible para mí.** Hay que exportarla del CRM y pedirla explícitamente. Es exactamente el mismo principio que las menciones: lo que no se puede verificar, se pregunta (`§7`).

⚠️ **Y no basta con el dominio.** `p***@telpark.com` se pilla por dominio, pero un contacto de un cliente con Gmail personal no. La exclusión fiable sale del CRM cruzando por EMPRESA, no por cadena de texto en el correo.

### ⛔ EL DOMINIO DEL CORREO NO DICE EL PAÍS (medido el 2026-08-10)
Sobre los 151 candidatos a la tanda 2: **85% no da ninguna señal de país** (56% gmail/hotmail/outlook/icloud + 29% dominios `.com`/`.io`/`.ai`). Solo 9 eran `.es` y 13 LatAm.
- **Corolario: el ICP de una lista NO se puede segmentar por el correo.** El país sale del CRM (HubSpot), y si el CRM no lo tiene, no se tiene. **Priorizar por afinidad exige enriquecer antes.**
- 🔴 **Y el error de método que lo destapó: afirmé "buena parte de la lista es LatAm" de un vistazo, sin contar.** Eran 13 de 151. **Ninguna composición de lista se afirma sin contarla**, igual que no se escribe una cifra sin fuente (`§7`). Si el conteo cuesta una llamada, se hace la llamada.
- **Lo que sí se hace mientras tanto:** en las tandas de calentamiento van primero los más afines que se puedan identificar, y los claramente fuera de ICP se dejan para la última. No por entregabilidad, sino porque **calentar con gente que no va a abrir desperdicia el envío**.

### 🔴🔴 DARLE A ENVIAR NO ES HABER ENVIADO — `needs_manual_content_review` (3 de 3 envíos)
Al pulsar enviar, MailerLite pasa la campaña a **Bandeja de salida** y la pone **"en revisión"**, y de ahí vuelve a Borradores. Solo se descubre recargando el panel: aparece un *"perdón por la demora"* con la opción de enviar ahora o reprogramar.

**⭐ CAUSA REAL, identificada por API el 2026-08-11 (antes estaba mal apuntada como un fallo de la plataforma):**
```
warnings: ["needs_manual_content_review"]   is_stopped: true   can_be_scheduled: false
```
**Es una RETENCIÓN DE CUMPLIMIENTO: una persona de MailerLite tiene que aprobar el contenido a mano.** No se cae por tardar y no es un bug.
- ⛔ **Dos teorías descartadas:** (a) que sea un fallo técnico y (b) que se caiga porque la revisión tarda más que el "enviar ahora" y se pasa la hora. La campaña no caduca: **la retienen**.
- ⛔ **Programar NO lo esquiva:** con una revisión pendiente, `can_be_scheduled` está a `false`. Un programado retenido pierde su ventana igual, y encima te enteras tarde.
- **Por qué pasa:** cuenta nueva escalando volumen rápido (54 → 137 → 337) con lista recién importada. Es el patrón que dispara la revisión en cualquier ESP.
- ✅ **LA SOLUCIÓN NO ES CONVIVIR CON ELLO: se le pide a soporte que apruebe la cuenta.** Argumentos que valen: lista propia, doble opt-out visible, 0 denuncias de spam en 191 envíos. Se resuelve en horas y deja de pasar.
- **Si nadie recarga, el correo no sale y no hay ninguna notificación.** En la tanda 2 costó 20 minutos: se pulsó a las 11:30 y salió a las 11:51.
- **⛔ REGLA: siempre que el compañero de marketing diga que va a enviar o que ya ha enviado, se le avisa de que lo verifique, y se comprueba por API en el momento.** No es opcional y va en la misma respuesta.
- **Cómo se comprueba:** `get_campaign` → `status` debe ser `sent` (o `ready` con `scheduled_for` si es programado), más `queued_at` y `started_at` con hora real. Un `status: draft` después de darle a enviar significa que se cayó.
- **Con los programados el riesgo es peor:** si se cae uno puesto para el día siguiente, te enteras cuando ya ha pasado la hora. **Todo programado se verifica el mismo día del envío.**

### Una campaña = un envío
Una campaña **solo se puede enviar una vez**. Cada tanda es una campaña distinta: se nombra `… Tanda 1`, `Tanda 2`, y **la siguiente se DUPLICA de la anterior** (arrastra idioma, texto plano, UTM y pie ya resueltos). 🔴 Lo único que hay que cambiar al duplicar es el **grupo de destinatarios**, y verificar el contador antes de enviar.

### Lo que sí funcionó a la primera
El correo llegó a **bandeja Principal de un Gmail externo**, ni Promociones ni Spam. No fue suerte: texto dominante, **un solo enlace**, sin plantilla de marketing con botones ni banners, tono personal y dominio autenticado. **Es la validación del formato que define esta skill.**

---

## 10 · Huecos pendientes (preguntar, no adivinar)

- [x] ~~Herramienta de envío: MailerLite~~ **CANCELADA el 2026-08-11 (`§0b`). Migrando a Brevo, ver `§0c`.**
- [ ] **Subdominio de envío para Brevo** (`mail.neety.com` o similar): pendiente de que Iker confirme quién tiene acceso al DNS de neety.com para meter los registros. Es el bloqueante nº 1 de la migración (`§0c`).
- [ ] **Firma-mantra** de la casa (ver §3.7): decisión de marca.
- [ ] **Tokens de personalización** ({nombre}…): depende de la herramienta elegida y de qué campos tenemos (muchos contactos son solo un correo).
- [ ] **Etiqueta `newsletters` en el Gmail** de Iker para que el análisis periódico del corpus (§8) sea un filtro limpio.
- [ ] 🔴 **FOTO DEL REMITENTE — avisar al compañero de marketing en CADA correo hasta que se resuelva (pedido por él, 2026-08-06).** Hoy los correos salen con la inicial genérica de Gmail en vez de un icono. **Dos caminos distintos según el tipo de envío, aclarado el 2026-08-18:**
  - **Envío MASIVO (newsletter, por Brevo/MailerLite):** no se arregla subiendo una imagen a la herramienta. Es **BIMI**, y requiere DMARC en modo estricto (`p=quarantine` o `p=reject`), un registro DNS de BIMI y un **certificado de pago de 650-1.100 $/año** que tarda 1-3 semanas. Cuando se haga, va el **ISOTIPO, no Kaixito**: BIMI se aplica **por dominio**, así que el mismo logo saldría en todos los correos de `neety.com`, incluidos los comerciales de los founders.
  - **⭐ CORREGIDO el 2026-08-18: NO hace falta Workspace ni tocar el MX del dominio. El compañero de marketing ya lo probó gratis para sí mismo.** El truco real: crear una **cuenta de Google independiente** que use la dirección `@neety.com` como identidad, sin que eso la convierta en un buzón ni toque el dominio.
    1. Ir a `accounts.google.com/signup`.
    2. Nombre y apellido reales (el del founder), y pulsar **"Usar mi dirección de correo actual"** en vez de crear una nueva de Gmail.
    3. Meter `iker@neety.com` (o la que toque). Google manda un código de verificación a esa dirección — llega porque el reenvío actual la lleva a una bandeja real. Se mete el código.
    4. Poner contraseña y guardarla (es una cuenta real, aunque no se use como bandeja: conviene 2FA y guardar la clave en el gestor de contraseñas, para que no quede huérfana).
    5. Subir la foto de perfil y dejar su visibilidad en **"Cualquier persona"** (pública) — sin eso no la ven los destinatarios externos.
    - Gratis, sin dominio propio en Google, sin tocar el DNS. Es individual por persona: cada founder crea la suya.
    - Sigue limitado a **envío individual** (el que sale de verdad autenticado como esa cuenta), no está confirmado que sirva para el envío MASIVO de la newsletter — el envío por lotes de un ESP suele llevar cabeceras de "remitente masivo" (List-Unsubscribe, volumen) que es plausible que Gmail use para NO mostrar avatar y evitar que se abuse del truco para parecer más confiable. **Es una deducción, no algo verificado.**
    - ⭐ **Antes de gastar en BIMI: probarlo gratis con `hola@neety.com`.** Crear la cuenta igual que arriba, poner la foto, mandar UNA campaña de prueba a un Gmail personal y mirar si sale el avatar. Cuesta 10 minutos y nada de dinero; si funciona, nos ahorramos los 650-1.100 $/año de BIMI.
    - ⭐ **Y con Workspace, la foto se resuelve BIEN y sin trucos (2026-08-18).** El muro con el que chocó el compañero de marketing es que **un Grupo de Google no puede tener foto de perfil**; un usuario sí. Dos caminos: **Grupo** (gratis, recibe y reparte a varios, sin foto) o **usuario dedicado** con `hola@neety.com` (una licencia más: recibe, reparte con una regla de reenvío al segundo jefe y el compañero de marketing, **y tiene foto**, además de servir como cuenta real con login). Una licencia suelta es mucho más barato que migrar el dominio entero a Workspace, que era la alternativa que proponía Iker.
    - 🔴 **INCIDENTE 2026-08-18: `hola@neety.com` se quedó SIN RECIBIR NINGÚN CORREO** (`Address not found`) al desmontar el Grupo de Google que hacía de reenvío, antes de tener el reemplazo funcionando. El DNS del dominio vive en **Cloudflare** (a diferencia del dominio personal del compañero de marketing, en Porkbun, donde el truco de la foto funcionó a la primera porque allí el reenvío sí lo daba el registrador).
      - **🔴🔴 RESUELTO el 2026-08-18, y mi checklist anterior era PELIGROSO. El correo de `neety.com` lo gestiona GOOGLE WORKSPACE, no Cloudflare.** Cloudflare es solo el DNS. En su panel, Email Routing sale como `Disabled` y sus MX como `Missing` — **eso es CORRECTO y debe quedarse así**. Pulsar el botón "Add missing records" habría metido los MX de Cloudflare y **le habría quitado el correo a Google, dejando sin recibir a TODO el dominio** (El segundo jefe, el compañero de marketing, el primer jefe, `management@`), no solo a `hola@`. Estuvo a punto de pasar.
      - **La causa real del rebote:** al borrar el Grupo de Google, `hola@neety.com` dejó de existir DENTRO de Workspace. Google recibe el correo, no encuentra la dirección y devuelve `Address not found` desde `mailer-daemon@googlemail.com` (el remitente del rebote es la pista: si fuera Cloudflare, el rebote vendría de Cloudflare). **El arreglo está en `admin.google.com`, nunca en Cloudflare.**
      - ⛔ **Regla general: antes de tocar MX o "activar" el correo en un panel de DNS, comprobar QUÉ proveedor gestiona ya el correo del dominio.** Un panel de DNS que ofrece su propio servicio de correo siempre mostrará sus registros como "Missing" aunque todo funcione perfectamente con otro proveedor. "Missing" ahí no significa roto.
      - **Subaddressing (el `hola+etiqueta@`) NO tiene nada que ver con subdominios ni con esto.** Se deja apagado.
      - **✅ VERIFICADO en el DNS real de Cloudflare (2026-08-18):** `neety.com` MX → **`smtp.google.com`** (prioridad 1). Es Google Workspace, confirmado. Los MX de `cf-bounce.neety.com` que aparecen en la misma lista **están en un SUBDOMINIO y llevan candado** (los gestiona Cloudflare solo): no compiten con Google y no hay que tocarlos.
      - **Las reglas de Email Routing figuran como "Active" pero el servicio está "Disabled": son reglas huérfanas que NUNCA han funcionado**, porque el correo va directo a Google sin pasar por Cloudflare. Que una regla ponga "Active" no significa nada si el servicio padre está apagado.
      - 🔴 **CONFIRMADO el 2026-08-18: `support@neety.com` TAMBIÉN rebota.** Los correos de soporte de clientes se estaban perdiendo en silencio, y probablemente nadie en la empresa lo sabía. Se arregla igual que `hola@`: recreándolo como Grupo en Workspace.
      - 💾 **DATO A NO PERDER — la dirección de Intercom que estaba en la regla huérfana de Cloudflare:** `f8t0sshv@neety-ef6381211fe5.intercom-mail.com`. Es el miembro que hay que meter en el Grupo `support@` para que las conversaciones lleguen a Intercom. Si alguien limpia las reglas de Cloudflare, esta dirección desaparece y hay que volver a sacarla de Intercom.
      - ⚠️ **Aunque `support@` no aparezca publicado en la web, puede estar en uso:** Intercom suele usar esa dirección como *reply-to* de sus conversaciones, así que las respuestas de clientes van ahí. Comprobarlo en Intercom antes de darlo por irrelevante.
      - **Por qué la empresa necesita Workspace y un dominio personal no:** son capas distintas. Un **reenvío** (Porkbun, Cloudflare Email Routing) solo relega el correo a otro buzón: no hay cuenta, ni contraseña, ni almacenamiento. La empresa necesita **buzones reales** con login, calendario y Drive, y eso solo lo da un proveedor de correo tipo Workspace. **Cloudflare Email Routing es de la misma categoría que el reenvío de Porkbun**, por eso no puede ser la solución aquí: un dominio solo tiene un MX y ese MX ya es de Google.
      - 🧹 **Resto de la mudanza: `neety.com` TXT lleva el SPF de MailerLite** (`v=spf1 include:_spf.mlsend.com`), de la cuenta cancelada. No hace daño hoy pero autoriza a un proveedor que ya no se usa: **se sustituye por el de Brevo cuando se monte** (`§0c`).
      - **La verificación de la cuenta de Google y el reparto a varias personas NO son lo mismo y no chocan entre sí.** Primero se arregla la recepción (aunque sea a una sola persona), se verifica la cuenta de Google para la foto, y DESPUÉS se puede volver a montar el reparto multi-persona (recrear el Grupo, que ya funcionaba, o un Cloudflare Email Worker con `message.forward()` a cada destino).
      - **Pendiente: pedirle a Iker un acceso reducido a Cloudflare** (rol o token limitado a Email Routing) para que esto deje de bloquear cada vez que toca tocarlo.
- [ ] **Kaixito:** confirmar cómo se presenta (¿remite desde kaixito@neety.com?).
- [x] ~~**Export del Google Chat de feedback de producto**~~ **RESUELTO EL 2026-08-24, y por otra vía.** No hizo falta el Takeout: llegó el informe de feedback ya destilado (`FEEDBACK CLIENTES 24 AGO.html`, 258 citas / 63 empresas / 87 reuniones). **Y NO se ha creado `dolores-clientes.md`**: el inventario vive en `global §4.4b-MUNICIÓN` (el banco de dolores del spam ninja) y en `aboutme §1b`, que es donde ya lo leen las dos recetas. **Un fichero más habría sido una tercera copia que desincronizar** — cómo se usa desde aquí está en `§5-ECO`.

#### ⛔⛔ 5-NINJA-PRONOMBRE · EL VALIDADOR MIDE LA FORMA, NO A QUÉ APUNTA EL PRONOMBRE (2026-08-27)

**El fallo, y pasó los 31 checks:** el ninja del correo 2 decía

```
⛔ 200 tarjetas te las da cualquier feria.
   Buscarlas ya las buscamos nosotros: {link}
```

`Buscarlas` recoge el sustantivo más cercano, que es **tarjetas**. O sea que la línea prometía que
buscamos tarjetas, que es lo único que no hacemos. Encima repetía `buscar` dos veces en 55
caracteres. **El validador dio 31/31**: la forma era impecable y el significado estaba del revés.

El equipo: *"si me confundo yo, imagínate el espectador. No puede haber dudas de lo que nos referimos,
teniendo en cuenta que nuestro público es viejo y que tendrán poco tiempo para leer los correos"*.

**LA COMPROBACIÓN, antes de entregar cualquier ninja:** lee las dos líneas **solas**, sin el correo
delante, y por cada pronombre (`la`, `lo`, `las`, `los`, `-las`, `-lo`) pregúntate **a qué sustantivo
de la línea de arriba se refiere**. Si el que recoge no es el que querías, la línea dice otra cosa.

- **El arreglo casi nunca es cambiar el pronombre: es quitarlo.** Un sustantivo explícito no se puede
  malinterpretar, y en un lector de 55 años con prisa eso vale más que la elegancia.
  ```
  ✅ Una feria te da tarjetas, no clientes.
     El nombre de quien decide, nosotros: {link}
  ```
- **No es mecanizable** (haría falta resolver anáforas), así que vive en el pase de criterio de
  `global §8`, no en el script.

#### ✅ 5-NINJA-AB · POR QUÉ EL A/B DE REMITENTE NO USA LA FUNCIÓN NATIVA DE BREVO (verificado 2026-08-27)

**El A/B nativo de Brevo solo testa el ASUNTO o el CONTENIDO** ([documentación de
Brevo](https://help.brevo.com/hc/en-us/articles/4523165348626-Create-an-A-B-test-campaign)); en la API
son `subjectA`/`subjectB`. **El nombre del remitente no es una variable testeable.** Para testarlo hay
que montar dos campañas gemelas a mano (`§2`, A/B de remitente).

**Lo que se pierde, dicho entero para no volver a preguntarlo:** el nativo declara ganador solo y
manda el ganador al resto de la lista. En un A/B de remitente sobre la lista entera **ninguna de las
dos aplica** (no hay "resto"), y comparar dos campañas deja ver además los **clics**, no solo las
aperturas que es lo único que el nativo mira.
