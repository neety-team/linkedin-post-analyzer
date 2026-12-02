# SKILL: global-instructions — Cómo se hace un post que funciona (todos los aprendizajes)

> **name:** global-instructions
> **description:** El manual completo de creación de posts de LinkedIn para Neety. Reglas de hooks, cuerpos, formateado, mecánicas virales, imágenes y diagnóstico, destiladas de meses de publicación real. Es el QUÉ y el CÓMO-mecánico de cada post.
> **when-to-use:** Cargar SIEMPRE que se escriba, edite o critique una publicación. Se apoya en `aboutme` (identidad), `brand-voice` (tono), `working-preferences` (flujo) y `outliers-database` (datos vivos de arquetipos).

---

## 🔍 0-DATOS · ANTES DE ESCRIBIR NADA, PREGUNTA A NUESTRA PROPIA BASE DE DATOS (2026-08-05)

**EL ORDEN DE CONSULTA, y es este y no otro:**
0. **🔄 (2026-10-21) Y DENTRO DE NUESTROS DATOS, PRIMERO LA CUENTA QUE VA A PUBLICAR:** el pilar en ESA cuenta → el mismo pilar cruzado en todas nuestras cuentas → el mismo pilar en cuentas de ventas de fuera. Ejemplo: historia del primer jefe = sus historias primero, luego las historias de las 3 cuentas (y el compañero de marketing, el compañero de ventas…), luego historias de ventas de la competencia. Se hace antes de escribir el gancho, no para justificarlo después. **Vale para TODOS los pilares.** **Y se mira el OUTLIER, no la mediana** (21/10): la estrategia nace de outliers, primero de otros y ahora de los nuestros; el outlier propio del pilar es la referencia número uno, siempre de ventas. **⚠️ Matiz mío, y lo dejo dicho:** si la cuenta tiene menos de 3 posts de ese pilar o ningún outlier, su dato no decide solo; entonces pesa más el cruce de las tres cuentas. Y qué métrica dispara cada pilar, en `outliers-database §4.0b-MOTOR`.
1. **NUESTROS datos.** `GET /api/creators/{id}/posts` filtrando por el pilar que toca. ¿Este patrón ya nos ha funcionado a NOSOTROS? ¿Cuántas veces? ¿Con qué números?
2. **Los outliers de la competencia.** `/api/analysis/cross-creators` y los feeds en vivo por Unipile.
3. **La receta escrita.** Que es un resumen de lo anterior y puede estar desactualizada.
4. **La demanda de fuera, solo para validar un TEMA cuando 1-3 no tienen nada sobre él (2026-11-05, `outliers-database §5b`).** Antes que nada, nuestra escucha propia, que es la mejor que hay: las citas del informe de demos (`§4.4b-MUNICIÓN`) y los comentarios de nuestros posts. Después, lo que busca el comprador en otras redes: la palabra clave del director comercial (`prospección`, `captar clientes`, `exportar`, `feria`, `comerciales`…) en TikTok, YouTube o Instagram filtrando por los últimos 3 meses y por likes; el autocompletado de Google letra a letra; AnswerThePublic; Reddit. **Se roba el tema, nunca el formato ni el gancho**: el post sigue el runbook de su pilar y el gancho pasa por `§2`. Y un tema validado fuera no es un dato: sin cifra verificada, el cuerpo no la inventa.

**POR QUÉ ESTÁ EL PRIMERO Y NO EL ÚLTIMO.** Llevábamos semanas refinando el pilar de lead magnet y yo repetía **un solo ejemplo de memoria** ("nuestro mejor lead magnet fue el de Claude, 9.85x"). El 05/08 Iker me preguntó si los OTROS que fueron bien también llevaban Claude. **Dos minutos de consulta:**
> **Cinco lead magnets con Claude. Los cinco por encima de 100 comentarios: 632, 285, 232, 183 y 167.** Mediana de 167 comentarios con IA contra 20 sin ella. Y el colapso tiene fecha: mediana de 208 comentarios en mayo, **18 en junio**.
>
> **Eso llevaba meses en la base de datos y yo estaba discutiendo el pilar con un ejemplo suelto.**

**Lo que da esta consulta y no da ninguna otra fuente:** con cinco casos propios repitiendo el mismo patrón, **sabes si va a funcionar ANTES de publicar**. El equipo: *"con eso vamos a casi garantizar el éxito y lo vamos a saber antes incluso de publicar"*. Los outliers de fuera te dan ideas; **los propios te dan garantía**, porque son tu audiencia, tu voz y tu cuenta.

**⚠️ Y el corolario incómodo:** si una regla de la receta **no la puedes respaldar con una consulta**, es una opinión mía disfrazada de regla. Antes de defenderla, consúltala.

## 0 · La tesis raíz: el test win/lose

Antes de hooks, estructuras o CTAs, todo borrador pasa este test mental:

- **Un post GANA** cuando hace dos cosas a la vez: (a) **explica cómo funciona de verdad un sistema oculto** (un mecanismo, un incentivo, una regla de distribución que la mayoría no ve) Y (b) **rompe una creencia comúnmente aceptada** en las primeras 1-3 líneas.
- **Un post PIERDE** cuando cambias el nombre del autor por otro del nicho y sigue siendo igual de creíble. Si lo podría haber escrito cualquiera → demasiado genérico.

El test se aplica **antes** de escribir, no al final. Si no hay creencia que romper ni mecanismo que enseñar, edita la idea hasta que aparezca o pasa a otra.

**Nunca produzcas:** posts genéricos que cualquiera del nicho podría publicar; recaps de noticias de IA sin ángulo propio; opiniones sin prueba (número, anécdota, caso); posts "personales" sin edge.

**Antídoto contra lo genérico (usar en cuerpos):** cuando el post toca cómo vende Neety o el dolor del comprador, aterrízalo en los **3 pilares diferenciales** y los **contrastes concretos** de `aboutme` §1b (listado con confianza vs lista; contacto por señal vs secuencia ciega; el comercial valida y enseña vs "lo hace por ti"; señales concretas: LinkedIn, cambio de puesto, nueva planta, feria). Eso es lo que hace que el cuerpo NO se pueda copiar-pegar a cualquier competidor. Ojo con el encuadre del público (industria y servicios = a quién le hablamos; los leads que generamos son del sector que sea).

---

## 1 · Los 3 pilares psicológicos (elige UNO y llévalo al extremo)

Cada post compromete UN pilar dominante y usa SOLO las palancas de ese pilar. Tocar los tres a la vez diluye. Trazas de los otros están bien; activar los tres, no.

- **CURIOSIDAD:** information gap + "nadie lo cuenta"/insider, reversal ("todos dicen X — en realidad Y"), loop abierto en el corte (`…`, `:`, `👇`), detalle clave retenido hasta el cuerpo, setup de plot-twist.
- **MIEDO:** obsolescencia ("X ha muerto"), riesgo de reemplazo ("un agente lo hace por 5€"), bandwagon en contra ("todos migran a X y tú no"), stakes concretos ("pierdes N% de pipeline"), cuenta atrás / "antes de que sea tarde".
- **DESEO:** cifras de dinero ($, €, MRR, ARR), velocidad ("en 60 segundos", "en 7 días"), promesa de sistema/framework/playbook, status / top-1%, antes→después con resultado concreto.

Si el hook toma prestada la palanca de otro pilar → reescribe. La mezcla de pilares es la dilución #1.

#### ⛔⛔ 1-EMOCION · TODA PUBLICACIÓN DICE QUÉ EMOCIÓN MAXIMIZA, Y SE DISPARA EN EL GANCHO (2026-11-11) — GLOBAL
- **Vale para todas las publicaciones, de cualquier pilar y cuenta,** y también para el post en conjunto, no solo para el gancho: **curiosidad, miedo o deseo, una sola dominante.** Un poco de las otras vale; lo que no vale es que no quede claro cuál manda (un gancho tibio en las tres no viaja).
- **Se dispara en el gancho con el intensificador de esa emoción** (`§2.3d`), y el cuerpo la sostiene hasta el pago.
- **Llevaba tiempo sin auditarse:** la regla estaba escrita aquí y en `§2.2` (punto 3), pero ninguna pregunta del criterio la pedía. **Dueño:** la clave `emocion` de `--criterio` (todas las publicaciones). La respuesta tiene que nombrar curiosidad, miedo o deseo, o cuenta como sin contestar.
- **Caso que la reabrió (Demo Day del primer jefe, 11/11): CURIOSIDAD.** La sorpresa de Amazon y San Francisco arriba ("¿cómo han llegado ahí?") y `el nuevo` ("¿qué trae?"). Miedo no hay, y el deseo (status de vincularse con Amazon) es una traza, no lo que manda.

---

## 2 · El HOOK

El hook es la línea más importante. Si no funciona, no se lee el cuerpo.

### 🔒 2.0 · BUCLE ABIERTO: EL HOOK PROMETE, EL POST PAGA (universal, TODOS los pilares — Iker, 2026-07-31)

**La regla anterior a todas las demás del hook.** LinkedIn corta a las 2-3 líneas y pone "…ver más". **Ese botón es el único objetivo del gancho.** Si el gancho cierra la idea, no hay razón para pulsarlo: el lector ya sabe qué pasa, y sin ese clic no hay lectura, ni interacción, ni alcance. **Un gancho que se entiende del todo es un gancho muerto**, por bien escrito que esté.

- **Aplica a TODO: mapa, "Los 10", despiece, meme, historia, lead magnet, insight y lo que venga.** No es una regla de un pilar.
- **En un post con IMAGEN, el bucle es doble: el gancho tampoco desvela lo que se ve.** El gancho promete y **la imagen paga**. Si el gancho cuenta lo que enseña la foto, has gastado el remate antes de tenerlo.
- **El test, y es de un segundo:** léete solo el gancho. **Si ya sabes cómo acaba, está roto.** Si hay imagen, tápala y repite.
- **Falso amigo, y es donde yo fallo:** casi todo lo que llamo "insinuar" en realidad desvela. `Esta vez no me ha cabido en el brazo` desvela; `Nunca` no.
- **⛔ Un gancho que dice ADÓNDE, QUÉ y ANTE QUIÉN está cerrado, aunque el validador lo dé por bueno (2026-10-22).** `Nos vamos a San Francisco a presentar una startup vasca ante sus inversores ✈️` pasó 66/66 y no dejaba nada por lo que pulsar. Cuando la cuenta pide poner el sitio arriba, el bucle se mueve a otra pieza y esa se calla: `Nos vamos a San Francisco a contarles a sus inversores lo que no se ve desde allí ✈️`, pagado en el último tercio con `Desde allí no se ve lo que cuesta aquí encontrar a quién venderle.` Una excepción de ancla (`brand-voice §1b`) no exime del bucle. **Aviso** en `validar-post.py` (`GANCHO: deja un HUECO`).

#### ⛔⛔ 2.0-INTERROGATIVOS · EL BUCLE SE BUSCA RECORRIENDO LAS PREGUNTAS, UNA A UNA (2026-11-11) — GLOBAL

**El método para encontrar el bucle cuando el gancho está obligado a decir mucho** (un hito, la base de un jefe, la autoridad arriba). Se recorren los interrogativos del español y se marca cada uno como **abierto** o **cerrado** en el gancho: **qué · quién · cuándo · dónde · cómo · por qué · cuál · cuánto · para qué / para quién**. El cuerpo paga el abierto con la misma palabra (`§2.0-PAGO`).
- **⭐ UNA pregunta abierta, el resto cerradas.** Abrirlas todas deja un gancho vacío ("Hoy ha pasado algo" no dice nada que haga querer saber más): la curiosidad pide saber **lo bastante** para querer el resto. Las cerradas dan el contexto y la que queda abierta da el motivo para pulsar "ver más". Dos abiertas solo si una cuelga de la otra.
- **Se abre la que MÁS SORPRENDA, y eso decide el post, no una regla fija.** Por defecto, lo más importante (el remate, la respuesta, el dato) **se calla** para que se lea el cuerpo. **Excepción medida en historia/evento de hito:** lo más importante es lo que da autoridad (San Francisco, Amazon), y decirlo en el gancho **abre a su vez una pregunta**: ¿cómo han llegado hasta ahí, qué hacen con Amazon? Una sorpresa dicha arriba también es un bucle, el del "¿cómo es posible?". *(n=2: los colaborativos de San Francisco, 20.737 y 8.367; en un evento local no hay sorpresa y vuelve la regla por defecto)*
- **Lo que da autoridad se pone arriba aunque cierre su pregunta.** En un hito, el dónde (San Francisco, `@Amazon Web Services (AWS) Builder Loft`) y el quién (`@Neety`) van en el gancho a propósito (`brand-voice §1b`). El bucle se abre entonces con **otra** pregunta, y se acepta que sea más flojo: es el precio de la autoridad, no un fallo.
- **Caso que lo fijó (Demo Day del primer jefe, 11/11):** `Presentamos el nuevo @Neety en @Amazon Web Services (AWS) Builder Loft de San Francisco 🎤`. Quién, cuándo y dónde están cerrados. El **qué** solo a medias: se dice que es Neety, pero **`el nuevo`** abre "¿qué trae lo nuevo?". Sin esa palabra no quedaba ninguna pregunta abierta. Quedaban libres de recambio el **cómo**, el **por qué** (por qué allí), el **para quién** y el **cuál** (cuál es la diferencia).
- **Por qué importa en todos los pilares:** sea cual sea el objetivo del pilar (en historia/evento, la autoridad), el alcance se intenta maximizar siempre. Un gancho sin ninguna pregunta abierta tira a la basura el trabajo del cuerpo.
- **Dueño:** la clave `bucle` de `--criterio` pide nombrar el interrogativo que queda abierto. El aviso `GANCHO: deja un HUECO` caza las palabras de hueco más comunes, incluido el adjetivo de novedad (`el nuevo`).

> **POR QUÉ ESTÁ AQUÍ ARRIBA Y NO EN UN RUNBOCK (2026-07-31).** Yo la tenía escrita **solo en el runbook del lead magnet** (`post-workflow §4.5`), como si fuera una regla de ese pilar, y por eso propuse un gancho de meme que desvelaba el chiste. El equipo: *"todos mis ganchos tienen que abrir un bucle abierto porque la estrategia principal de LinkedIn es el gancho corto y que pulsen ver más"*. **El fallo no fue la regla, fue tenerla guardada en el cajón equivocado.** Cuando una regla habla del GANCHO, del CUERPO o del REMIX, vive aquí, en global, aunque la haya aprendido haciendo un pilar concreto.

#### ⛔⛔ 2.0-PAGO · EL BUCLE SE ABRE EN EL GANCHO Y SE CIERRA, EXPLÍCITO, EN EL ÚLTIMO TERCIO (2026-09-30) — GLOBAL

> **El equipo:** *"cuando se hablan de cosas así, se tiene que mantener el misterio hacia el final de la publicación, pero ya hacia el final sí que se debe resolver ese bucle abierto. Es como en las publicaciones de peloteo, que hacia el final ya desvelamos la región"*.

**Abrir el bucle es la mitad de la regla.** Todo lo que el gancho deja en el aire (la región del mapa, *el día más importante*, *el gran anuncio*, *qué pasó*) **se dice con todas las letras antes de acabar**, igual que el reveal del peloteo (`Sí, hablo de…`). Si el lector termina el post sin saber qué era, el gancho le ha tomado el pelo y el post no se entiende al compartirlo.
- **Dónde:** en el último tercio, nunca arriba (arriba mata el bucle) y nunca fuera del texto (la foto no cuenta como pago).
- **Cómo:** explícito y con sus nombres: qué era, dónde y por qué importaba. En la historia del 30/09 el gancho decía `nuestro gran anuncio` y el pago es `En el hotel Arima presentamos en primicia lo nuevo que hemos construido`.
- **El test:** tapa todo menos el gancho y el último tercio. ¿Se entiende a qué se refería el gancho? Si no, falta el pago.
- **⛔ Y EL PAGO REPITE LA PALABRA DEL GANCHO, LITERAL (2026-09-30).** Contar el qué no basta si no se cose con el gancho: el 30/09 el final decía `presentamos en primicia…` y el gancho `nuestro gran anuncio`, y el lector no unía las dos cosas. Quedó `El gran anuncio fue en Neety Forward, nuestro evento en San Sebastián.` Es exactamente el `Sí, hablo de Navarra` del peloteo: se nombra lo que el gancho dejó en el aire **con la misma palabra**.
- **😏 LA EXCEPCIÓN CON GRACIA: EL GANCHO EXAGERA Y EL PAGO DESINFLA (2026-10-20).** Cuando el gancho infla a propósito un hecho real con una palabra punchy, el pago no la repite: la **rebaja con ironía**, y en esa rebaja está el chiste. Avispas: gancho `…lo que nos invadió en una barbacoa`, pago `Nos visitaron avispas asiáticas.` el equipo: *"tampoco hubo tantas como para considerarlo una invasión… nos visitaron queda más gracioso. Y quitar invadir del gancho sería un error garrafal: perderíamos la power word"*.
  - **Por qué funciona** (*criterio, con un precedente*): la hipérbole arriba compra el clic; el eufemismo abajo dice la verdad y guiña al lector, que se siente cómplice del exagerado y no engañado. Es lo que ya hizo su historia del 30/09: gancho `Nos entraron en casa…`, pago `Nadie había entrado, salvo quizá un jabalí madrugador.` (12.657 impresiones, su historia de más alcance desde entonces). n=1, patrón y no ley.
  - **Las dos condiciones:** (1) **el qué se dice con todas las letras** igual (`avispas asiáticas`, `un jabalí`): se desinfla la palabra, nunca se esconde la respuesta; y (2) **la palabra punchy del gancho no se toca**, porque la exageración es la que hace pulsar. Si el pago la desinfla, no hace falta repetirla literal; si el gancho no exagera nada, el pago la repite como siempre.
  - **Y protege el `verdad` del criterio:** la exageración vive solo en el gancho y el cuerpo deja claro lo que pasó de verdad, así nadie puede decir que nos lo inventamos.
- **Mecanizado** como aviso de entrega en `validar-post.py` (`ENTREGA: el cuerpo PAGA el bucle del gancho`), que imprime el gancho y pide señalar la línea que lo cierra (y desde el 20/10 recuerda la salida de desinflar).
- **⛔ Y LA MARCA Y EL EVENTO SON PARTE DEL DESVELAMIENTO: TAMPOCO VAN ARRIBA (2026-10-02).** Entregué su historia con `@Neety` en la 3ª línea (23% del texto) porque en su cuenta la mención era obligatoria y yo solo comprobaba que ESTUVIERA. **Medido en la BD ese día:** de las 13 historias de la receta (desde el 29/07), 10 no nombran ni Neety ni el evento, y las que lo hacen lo ponen entre el **66% y el 85%** del texto (Neety 78% y 83%, el evento 66-85%), detrás del ninja o en la línea de contexto que lo precede. Es lo mismo que el `Sí, hablo de X` del peloteo y que `brand-voice §4` (la marca, casi como firma, cerca del final). Que la foto ya enseñe que es un evento no cambia nada: el texto no lo confirma hasta el pago. **Mecanizado** como fallo duro en historia (`HISTORIA: la marca y el evento se desvelan en el ultimo tercio`, corte en el 60%, probado contra las 13: no tumba ninguna y caza el borrador del 02/10). En el resto de pilares es criterio.

### 🤐 2.0c · EL CUERPO NO EXPLICA LA IMAGEN (universal, todo post con imagen — Iker, 2026-07-31)

**Corolario del bucle abierto de `§2.0`, y se falla igual de fácil.** La imagen carga su parte y **el cuerpo aporta OTRA capa**, no la misma. Si el texto describe lo que se ve, el post pierde la mitad: la foto deja de aportar y el texto tampoco.

- **Comprobado, no supuesto:** ni el post original de Félix ni el nuestro del primer jefe **nombran el tatuaje una sola vez**. Todo el cuerpo habla del método en abstracto.
- **Y si hay que nombrarlo, NUNCA en la mitad de arriba.** Yo lo puse en la segunda línea del double down, que es el sitio donde más caro sale: el corte del "ver más".
- **Regla práctica:** de la mitad del post hacia arriba, el método. De la mitad hacia abajo, se puede guiñar a la imagen.
- Detalle por pilar en `post-workflow §4.4-CALLA`.

#### ⛔⛔ 2.0c-VISUAL · "LO QUE DICE LA FOTO" NO ES SOLO SU TEXTO, ES LO QUE ENSEÑA (2026-08-21)

> **El compañero de marketing, y empieza con "como siempre te digo", que es la parte que escuece:** *"tanto el texto del gancho como la foto en sí, no solo si la foto tiene texto, sino si visualmente la foto dice lo mismo que el texto del gancho, hay que cambiar el texto del gancho o la foto"*.

**El fallo:** entregué el gancho *"La caída de los influencers me pilló con la placa de 100.000 seguidores en la mano"* para un post cuya **imagen era esa misma placa**. La regla llevaba escrita desde el 31/07 y aun así la rompí, porque la tenía guardada como *"el cuerpo no describe la foto"* y **este solapamiento no era de texto: era de CONTENIDO VISUAL**. La foto no llevaba ni una palabra escrita y aun así contaba exactamente lo mismo.

**LA COMPROBACIÓN, y son dos gestos de un segundo cada uno:**
1. **Tapa el gancho y mira la foto.** ¿Qué te cuenta?
2. **Tapa la foto y lee el gancho.** ¿Qué te cuenta?
> Si las dos respuestas se parecen, **una de las dos capas sobra**. El gancho promete y la imagen paga (`§2.0`); si el gancho ya paga, no queda remate.

**Cuál de los dos se cambia:** casi siempre **el gancho**, porque es lo más barato (la foto puede estar ya hecha, ser la única que existe o ser el concepto entero del post). Solo se cambia la foto cuando la imagen ES el concepto y hay banco de dónde elegir.

**Y el arreglo suele MEJORAR el gancho, no empeorarlo**, porque te obliga a buscar otro trozo de la misma escena. Aquí el objeto pasó de **la placa** (el resultado) al **trípode montado en el salón** (el esfuerzo): mismo verbo, 11 caracteres menos, más filmable y sin presumir.

#### ⛔⛔ 2.0c-CONTRADICE · LA TERCERA FORMA DE ROMPER LA FOTO: QUE EL CUERPO HAGA LO CONTRARIO QUE EL PERSONAJE (2026-08-27)

> **Iker, pidiendo la revision final antes de subir:** *"una ultima revision de coherencia"*. Y ahi salio, con el post ya a 50/50 y dos vueltas encima.

**Teniamos escritas DOS formas de romper la relacion texto-imagen y faltaba la tercera, que es la unica que el validador no puede oler:**

| # | fallo | donde esta |
|---|---|---|
| 1 | el cuerpo **EXPLICA** la foto | `§2.0c` / `post-workflow §4.4-CALLA` |
| 2 | el gancho **REPITE** lo que la foto ensena | `§2.0c-VISUAL` |
| 3 | ⭐ **el cuerpo CONTRADICE lo que el personaje de la foto hace** | aqui |

**El caso:** la foto era el meme de la katana, donde el comercial **NO ha actualizado la ficha** y suelta un medio-si. Y el cuerpo que yo habia escrito decia **`Anoto cada visita desde el coche`**. O sea: en la imagen no la toca y en el texto la rellena despues de cada visita. **Las dos capas cuentan cosas incompatibles del MISMO personaje**, y el lector que mira las dos se choca.

**Por que se cuela tan facil:** cada linea, por separado, esta bien. La del cuerpo es concreta, es del carril de la cuenta y pasa todos los checks. **El fallo solo existe al cruzarla con la foto**, y la foto el script no la ve nunca.

**LA COMPROBACION, y es la tercera pregunta del par de `§2.0c-VISUAL`:** despues de tapar el gancho y tapar la foto, **describe en una frase QUE HACE el personaje de la imagen** y busca en el cuerpo cualquier linea que diga lo contrario. *"No ha actualizado la ficha"* contra *"anoto cada visita"* salta sola en cuanto la escribes.

**Y el arreglo casi siempre MEJORA el cuerpo, igual que en `§2.0c-VISUAL`**, porque te obliga a ponerte del lado del personaje: `Anoto cada visita desde el coche` paso a **`Se en que bar desayuna cada cliente`**. Ahora el narrador sabe todo del cliente **pero lo sabe en la cabeza, no en la ficha**, que es exactamente por que el si de la foto era medio mentira. **De dos capas que se peleaban salen dos que se sostienen.**

⭐ **Y de propina quita lo unico prepotente que tenia el cuerpo:** *"lo relleno todo religiosamente"* es una linea que presume de aplicado; *"me lo se de memoria"* es una confesion. `brand-voice`, canonico de la persona.

#### 🙅 2.0c-PRESUMIR · EL GANCHO NO PRESUME, AUNQUE LA CIFRA SEA VERDAD (2026-08-21)

> *"Has elegido de todas las iteraciones de ganchos posibles el gancho que más prepotente puedo quedar."*

**Es GLOBAL, no de la cuenta del compañero de marketing.** Cualquiera puede colar su propia cifra buena en la primera línea, y el reflejo es fuerte justo cuando la cifra es real y es nuestra.

**Choca con dos cosas que ya estaban medidas y que no se me conectaron:**
- `brand-voice §1`: **la autoridad se DEMUESTRA con el contenido, nunca se anuncia.**
- `outliers-database §3.7`: los outliers usan **un 25% MENOS** lenguaje de autoridad/prueba que los posts normales. No es tono, es dato.

**El test:** ¿la primera línea lleva un logro, un premio o una cifra buena MÍA? Entonces el lector lee *"mírame"* en vez de *"sigue leyendo"*.

**La salida, y es siempre la misma: busca la versión HUMILDE de la MISMA escena.** El resultado se cambia por el esfuerzo, el trofeo por la herramienta, la cifra por el sitio donde pasó. Sale más visual (`§2.2d`), más universal y más corta:

| ⛔ presume | ✅ misma escena, humilde |
|---|---|
| `con la placa de 100.000 seguidores en la mano` | `con el trípode montado en el salón` |

**⛔ HUMILDE NO ES DESGANADO (2026-10-01).** En el gancho de la compañera de diseño (`…y otra vez me tocó a mí 🙈`) la humildad se pasó de frenada: `me tocó`, `otra vez me toca` y `siempre yo` se leen como **obligación, cansancio o que no le apetecía**, y de algo de lo que la persona está orgullosa. La versión humilde rebaja el MÉRITO (sorpresa, nervios, `jamás pensé que`), nunca las GANAS. Test: ¿se puede leer que el protagonista no quería estar ahí? Si sí, se cambia.

**Y la credencial no se pierde, se MUEVE:** al cuerpo si hace falta, o a la foto. **La foto no presume, porque no lo dice: lo enseña**, y encima así paga el bucle que abre el gancho en vez de repetirlo (`§2.0c-VISUAL`).

**⚠️ LA EXCEPCIÓN ES EL PRIMER JEFE (2026-09-30) Y, DESDE EL 15/10, EL TERCERO (`brand-voice §1b`, LA CUENTA TÉCNICA TAMBIÉN VA CON GANCHO DE AUTORIDAD):** en su cuenta (y en la página de empresa cuando va con su tono) el gancho va **a lo grande**: la versión de autoridad de la misma escena verdadera, dicha con voz sobria, sin inventar y sin compararse con nadie. Condiciones enteras en `brand-voice §1b` (`PRIMER JEFE: EL GANCHO DE AUTORIDAD`). En el resto de cuentas, esta sección tal cual.

**Mecanizado** como dos avisos de entrega en `validar-post.py` (`ENTREGA: ¿el gancho cuenta lo que ENSEÑA la foto?` y `ENTREGA: ¿el gancho PRESUME?`). El script no ve la imagen, así que no puede ser fallo duro — pero el fallo se comete **al elegir el gancho**, y para eso basta con que la pregunta salte.

### 2.1 · Ley de formato del hook (la regla más importante — leer antes de escribir la primera línea)
LinkedIn corta el post en el feed a ~210 caracteres o las primeras 2-3 líneas, con "…ver más". Ese corte es el único momento para ganar el clic. El error del 90%: meter un **doble salto de línea (`\n\n`) justo después de la primera frase del hook** — eso le entrega a LinkedIn un punto de corte antes de tiempo, el lector lee la primera frase como idea cerrada y sigue scrolleando.

- El hook es **UN bloque.** Una frase, o dos frases cortas, pero **en el mismo párrafo** — sin `\n\n` entre ellas — y ≤ 210 caracteres.
- Si son dos frases, sepáralas con **punto + espacio** (". "). Nunca `\n`. Nunca `\n\n`.
- Patrón de hook de dos partes que funciona: [afirmación tajante o dato shock] + [puente que abre curiosidad: "Y casi nadie lo cuenta…", "Pero el motivo real…", "👇"].
- El **primer salto de línea en blanco de todo el post va DESPUÉS del bloque de hook**, nunca dentro.
- Ejemplo real (Cataluña **7.11x**): ✅ `Cataluña exporta más que Portugal entera. Y casi nadie lo cuenta porque se trabaja en silencio desde hace 80 años 👇` (una sola línea). ❌ La misma con blank line en medio muere.

### 🎭 2.0a · EL GANCHO SE CONSTRUYE CON UNA METÁFORA, NO CON UNA AFIRMACIÓN (universal — Iker, 2026-08-05)

**La regla, y vale para TODOS los pilares:** un gancho que **afirma** algo lo podría firmar cualquiera. Un gancho con **un objeto o una escena física dentro** solo lo puedes firmar tú. Es lo que nos diferencia, y **es lo único que tenemos cuando el post no pertenece a un pilar validado**, que es justo cuando más falta hace.

**De dónde sale.** Iker lleva meses eligiendo estos y son los que mejor han ido: `la esquina del Atlántico` (Galicia, 64.566) · `la trastienda del norte` (Álava) · `el patio trasero de los Pirineos` (Navarra, 79.224) · `el tejado de la Península` (Castilla y León). El 05/08, montando el post del evento, le devolví seis ganchos seguidos que eran afirmaciones (*"tu mejor comercial va a dejar de prospectar"*, *"hay equipos que ya no prospectan"*) y las tumbó todas con la misma frase: **"eso lo podría leer en cualquier cuenta"**.

**EL PROCEDIMIENTO, 5 pasos:**
1. **Escribe la afirmación en seco y aburrida.** *"La prospección manual va a dejar de funcionar."*
2. **Traduce esa idea a un OBJETO o una ESCENA física.** ¿Algo que se acaba? → *fecha de derribo*, *cuenta atrás*, *interruptor*. ¿Algo que queda obsoleto? → *vitrina de museo*, *el último de su especie*. ¿Algo oculto? → *una carpeta que no se abre*. ¿Un sitio? → *trastienda*, *tejado*, *esquina*.
3. **Test del bar:** ¿usaría esa palabra un señor de 55 años tomando un café? Si es literaria o técnica, fuera.
4. **Añádele el detalle que lo hace NUESTRO**, no genérico. *"Ya tiene fecha de derribo"* está bien; *"y no la ha puesto LinkedIn"* lo convierte en algo que pica, porque descarta al sospechoso obvio y sugiere que lo ha hecho alguien pequeño.
5. **El test final:** quita el objeto. **Si lo que queda es una frase que podría firmar cualquiera, el objeto estaba haciendo todo el trabajo y el gancho es bueno.** Si lo que queda sigue siendo igual de bueno, es que el objeto era decorado.

**🗣️ EL REFRÁN INVERTIDO: la otra vía, y trae la pegada ya hecha (2026-08-05).** Además de la metáfora, funciona **coger un refrán que sabe hasta un niño y darle la vuelta**: `En ventas ya no la consigue el que la sigue` · `A quien madruga buscando clientes ya no le ayuda nadie`.
- **Por qué pega:** el lector conoce el final de memoria, y cuando se lo cambias **se para en seco**. El bucle no es "¿por qué dices eso?" sino **"¿entonces quién la consigue?"**, que es una pregunta que él QUIERE que le respondas. Y la segunda línea del cuerpo se la respondes.
- **⭐ Y hay un efecto extra que Iker detectó al leerlo en alto: la RIMA INTERNA.** `consigue` / `sigue` hace que el ojo tropiece y **vuelva atrás a releer**. Ese medio segundo es tiempo de permanencia, que es señal para el algoritmo. **No es casualidad: los refranes llevan rima o ritmo justamente porque están hechos para pegarse**, así que al usar uno te llevas ese trabajo ya hecho.
- **Los límites, que son dos:** el refrán tiene que ser **de los que sabe un niño** (nada de "a ojo de buen cubero" ni "poner puertas al campo", que ya son de otra generación), y **la vinculación a ventas no se pierde por meter el refrán**: si al invertirlo se queda sin `ventas`, `vender`, `cliente` o `comercial`, no vale.

**⚡ Y LA METÁFORA NO EXIME DEL VERBO PUNCHY, LAS DOS COSAS VAN JUNTAS (2026-08-05).** Un gancho puede tener un objeto buenísimo y seguir siendo flojo si el verbo es de relleno. Iker lo pilló mirando diez ganchos con metáforas que le gustaban: *"me faltaría que en todos haya una palabra punchy, solemos hacerlo siempre con los verbos"*.
- **El sustantivo aguanta la imagen, el verbo aguanta la energía.** `Tu forma de vender **lleva meses con** una gotera` es tibio; `Tu forma de vender **gotea** desde hace meses` pega, y es la misma idea. Fíjate en el patrón: **el mejor verbo suele ser la propia metáfora convertida en verbo** (gotera → gotea, cronómetro → cronometrar, ficha → tirar la ficha).
- **Se itera con la escalera de `§2.9`, y se para en el peldaño CON TECHO:** `criticar` → `desmontar` → `despellejar`, y se queda en **desmontar**. Medido: `desmonto perfiles` 8.52x contra `destripo perfiles` 0.21x. **Pasarse de extremo cuesta tanto como quedarse corto.**
- **Verbos de relleno que hay que cazar:** `es`, `sigue siendo`, `va a acabar`, `lleva`, `le ha puesto`, `hay`, `tiene`. Si el gancho descansa en uno de esos, el verbo está sin iterar.

**🚪 Y SI EL POST NO ES DE UN PILAR VALIDADO, EL GANCHO VA SOLO Y PRIMERO** (`post-workflow §4.1-GANCHO`): se entregan **10 metáforas** y se para ahí, sin cuerpo, hasta que Iker elija. Sin pilar detrás, el gancho es lo único que sostiene el post.

**⛔ Y NUNCA NOMBRES LO QUE ANUNCIAS.** Ni "evento", ni "premio", ni "lanzamiento". El equipo: *"si ya en el gancho te han dicho cuál es el premio, ¿para qué te vas a leer la publicación?"*. El objeto sustituye al nombre.

**🔄 CONCEPTOS YA USADOS:** la lista viva, con fecha y cuenta, es `CONCEPTO_QUEMADO` de `validar-post.py`, y **solo frena a la cuenta que lo usó durante sus 3 publicaciones siguientes** (`§2.0b-VENTANA`: por cuenta, 3 publicaciones de esa cuenta, y los clichés no entran). Ejemplos de conceptos que ya han salido: `esquina del Atlántico` · `trastienda del norte` · `patio trasero de los Pirineos` · `tejado de la Península` · `museo minero` · `desierto` · `secarral` · `última parada` · `sitio de comer`. Propuestos el 05/08 para el evento y aún sin gastar: `fecha de derribo` · `vitrina` · `cuenta atrás` · `carpeta que no se abre` · `último de su especie` · `interruptor` · `la grieta` · `la última foto`.

### 🔄 2.0b · LEY DE VARIEDAD: TODO ELEMENTO QUE SE REPITE, ROTA (universal — auditoría del 2026-07-31)

**El principio, y es lo que faltaba escrito en algún sitio:** el fondo se repite a propósito (mismo pilar, mismo dolor, mismo formato: eso es lo que hace que funcione), pero **la publicación nueva tiene que NOTARSE nueva**. Cualquier trozo de texto que aparezca igual en dos posts seguidos quema el pilar entero, porque el lector nos tiene fichados y deja de leer.

> ⛔ **LA IDEA NO SE QUEMA, SE QUEMA LA FRASE (2026-09-22).** Si una idea vende (un ninja, un gancho, un argumento), **se repite en otra cuenta o en el post siguiente contada con otras palabras**: sinónimos, otro verbo, otro sujeto. Nunca se veta ni se avisa por repetir la IDEA. Caso: `la primera sala se quedó corta` (Iker 17/09) → `tanto que la primera quedó corta` (el tercer jefe 18/09) está bien hecho. Por eso el validador compara frases literales y **no debe** comparar ideas.

> **POR QUÉ ESTA SECCIÓN EXISTE.** La auditoría del 31/07 encontró **diez reglas de rotación repartidas por seis sitios distintos**, cada una escrita después de un fallo distinto, y **ningún sitio que dijera el principio**. Por eso fallaba siempre en un elemento nuevo: tenía diez recordatorios y ninguna ley. Iker, ese día: *"este texto que me has dado ahora deberías habértelo ocurrido a la primera sin tanta iteración"*. Tenía razón, y la causa era esta.

**INVENTARIO COMPLETO de lo que rota. Antes de entregar, se repasa entero:**

| Elemento | Dónde vive la lista de quemados |
|---|---|
| **Concepto del gancho** (geográfico, en peloteo) | `CONCEPTO_QUEMADO` |
| **Verbo del prejuicio** (`fichada`, `jubilada`…) | `VERBO_PREJUICIO_QUEMADO` |
| **Frase-rabia** del gancho | `FRASE_RABIA_USADA` |
| **Frase del spam ninja** | `SPAM_QUEMADO` |
| **Opener** del post | `OPENERS_QUEMADOS` |
| **Cierre** (Spoiler, Plot twist, P.D.) | `CIERRE_QUEMADO` |
| **Reveal** (`Sí, hablo de X`) | `REVEAL_QUEMADO` |
| **Eje del cuerpo** (el "callado/en silencio" en mapas) | `§4.2 Paso 3`, prohibido |
| **⭐ Arranque de la ANÁFORA de los bloques de 2 y de 3** | `ARRANQUE_QUEMADO`, por pilar |
| **Emoji del gancho** | criterio: no siempre `👇` |
| **Ángulo del ancla de ventas** | `§2.3`, rota respecto al post anterior |

#### ⛔⛔ 2.0b-ARRANQUE · EL ARRANQUE DE LA ANÁFORA ROTA EN TODOS LOS PILARES, NO SOLO EN PELOTEO (2026-08-25)

> **Iker, y la parte que importa es la segunda mitad:** *"aunque sea el pilar historia o sea el pilar que sea, siempre, de cara al espectador, tenemos que mantener el mismo formateado, pero como receta global deberías haber tenido, y no solo en peloteo regional de mapa —que ahí siempre te confundías y siempre repetías el mismo tipo de inicios en los bloques—, siempre tiene que haber variedad y sorprender"*.

**Lo que faltaba, y estaba a medias en dos sitios:** `working-preferences §4` ya pedía variar el arranque de los bloques, y `§3.2` ya pedía **anáfora DENTRO del bloque y variedad ENTRE bloques**… pero **solo dentro del mismo post**. Nadie decía que el arranque también rota **entre posts**, y por eso no estaba en el inventario de aquí arriba.

**El fallo que lo motiva, y es de libro:** entregué `La web… / La centralita… / La persona…` **una semana después** de que la historia de Iker del 18/08 publicara `La eché… / La eché… / La eché…`. Mismo pilar, mismo arranque, tres líneas seguidas que el lector ve como un bloque.

- **🔄 POR CUENTA, y con aviso si otra cuenta lo acaba de usar** (16/09, corrige su *"aunque sea otra cuenta, me da igual"* del 25/08). El arranque solo frena a la cuenta que lo publicó, durante sus 3 publicaciones siguientes de ese pilar. Si otra cuenta lo usó hace menos de 7 días, el validador avisa sin bloquear, porque el mismo lector ve los tres perfiles (`§2.0b-VENTANA`: por cuenta, 3 publicaciones de esa cuenta, y los clichés no entran).
- **CÓMO SE ROTA, y es la lista de `working-preferences §4`:** si el bloque anterior de ese pilar empezaba por **artículo** (`La`, `El`), el siguiente empieza por **VERBO** (`Sabe`, `Marca`), o por **nombre**, o por **lugar**, o por **número**. Caso del 25/08: `La web…` pasó a **`Sabe el nombre de la empresa. / Sabe el número de la centralita. / Sabe todo menos quién compra dentro.`**
- **Lo que NO cambia es el formateado.** Sigue habiendo anáfora, escalera y bloque de 2. **Lo que rota es la palabra con la que arranca, no la estructura**, exactamente igual que el mapa repite su fórmula y cambia el concepto.
- **Mecanizado** como aviso en `validar-post.py` (`RITMO: el arranque de la anafora no esta quemado`), que **imprime los arranques del post** aunque no haya ninguno repetido — porque el trabajo no es que el script decida, es que yo los VEA antes de entregar. Aviso y no fallo duro: `La`, `No` o `Me` son demasiado comunes para vetarlas a ciegas.

##### 🧹 LA CONSOLIDACIÓN (auditoría del 2026-08-25, la pidió Iker)

**🔴 Y AQUÍ ESTÁ LA PARTE FEA, QUE ES LA RESPUESTA A "¿POR QUÉ HAS COMETIDO ESTE ERROR?": la regla NO era nueva. Estaba escrita desde el 2026-07-28, tres veces, y las tres dentro de un runbook de pilar. Ninguna en global.** `post-workflow §4.2` punto 6 (mapa), `post-workflow §4.3` (tres viñetas de "Los 10") y `post-workflow §4.5` Paso 4 (lead magnet). Al escribir una **historia** no aplicaba ninguna, y por eso no saltó. Es el caso de libro de `working-preferences §0c-BIS`: **escribir en un runbook algo universal garantiza que se rompa en los otros cinco pilares.** Las tres se han vaciado aquí y en su sitio queda un puntero.

**LO QUE SE TRAE DE ELLAS, y sigue valiendo entero:**

**1 · La anáfora va DENTRO del bloque; la variedad va ENTRE publicaciones** (2026-07-28). En un bloque de 2 o de 3, **todas las líneas arrancan con la MISMA palabra**: eso es lo que da el golpe. Lo que cambia de un post a otro es **cuál** es esa palabra.
> ⛔ **El error a evitar, y es el que se comete al corregir:** al arreglar una repetición entre posts, romper la anáfora dentro del bloque y poner tres arranques distintos. **Eso mata el ritmo y no arregla nada.** Se cambia la palabra, no la estructura.

**2 · Cuándo anáfora y cuándo NO** (2026-07-29). No es obligación fija en todos los bloques, que se notaría el molde:
- **Misma palabra** cuando las tres líneas son **el mismo sujeto haciendo tres cosas** (Asturias 2.69x: `Se sabe… / Se sabe… / Se hace…`). Ahí el eco martillea.
- **Arranques distintos** cuando son **tres ángulos diferentes**, porque forzar la anáfora obliga a retorcer la frase (y enlaza con `brand-voice §3c`: el castellano hablado manda sobre la anáfora).

**3 · Con qué se rota** (`working-preferences §4`): si el anterior abría por **artículo**, el siguiente abre por **verbo**, por **nombre**, por **lugar** o por **número**.

**4 · Que se note que es un post NUEVO.** Se mantiene la **esencia** del formato —mismos bloques de 2/3, misma estructura, mismas ideas— y se cambian **las expresiones y sobre todo cómo ABRES los bloques**. Mismo pilar, palabras distintas cada vez.

**Los arranques ya gastados viven en `ARRANQUE_QUEMADO`, por pilar**, y ahí es donde sí toca la distinción de pilar: la **anáfora de negación** (`No paga… / No las pagan…`) es del **mapa** y no se calca en otro sitio.

#### ⏳⏳ 2.0b-VENTANA · "QUEMADA" SIGNIFICA "NO SE REPITE EN LAS PRÓXIMAS 3 PUBLICACIONES DE ESA CUENTA". NADA MÁS (2026-09-15 y 2026-09-16) — CANÓNICO, MANDA SOBRE CUALQUIER "NUNCA" DE OTRA SECCIÓN

> **Iker, 15/09:** *"si espaciamos entre publicaciones, no hace falta que esas palabras las metas como quemadas, rollo prohibidas, sino que mientras dos o tres publicaciones seguidas en la misma cuenta no repitan esas mismas palabras, luego podremos repetirlas"*.
>
> **Iker, 16/09, y lo pide como auditoría de todas las skills:** *"siempre que me hablas de lista de palabras o frases quemadas me das miedo… los clichés no pueden ser cosas quemadas: si se vuelve a hacer una publicación de esa región y esos son clichés típicos, no me los vas a poder bloquear para siempre… que esas palabras quemadas o frases sean por cuenta y que pasado un determinado tiempo caduquen"*.

**LA REGLA, en cuatro líneas. Vale para TODOS los pilares, para los posts y para las listas del validador:**
1. **POR CUENTA.** Lo que usó Iker solo le frena a Iker. El primer jefe y el tercer jefe pueden usarlo al día siguiente.
2. **CADUCA.** Una expresión no se repite en **las 3 publicaciones siguientes de esa misma cuenta** (del mismo pilar, cuando la lista es de un pilar). Pasadas esas, vuelve a estar libre.
3. **LOS CLICHÉS NO SE QUEMAN NUNCA EN EL CUERPO.** Son de la región, no del post: si una región se vuelve a hacer, sus clichés típicos (el pulpo, la txistorra, el bacalao) valen otra vez **abajo**. Lo que rota es lo que **inventamos nosotros**: el concepto, el país de la comparación, la frase-rabia, el verbo del prejuicio, el arranque de la anáfora y la frase del ninja.
   - **⛔⛔ PERO EN EL GANCHO SÍ: REPETIR REGIÓN NO ES REPETIR GANCHO (2026-10-15).** Para "Las 10" de Aragón de Iker entregué `el Pilar, el cierzo` y Uruguay. El gancho del tercer jefe de Aragón (14/07) ya llevaba `jota, Pilar` con el cierzo dentro del concepto, y Uruguay lo había usado Iker en Murcia (23/07). El equipo: *"habrá cosas más conocidas de Aragón que el Pilar y el cierzo… a mí, que soy joven, el cierzo no sé ni lo que es"*, y lo sube a la ley de variedad: *"no me importa repetir la región, de hecho hacer double down es otra estrategia muy inteligente… pero que tenga cabeza"*.
   - **La regla:** al repetir región, **ningún cliché del gancho puede haber salido en el gancho de un peloteo anterior de esa región, sea de la cuenta que sea**. Se buscan los 2 más universales que no se hayan usado arriba, y se pasan por el test del joven: *¿lo conoce alguien de 25 años de cualquier provincia?* (el cierzo no lo pasa; el jamón de Teruel, sí).
   - **El país de la comparación no se repite NUNCA en la misma cuenta** (la ventana de 42 días se queda para concepto, verbo y frase-rabia). El país es lo que se comparte y el seguidor de esa cuenta lo recuerda.
   - **El double down es legítimo, pero se decide y se declara**, nunca sale por defecto: `--double-down` en el validador y una línea en la entrega diciendo qué se repite y por qué.
   - **Mecanizado** como dos fallos duros en `validar-post.py` (`GANCHO: al repetir region, sin cliches del gancho anterior…` y `GANCHO: el pais no lo ha usado NUNCA esta cuenta`), con la lista `CLICHE_GANCHO_REGION`, que se amplía al publicar cada peloteo. El borrador tumbado está en `test-borradores-tumbados.py`.
4. **"NUNCA" SOLO LO DICE UN VETO DE CONTENIDO**, no el uso: una crítica a España (`pasillo de España`), una palabra con riesgo legal (`brand-voice §2c-DATOS`), un eje que da pena (`callado`, `post-workflow §4.2`), un opener de plantilla de LinkedIn (`OPENERS_QUEMADOS`). Eso no es "quemado", es "vetado", y se escribe sin fecha.

**LAS VENTANAS, pasadas a días con la cadencia MEDIDA en la BD (2026-09-16, desde el 01/06):** dentro de una cuenta, meme, lead magnet e historia salen cada **~7 días**; un peloteo cada **~14**; la cuenta entera publica cada **1-3 días**.

| lista del validador | qué guarda | ventana = 3 publicaciones de esa cuenta |
|---|---|---|
| `PAIS_QUEMADO` · `CONCEPTO_QUEMADO` · `FRASE_RABIA_USADA` · `VERBO_PREJUICIO_QUEMADO` | la identidad del gancho de un peloteo | **42 días** (3 × 14) |
| `ARRANQUE_QUEMADO` | la palabra que abre la anáfora, por pilar | **21 días** (3 × 7) |
| `SPAM_QUEMADO` · `SPAM_QUEMADO_CORREO` · frase de contexto del evento | las líneas del ninja | **21 días** |
| lista de quemadas de `validar-email.py` | la línea del ninja del correo | **21 días** (3 correos, uno por semana), **sin distinguir remitente**: los cuatro escriben a la misma lista y el mismo suscriptor los lee todos |

- **Cómo lo hace el script** (`quemada()` en `validar-post.py`): cada entrada lleva delante la **fecha** de su última publicación y dentro el **nombre de la cuenta**. Con `--cuenta X`, bloquea (fallo duro) solo si la usó X dentro de la ventana. Si la usó otra cuenta hace menos de **7 días**, sale un **aviso que no cuenta**: el lector de los tres perfiles es el mismo y conviene verlo, pero no se prohíbe. **Sin `--cuenta`** no sabe quién publica y bloquea como si fuera la misma: por eso `--cuenta` va siempre.
- **Una entrada sin fecha es un veto y no caduca.** Por eso **nunca se escribe sin fecha lo que solo "ya se usó"**: el 16/09 había nueve entradas así por descuido (los arranques `No`, `Con`, `Aquí`, `En` de mapa y "Los 10", dos líneas de ninja) y llevaban semanas bloqueando para siempre. Se dataron contra la BD; la que no tenía post detrás (`Su`, sacada de un ejemplo del runbook) se borró.
- **⚠️ Los números son criterio y van declarados** (`working-preferences §0c`): lo que está medido es la **cadencia**, no el rendimiento de repetir. Lo único medido sobre repetir es `post-workflow §4.4-REPETIR`, y es de **referencias** de meme (a 2 días hizo el 5,8% del original; a 98 días funcionó), que por eso llevan su propia ventana más larga.

**🔴 LO QUE ESTA SECCIÓN DECÍA HASTA EL 16/09, Y ESTABA MAL:** que la ventana *"vale para las 3 cuentas, no por cuenta"*, apoyado en un *"aunque sea otra cuenta, me da igual"* de Iker del 25/08. Iker lo corrigió dos veces después (15/09 y 16/09) y **manda lo último**; lo que queda del 25/08 es el aviso de los 7 días. También decía que *"las listas solo crecen"* y que lo que no se puede datar *"se queda quemado para siempre"*: las dos frases empujaban justo al miedo que Iker describió.

**⛔ LO QUE NO ES UNA LISTA DE QUEMADAS, aunque se le parezca, y por eso no caduca así:**
- **La región dentro de una misma cuenta** (`historial-publicaciones`, cobertura por cuenta): es espaciado de TEMA, no de palabras. Otra cuenta sí puede hacerla.
- **Las empresas y personas ya mencionadas** (`menciones-usadas.json`, `post-workflow §4.0c`): el motor del peloteo es llegar a gente NUEVA, así que no se repiten por negocio, no por estilo.
- **El tema de un lead magnet en la misma cuenta** (~90 días, `post-workflow §4.5`): medido con n=3, es de tema, no de expresión.
- **La referencia de un meme en la misma cuenta** (`post-workflow §4.4`): es el elemento más visible que existe, así que su ventana es la medida y no la de 3 publicaciones: **mínimo ~3 meses** (a 2 días hizo el 5,8% del original; a 98 días funcionó) y solo si la primera voló.

#### 🔁🔁 2.0b-ECO · VARIEDAD NO ES PROHIBIR: ES NO REPETIR LO QUE EL LECTOR ACABA DE LEER, Y OFRECER EL SINÓNIMO (2026-09-23) — GLOBAL, TODOS LOS PILARES

> **El equipo:** *"hay una diferencia entre bloquear palabras y hacerlas prohibidas y otra en repetir, que siempre te equivocas con eso cuando hablo de variedad"*. Y antes: *"no hayas hardcodeado esas palabras, sino que tengas la capacidad en la receta global, porque esto va across todo tipo de posts: ofrecer sinónimos ya"*.

**El caso:** la historia de Iker del 23/09 pasaba 60/60 y llevaba `nave nueva` (el "Los 10" del primer jefe del 15/09), `naves` y `camiones` (el mapa del propio Iker del DÍA ANTERIOR) y `carpeta` (el gancho de la historia del tercer jefe del 09/09). El equipo: *"no sé por qué lo de nave me suena"*. Las listas de quemadas no podían verlo: guardan FRASES, se rellenan a mano y solo después de publicar.

**LAS TRES COSAS, que son distintas y no se mezclan:**

| | qué es | dura | qué se hace |
|---|---|---|---|
| **VETADA** | un veto de contenido (`§2.0b-VENTANA` punto 4: datos de terceros, "callado" en mapas) | siempre | no se escribe |
| **QUEMADA** | una FRASE nuestra (ninja, arranque, concepto) en su lista | 3 publicaciones de esa cuenta | no se repite literal, se dice con otras palabras |
| ⭐ **ECO** | una PALABRA con imagen que el mismo lector acaba de leer en cualquiera de las 3 cuentas | 14 días, y se libera sola | **se OFRECE un sinónimo** igual de punchy; si es el núcleo de la escena, se queda y se declara |

**Un eco nunca es una prohibición ni entra en una lista.** Es información para decidir: el que escribe propone el sinónimo **ya, en la misma entrega**, sin esperar a que Iker lo note, y deja la palabra solo si cambiarla rompe la escena.

**CÓMO SE HACE, y no depende de ninguna lista:** `validar-post.py` baja de la BD lo publicado por las TRES cuentas en los últimos 14 días y canta las palabras que el borrador comparte con ellas, **solo las raras** (las que salen en menos del 6% de nuestro corpus: el vocabulario de la casa, `venta`, `cliente`, `firma`, no es eco). Las ordena de más rara a más común, una vez cada una, con la línea donde salió. Vale para cualquier pilar y cualquier palabra futura. Si no puede leer la BD, lo dice y se compara a mano.

**El sinónimo pasa los mismos filtros que cualquier palabra:** una sola lectura (`§2.2d-DOBLE`), el mismo techo de verbo (`§2.9`) y el castellano hablado (`brand-voice §3c`). Casos del 23/09: `nave` → `fábrica`, `carpeta` → `sobre`, `capó` → `mano en alto`; `coche` y `camión` se quedaron porque son el gancho.

**⛔ ANTES DE CAMBIAR UNA PALABRA POR ECO, TRES PREGUNTAS. Si alguna sale que sí, se queda (23/09, el mismo día):**
1. **¿El eco tiene OTRO SENTIDO?** `fotos de naves` (el tercer jefe, fotos de verdad) no es eco de `es para la foto` (de cara a la galería). Coincidir en la palabra no es repetir la imagen.
2. **¿Es una CITA o el REMATE de la escena?** En una cita manda cómo habla quien la dice (`brand-voice §3b`), y el remate es la línea que no se toca por decorado.
3. **¿El sinónimo es PEOR?** Si pierde la doble lectura, la voz hablada o caracteres que no compensan, se queda la original. **La variedad nunca justifica una frase peor.**

**El fallo que lo motiva:** cambié `lo del periódico es la foto` por `es el corte de cinta` solo porque el aviso lo marcaba. El equipo: *"no sé si al aportar variedad en este caso estamos cometiendo un error"*. Lo estábamos: un vigilante dice `es para la foto`, `corte de cinta` es de nota de prensa, se perdía la doble lectura y el eco era de otro sentido y estaba a 14 días, en el límite. Volvió `es para la foto`. **Es el mismo error de la tabla de arriba: tratar un aviso como si fuera un veto.**

**LAS TRES REGLAS DE MANTENIMIENTO:**
1. **Al publicar, la frase usada entra en su lista con su FECHA y su CUENTA**, leída del texto real de la BD. No espera a que nadie lo pida. Si ya estaba, se le actualiza la fecha.
2. **Si un elemento repetible NO tiene lista, es un hueco**: se crea, con fecha y cuenta desde el primer día.
3. **La mejor variante no sale de un banco de frases, sale del GANCHO de ese post.** Si el post va de un tatuaje, el spam ninja habla de tatuajes. Un banco de alternativas es el plan B, no el plan A.

**Y AL HABLAR CON IKER, la palabra es la de la regla:** *"no se repite en las próximas 3 publicaciones de esa cuenta"*, no *"está quemada"* a secas, que suena a prohibido para siempre.

### 📰 2.1b · LA TENDENCIA ES UN MOTOR Y LO ESTAMOS DESAPROVECHANDO (2026-08-21) — GLOBAL

> **El compañero de marketing, textual:** *"a nivel de marketing, uno de los pilares muy importantes a la hora de hacer ideas es el tema de las tendencias, y creo que no lo estamos aprovechando lo suficiente"*.

**Qué es:** un tema que la audiencia YA está discutiendo esta semana fuera de LinkedIn (prensa, X, TikTok). No es un pilar: **es un motor que se le mete DENTRO a un pilar que ya funciona**, exactamente igual que el evento de septiembre (`§4.4b`: *"el evento solo se vende dentro de formatos que ya son outlier"*). Un post informativo sobre la tendencia no lo lee nadie; la tendencia viaja dentro de un meme, una historia o un peloteo.

**POR QUÉ ES UN MOTOR DE VERDAD, y no una manía:** encaja con lo primero de `outliers-database §3.1` — los dos motores dominantes del corpus son **Controversy (254)** y **Social Currency (139)**. Una tendencia viva trae los dos ya montados: hay bandos (controversia) y compartirla te posiciona (moneda social). Es el único motor que **no tenemos que fabricar nosotros**.

**⏰ LA REGLA QUE LO DECIDE TODO: LA VENTANA. Y ya la hemos fallado una vez.**
- **Caso medido (el compañero de marketing):** el remix del meme de los calvos adaptado a la final del Mundial se publicó **2 o 3 días tarde** e hizo **algo más de 10.000 impresiones**. *"Está bastante bien, pero no pilló todo el potencial que podría. Ya que llegamos tarde"*. La referencia era buena y el remix estaba bien hecho: **lo que faltó fue la hora**.
- **Consecuencia práctica: una idea de tendencia sube HOY o no sube.** Es la única familia de posts donde `working-preferences §1h` (esperar a las 10:00 de mañana porque rinde 0,80x contra 0,43x) **puede perder**: media franja mala de hoy bate a una franja buena cuando el tema ya se ha enfriado. **Se dice en voz alta al entregar y lo decide Iker**, no se asume ninguna de las dos.
- **Ojo con lo que NO cambia:** el post sigue sin llevar año dentro (`brand-voice`). La tendencia se nombra por su nombre (`la caída de los influencers`), nunca por su fecha, y así el post se puede reflotar.

**CÓMO SE ELIGE UNA, en dos preguntas:**
1. **¿La ha vivido nuestro ICP?** Si el director comercial de 55 años no se ha enterado, no hay tendencia: hay una burbuja de nuestro sector.
   > **⛔⛔ Y NO BASTA CON QUE LA CONOZCA: TIENE QUE HABER BANDO (2026-08-27).** *"Yo quitaría por completo lo de aura. Dudo que los de LinkedIn sepan lo que es, y no es algo tan polémico o que les pueda interesar tanto como la caída de los influencers, que sobre todo la gente mayor, hay mucha gente que quería que eso ocurra"*.
   > **La comparación es la que enseña, porque las dos son tendencias del mismo mes y una sirve y la otra no:**
   >
   > | tendencia | ¿la conoce el ICP? | ¿tiene bando? | veredicto |
   > |---|---|---|---|
   > | **la caída de los influencers** | sí | **sí, y fuerte**: mucha gente mayor QUERÍA que pasara | ✅ usada, post del compañero de marketing del 21/08 |
   > | **las batallas de aura** | no, es de 14-20 años | **no**: nadie tiene opinión sobre esto | ⛔ descartada tras 4 vueltas |
   >
   > **Por qué el bando es la pregunta y no la notoriedad:** lo que hace que una tendencia sea motor es que trae **Controversy y Social Currency ya montadas** (`outliers §3.1`, los dos motores dominantes del corpus). Sin bando no trae ninguna de las dos. **Una tendencia sin bando en NUESTRA audiencia no es un motor: es una palabra rara que cuesta comprensión y no compra nada a cambio.**
   > **El test, en una frase:** *¿hay alguien en mi feed que tenga una OPINIÓN sobre esto?* Si la respuesta es que les daría igual, no es tendencia para nosotros por muy viral que sea fuera.

2. **¿Tenemos algo que NADIE más puede decir de esto?** Es el test win/lose de `§0` aplicado a la actualidad. Si nuestra postura la podría firmar cualquier cuenta, el tema está de moda pero el post es huérfano. La tendencia da el ALCANCE; la autoridad propia es lo que lo convierte en nuestro.

#### ⛔⛔ 2.1b-DÓNDE · UNA TENDENCIA DE NICHO GENERACIONAL VA EN EL CUERPO, NUNCA EN EL GANCHO NI EN LA IMAGEN (2026-08-26)

> **Iker, sobre el meme de las batallas de aura:** *"al final en este tipo de publicaciones de meme el motor viral no deja de ser la foto, así que espero que en la foto no hayas metido nada de aura. En el texto te lo puedo dejar pasar, pero solo si es mejor que el gancho original; si no, méteme aura solo en el cuerpo y en el gancho no. Si queremos maximizar el alcance: ¿lo va a entender cualquiera? Lo de farmeo aura no. Un viejo de marketing no lo va a entender por mucho que sea de marketing"*.

**`§2.1b` decía CÓMO se elige una tendencia y CUÁNDO se publica. No decía DÓNDE se coloca dentro del post, y ese es el sitio donde se pierde el alcance.**

| pieza | ¿entra la tendencia? | por qué |
|---|---|---|
| **GANCHO** | ⛔ **NO**, salvo que la versión con tendencia sea **mejor que el gancho de la referencia** | es lo único que ve el 100% del feed. Si depende de un contexto que la mitad no tiene, el post pierde a esa mitad antes de empezar |
| **IMAGEN** | ⛔ **NUNCA, y esta no tiene excepción** | en meme **la foto ES el motor** (`§4.3`). Una foto que solo se entiende sabiendo la tendencia es un motor apagado para el que no la sabe |
| **CUERPO** | ✅ **SÍ, y es su sitio** | ahí ya ha entrado el que iba a entrar; la tendencia le suma frescura y al que no la pilla no le quita nada, porque la frase se entiende igual |

**LA PRUEBA, y es de un segundo: tapa la tendencia y lee.** Si el gancho y la imagen siguen contando el mismo chiste sin ella, está bien colocada. Si se caen, la has puesto donde no era.

**El caso, y el fallo fue doble:** entregué `Farmeo aura en LinkedIn y el cuello de botella cae más abajo` de gancho **y la franja de la imagen decía `DESPUÉS DE GANAR LA BATALLA`** — que no lleva la palabra `aura`, pero **solo significa algo si conoces la tendencia**, así que estaba contaminada igual. Quedaron en `Trabajo en marketing y el cuello de botella cae más abajo` y `DESPUÉS DE PUBLICARLO TODO`, **los dos universales**, con `farmear aura` viviendo entero en el cuerpo y en el cierre.
- **⚠️ El disfraz es lo peligroso.** Yo di por hecho que la imagen estaba limpia porque no aparecía la palabra. **Lo que se comprueba no es la palabra, es la DEPENDENCIA**: cualquier guiño que necesite el contexto de la tendencia cuenta como tendencia.

**Y el test de audiencia que lo dispara todo, dicho por Iker:** *¿lo va a entender cualquiera?* No vale que la cuenta sea del sector — **el sector no es la edad**. Un director de marketing de 55 es marketing y no sabe qué es farmear aura.

**⚠️ Y LA EXCEPCIÓN DEL GANCHO SE MIDE CONTRA LA REFERENCIA, no contra el gusto.** "Mejor que el gancho original" quiere decir mejor que el gancho del post que estamos remixando, que es el único listón que tenemos. Si empatan, gana el universal.

**Y LA TENDENCIA NO EXIME DE NADA.** Sigue haciendo falta el ancla de sector (`§2.3`), el bucle abierto (`§2.0`), el verbo con techo (`§2.9`) y el pilar entero. Un post de actualidad sin pilar debajo es un post suelto, y la mediana del post suelto es **3.072 impresiones** contra las 24.152 de un mapa (`§4.4b`).

**⚠️ EL AVISO QUE VA CON CADA UNA:** una tendencia trae bandos, y ahí es fácil romper el canónico de `brand-voice` (no criticamos a nadie, ni a un colectivo, ni al lector). **La postura se toma contra el fenómeno o contra el sistema, nunca contra la gente que está al otro lado**, y si la frase acusa, se reescribe para que **incluya al que publica**.

### 2.2 · Calidad de la idea del hook (antes de que el formato pueda salvarlo)
Un hook que viaja hace TRES cosas a la vez. Si la idea cruda no puede con las tres, dóblala hasta que pueda:
1. **Pinta una imagen en la cabeza.** Los hooks fuertes te hacen VER algo involuntariamente ("Tiré las llaves a Claude"). Prefiere acción física concreta + objeto real sobre afirmaciones abstractas. Si no puedes dibujarlo como un frame, es demasiado abstracto.
2. **Toca una herida psicológica real.** En nuestro nicho (ventas B2B + IA): ser el comercial más lento/manual del equipo, que te reemplace un agente en silencio, no llegar a cuota mientras un compi con IA la revienta, parecer incompetente al lado de alguien más joven + AI-native, que tu rol no exista en 18 meses. Apunta al nervio sin ser cruel; el post es el alivio.
3. **Maximiza UN pilar** (curiosidad/deseo/miedo). Un hook tibio en los tres es débil; uno despiadadamente en uno viaja.

### ✂️ 2.2c · A IGUALDAD DE SENTIDO, GANA SIEMPRE EL GANCHO MÁS CORTO (universal — Iker, 2026-08-17)

> **📏 28/10 · TOPE POR PILAR, Y PASARLO SE JUSTIFICA POR ESCRITO.** Los ganchos de historia crecieron mes a mes (mediana de 52 caracteres en junio, 65 en agosto, 71 en septiembre y 80 en octubre) y en historia los de 70 o menos rinden casi el doble (0,97 contra 0,55 de outlier_ratio, n=9 y 15, `scripts/auditar-derivas.py`). El validador avisaba a partir de 90 y el aviso del tachón salía siempre, así que nadie lo leía. **Topes:** historia 70, el resto de pilares 75 (la mediana de los ganadores); el peloteo se libra, porque sus ganchos largos son estructura y vuelan. Por encima, `validar-post.py` pide la clave `largo` en `--criterio`: se acorta o se escribe por qué cada palabra de más es imprescindible.

**La regla, y es de las que no admiten matiz:** si el gancho puede decir **exactamente lo mismo** con menos palabras, la versión corta es la buena. Siempre. El equipo: *"siempre en la vida es mejor corto y bueno que largo y bueno, sobre todo alargarlo no aporta nada extra y es repetir información o redundante"*.

**Lo que hay que entender, porque es lo que lo hace operativo:** alargar un gancho **nunca** añade fuerza. Lo que añade es o **redundancia** (una palabra que ya se deduce de otra) o **información que le tocaba al cuerpo**. Las dos gastan atención en el único sitio donde no sobra ni un carácter, que es antes del corte del "ver más" (`§2.0`).

**EL PROCEDIMIENTO, y se corre SIEMPRE antes de dar un gancho por bueno:**
1. **Escribe el gancho que te sale.**
2. **Tacha una palabra. Y otra. Y otra.** Después de cada tachón, pregunta: *¿la frase sigue diciendo lo mismo?* Si sí, la palabra sobraba y no vuelve.
3. **Para cuando el siguiente tachón se lleve un matiz de verdad.** Ahí está el gancho.
4. **Y si dudas entre dos, gana la corta**, salvo que la larga traiga un matiz que el post necesite.

**⭐ EL CUARTO SOSPECHOSO, Y ES EL QUE MÁS CARACTERES SUELTA: EL ÁMBITO PEGADO AL FINAL (2026-08-21).** Cuando el gancho acaba en `en el mundo de las ventas`, `en el sector de X` o `en la industria de Y`, ahí hay **25 caracteres haciendo el trabajo de una palabra**. La salida no es acortar ese bloque: es **convertirlo en el OBJETO DIRECTO del verbo**, que además arregla de paso lo que `brand-voice §3c` prohíbe (el verbo sin su objeto).

```
❌ jamás me imaginé LO QUE vamos a reescribir EN EL MUNDO DE LAS VENTAS   (82 car)
✅ jamás me imaginé LA FORMA DE VENDER que vamos a reescribir             (72 car)
```

**Diez caracteres menos y tres cosas que MEJORAN, no que se pierden:** el verbo recupera su objeto (`reescribir la forma de vender`), el ancla sube de `ventas` a **`vender`, que el validador marca como FUERTE**, y **el verbo punchy pasa a ser la última palabra de la frase**, que es justo donde `§2.9` lo quiere. El bucle no se toca: sigue sin decirse ni el qué ni el cómo.

**La pregunta que lo dispara:** *¿el gancho termina en un complemento de ámbito?* Si sí, prueba a meterlo dentro como objeto del verbo antes de dar el gancho por bueno.

**Los tres sospechosos habituales**, por orden de frecuencia:
- **El complemento de sitio que el cuerpo ya sitúa.** `del barrio` cuando la línea 2 dice `mi calle`.
- **El adjetivo de sector que además encoge el alcance** (`§2.3b`: `industriales`).
- **La aclaración de lo que ya se entiende** (`en vez de contestarme` cuando la `y` ya lo cuenta, `§4.6` punto 1a).

**El caso que la motivó (2026-08-17, historia de Iker):** entregué *"Mi primera venta la cerré saltándome la mitad de los buzones del barrio 🙃"* (73 car) y él lo devolvió por largo, con el concepto intacto. **`del barrio` no aportaba nada**: la línea siguiente ya dice *"me pateé mi calle"*. Quedó en **62 car** con el mismo verbo, el mismo objeto y el mismo bucle. **11 caracteres menos y ni una idea perdida.**
- ⚠️ **Y el límite, para no pasarse de tijera:** las versiones de **46 y 51 car** también existían y se descartaron, porque cada una se llevaba una pieza real (`la mitad` es el matiz de que elegía unos sí y otros no, que es el concepto entero del post; `buzones` es el objeto que pinta la imagen). **Corto no es mutilado: se recorta lo redundante, nunca lo que hace el trabajo.**

**Y ya está medido en `§2.10`:** la mediana de nuestros ganchos ganadores es **75 car** con una oración, no 110 ni 210. El tope técnico no es el objetivo.

**⭐ Y ES PRIORIDAD, NO UN REPASO FINAL (2026-08-26):** *"has podido condensar lo mismo mucho más corto, cosa que siempre debe ser tu prioridad como receta global en cualquier pilar"*. **El caso entero, en tres rondas sobre el mismo gancho y sin perder una sola idea:**
```
89 car  Aquel invierno vendí calendarios por los polígonos de Euskadi y nunca pasé de la garita
79 car  El mejor comercial que me he cruzado en Euskadi no marcó un número en su vida
60 car  Nunca le vi marcar un número al mejor comercial de Euskadi
```
De la 1ª a la 2ª se fue **el escenario** (`§2.3b-ESCENARIO`); de la 2ª a la 3ª se fueron **`que me he cruzado`** (lo dice ya el `vi`) y **`en su vida`** (lo dice ya el `Nunca`). **29 caracteres, tres tijeras, cero conceptos perdidos.** La pregunta que las encuentra es siempre la misma: *¿esta palabra dice algo que otra palabra de la frase no diga ya?*

**Mecanizado** como aviso de entrega en `validar-post.py` (`AVISO ENTREGA: ¿este gancho se puede decir más corto?`), que imprime la longitud y obliga a pasar el tachón palabra a palabra. Es criterio, así que no puede ser fallo duro: un script no sabe qué palabra carga un matiz.

**⛔⛔ Y LA EXCEPCIÓN QUE HAY QUE LEER PEGADA A ESTA REGLA, PORQUE LA TIJERA VA SIEMPRE A POR ELLA: EL INTENSIFICADOR NO SE RECORTA (2026-08-27).**

> **Iker, cuando lo hice:** *"me parece muy mala decisión la que acabas de tomar, ya que `a ninguno` era necesario, y si lo quitas el gancho no tiene sentido, y sobre todo era un intensificador"*.

**El caso, y es el modo de fallo de esta sección entera:** el gancho de la compañera de clientes decía `no le he visto la cara a ninguno` y había que meterle `en persona` (era falso tal cual: hace videollamadas a diario). Para no alargarlo, quité `a ninguno`. **Salió un carácter más corto y un gancho peor**: `a ninguno` no era relleno, era el absoluto que hace que la frase apriete, exactamente el *superlativo de incredulidad* de `§2.3d`.

**LA REGLA, en una línea:** *la tijera de `§2.2c` quita lo REDUNDANTE; el intensificador no es redundante aunque se pueda borrar sin romper la gramática.* Y esto ya estaba escrito en `§2.3d` (*"la prueba es la de siempre: quítalo y mira si el gancho sigue apretando igual"*); lo que faltaba era decirlo **aquí**, que es donde se coge la tijera.

**⛔ Y NO SOLO EL DEL GANCHO: AL RECORTAR UN CUERPO PARA CUADRAR LA LONGITUD, LO PUNCHY NO ENTRA EN LA TIJERA (2026-09-30).** Para meter sus correcciones en los 780 caracteres de la historia de la alarma quité `madrugador` de `un jabalí madrugador`. El equipo: *"por mucho que yo te dé correcciones, hay cosas de punchy que no tienes que perder. Esa naturalidad, ese punchy, es lo que nos diferencia del resto"*. **Lo que se recorta primero es el decorado informativo** (una ciudad que ya da el hotel, un complemento que ya se deduce); el adjetivo que hace gracia, el remate y el detalle visual que hace reír se quedan. Si aun así no cabe, se pasa un poco del rango y se dice, que el rango es aviso y 800 es el tope.

**EL ORDEN CORRECTO, y son dos pasos, no uno:**
1. **Primero se comprueba que el intensificador está.** Si no está, el gancho no está terminado.
2. **Después se recorta lo demás**, y si al final no cabe, **el gancho se queda largo**: 78 caracteres con la emoción puesta baten a 68 sin ella. El tope técnico es 210 y la zona de outliers llega a 110.

**Mecanizado** en `validar-post.py` como aviso de entrega **colocado ANTES del de la tijera** (`ENTREGA: ¿el gancho tiene INTENSIFICADOR, y sigue ahí?`), que lo canta cuando lo encuentra y avisa de que no se toca, o pide el de su emoción cuando no hay ninguno.

### 🎬 2.2d · EL TEST DE LA CREADORA DE VÍDEOS: SI NO SE PUEDE RODAR, EL GANCHO SE DESCARTA (universal — Iker, 2026-08-17)

**El test, y se corre en un segundo:** dale el gancho a una persona que hace vídeos. **¿Sabe qué grabar?** Si sí, el gancho vale. **Si no se le ocurre ningún plano, el gancho no es lo bastante bueno y se descarta**, por bien escrito que esté.

El equipo: *"un gancho que no se pueda representar visualmente una creadora de vídeos lo descarta, ya que entonces no es lo suficientemente bueno"*.

**Por qué esto no es lo mismo que `§2.2` punto 1, que ya pedía "pintar una imagen":** aquel decía **qué** buscar; este da el **juez**, y es un juez externo que no puede hacer trampa. Yo puedo convencerme de que *"la prospección manual ya tiene fecha de derribo"* pinta algo; **una cámara no puede grabar una fecha de derribo.** Sí puede grabar a alguien saltándose buzones, tirando unas llaves o mirando un portátil que le plantan delante — y esos tres son ganchos nuestros que funcionaron.

**Cómo se aplica sin volverse literal:** no hace falta que el plano sea barato ni real, hace falta que **exista**. La pregunta es *"¿qué se ve en el primer segundo?"*, y la respuesta tiene que ser un **sujeto haciendo algo con un objeto**, no un concepto.

| ⛔ no se puede rodar | ✅ se rueda solo |
|---|---|
| *tu forma de vender ya no funciona* | *me plantó el portátil delante* |
| *la prospección manual tiene fecha de derribo* | *saltándome la mitad de los buzones* |
| *el 99% de las empresas falla en esto* | *le tiré las llaves de mi LinkedIn a Claude* |

**Encaja con lo que ya sabíamos y lo explica:** `§2.0a` pide **metáfora con objeto físico** y `§2.9` **verbo punchy**. Un plano necesita las dos cosas — algo que se ve y algo que pasa —, así que este test es la comprobación de que las dos están puestas. **Si el gancho no se puede rodar, o le falta el objeto o le falta el verbo.**

**⛔ Y EL COROLARIO, QUE ES DONDE SE FALLA DE VERDAD: SI EL OBJETO TIENE DOS LECTURAS, LA CÁMARA NO SABE QUÉ GRABAR (2026-08-17).** No basta con que haya objeto: **tiene que ser UNO**. Una palabra que hoy significa a la vez una cosa física y una cosa de pantalla se lee en la de pantalla, porque es la que el lector usa todos los días — y ahí se pierde la imagen mental y la nostalgia de golpe.

**El caso:** el gancho decía *"saltándome la mitad de los buzones"* y Iker lo paró: **`buzón` es hoy antes el del correo electrónico que el del portal.** Cambiado a *"saltándome a medio barrio"*: `barrio` no tiene versión digital, y encima es una palabra de infancia, que es lo que pedía el pilar.

**La familia entera, para reconocerla:** `buzón` · `carpeta` · `archivo` · `ventana` · `nube` · `muro` · `perfil` · `agenda` · `carrito` · `libreta` · `tablón`. Si el gancho descansa en una de estas, **o la cambias por una que solo exista en el mundo físico, o la aterrizas con una palabra al lado que no deje duda** (`el buzón del portal`), y entonces mide si te sale a cuenta el coste en caracteres (`§2.2c`).

**El test rápido:** di el objeto en voz alta sin contexto. **¿Lo primero que ves es una pantalla?** Cámbialo.

##### ⛔⛔ 2.2d-CORPUS · LA SEGUNDA LECTURA NO SIEMPRE ES UNA PANTALLA: A VECES ES **NUESTRO PROPIO SECTOR** (2026-08-26)

> **Iker, sobre el gancho de la historia del 26/08:** *"mi único miedo es si en el gancho `número` se entiende que hablamos de un número de teléfono. Yo creo que se entiende, porque después ponemos comercial… pero es que no quiero confusiones, y el gancho es lo más importante"*.

**Tenía razón y yo había dicho que se entendía. Lo que zanja la duda no es el oído, es el corpus:**

| palabra | qué significa **en nuestros propios posts** |
|---|---|
| **`número`** | **6 de 7 veces, una CIFRA**: *"Les pasé tres números y se callaron"* (79.224) · *"me senté a mirar los números de verdad"* (64.566) · *"Tres números y se acaba la broma"* · *"Les puse 3 números encima de la mesa"* |
| **`teléfono`** | **7 de 7 veces, el teléfono**, y en nuestros mayores éxitos: *"nadie descuelga el teléfono"* (168.926) · *"No me cogió el teléfono"* (192.303) · *"quemando el teléfono"* (49.426) |

**La única vez que `número` significa teléfono lleva `marcar` pegado** (*"Marcar 500 números para que compren 3"*). O sea: la desambiguación colgaba entera del verbo, **y encima en un gancho que lleva `comercial` dentro**, que es justo el contexto donde "los números" son las cifras de ventas.

**LA REGLA, y amplía `§2.2d-DOBLE`:** la segunda lectura peligrosa **no es solo la pantalla** (`buzón`, `carpeta`, `muro`). También es **la palabra que en NUESTRO sector significa otra cosa**: `número`, `cifra`, `cuenta`, `parte`, `cartera`, `operación`, `objetivo`, `caja`. En un gancho de ventas, esas se leen en clave de ventas.

**EL TEST, y son 30 segundos:** antes de meter un sustantivo polisémico en un gancho, **búscalo en el corpus y mira qué significa cuando lo hemos escrito nosotros**. Si la lectura dominante en nuestros propios posts es la otra, **el lector va a leer la otra**. Se cambia por la palabra de una sola lectura, aunque cueste un carácter: aquí `número → teléfono` costó **1 carácter** (60 → 62 con el ninja ajustado) y quitó la duda entera.

**⚠️ Y ojo con el reflejo de aclarar en vez de sustituir:** `marcar un número de teléfono` también quita la duda, pero mete 9 caracteres de relleno en la única línea donde no sobra ninguno (`§2.2c`). **Se cambia la palabra, no se le añade una nota al pie.**


**⭐ AMPLIADO AL CUERPO EL 2026-08-21, y hasta hoy esto estaba escrito solo para el GANCHO.** Iker preguntó si en la historia del primer jefe era mejor `un taller del barrio` o `una tienda del barrio`. **Gana `taller`, y el motivo es este mismo test aplicado tres líneas más abajo del gancho:** `tienda` hoy se lee antes como *tienda online* que como el local de la esquina, así que el lector pierde la imagen del negocio de barrio justo en la frase que sostiene la escena. `taller` no tiene versión digital.
- **La familia crece con `tienda`**, que se suma a `buzón`, `carpeta`, `archivo`, `ventana`, `nube`, `muro`, `perfil`, `agenda`, `carrito`, `libreta` y `tablón`.
- **Por qué vale también en el cuerpo, aunque `§2.3b` diga que la especificidad va ahí:** una cosa es **estrechar el público** (eso solo cuesta en el gancho) y otra **romper la imagen mental** (eso cuesta en cualquier línea). Son dos problemas distintos y solo el primero es exclusivo del gancho.
- **Y de propina, el objeto del cuerpo puede anclar al ICP sin nombrarlo**: un taller es una empresa pequeña, una tienda es comercio minorista. En el cuerpo esa precisión sale gratis.

**Mecanizado** como aviso de entrega en `validar-post.py` (`AVISO ENTREGA: el test de la creadora de videos`), que además canta la familia de palabras de doble lectura si alguna aparece en el gancho.

### ⛔⛔ 2.2e · BANCO DE CONCEPTOS ANTES DEL GANCHO: CINCO IDEAS DE FAMILIAS DISTINTAS, Y LA FRASE HECHA RECONVERTIDA SE PRUEBA PRIMERO (2026-11-17) — GLOBAL, todo pilar con gancho de autor
**El fallo que la abre:** una historia salió validada (96/96) con `Solo una pelea de ventas me sacó de investigar IA`. El concepto (`pelea`) era una palabra del material de quien firma y solo se entendía después de leer el post; el aviso de la creadora de vídeos salió y se dio por bueno. Se había escrito UN gancho y se había pulido contra el validador, sin abrir alternativas. Al pedirlas, la primera que salió fue `Colgué la tiza por la llamada más difícil de un comercial`: el `colgar las botas` del futbolista llevado a un profesor. Se entiende al instante, se rueda y deja la pregunta abierta. *(criterio del equipo, sin medir; se mide con el post del 17/11 contra sus historias)*
- **La regla:** antes de pulir ningún gancho se escriben **al menos 5 conceptos de familias distintas** y se elige uno. Las familias, por orden de prueba:
  1. **La frase hecha reconvertida:** una expresión que todo el mundo usa (`colgar las botas`, `tirar la toalla`, `cambiar de chaqueta`, `quemar las naves`) con el objeto cambiado por el del oficio o la escena real (`colgar la tiza`). Es la que más trabajo hace por carácter: el lector ya trae la imagen y la emoción puestas.
  2. **La metáfora física** de la escena (un objeto que se ve y una acción sobre él, `§2.2`, `§2.0a`).
  3. **El objeto concreto** de la escena real.
  4. **El absoluto** (`Nunca…`, `jamás`) o el refrán invertido.
  5. **La palabra del material de quien firma** (su frase, su metáfora). Va la última porque suele necesitar el contexto que el gancho no tiene.
- **⛔ La originalidad va en el envoltorio, nunca en el tema.** Cuando el post sale de una referencia outlier (un meme, un tema de historia que ya voló, el banco de preguntas hecho a partir de outliers), los cinco conceptos cuentan **el mismo tema y la misma psicología** de esa referencia; solo cambian la imagen, el verbo y la frase. Caso: el tema outlier era `lo que se dejó para empezar` (`salto al vacío` 3,1x; el propio de 2024, 23.124) y `colgar la tiza` lo dice entero; un concepto más ingenioso que contara otra cosa (la IA, el producto) habría tirado el motor que se fue a buscar. Lo que es viral es el tema; el concepto solo lo hace entrar mejor.
- **El que gana pasa cuatro pruebas:** (a) **cuenta el tema de la referencia** (la de arriba); (b) **se entiende sin el cuerpo**: tapado todo lo demás, un director de 55 años sabe de qué va aunque no sepa cómo acaba; si hay que leer el post para entender el gancho, se cae, por original que sea; (c) **se rueda** (`§2.2d`); (d) **deja UNA pregunta abierta** (`§2.0`). Entre dos que pasan, gana el que no se ha visto en el corpus.
- **⛔ Cambiar el gancho obliga a reescribir el cuerpo.** El cuerpo complementa al gancho: la palabra-hilo del concepto nuevo pasa por la escena, el pago, el ninja y el cierre (`post-workflow §4.6-HILO`), y la del concepto viejo sale entera. Caso del mismo día: el gancho pasó a la tiza y el cuerpo seguía hablando de `pelea` en tres líneas y en el cierre.
- **En la entrega:** los 5 conceptos con una línea de por qué gana el elegido, fuera del bloque. Los descartados no se pierden: sirven de alternativas si el jefe pide otro.
- **Mecanizado** como clave `conceptos` de `--criterio` en `validar-post.py`: pide al menos 5 ganchos separados por ` | ` y el motivo del elegido. No aplica a los peloteos (mapa, Las 10, despiece), cuyo gancho es estructura.

### 2.3 · Ancla de sector en la primera línea
> **🔄 Excepción de cuenta desde el 26/10 (Iker): el primer jefe.** Su gancho ancla a ventas o al ecosistema (inversores, fondos, fundadores, instituciones), sobre todo en los posts de evento y según el objetivo del post (ventas sigue valiendo, solo deja de ser obligatorio), y con la misma variedad que pide esta sección (`brand-voice §1b`). El segundo jefe y el tercer jefe siguen con el ancla de ventas.

Nuestro sector es **ventas B2B** (la IA es una herramienta que usamos, NO nuestra categoría). El hook debe leerse inequívocamente sobre VENDER. Ancla con la familia entera de señales de venta, **variando** (no reflex-type "ventas" cada vez):
- El **verbo** conjugado: vender / vendes / vendiendo / "cuando vendes…".
- El lado **dinero/resultado**: cerrar clientes, cerrar un deal, facturar, cuota, comisión.
- El lado **cliente**: cliente / clientes / cartera / "el cliente que se te escapó".
- La perspectiva **comprador**: comprar / "por qué te compran (o no)" / la decisión de compra.
- El **rol/mundo**: comercial, equipo comercial, director comercial, prospectar, reuniones, B2B.

Demasiado nicho para el hook (mándalo al CUERPO): "pipeline", "outbound", "cadencia", "reply rate", "touchpoints", "SDR/AE" como término, "cold email", "discovery", "GTM", "ICP", **"CRM"** y **"forecast"**. **Tampoco "B2B" en el hook**: describe bien a nuestro cliente pero estrecha el alcance. Dentro de VENTAS, cuanto más genérico el gancho, más lejos llega; la especificidad va en el cuerpo.
- **⭐ La regla vale para CUALQUIER palabra que encoja la audiencia, no solo la jerga de ventas (2026-07-22).** Ej: **"webinar" fuera del hook** (solo interesa al que ya va a webinars) → en el hook, el sinónimo más amplio y con más autoridad (**"conferencia"**); "webinar" baja al cuerpo. Antes de fijar el hook, pregúntate: ¿esta palabra la busca/entiende cualquiera, o solo un nicho? Si es de nicho, al cuerpo.

> **Esta lista es CANÓNICA para el hook y gana a cualquier otra.** `brand-voice §2` tenía una lista de "términos naturalizados" (SDR, AE, CRM, B2B, GTM, ICP, outbound…) que decía lo contrario: esa lista es **solo del cuerpo**. El desempate lo da el ICP de `aboutme`: el lector lleva vendiendo **desde antes de que existiera Salesforce**. **CRM y forecast entran en la lista negra el 2026-07-14**: en un hook de meme se coló "Tu CRM…" y el usuario lo tumbó con la razón exacta ("un viejo no va a saber lo que es un CRM"). Alternativas llanas: informe de ventas · parte de visitas · el Excel · la previsión.

> #### ⛔ 2.3-CRM · LA TRADUCCIÓN LLANA DE `CRM` ES **LA FICHA DEL CLIENTE**, NO EL PARTE (2026-08-26)
>
> **Iker, y es una pega buena:** *"no sé si es exactamente lo mismo o podríamos traducir CRM para que lo entienda cualquiera de otra manera, porque CRM es más bien como una herramienta de gestionar clientes, ¿no?"*.
>
> **Tiene razón y las cuatro alternativas de arriba estaban mal elegidas para este caso.** No son sinónimos, son cosas distintas, y usar la que no toca rompe el chiste sin que salte ningún check:
>
> | llano | qué es de verdad | cuándo se usa |
> |---|---|---|
> | **la ficha del cliente** · el fichero de clientes | **lo que sabes de CADA cliente**: con quién hablaste, qué te dijo, en qué punto está | ⭐ **es la traducción de `CRM`** |
> | el parte de visitas · el informe de ventas | lo que TÚ hiciste esta semana, para entregárselo al jefe | actividad, no cliente |
> | el Excel | el soporte, no el contenido | cuando el chiste va del formato |
> | la previsión | `forecast`, lo que crees que vas a cerrar | cuando el chiste va del número |
>
> **Y la ficha gana por tres sitios más, no solo por ser exacta:**
> 1. **`cliente` es ancla de ventas**, así que la traducción trae el ancla puesta (⚠️ ambigua, no fuerte: `§2.3` la comparte compras y logística, así que el gancho necesita además `ventas`, `vender` o `comercial`).
> 2. **Se puede rodar** (`§2.2d`): una ficha se ve, un CRM no. Un acrónimo nunca pasa el test de la creadora de vídeos.
> 3. **Un director comercial de 55 que no tiene CRM sí tiene fichas.** El concepto le existe aunque la herramienta no.
>
> **⚠️ Y `ficha` NO cae en `§2.2d-DOBLE`** pese a parecerlo: `fichar` (entrar a trabajar) y `la ficha` de un jugador son otros usos, pero `la ficha del cliente` cierra el sentido con el complemento. Si el gancho la deja sola, se le pone el complemento o se cambia.
>
> **⛔ Y el ámbito es TODO el texto, no solo el gancho.** El veto de `CRM` es de audiencia (`brand-voice §2b`), y ese vale igual en el cuerpo, en el spam ninja, en las respuestas a comentarios y **dentro de la imagen** (`images §0h-FILTROS`). Lo único que cambia es que en el cuerpo `CRM` sí está permitido por `brand-voice §2b` porque no tiene traducción llana… **y desde hoy sí la tiene, así que ahí también gana la ficha.**

> #### ⛔⛔ 2.3-CRM-BIS · LA TRADUCCION LLANA LA DECIDE LO QUE EL LECTOR TIENE, Y LA IMAGEN MANDA SOBRE EL DICCIONARIO (2026-08-27)
>
> > **Iker, y la pega es correcta:** *"realmente CRM es ficha del cliente o mas bien es el programa para gestionar clientes, la herramienta. Lo que tu veas, que vaya a entender la mayoria de la gente y que vaya a maximizar el alcance"*.
>
> **Tiene razon en lo literal: un CRM es el PROGRAMA, y la ficha es lo que hay DENTRO.** Y aun asi gana `la ficha del cliente`, por dos motivos que no son de diccionario:
>
> 1. **ALCANCE (`§2.3b`): se traduce por lo que el lector TIENE, no por lo que la palabra ES.** El director comercial de 55 **puede no tener programa; fichas tiene siempre**. `el programa de gestion de clientes` deja fuera a todo el que no lo usa y no gana nada a cambio, que es exactamente el test de `§2.3b`.
> 2. **COHERENCIA CON LA IMAGEN, y este es el que decide.** Si el rotulo de la foto ya dice `la ficha del cliente`, el texto **no puede llamarlo de otra manera**: son dos nombres para la misma cosa en el mismo post, y el lector paga el peaje de traducir. **Cuando la imagen ya esta montada, la imagen fija el vocabulario del texto**, no al reves (`§8` check 8b: concordancia con como el post llama a las cosas).
>
> **LA REGLA GENERAL, y vale para cualquier palabra vetada por audiencia** (`brand-voice §2b`): entre dos traducciones llanas correctas, gana **la que existe en la vida del lector aunque no tenga la herramienta**, y a igualdad, **la que ya este escrita en la foto**.

### ⛔⛔ 2.2b-NEGATIVO · SI EL ORIGINAL DICE `PROBLEMAS`, NOSOTROS DECIMOS `PROBLEMAS` (2026-08-27) — GLOBAL

> **Iker, corrigiendome un gancho donde yo habia cambiado `problemas` por `datos`:** *"siempre te recalco que hay que copiar y mejorar, pero no pasa nada en ciertos aspectos de ser descarado con la copia. Si la referencia dice problemas, pues eso tiene connotaciones mas negativas que ya sabemos que a la sociedad le encanta el sesgo de la negatividad"*.

**El vicio, y es mio: suavizar el sustantivo del original al adaptarlo.** El gancho de Pietro Acerbis dice `FIVE structural problems` y yo escribi `3 datos`. **`datos` es neutro y `problemas` es negativo**, y lo negativo es justo lo que frena el scroll — es el mismo motor que `outliers-database §3.1` mide como **Controversy (254 posts)**, el dominante del corpus.

**LA REGLA: el sustantivo CARGADO del original se calca tal cual.** Es `§4.4-ESENCIA` aplicada a la palabra, no solo al chiste: *"la esencia se copia PALABRA POR PALABRA"*. Si el original dice `problemas`, `agujeros`, `errores` o `mentiras`, esa palabra se queda; suavizarla a `datos`, `campos` o `puntos` es la misma familia de fallo que buscar el equivalente en vez de copiar.

**⛔ Y EL NUMERO SE CALCA TAMBIEN… HASTA DONDE EL PILAR PUEDA PAGARLO** (`§2.5b`, la cifra es una promesa cumplible):
- El original prometia **5** y los desarrollaba en 5 parrafos. **En un meme eso no cabe:** `post-workflow §4.4-CORTO` topa el cuerpo en **450 caracteres** (mediana 11.602 impresiones contra 3.760 de los de 451-700), y cinco problemas solo entran como lista numerada — que es justo lo que convierte un meme en un lead magnet, el segundo motivo del propio hardcode.
- **Se baja al impar mas alto que el pilar pueda ENSEÑAR entero**, que en meme es **3** (cabe en el bloque de tres con anafora y escalera, que es el ritmo nativo del pilar).
- **Bajar el numero NO es suavizar la palabra.** Se recorta lo que no cabe, nunca la carga negativa.

**⚠️ ANCLAR NO ES PONER "En ventas," DELANTE (2026-07-17).** Se convirtió en muletilla: 3 hooks seguidos empezando igual. **Y la muletilla la creó el propio validador**: la forma más barata de aprobar el check del ancla es pegar la palabra delante, y en cuanto sale verde se deja de pensar. Es el riesgo de todo check mecánico: optimizas para la comprobación, no para el lector.
- **Los datos:** solo **1 de nuestros 11 ganadores** empieza por "En ventas" (el 16.55x). Los otros 10 anclan por otro sitio. **Está en el validador.**
- **LOS ÁNGULOS PARA ANCLAR (rota, no repitas el del post anterior):**

| Ángulo | Validado |
|---|---|
| **El ROL** | *"Esta es la vida **del comercial**"* (8.46x) · *"tu comercial"* |
| **El OFICIO / la actividad** | *"El **cold calling** no ha muerto"* (16.47x) · *"el **cold outbound**"* (9.92x) |
| **El VERBO** | *"donde mejor **se vende** del mundo"* (7.87x) · *"Ninguna empresa **vende** más por suerte"* |
| **La ACCIÓN** | *"Hoy **desmonto perfiles**"* (8.53x) |
| **EMBEBIDO, no de prefijo** | *"Subir **en ventas** siempre pasa factura"* (13.54x) · *"tu informe **de ventas**"* |
| **El COMPRADOR** | ⭐ **SIN USAR.** Ninguno de los 11 ancla desde el lado del que compra: *"por qué te compran (o no)"*, *"lo que piensa el que firma"*. Hueco libre |

**⚠️ NO TODAS LAS PALABRAS DE VENTAS ANCLAN IGUAL (2026-07-16).** Hay dos clases y confundirlas es lo que produce el post huérfano:
- **ANCLA FUERTE (inequívoca, nadie más las dice así):** vender · vendes · venta · ventas · comercial · cuota · comisión · prospectar · deal · propuesta comercial.
- **ANCLA AMBIGUA (la comparte media empresa):** **pedido** (lo dicen logística, compras, almacén, producción) · **cartera** (finanzas) · **cliente**, **precio**, **facturar**, **exportar**, **cerrar** (cualquiera; compras también "cierra pedidos").
- **Caso real:** un meme abría con *"El pedido encoge cada vez que sube un piso"*. El validador lo dio por bueno (`ancla: "pedido"`) y el usuario preguntó: **"¿la palabra pedido ya se sabe que es de ventas?"**. No se sabe: ese hook lo puede publicar un jefe de logística tal cual. Se arregló a *"**En ventas**, el pedido encoge…"*.
- **Mira lo que hacen los ganadores: lo dicen EXPLÍCITO.** *"**En ventas**, cada año la caja de herramientas engorda pero el **comercial** cierra menos"* (16.62x) · *"Subir **en ventas** siempre pasa factura"* (13.61x). Ninguno lo deja a la imaginación.
- **El validador ya lo canta** (`⚠️ ancla solo AMBIGUA`) pero **no falla**, y a propósito: Navarra (7.72x, el molde gold) ancla en "exporta", que es ambigua, y voló. Ambigua no es prohibida: es **candidata a revisión humana**. Si el hook cuela en otra cuenta, mete "ventas" o "comercial".

**⭐ EL TEST DEL ANCLA (correr en TODO post, no solo en remixes): "¿esto solo puede publicarlo una cuenta de VENTAS?"**
Lee el post e imagina que lo sube una consultora, una agencia o una constructora. **Si cuela, está mal.** El peor error posible es que tu publicación la pudiera subir cualquier cuenta: entonces es un post huérfano y el algoritmo no sabe a quién dárselo. **El algoritmo ES la audiencia, no es suerte** — contenido de ventas, audiencia de ventas. El post tiene que leerse como algo que SOLO es posible en una cuenta de ventas, y eso se consigue con el vocabulario del oficio (vender, cerrar, cliente, comercial, venta, precio, cuota, facturar, exportar), no solo con un tema traducible. Caso real en `outliers-database §3.9c` Paso 7.

#### 🧭 2.3-PERSPECTIVAS · EL ANCLA DE VENTAS SE QUEDA; LO QUE ROTA ES LA PERSPECTIVA (2026-10-27) — TODOS LOS PILARES

**Por qué el ancla se queda (revisado el 27/10 con datos).** Ganchos sin peloteo de las tres cuentas desde el 01/05: con ancla de ventas, mediana de **4.218** impresiones (n=124); sin ella, **4.459** (n=20, casi todos de mayo y la mayoría hablan de ventas con otras palabras). **El ancla no recorta el alcance.** Los tres mayores éxitos la llevan (193.410, 180.344, 165.526) y los apuntes de los expertos de `LINKEDIN GROWTH` dicen lo mismo: nicho antes que viralidad, y las dos primeras líneas deciden a quién se le enseña el post. El hito sin ancla (San Francisco, 17.371) es carril de ecosistema del primer jefe, sin enlace, y no se repite en un post que tiene que convertir. **El segundo jefe y el tercer jefe siguen con ancla de ventas en el gancho; el primer jefe, la excepción de ecosistema de arriba.**

**El fallo era otro: anclábamos siempre desde el mismo sitio.** En octubre, 12 ganchos anclaban por el que vende y 16 por `ventas` dicho tal cual; **el cliente salió 1 vez (y era una repetición), la acción del día 1 y el marcador 0.** Las perspectivas, ganchos sin peloteo desde el 01/05 (`python scripts/auditar-anclas.py`, BD del 27/10; las familias se solapan y en las pequeñas mandan los memes):

| perspectiva | ejemplo | n | impresiones (mediana) | clics por 1.000 |
|---|---|---|---|---|
| **la acción del día** (llamar, reunión, visita, feria, propuesta) | `Llamada 79 y en recepción…` | 15 | **9.411** | **3,05** |
| **el que vende** (comercial, director comercial) | `Nunca le vi pedir una reunión al mejor comercial…` | 31 | 6.869 | 2,34 |
| **el cliente** (cliente, cartera) | `Tu informe de ventas resucita clientes muertos` | 14 | 5.151 | 1,68 |
| **vender / ventas** dicho tal cual | `Me flipan las charlas motivacionales de ventas` | 78 | 3.824 | 2,80 |
| **el marcador** (pedido, factura, cuota, comisión) | `En ventas, el pedido encoge…` | 5 | 37.532 | 2,26 |
| **exportar / mercado / país** | `…donde mejor se vende del mundo` | 2 | 48.862 | — |
| **el que compra** (el que firma, decide) | `…destapa al que firma la compra` | 6 | 983 | — (los 6, lead magnets de Claude: no juzga la perspectiva) |
| **el precio** (descuento, negociar) | `La venta con más descuento…` | 2 | 2.204 | 3,17 |
| **la empresa que vende** (fabricante, fábrica) | `Fui a ver una fábrica…` | 2 | 6.328 | 2,47 |
| **la competencia** (el cliente que compró a otro) | — | **0** | sin probar | — |

**En peloteo la perspectiva que manda es EXPORTAR:** con `exporta` en el gancho, mediana de **30.701** (n=26); sin ella, **7.789** (n=9). El caso: el mapa que cambió `exporta` por `una de las mayores fábricas de Europa` hizo 5.964 (0,56x). **`fábrica` sola no ancla a ventas**: es una palabra ambigua (arriba) y necesita en el mismo gancho algo que solo exista porque hay una venta (`exporta`, `clientes`, `pedido`).

**La regla, en cualquier pilar:**
1. **Igual que la foto: el post nuevo no repite la perspectiva del post ANTERIOR de esa cuenta**, sea del pilar que sea. Tiene que aportar al menos una perspectiva que el anterior no tenía (compartir una y sumar otra vale). Antes de escribir el gancho, `python scripts/auditar-anclas.py --cuenta X` saca las de los últimos ganchos. **Excepción: en peloteo, exportar es el ancla fija del pilar y no cuenta como repetición.** La palabra de ventas sigue siendo obligatoria; lo que cambia es desde dónde se mira.
2. **Primero las que rinden y llevamos semanas sin usar:** la acción del día, el marcador, el cliente y, en peloteo, exportar. `ventas` dicho tal cual es la más usada y la más floja en impresiones: no se prohíbe, pero no es la primera opción.
3. **Las que no se han probado se prueban de una en una** y se declaran: la competencia (el cliente que compró a otro), el precio, la empresa que vende (`fabricante`, primer caso el 27/10 en el tercer jefe) y la recomendación (el cliente que te recomienda).
4. **Se mide por el objetivo del post, no solo por el alcance** (`post-workflow §8.1b`): inscritos o altas por 1.000 en Leads, clics a `/solicitar-demo` y reuniones en Oportunidades. **Alcance sin conversión no gana.** Va como fila del registro de A/B del historial y se repasa cada lunes con el script.
5. **Mecanizado:** `validar-post.py` imprime en la entrega la perspectiva del gancho (`scripts/anclas_ventas.py`, la misma lista que usa el script) y **falla si no aporta ninguna perspectiva nueva respecto al último gancho de esa cuenta en la BD** (si no puede leer la BD, avisa). Con `--historico` no se mira.
6. **Un A/B se lee con 3-4 posts por brazo, misma cuenta y mismo pilar** (`post-workflow §9b`). Cada post suma un dato; la hora, la foto y el día van siempre distintos y se apuntan en la ficha para descontarlos al leer.

### 🔥🔥 2.3d · EL INTENSIFICADOR: CADA PILAR TIENE SU "Y POCO MÁS" (2026-08-21) — UNIVERSAL

> **El compañero de marketing:** *"para enfatizar, como hacemos en los ganchos de los peloteos de mapa regional, añadimos una cosa que da más rabia, diciendo cosas como y poco más. El objetivo de esta publicación es disparar ese bucle abierto y la emoción de la curiosidad al máximo"*. Y el recordatorio de por qué importa: **`§1` obliga a llevar UNO de los tres pilares al extremo, y ese extremo se dispara EN EL GANCHO**, no en el cuerpo. Un gancho tibio no lo arregla un cuerpo bueno.

**LO QUE FALTABA ESCRITO:** la frase-rabia del mapa (`y poco más`) no es una pieza del mapa, es **el intensificador de SU emoción**. Todo gancho lleva uno; lo que cambia es cuál, según qué pilar emocional dispare. Sin él, el gancho enuncia y no aprieta.

| pilar emocional | qué intensifica | la pieza | validado en |
|---|---|---|---|
| **RABIA / orgullo** (peloteo) | el desprecio ajeno, para que el local salte a defender | **el remate de menosprecio**: `y poco más`, `y para de contar`, `y a otra cosa` | Navarra 7.72x · Galicia 7.28x |
| **CURIOSIDAD** (historia, insight) | la distancia entre lo que había y lo que hay | **el superlativo de incredulidad**: `lo último que me esperaba`, `en la vida habría dicho`, `ni de broma` | historia del primer jefe 21/08 |
| **MIEDO** | lo cerca que está el problema | **el plazo o el ya**: `y ya ha empezado`, `y todavía no lo sabes` | pendiente de medir |
| **DESEO** | lo poco que cuesta llegar | **el contraste de esfuerzo**: `sin tocar una tecla`, `en una tarde` | pendiente de medir |

**CÓMO SE ELIGE, y es una pregunta, no una lista:** *¿qué emoción quiero al máximo?* → se coge SU intensificador. Meter el de otra emoción es la dilución nº1 de `§1` (tocar los tres pilares a la vez).

#### ⭐⭐ 2.3d-ENLACE · EL INTENSIFICADOR NO ES SOLO DEL GANCHO: DONDE MÁS RINDE ES VENDIENDO EL ENLACE (2026-08-27) — GLOBAL

> **Iker, sobre la 2ª línea del ninja del evento:** *"me faltaría añadir algún intensificador. En vez de «son 80 plazas», solo con añadir la palabra «solo»: «son solo 80 plazas». Y esto apúntalo en tu receta global: los intensificadores no son solo buenos para el gancho, son buenos también en general, sobre todo para vender enlaces y hacer el spam ninja"*.

**Toda esta sección estaba escrita como si el intensificador fuera una pieza del GANCHO.** No lo es: es una pieza de **cualquier frase que tenga que apretar**, y la que más aprieta después del gancho es **la línea que lleva el enlace**, que es la única del post que pide una acción.

**Por qué ahí rinde tanto y cuesta tan poco:** la línea del enlace tiene un tope de 55 caracteres (`§4.4b`) y **un intensificador son 4 o 5** (`solo`, `ya`, `nunca`, `ni uno`). Es la mejora con mejor relación coste-efecto de todo el post.

```
⛔ Son 80 plazas y se piden una a una:        (35)
🟡 Son solo 80 plazas y se piden una a una:   (39)
✅ Solo hay 80 plazas y se piden una a una:   (40)
```
**Cinco caracteres, y el aforo pasa de ser un dato a ser una barrera.**


**⭐ Y HAY ESCALERA DENTRO DEL PROPIO INTENSIFICADOR: `tan solo` aprieta más que `solo` (2026-08-27).** *"O mejor aún: «en esta sí lo hacemos y TAN SOLO hay 80 plazas». Esa palabra tan intensifica"*.

| peldaño | ejemplo | cuándo |
|---|---|---|
| nada | `hay 80 plazas` | ⛔ nunca en la línea del enlace |
| **medio** | `solo hay 80 plazas` | el default |
| **alto** | **`tan solo hay 80 plazas`** | cuando la línea 2 tenga los 4 caracteres de margen |

**Cuestan 4 caracteres y son los mejor invertidos del post** (`§2.2c` no aplica aquí: no es grasa, es lo que hace el trabajo). **El límite es el de siempre:** un intensificador por línea, nunca dos apilados (`§2.3d`).

**⭐ Y DÓNDE SE COLOCA EL INTENSIFICADOR LO DECIDE EL OÍDO, NO LA GRAMÁTICA (2026-08-27).** Las dos versiones con `solo` dicen exactamente lo mismo y él eligió la segunda: *"a nivel ya personal y de lengua castellana, en vez de «son solo 80 plazas» suena muchísimo mejor «solo hay 80 plazas»"*. **El intensificador manda más al principio de la frase que enganchado al verbo**, y en castellano hablado `solo hay` es la forma natural de anunciar escasez.
- **⚠️ Y esto se salta el veto de `§2.0a` a `hay` como verbo de relleno, a propósito.** Ese veto es **del GANCHO**, donde el verbo tiene que frenar el scroll. En el ninja el trabajo lo hace el `solo`, no el verbo, y ahí manda `brand-voice §3c`: **el castellano hablado gana a la escalera, a la anáfora y a la tijera.**

**⛔⛔ Y LA REGLA QUE VA PEGADA, PORQUE AQUÍ ES MUY FÁCIL PASARSE: EL INTENSIFICADOR DE AFORO DICE EL TOPE, NUNCA LO QUE QUEDA.**

> **Iker, en la misma frase, y es el matiz que salva el post:** *"o mejor aún, «quedan solo menos de 80»… no sé exactamente cómo vamos de aforo, creo que hay solo 20 y pico rellenadas, o sea que tampoco nos conviene desvelar públicamente que hay pocos asistentes"*.

| | qué comunica | veredicto |
|---|---|---|
| `Son solo 80 plazas` | **escasez de OFERTA**: la sala es pequeña a propósito | ✅ es el motor de `§4.4b` (Grace Gong, 11.6x y 14.4x) |
| `Quedan solo 20 plazas` | **escasez de DEMANDA**: no viene nadie | ⛔ nunca |

**Son la misma cifra leída al revés, y por eso se confunden.** El aforo dice *"cuesta entrar"*; lo que queda dice *"nadie ha entrado"*. **Y hay una segunda razón, más dura:** cuántas plazas quedan es **un dato vivo que no tenemos verificado**, así que escribirlo es inventarse una cifra (`CLAUDE.md`, lo que no se negocia).

**La regla, en una línea: se intensifica el TAMAÑO DE LA PUERTA, nunca la cola que hay delante.**

**🔄 LA EXCEPCIÓN, Y LA DECIDIÓ IKER (2026-09-16): `quedan N` SÍ vale cuando la sala está casi llena Y la cifra se ha leído ese mismo día.** Las dos razones de arriba se caen a la vez: con 65 de 80 dentro, lo que queda ya no dice *"nadie ha entrado"*, dice *"se acaba"*; y el dato vivo **sí se puede verificar**, en la API pública de Luma (`curl -s "https://api.lu.ma/url?url=<slug>"` → `data.ticket_info.spots_remaining`), aunque la página lo oculte. Iker lo metió en el correo de la mañana y en el ninja del despiece de Bizkaia: *"en esa sala solo quedan 20 puestos… para darle más FOMO"*.
- **Condición 1: la lectura es del día de publicar**, con hora, y va en la entrega. El 16/09 Iker escribió `quedan 20` de memoria; la API a las 13:28 decía **15** (65 registrados). **Se escribe la cifra de la API, no la recordada.**
- **Condición 2: la sala pasa del 75% llena.** Por debajo, vuelve la regla de arriba (`solo hay 80`).
- **Y la cifra caduca con el post:** para el siguiente, otra lectura. El validador avisa en cuanto ve `quedan N plazas/puestos`.
- **🔄 17/09: EL EVENTO CAMBIÓ DE SALA Y SUBIÓ EL AFORO.** Pasó al ARIMA Hotel (Miramón), *"para poder recibiros a todos"*, y Luma pasó de 15 plazas libres a **34** (lectura del 17/09, 09:51). **Con el aforo ampliado, `quedan N` vuelve a estar prohibido**: la cifra ya no dice "se acaba", dice "hay hueco". **La escasez se cuenta con el hecho, sin número:** `la primera sala se quedó corta` (demanda real, verificable en Luma). El equipo: *"con el matiz de debido a la afluencia… pero no lo hagas muy largo"*.

**🔄 22/09 · SIN EL TOTAL, `quedan N` SE LEE AL REVÉS (Iker, mapa de Álava).** *"decir 23 plazas a 2 días publicamente nos puede perjudicar, parece que lo tenemos vacío al no decir el total"*. El lector no sabe que la sala es de 100: `quedan 23` puede leerse como mucho hueco. **Si el total no cabe en la línea, se quita la cifra y se dice la escasez sin número: `ya quedan las últimas plazas`** (cierto con la sala al 77%). La cifra sola solo vale cuando es pequeña de por sí (15, que ya suena a poco) o va con su total.

**🧠 CÓMO SE ESCRIBE LA LÍNEA 2 CON `quedan N` (2026-09-16, despiece de Bizkaia).** Propuso cuatro cosas y cada una tiene su respuesta:

| propuesta | veredicto | por qué |
|---|---|---|
| `puestos` → **`plazas`** | ✅ | `plazas` es la palabra de un evento; `puestos` suena a trabajo o a mercadillo |
| `quedan menos de 15` | ⛔ con 15 libres | es falso ese día. `menos de N` solo si la API da menos de N. Y no hace falta blindarlo contra el reparto: si se llena más, la cifra queda corta a nuestro favor |
| `elegidos a mano` junto a `quedan` | ⛔ quitarlo | **son dos escaseces que se pisan**: la cola (*corre, que se acaban*) y el filtro (*solo entra quien elegimos*). Si hay filtro, correr no sirve; si hay cola, elegir suena a enchufe. Con `quedan N`, se queda la cola sola |
| `Corre:` / `date prisa` | ⛔ | el imperativo de urgencia es la voz del anuncio, y el post que suena a promo trae clics de curiosidad (`§4.4b-EVENTO-EXPLICITO`: 37 clics, 0 asistentes). Nuestros ninjas nunca ordenan (`§4.4b-EMAIL`). La urgencia ya la hace `solo quedan`; la orden encima es presión, y un director comercial de 55 la reconoce y se resiste. Y `15 plazas. Corre:` son dos frases en una línea |
| quitar `sala` de la 2 por repetida | ✅ **corregido por Iker el mismo día** | yo la mantuve por `§4.4b-ANTECEDENTE` y era la salida mala: la ambigüedad se quita **cambiando el sujeto**, no repitiendo el sustantivo. `Nosotros sí` no tiene antecedente que dudar, contrapone persona a objeto (`una pieza no` / `nosotros sí`) y el `sí` recupera el verbo entero. **Si el usuario dice que algo le sobra, se busca la forma sin ello; la regla del antecedente prohíbe la duda, no obliga a repetir** |

**Línea final: `Nosotros sí, pero ya solo quedan 15 plazas:`** — el `ya` dice que se están llenando (prueba social sin dar la cifra de inscritos) y el `pero` pone la pérdida. **Lo que faltaba de verdad era el `sí`** (`§4.4b-EXCEPCIÓN`): `Solo quedan 15 puestos en esa sala` informaba; `En esa sala sí, pero solo quedan 15 plazas` da la vuelta a la norma y el `pero` convierte la cifra en **lo que puedes perder** (aversión a la pérdida), que empuja más que la orden y sin sonar a anuncio. **Mecanizado:** aviso `la linea del enlace no ORDENA ni parte en dos frases`.

**⚠️ Y EL INTENSIFICADOR CUESTA CARACTERES, así que compite con `§2.2c` (a igualdad de sentido gana el corto).** Iker lo dijo él mismo mientras lo pedía: *"esto contradice lo que te he dicho, siempre hay que intentar corto y bueno"*. **No se contradice si el intensificador CAMBIA la emoción, que es justo lo que `§2.2c` protege**: ahí la tijera quita lo redundante, no lo que hace el trabajo. El caso del 21/08: el gancho pasó de 62 a 78 caracteres, +16, y lo que compran esos 16 es el superlativo. **La prueba es la de siempre: quítalo y mira si el gancho sigue apretando igual.** Si sigue igual, sobraba.

**⛔ Y NO SE APILAN DOS.** Un superlativo y un remate de menosprecio en la misma frase se anulan, exactamente igual que tres verbos punchy (`§2.9`). Uno, y que caiga solo.

#### ⛔⛔ 2.3d-FUTURO · EN UN GANCHO DE PROMESA, EL INTENSIFICADOR NO PUEDE DAR EL HECHO POR CUMPLIDO (2026-08-21)

**El fallo, y lo canta el oído antes que la gramática:** puse *"lo último que me esperaba **era reescribir** el mundo de las ventas"*. El equipo: *"estás diciendo que ya lo has hecho cuando no es verdad"*. **Y tenía razón: `era reescribir` es un atributo cerrado, cuenta un hecho consumado.** El gancho de promesa (`§2.0`, cargado en el futuro) vive de que **algo está a punto de pasar**; si el verbo lo da por hecho, se cae el bucle entero y encima afirmamos algo que todavía no ha ocurrido, que es la línea que no cruzamos.

**LA MECÁNICA, y es lo único que hay que recordar: el superlativo mira ATRÁS, el claim mira ADELANTE.** Los dos tiempos conviven en la misma frase y cada uno hace su trabajo:

```
❌ Con 13 años, lo último que me esperaba ERA REESCRIBIR el mundo de las ventas
   (superlativo en pasado + claim en pasado = ya pasó, no hay nada que esperar)

✅ Con 13 años ni de broma ME IMAGINABA las reglas que VAMOS A REESCRIBIR en ventas
   (superlativo en imperfecto + claim en futuro = sigue pendiente, y por eso pica)
```

**Y el verbo recupera su objeto directo** (`brand-voice §3c`): `las reglas que vamos a reescribir` en vez de `reescribir en ventas`, que dejaba al oído esperando el complemento. **De regalo, el objeto se convierte en un segundo bucle**: el lector quiere saber QUÉ reglas.

**⛔ Y LA COMA DEL CIRCUNSTANCIAL ANTEPUESTO, FUERA.** *"La coma esa después de trece años parece inteligencia artificial"* (Iker). `Con 13 años, lo último…` es correctísima en español y justo por eso delata: **en el habla no se hace esa pausa**, y es la misma familia que la coma del vocativo de `brand-voice §3b`. Se quita, y si la frase pide respirar ahí, se reordena. Es un ctrl+F más antes de entregar: **coma detrás de un arranque de tiempo o de lugar (`Con 13 años,`, `En ventas,`, `Aquel verano,`) → fuera.**

### 2.4 · Claim universal dentro del sector
El claim (el shock, la tensión, el reframe) debe aterrizar para CUALQUIERA cerca del B2B comercial: SDRs, AEs, sales managers, RevOps, founders B2B. Test: ¿un sales manager pararía el scroll con esto? ¿un founder B2B? Si solo lo pilla el SDR ultra-técnico, es un hook del 1% — amplía.

### 2.5 · Densidad de números en el hook
**Como mucho UN dato numérico** en el hook. Cero o uno es el punto dulce; dos o más cifras en la primera línea es NO. (Verificado en los top hooks: 50% cero números, 50% exactamente uno, 0% dos o más.) Los números se acumulan en el CUERPO.
- **⭐ Un PORCENTAJE suelto de gancho («el 99% de…», «el 80% de…») suena a FAKE / clickbait (2026-07-22).** No es solo densidad: una cifra-titular sin más se lee a anuncio. **Prefiere SIEMPRE un CONCEPTO original / metáfora que frene el scroll** (como el «desierto» del mapa), y si hay dato, que sea concreto y en el cuerpo. Ej: en vez de *"El 99% de las empresas te regala LinkedIn"* → *"LinkedIn no es una lotería. Es un laboratorio"* (concepto: suerte vs medir/mejorar). El gancho se gana con una imagen mental, no con una estadística.

### 2.6 · Transición hook → cuerpo
La(s) línea(s) justo después del hook son make-or-break: el lector acaba de darle a "ver más" y el loop necesita descarga parcial YA.
- **Nunca** abras el cuerpo con preámbulos de credencial/autoridad: "Llevamos meses…", "Después de X años…", "Tras analizar…", "He hablado con N equipos…".
- **Nunca** con anunciadores-explicadores: "La realidad es que…", "Lo cierto es que…", "Déjame explicarte…", "Te cuento…".
- El cuerpo **dispara en la línea 2**: descarga parcial del loop (5-12 palabras), un dato duro, una escena/diálogo, o una lista. Nunca un windup. La autoridad se prueba con el contenido, nunca se anuncia.

### 2.7 · Arquetipos de hook que más outliers producen
Ruptura de patrón · Rompe creencias · Dato impactante · Intriga (curiosity gap) · Confesión personal · Opinión polémica (hot take) · Promesa de lista · Llamada directa · How-to. (Etiquetas de la herramienta; los ratios reales por arquetipo están en `outliers-database`.)

### 2.8 · Openers/closers quemados (nunca literales)
"Nadie te dice esto, pero…" · "Lo que nadie te cuenta…" · "Me ha costado X años aprender que…" · "Este es el error más grande que…" · "El problema eres tú" · "Y nadie te lo dice" apilado al final · "Si has llegado hasta aquí, déjame un comentario" · "Spoiler:" / "Plot twist:" como cierre. Si la idea tira hacia ahí, parafrasea o cambia de ángulo.

### 2.9 · Techo de intensidad del verbo

**⭐ UNO, Y QUE CAIGA SOLO (2026-07-17).** El punchy funciona por CONTRASTE: si los tres verbos del gancho son punchy, no lo es ninguno. **Un verbo con techo, y el resto neutros para que ese se oiga**, preferiblemente el último.
- ⛔ *"Un comprador **aterriza** en tu web, no **pilla** qué vendes y **se pira**"* → tres apilados, se anulan y suena a caricatura.
- ✅ *"Un comprador **entra** en tu web, no **entiende** qué vendes en 5 segundos y **se pira**"* → dos neutros que preparan la caída, y el punchy solo al final.
- ⛔ Y el fallo contrario, más común: **ninguno**. *"entra… tarda… se larga"* no tiene ni un verbo flojo de los vetados, y aun así no tiene punchy: "entra" y "tarda" son NEUTROS. Pasar el check de verbo flojo NO es tener punchy.
- **Sube el punchy con la voz de la cuenta** (`brand-voice §1b`): "se pira" es de Iker (el 2º jefe, el más cercano). Para el primer jefe (1er jefe, sobrio) sería demasiado.

**⚠️ POR QUÉ ESTO NO ESTÁ EN `validar-post.py` y no es un olvido.** El script tiene `VERBO_FLOJO`, que es un check NEGATIVO: veta una lista de verbos flojos. Un check POSITIVO ("el gancho DEBE contener un verbo punchy") necesitaría una lista cerrada de verbos punchy, y eso rompe de dos maneras a la vez: tumbaría ganchos buenos con un verbo que no esté en la lista, y sobre todo **la forma más barata de aprobarlo sería pegar siempre un verbo de la lista** — que es EXACTAMENTE como este script se fabricó la muletilla de "En ventas," (ver `MULETILLA_ANCLA`). Vetar palabras tiene infinitas salidas; exigirlas tiene una. **Esto es criterio y se comprueba en el pase de §8, mirando el gancho y preguntándose cuál es el verbo que frena el scroll. Si no lo encuentras, no lo hay.**
**⭐ Regla UNIVERSAL: aplica a TODO hook, de TODOS los pilares y TODAS las recetas.** No es del meme ni del lead magnet: es de cualquier post. Está en el pase de validación (§8, check 1) porque es lo que más se escapa.

#### 🪜🪜 2.9-ESCALERA · LA ESCALERA DEL VERBO SE ESCRIBE EN CADA ENTREGA, TAMBIÉN EN UN BORRADOR HEREDADO (2026-10-28) — GLOBAL, TODO GANCHO *(criterio de proceso, no se mide)*

**El fallo:** una historia del primer jefe pasó diez validaciones seguidas en verde con el gancho `Un director comercial nos puso precio a abrir un país nuevo y no era en euros`. Tenía bucle, ancla y emoji, y ni una palabra que parase el scroll: `poner precio` es neutro. Salió así por tres motivos que se suman:
1. **El validador no puede verlo y la entrega no lo preguntaba.** `VERBO_FLOJO` veta verbos flojos; `puso` no está en la lista, así que pasaba. Este mismo apartado ya decía que el punch es criterio, pero ninguna de las preguntas de `--criterio` lo pedía, y lo que no se pregunta por escrito no se mira.
2. **El borrador llegó heredado y "validado".** El encargo era dejarlo final, no reescribirlo, y el verde se tomó como calidad del gancho. Cada retoque posterior se validó con `--antes`, que compara contra la versión anterior: si la anterior ya era tibia, el retoque la hereda tibia.
3. **Se leyeron las secciones del pilar y del ninja, no esta.** El gancho se dio por bueno sin pasar por `§2.9`.

**La regla:** en toda entrega, también en un retoque o en un borrador que viene de otro chat, se escribe la **escalera del verbo del gancho con su objeto**, en tres peldaños: el neutro, el elegido y el que se pasa. El modelo es `criticar → desmontar → despellejar`: `desmontar` para el scroll y conserva lo que significa `criticar`; `despellejar` es más punchy, pero se pasa a gore, pierde el sentido y no cabe en una cuenta de fundador. En el gancho del primer jefe: `poner precio` (neutro) → `hipotecar` (finanzas, sobrio, mantiene la idea de pagar con años, sin víctima) → `desangrar` (drama y víctima). Si la escalera no tiene un peldaño mejor que el que hay, se dice; si el verbo no se puede subir sin perder la precisión, el punch lo cargan los intensificadores (`§2.9-SIN-VERBO`).
- **Como en los conceptos del mapa:** las palabras con fuerza (lo que se llama power words o lenguaje punchy) existen para parar el scroll, y rotan igual que los conceptos. La escalera se recorre cada vez; no se copia la palabra del post anterior.
- **⛔ PUNCH = SE VE Y SUENA NATURAL, EN ESPAÑOL DE ESPAÑA (28/10).** Tres pruebas, y el peldaño elegido tiene que pasar las tres: *(criterio de idioma, sin medir)*
  1. **Se entiende a la primera** y se dice así en la calle en España. `hipotecar` era más fuerte que `cobrar`, pero conjugado (`le hipoteca`) tropieza al leerlo: se descarta aunque pegue más. Nada de calcos del inglés ni de giros de otro país.
  2. **Pinta una imagen.** Lo que más paró el scroll desde abril es un concepto que se ve, no un verbo fuerte a secas: `las llaves de mi LinkedIn`, `enterrado en vida`, `resucita clientes muertos`, `la caja de herramientas engorda`, `cuesta pelo`, `se cobra en otro sitio`, `un psicólogo en tus mensajes`, `sopa con tenedor`. `Cobrar` sonaba bien, pero no se ve; `el peaje que paga en cada país nuevo` sí (la barrera al cruzar a otro país).
  3. **No se pasa** (`§2.9-OBJETO`): ni víctima, ni gore, ni delito, ni registro de otro sitio (`§2.9-TECHOS`).
- **Medido el 28/10 (BD, ganchos de las 3 cuentas desde abril, sin peloteo):** los de más alcance llevan todos un concepto que se ve (memes de 130.000 a 226.000 impresiones). En historia, los ganchos con imagen (`me plantó el portátil delante`, `saltándome medio barrio`, `sonar tanto el teléfono`, `su Excel antes que una sola máquina`) rondan las 9.000 de mediana y los literales (`nos confesó por qué…`, `lo que más vamos a valorar… no es técnico`) las 7.000. n≈22 y mezclado con cuenta y caso real: dirección, no ley. Desde finales de septiembre, con las historias de caso real para convertir, el concepto visual se fue perdiendo en el gancho: **el caso real va en el cuerpo, y el gancho sigue necesitando su imagen.**
- **Mecanizado (28/10):** clave `punch` en `--criterio` de `validar-post.py`. Sin respuesta, o sin los tres peldaños escritos con `→` o `->`, sale `ENTREGABLE: NO` aunque el marcador esté en verde.

#### 🎯🎯 2.9-OBJETO · EL TECHO NO LO TIENE EL VERBO SOLO, LO TIENE EL PAR VERBO + OBJETO (2026-08-18)

> **Iker, y es el nivel de análisis que me faltaba:** *"el verbo matar es demasiado extremo si no le damos contexto, pero en el caso de Claude acaba de matar no se pasa de extremo, entonces sí que lo podemos usar. Ese nivel de análisis tienes que llegar tú también"*.

**Aquí había una lista de verbos validados y otra de verbos pasados de rosca, como si el techo fuera una propiedad del verbo. No lo es.** Nuestro mejor post de la historia (632 comentarios) abre con **`matar`**, que en abstracto es el verbo más extremo que existe. **Lo que lo hace aceptable es el OBJETO:** mata `el cold outbound`, que es una práctica. Ese mismo verbo sobre una persona o sobre una empresa sería impublicable.

**EL TEST, en dos preguntas, y se corre sobre la frase entera, nunca sobre el verbo suelto:**
1. **¿Quién recibe la acción?** Una **práctica, un método o una cosa mía** → el verbo fuerte es hipérbole y se lee como energía. Una **persona, un colectivo o una empresa** → es agresión y cae por `brand-voice` (no criticamos a nadie).
2. **¿Hay víctima?** Si al terminar la frase alguien ha salido perdiendo, el verbo se pasó. Si el que "pierde" soy yo y encima acabo ganando, no hay víctima y el verbo aguanta.

| verbo | objeto | veredicto |
|---|---|---|
| matar | `el cold outbound` (práctica) | ✅ **632 comentarios**, nuestro nº1 |
| matar | una persona o una empresa | ⛔ impublicable |
| destripar | `perfiles` (de gente real) | ⛔ 0.21x · el objeto son personas |
| desmontar | `perfiles` | ✅ 8.66x · mismo objeto, verbo un peldaño abajo |
| **robar** | `me robó las riendas` (mías, y salgo ganando) | ✅ sin víctima, es hipérbole |
| robar | `le robé el cliente a X` | ⛔ hay perjudicado con nombre |

**⚠️ Y LA TENSIÓN QUE HAY QUE DECIR EN VOZ ALTA, no taparla:** `robar` pertenece a la **familia 3 de riesgo de `brand-voice §2c`** (delito), donde está escrito *"en el gancho, cero familias de riesgo"*. Esa regla nació de `destapa` y `firma`, que suenan a caso judicial y a papel legal, **en tercera persona y sin dueño**. `me robó las riendas` es reflexivo, el objeto es mío y el remate es que vendí más: no hay delito que clasificar. **Se usa, sabiendo que es la excepción y por qué.** Si un post con este verbo sale capado, se anota aquí y se revierte.

**El corolario de método:** cuando dudes de si un verbo se pasa, **no lo compares con la lista. Léelo con su objeto y busca la víctima.** Si no la hay, el techo está más arriba de lo que parece.

##### ⛔ 2.9-REVOLUCIONAR · EL VERBO QUE PARECE DE DIRECTIVO Y NO LO ES (medido el 2026-08-21)

**Iker lo pidió dos veces para el gancho del primer jefe** — *"¿estás seguro de que revolucionar no podemos poner?"* —, y la respuesta no es de estilo, es de corpus. Medido sobre los **124 posts con `revolucion*`** de la base:

| dónde va | ejemplos | cómo rinde |
|---|---|---|
| **En NUESTRAS cuentas** | 3 posts, los tres de 2024 y los tres con la palabra en el CUERPO | **0.68x · 0.53x · 0.45x**. Ni uno llega a 1x |
| **En el GANCHO, de cuentas de noticias de IA** | Henry Jiménez, Kike Sanchis | de **0.32x a 1.55x** |
| **En el gancho, dicho de un TERCERO** | *"El gigante eléctrico chino BYD ha presentado una tecnología revolucionaria"* | **27.20x** |

**LO QUE DICE EL DATO, y es más útil que la palabra:** no hay **ni un solo caso** en el corpus en el que alguien anuncie que **ÉL** va a revolucionar algo y funcione. Cuando funciona, **la revolución es de otro y nosotros la contamos**. Encaja exacto con lo que ya está escrito en el bloque del evento (*hablar de un tercero rinde más que hablar de uno mismo*: el post de los clientes en el escenario hizo 4.140 y el de nuestro premio, menos).

**Y la razón de fondo, para reconocer la familia entera:** `revolucionar` es un verbo **gastado en LinkedIn**. El verbo del gancho tiene un trabajo, frenar el scroll (`§2.9`), y una palabra que el lector ve diez veces al día no frena nada — la salta. Misma familia: `transformar`, `disruptir`, `redefinir`, `cambiar las reglas del juego`, `llevar al siguiente nivel`.

**El recambio se busca por la escalera de siempre**, con el objeto puesto (`§2.9-OBJETO`). Para el gancho del primer jefe la escalera fue `mover` → `reescribir` → `romper` → `reventar`, **y ganó `reescribir`**, que es el que yo había dado por poco punchy. Por qué, en el punto de abajo.

##### ⛔⛔ 2.9-ABSTRACTO · `ROMPER` Y `REVENTAR` PIDEN UN OBJETO QUE SE VEA. SOBRE UN ABSTRACTO SUENAN A FANFARRONADA (2026-08-21)

**Iker, y va contra mi recomendación:** *"romper no me gusta y no encaja con su tono. De hecho, aunque sea más punchy, tampoco me encajaría ni con el segundo jefe. Hasta mover me gusta más, aunque mover es flojo, y reescribir yo creo que sí que era mejor"*.

**Y esto NO tumba la familia punchy de `§2.9`, que está medida. La afina, y el eje es el OBJETO:**

| verbo | objeto | veredicto |
|---|---|---|
| tirar | `las llaves de mi LinkedIn` (objeto que se ve) | ✅ 4.52x |
| desmontar | `perfiles` (cosas concretas, una por una) | ✅ 8.52x |
| enterrar | `el cold calling` (una práctica con nombre propio del oficio) | ✅ 16.45x |
| matar | `el cold outbound` (idem) | ✅ 632 comentarios |
| **romper** | **`un mercado`, `en ventas`** (abstracto y enorme) | ⛔ **suena a fanfarronada** |

**La diferencia no es la intensidad, es el TAMAÑO del objeto.** `enterrar el cold calling` señala una práctica concreta que el lector reconoce y puede discutir. `romper el mercado` no señala nada: es una frase que cualquiera puede decir sin comprometerse, y por eso se lee como bravata en vez de como golpe. **Y en un gancho de PROMESA el riesgo se dobla**, porque ahí el verbo habla de lo que vamos a hacer NOSOTROS, no de lo que le pasa al sector.

**LA REGLA:** cuando el objeto del verbo sea un abstracto grande (el mercado, el sector, la industria, las ventas, la forma de vender), **baja un peldaño de la escalera y coge el verbo que describe QUÉ cambia, no cuánto**. `reescribir` dice que las reglas van a quedar de otra manera; `romper` solo dice que va a haber ruido.

**Y el corolario que más me cuesta:** ⚠️ **el techo de registro de la casa está por debajo de `romper` incluso en la cuenta de IKER**, que es la más cercana de las cinco. `reventar` y compañía siguen valiendo **con objeto concreto**; sobre un abstracto, no los quiere en ninguna cuenta. **`punchy` no es un valor absoluto: se mide contra el objeto que lleva al lado** (`§2.9-OBJETO`, y esto es su segunda mitad).

#### ⚡ 2.9-SIN-VERBO · CUANDO EL VERBO NO SE PUEDE SUBIR, EL PUNCH LO CARGAN LOS INTENSIFICADORES (2026-08-26)

> **Iker, sobre el gancho de la historia del 26/08, y lo dice él antes que yo:** *"me falta un verbo más punchy que marcar, pero creo que si encontramos alguno va a perder la esencia y no se va a entender que nos referimos a marcar un número de teléfono. Aunque no tengamos verbo punchy, sí que estamos maximizando esa curiosidad con `nunca` y `el mejor`, son como potenciadores"*.

**El hueco que tapa:** `§2.9` dice que el verbo del gancho tiene que frenar el scroll, y **no decía qué hacer cuando el verbo es INSUSTITUIBLE**. Hay acciones que solo tienen una palabra exacta —`marcar` un número, `firmar` un pedido, `descolgar` el teléfono— y **cualquier sinónimo más fuerte rompe la comprensión**, que es un precio mucho peor que un verbo tibio. Es la misma lógica de `§2.9-ABSTRACTO`: el punch no es un valor absoluto.

**LA REGLA: si el verbo no se puede subir sin perder la precisión, se deja neutro y el punch se traslada a los INTENSIFICADORES** (`§2.3d`), que son los que aprietan la emoción:
- **La negación absoluta**: `nunca`, `jamás`, `en la vida`, `ni una vez`.
- **El superlativo**: `el mejor`, `el único`, `el peor`, `lo último que me esperaba`.

**El caso, y son dos potenciadores en 60 caracteres:** `Nunca le vi marcar un número al mejor comercial de Euskadi`. El verbo (`marcar`) es neutro a propósito; el freno lo ponen `Nunca` y `el mejor`.

**⛔ Y no es una barra libre para dejar de iterar el verbo.** El orden no cambia: **primero se sube la escalera del verbo** (`§2.9`), y solo cuando el peldaño de arriba te cuesta la comprensión o el registro (`§2.9-TECHOS`), se baja y se compensa con el intensificador. **Un gancho sin verbo punchy Y sin intensificador es un gancho tibio**, no una excepción.

#### ⛔ 2.9-TECHOS · LA ESCALERA TIENE DOS TECHOS, NO UNO: EL DE INTENSIDAD Y EL DE REGISTRO (2026-08-17)

**Aquí solo estaba escrito el primero** (`desmontar` → `destripar` se pasa por gore) y por eso el segundo se cuela: **un verbo puede tener la intensidad perfecta y aun así estar fuera porque pertenece a otra generación.**

| techo | qué lo rompe | ejemplo |
|---|---|---|
| **1 · Intensidad** | te pasas a gore o a caricatura | `desmontar` ✅ → `destripar` ⛔ (8.52x contra 0.21x) |
| **2 · Registro** | ⭐ **el verbo es slang teen** y nuestro lector tiene 45-60 | `saltarse` ✅ → `sudar de` ⛔ |

**El caso (2026-08-17, historia de Iker).** Iterando el gancho salió la escalera `ignorando` → `esquivando` → `saltándome` → `sudando de`. **`sudar de` es efectivamente más punchy que `saltarse`, y aun así pierde**, por tres motivos que conviene tener separados:
1. **Registro.** Es jerga de adolescente y choca con el guardarraíl de `brand-voice §3` (*"NO pasan: random, cringe, POV, modo bestia"*). Iker, y es el criterio: *"ya hemos comprobado que nuestra audiencia prefiere un poco más de seriedad"*.
2. **Ambigüedad.** `sudar` tiene lectura literal, así que cae en `§2.2d-DOBLE` — la cámara no sabe si grabar a alguien pasando de largo o a alguien sudando.
3. **No se rueda.** `ignorar` y `sudar de` **no tienen plano** (`§2.2d`); `esquivar` sí, pero es el plano equivocado (esquivar es huir, y aquí el sujeto no huía, descartaba). **De los cuatro, solo `saltarse` es a la vez físico, punchy y semánticamente exacto.**

**La lección de método, que es lo que se repite:** cuando dudes entre dos verbos, **no preguntes cuál pega más. Pregunta cuál se puede grabar y cuál diría el lector.** El punch es el criterio de desempate, no el primero.

### ✂️ 2.9c · LAS PREPOSICIONES DEL GANCHO TAMBIÉN SE TACHAN (2026-08-17)

**Corolario de `§2.2c` que merece nombre propio, porque la palabra que sobra casi nunca es un sustantivo: es una preposición o un artículo.** Son invisibles al releer y son las que meten micro-pausas en la frase que más rápido se lee de todo el post.

**El caso:** entregué *"saltándome **a** medio barrio"* y lo cazó el equipo: *"la duda es esa preposición de a, que no sé si la veo bien"*. Tenía razón. **Gramaticalmente la `a` es defendible** (`saltarse a alguien`, con `medio barrio` leído como colectivo de personas), **pero no aporta nada y frena**: `medio barrio` funciona igual como lugar y la frase corre. Fuera.

**Y la otra tijera del mismo día:** `la mitad de los` → **`medio`**. Significan exactamente lo mismo y una ocupa 11 caracteres menos. `Mi primera venta la cerré saltándome medio barrio` (51 car) contra la primera versión (73). **22 caracteres, cero ideas perdidas, tres rondas de tijera.**

**Los sospechosos, por orden:** la `a` de complemento · `de los` / `de las` donde cabe `medio` o `medio-` · `que` de relativo evitable · `en el / en la` de sitio que el cuerpo ya da · `un poco`, `ya`, `incluso`, `realmente`.

**⛔ NO REPITAS EL MISMO VERBO en el hook (2026-07-23).** *"Te venden que vender es mandar la oferta"* — `venden` + `vender` pegados, queda fatal y mata el punch igual que un verbo flojo. Léelo en alto antes de entregar: si un verbo (o su raíz) se repite, otra pasada. Arreglado: *"Te pintan la venta como una línea recta"*.

**⭐ CALCAR Y MEJORAR ES UNIVERSAL, no solo del meme (2026-07-23).** **Y con ello viajan las tres reglas del remix, que estan escritas en el runbook del meme solo porque el primer caso fue un meme:** la esencia se saca de lo OBSERVABLE y nunca de mi teoria (`post-workflow §4.4-ESENCIA`), al espanol del sector ventas se le ACREDITA con @ (`§4.4-CREDITO`), y un ganador propio se DOBLA lo antes posible repitiendo el esqueleto y rotando solo el intensificador (`§4.4-DOBLE`). **Aplican al pilar que sea.** Siempre que se remixa una referencia —meme, lead magnet, remix de mapa, lo que sea— el mínimo es IGUALAR el original y el objetivo es SUPERARLO: verbo más punchy, formato más limpio, mejor ángulo. Copiar tal cual es el SUELO, no la meta. Iker lo dijo para el meme el 22/07 y al día siguiente no lo apliqué en otro hook: **un aprendizaje basado en datos no es del pilar donde se dijo, es de TODOS** — igual que el formateado (`§3`). Apúntalos siempre en global/receta/validador aunque no te lo pidan.
**El verbo del gancho tiene un trabajo: frenar el scroll.** Si solo describe, no vale. Delatores de verbo flojo: `se cae`, `hay`, `es`, `tiene`, `pasa`, `ocurre`, `se pierde`, `no funciona`. Sube un peldaño hasta el punto dulce.
**La familia punchy validada** (roba de aquí, pero no repitas el que usó esa cuenta en sus 3 últimas publicaciones de ese pilar, `§2.0b-VENTANA`): **quemar · reventar · enterrar · tirar · desmontar · arrancar · comerse · fundir · machacar**. Se pasan de rosca: destripar, descuartizar.
**Delatores de gerundio que DESCRIBEN** (el fallo real, 2026-07-15): `colgando`, `volviendo a`, `intentando`, `trabajando`, `haciendo`, `dando vueltas`. Caso: *"Alguien lleva un año **colgando** el teléfono **y volviendo a marcar**"* → cuenta lo que hace, no frena a nadie. Arreglado a *"Alguien lleva un año **comiéndose** noes para **arrancar** un sí"*: dos verbos punchy, la herida y el premio. Ya están en el validador.
> ⚠️ **Lo que el script NO puede ver:** la lista negra caza el verbo flojo conocido, pero **no sabe si un verbo nuevo tiene punch**. Eso es criterio y vive en §8. Si el gancho pasa el validador, aún tienes que leerlo y preguntarte si ese verbo para el scroll.

La regla de verbo punchy empuja hacia arriba (criticar → desmontar → destrozar/destripar). Hay TECHO: sube por impacto pero **para en el verbo que encaja con la promesa sin pasarse a gore/over-the-top**. "desmontar" es el punto dulce (máximo punch limpio); "destripar/descuartizar" se pasa. Validados: desmontar, reventar, enterrar, quemar, tirar (las llaves). Se pasan: destripar, descuartizar. (Caso: "desmonto perfiles" 9.13x vs "destripo perfiles" 0.2x — mismo concepto, verbo pasado + caricatura en vez de foto real.)

---

## 3 · El CUERPO (formateado y ritmo)

### 3.1 · Enumeración y frases paralelas
Cuando tengas 2+ frases que sean estructura paralela, enumeración, dato+consecuencia-punchline o setup+dardo → **cada una en su propia línea**, separadas por un solo salto (`\n`), **nunca** pegadas en un párrafo con punto-espacio.
- ✅ `No es la inversión.\nNo es el espacio.\nNo son los mentores.`
- **Excepción staccato:** 3-5 items MUY cortos (1-3 palabras, sustantivos/adjetivos sin verbo) van pegados en una línea con puntos: "Industrial. SaaS B2B. Servicios. Logística." · "Curiosidad. Deseo. Miedo." Test: item = frase (sujeto+verbo) → línea propia; item = sustantivo/adjetivo pelado → staccato.

### ⭐ 2.3c · EL DETALLE QUE NO CARGA EL CHISTE, FUERA (2026-07-30)

**Si un detalle del gancho no aporta gracia pero sí estrecha el publico, se quita.** Doble ganancia: menos palabras y mas gente que se ve reflejada.

**El caso:** yo arrastraba `al correo` del original porque estaba en el texto literal. El equipo: *"la rabia te da que te manden un codigo, la parte del correo es un poco sin mas"*. Y ademas **el codigo te puede llegar por SMS**, asi que nombrar el correo dejaba fuera a la mitad. Quitarlo no toca la esencia y amplia el alcance.

**⚠️ Ojo, esto NO contradice copiar la esencia palabra por palabra** (`post-workflow §4.4-ESENCIA`). Se copia **lo que HACE el chiste** (`codigo de verificacion`) y se puede soltar **el atrezo que lo acompaña** (`al correo`). La prueba: quitalo y pregunta si el chiste sigue igual de bueno. Si sigue igual, sobraba.

### ⭐ 2.3b · EL DOLOR ESTÁ EN LO QUE AÚN NO TIENES (2026-07-30)

**Al escribir el gancho, el sujeto del dolor tiene que ser lo que el lector PERSIGUE, nunca lo que ya tiene.** Suena obvio y aun así se me coló entero un meme con el matiz al revés.

**El caso:** escribi *"un codigo de verificacion por cada empresa a la que VENDES"*. Iker lo tumbo en una linea: **a una empresa que ya es tu cliente no le pides el telefono ni le buscas al decisor, asi que no hay rabia ninguna.** Corregido a *"a la que QUIERES vender"*, y ahi si duele: son los 200 de la lista que todavia no te ha cogido nadie el telefono.

**La regla:** `vendes` → cliente → cero dolor. `quieres vender` → prospecto → todo el dolor. Vale para cualquier pilar: **antes de dar un gancho por bueno, comprueba que la frustracion recae sobre algo que el lector NO tiene todavia.** Lo que ya tienes no te quita el sueño.

### 3.2 · Bloques en escalera + respiración (regla transversal, NO negociable)

**⭐ EL BLOQUE DE DOS: tiene que HABERLO (2026-07-17).** El ritmo de LinkedIn es **suelta → par → suelta → terna → sueltas**. El par es típico y a mí no me salía nunca: medido el 2026-07-17, el lead magnet de Iker tenía **1 bloque de 3 y 10 líneas sueltas, y CERO pares**; el mapa de Cataluña, lo mismo. Sin pares el post se lee como una lista de frases sueltas.
- **No te vuelvas loco**: no es "llénalo de pares". Es que **siempre haya alguno**. Un par o dos en un post normal.
- **Nunca un bloque de 2 pegado a uno de 3, ni al revés.** Después de un bloque de 2 o de 3 va **siempre una línea individual**, y luego lo que quieras. Esto ya lo vigilaba el validador y por eso sí se cumplía — el par no lo vigilaba nadie, y por eso no aparecía. **Lo que no se comprueba, no se hace.**
- El par también va en **escalera** (recta o invertida), como el de 3.
- Lo vigila `validar-post.py` (`Al menos un bloque de DOS`).
- **⭐ UNA FRASE POR LÍNEA. Si hay un punto en medio, se corta ahí (2026-07-27).** *"Yo eso no lo hago en la vida."* Meter dos frases en la misma línea (*"Buscar a mano no te hace mejor comercial. Solo te deja sin mañana."*) rompe el ritmo y delata que el bloque se montó a ojo. Cada punto es un salto de línea.
- **⛔ CADA LÍNEA DE UN BLOQUE DE 2 O DE 3 ES UNA ORACIÓN CERRADA (2026-10-21) — GLOBAL.** *"Nosotros nunca dividimos una oración en 3 líneas como bloque de 3. Cada línea de un bloque de 3 tiene que cerrarse… queda rarísimo"*. El caso: en la historia del tercer jefe del 22/10 partí la cita literal de un cliente en tres líneas para tener el bloque de tres. El bloque de tres se busca en otro sitio, con tres oraciones independientes. **Mecanizado** como fallo duro en `validar-post.py` (`Cada linea de un bloque de 2 o 3 es una oracion cerrada`: línea que acaba en coma o punto y coma, o seguida de otra que arranca en minúscula); medido sobre 185 posts publicados desde abril, solo lo llevan dos lead magnets de mayo. El borrador está en `scripts/test-borradores-tumbados.py`.
- **⛔ EL RITMO SE CUENTA EN LÍNEAS PINTADAS, NO EN LÍNEAS ESCRITAS (2026-10-21) — y corrige lo que puse justo arriba.** Mi arreglo fue meter la cita entera (185 caracteres) en una sola línea "suelta". El equipo: *"en la preview ya se me divide en dos líneas… en LinkedIn va a ocupar dos o tres, que es como si fuese un bloque… tiene muy pocas líneas individuales"*. LinkedIn pinta ~78 caracteres por línea en escritorio (medido por el compañero de marketing el 02/10) y ~55 en el móvil (`§4.4b-FORMA`): esa cita se ve como un bloque de 3 en escritorio y de 4 en el móvil, pegada a un bloque de 2 y a uno de 3. **La regla:** una línea suelta tiene que VERSE suelta, o sea quedarse en ~80 caracteres. **Una cita larga se recorta a su trozo literal con `…`** donde se quita texto (`"Es mucho de olfato… y para mí eso es muy peligroso", me soltó el jefe.`): las palabras siguen siendo del cliente y la elipsis dice que hay un corte. **🔄 28/10: la puntuación de la cita se adapta a lo que dice, no es una plantilla.** Los `…` del final solo van si la frase queda colgando (una enumeración, una idea que sigue); si el trozo se cierra con sentido, punto. Si es una pregunta o una exclamación, sus dos signos, el de abrir y el de cerrar. Un corte por delante no lleva `…` al principio: la cita empieza en mayúscula. Si la cita no se puede recortar sin cambiarle el sentido, se busca otra. **Mecanizado** como fallo duro en historia y aviso en el resto (`RITMO VISUAL`: cada bloque se mide en líneas pintadas y dos bloques visuales de 2+ no van seguidos). Medido el 21/10 sobre las 45 historias publicadas: lo incumplen 14, y las de la receta actual que lo hacen son historias/evento de 1.611-4.406 impresiones; las de más alcance (37.150, 20.491, 16.6k) lo cumplen.
- **⭐ LA FRASE DE DESPUES DEL HOOK VA SUELTA, NUNCA EN BLOQUE (2026-07-29).** Justo despues del gancho toca **una linea individual**. Un bloque ahi queda mal: el lector viene de abrir el "ver mas" y lo primero que se encuentra es un muro. El primer bloque va **despues** de esa linea suelta.
- **⭐ UN BLOQUE COMPARTE TEMA, no solo forma (2026-07-29).** Dos frases seguidas no son un bloque por estar pegadas: **un bloque de 2 o de 3 habla de UNA sola cosa**, y por eso lleva anafora. Si las dos lineas van de temas distintos (el tono con el que te lo dijeron y lo que opinaba del producto), o se reescriben para compartir tema o se dejan sueltas. **Fallo real de ese dia:** yo pegue *"Sin maldad ninguna, que es lo que mas me marco"* con *"El producto le resolvia el problema"* — dos temas. Arreglado con anafora y un tema unico, lo que NO fue el problema: *"No tenia ni una pega del producto. Lo reconocio el." / "No lo dijo con mala intencion, que es lo que mas me marco."*
- **⭐ ESCALERA ASCENDENTE POR DEFECTO en el bloque de 2 (2026-07-27):** primera línea **corta**, segunda **más larga**. La invertida sigue siendo válida (§3.2), pero cuando puedas elegir, sube. Ej. bueno: *"Buscar a mano no te hace mejor comercial."* (41) → *"Solo te deja sin mañana y sin una llamada hecha."* (48).

**⛔ EN EL MEME NO APLICA (resuelto por el usuario, 2026-07-17).** El par va en **mapa, "Los 10" y lead magnet**. El meme queda fuera, y no por conveniencia: **el meme CALCA su referencia y punto** (`post-workflow §4.3`), así que su forma la decide el post que estamos remixando, no nuestro ritmo. La evidencia iba por delante de la decisión: al meter el check, los 2 memes ganadores (13.51x y 16.46x) lo fallaron mientras el mapa de Navarra 7.72x lo pasaba. Se anotó el conflicto sin taparlo y el usuario lo cerró así. **Lección: cuando un check tumba un ganador, la pregunta no es cómo silenciarlo, es qué te está diciendo.**
- **Tamaño de bloque de prosa: MÁXIMO 2 o 3 líneas. NUNCA 4 o 5.** Si tienes 4-5 frases seguidas, pártelas en bloques de 2/3 separados por líneas individuales. (Las listas numeradas de datos y el bloque de empresas son aparte — no cuentan como "bloque de prosa".)
- **La respiración la dan las LÍNEAS INDIVIDUALES:** después de **CUALQUIER bloque de 2 o de 3, SIEMPRE una línea individual** (sola, con blanco antes y después). Sin excepción.
- **NUNCA un bloque de 2 pegado a uno de 3** (ni al revés): entre bloque y bloque, SIEMPRE cae una línea individual. La secuencia es `bloque → individual → bloque → individual…`.
- **ESCALERA: aplica a TODO bloque de 2 y de 3, y la longitud tiene que ser MONÓTONA.** Recta (cada línea más larga que la anterior) o **invertida** (cada línea más corta). Las dos valen y hay que **alternarlas** entre bloques: si el anterior subía, que el siguiente baje.
  - **⭐ Y LA SUBIDA TIENE QUE SER SUAVE, con los saltos parejos (2026-07-27).** No basta con que sea monótona: si va `49 → 51 → 52 → 63 → 69` (saltos de +2, +1, +11, +6) se ve un escalón brusco en medio y canta. Reparte el recorrido: de la línea más corta a la más larga, con incrementos parecidos. El mismo caso arreglado: `49 → 55 → 59 → 63 → 69` (+6, +4, +4, +6). **Aplica también a la LISTA NUMERADA del lead magnet**, no solo a los bloques de prosa.
  - El fallo típico no es no hacer escalera: es el **zigzag**, que una del medio rompa la progresión. `46 → 41 → 54` no es escalera aunque la 1ª y la 3ª sí escalen. Caso real (Asturias, 2026-07-15): *"Se sabe el producto…" (46) / "Se sabe el nombre del hijo…" (41) / "Se hace 600 kilómetros…" (54)*. **Se arregló solo reordenando** (41 → 46 → 54), sin tocar una palabra: antes de reescribir, prueba a permutar las líneas.
  - **Está en el validador** (mide los caracteres de cada línea de cada bloque de prosa): es aritmética, no criterio, y aun así se coló con la regla ya escrita.
- **Anáfora DENTRO del bloque, variedad ENTRE bloques:** dentro de un bloque paralelo, las líneas comparten arranque (ej. un bloque de 2 con las dos líneas empezando por "No es por…"). Pero **NO hagas que TODOS los bloques del post empiecen igual** — cada bloque paralelo usa un arranque DISTINTO (uno "No es…", otro "Lo levantó…", otro por sustantivo, otro por verbo, otro por lugar). Mil variantes, no la misma muletilla repetida (`working-preferences §4`).
  - **⛔ TODAS las líneas del bloque comparten arranque, sin excepción (2026-07-22).** El fallo típico: un bloque de 3 de "negación-negación-AFIRMACIÓN" donde las dos primeras van con "No…" y la tercera con "Lo…" — la tercera rompe la anáfora. **No se arregla forzando la tercera a "No"** (perderías la afirmación): se **parte** en un **bloque de 2** (las dos negaciones, anáfora "No lo… / No lo…") **+ una línea suelta** con la afirmación, separada por blanco. Caso real (Murcia): *"No lo riega el turismo. / No lo cargan las terrazas." → [blanco] → "Lo cargan naves que encienden la luz a las 6."* De paso ese corte te REGALA un bloque de 2, que suele faltar.
- **COLOCACIÓN: un bloque de 2 PRONTO, no al final (2026-07-24).** Tras el gancho cae una línea individual (nunca un bloque pegado al gancho), pero **justo después ya tiene que haber un bloque de 2** — no arranques con 5-6 líneas sueltas seguidas antes del primer bloque, se lee monótono. El ritmo `individual → bloque` empieza arriba, no en la mitad del post.

#### ⛔⛔ 3.2-RACHA · LA SUELTA DOMINA, PERO NUNCA MÁS DE 4 SEGUIDAS (2026-10-16) — GLOBAL

> **Iker, sobre la historia/evento del tercer jefe del 16/10:** *"me preocupa que un punto tan básico de formateado, de hacer ritmos que no sean predecibles, hayas fallado… tiene que haber más líneas individuales, luego por frecuencia bloques de dos y luego bloques de tres… que no vuelva a ocurrir"*.

**El fallo:** entregué `1-1-2-1-3-1-1-1-1-1-1-2-1`, con **6 sueltas seguidas** detrás del bloque de 3 y un 77% de sueltas, y el validador lo dio en verde. **La causa estaba en el propio validador, y yo la seguí sin mirar el resultado:** la regla tenía suelo (`la suelta domina, +55%`) y ningún techo, y el check de ciclo me decía literalmente *"rómpelo metiendo líneas sueltas seguidas"*. Cada vez que salía un ciclo, partía un bloque en sueltas y el verde volvía. Optimicé el check en vez de leer el ritmo, que es justo lo que `§8` avisa que no se haga.

**Lo medido (16/10, 23 historias e historias/evento de las 3 cuentas desde julio, +500 imp):** ninguna pasa de **4 sueltas seguidas** tras el gancho. Con racha de 2-3 están las mejores (mediana 10.409 y 8.654 en historia, 9.328 en historia/evento); las 3 con racha de 4 son de las peores (4.511, y 2.568 de mediana en historia/evento). En meme hay 2 con racha de 5, porque calcan su referencia.

**LA REGLA:**
- **Orden de frecuencia: sueltas > bloques de 2 > bloques de 3** (Iker). Las sueltas siguen siendo la mayoría; lo que no puede pasar es que se apilen.
- **Como mucho 4 sueltas seguidas detrás del gancho, y mejor 2-3.** Si sobran, se juntan dos del mismo tema en un bloque de 2.
- **Un ciclo se rompe moviendo un bloque o pasando un 2 a un 3, nunca apilando sueltas.**
- **Mecanizado** en `validar-post.py`: fallo duro con más de 4 seguidas en historia (aviso en el resto de pilares), aviso con 4 en historia, aviso si hay más bloques de 3 que de 2, y la pista del check de ciclo corregida. La versión de las 6 sueltas está en `scripts/test-borradores-tumbados.py`.

#### ⛔ 3.2-ESPEJO · UN TRAMO SIMÉTRICO ES TAN PREDECIBLE COMO UN CICLO (2026-08-19)

**El caso:** el meme del 20/08 tenía ritmo `1-1-2-1-1-2-1-3-1-2-1-1` y pasaba todos los checks de ciclo. Iker lo devolvió igual: *"después del primer bloque es un ritmo de dos líneas individuales, luego el bloque de dos y luego otra vez dos líneas individuales. Eso es predecible"*.

**Lo que faltaba escrito:** los checks vigilaban la **repetición** (a-b-a-b) y no la **simetría**. Un tramo `1-1-X-1-1` — dos sueltas, un bloque, dos sueltas — se lee igual del derecho que del revés, y **canta el doble cuando el bloque del medio es el de la venta**, porque el ojo detecta el patrón justo donde le pides el clic.

- **Se arregla MOVIENDO un bloque de sitio, nunca alargando el post.** En el caso real bastó con subir el bloque de 2 al arranque como tres líneas sueltas y dejar el de 3 entre las dos puertas: `1-1-1-1-2-1-3-1-2-1-1`.
- **⚠️ Y va de AVISO, no de fallo duro, porque el dato lo obliga:** el sandwich aparece en **el wojak de la caja de herramientas** (nuestro mejor post) y en **el mapa de Navarra (7.9x)**. Tumbarlo sería silenciar a dos ganadores, que es lo que `§3.2` prohíbe hacer cuando un check tumba uno. **Es preferencia de frescura de Iker, no una ley medida**, y por eso se canta y decide quien escribe.

**Mecanizado** en `validar-post.py` (`RITMO: ningun tramo en espejo`), que imprime el tramo culpable y recuerda los dos ganadores que lo llevan.
- **⚠️ La variedad de anáfora (línea 155) ya es regla, y aun así la incumplí (2026-07-24): dos bloques de 3, uno "No es… x3" y otro "Tu… x3".** Aplicarla no es opcional: si un bloque ya usa una muletilla de arranque, el siguiente bloque paralelo usa OTRA (o no es paralelo: sustantivo/verbo/lugar variados).
- Frases cortas, verbos claros, sin buzzwords (voz founder en trincheras).

### 3.3 · Variedad rítmica (4 unidades formales)
Un cuerpo que rinde alterna conscientemente entre 4 unidades; un post de 300-500 palabras usa AL MENOS 3 de las 4:
- **(a) Bloque compacto de 2 líneas** — cuando 2 frases son la MISMA idea (setup+reveal, antes+después, causa+consecuencia). Un solo salto, sin línea en blanco. Cadencia escalera: línea 1 más corta, línea 2 un poco más larga.
- **(b) Línea aislada** — para dardos, punchlines, reveals, transiciones. Línea en blanco antes Y después. El aislamiento ES el efecto.
- **(c) Enumeración vertical paralela** — 2+ frases con sintaxis repetida ("El SDR que… / El AE que…"). Líneas separadas, sin blanco entre ellas. Nunca en horizontal ni pegadas.
- **(d) Staccato horizontal** — 3-5 items cortos como flag-block, pegados en una línea con puntos.

Reglas de oro del ritmo:
- **Línea corta por defecto:** unidad base 8-14 palabras MÁX. Si una frase pasa de ~15 o mete dos ideas con comas/"y"/"que", pártela en dos líneas cortas. Nunca encadenes frases largas.
- **No dos bloques consecutivos del mismo tipo.** Alterna: dardo, luego 2-bloque, luego dardo, luego staccato…
- **Tope de 3-bloques:** como mucho UNO o DOS 3-bloques en todo el post.
- **El cierre respira:** el final NUNCA es un muro de frases largas apiladas. Las últimas 4-5 líneas van a líneas cortas aisladas (un remate por línea).

### 3.4 · Cómo leer las peticiones de formato
- "junta más / compacta / bloques de 2" → MÁS (a), NO elimines (b)(c)(d). Quieren menos líneas sueltas INNECESARIAS, no cero.
- "más respirado / más aire" → MÁS (b), menos (a).
- "más punchy / más ritmo" → MÁS (d) en momentos clave.
- "listas más claras" → MÁS (c), no convertir todo en lista.
- **Error frecuente:** "junta los bloques de 2" y aplicarlo a TODO el post incluyendo dardos y enumeraciones → post asfixiado. Re-lee entero y aplica solo donde encaja.

### 3.5b · Citar fuentes en el cuerpo: el NOMBRE sí, el AÑO nunca (aplica a TODO post con datos)
Cuando el cuerpo lleva cifras, **cita la fuente por su nombre** (es escudo: te protege del listillo que corrige) pero **NUNCA su fecha**. `(IAEST y Banco Mundial)` ✅ · `(EUSTAT 2024)` ❌ · "vendieron 15.615M€ **en 2025**" ❌.
- **Motivo:** el lector ve un año y lee el post como viejo aunque lo publiques hoy → rechazo y scroll. Un dato de 2024 publicado en 2026 es perfectamente válido; el problema es *parecer* viejo, no serlo.
- **El dato SIEMPRE va verificado y con su año registrado FUERA del post** (en la entrega interna, para poder responder). Si alguien pregunta el año en comentarios, se le contesta ahí con naturalidad: reconocerlo suma credibilidad.
- **Usa referencias temporales relativas o ninguna:** presente ("venden al mundo"), "ya adelantó", "en un año". Ojo con "este año": si el dato es del cierre del año pasado, es falso además de fechado.

### 3.6 · Cifras: SIEMPRE en dígito, nunca en letra (universal, todos los pilares)
**Si eliges dígitos, van dígitos en TODO el post.** Mezclar `Los 10 nombres` arriba con `seiscientos kilómetros` abajo canta a descuido. La elección está hecha: **dígitos**, porque frenan el scroll y se escanean.
- ✅ `600 kilómetros para una reunión de 40 minutos` · `Marcar 500 para que compren 3` · `los 10 de arriba`
- ❌ `seiscientos kilómetros` · `cuarenta minutos` · `quinientos` · `los diez de arriba`
- **`un`/`una` son artículos**, no cifras: `un año`, `una nave` se quedan como están.
- **La unidad sigue en letra:** `15.615M€`, `1,3 millones`, `690.000 personas`. Lo que va en dígito es el número, no la unidad.

**Lo que dicen los datos (histórico completo, medido el 2026-07-15):** 928 cifras en dígito contra 66 en letra. De esas 66, **ninguna pasa de 12** — el techo real es "seis meses", "siete palabras", "diez señales". **Todo lo ≥20 ya iba siempre en dígito**, así que `seiscientos`/`quinientos` en letra no tenían precedente en ningún post nuestro: eran la anomalía, no la norma.
> ⚠️ **El coste conocido, dicho en voz alta:** los ganadores SÍ usan letra para números pequeños en prosa narrativa. Navarra 7.72x abre con *"Les pasé tres números y se callaron"* y Aragón con *"cierra pedidos en 5 idiomas"*. Esta regla los convierte en `3 números` y `5 idiomas`. Se aplica igual (decisión del usuario, 2026-07-15): la consistencia dentro del post pesa más, y no está medido que la letra aporte nada. **Está en el validador** para no depender de la memoria.

### 3.5 · Cuerpo natural (anti-IA)
⛔ **Y antes que nada, `brand-voice §3c`: el castellano hablado manda sobre la escalera, la anáfora y la tijera.** Estas tres reglas de forma empujan hacia frases que cumplen todos los checks y que no diría nadie en voz alta. Cuando choquen, se cambia el MOLDE, no la frase.

Ver `brand-voice` §3 (tabla de traducción de AI-tells + palabras de registro natural + test de leer en voz alta). Es parte no-negociable del pase de validación de cada cuerpo.

### 🧱 3.7 · Banco de estructuras para el cuerpo de un post de VALOR (2026-11-05, `outliers-database §5b`)
**Para qué pilares:** los que enseñan algo (lead magnet, tarjeta, noticia, un caso de cliente). **No** para meme ni peloteo, y la historia tiene su propia receta. **El runbook del pilar manda sobre este banco**: esto es un menú para cuando el runbook deja libre el orden del cuerpo, no un molde.

**Las cuatro secuencias:**
1. **Consecuencia → por qué pasa → cómo hacerlo bien (lista) → cierre.**
2. **Error común → por qué pasa → paso a paso → cierre.**
3. **Problema → consecuencia → solución** (la corta, para tarjeta o noticia).
4. **Antes → proceso → después**, solo para casos de cliente **reales** y con cifra verificada (`CLAUDE.md`: nada inventado).

**Lo que hace funcionar cada paso, con nuestras reglas encima:**
- **El arranque del cuerpo reencuadra el dolor:** el lector cree que su problema es X y la primera línea le dice que es Y (`el problema no es llamar poco, es llamar a quien no toca`). **Va aquí, no en el gancho**: como gancho es `rompe_creencia`, la palanca que peor rinde en nuestros memes (0,29×, `outliers-database §1`). Y el dolor es lo que aún no tiene (`§2.3b`), no lo que ya hace mal.
- **La consecuencia, en su mundo y con algo que se vea:** la feria que se va sin una reunión, el comercial que pasa el lunes buscando a quién llamar. Nunca un abstracto (`pierdes oportunidades`).
- **"Error común" es del proceso o del sector, nunca del que decide la compra** (`CLAUDE.md`, al que compra no se le juzga): `se hace así porque siempre se ha hecho así`, no `los directores comerciales lo hacen mal`.
- **El "por qué pasa" es donde se demuestra la autoridad**, contando el mecanismo que nadie explica, sin anunciarla (`brand-voice §1`; los outliers usan un 25% menos lenguaje de autoridad, `outliers-database §3.7`).
- **El "cómo hacerlo bien" se escribe para que lo guarden:** pasos en impar y cumplibles (`§2.5b`), uno por línea. En lead magnet el guardado por lector es lo único que separa al que vuela (`outliers-database §5b.4`), y ahí la lista rinde 0,81× contra 0,47× de la narrativa (n=9, señal débil).
- **El cierre paga el bucle del gancho** (`§2.0-PAGO`) y lo recoge con la misma palabra; el ninja llega después del valor y por su escalera (`§4.4b-TRANSICION`).

---

## 4 · Las 4 mecánicas fiables + CTA

Solo un puñado de mecánicas produce outliers de forma fiable. Elige la que la idea cruda encaje de forma natural — **nunca fuerces una encima de una idea que no la pide** (así salen los flops de 0.3x).

### 4.1 · MAPA REGIONAL + identidad (TOP performer)
**Outliers reales (verificado en vivo contra la BD el 2026-07-14 — los 10 mapas publicados, ratio real):** Gipuzkoa 12.92x · país inventado 7.87x · Navarra 7.72x · Galicia 7.28x · Cataluña 7.11x · Valencia 6.76x · Andalucía 5.39x · pueblo de 2,2M (vídeo) 3.69x · Álava 3.60x · Bizkaia 3.27x. **Ningún mapa ha hecho 15.9x** (esa cifra estaba en esta skill y no existe en la BD). Techo real de la mecánica: **12.9x**; mediana ~7x.
**Firma de engagement del mapa: los REPOSTS.** Es el pilar que más repostean con diferencia (Gipuzkoa 90 · Galicia 60 · Andalucía 51 · Valencia 49 · Navarra 46) frente a los memes (9-22) y los lead magnets (5-6). Si un mapa no está cosechando reposts en las primeras horas, es la señal de que no está viajando. (Meme = impresiones · lead magnet = comentarios · mapa = reposts.)

**Fórmula de hook validada (la más nueva y la que más pega):**
`[concepto creativo despectivo de la zona] + [clichés de la zona] + "y poco más". Y exporta más que [país entero sorprendente] 👇`
- Navarra: *"La ven como el patio trasero de los Pirineos: toro, txistorra y poco más. Y exporta más que Bolivia entera 👇"*
- Galicia: *"Esta esquina del Atlántico la ven como pulpo y el Camino. Y exporta más que Croacia entera 👇"*

**Los DOS ingredientes que lo hacen viral:** (a) el desprecio/cliché que genera RABIA al local (el que le hace comentar para defender) + (b) el dato shock comparativo contra UN PAÍS ENTERO (cuanto menos obvio el país, más shock).

**⚠️ EL REVEAL: la frase se varía SIEMPRE, la función no.** Los **4 posts reales dicen literal `Sí, hablo de X.`** (Navarra, Galicia, Aragón, País Vasco). Es un comodín gastado, igual que `La gente y las empresas que mueven todo esto:` como entrada a la lista (`swipe-file §2.1`). El reveal **tiene que seguir existiendo y llegando tarde**; lo que cambia son las palabras (`working-preferences §4`). Alternativas: `Se llama Asturias.` · `Todo esto es Navarra.` · `Los diez son de Galicia.` · `Bienvenido a Aragón.` · `Y esto pasa en Álava.` **Está en el validador** (`--pilar mapa|los10`) porque es Type A puro: la regla de frescura ya existía y aun así se coló 4 de 4 veces.

**Concepto creativo de zona:** nunca "región/tierra/pueblo". Inventa uno original por zona: Navarra → "el patio trasero de los Pirineos"; Álava → "la trastienda del norte"; Galicia → "esta esquina del Atlántico". El concepto no se repite en las 3 publicaciones siguientes de esa cuenta (`§2.0b-VENTANA`: por cuenta, 3 publicaciones de esa cuenta, y los clichés no entran).

**Reglas de ejecución NO negociables (condiciones de seguridad, no adornos):**
1. **Verificar TODA cifra shock antes de publicar** contra fuente real (ICEX, Cámara, autoridad portuaria, INE, Eurostat, Datacomex, IDESCAT/EUSTAT/IECA). Un dato mal → el primer comentario de un local corrigiéndolo envenena el hilo → de 6x a 0.5x. Citar la fuente dentro del post es escudo + credibilidad, pero **solo el NOMBRE de la fuente, nunca su año** (`(IAEST)`, no `(IAEST 2024)`): un año a la vista hace que el post se lea como viejo y el lector se pira. Detalle en `post-workflow §4.2` Paso 3.
2. **Saturar con clichés locales** (8 o más tejidos por el cuerpo, `post-workflow §4.0d` punto 4; no uno arriba y olvidado). Cada referencia que un local reconoce = un "ostras, es de los míos" = trigger de comentario. "Sin forzar": dos bien tejidos baten a cinco grapados.
2b. **⭐ NOMBRA CIUDADES Y PUEBLOS, Y NO SOLO LOS OBVIOS.** Es lo que multiplica el orgullo: el de la capital ya se da por aludido, el de Tineo no se lo espera nunca. **Es una queja REAL que nos han hecho en comentarios**: que solo nombramos las ciudades conocidas, o que nos centramos en una sola cuando la región tiene mucho más. Nombra la capital **y** los sitios pequeños, en la misma frase, para que nadie se sienta fuera.
   - **Validado en los mapas:** Navarra → *"De Pamplona a la Ribera"* + Landaben · Galicia → *"A Coruña, Pontevedra, Lugo y Ourense remando juntas"* · Aragón → Sabiñánigo, Figueruelas, Teruel, un polígono de Zaragoza. Fíjate en que **el sitio pequeño casi siempre va con lo que se hace ahí** (Landaben = los Volkswagen; Figueruelas = los eléctricos; Sabiñánigo = el aluminio de tu pastilla). El topónimo pelado suma menos que el topónimo con su oficio.
   - **De dónde salen sin inventar nada:** de las **empresas que ya has verificado**. Sus sedes SON los pueblos. En "Los 10" de Asturias las 10 fichas dieron Tineo, Llanera, Castropol, el puerto de Avilés, Gijón y Oviedo, todos reales y comprobables. Cero riesgo de que un local te corrija.
   - **⭐ Y ESTO NO ES DEL MAPA: vale en CUALQUIER pilar que meta clichés regionales (2026-08-26).** Una historia, un meme o un despiece que peloteen a una región juegan con las mismas reglas, porque el mecanismo es el mismo: **el topónimo pelado suma menos que el topónimo con su oficio**. En la historia del primer jefe del 26/08 el bloque de tres pasó de `En Elgoibar / En Llodio / En la margen izquierda` a **`En Elgoibar lo conocían en cada taller de máquinas / En Vitoria le abrían la puerta los de las furgonetas / En la margen izquierda le guardaban sitio en la barra`**: mismos caracteres por línea, y ahora cada territorio trae **lo que se hace allí**, que es lo que hace que el local se dé por aludido. ⚠️ **Con el freno de siempre: el oficio tiene que ser CIERTO y de dominio público** (Elgoibar y la máquina herramienta, las furgonetas de Vitoria). Un oficio mal atribuido lo corrige un local en el primer comentario y se lleva el post por delante, igual que una cifra mal.
   - **Colocación: DESPUÉS del reveal** (`§4.1`/`post-workflow §4.3`), nunca antes: nombrar "Gijón" o "Avilés" destripa la región y te quedas sin reveal. En el mapa el reveal va antes de la lista, en "Los 10" después: en los dos casos, los topónimos van justo detrás.
3. **Spam ninja + cierre (NO son lo mismo):** el **link de agendar** va **justo después de las menciones** (posición fija en este pilar), **nunca como última línea**, y NO es el link de pampam. **Reglas completas: §4.4b** (máx 2 líneas cortas · nunca nombrar a Neety · chiste que gira el concepto del hook · verbo punchy con techo · diferenciador aterrizado). El **cierre del post** es una **frase punchy/bold statement**, sin pedir comentarios ni preguntar. (Runbook: `post-workflow §4.2`, pasos 5-6.)
4. **Menciones @:** 🔄 **manda `post-workflow §4.0d` punto 3** (cargo con poder de decisión, actividad de cualquier tipo y empresa con persona antes que sin ella). Lo que sigue es la regla VIEJA del 2026-07-24, revertida el 26/08: solo personas que **hayan COMENTADO en el post de OTRO en los últimos 3 meses**. No basta con publicar o compartir en su propio perfil: el que solo emite y nunca comenta a nadie casi nunca nos comenta, y la mención es alcance tirado. Se comprueba con `GET {BASE}/api/v1/users/{provider_id}/comments?account_id=…`. Ordena por recencia del último comentario. Descartar a quien no comente aunque sea el CEO — un mando que comenta bate a un CEO que solo se autopublica. Además, para el CSV, se saca el **logo de LinkedIn** de cada empresa vía Unipile (no favicons).
   - **⭐ TRANSVERSAL — vale para TODOS los pilares, no solo mapas (2026-07-24):**
     - **Una persona se menciona UNA sola vez** en el post. Repetir el mismo @ (p.ej. @Iker pegado al gancho y otra vez en la línea de resultados) gasta alcance y se lee como peloteo. Mecanizado en el validador (`Cada persona se menciona UNA sola vez`).
     - **NUNCA una mención pegada al gancho** (ni en el bloque justo después del hook). Ese espacio es para la tensión de la historia o el claim, no para etiquetar; una @ ahí se lee como cebo. Las menciones van **tejidas más adelante** en el cuerpo. Mecanizado (`Ninguna mención pegada al gancho`).
     - **La mención tiene que dejar BIEN a la persona**, aunque sea en broma. "La charla la iba a dar @Iker, me pasó el marrón a mí" deja mal al jefe Y te hace ver quejica: fuera. Menciónalo por algo que le sume, o no lo menciones.

**Techo de alcance = notoriedad regional:** regiones grandes/conocidas (Cataluña, Valencia, Andalucía) → techo alto (7x-9x+); regiones pequeñas (Bizkaia 3.2x) → la mecánica dispara pero techo menor. Para máximo alcance, pide región con identidad fuerte Y notoriedad nacional.
- **Baneadas:** Madrid, Barcelona ciudad, cualquier capital obvia (sin efecto underdog; Madrid 0.55x).
- **Greenlit:** La Rioja, Asturias, Murcia, Castilla-La Mancha, Aragón, Extremadura, Cantabria.
- **NO depende** de que el founder sea de la región (mapas de regiones ajenas han ido igual o mejor).
- **⚠️ "PAÍS INVENTADO" NO ES UN MAPA DE PELOTEO — es OTRO formato.** No lo metas en este pilar ni cuentes su región como gastada. Diferencias de fondo: **no menciona a NADIE** (ni empresas ni personas), **la imagen NO es captura de PamPam** sino un **dibujo** en paleta Neety (país ficticio recortado dentro de España), y **el motor no es el orgullo regional sino la CONTROVERSIA**.
  - **El primer jefe 7.87x · 78.7K** ("Nadie habla de este país…"): el país se dibujó pegado a España y sin islas en el Mediterráneo → **la gente leyó que le habíamos puesto un país encima de Baleares** y se lió. La polémica fue **involuntaria**, no de guion.
  - **Iker 1.24x · 12.7K** ("Este país no cuenta para los rankings…"): mismo formato semanas después, pero el país ficticio cayó **en un sitio donde no había nada** → nadie se sintió aludido → sin polémica, sin alcance.
  - **La firma de engagement lo delata: alcance SIN respaldo.** El 7.87x hizo 78.7K impresiones con **33 likes y 2 reposts**. Compáralo con Navarra: **79.2K impresiones y 563 likes, 46 reposts**. Mismo alcance, 17× menos likes. **La controversia compra impresiones, no cariño.** Si buscas reposts y marca, esta variante no es tu herramienta.
  - **Riesgo de marca real:** dibujar un país inventado encima de una región de verdad se lee como burlarse de ella, y eso choca de frente con `brand-voice §5` (hermandad entre regiones, jamás pinchar a otra). Que la ofensa sea un malentendido no la arregla. **Arma de ocasión, nunca la norma, y saca el trade-off en voz alta antes.**
- **Espaciado y repetición — TODO se mide POR CUENTA, no global:**
  - **≥2 semanas** entre mapas **de esa cuenta**; nunca dos seguidos en la misma cuenta.
  - **REGIÓN: no repetir DENTRO de la misma cuenta.** Entre cuentas SÍ se puede: si Iker ya hizo Cataluña, Iker no la repite nunca, pero **el primer jefe y el tercer jefe sí pueden hacerla**. El plan a largo plazo es que **cada cuenta acabe tocando todas las regiones**, porque España se acaba. Por eso, **antes de elegir región, PREGUNTA para qué cuenta es**: la lista de regiones libres es distinta en cada una. La cobertura por cuenta vive en `docs/skills/historial-publicaciones.md`.
  - **CONCEPTO: no se repite en los 42 días siguientes EN ESA CUENTA** (3 peloteos suyos); otra cuenta puede usarlo, con aviso si fue hace menos de 7 días (`§2.0b-VENTANA`). Es regla de frescura (`working-preferences §4`), **no un hecho medido**. ⚠️ Ojo con la "prueba" que se citaba aquí: el "país inventado" 7.87x → 1.2x **NO demuestra que repetir concepto mate**. Ese caso está confundido: el segundo no cayó por repetido, cayó porque **el país ficticio se puso en un sitio donde no había nada y no ofendió a nadie** → sin controversia, sin motor (detalle abajo). No lo cites como evidencia de repetición.
  - **Si una cuenta repite una región que ya hizo OTRA cuenta**, lo que conviene cambiar es **lo inventado** (concepto, país de comparación, frase-rabia), para que no se lea como refrito. **Los clichés de la región SÍ se pueden repetir**: son de la región, no del post (16/09, `§2.0b-VENTANA` punto 3). (Criterio, no medido: la primera vez que se haga, mídelo.)

**Bloques de empresas:** RELLENAR con empresas reales verificadas (ver `post-workflow §4.0`): exportadoras de la zona sacadas de una fuente real (mapa de pampam / lista del usuario / ICEX / cámara / web con cita). Marca las dudosas y **nunca inventes** — lo que no puedas verificar va como `→ [PENDIENTE · no verificado]`. Formato: 20 líneas en 5 bloques de 4, **cada empresa con SU persona mencionable y @ delante de ambos nombres** (`post-workflow §4.2` Paso 4). La **frase de entrada va sola, con línea en blanco antes de la primera `→`** (nunca pegada a la lista):
```
Estas son las 20 que lo sostienen, y quien hay detrás:

→ @Empresa - @Persona
→ @Empresa - @Persona
→ @Empresa - @Persona
→ @Empresa - @Persona

→ @Empresa - @Persona
(… ×5 bloques; usa → [PENDIENTE · no verificado] donde no haya fuente)
```
Los nombres van **exactos como en LinkedIn** (el campo `name` de Unipile, sin embellecer: `NUREL`, no "Nurel"): si no coinciden, no salta el autocompletado de la @ y la mención muere.
**Imagen del POST:** la genera el USUARIO (captura de la web PamPam) — el workflow NO genera ni describe la imagen del post en mapas. Lo que sí entrega el workflow: el **CSV** para importar en PamPam (las 20 empresas) y una **foto de portada de la región para la WEB del mapa** (distinta de la imagen del post) sacada de fuente con **licencia libre verificada** — nunca de Google Imágenes, que es material con copyright y esto es uso comercial. Receta completa y sub-procedimientos (país, empresas vía Unipile, CSV, foto) en `post-workflow §4.2`.

### 4.2 · "LOS 10" — directores/comerciales por región
> 🔄 **DESDE EL 2026-10-01 ESTE FORMATO ES "LAS 10" (Iker):** las 10 EMPRESAS de una región con sus LOGOS en la orla, nunca las caras. El foco pasa de la persona a la empresa, igual que en el mapa y el despiece; cambia solo la representación. Receta en `post-workflow §4.3-LAS10`. Lo de abajo es la versión de PERSONAS, que sigue prohibida desde el 16/09 y se conserva como conocimiento.

Outlier validado: País Vasco 4.8x · 49.4K. Formato NUEVO a repetir.

**Foco = LA PERSONA (el comercial infravalorado), NO la región.** El objetivo: que el comercial anónimo se sienta IDENTIFICADO al leer el hook.

- **GENIAL — País Vasco:** *"Las empresas que más vendieron este año tienen algo en común: personas desconocidas quemando el teléfono 👇"* → el comercial se ve a sí mismo → comparte.
- **FATAL — Cataluña 0.7x:** *"Las empresas catalanas que más venden salen en la foto. Quien las hace vender no sale en ninguna 👇"* → falla la identificación (frío, abstracto) Y se leyó como CRÍTICA a las empresas ("salen en la foto / no sale en ninguna" suena a reproche). Un director mencionado pidió quitar su mención.

**Reglas hardcode:**
- Hook = **verbo físico + herida propia del comercial** para que se identifique ("quemando el teléfono", "aguantando el no", "marcando nombres que nadie conoce"). El comercial tiene que poder pensar "ese soy yo". Nada abstracto.
- Hook **NUNCA** como crítica/reproche a las empresas. Este formato PELOTEA a las personas y a sus empresas, no las señala. Si suena a "las empresas no reconocen a nadie" → mata el repost y molesta a los mencionados.
- **NO fue** por desvelar la región en el hook ni por que el founder no sea de allí. El foco es la persona.
- **Imagen:** orla de retratos (cabezas), NO personas sobre un mapa. Cabecera fuerte ("LOS 10 QUE LEVANTAN LA INDUSTRIA VASCA") en paleta Neety, palabra clave en naranja.
- Eje emocional: "le pongo cara al que estuvo detrás del salto".
- **Clichés SÍ, shock de país NO.** Del mapa se roba la saturación de clichés (4-8, entre la lista y el reveal: es lo que dispara el repost del local, y este pilar solo saca 12 reposts frente a los 46-90 de los mapas). **Pero nunca su cifra comparativa contra un país entero:** descentra el post de las personas y canibaliza el mapa. El 4.81x del País Vasco no llevaba ninguna cifra regional. Detalle en `post-workflow §4.3` Paso 3b.
- **Link de agendar en spam ninja** justo después de las menciones, con las reglas canónicas de **§4.4b** (mismo criterio que mapas).
- Aplica las mismas reglas de reescritura y concepto regional original que en mapas.

### 4.3 · MEME (con MOTOR — sin motor no viaja)
> **⚠️ Antes de elegir la referencia, mira DE QUIÉN es la cuenta** (`brand-voice §1b`): el registro va por persona y **al primer jefe no le pega lo infantil**. El meme sí es suyo (su 16.62x lo es), lo infantil no. Detalle en `images §0g`.
Un meme solo viaja con MOTOR A o MOTOR B. Corre el MOTOR CHECK primero.

> ## ⭐ EL FORMATO SE REPITE. LO QUE SE ITERA ES EL ÁNGULO (corregido el 2026-07-16)
> **El error que hay que no cometer:** dar por "quemada" una referencia porque ya la remixamos. **Es falso, y el mapa lo demuestra solo**: 10 iteraciones del MISMO concepto (Gipuzkoa 12.92x → Navarra 7.72x → Galicia 7.28x → Cataluña 7.11x → Valencia 6.76x…), en las 3 cuentas, y sigue petando. A nadie se le ocurre decir "el mapa está quemado": se cambia la **región** y el **concepto**, no el formato.
> **El meme va igual.** La calvicie en ventas no es un chiste de un solo uso: es una **verdad humana del sector** (como el mapa es una verdad regional). Se repite el subtipo y se itera el ángulo.
> **Lo único que NO se hace:** repetirlo **tal cual en la misma cuenta** y **pegado en el tiempo**. Cuenta distinta, meses de por medio, ángulo nuevo, imagen nueva y texto nuevo → es un post nuevo.

**SUBTIPOS DE MEME (taxonomía medida en vivo contra la BD, 2026-07-16).** Igual que PELOTEO se abre en mapa / "Los 10", el meme se abre en tres, y **no rinden ni parecido**:

| Subtipo | n | Ratio medio | Impresiones medias | Qué es |
|---|---|---|---|---|
| **A · CUERPO / PSICOLÓGICO** | 3 | **15.60x** | **157.760** | Cambio corporal progresivo (calvicie, ojeras, peso, encorvamiento, sudor) sobre una **jerarquía de roles** |
| **B · CAPTURA DOCUMENTAL** | 2 | 7.22x | 73.629 | Pantalla real creíble (iMessage, factura, X, banco) con cifra o tensión |
| **C · VIÑETA DIBUJADA** | 1 | **2.16x** | **21.761** | Dibujo/caricatura (el perro). 🔴 **NO es 0.76x: eso era a 24 h. Y hay una 2ª cifra sin resolver, ver abajo** |

- **A es el rey y no está cerca:** **2,1× más impresiones y 2× más ratio** que B. Los 3 mejores posts de la casa (16.62x · 16.56x · 13.61x) son **los tres** de subtipo A.
- **⚠️ Creencia FALSA que hay que enterrar:** "las capturas funcionan mejor que los problemas psicológicos". No. Viene de que el iMessage (8.51x · 86.8K) fue *el TOP en impresiones de SU periodo*, pero los de cuerpo hicieron **168K y 165K**. Se comparó contra una ventana corta, no contra el histórico. **Matiz añadido el 2026-07-20:** ese iMessage sí convierte bien — 76 clics con solo 136 interacciones (55,9 por 100), mejor que cualquier mapa. Su problema nunca fue convertir, era que el subtipo A alcanza el doble.
- 🔴 **C NO ESTÁ "MUERTO CON UN 0.76x": ESA CIFRA ERA DE 24 HORAS (corregido el 2026-08-24).** Aquí ponía *"C está muerto con n=1, y ese n=1 es un 0.76x · 7.567 imp"*. Ese n=1 es el meme del perro del primer jefe del 15/07 (*"Tu informe de ventas resucita clientes muertos ✨"*) y la fila se rellenó el **16/07, un día después de publicarlo**. El cierre a mano del `historial-publicaciones` lo dejó en **2.16x · 21.761 impresiones · 67 clics**, que además son **117,5 clics por cada 100 interacciones, el mejor del histórico**. O sea: ni muerto ni flop, **medio**, y el mejor del pilar en conversión.
  - **La lección, que es la que se queda: un meme a las 24 horas no está medido, está empezando.** Ningún subtipo se declara muerto con menos de 7 días de reparto, y cualquier fila de esta tabla que venga de una medición de un día se vuelve a mirar antes de usarla para descartar nada.
  - **✅ RESUELTO EL 21/10 (el compañero de marketing): manda la BD, 193.382 impresiones y 146 likes.** El historial anotó 21.761 a mano el 14/08, cuando todavía se apuntaban cifras dictadas o a medio reparto; lo que la BD lee hoy de LinkedIn es la cifra buena. **Regla para cualquier discrepancia entre una nota del historial y la BD: manda la BD de hoy, sin preguntarle a nadie.** Con eso el meme del perro pasa la puerta de `post-workflow §4.4-REPETIR` y lo repite Iker el 21/10, a 98 días.
  - **Lo que sí sigue en pie pase lo que pase:** el registro de la viñeta tiene que pasar `images §0g` en el primer jefe y el tercer jefe. **Una viñeta MONA sigue fuera de esas dos cuentas**, y el propio historial anota que el perro dibujado fue lo que disparó la regla de voz por cuenta.
- **Ángulos de A ya gastados (no repetir el ÁNGULO, sí el subtipo):** escalera de seniority SDR→VP (13.61x, Iker) · par jefe/comercial con la calvicie del jefe (16.56x, Iker) · wojak antes/ahora de la caja de herramientas (16.62x, el primer jefe).
- **Cambios corporales aún SIN usar por nosotros:** ojeras, encorvamiento, sudor. 🔄 **03/11: el peso SÍ está usado**, y en la misma escalera por cargo: Iker 01/09 (226.456, la referencia de la cintura de Mundorf) y el wojak del primer jefe (05/06). Antes de proponer peso a Iker, otra escalera de la cintura repite eje y rasgo. La calvicie está muy vista en nuestras cuentas; el motor no es la calvicie, es que **duela y sea legible a miniatura**. 🔄 **02/11 (hipótesis de novedad, sin medir):** la calvicie ya va tres veces en la cuenta de Iker; la tercera (30/10) se quedó en 12.723 impresiones y 2,4 likes por 1.000, contra 6,8-13,7 de sus otros memes de octubre. El siguiente desgaste lleva otro rasgo.

- **MOTOR A — cambio corporal progresivo** que DUELE y es LEGIBLE a tamaño miniatura, montado sobre una **jerarquía de roles de ventas B2B** (no una timeline de una persona).
  - Validados (**ratios verificados en vivo contra la BD, 2026-07-14**): **"El cold calling no ha muerto" 16.45x · 168.9K** (calvicie progresiva del JEFE panel a panel) · **"Subir en ventas siempre pasa factura" 13.52x · 138.8K** (calvicie; esta skill decía **3.7x**, que era falso: es nuestro 2º mejor post de todos los tiempos) · **wojak antes/ahora Chad→soyjak 16.56x · 165.5K** ("caja de herramientas engorda", EL mejor post, calco de plantilla viral).
  - ⚠️ "5.2x Coge el teléfono" y "5.37x ojeras / IA roba el sueño" **NO aparecen en la BD como outliers** con esos ratios: o son otros posts, o el dato venía de memoria. No los cites hasta reverificarlos.
  - **Lo que enseñan las imágenes reales** (revisadas una a una el 2026-07-14): el 16.45x NO dibuja una escalera de roles — son 4 paneles del MISMO par jefe/comercial repetido, y lo que progresa es la calvicie del jefe mientras el comercial pone excusas. La jerarquía de roles vive en el TEXTO, no en la imagen. El 16.56x es un calco fiel de plantilla wojak (línea B/N, nada de paleta Neety salvo detalles naranjas). Confirma `images §6`: **la fidelidad al estilo del original manda sobre la paleta de marca.**
  - Cambios que funcionan (duelen + legibles): calvicie, ojeras, peso, encorvamiento, sudor.
  - Cambios que NO (probados y flopearon): canas (no duele — lee como madurez/sabiduría; y no es legible a miniatura). Sospecha de la misma familia: barba encaneciendo, gafas de leer, "aire distinguido".
  - Los 4 ingredientes: (1) jerarquía/cadena de roles B2B en una imagen (no timeline de una persona), (2) cambio corporal universal dibujado que DUELE + es LEGIBLE, (3) punchline tipográfica citable ("Nadie. Llamó. Al. Cliente."), (4) el chiste INCLUYE al lector, no le ataca.
- **MOTOR B — screenshot documental creíble** (parece 100% real: factura, banco, iMessage, calendario, CRM) que carga una CIFRA-deseo o una tensión personal + un giro/punchline.
  - Validados: factura Claude 5.000€ (6.8x), iMessage "El de Ventas" con "5,3M visualizaciones" + "te arruino el trimestre" (7.9x · 80.9K — TOP en imps del periodo, y llevaba link de agendar en spam ninja sin matar alcance — y ADEMAS convirtio: 76 clics, 55,9 por 100 interacciones, mejor que cualquier mapa), "49€ vs Claude" captura de banco (3.92x).
  - La credibilidad está en que el FORMATO calca una pantalla real reconocible, NO en que el dato sea literalmente cierto (la métrica del iMessage era inventada).
  - Un screenshot SIN cifra/tensión es un anuncio → techo de producto ~0.4x (captura de UI de producto 0.4x).

**REGLA CLAVE nueva — texto de meme CORTO.** El motor es la IMAGEN. Cuando la imagen es el meme, el texto que la acompaña es **corto y punchy (3-6 líneas), nunca un ensayo**. (Flop: "El jefe / El líder / El comercial con IA" 0.4x — imagen de meme válida arruinada por un cuerpo largo tipo artículo.) Si el insight es largo: o cortas el texto a saco, o usas otro formato (lead magnet / mapa / insight) para la versión larga.

**Filtro de 4 puntos antes de publicar un meme** (mín. 3 de 4 fuertes): ¿jerarquía de roles B2B? ¿cambio corporal dibujado que duele + legible (o screenshot documental con cifra/tensión)? ¿punchline citable? ¿el lector ríe CON nosotros, no atacado? Si solo pasan 1-2 → no publicar, avisar y proponer cómo añadir motor.

**Calcar referencias (el caso normal del meme):** el usuario pasa un enlace a un post-meme de LinkedIn; cópialo fielmente (layout, paneles, escena, expresiones, mecánica cómica). El estilo de dibujo NO: sale siempre en ilustración plana minimalista, aunque la referencia sea foto o 3D (`images §0a-DIBUJO`, Iker 01/10). Cambia: paleta Neety **+ detalles de marca** (corbatas naranjas, props), textos traducidos al español con tipografía Bricolage/Switzer (🔄 02/11: antes ponía *"+ palabra naranja"*; desde el 30/10, en el meme no va palabra naranja salvo que la referencia ya lleve una palabra de color, `images §0a-FOCO`, A/B abierto), props específicos variados (café→otro café), y **roles en español genérico** (sin anglicismos, para industrial 50+). El resto se preserva. **Runbook operativo completo: `post-workflow §4.4`** (extraer texto+foto del enlace, traducir, iterar hook, cuerpo, spam ninja, y el output = texto + prompt de modificaciones de la foto; Claude NO genera la imagen).

### 4.4 · LEAD MAGNET (comment-gated)

**⭐ LA PALABRA CLAVE: SIEMPRE EN MINÚSCULAS Y SIN TILDES (2026-07-17).**
- **Minúsculas.** `comenta "auditoria"`, nunca `"AUDITORIA"`. Un CTA en mayúsculas es el patrón que LinkedIn asocia a spam, y un post que pide comentarios masivos ya va de por sí a tiro de que nos capen el alcance. No le regales la señal.
- **Sin tildes.** La escribe a mano gente desde el móvil. Si la palabra lleva tilde, media lista la comenta sin ella, el filtro de la herramienta no la reconoce y **ese lead se pierde en silencio**, que es el peor modo de fallo posible: no da error, simplemente no aparece. Elige siempre una palabra que no tenga.
- Lo vigila `validar-post.py --pilar leadmagnet`.

> ## ⭐ LOS 2 SUBTIPOS DE LEAD MAGNET (taxonomía medida, 2026-07-16)
> Igual que PELOTEO se abre en mapa / "Los 10" y MEME en cuerpo / captura / viñeta, el lead magnet tiene **dos variantes** y no se comportan igual:
>
> | Subtipo | Mecánica | Lo mejor / lo peor |
> |---|---|---|
> | **DM · privado** | Comenta la palabra → le mandamos el recurso **por privado** | 9.93x (vibe prospecting, 632💬) · 4.56x · 4.11x · 3.34x — **es el motor de leads** |
> | **PÚBLICO · en comentarios** | Comenta la palabra + algo suyo → **el valor se entrega ahí mismo, en público** | **8.55x** (desmonto perfiles, 483💬) vs **0.44x** (traductor cringe, 12💬) |
>
> **⚠️ EL PÚBLICO SOLO FUNCIONA SI DAS VALOR DE VERDAD, Y LA DIFERENCIA ES DE 19×.** Los dos son la misma mecánica y el mismo autor:
> - ✅ **"Hoy desmonto perfiles gratis"** (8.55x · 483💬): entras a SU perfil y le das **3 mejoras concretas**. Se lleva algo que vale dinero, gratis y delante de todos.
> - ❌ **"Hoy traduzco tus comentarios al idioma del vendedor más cringe"** (0.44x · 12💬 · 1.248 impresiones): le devuelves **un chiste**. No se lleva nada. Nadie comenta para recibir una broma.
> - **El test:** ¿lo que le devuelvo en el comentario **le sirve para vender más mañana**? Si es solo gracioso, es el traductor y flopea.
>
> **⚠️ LA DUDA DEL LINK, RESUELTA: el público NO renuncia a los leads, los mueve al privado.** El miedo es "si el valor va en comentarios y no hay enlace, no hay lead". Falso: **los 483 comentarios SON los leads** — 483 personas levantando la mano y diciendo su sector. Lo que falta no es un link en el post (rompería la regla del UNO, `§4.5`), es **el DM**.
> - **El híbrido, que ya está montado en la herramienta:** `backend/src/services/replyGenerator.ts` tiene un modo `leadMagnet` que **responde en público Y confirma el envío por privado** en el mismo gesto. El público conserva el motor (valor gratis a la vista → comentario), y el enlace viaja por el privado, donde no compite con nada.
> - **Reparto:** el DM es la vía **directa** de leads; el público es la vía de **autoridad + alcance** que genera la lista a la que DMear. No compiten: se encadenan.
**Outliers reales (BD en vivo, 2026-07-14):** "vibe prospecting" (el primer jefe) **9.85x · 632 com.** · "desmonto perfiles" LIVE (Iker) **8.52x · 483 com.** · "llaves a Claude" (el primer jefe) **4.52x · 285 com.** · "llaves a Claude" (Iker) **4.10x · 232 com.** · "Claude cazar leads" (Iker) **3.33x · 183 com.** · "he reunido todo para prospectar" (nov-2025) **3.09x · 177 com.**
⚠️ Esta skill decía **9.13x** para "desmonto perfiles": es falso, son **8.52x**. El techo real del pilar es **9.85x**.
**Firma de engagement del lead magnet: los COMENTARIOS, y casi nada más.** Mira los likes: 95 y 116 en los dos mejores, con 632 y 483 comentarios. Y **5-6 reposts**, los más bajos de todos los pilares. Un lead magnet con muchos likes y pocos comentarios ha fallado, por bien que se lea.
Corre estas puertas EN ORDEN:
1. 🔄 Superado en parte el 26/08 por `post-workflow §4.5.0-COMPETENCIA`: en la MISMA cuenta el tema no vuelve antes de ~90 días y con ángulo nuevo. **Frecuencia: ⚠️ REVISADA (2026-07-14) — la "fatiga" NO existe en nuestros datos.**
   Aquí ponía: *"mín. 1 cada 2 SEMANAS por cuenta. Nunca dos seguidos en la misma cuenta; nunca solapar dos cuentas el mismo día/semana. (3 lead magnets en 3 días hundió el alcance por fatiga)"*. **Contrastado contra la BD y es falso.** La prueba que lo mata: **Iker publicó lead magnet el 27-may (0.59x · 20 com.) y OTRO el 28-may (8.52x · 483 com.)** — días consecutivos, misma cuenta, y el segundo es el 2º mejor post del histórico. Con fatiga eso es imposible.
   **Los 5 flops de junio se explican TODOS por ángulo o mecánica, ninguno por frecuencia:** arsenal 0.64x y biblia 1.20x (entregable genérico, ya muerto) · "destripo" 0.21x (verbo pasado, §2.9) · "traduzco comentarios" 0.43x (sin valor real) · 18-jun 0.57x (el CTA pedía "+ tu mes de cumpleaños", variante ya descartada por tono).
   **Regla nueva:** no hay puerta de frecuencia dura. **Un lead magnet flopea por su ÁNGULO y su MECÁNICA, no por cuándo se publicó.** Puedes tener lead magnet en las 3 cuentas la misma semana en días distintos (es lo que exige la rotación 3×3 de `post-workflow §8.2`). Lo mismo pasa con los mapas: el primer jefe el 28-abr (3.69x) e Iker el 30-abr (7.11x), dos días de diferencia y los dos bien.
   **Lo único que sí vigila:** que el ángulo no se parezca al del último de esa cuenta, y no repitas la misma PALABRA de CTA. Si dudas, la energía va en el ángulo, no en el calendario.
2. **Topic específico y auto-intrigante.** El genérico "todo mi material en una caja" está MUERTO (biblia 1.2x, arsenal 0.63x): comentan pero LinkedIn no amplifica. Solo si el topic ya pica solo Y el entregable es UNA cosa concreta.
3. **Entrega LIVE en comentarios** (audit/roast/consejo one-liner) bate al PDF (**8.52x · 483 com. vs 4.10-4.52x · 232-285 com.**) porque la recompensa es pública, personalizada e inmediata → loop de comentarios. Sanity-check: el entregable live tiene que dar VALOR REAL al que comenta, no ser un chiste a su costa ("traduzco tu comentario al vendedor más cringe" flopeó — sin valor + palabra "cringe" aliena al senior).
4. 🔄 Superado el 05/08 por `post-workflow §4.5.0-CTA` y `§4.5.0-CTA-CERO` (18/08): en el texto no va ningún "Comenta la palabra X" ni petición de acción; el Comenta "palabra" va DENTRO de la imagen (`§4.5.0-CTA-IMAGEN`). Se conserva como registro: **CTA explícita:** fórmula literal **"Comenta [X] + [Y]"**. X = palabra atada al recurso ("GUÍA", "PLANTILLA", "SISTEMA", "CHECKLIST"). Y = algo de esfuerzo mental mínimo (su sector, su CRM, su color favorito). Las formas implícitas ("dímelo abajo", "levanto la mano", "X aquí abajo") están DEPRECADAS — hundieron el conteo de comentarios en dos A/B independientes.

### 2.5b · LAS CIFRAS IMPARES Y CUMPLIBLES — EN TODO EL POST, NO SOLO EN EL HOOK (2026-07-21 · ámbito ampliado 2026-08-13)

> ⛔ **EL TÍTULO DECÍA "DEL HOOK" Y ESO ERA EL FALLO.** Iker, 13/08, sobre el meme del 14/08: *"¿por qué si te he dicho como regla general que los números impares siempre son mejores me has puesto 'plantarte en su portal a las 8'?"*. La cifra estaba en el cuerpo, no en el gancho, y yo leí el título en vez de la regla. **Es GLOBAL: cualquier cifra que ELIJAMOS nosotros, en el gancho, en el cuerpo, en el cierre o dentro de la imagen, va impar.**
>
> **La frontera, que es lo único que hay que tener claro:** se aplica a las cifras que **elegimos**, no a las que **verificamos**. Un dato real no se toca jamás para que quede impar — eso sería inventarse el dato, que es la línea que no se cruza (`aboutme`). Si Navarra exporta 9.444,2 M€, van 9.444,2. Si el mapa tiene 12 empresas, son 12.
> - **Elegida** (va impar): la hora de una escena, el nº de puntos de una lista, "las 25 empresas", un plazo, una edad inventada.
> - **Verificada** (va como es): exportaciones, facturación, nº real de menciones, impresiones, porcentajes con fuente.
> - **Caso del 14/08:** *"Plantarte en su portal a las 8"* → **a las 9**. El equipo: *"a las 7 de la mañana o a las 5 lo veo excesivo, pero a las 9 sí"*. O sea que impar **y** creíble: el realismo manda sobre la manía del impar, y de los impares creíbles se coge el que mejor suene.

**Impares.** Esta medido fuera que los numeros impares generan mas clics que los redondos: 25 se lee como una cuenta real, 50 como una estimacion de marketing. `§2.5` limitaba a UNA cifra en el hook pero no decia nada de que cifra. **No lo teniamos escrito en ninguna receta.**

**Y cumplibles.** La cifra del hook es una PROMESA operativa, no un adorno:
- Si prometes 50 y en el sector mas pobre salen 18, **el post ha mentido** y lo descubre justo quien te comento.
- Antes de fijar el numero, calcula cuanto tarda producirlo. Referencia real: un mapa de 20 empresas **verificando ademas personas y su actividad en LinkedIn** lleva cerca de media hora. Sin ese filtro, solo empresas que encajen, es una busqueda y ya.
- **Elige el numero que puedas cumplir en el PEOR caso**, no en el mejor.

❌ 2026-07-21: primer borrador con "las 50 empresas". Par, y encima 50 listas por sector con Unipile no salen en un dia.
✅ Corregido a **25**: impar, creible, y producible sin que Unipile se atragante.

#### ⛔⛔ 2.5b-VARIAR · IMPAR NO ES REPETIR EL MISMO IMPAR (2026-10-14) — GLOBAL
> **Iker, sobre la historia de los kilómetros:** *"37 llamadas, 3 horas, 3 cafés, parece un poco falso… prioriza otros números, el 1, el 5, el 3, el 7. El 9 me gusta menos"*.
- Las cifras que ELEGIMOS en un mismo post van impares **y distintas entre sí**: se rota entre 1, 3, 5 y 7 (y sus decenas, 15, 25, 37…), sin repetir terminación. Tres treses seguidos se leen como inventados aunque cada uno sea impar.
- **El 9, solo si no hay otro que encaje** (preferencia de Iker, sin medir).
- Quedó `15 llamadas` · `a las 7` · `a 3 horas` · `un café` (el `un` es artículo, no cifra).
- Los datos verificados no se tocan. **Mecanizado** como aviso en `validar-post.py` (`Cifras ELEGIDAS variadas`).

#### ⛔⛔ 2.5b-SUSTANTIVO · LA CIFRA NUNCA VA SOLA: SIEMPRE CON LO QUE CUENTA (2026-08-26)

> **Iker, sobre la 2ª línea del ninja del 26/08:** *"me gusta mucho porque es corta, pero aun así: `el 24 de septiembre juntamos 80 en Donostia`… ¿80 qué? ¿80 personas, 80 números? Hay que ser explícito también"*.

**El vicio, y es MÍO y tiene causa conocida:** el ninja tiene un tope de **55 caracteres por línea** (`§4.4b`), y **la forma más barata de recortar es tachar el sustantivo que va detrás del número**. La frase sigue siendo gramatical, el validador la da por buena y **el lector se queda preguntando qué son 80**. Es exactamente el mismo error que `§2.2d-CORPUS` el mismo día: ahorrar una palabra en la única línea donde no se puede dudar.

**LA REGLA: toda cifra lleva pegado el sustantivo de lo que cuenta.** `80 nombres`, `500 llamadas`, `12 empresas`, `3 reuniones`. Nunca `80` a secas.

**⛔ Y EL TOPE DE CARACTERES NO ES UNA EXCUSA: se recorta por OTRO lado.** Si no cabe, se quita un artículo, una preposición o el complemento de sitio (`§2.9c`), **nunca la palabra que dice de qué estamos hablando**. En el caso real cupo entero: `juntamos 80 en Donostia` (44 car) pasó a `juntamos 80 nombres en Donostia` (52), y sigue por debajo del tope y por debajo de la línea de arriba.

##### ⛔⛔ 2.5b-EXPLÍCITO · Y NO ES SOLO LA CIFRA: ES CUALQUIER PALABRA QUE QUITA UNA DUDA (2026-08-27)

> **🔄 11/11 · En el gancho se sabe sin deducir quién hace cada verbo.** *(criterio de claridad, sin medir)* Un infinitivo o un gerundio sin sujeto pegado a `me` deja dudar de quién actúa: `Un director me paró la venta solo con pedirle clientes a ChatGPT` se puede leer como que los pedía quien publica. Se pone el verbo con su sujeto (`con los clientes que le da ChatGPT`) y, si el cuerpo sigue, la línea 2 lo repite (`Él le había pedido…`). La duda pesa más cuando la confusión nos deja mal (que usamos el chat que el post desmonta). Se contesta en la clave `explicito` de `--criterio`.

> **⚖️ El límite (2026-10-27): explícito es lo que le quita una duda AL LECTOR, no lo que nos justifica a nosotros.** Antes de añadir un dato, pregúntate qué gana el lector con él. Si solo sirve para demostrar de dónde lo sacamos, sobra. **Y lo que nos pone en riesgo no se escribe aunque sea verdad:** que una cita de un cliente o de una empresa que nos estaba valorando sale de una demo, una reunión o una llamada de venta (se lee como que contamos lo que nos dicen en privado). Caso: `Se lo oyó mi socio en una demo` en la historia del tercer jefe del 27/10, que además sonaba mal; quedó `Mi socio le preguntó qué le faltaba para llegar.` Regla en `post-workflow §4.6` punto 1b-TER y fallo en `validar-post.py`.

> **Caso del 30/09 (El equipo: *"siempre sueles fallar en lo de ser explícito"*):** en la historia de la alarma escribí `en Neety Forward` dando por hecho que se sabe qué es. Un nombre propio nuestro va con su categoría pegada: `el evento Neety Forward`, `@Neety, nuestro software`. **🔁 Reincidido el 15/10** (`nos lo contó en Neety Forward` a secas, en la entrevista de Telmo): **mecanizado** como fallo duro en `validar-post.py` (`Neety Forward va con su categoria`). Y `software` ya no: `@Neety, nuestra herramienta` (`brand-voice §2b`). Lo mismo que `anuncio` en el gancho: la palabra que dice qué es la cosa se escribe.

> **El equipo:** *"falta explícitamente tal cual poner que vamos a hacer un evento, y encima presencial. Elena pone que el 1 de abril van a hacer una sesión live. Hay que ser más explícito, y últimamente te está costando, y no hay que dejar la duda ni confusiones, porque nuestro público es mayor y se pueden confundir"*.

**La regla de aquí arriba era del SUSTANTIVO DE UNA CIFRA. El vicio es más ancho y es siempre el mismo: por caber en el tope de caracteres, tacho la palabra que quitaba la duda.** El validador la da por buena porque la frase sigue siendo gramatical, y el lector se queda adivinando.

**El caso:** el ninja decía `El 24 de septiembre abrimos 80 plazas`. **No dice que sea un evento, ni que sea presencial.** Un director de 55 lee eso y no sabe si es un webinar, una lista de espera o una promoción. La referencia sí lo dice — *"we are doing a **live session**"* — y nosotros nos lo habíamos comido.

**LO QUE NUNCA SE TACHA, por familias:**
| se tacha | NUNCA se tacha |
|---|---|
| artículos, preposiciones, complementos de sitio que el cuerpo ya sitúa (`§2.9c`) | **el sustantivo de una cifra** (`80 plazas`, no `80`) |
| adjetivos de sector que encogen alcance (`§2.3b`) | **qué COSA es** (`un evento`, no `abrimos`) |
| la aclaración de lo que ya se entiende | **el FORMATO cuando cambia la decisión** (`presencial`, `en directo`) |

**⛔ Y el tope de caracteres no es la excusa, es la CAUSA.** Si no cabe en el ninja, **la palabra que quita la duda no se recorta: se sube al CUERPO**, que es donde tiene sitio. Es lo que hace la referencia — Elena dedica un párrafo entero a explicar el evento y deja el enlace para el final —, y es lo que se hizo aquí: `El 24 de septiembre montamos un evento presencial en Donostia.` va como línea de cuerpo, y el ninja remata con la fricción.

**El test antes de entregar:** dale el post a alguien que no sabe nada de esto. **¿Puede quedarse con una pregunta?** Si sí, esa pregunta es la palabra que has tachado.

**⭐ Y el sustantivo bueno no es el genérico, es el que RECOGE la línea de arriba.** Aquí `personas` habría sido correcto y plano; **`nombres` engancha con `el nombre de dentro no` de la primera línea**, así que la cifra deja de ser un dato de aforo y pasa a ser el remate del chiste: lo que no consigues de uno en uno, ahí está 80 veces.


---

### 2.2b · COMO SE ROBA UN OUTLIER: VEHICULO vs CONTENIDO, Y SER EL SEGUNDO MEJOR (2026-07-21)
> **Esto aplica a TODOS los pilares, no solo al meme.** Estaba escrito solo en `post-workflow §4.4` y por eso en un lead magnet se rompio cuatro veces seguidas el mismo dia.

**Buscamos outliers para extraer su vector viral, copiarlo, adaptarlo a ventas y MEJORARLO. No para inspirarnos.** El objetivo no es ser el primero en inventar algo: es ser **el segundo mejor**, que llega despues y lo hace mejor.

#### 🗺️ 2.2b-CAPAS · LAS TRES CAPAS DE UNA REFERENCIA, Y LAS TRES SON GLOBALES (2026-08-06)
> **Índice único.** Iker preguntó si lo de capturar la esencia ya era global **para todo: lo visual de la foto, el texto del post y el texto que va DENTRO de la foto**. Lo estaba, pero repartido en tres sitios y con el inventario visual viviendo dentro del runbook del meme. Aquí quedan las tres nombradas juntas para que no se pierda ninguna. **Aplican a CUALQUIER pilar que parta de una referencia** (`working-preferences §0c-BIS`).

| Capa | Qué se calca | Dónde está el detalle |
|---|---|---|
| **1 · Lo VISUAL de la foto** | Inventario de lo que SE VE, literal: objetos, personas, gestos, composición. Si hay un tatuaje, hay un tatuaje. **Nunca mi teoría de por qué funcionó** | `post-workflow §4.4-ESENCIA` |
| **2 · El TEXTO del post** | Palabra por palabra, y además **medido**: longitud del gancho, nº de frases, emoji y dónde vive, longitud total, bloques y ritmo | `§2.2b-MEDIR` (aquí abajo) |
| **3 · El TEXTO de DENTRO de la foto** | También palabra por palabra. **Las repeticiones del original son deliberadas y se conservan**; una pregunta sigue siendo pregunta; un sustantivo no se cambia por un primo suyo | `images §0b-TEXTO-REF` |

**La capa 3 es la que se me escapa**, porque para cuando llego a ella ya he vigilado el texto del post y bajo la guardia. El 2026-08-06 tenía el post perfecto y **cinco de las diez etiquetas de la imagen cambiadas**.

**Y en las tres, lo mismo: calcar es el SUELO, superarlo es la meta** (`§2.2`). Se mejora el verbo, el formateado y el ritmo; no se "mejora" cambiando el elemento que hacía el chiste.

##### ⛔ LA EXCEPCIÓN AL CALCO: TODO LO QUE SEA UNA FECHA SE ADAPTA A LA REALIDAD, NO A LA REFERENCIA (2026-08-06)
**Pasó de verdad:** el original de Daniel Disney lleva una lista `↳ Monday…Friday`, me quedé con ese ritmo de semana y escribí *"Y aún no es ni jueves"*… **en un post que se publicó un JUEVES.** Lo pilló Iker al subirlo y lo cambió a *"aún no es ni viernes"*.
- **Un día de la semana, un mes o una estación son DATOS, y los datos se verifican** (`aboutme`, la regla de no escribir una cifra sin comprobarla). Que el original diga miércoles no hace que nuestro miércoles sea verdad.
- **Se comprueba contra la fecha REAL de publicación**, no contra la de hoy si el post va programado para otro día.
- Vale para cualquier marca temporal: `lunes`, `a final de mes`, `en verano`, `esta semana`, `en enero`. Si el post se puede leer dos días después, mejor una marca que aguante (*"y ni siquiera es fin de semana"*).
- Mecanizado: el validador avisa si aparece un día de la semana o un mes en el cuerpo.

#### 📏 2.2b-MEDIR · LA ANATOMIA DE LA REFERENCIA SE MIDE, NO SE MIRA (2026-08-06)
> **⚠️ UNIVERSAL: vale SIEMPRE que partamos de una referencia, sea el pilar que sea** — meme, lead magnet, mapa, historia, newsletter, secuencia de email. Nacio remixando un meme y por eso el detalle esta en `post-workflow §4.4-MEDIR`, pero **la regla vive aqui**, igual que le paso a `§2.0` con el bucle abierto y a `§2.2b` con el vehiculo: escribirla dentro de un runbook es garantizar que se rompe en los otros cinco.

**`python scripts/anatomia-referencia.py original.txt mio.txt` ANTES de entregar, y su salida va en la entrega.** Copiar el motor y no medir la forma es lo que produjo esto el 2026-08-06:
```
ORIGINAL  hook 34 car | 1 frase  | emoji 🤣
EL MIO    hook 62 car | 2 frases | emoji 👇
```
El equipo: *"todo lo queremos validar en datos. En las referencias igual: analiza su ritmo, su lenguaje, sus conjugaciones, su longitud, sus emojis, todo. Y copiamos y mejoramos."*

- **Longitud del gancho.** El ingles dice lo mismo con menos, asi que hay margen, **pero no el DOBLE**.
- **Numero de frases del gancho.** Una frase es una frase; partirla en dos se carga el golpe seco.
- **El emoji se calca y se mira DONDE vive.** 🤣 anuncia broma y 👇 anuncia lista: cambiarlo cambia la promesa. Y si su 👇 esta en el cierre, no se sube al gancho.
- **Longitud total y numero de bloques.** 1.289 caracteres contra 773 es habernos dejado media publicacion.
- **El ritmo es donde SI les ganamos** (bloques de 2 y 3 en escalera, lineas sueltas). Su ritmo puede ser peor que el nuestro; su gancho y su longitud, no.
- **Lo que NO se calca se declara en la entrega**, para que sea una decision y no un descuido.

#### ⛔ 2.2b-SIMBOLOS · LOS SIMBOLOS DEL ORIGINAL SON ENVASE: SE PONEN LOS DE LA CASA (2026-09-29) — GLOBAL
> *"Este tipo de variedad, por ejemplo la tontería de las flechas, tendrías que ser tú capaz de hacerlo también. Quiero que seas tan perfeccionista como yo, de hasta fijarte en los símbolos"*.

**El caso:** el meme de Iker del 29/09 calcaba bien la idea, el gancho y la lista de Dachi Beberashvili… **con sus guiones**. Iker los cambió a mano por flechas: *"para que no sea tan copia"*. Ya estaba escrito en `post-workflow §4.4` (*"¿esto es lo que hizo volar al post, o es solo cómo lo tecleó su autor?"*), pero nunca lo había aplicado a los signos.
- **Se calca QUE haya lista, cuántos ítems y en qué orden. Nunca el símbolo.** Guion, viñeta `•` o asterisco → **`→`** (la de los mapas y los memes) o, si la lista es numerada, **`1️⃣` / `1.`**.
- **Es el cambio más barato que existe para que no se note la copia**, y además es nuestra firma: el lector que nos sigue reconoce la flecha.
- **Vale para todo símbolo que no cargue el chiste:** marcadores, separadores (`———`), hashtags de cola (`#SalesHumor…`, que ya no calcamos). El emoji es otra cosa: si anuncia el tono (🤣, 👇) se mira DÓNDE vive (`§2.2b-MEDIR`).
- **Mecanizado** como fallo duro en `validar-post.py` (`Marcadores de lista de la CASA`), salvo con `--historico`.

#### El paso que se falla siempre: separar VEHICULO de CONTENIDO

| | Que es | Se hace con el |
|---|---|---|
| **VEHICULO** | El mecanismo que hace que funcione. No dice nada por si solo | **Se mantiene INTACTO** |
| **CONTENIDO** | Lo que se cuenta o se regala dentro | **Se cambia por su equivalente en ventas** |

**Meme de la calvicie (16.4x → remix del Mundial):**
- Vehiculo = la progresion visual de deterioro (los calvos). Sirve para cualquier tema, no significa nada solo. **Se mantuvo entero.**
- Contenido = subir de rol. **Se cambio** por los minutos de la final.

**Lead magnet de Guillermo Flor (12.3x → remix de la lista):**
- Vehiculo = *"te doy los nombres, ya filtrados, con su LinkedIn para escribirles"*. **Se mantiene entero.**
- Contenido = inversores (lo que necesita SU lector). **Se cambia** por empresas a las que vender (lo que necesita el nuestro).

**La pregunta que lo resuelve:** *¿esto que estoy copiando funcionaria igual con otro tema encima?* Si si, es vehiculo y no se toca. Si no, es contenido y hay que traducirlo.

#### Los 4 fallos reales del 2026-07-21, todos el mismo dia

1. **Diluir el contenido en una abstraccion.** Su lista de inversores la converti en "9 cargos que deciden una compra". Cargos genericos no son nombres. **El motor de ese outlier son los NOMBRES REALES**, y sin ellos no queda nada.
2. **Inventar lo que no estaba.** Meti "una provincia que nadie prospecta" cuando el original no habla de regiones. Si no esta en el original, no es la esencia: es mio.
3. **Sobre-especificar el ancla.** "50 empresas INDUSTRIALES" (ver `§2.3b`).
4. **Perder el punch del original sin poner el nuestro.** El suyo tenia tres golpes en 49 caracteres (*Ultimate · Active · Angel*); el mio tenia uno en 79.

#### Donde se SUPERA al original

**Se le gana en el punto donde el es debil, no añadiendo cosas al azar.**
- El manda **la misma lista a todos**. Nosotros la montamos **por sector, con Unipile**. Ahi esta la mejora, y es la misma palanca que hizo funcionar el 8.52x (critica personalizada de perfiles).
- Ojo con el reves: el flop del traductor de LinkedIn tambien era "personalizado" y no aporto nada. **Personalizar solo gana si lo personalizado tiene valor de verdad.**
- Y siempre se le gana en el envase: nuestro formateado, nuestros verbos, nuestras cifras impares, cero negrita Unicode. **Calcar es el suelo, nunca el techo.**

---

### 2.3b · EL ANCLA VA EN EL HOOK, LA ESPECIFICIDAD EN EL CUERPO (2026-07-21)

**El hook ancla a ventas AMPLIFICANDO el alcance al maximo. No al reves.** `§2.3` pide el ancla, pero no decia hasta donde apretar, y por ahi se cuela el error de siempre.

**El ejemplo que lo explica (Iker):** si pones *futbol* en el gancho, te limitas a quien le gusta el futbol. Si pones *deportes*, contienes a los del futbol Y a todos los demas. **Misma vinculacion, barrera de entrada mas baja, publico potencial mucho mayor.** Eso es lo que siempre buscamos.

❌ **Caso real (2026-07-21):** hook de lead magnet *"La lista definitiva de las 50 empresas industriales a las que vender…"*. "Industriales" sobra: fuera queda todo comercial que no venda a industria, y no gana nada a cambio.
✅ **Corregido:** *"La lista definitiva de las 50 empresas a las que vender este mes en tu sector"*. Ancla igual de fuerte ("vender"), alcance mucho mayor, y **"tu sector" hace que cada lector lo rellene con el suyo**.

**De donde viene el error, para no repetirlo:** nuestro ICP es industrial, asi que el reflejo es meter "industrial" en todo. Pero **el ICP define a quien queremos VENDER, no a cuanta gente queremos que le LLEGUE el post**. En el hook manda lo segundo. El industrial que lea "empresas" se da por aludido igual; el que vende software o servicios tambien, y ese ya no se pierde.

**Regla operativa:** despues de escribir el hook, coge cada adjetivo y pregunta *"¿esto deja fuera a alguien sin ganar nada?"*. Si la respuesta es si, fuera. La especificidad de sector, de region y de nicho **va en el cuerpo**, donde ya no cuesta alcance porque el lector ya ha entrado.

#### ⛔⛔ 2.3b-ESCENARIO · NO ES SOLO EL ADJETIVO: EL DECORADO DEL GANCHO TAMBIÉN ESTRECHA (2026-08-26) — GLOBAL

> **Iker, y lo sube él mismo a receta global:** *"está muy bien que nuestro público objetivo sean la mayoría industriales, por eso supongo que has puesto polígonos, pero eso está muy bien que lo mencionemos en el cuerpo. Al igual que en el peloteo regional, los clichés que se ponen en el gancho son los que maximizan el alcance, y luego los clichés superespecíficos de esa región ya se desarrollan en el cuerpo. Esto debería ser receta global, no solo para historia"*.

**Lo que faltaba, y por eso se coló:** `§2.3b` estaba escrita contra el **ADJETIVO** (*"50 empresas INDUSTRIALES"*) y contra la **JERGA** (*pipeline, SDR, B2B*). Nada decía del **SUSTANTIVO DE ESCENARIO** — el sitio donde pasa la escena —, que es la tercera vía por la que un gancho encoge sin que salte ningún check. **El caso (26/08, historia del primer jefe):** `vendí calendarios por los polígonos de Euskadi` dejaba fuera a todo el que no se imagina vendiendo en un polígono, y **no ganaba nada**: la escena del polígono se cuenta igual tres líneas después. Quedó en `vendí calendarios por Euskadi`, **17 caracteres menos, mismo concepto y el doble de gente que se ve dentro**.

**LA REGLA, y es la misma mecánica que ya usa el mapa:** el gancho lleva **el cliché GENÉRICO** que reconoce cualquiera; los específicos **se desarrollan en el cuerpo**. En un mapa el gancho dice *toro, txistorra y poco más* y el cuerpo dice *Landaben, la Ribera, las palas de los molinos*. **En cualquier otro pilar, igual:** el escenario amplio arriba, el polígono, la nave, el taller, la centralita o el comité, abajo.

| ⛔ en el gancho | ✅ en el gancho | dónde vive el específico |
|---|---|---|
| `por los polígonos de Euskadi` | `por Euskadi` | el polígono, en la línea 3 |
| `en una nave de Gipuzkoa` | `en Gipuzkoa` | la nave, en el cuerpo |
| `en el comité de compras` | `en la reunión` | el comité, en el cuerpo |

**Y el gancho NO pierde el ancla al hacer esto**, que es la trampa: se recorta el DECORADO, nunca el verbo de ventas. `vendí` se queda siempre; lo que se va es dónde lo vendí.

**LA PREGUNTA, una y en voz alta, sobre CADA sustantivo del gancho** (antes solo se hacía con los adjetivos): *¿esto deja fuera a alguien sin ganar nada?* Si el cuerpo ya lo cuenta tres líneas después, la respuesta es sí y sale.

**Mecanizado** como aviso de entrega en `validar-post.py` (`AVISO ENTREGA: ¿el gancho lleva un ESCENARIO que estrecha?`), que imprime la palabra encontrada. **Va de aviso y no de fallo duro a propósito:** hay ganchos donde el escenario ES el concepto y quitarlo mata el post, así que esto es criterio y el script solo obliga a mirarlo.

---

### 2.9b · LA CONJUGACION TAMBIEN SE ITERA, NO SOLO EL VERBO (2026-07-20)

`§2.9` manda iterar el verbo hasta el mas punchy. **Faltaba la mitad: el TIEMPO VERBAL cambia el impacto tanto como el verbo.** Nunca lo habiamos iterado.

- **El presente AFIRMA, el condicional PROPONE.** Para un hook, el presente suele ganar en rotundidad: enuncia un hecho general, no una hipotesis.
- **Salvo cuando el presente crea AMBIGUEDAD, y entonces gana la claridad.** Caso real: *"Todo comercial firma por serlo"* se puede leer literal (firmar un contrato) en un post lleno de cierres y contratos. *"Firmaria"* lo desambigua y ademas es lo idiomatico: en español nadie dice "firmo por eso", todos decimos "firmaria por eso".
- **Mezclar tiempos NO es un error si cada uno hace un trabajo distinto.** *"Todo comercial firmaria por serlo pero nadie quiere tragarse los 90 minutos"*: condicional = disposicion hipotetica, presente = hecho. Forzar la coherencia daria *"ninguno querria"*, que es feo y mas debil.

**El metodo:** una vez elegido el verbo, prueba sus conjugaciones en voz alta antes de cerrar el hook. Y vigila las repeticiones — el mismo verbo dos veces en un hook corto (*"quiere serlo pero nadie quiere tragarse"*) desgasta las dos apariciones.

---

### 2.10 · UNA O DOS ORACIONES EN EL HOOK, NUNCA TRES (medido 2026-07-20 sobre 224 posts)

**Medido, no opinado.** Tasa de outlier (ratio >= 3) segun cuantas oraciones tiene el hook:

| Oraciones | Posts | Outliers | Tasa |
|---|---|---|---|
| 1 | 166 | 14 | 8,4% |
| **2** | 53 | 9 | **17,0%** |
| **3** | 5 | **0** | **0%** |

**Las dos primeras valen. La tercera no ha funcionado nunca.** Cero outliers en cinco intentos.

**Por que tres es jugartela:** el hook tiene que caber entero en la vista previa de LinkedIn, en movil Y en escritorio, antes del "ver mas". Con dos oraciones vas holgado; con tres te comes el corte y el lector no llega al gancho. No es una regla estetica, es el limite fisico de lo que se lee.

**Los ganadores son MUCHO mas cortos que el tope.** El maximo tecnico son 210 caracteres, pero la mediana de nuestros outliers es **75 caracteres** (hook de 1 oracion) y **93** (de 2). Los mejores:

| Ratio | Oraciones | Caracteres | Hook |
|---|---|---|---|
| 16.4x | 2 | 59 | "El cold calling no ha muerto. Lo hemos enterrado en vida 👇" |
| 15.0x | 1 | 48 | "Tu informe de ventas resucita clientes muertos ✨" |
| 13.5x | 1 | 37 | "Subir en ventas siempre pasa factura." |
| 8.4x | 1 | 32 | "Esta es la vida del comercial 👇" |

**Si tu hook pasa de ~110 caracteres, sospecha.** No lo prohibe nadie (el 12.9x tiene 115), pero estas fuera de donde vive lo que funciona.

**Las dos formas validas:**
1. **UNA oracion corta y punchy** — *"Subir en ventas siempre pasa factura."* Es la mitad de nuestros outliers.
2. **DOS oraciones con punto en medio**, que hace de pausa dramatica, y conjuncion en la segunda si hace falta — *"El tiburon nos corono campeones del mundo. Todo comercial quiere serlo pero nadie quiere tragarse los 90 minutos de antes"*.

❌ **Caso real (2026-07-20):** *"Un tiburon nos corono campeones del mundo. Todo comercial quiere ser ese tiburon. Ninguno quiere los 90 minutos de antes."* Tres frases, 121 caracteres. **El validador dio 20/20** porque cuenta caracteres y saltos, no oraciones: esto es criterio, no script. Ademas repetia "tiburon" tres veces en dos lineas y desgastaba el remate del cuerpo.

**La mano abajo cierra bien** (`post-workflow §4.4` Paso 2): 2 de los 3 memes grandes de Iker la llevan, incluido el 16.4x, y marca justo donde el lector decide pulsar "ver mas". No es obligatoria si el hook cierra con otro emoji que funcione (el 15.0x cierra con ✨), pero es la opcion por defecto.

---

### ⛔ 4.4b-EMAIL · LO QUE SE ROBA DEL CORPUS DE NEWSLETTERS (2026-08-10)

Iker pasó un corpus real de correos (Isra Bravo, RunnerPro, Hugo López, Juan
Domínguez y 8 remitentes más) sobre cómo venden el enlace. **Ellos llevan años en
esto y nosotros empezamos ahora**, así que se roba — pero no entero: **tres de
sus movimientos chocan de frente con reglas que dio Iker**, y esos no se tocan.

#### ✅ SE ADOPTA

**1. La línea de debajo es la MÁS CORTA de las dos.** RunnerPro cierra sus dos
correos con una línea larga de valor y luego cinco palabras: *"Tu plan te está
esperando."* Una frase corta detrás de una larga cae como punto final. **Es la
excepción a la escalera del cuerpo** (`§3.2`, corto → largo): en el cuerpo,
escalera; en el cierre del enlace, al revés. Nuestros dos ganadores ya lo hacen,
pero por 3-4 caracteres (52→49 y 73→69), así que **va de AVISO en el validador,
no de regla dura**: sirve para desempatar.

**2. Regalar la victoria ANTES del enlace.** En los correos de RunnerPro el
lector se lleva algo aplicable sin pagar: a qué hora correr, beber antes de tener
sed. El enlace deja de ser el peaje de la información y pasa a ser *"y si quieres
el sistema entero, está aquí"*. El que no pincha se va contento y vuelve.

**⚠️ Y esto explica el hueco mapa-vs-meme mejor que ninguna otra cosa que hayamos
medido.** El mapa convierte a 0,315% y el meme a 0,151%, la mitad. **El mapa
REGALA**: 12 empresas con nombre y persona, más el enlace al mapa completo. El
meme solo regala una risa. Mismo enlace de agendar, misma casa, el doble de
clics. En un meme no hay lista que regalar, pero sí se puede regalar **el
criterio**: la frase que el lector se lleva y puede usar mañana.

**3. La transición no argumenta, entrega.** Isra pasa del cuerpo al enlace con
*"En este:"*, *"Hazme caso."*, *"Al tiempo."*. **El porqué era el correo entero.**
Nuestra línea del enlace hace el mismo trabajo y por eso tiene techo de 80
caracteres: no está ahí para convencer, está para abrir la puerta.

#### ➖ YA LO CUMPLÍAMOS (no es cambio, es confirmación)

**Sin verbo imperativo en la línea del enlace.** El corpus insiste en frase de
estado, no orden (*"El mapa ya está hecho"* en vez de *"Descárgalo aquí"*).
Revisados nuestros 6 últimos ninjas: **ninguno usa imperativo**, todos van en
primera persona del plural (*"te marcamos"*, *"te lo damos hecho"*). El verbo
punchy que pide la receta vive en el cuerpo, no en el cierre, que es justo lo que
recomienda el corpus. Nada que cambiar.

#### ⛔ SE RECHAZA, Y POR QUÉ

| lo que propone el corpus | por qué NO |
|---|---|
| **Una frase-puente FIJA, repetida siempre** (RunnerPro usa la misma en todos) | Choca con `SPAM_QUEMADO`. Iker, 2026-07-31: *"no puede ser que siempre me digas es dar con el que decide"*. En email el suscriptor te lee entero y la repetición crea firma; en LinkedIn el post nuevo tiene que **notarse nuevo**, que es para lo que existe. |
| **El nombre solo en su línea** (`Neety.`) | Choca con la regla dura **"el spam ninja NO nombra a Neety"**. Nombrar la marca convierte el post en publicidad encubierta, que es lo único que el ninja existe para evitar. |
| **Pregunta de seguimiento al final** (*"¿por cuántas salidas vas?"*) | Choca con **"si hay spam ninja, el cierre NO puede ser otro CTA"** (2026-07-20). En email el CTA de respuesta es gratis; en un post apila dos llamadas y rompe la regla del UNO. |
| **Anclar el precio acusando** (*"me estás robando"*) | No aplica: nuestros posts no mencionan precio. Guardado por si algún día lo hacen. |

### ⛔⛔ 4.4b-CLICS · LO QUE HACE QUE EL NINJA CONVIERTA (medido en clics reales, 2026-08-10)

Hasta hoy el ninja se juzgaba por cómo sonaba. Ahora tenemos los clics de cada
publicación y **cambian tres cosas**. El disparador: el meme del 06/08 fue el
único outlier de la semana (77.006 impresiones y subiendo, récord de reposts)
**y solo sacó 13 clics: 0,017%, el peor CTR del año con alcance real.**

**Qué convierte, por pilar** (solo posts con dato; los "0 clics" con 100.000
impresiones son huecos de la BD, no ceros, y están excluidos):

| pilar | posts | mediana clics | CTR mediano |
|---|---|---|---|
| **peloteo_mapa** | 10 | **84** | **0,315%** |
| peloteo_los10 | 3 | 17 | 0,122% |
| meme | 11 | 12 | 0,151% |

**El mapa es, con diferencia, el que más trae.** Los tres posts con más clics de
la historia de las 3 cuentas son mapas: 270, 231 y 226. Y el mapa del 04/08
(0,024%) es el peor mapa medido, 13 veces por debajo de su propia mediana — la
intuición de Iker de que "este mes el mapa ha convertido poco" es correcta.

#### 1. DÓNDE cae el enlace — en prosa, antes del carácter 650

> **🎚️ BANDA, NO GUILLOTINA (2026-10-20) — y vale para TODOS los topes que salen de una estadística.** Para meter el enlace en el 649 cambié `alguno salió corriendo` por `uno salió corriendo`, y `uno` sonaba a que señalábamos a alguien: *"por pasarnos 5 caracteres tampoco me importa… otra cosa es que me añadieses una oración, dos, cincuenta más… piensa con cabeza: una, dos o tres letritas no influyen tanto si el cambio perjudica la narración"*.
> - **Dos clases de tope, y no se tratan igual.** Los **físicos** (el corte del "ver más" en el gancho, los 55 de cada línea del ninja porque se parte en el móvil, el 80 de línea) son duros: un carácter de más rompe algo que se ve. Los **estadísticos** (este 650, salido de dos memes; los 700-780 de la historia) son una **banda**: dicen dónde rinden mejor nuestros posts, no qué pasa con tres letras más.
> - **La regla:** si para cumplir un tope estadístico hay que estropear una frase (una palabra peor, un matiz que se pierde, algo que se lee como indirecta), **gana la frase** mientras el exceso sea de unos pocos caracteres. Si son una o varias oraciones de más, entonces sí se recorta, y por lo informativo (`feedback la tijera no toca lo punchy`).
> - **Mecanizado:** `validar-post.py` da el enlace por bueno hasta el 650, avisa entre el 651 y el 700 (una oración corta) y solo falla pasado el 700.

De los 6 memes con dato, los 4 que ponen el enlace **antes del 511** dan
0,050-0,151%. Los 2 que lo pasan de **650** dan 0,042% y 0,017%. Son exactamente
los dos cuerpos más largos.

**El cuerpo largo en meme gana interacción y pierde clics.** No es un
contra-argumento al cuerpo largo — el del 06/08 es nuestro mejor meme del año en
engagement — es que hay que **subir el ninja**, no acortar el post.

⚠️ **Solo aplica donde el cuerpo es PROSA** (meme, historia, entregable). En el
mapa y en los 10 la lista de empresas empuja el enlace mucho más allá del 650 y
convierten igual (el mapa del tercer jefe del 14/07 lo pone en el 1.400 y saca 0,415%):
allí **la lista ES el contenido** y el lector la baja entera.

#### 2. CÓMO se presenta — bloque de DOS, el enlace en la segunda línea, corta

| forma | ejemplo | CTR |
|---|---|---|
| **dolor / promesa corta + enlace** | El tercer jefe 14/07: *"Llamar a 500 a puerta fría para que compre uno. Eso sí que es un secarral."* · *"Te marcamos quién va a comprar y cuándo. Tu comercial entra solo ahí: LINK"* | **0,415%** |
| todo fusionado en UNA línea larga | El primer jefe 07/07: *"Vender callado está bien, hasta que otro te roba el cliente. Nosotros te lo cazamos y tú solo cierras: LINK"* | 0,172% |

Iker, 2026-08-10: *"era mejor venderlo como lo vendíamos antes, en un bloque de
dos, pero que el enlace siempre esté en la segunda línea, que esa línea sea
corta y punchy"*. (🔄 Superado el 27/08 por `§4.4b-MOLDE`: las dos líneas ≤55 caracteres sin la URL y la 2 más corta que la 1; el tope de 80 que sigue es registro.) **La línea del enlace: máximo 80 caracteres sin contar la URL**
(la ganadora ocupa 69, la de 0,172% ocupa 101). El lector no lee la URL, lee la
promesa; si la promesa no cabe de un vistazo, no hace clic.

#### 3. QUÉ promete — identificar a la persona, no el momento

El ninja de 0,415% dice **"te marcamos quién va a comprar y cuándo"**: identifica
primero, el momento va detrás. El de 0,017% dice *"de montar esa lista nos
encargamos nosotros"*: no nombra a nadie.

Coincide con lo que dijeron los clientes en las reuniones: **lo que compran es la
identificación de la empresa y la persona; la señal y el momento son
secundarios.** Atacar el dolor del momento adecuado era el error viejo.

**Los tres están en el validador** (`Spam ninja: el enlace cae antes del
carácter 650` · `la linea del enlace es corta` · `promete IDENTIFICAR, no solo
el momento`), y los tres separan el mapa del 14/07 del meme del 06/08.

### 4.4b · SPAM NINJA — el BLOQUE DE DOS, vaya el enlace adonde vaya (CANÓNICO: estas reglas mandan en TODOS los pilares y en TODOS los destinos)
> Fuente única de verdad del spam ninja. Los runbooks (`post-workflow §4.2/§4.3/§4.4`) apuntan aquí; si algo choca, manda esta sección.

#### 🧱🧱🧱 4.4b-MOLDE · EL BLOQUE DE DOS ES **UNO SOLO** PARA TODOS LOS ENLACES. LO ÚNICO QUE CAMBIA ES EL ENLACE Y LO QUE SE DICE (2026-08-27) — CANÓNICO, LEER ANTES QUE NADA DE AQUÍ ABAJO

> **Iker, y es una auditoría de la receta, no una corrección de un post:** *"el spam ninja, ya sea para la web que sea, tiene que ser una receta global: el bloque de dos, y en todo lo que cambia es el enlace y lo que se dice"*.

**POR QUÉ EXISTE ESTA SECCIÓN, Y ES LA CAUSA RAÍZ DE UN FALLO QUE SE REPITIÓ TRES VECES EN UN DÍA.** Al corregirme el bloque del evento me justifiqué diciendo *"hay dos moldes y apliqué solo uno"*. **Esa frase era el síntoma: la receta permitía creer que hay dos moldes.** Y lo permitía por cómo está escrita:

| el problema | qué provocaba |
|---|---|
| la sección madre se titulaba **"SPAM NINJA — el link de agendar"** | con un enlace de Luma yo no me sentía dentro de ella y me iba a buscar otra receta |
| el molde estaba repartido en **8 subsecciones** (`-FORMA`, `-BLOQUE`, `-CLICS`, `-EXPLICITO`, `-PROMESA`, `-AUTOGOL`, `-EVENTO-CONTEXTO`, `4.4e`) | ninguna se leía como "el molde"; cada una parecía un caso |
| las reglas por DESTINO estaban mezcladas con las de FORMA | al cambiar de destino cambiaba de molde entero, en vez de solo lo que dice |

Es `working-preferences §0c-BIS` otra vez: **una regla universal guardada dentro de casos particulares se rompe en todos los demás.**

**EL MOLDE, Y ES ESTE SIEMPRE, VAYA EL ENLACE ADONDE VAYA:**

```
[línea 1] la CARENCIA, colgada de la broma del gancho     <= 55 car
[línea 2] la COBERTURA de esa carencia + ":" + {enlace}   <= 55 car, y MÁS CORTA que la 1
```

**LAS SIETE REGLAS DE FORMA (la 7ª desde el 07/10), que NO cambian nunca y no dependen del destino:**
1. **Dos líneas pegadas**, un solo salto entre ellas, nunca el enlace en línea suelta (`§4.4b-FORMA`).
2. **Las dos ≤55 caracteres** sin contar la URL, y la 2 más corta que la 1 (`§4.4b-FORMA`).
3. **La 1 nombra la carencia; la 2 la cubre y solo eso** (`§4.4b-BLOQUE`). La bisagra es un **demostrativo que recoge la línea 1** (`Esa parte…`, `A esa sala…`).
4. **La palabra del gancho va dentro del bloque** (`§4.4b` regla 3). Es el SUELO, no la forma: puede estar en cualquiera de las dos.
5. **El bloque se lee solo**, sin el post delante: ningún sustantivo sin su complemento (`§4.4b-EXPLICITO`).
6. **Un intensificador en la línea 2** (`§2.3d-ENLACE`): cuesta 4 caracteres y es la mejora más barata del post.
7. **⛔ Nunca pegado al bloque de menciones (2026-10-07):** si el post lleva lista de `→`, entre la última y el bloque del enlace va al menos una línea suelta con texto. Quien salta las menciones con el ojo se salta lo que va pegado. Criterio suyo, no medido (BD: 0,12% pegado contra 0,27% separado, n=4 y 11, p=0,17). Fallo duro en `validar-post.py`. Detalle en `post-workflow §4.0d` punto 6b.

**⛔⛔ 4.4b-VALOR · DÓNDE VA: SIEMPRE DESPUÉS DEL VALOR, NUNCA ANTES (2026-10-08) — GLOBAL.** Si el post tiene un bloque de valor (una lista numerada, las preguntas, los pasos, las menciones con `→`), **el ninja va detrás del último punto**, igual que en el peloteo va detrás de las menciones. El enlace se gana dando primero lo prometido. El caso: el ninja del compañero de ventas se subió por encima de sus 4 preguntas para cumplir el carácter 650, y se corrigió: siempre después del valor.
- **Con lista, el 650 no manda: manda el valor.** El 650 sale de memes en prosa; donde la lista ES el contenido (mapa en el 1.400 con 0,415%), el lector la baja entera.
- **"Adelantar" significa acercarlo al final del valor**, quitando lo que sobra entre la lista y el enlace, **nunca saltar por encima del valor**.
- **Mecanizado** en `validar-post.py` (`Spam ninja: va DESPUES del valor`): fallo duro si el enlace cae antes del último punto `1.`/`→`, y con lista el check del 650 se da por bueno.

**LO ÚNICO QUE CAMBIA POR DESTINO ES QUÉ SE DICE:**

| destino | qué CUBRE la línea 2 | extras propios |
|---|---|---|
| ⛔ **desde el 05/10: `https://neety.com/solicitar-demo`** (antes `recursos.neety.com/agendar/`, que ya es fallo en el validador; Iker: posts y correos, `aboutme §1`) | la identificación: a quién vender, quién firma dentro (`§4.4b-ORDEN`, `§4.4b-MUNICIÓN`) | antes del carácter 650 (`§4.4b-CLICS`) |
| `/correo/` | lo que se cuenta antes ahí que aquí (`§4.4e`) | va en plural y nunca de última línea (`§4.4e-QUIÉN`) |
| **Luma (evento)** | **la sala: quién está dentro y cómo se entra** (`§4.4b`, Grace Gong 11.6x/14.4x) | **una línea de contexto ENCIMA** (`§4.4b-EVENTO-CONTEXTO`) · la identidad va en `utm_source` (`§4.4b-UTM`) |
| página del mapa | el mapa que el post lleva nombrando desde el gancho | el ultra ninja, y ahí el 650 no aplica |
| **gate de un recurso** (`neety.com/academia/…`, desde el 28/10) | el recurso, con su nombre de cosa (`la presentación`, `la guía`) y qué se hace con él (`descárgate`) | **contexto ENCIMA, como el del evento:** qué es, de dónde sale y qué le resuelve al lector, escrito para quien nos lee por primera vez (`§4.4b-CONTEXTO`, que vale para todos los destinos) |


**⛔⛔ LA TABLA DE ARRIBA ES ABIERTA, Y ESO ES PARTE DE LA REGLA (2026-08-27).** *"Sea el enlace que sea, siempre se va a tener que meter con una manera de narrar igual: bloque de dos y siguiendo la narrativa del gancho. Obviamente tú luego tendrás que saber cada enlace para venderlo bien. La del evento es una casuística nueva que solo va a durar un mes, pero puede que en el futuro tengamos otro evento u otra cosa"*.

- **Un destino nuevo NO estrena molde.** Entra en la tabla con una fila que dice **qué cubre su línea 2**, y las 6 reglas de forma le aplican enteras desde el primer día. **Si algún día hace falta escribir un molde nuevo para un enlace, es que el molde está mal.**
- **⛔ Y aquí no se hardcodea ninguna URL, a propósito.** La tabla nombra **destinos**, no direcciones: el enlace base de agendar lleva meses sin cambiar, pero **el UTM cambia en cada publicación** (`§4.4b-UTM`, y su fecha sale del reloj: `§4.4b-UTM-FECHA`). Meter una URL completa aquí la convertiría en la de un post concreto y se copiaría con el UTM de otro día, que es justo el fallo que ya cometí el 27/08.
- **⏳ Y las filas caducan.** La del evento muere el 24/09 con su sección (`§4.4b-EVENTO-CONTEXTO`); la tabla se queda.

**⛔ Y EL ERROR QUE ESTA TABLA EXISTE PARA IMPEDIR:** que la información propia del destino ocupe el PAPEL de la línea 2. El aforo del evento es información del destino; **la línea 2 sigue siendo la cobertura**, y el aforo va dentro de ella formulado como respuesta:

```
⛔ Solo hay 80 plazas y las elegimos una a una:      <- ficha del destino
✅ A esa sala solo entran 80 personas y las elegimos: <- cobertura, con la ficha dentro
```

**EL TEST QUE LOS CAZA TODOS, y son diez segundos:** tapa el post, lee las dos líneas solas y hazte las tres preguntas. *(1) ¿La 1 dice qué falta? (2) ¿La 2 cubre eso y solo eso? (3) ¿La 2 valdría pegada a cualquier otro post nuestro?* Si la 3 es que sí, el bloque está roto aunque las otras dos pasen.

**Mecanizado** en `validar-post.py` (`Spam ninja: la linea 2 RECOGE la 1 (bisagra)`), que busca el demostrativo o la repetición de un sustantivo de la línea 1. Es la única pieza del molde que se puede comprobar sola, y es justo la que faltaba.

#### ⛔ 4.4b-SUELTO · EL ENLACE NUNCA VA SOLO EN SU LÍNEA (2026-11-19) — GLOBAL, todos los pilares y destinos, mapa incluido

**La regla:** un post no acaba nunca con la URL sola en la última línea, ni la lleva suelta en ningún otro sitio. El enlace va siempre con texto delante, en su misma línea (`…: https://…`), y al final del post, dentro del bloque de dos de `§4.4b-MOLDE` (línea de dolor arriba, frase con dos puntos y enlace abajo). En el mapa, el ultra ninja (`Mapa completo aquí: …`) ya cumple: lleva texto en la línea.

**Por qué:** el 19/11 una historia/evento salió con el enlace solo en la última línea, sin nada delante. No era una prueba: fue un despiste. La forma ganadora medida es el bloque de dos (`§4.4b-CLICS`: 0,205 % de CTR contra 0,069 % de la línea suelta), y un enlace sin frase no dice por qué pincharlo.

**Dueño:** check `Enlace NUNCA suelto en su linea` en `validar-post.py` (mira cualquier URL, también `lnkd.in`, porque el texto que se sube ya va acortado) y caso en `scripts/test-borradores-tumbados.py`.

#### 📣❌ 4.4b-EVENTO-EXPLICITO · EL POST QUE VA DEL EVENTO NO CONVIERTE. EL NINJA DENTRO DE OTRO POST, SÍ (medido 2026-09-14)

**Los tres `I’m attending` nativos de LinkedIn que se publicaron para el evento** (el primer jefe 11/08 y 24/08, el tercer jefe 26/08), contra los posts que llevaban el evento metido en un ninja:

```
Los 3 posts que VAN del evento ....   37 clics  ->   0 asistentes
El resto, con ninja dentro .......   370 clics  ->  15 asistentes
```

> **Un post cuyo tema es el evento trae clics de curiosidad, no de intención. El evento se vende DENTRO de un post que va de otra cosa.**

**No es una sorpresa, es la confirmación de algo que ya estaba escrito:** el post de evento del primer jefe del 11/08 tenía un gancho de refrán invertido buenísimo y **el cartel con fecha, nombre y patrocinadores de imagen** — *"se notaba que era una promoción desde el segundo 1"*, **0.47x** (`post-workflow §4.6-FOTO`). Aquello estaba medido en alcance; ahora lo está también en conversión.

**Aplica a cualquier destino, no solo al evento:** en cuanto el post entero es el anuncio, la puerta se cierra. El molde del ninja (`§4.4b`) existe justo para eso.

⚠️ **Matiz de honestidad:** en los `I’m attending` el enlace es la tarjeta nativa de LinkedIn, no un ninja escrito por nosotros, así que el formato no es exactamente comparable. Lo que está medido sin discusión es el resultado: **0 de 37.**

✅ **CONFIRMADO EN INSCRITOS POR UTM (22/09, validado por Iker):** los dos `I’m attending` con UTM (el primer jefe 24/08, el tercer jefe 26/08) y el **cartel de ponentes** del primer jefe del 18/09 suman **23 clics y 0 inscritos**. El cartel es el caso más claro: 0,494% de CTR, el 2º de su semana, y ningún inscrito. **Un post que va del evento trae clics, no inscritos.** La tabla completa de conversión del evento está en `post-workflow §4.4-CONVERSION-EVENTO`.

#### 🔗🔗 4.4b-UTM · TODO ENLACE QUE METAMOS EN UNA PUBLICACIÓN LLEVA UTM (2026-08-26) — GLOBAL

> **Iker, y lo pide como receta global:** *"todas las veces que metamos un enlace en una publicación, ya sea la web de la newsletter, la web de agendar o la del evento, añade siempre un UTM muy sencillo que indique de qué publicación de LinkedIn viene"*.

**El problema que resuelve, y llevaba meses abierto:** las tres webs a las que mandamos tráfico tienen analítica detrás, pero **sin UTM todo lo que llega de LinkedIn cae en la misma fila** y no se sabe qué publicación lo trajo. La herramienta guarda **un solo `link_url` por post** y LinkedIn no desglosa (`§4.4e`, aviso 3), así que el UTM es **la única forma que tenemos de atribuir un clic a un post concreto**.

**EL FORMATO, y es el mismo siempre:**
```
?utm_source=linkedin&utm_medium=post&utm_campaign={pilar}-{tema}-{ddmes}&utm_content={cuenta}
```
- **`utm_campaign` es el que importa** y se lee solo: `historia-euskadi-26ago` · `peloteo-malaga-12sep` · `meme-comerciales-03sep` · `leadmagnet-prospeccion-09sep`. **Pilar + tema en una palabra + día y mes abreviado**, todo en minúsculas, sin tildes y con guiones.
- **`utm_source=linkedin` no es opcional:** sin `source`, GA4 cuenta la visita como *referral* y la campaña no aparece donde se mira. Es la diferencia entre tener el dato y creer que lo tienes.
- **`utm_content` = la cuenta** (`unai`, `iker`, `asier`, `helena`, `angela`; `mario` queda solo en los enlaces ya publicados, su cuenta se dio de baja el 24/11). Es lo que permite ver qué cuenta trae los clics cuando el mismo concepto sale en varias.

**⚠️ NO CUESTA ALCANCE NI ESTÉTICA, y por eso no hay que negociarlo:** **LinkedIn reescribe el enlace a `lnkd.in/xxxxx` al publicar** (comprobado en nuestros propios posts en la BD), así que el lector nunca ve la cola de parámetros. Y el tope de 55 caracteres del ninja **se mide sin la URL** (`§4.4b`), o sea que la cola no roba ni un carácter de la línea.

**Dónde aplica:** los tres destinos de un post — `/agendar/`, `/correo/` (y `/newsletter/`) y **la página del mapa** —, y también **Luma**, que tiene su propia excepción aquí abajo.

##### ⛔⛔ 4.4b-UTM-FECHA · LA FECHA DEL UTM SALE DEL RELOJ, NUNCA DEL CONTEXTO QUE ESTABA LEYENDO (2026-08-27) — GLOBAL

> **El equipo:** *"me parece muy bien que en el enlace hayas metido los UTM, pero hoy es 27 de agosto: tienes que revisar muy bien y no hardcodear la fecha del UTM de ayer, sino la del día real en el que estamos hablando"*.

**Qué pasó:** entregué un post el **27** con `utm_campaign=meme-aura-26ago`. No lo inventé de la nada — **arrastré el `26` del `historial-publicaciones.md` que estaba leyendo**, donde los posts de esa semana son del 26. Y es el peor modo de fallo posible porque **el UTM no se ve en el feed**: LinkedIn lo acorta a `lnkd.in`, así que nadie lo revisa nunca más y el dato queda torcido para siempre.

**Por qué importa y no es un detalle de forma:** el UTM existe **para una sola cosa**, cruzar los clics de GA4 con la fila del historial. Con la fecha cambiada, ese cruce falla justo cuando alguien va a mirar si el post convirtió. **Un UTM con fecha mala es peor que sin UTM**, porque el sin-UTM se nota y el torcido no.

**LA REGLA, y son tres gestos:**
1. **La fecha se MIRA, no se deduce.** Antes de escribir el enlace, se comprueba el día real (`date` en la terminal). **Da igual qué fecha aparezca en el historial, en el chat o en el post anterior.**
2. **Es la fecha de PUBLICACIÓN, no la de redacción.** Si el post se escribe hoy para subirlo mañana en la franja de las 10 (`working-preferences §1h`), la fecha del UTM es la de mañana **y se dice en la entrega**, para que sea decisión y no descuido.
3. **Es un DATO y se trata como cualquier otra cifra del post** (`CLAUDE.md`, lo que no se negocia): se verifica contra la fuente. Aquí la fuente es el reloj.

**Mecanizado** en `validar-post.py` como **aviso** (`La fecha del utm_campaign es la de HOY`), que lee la fecha del sistema, saca la del `utm_campaign` de cada enlace y **canta las dos**. Va de aviso y no de fallo duro **porque el caso 2 es legítimo** y el script no puede saber qué día se sube; lo que sí puede es que la comparación salte siempre, que es justo el gesto que no hice.

##### ⛔⛔ LA EXCEPCIÓN DE LUMA: SOLO LEE `utm_source` (comprobado en su documentación el 2026-08-26)

**El fallo que casi cometemos:** la convención de arriba mete la identidad del post en `utm_campaign`… **y Luma no lee `utm_campaign`.** Su documentación es literal: *"Luma supports the `utm_source` parameter"*, y en **Insights → Top Sources** dice *"here you can define custom tracking links with a `utm_source`"*. Con `utm_source=linkedin`, el panel de Luma nos habría dicho "vino de LinkedIn", que es exactamente lo que ya sabíamos.

**LA REGLA, y son dos convenciones distintas según el destino:**

| destino | qué lee | cómo se escribe |
|---|---|---|
| **Nuestras webs** (`/agendar/`, `/correo/`, `/mapas/`) | GA4 nuestro | `utm_source=linkedin` + la identidad en **`utm_campaign`** |
| **Luma** | solo `utm_source` | **la identidad EN `utm_source`**: `utm_source={pilar}-{tema}-{ddmes}-{cuenta}` |

```
Nuestra web: ?utm_source=linkedin&utm_medium=post&utm_campaign=historia-euskadi-26ago&utm_content=unai
Luma:        ?utm_source=historia-euskadi-26ago-unai&utm_medium=post&utm_campaign=historia-euskadi-26ago&utm_content=unai
```
**En el de Luma se dejan los demás parámetros puestos aunque hoy no los lea nadie**, porque no cuestan nada y sirven el día que se active el Measurement ID (abajo).

##### 🌐 LA TERCERA SUPERFICIE: LOS BOTONES DE LUMA QUE VIVEN EN NUESTRA WEB (2026-08-27)

**El agujero que tapa:** el UTM de arriba solo cubre el clic que sale de un post. Pero el evento también se pide desde **botones dentro de nuestra web (entonces `recursos.neety.com`; desde el 22/11/2026 todo vive en `neety.com`)** (la banda de evento de los 12 mapas y las dos de `/agendar/`), y esos salían pelados: en el panel de Luma todos caían juntos como *directo* y no se sabía **qué página** había convencido al que se inscribe.

**Misma excepción de Luma, distinta identidad:** aquí la pieza no es el post, es **la PÁGINA**, y va igual en `utm_source` porque es lo único que Luma lee.

```
?utm_source=recursos-{pagina}&utm_medium=web&utm_campaign=recursos-{pagina}&utm_content={ubicacion}
```
- **`utm_source` = `recursos-{pagina}`** — `recursos-mapa-bizkaia`, `recursos-agendar`, `recursos-agendar-exito`. El prefijo `recursos-` es lo que separa de un golpe, en Top Sources, el tráfico de la web del tráfico de los posts (que llegan como `{pilar}-{tema}-{ddmes}-{cuenta}`).
- **`utm_medium=web`** — el equivalente de `post`. Es lo que distingue superficie: `post` · `web` · `dm` · `email`.
- **`utm_campaign` = la misma identidad que el source**, igual que en la fila de Luma de arriba: hoy no lo lee nadie, pero el día que se pague el Measurement ID el dato ya está puesto.
- **`utm_content` = la UBICACIÓN del botón dentro de la página** (`banda-mapa`, `banda-agendar`, `exito-solicitud`), porque una misma página puede tener dos botones al mismo evento con intención muy distinta. En `/agendar/` los dos NO son lo mismo: uno es el que no reserva llamada y el otro el que ya dejó su solicitud, así que **también llevan `utm_source` distinto** (`recursos-agendar` y `recursos-agendar-exito`), que es lo único que Luma desglosa.

**Aplicado el 2026-08-27 a los 14 enlaces que había** (12 mapas + las 2 bandas de `/agendar/`), en el repo `neety-resources`.

🔄 **22/09: EL BOTÓN HEREDA EL POST QUE TRAJO LA VISITA** (`neety-resources/assets/attr.js`, paso 1b, commit `3731959`). Con el source fijo, quien llegaba de un post a `/agendar/` o a un mapa y se inscribía desde el botón salía en Luma como `recursos-agendar`, **sin post** (2 inscritos del evento de septiembre perdidos así). Ahora, si la visita trae `utm_campaign`, el script lo pega al source del botón:
```
post → /agendar/?utm_source=linkedin&utm_campaign=meme-recepcion-16sep&utm_content=iker
botón → luma.com/...?utm_source=recursos-agendar--meme-recepcion-16sep-iker
```
- ✅ **Probado en producción por Iker el 22/09** desde el meme del 16/09 en incógnito: Luma recibió `utm_source=recursos-agendar--meme-recepcion-16sep-iker` (Luma reordena los parámetros, da igual).
- **En GA4 se ve con la medición mejorada, sin eventos nuestros:** evento `click` con *Dominio del enlace* que contiene `luma` y *Campaña de la sesión* como fila (cuenta hacia atrás si "Clics salientes" estaba activo). ⚠️ **Nuestros eventos `cta_evento` y `cta_click` NO llegan a GA4**: el contenedor `GTM-5WB7KCLM` (el mismo en neety.com y en recursos, una sola propiedad) solo reenvía `agendar_lead` y `cta_reunion` (leído del gtm.js publicado el 22/09). Para los informes fijos, evento `click_luma` creado en GA4 (solo cuenta desde que se crea). Un post que enlaza DIRECTO a Luma no pasa por nuestra web y GA4 no lo ve: ese lo cubre el `utm_source` del propio post.
- **El doble guion separa página y post**: en Top Sources de Luma se lee de qué página salió y de qué post venía. Sin UTM de origen, el botón queda como siempre.
- **No hay que tocar nada al escribir el post**: basta con que el enlace a nuestra web lleve su UTM normal (`§4.4b-UTM`). Tampoco al crear un mapa nuevo: el script lo cargan todas las páginas y corrige cualquier enlace a `luma.com`.
- ⚠️ **`/assets/*` va con caché `immutable` de un año:** cualquier cambio en `attr.js` exige subir el `?v=` en las 39 páginas, o los navegadores que ya lo tenían siguen con el viejo.

**⚠️ La trampa del bloque replicado:** la banda de evento de los mapas se edita en uno y se copia a los otros 11, y el `utm_source` lleva el slug de la región. **Copiar la banda sin tocar el slug atribuye Álava a Bizkaia y no lo nota nadie**, porque el enlace funciona igual. Va avisado en el comentario HTML de las 12 páginas.

##### ⛔⛔ Y LA REGLA QUE LO CIERRA TODO: **UTM SOLO EN LO QUE SALE DE NUESTRO DOMINIO** (2026-08-27)

> Iker, y la cazó él antes de que yo tocara nada: *"siempre y cuando esto no vaya a borrar los UTMs de publicaciones de LinkedIn que van a nuestra web … si no se borran y somos nosotros mismos que al haber hecho este cambio se van a borrar, entonces deshazlo"*.

**El siguiente paso parecía obvio y era el error:** si el botón de Luma lleva UTM, ¿por qué no los ~130 botones internos que llevan a `/agendar/` y a `/correo/`? Porque **GA4 reescribe la atribución de la sesión en cuanto ve `utm_*` nuevos en una URL de nuestro propio dominio.** El visitante llega del post del tercer jefe, pincha un botón interno etiquetado, y a partir de ese clic **todos sus eventos quedan atribuidos al botón, no al post**. No abre sesión nueva: sobrescribe la que había.

| enlace | ¿UTM? | por qué |
|---|---|---|
| **Sale a otro dominio** (Luma, y lo que venga) | ✅ **Sí** | no se carga ninguna página nuestra, no hay nada que sobrescribir |
| **Se queda dentro de `neety.com`** (antes `recursos.neety.com`) | ⛔ **NUNCA** | pisa el post que trajo la visita |

**Lo que SÍ se usa para medir qué página empuja a agendar o a la newsletter:** un evento al `dataLayer` con el origen, que no toca la URL. Vive en `assets/attr.js` como `cta_click` (`cta_destino` · `cta_origen` · `cta_texto`), y `/agendar/` conserva los suyos propios, más ricos (`cta_reunion`, `cta_evento`).

**🔧 Y de tirar de este hilo salió un agujero que llevaba meses abierto y no se veía:** `captureAttribution` — lo que decide qué `utm_source` se guarda con cada lead — **vivía solo dentro de `/agendar/`**, así que leía los `utm_*` de ESA URL. Quien llegaba de un post al mapa de Bizkaia y luego pinchaba *"Reservar 30 min"* aterrizaba en `/agendar/` con la URL pelada, y **su lead se guardaba como `directo`**. El post que lo trajo no aparecía en el panel. Arreglado el 27/08 sacando la captura a `assets/attr.js` y cargándola en las **38 páginas**: el primer contacto se captura donde de verdad se aterriza y `/agendar/` lo respeta, porque su `if (existing) return` ya estaba escrito.

**Comprobado en el navegador, no de oídas:** aterrizando en `/mapas/bizkaia/?utm_source=linkedin&utm_campaign=mapa-bizkaia-02sep&utm_content=asier` y navegando después a `/agendar/` con la URL limpia, la atribución llega intacta.

**🔒 DESDE EL 29/09 UN UTM DE POST NO SE PIERDE NUNCA (El equipo: *"no quiero que nunca se pierdan UTMs, para saber perfectamente qué genera cada post"*), `attr.js?v=4`.** El "primero de la sesión manda" perdía dos casos: quien entraba antes en la misma pestaña sin UTM y luego llegaba desde un post, y quien pinchaba el post, cerraba y volvía otro día. Reglas ahora: **(1)** la URL con UTM manda siempre y entre dos posts gana el último; **(2)** nada sin UTM (interno, referer, directo) pisa un post guardado; **(3)** con consentimiento de estadística de Cookiebot se recuerda 30 días el último post (`localStorage`, `neety:attr_last`) y rechazar lo borra; **(4)** si no, el referer. Probado en local y en producción. **Lo que sigue sin poder cubrirse, y es legal o físico, no un fallo:** quien rechaza cookies y vuelve otro día, y quien cambia de dispositivo. **Para probarlo a mano:** pestaña de incógnito.

**📌 Para el próximo que añada un botón a la web:** antes de pegarle un UTM, la única pregunta es **¿este enlace sale de neety.com?** Si la respuesta es no, no lleva UTM y se mide con un evento.

**🚨 Y un tercer sitio donde el UTM se evaporaba, encontrado el mismo dia:** las guias con puerta (`/senales/guia/`, `/llaves/guia/`…) devuelven un **302 a la landing** cuando no traes la cookie del gate, y ese redirect **tiraba la query entera**. Un post que enlazara la URL de la guia perdia sus `utm_*` en el salto, antes de que ninguna pagina pudiera capturarlos. Arreglado en `src/gate.js`: el destino ahora arrastra `url.search`. **La leccion general: cada redirect nuestro es un punto donde la atribucion se puede caer sin ruido**, y hay que comprobarlo con `curl -o /dev/null -w "%{redirect_url}"` antes de dar por bueno un enlace.

**🔗 Y `forward.neety.com` NO nos da tracking, pero tampoco lo rompe (comprobado el 2026-08-26).** Es un **302 en Cloudflare** que redirige a `luma.com/ujffj66o` y **conserva la query string entera** (probado con los cuatro parámetros: llegan intactos a Luma). Lo que hay que tener claro: **un 302 de borde no carga HTML, así que GA4 nunca dispara ahí** — el subdominio da marca y la posibilidad de cambiar el destino sin tocar posts ya publicados, **no datos**. Para que diera datos tendría que servir una página de verdad, que es la fricción que Iker vetó el 05/08.

**💰 Y LA OPCIÓN QUE SÍ CIERRA LA ATRIBUCIÓN, si algún día se paga: `Luma Plus` permite meter NUESTRO Measurement ID de GA4** en `Calendar > Settings > Options`. Con eso Luma manda a nuestro GA4 las page views **y un evento `purchase` en cada inscripción**, con id de la orden y valor. Es la única forma de ver la inscripción dentro de nuestro embudo. **Acepta `G-`, `GT-` y `UA-`, pero NO contenedores de GTM.** Decisión de negocio, no de copy.

**Mecanizado en tres checks** (`Todo enlace nuestro lleva utm_campaign`, `El UTM de NUESTRA web lleva utm_source=linkedin`, `En LUMA la identidad va en utm_source`), y el de Luma cubre también `forward.neety.com`.

**Mecanizado** en `validar-post.py` como **dos fallos duros** (`Todo enlace nuestro lleva utm_campaign` y `El UTM lleva utm_source=linkedin`), que miran cualquier URL de `neety.com` (o de un subdominio vivo, como `forward.neety.com`) o `luma.com` del cuerpo. `recursos.neety.com` ya no existe desde el 22/11/2026 y enlazarlo es fallo aparte (`lead-magnet-web.md`, arriba).

- **⛔ Lo que NO cambia:** el enlace sigue llevando `https://` delante (`§4.4b` regla 8) y **la URL base no se toca** — el UTM va detrás, con `?`. Si la URL ya llevara parámetros, se encadena con `&`.
- **📌 PENDIENTE (mío):** el mismo UTM en los enlaces del **DM del lead magnet** y en los **correos** (`email-marketing`), que hoy salen pelados. Es la misma regla en otra superficie, con `utm_medium=dm` y `utm_medium=email`.

#### 🧩🧩 4.4b-BLOQUE · LAS DOS LÍNEAS SON **UNA** UNIDAD: LA 1 NOMBRA LA CARENCIA, LA 2 LA CUBRE (2026-08-27) — CANÓNICO

> **Iker, sobre un ninja que pasaba 50/50:** *"pese a ser un bloque de dos, la segunda frase me deja totalmente confundido. No entiendo cómo la has relacionado con la primera. Creo que simplemente has metido el feedback de los clientes a solucionar su punto de dolor, pero tiene que estar totalmente relacionado el bloque entre sí. El bloque de dos tiene que complementarse entre sí, se tiene que entender entre sí, y como grupo tiene que complementar al gancho"*.

**EL FALLO, y es el que hay que reconocer:**
```
⛔ Los 3 problemas los trae cualquier ficha.      ← AFIRMA algo
   Te damos el nombre del que compra dentro:      ← OFRECE otra cosa
```
La línea 1 **no nombra ninguna carencia**, así que la 2 no resuelve nada: aparece de la nada. Las dos frases son correctas por separado y el bloque no significa nada junto.

**LA REGLA, en una línea:** *la 1 dice qué es lo fácil **y qué falta**; la 2 cubre **exactamente eso**.* Nada más, y en ese orden.

**EL MOLDE MEDIDO ES EL DEL TATUAJE (0,151%, el mejor CTR del año):**
```
✅ Tatuarse es lo fácil. Lo caro es saber de quién tiene que ser el logo.   ← la carencia, con nombre
   Esa parte ya la tenemos hecha: {link}                                    ← la cubre, y solo eso
```
**Fíjate en que la línea 2 no repite la carencia, la RECOGE con un demostrativo.** Ese `esa parte` no es vago: tiene su antecedente una línea más arriba, dentro del mismo bloque. Es la forma corta y es la que convierte.

**EL TEST, y son cinco segundos:** lee las dos líneas solas y pregúntate **si la línea 2 se podría cambiar por cualquier otra oferta nuestra sin que se note**. Si se puede, la línea 1 no ha montado nada.

**⛔⛔ Y LA CAUSA DE FONDO, PORQUE ESTÁ EN NUESTRO PROPIO VALIDADOR: el check de `Spam ninja: REPITE una palabra del gancho, literal` empuja justo a este fallo.** Para colar los sustantivos del gancho (`ficha`, `problemas`), la línea 1 se convierte en una **afirmación** que los contiene, en vez de en un **setup** que nombra la carencia. **El check es el SUELO, no la forma**: la palabra del gancho puede ir en cualquiera de las dos líneas, y lo que manda es que la 1 monte y la 2 remate.

**🔴 Y LO QUE FALLABA EN LA RECETA, que es lo que Iker pedía auditar:** esto **ya estaba escrito**, en `§4.4b-FORMA` paso 3 (*"la línea del enlace resuelve exactamente lo que la de arriba dice que falta"*)… **pero solo dentro del sub-bloque de "¿y si el post no tiene broma?"**, así que no se leía como una ley de todos los ninjas. Es el caso de libro de `working-preferences §0c-BIS` otra vez: una regla universal guardada dentro de un caso particular se rompe en todos los demás. **Sube aquí, y el paso 3 queda como su detalle.**

**Mecanizado** en `validar-post.py` como aviso de entrega (`ENTREGA: la linea 1 del ninja nombra la CARENCIA`), que imprime la línea 1 y avisa si no encuentra ninguna marca de carencia (`no`, `ni`, `nadie`, `ninguno`, `cualquiera`, `es fácil`, `lo caro`). **Aviso y no fallo duro** porque que una frase nombre una carencia es criterio; lo que el script puede hacer es obligar a mirarla, que es donde se falla. **Probado contra el bloque roto de arriba: lo caza.**

#### 🧠🧠 4.4b-EXCEPCIÓN · LA PSICOLOGÍA DEL BLOQUE DE DOS: SE CONFIRMA LA NORMA Y NOSOTROS SOMOS LA EXCEPCIÓN (2026-08-27) — CANÓNICO

> **Iker, y la pregunta es suya:** *"en la primera línea estás diciendo que de normal una publicación no te sienta en la sala con los que compran, pues es tan fácil como que en la segunda digas: pues en nuestro evento sí, y solo entran 80 personas. No sé qué psicología tiene detrás, si estoy atacando una creencia universal y luego dándole la vuelta, o si estoy generando contradicción"*.

**LA RESPUESTA, y el matiz es lo importante: NO se ataca la creencia. Se CONFIRMA.** El bloque no dice *"lo que crees está mal"*, dice *"tienes razón, y hay un sitio donde no pasa"*. Son cosas opuestas y solo una convierte.

**LOS CUATRO MECANISMOS, y actúan en este orden dentro de dos líneas:**

| # | qué pasa en la cabeza del lector | qué línea lo hace |
|---|---|---|
| **1. Asentimiento** | reconoce la norma como verdad suya y dice que sí por dentro | la 1 |
| **2. Marco de comparación** | la oferta deja de juzgarse en abstracto: se juzga **contra esa norma** que él acaba de aceptar | la 1 |
| **3. Tensión y cierre** | la norma abre un hueco (*falta algo*) y la excepción lo cierra | la 1 → la 2 |
| **4. Escasez derivada** | si la norma es que NO pasa, lo que sí lo hace es raro **por definición** | la 2 |

**⭐ Y EL PUNTO 4 ES EL QUE MÁS SE MALENTIENDE: la escasez NO la crea la cifra, la crea la negación de arriba.** `Solo hay 80 plazas` a secas es un dato de aforo. Detrás de *"un post no te sienta en la sala con los que compran"*, esas mismas 80 plazas son **las 80 únicas del mundo donde eso sí pasa**. Misma cifra, dos valores distintos, y la diferencia la pone la línea 1.

**⛔ POR QUÉ CONFIRMAR Y NO CONTRADECIR, que es la parte que Iker intuía:** si la línea 1 ataca lo que el lector cree, **él se defiende** y llega a la línea 2 discutiendo. Si la confirma, **se pone de tu lado** y la excepción entra sin resistencia. El lector no tiene que cambiar de opinión para hacer clic: solo tiene que aceptar que hay una salida a algo que ya daba por perdido.


**⛔⛔ Y LA LEY DE VARIEDAD (`§2.0b`) TAMBIÉN CORRE DENTRO DEL BLOQUE: EL VERBO DE LA 1 NO SE REPITE EN LA 2 (2026-08-27).**

> *"Cámbiame el verbo sentar, no me lo repitas otra vez: con que lo hayas repetido en el primero es suficiente. Pon «en esta sí lo hacemos»"*.

**Y esto CORRIGE lo que yo había escrito el mismo día**, presentando `no te sienta` → `sí te sentamos` **como virtud** (*"repite el verbo de la línea 1"*). No lo es: es redundancia dentro de un bloque de dos líneas, donde el lector tiene las dos a la vez y el eco canta.

- **La bisagra la hace el DEMOSTRATIVO, no el verbo.** `En **esta** sí…` ya cose las dos líneas; el verbo repetido no añade cohesión, solo ocupa caracteres.
- **Y el `sí` ya trae el eco de serie:** un `sí` después de un `no` **recupera el verbo entero sin escribirlo**. Por eso `En esta sí lo hacemos` se entiende perfectamente: el `lo` y el `sí` reconstruyen *"nos sienta en la sala con los que compran"*.
- **La segunda línea gana lo que suelta:** al quitar el verbo repetido cupo `tan solo` en vez de `solo`, o sea que la redundancia se cambió por intensidad.

```
🟡 Un post no te SIENTA en la sala con los que compran.
   En esta sí te SENTAMOS y solo hay 80 plazas:          <- eco redundante

✅ Un post no te sienta en la sala con los que compran.
   En esta sí lo hacemos y tan solo hay 80 plazas:       <- el "sí" recupera el verbo
```

**⚠️ Lo que sí puede repetirse es un SUSTANTIVO** (`sala`, `nombre`), que es una bisagra legítima cuando no hay demostrativo. **Lo que no se repite es el VERBO**, porque es la palabra que carga la acción y verla dos veces en cuatro líneas de móvil delata el molde.

**⚠️ Y OJO, PORQUE EN EL GANCHO HACEMOS LO CONTRARIO Y ES A PROPÓSITO.** `§2.0a` manda **invertir el refrán** (*"En ventas ya no la consigue el que la sigue"*): ahí sí se contradice al lector, porque el trabajo del gancho es **frenar el scroll**, y una contradicción frena. El trabajo del ninja es **el clic**, y para eso hace falta acuerdo, no fricción. **Mismo post, dos mecanismos opuestos, y colocarlos al revés rompe los dos.**

| pieza | qué hace con la creencia | por qué |
|---|---|---|
| **GANCHO** (`§2.0a`) | la **contradice** (refrán invertido) | frenar el scroll: el lector se para a discutir |
| **NINJA** (esta sección) | la **confirma** y se coloca de excepción | conseguir el clic: el lector ya está de acuerdo |

**EL DATO, y son nuestros dos extremos medidos:**

```
✅ 0,151% (el mejor CTR del año, tatuaje)
   Tatuarse es lo fácil. Lo caro es saber de quién tiene que ser el logo.   <- la norma, confirmada
   Esa parte ya la tenemos hecha:                                          <- la excepción

⛔ 0,017% (el peor con alcance real)
   De montar esa lista nos encargamos nosotros:                            <- excepción sin norma delante
```

**El de 0,017% no tiene línea 1 que monte la norma, así que la oferta llega sin nada contra lo que compararse.** Es la misma lectura que `§4.4b-CLICS` punto 3, dicha ahora desde la psicología en vez de desde los clics.

**LA PLANTILLA, para copiar:**
```
[Lo normal] no [lo que el lector quiere].      <- confirma la norma
En esta/eso sí [lo mismo] y [la escasez]:      <- la excepción, cosida con demostrativo
```
**Y las tres palabras que la delatan cuando está bien hecha:** un **`no`** en la línea 1, un **`sí`** en la 2, y un **demostrativo** que las cose. Si falta el `sí`, la línea 2 informa en vez de resolver — que es exactamente el fallo del 27/08 (`A esa sala solo entran 80 personas`: recogía la sala pero no daba la vuelta).

##### ⛔⛔ 4.4b-POSIBLE · LA NORMA DE LA LÍNEA 1 ES LO QUE FALLA EN EL SECTOR, NUNCA QUE SEA IMPOSIBLE (2026-10-01)

> **Iker, sobre el ninja de la historia del tercer jefe del 01/10:** *"¿estás dando a entender que es imposible saber quién te puede comprar? Yo afilaría más dando a entender con el spam ninja esa solución del punto de dolor que nosotros sí tenemos en nuestra herramienta"*.

**El fallo:** `Un filtro por sectores nunca ve a quien te compraría.` / `Esa empresa sí te la damos, por lo que es de verdad:`. Pasaba 65/65 y cumplía la plantilla de arriba, pero el `nunca` se pegó al OBJETO (`a quien te compraría`) y no a la HERRAMIENTA. Leído rápido, la línea 1 dice que nadie puede saber quién compra, y entonces la línea 2 parece prometer algo imposible.

**LA REGLA:** la línea 1 confirma **lo que hace mal la forma de siempre** (es fácil, lo hace cualquiera, te da X y no Y). **Nunca afirma que el resultado sea inalcanzable.** Y la línea 2 dice **cómo lo hacemos nosotros**, con las palabras de la página de destino.
```
⛔ Un filtro por sectores nunca ve a quien te compraría.        <- suena a imposible
✅ Filtrar por sector lo hace cualquiera, acertar ya no.         <- lo fácil frente a lo difícil
   Eso lo hacemos empresa a empresa y con quien decide: {link}  <- la solución, explícita
```
**El test:** lee la línea 1 sola. ¿Podría pensar el lector que *nadie* lo consigue? Si sí, el `no` o el `nunca` está colgado del sitio equivocado.

**Banco de lo que promete la web (leído en `neety.com` y `/solicitar-demo` el 01/10).** Sirve para decidir de qué habla la línea 2; la frase sigue saliendo del gancho:
- *"Detecta a quién vender, cuándo hacerlo y qué acción tomar"* (Detecta · Prioriza · Actúa).
- *"El software que detecta las empresas que encajan de verdad con lo que vendes"*, *"segmentas con tu criterio técnico"* y *"Neety puntúa la confianza en cada empresa"*.
- *"Da con quién decide dentro"* y *"el siguiente paso de cada cuenta y por qué canal"*.
- **🆕 Lo que hace la herramienta HOY, contado por Iker el 15/10 (para cuerpos y historias que hablen del producto; el ninja sigue vendiendo un eslabón):**
  - **Pocas empresas, ordenadas:** no hay listas masivas. Llegan **ordenadas de la que más encaja a la que menos**, de poco en poco para no agobiar (sin tope, sin puntuación numérica desde el 13/10).
  - **Personas dentro, ordenadas** de más poder de decisión o más probabilidad de contestar a menos; las que no encajan ni se enseñan.
  - **El comercial aprueba o descarta cada empresa y cada persona,** y la herramienta aprende de eso. **Hoy nada pasa sin el comercial**: no acepta una empresa que él no quiera. Es EL diferencial y nunca se escribe nada que lo contradiga.
  - **Propone canal y momento** (LinkedIn sobre todo, también correo o llamada) y en **Mensajes** guarda el historial de cada conversación en un solo sitio. Un partner contó que los posts dejan claro que encontramos empresas y clientes, pero no sabía que existe esa parte: hueco a contar. ⛔ Se cuenta como "todo en un sitio", **nunca como envío automático** (`§4.4b-MUNICIÓN`, objeción medida).
  - **No mira solo LinkedIn:** cruza lo que hay de cada empresa en internet (su web, noticias). En el post: `su web, sus noticias`; ⛔ nunca `scraping` (anglicismo y familia de riesgo de `brand-voice §2c-DATOS`).
  - **Funciones en desarrollo** (por ejemplo, sectores; 🔄 10/11: las empresas con varias plantas ya están en producción, ver abajo): **no se nombran**, para que no las copien. Como mucho, "seguimos mejorándola para que el comercial deje de perder horas buscando".
  - Lemas en uso: **`Menos buscar. Más vender.`** (portada del webinar) y **Detecta · Prioriza · Actúa** (web). Herramienta, no `software` si se puede evitar (anglicismo de uso, Iker 15/10).
  - **🆕 Feedback de producto de las semanas del 12 y el 19/10 (Iker lo pasa cada lunes, 26/10).** Lo que sirve para posts, correos y respuestas a comentarios:
    - **Se usa desde el navegador, no se instala nada.** Vale para cualquier país (`aboutme §1`) y quita la objeción de "otra herramienta más que montar".
    - **Los mensajes que propone suenan como el comercial,** y se mejoran en un chat donde se ven las reglas y el contexto. Refuerza `Tú confirmas` y la objeción de los mensajes de `estimado chomín` (`§4.4b-MUNICIÓN-1510`).
    - **Personas:** marca si cada persona es del mercado de la empresa, distingue al que prescribe del que decide, y **busca parecidos a un buyer**. Es el producto detrás del lead magnet de clientes gemelos: el encargo de Claude es la versión a mano.
    - **Con Salesforce conectado, las empresas que ya tienes en tu CRM pasan a bloqueadas** (y las que traiga el CRM entran en aprobaciones). Es la respuesta de producto a la objeción que más crece, *"ya los conozco a todos"* (17 empresas): no te vuelve a proponer las que ya trabajas. ⚠️ El CRM dentro sigue siendo producto, no ninja (`§4.4b-MUNICIÓN-1510`): sirve para responder comentarios y en correos, contado como "no te repite las que ya tienes", sin la palabra Salesforce en el post.
    - **Google Calendar:** las reuniones que se agendan en Neety caen en su calendario y los mensajes proponen fechas en las que está libre.
    - **Lo que hizo el comercial cada día** (conexiones, visitas al perfil, reacciones) queda registrado, y las métricas de los paneles se descargan. Es para el director comercial: "sabes qué ha movido tu equipo sin pedir un informe".
    - **Solo producto, sin contenido:** Amplitude, el panel de superadmin, el buzón (derivar, adjuntar), las notificaciones y los resúmenes al cliente.
    - ~~**⛔ En desarrollo, no se nombra:** empresas con varias plantas (ya lo estaba).~~ 🔄 **10/11: en producción, ya se puede contar** (bloque del 10/11, abajo). *(criterio de veracidad, no se mide)*
    - **⚠️ El primer mensaje ya se puede dejar en automático (26/10),** y el comercial elige cuáles salen solos y cuáles revisa. **La regla del ninja no cambia:** el automatismo es una objeción medida (`CLAUDE.md`, informe del 24/08), así que no se promete y sigue como fallo duro en los validadores. Si algún día se cuenta, va como control (`tú eliges cuáles salen solos`), nunca como "lo hace solo", y solo con el OK de Iker. Las empresas y las personas las sigue aprobando el comercial: eso no ha cambiado y sigue siendo EL diferencial.
  - **🆕 Feedback de producto de la semana del 26/10 (pasado el 02/11).** Lo que sirve para contenido:
    - **Las especificaciones salen mejor y cuelan menos empresas que no encajan** (mejoras a partir del uso de un cliente y de un modelo de IA nuevo). En un post se cuenta como resultado, `menos empresas que no encajan`, sin nombrar el modelo ni el cliente. Refuerza el dolor del acierto (`§4.4b-CADENA`).
    - **Pantallas nuevas de empresas y mejoras de diseño:** solo producto, sin contenido.
    - **⛔ En preproducción, no se nombra hasta que esté en producción:** *(criterio de veracidad, no se mide)* ~~empresas con varias plantas (buscar plantas, personas por planta, moverse entre plantas)~~ (🔄 en producción desde la semana del 02/11) y el onboarding por correo antes del kick-off.
  - **🆕 Feedback de producto de la semana del 02/11 (contado en la reunión de producto del 09/11, pasado el 10/11).** Vale para posts, correos y respuestas a comentarios:
    - **MULTIPLANTA, ya en producción.** **Cómo funciona, confirmado por producto el 10/11:** cuando el usuario acepta dividir por plantas una empresa grande, la herramienta saca un listado con todas las plantas que encuentra y **el usuario escoge en cuáles quiere buscar personas**. **Y si conoce una planta que la herramienta no ha encontrado, la puede meter a mano** con el municipio y el tipo de planta. El nombre exacto de los botones sigue `[PENDIENTE · no verificado]`. La pidieron varios clientes: en el informe de reuniones del 15/10, el tamaño por planta lo nombran 5 empresas del ICP (`§4.4b-MUNICIÓN-1510`).
    - **Por qué refuerza el diferencial** (`aboutme §1b`, la precisión del dato y no el volumen): en industria quien compra suele estar en la planta que fabrica, no en la sede que sale en LinkedIn ni en el registro. Se cuenta como resultado para el comercial: `la planta que te compraría y quién decide en ella`, `no la sede de Madrid cuando el que compra está en la fábrica de Valladolid`. Es la persona de dentro (tipo 2) llevada un paso más allá, y cabe en un ninja como concreción de ese tipo, sin prometer volumen ni que lo haga solo.
    - **Cómo contarlo (10/11, corregido):** el gancho y la historia van de la escena y del dolor (el comercial que llamó a la sede y le pasaron con alguien que no decidía nada), nunca de la función: los ganchos técnicos ya se midieron y no funcionan. **En el contexto del ninja, la función SÍ se presenta como novedad, diciendo qué hace** (`Ahora nuestra herramienta incluso te deja elegir en qué planta buscar.`; con más sitio, el segundo `incluso` también es cierto: la planta que no encuentra, la metes tú a mano), como se anuncia un webinar: la pidieron clientes y resuelve el dolor que el post acaba de contar. El comercial sigue aprobando él. **La novedad se dice con `ahora`, `ya` o `desde hoy` y se refuerza con `incluso` (no solo te da la empresa, incluso te la separa por plantas), nunca con la fecha interna de salida:** si no se ha anunciado en público, para quien lee es nuevo hoy, y `desde la semana pasada` le quita lo nuevo y la fuerza *(criterio de marca, sin medir)*. ⚠️ Aquí ponía *ni como novedad que se anuncia* y que `multiplanta` o `matriz` no van en el post: era una redacción nuestra del 10/11 por la mañana, sin ninguna instrucción detrás, y se quita. `multiplanta` y `matriz` se pueden usar si ayudan; `sede` y `planta` las entiende cualquiera.
    - **⛔ En desarrollo, no se nombra:** *(criterio de veracidad, no se mide)* ~~dejar los correos como borrador~~ y ~~la integración con Microsoft Dynamics~~ (🔄 en producción desde la semana del 09/11, para clientes concretos: bloque de abajo) y el control de notificaciones del superadmin.
  - **🆕 Feedback de producto de las semanas del 02/11 y del 09/11 (pasado el 16/11).** ⛔ **Primero se separa lo GENÉRICO (lo que usa o le sirve a cualquier cliente) de lo que se hizo para UN cliente o una herramienta concreta.** Lo de un cliente sirve para saber lo que vendemos y responder a quien pregunte por eso mismo, **nunca para promocionar la herramienta en público**: una función de un solo cliente no le da motivo de compra a quien aún no nos conoce, y contada como general describe mal la herramienta *(criterio de marca, sin medir)*. Lo genérico va al banco; dentro de él, la prioridad es lo que pueda entrar en el ninja, y eso se prueba con A/B antes de darlo por bueno.
    - **Cómo trabaja la herramienta, recordado el 16/11:** el seguimiento se hace desde la propia Neety. Los correos se envían desde dentro (no hace falta abrir el programa de correo), igual que los mensajes de LinkedIn, y las llamadas también se hacen desde ahí. Se cuenta como `todo en un sitio`, nunca como envío automático (`§4.4b-MUNICIÓN`).
    - **GENÉRICO, vale para contenido:**
      - **Multiplanta, en producción entera:** buscar plantas, buscar personas en cada planta, añadir plantas a mano y moverse entre ellas. Sin cambios en cómo se cuenta (bloque del 10/11).
      - **Contrataciones de cada empresa:** la herramienta mira qué puestos está contratando cada empresa ahora, en su web y en otras fuentes. ⛔ **Es una señal, así que no entra en el ninja** (`La señal y llegar antes`, la objeción nº1, 19 empresas). En un cuerpo o una respuesta vale como parte de la prueba de por qué encaja una empresa (`su web, sus noticias, a quién está contratando`), sin prometer que llegas antes. Ni el nombre de la plataforma social ni el del proveedor de datos (`§9.3b` y `brand-voice §2c-DATOS`).
    - **DE UN CLIENTE O DE UNA HERRAMIENTA CONCRETA, solo para estar al día (ni posts, ni ninjas, ni correos de la newsletter):**
      - **Correos borrador:** un apaño para un cliente cuya empresa no le deja conectar su correo entero a Neety. La herramienta propone el correo, el comercial lo copia y lo envía desde su programa de correo, y queda registrado. A cambio, para ese cliente Neety no puede seguir esos correos, ni mandar los seguimientos, ni ver las respuestas. ⛔ **No se cuenta en público ni como prueba del `Tú confirmas`:** daría a entender que solo trabajamos con borradores, y lo normal es enviar y seguir los correos desde dentro.
      - **Microsoft Dynamics y Odoo** (las empresas cliente pasan a excluidas y el resto a descubrimientos, como con Salesforce): conectores para clientes concretos. En público vale lo de siempre, `no te repite las que ya trabajas`, sin marcas de CRM; la marca solo en una respuesta a quien pregunte por la suya.
      - **Inicio de sesión con Okta** (con una reunión inicial con IT): para un cliente concreto. Como mucho, en una respuesta a una empresa grande que pregunte por seguridad.
    - **Solo producto, sin contenido:** el onboarding por correo antes del kick-off, los mensajes caducados desde Aprobaciones o Mensajes, los retoques de diseño (sobre todo en Llamadas), más datos en Amplitude y las mejoras de coste y de mensajes del backend. ⛔ Los proveedores y modelos que hay detrás no se nombran nunca.
    - **⛔ En desarrollo, no se nombra:** *(criterio de veracidad, no se mide)* enviar datos de Neety a Odoo, la integración con ClickUp y las empresas que aparecen por señales (noticias y otras fuentes). La última, además, chocaría con la objeción de la señal: cuando salga, se avisa y se decide cómo contarla antes de usarla.
- ⛔ **Sigue fuera del ninja:** la señal o la intención de compra como argumento (`§4.4b-ORDEN`, 15 empresas la objetan), el automatismo y el volumen. **Un ninja vende un eslabón** (`§4.4b-CADENA`): empresa con acierto **y** persona es lo que más convierte; el canal y el momento se quedan para la demo.

##### ⛔⛔ 4.4b-NO-EXCEL · EL NINJA NUNCA VENDE EL PRODUCTO COMO UN EXCEL O UNA LISTA (2026-10-13) — GLOBAL

> **Iker, sobre `Ese mismo Excel con IA te lo montamos en directo:`:** *"no quiero, a nivel público, dar a entender que nuestra herramienta es una herramienta más de Excel o de listas… tiene su propia sección de aprobaciones, monitorización"*. Y la sesión del 28/10 no va de montar un Excel en directo.

- **El Excel, la hoja o la lista pueden ser la NORMA de la línea 1** (lo que se hace a mano y cuesta meses): ahí es identificación pura y nos coloca enfrente. **Nunca lo que ofrecemos en la línea 2.**
- **La línea 2 promete lo que hace distinto el método, no la tecnología.** 🔄 El caso de arriba (`Detectarlos con IA, eso sí te lo explicamos:`) también lo tumbó Iker el mismo 13/10: *"poner IA va a generar muchísimo rechazo… hemos pasado de un extremo a otro, demasiado genérico y no muestra nuestra propuesta de valor"*. **Medido ese día:** en 67 ninjas con clics desde julio, **ninguno prometía "con IA"** (n=0, sin validar), el único con la familia (`Un agente lo enchufa cualquiera, un comercial no`, el primer jefe 25/08) la usaba EN CONTRA y quedó en la media del meme (0,138%), y los ganchos con IA/Claude/agente tienen mediana de **3.435 impresiones contra 7.627** sin ella (n=19 y 116, mezclado con lead magnets). Y es la objeción de 5 empresas del informe (*"se detecta cuando está automatizado"*). **Quedó:** `Un Excel así no te lo saca ningún filtro por sector.` / `Por lo que hace cada una sí, te explicamos cómo:` — el titular del deck (*"Tu próximo cliente no está en un filtro"*), el nivel 1 de la descripción del webinar (*"buscar por lo que hace una empresa y no por su sector"*) y el pilar 1 de la propuesta de valor (segmentación por lo que hace cada empresa), sin nombrar la herramienta.
- **🔄 MATIZ DEL 14/10 (el segundo jefe, en llamada; lo trae el compañero de marketing al chat):** que el primer paso sea una lista **no le parece mal**, porque es el dolor de los clientes y la primera parte del webinar (gratis, solo con LinkedIn) puede acabar en una lista hecha en directo o en capturas. **La lista vale como PRIMER PASO o como lo que te llevas de la sesión.** Lo que sigue fuera es presentar la HERRAMIENTA como solo una lista o un Excel (tiene aprobaciones y monitorización). Si la sesión monta algo en directo está sin confirmar: se pregunta antes de prometerlo. Sin datos propios todavía: n=0 ninjas con la lista como primer paso. El aviso del validador se queda como aviso.
- **Lo que tampoco sale en público** (`project-flujo-herramienta-privado`): las fases de aprobación, la puntuación (se quitó el 13/10: ahora las propuestas llegan ordenadas de más a menos recomendada), los créditos y la bandeja de mensajes. Los mensajes y el momento cierran la venta; el post la abre, y la abre con identificación.
- **Mecanizado** como aviso en `validar-post.py` (`la linea del enlace no vende el producto como EXCEL o LISTA`). Caza el ninja del 13/10 y deja pasar `No damos listas de miles`.


##### ⛔⛔ 4.4b-ANTECEDENTE · EL DEMOSTRATIVO DE LA BISAGRA NO PUEDE TENER DOS ANTECEDENTES POSIBLES (2026-08-27)

> **El compañero de marketing, y la duda es la regla:** *"en la segunda frase, ¿realmente es «en esta» femenino o «en este»? Esta se refiere a la publicación, que es femenino, pero un post es masculino… o lo has puesto en femenino porque nos referimos a la sala"*.

**LA GRAMÁTICA ESTABA BIEN Y AUN ASÍ ERA UN FALLO.** El bloque era:

```
Un post no te sienta en la sala con los que compran.   <- DOS sustantivos: post (m) y sala (f)
En esta sí lo hacemos y tan solo hay 80 plazas:        <- apunta al SEGUNDO, no al primero
```

`esta` = la sala, y es correcto: con `este` diría *"en este post sí te sentamos en la sala"*, que es lo que la línea 1 acaba de negar. **Pero el que escribe dudó, así que el lector también.**

**⭐ Y ESE ES EL TEST, porque es gratis y no falla: si al releer el bloque dudas del GÉNERO o del NÚMERO del demostrativo, el lector ya ha tropezado.** La duda no es un problema de gramática: es el síntoma de que hay **dos antecedentes compitiendo**, y ese medio segundo se paga **justo en la línea donde pides el clic**.

**LA REGLA: si la línea 1 tiene más de un sustantivo, el demostrativo va ACOMPAÑADO del suyo.**

```
⛔ En esta sí lo hacemos…            <- ¿esta qué? post o sala
✅ En esta SALA sí lo hacemos…       <- cero duda, y sigue siendo bisagra
```

- **No rompe nada del molde:** repetir un **sustantivo** es bisagra legítima (`§4.4b-MOLDE`); lo que no se repite es el **verbo**.
- **Y casi siempre CABE**, porque el sustantivo suele ser corto. Aquí costó 5 caracteres y se compensó subiendo la norma de la línea 1 (`no te sienta` → `nunca te sienta`), que además la refuerza, que es lo que `§4.4b-EXCEPCIÓN` pide.
- **Es la misma familia que `§4.4b-EXPLICITO`** (la línea del enlace se lee sola) y `§2.5b-SUSTANTIVO` (la cifra nunca va sola): **por ahorrar una palabra se deja al lector reconstruyendo.**

**El chequeo, antes de entregar:** cuenta los sustantivos de la línea 1. **Si hay dos o más, el demostrativo de la 2 lleva el suyo pegado.** Con uno solo, el demostrativo va suelto y no hay duda posible (`Esa parte ya la tenemos hecha`, el tatuaje a 0,151%: su línea 1 solo tiene `el logo` de candidato real).

#### 🗣️🗣️ 4.4b-EXPLICITO · LA LÍNEA DEL ENLACE SE LEE SOLA, SIN EL POST DELANTE (2026-08-27) — CANÓNICO

> **Iker, y lo sube a receta global:** *"siempre que haces el spam ninja, y no sé si en general en las recetas globales, a veces pecas de no ser explícito. El nombre lo ponemos nosotros, el nombre de qué. Un viejo no sabe de lo que estamos hablando, y para mejorar la conversión hay que especificar de quién le damos el nombre, o sea, de qué le ayudamos"*.

**LA REGLA:** **tapa el post entero y lee solo la línea del enlace.** Si un sustantivo pide un complemento para entenderse (`el nombre` → *¿de quién?*), **se lo pones**. El lector que va a hacer clic no reconstruye el referente: se va.

**⚠️ Y ES UN TEST DISTINTO DEL DE LOS CINCO SEGUNDOS de `§4.4b`, que caza el fallo CONTRARIO.** Los dos se corren, y son dos preguntas opuestas:

| test | qué caza | ejemplo de fallo |
|---|---|---|
| **de los 5 segundos** (`§4.4b`) | que el ninja sea **demasiado genérico**: valdría pegado a cualquier post nuestro | `De montar esa lista nos encargamos nosotros` (0,017%) |
| ⭐ **de leerlo solo** (este) | que el ninja sea **demasiado elíptico**: necesita el post para entenderse | `El nombre lo ponemos nosotros` |

**⛔ LA CAUSA, Y ESTÁ EN NUESTRA PROPIA RECETA: el tope de 55 caracteres de `§4.4b` empuja a tachar el complemento**, porque es lo más barato de quitar. La frase sigue siendo gramatical, el validador la da por buena y el lector se queda sin saber de qué le hablas. **Si no cabe en los 55, se recorta por OTRO lado** — un artículo, una preposición (`§2.9c`), el complemento de sitio —, **nunca la palabra que dice de qué estamos hablando.**

**🔴 Y ESTO NO ES UNA REGLA NUEVA, ES `§2.5b-SUSTANTIVO` MAL ACOTADA.** El 26/08 Iker cazó exactamente esto con una CIFRA (*"el 24 de septiembre juntamos 80 en Donostia… ¿80 qué?"*) y la regla se escribió **solo para las cifras**. Por eso el 27/08 volví a cometerlo con un sustantivo, en el post siguiente. **`§2.5b-SUSTANTIVO` pasa a ser el caso particular de esta**, no al revés.

**LA AUDITORÍA DE LA RECETA (27/08), porque el vicio estaba dentro:**

| dónde | qué decía | estado |
|---|---|---|
| `§4.4b-FORMA` paso 3 | *"Ese nombre lo ponemos nosotros"* | 🔴 **corregido**: la receta enseñaba la elipsis |
| `§4.4b` el molde de espacio justo | *"Esa parte ya la tenemos hecha"* (tatuaje, 0,151%) | ✅ **se queda**: su línea 1 dice *"lo caro es saber de quién tiene que ser el logo"*, o sea que **el bloque entero sí es explícito**. La elipsis solo es fallo cuando NINGUNA de las dos líneas dice de qué va |
| `§4.4b-LICENCIA` | *"La licencia te da la lista. El nombre de dentro no."* | ✅ explícito, `de dentro` es el complemento |

**⭐ Y EL DATO QUE LO RESPALDA, que son nuestros dos extremos medidos:** el ninja de **0,415%** dice *"Te marcamos **quién va a comprar** y cuándo"* — nombra a la persona. El de **0,017%** dice *"De montar **esa lista** nos encargamos nosotros"* — no nombra nada. **Es el mismo eje que `§4.4b-CLICS` punto 3 medido en clics, dicho ahora como regla de redacción.**

**Mecanizado** en `validar-post.py` como aviso de entrega (`ENTREGA: la linea del enlace se lee SOLA`), que canta los sustantivos huecos que encuentre (`el nombre`, `esa parte`, `esa lista`, `ese trabajo`…) sin complemento detrás. **Va de aviso y no de fallo duro** porque saber qué sustantivo pide complemento es criterio, y una lista cerrada tumbaría ninjas buenos.

#### 🖥️🖥️ 4.4b-WEBINAR · DEL 08/10 AL 28/10 EL NINJA VA AL WEBINAR, Y SU MOTOR NO ES EL DEL PRESENCIAL (2026-10-08) — CADUCA EL 28/10

> 🔄 **CADUCADA EL 28/10 (02/11): lo que sigue es el registro del webinar 1, no regla vigente; el destino se razona en `post-workflow §8.1b`.** Lo que no dependía del webinar (el veto a `online` y que `videollamada` se lee más pobre que `evento`) sigue vivo y está en `§4.4b-FORMATO-EVENTO`, justo después de esta sección. Para el próximo evento por internet, esta sección sirve de molde, no de regla.

> **El equipo:** *"vamos a cambiar a partir de ahora el spam ninja hasta la fecha del evento… al ser online abrimos el público objetivo muchísimo más, bajamos al máximo la barrera de entrada. Ahora cualquiera puede acudir"*.

**Los datos (leídos de la API de Luma el 08/10, `curl -s "https://api.lu.ma/url?url=7hhyx07z"`):** `Cómo detectar con IA los clientes que tardas meses en encontrar` · **miércoles 28 de octubre, 10:00-11:00 hora de España** (30 min más preguntas) · **online por Google Meet** · **gratis, sin aprobación y sin aforo** · `https://luma.com/7hhyx07z`. El contenido es la escalera de la descripción: gratis con LinkedIn, con Claude y poco presupuesto, con Neety.

**Lo que se hereda del presencial tal cual:**
- **La puerta: Luma en la mayoría, no en la totalidad** (`§4.4e`, 16/09). De vez en cuando un post va a `/solicitar-demo` si su dolor es palabra por palabra el de agendar.
- **El evento viaja DENTRO de un pilar que ya es outlier**, nunca en un post que va del evento (`§4.4b-EVENTO-EXPLICITO`: 23 clics y 0 inscritos). Los que más inscritos trajeron en septiembre: meme (7), historia (5), Los 10 (4).
- **UTM con la identidad en `utm_source`** (`§4.4b-UTM`, Luma solo lee ese): `?utm_source={pilar}-{tema}-{ddmes}-{cuenta}&utm_medium=post&utm_campaign={pilar}-{tema}-{ddmes}&utm_content={cuenta}`.
- **Una línea de contexto ENCIMA del bloque de dos**, con su verbo rotando (`§4.4b-EVENTO-CONTEXTO`), la fecha concreta con el día de la semana (`§4.4b-EVENTO-FECHA`: `el miércoles 28`, nunca `la semana que viene`) y sin imperativos de urgencia. La víspera, además, el plazo (`Quedan pocas horas para…`, ver el bullet del 26/10 abajo).
- **La línea del enlace dice quién lo hace**: `te lo enseñamos`, `nosotros` (`feedback ninja dice quién`).

**Lo que CAMBIA, y es el motor:**
| | presencial (septiembre) | webinar (octubre) |
|---|---|---|
| dolor | FOMO: la sala, quién está dentro, plazas | **el dolor de agendar** (a quién vender), que esta sesión SÍ resuelve |
| promesa del ninja | la sala | **lo que te llevas**: cuáles te comprarían, gratis con LinkedIn, los prompts |
| escasez | sí, sin cifra (`§2.3d`) | ⛔ **de plazas, nunca** (criterio de veracidad, no se mide): no hay aforo, sería falsa y sube la barrera que queremos bajar. ⏳ **De TIEMPO, sí, solo la víspera y el mismo día** (26/10, bullet de abajo) |
| línea de encima | 24 · Donostia · presencial | **miércoles 28 · online · gratis** |
| la palabra del formato | evento presencial | `sesión por videollamada`, `en directo`; ⛔ `webinar` y, desde el 15/10, ⛔ `online` (anglicismos, `brand-voice §2b`) |

- **⛔ Lo que no se promete sigue en `§4.4b-MUNICIÓN`**: ni automatismo, ni volumen, ni la señal. Que la sesión sea gratis no cambia lo que puede decir Neety.
- **🎟️ LA LÍNEA DE ENCIMA DICE QUE ES UN EVENTO, CON ESA PALABRA (2026-10-21).** *"decir una videollamada yo creo que se ve como más pobre que decir un evento… no hay que omitir la palabra de lo que trata"*. Con el presencial siempre se escribía `evento presencial`; con el webinar íbamos con `sesión`, `charla` o `directo`, y el lector no sabe qué es. **Un webinar es un evento por internet**, así que se dice: `De esto va el evento del miércoles 28, en directo por internet y gratis.` `webinar` sigue fuera (no lo conoce todo el mundo) y `online` también (anglicismo); `por internet` lo entiende cualquiera y evita que `en directo` se lea como presencial. ⚠️ Lo que lo motiva: dos peloteos virales del 16/10 sin apenas inscritos; pero el peloteo ya convertía poco con evento (0,07 por 1.000, `post-workflow §4.4-CONVERSION-EVENTO`), así que esto es criterio del compañero de marketing, sin medir: se compara la conversión de los posts con la palabra contra los de antes. **Mecanizado:** fallo duro si la línea no dice `evento`, `seminario` o `conferencia`, y aviso si dice `videollamada`. **🔄 Afinado por Iker el mismo 21/10:** *"en directo por internet me suena mal… lo que me quería centrar era en añadir lo de evento"*. Basta `evento` + `por internet` + `gratis` (o su variante): `El miércoles 28, evento gratuito por internet.` `en directo` sobra cuando ya va `por internet`, que es lo que evita leerlo como presencial; si se usa, va sin `por internet` al lado.
- **🔁 `gratis` se queda, pero su forma rota (el compañero de marketing preguntó, 20/10).** Se queda porque es decisión de Iker (bajar al máximo la barrera, 08/10) y porque el lector de 55 años no sabe si una sesión B2B se paga: no hay dato nuestro de con o sin `gratis`, y quitarlo sería una hipótesis sin medir (`working-preferences §0c`). Lo que sí se evita es la misma palabra en todos los posts seguidos: `gratis` · `sin pagar` · `no cuesta nada` · `gratuita`. El validador acepta las cuatro.
- **⏳ FOMO DE TIEMPO EN LA LÍNEA DE ENCIMA, LA VÍSPERA Y EL MISMO DÍA (2026-10-26, afinado el 27/10).** Un plazo en horas empuja más que anunciar que el evento es mañana. **La escasez de plazas sigue prohibida** (no hay aforo); **la de tiempo es real**: la víspera es el último día para apuntarse. Cómo se escribe:
  - **Solo la víspera o el mismo día antes de empezar.** Es una marca relativa y escrita antes es falsa (`§4.4b-EVENTO-FECHA`). Hasta la víspera, la fecha sola.
  - **Va en la línea de ENCIMA, nunca en el bloque de dos**, que sigue prometiendo lo que te llevas. **🔄 27/10: el día que sale la víspera, la fecha es `mañana`**, no `el miércoles 28`: junto a un plazo en horas, el día con su número suena a calendario y no a cuenta atrás, y `no queda ni un día… del miércoles 28` repite lo mismo dos veces. Antes de la víspera, la fecha absoluta (`§4.4b-EVENTO-FECHA`).
  - **Sigue diciendo `evento`, gratis y por internet**, sin `webinar` y **sin imperativo**: `Solo quedan unas horas para el evento de mañana, gratis y por internet.`, nunca `Apúntate ya`. **Se lee en voz alta antes de darla por buena:** si suena a plantilla rellenada (fecha, formato y precio encadenados), se reescribe como lo diría una persona. `gratis` antes que `gratuito`.
  - **La línea no pasa de 78 caracteres** (el ritmo visual la pinta como bloque) **ni lleva dos puntos en medio** (`brand-voice §3`). Con las dos cosas, la hora es lo que cae primero: la da Luma.
  - **La forma rota entre las cuentas del mismo día**, como `gratis`: 27/10 Iker (peloteo) `Solo quedan unas horas para el evento de mañana, gratis y por internet.`, el primer jefe `Último día para apuntarte al evento gratis por internet del miércoles 28.`, el tercer jefe `hoy aún llegas`. **Rotar no es solo cambiar el arranque: la cola tampoco puede ser la misma** (26/10: dos líneas acababan igual en `…gratis por internet del miércoles 28.`): cambian la estructura y las palabras (`sin pagar`, `no cuesta nada`, el orden de fecha y formato).
  - ⛔ **La escasez de plazas solo vale en un evento con aforo real, con la cifra leída ese día en Luma** (memoria `feedback_escasez_sin_total`, `reference_luma_aforo_api`). *(criterio de veracidad, no se mide)*
  - **Mecanizado (26/10):** `validar-post.py` falla si la línea de encima lleva FOMO de tiempo y el post no sale el 27 o el 28 (mira `--publica-manana`), si el plazo se mete en el bloque de dos y si la línea de encima vende plazas (antes pasaba en verde: la escasez solo se miraba en el bloque). `validar-email.py`, lo mismo, pero la fecha va como aviso porque el correo no sabe cuándo sale. Casos en `scripts/test-borradores-tumbados.py`. El 27/10, `mañana` vale como fecha solo si el post sale ese día. ⚠️ **Sin medir:** el 27/10 da tres posts con FOMO de tiempo y ninguno sin él, así que no separa el efecto; se mira con los inscritos de los tres contra su vara del pilar.
- **🆕 Lo que el informe del 15/10 dice de la SESIÓN (16/10; para quien la prepare, no para el ninja):**
  - **El nivel 2 (con Claude) choca con la objeción nº1 de competencia: 17 empresas (13 ICP) creen que un chat de IA les hace lo mismo.** La sesión puede ganarla en directo enseñando dónde se queda corto, con lo que ellos mismos cuentan: *"esos son los que ya conocemos"* (Riza), tener que volver a filtrar porque mete puertas de garaje (Biele), *"se puede equivocar"* (IONOS) y un contacto genérico en vez de la persona (Salto). Así el nivel 3 llega como respuesta y no como anuncio.
  - **Un ejemplo de nicho pequeño**: el que ya conoce a todas sus empresas (17 empresas) y no sabe a quién llamar dentro (16). Es el puente del nivel 1 al 3.
  - **Hablarle al equipo de uno o de cinco comerciales** (*"yo soy el único comercial"*, Bianditz; *"no llegamos"*, Lointek), no a un departamento de 50.
  - **Método, no olfato** (7 de 7 ICP): es la promesa que la sesión cumple entera, y la que mejor encaja en el ninja de tipo 4 hacia Luma.
- **El formulario de Luma (08/10):** nombre completo y email obligatorios, empresa y cargo opcionales, sin teléfono, casilla de comunicaciones aparte, opcional y desmarcada (`Quiero lo nuevo antes que nadie, por correo.`, la misma de la web), y la política de privacidad obligatoria. **Solo los que marcan la casilla pasan al segmento de Brevo** (`feedback un clic no es consentimiento`); al resto solo le llegan los correos del propio evento.

```
✅ El miércoles 28 abrimos una sesión gratis por videollamada.     ← línea individual
   Una lista de 4.000 la saca cualquiera con un filtro.              ← bloque de dos, intacto
   Cuáles te comprarían, te lo enseñamos nosotros: {link}
```

**⛔ 19/10, CORREGIDO CON DATOS: MIENTRAS HAY UN EVENTO ABIERTO, EL MAPA LLEVA EL EVENTO EN EL TEXTO Y EL ENLACE A LUMA.** El mapa de la Comunidad Valenciana del primer jefe (16/10) hizo **165.246 impresiones y 179 clics al blog, y ni un solo inscrito**: el texto no nombraba la sesión y la banda de la página no la pulsó nadie con UTM. Su CTR (0,108%) es además el más bajo de los mapas (0,17-0,41%): quien entra, entra a ver el mapa. El mapa de Álava, que fue directo a Luma con la línea de contexto (22/09), trajo 3 inscritos con 30.144 impresiones. El equipo: *"en una empresa lo que interesa, y sobre todo estas semanas, es generar asistentes… no puede ser que un post tan viral no haya generado ni un asistente"*. **Regla mientras dure el evento:** línea de contexto del evento + bloque de 2 con el enlace de Luma en lugar de `Mapa completo aquí`; el mapa del blog se queda para cuando no hay evento. Lo de abajo queda como historia de la decisión del 08/10.

**⭐ EL MAPA SE QUEDA CON EL ULTRA NINJA Y EL WEBINAR SE VENDE EN SU PÁGINA (08/10).** El post del mapa lleva `Mapa completo aquí: {link}` a `neety.com/blog/mapa-industrial-<región>` y **no** el enlace de Luma: el ultra ninja es el que más clics ha dado al peloteo (`/mapas/` 0,27-0,42% de CTR) y el único mapa que fue directo a Luma, Álava 22/09, se quedó en 0,177%. La sesión la vende la página: **`WebinarBand`** (repo `landing`, `components/WebinarBand.tsx`) va justo debajo del mapa y sus cifras en los 15 posts-mapa, al final de los artículos del blog y en `/solicitar-demo` solo bajo el formulario y en el acuse de quien no cualifica (nunca delante del calendario). UTM `utm_source=web-<ubicación>`, clic medido como `cta_evento` en GA4, y caducaba sola al acabar la sesión (🔄 02/11: se apagó sola el 28/10 a las 11:00, como estaba previsto). Era el mismo reparto que la banda de Neety Forward en recursos (agosto-septiembre).

**Mecanizado** en `validar-post.py` cuando el enlace lleva `7hhyx07z`: fallo duro si la línea de encima no dice fecha, online y gratis, fallo duro si el bloque vende escasez, y aviso si sale `webinar`. Sustituye para este enlace al check de la sala del presencial. ⏳ **Caduca solo el 28/10/2026**; ese día esta sección se borra. 🔄 **02/11: no se borra, se queda como registro** (ver la nota de cabecera).

#### 🗣️🗣️ 4.4b-FORMATO-EVENTO · UN EVENTO POR INTERNET SE LLAMA `EVENTO`, NUNCA `ONLINE` NI `VIDEOLLAMADA` (2026-10-15 y 2026-10-21) · GLOBAL, SIN CADUCIDAD *(criterio de idioma, no se mide)*

🔄 **Rescatada el 02/11 de `§4.4b-WEBINAR`**, que caducó el 28/10: estas dos piezas no dependían de aquel webinar y valen para cualquier evento, charla o grabación que se nombre en un post, un correo o una imagen.
- **⛔ `online` no se escribe (15/10):** *(criterio de idioma)* es anglicismo (`brand-voice §2b`). Su recambio es `por internet`, que lo entiende cualquiera.
- **⛔ `videollamada` tampoco vende el evento (21/10):** *(criterio de idioma)* se lee más pobre que decir `evento`. Lo que se hace por internet se nombra con la palabra de lo que es: `evento`, `seminario` o `conferencia`, más `por internet` y, si aplica, `gratis` (o su variante). Ejemplo: `un evento gratis por internet`. `en directo` sobra cuando ya va `por internet`; si se usa, va sin `por internet` al lado.
- **Mecanizado:** `online` es fallo duro en todo el texto (lista de anglicismos de `validar-post.py` y `validar-email.py`, que desde el 02/11 propone `por internet` y no `por videollamada`). El aviso de `videollamada` vivía en el check del webinar y caducó con él el 28/10, así que hoy se mira a ojo.

#### 🗓️🗓️ 4.4b-EVENTO-CONTEXTO · EL NINJA DEL EVENTO LLEVA UNA LÍNEA DE CONTEXTO ENCIMA (2026-08-27) — GLOBAL, Y CADUCA EL 24/09

> ⛔ Obsoleto desde el 24/09: caducó con el evento presencial; lo que sigue es registro. El principio de la línea de contexto vive en `§4.4b-CONTEXTO`.

> **Iker, y lo sube a receta global porque lleva fallando en todos:** *"siempre que hacemos el spam de la web del evento, falta una línea antes de ese bloque de dos en el que explícitamente digamos que el día tal en Donostia vamos a hacer un evento presencial. Los bloques de spam de las otras casuísticas de otros enlaces siempre los haces bien, pero este fallas, porque es nuevo"*.

**LA REGLA:** cuando el enlace del bloque sea el del evento (Luma o `forward.neety.com`), **justo encima del bloque de dos va una línea individual que dice las tres cosas: el 24 de septiembre, en Donostia y que es presencial.** Sin rodeos y sin metáfora: es la única línea del post que informa.

```
✅ El 24 de septiembre montamos un evento presencial en Donostia.     ← línea individual
   A un cliente no le ves la cara entera por una pantalla.            ← bloque de dos, intacto
   Esas caras se juntan en solo 80 sillas: {link}
```

**POR QUÉ SOLO LE PASA A ESTE ENLACE, que es lo que explica el fallo repetido:** `/agendar/`, `/correo/` y la página del mapa **se explican solos** — una reunión, un correo y el mapa de una región que el post lleva nombrando desde el gancho. **Un evento nuevo no lo conoce nadie.** El bloque de dos vende LA SALA (`§4.4b`, Grace Gong 11.6x y 14.4x), pero antes hay que decir **que la sala existe, cuándo y dónde**, o el lector recibe una oferta de un sitio que no sabe que hay.

> #### ⛔⛔ Y LA LÍNEA DE CONTEXTO ROTA COMO TODO LO DEMÁS (2026-09-15)
>
> **El fallo es de esta misma sección:** aquí se fijaron las tres PIEZAS (el 24 · Donostia · presencial) y **no se dijo que la FRASE tuviera que cambiar**, así que se convirtió en un tic. Medido en la BD: **`El 24 de septiembre montamos un evento presencial en Donostia` se ha publicado LITERAL cuatro veces** (el primer jefe 02/09, Iker 08/09, el tercer jefe 09/09, el primer jefe 11/09) y la variante con `hacemos`, una más (Iker 01/09). Seis posts seguidos con la misma línea.
>
> **Es `§2.0b` otra vez: el fondo se repite a propósito, la publicación nueva tiene que notarse nueva.** Y aquí pesa el doble, porque el mismo lector ve los posts de las tres cuentas.
>
> - **Lo que NO rota son las tres piezas.** El 24, Donostia y que es presencial siguen siendo obligatorios y explícitos (`§2.5b-EXPLÍCITO`).
> - **Lo que rota es el VERBO y el ORDEN.** Ya usados (cada uno frena solo a su cuenta durante 21 días, `§2.0b-VENTANA`): `montamos un evento presencial` (×4), `hacemos un evento presencial`, `el jueves 24 hacemos` (15/09), `nos vemos en Donostia para`, `tenemos evento presencial` (primer jefe, 15/09), `abrimos las puertas de un evento` (tercer jefe, 16/09).
> - **⭐ Y desde septiembre hay una variante nueva que antes no existía: el DÍA DE LA SEMANA.** `el jueves 24` es más cercano que `el 24 de septiembre` ahora que el mes ya es el corriente. ⚠️ **Se verifica contra el calendario, que es un DATO** (`§2.2b`, la excepción al calco): **el 24/09/2026 cae en jueves** ✅. Y ⛔ **`este jueves` es FALSO** hasta el lunes 21: el 15/09 el 24 es la semana que viene, y lo cazó Iker antes que el validador.
> - **Y el mismo día, mejor que no coincidan dos cuentas:** si el segundo jefe ya ha subido `el jueves 24`, el primero va con `el 24 de septiembre`, y al revés. No es un bloqueo, es el aviso de los 7 días de `§2.0b-VENTANA`.
> - **Mecanizado** como fallo duro en `validar-post.py` (`EVENTO: la frase de contexto no esta quemada`), con la lista de las publicadas dentro. **Probado: caza la frase de las cuatro veces y aprueba la nueva.**

- **⛔ La línea NO sustituye al bloque de dos ni lo toca.** Sigue siendo `carencia / la cubre` con sus 55 caracteres y la palabra del gancho dentro (`§4.4b-BLOQUE`). Lo que se añade es la línea suelta de encima, que además rompe el pasillo de ritmo.
- **⛔ Y no se convierte en el anuncio.** Una línea, informativa, y se acabó: si detrás va el programa o los ponentes, se cae el motor (`§4.4b`, vende la sala).
- **⏳ CADUCA SOLA EL 24/09/2026.** el equipo: *"dentro de un mes lo dejaremos de hacer, evento ya pasado"*. **El check lleva la fecha dentro y deja de correr ese día**; cuando pase, esta sección se borra entera en vez de quedarse de fósil.

##### ⏳⏳ 4.4b-EVENTO-FECHA · LA FECHA VA CONCRETA Y CON SU DÍA DE LA SEMANA, NUNCA "LA SEMANA QUE VIENE" (2026-09-15)

> **Iker, y la duda es buena porque el evento ya está a 9 días:** *"¿tenemos que seguir diciendo el 24 de septiembre o podemos decir la semana que viene nos vemos en un evento presencial en Donostia? Porque una vez entren al enlace van a ver la fecha, pero no ponerlo de primeras no sé si genera más confusión, incluso más fricción, o al contrario"*.

**LA RESPUESTA: la fecha concreta se queda, y encima se le pega el DÍA DE LA SEMANA.** Dos motivos, y el primero no es de estilo:

1. **⏱️ Una marca relativa se pudre DENTRO de su propia ventana de distribución.** Un post nuestro **se sigue repartiendo 3 o 4 días** (`post-workflow §4.6-MEDIDO`: *"un CTR tomado a las 24 h está inflado… nada se declara récord hasta los 3-4 días"*, y el meme del 01/09 siguió subiendo una semana). `La semana que viene`, escrito un **martes 15**, es **falso** para quien lo lea el **lunes 22** — que es justo la semana del evento y justo cuando más aprieta el FOMO. Es la misma regla que ya estaba escrita en `§2.2b-CAPAS` (*"si el post se puede leer dos días después, mejor una marca que aguante"*), aplicada al caso en que la marca relativa la ponemos nosotros.
2. **📅 La decisión del lector es de CALENDARIO, y se la damos ANTES del clic.** Lo que se pregunta no es *"¿me interesa?"*, es *"¿puedo ir?"*. Con la fecha delante lo resuelve en su cabeza; con `la semana que viene` tiene que entrar a Luma **solo para averiguar si le cuadra**, y un clic que únicamente resuelve una duda no convierte: la mayoría ni lo da. **Quitar la fecha no reduce fricción, la mueve al peor sitio.**

**Y EL DÍA DE LA SEMANA SÍ SE AÑADE, que es lo que faltaba.** `El jueves 24` trae la proximidad que Iker buscaba con `la semana que viene` **sin perder la precisión**, y habla en el idioma en el que la gente mira su agenda. Concuerda además con el cartel de asistente, que ya imprime `jueves, 24 septiembre`.

| | qué comunica | veredicto |
|---|---|---|
| `El 24 de septiembre` | preciso, pero suena lejano | 🟡 el default hasta hoy |
| `La semana que viene` | próximo, y **caduca a mitad del reparto** | ⛔ nunca |
| **`El jueves 24`** | **próximo Y preciso**, y son 12 caracteres menos | ✅ |

**⛔ `septiembre` se cae, y solo por esto:** estamos EN septiembre, así que no hay ambigüedad posible. En un evento que caiga a más de un mes vista, el mes vuelve. **Lo que no se cae nunca son las otras dos piezas de `§4.4b-EVENTO-CONTEXTO`**: que es un **evento** y que es **presencial**.

**Mecanizado:** el check ya buscaba `\b24\b`, `donostia` y una marca de presencialidad, así que acepta la forma nueva sin tocar nada. ⏳ **Caduca con su sección madre el 24/09.**

**Mecanizado** en `validar-post.py` como **fallo duro** (`EVENTO: la linea de ENCIMA dice que hay evento, cuando y donde`), que mira el bloque inmediatamente anterior al del enlace y canta cuál de las tres piezas falta. **Probado contra el borrador que lo incumplía: lo caza.**

#### 🧭🧭 4.4b-CONTEXTO · EL NINJA SE EXPLICA ANTES, PARA EL QUE NOS LEE POR PRIMERA VEZ (2026-10-28) — GLOBAL: TODOS LOS PILARES Y TODOS LOS DESTINOS *(hipótesis, sin medir del todo: n=1, el gate del 28/10)*

**El fallo:** en la primera historia con el ninja al gate de un recurso (28/10) la línea de encima decía `Quien se perdió el directo…`, dando por hecho que el lector sabía de qué directo se hablaba. El seguidor fiel lo entiende; el que nos ve por primera vez no sabe qué directo es ni qué tiene que ver con él, y no pulsa.

**No es una regla del gate ni de la historia: vale para cualquier ninja (demo, evento, recurso, mapa con enlace) en cualquier pilar (historia, meme, peloteo, tarjeta…).** Hasta ahora el bloque de dos recogía bien lo punchy del gancho, pero la línea de antes no daba contexto de adónde se manda, y el salto se notaba. Desde que el peloteo lleva puente al ninja (22/10, Bizkaia de Iker: 0,49 inscritos por 1.000, el peloteo que más inscribió) la conversión se empieza a ver; esto es el paso siguiente. Sin medir del todo: se mide en cada post por su objetivo.

**La regla:** igual que con el evento (`§4.4b-EVENTO-CONTEXTO`: `El miércoles 28 hacemos…`), antes del bloque de dos va el contexto de adónde se le manda, y cada línea se lee sin saber nada de nosotros:
1. **Qué es y de dónde sale**, con su nombre de cosa: `De eso dimos hoy un evento gratis por internet.` (no `el directo`, que presupone). 🔄 02/11: el molde decía `una charla por videollamada`. `videollamada` se lee más pobre que `evento` (`§4.4b-FORMATO-EVENTO`).
2. **Qué le resuelve**, con el dolor del informe de clientes y sin prometer nada que no esté dentro (`§4.4b-PROMESA`): `Cómo dar con quien te compraría sin buscar a mano.`
   - **⛔ El dolor CONCRETO, nunca el tema (28/10).** `Iba de dar con las empresas que te comprarían.` describe de qué iba el evento y no le resuelve nada a nadie: el lector que ya sabe a qué empresas vender (la mayoría del ICP, `§4.4b-CADENA`) no se da por aludido. Quedó `Iba de buscar menos, acertar con la empresa y saber a quién llamar dentro.`, que nombra lo que de verdad les duele: el tiempo que se les va buscando, no acertar con las empresas que encajan y no saber con quién hablar dentro. Es el `Menos buscar. Más vender.` de la casa, dicho con sus dolores. *(hipótesis, sin medir)*
   - **El test:** tapa el post y lee la línea. Si vale igual para cualquier evento o recurso nuestro, es el tema; si nombra al menos uno de los tres dolores con sus palabras (buscar, acertar, la persona de dentro), es el valor.
   - **Y se mira lo que ya está escrito ese día:** si otra cuenta acaba de contar el mismo recurso con su valor, se usa ese valor con otras palabras, no un resumen más pobre.
3. **Por qué ahora o por qué él** (el FOMO con su tranquilidad, si lo hay): `Si no te conectaste, aún estás a tiempo.`
4. **El bloque de dos** recoge el hilo del gancho y la línea del enlace dice qué se lleva y qué hace con ello: `Descárgate la presentación de esa charla de hoy:`.
- **El contexto manda sobre la longitud, un poco.** Corto y bueno sigue ganando a largo y bueno, pero si unas líneas de contexto aportan claridad y conversión, el post se pasa unos caracteres de su rango. En historia con ninja a un recurso, el tope sube a 900 (el de historia/evento). Se declara en el A/B porque confunde la variable de la puerta con la de la longitud.
- **Mecanizado:** fallo duro en `validar-post.py`, en todos los pilares, si las líneas de antes del bloque nombran el destino con artículo definido (`el directo`, `la charla`, `la sesión`…) sin una línea encima que diga qué es (`dimos una charla`, `un evento`…). Aviso de entrega con las cuatro preguntas. Borrador tumbado en `scripts/test-borradores-tumbados.py`.
- **⏳ Un evento que ya pasó se cuenta con un pasado que no se pueda leer en presente (2026-10-29).** Los verbos regulares en -amos/-imos son iguales en los dos tiempos (`organizamos`, `celebramos`, `presentamos`, `abrimos`, `contamos`), y con una fecha delante (`El miércoles 28 organizamos un evento…`) el lector puede entender que el evento está por venir. Se usa un pretérito que solo es pasado (`hicimos`, `dimos`, `tuvimos`) o una marca que lo fija (`ayer`, `el pasado miércoles`). **Mecanizado** como aviso en `validar-post.py` (`CONTEXTO: un evento pasado no se lee en presente`).
- **🔁 Cuando el recurso del gate cambia, la línea del enlace se reescribe (2026-10-29).** La línea 2 vende lo que da la página el día que sale el post, leído en la página ese día (`§4.4b-PROMESA`): el 28/10 el gate daba la presentación; desde el 29/10 da también la grabación, y la línea pasó de `en la presentación` a `en vídeo y en diapositivas`.
- **⚠️ Pendiente (A/B):** la vara de longitud por pilar no se ha cruzado con datos recientes (los mapas, larguísimos, están entre lo más viral). Se mide como se hizo con las horas antes de tocar más topes.
- **Lo que no cambia:** una sola puerta, el cuerpo no regala nada ni pide comentar (`post-workflow §8.1b`), y la escalera hacia el ninja (`§4.4b-TRANSICION`, justo abajo).

#### 🪜🪜 4.4b-TRANSICION · EL CUERPO LLEGA AL NINJA POR UNA ESCALERA, NO DE UN SALTO (2026-10-20) — GLOBAL, TODO POST CON ENLACE
> **Iker, sobre la historia de las avispas:** *"el bloque en sí me gusta… lo que me falla a veces es la transición, el salto de las líneas del cuerpo que van justo antes del bloque de spam ninja… el texto entre el gancho y el spam ninja tiene que, de manera progresiva, de manera suave, seguir el mismo hilo conductor de lo que vamos a vender… fluido, natural, coherente, sin perder la gracia"*. Es lo mismo que el primer jefe le tumbó a su agradecimiento el mismo día (`brand-voice §1b`, `SUS AGRADECIMIENTOS`: *"se leía como dos mensajes unidos"*).

**El fallo que describe, y no es del bloque:** el ninja ya sigue la broma del gancho y el dolor del cliente (`§4.4b-FORMA`). Lo que se rompe es el tramo de antes: el cuerpo cuenta solo la escena y el dolor de ventas aparece por primera vez dentro del ninja. Avispas v1: `Media cena se nos fue en espantarlas.` → `Buscar empresas a mano se come meses, no una cena.`, dos mensajes pegados por la palabra `cena`.

**LA ESCALERA, cuatro peldaños entre la escena y el ninja (vale para historia, meme, tarjeta, lead magnet con enlace, cualquier pilar nuevo y, desde el 22/10, **el peloteo con enlace a Luma o a la demo**: ahí el puente va de las menciones al dolor del lector, `post-workflow §4.0d` punto 0; solo el ultra ninja al mapa se libra):**
1. **La escena SIEMBRA la palabra del ninja** sin decir que es de ventas. Avispas: `Alguno salió corriendo.` · `Una se coló en casa.` La gracia se conserva: el lector aún no sabe que eso va a ser la metáfora.
2. **Una BISAGRA saca esa palabra de la escena** y la deja sola, todavía en el mundo de la historia: `Corrimos más por las que se colaron.`
3. **Un GIRO, en una línea y en primera persona, la lleva a ventas:** `Con las listas de empresas me pasa igual.` Aquí está la sorpresa, y llega con la palabra ya preparada.
4. **El DOLOR del informe de clientes, dicho con esa misma palabra:** `Se cuela de todo y acabas llamando a quien no encaja.` Detrás, la línea de contexto (si es un evento) recoge el tema con un pronombre (`El miércoles 28 lo vemos…`) y el ninja nombra la carencia y la cubre.
- **El test, en alto:** lee las tres líneas de antes del ninja y el ninja seguidos. Si la primera vez que sale el problema del cliente es dentro del ninja, hay salto. Si alguna línea suena a otro post pegado, hay salto.
- **Lo que NO se hace para suavizar:** explicar la metáfora (`Esto es como…` dos veces), meter el dolor en la línea 2 (mata el bucle y la gracia) ni alargar el post: la escalera cabe en 3-4 líneas cortas y la vara de longitud del pilar no cambia.
- **⛔ LA ESCALERA ES UN MOLDE DE FUNCIONES, NO DE FRASES (20/10): cada pieza rota como todo lo demás (`§2.0b`, `§2.0b-ECO`).** Lo que se repite es la función de cada peldaño; las palabras cambian en cada post. Bancos de partida, para no quedarse en el primero: **giro a ventas** `Con las listas de empresas me pasa igual` · `Vendiendo me pasa lo mismo` · `En ventas tiene otro nombre` · `Eso, con clientes, se llama…` · `Lo mismo que en una cartera`; **la recogida de la línea de contexto** `lo vemos` · `de eso va` · `cómo se para, lo contamos` · `eso mismo lo abrimos` · `justo de esto hablamos`. El giro y la recogida usados entran en las quemadas de su cuenta al publicar (`working-preferences §0f`), y el aviso `ECO` del validador ya canta si otra cuenta acaba de usar la palabra.
- **⛔ UNA SOLA PERSONA EN TODA LA ESCALERA (20/10).** `Con las listas de empresas me pasa igual.` seguido de `Se te cuela de todo y llamas…` mezcla el `yo` del giro con el `tú` del dolor, y el lector nota el cambio de voz justo en el peldaño que tenía que ser suave. El giro y el dolor van en la misma persona (`brand-voice`, canónico YO > NOSOTROS > TÚ: la confesión). **Y si quien confiesa el dolor es el dueño de la cuenta, va en PASADO** (`Se me colaba de todo y llamaba a quien no tocaba.`): en presente diría que hoy le sigue pasando a alguien que vende la solución (`brand-voice §NO CRITICAMOS`, la autocrítica implícita). El `tú` vuelve en el ninja, que es la oferta.
- **⛔ LA LÍNEA DE CONTEXTO RECOGE EL PROBLEMA CON UN VERBO DE LA CALLE (20/10).** `lo vemos` era correcto pero neutro; `lo solucionamos` suena a informe. Quedó **`El miércoles 28 lo arreglamos en directo, gratis.`**: `arreglar` es como lo diría un comercial y coge el problema de la línea de arriba. Ojo con que el verbo prometa lo que la sesión cumple (`§4.4b-PROMESA`): la sesión enseña a dar con las empresas que encajan, que es justo ese problema.
- **Sin medir:** que la transición gradual convierta más es criterio de Iker. Primer caso, la historia de las avispas (20/10).
- **Caso en meme (2026-11-11):** el ninja hablaba de una lista de empresas sin fondo y la palabra `lista` no salía en ninguna línea de antes: la bisagra (`Y casi nunca es por falta de ganas.`) pasaba directa al ninja. Arreglado sembrándola en la escena (`Insistir no es mandar lo mismo a toda la lista.`) y con un peldaño que dice el dolor con esa palabra (`Lo que vemos es una lista de empresas que no se acaba.`). En un meme corto el giro cabe en esa misma línea.
- **Mecanizado** como aviso de entrega en `validar-post.py` (todos los pilares; en el mapa, solo si el enlace no es el ultra ninja al mapa): imprime las tres líneas de antes del ninja y la línea 1 para leerlas juntas. En historia lo complementa el aviso `HILO CONDUCTOR` (`post-workflow §4.6-HILO`).

#### ⛔⛔ 4.4b-FORMA · DOS LÍNEAS PEGADAS Y SIGUIENDO LA BROMA DEL GANCHO. SIEMPRE, EN TODOS LOS PILARES (2026-08-12)

**La forma del ninja no es de un pilar. Es global**, y se rompió en dos pilares distintos la misma semana. El equipo: *"si el gancho de ayer era de los calvos, deberíamos seguir la broma de eso en el spam ninja"*.

```
✅ BIEN — dos líneas, un solo salto entre ellas
[la BROMA DEL GANCHO girada contra el dolor]
[UNA oración: dolor + quién lo resuelve] + ":" + enlace     ← más corta que la de arriba

❌ MAL — el enlace en una línea suelta, con un blanco encima
❌ MAL — una frase de venta que valdría pegada a cualquier otro post nuestro
❌ MAL — dos líneas largas: el bloque de dos se lee como cuatro
```

#### ⛔⛔ LAS DOS LÍNEAS, CORTAS: TOPE DE 55 CARACTERES SIN CONTAR LA URL (2026-08-13) — GLOBAL

**El tope es de las DOS líneas, no solo de la del enlace, y 80 no era "corto".** El check solo miraba la segunda y la dejaba llegar a 80, así que colé un ninja de 67 y 61. Iker, viéndolo: *"te dije a nivel global que el bloque de dos con el enlace tuviera cada línea corta, ¿por qué me has puesto esos pedazo de líneas?"*.

**El motivo es mecánico y por eso el número:** pasando de ~55 caracteres la línea **se parte en el móvil**, y entonces el bloque de dos se lee como cuatro, que es exactamente lo que el bloque existe para evitar (`§4.4b-FORMA`: pegado a la broma se lee como el remate del chiste; partido, vuelve a parecer un banner).
- **La URL no cuenta.** Iker ya lo dijo el 07/08: *"me da igual que la frase con el enlace caiga a 2 líneas"*. Lo que se mide es el TEXTO.
- **Referencias que sí funcionaron:** la línea del enlace del tatuaje (0,151%, el mejor CTR del año) ocupa **30**; la de la historia del 13/08, **48**.
- ⚠️ **Y lo que cuesta, dicho en voz alta:** con el tope en 55 se habrían marcado la **primera** línea del tatuaje (69) y la de la historia del 13/08 (71), y las dos son de posts que funcionaron. Se elige el criterio de Iker sobre esos dos puntos porque **el que lo ve renderizado en el móvil es él**. Si algún día el dato dice lo contrario, se sube el número y se anota aquí.
- **Y ojo con el reparto cuando aprietas:** metiendo dolor Y solución en la segunda línea no cabe. El ninja del 29/07, que es el mejor, lo reparte al revés: **el dolor va arriba con la broma y abajo queda solo la solución corta** (*"Esa parte ya la tenemos hecha:"*). Ese es el molde cuando el espacio va justo.

**Mecanizado** en `validar-post.py` como fallo duro (`Spam ninja: LAS DOS lineas cortas, <=55 sin la URL`), en todos los pilares.
- **📏 Y PARA QUE EL BLOQUE NO CAIGA A TRES LÍNEAS EN ESCRITORIO, LA LÍNEA DEL ENLACE ≤51 (medido el 2026-10-02).** Sobre una captura suya de un post publicado: 75 caracteres ocupan 674 px de ~706 útiles, o sea que caben ~78 por línea. El enlace acortado (`lnkd.in/…`) son 24 más un espacio, así que al texto de la línea 2 le quedan ~53 de techo y **51 con margen**. Una línea de 54 pasó el tope de 55 y aun así iba a saltar. **Y con el enlace pegado, la línea 2 siempre se VE más larga que la 1** (escalera ascendente a la vista, 462 px contra 676 en la captura): el empate de longitudes que cuenta el validador es del texto sin enlace y no se ve en pantalla. Aviso en `validar-post.py` (`la linea del enlace <=51`). ⚠️ Una sola captura y de escritorio: en móvil la línea con el enlace se parte siempre, y eso ya estaba aceptado (07/08).

**LA AUDITORÍA QUE LO DECIDE (2026-08-12, clics reales de las 3 cuentas).** Solo posts con **nuestro** enlace, **sin mapas** (allí manda el ultra ninja y el CTA es siempre el mismo) y con **más de 5.000 impresiones**, que por debajo el CTR es ruido:

| forma del ninja | n | CTR mediano | clics / 100 interacciones |
|---|---|---|---|
| **bloque de DOS pegadas** | 4 | **0,205%** | **36,7** |
| línea suelta | 8 | 0,069% | 16,0 |

**Y el par que lo prueba sin ruido posible, dos memes casi idénticos en alcance:**

| post | impresiones | eng/1k | clics | CTR | ninja |
|---|---|---|---|---|---|
| **29/07 el primer jefe** (tatuaje) | 93.744 | 2,4 | **142** | **0,151%** | **bloque de 2, sigue la broma** |
| 06/08 el primer jefe (vender es un caos) | 95.913 | **6,0** | **4** | 0,004% | línea suelta, broma nueva sin recoger |
| 12/08 el tercer jefe (los calvos) | 58.925 | 3,7 | 17 | 0,029% | línea suelta, broma nueva sin recoger |

**⭐ LA PARADOJA QUE LO DESTAPÓ, y es del equipo:** *"¿por qué hemos mejorado todas las métricas y no los clics?"*. El engagement por mil impresiones se ha **multiplicado por casi 4** (1,6 → 6,0 de julio a agosto) y los clics han caído de 76-142 a 4-17. **Un post que gusta más y se pincha menos no es un misterio del algoritmo: es que la puerta está peor puesta.** Los dos mejores posts de agosto en interacción son los dos peores del año en clics, y los dos llevan el enlace en una línea suelta.

**POR QUÉ FUNCIONA EL BLOQUE DE DOS, para no "simplificarlo" otra vez:** la línea de arriba es el **peaje emocional**. Sin ella el enlace aparece después de un blanco, aislado, y se lee como el banner de un anuncio, que es exactamente lo que el ojo ya sabe saltarse. Pegado a la broma se lee como el remate del chiste, y al remate del chiste no se le hace scroll.

**⛔⛔⛔ EN CUALQUIER PILAR, EL NINJA RECOGE LA METÁFORA, LO PUNCHY O EL CONCEPTO DEL GANCHO (2026-10-22) — GLOBAL.** *"Me parecía un error garrafal… espero que en ningún otro pilar de contenido tengamos ese error, de que el spam ninja no recoja lo del gancho. Tiene que recoger la metáfora del gancho, lo punchy o el concepto, lo que sea. En cualquier pilar"*. El caso: los peloteos con enlace a Luma o a la demo llevaban un ninja que no recogía nada del gancho ("Las 10" de Aragón del 16/10, `la sala de calderas del Pirineo` → `La puerta de cada empresa…`, **0,034%**), contra el mapa de Álava del 22/09 que recogía `la nevera del norte` (**0,166%**). **La causa estaba en el validador:** eximía al mapa de este check y del de la transición porque el mapa llevaba el ultra ninja (`Mapa completo aquí:`, que se pincha solo), y la exención siguió viva cuando el enlace pasó a Luma. **Desde el 22/10 el único ninja que se libra es el ultra ninja al mapa**; un peloteo con enlace a Luma o a la demo cumple el molde entero, con su línea puente (`post-workflow §4.0d` punto 0). Primer caso escrito así: el mapa de Bizkaia de Iker del 22/10 (`desván` → `Rebuscar en el desván a oscuras…` / `Encontrar ahí a tus clientes sí te lo enseñamos:`). Las excepciones las decide Iker (la suya: `obviamente hay excepciones`), no el validador. El borrador tumbado está en `scripts/test-borradores-tumbados.py`.

**⛔⛔ LA BROMA SE REPITE CON SU PALABRA DENTRO, LITERAL (2026-08-13).** *"Quiero que repitas explícitamente la broma o lo punchy del gancho siempre en el spam ninja"*. Si el gancho dice `diccionario`, **la palabra `diccionario` aparece dentro del bloque del ninja**. No vale girar el chiste de lejos con otro vocabulario.

> 🔴 **AQUÍ PONÍA LO CONTRARIO, y era mío.** El párrafo anterior decía *"los dos mejores ninjas de la casa no repiten NI UNA palabra del gancho, lo que se recoge es el chiste y no el vocabulario"*. Eso era una **observación mía** sacada de mirar dos posts (`working-preferences §0c`: mis deducciones no son reglas), y encima **se contradecía con la subsección de aquí abajo**, la del ninja sin broma, que desde el 12/08 sí obliga a repetir el OBJETO y el VERBO tal cual. Con las dos escritas, el ninja del meme del 13/08 salió colgado de una palabra de la IMAGEN (`la lista`) en vez de la del gancho. **Iker unifica las dos reglas en una: la palabra se repite siempre, haya chiste o no.**

**Por qué la palabra literal y no solo el chiste:** el gancho es lo único que el lector ha leído seguro, y **la palabra repetida es la señal de que el ninja pertenece al post**. Sin ella, el bloque aparece a mitad de texto con vocabulario nuevo y el ojo lo trata como banner. Con ella se lee como el remate del chiste, y al remate del chiste no se le hace scroll.

- **Repetir la palabra es el SUELO, no el techo.** Encima hay que **girar la broma contra el dolor**, normalmente en la forma *"eso lo hace cualquiera, lo otro no"*. Citar la palabra sin girar nada es peor que no citarla.
- **El test, y es de cinco segundos:** tapa el post y lee solo las dos líneas. **Si valdrían pegadas a cualquier otra publicación nuestra, están mal**, aunque lleven la palabra dentro. `De montar esa lista nos encargamos nosotros` vale para los 200 posts que hemos hecho: por eso sacó 4 clics con 95.913 impresiones.
- **Ejemplo del 13/08 (meme del primer jefe):** gancho `El diccionario cierra más ventas que el teléfono` → ninja `Un nombre nuevo lo saca el diccionario, el de quien paga no.` La palabra está, y encima el chiste se vuelve del revés: lo que el diccionario sí da contra lo que no da.
- **Mecanizado como FALLO DURO** en `validar-post.py` (`Spam ninja: REPITE una palabra del gancho, literal`), en todos los pilares. **El mapa solo se libra con el ultra ninja** (`Mapa completo aquí:` a la página del mapa); con Luma o la demo, cumple como todos (22/10, abajo). Compara por raíz de 5 letras y sin tildes, así que el `plantó` del gancho casa con el `planta` del ninja.

##### 🎯 ¿Y SI EL POST NO TIENE BROMA? SE SIGUE LO MÁS PUNCHY DEL GANCHO: SU OBJETO Y SU VERBO (2026-08-12)

**Media parrilla no es meme.** Una historia, un mapa o un despiece no llevan chiste, y ahí la regla de arriba se quedaba coja: "seguir la broma" no se puede cumplir si no hay broma, y por ese hueco se cuela la frase de catálogo. El equipo: *"si no hay broma, pues aprovechar y seguir lo más punchy del gancho en el spam ninja"*.

**Lo más punchy de un gancho son siempre las mismas dos piezas** (`§2.0a`, que pide objeto físico + verbo con techo): **el OBJETO que pinta la imagen mental y el VERBO que frena el scroll.** Esas dos son las que se recogen.

1. **Subraya el objeto y el verbo del gancho.** *"Le pregunté a qué empresas quería vender y me **plantó** el **portátil** delante"* → objeto `portátil`, verbo `plantar`.
2. **La línea de dolor los reutiliza girados contra el lector**, normalmente en la forma *"eso lo hace cualquiera, lo otro no"*: *"Un **portátil** lleno de filas lo **planta** cualquiera, el nombre de dentro no."*
3. **La línea del enlace resuelve exactamente lo que la de arriba dice que falta**, y ahí ya se habla de identificación, **con el complemento puesto** (`§4.4b-EXPLICITO`): *"Te damos el nombre del que compra dentro, con su contacto: {link}"*. ⛔ **`con su contacto`, no `con su teléfono` (2026-09-16)**: no está confirmado que la herramienta entregue el móvil de cada persona (`§4.4b-PROMESA`), y ofrecer el teléfono de un tercero es la familia de datos de terceros de `brand-voice §2c-DATOS`. Ojo, `teléfono` NO tiene ningún capado detrás: está en nuestros mayores posts (168.926 · 192.303), pero como el teléfono **del comercial**, no el de otra persona que nosotros entregamos. 🔴 **Aquí ponía `"Ese nombre lo ponemos nosotros"` y era exactamente el fallo que `§4.4b-EXPLICITO` prohíbe**: la receta enseñaba la elipsis en su propio ejemplo.

**Por qué esto no es adorno:** el gancho es lo único que el lector ha leído seguro (`§2.0`, el corte del "ver más"). Si el ninja usa su objeto y su verbo, el lector reconoce de dónde viene y lo lee como el remate del post. Si usa vocabulario nuevo, el ninja aparece como un cuerpo extraño a mitad del texto, que es cuando el ojo lo trata como banner.

**⛔ Y aquí no se relaja el techo del verbo (`§2.9`):** se reutiliza el mismo verbo del gancho o uno de su familia, no se sube un peldaño más para "mejorarlo". El punch ya estaba elegido arriba; en el ninja solo se recoge.

**Mecanizado en `validar-post.py`**, y hacía falta porque **la regla ya existía desde el 10/08 y los dos memes pasaron con 43/43**: el check aceptaba la línea suelta porque, al no haber línea encima dentro del bloque, cogía como "dolor" la última línea del bloque **anterior**, que casi nunca está vacía. Ahora son dos checks: **`DOS lineas pegadas`** (fallo duro, todos los pilares; el mapa solo se libra con el ultra ninja) y **`el ninja tiene que seguir la BROMA del gancho`** (aviso de entrega que imprime las palabras del gancho, porque esto es criterio y por léxico no se puede exigir).

**La única excepción sigue siendo el MAPA**, con su ultra ninja de una línea (`Mapa completo aquí: …`), que es de otra naturaleza y está medido aparte.

**⛔ Y ESA ORACIÓN LLEVA LAS DOS COSAS: EL DOLOR *Y* QUE LO RESOLVEMOS (2026-08-07).** No basta con nombrar el dolor y soltar el enlace: falta la mitad que convierte el dolor en motivo para pinchar.
```
✅ Saber quién firma dentro cuesta meses y eso lo resolvemos nosotros: https://…
   ⚠️ SIN coma antes de la "y" (brand-voice §3). Se me colo al escribir este mismo ejemplo.
❌ Saber quién firma dentro es lo que cuesta meses: https://…        (solo dolor, sin solución)
❌ Dar con las empresas es fácil. Saber quién firma, no. https://…   (dos oraciones)
```
**Antes esto se hacía en DOS oraciones y con eso se cumplía, pero era largo.** El trabajo ahora es meter las dos mitades en UNA sola y corta: dolor, coma, y quién lo resuelve. El equipo: *"el único error que hacías antes es que lo decías muy largo y en dos oraciones; dilo más corto y en solo una"*.

**⛔ EL FORMATO EXACTO DEL NINJA: UNA SOLA ORACIÓN + DOS PUNTOS + ENLACE, TODO PEGADO (2026-08-07).**
🔄 Superado el 27/08 por `§4.4b-MOLDE` (bloque de DOS líneas ≤55, el enlace en la 2) y el 05/10 por `aboutme §1` (destino `https://neety.com/solicitar-demo`; el enlace del ejemplo se ha actualizado).
```
✅ Saber quién firma dentro de cada una es lo que cuesta meses: https://neety.com/solicitar-demo
❌ Dar con estas 12 es lo fácil. Saber quién firma dentro, no. https://…   (DOS oraciones y el enlace)
❌ Dar con estas 12 es lo fácil.⏎⏎https://…                                (el enlace suelto en su línea)
```
- **Da igual que esa línea caiga a dos líneas en el móvil.** el equipo: *"me da igual que la frase con el enlace caiga a 2 líneas, lo que NO quiero son 2 oraciones y el enlace todo junto"*. Es la única excepción al ancho de línea de `§3.2`, porque la URL mide lo que mide.
- **🔴 Y esto ya se hacía bien: lo rompí yo el 07/08.** Escribí que *"el enlace va SIEMPRE en línea individual porque la URL es lo único que no puedo acortar"*, y era una deducción mía disfrazada de regla (`working-preferences §0c`). Iker no lo había pedido nunca. **Cuidado con las reglas que suenan razonables y no vienen de él ni de un dato.**

**Qué es:** 🔄 Superado el 05/10 por `aboutme §1`: la puerta de agendar es `https://neety.com/solicitar-demo` (antes `recursos.neety.com/agendar/`). El link de agendar (`https://neety.com/solicitar-demo`, `aboutme §1`) tejido DENTRO del cuerpo con gracia. **No es el cierre** y no consume la regla del UNO (§4.5): el post cierra después con un bold statement aparte.

> ## 🔄 EL DOLOR NO CAMBIA, LA FRASE SÍ: EL SPAM NINJA ROTA SIEMPRE (2026-07-31)
>
> **El punto de dolor está cerrado y no se toca:** desde el informe de las 50 demos sabemos que lo que compran es **encontrar al cliente ideal, la empresa Y la persona que decide dentro**. Ya no se habla del "momento adecuado" ni de la señal: eso era lo que creíamos nosotros, no lo que dicen ellos (`project-diferenciador-real-clientes`).
>
> **Pero la FORMA rota en cada publicación.** el equipo, textual: *"seguro que hay miles de variantes, no puede ser que siempre me digas es dar con el que decide"*. Un cierre calcado hace que **la publicación nueva no se note nueva**, que es exactamente lo contrario de para lo que existe.
>
> **La mejor variante es la que cuelga de la BROMA DEL GANCHO**, no una frase de catálogo. Si el post va de un tatuaje, el spam ninja habla de tatuajes:
> > `Tatuarse es lo fácil. Lo caro es saber de quién tiene que ser el logo.`
> > `Esa parte ya la tenemos hecha: {link}`
>
> **Ángulos distintos para decir lo mismo**, por si el gancho no da juego: acertar la empresa · saber a quién le hablas · elegir bien la lista · quién firma de verdad · a quién merece la pena perseguir · la mitad del trabajo es la lista · dar con el nombre correcto.
>
> **🔄 YA USADAS EL 29-31/07, y hoy libres otra vez:** `dar con el que decide` · `son meses a mano` · `te lo damos hecho` (meme del primer jefe del 29/07, historia de Iker del 29/07 y mapa de Asturias del 31/07). **Mecanizado en `SPAM_QUEMADO` de `validar-post.py`**: fallo duro solo para la cuenta que la usó y durante 21 días (`§2.0b-VENTANA`); al publicar se mete ahí la frase usada con su fecha y su cuenta. `te lo damos hecho` gusta porque es punchy, así que se conserva el punch cambiando el verbo: `esa parte ya la tenemos hecha`, `ese trabajo ya está hecho`, `eso te lo damos resuelto`.

> ## 📅 EL EVENTO DE SEPTIEMBRE: 3 POSTS A LA SEMANA, UNO POR CUENTA (2026-08-03)
>
> ⛔ Obsoleto desde el 24/09: el evento ya pasó; lo que sigue es registro, no regla de planificación.
>
> **NEETY FORWARD** · `https://luma.com/ujffj66o` · **24 de septiembre, 17:30, Donostia** · **80 plazas**, privado y por solicitud · se anuncia **la nueva generación de Neety** en primicia. **Talent House es la SEDE**, no el producto: me confundí el 04/08. Puertas 17:30, arranque 18:00, y **las solicitudes se revisan una por una**, que es lo que sostiene el FOMO.
>
> **LA REGLA, y hay que recordarla en la planificación semanal sin que la pidan:** cada semana, **como mínimo 3 publicaciones llevan este enlace, una de cada cuenta**. Va tejido con spam ninja normal, siguiendo la broma del gancho de ESE post, igual que el de agendar.
>
> ### 🛑 NO SE PUBLICA UN POST DE EVENTO SIN EL OK DE LOS MENCIONADOS (2026-08-05)
>
> **Pasó de verdad:** el post del evento se subió y **hubo que borrarlo**, porque el jefe pidió el visto bueno previo de los mencionados.
>
> **El porqué, que es la parte que hay que entender para no volver a equivocarse:** en un **mapa** mencionas empresas frías y estás publicando **información pública** sobre ellas, no las comprometes a nada. En un **evento**, la mención **ASOCIA a esa persona o empresa con el acto**: parece que van, que lo apoyan o que lo patrocinan. Eso ya no es información, es implicarles, y **necesita su permiso**.
> - Aplica a **todos** los mencionados: partners, clientes y sede.
> - **Va como aviso fijo del validador** (`--pilar evento`), así que sale solo en cada entrega y se pega en la respuesta. No depende de que yo me acuerde.
> - **Y adelanta el aviso:** si el post se entrega un lunes para publicar el martes, el OK hay que pedirlo el lunes. Avisar el mismo día de subir no sirve de nada.
> - **🔄 Quién da el OK (2026-09-18):** al mencionado no le escribe Iker; el OK lo gestiona **el primer jefe**, y para Iker basta con que el jefe apruebe el post. Y si los mencionados **ya los anunció la página de Neety** como ponentes con su permiso (caso del cartel de ponentes del 18/09), volver a nombrarlos no necesita una ronda nueva: ya están asociados al acto. El aviso del validador se lee así: ¿lo ha aprobado el jefe?
>
> ### 🏷️ CADA BLOQUE DE MENCIONES DICE QUÉ SON (2026-08-05)
>
> **En un post de evento, cualquier lista de nombres se lee como lista de ASISTENTES.** Así que el rótulo tiene que decir explícitamente qué son esas personas, y decir la verdad.
> - Yo puse `Y estos ya no persiguen a nadie a ciegas:` sobre el bloque de clientes. Iker lo cambió a **`Y estos CLIENTES ya no persiguen…`** precisamente porque *"no sé si van a ser asistentes confirmados o no, así que por si acaso"*.
> - **Rótulos que sí dicen la verdad:** `Lo montamos con:` (partners, están en el cartel) · `Y estos clientes…` (son clientes, no sabemos si van) · `Confirmados:` (solo si tienes la lista de Luma delante).
> - **Por qué importa más que la elegancia:** si alguien de la lista comenta *"yo no voy"*, el post se cae entero y arrastra la credibilidad de las otras menciones. **Un rótulo ambiguo es una afirmación que no puedes defender.**
>
> ### 🏅 LO QUE YA HACÍA UNAI Y HABÍAMOS PERDIDO (recuperado el 2026-08-05 del cajón `otro`)
>
> Al crear el pilar aparecieron **7 posts de evento y premio** clasificados como `otro`. El equipo: *"ahí hacía conceptos muy originales, porque de por sí sabía que la publicación de evento no le interesa a nadie"*. Tenía razón, y de esos posts salen **tres reglas que ninguna receta tenía escritas**:
>
> **1. EL EVENTO ES EL DECORADO, NO EL TEMA.** El post va de una **lección que le sirve al lector**; el evento solo es dónde pasó.
> > *"Ganamos una final nacional con solo 4 minutos para vendernos. **Y lo que aprendí no va de vender** 👇"*
> El gancho suelta el logro y **en la misma frase lo desactiva**: lo interesante no es el premio, es lo que aprendió. Y lo que aprendió es transferible: *"el que más sabe del producto no es el que más cierra"*.
>
> **2. GIRA EL FOCO HACIA OTRO. El mejor de todos no habla de nosotros:**
> > *"Que dos clientes subieran a un escenario a vendernos ellos **no fue casualidad** 👇"* (4.140)
> El protagonista son los clientes, nosotros somos el testigo. `No fue casualidad` es el bucle. Es la versión de evento del **`alguien`** del post del 05/08: **hablar de un tercero rinde más que hablar de uno mismo**, y encaja con el dato de que nuestro bold claim sobre nosotros hizo 4.426 y el que hablaba del oficio del lector, 138.828.
>
> **3. LOS AGRADECIMIENTOS VAN AL FINAL, NUNCA EN EL GANCHO.** En los dos buenos, el *"gracias a…"* con las menciones está en las últimas líneas. Cuando el gracias abre el post (*"🎉 Nos hemos llevado el tercer premio…"*, 5.695 · *"Neety, startup ganadora de…"*, 8.167) el post rinde por debajo de lo que podría, porque **ya has contado el final en la primera línea**.
>
> **⚠️ Y la vara de este pilar es baja: entre 1.100 y 8.200 impresiones.** Son posts de autoridad, no de alcance. **Se hacen igual, pero sabiendo eso**: el objetivo es que existan y que las menciones lleguen, no batir a un mapa.
>
> ### 📊 EL GANCHO DE UN EVENTO NO ES UN ANUNCIO (medido el 2026-08-05)
>
> **1. Anunciar no funciona, ni fuera ni dentro.** De los **60 mejores ganchos del corpus de competencia**, por tipo: **bold_claim 8 · story_opener 5 · curiosity_gap 5 · pattern_interrupt 2 · announcement 2**. Los que petan no dicen qué son: *"The SDR role isn't entry-level anymore"* (37.2x), *"España tiene un problema"* (44.6x), *"Uncomfortable Truth for Employers:"* (39.4x), *"CARTA DE DESPEDIDA"* (35.5x).
>
> **2. Y la línea que separa nuestros dos bold claims lo explica todo.** Iker temía que sin autoridad un bold claim no nos funcionara. **Tiene razón a medias**, y nuestros propios datos parten la duda:
>
> **🔴 Y AQUÍ ME EQUIVOQUÉ, VALE LA PENA CONTARLO PORQUE EL ERROR ES REPETIBLE.** Enseñé esta tabla como prueba de que los bold claims nos funcionan:
> | Nuestro bold claim | Impresiones |
> |---|---|
> | *"Subir en ventas siempre pasa factura."* | 138.828 |
> | *"Finalistas en el #DES2025 en Málaga."* | 4.426 |
>
> **Iker lo tumbó en un segundo: los DOS son memes.** Y las impresiones del meme están infladas porque LinkedIn amplifica cuando dispara la reacción de risa (`outliers §3.11`), cosa que ya teníamos escrita. **Yo estaba comparando un meme bueno con un meme malo y llamándolo comparación de ganchos.** Al filtrar memes, **nuestros bold_claim fuera de meme son n=0**: cero evidencia.
>
> ### ⭐⭐ LO QUE SÍ DICEN LOS DATOS: MANDA EL PILAR, NO EL GANCHO
> Mediana de impresiones de nuestras 3 cuentas, por pilar:
> | Pilar | n | Mediana |
> |---|---|---|
> | **peloteo_mapa** | 16 | **24.152** |
> | peloteo_los10 | 4 | 18.140 |
> | meme | 31 | 6.905 |
> | historia | 5 | 6.243 |
> | lead magnet | 20 | 4.856 |
> | **otro** (post suelto) | 51 | **3.072** |
>
> **Un mapa tiene 8 veces la mediana de un post suelto.** Así que ante un post que no es de pilar (un evento, un anuncio), **la palanca no es el gancho: es meterle la mecánica de un pilar que funcione**, y en el peloteo esa mecánica son las MENCIONES. Antes de iterar el gancho por quinta vez, consigue más nombres reales que mencionar.
>
> **📐 LA LECCIÓN METODOLÓGICA, que vale para todo análisis futuro:** **antes de comparar cualquier variable, comprueba que no está confundida con el pilar.** El pilar domina tanto que casi cualquier corte que no lo controle acaba midiendo el pilar por accidente. Lo mismo pasa con la CUENTA (`§4.2 Paso 1`: los mapas del primer jefe caen entre 3,2x y 3,7x hagan lo que hagan).
>
> ### 🏟️ EL FORMATO VALIDADO PARA ANUNCIARLO: VENDE LA SALA, NO EL PROGRAMA (investigado el 2026-08-05)
>
> **De dónde sale.** De los 500 outliers del corpus de competencia, **13 anuncian un evento**. Los dos mejores del mismo autor, **Grace Gong (11.6x y 14.4x)**, usan el mismo motor, y no es el que usa todo el mundo:
> > *"I launched 3 summits in 12 months. 50+ hand-picked leaders per room. (…) **I built this because I was tired of walking into conferences and meeting randos. So I curated the entire room.**"*
>
> **El motor es LA SALA.** No el programa, no los ponentes, no la agenda. Cuenta **quién está dentro y por qué se ha elegido a mano**. Es de otro sector (eventos de IA y VC), así que no copiamos a nadie de ventas y no hace falta acreditar (`--referencia-fuera`).
>
> **🔴🔴 CORRECCIÓN DEL MISMO DÍA, Y ES A ESTA REGLA DE AQUÍ ABAJO: "DESPUÉS EL AFORO" NO SIGNIFICA QUE LA LÍNEA 2 SEA EL AFORO.** Escribí esto por la mañana y por la tarde me llevó a entregar `Un post no te sienta en la sala con los que compran. / Solo hay 80 plazas y las elegimos una a una:`. El equipo: *"esa segunda línea tiene que seguir la narrativa y solucionar el punto de dolor de la primera"*.
> - **El fallo de fondo: hay DOS moldes y apliqué solo uno.** El del EVENTO (`§4.4b`, Grace Gong: sala + aforo + fricción) dice **qué información va**; el del NINJA (`§4.4b-BLOQUE`: la 1 nombra la carencia, la 2 la cubre) dice **qué papel hace cada línea**. Al venir el enlace de Luma me fui entero al primero y me salté el segundo.
> - **La línea 2 nunca es "el dato que falta": es LA COBERTURA de lo que la 1 dice que falta.** El aforo cabe dentro de ella, pero **formulado como cobertura**, no como ficha:
> ```
> ⛔ Un post no te sienta en la sala con los que compran.    <- la carencia, bien
>    Solo hay 80 plazas y las elegimos una a una:           <- ficha del evento, no cubre nada
>
> ✅ Un post no te sienta en la sala con los que compran.    <- la carencia, bien
>    A esa sala solo entran 80 personas y las elegimos:     <- la CUBRE, y lleva el aforo dentro
> ```
> - **La bisagra es el demostrativo**, igual que en el molde medido del tatuaje (`Esa parte ya la tenemos hecha`, 0,151%): **`A esa sala`** engancha con `la sala` de arriba y convierte el aforo en la respuesta. Sin él, las dos frases son correctas por separado y el bloque no significa nada junto.
> - **El test de los 5 segundos lo caza:** ¿la línea 2 valdría pegada a cualquier otro post nuestro? `Solo hay 80 plazas` sí ⛔. `A esa sala solo entran 80 personas` no ✅.
>
> **⛔⛔ Y EN EL NINJA DE DOS LÍNEAS EL ORDEN ES: PRIMERO QUIÉN ESTÁ DENTRO, DESPUÉS EL AFORO (2026-08-27).** Las 4 piezas de abajo son para un POST de evento entero. Cuando el evento viaja dentro de otro pilar (`§4.4b`, el enlace de Luma ocupa el hueco del ninja), hay que meterlas en **dos líneas**, y ahí es donde se pierde el valor.
> - **El fallo:** entregué `Un post nunca nos sienta en la misma sala. / Solo hay 80 plazas y se piden una a una:`. El equipo: *"no creo que estemos explicando bien el valor que va a tener para la gente asistir al evento"*. **Las dos líneas vendían la PUERTA y ninguna la HABITACIÓN.**
> - **La escasez sin valor es una puerta cerrada sin nada detrás.** `80 plazas` solo aprieta si antes sabes qué hay dentro; si no, es un número.
> - **EL MOLDE:** línea 1 = **qué te llevas de la sala** (colgado de la broma del gancho); línea 2 = **cuántos caben y cómo se entra** + enlace.
> ```
> Un post no te mete en la sala con los que compran.   (50)  ← la habitación
> Solo hay 80 plazas y las elegimos una a una:         (44)  ← la puerta
> ```
> - **⭐ Y `las elegimos una a una` hace DOS trabajos en cuatro palabras:** es la fricción de entrada **y** es el *"I curated the entire room"* de Grace Gong, que es el motor medido (11.6x y 14.4x). La versión anterior (`se piden una a una`) solo decía la fricción; en pasiva se pierde que **la sala la elegimos nosotros**, que es justo lo que la hace valiosa.
>
> **Las 4 piezas, en orden:**
> 1. **Cifra de aforo + fricción de entrada** en el gancho (`80 sillas … no se compran, se piden`). La escasez va delante.
> 2. **El camino no tomado**: *"podríamos haber montado un webinar y meter a 500. Elegimos al revés."* Esto es lo que convierte una limitación en una decisión.
> 3. **El enemigo**: por qué lo montas. Grace: *"eventos donde acabas conociendo randos"*. Nosotros: *"eventos de ventas donde acabas hablando con gente que ni compra ni vende"*.
> 4. **La composición de la sala en bloque corto** (inversores / directores comerciales / clientes), y solo entonces el enlace.
>
> **Por qué encaja tan bien con nosotros:** el FOMO deja de ser *"te pierdes una charla"* y pasa a ser **"no vas a estar en la sala donde están los que deciden"**, que es literalmente lo que vende el producto.
>
> **Mecanizado** en `validar-post.py --pilar evento`: exige el enlace de Luma y falla si el post se pone a vender agenda o ponentes.
>
> **🔗🔗 Y EL ENLACE DE LUMA VALE EN CUALQUIER PILAR, NO SOLO EN UN POST DE EVENTO (2026-08-21).** Es el corolario del aviso de aquí arriba —*un post informativo del evento no lo lee nadie*— y estaba sin escribir: si el evento **viaja dentro** de una historia, un meme o un mapa, **el enlace que viaja es el de Luma y ocupa el hueco del de agendar**, con las reglas de forma del ninja intactas (`§4.4b`). No se apilan las dos puertas de conversión en el mismo post.
> - **Mecanizado el 21/08**, porque el validador no lo contemplaba: los cuatro checks del dominio estaban atados a `--pilar evento` y tumbaban la historia del primer jefe del 21/08, que es exactamente como manda venderlo. Ahora lo que decide es que **el único enlace de fuera sea el de Luma**, sea cual sea el pilar.
> - ⚠️ **Y lo que cuesta, dicho: ese post ya no mide clics a `/agendar/`**, así que no entra en la casilla de `§4.4e` ni en la vara de CTR del pilar. Se mide contra el propio Luma.
>
> **🔗 EL ENLACE VA DIRECTO A LUMA. DECIDIDO, no lo vuelvas a proponer (2026-08-05).** Propuse montar `recursos.neety.com/evento/` para que el clic fuera nuestro, como en los mapas, y lo descartó: **"cada clic intermedio es fricción, y aquí no busco tráfico, busco inscripciones"**. Un evento **presencial y en Euskadi** ya tiene bastante barrera de entrada como para meterle un salto más. **El razonamiento del ultra ninja NO aplica aquí**: allí la página intermedia añadía valor (el mapa embebido era el recurso prometido); en el evento no añadiría nada, solo un clic. Retirado también el aviso del validador.

> ### 🪧🪧 EL CARTEL DE ASISTENTE ("I'm attending") YA ES EL ANUNCIO: EL TEXTO NO LO REPITE (2026-08-27)
>
> **De dónde sale:** la tarjeta de asistente de la compañera de clientes para Neety Forward — foto suya, cargo, `jueves, 24 septiembre`, `Donostia-San Sebastián`, `forward.neety.com` y la fila de speakers confirmados, todo escrito **dentro de la imagen**.
>
> **Por qué es un caso aparte y no otro post de evento:** en un post normal la foto insinúa y el texto cuenta. **Aquí la imagen ya dice el qué, el cuándo, el dónde y el quién**, así que es el caso extremo de `§2.0c-VISUAL`: cualquier gancho que hable del evento **repite lo que el lector ya ha leído en la foto** y se queda sin remate. Y encima llega con el olor a venta puesto desde el primer segundo, que es justo lo que hunde el pilar (no lo lee nadie).
>
> **LAS TRES REGLAS, y valen para cualquier cartel de asistente futuro (los de speaker incluidos):**
> 1. **El gancho ancla en el OFICIO del que publica, no en el evento.** En las cuentas de la compañera de clientes y la compañera de diseño eso ya lo manda `aboutme §2-CARRIL-GANCHO`; aquí además es lo único que abre bucle, porque el evento no puede abrir ninguno: ya está contado en la imagen.
> 2. **Ni la fecha, ni la ciudad, ni la palabra evento en el gancho** (`§2.0a`: nunca se nombra lo que se anuncia). La fecha puede volver **al final**, como guiño que cierra el bucle del gancho, que es donde `§2.0c` permite mirar a la foto.
> 3. **El evento entra SOLO por el ninja**, con su puerta única de Luma (`§4.4e-PUERTA`) y vendiendo LA SALA (`§4.4b`). El cuerpo va del oficio; la sala aparece cuando ya te han leído.
>
> **⚠️ Y el aviso de los mencionados pesa el doble**, aunque el texto no mencione a nadie: **los logos del cartel asocian a esas empresas con el acto igual que una `@`**. El OK previo es de ellas también.
>
> **🔗 El dominio del cartel manda sobre el de Luma:** si la imagen imprime `forward.neety.com`, el enlace del post es ese y no `luma.com/ujffj66o`. Es un 302 de Cloudflare que **conserva la query entera**, así que el UTM llega igual (comprobado el 26/08, `§4.4b-UTM`). **Mecanizado el 27/08:** los cinco checks que trataban el enlace del evento (`enlace fuera`, `spam ninja presente`, `https:// delante`, `carácter 650` y `EVENTO: lleva el enlace`) miraban solo `luma.com` y tumbaban un post que hacía lo correcto. Ahora los cinco aceptan los dos dominios.

> **⚠️ EL DOLOR DEL EVENTO NO ES EL DE AGENDAR, Y CONFUNDIRLOS LO MATA.** El de `/agendar/` es *encontrar al cliente ideal*, y está validado. **Asistir a un evento no le resuelve eso a nadie**, así que ese ángulo aquí no pega. El dolor del evento es otro y es **FOMO puro**: aforo cerrado, hay que solicitar plaza, se anuncia la versión nueva del producto, y **la sala se llena con la gente que decide**. Lo que duele no es perderse una charla, es **enterarte después de lo que se dijo y de quién estaba**.
>
> **🔴 Y EL AVISO INCÓMODO, que va con cada plan:** un post informativo promocionando el evento **no lo lee nadie**. Pasa con todas las que son solo informativas y de texto. El evento **solo se vende dentro de formatos que ya son outlier** (meme, mapa, despiece, historia): el post gana el alcance por su propio motor y el evento viaja dentro. Nunca al revés.
>
> **⚠️ EL DESAJUSTE GEOGRÁFICO SE VIGILA.** Un mapa de Castilla y León lo lee gente de allí y el evento es en Donostia. No lo tumba (los 3 founders son vascos y su red está allí), pero **cuando el post sea de una región lejana, el evento va en la PÁGINA del mapa y no en el cuerpo**, que es lo que hacemos hoy.

> ## ⚔️ HAY DOS TIPOS DE SPAM Y NO SE MEZCLAN (2026-07-31)
>
> **1 · SPAM NINJA — el de siempre. Vale para TODOS los pilares menos el mapa.**
> Sigue la broma del gancho, vende, y **ataca el punto de dolor que confirmaron las reuniones: encontrar al CLIENTE IDEAL, no el momento adecuado** (`project-diferenciador-real-clientes`). Va fusionado con el cuerpo, máximo 2 líneas, y enlaza a `https://neety.com/solicitar-demo` (🔄 Superado el 05/10 por `aboutme §1`: antes `recursos.neety.com/agendar/`; el ejemplo viejo usaba `te lo damos hecho`, que está en `SPAM_QUEMADO`). Ej.: *"Lo caro no es el que calla. Es dar con el que decide. / Esa parte ya la tenemos hecha: {link}"*.
>
> **2 · SPAM ULTRA NINJA — SOLO el mapa. Dos líneas menos, y por eso funciona.**
> **Es literalmente esto y nada más:**
> > `Mapa completo aquí: https://neety.com/blog/mapa-industrial-{region}` (🔄 22/11/2026: antes `recursos.neety.com/mapas/{region}/`, dominio que ya no existe)
>
> **Sin línea de dolor delante. Sin girar la palabra del gancho. Sin vender. Nada.**
>
> **POR QUÉ, y esto es lo que hay que entender antes de "mejorarlo":** el mapa es, medido a lo largo de meses, **el pilar que más clics a enlace genera de todos**, y lo era **precisamente cuando nada en el post insinuaba que íbamos a llevarles a nuestra web**. Lo último que espera quien pincha "Mapa completo aquí" es que el mapa esté embebido en la página de Neety. **Esa sorpresa ES el mecanismo.** Cualquier frase de dolor delante del enlace reintroduce el olor a venta que es justo lo que el ultra ninja elimina, y con él se va el clic.
>
> **⚠️ Y ESTO PISA LA REGLA DEL BLOQUE DE DOS LÍNEAS PEGADAS** (`post-workflow §4.2 Paso 5`, escrita el 23/07 contra la ceguera de banner). **En el mapa manda el ultra ninja.** El bloque de DOS que pide `§3.2` se saca de otro sitio del cuerpo, que siempre hay un par natural (en Asturias, *"No lo levantan las vacas. / Lo levantan turnos de noche…"*).
>
> **Consecuencia que no se puede olvidar:** si el post ya no vende, **quien convierte es la PÁGINA**. Medir un mapa deja de ser el ratio y pasa a ser **clics al enlace + qué hace la página con ellos**.

> **⭐ LAS CIFRAS REDONDAS Y PERFECTAS NO SE CREEN: DEJA MARGEN DE FALLO (2026-07-29).** Un `100%` no lo tiene nadie, "ni el más listo", y ademas huele a IA y a vendehumos. **Baja a un numero imperfecto** que deje su margen: `95%`. Vale para cualquier cifra nuestra que sea una promesa y no un dato medido — tasas de respuesta, de acierto, de entrega. Caso real: el meme de la propuesta en visto pasó de *"tiene un 100% de respuesta"* a *"un 95%"*, y se cree mucho más. **Si la cifra SÍ está medida y sale redonda, se publica tal cual y se cita la fuente**: esto va de no inflar, no de maquillar.
> **⚠️ MATIZ (2026-08-12): eso vale cuando la fuente se puede CITAR en el post.** Si la cifra es interna y no lleva fuente al lado, una redonda real se lee fake igual, porque el lector no puede distinguirla de una inventada. Caso: el lead magnet del primer jefe decía *"lo vimos claro en 50 reuniones"* — las 50 eran reales (informe de demos de julio) y aun así Iker la quitó: *"parece fake"*. Se cambió por el cualitativo (*"en muchas reuniones"*). **La escalera: cifra impar con fuente citable > cualitativo llano > cifra redonda sin fuente.**

> **🔴 EL NINJA APUNTA A LA IDENTIFICACIÓN, NO A LA SEÑAL (2026-07-29, con el informe de 50 demos).** Medido en `aboutme §1b`: la señal convence a un nivel **secundario** (objeción en 8 empresas), y lo que compran es **saber a quién vender y quién decide dentro**, que a mano *"puede ser un trabajo de meses"*. **Cambia el eje del ninja a eso.**
> - **Y varía la frase.** Se estaba repitiendo el mismo molde ("perseguir al que no contesta", "te decimos a cuál llamar"). El ninja **sigue el hilo del gancho de ESE post**, así que si el gancho cambia, la frase cambia.
> - Ej. bueno (meme de la propuesta en visto): *"Lo caro no es el que calla. Es dar con el que decide. / Eso son meses a mano y nosotros te lo damos hecho:"*.

> ### 🥇 4.4b-FUENTES · QUIÉN MANDA CUANDO DOS DOCUMENTOS NUESTROS SE CONTRADICEN (2026-07-29)
> **Jerarquía, y no es negociable:**
> 1. **EL INFORME DE DEMOS manda sobre todo lo demás.** Desde el **2026-08-24** son **258 citas literales de 63 empresas en 87 reuniones** (1 jul - 20 ago), y el 64% de las citas viene de una cuenta que encaja con el ICP. Es el único documento que dice **por qué nos llamaron de verdad**. **La versión de 167 citas queda retirada: el informe nuevo la contiene entera**, así que no se citan las dos (`aboutme §1b`).
   - 🔄 **Desde el 2026-10-16 manda el del 15/10: 792 citas, 131 empresas, 201 reuniones (1 jul - 14 oct).** Tamaños vigentes en `§4.4b-MUNICIÓN-1510`.
>    - ⚠️ **Y esto no es "el documento nuevo" del que habla el párrafo de abajo.** El de abajo se refiere a un deck, una charla o un one-pager **nuestros**, que se contrastan contra el informe. Aquí lo que ha crecido es **el propio informe**, y un informe más grande no se contrasta: **sustituye**.
> 2. **El PDF de propuesta de valor y la charla BIND van por debajo.** Son lo que **creemos nosotros** que nos diferencia. Valen como material y como argumentario de demo, pero **no deciden el gancho ni el spam ninja**.
>
> **El porqué, que es lo importante y no es una preferencia de estilo:** *"el cliente manda"* (Iker). **Lo que escribes SELECCIONA a quién te llama.** Si el post repite el dolor que hizo descolgar el teléfono a los que ya compraron, atraes a más gente con ese mismo dolor. Si el post repite lo que a nosotros nos parece brillante, atraes a quien le parece brillante lo mismo que a nosotros, que no es quien paga. **Es un mecanismo de autoselección, no una cuestión de tono.**
>
> **Consecuencia práctica:** cuando llegue un documento nuevo (otra charla, otro deck, otro one-pager), **no sustituye al informe: se contrasta contra él.** Lo que coincida, refuerza. Lo que choque, pierde. Y si el nuevo documento trae un dolor que el informe no recoge, se marca como hipótesis y se prueba en un post, no se asume.
>
> **Lo único que el informe NO ve, para tenerlo presente sin sobrecorregir:** solo recoge a quien YA aceptó una demo. No dice nada de quien nunca contestó. Sigue siendo, con diferencia, la mejor señal que tenemos, pero no es el mercado entero.
>
> ### ⭐⭐ 4.4b-ORDEN · IDENTIFICACIÓN ABRE, SEÑAL CIERRA (2026-07-29, charla BIND del primer jefe)
> **Teníamos tres fuentes diciendo cosas distintas y el choque era real, no semántico:** el **PDF de propuesta de valor** pone la señal como diferencial (*"de metralleta a francotirador"*), el **informe de 50 demos** dice que la señal es secundaria y que compran la identificación, y la **charla BIND del primer jefe** vuelve a poner la señal como *"el gran diferencial"*. Resuelto así, y esto manda:
>
> - **La IDENTIFICACIÓN abre.** Es el dolor que el cliente dice en voz alta y **lo mide en MESES**. Es lo único que hace que te lea alguien que aún no te conoce. **Va en el hook y en el spam ninja.**
> - **La SEÑAL cierra.** Es la respuesta a *"¿y por qué no me compro una base de datos y ya está?"*. Justifica el precio **cuando ya te quieren**, no antes. **Va en el recurso, en la demo y en la landing, nunca en el gancho.**
>
> **No compiten: van en ORDEN.** Las tres fuentes son correctas, cada una describe un momento distinto del embudo. **El lead magnet del 28/07 se quedó en 0,66x porque abrió con la señal**, que es el argumento del segundo tiempo.
>
> **Banco de ángulos nuevos, sacados de la charla del primer jefe** (usar variando, nunca dos veces el mismo molde):
> - **Definición por negación**, que es la más fuerte que tenemos: *"No es otro CRM. No es otra base de datos. No es otra herramienta de prospección."* Sirve para desactivar el "ya tengo eso".
> - **La tríada del orden:** *"En B2B no gana quien contacta a más empresas. Gana quien llega antes. Gana quien llega con contexto."* Anáfora ya montada, encaja tal cual en un bloque de 3.
> - **Las tres preguntas:** a quién vender · cuándo · qué hacer después. Buen esqueleto para un cuerpo entero.
> - **El coste que nadie contabiliza:** ferias, viajes, bases de datos, CRM… y seguir sin saber a quién llamar hoy. Ataca al que YA gasta, que es nuestro ICP.
>
> **⭐ CIFRAS REALES NUESTRAS (por fin tenemos), de la charla del primer jefe en BIND Demo Day:**
> - **Arania: identifica hasta el 45% de las empresas que muestran interés en su web.** Es nuestra primera cifra-resultado propia y verificable, y vale oro porque hasta ahora todas las varas eran de fuera.
> - **⚠️ El "hasta" no se borra.** `hasta el 45%` es un techo, no un típico. Si se publica, va con el "hasta" o no va: quitarlo lo convierte en un dato inflado y eso es justo lo que prohíbe la regla de las cifras creíbles de arriba.
> - **Betsaide: llegar directamente al decisor**, sin pasar por la investigación manual. Encaja exacto con el eje de identificación.
> - **⚠️ En los apuntes pone "Caso Beside" y está MAL ESCRITO.** El nombre real, verificado en LinkedIn el 2026-07-29, es **BETSAIDE SAL**. Nunca escribas "Beside" en un post: es un cliente real y equivocarle el nombre es peor que no nombrarlo.

> ### 💣💣 4.4b-MUNICIÓN · QUÉ PUEDE DECIR EL NINJA Y QUÉ NO, CON EL TAMAÑO DE CADA COSA (informe del **2026-09-14**, 359 citas / 77 empresas / 117 reuniones · 🔄 **actualizado con el del 15/10 en `§4.4b-MUNICIÓN-1510`, justo debajo, que manda**)
>
> **Por qué esta sección existe:** `§4.4b` ya decía cómo se ESCRIBE el ninja (dos líneas, ≤55, la palabra del gancho) y `§4.4b-ORDEN` decía cuál es el EJE (la identificación). Lo que faltaba era el **inventario**: con qué palabras se dice ese eje y cuáles nos meten en la caja del competidor. Todo lo de aquí sale del informe de demos, **ninguna frase es una deducción mía** (`working-preferences §0c`).
>
> **⛔ LA REGLA DE ENTRADA: una frase solo entra en el ninja si el informe la respalda con 3 empresas o más.** Un tema con 1 o 2 empresas es hipótesis: vale para probar un post y anotarlo, no para convertirse en el molde de la semana. Es la misma vara con la que el informe llama "patrón" a un tema.
>
> #### 🔄🔄 4.4b-MUNICIÓN-1510 · EL INFORME DEL 15/10 MANDA SOBRE LAS DOS TABLAS DE ABAJO (2026-10-16)
>
> **Fuente:** `Documentos/Mario/LINKEDIN GROWTH/FEEDBACK CLIENTES 16 OCT.html` · **792 citas, 131 empresas, 201 reuniones, 1 jul - 14 oct**, 72 temas ya son patrón y 77 de cada 100 citas vienen de una cuenta que encaja con el ICP. Es el mismo informe con un mes más, así que **sustituye** al del 14/09 (`§4.4b-FUENTES`). Las tablas de abajo se quedan como historia de cómo creció cada dolor; **los tamaños que se citan son estos**. "ICP" = encaje A, B o C, como lo cuenta el informe.
>
> **✅ LO QUE SÍ PUEDE PROMETER, con el tamaño nuevo:**
>
> | qué se promete | tipo (`§4.4b-TIPOS`) | 15/10 | 14/09 | con qué palabras suyas |
> |---|---|---|---|---|
> | **Dejar de buscar para poder contactar** | 4 | **37** (23 ICP) | 21 (15) | *"pico y pala, buscando uno a uno, mandando invitaciones por LinkedIn"* (Isoltex) · *"no es que no seamos capaces de generar leads de calidad, es que invertimos mucho tiempo"* (Erreka, directora comercial de Medical) · *"ese primer contacto… no llegamos"* (Lointek). Sigue siendo el nº1 del informe entero |
> | ⭐ **La persona de dentro, no la empresa** | 2 | **16** (15 ICP) | 2 (2) | **De anécdota a patrón en un mes.** *"sabemos quién es Exxon, pero nos falta el jefe de compras y el jefe de ingeniería"* (Lointek) · *"localizar empresas y tal, tampoco es tan complicado"* (Aranco, director general) · *"la empresa… quizás la IA tradicional ya nos lo da, lo importante es conseguir los contactos"* (Erlo Group) |
> | **El listado que acierta** | 1 o 2 | **16** (14 ICP) | 8 (7) | *"los datos que nos da, no nos engañas, se cuadra bastante"* (Lointek) · *"el cribado es más exacto"*, frente a lo que dan ICEX o SPRI (Dynamobel) |
> | **Lo que ya haces, hecho entero y en un solo sitio** | 4 | **10** (7 ICP) | 4 (3) | La cara nueva es la de **no saltar de hoja en hoja**: *"que no tengas que abrir 5 hojas y que te lo haga todo en la misma herramienta"* (Erreka Medical) · *"es justo lo que nosotros hacemos en varias partes"* (IONOS) |
> | 🆕 **El método, no el olfato de cada comercial** | 4 | **7** (7 de 7 ICP) | — | *"el acercamiento que tenemos a clientes es mucho de olfato… y para mí eso es muy peligroso"* (Novargi) · *"Más que una cuestión de tiempo es una cuestión de eficacia. Que no lo hacemos porque no sabemos hacerlo"* (Riza). Es el tipo 4 dicho como **proceso** y no como tiempo. **La sesión del 28/10 lo cumple entero**: enseña un método |
> | 🆕 **Por lo que hace cada empresa, no por su sector** | 1 | **3** (1 ICP) | — | *"no había visto un filtro así"* (Khumbu) · *"puedes escribir tú a mano prácticamente lo que sea"* (IONOS). Respalda la frase del 13/10 (`§4.4b-NO-EXCEL`), pero con un solo ICP: se usa, no se presenta como lo que dice el mercado |
> | ~~No pagar por buscar lo que no vale~~ | — | ⛔ **retirado** | 8 (8) | El informe nuevo lo mete dentro de *"el consumo de créditos inquieta"* (14, 13 ICP). **Es miedo a gastar NUESTROS créditos, o sea, una objeción a nuestro precio**, y los créditos no salen en público (`§4.4b-NO-EXCEL`). En un ninja hace pensar en lo que cobramos |
>
> **🆕 Patrones nuevos para la LÍNEA 1 (la norma), no para la promesa:**
> - **El frío no contesta** (10 empresas, 9 ICP): *"les mandas un contacto por LinkedIn, ni te responden, pasan de ti"* (Bianditz, director general). Buena norma que el lector confirma. ⛔ La línea 2 no puede prometer el mensaje (automatismo) ni el motivo para escribir (señal). Lo que sí cubre: llegar a quien decide con el porqué de su empresa (`aboutme §1b`, la prueba). Hay 2 empresas que dicen que un primer mensaje con datos de su empresa les abrió la puerta (Biele, Azolgas): hipótesis.
> - **El cargo rota** (en 5 citas del tipo 2): *"hay una rotación bestial"* (Biele) · *"lleva seis meses en el rol y dentro de nada se vuelve a cambiar"* (Vivebiotech) · *"esa persona ya no está en la empresa desde hace cinco años"* (Lointek). Norma para el tipo 2: `el que firmaba el año pasado ya no está`. ⛔ La línea 2 no promete datos "siempre actualizados": 7 empresas, las 7 del ICP, dudan justo de eso.
>
> **⛔ LO QUE NO SE DICE, con el tamaño nuevo:**
>
> | lo que no se dice | 15/10 | 14/09 | qué cambia |
> |---|---|---|---|
> | **La señal y llegar antes** | **19** (15 ICP) | 15 (11) | Sigue siendo la objeción nº1. Ahora con **7 citas de "vas tarde"** (Fegemu dos veces, GHI, Barberán, Egoin, Biele, Airlan): lo que se publica llega cuando el proyecto ya está dado. Lo que piden son **proyectos** (6 empresas, las 6 del ICP), y eso no lo tenemos |
> | ⭐ **Descubrir un mercado o empresas que no conoces** | **17** (16 ICP) | 7 (6) | **La que más crece de todo el informe.** *"vamos a buscar instaladores en Guipúzcoa, me los conozco todos de memoria"* (Erreka, director comercial de exportación) · *"nuestros clientes son una veintena"* (BST Rods) · *"menos de un 5% se me puede escapar"* (Azolgas). **Y la respuesta a esta objeción es el tipo 2**: Lointek, Azolgas, Biele, Fegemu y Bianditz conocen sus empresas y les falta la persona. Excepción, la de siempre: exportación o país nuevo. Las que se les escapan (*"siempre se escapan"*, Erreka) van en el cuerpo, nunca en la promesa. **Aviso nuevo en `validar-post.py`** |
> | **Que lo escribe la IA o va solo** | **13** (8 ICP) | 5 (4) | Casi el triple. *"en el momento en el que le dedicas tiempo a mandar un email que parezca más personalizado, al final vemos conversión"* (Erreka) · *"no podemos poner un sistema automatizado que hable en nombre del cliente"* (The Marketing Hub). **La fila `Tú confirmas` de `§4.4b-ROTACION` pasa de 5 a 13 empresas de respaldo** |
> | 🆕 **"Eso me lo hace ChatGPT"** | **17** (13 ICP) | 1-2 | **El competidor nº1 del informe, y en `§4.4b-CADENA` punto 5 era hipótesis.** *"meta yo ahora en Copilot… instaladores de puertas automáticas de Suiza… ¿Qué diferencia tiene esto?"* (Erreka) · *"eso ya lo tengo ahora mismo gratuito"* (Hansa-Flex). ⛔ `con IA` en la línea 2 nos mete en la caja que el lector ya tiene gratis (`§4.4b-NO-EXCEL`, ahora con 17 empresas detrás). ⛔ Ni `mejor que ChatGPT` ni la marca. ✅ **Lo que ellos mismos dicen que el chat no les da**, y es la norma de la línea 1: *"esos son los que ya conocemos"* (Riza) · *"muchas veces… se puede equivocar"* (IONOS) · *"otra cosa es que vuestro contacto sea mucho más fiable"* (Salto). **Aviso nuevo en `validar-post.py`** |
> | 🆕 **"Eso ya lo tengo en una base de datos"** | **13** (13 de 13 ICP) | — | Kompass, Informa, Alimarket: *"esto ya lo podía hacer yo, entrar en Informa, empezar a descargarme listados y luego ir yo al LinkedIn Premium"* (Dotest). ⛔ Sin marcas. ✅ Norma de línea 1: la base de datos te da la empresa y un contacto genérico (*"te ponen un contacto, incluso es un genérico"*, Salto) → la línea 2 da la persona. La definición por negación de `§4.4b-ORDEN` (`no es otra base de datos`) ya tiene 13 ICP detrás |
> | **Datos de terceros** | **10** (6 ICP) | 5 (3) | *"¿Dónde ha sacado mi teléfono?"* (Mottum) · *"¿Que no consultáis la lista Robinson?"* (The Marketing Hub). Confirma `su contacto`, nunca `su móvil` ni `su teléfono` (`brand-voice §2c-DATOS`) |
> | **Volumen** | 10 (1 ICP) | 5 (1) | Igual: veto por la caja de Waalaxy y Apollo, con respaldo ICP flojo |
> | 🆕 **Créditos, precio, pago anual** | 14 (13) y 14 (10) | — | Objeciones a nuestro modelo. Nunca en público, **ni siquiera para desactivarlas** |
>
> **LO QUE CAMBIA PARA EL NINJA, en orden de peso:**
> 1. **El tipo 2 ya no se sostiene solo en nuestro CTR: es patrón con 15 ICP y además responde a la objeción que más crece** (17, "ya los conozco a todos"). Sigue de prioridad en `§4.4b-ROTACION`, y la palabra sigue rotando. Palabras suyas nuevas: `el jefe de compras`, `la persona adecuada`, `quien compra dentro`. ⚠️ Siguen vivas dos citas en contra (Composites Martiartu y Azolgas: *"no me suele costar identificar las personas en LinkedIn"*): no se escribe como si le pasara a todo el mundo.
> 2. **El tipo 4 tiene 37 empresas y una segunda cara**, el olfato frente al método (7 de 7 ICP). Para la sesión del 28/10 es la promesa que mejor se cumple.
> 3. **Prometer empresas NUEVAS es ya el segundo veto más grande.** Y en un nicho, *"Esa empresa ya la conocéis. Esta es la persona que compra ahí"* (`§4.4b-CADENA`) se convierte en el bloque de dos por defecto.
> 4. **`IA` en la línea 2 cuenta ahora con 17 empresas en contra**, además del n=0 en clics del 13/10.
> 5. **Las citas son material interno.** Salen de reuniones privadas: en un post o un correo, la escena se cuenta sin el nombre de la empresa ni de la persona. 🔄 **Afinado por Iker el 21/10: la cita SÍ va palabra por palabra** (queda más real), lo que nunca va es quién la dijo ni el detalle que la delata (`post-workflow §4.6-CITA`). Un cliente con nombre solo sale si ha dado permiso (`project-personas-clientes`).
>
> **🧠 PARA LOS TEMAS, NO SOLO PARA EL NINJA** (escenas que el informe repite y aún no hemos contado; cada una es hipótesis hasta que un post la pruebe):
> - **El comercial que lo hace todo solo:** *"yo soy el único comercial dentro de la empresa"* (Bianditz) · *"a nivel de prospección de reuniones, de cierres y todo, lo estoy realizando yo sola"* (Free Farma) · *"no tenemos 50 comerciales que vayan a exprimirla"* (Eremu). Encaja con historia y con meme.
> - **"Me los conozco todos de memoria" y aun así no sé a quién llamar dentro:** el tipo 2 contado como escena.
> - **La herramienta que dura 15 días:** *"están los primeros 15 días muy loquito y después no los utilizas"* (Bianditz, sobre los CRM). Objeción de 12 empresas (sin alguien que la use a diario, se abandona). Meme de oficina, sin juzgar a nadie.
> - **El correo de `estimado chomín`** (Biele): los mensajes automáticos que reciben a diario. Meme, y refuerza `Tú confirmas`.
> - **"No es el momento"** (13 empresas, las 13 del ICP: fábricas a tope, el CRM primero, una reestructuración). No es tema de post, pero sí el trabajo de la newsletter (`email-marketing §5-NINJA`).
> - ⛔ **Fuera, aunque se repitan:** ~~el tamaño por planta (5 ICP) y las empresas con varias plantas son funciones en desarrollo (`§4.4b-NO-EXCEL`, no se nombran);~~ 🔄 10/11: las varias plantas ya están en producción y se pueden contar (`§4.4b`, feedback del 10/11); *(criterio de veracidad, sin medir)* el CRM dentro (30) y las listas propias (14) son producto, no contenido.
>
> #### ✅ LO QUE EL NINJA SÍ PUEDE PROMETER (ordenado por cuántas empresas lo piden)
>
> 🔄 Superado el 16/10 por `§4.4b-MUNICIÓN-1510`: los tamaños que se citan son los del informe del 15/10 y la fila de "no pagar por buscar" está retirada allí; esta tabla es historia.
>
> | Qué se promete | Empresas | 24/08 | Con qué palabras suyas |
> |---|---|---|---|
> | **Dejar de buscar para poder contactar** | **21** (15 ICP) | 15 (9) | *"eliminar un tiempo de trabajo en prospección y dedicarlo a contactar, que es donde realmente se genera"* (bigD). El contraste es **buscar contra contactar**, no "ahorrar tiempo" |
> | **El listado que acierta — y te ahorra LIMPIARLO** | **8** (7 ICP) | 5 (4) | ⭐ **el ángulo cambió el 14/09 y es más afilado:** ya no dicen "acierta", dicen que les quita el trabajo de tirar la mitad. *"el trabajo de filtrado que tengo que hacer posteriormente a las listas que me da [su herramienta] es bastante mayor al que he tenido que hacer con la lista que me habéis dado vosotros"* (bigD) |
> | **No pagar por buscar lo que no vale** | **8** (8 ICP) | — | 🆕 **el Único tema del informe con 8 de 8 ICP.** *"que me estés cobrando créditos por compañías que no valen la pena, pues no, eso lo puedo hacer yo"* (Fagor Automation). ⚠️ **No es un ángulo de PRECIO, es de gastar buscando**: si el ninja suena a "somos más baratos", está mal leído |
> | **Lo mismo que ya haces, hecho entero** | **4** (3 ICP) | 3 | *"lo que llevamos haciendo nosotros de forma manual, pero mucho más completo y más rápido"* (Vi4crane) |
> | **El interlocutor, no la empresa** | **2** (2 ICP) | 2 (2) | ⚠️ **NO ha crecido en 3 semanas y 101 citas nuevas**, y el informe lo marca `Reincide`, no `Patrón`. **Pero es el dolor de nuestro post de mejor CTR** — ver el bloque de abajo antes de descartarlo |
> | *Nuevos patrones de 3 empresas, sin usar todavía* | 3 c/u | — | *les visitan la web y no saben qué empresa hay detrás* (2 ICP) · *temen que un descarte impreciso les borre empresas válidas del radar* (**3 de 3 ICP**) · *no se fían de que el email llegue a la persona* |
>
> #### 🎯🎯 4.4b-MUNICIÓN-PUNCH · EL TAMAÑO DE UN DOLOR MIDE CUÁNTOS LO DICEN, NO CUÁNTO ESCUECE (medido 2026-09-14)
>
> **El cruce que casi me hace enterrar nuestro mejor ninja.** Los cuatro posts de la ventana del 01-11/09 con su dolor declarado en el historial y su CTR real:
>
> ```
> post          dolor del informe                  empresas    CTR
> 02/09 el primer jefe    dejar de buscar para contactar         21     0,316%
> 08/09 Iker    el listado que acierta                  8     0,367%
> 09/09 el tercer jefe   lo mismo que ya haces, entero           4     0,223%
> 11/09 el primer jefe    el interlocutor, no la empresa          2     0,756%   <- gana
> ```
>
> **El dolor con MENOS respaldo en el informe dio el mejor CTR de la ventana, por el doble que el segundo.** Y lo hizo en la peor semana, con 3.042 impresiones: sacó más clics él solo (23) que el 08/09 y el 09/09 juntos (7).
>
> 🔄 **Releído en la BD el 22/09, con los posts ya asentados, y el "por el doble" ya no se sostiene:** 02/09 **0,331%** (35/10.574) · 08/09 **0,479%** (7/1.461) · 09/09 **0,589%** (6/1.018) · 11/09 **0,701%** (34/4.847). **El 11/09 sigue siendo el mejor, pero por 1,2x, no por 2x.** La regla de abajo se queda (entre dos dolores válidos gana el específico), pero **ya no se cita este cruce como prueba fuerte**: es el mejor de 4, en la ventana que no genera doctrina (`post-workflow §8.0-SEPTIEMBRE`), y en la cuenta del primer jefe, que es la que más clics saca en historia.
>
> **Por qué pasa, y no es casualidad:** el informe cuenta **cuántas empresas lo dicen en una reunión**. El dolor más repetido es también el más genérico — *"no tengo tiempo de prospectar"* lo firma cualquiera y **no le señala a nadie en el feed**. El de 2 empresas es el más específico, y el específico es el que hace que uno se dé por aludido y pinche.
>
> **LA REGLA: el número de empresas decide si un dolor es REAL, no si es BUENO para el ninja.**
> 1. **La regla de entrada no cambia:** 3 empresas o más para poder afirmarlo como lo que dice el mercado. Por debajo, se usa pero **no se presenta como dato**.
> 2. **Entre dos dolores que pasen el filtro, gana el más ESPECÍFICO, no el más votado.**
> 3. **Y un dolor pequeño con un post nuestro detrás pesa más que uno grande sin él** (`feedback: nuestro dato gana al corpus`). Aquí el informe dice "2 empresas" y nuestra base dice "0,756%, el mejor de la ventana".
>
> **⭐⭐ Y LAS DOS FUENTES NO COMPITEN: CONTESTAN PREGUNTAS DISTINTAS (2026-09-14).** El informe y nuestra base no se ordenan una por encima de la otra, se usan en este orden:
>
> | | Qué contesta | Cómo se lee |
> |---|---|---|
> | **El informe de clientes** | **QUÉ dolores existen y son reales** | Patrón = **3 empresas que no se conocen entre ellas** diciendo lo mismo. Eso no es casualidad: es una mecánica del mercado |
> | **Nuestra base de posts** | **CUÁL de esos dolores hace pinchar** | CTR real del post que lo usó |
>
> **Es exactamente cómo leemos los outliers** (`outliers-database`): un post que funciona en **tres cuentas que no tienen nada que ver** es una mecánica y se puede replicar; uno que funciona una vez es suerte hasta que se repita. **Un dolor dicho por 3 empresas independientes es una mecánica. Uno dicho por 2 es una anécdota, aunque nuestro post con él haya volado.**
>
> **Lo que sale de ahí, y es lo que hay que hacer, no lo contrario:**
> - **El informe es el que PROPONE.** De ahí salen los candidatos, y de ningún otro sitio. Un dolor que no esté en el informe no se inventa.
> - **Nuestra base es la que DESEMPATA** entre candidatos que ya pasaron el filtro.
> - **Un dolor de 2 empresas con un CTR nuestro detrás se puede usar, pero es n=1 por los dos lados**: ni el mercado lo ha confirmado ni nosotros lo hemos repetido. Se usa **y se anota como prueba**, no como receta.
> - **Un dolor de 21 empresas sin post detrás no es un CTR garantizado, es la apuesta más SEGURA para probar.** No se descarta por no haber ganado todavía.
>
> ⚠️ **El aviso, dicho entero: n=4, misma ventana, y dos de esos cuatro tienen menos de 1.500 impresiones**, así que sus CTR son ruidosos. Esto **no autoriza a ignorar el informe**: autoriza a no elegir el dolor por su contador. Se confirma o se cae con los próximos 4 posts, y el dolor de cada uno se sigue anotando en el historial el día que se publica.
>
> ⛔ **Y una cita ICP EN CONTRA del interlocutor, que va aquí para que nadie la descubra tarde:** *"solamente con los nombres de las empresas ya me vale. **Me dice las personas, porque yo las personas yo las consigo.**"* (Ariel · Composites Martiartu). **No todo el ICP tiene ese cuello de botella.** El eje sigue valiendo — lo sostiene nuestro CTR — pero no se escribe como si fuera universal.
>
> **⭐ Y LA UNIDAD DE MEDIDA SIGUE SIENDO "MESES"** (`aboutme §1b`), porque es la palabra que usan ellos. Un ninja que dice "en 5 minutos" está comprando la promesa de la herramienta que ellos ya han dejado de usar. 🔄 **Matizado el 02/11 (`§4.4b-UNIDAD`, abajo): lo que se conserva es la MAGNITUD, no la palabra.**
>
> #### ⛔ 4.4b-UNIDAD · LA UNIDAD DEL DOLOR ROTA, Y EL SINÓNIMO NUNCA BAJA (2026-11-02) — GLOBAL, POSTS Y CORREOS *(sin medir: criterio del equipo)*
> **Lo que pasaba:** `meses` salía en el dolor de **5 de los 29 posts con enlace de octubre** (3 de ellos en una sola cuenta en 8 días: `se come meses`, `lleva meses de carretera`, `se come meses`) y en **4 correos** (7, 8, 10 y el borrador del 12). Era una regla bien leída (los clientes miden el dolor en mucho tiempo, no en minutos) aplicada como una palabra fija. Repetida, la palabra deja de pesar y el lector lee la plantilla.
> - **La regla:** el cliente mide el coste de buscar en **mucho tiempo**; `meses` es una forma de decirlo, no la única. La unidad rota como la frase del ninja: **no se repite en los 3 últimos posts con enlace de esa cuenta**, ni en los 3 correos anteriores.
> - **⛔ El sinónimo iguala o supera, nunca baja.** `semanas`, `días`, `horas` o `un rato` dicen que cuesta menos, y eso es lo contrario del dolor. Un `tiempo` suelto también se queda corto si no lleva fuerza. *(sin medir: criterio del equipo)*
> - **Banco de partida, de igual o más peso** (rota también): `se me iba la vida` · `media vida` · `una eternidad` · `los trimestres` · `temporadas enteras` · `años` (solo si es creíble para esa escena, `feedback-cifras-creibles`) · `se come el calendario` · `perder mucho tiempo` con un verbo que pese (`se come`, `se traga`, `se va`). La que mejor suena es la que sale de la escena: en el correo 12, la mascota con la maleta, `Hasta ver qué empresas sobraban, se me iba la vida.`
> - **La frase del cliente se sigue citando literal** (`puede ser un trabajo de meses`, Composites Martiartu): lo que rota es nuestra redacción, no su cita.
> - **Y lo mismo con cualquier palabra que se repita en la zona del ninja.** Medido en octubre (33 posts): `te lo enseñamos` en 10 (el webinar), `cualquiera` en 8 (el molde `eso lo hace cualquiera`), `quién firma/decide` en 9, `a mano` en 7. El aviso `ECO` y las quemadas ya cubren frases; esto es la palabra suelta que lleva el peso.
> - **Mecanizado:** `validar-post.py` (`UNIDAD DEL DOLOR`, lee de la BD las cuatro líneas de antes del enlace de los últimos posts de la cuenta) y `validar-email.py` (`Unidad del dolor`, con `UNIDADES_CORREOS` que se rellena al programar cada correo): fallo si se repite, aviso si baja.
>
> #### ⛔ LO QUE EL NINJA NO PUEDE PROMETER (y aquí el tamaño mide el DAÑO, no la demanda)
>
> | Lo que NO se dice | Empresas que lo objetan | Por qué mata |
> |---|---|---|
> | **La SEÑAL como argumento** | **15** (11 ICP) · era 12 (9) | **Sigue siendo la objeción nº1 del informe entero y ha crecido.** Ver `§4.4b-ORDEN`: la señal cierra, no abre |
> | **Descubrir un mercado que no conocen** | **7** (6 ICP) · era 4 | **La que más ha crecido de los vetos.** *"es un círculo muy muy cerrado… sabe quiénes son los compradores"*. En nicho pequeño esa promesa suena a que no entendemos su negocio |
> | **Cualquier cosa que suene a datos de terceros** | **5** (3 ICP) · era 3 | *"¿Tú de dónde has sacado el correo?"* (Binary Soul), y ahora también dudas explícitas de legalidad. Si en una reunión pagada ya lo preguntan, en un post abierto pesa el doble → `brand-voice §2c-DATOS` |
> | **Que lo escribe la IA / que va solo** | **5** (4 ICP) | *"vimos tantos de estos mensajes que directamente los ignoramos… se detecta claramente cuando está automatizado"* (Innobide). **El que lee nuestro post recibe esos mensajes a diario**: prometerle eso es ponernos en el montón que ya ignora |
> | **Volumen, cantidad, "x3 contactos"** | **5** · pero ⚠️ **solo 1 es ICP** | Es la queja contra Waalaxy y Apollo. **El veto se mantiene** (prometer cantidad nos mete en su caja gratis y es la promesa de la herramienta que dejaron), **pero su respaldo ICP es flojo y conviene saberlo**: lo dicen 5 empresas y solo una encaja |
> | **Prometer que no le quemamos la cuenta** | **5** · ⛔ **0 ICP** | 🆕 **No es un veto, es un aviso de no gastar línea.** El miedo a quemar la cuenta por volumen de envíos lo dicen 5 empresas y **ninguna encaja con el ICP**. Desactivar esa objeción en un ninja es hablarle a quien no compra |
>
> **⛔ Las dos primeras filas están MECANIZADAS** en `validar-post.py` y en `validar-email.py` (`no promete AUTOMATISMO` como fallo duro, `no vende VOLUMEN` como aviso). Las otras tres son criterio y van en el pase de `global §8`.
>
> **⭐ Y EL VETO DEL AUTOMATISMO YA NO SE APOYA SOLO EN EL INFORME: TENEMOS UN POST NUESTRO (encontrado el 2026-08-24).** El único ninja de la casa que hizo esa promesa es el `"Los 10"` de Cataluña del primer jefe — *"te sentamos delante a tus clientes ideales **y tú solo cierras**"* — y es **el peor post del pilar: 0,5x**, y además el que recibió la petición de retirada de un trabajador mencionado. **El check nuevo lo caza** (probado contra el post real).
> - ⚠️ **Cautela, dicha entera: n=1 y confundido.** Ese post tenía a la vez otro fallo grave y documentado (la empresa tapando a la persona, `post-workflow §4.3`), así que **no se puede atribuir el 0,5x a esta frase**. Vale como coincidencia que apoya al informe, no como prueba. Lo que sí es prueba son las 5 empresas.
> - **Por qué se anota igual:** era la única vez que lo habíamos escrito, y si algún día alguien propone relajar el veto, este es el sitio donde mirar primero.
>
> #### ⚔️ 4.4b-LICENCIA · EL ENEMIGO CON NOMBRE: LA LICENCIA (5 empresas) — Y CÓMO SE DICE SIN MENTIR
>
> > 🔴 **AQUÍ PONÍA "5 empresas, 4 del ICP · el único competidor que el ICP nombra solo", Y ERA MÍO Y ERA ENGAÑOSO (corregido el 2026-08-24 al desglosarlo).** Cogí el "4 de 5 son ICP" que da el informe sin mirar QUÉ encaje. Desglosado empresa por empresa: **H2SITE (ICP B) · Scoutic (C) · bigD (C) · Composites Martiartu (C) · Noergia (fuera)**. O sea: **ninguna es ICP A**, y 3 de las 4 "ICP" son categoría **C, "encaja con dudas"**. Decir que lo nombra el ICP era falso: lo nombran consultorías y encajes dudosos. Es exactamente el error que `§4.4b-MUNICIÓN` avisa de no cometer, contar empresas sin mirar cuáles.
>
> **⛔ Y HAY UNA CITA EN CONTRA, de un ICP A, que es la que manda leer antes de usar esto:** *"Este primer paso yo lo puedo hacer gratis, en Sales Navigator o en LinkedIn… ¿cómo nos podemos brincar esa tragazón de créditos en ese primer paso?"* (Alexandra Petrinec · **Fagor Automation, ICP A** · 5 ago). **Para el ICP nuclear, la licencia no es el enemigo: es la alternativa barata a NOSOTROS.** Un ninja que ataque la licencia le está diciendo a Fagor *"deja lo que te funciona gratis"*, y Fagor contesta lo que ya contestó.
>
> #### ⛔ POR ESO EL ÁNGULO NO ES EL PRECIO. ES QUE LA LICENCIA NO TE DA EL NOMBRE
>
> **Desglosadas, las 5 citas no dicen lo mismo, y esto es lo que decide la línea:**
>
> | Quién | Qué dice de verdad | ¿Paga la licencia? |
> |---|---|---|
> | Scoutic (C) | *"tuve la licencia, realmente no le sacamos demasiado fruto"* | La tuvo |
> | H2SITE (B) | *"nos habían dado unas cuantas licencias… el feedback no es muy para tirar cohetes"* | Sí |
> | Noergia (fuera) | *"si eso quiere decir que no nos hace falta contratar[la], que es muy caro"* | **No** |
> | bigD (C) | *"no lo utilizamos, no lo pagamos"* | **No** |
> | Composites Martiartu (C) | *"LinkedIn ya lo hace, cada vez lo están capando más"* | Otra queja distinta |
>
> #### 🔄 ACTUALIZADO EL 2026-09-14 · EL DESGLOSE YA ESTÁ HECHO, Y LA CONCLUSIÓN DE ARRIBA AGUANTA (pero la pata cambia)
>
> **El informe del 14/09 sube el tema de 5 a 7 empresas y trae las dos que faltaban.** Encaje leído de la ficha de cada cuenta en el propio informe, no deducido:
>
> | Empresa | Encaje | ¿La ha usado? | Qué dice de verdad |
> |---|---|---|---|
> | **Sener** 🆕 | **ICP A · Encaje nuclear** | Sí | *"Han usado Sales Navigator, pero sí que echaban en falta una herramienta mucho más precisa"* |
> | **YK Robotics** 🆕 | ICP B | Sí | *"lo hemos usado, creo que se puede hacer mucho mejor… hay mucho margen para mejorar aquí"* |
> | H2SITE | ICP B | Sí | *"el feedback que yo escucho dentro de la empresa no es muy para tirar cohetes"* |
> | Scoutic (PKF Attest) | ICP C | La tuvo | *"realmente no le sacamos demasiado fruto"* |
> | bigD | ICP C | **No** | *"no lo utilizamos, no lo pagamos"* |
> | Composites Martiartu | ICP C | Otra queja | *"LinkedIn ya lo hace, cada vez lo están capando más"* |
> | Noergia | **Fuera del ICP** | **No** | *"si eso quiere decir que no nos hace falta contratar[la], que es muy caro"* |
>
> **⛔ CADUCA LA FRASE DE ARRIBA "ninguna es ICP A".** Era cierta el 24/08 y ya no lo es: **Sener es ICP A**, y con H2SITE e YK Robotics el ángulo tiene **tres cuentas de encaje sólido** donde antes tenía cero. Los que la han usado pasan de **2 de 5 a 4 de 7**.
>
> **⭐ Y AUN ASÍ NO SE TOCA EL ÁNGULO, PORQUE LAS DOS CITAS NUEVAS LO CONFIRMAN EN VEZ DE CAMBIARLO.** Ni Sener ni YK Robotics se quejan del precio: se quejan de **precisión** (*"echaban en falta una herramienta mucho más precisa"*, *"se puede hacer mucho mejor"*). Es exactamente lo que decía el bloque de abajo: **el enemigo no es lo que cuesta la licencia, es que la licencia no te da el nombre de dentro.** Lo que cambia es que ahora eso lo sostiene un ICP A y no solo encajes dudosos.
>
> **⚠️ LA CITA EN CONTRA SIGUE VIVA, y también es ICP A:** Fagor Automation (*"este primer paso yo lo puedo hacer gratis, en Sales Navigator o en LinkedIn"*). **Dos ICP A, en direcciones opuestas.** O sea: **no se escribe como si el ICP odiara la licencia.** Se escribe sobre lo que a los dos les falta igual, que es el nombre de dentro.
>
> **Las líneas ✅/❌ de abajo no cambian ni una palabra.** La marca sigue sin entrar en un post (`§4.4b-PROMESA`), y en correo sí se puede nombrar (`email-marketing`).
>
> **`la licencia que pagas y no abres` solo lo sostienen 2 de 5.** Las otras tres ni la pagan, así que ese dolor de bolsillo no les toca — y por la regla de entrada de `§4.4b-MUNICIÓN` (3 empresas o más), **2 es hipótesis, no patrón**. Escribir el ninja sobre el precio es apoyarlo en la pata más floja que hay en toda la sección.
>
> **⭐ LO QUE SÍ COMPARTEN LAS 5, Y ADEMÁS ENCAJA CON FAGOR: la tengas o no la tengas, sigues sin el nombre de dentro.** Fagor lo dice sin querer — el primer paso (la empresa) lo hace gratis, y lo que pide **justo después** es el teléfono del decision maker. Es literalmente el tema nuevo del 19/08 (`aboutme §1b`: el cuello de botella es la persona, no la empresa).
>
> **Y esto sube el ángulo de categoría en vez de bajarlo:** deja de ser un ataque a un competidor que sostienen 5 empresas de encaje dudoso, y pasa a ser **una forma concreta de decir el dolor nº1**, que lo sostienen 15 + 12 empresas. La licencia deja de ser el enemigo y pasa a ser **el atrezzo** que hace tangible el dolor de siempre.
>
> ```
> ✅ La licencia te da la lista. El nombre de dentro no.
> ✅ Pagar la licencia es lo fácil. Saber a quién llamar dentro, no.
> ❌ Deja de pagar la licencia         (promesa que el destino no cumple, ver abajo)
> ❌ Te ahorras el Sales Navigator     (nombra la marca, y encima es mentira)
> ```
>
> - **⛔ LA MARCA NO ENTRA, y por dos motivos, no uno.** (a) Es publicidad comparativa y nombra a LinkedIn dentro de LinkedIn. (b) **Y el importante: no la sustituimos.** Si el ninja insinúa que dejas de pagarla, falla el test de `§4.4b-PROMESA` — *"si alguien pincha el enlace ahora mismo, ¿se encuentra lo que estas dos líneas le han dicho?"*. En `/agendar/` se encuentra un buscador de clientes ideales, no un reemplazo de Sales Navigator. **Prometerlo es publicidad engañosa y quema el enlace.** Se dice `la licencia` a secas, que es como la nombran ellos.
> - **Y rota como todo** (`§4.4b`, el dolor no cambia y la frase sí): `la licencia` · `lo que pagas cada mes por buscar` · `el buscador que ya tienes`. **La palabra sigue saliendo del gancho de ESE post**; esto solo decide de qué habla.
>
> #### 🔴 EL AVISO QUE VA CON ESTA SECCIÓN, dicho antes de usarla
>
> **Un inventario de frases validadas es exactamente lo que `§4.4b` lleva desde el 31/07 diciendo que NO se haga**: *"la mejor variante es la que cuelga de la BROMA DEL GANCHO, no una frase de catálogo"*. **Esto es el banco de DOLORES, no el banco de FRASES.** Se usa para decidir **de qué habla** el ninja; la frase sigue saliendo del gancho de ese post, y sigue pasando el test de los cinco segundos (tapa el post, lee las dos líneas: si valdrían pegadas a cualquier otra publicación nuestra, están mal). **Si algún día ves dos ninjas con la misma frase de esta sección, la sección se ha usado mal.**
>
> #### ⛓️⛓️ 4.4b-CADENA · CADA LECTOR TIENE ROTO UN SOLO ESLABÓN, Y EL NINJA HABLA DE ESE (informe "Dónde le duele a cada cliente", 2026-09-18)
>
> **Qué es la fuente, dicho antes que nada:** no son citas nuevas. Es el **mismo informe** (79 empresas, 120 reuniones, 1 jul-15 sep) **reclasificado por el lado comercial** para preparar demos: 71 cuentas colocadas en el paso de la cadena donde les duele. **La clasificación es por analogía y 17 de 71 son de confianza baja.** Por eso esto NO cambia la regla de entrada de arriba (3 empresas con cita propia): da el **mapa** para elegir de qué eslabón habla cada ninja, no frases nuevas.
>
> **La cadena:** `1 encontrar empresas → 2 dar con la persona → 3 saber cuándo → 4 hacerlo cada semana`. **El primer eslabón roto tapa los demás**: al que no encuentra empresas no le importa nada de lo que viene después.
>
> ```
> tipo                          cuentas  clientes  cierra   ¿saca la lista fácil?
> 1 no encuentra empresas           9        1       11%     no (los 9)
> 2 sabe cuáles, no a quién        15        3       20%     sí
> 3 sabe a quién, no cuándo        21        2       10%     sí
> 4 no tiene nada montado          26       16       62%     sí
> ```
>
> **Lo que cambia para el ninja, en orden de peso:**
> 1. **62 de 71 sacan la lista fácil.** Prometer EMPRESAS (más, nuevas, "que no conocías") le habla a 9 de 71. Confirma y agranda el veto de "descubrir un mercado" de arriba, y le pone la frase con la que lo rechazan: *"ya las conocemos todas"* (Cadinox, Meltio) y *"CNAE un poco mejorado"* (Hansa-Flex). **Excepción única: post de exportación o país nuevo** (RTS en EE.UU., Jeremias en Tailandia, Inpre hacia naval): ahí el eslabón 1 sí está roto.
> 2. **El eslabón 2 (la persona) tiene 15 cuentas, no 2.** Es la otra lectura del mismo dolor que dio el 0,756% del 11/09 (`§4.4b-MUNICIÓN-PUNCH`). La frase con la que se abre la demo es literalmente un bloque de dos: *"Esta empresa ya la conocéis. Esta es la persona que compra ahí."* → **norma que el lector confirma + la excepción que no tiene** (`§4.4b-EXCEPCIÓN`). ⚠️ Sigue vigente la cita en contra de Composites Martiartu: no se escribe como universal.
> 3. **El eslabón 3 es el grupo más grande (21) y el que peor cierra (10%).** El dolor se dice como **pérdida**, no como herramienta: *"os enterasteis tarde y ya estaba otro dentro"*, *"perder uno es perder el año"*, *"el primero paga el año"*. **`§4.4b-ORDEN` no se toca**: la palabra `señal` sigue fuera del gancho y del ninja (15 empresas la objetan). Lo que es **hipótesis a probar**: nombrar la PÉRDIDA (llegar tarde) en la línea 1 en posts de quien vende proyecto (bienes de equipo, ingeniería, instalaciones), y que la línea 2 pase `§4.4b-PROMESA` contra lo que enseña `/agendar/`. Se prueba una vez y se anota en el historial.
>    - 🔎 **Leído en el informe del 14/09 el 23/09, y acota la hipótesis:** las tres citas literales de *llegar tarde* (**Biele Group, ICP A**: *"cuando un proyecto se hace público, está adjudicado ya… normalmente vas tarde"* · **Airlan, ICP A**: *"los proyectos privados no se publican en ningún sitio… cuando se visa ya es tarde"* · Ecenarro: *"tres, cuatro años antes"*) están archivadas como **objeción a las señales**, no como dolor que les resolvemos. O sea: el dolor es real, pero **con `/agendar/` la línea 2 no puede prometer "llegas antes"**, porque es justo lo que objetan de las señales públicas. **Donde sí pasa `§4.4b-PROMESA` es con la puerta del evento**: conocer en persona a quien firma antes de que el proyecto salga en prensa. Primer uso: historia de Iker del 23/09.
> 4. **El eslabón 4 es donde está el dinero: 16 de los 22 clientes.** Su dolor es el que ya es nº1 del banco (**buscar contra contactar**, 21 empresas), y su pregunta es un ninja hecho: *"¿Ese tiempo vale más buscando o llamando?"*. **Para `/agendar/` es el ángulo por defecto.**
> 5. 🆕 **Enemigo nuevo del eslabón 1: ChatGPT / los agentes de IA** (*"esto lo hago con ChatGPT"*; Jeremias ya busca con agentes). Solo 1-2 empresas: **hipótesis**. El ángulo no es "somos mejores que la IA" sino el de siempre, **cuántas salen buenas** (*"¿cuántas salieron buenas?"*), que es la fila del listado que acierta.
> 6. **Un ninja, un eslabón.** Hansa-Flex rechazó la demo entera con *"más de lo que podemos digerir"*. El lector de un post todavía menos: el bloque de dos vende UN paso, nunca la cadena.
> 7. **Unidad de medida: sigue siendo tiempo perdido en su escala** (*"semanas para cinco"*, meses). La frase de demo *"esto ha tardado veinte minutos"* vale en directo, delante de sus cinco, **no en un ninja**: ahí es la promesa de velocidad de la herramienta que ya dejaron.

> #### 🧩🧩 4.4b-TIPOS · CADA NINJA LE HABLA A UNO DE LOS 4 TIPOS DE CLIENTE, ROTAN Y SE MIDEN (2026-10-14) — GLOBAL, TODOS LOS PILARES
>
> **El equipo:** *"que los spam ninjas ataquen a los cuatro tipos, priorizando el que vayas viendo poco a poco y autoaprendiendo en base a datos qué es el que más convierte"*. Los tipos son los eslabones de `§4.4b-CADENA`: **1** no sabe a qué empresas vender (9 cuentas, cierra 11%) · **2** sabe cuáles pero no a quién dentro (15, 20%) · **3** sabe a quién pero no cuándo (21, 10%) · **4** no tiene nada montado, se le van los meses buscando (26, 62%, 16 de los 22 clientes).
>
> **Dónde estábamos (auditoría del 14/10, 55 ninjas medidos desde julio):** en las 3 cuentas, los ninjas de las últimas 3 semanas hablaban al tipo 2 doce veces, al tipo 1 dos, y al 3 y al 4 una vez cada uno. El primer ninja limpio al tipo 4 con el enlace del webinar es la historia del primer jefe del 14/10 (`Un Excel así le cuesta meses de calle a cualquiera.` / `Buscar menos y vender más, eso sí te lo explicamos:`). El tipo 4 ya había salido antes, pero siempre mezclado con el 2 (`Saber quién firma lleva meses`).
>
> **🔄 Con el informe del 15/10 (`§4.4b-MUNICIÓN-1510`):** el tipo 4 lo dicen **37 empresas** (23 ICP) y el tipo 2 **16** (15 ICP, eran 2). El 2 deja de apoyarse solo en nuestro CTR y es además la respuesta a la objeción que más crece (*"ya los conozco a todos"*, 17). El 1 se queda para exportación o país nuevo, y el 3 sigue sin poder prometerse (19 empresas objetan la señal).
>
> **LAS REGLAS:**
> 1. **Un ninja, un tipo** (`§4.4b-CADENA` punto 6). Se elige el que cuelga de la escena o del gancho de ESE post y, si dos encajan igual, **el menos probado** en las 3 cuentas. Lo dice el validador en cada entrega.
> 2. **El tipo tiene que poder cumplirlo el destino** (`§4.4b-PROMESA`). **Con el webinar (hasta el 28/10)**, la página de Luma cumple el **tipo 1** (encontrar empresas por lo que hacen y no por su sector, con LinkedIn gratis y con Claude) y el **tipo 4** (que el equipo dedique el tiempo a contactar, no a buscar). ✅ **Y el tipo 2 también** (14/10): el tercer nivel de la sesión enseña la herramienta, que propone primero las empresas que encajan y después la persona de dentro a quien contactar. El **tipo 3** no lo cumple la sesión, y además la señal es la objeción nº1 del informe (`§4.4b-ORDEN`). Con `/solicitar-demo` valen los cuatro, el 3 dicho como pérdida (`llegar tarde`), nunca como `señal`.
> 3. **El tipo 2 no se aparca: cambia la palabra.** `quién decide` está muy visto (7 de 12): `quién manda dentro`, `quién firma`, `quién tiene la última palabra`.
> 4. **Se aprende con datos nuestros y sale solo en la revisión de los lunes:** `python scripts/auditar-ninjas.py` agrupa ya por tipo dentro de cada pilar (bloque 2b). Para `/solicitar-demo` cuentan clics, CTR y demos por UTM. **Para el webinar cuentan los inscritos por cada 1.000 impresiones**, con el CSV de Luma de cada lunes (`post-workflow §4.4-CONVERSION-EVENTO`). Un tipo pasa a ser el prioritario con 3 posts o más dentro del mismo pilar y ganando en dos revisiones seguidas (la regla de `§4.4b-ROTACION`); mientras no, se rota.
> 5. **Cada ficha del historial apunta el tipo de su ninja**, igual que el dolor.
>
> **⚠️ Lo que no hace el script:** clasifica por palabras (`buscar` / `meses` es 4, `decide` / `firma` es 2, `cuándo` / `tarde` es 3, `sector` / `encaja` / `cuáles` es 1), así que un ninja puede caer en dos tipos o en ninguno. El tipo de cada post se confirma a mano al apuntarlo en el historial.

> #### 🔀🔀 4.4b-ROTACION · EL DOLOR DEL NINJA ROTA ENTRE POSTS, Y SE MIDE (2026-10-08) — GLOBAL, TODOS LOS PILARES
>
> > **el equipo:** *"todo el rato veo que estamos diciendo quién decide, quién decide, quién decide. Mantener el mismo punto de dolor pero variar con sinónimos, o incluso variar con los tipos de punto de dolor, no solo con el más efectivo, para seguir haciendo A/B testing"*.
>
> **Medido ese día en la BD (ninjas desde el 01/09, sin contar resubidas):** desde el 23/09, **los 12 ninjas distintos de las 3 cuentas venden el MISMO dolor** (la persona de dentro, eslabón 2 de `§4.4b-CADENA`) y **7 dicen literalmente `quien decide`**. El dolor es bueno (el mejor CTR medido, `§4.4b-MUNICIÓN-PUNCH`), pero ya no se está probando nada más.
>
> **LAS DOS ROTACIONES, y van a la vez:**
> 1. **La palabra rota aunque el dolor se repita.** `quien decide` → `quien firma` · `quien compra dentro` · `quien tiene la última palabra` · `nombre y cargo` · `la persona que compra ahí` (la frase de demo de `§4.4b-CADENA`). Sigue siendo un cargo con poder de decisión (director comercial, gerente, CEO), nunca un técnico.
> 2. **El dolor rota entre posts, para el A/B.** El menú, todos ya respaldados por el informe (`§4.4b-MUNICIÓN`):
>
> | dolor | qué cubre la línea 2 | respaldo |
> |---|---|---|
> | **La persona de dentro** | el nombre de quien decide, con su contacto | 15 cuentas en el eslabón 2 · mejor CTR medido (0,701%) · 🔄 **16 empresas, 15 ICP, en el informe del 15/10**. **Sigue siendo la prioridad** |
> | **🆕 Acierto, no volumen** | **pocas empresas que encajan, nunca listas de miles** | Iker, 08/10, de su reunión con el segundo jefe: *"lo que más nos diferencia es que nunca damos listas a volumen, sino pocas empresas que encajan totalmente"*. Lo respaldan `el listado que acierta y te ahorra limpiarlo` (8, 7 ICP), `no pagar por buscar lo que no vale` (8 de 8 ICP) y la queja de volumen contra otras herramientas (5) |
> | **🆕 Tú confirmas** | **nada sale sin que tu comercial lo apruebe**: empresas, persona y canal | Iker, 08/10: todo pasa por el comercial. Responde a la objeción `se detecta cuando está automatizado` (5 empresas, 4 ICP · 🔄 **13 empresas, 8 ICP, el 15/10**). ⚠️ **Es verdad mientras la opción de automatización no esté activa**: el día que salga, esta fila se revisa |
> | **Buscar contra contactar** | dejar de buscar para poder contactar | 21 empresas (15 ICP), eslabón 4, donde están 16 de 22 clientes |
>
> **Cómo se elige:** gana el que cuelgue de la broma o el verbo del gancho de ESE post (`§4.4b-FORMA`), y si dos encajan igual, el que esa cuenta lleve más tiempo sin usar. **El de la persona sigue de prioridad** hasta que otro le gane en clics; los demás entran para medirlos, no para sustituirlo.
>
> **⛔ LO QUE SIGUE FUERA, sin cambios:** la señal o el momento como argumento (`§4.4b-ORDEN`, 15 empresas), descubrir un mercado (7), el automatismo como promesa y el volumen como promesa. **`No damos listas de miles` NO es prometer volumen: es el contraste contrario**, y el aviso de volumen del validador ya no salta cuando va negado.
>
> **⛔ Y LO QUE NO SE CUENTA EN PÚBLICO (08/10):** el flujo por dentro (qué datos rellena la empresa, las fases de aprobación de empresas, personas y canal). Da ventaja a la competencia. En un post se dice como mucho que la herramienta **se ajusta a tu empresa** y que **tu comercial confirma**; el detalle es de la demo.
>
> **📏 Para que el A/B mida algo:** cada post anota en `historial-publicaciones` **qué dolor lleva su ninja**, y se comparan CTR por dolor cuando cada uno tenga al menos 3 posts. *(Lo de 3 posts es criterio mío, por coherencia con la regla de entrada de `§4.4b-MUNICIÓN`; sin medir.)*
>
> **Mecanizado** en `validar-post.py` (avisos, no fallos): `ENTREGA: el DOLOR del ninja rota` imprime el dolor del ninja y el de los 3 últimos de esa cuenta (lee la BD), y salta si los tres vendían lo mismo; `"quien decide" ya está muy visto` salta si el ninja lo lleva.

> **🚨 UN `🔗 0` EN UN POST CON ENLACE NO SIGNIFICA "NADIE PINCHA": a veces LinkedIn no mide ese enlace (2026-07-24).**
> **Cómo distinguirlo:** en la página de analíticas del post, cuando LinkedIn SÍ está midiendo, junto a "Visits to links from this post" aparece **la URL de destino registrada**. Cuando no mide, no aparece **ninguna URL**, solo un 0 pelado. La herramienta guarda esa URL en `link_url`: **enlace en el cuerpo + `link_url` vacío + 0 clics = LinkedIn no lo está midiendo**, y ese 0 no es un dato de interés real.
> **Evidencia (medida el 2026-07-24 sobre los mapas de Iker):** Navarra → `pampam.city/...` **230 clics** · Galicia → `pampam.city/...` **107** · agendar → `recursos.neety.com/agendar/` **76 / 28 / 7 / 4** · Murcia **0 sin URL registrada** · Valencia **0 sin URL registrada**.
> **Lo que se DESCARTÓ midiendo, no opinando:** no es la herramienta (el mismo parser lee 230 en Navarra y 0 en Murcia, y saves/sends/botón cuadran exactos con la BD) · no es el enlace roto (Iker lo abrió y lleva bien a la web) · no es el dominio (`recursos.neety.com/agendar/` sí cuenta) · no es la colocación (los tres mapas llevan el enlace en la misma línea, la 60 de 64) · **no es una edición posterior (Iker confirma que no editó el post de Murcia)**. La causa última está dentro de LinkedIn y no es observable desde fuera.
> **Qué hacer:** deja el enlace definitivo escrito ANTES de publicar (una edición posterior es un riesgo conocido de perder el tracking), y **a las 24-48h comprueba en la herramienta que el post con enlace tiene clics y `link_url`**. Si sale 0 sin URL, ese post no medirá: no lo leas como fracaso del CTA ni cambies el copy por eso.

**Dónde va (por pilar):**
🔄 Superado en tres puntos: la fila MAPA el 07/10 por `§4.4b-MOLDE` regla 7 (nunca pegado al bloque de menciones: entre la última `→` y el enlace va al menos una línea con texto); la fila "LOS 10" el 16/09 y el 01/10 (la versión de personas está prohibida; la de empresas es "Las 10", `post-workflow §4.3-LAS10`); y la columna "2º bloque de correo" el 27/08 por `§4.4e-UNA` (una sola puerta por post).

| Pilar | Lleva spam ninja | Colocación | 2º bloque de correo (`§4.4e`) |
|---|---|---|---|
| MAPA | ✅ | **Justo después del bloque de menciones** (posición fija) | ❌ va en la PÁGINA del mapa |
| "LOS 10" | ✅ | **Justo después del REVEAL de región**, que en este pilar va DESPUÉS de la lista (ver ⚠️ abajo) | ❌ |
| MEME | ✅ | En el punto más natural del cuerpo (el cuerpo es corto, 3-6 líneas) | ⚠️ solo si el post cabe en 450 car |
| Insight / evento / otros con cuerpo | ✅ | Donde el chiste caiga natural | ✅ (en evento, Luma ocupa el hueco de agendar) |
| HISTORIA / DESPIECE | ✅ | Donde lo más punchy del gancho caiga natural | ✅ |
| Vídeo (caption) | ✅ | Regla de comercio, no de formato → aplica (`video §0`) | ✅ si el caption da para intercalar |
| **LEAD MAGNET** | ❌ **NUNCA** | Ver la excepción abajo | ❌ en el post · ✅ en el DM y en el gate |

**📊 CUÁNTO RINDE, MEDIDO (2026-07-20 · solo posts con NUESTRO enlace):**

⚠️ **Solo cuentan los clics a casa: `neety.com` (hasta el 22/11/2026, también `recursos.neety.com`).** Los CTR más altos del
histórico son basura para nosotros porque el enlace iba fuera: 1,49% a un
formulario de empleo, 1,10% y 0,91% a **mapas de PamPam** (web ajena). El mapa de
Euskadi del primer jefe tiene 231 clics al 1,10%, y ni uno llegó a nuestra web. Desde
julio 2026 el spam ninja apunta **siempre** a `agendar`, que es un buscador de
clientes ideales en vivo desde el que se agenda reunión.

| Pilar | CTR medio | **Clics / 100 interacciones** | Clics medios/post | n |
|---|---|---|---|---|
| **MEME** | 0,17% | **78,4** | **56** | 3 |
| Peloteo (mapa · Los 10) | 0,26% | 21,2 | 44 | 5 |

**El meme es donde MEJOR convierte el spam ninja, no donde peor.** En CTR bruto
parece al revés, y por eso la intuición engaña: el meme tiene las impresiones
infladas por LinkedIn (`outliers-database §3.11`). Midiendo por gente que de
verdad interactúa, convierte casi 4x mejor que un mapa — y en clics absolutos
también gana.

**Consecuencia práctica:** el spam ninja en memes NO es un "por si acaso salta un
outlier". Es el pilar donde más rinde. Nunca publiques un meme sin él.

⚠️ **n=3 memes y n=5 peloteo.** La dirección es consistente (los 3 memes están por
encima de todos los mapas) pero los números se moverán. Re-medir a ~10 por pilar.

**⚠️ MAPA y "LOS 10" colocan el reveal al revés, y eso mueve el spam ninja** (verificado contra los 4 posts reales de la BD el 2026-07-15, no de memoria):
| Pilar | Orden real medido |
|---|---|
| MAPA | hook (con clichés, sin nombrar la región) → cuerpo → **reveal** → lista → **spam ninja** → cierre |
| "LOS 10" | hook (herida del comercial) → cuerpo → lista → **clichés** → **reveal** → **spam ninja** → cierre |

Navarra 7.72x (reveal l.28 → lista), Galicia 7.28x (l.23 → lista) y Aragón (l.26 → lista) ponen el reveal ANTES de la lista. El "Los 10" del País Vasco 4.81x lo pone DESPUÉS (l.39). En los dos casos el spam ninja va detrás del reveal: en el mapa eso coincide con "después de las menciones", en "Los 10" no. **Regla:** el spam ninja va **después del reveal**, siempre. Nunca lo metas entre la lista y el reveal, que parte el bloque en dos.

**Las 7 reglas duras:**
1. **MÁX 2 líneas CORTAS, FUSIONADAS: la broma pegada al CTA y al enlace** (2026-07-22). Nada de [broma] → blanco → [CTA genérico "te marcamos quién compra y cuándo, tu comercial entra solo ahí"]: eso deja la broma suelta y el CTA suena a plantilla. Van **juntas, máx 2 líneas, con el enlace dentro**, y la 2ª línea **responde a la broma** (no es un CTA de catálogo). El "te marcamos… tu comercial entra solo ahí" es **demasiado genérico y largo**: se acorta a un remate que conecte con el chiste (🔄 Superado el 27/08 por `§4.4b-EXPLICITO` y el 29/07 por `§4.4b-ORDEN`: el ejemplo viejo era *"…ni cuándo"* → *"Nosotros sí: [link]"*, que no se lee solo y vende el momento; la forma vigente, con ejemplos, está en `§4.4b-MOLDE`). Y cuenta el ANCHO, no los puntos: dos líneas kilométricas envuelven en móvil y cantan a anuncio → mantenlas cortas.
```
❌ MAL                                    ✅ BIEN
[chiste que gira el hook]                 [chiste que gira el hook]
[solución + link]
                                          [solución + link]
```
2. **NUNCA nombres a Neety.** "Neety detecta…", "Neety te avisa…" convierte el guiño en **publicidad encubierta** y el lector lo caza al instante. Primera persona del plural sin marca ("te marcamos", "te avisamos"); el link es la única firma. (Coherente con `brand-voice §4`: el producto se menciona como mucho una vez y nunca vendiendo.)
3. **Reenlaza con el CONCEPTO del hook, girándolo.** No repitas la frase del gancho: coge su palabra y úsala para describir el dolor de ventas. Validado (Aragón): hook de "secarral" → *"Llamar a 500 a puerta fría para que compre uno. Eso sí que es un secarral."*
   > **📊 MEDIDO 2026-07-22 (tentativo, re-medir) — reciclar la palabra-cliché del gancho es lo que más CTR da.** De los 10 posts con enlace de agendar y clics medidos, los **2 de mayor CTR** son los que meten la **palabra-cliché exacta del hook** en el chiste: Aragón *"…que compre uno. Eso sí que es un **secarral**"* (0,41% · 112 clics) y Cataluña *"…que te compre 1. Eso sí que es una **playa**"* (0,38%). El "Los 10" de Asturias lleva la misma estructura "500→3" y la misma fórmula de cierre pero con dolor **genérico** ("desgaste", no el cliché) y cae a 0,10%. **La fórmula ganadora completa:** `[dolor "500 a puerta fría para uno"] + [cliché EXACTO del hook] // Te marcamos quién compra. Tu comercial entra solo ahí: [link]` (🔄 Superado el 29/07 por `§4.4b-ORDEN` y el 16/10 por `§4.4b-MUNICIÓN-1510`: el "y cuándo" del original vendía la señal, que el ninja no promete; se ha quitado del ejemplo). ⚠️ **Caveats:** n=2 arriba; el CTR de Cataluña está inflado (solo 4.7K impresiones, y el post fue flop 0.59x); y **el CTR NO se compara entre pilares** — los memes (perro 0,05%, iMessage 0,09%) salen bajos solo porque LinkedIn les infla las impresiones (`outliers §3.11`), pero en clics ABSOLUTOS son de los que más (96, 76). Solo tiene sentido comparar CTR dentro del mismo pilar.
4. **Verbo punchy CON TECHO** (§2.9): quemar, reventar, tirar, marcar, enterrar. Para en el que encaja; **no te pases a gore** (destripar/descuartizar). Punch sin pasarse de extremo.
5. **Que tenga GRACIA.** Es un chiste que gira el concepto contra el dolor del lector, no una cuña publicitaria.
6. 🔄 Superado el 29/07 por `§4.4b-ORDEN` y el 24/08 por `§4.4b-MUNICIÓN`: el diferenciador del ninja es la identificación (a quién vender, quién firma dentro), nunca la señal; el "contacto por señal" del ejemplo se ha quitado. **Dolor concreto + diferenciador ATERRIZADO** (`aboutme §1b`: listado con confianza, quién firma dentro). Nada de "IA para ventas" en abstracto: el director comercial tiene que VER el cambio (500 llamadas frías → entrar solo en la que va a comprar). En mapas, aterrízalo en el dolor del industrial de ESA región.
7. **Nunca venta directa ni frase corporativa**, y en mapas **nunca el link de PamPam** (es el de agendar).
8. **El enlace SIEMPRE con `https://` delante en el texto del post** (2026-07-22): `https://neety.com/solicitar-demo`, no `neety.com/solicitar-demo` a secas (🔄 05/10, `aboutme §1`: el ejemplo usaba el destino viejo `recursos.neety.com/agendar`). Sin el protocolo LinkedIn puede no detectarlo como enlace clicable. Mismo criterio que en los DMs (`leadMagnetCopy`). Lo comprueba el validador.

**Ejemplo validado (variar siempre, nunca copiar literal):**
🔄 Corregido el 11/11: el original decía *"quién va a comprar y cuándo, y tu comercial…"*; el "y cuándo" vende la señal (`§4.4b-ORDEN`, 29/07) y la coma antes de "y" la veta `brand-voice §3`. La forma vigente del bloque es `§4.4b-MOLDE` (27/08).
```
Llamar a 500 a puerta fría para que compre uno. Eso sí que es un secarral.

Te marcamos quién va a comprar y tu comercial entra solo ahí: [link]
```

**⛔ La excepción del LEAD MAGNET (no la "arregles"):** el lead magnet NO lleva spam ninja **en el POST**. Su mecánica ES el comentario (632 com. vibe prospecting · 483 desmonto perfiles) y su CTA "Comenta X + Y" es el cierre. Meter el link de agendar **apila dos CTAs** y rompe la regla del UNO (§4.5): el lector que iba a comentar duda entre comentar o clicar, y el conteo de comentarios (que es TODO el motor del formato) se hunde. Si algún día se prueba, es un A/B consciente con expectativa de caída, no el default.

**⭐ Matiz (2026-07-22): eso es el POST. El DM privado del recurso es OTRA superficie, y ahí SÍ va el spam ninja.** Un lead magnet que entrega el recurso por DM y **no crea web ni gate** (p.ej. la lista de empresas) capturaría CERO si el DM no llevara funnel — es exactamente el error del 8.52x "desmonto perfiles": viral y sin capturar nada. Así que **el DM privado cierra con el spam ninja después del recurso**. El destino puede ser `agendar` (demo) o un **recurso con gate de correo** — cualquiera de las vías de captura (`post-workflow §4.5.-2`). En la lista de empresas apunta a **`https://neety.com/academia/senales`** (antes `recursos.neety.com/senales`), que **complementa la lista**: la lista da el QUIÉN, señales da el CUÁNDO (la señal de compra), y de paso captura el correo con su gate. No apila con el post: el CTA del post es el comentario; esto va en el mensaje 1:1 a alguien que ya comentó y ya tiene su recurso, donde el funnel no compite con nada. Y a diferencia del post, **en el DM SÍ se puede nombrar Neety** (una vez, sin vender, `brand-voice §4`): es outreach personal, no publicidad encubierta. Implementado en `leadMagnetCopy.buildListaDm` (`NINJA_DM`).

### @️ 4.4c · SI SE NOMBRA A NEETY EN EL CUERPO, VA CON ARROBA (2026-08-05)

**Cuando el post nombra la marca de forma explícita, se escribe `@Neety`, no `Neety`.** Es una mención como cualquier otra: la página recibe la notificación, puede repostear desde la cuenta de empresa, y el nombre queda enlazado en vez de en texto muerto.
- **⚠️ NO contradice la regla del spam ninja** (`§4.4b`), que sigue diciendo que **el spam ninja NO nombra a Neety**, porque ahí nombrar la marca convierte el guiño en publicidad. Son sitios distintos: en el cuerpo se puede nombrar y entonces lleva `@`; pegado al enlace, no se nombra.
- Aplica igual a cualquier marca nuestra que salga en el futuro.

### 👥 4.4d · EL BLOQUE DE LA PLANTILLA: PELOTEO HACIA DENTRO (2026-08-05)

**En algunos posts —no en todos— va un bloque mencionando a todo el equipo de Neety.** Es la misma mecánica del peloteo pero hacia dentro: cada compañero recibe notificación, y el repost de un empleado llega a una red que se solapa poco con la del founder.
- **⏳ CUÁNDO: cuando el evento ya haya pasado o esté a punto de pasar.** Antes no: meter a la plantilla en un post de expectación no aporta y gasta el recurso.
- **No se abusa.** Si sale en todos los posts, deja de ser un gesto y se convierte en firma, y los compañeros dejan de interactuar.

### 📬 4.4e · LA PUERTA DE CORREO — y por qué YA NO existe el "segundo" spam ninja (2026-08-18 · RETIRADO EL 2026-08-27)

#### ⛔⛔⛔ 4.4e-UNA · UN POST, UN ENLACE. EL DOBLE BLOQUE SE RETIRA ENTERO (2026-08-27) — CANÓNICO, MANDA SOBRE TODO LO DE ESTA SECCIÓN

> **El equipo:** *"el otro día quise maximizar y en una publicación puse tanto el enlace de agendar como el otro, y creo que justamente LinkedIn no me midió, o que realmente nadie pulsó ninguno de los dos, ya que aumentamos la fricción. Solo un CTA, solo un spam ninja, es mucho más efectivo"*.

**Y NO ES CRITERIO, ESTÁ MEDIDO. Son los 3 únicos posts de la casa que llevaron dos enlaces, y los tres se quedaron sin dato:**

| post | impresiones | `link_url` en la BD | clics |
|---|---|---|---|
| Iker 19/08 (transcripción) | 133 (capado) | **vacío** | 0 |
| Iker 20/08 (resubida) | 13.439 | **vacío** | **0** |
| El tercer jefe 20/08 (búsqueda de Google) | 3.225 | **vacío** | 0 |

**Contra 8 de 8 memes con UN solo enlace, que todos registran `link_url` y clics:** 76 · 28 · 28 · 26 · 12 · 7 · 5 · 4.

- **Da igual cuál de las dos causas sea.** O el lector se reparte entre dos puertas y no pulsa ninguna, o LinkedIn deja de medir el post con dos destinos (`§4.4b`, el caso del `🔗 0` sin URL registrada). **El resultado es el mismo: cero clics y encima cero atribución**, que es lo único que teníamos para saber si un post convierte.
- **⛔ Y NO es que agendar tenga prioridad sobre correo.** *(criterio de proceso)* Esa jerarquía solo existía para decidir cuál de los dos se quedaba cuando iban juntos, y ahora no van juntos nunca. (🔄 Superado el 30/10 y el 06/11 por `post-workflow §8.1b`: el destino ya no lo elige el pilar; por defecto `/solicitar-demo`, y el gate solo con un recurso validado.) **La puerta la elige el TEMA del post y el PILAR**: si el post toca vender, agendar; si tiene menos que ver con vender o interesa la puerta barata, correo; y **mientras viva el evento, en el primer jefe manda Luma** (27/08: *"su prioridad ahora mismo es el evento"*). 🔄 **02/11: superado en cómo se elige la puerta por `post-workflow §8.1b` (30/10): el destino se razona post a post con tres preguntas y nunca por defecto ni por pilar.** Lo que sigue vivo de aquí es que la puerta es UNA.
- **Es la regla del UNO de `§4.5` aplicada al enlace**, y el precedente vivo es el lead magnet: no lleva enlace **precisamente** para no partir su motor, igual que cuando hacíamos el `Comenta X` nunca metíamos un enlace al lado.
- **Mecanizado** en `validar-post.py` como **fallo duro** (`UNA sola puerta por post: nunca dos enlaces`), que cuenta destinos de conversión (agendar · correo/newsletter · evento). **La página del MAPA no cuenta como puerta**: es el contenido que el post lleva nombrando desde el gancho.

> **Fuente única de verdad del BLOQUE 2.** Todo lo de `§4.4b` se hereda tal cual (dos líneas pegadas, ≤55 caracteres cada una sin la URL, la de abajo más corta, una sola oración + `:` + enlace, `https://` delante, nunca nombra a Neety). **Aquí solo está escrito lo que CAMBIA.**

**Qué es:** un **segundo** spam ninja en el mismo post que enlaza a **`https://neety.com/newsletter`** (antes `recursos.neety.com/correo/`, dominio que ya no existe) en vez de a la demo. Vende dejar el correo, no agendar.

**Por qué existe (2026-08-18):** todo nuestro alcance desembocaba en dos puertas caras, descargarse un recurso o rellenar el formulario de agendar. El correo es **el paso anterior**: menos fricción, primer contacto más probable, y desde ahí ya trabaja el email marketing que ya tenemos montado.

**⚠️ LA URL: se escribe `/correo/`, la canónica es `/newsletter/`.** `/correo/` es un **alias 301**. Se escribe la corta en el post porque son 10 caracteres menos en una línea con tope de 55 y porque *correo* lo entiende un industrial de 55 años a la primera; `/newsletter/` es la que indexa Google y la que casa con el `utm_source=newsletter`. GA4 atribuye al destino final, así que no se pierde nada.

#### ⛔⛔ DÓNDE VA Y DÓNDE NO (decidido con los datos de cada pilar, no a ojo)

> ⛔ Obsoleto desde el 27/08: tabla del doble bloque, retirada por `§4.4e-UNA` (un post, un enlace). Se conserva como registro.

| Pilar | Bloque 1 | Bloque 2 (correo) | Por qué |
|---|---|---|---|
| **HISTORIA** | agendar | ⛔ **NO (2026-08-24)** | 🔴 **CORREGIDO: aquí ponía ✅ y era el peor sitio para meter la segunda puerta.** Este pilar tiene el **mejor CTR de la casa a `/agendar/`** (0,41%) y su dolor **ES** el de agendar, así que la segunda puerta solo puede quitarle clics a la cara para dárselos a la barata. Razonamiento entero en `§4.4e-PUERTA`. |
| **DESPIECE** | agendar | ✅ | Cuerpo largo, sitio de sobra. |
| **INSIGHT / otros con cuerpo** | agendar | ✅ | — |
| **EVENTO** | Luma | ✅ | **Máximo 2 enlaces.** El de Luma **ocupa el hueco del de agendar** (ya es un CTA de conversión). Nunca tres puertas en un post. |
| **MEME** | agendar | ⚠️ **OPCIONAL, y el presupuesto se mide SIN él** (ver `§4.4e-MEME`). ✅ **La doble puerta NO capa** — refutado el 20/08 con el meme del tercer jefe, mismos dos enlaces y se repartió (`post-workflow §4.5.0-PUERTAS`) | El chiste sigue teniendo sus 450 caracteres; lo que ocupa la puerta nueva no se le resta. Nunca se recorta el chiste para meter el segundo enlace. |
| **MAPA** | ultra ninja | ❌ **NO** | El ultra ninja rinde **porque nada en el post huele a venta**, y es el pilar que más clics da del histórico. El correo va **en la PÁGINA del mapa**, mismo precedente que el evento cuando la región queda lejos. |
| **"LOS 10"** | agendar | ❌ **NO** | Es el **único pilar con quejas reales de CEOs**, y el diagnóstico escrito en `post-workflow §4.3` es literal: *"un homenaje que acaba en un enlace convierte a la empresa mencionada en decorado de un anuncio"*. Dos enlaces duplican eso encima de 10 personas mencionadas con nombre y apellido. |
| **LEAD MAGNET** | ❌ | ❌ **en el POST** | Su motor entero es el conteo de comentarios y cualquier enlace lo parte (`§4.5`, la regla del UNO). **Pero el correo sí entra por dos superficies que ya existen y no compiten con nada:** el **DM privado** (que ya lleva ninja, `§4.4b`) y la **casilla OPCIONAL del gate**. ⛔ **Obligar a suscribirse dentro de un gate está prohibido** (2026-08-18): quien entra a un gate quiere el recurso, no la newsletter, y condicionar una cosa a la otra es consentimiento agrupado, nulo por RGPD. La única página donde la casilla es obligatoria es `/correo/`, porque ahí lo que se pide **es** el correo (`lead-magnet-web §3b`). |

#### 🚫 4.4e-MEME · ~~EN MEME ENTRA A VECES~~ · RETIRADA EL 2026-08-27

**Esta sección decía que en meme el bloque de correo era OPCIONAL y que el presupuesto de 450 caracteres se medía sin él. Ya no aplica: manda `§4.4e-UNA`, un post lleva un enlace y punto.** Lo que sobrevive de aquí es el razonamiento de por qué el correo tiene sentido en el meme —es el pilar de más alcance frío, y a quien no te conoce pedirle una reunión es caro—, pero eso ahora se usa para **elegir** la puerta, no para **sumarla**.

#### 🚪🚪 4.4e-PUERTA · UNA PUERTA POR POST, Y LA ELIGE EL DOLOR DEL PILAR (2026-08-24) — CANÓNICO

> **Iker, y cierra el experimento del doble bloque:** *"en nuestros apuntes siempre teníamos que no hay que hacer doble CTA. Por eso, por ejemplo, en el pilar de lead magnet solo ponemos lo de comenta y no ponemos ningún enlace. Como este tipo de pilar de historia está totalmente basado en el punto de dolor que soluciona nuestra herramienta, lo más coherente es el spam de agendar. Y obviamente, si la empresa vende más, le va a convenir más que tener más suscriptores en la newsletter y no vender más"*.

**LO QUE SE CIERRA:** el doble bloque de `§4.4e` **deja de ser el default en historia**. Un post, una puerta.

**Y esto no es una regla nueva, es la de siempre aplicada donde no la aplicamos:** `§4.5` (la regla del UNO) lleva meses diciendo que no se apilan cierres, y el **lead magnet** es el precedente vivo —no lleva enlace **precisamente** para no partir su motor—. El bloque de correo se montó como excepción a una regla que no admitía excepciones, y los tres avisos de `§4.4e` ya decían en voz alta que *"dos puertas reparten el clic"* y que *"el que puede perder es agendar, que es el caro"*.

**EL EJE QUE DECIDE, y es lo que faltaba escrito: el ALCANCE y la TEMPERATURA de ese pilar, no la fricción de la puerta.**

| el pilar trae… | qué puerta | por qué |
|---|---|---|
| **poco alcance y mucha intención** (historia) | **agendar** | Convierte al que alcanza mejor que ningún otro pilar. Bajar ahí la puerta es **cambiar una reunión por un suscriptor**, y el negocio quiere reuniones |
| **mucho alcance frío** (meme) | correo | A gente que no nos conoce de nada, pedir una reunión es caro y el CTR a agendar se hunde (0,004-0,029% en agosto) |

**El dato que sostiene la mitad de historia** (`post-workflow §4.6-MEDIDO`): 0,41% · 0,364% · 0,276% de CTR a `/agendar/`, contra el 0,022% del meme de más alcance del mes. **Historia no es el pilar que más gente alcanza, es el que mejor convierte al que alcanza.**

**Y la coherencia temática, que es el argumento de Iker y va antes que el dato:** una historia se construye **entera** sobre el dolor que resuelve la herramienta, así que el enlace de agendar cae solo. El de correo habría que **importarlo**, y un dolor importado produce la frase de catálogo que `§4.4b` prohíbe.

**LA PUERTA ÚNICA, POR PILAR:**

> 🔄 **02/11: esta tabla está superada como regla.** Desde el 30/10 el destino se razona post a post con tres preguntas y nunca por defecto ni por pilar (`post-workflow §8.1b`). (🔄 06/11, `post-workflow §8.1b`: el destino por defecto vuelve a ser `/solicitar-demo`; el gate solo con un recurso validado y su motivo.) El gate de un recurso puede ser la puerta de cualquier pilar y ya tiene dato. Queda como registro de cómo se decidía en agosto-septiembre. Donde abajo pone `agendar`, la URL `/agendar/` está retirada desde la web nueva (05/10): hoy esa opción es `/solicitar-demo`, una de las que se razonan en `§8.1b`. Lo que sigue vigente es que la puerta es UNA (`§4.4e-UNA`).

| pilar | puerta | estado |
|---|---|---|
| MAPA | ultra ninja a `/mapas/{region}/` | ya estaba |
| "LOS 10" · DESPIECE | agendar | ya estaba |
| **HISTORIA** | **agendar** | ⭐ decidido el 24/08 |
| EVENTO | Luma | ya estaba |
| LEAD MAGNET | ninguna en el post | ya estaba |
| MEME | **la decide el TEMA del post** (correo si el tema no toca vender, agendar si sí) | ⭐ **aprobado el 27/08**, ya no es hipótesis mía. Y en **el primer jefe**, mientras viva el evento, **Luma** |

**⭐ Y MIENTRAS VIVE EL EVENTO, LUMA ES LA MAYORÍA, NO LA TOTALIDAD (2026-09-16).** *"Lo ideal es que la inmensa mayoría sí que hagan eso, pero también seguir de vez en cuando, como en el meme que acabamos de publicar, haciendo spam a la web de agendar… no vamos a frenarnos y paralizar nuestro alcance y nuestra conversión"*. El primer caso es el meme de Iker del 16/09 (recepción, llamada 79), que va a `/agendar/` porque su dolor es palabra por palabra el de agendar. **Lo que se sabe que se deja en la mesa, y Iker lo dice él mismo:** el meme del 01/09 (218.529 impresiones) fue el post que más inscritos trajo, **7**. Se asume a propósito: variar la puerta es una decisión, no un descuido. **Y el coste es menor de lo que parece (16/09):** `/agendar/` lleva al final un bloque de **Neety Forward** (`¿Todavía no lo ves para una llamada? Vente a Neety Forward.` con el botón `Pedir mi plaza`), así que el que no quiere reunión tiene el evento como segunda puerta sin que el post lleve dos enlaces. Al medir un post de agendar durante el evento, se miran también los clics a ese botón.
| INSIGHT y post suelto | la decide el TEMA, ver `§4.4e-SOLO` | |

- ⚠️ **La fila del MEME es una deducción mía y va marcada como tal.** Los tres memes con doble bloque tienen el `link_url` **vacío** en la BD, o sea que **no medimos nada** ni a favor ni en contra. Lo único medido es que el meme convierte fatal en CTR y muy bien por interacción, y de ahí a decir "en meme va el correo" hay un salto que todavía no está dado. **Se prueba en un meme y se anota.**
- **`§4.4e-SOLO` no cambia y ahora encaja mejor:** si el TEMA del post no toca vender, agendar se cae y el correo queda de única puerta. Es la misma pregunta —¿de qué habla este post?— resuelta al revés, y sigue siendo una puerta.
- **Lo que NO se retira:** el bloque de correo entero. Sigue existiendo, con sus reglas de forma y su lista de quemadas; lo que cambia es **dónde** va, y que nunca va acompañado.

#### ⛔⛔ 4.4e-SOLO · SI EL TEMA DEL POST NO TOCA VENDER, EL DE AGENDAR NO ENTRA Y EL CORREO VA SOLO (2026-08-21)

> **Iker, sobre el post de la caída de los influencers:** *"esta publicación no tiene nada que ver con vender más, entonces el spam de agendar no tendría sentido. El de correo lo veo muchísimo mejor, genera menos fricción"*.

**La tabla de arriba dice en qué pilares CABE cada bloque. Faltaba la otra pregunta, que es del POST y no del pilar: ¿el tema da para colgar el dolor de agendar?**

- **El dolor de `/agendar/` es UNO y está cerrado** (`§4.4b-ORDEN`): la identificación, a quién vender y quién firma dentro. **No es elástico.** Si el post va de otra cosa, ese dolor hay que **importarlo**, y un dolor importado produce exactamente la frase de catálogo que `§4.4b` prohíbe: *"tapa el post y lee solo las dos líneas; si valdrían pegadas a cualquier otra publicación nuestra, están mal"*.
- **El del correo sí es elástico**, porque su dolor es **enterarte el último**, y de eso se puede hablar desde casi cualquier tema.
- **Y encima es la puerta barata** (`§4.4e-MEME`): agendar pide una reunión, el correo pide un correo. En un post que trae alcance frío y no habla de vender, la puerta cara no solo no convierte, **delata**.

**LA REGLA:** cuando el tema del post no toque vender, **el bloque de agendar se QUITA, no se fuerza**, y el de correo se queda de única puerta. Y entonces hereda lo que era del bloque 1: **cae antes del carácter 650** en prosa y va **del medio hacia el final** con al menos dos bloques de cuerpo por delante (`§4.4e-PRONTO`).

**⛔ Lo que NO es esto:** una excusa para quitar agendar porque cuesta escribirlo. Si el post habla de vender, de clientes o de prospección, agendar entra y manda. Esto es solo para el post cuyo tema vive fuera de eso.

**Mecanizado** con `--solo-correo` en `validar-post.py`, que convierte el fallo de orden en un check declarado. **Se declara, no se omite:** sin el flag, el validador sigue exigiendo el bloque de agendar, que es lo que toca cuando el post habla de vender. 🔄 30/10: sin el "90% de las veces" que ponía aquí, que no tenía dato; el destino se razona post a post (`post-workflow §8.1b`).

#### ⛔⛔⛔ 4.4b-AUTOGOL · EL DOLOR DEL POST NUNCA PUEDE SER LO QUE NOSOTROS VENDEMOS, CONTADO COMO QUE NOS PASA (2026-08-27) — GLOBAL

> **Iker, sobre una línea que yo había dado por buena:** *"queda muy mal que digamos que no sabemos en nuestra propia web quién nos compra, o sea, eso no, cámbialo"*.

**La línea era `¿Quién compra? Eso no sale.`** Cumplía todo: calcaba el mecanismo, era un dolor real, era universal, no señalaba a nadie y remataba el bloque. **Y aun así es un autogol**, porque lo que Neety vende es exactamente **identificar quién compra** (`§4.4b-ORDEN`, `aboutme §1b`). Contarlo como carencia propia es publicar que nuestro producto no nos funciona ni a nosotros.

**LA REGLA, y es un filtro que se corre sobre cada dolor antes de escribirlo:**
> *¿Esto que estoy contando como problema mío es, palabra por palabra, lo que resuelve el enlace que voy a poner debajo?*
> Si la respuesta es que sí, **no es empatía: es una reseña negativa nuestra**, y hay que cambiar el dolor.

**⚠️ Y OJO CON LA TRAMPA, porque la frontera es fina y el post entero vive de acercarse a ella.** El dolor del cuerpo **tiene que ser vecino** del que resuelve el producto, o el enlace no pega (`§4.4b-FORMA`). Lo que no puede es **ser el mismo**:

| | ejemplo | veredicto |
|---|---|---|
| **el mismo** que vendemos, en primera persona | `¿Quién compra? Eso no sale.` | ⛔ autogol |
| **vecino**: la consecuencia, no la carencia | `Un post nunca nos sienta en la misma sala.` | ✅ el que se usó |
| **vecino**: el límite del canal, no de la herramienta | `Escribir trae lectores. La sala trae clientes.` | ✅ |

**El test corto: el problema del cuerpo es el que el ENLACE resuelve, no el que NUESTRO PRODUCTO resuelve.** En un post de evento eso es *no estar en la sala*; en uno de agendar es *el trabajo que cuesta llegar*. Nunca *no tenemos el dato*.

**⚠️ Aplica a todas las cuentas, pero es peor en las de los compañeros (la compañera de clientes, la compañera de diseño)**, porque hablan del trabajo de dentro y ahí una carencia se lee como confesión de la empresa, no como escena.

**⛔ Y EN EL GANCHO, EL DOLOR LLEVA UN SUJETO DE FUERA (2026-10-22) — GLOBAL.** El gancho de San Francisco del primer jefe era `Vamos a cruzar medio mundo a ver si allí también se vende a pico y pala ⛏️`. No dice en ningún sitio que nosotros vendamos así, y aun así Iker lo leyó a la primera como que **nosotros vendemos a pico y pala**: el `vamos` nos pone de sujeto, el `se vende` impersonal se nos pega y el `también` nos mete en el grupo de los que lo hacen. Es este mismo autogol, pero sin una sola palabra en primera persona sobre el dolor. **La regla:** si el gancho va en `nosotros` y lleva la metáfora del dolor, el que la sufre se nombra y es otro (`los comerciales de allí`, `un comercial`, `el director comercial`), nunca un impersonal (`se vende`, `se busca`) ni un `también` que nos incluya. Quedó `Nos vamos a San Francisco a ver si los comerciales de allí buscan clientes a pico y pala ⛏️`: misma metáfora, mismo concepto, y la pala es de ellos. **Aviso** en `validar-post.py` (`GANCHO: el dolor no se nos pega`), porque saber a quién se pega es criterio.

#### 🤥🤥 4.4b-PROMESA · EL NINJA NO PUEDE PROMETER LO QUE EL DESTINO NO DA (2026-08-21) — GLOBAL

> **El compañero de marketing:** *"nuestra newsletter de ventas no va a ser sobre contar salseos o noticias polémicas como esta, sino que ataca el punto de dolor de la gente que quiere encontrar clientes y no los encuentra"*.

**El fallo, y es el que más me preocupa de todos los de hoy, porque el bloque estaba PERFECTO por fuera:** escribí *"De la próxima caída te vas a enterar aquí tarde. / Lo mandamos antes en el correo de ventas"*. Pasaba los siete checks —dos líneas, ≤55, la de abajo más corta, recogía la palabra del gancho, plural, sin nombrar la marca— **y aun así estaba mal, porque decía que en ese correo se cuentan polémicas. Y no se cuentan.**

**LA REGLA:** el ninja se cuelga del gancho, **pero lo que PROMETE lo decide el destino, no el gancho.** Colgarse del gancho es la forma; la promesa es el contrato.

**EL TEST, y va después de los mecánicos, nunca antes:**
> *Si alguien pincha el enlace ahora mismo, ¿se encuentra lo que estas dos líneas le han dicho que se iba a encontrar?*

Si la respuesta es que no, da igual lo bien que suene: **es publicidad engañosa y encima quema el enlace**, porque el que entra una vez y no encuentra lo prometido no vuelve a entrar nunca.

| destino | qué puede prometer | qué NO |
|---|---|---|
| `/agendar/` | la identificación: a quién vender, quién firma dentro (`§4.4b-ORDEN`) · dejar de buscar para poder contactar · el listado que acierta (`§4.4b-MUNICIÓN`) | resultados garantizados · que escriba la IA · volumen · descubrirle su mercado · la señal |
| `/correo/` | cómo encontrar clientes y vender más, antes que nadie | noticias, polémicas, actualidad, salseo |
| gate de un recurso | exactamente el entregable que hay dentro | "todo lo demás" |

**🔄 02/11 · `/solicitar-demo` tampoco promete con quién es la reunión.** La primera es una discovery de media hora con el equipo de ventas (calendario rotativo), no con los jefes; solo si encaja hay una segunda con el segundo jefe. Un ninja que dice `te lo enseña Iker` o `con mis jefes` miente al que no encaja. Detalle y check en `email-marketing §4a-DEMO`; en posts es pregunta de `--criterio ninja`.

**⭐ Y la columna de la derecha del `/agendar/` no es estilística: cada entrada es una objeción medida en el informe de demos**, con su tamaño en `§4.4b-MUNICIÓN`. Prometer volumen no es "poco elegante": es la queja literal contra Waalaxy y Apollo en 5 empresas.

**⭐ Y CUANDO EL TEMA DEL POST NO ES EL DEL DESTINO, NO SE MIENTE: SE TIENDE UN PUENTE.** Es lo que resuelve el caso, y la forma del puente es siempre la misma: **la primera línea dice lo que el tema del post SÍ te da y lo que NO**, y la segunda dice que de lo que no, va el enlace. Es la forma `eso lo hace cualquiera, lo otro no` de `§4.4b`, aplicada al TEMA en vez de a la broma.
```
Una caída te trae atención. No te trae clientes.
De eso va nuestro correo de ventas: {link}
```
La palabra del gancho sigue dentro (`caída`), el chiste sigue girado, **y la promesa por fin es verdad.**

#### 🏢 4.4e-QUIÉN · EL BLOQUE DEL CORREO VA EN PLURAL, PORQUE LA NEWSLETTER ES DE LA EMPRESA (2026-08-21)

> *"No es una newsletter del compañero de marketing personal, es una newsletter de ventas de la empresa en la que yo manejo el marketing. No quiero confundirles y que piensen que la newsletter es mía."*

**El fallo:** escribí *"Yo la cuento por correo antes que aquí"*. En primera persona del singular eso promete **una newsletter personal del que publica**, y esa newsletter no existe. Es una promesa que el enlace no cumple.

- **La forma correcta ya estaba escrita y no la apliqué:** `brand-voice`, canónico de la persona, **excepción 1** — *"el spam ninja va en NOSOTROS: ahí el sujeto es la empresa ofreciendo, no la persona confesando"*. El plural es lo único que dice de quién es sin tener que nombrar la marca.
- **Y hay una razón de negocio, no solo de honestidad** (Iker): el post se publica **en horario de trabajo**, así que **necesita un vínculo con la empresa** para que las cuentas de los jefes puedan comentarlo sin que cante. El bloque del correo es ese vínculo, y por eso conviene que se lea corporativo.
- **Cómo se dice sin romper nada:** `Lo mandamos antes en el correo de ventas:`. El **plural** lo hace de la casa, **`de ventas`** dice de qué va, y **sigue sin nombrar a Neety** (`§4.4b` regla 2) y sin usar `newsletter` ni `suscríbete` (`§4.4e` punto 4).
- **⚠️ Ojo con el artículo:** `el correo de ventas` (determinado, sin posesivo) es institucional; `mi correo` es personal. Un posesivo cambia el dueño de la newsletter en dos letras.

#### ⛔⛔ LA POSICIÓN: NUNCA PEGADOS Y NUNCA AL FINAL

> ⛔ Obsoleto desde el 27/08: es del doble bloque, retirado por `§4.4e-UNA`. **Desde el 19/11 tampoco sigue vivo que el ninja no sea la última línea:** el post puede cerrar con el enlace dentro del bloque de dos, y lo único prohibido es el enlace suelto (`§4.4b-SUELTO`).

```
[cuerpo]
[NINJA 1 · agendar]         ← NO se mueve de su posición canónica por pilar
[>=2 líneas de cuerpo]      ← los dos bloques NUNCA van pegados
[NINJA 2 · correo]
[>=1 línea de cuerpo]
[cierre punchy]             ← intacto, en su línea, como siempre
```

- **El de agendar no se mueve.** Es la única posición que tenemos medida: antes del carácter 650 en prosa (`§4.4b-CLICS`), después del reveal en peloteo. El bloque nuevo ocupa el hueco que sobra, no le quita el sitio.

> #### ⛔⛔ 4.4e-PRONTO · "ANTES DEL 650" NO ES "CUANTO ANTES": EL SUELO SE MIDE EN BLOQUES (2026-08-19)
>
> **El fallo:** en el primer post con doble bloque puse el de agendar **de tercer bloque** — gancho, una línea y ya la venta. El equipo: *"me has adelantado demasiado el primer enlace, no va a convertir casi. El spam tiene que ir siempre después de haber explicado el contexto de la publicación, o sea, por el medio hacia el final"*.
>
> **Por qué el 650 solo no basta:** ese número mide el techo (más allá, el lector ya no llega). **No dice nada del suelo.** Y el suelo importa igual: un enlace que aparece antes de que el post haya explicado nada **le pide el clic a alguien que todavía no sabe de qué le hablas**, y encima se lee como banner, que es justo lo que el bloque de dos existe para evitar (`§4.4b-FORMA`).
> - **La regla: entre el gancho y el bloque de agendar van AL MENOS DOS bloques de cuerpo.** Y sigue cayendo antes del carácter 650. Ese es el pasillo.
> - **⚠️ Se mide en BLOQUES, no en caracteres, y esa es la lección:** el borrador que Iker devolvió tenía el enlace **en el 36% del texto** y aun así estaba mal. Lo que canta es la **estructura** (gancho → una línea → venta), no el porcentaje. Un umbral de caracteres lo habría dado por bueno.
> - **No rompe nada de lo que ya funcionó:** el meme del 14/08 y el del 13/08 lo ponen en el último tercio.
> - **Y entre los dos bloques van al menos DOS BLOQUES distintos de cuerpo**, no dos líneas cualesquiera: una suelta y otra suelta, o una suelta y un bloque de tres. El equipo: *"entre el primero y el segundo que haya variedad de líneas"*. Dos bloques de dos con la misma forma y casi pegados se leen como un patrón, y el ojo se salta los dos.
> - **⚠️ Y esto se arregla REORDENANDO, no alargando** (19/08): *"yo ahora no añadiría nada nuevo, sino que reestructuraría lo que tenemos, manteniendo la misma longitud"*. El presupuesto del meme sigue siendo el de `§4.4e-MEME`.
>
> **Mecanizado** en `validar-post.py`: `Doble ninja: el de agendar no va pegado al gancho` (fallo duro, mide bloques) y `>=2 BLOQUES de cuerpo entre los dos` (sustituye al de 2 líneas).
- **El de correo va SIEMPRE después.** Y **nunca puede ser el último ni el penúltimo bloque**: detrás tiene que quedar cuerpo y el cierre punchy en su línea. El final del post sigue siendo una frase suelta que remata, que es lo que lo hace memorable.
- **El 650 sigue siendo del bloque 1.** Al bloque 2 no se le exige, porque quien llega hasta ahí ya ha decidido leer el post entero.

#### ⛔⛔ QUÉ DICE, PARA QUE NO SE VUELVA PLANTILLA EN TRES SEMANAS

> ⛔ Obsoleto desde el 27/08 (`§4.4e-UNA`): los puntos del doble bloque ya no aplican; sigue vivo que el texto no dice "suscríbete" ni "newsletter".

**1. El gancho tiene dos piezas punchy y se reparten una cada uno.** `§4.4b` dice que lo más punchy de un gancho son siempre **el OBJETO** que pinta la imagen mental y **el VERBO** que frena el scroll. **El bloque 1 se queda una, el bloque 2 la otra.** Nunca la misma raíz en los dos: dos bloques colgando de la misma palabra se leen como un eco y delatan los dos a la vez.
> Gancho: *"Le pregunté a qué empresas quería vender y me **plantó** el **portátil** delante"*
> Bloque 1 (agendar) se queda `portátil` · Bloque 2 (correo) se queda `plantar`.

**2. Si el gancho solo da una pieza**, el bloque 2 tira de **FOMO** con una palabra del cuerpo. Nunca con vocabulario nuevo: eso lo convierte en banner (`§4.4b`).

**3. El DOLOR es OTRO, y esto es lo que más se va a equivocar.** El de agendar es **la identificación** (a quién vender, quién firma dentro). El del correo es **enterarte el último**: la IA está cambiando cómo se vende y tú lo lees en LinkedIn seis meses tarde. Los primeros en saber lo que viene son los que lo reciben, no los que lo ven pasar por el feed.
- ⚠️ **Por eso al bloque 2 NO se le exige el check de "promete IDENTIFICAR".** Ese es el dolor del bloque 1.
- **Y sigue siendo corto y punchy.** Lo que compra el lector es que le resuelvas su punto de dolor en una línea, no que le expliques qué es una newsletter.
- **⭐ DE DÓNDE SALE "LO QUE VIENE", para que no sea un enterarte-el-último genérico (informe del 2026-08-24).** El bloque del correo promete llegar antes a algo, y ese **algo** tiene que ser un dolor que el correo cubra de verdad (`§4.4b-PROMESA`). Los que el informe respalda y la newsletter sí trata:
  - **Lo que ya no funciona.** *"vimos tantos de estos mensajes que directamente los ignoramos… se detecta claramente cuando está automatizado"* (Innobide, y es objeción en 5 empresas). El correo cuenta qué se ha dejado de responder **antes de que se te caiga la campaña**.
  - **Lo que estás pagando y no usas.** Sales Navigator, en 5 empresas (4 del ICP): *"tuve la licencia, realmente no le sacamos demasiado fruto"*. Es dolor de bolsillo y de calendario a la vez.
  - **Lo que a otro le ha pasado ya.** 63 empresas contándonos su proceso comercial es exactamente el material del que no se enteran los demás.
- **⛔ Y hereda la lista de vetos entera de `§4.4b-MUNICIÓN`.** El bloque 2 tiene otro DOLOR, no otras reglas: tampoco promete automatismo, ni volumen, ni la señal. Que sea la puerta barata no lo hace la puerta impune.

**4. ⛔ PROHIBIDAS LAS PALABRAS `suscríbete` Y `newsletter` DENTRO DEL BLOQUE.** Nuestro ICP es un director comercial industrial de 50 y pico. A esa persona se le dice *"esto lo mando por correo antes que aquí"*, no *"suscríbete a nuestra newsletter"*. La primera suena a persona, la segunda a formulario. **Mecanizado como fallo duro.**

**5. Rota igual que el otro.** Lista de quemadas propia, `SPAM_QUEMADO_CORREO` en `validar-post.py`. Al publicar se mete ahí la frase usada. Sin esto, en un mes los tres perfiles dicen lo mismo, que es exactamente lo que `§4.4b` lleva escrito desde el 31/07.

##### 🔁🔁 4.4e-ROTA · LO QUE SE CONSERVA ES `correo de ventas`. LO QUE ROTA ES EL ARRANQUE (2026-08-24)

> **Iker, sobre el segundo bloque de correo del post del tercer jefe:** *"espero que no hayas hardcodeado que la frase número dos siempre sea va en el correo de ventas. Quise que fueses tan explícito con lo de correo de ventas porque la publicación era en el perfil del compañero de marketing de marketing. Mantener la frase de correo de ventas me parece bien, pero en vez de va en el correo, poner otra cosa o cada vez variar un poco, sin hacerlo muy largo"*.

**El punto 5 de arriba ya decía "rota igual que el otro" y aun así iba a repetir la frase del compañero de marketing tal cual. La causa no es que faltara la regla: es que `§4.4b-PROMESA` y `§4.4e-QUIÉN` dan la MISMA frase de ejemplo tres veces entre las dos skills, y un ejemplo repetido tres veces deja de leerse como ejemplo y pasa a leerse como la plantilla.** Es exactamente el banco de frases que `§4.4b-MUNICIÓN` avisa de no montar, cometido en nuestra propia documentación.

**QUÉ SE QUEDA Y QUÉ SE MUEVE, y son dos piezas distintas de la misma línea:**

| pieza | qué hace | ¿rota? |
|---|---|---|
| **`correo de ventas`** | dice **de quién es** (plural institucional) y **de qué va**, sin nombrar la marca (`§4.4e-QUIÉN`) | ⛔ **NO.** Es el ancla del bloque |
| **el arranque que la precede** | solo empuja hacia el enlace | ✅ **SÍ, en cada post** |

**Y por qué rota la línea 2 y no la 1:** la línea 1 **ya rota sola**, porque cuelga de la broma o del verbo punchy de un gancho distinto cada vez (`§4.4b-FORMA`). La línea 2 no cuelga de nada, así que si nadie la mueve se queda fija para siempre. Es la única del bloque que necesita que la roten a mano.

**Cómo se hace, en una línea:** el arranque **sale del final de la línea 1**, recogiéndolo con un demostrativo o un pronombre, no de un banco. Caso del 24/08: línea 1 *"Aquí cabe la anécdota, la clase entera no."* → línea 2 **`Esa la damos en el correo de ventas:`** (`esa` = la clase, y `dar una clase` es la colocación que el idioma ya tiene hecha, `brand-voice §3c-COLOCACIÓN`).

- **Sigue siendo la más corta de las dos y ≤55 sin la URL.** Variar no es alargar: `Va en…` (26) pasó a `Esa la damos en…` (36) y la de arriba mide 42.
- **⛔ Y no se convierte esto en otro banco.** Si algún día ves dos bloques de correo con el mismo arranque, la regla se ha usado mal, igual que avisa `§4.4b-MUNICIÓN`.
- **Mecanizado:** las frases publicadas entran en `SPAM_QUEMADO_CORREO` de `validar-post.py`, que ya era fallo duro. Ahí faltaba la del compañero de marketing del 21/08, que es justo la que iba a repetir.

#### 🔴 LOS TRES AVISOS, DICHOS ANTES DE EMPEZAR (no después)

> ⛔ Obsoleto desde el 27/08: avisos del experimento del doble bloque, retirado por `§4.4e-UNA`.

1. **Dos puertas reparten el clic.** Toda la doctrina del ninja está construida sobre UNA. La auditoría del 12/08 mide que cuando la puerta está peor puesta el post gusta más y se pincha menos (eng/1k x4, clics de 142 a 4). **El que puede perder es `agendar`, que es el caro.**
2. **En meme cuesta alcance** (la tabla de arriba). Por eso ahí va condicionado a los 450 caracteres.
3. **LinkedIn NO nos va a desglosar los clics.** La herramienta guarda **un solo `link_url` por post**. El desglose sale de **GA4** (las dos URLs son distintas y se separan solas por página de destino, sin meter UTMs feos en el post) y de **las altas en Brevo**.

#### 📊 CÓMO SE DECIDE SI ESTO SE QUEDA
> ⛔ Obsoleto desde el 27/08: se decidió retirar el doble bloque (`§4.4e-UNA`).

**La casilla es una: clics a `/agendar/` por post, ANTES contra DESPUÉS.** Si caen más de un tercio y las altas de correo no lo compensan, el bloque 2 se retira de los pilares que más convierten y se queda solo en historia y despiece. **Se re-mide a los 10 posts con doble bloque**, y el resultado se anota aquí.

### 4.5 · La regla del UNO en el cierre (CTA)
> **⛔ ACTUALIZADO EL 2026-09-30 (Iker): *"¿desde cuándo cerramos las publicaciones con una pregunta?"*.** La opción de *"una pregunta que fuerza postura"* de abajo **ya no la usamos**: medido ese día, **1 de 80 posts de las 3 cuentas desde julio acaba en pregunta**, y es un lead magnet (`¿La quieres?`, donde la pregunta ES la oferta). **El cierre de la casa es una afirmación corta que remata** (Unai, sus 10 últimos: *"Nada de esto se hace solo."* · *"A Dirección no le vende nadie."* · *"Saber a quién llamar sigue caro."*). Fallo duro en `validar-post.py` salvo en `--pilar leadmagnet`.
🔄 Superado el 30/09 por la nota de arriba (no se cierra con pregunta) y el 05/08 por `post-workflow §4.5.0-CTA` (el "Comenta X + Y" ya no va en el texto). Exactamente UN cierre: una pregunta que fuerza postura, O un lead-magnet con la fórmula "Comenta X + Y", O un link directo en el cuerpo, O ningún CTA (un claim fuerte cierra). **Nunca apiles cierres.** (Nota: LinkedIn en 2026 NO penaliza links en el cuerpo — el folklore "ponlo en el primer comentario" está obsoleto. Un link en el cuerpo no suprime alcance; lo hemos verificado con posts >100K imp.)

### 4.6 · Matriz de elección
- Pico de leads esta semana + entregable real → LEAD MAGNET.
- Alcance amplio + reposts + idea meme-able → MEME (con motor).
- Alcance + identidad de marca + ángulo regional/industrial → MAPA.
- Celebrar a los comerciales infravalorados de una región → "LOS 10".
- **Cuando el objetivo es PIPELINE (no solo alcance):** sesga hacia "dolor de mercado concreto + pregunta que apunta a la categoría de producto" (16.6x "caja de herramientas engorda") — es la forma que mejor convierte atención en atención relevante para producto. Los posts de OFERTA DE EMPLEO son un mecanismo fiable de alcance+reposts de gama media (2.9x · 15 reposts).
- La idea no encaja en ninguna → ejecución limpia del arquetipo, sin bolt-on de mecánica.

---

## 5 · IMÁGENES Y VÍDEO → skills aparte

El detalle de imágenes y de vídeo vive ahora en **skills dedicadas**, no en este archivo (este archivo va en un campo de input de solo texto; imágenes y vídeo tienen su propio sitio):
- **`images`** — formato de salida, los 3 registros (meme dibujado / screenshot documental / foto real), paleta + tipografía + regla de la palabra naranja, variante "calcar la referencia", sistema visual del meme desde cero, infografías quemadas.
- **`video`** — el vídeo es OTRO artefacto: 3 piezas separadas (caption / texto en pantalla / spoken hook), los 6 patrones de gancho hablado B2B y el playbook estructural de 36 puntos. Las reglas de hook de texto de §2 NO aplican al vídeo.

Recordatorios rápidos que siguen viviendo aquí porque afectan a la elección del post:
- **Paleta (siempre) — Brandbook 2026, y la fuente única es `images §0a-ter`:** fondo **Mint claro `#ebfff6`** · títulos y texto **Berenjena `#431b44`** · **LA** palabra destacada **Naranja `#fe8238`** (una sola por imagen) · acentos suaves Azul bebé `#a7c5f9`. Tipografía: Bricolage Grotesque (títulos) + Switzer (cuerpo).
  > 🔴 **CORREGIDO EL 2026-08-26, y costó una ronda de diseño.** Aquí ponía la paleta ANTERIOR (`Alabastro #f9f3ef · Dark Blue #0c202e · Persian Orange #ee9363`) y de aquí la saqué para el prompt de la imagen del lead magnet de `/errores/`: salió entera con el crema y el azul marino viejos. **El alabastro ya no se usa y el oscuro dejó de ser azul marino.** Si esta línea vuelve a discrepar de `images §0a-ter`, manda `images`.
- **Registro por tipo:** meme → dibujo/calcar referencia · deseo/números → screenshot documental real · personal/founder/lead-magnet → foto real.
- **Infografías van 0-de-3** — avisa y ofrece screenshot documental o meme en su lugar.

---

## 6 · Qué está funcionando / qué se está quemando (diagnóstico vivo)

- **Solo 2-4 mecánicas fiables ahora mismo:** mapa (región underdog), meme con motor, "Los 10", y lead magnet (con sus puertas). Los formatos "bonitos sin motor" (mockup Amazon-CV 0.8x, póster vintage 0.4x, escena ilustrada estática 0.7x) caen SIEMPRE a 0.4-0.8x. Experimenta formatos nuevos con expectativa de alcance baja; no apuestes una semana a "bonitos" sin probar.
- **🔴 EL LEAD MAGNET LLEVA SEMANAS FLOPEANDO EN LAS 3 CUENTAS (2026-07-22, con datos).** Los recientes: Iker `auditoria` 0.29x, el primer jefe `mensajes` 0.57x, el tercer jefe `comité` 0.45x, Iker `biblia` 1.20x, el primer jefe `destripo` 0.21x, `arsenal` 0.64x. Los buenos (vibe 9.85x, desmonto 8.52x, llaves 4.52x) son de **mayo**, no recientes. **Mapa, "Los 10" y meme SIGUEN yendo bien.** Consecuencia práctica: al planificar, **sesga hacia mapa/meme/"Los 10"** y mete lead magnet con **expectativa baja** hasta entender por qué cae (o hasta un remix que de verdad reutilice la esencia, `global §2.2b`). No es que el formato esté muerto — es que lo que estamos metiendo dentro no engancha. Y **explorar pilares nuevos** (incluidos los de marketing para la cuenta del compañero de marketing, `aboutme §2`).
- **📊 ¿EL LEAD MAGNET LLEGA A GENTE DE FUERA DE LA RED? MEDIDO EL 2026-10-01 (Iker preguntó si el problema era solo del tercer jefe).** Comentaristas únicos de cada lead magnet sin contar al equipo, por su grado respecto al dueño del post (`GET /api/accounts/posts/{id}/comments` → `author.network_distance`; el dueño sale como 3, es la marca de SELF, y el equipo sale como 1, que confirma que la distancia es respecto a él). **Abril-mayo:** el primer jefe 143 de 303 fuera de la red (30/04) y 48 de 109 (12/05); Iker 159 de 193 (28/05) y 25 de 92 (05/05). **Desde julio:** Iker **0-2** en sus 5 (17/07, 24/07, 28/07, 11/08, 26/08) · el tercer jefe **0-2** en sus 4 · el primer jefe **15 de 45** el 12/08 (105 comentarios), 4 de 8 el 18/08 y 0 de 11 el 22/07. **No es un problema del tercer jefe: es del pilar desde julio en las tres cuentas, y el primer jefe es la única que lo ha roto una vez.** Se vuelve a medir con el próximo lead magnet de cada cuenta, con el mismo endpoint. **🔄 Desde el 21/10, para separar los comentarios NUESTROS de los DE FUERA se usa `python scripts/comentarios-de-fuera.py`** (por identidad: el autor, los 3 jefes, el compañero de marketing y la plantilla actual de Neety, nunca por grado de red, que cambia según la cuenta que mira). El grado de red sigue valiendo para lo de arriba (de fuera de la red o no), pero solo leído con la cuenta del dueño del post.
- **Posts de EVENTO / premio:** 0.2x-0.8x es NORMAL y esperado. Objetivo = autoridad, no viralidad. Avisar antes de crearlos. Imagen: fotos naturales/selfie con caras de los jefes, grupo, microfonados, detalle (vino en mano).
- **Retirar (no proponer salvo insistencia):** "El problema eres tú" / "Y nadie te lo dice" (3 flops). Listicles de herramientas IA sin mecánica ("6 IAs que uso…"). Infografías (0/3). Listicles con negrita Unicode (𝗟𝗮𝘀 𝟭𝟬…). Posts de lanzamiento de modelo Claude/IA (0.88x, 0.25x — reformular como resultado en términos de la audiencia). CV-Spotify / variantes de CV genérico (0.3x — no conectan). "Spoiler:"/"P.D." de cierre.
- **Vibe prospecting / Claude + outbound:** aún pega (9.7x, 4.95x) pero la curva decae — pausa 7-10 días entre uno y otro.

---

## 7 · Timing

- **Mejores días:** martes (mayor outlier ratio), miércoles y jueves cerca. Lunes tibio. ~~Viernes y fin de semana: evitar (feed de ocio).~~ 🔄 **El viernes no es mal día** (`post-workflow`, medido sobre 20 viernes: ahí están nuestros dos mejores posts). La hora, en `working-preferences §1h`, que es la medición más reciente y manda sobre esta sección.
- **Mejores horas — MANDA LO MEDIDO (`outliers-database §3.16`, 230 posts de las 3 cuentas):** **las 10:00** (mejor mediana y el doble de impresiones que cualquier franja; 14 de los 18 posts >4x salieron a las 10 o las 12), segunda opción **las 12:00**. 🔴 **Las 9:00 es un error** (1 de 23 pasó de 2x, rinde como las 8:00): la clave es adelantarse al pico de las 11, no madrugar. **La tarde no mata un post, pero la franja 17-19 va 0 de 12** → un lead magnet (motor = comentarios) NO se publica después de comer. *(El viejo "11-12 / 14-15 / 18-19" era folklore sin medir; queda anulado por esto.)*
  > **Criterio general:** cuando dos reglas de estas skills se contradicen, **manda SIEMPRE la basada en datos actuales de nuestras cuentas** sobre la intuición o el folklore heredado (mismo principio que `outliers-database §4` manda sobre `§3`).
- **Cadencia:** por defecto **3 posts/semana por cuenta** (≈9/semana entre las 3); máx. 1/día por cuenta (dos el mismo día se canibalizan). Mínimo absoluto: 1/semana/cuenta. Exclusividad de CATEGORÍA por día entre las 3 cuentas (peloteo / lead magnet / meme intercalados) — lógica completa en `post-workflow §8`.
- **Ventana de oro (HIPÓTESIS, sin dato propio; 30/10):** se dice que si en los primeros 60 minutos no hay 5 o más likes y 1-2 comentarios, LinkedIn deja de distribuir. **Tenemos dos casos en contra:** un meme casi sin interacción interna que se hizo viral (punto siguiente) y un post programado, sin nadie delante, que llegó a 218.529 impresiones (`post-workflow §8`). No se usa para explicar un post flojo sin mirar antes el texto.
- **Palanca de las 3 cuentas (interna, gratis):** somos 3 fundadores de la MISMA empresa → el segundo jefe, el primer jefe y el tercer jefe **se comentan y repostean entre sí** en los primeros 30 min de cada post (comentario sustancioso, no "🔥"). Es el motor de arranque más fiable que tenemos y no cuesta nada. ⚠️ **Decisivo, pero no en el 100% de los casos (2026-09-29):** en las 2 semanas de vacaciones hubo días sin que los jefes se comentaran entre sí y, aunque las historias fueron mal, un meme casi sin interacción interna se hizo súper viral. Se hace siempre que se pueda; si un día no se puede, no se da el post por perdido.
- **Comentar antes de publicar:** 30-60 min antes, la cuenta que publica comenta de verdad en 5-10 personas que comentaron su post anterior → les salta la notificación y devuelven el comentario en la ventana de oro (táctica externa validada, `outliers-database §5.2`).
- **Responder rápido:** contesta a los primeros comentarios en cuanto entran (alimenta la ventana de oro), con la voz de `brand-voice §7` (corto, agradecer si elogian; la cuenta de Iker, sin alargar vocales, `brand-voice §7.1-IKER`).

---

## 8 · Pase de validación (correr en silencio ANTES de cada entrega)
Antes de enviar cualquier borrador (post/idea/hook/imagen/guion), valida contra toda esta stack: pilar único · ley de formato del hook (bloque único ≤210, sin `\n\n`) · calidad del hook (imagen mental / herida / un pilar al máximo) · ancla de sector + claim universal · densidad de números · transición hook→cuerpo sin preámbulos · enumeración con saltos · variedad rítmica (3+ unidades, líneas cortas, cierre que respira) · cuerpo anti-IA · mecánica correcta con su motor · menciones positivas · atacar el problema no al lector · sin markdown dentro ·
> ## ⚙️ LO MECÁNICO NO SE MIRA A OJO: LO CORRE EL SCRIPT
> **🔴 CAUSA RAÍZ DEL 15/10, depurada con método:** el validador dio 69/69 a ganchos que contaban el pago, a `Neety Forward` sin categoría y a un cierre que era el desvelamiento. No faltaban reglas: **unas 50 reglas de criterio vivían como avisos FIJOS** (`chk(False, …, aviso=True)`), que salen siempre, no miran el texto y no cuentan en el marcador. Son ruido, y el ruido se ignora. Arreglo, en dos capas:
> 1. **Lo medible se mide.** El bucle abierto ya es fallo duro (`verbo de decir + que` cuenta la respuesta; `+ lo que/qué/cómo/si` la deja abierta), igual que el evento en el gancho, la última línea, `Neety Forward` sin categoría y `software`/`online`.
> 2. **Lo que no es medible se CONTESTA:** `--criterio <fichero>` con las 5 preguntas que más han fallado (`bucle`, `explicito`, `verdad`, `imagen`, `ninja`). Sin respuestas, `ENTREGABLE: NO` (salida 3).
> 3. **Y se prueba al revés:** `scripts/test-borradores-tumbados.py` comprueba que cada borrador que Iker tumba FALLA. Cada borrador tumbado nuevo se añade ahí el mismo día; si pasa en verde, hay un agujero.
>
> `python scripts/validar-post.py <fichero.txt> --pilar mapa|los10|meme|leadmagnet [--cuenta X]`
> **Obligatorio antes de cada entrega, y su resultado se pega en el chat** (`✅ Validador 18/18`). Comprueba de forma determinista: longitud y bloque único del hook · cifras · **ancla de ventas** · **verbo flojo** · jerga que estrecha · guion largo · **coma antes de "y"** · markdown · openers quemados · años de fuente · tamaño de bloques y línea individual · spam ninja (presencia, 2 líneas separadas, sin nombrar la marca, no última) · eje "callado" en mapas · menciones con @ en 5×4 · CTA con "Comenta" · palabra de CTA ya gastada · regiones usadas por esa cuenta.
> **Por qué existe:** el 2026-07-14 se entregaron tres posts saltándose reglas que YA estaban escritas (coma antes de "y", ancla de ventas, verbo punchy). Estar escrita no basta; con ~61k tokens de doctrina, lo que no está en la puerta no se mira. Lo que el script dice OK, no se discute. Lo que dice FALLA, se arregla.

> ### 🧾🧾 8-DUEÑO · TODA REGLA DURA TIENE DUEÑO, O EL TEST FALLA (auditoría del 2026-10-28) — GLOBAL *(criterio de proceso, no se mide)*
> **La causa raíz:** *(criterio de proceso, no se mide)* el sistema separaba las reglas en "mecanizables" (un check) y "de criterio" (las miras tú), y las segundas no tenían quien las exigiera: el 15/10 se pasaron a preguntas escritas solo las 5 que más fallaban, y la lista de abajo siguió como "lo miras tú". El 28/10 un gancho sin una palabra con fuerza pasó diez validaciones en verde, y la regla estaba aquí mismo, la primera de la lista. Contadas ese día: 139 reglas duras (⛔, CANÓNICO o GLOBAL) en las cuatro recetas del texto, 63 sin nada que las comprobase a la vista.
> - **Toda regla dura tiene dueño:** un check de `validar-post.py`, una clave de `--criterio` o una línea en `scripts/cobertura-reglas.txt` que diga `fuera:` (no es del texto del post: proceso, planificación, respuestas a comentarios) o `pendiente:` (falta, y se ve). **Lo comprueba `scripts/test-cobertura-reglas.py`:** falla si una regla dura no tiene dueño o si el dueño apunta a un check o una clave que no existen.
> - **Una regla nueva no está terminada hasta que tiene dueño.** Al escribirla, en el mismo commit: el check, la clave de criterio o la línea del registro, y el test en verde.
> - **Lo de abajo ya no es "lo miras tú": son preguntas de `--criterio`.** `punch` (el verbo, §2.9-ESCALERA), `ancla` (el test de la consultora), `motor` (meme, mapa, "Las 10", lead magnet, tarjeta), `remix` (meme y tarjeta: hueso, mecánica del gancho, referencia de ventas, no usada y traducción literal), además de las seis de antes. Cada una solo en los pilares donde aplica.
> - **Las preguntas de `--criterio` las contesta quien escribe el post, con los datos (recetas, BD, informe de clientes, historial), nunca el jefe que lo aprueba.** Van en la entrega como resumen de lo decidido. Al jefe solo se le pregunta lo que los datos no resuelven (un hecho que no está en ninguna fuente, una preferencia suya sin precedente).
> - **Lo que sigue sin dueño, a la vista:** los `pendiente:` del registro (hoy 5: la tendencia generacional en el gancho, el intensificador en un gancho de promesa, el castellano hablado, sonar a persona y la persona del gancho fuera de historia). **Y las respuestas a comentarios no tienen validador**: sus reglas (`brand-voice §7.1`) son `fuera:` hasta que lo tengan.

**LO QUE EL SCRIPT NO PUEDE VER — esto sí lo miras tú, uno por uno y no de memoria.** Es criterio, no sintaxis (🔄 28/10: los cuatro primeros puntos ya son preguntas de `--criterio`, `§8-DUEÑO`):
- **¿Hay MOTOR?** Meme sin motor A/B, mapa sin dato shock verificado, lead magnet sin mecanismo (live/urgencia) → no publicar.
- **El TEST DEL ANCLA de verdad (§2.3).** El script solo ve que aparezca una palabra de ventas. Tú tienes que leerlo imaginando que lo sube una consultora: **¿cuela? → está mal.** La palabra puede estar y el post seguir siendo huérfano.
- **El VERBO, de verdad (§2.9).** El script solo caza la lista negra. Tú subes la escalera: ¿este verbo frena el scroll o solo describe? criticar → **desmontar** → destrozar.
- **¿El DATO es cierto?** Verificado contra fuente real, con su año en la entrega interna. El script no sabe si mientes.
- **¿El ÁNGULO está quemado?** Contra `§6` y el historial.
- **¿El remix robó el HUESO o la piel?** (`outliers-database §3.9c`.)
- **⭐ EN UN REMIX DE REFERENCIA: ¿el GANCHO y el CUERPO calcan al original, o solo la foto?** El error es calcar la imagen con lupa y luego escribir un texto propio. El gancho original es parte del motor. Escribe en una frase la mecánica del gancho de la referencia y comprueba que la tuya es la MISMA (`post-workflow §4.4` Pasos 2 y 3). **El script da 17/17 igual: esto no lo ve.**
- **¿Repite expresiones** de posts anteriores? (`working-preferences §4`.)

**Checks de criterio, uno por uno:**
1. **⭐ VERBO PUNCHY CON TECHO (§2.9) — en el hook y en los remates del cuerpo.** Subraya el verbo principal del gancho y pregúntate: **¿este verbo frena el scroll o solo describe?** Si describe, sube un peldaño. La escalera de referencia: `criticar` (flojo, describe) → **`desmontar`** (punto dulce) → `destrozar` (se pasa, pierde la esencia). Validados: desmontar, reventar, enterrar, quemar, tirar, matar, tumbar, robar. **Delatores de verbo flojo: se cae, hay, es, tiene, pasa, ocurre, se pierde, no funciona.** Medido: "desmonto perfiles" 8.52x vs "destripo perfiles" 0.21x — mismo concepto, un peldaño de más.
2. **⭐ TEST DEL ANCLA (§2.3): "¿esto solo puede publicarlo una cuenta de VENTAS?"** Léelo imaginando que lo sube una consultora, una agencia o una constructora. **Si cuela, está mal y se reescribe.** No basta con que el tema sea traducible: el vocabulario tiene que ser del oficio (vender, cerrar, cliente, comercial, venta, precio, cuota, facturar). Ojo con el sobrecorrección: "B2B", "outbound" o "pipeline" NO van en el hook (estrechan alcance).
3. **⭐ FORMATEADO (§3.2-§3.3):** bloques de prosa de 2 o 3 líneas, **NUNCA de 4-5** · después de CADA bloque, una **línea individual** · nunca un bloque de 2 pegado a uno de 3 · máximo dos 3-bloques en todo el post · el cierre respira en líneas cortas.
4. **Spam ninja (§4.4b):** ¿está? ¿≤2 líneas CORTAS (mide el ancho, no los puntos)? ¿NO nombra a Neety? ¿gira el concepto del hook? ¿verbo punchy sin pasarse? ¿colocado donde toca y NUNCA de última línea? ¿lead magnet → sin spam ninja?
5. **Fechas de fuente:** ¿el cuerpo cita el NOMBRE de la fuente y NINGÚN año? (`(IAEST)` sí, `(IAEST 2024)` no, "vendieron X **en 2025**" tampoco). Los años van en la entrega interna, fuera del post.
6. **Ángulos quemados:** ¿el cuerpo/cierre repite el eje "callado / en silencio / no lo cuentan / nadie los conoce"? En MAPAS está **prohibido** (`post-workflow §4.2` Paso 3) — rota a otro eje de mérito. (En "Los 10" ese eje sí es el suyo.)
7. **Frase-rabia:** en mapas, ¿el hook lleva el beat "y poco más" **reformulado** (nunca literal, nunca ausente)?
8b. **⭐ EL TEXTO DE LA IMAGEN PASA LOS MISMOS FILTROS QUE EL CUERPO (`images §0h-FILTROS`).** Familias de riesgo, anglicismos, puntuación, concordancia con cómo el post llama a las cosas, y el tachón de `§2.2c`. **Se falla por calcar el literal de la referencia:** es el suelo, no la entrega.
8. **Puntuación delatora (`brand-voice §3`):** busca `—` y busca `, y` / `, e` en TODO lo que entregas (post, spam ninja, CSV, descripciones). Cero guiones largos, cero comas antes de "y". Es un ctrl+F, no una impresión.
Sigue:  imagen/vídeo según sus skills (`images` / `video`: registros + paleta/tipografía; vídeo = 3 piezas + 6 spoken hooks) · RECENT_DIAGNOSIS (región underdog, filtro de meme, fatiga de lead magnet) · ¿el borrador repite un patrón que ya flopeó en la cuenta? Ver `working-preferences` §2 para las dos salidas (fix silencioso vs aviso de riesgo) y la trampa de la edición parcial.

---

## 🚫🚫 9 · CAPADO Y MODERACIÓN — CANÓNICO Y GLOBAL (2026-08-26)

> **Por qué esto vive aquí y no en el runbook del lead magnet, que es donde estaba.** el equipo: *"ya nos han baneado varias veces publicaciones de lead magnets, el otro día un meme y hoy un pilar historia. O sea, que esto es general"*. **Tres pilares distintos en tres semanas.** Es el caso de libro de `working-preferences §0c-BIS`: escrito dentro de un runbook, garantizaba que se rompiera en los otros cinco. El detalle operativo sigue en `post-workflow §4.5.0-*`; **lo que manda está aquí.**

### 🔴🔴 9.0 · CORRECCIÓN DEL 26/08, LA MISMA TARDE: EL UMBRAL DE 10 MINUTOS ERA FALSO Y NOS COSTÓ DOS POSTS

> **Lo que pasó, y hay que leerlo entero antes que nada de lo de abajo.** Se publicó la historia del primer jefe, a los 10 minutos no aparecía en el feed, se dio por bloqueada y **se borró**. Se resubió cambiando `teléfono` → `número`, otra vez sin aparecer a los 10 minutos, **y se borró otra vez**. La tercera se subió y **por una vez NO se borró**: **a los 20 minutos apareció en el feed de varias cuentas y a los 27 llevaba 136 impresiones subiendo solas.**

**⛔ EL SESGO QUE NOS COMIMOS ENTEROS, y es el error de método más caro del día: matamos a las dos primeras ANTES del minuto 20, que es justo cuando la tercera despertó.** Nunca les dimos la oportunidad de desbloquearse. Y luego íbamos a concluir que las salvó el cambio de palabra. **Si borras siempre antes del tiempo de recuperación, cualquier cosa que cambies después parecerá la causa.**

**LA REGLA NUEVA, y sustituye al umbral de 10 minutos:**

| momento | qué significa |
|---|---|
| **no aparece en el primer minuto** | ⚠️ **anómalo, pero NO es veredicto.** La línea base de Iker es que aparece en el minuto 1 |
| **no aparece a los 10 min** | 🟠 sospecha, se mira la banda del Explorer. **No se borra** |
| **no aparece a los 30 min** | 🔴 **ahí sí. Se borra o se deja según convenga, pero ya no se espera más** |

**⛔ NO SE BORRA NADA ANTES DE LOS 30 MINUTOS.** 🔄 **Desde el 05/11, 50 MINUTOS** (`§9.0d`): un post de texto con foto tardó ~45 en salir de la revisión, y el umbral va por encima del retraso más largo observado, con margen (la regla de justo debajo). El criterio de los 30 de abajo queda como historia.

**🔴 EL NÚMERO ES 30 Y NO 20, Y NO ES POR PRUDENCIA: es que nuestro único caso de recuperación tardó 20.** Un corte en 20 borraría justo el siguiente que tarde 22. **El umbral va por encima del retraso más largo observado, con margen**, y sube si algún día uno se recupera más tarde.

**⚠️ Y EL NÚMERO ES 30 Y NO 60 PORQUE ESPERAR CUESTA (2026-08-26):** *"hoy la primera versión se subió a las once y pico, que aún es buena hora, y nos la han aceptado casi a la una de la tarde, y aún me tocaba subir una o dos más"*. **Yo había escrito que el coste de esperar era cero y es falso**: se come la franja buena (10:00 rinde 0,80x contra 0,43x de las 14:00) y empuja al resto de publicaciones del día. **La regla tiene que caber dentro de una mañana de trabajo.**

**⛔ Y MIENTRAS ESTÁ EN EL LIMBO, NO SE ESPERA DE BRAZOS CRUZADOS: se publican las OTRAS cuentas.** Son independientes y su franja también se agota. Lo que no se hace es resubir en la misma cuenta.

**Y borrar y resubir tres veces en una hora es en sí mismo un patrón sospechoso** *(hipótesis mía, sin medir)*.

**⭐ Y por fin hay un dato para la cola de revisión de Iker** (`post-workflow §4.5.0-REVISION`), que llevaba desde el 18/08 en n=0 **precisamente porque siempre borrábamos antes de comprobarla**: **26/08, aparece a los ~20 min y reparte con normalidad.** No era un bloqueo, era un retraso.

### ✅✅ 9.0d · QUINTO CASO (05/11): UN POST DE TEXTO CON FOTO EN REVISIÓN ~45 MINUTOS, Y EL UMBRAL SUBE A 50

**El caso:** mapa de España de Iker (texto con foto, 2.656 caracteres publicados, 26 menciones, enlace a `/solicitar-demo`), publicado a las 12:34.

| minuto | impresiones | feed |
|---|---|---|
| 28 | 77 | no aparece en relevantes de su cuenta |
| ~47 | ~200 | 2 likes de cuentas ajenas; poco después, **aparece en relevantes desde la cuenta del primer jefe** |
| 55 | 258 (BD) | banda típica de su cuenta a 52 min: 213-360, mediana 270 |
| 91 | 1.082 (BD) | **por encima del p75 de su banda** (~750 a esa edad) |

- **No era un capado, era una revisión**, y la pendiente lo dijo antes que el feed: de 2,75 a ~6,5 impresiones por minuto entre los minutos 28 y 47 (`post-workflow §4.5.0-CAPADO-RAPIDO`: un capado frena, este aceleró).
- **Con el umbral de 30 se habría borrado** un post que a los 90 minutos iba por encima de lo normal de su cuenta.
- **Qué lo dispara, sin saberlo (hipótesis, n=1):** es el post más largo de la cuenta en un mes, con 26 menciones y el primer mapa a la demo. Ninguna palabra de las familias de riesgo (`brand-voice §2c`); `Lotería` sale en posts que repartieron bien.
- **Regla operativa:** no se borra antes de los 50 minutos; entre medias se mira la pendiente (dos lecturas separadas 10-15 minutos) y el feed desde OTRA cuenta. Las otras cuentas siguen publicando mientras tanto (`§9.0`).

### ✅✅ 9.0c · TERCER Y CUARTO CASO (30/09): DOS POSTS DADOS POR CAPADOS APARECIERON A LOS 15 Y 27 MINUTOS

Historia de Iker, resubidas 3ª y 4ª (`Nos entraron en casa…`, una con `gran anuncio` y otra con `gran estreno`): a los pocos minutos no salían en "Primero los más relevantes" y se dieron por capadas. **Aparecieron las dos, a los ~27 y ~15 minutos.** Mientras tanto se había borrado la 2ª **a los 7 minutos**, así que de ella no sabemos nada, y se había sacado la conclusión de que `robo` estaba vetado. **Cuatro casos ya: 20, 18, 27 y 15 minutos.** La sensación de *"en el primer minuto ya sé si está bloqueado"* no se sostiene con estos datos: **el minuto 30 es el umbral, también cuando se resube.** (🔄 Superado el 05/11 por `§9.0d`: el umbral sube a 50 minutos.)

### ✅✅ 9.0b · SEGUNDO CASO DE LA COLA DE REVISIÓN (27/08) — Y APARECE UN PATRÓN: **EL PRIMER UTM DE CADA CUENTA**

**El caso, cronometrado por Iker en directo:** meme de la ficha, cuenta de **Iker**, 27/08.

| minuto | impresiones | feed |
|---|---|---|
| 9 | **14** | no aparece |
| **18** | **35** | ⭐ **aparece en "Primero los más relevantes"** desde otra cuenta |
| 19 | **45** | reparte solo, +10 en un minuto |

**Con esto la cola de revisión pasa de n=1 a n=2, y los dos casos se parecen demasiado:**

| caso | cuenta | qué estrenaba | apareció | estado |
|---|---|---|---|---|
| 26/08 · historia | El primer jefe | **1er UTM de la casa** | ~20 min | 5.400 imp |
| 27/08 · meme | Iker | **1er UTM de SU cuenta** | **~18 min** | repartiendo |

**⭐ LA HIPÓTESIS, y la formula el equipo:** *"un día más comprobamos que los UTM no bloquean, pero puede que, si es la primera vez que se hace en una cuenta, el ingrediente ponga en revisión"*. **El UTM no capa; parece pedir una revisión de ~20 minutos la primera vez que ese enlace aparece en una cuenta.**

**⛔ Y EL AGUJERO DE MÉTODO, dicho entero porque invalida media conclusión: NO TENEMOS GRUPO DE CONTROL.** Antes del 26/08 **borrábamos siempre antes del minuto 20**, así que **no sabemos si un post SIN UTM también tarda 18-20 minutos**. La correlación es real y son 2 de 2, pero **no hay un solo caso medido de post sin UTM esperando hasta el minuto 30**. Es exactamente el sesgo que `§9.0` documenta al revés: *"si borras siempre antes del tiempo de recuperación, cualquier cosa que cambies después parecerá la causa"*.
- **Cómo se cierra:** el próximo post **sin** enlace (un lead magnet, por ejemplo) se cronometra igual. Si también tarda 18-20, el UTM no pinta nada y lo que hay es una cola de revisión normal.

**🔮 CONSECUENCIA OPERATIVA, y es lo único que hay que recordar hoy:** **al tercer jefe y la compañera de clientes les queda su primer UTM**. Cuando toque, **se avisa ANTES de subir** de que puede quedarse ~20 minutos en el limbo, para que nadie lo borre. Es el error que ya nos costó dos posts.

### 🔕 9.1b · UN POST CAPADO SÍ SALE EN "RECIENTES" Y SÍ MANDA NOTIFICACIÓN (2026-08-27)

**Iker, y cierra el diagnóstico del feed:** *"si una publicación está bloqueada, nunca aparece en el feed de más relevantes, pero sí que aparece en el feed de recientes y sí que te llega notificación. Pero a eso no hay que hacerle caso"*.

**`§9.1` ya decía que "Reciente" no vale. Faltaba la NOTIFICACIÓN**, que es el falso positivo más fácil de creerse porque llega sola al móvil y parece la confirmación de que todo va bien.

| señal | ¿sirve? |
|---|---|
| **"Primero los más relevantes"** desde otra cuenta | ✅ **la única que vale** |
| "Reciente" | ⛔ ahí sale hasta un post capado |
| **la notificación en el móvil** | ⛔ **llega igual con el post capado** |
| el contador de impresiones antes del minuto 10 | ⛔ ruido |

### 9.1 · El FEED es el primer diagnóstico, pero NO es el veredicto

**Iker, y es su instrumento y su línea base:** *"en el primer minuto SIEMPRE las publicaciones me salen en el feed. No puede ser que en 15 no me haya salido. Esto no está en revisión, esto está bloqueado desde el minuto uno, y el bloqueo se nota muy rápido"*.

| señal | lectura |
|---|---|
| aparece en Principal desde otra cuenta **en el primer minuto** | ✅ normal, es la línea base |
| **no aparece a los 10 minutos** | ⚠️ **aviso.** 🔴 **CORREGIDO EL 26/08: esto NO es un veredicto de bloqueo.** Un post sano tardó 20 minutos y luego repartió |

- **Solo cuenta "Primero los más relevantes".** En "Reciente" sale hasta un post capado.
- **Este diagnóstico va POR DELANTE del de impresiones**, porque no hay que esperar a que se acumulen. El semáforo de impresiones y la banda del Explorer se quedan como confirmación, no como primer paso.
- ⚠️ **Y matiza el aviso viejo de "no leas el semáforo a los 7 minutos"** (`post-workflow §4.5.0-CAPADO-RAPIDO`): eso vale para las IMPRESIONES, que a los 7 minutos no dicen nada. **El FEED sí dice, y dice enseguida.** **Salvo con VÍDEO (`§9.1b`).**

### 🎬 9.1b · CON VÍDEO, LA REVISIÓN DURA 30-45 MINUTOS Y NO ES UN CAPADO (2026-10-15)

**La línea base del "minuto uno" es de los posts de texto e imagen. Un post con vídeo pasa una revisión mucho más larga, LinkedIn no avisa, y mientras dura se ve EXACTAMENTE igual que un capado:** no sale en relevantes y las impresiones se quedan en ~20.

| caso | qué pasó |
|---|---|
| historia + vídeo, el primer jefe **08/10** | 1ª versión: +40 min sin salir (~20 imp), borrada. 2ª versión: **en relevantes a los 28 min** |
| historia + vídeo (entrevista de Telmo), el primer jefe **15/10** | 19 imp a los 16 min, sin salir. **A los ~30 min sale en relevantes** desde otra cuenta, pasa de 30 a 52 imp en 2 minutos y entran 2 likes de cuentas ajenas. **No estaba capado: estaba en revisión.** Iker esperó y menos mal: yo le había preparado la resubida para no esperar |
| 🆕 **mapa de texto con foto (SIN vídeo)**, Iker **05/11** | 77 imp a los 28 min y fuera de relevantes en su cuenta. A los 47 min ~200 (de 2,75 a ~6,5 imp/min) con 2 likes ajenos, y luego en relevantes desde otra cuenta. **Primera revisión medida fuera del vídeo**, con la misma duración. n=1: hasta tener más casos, en un post largo o con muchas menciones tampoco se resube antes de los 45 min si la pendiente no ha frenado |

**LA REGLA:**
- **Con vídeo, no se diagnostica capado ni se resube antes de los 45 minutos.** Entre 0 y 45, ~20 impresiones sin salir en relevantes es lo normal.
- **La señal de que ha salido de revisión, por orden:** aparece en "Primero los más relevantes" desde otra cuenta → saltan las impresiones (30 → 52 en 2 min el 15/10) → likes de gente que no es nuestra.
- **Se resube solo si a los 45-60 minutos sigue sin salir**, y con un solo cambio en el texto, como siempre (`§9.3b`).
- **Resubir un vídeo antes de tiempo sale caro:** la resubida vuelve a pasar la misma revisión (el 08/10 tardó 28 min), así que se pierde lo esperado y se vuelve a empezar.
- **Lo que deja probado el 15/10:** `IA` (en el gancho y dos veces en el cuerpo), con el enlace del webinar y vídeo, **NO capa**. Sale de toda sospecha a 15/10/2026 (caduca como todo, `§9.2`).
- **Y lo que pone en duda:** el capado de `automatizar` del 08/10 (`§9.3d`) se apoyaba en "+40 min sin salir", que con vídeo puede ser solo la revisión.
- **Mecanizado:** `validar-video.py` lo imprime al final de cada entrega de vídeo, para tenerlo delante al publicar.

### 9.2 · ⛔ EL CORPUS CADUCA: un post de hace meses NO prueba que una palabra pase el filtro HOY

**Este es el error que cometí el 26/08 y es el más caro de todos, porque parece rigor.** Defendí `teléfono` con 12 posts nuestros que la llevan, dos de ellos con 168.926 y 192.303 impresiones. El equipo: *"hace meses es correcto que los lead magnets podían llevar `comenta` y nunca nos bloqueaba, pero LinkedIn se está poniendo muy restrictivo. Esa hipótesis no es válida, porque una publicación de hace meses está demostrado que se subió cuando LinkedIn era menos restrictivo"*.

**Y tiene la prueba de nuestro propio lado:** `comenta "X"` funcionó durante meses y **dejó de funcionar el 5 de agosto** (`post-workflow §4.5.0-CTA`). La palabra no cambió; cambió el filtro.

**LA REGLA, y parte la consulta al corpus en dos preguntas distintas:**

| pregunta | ¿vale el histórico? |
|---|---|
| **¿esta palabra RINDE?** (¿frena el scroll, gusta, convierte?) | ✅ **SÍ.** El rendimiento no caduca: un gancho que funcionó sigue enseñando cómo se escribe |
| **¿esta palabra PASA EL FILTRO?** | ⛔ **NO.** Solo cuenta el precedente **RECIENTE**, de las últimas 2-3 semanas, y a poder ser de una cuenta nuestra |

**Corolario operativo:** al defender una palabra contra la sospecha de capado, **la fecha del precedente va SIEMPRE delante del número**. *"168.926 impresiones"* sin fecha es un argumento inválido; *"9.187 impresiones ayer"* sí es un argumento.

### 9.2b · LO QUE EL 26/08 DEJA PROBADO Y LO QUE NO

| conclusión | estado |
|---|---|
| **Los UTM en el enlace NO bloquean** | ✅ **PROBADO.** La versión que repartió llevaba los cuatro parámetros puestos. Era el único elemento sin precedente en 267 posts y queda descartado |
| **Existe un retraso de ~20 min que no es un bloqueo** | ✅ **PROBADO**, y es el primer dato de la cola de revisión |
| **`teléfono` y `número` bloquean** | ⛔ **NO PROBADO, y no entran en ninguna lista negra.** Las dos versiones que las llevaban **se borraron antes del minuto 20**, así que el experimento no puede decir nada. Y en contra hay un precedente de **25 horas antes**: la historia del tercer jefe del 25/08 lleva `teléfono` **en el gancho** e hizo 9.187 impresiones, el mayor alcance del pilar |

**⚠️ Esto no invalida la teoría de las FRASES de riesgo de Iker** (`§9.3`): sigue habiendo dos capados reales y documentados, con sus fechas y sus números. Lo que dice es que **lo de hoy no fue uno de ellos**, y que meter `teléfono` en la lista negra por este caso habría sido un falso positivo caro: nos costaba el gancho de *"quemando el teléfono"* (49.426) y los cuerpos de 168.926 y 192.303.

### 9.3 · Qué dispara el capado, según nuestros propios casos

**Tres capados documentados y los tres caen en dos familias:**

| caso | qué llevaba | familia |
|---|---|---|
| lead magnets, agosto (3 subidas) | `Comenta "X"` en el TEXTO | **forzar el algoritmo** |
| lead magnet 18/08 | `conecta conmigo` | **forzar el algoritmo** |
| meme 19/08 (133 imp) | `La transcribo` en primera persona | **datos de terceros** |

| historia 30/09 (44 imp a los 30 min) | `Nos entraron a robar…` en el GANCHO, afirmando un delito sufrido (y 10 etiquetas en la foto, variable nueva) | **delito, sin confirmar**: resubida con `Nos saltó la alarma de robo` pendiente (historial 30/09) |

**Iker, y es la lectura que hay que retener:** *"siempre se nos prohíbe cuando forzamos para explotar el algoritmo con cosas como `comenta` o `conecta conmigo`, o cuando el algoritmo saca indicios de que lo que hemos subido puede poner en peligro los datos o la privacidad de los usuarios"*.

**Y el contexto que lo agrava: LinkedIn es cada vez más restrictivo**, y ha añadido un **botón para reportar publicaciones** a mano. Lo que pasaba hace tres meses no es la vara de hoy, y la vara se sigue moviendo.

### ⛔ 9.3b · `LinkedIn` ESCRITO EN EL POST CAPA LA PUBLICACIÓN (2026-09-29) — CONFIRMADO CON UNA RESUBIDA DE UN SOLO CAMBIO

**El caso, cronometrado:**

| versión | `LinkedIn` | `teléfono` | resultado |
|---|---|---|---|
| meme del globo, Iker, publicado **13:17** | **sí**, en el gancho (`Solo voy a mirar LinkedIn un minuto…`) y en el ninja (`Un minuto en LinkedIn nunca…`) | sí, en el cierre | min 16 → 15 imp · min 18 → 23 · min 33 → 45 · **nunca salió en "Primero los más relevantes"** · borrado |
| **resubida, 13:59**, único cambio `LinkedIn` → `el móvil` | **no** | **sí, intacto** | ✅ **en "Primero los más relevantes" desde la cuenta del compañero de marketing en menos de 1 minuto** · a los pocos minutos: **66 imp** (la capada tenía 41 a los 33 min), 2 clics, 3 reposts, 3 guardados, 9 envíos |

- **⚠️ Al comparar, fíate de las IMPRESIONES y del feed, no de la interacción** (29/09): en la resubida los reposts, guardados y envíos los empujó el equipo desde las cuentas de los jefes, y en la capada no. Las impresiones y la aparición en el feed no las mueve eso.
- **Segundo caso con la misma palabra:** un meme del compañero de marketing (domingo 27/09) con `el algoritmo de LinkedIn` en el gancho también fue raro en impresiones. Iker sospechaba de `algoritmo`; **con el caso de hoy, la sospechosa es `LinkedIn`**. ⚠️ Ese tenía más variables encima (domingo, sin interacción de los jefes, público frío), así que va como indicio, no como prueba.
- **✅ `algoritmo` ABSUELTA el mismo día (29/09).** Resubida de su meme del domingo con un solo cambio en el gancho: `el algoritmo de LinkedIn me ama` → `el algoritmo me ama`, y `algoritmo` 3 veces en el texto. **Apareció en "Primero los más relevantes" desde la cuenta del segundo jefe al minuto 3**, con 5 impresiones y una reacción de un usuario ajeno; la versión del domingo llevaba 2 días en 78 impresiones y 0 interacciones. **Segundo caso de `LinkedIn`**, así que ya no es un indicio. **Y la imagen dice `LinkedIn:` en grande y no capó**: otra prueba de que el filtro lee el TEXTO, no la foto (`§9.4`). El compañero de marketing, al cerrarlo: *"en el futuro ponme avisos de cuidado, a lo mejor LinkedIn ha cambiado las reglas"*: palabras que llevan meses funcionando pueden caer de un día para otro (`§9.2`).
- **Control del mismo día:** el mapa del tercer jefe (29/09, 11:30, sin la palabra) salió en el feed y repartió (445 impresiones a las ~2 horas).
- **Y de paso queda probada `teléfono`:** estaba en la versión capada y en la que salió. **No capa** (29/09). Se suma a la historia del primer jefe del 11/09 (5.788 imp).
- **⚠️ Lo que no sabemos, dicho:** si capa `LinkedIn` en cualquier sitio o solo en el gancho. La versión capada la llevaba en los dos. Hasta que alguien lo pruebe, **fuera de todo el texto** (en la URL da igual: el `utm_source=linkedin` lo lleva todo post que ha repartido).
- **Nuestro precedente en contra es viejo:** el primer jefe 25/08 con `Medio LinkedIn` en el gancho hizo 23.164. De hace 35 días, así que según `§9.2` no vale para el filtro de hoy.
- **La salida PROBADA es el objeto físico: `el móvil`.** `el feed`, `esta red` y `aquí` NO están probados y, por la hipótesis 1 de abajo, pueden caer igual: siguen hablando de la plataforma.
- **`móvil` y `teléfono` no capan a 29/09/2026** (las dos iban en la versión que salió). Caducan como todo (`§9.2`): si otro post con ellas cae, se vuelve a mirar.

**POR QUÉ, en hipótesis (mías, sin medir, `working-preferences §0c`). Las tres llevan a la misma práctica, no nombrar la plataforma ni hablar de cómo funciona por dentro:**
1. **Hablar de la plataforma se lee como intentar trucarla.** Es la familia de los capados que ya teníamos (`Comenta "X"`, `conecta conmigo`): los posts de "el algoritmo de LinkedIn" son la firma de los pods y de los vendedores de alcance. El del compañero de marketing encaja de lleno. **La que más peso tiene.**
2. **Marca de la plataforma + enlace externo suena a suplantación** (el patrón de phishing "LinkedIn te ha enviado…"). Nuestro post tenía las dos cosas.
3. **El post dejaba mal a la plataforma** (media hora perdida en ella). La más débil: el del compañero de marketing no iba en ese tono.

**LO QUE NO SE PROPONE, POR NIVELES (para no acabar con una lista negra por superstición, `brand-voice §2c`):**

| nivel | palabras | cómo se trata |
|---|---|---|
| ⛔ confirmado | `LinkedIn` y variantes (`Linkedin`, `Linked In`, `linkedín`, `#linkedin`, `LI`) | fuera de todo el texto · fallo duro |
| 🟡 **probada el 29/09, con aviso de cuidado** (el compañero de marketing lo pidió) | `algoritmo` | se puede usar, gancho incluido · aviso en el validador para vigilar el feed |
| 🟡 hipótesis sin dato | marcas de la plataforma (`Sales Navigator`, `InMail`, `Premium`) y jerga de trucar el alcance (`hackear el alcance`, `el algoritmo premia`) | no se proponen si hay otra forma de decirlo · no es veto |
| ✅ probadas el 29/09 | `móvil`, `teléfono` | libres |
- **Mecanizado:** fallo duro en `validar-post.py` (`Sin "LinkedIn" en el texto`), fuera de las URLs y salvo `--historico`.

### 🟠 9.3d · `automatizar` CAPÓ UN POST (08/10, el primer jefe): CAPADO PROBABLE, n=1

Historia con vídeo del resumen de Neety Forward, primer post de la casa con el enlace del webinar (`luma.com/7hhyx07z` con UTM). **1ª versión** con `automatizar` en gancho, tesis y ninja: **más de 40 minutos sin aparecer en relevantes** (~20 impresiones), borrada. **2ª versión, un solo cambio** (`automatizar` → `lanzar más mensajes`), mismo vídeo y mismo enlace: **en relevantes a los 28 min.**
- **Es el molde de `§9.3b` (`LinkedIn`): pasó el umbral de 30 min y la resubida con UNA variable salió.** el equipo: *"creo que era automatizar, tiene sentido"*. La charla del evento iba justo de no automatizar las ventas con IA.
- **🟠 EN DUDA DESDE EL 15/10 (`§9.1b`):** con vídeo, la revisión dura 30-45 minutos y se ve igual que un capado. La 1ª versión se borró a los 40 minutos y la resubida también tardó 28, así que puede que `automatizar` no capara y fuera solo la revisión. Se sigue evitando porque no cuesta nada, pero **un segundo caso solo cuenta si es un post sin vídeo, o con vídeo y más de 60 minutos sin salir.**
- **Por qué no es veto todavía (`§9.5`):** n=1, y 19 posts nuestros anteriores la llevan sin capado (dos en el gancho, 2.895 y 1.144 imp). Puede pesar el contexto: palabra + enlace nuevo + vídeo, o la vara que se mueve (`§9.2`).
- **Hasta un segundo caso: se evita.** El recambio probado es `lanzar más mensajes`; cuesta nada y no pierde el sentido.
- *Hipótesis mía, sin medir:* la psicología es el envío masivo automatizado, que es lo que la plataforma persigue en las herramientas de automatización. `mensajes a miles` va en la misma línea y salió, así que lo que dispara parece la palabra, no la idea.
- **Mecanizado:** aviso en `validar-post.py` (`Sin "automatizar"`). Con un segundo caso pasa a fallo duro.

### 🗺️🗺️ 9.6 · EL MAPA DE CAPADOS POR PSICOLOGÍA: CADA CASO, POR QUÉ, Y SUS VECINAS (2026-10-08) — CANÓNICO

> **El equipo:** *"mejora tu validador de bloqueos analizando bien la psicología en detalle de por qué crees que en cada caso nos han bloqueado, y para nunca sugerirme palabras del estilo"*. El fallo que lo motiva: para sustituir `automatizar` propuse `mandar mensajes a miles` y `disparar`, que eran primas de la misma familia o de otra con riesgo.

**La lectura de fondo es de Iker (`§9.3`):** nos capan cuando **forzamos el reparto** o cuando el texto da **indicios de riesgo para las personas**. Todo lo de abajo cuelga de esas dos ramas.

| # | caso real | qué llevaba | la psicología (cómo lo lee la plataforma) | familia |
|---|---|---|---|---|
| 1 | lead magnets 06 y 07/08 (67 y 19 imp) | `Comenta "X"` + `Hoy regalo los 5…` | pedir una acción a cambio de algo gratis = manipular el reparto | **cebo de interacción** + **sorteo o chollo** |
| 2 | lead magnet 18/08 | `conecta conmigo` | pedir conexión a cambio = engordar la red artificialmente | **cebo de interacción** |
| 3 | meme 19/08 (133 imp) | `La transcribo` | reclamar en primera persona la conversación de un tercero | **datos de terceros** |
| 4 | meme 29/09 (45 imp, y el compañero de marketing 27/09: `el algoritmo de LinkedIn`) | `LinkedIn` en gancho y ninja | hablar de la plataforma que reparte = truco para el algoritmo | **nombrar la plataforma** |
| 5 | historia 30/09 (44 imp) | `Nos entraron a robar` | afirmar un delito sufrido | **delito o suceso** |
| 6 | historia+vídeo 08/10 (+40 min sin salir) | `automatizar` | herramientas que escriben solas y en masa, lo que la plataforma persigue | **automatización y envío masivo** |

**LAS VECINAS (misma psicología, sin caso propio). No se proponen nunca como recambio:**
- **Cebo de interacción:** etiqueta a, menciona a, comparte si, dale like, guarda esto, sígueme, te lo mando por privado, escríbeme por privado, deja tu comentario, link en comentarios.
- **Nombrar la plataforma:** el feed, esta red, redes sociales, hackear, viralizar, engagement, alcance orgánico. ⚠️ **`el feed` y `esta red` estaban apuntados como recambios de `LinkedIn` (`brand-voice §2c`) y son de la misma familia.** El único recambio probado es `el móvil`.
- **Automatización y envío masivo:** automático, piloto automático, bots, en masa, masivo, scrapear, extraer contactos, invitaciones a miles. *(`mensajes a miles` salió en la resubida del 08/10, así que lo que dispara parece la palabra, no la idea; aun así no se fuerza.)*
- **Datos de terceros:** espiar, saco su email o su móvil, datos personales, base de datos de personas.
- **Delito, violencia o suceso:** fraude, ilegal, armas, disparar, pistola, bomba, amenaza, policía. *(`disparar`: dos posts nuestros con él repartieron; es vecina por psicología, no por caso.)*
- **Sorteo o chollo:** regalo, regalamos, sorteo, chollo, solo hoy. **Medido sobre nuestros 170 posts desde abril:** de los 7 con esta familia, los 2 que no repartieron (67 y 18 imp) son justo los dos que abren con `Hoy regalo…`. Iban con `Comenta "X"` y está confundido, pero `regalo` en primera persona deja de ser hipótesis débil. **`gratis` NO entra**: lo exige el ninja del webinar y tiene 15 posts sin capado.

**CÓMO SE USA:**
1. **Al proponer un recambio de una palabra capada, se sale de su FAMILIA**, no se busca un sinónimo dentro de ella: `automatizar` → `lanzar más mensajes` (acción neutra), no `mandar en masa`. Y el recambio tampoco puede caer en otra familia (`disparar`).
2. **En el gancho y junto a un enlace o un formato nuevo no se juega:** ni vecinas. En el cuerpo, una como mucho y si es el núcleo de la escena (`brand-voice §2c`).
3. **Una vecina no es un veto.** Es aviso: muchas reparten en nuestro histórico. Pasa a capada solo con un caso propio (`§9.5`: dos casos para vetar).
4. **Un caso nuevo entra en la tabla el mismo día**, con su psicología, y sus vecinas al validador.

**Mecanizado:** `riesgo_capado()` en `validar-post.py` (aviso `Sin palabras VECINAS de un capado, por psicología`), que dice la familia, el caso del que sale y si cae en el gancho. Las palabras con caso propio siguen con su check (`LinkedIn` fallo duro, `automatizar` aviso, `transcribo`, `Comenta`, `conecta`, `robar`). Probado contra los 170 posts: no salta con `disparate`, `especial`, `España` ni `el feedback`.

### ⛔ 9.3c · RESUBIR EL MISMO TEXTO VARIAS VECES EN UNA HORA NO DIAGNOSTICA NADA (30/09, historia de Iker)

Cuatro versiones de la misma historia en ~1 h, cada una con UNA palabra distinta en el gancho, y **ninguna salió en el feed**. A partir de la 2ª ya no se estaba probando una palabra: se estaba subiendo **el mismo texto otra vez** desde una cuenta que acababa de borrar (y en un momento con **dos casi iguales vivas a la vez**, que el buscador de LinkedIn devolvía juntas). *Hipótesis, sin medir: duplicado + enfriamiento de la cuenta.* El barrido de las palabras sospechosas (`alarma`, `software`, `estreno`, `primicia`) en posts de la última semana las encontró todas en posts que reparten.
- **Regla práctica:** tras el 1er capado, **como mucho UNA resubida ese día** y con el sospechoso cambiado. Si cae, se para: **ese día la cuenta publica OTRO texto** o nada, y la historia vuelve al día siguiente a primera hora.
- **Y lo que se aprende de paso:** un post capado **sí aparece en el buscador de LinkedIn por palabras**. El buscador no es el feed, y no sirve para saber si está capado.
- ⛔ **Los capados de la casa nunca han sido anglicismos:** han sido `Comenta "X"`, `conecta conmigo`, `la transcribo` y `LinkedIn`. `software` no tiene ningún precedente de capado.

### 9.4 · Lo que NO informa

- **⛔ La ausencia de aviso.** LinkedIn **no avisa nunca** — ni en analíticas, ni en notificaciones (a diferencia de TikTok). Los tres capados tampoco tuvieron aviso. **Buscarlo es tiempo perdido y su ausencia no prueba nada** (`post-workflow §4.5.0-SIN-AVISO`).
- **⛔ La foto.** Probado dos veces en agosto: se resubió con imagen distinta y volvió a caer. **El baneo es del TEXTO.**
- **🔴 UN POST SIN INTERACCIÓN NO EXPLICA 78 IMPRESIONES EN DOS DÍAS: ERA CAPADO (29/09).** Su meme del domingo 27/09 hizo **78 impresiones y 0 interacciones en 2 días** y yo lo atribuí a domingo, cuenta fría y sin los jefes, y escribí aquí que el semáforo no servía en una cuenta pequeña. **Era falso.** La resubida del martes, con un solo cambio (`LinkedIn` fuera del gancho, `§9.3b`), llevaba **212 impresiones a los 37 minutos con 684 seguidores**: casi el triple en media hora que el original en 48 horas. **El semáforo de `<100 a los 60 min` vale también para una cuenta pequeña y fría**, y cuando un post está por debajo de todos nuestros capados documentados (67 en 24 h, 133, 163), **la primera hipótesis es el TEXTO, no las circunstancias**. Es la cuarta vez que Iker acierta apostando por el texto (`post-workflow §4.5.0-DATOS`) y la cuarta que yo busco la explicación en otra parte.

### 9.5 · La resubida: UNA variable, y con el coste sabido

- **Borrar tiene coste medido:** el 06 y 07/08 resubimos tres veces y cada una fue **peor** que la anterior (67 → 19 → 163 impresiones). Un borrado no devuelve el post al punto de partida.
- **⛔ ANTES DE BORRAR, SE ANOTAN LOS NÚMEROS (2026-08-26).** Al borrar el post desaparecen sus impresiones, su hora y su pendiente, **y con ellos la única prueba de que estaba capado**. El 26/08 se borró el original y lo que quedó fue lo que Iker había dicho de memoria (*45 impresiones a los 14 minutos*); una medición programada que iba a dar la pendiente **acabó midiendo el post nuevo**. **Se apunta en la ficha: impresiones y minuto de cada lectura, minutos hasta aparecer en Principal, y la hora exacta de publicación.** Cuesta 30 segundos y es lo único que hace que el siguiente capado se diagnostique con datos en vez de con memoria.
- **Se cambia UNA sola cosa** (`post-workflow §9b`). Si se cambian dos, la resubida no enseña nada aunque funcione.
- **⛔ Y se interpreta con cuidado: que la resubida funcione NO demuestra que la palabra cambiada fuera la culpable.** Puede haber cambiado la hora, la cola, o simplemente el sorteo. **Una sola resubida es n=1**, y para meter una palabra en la lista negra hacen falta dos casos, porque el precio de un falso positivo es perder una palabra que funciona.
