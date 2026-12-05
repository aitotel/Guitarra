# Manual de usuario · Traste a Traste

Traste a Traste te ayuda a practicar escalas y frases de guitarra **sobre una pista de acompañamiento** (un vídeo de YouTube o un archivo mp4 de tu ordenador). La app te dice, golpe a golpe, **qué nota tocar y dónde**, y se ve en un mástil.

**Los nombres, de un vistazo.** La cadena es **Pista + Objetivo → Ejercicio → Vueltas → una línea por fila**:
- **Pista**: la canción (vídeo, tempo, acordes, tono, escala principal, su forma y su número de vueltas).
- **Objetivo**: lo que quieres conseguir (nombre, cómo debe sonar, cuándo lo das por dominado) y, si quieres, unas **líneas recomendadas**.
- **Ejercicio**: una pista con un objetivo y **sus vueltas** (una por cada vuelta de la canción).
- **Vuelta**: dice **dónde y cómo se toca** (tocar sobre, escala, fondo del mástil, posición y cuerdas) y lleva **una línea por fila**.
- **Línea**: *qué notas tocar y cómo* (empieza en, en medio, termina en). Mide lo que mida la fila de la pista (4 compases en un blues).
- **Lick**: una frase concreta escrita nota a nota, que se usa en el «en medio» de una línea.

## 1. Primeros pasos

**El menú.** Arriba tienes cinco entradas y, debajo de cada una, sus pestañas:

| Menú | Pestañas | Para qué sirve |
|---|---|---|
| **Practicar** | Práctica · Simular · Grabaciones | Tocar sobre la pista, oír cómo sería y escuchar tus grabaciones |
| **Mi pista** | Pistas · Canción · Acordes y tiempos | Dar de alta y cambiar la canción |
| **Biblioteca** | Mis ejercicios · Mis objetivos · Mis líneas · Mis licks | Tus piezas reutilizables |
| **Ajustes** | (una pantalla: Mástil · Sonido y grabación · Copias y pistas) | Cómo se ve y suena la app, y las copias de seguridad |
| **Ayuda** | Este manual | Qué hace cada cosa |

**Cómo funcionan las pantallas.** Encima de cada pantalla pone dónde estás (por ejemplo «Biblioteca › Mis ejercicios»). En **Practicar**, **Mi pista** y **Ayuda** la lista está en un **panel a la izquierda** y el contenido a la derecha. En la **Biblioteca** la lista es una **tabla arriba, a todo el ancho**, y la ficha va debajo. Todo lo que se da de alta o se cambia lleva **Cancelar** y **Guardar** en una **barra fija arriba** y también abajo, al final: **nada se guarda solo**. Mientras haya cambios sin guardar verás **«● sin guardar»**. Si intentas cambiar de ficha, de pestaña o de menú con cambios pendientes, la app te pregunta: **Guardar y seguir**, **Descartar** o **Seguir editando**.

**La ayuda sin salir.** El botón **?** que hay junto al título de cada pantalla abre a un lado la ayuda de esa pantalla (es este mismo manual). Se cierra con ✕ o con la tecla Esc; «Abrir el manual completo» te trae aquí.

**La versión.** Abajo a la derecha, pequeña, siempre se ve **(rama · commit)**: sirve para saber qué versión de prueba estás usando. Más detalle en Ayuda › «Acerca de esta versión».

**Arrancar la app**
**Si la usas desde la web** (por ejemplo en un Mac): abre la dirección en **Chrome** (Safari no se ha probado) y salta los puntos 1 a 3. Todo se guarda **en ese navegador**: haz de vez en cuando **Ajustes › Copias y pistas › Guardar copia completa**. Allí no hay carpeta Videos (un mp4 se elige a mano cada vez), «Guitarra + base» no está disponible y la tablatura Guitar Pro se abre desde tu propio archivo.

1. Haz doble clic en `lanzar.bat` (en la carpeta de la app). Se abre el navegador en `http://localhost:8000`.
2. **Deja abierta la ventana negra**: es el servidor. Si la cierras, la app deja de funcionar.
3. No abras `index.html` con doble clic: YouTube rechaza el vídeo (error 153).
4. Tus pistas y ajustes se guardan en `datos.json` (en la carpeta de la app), no en el navegador. En la versión web (Mac, móvil) se guardan en el navegador.
5. Si has cambiado la app y no ves los cambios, recarga con **Ctrl+F5** (en la web basta con recargar la página).
6. Al abrir, queda seleccionada la última pista que usaste. Si no hay ninguna, se abre Mi pista › Pistas.

