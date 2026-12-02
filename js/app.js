/*
 * Rutis: daily care flow.
 *
 *   Home -> tap a task -> bottom sheet with steps -> "Done"
 *        -> reaction screen (+exp) -> "To the next task" -> ... -> "Finish"
 *        -> Home with the "all done" banner
 *
 * The logic follows the Figma prototype (see state.js for the variables).
 */
const $ = (selector) => document.querySelector(selector);

const els = {
  list: $('#task-list'),
  count: $('#tasks-count'),
  xp: $('#xp-value'),
  banner: $('#all-done-banner'),
  scrim: $('#scrim'),
  sheet: $('#sheet'),
  reaction: $('#reaction'),
};

// What is open right now: used to redraw the text after a language change
let openSheetId = null;
let openReactionId = null;
let lastFocus = null;

const tx = (key) => t(key, state.lang);
const unitMl = () => (state.lang === 'en' ? 'ml' : 'мл');

/* ---------- Task data for the screens ---------- */

const TASK_VIEW = {
  transplant: {
    icon: 'transplant',
    title: 'common.transplant',
    subtitle: 'common.tolik',
    late: true,
    steps: ['tasks.prepareNewPot', 'tasks.repotPlant', 'tasks.buryStem'],
    list: null,
  },
  water: {
    icon: 'water',
    title: 'common.water',
    subtitle: 'home.plants6',
    sheetSubtitle: 'common.tolik',
    amount: 200,
    steps: ['tasks.checkSoil', 'tasks.addWater'],
    listTitle: 'tasks.waterAll',
    list: [
      { name: 'tasks.konstantin', avatar: 'konstantin', ml: 300, exp: 5 },
      { name: 'tasks.amigo', avatar: 'amigo', ml: 150, exp: 5 },
      { name: 'tasks.murzik', avatar: 'murzik', ml: 400, exp: 5 },
      { name: 'tasks.vasya', avatar: 'vasya', ml: 200, exp: 5 },
      { name: 'tasks.vovchik', avatar: 'vovchik', ml: 100, exp: 5 },
    ],
  },
  prune: {
    icon: 'prune',
    title: 'common.prune',
    subtitle: 'home.plants2',
    sheetSubtitle: 'common.tolik',
    steps: ['tasks.inspect', 'tasks.removeLower', 'tasks.removeShoots'],
    listTitle: 'tasks.pruneAll',
    list: [{ name: 'tasks.murzik', avatar: 'murzik', exp: 30 }],
  },
};

// Animated illustration of every reaction screen (two poses, see assets.js)
const REACTION_ART = {
  transplant: poseArt('reaction-repot-big-pot', 'svg', 'pose--pot'),
  water: poseArt('reaction-water-plants', 'png', 'pose--water'),
  prune: poseArt('reaction-prune-lemon', 'png', 'pose--prune'),
};

/* ---------- Texts ---------- */

function applyTexts() {
  document.documentElement.lang = state.lang === 'kz' ? 'kk' : state.lang;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = tx(node.dataset.i18n);
  });
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === state.lang));
  });
}

/* ---------- Home ---------- */

function renderHome() {
  els.count.textContent = state.tasksLeft;
  els.xp.textContent = state.xp;
  els.banner.hidden = !allDone();

  els.list.innerHTML = TASK_ORDER.map((id) => {
    const view = TASK_VIEW[id];
    const done = state.done[id];
    return `
      <li>
        <button class="task${done ? ' task--done' : ''}" type="button" data-task="${id}" ${done ? 'disabled' : ''}>
          <span class="task__icon">${art('task-icon-' + view.icon + '.svg')}${view.late ? '<span class="task__alert" aria-hidden="true">!</span>' : ''}</span>
          <span class="task__body">
            <span class="task__title">
              ${tx(view.title)}
              ${view.late ? `<span class="chip-late">${tx('common.yesterday')}</span>` : ''}
            </span>
            <span class="task__sub">${tx(view.subtitle)}</span>
          </span>
          <span class="task__check" aria-label="${tx('a11y.markDone')}">
            ${done
              ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>'
              : `${TASKS[id].exp}<br>exp`}
          </span>
        </button>
      </li>`;
  }).join('');
}

/* ---------- Bottom sheet ---------- */

function stepsHtml(keys) {
  return keys.map((key, i) => `
    <li class="step"><span class="step__num">${i + 1}</span><span class="step__text">${tx(key)}</span></li>`).join('');
}

function sheetListHtml(view) {
  if (!view.list) return '';
  const rows = view.list.map((row) => `
    <li class="row">
      <span class="row__avatar">${plantAvatar(PLANT_BY_ID[row.avatar])}</span>
      <span class="row__body">
        <span class="row__title">${tx(view.title)}${row.ml ? `<span class="chip-ml">${row.ml} ${unitMl()}</span>` : ''}</span>
        <span class="row__sub">${tx(row.name)}</span>
      </span>
      <span class="row__exp">${row.exp}<br>exp</span>
    </li>`).join('');
  return `<p class="sheet__label">${tx(view.listTitle)}</p><ul class="rows">${rows}</ul>`;
}

