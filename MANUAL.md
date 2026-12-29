# Manual de usuario · Traste a Traste

Traste a Traste te ayuda a practicar escalas y frases de guitarra **sobre una pista de acompañamiento**: un vídeo de YouTube, o un archivo mp4 o mp3 de tu ordenador. La app te dice, golpe a golpe, **qué nota tocar y dónde**, y lo enseña en un mástil.

**Los nombres, de un vistazo.** La cadena es **Pista + Objetivo → Ejercicio → Vueltas → una línea por fila → una tarea por compás**:

- **Pista**: la canción, con su tempo, sus acordes, su tono y su escala.
- **Objetivo**: lo que quieres conseguir y cuándo lo das por dominado.
- **Ejercicio**: una pista con un objetivo, repartido en vueltas.
- **Vuelta**: una pasada de la canción. Dice dónde se toca (posición, cuerdas, escala…).
- **Línea**: qué hacer en cada compás, de 1 a 8 compases. **Cada compás lleva una tarea**: una nota, un acorde, un arpegio, un lick, silencio… Ocupa una fila de la pista (4 compases en un blues).
- **Lick**: una frase escrita nota a nota, que puedes usar como tarea de un compás.

**La Portada** es la pantalla con la que se abre la app en el ordenador. **▶ Seguir donde lo dejaste** abre el último ejercicio que practicaste. Debajo tienes accesos a Camino, Practicar, Mi pista y Biblioteca. Para volver a ella, pulsa **Traste a Traste** arriba a la izquierda.

![Portada](manual/portada.png)

**El Camino** (primera opción del menú) es el resumen de lo que llevas, por niveles: de **N0** a **N9**, con dos carriles, **Escalas** y **Acordes**.

- Arriba ves dónde estás, los objetivos hechos, las veces practicadas, los tonos que has tocado y lo último que hiciste.
- Cada tarjeta es un objetivo, con su casilla de «dominado». Sus ejercicios salen en pastillas, con las veces que los has hecho.
- Si no caben todas, al final sale una pastilla **«+N»** (las que faltan): abre una lista con todos (código, nombre, veces hecho y ▶). Se cierra con Esc o pulsando fuera. Pasa en la Tabla y en el Mapa.
- Al pulsar una pastilla puedes **▶ Practicar**, apuntar **✓ Hecho hoy** o **Deshacer**.
- Bajo el nombre de cada nivel, **Libro** abre lo que dice de ese nivel el libro del método (Ayuda › Metodología).
- Las tarjetas **por crear** son pasos previstos que aún no tienes. **⚑ necesita** quiere decir que a la app le falta algo para ese paso.
- Arriba a la derecha eliges **Tabla** o **Mapa**. En el Mapa el camino es un mástil: pulsa un nivel para ver sus objetivos. La app recuerda la vista.

![Camino, vista Tabla](manual/camino.png)

![Camino, vista Mapa](manual/camino-mapa.png)

## 1. Primeros pasos

**El menú.** Arriba tienes seis opciones:

| Menú | Qué hay dentro | Para qué sirve |
|---|---|---|
| **Camino** | Niveles N0 a N9, Escalas \| Acordes | Ver lo que llevas y apuntar «✓ Hecho hoy» |
| **Practicar** | Práctica · Simular · Grabaciones · Sesión | Tocar sobre la pista, oír el ejercicio, escucharte y tocar con amigos |
| **Mi pista** | Cuadros A a E y «Cifra Club \| Guitar Pro» | Dar de alta y cambiar la canción |
| **Biblioteca** | Mis ejercicios · Mis objetivos · Mis líneas · Mis licks · Mis acordes · Mis arpegios | Tus piezas para montar ejercicios |
| **Ajustes** | Mástil · Sonido y grabación · Copias y pistas | Cómo se ve y suena la app, y las copias de seguridad |
| **Ayuda** | Manual (con el Círculo de quintas) \| Metodología | Qué hace cada cosa y el libro del método |

**Cómo funcionan las pantallas**

- El menú de arriba marca dónde estás.
- En **Mi pista** eliges la canción en el desplegable **Pista**. En **Biblioteca** eliges el elemento en el desplegable de arriba y ves su ficha.
- Lo que escribes es un borrador hasta que pulsas **Guardar**. **Cancelar** lo deshace. Mientras tanto verás **«● sin guardar»**.
- Si te vas con cambios pendientes, la app pregunta: **Guardar y seguir**, **Descartar** o **Seguir editando**.
- Algunas cosas se guardan al momento, sin Guardar: la casilla «dominado», **✓ Hecho hoy**, **Horizontal | Vertical** y el mezclador del Guitar Pro.

**Círculo de quintas.** En **Ayuda › Círculo de quintas** eliges **Mayor** o **Menor**, pulsas un tono y ves sus notas, sus acordes (suenan al pulsarlos), el dominante de cada uno, cuatro progresiones con **▶ Escuchar** y tus pistas en ese tono. El cuadro **Las tres funciones** dice qué acordes del tono son de **tónica** (rojo, reposo: estás en casa), **subdominante** (verde, movimiento) y **dominante** (morado, tensión: pide volver). Es solo para consultar: no guarda nada.

![Ayuda › Círculo de quintas, en A mayor](manual/circulo-quintas.png)

**El libro del método.** En Ayuda hay dos pestañas: **Manual** y **Metodología**. La segunda es el libro que explica cómo estudiar con la app: índice de capítulos, buscador, **‹ Anterior / Siguiente ›**, **Imprimir** y **Abrir PDF**. Bajo cada «Comprueba» está **Ver respuestas**, hay botones que abren en la app lo que se nombra y las figuras se amplían al pulsarlas. Recuerda por dónde ibas.

**La ayuda sin salir.** El botón **?** abre a un lado la ayuda de la pantalla en la que estás. Se cierra con ✕ o con la tecla Esc.

**La versión.** Abajo a la derecha, en pequeño, ves **(rama · commit)**: dice qué versión estás usando. Hay más datos en Ayuda › **Acerca de esta versión**.

**Arrancar la app en el ordenador**

1. Haz doble clic en `lanzar.bat`, en la carpeta de la app. Se abre el navegador en `http://localhost:8000`.
2. **Deja abierta la ventana negra.** Si la cierras, la app deja de funcionar.
3. No abras `index.html` con doble clic: YouTube rechaza el vídeo (error 153).

Tus pistas y ajustes se guardan en `datos.json`, en la carpeta de la app. Si no ves una novedad, recarga con **Ctrl+F5**.

**Usarla desde la web** (por ejemplo en un Mac). Abre la dirección en **Chrome** (Safari no se ha probado). Ten en cuenta que:

- Todo se guarda **en ese navegador**. Haz copias: Ajustes › **Guardar copia completa**.
- No hay carpeta Videos: el mp4 o mp3 se elige a mano cada vez. Las pistas separadas de Moises no suenan.
- **Guitarra + base** no está disponible y el archivo Guitar Pro lo abres tú.

**Tu primera pista, en cinco pasos**