**Tu primera pista, en cinco pasos**
1. **Mi pista › Pistas › + Nueva**. En **Canción**: pega el enlace de YouTube, pulsa **Cargar vídeo**, escribe el título, elige el **tono** y la **escala principal**, y pulsa **Guardar**. La pista queda guardada como **incompleta**.
2. En **Acordes y tiempos**: toca el pulso con **Marcar tempo**, pon el inicio del compás 1 (**Inicio = aquí**), escribe cuántas **vueltas** tiene la canción y rellena la **cuadrícula de acordes**.
3. Pulsa **Guardar**. La pista queda completa y nace con su ejercicio «Ejercicio nuevo» (sin objetivo: al elegirlo recibe su código; el nombre lo cambias tú).
4. **Biblioteca › Mis ejercicios**: elige el ejercicio, ponle objetivo y reparte líneas en la tabla.
5. **Practicar › Práctica** y dale al play.

## 2. Practicar

### Práctica
Si llegas desde la ficha de un ejercicio (**▶ Practicar** o **▶ Simular** en Biblioteca), en la barra sale **← Volver al ejercicio**. Al volver, o al salir de la pestaña hacia cualquier sitio, **se para todo lo que suena** (vídeo, base, simulación, metrónomo y grabación en curso).

A la izquierda tienes la lista de **ejercicios**, agrupados por pista: pulsa uno para cambiar sin salir de Practicar. Con **Ocultar la lista** ganas sitio; **☰ Cambiar de ejercicio** la vuelve a enseñar (en pantallas estrechas empieza escondida). Debajo, una franja verde con el **OBJETIVO** del ejercicio: su nombre, **«Cómo debe sonar»** y **«Dominado cuando»**, y el botón **Ver el objetivo** (te lleva a Biblioteca › Mis objetivos). Si el ejercicio no tiene objetivo, sale un aviso con **Elegir el objetivo** (te lleva al ejercicio en Mis ejercicios).

Lo que ves mientras tocas:
- **Vídeo** con las velocidades **0,25x · 0,5x · 0,75x · 1x** y el botón **⤢** para cambiar su tamaño. 🔊 **Base** es su volumen.
- **El contador:** una tira de compases (los de la fila actual) con el acorde y su grado, el **acorde actual y el siguiente**, y los **pulsos** 1-2-3-4. Debajo, la tarea: «**VUELTA 2 · FILA 2 de 3** · Pos. 2 · Agudas · F → b3 · golpes de inicio y de fin». Con **Siguiente** y **Después** ves lo que viene.
- **La tira de vueltas:** solo las vueltas que tiene la pista; se ilumina la que suena.
- **‹ posición ›:** **solo prueba** otra posición para verla y oírla; **no guarda nada**. Mientras pruebas sale «Probando posición N» con **Guardar en el ejercicio** (pide confirmación) y **Volver**.
- **🎸 Sim:** enciende la simulación sonora (la app toca la tarea sobre la base). Su volumen está en ⚙ Herramientas.
- **⚙ Herramientas ▾:** **Notas/Interv.** (rótulo del mástil), **Última vuelta a ciegas** (modo Oído: el mástil se apaga en la última vuelta; con una sola vuelta, nunca), **↺ Compás / Línea / Vuelta**, **⟲ Bucle**, **⏺ Grabar / ▶ Escuchar**, **Vol. Sim** y **Sinc.** (afinar la sincronización; lleva **Guardar** y **Cancelar**: si no guardas, se deshace).

