# Kawaii quiz: from a photo of a lesson to an illustrated quiz

[Français](README.md) · [English](README.en.md) · [Español](README.es.md)

Take a photo of a lesson, ask the AI of your choice to turn it into a quiz (the prompt is provided), paste its reply: the page builds an **illustrated quiz with a mascot that can be read aloud**. The result is a single HTML file that works offline, with no account and no server.

**Try the online demo: [https://ddeval.github.io/lesson-to-quiz/](https://ddeval.github.io/lesson-to-quiz/)** — or open `index.html` in a browser. Three examples are in `examples/`, with the matching test lessons in `lessons/`.

## AI is a tool, it does not replace the adult

This project comes from a parent who is also a teacher. The AI prepares a draft quiz; **the adult is the one who knows the child**: they read the quiz, fix what is wrong and support the pupil. That is why the page has a "My tip" field: if the AI does not find a good way to remember the lesson, you write it yourself, with the child. Always read a quiz before giving it out: an AI can be wrong (a date, a false tip).

## How it works (3 steps)

1. **Copy the prompt** shown by the page, then paste it into an AI (Claude, ChatGPT, Gemini…) with the photo of the lesson.
2. **Paste the AI's reply** into the page (a JSON block), and optionally write your own tip.
3. **Create the quiz**: preview, then download an `.html` file to give to the child (double-click to open it).

The prompts are also in `prompts/` (French, English, Spanish), for example to use them without the page.

## Three languages

The page, the quiz and the prompt exist in **French, English and Spanish**. The FR · EN · ES switch is at the top of the page; the quiz language can differ from the interface language (Settings). The lesson in the photo can be in another language than the quiz: the AI translates. The examples show it: the lessons in `lessons/` are in French, and the quizzes are in French, English and Spanish.

## Voice

The 🔊 button uses your browser's voices. **Microsoft Edge** offers nice natural voices (look for "Natural" or "Online" in the list); in Chrome and Firefox they sound more robotic. The quiz has a menu to choose the voice, and speed and pitch settings are in the page.

## Mascot and customization

The default mascot can be replaced by an image of your choice (shrunk to 256 px, it stays in your browser). The **Customize the mascot** section writes a prompt to create a mascot with an image AI (a truck, a dog, a football…). It rejects words that describe a person or a child, but this filter is not foolproof.

> **Do not share your child's image with an AI.** Start from an animal, an object or a drawing.

## Privacy and good practice

- The page **collects no data**: no server, no analytics, no font or image loaded from the Internet. Settings are saved in your browser (local storage).
- Reading aloud depends on your browser. With some "Online" voices (Edge, Chrome), **the text being read may be sent to the browser's speech service** (Microsoft or Google). So do not put personal data in a quiz.
- The AI step happens on the service of your choice, under its own terms: check its settings (use of conversations for training, etc.). Do not upload photos of children, pupils' names or information about third parties.
- A textbook lesson belongs to its publisher: to share a quiz publicly, use your own lessons or freely reusable content. The lessons in `lessons/` were written for this project.
- In a school, check with your institution before using an AI tool with pupils.

## Option: n8n + Telegram workflow

For the curious, `n8n/code-node-quiz.js` is the code of an n8n "Code" node: a photo sent on Telegram, analysed by Gemini, becomes a quiz sent back on Telegram. It is a technical demo, not needed to use the project. Never publish your API keys. Open the file with a text editor (double-clicking it on Windows would run it).

## Limits

- Multiple-choice quizzes only.
- Mostly tested with Gemini: other AIs may format their reply differently (the page cleans Markdown and fake emojis, but the reply must contain the requested JSON).
- The tips suggested by the AI are sometimes weak or wrong: read them.
- Accessibility (screen readers, custom contrast) has not been tested.

## Licence

- **Code** (`index.html`, `n8n/`): MIT licence, see [LICENSE](LICENSE).
- **Contents** (READMEs, `prompts/`, `examples/`, `lessons/`): CC BY 4.0, see [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
- **The Shana mascot image is not covered** by these licences (all rights reserved).
