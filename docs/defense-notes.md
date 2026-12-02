# Rutis: defense notes (about 12 minutes, 17 slides)

Figma: page "защита · финал (EN)" in the Rutis file. Export: select the 17 frames, Export, PDF (and PPTX if the course asks for it).

| # | Slide | Say (about) | Time |
|---|---|---|---|
| 1 | Cover | Rutis helps beginners grow edible plants at home. | 0:20 |
| 2 | The problem | Two personas, Aigerim and Timur. Plants die because beginners do not know what to do each day. | 0:50 |
| 3 | The solution | One ecosystem: app, soil sensor, starter kit, PRO plan. Goal: a first harvest with no experience. | 0:50 |
| 4 | Process | Seven stages. Six are done; usability testing is next. | 0:40 |
| 5 | Three flows | First launch about 18 screens, daily care about 8, first harvest about 5. | 0:40 |
| 6 | First launch | Language, onboarding, 5-question quiz, personal plan, sensor pairing. | 1:00 |
| 7 | Daily care | Tasks, plant page, photo diagnosis with a confidence level. | 1:00 |
| 8 | Shop and checkout | Cart to payment, including a failed-payment path. | 0:50 |
| 9 | Android | Same flows in Material 3: own colour scheme, FAB, navigation bar, Roboto. | 0:50 |
| 10 | Design system | Tokens in Figma variables and in css/tokens.css under the same names. | 0:50 |
| 11 | Languages and a11y | RU, KZ, EN; contrast 6.2:1 and 4.6:1; targets 48 px and up. | 0:50 |
| 12 | Design to code | Figma to tokens and i18n to a web app without a framework. 67 screens, about 3.3k lines. | 0:50 |
| 13 | Figma to code map | Which Figma part became which file. | 0:50 |
| 14 | Live demo | Open the link and follow the script. Tick "next scan fails" to show the error path. | 2:00 |
| 15 | Limits and next | Nothing is connected to a backend. Kazakh is a draft. Next: usability test. | 0:40 |
| 16 | AI use | Claude helped with code, tests and drafts. The author did research, design and decisions. | 0:30 |
| 17 | Thank you | Questions. | 5:00 |

## Likely questions
- **Why vanilla JS?** No build step, so GitHub Pages serves the files as they are; the screens are data (`SCREENS[id]`), so a framework adds little.
- **How does navigation work?** `js/flow.js` keeps a stack of screen ids. `flow.open(id)` pushes, `flow.back()` pops, and a delegated click handler reads `data-go`, `data-back`, `data-act`.
- **Where is the state?** `js/state.js`, one object saved in sessionStorage. Language, cart, orders, tasks, XP.
- **How are languages done?** `js/i18n.js`, one row per key: `[ru, kz, en]`. Prices use `formatPrice` (₽ for RU, ₸ at ×5 for KZ and EN).
- **What is simulated?** Payment, camera, Bluetooth, AI diagnosis, delivery. Checkbox "next scan fails" makes the next QR scan, sensor connection, payment or analysis fail once.
- **What is different on Android?** Separate `android/` folder with its own HTML, CSS and JS; only data, texts and images are shared.

## Files to submit
- Presentation PDF (and PPTX if required) exported from Figma.
- Link to the deployed demo: https://dear-deer1.github.io/Rutis_final_code/
- Link to the repository: https://github.com/Dear-deer1/Rutis_final_code
- Brief PDF (earlier stage) if it is part of the final package.
- AI-use statement: slide 16 and the section in README.md.