1. **Mi pista › + Nueva**. En **A · Canción** pega el enlace de YouTube, pulsa **Cargar vídeo**, escribe el título y elige **Tono** y **Escala principal**. (¿Sin vídeo? Elige «Sin vídeo (solo acordes)»: ver el capítulo 3.)
2. Rellena **B · Tempo**, **C · Forma y vueltas**, **D · Progresión** y **E · Afinar el inicio**.
3. Pulsa **Guardar**. La pista nace con un ejercicio llamado «Ejercicio nuevo». Si aún no la tienes completa, puedes guardar solo con el título.
4. En **Biblioteca › Mis ejercicios** elige ese ejercicio, ponle objetivo y reparte líneas.
5. Ve a **Practicar › Práctica** y dale al play.

## 2. Practicar

### Práctica

![Pantalla Practicar › Práctica](manual/practica.png)

**La barra de arriba** es la misma en Práctica, Simular y Grabaciones. A la izquierda están esas tres pantallas y el botón **Sesión**. El resto:

- **El ejercicio.** Púlsalo y sale una tabla: **Pista | Código | Ejercicio**. Tiene buscador; te mueves con **↑ ↓**, eliges con **Intro** y cierras con **Esc**. Una pista **(sin ejercicios)** se abre en Mi pista.
- **Objetivo**: púlsalo para ver cómo debe sonar y cuándo está dominado.
- **✓ Hecho hoy ×N**: apunta que hoy lo has hecho. N son las veces que llevas.
- **Horizontal | Vertical**: gira el mástil (en el móvil no sale: allí manda cómo tengas el teléfono).
- **← Volver al ejercicio** sale si llegaste desde Biblioteca.

Al salir de Practicar **se para todo lo que suena**.

**Las zonas de la pantalla**

- **Vídeo**: **▶/⏸**, **⤢** para verlo en grande (vuelve con otro clic o Esc), las velocidades **0,25x · 0,5x · 0,75x · 1x** y el tiempo.
- **Vueltas**: un botón por vuelta, con su posición (P1, P2…). Púlsalo y la música salta allí. Arriba, **↻ Bucle esta vuelta**.
- **Pulsos**: los compases de la fila actual con su acorde y sus cuatro golpes, que se encienden al sonar. En cada compás va su tarea en corto (**F**, **Ac**, **5b**, **Arp**, **L** de libre…). Bajo cada acorde, su grado y su **función** (ver abajo). Las filas de 6 u 8 compases se enseñan de 4 en 4.
- **Mástil**: el grande, con la posición resaltada, y encima uno pequeño con todo el mástil.
- **Mezcla** y **Herramientas**: las dos pestañas del borde derecho. Se abren y se cierran al pulsarlas. En pantallas estrechas se abren encima del mástil.
- Abajo, **Recorrido** (la canción entera) o, si la pista tiene Guitar Pro, **Tablatura Guitar Pro**.

En vertical, el vídeo, los pulsos y las vueltas van en una columna a la izquierda, que se puede plegar.

**La línea que toca.** La frase **«Línea: …»** tiene un trozo por compás, por ejemplo «fundamental (A) → acorde Dm → 5 (E) con bend de 1 tono → arpegio de Am subiendo». El trozo del compás que suena va **en azul**. Los compases seguidos iguales se juntan: «libre (c. 2-3)». Si no cabe entera, pasa el ratón por encima.

El mástil enseña en cada compás la tarea de **ese** compás. En el último golpe, un aro naranja de puntos marca dónde empieza la siguiente (en un compás libre o de lick no se anuncia nada).

**La función de cada acorde.** Debajo del acorde sale, por ejemplo, **I7 · Tónica**: el grado en el tono y para qué sirve ahí. **Rojo** es tónica (reposo), **verde** subdominante (movimiento) y **morado** dominante (tensión). Si la app no lo tiene claro, no pone nada. Se quita y se pone en **Herramientas › Funciones de los acordes**.

**Probar otra posición.** Los botones **‹ ›** junto a la posición cambian de posición **solo para probar**. Sale «Probando posición N», con **Guardar en el ejercicio** y **Volver**.

**Bucle** (es uno solo y se ve en todos los sitios, en azul):

- **↻ Bucle esta vuelta**: repite la vuelta.
- **↻ Bucle** (en Pulsos): repite la fila en la que estás.
- Clic en un compás de Pulsos o de la tablatura: repite ese compás. **Mayús+clic** en otro: repite hasta él.
- Arrastrando en **Recorrido** (la barra de la canción): repite ese trozo. Un clic sin arrastrar salta allí.
- Se quita con la **✕**.

**Mezcla** (en el ordenador)

![Pestaña Mezcla con una canción de Moises](manual/mezcla.png)

- **M** silencia. En **Metrónomo** y **Simulación**, la M en rojo quiere decir apagado: púlsala para encenderlos.
- Con YouTube, mp4 o mp3 hay una sola fila para la canción: **Base**.
- **Metrónomo**: un clic por golpe, con el tempo y el inicio de la pista. Si va descolocado, corrige el inicio con **Sinc.**
- Los volúmenes de Base, Metrónomo y Simulación valen para todas las pistas y se recuerdan solos.

Con una canción de instrumentos separados (Moises) tienes además:

1. **Todo · Sin guitarra · Solo ritmo** (batería y bajo): un toque y cambia, sin parar la música.
2. Una fila por instrumento, con **M**, **S** (deja solo los que tengan la S) y su volumen.
3. **Guardar** guarda la mezcla en la pista; **Cancelar** vuelve a lo guardado.
4. En **⋯**: **Guardar como nueva** (por ejemplo «Ensayo»), **Cambiar nombre**, **Usar siempre esta** (la que se pone al abrir la canción) y **Borrar**.

Una canción nueva empieza con la mezcla **Casa**, sin guitarra: la pones tú. La mezcla también vale en Simular y en Grabaciones. En Mi pista suena todo.

**Herramientas**

- **🎸 Sim**: la app toca el ejercicio sobre la base. Su volumen está en **Mezcla**. En el móvil, la mezcla y las herramientas están en el **⚙**.
- **Intervalos / Notas**: qué se escribe en el mástil.
- **Funciones de los acordes**: enseña u oculta el grado y la función bajo cada acorde de Pulsos.
- **Última vuelta a ciegas**: en la última vuelta el mástil se apaga (verás **MODO OÍDO**). En una pista sin ejercicio no hace nada.
- **↺ Compás · Línea · Vuelta**: vuelve al principio de eso.
- **⏺ Grabar** y **▶ Escuchar**.
- **Sinc.**: ajusta si las luces van antes o después que la música. Se guarda con **Guardar** y se deshace con **Cancelar**.

**Guitar Pro.** Si la pista tiene un archivo Guitar Pro (se elige en Mi pista), abajo sale **Tablatura Guitar Pro**:

- Marca el compás que suena y avanza sola. Un clic en un compás hace un bucle.
- **▶ Vídeo | 🎼 Guitar Pro**: elige qué suena. Con Guitar Pro suena el archivo. Solo en Práctica.
- **🎚 Pistas del Guitar Pro**: cada instrumento con **🔇** silenciar, **⭐** solo y volumen. Pulsa su nombre para ver su tablatura. **Notas − +** cambia el tamaño. **✓ Hecho** vuelve a la tablatura. La voz empieza silenciada.

