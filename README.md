# TEF Connectors Lab — V2

A lightweight, mobile-friendly Progressive Web App for practising French connectors for TEF Canada – Expression écrite.

## What it practises
- Connectors in short, natural narrative sentences inspired by TEF Section A.
- Contextual equivalents: select all expressions that can replace the target connector in that sentence.
- Function groups: select all applicable categories (chronology, addition, explanation/cause, contrast, consequence, conclusion).
- Sentence translations, feedback, group filters, a connector reference library and progress tracking.
- Dedicated V2 lesson and 8-question drill distinguishing cause (why?) from consequence (what happened as a result?).
- Sentences deliberately practise narrative language, especially passé composé and imparfait, with occasional plus-que-parfait and future forms where natural.

## Publish with GitHub Pages
1. Create a new GitHub repository.
2. Upload all files in this folder to the repository root (keep the file names and structure).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then Save.
6. Wait for GitHub Pages to publish and open the URL it provides.

## Install on your phone
- **Android / Chrome:** open the published GitHub Pages URL, then use the browser menu → **Install app** or **Add to Home screen**.
- **iPhone / iPad / Safari:** open the published URL in Safari → Share → **Add to Home Screen**.

The app uses a service worker for offline loading after the first successful visit. Your progress is stored locally in the browser on that device. It is not synced between devices, so avoid clearing the browser's site data if you want to keep your progress.

## Local preview
You can open `index.html` for a quick visual preview, but PWA installation and offline caching require hosting over HTTPS (GitHub Pages provides HTTPS).

## Editing the exercises
Open `app.js`. `GROUPS` defines the connector families and `QUESTIONS` defines the exercises. Each question contains:
- `group`: the main category shown in the question header.
- `target`: connector used in the sentence.
- `sentence`: French sentence; `<mark>` highlights the target.
- `translation`: English meaning.
- `equiv`: all accepted contextual equivalents.
- `options`: choices shown for part 1.
- `functions`: accepted function group(s) for part 2.

Note: connector equivalence depends on context. The accepted choices are intentionally conservative; a connector may be related in meaning but not be a natural grammatical replacement in every sentence.


## V3 — Connector roulette
V3 adds a spinning connector-group roulette. After the wheel selects a group, type five connectors from memory. The review checks spelling (including accents), shows every expected connector with its Spanish translation, and identifies entries that did not match.


### V3.1 update — Connector Roulette
The roulette now uses the exact same six group names and full connector lists as the Connector groups library. The app creates one typing field per connector in the selected group (not a fixed five), and the answer review lists every connector with its Spanish translation and spelling result.
