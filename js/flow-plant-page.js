/* Flows: plant page, "Today" photo view, timelapse, and photo diagnostics. */

const IC = {
  info: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500v.1" stroke-linecap="round"/></svg>',
  gallery: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 16 5-5 4 4 3-3 6 6"/></svg>',
  warn: '<span class="warn" aria-hidden="true">!</span>',
};
const infoBtn = (act) => `<button class="f-info" type="button" data-act="${act}" aria-label="${L('Информация', 'Ақпарат', 'Info')}">${IC.info}</button>`;
const plantName = (p) => t(p.name, state.lang);
const alertText = (p) => L(`У ${plantName(p) === 'Толик' ? 'Толика' : plantName(p)} солнечный ожог!`, `${plantName(p)} өсімдігінде күн күйігі!`, `${plantName(p)} has sunburn!`);
const alertBody = () => L('Убери его с подоконника и проверь через 3 дня состояние листьев', 'Оны терезе алдынан алып тастап, 3 күннен кейін жапырақтарды тексеріңіз', 'Move it off the windowsill and check the leaves in 3 days');

/* ---------- Plant page ---------- */

SCREENS['plant'] = (id) => {
  const p = PLANT_BY_ID[id]; flowCtx.plant = id;
  const hero = p.id === 'tolik' ? poseArt('mascot-tomato-sad', 'svg', 'pose--hero') : art(p.file, 'pg-hero');
  const taskRow = (k, ru, kz, en) => `<li><button class="pg-task ${state.done[k] ? 'is-done' : ''}" type="button" data-act="pg-task" data-id="${k}"><span class="pg-task__ic">${art('task-icon-' + k + '.svg')}</span><b>${L(ru, kz, en)}</b>${ICONS.chev}</button></li>`;
  return {
    top: true,
    html: `${backBtn()}${infoBtn('pg-info')}
      <div class="pg-title"><h1>${plantName(p)}</h1><small>${t(p.species, state.lang)}</small></div>
      ${p.alert ? `<div class="pg-alert"><div><b>${alertText(p)}</b><p>${alertBody()}</p></div>${IC.warn}</div>` : ''}
      <div class="pg-meta"><span class="pg-ic pg-ic--add">+</span><span class="pg-ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#272727" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/></svg></span><span class="pg-ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#272727" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8"/></svg></span><span class="pg-ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#272727" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="7" r="2.500"/><circle cx="6" cy="17" r="2.500"/><path d="m8 8.500 12 8M8 15.500l12-8"/></svg></span><span class="pg-sun">${ICONS.sun}</span></div>
      <div class="pg-hero">${hero}</div>
      <div class="pg-bar"><i style="width:54%"></i></div><p class="pg-days">${L('~30 дней до урожая', '~30 күннен кейін өнім', '~30 days to harvest')}</p>
      <div class="pg-actions"><button class="round-btn" type="button" data-go="timelapse:1" aria-label="${L('Таймлапс', 'Таймлапс', 'Timelapse')}">${IC.gallery}</button>
        <button class="f-btn f-btn--light pg-check" type="button" data-go="diag-camera">${L('Проверить состояние по фото', 'Фото арқылы күйін тексеру', 'Check condition by photo')}</button></div>
      <div class="pg-tasks-head"><h2>${L('Задачи', 'Тапсырмалар', 'Tasks')}</h2><small>${L('на сегодня', 'бүгінге', 'for today')}</small></div>
      <ul class="pg-tasks">${taskRow('transplant', 'Пересадить', 'Көшіру', 'Transplant')}${taskRow('water', 'Полить', 'Суару', 'Water')}${taskRow('prune', 'Обрезать', 'Кесу', 'Prune')}</ul>`,
  };
};
const flowCtx = { plant: 'tolik' };
ACTIONS['pg-info'] = () => flow.open('plant-today');
ACTIONS['pg-task'] = (b) => { flow.close(); showTab('home'); openSheet(b.dataset.id); };