**El mástil sigue a: Ejercicio | Tablatura** (en la cabecera del Mástil, solo si la pista tiene Guitar Pro):

- **Ejercicio**: lo de siempre, tu posición y tu línea.
- **Tablatura**: el mástil enseña lo que toca la guitarra del archivo. Lo que suena, en oscuro (rojo si es la fundamental), con halo naranja y su cuerda iluminada. Lo demás del compás, en claro. Lo siguiente, con un aro naranja de puntos. La leyenda de debajo lo dice así.
- En un **bend** se lee el grado al que llega, con una flecha detrás («2↑»); si llega a la fundamental, sale en rojo. Las notas apagadas (x) no se pintan.
- Al lado eliges **qué guitarra** (cambia también la de la tablatura) y **Acorde entero** o **Solo la nota aguda**.
- Se ven 11 trastes, y solo se mueven cuando lo que suena no cabe. Con la tablatura plegada, un marco naranja en el mástil pequeño dice qué trozo estás viendo.
- La app elige sola: con **Guitar Pro** sonando, Tablatura; con **Vídeo**, Ejercicio. Si lo cambias tú, manda lo tuyo hasta que cambies de ejercicio. No se guarda nada.
- Con el vídeo, va tan bien como esté sincronizada la tablatura (Mi pista › Guitar Pro).
- Si sale **⚠**, el archivo usa otra afinación o cejilla: los trastes son buenos, pero los grados no.

![El mástil siguiendo la tablatura (con una tablatura de ejemplo)](manual/mastil-tablatura.png)

### Práctica en el móvil

En el teléfono, Práctica tiene su propia pantalla: el mástil ocupa casi todo. Tumbado sale horizontal y de pie, vertical; cambia solo al girar y la música no se para.

![Práctica en el móvil, tumbado](manual/practica-movil.png)

![Práctica en el móvil, de pie](manual/practica-movil-de-pie.png)

**La barra de arriba**, de izquierda a derecha:

- **El vídeo**, en pequeño. También vale tocarlo para reproducir o parar.
- **▶ / ❚❚**: reproducir y pausa.
- **1x**: la velocidad. Cada toque la cambia: 1x, 0,75x, 0,5x, 0,25x y vuelta a 1x.
- **Los compases de la fila**, con sus golpes y la tarea de cada uno. En rojo, la primera nota; en oro, la última. Toca uno y sale el dibujo del acorde. De pie van en una segunda línea. La función del acorde se ve aquí como una franja de color.
- **V1**: la vuelta en la que estás y su fila. Tócalo para ir a otra vuelta, poner un bucle, mover la barra del tiempo o mirar otra posición.
- **↻ bucle**: repite la vuelta entera que suena. Otro toque lo quita. El de una sola fila está en **V1**.
- **⚙**: todo lo demás.

**Debajo de la barra** está la frase (un trozo por compás) y la posición. Si no cabe, tócala y se lee entera. Un compás antes de cambiar de posición sale la siguiente: «→ P2».

**Abajo**, una tira con las vueltas: toca una y vas a ella. Si son más de 12, desliza el dedo. Si la canción tiene una sola vuelta muy larga (como Sultans of Swing), la tira va por filas.

**En ⚙** están: elegir ejercicio, Simular, Grabar y Escuchar, Tablatura, ✓ Hecho hoy, vídeo grande, Camino, Mi pista, Biblioteca, Grabaciones, Ajustes, Manual, la mezcla (Base, Metrónomo y Simulación) y, en **Más herramientas**, el resto: Sim, Notas o Intervalos, las funciones de los acordes, última vuelta a ciegas, volver al principio del compás, línea o vuelta, Sinc. y la ayuda. Con Guitar Pro salen también sus pistas y «Suena el vídeo» o «Suena el Guitar Pro».

### El mástil

![Práctica con el mástil vertical](manual/practica-vertical.png)

Se elige **Horizontal** o **Vertical** en la barra de arriba o en Ajustes. El vertical aprovecha mejor las pantallas bajas. En el móvil este ajuste no manda en Práctica: tumbado sale horizontal y de pie, vertical.

**Qué colores ves**

- **Rojo**: la **primera** nota de la línea (la del primer compás).
- **Amarillo**: la **última** (la del último compás).
- **Azul**: la nota de un compás de en medio.
- En los compases de **acorde, tríada, arpegio, pentatónica o escala**, la fundamental va en rojo y el resto en palosanto (un marrón rojizo).
- En un compás de **silencio** el mástil se atenúa.
- En un compás de **nota guía**, un círculo naranja discontinuo con flecha marca adónde va esa nota en el acorde siguiente.
- **Gris**: el fondo, o sea la escala, el acorde o su tríada dentro de tu posición. Con los fondos por capas y con dedos, los colores son otros (abajo).
- **Puntos pequeños**: el resto de la escala por todo el mástil, para no perderte.
- **Borde grueso y halo**: la nota del golpe que toca. Su cuerda se ilumina.
- **Círculo de borde discontinuo**: nota de paso. Con el fondo «Acorde» o «Tríada», la línea libre pasa a veces por notas que no son del acorde; se dibujan solo mientras suenan.
- Si una nota es a la vez principio y final, se ve roja y en el último golpe pasa a amarilla.

**Las 5 posiciones.** El número dice la forma del acorde que hay dentro: **1 = E, 2 = D, 3 = C, 4 = A, 5 = G**. En la 1, la fundamental está en la 6.ª cuerda. En La menor, la posición 1 son los trastes 4 a 8. Los modos (dórica, mixolidia…) se numeran igual: el número y la forma son los de la caja de la pentatónica del mismo tono.

**Cuando vas a cambiar de posición.** En el último compás antes del cambio, el mástil enseña las dos:

- **Azul continuo**: la de ahora. **Azul discontinuo**: la siguiente, con sus notas tenues.
- **Aro azul**: **notas puente**. Están en las dos posiciones: pasa por ellas.
- La cabecera del Mástil lo dice: «ahora → posición 2, trastes 7-10».
- En **Pulsos**, si la fila tiene más de una posición, debajo de los compases se ve cuál toca (**P1**, **P2**).

Si las dos no caben en los 11 trastes, la siguiente se ve en el mástil largo.

![Último compás en la posición 1: en discontinuo, la posición 2](manual/dos-posiciones.png)

**Capas: tríada → pentatónica → escala.** Se eligen en Mis ejercicios, en «Fondo del mástil». En La menor:

| Fondo | Qué ves |
|---|---|
| **Capa 1 · Tríada** | La (rojo), Do y Mi (marrón oscuro) |
| **Capa 2 · Pentatónica** | añade Re y Sol (marrón claro) |
| **Capa 3 · Escala** | añade Si y Fa (crema) |

![Capa 3 en La menor: tríada, pentatónica y escala con su color](manual/capas.png)

Con «Tocar sobre: La canción» se cuentan desde el tono. Con «Cada acorde», desde el acorde que suena, y el mástil cambia con él. En la cabecera del Mástil se ve en qué capa estás.