### El mástil
- **Brillan** las notas objetivo de la posición y de las cuerdas elegidas: **donde empiezas, en rojo; donde terminas, en amarillo**.
- **De fondo, en gris**, lo que diga el **fondo** de la vuelta: la escala (por defecto), el acorde o su tríada, dentro de la posición y de las cuerdas elegidas.
- **En gris claro** se ven **siempre los puntitos de toda la escala en todo el mástil** (fuera de la posición y de las cuerdas elegidas), para que no pierdas la referencia.
- Debajo van los **números de traste** (0, 1, 2…); los de referencia (3, 5, 7, 9, 12, 15…) más marcados.
- **Tocar sobre**: *la canción* (las notas se cuentan desde la tónica de la canción) o *cada acorde* (se cuentan desde el acorde que suena).
- **Repetir la línea:** si la vuelta o la fila repite (**Cada 2 compases** o **Cada compás**), la fila se parte en **frases**. Cada frase es la línea entera: **empieza** al principio de su primer compás, **termina** al final de su último compás y en medio, lo que diga la línea. Rojo, amarillo, animaciones, cartel y simulación se reinician en cada frase.
- **Con «cada acorde»,** el rojo es la nota del acorde que suena **al principio de la frase** y el amarillo la del acorde que suena **al final**, y se ven así **toda la frase** (el fondo gris sí cambia con cada acorde). Vale también sin repetir: la frase es la fila entera.
- **Cómo llegas:** junto a la nota objetivo se dibuja un símbolo si la línea pide llegar con slide, bend o hammer-on. El slide y el bend no se pueden hacer en cuerda al aire ni en el traste 1; si no hay posibilidad, la app enciende la nota como «directa» y lo avisa.
- **Con bend se marca la nota que pisas**, no la que suena: una de la posición (y de las cuerdas elegidas) que, empujada ½ o 1 tono **en el mismo traste**, llega a la nota de la línea. Junto a ella pone «½» o «1». Ejemplo (La, posición 1): para llegar a Mi con 1 tono se marcan los Re de la 3.ª cuerda (traste 7) y de la 5.ª (traste 5). Si en la posición no hay ninguna, la vista previa de Mis líneas lo avisa.
- **Slide animado:** cuando una línea llega con slide, un punto **con el número de su nota** se desliza por la cuerda, dejando una estela, hasta el traste de llegada. Es **rojo** si es el principio de la línea y **amarillo** si es el final, durante todo el recorrido.
- **Bend animado:** en el momento del bend **la cuerda entera se arquea** hacia la vecina, fija en los dos extremos del mástil y con el punto más alto en el traste que pisas; la nota va montada en la cuerda, con su número. Con 1 tono sube un tercio de la distancia a la cuerda vecina y con ½ tono un sexto. Al llegar toma el color de su momento (amarillo al terminar, rojo al empezar) y después la cuerda vuelve recta. En reposo, la **flechita con «1» o «½»** solo aparece **en el compás donde se hace el bend**: el último de la frase si es al terminar, el primero si es al empezar. (En Mis ejercicios y Mis líneas, que están quietos, se ve siempre.)
- **Cuándo se ven:** el slide en **todos los sitios** donde está la nota (en las cuerdas elegidas) y el **bend en uno solo**, el de la cuerda más aguda (los demás se quedan en reposo, con su flechita) y duran un golpe. El **slide al empezar** se hace en el **primer golpe de la frase** (la fila, si no repite). El slide o bend **al terminar** ocupa el último golpe y llega justo con el cambio. El **bend al empezar** ocupa el último golpe de la línea anterior. Se ven también en Simular y en las vistas previas. La animación no añade sonido.
- **Cartel de la línea** (encima del mástil; en Simular y vistas previas, también): dice la línea entera y no cambia mientras dura, por ejemplo «Línea: empieza en la 4 → en medio, libre sobre A blues menor → termina en la 5 con bend (1 tono)». Si la línea pide algo en medio (bend, slide, hammer-on o un lick), lo dice. Se resalta la parte que está sonando: **empieza** en rojo (primer compás), **en medio** en azul y **termina** en amarillo (último compás). Si la línea se repite, añade **en qué frase vas** («· frase 2 de 4»); en frases de un compás, rojo en el primer golpe, azul en los de en medio y amarillo en el último.
- **Colores:** **rojo** es solo donde **empiezas** y **relleno amarillo** donde **terminas**; también los puntos de las animaciones al llegar.
- **Una nota que es principio y final** (por ejemplo la que pisas para un bend, si también es donde empiezas) se ve en rojo; en el último golpe de la frase pasa entera a amarillo.
- Si el cartel **MODO OÍDO** está encendido, sale junto al título del mástil, sin tapar la leyenda.
- El mástil es **sobrio**: no hay resplandores ni parpadeos. La nota del golpe que toca se marca con el **borde más grueso**. Solo se mueven el slide y el bend.

### Simular
Una **vista previa** del ejercicio sin vídeo ni guitarra: elige **vuelta** y **fila** (o toda la vuelta) y pulsa **▶ Tocar** (mientras suena, el botón es **■ Parar**). La app la repite **en bucle** hasta que pulsas **■ Parar** (si quieres que toque una sola vez, desmarca «Repetir en bucle» en la vista previa). La app toca la tarea con el mástil pequeño: **empieza** suena solo al principio de cada frase y **termina** solo al final; entre medias, notas libres de la escala (la 🎸 Sim de Práctica, igual). Puedes cambiar la **velocidad**, y elegir **solo metrónomo** o **con la base** de la pista.

### Grabaciones
La lista de las grabaciones **del ejercicio abierto**: fecha, vuelta, duración y tamaño, con **▶ Escuchar** (tu audio suena junto al vídeo, desde el mismo punto), **⬇ Solo guitarra**, **⬇ Guitarra + base** y **✕ Borrar**. Al parar la escucha, **se para también la base de YouTube**. Las grabaciones se guardan en el navegador (no entran en la copia completa): exporta las que quieras conservar.

