/*
 * Flows: full-screen screens that open over the tabs (planting, sensor, checkout, ...).
 * Every screen is a function that returns HTML. Buttons use data attributes:
 *   data-go="screen-id"   open another screen        data-back   one step back
 *   data-close            close the whole flow       data-act="name"   run ACTIONS[name]
 * Texts: L('русский', 'қазақша', 'English'), picks the current language.
 */
const L = (ru, kz, en) => [ru, kz, en][LANGS.indexOf(state.lang)];

const SCREENS = {};          // id -> () => { bg, html, onShow }
const ACTIONS = {};          // name -> (button) => void

const ICONS = {
  back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>',
  chev: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',
  check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
  cross: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  sun: '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#FFE03D" stroke-width="9" stroke-linecap="round"><path d="M50 6v14M50 80v14M6 50h14M80 50h14M19 19l10 10M71 71l10 10M81 19 71 29M29 71 19 81"/></g><circle cx="50" cy="50" r="22" fill="#FFE03D"/></svg>',
};

let stack = [];
let timer = null;
const flowEl = () => document.querySelector('#flow');

/** Back button used in the corner of most screens. */
const backBtn = (extra = '') => `<button class="f-back ${extra}" type="button" data-back aria-label="${L('Назад', 'Артқа', 'Back')}">${ICONS.back}</button>`;

function draw(still = false) {
  const id = stack[stack.length - 1];
  const [sid, arg] = id.split(':');
  const def = SCREENS[sid](arg);
  clearTimeout(timer);
  const el = flowEl();
  el.hidden = false;
  el.className = `flow flow--${def.bg || 'dark'} ${def.tabs ? 'flow--tabs' : ''}`;
  el.dataset.screen = sid; el.dataset.arg = arg || '';
  el.style.backgroundImage = '';
  el.innerHTML = `<div class="fs ${def.top ? 'fs--top' : ''} ${still ? 'fs--still' : ''}">${def.html}</div>`;
  // buttons and the back arrow stay on the screen while the content scrolls
  el.querySelectorAll('.f-bottom, .f-back').forEach((n) => el.appendChild(n));
  if (def.onShow) def.onShow(el);
}

const flow = {
  open(id) { stack.push(id); draw(); },
  replace(id) { stack[stack.length - 1] = id; draw(); },
  back() { if (stack.length > 1) { stack.pop(); draw(); } else flow.close(); },
  close() { stack = []; clearTimeout(timer); const el = flowEl(); el.hidden = true; el.innerHTML = ''; },
  after(ms, fn) { clearTimeout(timer); timer = setTimeout(fn, ms); },
  redraw() { draw(true); },
  isOpen() { return stack.length > 0; },
};

document.querySelector('#flow').addEventListener('click', (e) => {
  const t = e.target.closest('[data-go],[data-back],[data-close],[data-act]');
  if (!t) return;
  if (t.dataset.go) flow.open(t.dataset.go);
  else if (t.hasAttribute('data-back')) flow.back();
  else if (t.hasAttribute('data-close')) flow.close();
  else if (t.dataset.act) ACTIONS[t.dataset.act](t);
});

// Language change redraws the open screen
renderers.push(() => { if (flow.isOpen()) draw(); });

document.querySelector('#demo-fail').addEventListener('change', (e) => { state.demoFail = e.target.checked; saveState(); });
renderers.push(() => { document.querySelector('#demo-fail').checked = state.demoFail; });

/** For "scan" screens: true once if the demo switch asks for a failure. */
function consumeFail() { if (!state.demoFail) return false; state.demoFail = false; saveState(); refresh(); return true; }

/* Shared building blocks */
const fButton = (label, attrs, kind = 'primary') => `<button class="f-btn f-btn--${kind}" type="button" ${attrs}>${label}</button>`;
const scanFrame = (inner = '') => `<div class="scan"><i class="scan__c scan__c--tl"></i><i class="scan__c scan__c--tr"></i><i class="scan__c scan__c--bl"></i><i class="scan__c scan__c--br"></i>${inner}</div>`;
