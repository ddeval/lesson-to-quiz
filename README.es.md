# Quiz kawaii: de la foto de una lección a un quiz ilustrado

[Français](README.md) · [English](README.en.md) · [Español](README.es.md)

Haz una foto de una lección, pide a la IA que prefieras que la convierta en un quiz (el prompt viene incluido) y pega su respuesta: la página crea un **quiz ilustrado, con una mascota, que se puede escuchar en voz alta**. El resultado es un solo archivo HTML que funciona sin conexión, sin cuenta y sin servidor.

**Prueba la demo en línea: [https://ddeval.github.io/lesson-to-quiz/](https://ddeval.github.io/lesson-to-quiz/)** — o abre `index.html` en un navegador. Hay tres ejemplos en `examples/`, con las lecciones de prueba correspondientes en `lessons/`.

## La IA es una herramienta, no reemplaza al adulto

Este proyecto nació de un padre que también es docente. La IA prepara un borrador de quiz; **el adulto es quien conoce al niño o a la niña**: lee el quiz, corrige lo que esté mal y acompaña al alumno. Por eso la página tiene un campo «Mi consejo»: si la IA no encuentra una buena forma de recordar la lección, la escribes tú, con el niño. Lee siempre un quiz antes de entregarlo: una IA puede equivocarse (una fecha, un consejo falso).

## Cómo funciona (3 pasos)

1. **Copia el prompt** que muestra la página y pégalo en una IA (Claude, ChatGPT, Gemini…) junto con la foto de la lección.
2. **Pega la respuesta** de la IA en la página (un bloque JSON) y, si quieres, escribe tu propio consejo.
3. **Crea el quiz**: vista previa y descarga de un archivo `.html` para dárselo al niño (doble clic para abrirlo).

Los prompts también están en `prompts/` (francés, inglés y español), por ejemplo para usarlos sin la página.

## Tres idiomas

La página, el quiz y el prompt existen en **francés, inglés y español**. El selector FR · EN · ES está arriba en la página; el idioma del quiz puede ser distinto del de la interfaz (Ajustes). La lección de la foto puede estar en otro idioma distinto del quiz: la IA traduce. Los ejemplos lo muestran: las lecciones de `lessons/` están en francés y los quizzes en francés, inglés y español.

## Voz

El botón 🔊 usa las voces de tu navegador. **Microsoft Edge** ofrece voces naturales muy buenas (busca «Natural» u «Online» en la lista); en Chrome y Firefox suenan más robóticas. El quiz tiene un menú para elegir la voz, y los ajustes de velocidad y tono están en la página.

## Mascota y personalización

La mascota por defecto se puede reemplazar por una imagen de tu elección (se reduce a 256 px y se queda en tu navegador). La sección **Personalizar la mascota** escribe un prompt para crear una mascota con una IA de imágenes (un camión, un perro, un balón de fútbol…). Rechaza las palabras que designan a una persona o a un niño, pero este filtro no es infalible.

> **No compartas la imagen de tu hijo o hija con una IA.** Parte de un animal, un objeto o un dibujo.

## Privacidad y buenas prácticas

- La página **no recoge ningún dato**: no hay servidor, ni analítica, ni tipografías o imágenes cargadas desde Internet. Los ajustes se guardan en tu navegador (almacenamiento local).
- La lectura en voz alta depende de tu navegador. Con algunas voces «Online» (Edge, Chrome), **el texto leído puede enviarse al servicio de voz del navegador** (Microsoft o Google). No pongas datos personales en un quiz.
- El paso con la IA se hace en el servicio que elijas, con sus propias condiciones: revisa sus ajustes (uso de las conversaciones para entrenar, etc.). No subas fotos de niños, nombres de alumnos ni información sobre terceros.
- Una lección de un libro de texto pertenece a su editorial: para compartir un quiz públicamente, usa tus propias lecciones o contenidos de libre reutilización. Las lecciones de `lessons/` se escribieron para este proyecto.
- En un centro educativo, consulta con la institución antes de usar una herramienta de IA con alumnos.

## Opción: flujo de n8n + Telegram

Para los curiosos, `n8n/code-node-quiz.js` es el código de un nodo «Code» de n8n: una foto enviada por Telegram, analizada por Gemini, se convierte en un quiz devuelto por Telegram. Es una demostración técnica, no hace falta para usar el proyecto. No publiques nunca tus claves de API. Abre el archivo con un editor de texto (con doble clic en Windows se ejecutaría).

## Límites

- Solo quizzes de opción múltiple.
- Probado sobre todo con Gemini: otras IA pueden dar formato distinto a su respuesta (la página limpia el Markdown y los emojis falsos, pero la respuesta debe contener el JSON pedido).
- Los consejos que propone la IA a veces son flojos o erróneos: léelos.
- No se ha probado la accesibilidad (lectores de pantalla, contrastes personalizados).

## Licencia

- **Código** (`index.html`, `n8n/`): licencia MIT, véase [LICENSE](LICENSE).
- **Contenidos** (README, `prompts/`, `examples/`, `lessons/`): CC BY 4.0, véase [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
- **La imagen de la mascota Shana no está cubierta** por estas licencias (todos los derechos reservados).