**Acorde con dedos.** Enseña cómo poner el acorde que suena sin salir de la posición: el número es el **dedo** (1 índice, 4 meñique), la barra gris es la **cejilla** y la **×**, una cuerda que no suena. La frase dice la forma, los trastes y el acorde que viene. Los dibujos salen de **Mis acordes** (Biblioteca), también los de séptima: si cambias uno, cambia aquí. Si en esa posición no cae ninguno de su tipo, se enseña el básico («Am7: se enseña Am»). Los disminuidos no tienen dibujo; si en esa posición no cae ningún m7b5, se ve la escala.

![Acorde con dedos: Dm en la posición 1](manual/acorde-con-dedos.png)

La leyenda de colores sale encima de la frase (en vertical, abajo a la derecha). Si hay muchas vueltas y no cabe, se quita.

**Línea corta o larga.** Si la línea tiene menos compases que la fila, **se repite** hasta llenarla (la última vez puede quedar cortada). Si tiene más, **se corta** y sale un aviso; puedes guardar igual.

**Tocar sobre.** **La canción**: las notas se cuentan desde el tono de la canción. **Cada acorde**: desde el acorde que suena. Cada tarea puede decidirlo por su cuenta en **se cuenta desde** (el tono, el acorde o lo que diga el ejercicio). Si en un compás suenan dos acordes, la tarea sigue al que suena en cada momento.

**Slide, bend y hammer-on**

- Un símbolo junto a la nota dice cómo llegas.
- Con **bend** se marca la nota que **pisas**. Su nombre es el de la nota a la que llegas («5b»), con **1** o **½** (tonos).
- El slide y el bend se ven moverse: el punto se desliza o la cuerda se curva.
- Slide y bend no se hacen en cuerda al aire ni en el traste 1: esa nota se marca sin flecha.
- Si en la posición no se puede hacer la técnica, la app lo avisa.

**Avisos.** Si algo no se puede hacer, sale una ventanita con **Aceptar**. Los «✔ guardado» salen abajo a la derecha.

### Simular

![Pantalla Practicar › Simular](manual/simular.png)

La app toca el ejercicio y lo enseña en el mástil, para que lo oigas antes de tocarlo tú. La pantalla es como la de Práctica, con cuatro paneles.

1. En **Vueltas**, pulsa la vuelta que quieres oír. En su cabecera elige **Toda la vuelta** o una fila (**Fila 1**, **Fila 2**…). Si la canción tiene muchas filas, salen en un desplegable.
2. En **Simulación**, pulsa **▶ Tocar**. El mismo botón es **■ Parar**.

En **Simulación** también tienes:

- **0,5x · 0,75x · 1x:** la velocidad.
- **Repetir:** al llegar al final, vuelve a empezar.
- **Metrónomo | Con la pista:** qué suena de fondo. Con la pista, el vídeo salta a ese sitio y va siempre a 1x. Si el botón está apagado, deja el ratón encima y verás el motivo.

La app toca **la tarea de cada compás** (la nota, el acorde, el arpegio, el lick…).

**Pulsos** enseña hasta 4 compases de la fila que suena, con la tarea de cada uno y la función de su acorde. Los avisos (⚠) salen debajo: púlsalos para leerlos enteros.

**Mástil:** es el mismo de Práctica. La nota que suena lleva un halo naranja y su cuerda se ilumina. Parado, ves la primera línea de lo que has elegido.

Cambiar de vuelta o de fila aquí no mueve la vuelta de Práctica. Si cambias mientras suena, sigue desde el principio de lo elegido.

**En el móvil**, Simular tiene el mástil arriba (el mismo dibujo que Práctica) y debajo **Vuelta** y **Fila**, **▶ Tocar / ■ Parar**, los golpes, la **Velocidad**, **Repetir en bucle** y **Suena** (metrónomo o la base). La pestaña **Vuelta y fila** abre el recuadro con la línea que suena.

### Grabaciones

![Pantalla Practicar › Grabaciones](manual/grabaciones.png)

Las grabaciones del ejercicio abierto, con fecha, vuelta, duración y tamaño:

- **▶ Escuchar**: tu toma suena junto a la base.
- **⬇ Solo guitarra**: guarda tu toma en un archivo.
- **⬇ Guitarra + base**: las mezcla en un WAV. Solo con pistas mp4 o mp3 de la carpeta Videos, o de Moises (los instrumentos que suenen en la mezcla), abriendo con `lanzar.bat` y con tomas a velocidad 1x. Con YouTube no se puede.
- **✕ Borrar**.

Se guardan **en el navegador** y no entran en las copias: exporta las que quieras conservar. La entrada de audio y el retraso se ajustan en **Ajustes › Sonido y grabación**.

### Sesión con amigos

Para tocar con otros mirando todos la misma pantalla (el portátil o una tele), con letra grande. Se abre con el botón **Sesión** de la barra de Practicar. Solo en ordenador. La primera vez abre **Preparar**.

**Preparar la lista**

1. Pulsa **+ Nueva sesión** y ponle nombre. Puedes tener varias y borrarlas (antes pregunta; las canciones siguen en Mi pista).
2. Añade canciones desde **Mis pistas** (hay buscador). Se puede poner la misma dos veces.
3. Ordénalas con **▲ ▼** y quítalas con **✕**. En las de pistas separadas (Moises) eliges su mezcla.
4. Pulsa **Guardar** (abajo). **Cancelar** deja todo como estaba.

![Sesión: preparar la lista](manual/sesion-preparar.png)

Con **▶ Empezar** pasas a tocar.

**Canción rápida**, para una que no está en la app: enlace de YouTube, título, tono, escala y, si quieres, el tempo. Al guardar queda en Mi pista como pista **⚠ Incompleta**. Si ya hay una pista con ese vídeo, te propone usarla.

**Tocar**

![Sesión: la pantalla para tocar](manual/sesion-tocar.png)

- Arriba: por qué canción vais, el título, el tono con su escala y los BPM.
- A la izquierda, el vídeo y la lista (pulsa una canción para ir a ella). En el centro, el acorde de ahora, el que viene y los golpes. A la derecha, la progresión, que avanza sola. Abajo, el mástil con la escala y, en oscuro, las notas del acorde (la fundamental, en rojo).
- **▶ Tocar / Parar** (o la barra espaciadora). **◀ Anterior** y **Siguiente ▶** (o las teclas **← →**) cambian de canción. Al seguir después de parar, vuelve al principio del compás.
- **Desde el principio**, **velocidad** y, con pistas separadas, **mezcla** (lo que cambias aquí vale para ese rato; lo que se guarda se elige en Preparar).
- **Preparar la lista** (para volver a cambiarla), **Pantalla completa** (Esc sale de ella sin cerrar la sesión) y **Salir**, que deja Práctica como estaba.
- Antes del compás 1 hay una cuenta de entrada: sobre el vídeo si tiene música suficiente; si no, primero suena el metrónomo y después arranca.
- Al acabar una canción se para: la siguiente la pones tú.
- Las pistas **«Sin vídeo (solo acordes)»** suenan con su acompañamiento.
- En una canción **sin vídeo ni audio**, **▶ Tocar** pone un metrónomo con el tempo de la pista: cuenta de 4, golpes y, si tiene acordes, la progresión avanza. La velocidad y Parar funcionan igual. Si no tiene tempo, te lo avisa: ponlo en Mi pista.
- **Blues**: si en los acordes la tónica es mayor o de 7.ª, el tono se enseña como mayor (E, no Em), aquí y en el Círculo de quintas.
- Las canciones sin acordes enseñan el tono, sus acordes y el mástil. Sin Internet, o si el vídeo no carga, sale un aviso y los acordes y el mástil se siguen viendo.

