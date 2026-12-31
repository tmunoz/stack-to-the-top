<p align="center">
  <a href="README.md"><b>🇬🇧 Read in English</b></a> &nbsp;|&nbsp; <b>🇪🇸 Español</b>
</p>

# Apila hasta la cima

Un juego arcade retro para el navegador. Detén los bloques justo encima de la torre, llega a la cima y gana un premio: **una pregunta que tú eliges**.

El juego está en español y en inglés. Empieza en inglés: pulsa el botón **ES** de arriba para cambiarlo.

<p align="center">
  <img src="images/gameplay.gif" width="300" alt="Una partida completa: los bloques se apilan fila a fila hasta ganar y reclamar el premio mayor">
</p>

**Ir a:** [Cómo se juega](#cómo-se-juega) · [Imágenes](#imágenes) · [Pon tus propias preguntas](#pon-tus-propias-preguntas) · [Pon tu juego en internet](#pon-tu-juego-en-internet) · [Si algo falla](#si-algo-falla)

## Cómo se juega

- Pulsa **Espacio**, haz clic en el tablero o toca la pantalla para detener los bloques.
- Los bloques que quedan fuera de la torre se pierden, y la siguiente fila tendrá menos.
- En las filas marcadas con **UN BLOQUE MENOS** pierdes uno más. Si te quedas sin bloques, se acaba el juego.
- En la fila 11 aseguras el **premio menor**. En la 15 ganas el **premio mayor**. Solo se puede ganar uno por partida.
- Pulsa **M** para quitar o poner el sonido, y usa el botón **ES / EN** para cambiar de idioma.

## Imágenes

| Inicio | Apilando | Premio menor asegurado |
|:---:|:---:|:---:|
| <img src="images/es/start.png" width="250" alt="Pantalla de inicio con las luces de espera y el texto Pulsa Espacio"> | <img src="images/es/playing.png" width="250" alt="Una torre con un solo bloque moviéndose encima"> | <img src="images/es/minor-secured.png" width="250" alt="La fila 11 iluminada con el mensaje Premio menor asegurado"> |

| Ganar el premio menor | Ganar el premio mayor | Responder la pregunta |
|:---:|:---:|:---:|
| <img src="images/es/minor-prize.png" width="250" alt="Ventana que dice Ganaste el premio menor, con el botón Reclamar premio"> | <img src="images/es/major-prize.png" width="250" alt="Ventana que dice Ganaste el premio mayor sobre un tablero lleno de luces"> | <img src="images/es/major-question.png" width="250" alt="Chispas alrededor de una pregunta de sí o no"> |

## Pon tus propias preguntas

No necesitas saber programar. Vas a cambiar algunos textos en **un solo archivo**, y puedes hacerlo todo desde el navegador.

> [!IMPORTANT]
> Cualquiera que pueda ver tu copia de este proyecto puede leer tus preguntas y tu correo. Si son una sorpresa, o son privados, usa la opción **En tu computadora** de abajo y no publiques los archivos en internet.

### Paso 1: Consigue tu propia copia

- **En GitHub** (lo mejor si quieres un enlace para compartir): inicia sesión en GitHub, pulsa **Fork** en la parte de arriba de esta página y luego **Create fork**.
- **En tu computadora:** pulsa el botón verde **Code**, luego **Download ZIP**, y descomprime el archivo.

### Paso 2: Abre el archivo de las preguntas

El archivo se llama **`prizes.js`** y está dentro de la carpeta **`scripts`**.

- **En GitHub:** en tu copia, abre `scripts`, luego `prizes.js`, y pulsa el icono del **lápiz** (✏️) para editarlo.
- **En tu computadora:** ábrelo con el Bloc de notas (Windows) o TextEdit (Mac).

### Paso 3: Cambia los textos

Verás un bloque para el premio menor (`minor`) y otro para el premio mayor (`major`). Dentro de cada uno, `es` es lo que se ve en español y `en` en inglés. Este es el premio menor en español:

```js
es: {
    question: "¿Compartirías tu última porción de pizza?",
    yesMessage: "¡Eso es amistad de verdad!",
    subject: "¡Gané el premio menor!",
    body: "¡Hola!\n\nLlegué al premio menor y mi respuesta es SÍ.",
},
```

| Línea | Qué es |
|---|---|
| `question` | La pregunta de sí o no que recibe quien gana |
| `yesMessage` | Lo que dice el juego cuando responde **Sí** |
| `subject` | El asunto del correo. Solo se usa si [pones tu correo](#paso-4-opcional-recibe-las-respuestas-por-correo) |
| `body` | El mensaje del correo. Solo se usa si pones tu correo |

**Cambia solo las palabras que están entre comillas.** Por ejemplo, para invitar a alguien al cine:

```js
es: {
    question: "¿Quieres ir al cine conmigo?",
    yesMessage: "¡Genial! Yo llevo las palomitas.",
    subject: "¡Sí al cine!",
    body: "¡Hola!\n\nMi respuesta es SÍ.\n\nPasa a buscarme a: [escribe aquí la dirección]\nHora: [escribe aquí la hora]",
},
```

Haz lo mismo con el otro premio, y también con `en`, porque se puede cambiar de idioma y el juego empieza en inglés.

**Tres reglas para que el juego siga funcionando:**

1. Deja las comillas `"` a los dos lados y la coma `,` al final de cada línea.
2. No uses comillas dobles dentro de tu texto. Escribe `'hola'` en vez de `"hola"`.
3. Para empezar una línea nueva en el correo, escribe `\n`. Escríbelo dos veces, `\n\n`, para dejar una línea en blanco. No pulses Enter dentro de las comillas.

### Paso 4 (opcional): Recibe las respuestas por correo

Cerca del principio del mismo archivo, busca esta línea:

```js
const PRIZE_EMAIL = PLACEHOLDER_EMAIL
```

Cambia `PLACEHOLDER_EMAIL` por tu dirección entre comillas:

```js
const PRIZE_EMAIL = "tu.nombre@example.com"
```

Ahora **Sí** abre la app de correo de quien ganó con tu `subject` y tu `body` ya escritos, y solo tiene que enviarlo. El juego le pide que lo envíe, así que `yesMessage` ya no aparece.

Si te saltas este paso, no se abre ningún correo y quien gana ve tu `yesMessage`.

### Paso 5: Guarda

- **En GitHub:** pulsa **Commit changes**, y otra vez para confirmar.
- **En tu computadora:** guarda el archivo.

### Paso 6: Mira cómo queda

Abre `index.html` en tu navegador, o el enlace de tu juego si ya está [en internet](#pon-tu-juego-en-internet). No hace falta ganar para ver tus preguntas:

1. En una computadora, pulsa **F12** y abre la pestaña **Console** (Consola). En Mac, pulsa **Opción + Comando + J** en Chrome.
2. Escribe esta línea y pulsa **Enter**. Es posible que el navegador te pida escribir antes una frase para permitir pegar texto.

```js
prize = "minor"; showPrize()
```

3. Pulsa **Reclamar premio** para ver tu pregunta, y respóndela. Para ver la otra, recarga la página y usa `"major"` en vez de `"minor"`.

### Otros textos que puedes cambiar

Están en **`scripts/texts.js`**, también en español (`es`) y en inglés (`en`). Valen las mismas tres reglas.

| Línea | Qué es |
|---|---|
| `noAnswer` | Lo que dice el juego cuando responde **No** (igual para los dos premios) |
| `won` | "¡Ganaste el premio menor!" y "¡Ganaste el premio mayor!" |
| `title` | El nombre que aparece arriba en el juego |

## Pon tu juego en internet

GitHub puede darle un enlace gratis a tu copia:

1. En tu copia, abre **Settings** y luego **Pages**.
2. En **Source**, elige **Deploy from a branch**.
3. En **Branch**, elige **main** y **/ (root)**, y pulsa **Save**.
4. Espera uno o dos minutos y recarga la página para ver tu enlace.

Cada vez que cambies un texto, espera uno o dos minutos y recarga tu juego para verlo.

## Si algo falla

- **El tablero está en blanco o no pasa nada:** seguramente falta una comilla o una coma en el último texto que cambiaste. Compáralo con los ejemplos de arriba.
- **No veo mi cambio:** recarga la página y comprueba que cambiaste el idioma que estás viendo.
- **"Sí" no abre el correo:** el dispositivo necesita una app de correo configurada. Quien ganó puede pulsar **Copiar mensaje** y enviarlo a mano.

## Para desarrolladores

No hay nada que instalar ni compilar: abre `index.html`. Las reglas y la velocidad están en `scripts/main.js`, el dibujo en `scripts/art.js`, y los sonidos, todos generados por código, en `scripts/sounds.js`.

<p align="center">
  <a href="README.md"><b>🇬🇧 Read in English</b></a>
</p>