SCREENS['plant-today'] = () => {
  const p = PLANT_BY_ID[flowCtx.plant];
  return { bg: 'photo', html: `${backBtn()}<h1 class="f-title f-title--bar">${L('Сегодня', 'Бүгін', 'Today')}</h1>${infoBtn('pg-info')}
    <div class="pg-alert pg-alert--over"><div><b>${alertText(p)}</b><p>${L('Светлые сухие пятна на краях листьев — скорее всего прямое солнце. Растение пока в норме, но нужно убрать с подоконника и обработать.', 'Жапырақ жиегіндегі ашық құрғақ дақтар — көбіне тікелей күн. Өсімдік әзірге қалыпты, бірақ оны терезе алдынан алып, өңдеу керек.', 'Light dry spots on the leaf edges are most likely direct sun. The plant is fine for now, but move it off the windowsill and treat it.')}</p></div>${IC.warn}</div>`,
    onShow: (el) => { el.style.backgroundImage = `url(${PH}plant-today-photo.jpg)`; } };
};

/* ---------- Timelapse: 9 photos, tap right / left, plays by itself ---------- */

const TL_N = 9;
SCREENS['timelapse'] = (n) => {
  const i = +n;
  const last = i === TL_N;
  return { bg: 'photo', html: `<div class="tl-bar">${Array.from({ length: TL_N }, (_, k) => `<i class="${k < i ? 'is-on' : ''}"></i>`).join('')}</div>
      ${backBtn()}<h1 class="f-title f-title--bar">${L('Таймлапс', 'Таймлапс', 'Timelapse')}</h1>${infoBtn('tl-info')}
      <button class="tl-zone tl-zone--l" type="button" data-act="tl-step" data-d="-1" aria-label="${L('Предыдущее фото', 'Алдыңғы фото', 'Previous photo')}"></button>
      <button class="tl-zone tl-zone--r" type="button" data-act="tl-step" data-d="1" aria-label="${L('Следующее фото', 'Келесі фото', 'Next photo')}"></button>
      ${last ? `<div class="f-bottom">${fButton(L('Вернуться назад', 'Артқа оралу', 'Go back'), 'data-back')}</div>` : ''}`,
    onShow: (el) => {
      el.style.backgroundImage = `url(${PH}timelapse-step-${i}.jpg)`;
      if (!last) flow.after(2600, () => ACTIONS['tl-step']({ dataset: { d: 1 } }));
    } };
};
ACTIONS['tl-step'] = (b) => {
  const cur = +document.querySelector('#flow').dataset.arg || 1;
  const next = Math.max(1, Math.min(TL_N, cur + +b.dataset.d));
  if (next !== cur) flow.replace('timelapse:' + next);
};
ACTIONS['tl-info'] = () => showToast('toast.demo');

/* ---------- Diagnostics ---------- */

const diagPhoto = (extra = '') => `<img class="dg-photo ${extra}" src="${PH}diag-result-photo.jpg" alt="">`;
const diagRow = (n, t1, t2) => `<li class="f-row"><span class="f-row__n">${n}</span><span class="f-row__t"><b>${t1}</b><small>${t2}</small></span>${ICONS.chev}</li>`;

SCREENS['diag-pick'] = () => ({
  top: true, html: `${backBtn()}<h1 class="f-title f-title--bar">${L('Какое растение беспокоит?', 'Қай өсімдік алаңдатады?', 'Which plant is worrying you?')}</h1>
    <ul class="dg-plants">${PLANTS.map((p) => `<li><button class="dg-plant" type="button" data-act="diag-plant" data-id="${p.id}"><span class="dg-plant__av">${plantAvatar(p)}</span><span><b>${plantName(p)}</b><small>${t(p.species, state.lang)}</small></span>${ICONS.chev}</button></li>`).join('')}</ul>`,
});
ACTIONS['diag-plant'] = (b) => { flowCtx.plant = b.dataset.id; flow.open('diag-camera'); };

SCREENS['diag-camera'] = () => ({
  bg: 'photo', html: `${backBtn()}<h1 class="f-title f-title--bar">${L('Диагностика', 'Диагностика', 'Diagnostics')}</h1>${infoBtn('tl-info')}
    <div class="dg-frame">${['tl', 'tr', 'bl', 'br'].map((c) => `<i class="scan__c scan__c--${c} dg-c"></i>`).join('')}<i class="scan__glass"></i></div>
    <div class="f-bottom">${fButton(L('Сделать снимок', 'Суретке түсіру', 'Take a photo'), 'data-go="diag-analyze"')}</div>`,
  onShow: (el) => { el.style.backgroundImage = `url(${PH}plant-today-photo.jpg)`; },
});