Si borras en Mi pista una canción de una sesión, se quita sola de la sesión.

## 3. Mi pista

### La pantalla Mi pista

![Pantalla Mi pista](manual/mi-pista.png)

Todo está en una pantalla, en cuadros de la **A** a la **E**, más uno opcional, **Cifra Club | Guitar Pro**. La letra de cada cuadro está **dorada** si le falta algo y **verde con ✓** si está completo. Cada cuadro tiene su **?**.

**La barra de arriba:** **Pista** (escribe para buscar), **☰ Ver la lista**, **+ Nueva**, **⬇ Exportar**, **Borrar**, **Cancelar** y **Guardar**.

**Para guardar solo hace falta el título.** Si falta algo, la pista queda **⚠ Incompleta · falta B, C…** Una pista incompleta no se puede practicar ni tener ejercicios nuevos.

Los ejercicios de cada pista están en **Biblioteca › Mis ejercicios**.

### A · Canción

Elige la **Fuente del vídeo**, pega el enlace y pulsa **Cargar vídeo**. Rellena **Título**, **Artista**, **Tono**, **Escala principal** y **Duración** (se rellena sola; puedes corregirla).

**Pista sin vídeo (solo acordes)**

Para practicar una progresión sin buscar canción. En **Fuente del vídeo**, marca **Sin vídeo (solo acordes)** y rellena el **Título**, el **Tono**, la **Escala principal**, el **Tempo**, las filas y compases, la progresión y el **Nº de vueltas**. No hay enlace, ni duración, ni «Afinar el inicio»: empieza con 4 golpes de entrada.

En **Acompañamiento** eliges **Batería, bajo y acorde** (muy sencillo, a ritmo recto: no hace shuffle) o **Solo metrónomo**. Pulsa **Guardar**. En Práctica, en el sitio del vídeo sale una carátula con el título, el tono y la progresión, con su ▶ y sus velocidades. Vale también en Simular y en Sesión.

![Práctica en una pista sin vídeo, con la función de cada acorde](manual/sin-video.png)

**Pista desde un mp4 o un mp3 de tu equipo**

1. Copia el archivo en la carpeta **Videos**, dentro de la carpeta de la app.
2. Marca **mp4 del equipo** o **mp3 del equipo** y elígelo. **↻** vuelve a mirar la carpeta.

La app guarda solo el nombre. Sin `lanzar.bat` (web o móvil) hay que elegir el archivo cada vez. Con un mp3 sale una carátula en lugar del vídeo.

**Pista con los instrumentos separados (Moises)**

Moises separa una canción en voz, batería, bajo, guitarra y resto. Solo en el ordenador, abriendo con `lanzar.bat`.

1. En la carpeta **Moises**, dentro de la carpeta de la app, crea una carpeta con el nombre de la canción y copia ahí los archivos que descargas de Moises (mp3, m4a, wav o flac). No hace falta cambiarles el nombre.
2. En **Fuente del vídeo**, marca **Pistas separadas (Moises)**.
3. En **Canción (carpeta Moises)**, elige la carpeta. Si la acabas de copiar, pulsa antes **↻**.
4. La app pone cada archivo en su sitio por el nombre y marca con **✓** los que encuentra. Si se equivoca, cámbialo en el desplegable. Si falta uno, déjalo en **— no hay —**: con uno basta.
5. La **Duración** se rellena sola. Escribe el resto y pulsa **Guardar**.

Suenan todos a la vez, y las velocidades, los saltos y los bucles van como con un mp3. Si sobra algún archivo (un piano, una segunda guitarra), la app lo dice al lado y puedes elegirlo. La app solo lee esos archivos; no los copia ni los cambia. El volumen de cada instrumento se cambia en Práctica, pestaña **Mezcla**.

### B · Tempo

Pon el **Tempo (BPM)** y el **Compás** (casi siempre 4/4).

**Detectar tempo y tono** (con mp4, mp3 o Moises)

![Detectar tempo y tono](manual/detectar.png)

1. Elige el archivo en **A · Canción** y pulsa **Detectar tempo y tono**, en la cabecera del cuadro. Tarda unos segundos; puedes **Cancelar**.
2. **Tempo:** si la app cuenta el doble o la mitad que tú, pulsa **÷2** o **×2**. Después, **Usar**.
3. **Tono:** si hay dudas, debajo sale una segunda opción. Toca encima las dos y elige la que suene bien. **Usar** rellena el Tono y la Escala (mayor o menor natural). Si la escala de la pista es de blues o pentatónica, **Usar** cambia solo el Tono y respeta la escala.
4. Pulsa **Guardar**. Hasta que pulsas **Usar** no cambia nada.

La app dice si lo ve **seguro**, **probable** o **dudoso**. Puede fallar, sobre todo en el tono: compruébalo de oído. Si el tempo sale dudoso, usa **Marcar tempo**. No busca dónde empieza el compás 1: eso se hace en **E · Afinar el inicio**. El audio no sale de tu equipo. Con YouTube el botón no aparece, porque el navegador no deja oír su audio. Tampoco vale para archivos de más de 15 minutos.

También puedes sacar el tempo a mano, y con YouTube es la única manera:

- **B1 · Aproximado**: con la pista sonando, pulsa **Marcar tempo** en cada golpe, 8 veces o más.
- **B2 · Exacto**: **⏱ Calcular tempo**. Haz antes el B1.

**Calcular tempo, paso a paso**

1. Dale al play y pulsa **● Aquí es el golpe 1** (o la tecla **T**) justo en el golpe 1 de un compás, el que quieras.
2. Deja pasar muchos compases y marca otro golpe 1. Puedes añadir más marcas.
3. Mira el número de compás de cada marca. La app lo pone sola; corrígelo si está mal.
4. Pulsa **Usar estos valores**: rellena el tempo y el inicio, sin guardar todavía.

Si con cinco marcas o más los números salen mal, la app propone otros: **Usar estos números**.

### C y D · Forma y progresión

**C · Forma y vueltas**

- **Filas** × **Compases/fila**: un blues de 12 compases es 3 × 4.
- **Nº de vueltas**: debajo, la app dice si **coincide** con la duración del vídeo o cuántas debería haber.
- **Cómo se sincronizan los acordes con el vídeo**: **Compases fijos** (bases con tempo regular) o **Marcar los cambios sobre el vídeo** (grabaciones reales).

**D · Progresión**