function renderSheet(id) {
  const view = TASK_VIEW[id];
  const exp = TASKS[id].exp;
  els.sheet.innerHTML = `
    <div class="grabber" aria-hidden="true"></div>
    <header class="sheet__head">
      <span class="sheet__icon">${art('task-icon-' + view.icon + '.svg')}</span>
      <div>
        <h2 class="sheet__title" id="sheet-title">
          ${tx(view.title)}
          ${view.late ? `<span class="chip-late">${tx('common.yesterday')}</span>` : ''}
          ${view.amount ? `<span class="chip-ml">${view.amount} ${unitMl()}</span>` : ''}
        </h2>
        <p class="sheet__sub"><span class="mini-avatar">${plantAvatar(PLANT_BY_ID.tolik)}</span>${tx(view.sheetSubtitle || view.subtitle)}</p>
      </div>
    </header>
    <ol class="steps">${stepsHtml(view.steps)}</ol>
    ${sheetListHtml(view)}
    <button class="btn-primary" type="button" id="sheet-done">${tx('common.done')} &nbsp;+ ${exp} exp</button>
    <button class="sr-close" type="button" id="sheet-close">${tx('a11y.close')}</button>`;
}

function openSheet(id) {
  lastFocus = document.activeElement;
  openSheetId = id;
  renderSheet(id);
  els.scrim.hidden = false;
  els.sheet.hidden = false;
  requestAnimationFrame(() => {
    els.sheet.classList.add('is-open');
    $('#sheet-done').focus();
  });
}

function closeSheet() {
  openSheetId = null;
  els.sheet.classList.remove('is-open');
  els.sheet.hidden = true;
  els.scrim.hidden = true;
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

/* ---------- Reaction screen ---------- */

function renderReaction(id) {
  const left = allDone()
    ? `<p class="reaction__sub">${tx('care.allDone')}</p>`
    : `<p class="reaction__sub">${tx('care.tasksLeft')} <b>${state.tasksLeft}</b></p>`;
  els.reaction.innerHTML = `
    <div class="grabber" aria-hidden="true"></div>
    <div class="reaction__art">${REACTION_ART[id]}</div>
    <p class="reaction__chip">${tx(TASKS[id].reaction)}</p>
    <h2 class="reaction__title" id="reaction-title">${tx('react.done')}</h2>
    ${left}
    <p class="reaction__exp">+ ${TASKS[id].exp} exp</p>
    <button class="btn-primary reaction__btn" type="button" id="reaction-next">
      ${allDone() ? tx('react.finish') : tx('react.next')}
    </button>`;
}

function openReaction(id) {
  openReactionId = id;
  renderReaction(id);
  els.reaction.hidden = false;
  requestAnimationFrame(() => {
    els.reaction.classList.add('is-open');
    $('#reaction-next').focus();
  });
}

function closeReaction() {
  openReactionId = null;
  els.reaction.classList.remove('is-open');
  els.reaction.hidden = true;
}

/* ---------- Events ---------- */

// Tap on a task in the list
els.list.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-task]');
  if (btn) openSheet(btn.dataset.task);
});

// Buttons inside the sheet
els.sheet.addEventListener('click', (e) => {
  if (e.target.closest('#sheet-close')) return closeSheet();
  if (!e.target.closest('#sheet-done')) return;
  const id = openSheetId;
  completeTask(id);          // a second tap changes nothing (see state.js)
  closeSheet();
  renderHome();
  openReaction(id);
});

els.scrim.addEventListener('click', closeSheet);

// Button on the reaction screen: next task or finish
els.reaction.addEventListener('click', (e) => {
  if (!e.target.closest('#reaction-next')) return;
  const next = nextTask();
  closeReaction();
  if (next) openSheet(next);
  else renderHome();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && openSheetId) closeSheet();
});

// Language switch and reset (demo panel)
document.querySelectorAll('[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.lang = btn.dataset.lang;
    saveState();
    refresh();
  });
});

$('#reset-demo').addEventListener('click', () => {
  closeSheet();
  closeReaction();
  resetState();
  refresh();
});

/* ---------- Tabs ---------- */

// Other screens (garden, shop, profile) register their draw function here
const renderers = [];

function showTab(name) {
  if (typeof flow !== 'undefined' && flow.isOpen()) flow.close();
  state.tab = name;
  saveState();
  document.querySelectorAll('[data-screen]').forEach((screen) => {
    screen.hidden = screen.dataset.screen !== name;
  });
  document.querySelectorAll('#tabbar [data-tab]').forEach((btn) => {
    const active = btn.dataset.tab === name;
    btn.classList.toggle('tab--active', active);
    if (active) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
  });
}

$('#tabbar').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-tab]');
  if (btn) showTab(btn.dataset.tab);
});

/* ---------- Message for screens that are not in the demo ---------- */

let toastTimer = null;
function showToast(key) {
  const box = $('#toast');
  box.textContent = tx(key);
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { box.hidden = true; }, 2200);
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-demo]')) showToast('toast.demo');
});

/** Redraws everything that depends on the language or the state. */
function refresh() {
  applyTexts();
  renderHome();
  renderers.forEach((draw) => draw());
  if (openSheetId) renderSheet(openSheetId);
  if (openReactionId) renderReaction(openReactionId);
}