**Exportar.** **Solo guitarra** guarda tu toma tal cual. **Guitarra + base** la mezcla con la pista, alineadas como al escuchar (con tu retraso de grabación y el volumen «Base» de Práctica), y la guarda en un archivo **WAV** que dura lo que tu toma. Solo se puede con **pistas mp4 de la carpeta Videos** (abriendo la app con `lanzar.bat`) y con tomas grabadas a **velocidad normal (1x)**. Con **YouTube** solo se puede exportar la guitarra: el audio del vídeo no se puede guardar. Si el botón está apagado, púlsalo y te dice por qué.

 La entrada de audio y el retraso se ajustan en **Ajustes › Sonido y grabación**.

## 3. Mi pista

### Pistas
La lista de tus pistas está en el panel de la izquierda (y sigue ahí en Canción y en Acordes y tiempos), con **+ Nueva** y un buscador. En esta pestaña, a la derecha, ves la **ficha de consulta** de la pista elegida: arriba el vídeo con **▶ Escuchar la pista** y **Abrir en YouTube**; después sus datos (vídeo, artista, tono y escala, tiempos, forma, vueltas, progresión); los **ejercicios sobre esta pista** (**▶ Practicar**, **Abrir en Mis ejercicios** y **+ Nuevo ejercicio**, que llega con la pista ya puesta); y abajo **Editar canción**, **Editar acordes y tiempos**, **⬇ Exportar esta pista** y **Borrar pista** (te avisa de cuántos ejercicios y grabaciones se borran con ella). No hay «Duplicar pista».

### Canción
Una pista nueva empieza con el reproductor vacío («Sin vídeo todavía»). Los campos van en columna: **fuente del vídeo** (YouTube o un archivo mp4 de tu equipo), enlace + **Cargar vídeo**, **duración** (se rellena sola al cargar el vídeo; puedes corregirla), **título \***, **artista**, **tono \*** y **escala principal \*** (obligatoria). Plegados, para cuando los necesites: **Importar texto de Cifra Club** (acordes de la canción) y **Tablatura Guitar Pro**.

**Pista desde un mp4 de tu equipo.** Copia el archivo en la carpeta **Videos** (dentro de la carpeta de la app), elige «Archivo mp4 del equipo» y selecciónalo en el **desplegable** (**↻** vuelve a mirar la carpeta). La app guarda **solo el nombre**, y al abrirla la pista carga su vídeo sola. Si el archivo ya no está, lo dice: «No encuentro … en la carpeta videos». Sin `lanzar.bat` (móvil o web) no hay carpeta: usa **Elegir el archivo mp4…** cada vez. Todo lo demás (tiempos, acordes, ejercicios) funciona igual que con YouTube.

### Acordes y tiempos
Las dos pestañas de Mi pista (Canción y Acordes y tiempos) comparten **un solo borrador** y los mismos **Guardar / Cancelar**; puedes pasar de una a otra sin que te pregunte.
- **Guardar en Canción** solo exige lo suyo: enlace de YouTube o mp4, **título, tono y escala principal**.
- **Guardar en Acordes y tiempos** exige además **tempo, forma, nº de vueltas y todas las casillas con acorde**.
- Una pista guardada solo con Canción queda **incompleta · falta Acordes y tiempos**: no se puede practicar ni crear ejercicios con ella (la app avisa y te lleva a completarla).
- En una pista **ya completa**, Guardar (en cualquiera de las dos) guarda la pista entera.
- Con una pista nueva que aún no has guardado, al pasar a Acordes y tiempos te pregunta: **Guardar y seguir** guarda la ficha básica y pasa.
1. **Tiempos:** el vídeo, el **tempo** (con **Marcar tempo**: pulsa al ritmo), el **compás**, el **inicio del compás 1** (con ajustes de golpe y de milisegundos e **Inicio = aquí**), las luces para comprobarlo y el modo: **compases fijos** o **marcar los cambios** de acorde sobre el vídeo.
2. **Forma y vueltas:** la forma es **filas × compases por fila** (un blues = 3 filas × 4 compases). El **nº de vueltas** lo escribes tú; la app avisa si **coincide** con lo que sale de la duración del vídeo, si **no coincide** (te enseña el cálculo y un botón «Poner N») o si **falta el vídeo**.
3. **Progresión:** una **cuadrícula** con esa forma. Pulsa una casilla y elige debajo su fundamental, tipo y bajo; puedes añadir un **2.º acorde**, poner **igual que el anterior** o **vaciar**. «Escribir o pegar como texto» (avanzado) sigue disponible: admite compases separados por **|** (como la parrilla de Chordify, con **%** y hasta dos acordes por compás) y también un **cifrado de Cifra Club** pegado tal cual. En ese caso lee solo los acordes (las anotaciones como «(Riff 1)» se ignoran), pone **un compás por acorde** y avisa: «Este texto no trae duraciones: revisa la cuadrícula». Si quieres las duraciones, mejor la parrilla de Chordify.
4. **Posición del mástil del acorde** (solo si tienes encendido el mástil del acorde en Ajustes): sigue a la posición de la escala, o fija, una por acorde. Es de cada pista.