- Pulsa una casilla y elige a su derecha **Raíz**, **Tipo** y **Bajo**.
- **+ 2.º acorde**, **Igual que el anterior** o **Vaciar**.
- Con el tono y la escala puestos, bajo cada acorde sale su **grado y su función** (tónica en rojo, subdominante en verde, dominante en morado).
- **Escribir o pegar como texto (avanzado)**: compases separados por **|**, o un texto de Cifra Club. De Cifra Club pone un compás por acorde: revisa la cuadrícula.
- **Posición del mástil del acorde**: solo si tienes activado el mástil del acorde en Ajustes (ese mástil solo se ve en Práctica en el móvil o la tableta).

**Sustituir un acorde** (solo en pistas sin vídeo)

1. Pulsa el compás y después **Sustituir**.
2. Sale una lista de acordes que pueden ir en su lugar, cada uno con su motivo y las notas que comparte con el original.
3. **▶ Comparar** toca el acorde anterior, el original y el siguiente, y luego lo mismo con el nuevo.
4. **Usar** lo pone en la cuadrícula, con **● sin guardar**. Mientras no guardes, **↺ El original** lo deshace.

![Sustituir el A7 de una progresión en La menor](manual/sustituir.png)

### E · Afinar el inicio

Aquí ajustas en qué segundo empieza el compás 1. Mira las bolitas **1 2 3 4**: la **1** debe encenderse con el golpe fuerte. Corrige con **−1 golpe**, **−100 … +100**, **+1 golpe** o **Inicio = aquí**. La E se pone verde al tocar el inicio y guardar.

### Cifra Club | Guitar Pro (opcional)

- **Cifra Club**: pega el texto, pulsa **Leer** y **Usar esta canción**.
- **Guitar Pro**: **Abrir archivo…**. El archivo se copia en la carpeta **guitarpro**, junto a **Videos**. Luego, **Sincronizar con el vídeo**.

**Si el archivo trae compases de entrada**, pon en **El compás 1 de la pista es el … del archivo** el número en el que empieza la música y pulsa **Guardar**.

### Sincronizar la tablatura Guitar Pro

![Sincronización de la tablatura Guitar Pro](manual/guitar-pro.png)

Primero abre el archivo en **Mi pista › Guitar Pro** y pulsa **Sincronizar con el vídeo**. No pulses Cancelar entre medias.

**Con «Marcar» (lo más rápido)**

1. En **Compás que vas a marcar** deja uno que empiece con un golpe claro (por ejemplo, el 5).
2. Dale al play y, justo cuando empiece, pulsa **⏱ Marcar el compás 5** o la **barra espaciadora**.
3. La app propone otro compás lejano. Márcalo igual.
4. La app rellena **Desfase** y **Velocidad de la tablatura**. Pruébalo y pulsa **Guardar**.

- Con tres marcas o más calcula lo que mejor encaja. **✕** quita una marca.
- Si la barra espaciadora no responde, has pulsado dentro del vídeo: haz clic fuera.

**A mano:** con **±0,1** o **±0,01** del **Desfase**. Si esperas al acorde, **+**; si ya ha sonado, **−**. Si va bien al principio y mal al final, falla la **velocidad**.

### Cómo cuadrar los tiempos de una pista

Para que las luces coincidan con la música:

1. Pon el vídeo lento (0,25x o 0,5x). Pausa en el **primer golpe del primer acorde** y pulsa **Inicio = aquí**.
2. Si la luz va un golpe entero desplazada, **+1 golpe** o **−1 golpe**.
3. Afina en marcha: primero ±100, luego ±20 y ±10. **Luz antes que la música → +. Luz después → −.**
4. Mira a mitad de canción. Si se desvía cada vez más, falla el **tempo**: usa **⏱ Calcular tempo**.
5. **Guarda**. Desde Practicar puedes retocarlo con **Sinc.**

## 4. Biblioteca

Todas las pestañas tienen la misma cabecera, en dos filas. Arriba: **Mis ejercicios · Mis objetivos · Mis líneas · Mis licks · Mis acordes · Mis arpegios** y **?**. Debajo:

- Un **desplegable en tabla** con buscador. Su pie, **☰ Ver la lista** (no está en acordes ni en arpegios), abre la lista con filtros; en ella, pulsa un título de columna para ordenar.
- **+ Nuevo**.
- **RC** (referencias cruzadas): **dónde se usa y qué usa** lo que tienes abierto. Pulsa una fila para ir allí.
- **⧉ Duplicar**, **Borrar**, **Cancelar** y **Guardar**.

No se puede borrar lo que está en uso: la app te dice quién lo usa. Duplicar un objetivo, una línea, un lick, un acorde o un arpegio crea una copia sin guardar.

### Mis ejercicios

![Mis ejercicios](manual/mis-ejercicios.png)

**El código.** Un ejercicio con objetivo tiene un código como **O1-3**: objetivo 1, el tercero que se creó (no es la dificultad). Delante se ve el nivel: **N1 · O1-3**. Lo pone la app. Un número borrado no se reutiliza. El código solo cambia si cambias el objetivo (la app avisa al guardar).

**La ficha** tiene nombre, pista, objetivo y «dominado cuando», con **▶ Practicar** y **▶ Simular**. La pista solo se elige al crear el ejercicio.

**Vista: Tabla | Paletas**

**Tabla** («El ejercicio de un vistazo»): una columna por vuelta. Las filas son **Tocar sobre**, **Escala**, **Fondo del mástil**, **Posición**, **Cuerdas** y **Fila 1, 2, 3…** Cada una tiene su **?** con un ejemplo. Arriba solo se elige la vuelta; los cambios se hacen debajo.

**Debajo de la tabla defines la vuelta elegida:**

- A la izquierda, lo de toda la vuelta. En una fila, **=** quiere decir «como la vuelta»; si eliges otra cosa sale **◆**.
- A la derecha, la **línea** de cada fila. Lo que cambies respecto a Mis líneas sale en malva con **✎**.
- Pulsa una fila o una casilla y cámbiala debajo: la **línea**, la **posición** y la tarea de cada compás. Al lado o debajo se ve en el mástil.
- Botones: **▶ Simular esta vuelta**, **Igual que la anterior**, **Copiar hasta el final** y **Vuelta libre** (solo la escala).

**La fila, compás a compás.** La línea se abre en tarjetas como las de Mis líneas, con el acorde de la pista en cada una.

![Una fila abierta compás a compás: los cambios hechos solo en este ejercicio, en malva](manual/mis-ejercicios-compases.png)

- Puedes **cambiar la tarea de un compás solo en este ejercicio**. Sale en malva con **✎**, dice «Era: …» y **↺** lo devuelve a lo de Mis líneas. Mis líneas no se toca.
- **La frase.** Cada tarjeta tiene **su trozo de la frase**, que la app propone según la tarea y el acorde. Escribe encima para cambiarlo (se pone malva). Con **↺** o dejándolo vacío vuelve el estándar; **↺ Volver a la estándar** (abajo) los devuelve todos. Si cambias una tarea, los trozos que no hayas tocado se actualizan solos. Si eliges **otra línea** para la fila, los cambiados se borran.
- Si la línea es **más larga** que la fila, sale un aviso (los compases que sobran no se tocan). Si es **más corta**, avisa de que se repite.