SCREENS['diag-analyze'] = () => ({
  top: true, html: `${backBtn()}<div class="dg-wrap">${diagPhoto()}<span class="dg-spin"></span>
    <h1 class="f-title f-title--left dg-h">${L('Анализируем фото', 'Фотоны талдаудамыз', 'Analysing the photo')}</h1>
    <p class="dg-p">${L('Ищем признаки ожога, болезней и вредителей. Обычно это занимает несколько секунд.', 'Күйік, ауру және зиянкестердің белгілерін іздейміз. Әдетте бірнеше секунд кетеді.', 'Looking for signs of burns, disease and pests. It usually takes a few seconds.')}</p>
    <div class="dg-prog"><i></i></div><small class="dg-pct" id="dg-pct">${L('Готово', 'Дайын', 'Done')} 0%</small></div>
    <div class="f-bottom">${fButton(L('Отменить', 'Бас тарту', 'Cancel'), 'data-back', 'text')}</div>`,
  onShow: (el) => {
    const bar = el.querySelector('.dg-prog i'); const pct = el.querySelector('#dg-pct'); let v = 0;
    const tick = () => { v += 10; bar.style.width = v + '%'; pct.textContent = `${L('Готово', 'Дайын', 'Done')} ${v}%`; if (v >= 100) flow.replace(consumeFail() ? 'diag-error' : 'diag-result'); else flow.after(260, tick); };
    flow.after(260, tick);
  },
});

SCREENS['diag-result'] = () => ({
  top: true, html: `${backBtn()}<div class="dg-wrap dg-wrap--res">${diagPhoto()}
    <span class="pill pill--warn">${IC.warn} ${L('Нужен уход', 'Күтім қажет', 'Needs care')}</span>
    <h1 class="f-title f-title--left dg-h">${L('Солнечный ожог', 'Күн күйігі', 'Sunburn')}</h1>
    <small class="dg-conf">${L('Уверенность 86% — высокая', 'Сенімділік 86% — жоғары', 'Confidence 86% — high')}</small><div class="dg-prog dg-prog--bar"><i style="width:75%"></i></div>
    <h2 class="dg-h2">${L('Что сделать', 'Не істеу керек', 'What to do')}</h2>
    <ul class="f-rows">${diagRow(1, L('Убрать с подоконника', 'Терезе алдынан алу', 'Move off the windowsill'), L('на 2–3 дня', '2–3 күнге', 'for 2–3 days'))}${diagRow(2, L('Проверить листья', 'Жапырақтарды тексеру', 'Check the leaves'), L('через 3 дня', '3 күннен кейін', 'in 3 days'))}${diagRow(3, L('Обработать мягким раствором', 'Жұмсақ ерітіндімен өңдеу', 'Treat with a mild solution'), L('по желанию', 'қалауыңызша', 'optional'))}</ul></div>
    <div class="f-bottom">${fButton(L('Добавить задачи', 'Тапсырмаларды қосу', 'Add tasks'), 'data-go="diag-saved"')}${fButton(L('Это выглядит неверно', 'Бұл дұрыс емес сияқты', 'This looks wrong'), 'data-go="diag-low"', 'text')}</div>`,
});