5. **Tablatura Guitar Pro: sincronización** (solo con un archivo abierto desde Canción): **Desfase** (segundo del vídeo en el que empieza el compás 1 de la tablatura), **Velocidad de la tablatura** y el botón **⏱ Marcar**. Ver «Sincronizar la tablatura Guitar Pro», más abajo.

### Sincronizar la tablatura Guitar Pro
Primero abre el archivo en **Mi pista › Canción › Tablatura Guitar Pro** y pasa a **Acordes y tiempos**. No pulses Cancelar entre medias: cierra la tablatura.

**Con «Marcar» (lo más rápido).**
1. En **Compás que vas a marcar** deja un compás que empiece con un golpe claro (de serie, el **5**).
2. Dale al play del vídeo y, justo cuando empiece ese compás, pulsa **⏱ Marcar el compás 5** o la **barra espaciadora**.
3. La casilla propone el **40** (puedes escribir otro; cuanto más lejos, más precisa sale la velocidad). Márcalo igual.
4. La app rellena **Desfase** y **Velocidad de la tablatura** y dice el **tempo real** de la grabación. **No guarda nada:** pruébalo y pulsa **Guardar**, o **Cancelar** para dejarlo como estaba.

- Si te equivocas de número, corrígelo en la lista de marcas y se recalcula. **✕** quita una marca; **Borrar las marcas** las quita todas (no deshace el desfase ya rellenado: para eso, **Cancelar**).
- Con **tres marcas o más** calcula lo que mejor encaja con todas y dice cuánto se aparta cada una. Si alguna se aparta bastante, o la marcaste mal o el tempo de la grabación varía.
- Las marcas no se guardan: solo se guardan el desfase y la velocidad.
- La barra espaciadora solo marca con el vídeo sonando. Si has pulsado **dentro del vídeo**, haz clic fuera o no le llegará a la app.
- Con repeticiones en la tablatura, el número de compás vale la primera vez que suena.

**Afinar a mano con ±0,1 / ±0,01.** Haz clic en un compás que empiece con un golpe claro (el vídeo salta ahí): **si esperas al acorde, dale al +; si ya ha sonado, dale al −**. Si va bien al principio y se tuerce al final, lo que falla es la velocidad, no el desfase.

### Cómo cuadrar los tiempos de una pista
Sirve para que las luces (acorde y golpes) coincidan con la música.
1. **Ajuste grueso a la velocidad más lenta.** Pon el vídeo a 0,25x o 0,5x. Pausa en el **primer golpe del primer acorde** (no en la intro) y pulsa **Inicio = aquí**.
2. **Comprueba con un cambio de acorde.** Si la luz va un golpe entero desfasada, pulsa **+1 golpe** o **−1 golpe**.
3. **Ajuste fino con el vídeo en marcha.** Por tramos: ±100 ms, luego ±20 y por último ±5. Regla: **luz antes que la música → +; luz después → −**.
4. **Comprueba a mitad de canción.** Si la luz se desvía cada vez más, el problema es el **tempo**, no el inicio: vuelve a **Marcar tempo** con más pulsos.
5. **Guarda** y confírmalo tocando a velocidad normal. También puedes retocarlo desde Practicar con **Sinc.** (⚙ Herramientas).

## 4. Biblioteca

Cada pestaña tiene **arriba una tabla** y **debajo la ficha** del elemento elegido. Pulsa el título de una columna para **ordenar** (otra vez, al revés); usa **Buscar** y los filtros, y **Quitar filtros** para volver a verlo todo. Al elegir un elemento la tabla **se pliega** a unas pocas filas; **▾ Ver la lista entera** la abre.

En la Biblioteca **no se borra nada que esté en uso**: si algo lo usan otras piezas, la app te dice cuáles. **Duplicar** (en objetivos, líneas y licks) crea una copia **sin guardar** llamada «Copia de …».

### Mis ejercicios
Si una pista tenía todavía el plan antiguo por filas y no tenía ejercicio, al arrancar la app lo **convierte sola** en «Ejercicio de …».

**Código y nombre.** Cada ejercicio con objetivo tiene un **código**, como **O1-3**: «O1» es el objetivo y «3» el orden en que se creó dentro de él (**no es la dificultad**). Lo pone la app; no se escribe. El **nombre** dice qué se practica (por ejemplo «Tónicas · fácil») y **la pista va aparte**: la tabla tiene las columnas **Código · Nombre · Pista · Objetivo · Escala**, y en Práctica la cabecera dice «O1-3 Tónicas · fácil — sobre Blues en A».
- **Número del objetivo:** es el «O1», «O2»… con que empieza su nombre; si no lleva, la app le da el siguiente libre. Se ve en Mis objetivos (**Código O1**) y no cambia aunque lo renombres.
- **Los números borrados no vuelven:** si borras O1-3, el siguiente de ese objetivo es O1-4; si borras un objetivo, su número no se da a otro. La única forma de que un código cambie es cambiar el objetivo del ejercicio.
- **Cambiar el objetivo** de un ejercicio: al **Guardar**, la app avisa y le da el código nuevo. Si le quitas el objetivo, se queda sin código.
- **Dos ejercicios con el mismo nombre en la misma pista:** avisa, pero deja guardar.

