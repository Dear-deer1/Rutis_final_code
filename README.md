# Rutis: daily care (web prototype)

Design-to-code part of the Rutis UX/UI final project (NARXOZ).
Rutis is a mobile app for home growing: app, soil sensor, starter kit and subscription.

This repository contains the web version of the **daily care** flow, the most frequent scenario in the app:

```
Home → tap a task → bottom sheet with steps → "Done"
     → reaction screen (+exp) → "To the next task" → … → "Finish"
     → Home with the "all tasks done" banner
```

Design source: Figma file "rutis – ux-ui NARXOZ" (pages iOS and Android, screens "Главная · 01 Сегодня", "Задачи · 01–06").

## Run

No build step and no backend.

- Open `index.html` in a browser, or
- in VS Code install the *Live Server* extension, right click `index.html` → *Open with Live Server*.

A demo panel on the left (on a phone: top right) switches the language (RU / KZ / EN) and resets the demo.

## Structure

| File | What it does |
|---|---|
| `index.html` | Markup of the home screen, the bottom sheet and the reaction screen |
| `css/reset.css` | Minimal reset of browser defaults, loaded first |
| `css/tokens.css` | Design tokens exported from Figma variables (colours, spacing, radius, fonts, text styles) |
| `css/styles.css` | Styles. Every colour, size and radius uses a token from `tokens.css` |
| `js/i18n.js` | Texts in three languages, same keys as the Figma collection "Localization" |
| `js/state.js` | App state. Repeats the Figma variables `care/tasksLeft`, `care/xp`, `care/*Done` |
| `js/mascots.js` | Small illustrations drawn as SVG in code |
| `js/app.js` | Rendering and events: open sheet, complete task, reaction, language switch |
| `assets/state.reference.json` | Start values of all prototype variables from Figma |

## How Figma maps to code

| Figma | Code |
|---|---|
| Variables collection (colour, spacing, radius, typography) | CSS custom properties in `tokens.css` (`var(--ios-accent-orange)`, `var(--space-16)`) |
| Text styles (`iOS/Title/XL`, …) | CSS classes with the same names (`.ios-title-xl`), sizes are used through `var(--font-size-…)` |
| Localization collection, modes RU / KZ / EN | `STRINGS` in `js/i18n.js` and `data-i18n` attributes |
| Prototype State variables | `state` in `js/state.js` |
| SET_VARIABLE + CONDITIONAL on the "Done" button | `completeTask()`: changes the counter and exp once, a second tap does nothing |
| Overlay (bottom sheet) | `openSheet()` / `closeSheet()` |
| Done state of a task card | class `.task--done` |

## Accessibility

- Buttons are real `<button>` elements, touch targets are at least 48 px.
- The sheet and the reaction screen are dialogs (`role="dialog"`), focus moves into them and returns back; `Esc` closes the sheet.
- Text on orange uses dark ink (contrast 6.2:1), orange text on dark would use `#FF9A7D` (7.2:1).

## Limits

- Only the daily care flow is implemented. Other tabs are shown but disabled.
- Illustrations are simplified vector drawings, not the original Figma artwork.
- Kazakh strings for daily care are drafts and need a native speaker's check.
- No backend: weather, plants and tasks are fixed demo data.

## Tools and sources

- Design: Figma (Montserrat from Google Fonts).
- Code written with the help of an AI assistant (Claude by Anthropic), reviewed and run by the team.
- Icons and illustrations are drawn for this project.


## Flows (added after the first version)

Full-screen flows open over the tabs and are built in `js/flow.js` (a screen is a function that returns HTML; buttons use `data-go`, `data-back`, `data-close`, `data-act`).

| File | What is inside |
|---|---|
| `js/flow-onboarding.js` | language, splash, 3 photo slides, mascots slide, sign in / sign up / email code, 5-question survey, "profile is ready" |
| `js/flow-plant.js` | planting (QR, success, instructions, photo for the archive, QR error) and soil sensor (connect, status, error, instructions) |
| `js/flow-order.js` | product page, checkout (address, contacts, payment), waiting / paid / failed, order history |
| `js/flow-plant-page.js` | plant page, "Today" photo, 9-step timelapse, photo diagnostics (camera, analysis, result, low confidence, error, saved) |

Demo panel: the checkbox "Next scan / payment fails" makes the next QR scan, sensor connection, payment or analysis fail once, so every error screen can be shown. "Show onboarding" replays the first launch.

Illustrations: `assets/illustrations` (PNG/SVG) and `assets/photos` (JPG), named like the frames on the Figma pages "Export · web assets" and "Export · web assets 2".

Not in the demo (a short message appears): community, calendar, notification and privacy settings, achievements, subscription offer, harvest, inventory, filters in the shop.


## Дополнительные экраны

Урожай (трекер, сбор, результат, таймлапс, шеринг), Сообщество, Календарь и погода, Настройки (язык, уведомления, приватность, аккаунт), Достижения, Подписка, Инвентарь — `js/flow-more.js`. Точки входа: Главная (карточки, «Инвентарь»), Профиль (плитки, строка «Сообщество», фото, уровень).

## Android-версия

Папка `android/` — отдельная версия в стиле Material 3 (свой `index.html`, `css/android.css`, `js/app.js`). Общие только данные (`js/data.js`, `js/i18n.js`) и иллюстрации. Есть: главная с задачами, огород, магазин с корзиной и оформлением, страница растения, профиль, заказы, язык, уведомления, подписка, инвентарь, урожай, диагностика. Онбординг, QR-посадка и датчик есть только в iOS-версии.

## Use of AI tools

Claude (Anthropic) was used to help write and test the web code, build the asset export pipeline and draft the brief and the defense slides. Research, the Figma design, product decisions and the choice of flows are the author's work. Other resources: Figma, Google Fonts (ABeeZee, Montserrat, Roboto, Dela Gothic One), GitHub Pages, Playwright (testing).
