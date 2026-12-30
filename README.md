# Quiz kawaii : de la photo d'une leçon à un quiz illustré

[Français](README.md) · [English](README.en.md) · [Español](README.es.md)

Photographiez une leçon, demandez à l'IA de votre choix d'en faire un quiz (le prompt est fourni), collez sa réponse : la page fabrique un **quiz illustré, avec une mascotte, qui se lit à voix haute**. Le résultat est un seul fichier HTML, qui fonctionne hors ligne, sans compte et sans serveur.

**Essayer la démo en ligne : [https://ddeval.github.io/lesson-to-quiz/](https://ddeval.github.io/lesson-to-quiz/)** — ou ouvrez `index.html` dans un navigateur. Trois exemples sont dans `examples/`, avec les leçons de test correspondantes dans `lessons/`.

## L'IA est un outil, elle ne remplace pas l'adulte

Ce projet est né d'un parent qui est aussi enseignant. L'IA prépare un brouillon de quiz ; **c'est l'adulte qui connaît l'enfant** : il relit le quiz, corrige ce qui est faux et accompagne l'élève. C'est pourquoi la page propose un champ « Mon astuce » : si l'IA ne trouve pas de bonne astuce pour retenir la leçon, c'est à vous de l'écrire, avec l'enfant. Relisez toujours un quiz avant de le donner : une IA peut se tromper (une date, une astuce fausse).

## Comment ça marche (3 étapes)

1. **Copier le prompt** affiché par la page, puis le coller dans une IA (Claude, ChatGPT, Gemini…) avec la photo de la leçon.
2. **Coller la réponse** de l'IA dans la page (un bloc JSON), et écrire éventuellement votre propre astuce.
3. **Créer le quiz** : aperçu, puis téléchargement d'un fichier `.html` à donner à l'enfant (double-clic pour l'ouvrir).

Les prompts sont aussi dans `prompts/` (français, anglais, espagnol), par exemple pour les utiliser sans la page.

## Trois langues

La page, le quiz et le prompt existent en **français, anglais et espagnol**. Le sélecteur FR · EN · ES est en haut de la page ; la langue du quiz peut être différente de celle de l'interface (Réglages). La leçon photographiée peut être dans une autre langue que le quiz : l'IA traduit. Les exemples le montrent : les leçons de `lessons/` sont en français, les quiz sont en français, en anglais et en espagnol.

## Voix

Le bouton 🔊 utilise les voix de votre navigateur. **Microsoft Edge** propose de belles voix naturelles (repérez « Natural » ou « Online » dans la liste) ; dans Chrome et Firefox elles sont plus robotiques. Le quiz propose un menu pour choisir la voix, et des réglages de vitesse et de hauteur sont dans la page.

## Mascotte et personnalisation

La mascotte par défaut peut être remplacée par une image de votre choix (réduite à 256 px, elle reste dans votre navigateur). La section **Personnaliser la mascotte** écrit un prompt pour créer une mascotte avec une IA d'images (un camion, un chien, un ballon de foot…). Il refuse les mots qui désignent une personne ou un enfant, mais ce filtre n'est pas infaillible.

> **Ne partagez pas l'image de votre enfant avec une IA.** Partez d'un animal, d'un objet ou d'un dessin.

## Vie privée et bonnes pratiques

- La page **ne collecte aucune donnée** : pas de serveur, pas d'analyse d'audience, pas de police ni d'image chargée depuis Internet. Les réglages sont enregistrés dans votre navigateur (stockage local).
- La lecture à voix haute dépend de votre navigateur. Avec certaines voix « Online » (Edge, Chrome), **le texte lu peut être envoyé au service vocal du navigateur** (Microsoft ou Google). Ne mettez donc pas de données personnelles dans un quiz.
- L'étape avec l'IA se fait sur le service de votre choix, avec ses propres conditions : vérifiez ses réglages (utilisation des conversations pour l'entraînement, etc.). N'envoyez pas de photo d'enfant, de nom d'élève ni d'information sur des tiers.
- Une leçon de manuel appartient à son éditeur : pour partager un quiz publiquement, utilisez vos propres leçons ou des contenus librement réutilisables. Les leçons de `lessons/` ont été écrites pour ce projet.
- En classe, voyez avec votre établissement avant d'utiliser un outil d'IA avec des élèves.

## Option : workflow n8n + Telegram

Pour les curieux, `n8n/code-node-quiz.js` est le code d'un nœud « Code » n8n : une photo envoyée sur Telegram, analysée par Gemini, devient un quiz renvoyé sur Telegram. C'est une démonstration technique, pas nécessaire pour utiliser le projet. Ne publiez jamais vos clés d'API. Ouvrez le fichier avec un éditeur de texte (un double-clic sous Windows l'exécuterait).

## Limites

- Quiz à choix multiples uniquement.
- Surtout testé avec Gemini : d'autres IA peuvent formater leur réponse différemment (la page nettoie le Markdown et les faux emojis, mais la réponse doit contenir le JSON demandé).
- Les astuces proposées par l'IA sont parfois faibles ou fausses : relisez-les.
- L'accessibilité (lecteurs d'écran, contrastes personnalisés) n'a pas été testée.

## Licence

- **Code** (`index.html`, `n8n/`) : licence MIT, voir [LICENSE](LICENSE).
- **Contenus** (README, `prompts/`, `examples/`, `lessons/`) : CC BY 4.0, voir [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
- **L'image de la mascotte Shana n'est pas couverte** par ces licences (tous droits réservés).