Filtra por **pista**, **objetivo** o **escala** (el buscador encuentra por código o nombre). Arriba de la ficha, en la barra fija, están el **código**, el **nombre** entero y **Cancelar / Guardar**. Debajo, tres bloques: **Pista** (escala, forma y vueltas; la pista solo se elige al crear), **Objetivo** (con ★: cómo suena, dominado cuando y las líneas recomendadas) y **Acciones**. Después, el botón **Vista: Tabla | Paletas**: son **dos maneras de ver y cambiar lo mismo**, y la app recuerda la última que usaste.

**Cada fila tiene su copia de la línea.** Al poner una línea en una fila, el ejercicio se queda una **copia**. Si cambias ahí cómo empieza, en medio o cómo termina, cambia **solo ese ejercicio**: Mis líneas no se toca. Y si cambias la línea en Mis líneas, los ejercicios que **partieron de ella** no cambian. Practicar y Simular tocan la copia. Una fila cambiada se ve en **malva con ✎**, y su código es el de la copia; al pasar el ratón o tocarla pone «Cambiado: en la línea … era …». Para deshacer los cambios de una fila, vuelve a elegir su línea (**Línea** en la Tabla o **Partir de** en las Paletas). Una fila cambiada deja de enseñar el texto de tarea de la línea.

**Vista Tabla** («El ejercicio de un vistazo»): una columna por vuelta y las filas **Posición, Cuerdas, Escala, Tocar sobre, Fondo, Repetir la línea** y **Fila 1, 2, 3…** Cada celda se cambia ahí mismo. Toca el título **Fila n** (▸ / ▾) para abrir su línea: **Línea, Empieza en, Llega con, En medio, Termina en, Llega con** y **Bend** (½ o 1; ponerlo hace que llegue con bend al terminar). Pulsa el número de una vuelta y debajo ves su **detalle** (los mismos ajustes, **Igual que la anterior**, **Copiar hasta el final**, vuelta libre, ▶ Simular, y las filas con sus excepciones) y el **mástil** de la fila. Una celda con **◆** es una fila que cambia algo de su vuelta; si pasa en Posición, Cuerdas o Repetir, debajo de la celda de la vuelta pone el valor de cada fila. Junto a **Posición, Cuerdas, Escala, Tocar sobre, Fondo del mástil** y **Repetir la línea**, en el detalle, hay un **?** que lo explica.

**Vista Paletas** (para diseñar): a la izquierda la **Paleta de vuelta** (posición, cuerdas, repetir la línea, tocar sobre, escala, fondo) o la **Paleta de línea** (partir de, empieza en, llega con, en medio, termina en, llega con, bend). A la derecha, un mapa de **vueltas × filas**. Elige un valor (ese es el **pincel**) y toca **una casilla** (esa fila de esa vuelta) o **Vuelta N** (la vuelta entera). **Tocar sobre, escala y fondo** van siempre a la vuelta entera; si alguna fila tenía una excepción (◆) en eso, la app **avisa antes** y puedes cancelar. **Pintar todo** aplica el pincel a todas las vueltas; **↶ Deshacer** vuelve un paso atrás. Una vuelta «igual que la anterior» deja de heredar cuando la pintas con algo distinto. Las vueltas libres no se pintan. Como siempre, nada se guarda hasta pulsar **Guardar**.
- **Repetir la línea:** para practicar la nota objetivo más veces. **Cada fila** (de serie: una vez), **Cada 2 compases** o **Cada compás**. Se elige en la vuelta y cada fila puede cambiarlo (◆). En la tabla se ve «↻ cada 2» o «↻ cada compás». Si la fila tiene compases impares, la última frase es de un compás. No es parte de la línea: la línea es la idea musical y repetirla es cómo se practica.
- **Lo de «en medio»** (compases de la técnica y compás en que empieza un lick) se cuenta **dentro de cada frase**. Si así no llega a sonar, la app lo avisa.
- **Aviso:** si una línea con slide, bend o hammer-on se repite cada compás, al guardar sale «Repetir cada compás con técnica puede quedar apretado». Solo avisa: se guarda igual.
- **Igual que la anterior:** la vuelta no guarda nada propio y **hereda todo** de la de antes (líneas, escala, posición, cuerdas…); si cambias la anterior, cambia sola. En la tabla sus celdas se siguen viendo, **en apagado** (texto gris, borde punteado), con **«↓ igual»** bajo el número de la vuelta. En cuanto tocas cualquier campo, deja de heredar.
- **Copiar hasta el final:** copia la vuelta tal cual (posición incluida) en todas las siguientes; antes te dice cuántas se sobrescriben.
- Ninguno de los dos se guarda solo: queda **● sin guardar**.
- **Desplegable de línea de cada fila:** si el ejercicio tiene objetivo, salen primero las **recomendadas por el objetivo, con ★**, y después las demás. No obliga.
- **Escala de cada acorde:** solo aparece si alguna vuelta o fila usa «Por acorde».
- **▶ Practicar / ▶ Simular** abren el ejercicio (con **← Volver al ejercicio**). **Duplicar en otra pista** copia el ejercicio **con el mismo código y el mismo nombre** (si esa pista ya tiene ese código, avisa y no deja), se guarda al momento y ofrece **Abrir el duplicado**; si la otra pista tiene más o menos vueltas, se ajusta (las que sobran repiten la última). **Borrar** avisa de sus grabaciones.
- Al **Guardar**, la app avisa si quedan filas sin línea (se tocan libres).
- **+ Nuevo** pide **pista**, objetivo y nombre; al elegir el objetivo ves el código que tocará y se propone «nombre del objetivo · » para que lo completes. Nace con las vueltas de la pista.