SCREENS['diag-low'] = () => ({
  top: true, html: `${backBtn()}<div class="dg-wrap dg-wrap--res">${diagPhoto()}
    <span class="pill pill--yellow">${IC.warn} ${L('Низкая уверенность · 42%', 'Сенімділік төмен · 42%', 'Low confidence · 42%')}</span>
    <h1 class="f-title f-title--left dg-h">${L('Не уверены в результате', 'Нәтижеге сенімсізбіз', 'Not sure about the result')}</h1>
    <p class="dg-p">${L('Фото получилось тёмным и размытым. Сделайте новый снимок.', 'Фото күңгірт әрі бұлыңғыр шықты. Жаңа сурет түсіріңіз.', 'The photo is dark and blurry. Take a new one.')}</p>
    <ul class="f-rows">${diagRow(1, L('При дневном свете', 'Күндізгі жарықта', 'In daylight'), L('без вспышки', 'жарқылсыз', 'no flash'))}${diagRow(2, L('Лист — в центре кадра', 'Жапырақ — кадр ортасында', 'Leaf in the centre'), L('на расстоянии 20–30 см', '20–30 см қашықтықта', 'from 20–30 cm away'))}${diagRow(3, L('Держите телефон ровно', 'Телефонды тік ұстаңыз', 'Hold the phone steady'), L('пока идёт фокус', 'фокус жүріп жатқанда', 'while it focuses'))}</ul></div>
    <div class="f-bottom">${fButton(L('Сделать новое фото', 'Жаңа фото түсіру', 'Take a new photo'), 'data-go="diag-camera"')}${fButton(L('Выбрать из галереи', 'Галереядан таңдау', 'Choose from gallery'), 'data-act="demo-toast"', 'light')}</div>`,
});

SCREENS['diag-error'] = () => ({
  html: `${backBtn()}<div class="f-center f-center--mascot">${poseArt('mascot-tomato-sad', 'svg', 'pose--fail')}
    <span class="pill pill--bad pill--c">${ICONS.cross} ${L('Ошибка анализа', 'Талдау қатесі', 'Analysis error')}</span>
    <h1 class="f-title f-title--sm">${L('Не получилось<br>проанализировать', 'Талдау<br>мүмкін болмады', 'Could not<br>analyse')}</h1>
    <p class="f-sub">${L('Проверьте интернет и попробуйте ещё раз. Фото сохранено, повторять съёмку не нужно.', 'Интернетті тексеріп, қайта көріңіз. Фото сақталды, қайта түсірудің қажеті жоқ.', 'Check your connection and try again. The photo is saved, no need to retake it.')}</p></div>
    <div class="f-bottom">${fButton(L('Повторить', 'Қайталау', 'Retry'), 'data-act="diag-retry"')}${fButton(L('Вернуться', 'Оралу', 'Back'), 'data-close', 'light')}</div>`,
});
ACTIONS['diag-retry'] = () => flow.replace('diag-analyze');

SCREENS['diag-saved'] = () => {
  const p = PLANT_BY_ID[flowCtx.plant] || PLANT_BY_ID.tolik;
  return { top: true, html: `${backBtn()}<div class="dg-wrap dg-wrap--saved"><img class="dg-thumb" src="${PH}plant-today-photo.jpg" alt=""><p class="dg-saved">${L('Запись сохранена!', 'Жазба сақталды!', 'Entry saved!')}</p>
    <div class="pg-alert"><div><b>${alertText(p)}</b><p>${L('Светлые сухие пятна на краях листьев — скорее всего прямое солнце. Растение пока в норме, но нужно убрать с подоконника и обработать.', 'Жапырақ жиегіндегі ашық құрғақ дақтар — көбіне тікелей күн. Өсімдік әзірге қалыпты.', 'Light dry spots on the leaf edges are most likely direct sun. The plant is fine for now.')}</p></div>${IC.warn}</div>
    <small class="dg-new">${L('новые задачи', 'жаңа тапсырмалар', 'new tasks')}</small>
    <div class="dg-task"><span class="dg-task__plus">+</span><b>${L('Убрать с подоконника на 2–3 дня', 'Терезе алдынан 2–3 күнге алу', 'Move off the windowsill for 2–3 days')}</b><span class="dg-task__xp">50 exp</span></div></div>
    <div class="f-bottom">${fButton(`${L('Принять задачу', 'Тапсырманы қабылдау', 'Accept the task')} &nbsp; + 10 exp`, 'data-act="diag-accept"')}</div>` };
};
ACTIONS['diag-accept'] = () => { state.xp += 10; saveState(); flow.close(); showTab('home'); refresh(); showToast('toast.taskAdded'); };

document.querySelector('[data-diag]').addEventListener('click', () => flow.open('diag-pick'));