**Una fila, varias líneas.** En **Casillas** eliges **Fila entera**, **Cada 2 compases** o **Cada compás**. Partirla no cambia lo que suena: sirve para cambiar de línea o de posición a mitad de la fila.

![Las casillas de cada fila: dos de ellas en la posición 2](manual/mis-ejercicios-casillas.png)

- Borde de puntos y **=**: la casilla toca lo mismo que su fila.
- **◆ P2**: esa casilla se toca en otra posición.
- Pulsa el **nombre de la fila** para cambiar lo que heredan sus casillas.
- **Volver a lo de la fila** quita lo propio de una casilla. **Poner igual en las 3 filas** copia la fila en las demás de la vuelta.

*Ejemplo:* fila de 4 compases en **Cada 2 compases**: los dos primeros en la posición 1 y los dos últimos en la posición 2.

Si juntas casillas, queda la primera de cada grupo. Si se pierde algo distinto, la app avisa antes.

Si la casilla o la fila siguiente cambia de posición, en el mástil se ven las dos (la siguiente, en discontinuo).

**La fila se queda una copia de la línea.** Si la cambias aquí, solo cambia este ejercicio. Si cambias la línea en Mis líneas, los ejercicios ya hechos no cambian. Para deshacerlo todo, vuelve a elegir la línea.

**Paletas** (para diseñar): elige un valor de la **Paleta de vuelta** o la **Paleta de línea** y toca una casilla (una fila) o **Vuelta N** (entera). La Paleta de línea elige qué línea (de Mis líneas) lleva cada fila; para cambiar la tarea compás a compás usa la vista Tabla. **Tocar sobre**, **Escala** y **Fondo** van siempre a la vuelta entera. **Pintar todo** lo aplica a todas y **↶ Deshacer** vuelve un paso.

**Para saber**

- **Igual que la anterior** hereda todo de la vuelta de antes (se ve en apagado, con «↓ igual»).
- Las líneas recomendadas por el objetivo salen primero, con **★**.
- **+ Nuevo ejercicio** pide pista, objetivo y nombre.

### Mis objetivos

![Mis objetivos](manual/mis-objetivos.png)

Cada objetivo tiene **Nombre**, **Cómo debe sonar** y **Dominado cuando**. A la derecha, sus **líneas recomendadas**: ordénalas con **↑ ↓**, ábrelas con **Ver la línea**, quítalas con **✕ Quitar** (no borra la línea) o añade con **+ Añadir línea**. Debajo se ve qué ejercicios lo usan.

### Mis líneas

![Mis líneas: una línea de cuatro compases, cada uno con su tarea](manual/mis-lineas.png)

Una **línea** dice **qué hacer en cada compás**, no dónde: eso lo pone cada vuelta. **F** es la fundamental (en el mástil es el «1»).

**Panel «Línea»**

- **Nombre** y **Compases de la línea**, de 1 a 8, con **−** y **+**.
- Una **tarjeta por compás**. Arriba eliges la tarea; debajo, sus campos, los golpes en los que suena y una frase que dice lo que hay que hacer.

| Tarea | Qué haces en ese compás |
|---|---|
| **Nota** | Vas a una nota, en el golpe que digas, llegando directa o con slide, bend (½ o 1 tono) o hammer-on |
| **Nota guía** | Vas a la 3.ª o a la 7.ª del acorde; el mástil marca con una flecha adónde va en el acorde siguiente (**G3**, **G7**) |
| **De nota a nota** | Empiezas en una y terminas en otra dentro del compás |
| **Acorde** | El acorde, una vez o cada golpe. Puede ser el de la posición o una tríada cerrada |
| **Tríada** | Sus tres notas, subiendo, bajando, las dos cosas o como quieras. «Por la posición» o «Cerrada» en tres cuerdas, junta o nota a nota |
| **Arpegio con 7.ª** | Las notas del acorde, de una en una |
| **Pentatónica** / **Escala** | La pentatónica del acorde o la escala de la canción |
| **Lick** | Uno de Mis licks |
| **Libre** | Improvisas sobre la escala (**L**). Puedes pedirte un bend, un slide o un hammer-on |
| **Silencio** | No tocas |

- Casi todas dejan elegir **se cuenta desde**: el tono, el acorde que suena o el ejercicio.
- El **código** se crea solo, un trozo por compás (por ejemplo «F → Ac → 5b → Arp»; «4…5b» es de nota a nota).

No se pueden guardar dos líneas iguales. El **?** trae un ejemplo de cada tarea.

**Panel «Vista previa»**: al pulsar una tarjeta, el mástil enseña su tarea. Elige **Pista** (da el tono y la escala) y **Posición**; **▶ Escuchar** recorre los compases y marca la tarjeta que suena.

**RC** dice qué ejercicios y objetivos usan la línea. Cambiar una línea no cambia los ejercicios que ya la tenían.

### Mis licks

![Mis licks](manual/mis-licks.png)

Cada lick tiene un código (**K-001**, K-002…) que no cambia ni se reutiliza.

- **Panel «Lick»**: **Nombre**, **Escala**, **Tonalidad**, **Posición** y **Duración** (1 o 2 compases). Al cambiar tonalidad o posición, las notas se mueven solas.
- **Panel «Ritmo y tablatura»**: elige el ritmo de cada golpe, pulsa una casilla y pon su técnica y duración. También **Silencio**, **Borrar nota**, **Deshacer** y **Borrar todo**.
- **Panel «Mástil»**: con una casilla elegida, **pulsa en el mástil** y la nota se pone. **⤢ Todo el mástil** enseña más trastes. **▶ Escuchar** toca el lick.

Para usarlo, en **Mis líneas** pon en un compás la tarea **Lick** y elígelo. Si dura dos compases, pon «1 de 2» en uno y «2 de 2» en el siguiente. No se puede borrar un lick en uso.

### Mis acordes

![Mis acordes: A-006 (Menor · forma E) visto en A](manual/mis-acordes.png)

Arriba, en **Ver**, eliges **Acordes** o **Tríadas**.

Un acorde es una **forma de dedos**: un **tipo** (mayor, menor, 7, m7, maj7 o m7b5) y una **forma** (E, D, C, A o G). No tiene tono: el mismo dibujo, movido por el mástil, vale para los 12. Vienen 30, con códigos **A-001** a **A-030** (a los dos m7 añadidos al final les falta la quinta, y el m7b5 de forma G no lleva la fundamental en el bajo: es a propósito).

- **Ver en**: el tono en el que lo ves. No cambia el acorde.
- **Dibujo y dedos**: el traste y el dedo de cada cuerda (1 índice, 4 meñique; **×**, no se toca).
- **Mástil**: pulsa un traste para poner una nota o quitarla. Si la nota no es del acorde, sale un aviso; puedes guardarlo igual.
- **▶ Rasguear** lo toca de golpe; **▶ Nota a nota**, cuerda a cuerda.
- **Las 5 formas**: el mismo acorde en otros sitios del mástil. Pulsa una para abrirla. Si falta, **+ Crear**.