### Mis objetivos
**Nombre \***, **cómo debe sonar** y **dominado cuando**, más las **líneas recomendadas**: una lista **ordenada** (↑ ↓ para mover, **Ver la línea**, **✕ Quitar**, que no borra la línea) y «Añadir una línea de Mis líneas» con **+ Añadir línea**. Abajo, qué ejercicios lo usan. Una línea recomendada por un objetivo cuenta como «en uso».

### Mis líneas
En la tabla, el **código** es la fórmula de la línea (F → F…); puedes filtrar por dónde **empieza** y dónde **termina**.

Una línea define **qué notas tocar y cómo**, no dónde. Campos: **nombre**, **empieza en** (y cómo llegas), **en medio** (una técnica y sus compases, o un lick y el compás en que empieza) y **termina en** (y cómo llegas). Si llegas con **bend**, aparece **Tamaño del bend**: **1 tono** (por defecto) o **½ tono**; el código lo distingue (**5b** o **5b½**). El **código** se crea solo; la **F** es la fundamental (**F → b3**; en los círculos del mástil la fundamental sigue siendo «1»). No deja guardar una línea igual a otra. La **vista previa** deja elegir pista y posición y **▶ Escuchar** con metrónomo. Abajo, **De aquí partieron**: cada ejercicio, vuelta y fila que partió de esta línea (con **✎** si la han cambiado); pulsa uno y te lleva a su ficha. Aparte, los **objetivos que la recomiendan**. Una línea que esté en alguna de las dos listas no se puede borrar. Cambiar una línea **no cambia** los ejercicios que partieron de ella (la app lo recuerda al guardar): Mis líneas es el punto de partida.

### Mis licks
La tabla enseña **Código · Nombre · Tonalidad · Posición · Lo usan**. Cada lick tiene un **código** (**K-001**, K-002…) que pone la app y **no cambia nunca**, aunque borres otro lick. Un lick nuevo o duplicado recibe el siguiente número; **un número borrado no se vuelve a usar**.

Un lick es una frase de 1 o 2 compases. **Nombre \***, **escala**, **tonalidad**, **posición**, **duración**; el **ritmo por golpes** (2, 3 o 4 notas); y un **mástil** (con números de traste) donde pones cada nota: elige una casilla del ritmo y pulsa en el mástil. Además: **técnica**, **dura**, **silencio**, **borrar nota**, **◀ ▶**, **deshacer**, **borrar todo**, la **tablatura** y **▶ Escuchar**. Al cambiar la **tonalidad** o la **posición**, las notas se trasladan solas. Abajo, qué líneas lo usan. No se puede borrar un lick que use una línea o la copia de alguna fila de un ejercicio.

## 5. Ajustes

**1 · Mástil:** **Tema** (**Claro**, de serie, u **Oscuro** para tocar con poca luz; se aplica al pulsar Guardar), nombres de las notas (C-D-E o Do-Re-Mi), mástil del acorde (mostrarlo o no; su posición se elige en cada pista, en Acordes y tiempos) y estilo de las posturas (abiertos, cejilla, jazz sencillo), que **vale para todas las pistas**.
**2 · Sonido y grabación:** la **entrada de la guitarra** (con **🔍 Buscar entradas**; el navegador pide permiso) y el **retraso de la grabación** en ms. Abajo, plegada, la **Guía: cómo dejar bien el sonido** (tarjeta Focusrite, Windows, mezcla y qué hacer si algo falla).
Los apartados 1 y 2 tienen **un solo Guardar / Cancelar**.

**3 · Copias y pistas** (son acciones, sin Guardar):
- **Guardar copia completa:** un archivo con **todo** (pistas, ejercicios, objetivos, líneas, licks y ajustes). El nombre lleva la fecha y hora de España. Hazla antes de cambios grandes.
- **Recuperar copia completa:** **sustituye todo** lo actual; antes la app guarda una copia de lo que hay. Si el archivo no es una copia completa, te lo dice y no cambia nada.
- **Exportar todas / Importar JSON / Pegar texto:** mueven pistas. **Importar añade, no borra** y no duplica títulos (te avisa de los repetidos).
- **Las grabaciones no entran en las copias:** se guardan aparte, en el navegador; expórtalas desde Practicar › Grabaciones.

La **simulación** (🎸 Sim y su volumen), «ver notas o intervalos» y «última vuelta a ciegas» ya no están en Ajustes: están en **Practicar › Práctica › ⚙ Herramientas**.

## 6. Si algo no va

| Síntoma | Causa y solución |
|---|---|
| Al dar a play te lleva a YouTube o sale «error de configuración» | No pulsaste **Cargar vídeo**, o abriste la app con `file://`. Usa `http://localhost:8000` (`lanzar.bat`) |
| «El propietario no permite insertar este vídeo» | Ese vídeo bloquea la incrustación. Pon otro enlace en Mi pista › Canción y pulsa **Cargar vídeo** |
| «No encuentro … en la carpeta videos» | El mp4 no está en la carpeta **Videos** (o cambió de nombre): cópialo allí y pulsa **↻**, o elige otro |
| «Elígelo otra vez» (pista de mp4, sin `lanzar.bat`) | La app no guarda el vídeo, solo su nombre: Mi pista › Canción › **Elegir el archivo mp4…** |
| La pista sale «incompleta» | Termina **Mi pista › Acordes y tiempos** y pulsa **Guardar** |
| La luz va adelantada o retrasada | Ajusta el inicio (Acordes y tiempos, o **Sinc.** en Práctica). Método en el capítulo 3 |
| El desfase crece con los compases | El tempo no es exacto: repite **Marcar tempo** con más pulsos |
| No me deja guardar la pista | Mira el mensaje: en Canción faltan enlace o mp4, título o escala; en Acordes y tiempos, tempo, nº de vueltas o casillas con acorde |
| La página no carga | Con `lanzar.bat`: cerraste la ventana negra del servidor, vuelve a ejecutarlo. En la web: comprueba la conexión y recarga |
| No veo las funciones nuevas | Recarga con **Ctrl+F5** (Mac: **Cmd+Mayús+R**) |
| No oigo la guitarra, o grabar no graba | **Mira la Guía de sonido** (Ajustes › Sonido y grabación): INST encendido, GAIN, DIRECT MONITOR y la entrada elegida. Luego «Buscar entradas» |
| Al escucharme voy retrasado o adelantado | Ajusta el **retraso de la grabación** (sube si vas atrasado) |
| Mis grabaciones han desaparecido | Están en el navegador: si lo cambias o borras los datos del sitio, se pierden. Exporta las importantes |
| La tablatura va bien al principio y se va torciendo | Falla la velocidad: usa **⏱ Marcar** con un compás lejano (Acordes y tiempos) |
| La barra espaciadora no marca | El vídeo tiene que estar sonando; si has pulsado dentro del vídeo, haz clic fuera |
| No carga la tablatura Guitar Pro | Hace falta Internet la primera vez (se descarga alphaTab) y un archivo .gp/.gp3/.gp4/.gp5/.gpx |
| He perdido algo | Ajustes › Copias y pistas › **Recuperar copia completa** con una copia anterior |

**Usarla en el móvil.** Hay un modo horizontal que se activa solo en pantallas pequeñas; para tenerlo hay que publicar la app en una web (guía en `PUBLICAR-EN-MOVIL.txt`, que incluye `MANUAL.md` y `MANUAL.pdf`). Para pasar tus pistas: **Exportar** en el ordenador e **Importar JSON** o **Pegar texto** en el móvil. Botón **⚙** abajo a la derecha para abrir los menús. *Este modo se ha comprobado solo simulando la pantalla en un navegador de ordenador.*

**Limitaciones conocidas.** La app no oye el vídeo: tono, tempo, inicio y acordes los das tú. En el modo de marcas, los «compases» son aproximados. La tablatura Guitar Pro usa un solo desfase y una sola velocidad: si el tempo de la grabación varía mucho, no la seguirá en toda la canción. YouTube no ofrece 0,3x (la más lenta es 0,25x). Los licks son de 1 o 2 compases. La simulación suena a sintetizador. Las grabaciones viven en el navegador.