**Ejemplo.** Abre **A-006** (Menor · forma E) y pon **Ver en: A**: es Am con cejilla en el traste 5. Cambia a **C**: el mismo dibujo en el traste 8 es Cm.

**Tríadas.** Son **24 dibujos de tres notas**, con códigos **A-031** a **A-054**: mayor y menor, en cuatro grupos de tres cuerdas vecinas (E-A-D, A-D-G, D-G-B y G-B-e) y con tres inversiones (en el bajo, la fundamental, la tercera o la quinta). Eliges **Tono** y **Mayor | Menor**, pulsas un dibujo y lo ves en el mástil; **▶ Nota a nota y junto** lo toca. Puedes cambiar el nombre y los dedos; las notas no, y no se borran ni se duplican.

![Mis acordes › Tríadas: las doce de La menor](manual/mis-triadas.png)

### Mis arpegios

![Mis arpegios: R-011 (Séptima · forma E) visto en A](manual/mis-arpegios.png)

Un arpegio son **las notas del acorde, una a una**, dentro de una posición de la escala. Tampoco tiene tono. Vienen 30, con códigos **R-001** a **R-030**.

- **Mástil**: el recuadro azul es la posición. Pulsa una nota para quitarla y vuelve a pulsarla para ponerla.
- **Tablatura** y **Recorrido**: subir desde la fundamental, subir y bajar, o todas las notas.
- **▶ Escuchar** lo toca y marca cada nota en el mástil y en la tablatura.
- **Las 5 formas**: pulsa una para abrirla.

**Ejemplo.** Abre **R-011** (Séptima · forma E) con **Ver en: A** y pulsa **▶ Escuchar**: oyes A7 en la posición 1. Con **Ver en: D** oyes D7: el mismo dibujo, movido por el mástil.

En **RC** ves en qué ejercicios sale y su **pareja**: el acorde y el arpegio del mismo tipo y la misma forma.

## 5. Ajustes

![Pantalla Ajustes](manual/ajustes.png)

**Mástil** y **Sonido y grabación** se guardan juntos, con **Guardar** o **Cancelar**.

**Mástil**

- **Tema**: **Claro** u **Oscuro** (para tocar con poca luz).
- **Nombres de las notas**: C-D-E o Do-Re-Mi.
- **Mástil del acorde**: mostrarlo o no.
- **Orientación del mástil**: Horizontal o Vertical.
- **Estilo de las posturas**: abiertos, cejilla o jazz sencillo. Vale para todas las pistas.

**Sonido y grabación**

- **Entrada de la guitarra** (**🔍 Buscar entradas**).
- **Retraso de la grabación (ms)**.
- **Guía: cómo dejar bien el sonido**, plegada abajo.

**Copias y pistas** (se hacen al pulsar, sin Guardar)

- **Guardar copia completa**: un archivo con todo. Hazla antes de cambios grandes.
- **Recuperar copia completa**: **sustituye todo** lo que hay (antes guarda una copia automática).
- **Exportar todas las pistas**, **Importar JSON** y **Pegar texto**: mueven pistas. Importar añade, no borra.

Las grabaciones no entran en las copias.

## 6. Si algo no va

| Síntoma | Causa y solución |
|---|---|
| Al dar al play te lleva a YouTube o da error | No pulsaste **Cargar vídeo**, o abriste `index.html` con doble clic. Usa `lanzar.bat` |
| «El vídeo no se puede reproducir aquí» | El dueño no deja ponerlo fuera de YouTube (pon otro enlace), o YouTube pide «confirmar que no eres un bot». En Edge: Configuración › Privacidad › Prevención de seguimiento › Excepciones › añade `http://localhost:8000` (o la dirección web) y pulsa Ctrl+F5 |
| «No encuentro … en la carpeta videos» | Copia el archivo en la carpeta **Videos** y pulsa **↻**, o elige otro |
| «No encuentro la carpeta…» o «No está en la carpeta…» (Moises) | Copia la carpeta o el archivo que dice en **Moises** y pulsa **↻** en Mi pista › A · Canción. Los demás instrumentos suenan igual |
| En una canción de Moises no se oye la guitarra | La mezcla «Casa» la silencia. En Práctica › **Mezcla**, pulsa **Todo** |
| No sale «Pistas separadas (Moises)» | Abre la app con `lanzar.bat`. Si ya lo haces, cierra la ventana negra y ábrela otra vez |
| Te pide elegir otra vez el mp4 o mp3 | Sin `lanzar.bat` la app no guarda el archivo: elígelo en Mi pista › A · Canción |
| La pista sale «⚠ Incompleta» | Rellena los cuadros que dice y pulsa **Guardar** |
| La luz va adelantada o retrasada | Mi pista › **E · Afinar el inicio**, o **Sinc.** en Práctica (ver capítulo 3) |
| La luz se desvía cada vez más | El tempo no es exacto: usa **⏱ Calcular tempo** |
| No me deja guardar la pista | Falta el título, o hay un tempo fuera de 30–300, vueltas fuera de 1–200 o un acorde mal escrito |
| Sale «No se está guardando: la ventana negra está cerrada» | Abre `lanzar.bat`. Lo que tienes en pantalla no se pierde: se guarda solo y el aviso se quita. No borres los datos del navegador mientras tanto |
| La página no carga | Cerraste la ventana negra: vuelve a abrir `lanzar.bat`. En la web, mira la conexión |
| No veo las funciones nuevas | Recarga con **Ctrl+F5** (Mac: **Cmd+Mayús+R**) |
| No oigo la guitarra o no graba | Ajustes › **Guía: cómo dejar bien el sonido** y **🔍 Buscar entradas** |
| Al escucharme voy retrasado o adelantado | Ajusta el **Retraso de la grabación** (súbelo si vas atrasado) |
| Mis grabaciones han desaparecido | Estaban en el navegador: si cambias de navegador o borras sus datos, se pierden |
| La tablatura va bien al principio y se tuerce | Falla la velocidad: usa **⏱ Marcar** con un compás lejano |
| No carga la tablatura Guitar Pro | El archivo tiene que estar en la carpeta **guitarpro**, con el mismo nombre que en Mi pista. No hace falta internet |
| He perdido algo | Ajustes › **Recuperar copia completa** |

**Usarla en el móvil.** Hay que publicar la app en una web (guía en `PUBLICAR-EN-MOVIL.txt`). Pasa tus pistas con **Exportar** en el ordenador e **Importar JSON** en el móvil. La pantalla de Práctica es otra: está contada en «Práctica en el móvil». Su **⚙** lleva a los demás menús (y **✕** vuelve a la Práctica). Detectar tempo y tono está en ⚙ › Mi pista › B · Tempo. Diseñar ejercicios es cosa del ordenador: en el móvil Biblioteca y Mi pista son sobre todo para mirar. *Este modo solo se ha probado simulando el móvil en un ordenador.*

**Limitaciones conocidas**

- La app no oye el vídeo: tono, tempo, inicio y acordes los das tú.
- La tablatura usa un solo desfase y una sola velocidad: si el tempo de la grabación varía mucho, no lo seguirá.
- YouTube no baja de 0,25x.
- La simulación suena a sintetizador.
