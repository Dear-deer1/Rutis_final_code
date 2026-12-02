/* Flows: harvest, community, calendar and weather, settings, achievements, subscription, inventory, account. */

const bar = (title, right = '') => `${backBtn()}<h1 class="f-title f-title--bar">${title}</h1>${right}`;
const big = (title) => `<h1 class="m-big">${title}</h1>`;
const prefs = () => (state.prefs = state.prefs || { water: true, feed: true, photo: true, harvest: true, community: false, sound: false, vibro: false, showTask: false, improve: false, geo: true });
const sw = (key, label) => `<button class="m-sw" type="button" role="switch" aria-checked="${prefs()[key]}" data-act="sw" data-k="${key}"><span>${label}</span><i></i></button>`;
ACTIONS['sw'] = (b) => { prefs()[b.dataset.k] = !prefs()[b.dataset.k]; saveState(); flow.redraw(); };
const chev = ICONS.chev;
const row = (icon, title, sub, attrs) => `<li><button class="m-row" type="button" ${attrs}><span class="m-row__ic">${icon}</span><span class="m-row__t"><b>${title}</b><small>${sub}</small></span>${chev}</button></li>`;
const letter = (t) => `<span class="m-av">${t[0]}</span>`;
const tabsRow = (names, cur, act) => `<div class="chips m-tabs">${names.map((n, i) => `<button class="chip" type="button" aria-pressed="${i === cur}" data-act="${act}" data-i="${i}">${n}</button>`).join('')}</div>`;
document.addEventListener('click', (e) => { const o = e.target.closest('[data-open]'); if (o) { e.stopImmediatePropagation(); flow.open(o.dataset.open); } }, true);
document.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const o = e.target.closest && e.target.closest('[data-open][role=button]'); if (o) flow.open(o.dataset.open); } });
const I = {
  globe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
  bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0z"/></svg>',
  lock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V8a4 4 0 0 1 8 0v2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  help: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .9-1 1.700M12 17v.1"/></svg>',
  dl: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v10M8 10l4 4 4-4M5 19h14"/></svg>',
  doc: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/></svg>',
  cam: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 7h3l2-2h6l2 2h3v12H4z"/><circle cx="12" cy="13" r="3.500" fill="#272727"/></svg>',
  drop: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/></svg>',
  leaf: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z"/></svg>',
  cup: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0zM5 5h2v3H5zM17 5h2v3h-2zM11 14h2v4h3v2H8v-2h3z"/></svg>',
  fire: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 3-6 1 1 1 2 1 3 1-3 1-6 2-9z"/></svg>',
  people: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="8.500" cy="8" r="3.500"/><circle cx="16.500" cy="9" r="3"/><path d="M2 20c0-4 3-6.500 6.500-6.500S15 16 15 20zM15.500 14c3 0 6.500 1.700 6.500 6h-5.500c0-2.200-.4-4.300-1-6z"/></svg>',
  play: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  link: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/></svg>',
};

/* ================= Harvest ================= */

SCREENS['harvest'] = () => {
  const grow = [['Вовчик', 'Вовчик', 'Vovchik', 'Зелёный лук', 'Жасыл пияз', 'Green onion', 12], ['Амиго', 'Амиго', 'Amigo', 'Перец чили', 'Чили бұрышы', 'Chili pepper', 21], ['Константин', 'Константин', 'Konstantin', 'Огурец', 'Қияр', 'Cucumber', 34]];
  const days = (n) => L(`Через ${n} дн.`, `${n} күннен кейін`, `In ${n} days`);
  return { tabs: true, top: true, html: `${big(L('Урожай', 'Өнім', 'Harvest'))}
    ${tabsRow([L('Все', 'Барлығы', 'All'), L('Скоро', 'Жақында', 'Soon'), L('Собрано', 'Жиналған', 'Picked')], 0, 'demo-toast')}
    <button class="h-next" type="button" data-go="harvest-ready" style="background-image:linear-gradient(rgba(39,39,39,.78),rgba(39,39,39,.78)),url(${PH}harvest-photo-growing.jpg)">
      <small>${L('Ближайший сбор', 'Жақын жиналым', 'Next harvest')}</small><b>${L('Толик · Помидор черри', 'Толик · Черри қызанақ', 'Tolik · Cherry tomato')}</b>
      <span class="h-next__d">${L('Через 5 дней', '5 күннен кейін', 'In 5 days')}</span><i class="h-bar"><u style="width:75%"></u></i><small>${L('75% созревания', '75% пісу', '75% ripe')}</small></button>
    <h2 class="m-h2">${L('Растут', 'Өсуде', 'Growing')}</h2>
    <ul class="m-rows">${grow.map((g) => row(letter(g[LANGS.indexOf(state.lang)]), `${g[LANGS.indexOf(state.lang)]} · ${g[3 + LANGS.indexOf(state.lang)]}`, days(g[6]), 'data-act="demo-toast"')).join('')}</ul>
    <h2 class="m-h2">${L('Собрано', 'Жиналған', 'Picked')}</h2>
    <ul class="m-rows">${row(letter('М'), L('Мурзик · Мини-лимон', 'Мурзик · Мини-лимон', 'Murzik · Mini lemon'), L('2 мая · 6 шт', '2 мамыр · 6 дана', 'May 2 · 6 pcs'), 'data-act="demo-toast"')}</ul>` };
};
SCREENS['harvest-ready'] = () => ({ top: true, html: `${backBtn()}<div class="h-hero"><img src="${PH}harvest-photo-ready.jpg" alt=""></div>
  <span class="pill pill--ok h-pill">${ICONS.check} ${L('Готов к сбору', 'Жинауға дайын', 'Ready to pick')}</span>
  <h1 class="f-title f-title--left">${L('Толик созрел!', 'Толик пісті!', 'Tolik is ripe!')}</h1>
  <p class="dg-p">${L('Помидоры красные и упругие. Срезайте вместе с плодоножкой, лучше утром, пока не жарко.', 'Қызанақтар қызыл әрі тығыз. Сабағымен кесіңіз, ыстық түспей тұрып, таңертең жақсы.', 'The tomatoes are red and firm. Cut them with the stem, best in the morning before it gets hot.')}</p>
  <div class="m-two"><div class="metric"><b>~14 ${L('шт', 'дана', 'pcs')}</b><small>${L('Ожидаемый урожай', 'Күтілетін өнім', 'Expected yield')}</small></div><div class="metric"><b>${L('0,8 кг', '0,8 кг', '0.8 kg')}</b><small>${L('За первый сбор', 'Алғашқы жинауда', 'First pick')}</small></div></div>
  <div class="f-bottom">${fButton(L('Собрать урожай', 'Өнімді жинау', 'Pick the harvest'), 'data-go="harvest-done"')}${fButton(L('Напомнить позже', 'Кейін еске салу', 'Remind me later'), 'data-back', 'text')}</div>` });
SCREENS['harvest-done'] = () => ({ top: true, html: `<div class="f-center f-center--mascot m-mascot">${poseArt('mascot-tomato-sad', 'svg', 'pose--small')}
  <h1 class="f-title m-won">${L('Урожай собран!', 'Өнім жиналды!', 'Harvest picked!')}</h1>
  <p class="f-sub">${L('Толик подарил вам 14 помидоров. Отличный результат для первого раза!', 'Толик сізге 14 қызанақ сыйлады. Алғашқы рет үшін тамаша нәтиже!', 'Tolik gave you 14 tomatoes. A great first result!')}</p></div>
  <div class="m-two"><div class="metric"><b>14 ${L('шт', 'дана', 'pcs')}</b><small>${L('Собрано', 'Жиналды', 'Picked')}</small></div><div class="metric"><b>+50 xp</b><small>${L('Награда', 'Сыйақы', 'Reward')}</small></div></div>
  <div class="metric m-lvl"><small>${L('Уровень 3 → 4', '3 → 4 деңгей', 'Level 3 → 4')}</small><i class="h-bar"><u style="width:70%"></u></i><small>${L('Осталось 50 xp до нового уровня', 'Жаңа деңгейге 50 xp қалды', '50 xp left to the next level')}</small></div>
  <div class="f-bottom">${fButton(L('Смотреть таймлапс', 'Таймлапсты көру', 'Watch the timelapse'), 'data-go="harvest-tl"')}${fButton(L('Позже', 'Кейін', 'Later'), 'data-act="harvest-later"', 'text')}</div>` });
ACTIONS['harvest-later'] = () => { state.xp += 50; saveState(); flow.close(); showTab('home'); refresh(); };
SCREENS['harvest-tl'] = () => ({ top: true, html: `${backBtn()}<h1 class="m-big m-big--sm">${L('Таймлапс роста', 'Өсу таймлапсы', 'Growth timelapse')}</h1>
  <div class="h-video"><img src="${PH}harvest-timelapse-frame.jpg" alt=""><span class="h-play">${I.play}</span><i class="h-bar h-bar--v"><u></u></i></div>
  <small class="m-cap">${L('54 фото из дневника · 8 секунд', 'Күнделіктен 54 фото · 8 секунд', '54 photos from the diary · 8 seconds')}</small>
  <div class="f-bottom">${fButton(L('Поделиться', 'Бөлісу', 'Share'), 'data-go="harvest-share"')}${fButton(L('Сохранить в галерею', 'Галереяға сақтау', 'Save to gallery'), 'data-act="demo-toast"', 'text')}</div>` });
SCREENS['harvest-share'] = () => ({ bg: 'photo', html: `${backBtn()}
  <div class="m-sheet"><i class="m-grip"></i><h2>${L('Поделиться урожаем', 'Өніммен бөлісу', 'Share your harvest')}</h2>
  <ul class="m-rows">${[['T', 'Telegram', L('Отправить другу', 'Досқа жіберу', 'Send to a friend')], ['W', 'WhatsApp', L('Отправить другу', 'Досқа жіберу', 'Send to a friend')], ['I', 'Instagram', L('В историю', 'Тарихқа', 'To your story')]].map((r) => row(letter(r[0]), r[1], r[2], 'data-act="demo-toast"')).join('')}</ul>
  ${fButton(L('Скопировать ссылку', 'Сілтемені көшіру', 'Copy link'), 'data-act="copy-link"', 'light')}</div>`,
  onShow: (el) => { el.style.backgroundImage = `url(${PH}harvest-share-photo.jpg)`; } });
ACTIONS['copy-link'] = () => showToast('toast.copied');
ACTIONS['harvest-tab'] = () => {};

/* ================= Community ================= */

SCREENS['community'] = () => {
  const cur = flowCtx.com || 0;
  const tabs = tabsRow([L('Лента', 'Лента', 'Feed'), L('Челленджи', 'Челленджтер', 'Challenges'), L('Друзья', 'Достар', 'Friends')], cur, 'com-tab');
  const feed = [['Марина К.', L('2 часа назад · первый урожай базилика', '2 сағат бұрын · базиликтің алғашқы өнімі', '2 hours ago · first basil harvest'), 24, 5], ['Тимур Д.', L('5 часов назад · перец чили созрел', '5 сағат бұрын · чили бұрышы пісті', '5 hours ago · chili is ripe'), 41, 9]];
  const chall = [[L('Неделя без пропусков', 'Жіберіліміссіз апта', 'A week without skips'), '+100 xp', L('5 из 7 дней', '7 күннің 5-і', '5 of 7 days'), 75, L('Отметить день', 'Күнді белгілеу', 'Mark the day')], [L('Первый урожай', 'Алғашқы өнім', 'First harvest'), '+150 xp', L('Собрать любой урожай', 'Кез келген өнімді жинау', 'Pick any harvest'), 25, L('Как собрать', 'Қалай жинау', 'How to pick')], [L('Зелёная кухня', 'Жасыл ас үй', 'Green kitchen'), '+120 xp', L('Вырастить 3 вида зелени', '3 түрлі жасыл өсіру', 'Grow 3 kinds of greens'), 50, L('Выбрать зелень', 'Жасылды таңдау', 'Choose greens')]];
  const friends = [['Марина К.', 1240], ['Тимур Д.', 1180], [L('Алёна (вы)', 'Алёна (сіз)', 'Alena (you)'), 1020], ['Дана С.', 940], ['Арман Т.', 890]];
  const body = cur === 0 ? `<ul class="m-feed">${feed.map((f) => `<li class="m-post"><div class="m-post__h">${letter(f[0])}<div><b>${f[0]}</b><small>${f[1]}</small></div></div><img src="${PH}community-photo-basil.jpg" alt=""><small>${f[2]} ${L('нравится', 'ұнайды', 'likes')} · ${f[3]} ${L('комментариев', 'пікір', 'comments')}</small></li>`).join('')}</ul>`
    : cur === 1 ? `<ul class="m-feed">${chall.map((c) => `<li class="m-ch"><div class="m-ch__h"><b>${c[0]}</b><span>${c[1]}</span></div><small>${c[2]}</small><i class="h-bar"><u style="width:${c[3]}%"></u></i><small>${c[3]}%</small><button type="button" class="m-ch__a" data-act="demo-toast">${c[4]}</button></li>`).join('')}</ul>`
    : `<h2 class="m-h2">${L('Рейтинг недели', 'Апта рейтингі', 'Weekly ranking')}</h2><ul class="m-rows">${friends.map((f, i) => row(`<span class="m-av m-av--n">${i + 1}</span>`, f[0], `${f[1].toLocaleString('ru-RU')} xp`, 'data-act="demo-toast"')).join('')}</ul>
      <div class="f-bottom">${fButton(L('Пригласить друзей', 'Достарды шақыру', 'Invite friends'), 'data-go="invite"')}</div>`;
  return { tabs: true, top: true, html: `${big(L('Сообщество', 'Қауымдастық', 'Community'))}${tabs}${body}` };
};
ACTIONS['com-tab'] = (b) => { flowCtx.com = +b.dataset.i; flow.redraw(); };
SCREENS['invite'] = () => ({ bg: 'photo', html: `${backBtn()}<div class="m-sheet"><i class="m-grip"></i><h2>${L('Пригласите друзей', 'Достарды шақырыңыз', 'Invite friends')}</h2><p class="dg-p">${L('За каждого друга вы оба получите по 100 xp.', 'Әр дос үшін екеуіңіз де 100 xp аласыздар.', 'For every friend you both get 100 xp.')}</p>
  ${row(I.link, 'rutis.app/invite/alena', L('Ваша ссылка', 'Сіздің сілтемеңіз', 'Your link'), 'data-act="copy-link"')}
  ${fButton(L('Поделиться ссылкой', 'Сілтемемен бөлісу', 'Share the link'), 'data-act="demo-toast"')}${fButton(L('Скопировать', 'Көшіру', 'Copy'), 'data-act="copy-link"', 'light')}</div>`,
  onShow: (el) => { el.style.backgroundImage = `url(${PH}community-invite-photo.jpg)`; } });

/* ================= Calendar and weather ================= */

SCREENS['cal'] = () => {
  const days = [['Пн', 'Дс', 'Mon', 3], ['Вт', 'Сс', 'Tue', 4], ['Ср', 'Ср', 'Wed', 5], ['Чт', 'Бс', 'Thu', 6], ['Пт', 'Жм', 'Fri', 7], ['Сб', 'Сн', 'Sat', 8], ['Вс', 'Жк', 'Sun', 9]];
  const sel = flowCtx.day || 6;
  const tasks = [[I.drop, L('Полить Толика', 'Толикті суару', 'Water Tolik'), L('09:00 · помидор черри', '09:00 · черри қызанақ', '09:00 · cherry tomato')], [I.cam, L('Фото-дневник', 'Фото-күнделік', 'Photo diary'), L('12:00 · Вовчик', '12:00 · Вовчик', '12:00 · Vovchik')], [I.leaf, L('Подкормка Амиго', 'Амигоны қоректендіру', 'Feed Amigo'), L('18:00 · перец чили', '18:00 · чили бұрышы', '18:00 · chili')]];
  return { tabs: true, top: true, html: `${big(L('Календарь ухода', 'Күтім күнтізбесі', 'Care calendar'))}<button class="m-weather-link" type="button" data-go="weather">${L('Погода', 'Ауа райы', 'Weather')} · +22°</button>
    <h2 class="m-month">${L('Ноябрь 2026', 'Қараша 2026', 'November 2026')}</h2>
    <div class="cal-week">${days.map((d) => `<button type="button" class="cal-day ${d[3] === sel ? 'is-on' : ''}" data-act="cal-day" data-d="${d[3]}"><small>${d[LANGS.indexOf(state.lang)]}</small><b>${d[3]}</b><i></i></button>`).join('')}</div>
    <h2 class="m-h2">${sel === 6 ? L('Сегодня, 6 ноября', 'Бүгін, 6 қараша', 'Today, November 6') : L(`${sel} ноября`, `${sel} қараша`, `November ${sel}`)}</h2>
    <ul class="m-rows">${tasks.map((t) => row(t[0], t[1], t[2], 'data-go="cal-today"')).join('')}</ul>
    <button class="f-btn f-btn--light m-add" type="button" data-act="demo-toast">${L('Добавить задачу', 'Тапсырма қосу', 'Add a task')}</button>` };
};
ACTIONS['cal-day'] = (b) => { flowCtx.day = +b.dataset.d; flow.redraw(); };
SCREENS['weather'] = () => ({ top: true, html: `${backBtn()}${big(L('Погода и уход', 'Ауа райы және күтім', 'Weather and care'))}
  <div class="m-weather"><small>${L('Москва', 'Мәскеу', 'Moscow')}</small><b>+22°</b><small>${L('Солнечно, сухо', 'Күн ашық, құрғақ', 'Sunny and dry')}</small><img src="${IL}calendar-weather-lemon.png" alt=""></div>
  <div class="m-two"><div class="metric"><b>48%</b><small>${L('Влажность воздуха', 'Ауа ылғалдылығы', 'Air humidity')}</small></div><div class="metric"><b>3</b><small>${L('УФ-индекс · умеренный', 'УК индексі · орташа', 'UV index · moderate')}</small></div></div>
  <div class="m-hot"><b>${L('Жарко и сухо', 'Ыстық әрі құрғақ', 'Hot and dry')}</b><p>${L('Полейте Толика вечером, а лимон отодвиньте от окна. Мы уже сдвинули задачи.', 'Толикті кешке суарыңыз, лимонды терезеден алыстатыңыз. Тапсырмаларды жылжыттық.', 'Water Tolik in the evening and move the lemon away from the window. We have already moved your tasks.')}</p></div>
  <div class="f-bottom">${fButton(L('Применить к задачам', 'Тапсырмаларға қолдану', 'Apply to tasks'), 'data-go="cal-today"', 'light')}<small class="m-note">${L('Город берётся из профиля. Точная геолокация не нужна.', 'Қала профильден алынады. Нақты геолокация қажет емес.', 'The city comes from your profile. Exact location is not needed.')}</small></div>` });
SCREENS['cal-today'] = () => ({ tabs: true, top: true, html: `${big(L('Сегодня', 'Бүгін', 'Today'))}
  <i class="h-bar m-prog"><u style="width:33%"></u></i><small class="m-cap m-cap--l">${L('1 из 3 задач выполнено', '3 тапсырманың 1-і орындалды', '1 of 3 tasks done')}</small>
  <ul class="m-rows"><li><button class="m-row is-done" type="button" data-act="demo-toast"><span class="m-row__ic">${ICONS.check}</span><span class="m-row__t"><b>${L('Полить Толика', 'Толикті суару', 'Water Tolik')}</b><small>${L('выполнено · +10 xp', 'орындалды · +10 xp', 'done · +10 xp')}</small></span>${chev}</button></li>
  ${row(I.cam, L('Фото-дневник', 'Фото-күнделік', 'Photo diary'), L('12:00 · Вовчик', '12:00 · Вовчик', '12:00 · Vovchik'), 'data-act="demo-toast"')}${row(I.leaf, L('Подкормка Амиго', 'Амигоны қоректендіру', 'Feed Amigo'), L('18:00 · перец чили', '18:00 · чили бұрышы', '18:00 · chili'), 'data-act="demo-toast"')}</ul>
  <div class="m-great"><div><b>${L('Отлично!', 'Тамаша!', 'Great!')}</b><p>${L('Толик напоён. Так держать, +10 xp.', 'Толик суарылды. Осылай жалғастыр, +10 xp.', 'Tolik is watered. Keep it up, +10 xp.')}</p></div><img src="${IL}calendar-great-tomato.png" alt=""></div>
  ${fButton(L('Отменить', 'Бас тарту', 'Undo'), 'data-back', 'text')}` });

/* ================= Settings ================= */

SCREENS['settings'] = () => ({ top: true, html: `${bar(L('Настройки', 'Параметрлер', 'Settings'))}${big(L('Настройки', 'Параметрлер', 'Settings'))}
  <ul class="m-rows m-rows--first">${row(I.globe, L('Язык', 'Тіл', 'Language'), { ru: 'Русский', kz: 'Қазақша', en: 'English' }[state.lang], 'data-go="lang"')}${row(I.bell, L('Уведомления', 'Хабарламалар', 'Notifications'), L('Полив, фото, урожай', 'Суару, фото, өнім', 'Watering, photos, harvest'), 'data-go="notif"')}${row(I.lock, L('Приватность и данные', 'Құпиялылық және деректер', 'Privacy and data'), L('Фото, геолокация, удаление', 'Фото, геолокация, жою', 'Photos, location, deletion'), 'data-go="privacy"')}${row(I.help, L('Помощь', 'Көмек', 'Help'), L('Всегда в одном месте', 'Әрқашан бір жерде', 'Always in one place'), 'data-act="demo-toast"')}${row(I.help.replace('M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .9-1 1.700M12 17v.1', 'M12 11v6M12 7.500v.1'), L('О приложении', 'Қосымша туралы', 'About the app'), L('Версия 1.0', 'Нұсқа 1.0', 'Version 1.0'), 'data-act="demo-toast"')}</ul>
  <button class="m-logout" type="button" data-act="logout">${L('Выйти из аккаунта', 'Аккаунттан шығу', 'Log out')}</button>` });
ACTIONS['logout'] = () => { state.onboarded = false; saveState(); flow.close(); flow.open('auth-login'); };
SCREENS['lang'] = () => {
  const r = (code, n, sub) => `<li><button class="m-row" type="button" data-act="set-lang" data-code="${code}"><span class="m-row__ic">${state.lang === code ? ICONS.check : code === 'kz' ? 'К' : 'En'}</span><span class="m-row__t"><b>${n}</b><small>${state.lang === code ? L('Сейчас выбран', 'Қазір таңдалған', 'Selected now') : sub}</small></span>${chev}</button></li>`;
  return { top: true, html: `${backBtn()}<img class="m-lemon" src="${IL}settings-language-lemon.png" alt="">${big(L('Язык', 'Тіл', 'Language'))}<p class="dg-p m-lead">${L('Приложение переключится сразу, ваши данные сохранятся.', 'Қосымша бірден ауысады, деректеріңіз сақталады.', 'The app switches right away, your data stays.')}</p>
    <ul class="m-rows m-rows--lang">${r('kz', 'Қазақша', 'Қазақ тілі')}${r('ru', 'Русский', 'Русский язык')}${r('en', 'English', 'English')}</ul>
    <p class="m-note m-note--l">${L('Казахский перевод — черновик, мы дорабатываем его вместе с носителями языка.', 'Қазақша аударма — жоба, оны тіл иелерімен бірге жетілдіріп жатырмыз.', 'The Kazakh translation is a draft, we are improving it with native speakers.')}</p>` };
};
ACTIONS['set-lang'] = (b) => { state.lang = b.dataset.code; saveState(); refresh(); };
SCREENS['notif'] = () => ({ top: true, html: `${backBtn()}${big(L('Уведомления', 'Хабарламалар', 'Notifications'))}
  <div class="m-sws">${sw('water', L('Полив', 'Суару', 'Watering'))}${sw('feed', L('Подкормка', 'Қоректендіру', 'Feeding'))}${sw('photo', L('Фото-дневник', 'Фото-күнделік', 'Photo diary'))}${sw('harvest', L('Урожай', 'Өнім', 'Harvest'))}${sw('community', L('Сообщество', 'Қауымдастық', 'Community'))}</div>
  <ul class="m-rows"><li><button class="m-row" type="button" data-act="demo-toast"><span class="m-row__ic">⏰</span><span class="m-row__t"><b>${L('Время напоминаний', 'Еске салу уақыты', 'Reminder time')}</b><small>${L('каждый день в 09:00', 'күн сайын 09:00', 'every day at 09:00')}</small></span>${chev}</button></li></ul>
  <small class="m-label">${L('Как доставлять', 'Қалай жеткізу', 'How to deliver')}</small><div class="m-sws">${sw('sound', L('Звук', 'Дыбыс', 'Sound'))}${sw('vibro', L('Вибрации', 'Діріл', 'Vibration'))}${sw('showTask', L('Показывать задачу', 'Тапсырманы көрсету', 'Show the task'))}</div>
  ${fButton(L('Сбросить настройки уведомлений', 'Хабарлама параметрлерін қалпына келтіру', 'Reset notification settings'), 'data-act="reset-prefs"', 'light')}` });
ACTIONS['reset-prefs'] = () => { state.prefs = null; saveState(); flow.redraw(); };
SCREENS['privacy'] = () => ({ top: true, html: `${backBtn()}${big(L('Приватность и данные', 'Құпиялылық және деректер', 'Privacy and data'))}<p class="dg-p m-lead">${L('Фото и геолокацию мы используем только с вашего согласия.', 'Фото мен геолокацияны тек сіздің келісіміңізбен қолданамыз.', 'We use photos and location only with your consent.')}</p>
  <div class="m-sws">${sw('improve', L('Фото для улучшения диагностики', 'Диагностиканы жақсарту үшін фото', 'Photos to improve diagnostics'))}${sw('geo', L('Геолокация для погоды', 'Ауа райы үшін геолокация', 'Location for weather'))}</div>
  <ul class="m-rows">${row(I.dl, L('Скачать мои данные', 'Деректерімді жүктеу', 'Download my data'), L('придёт на почту', 'поштаға келеді', 'will arrive by email'), 'data-act="demo-toast"')}${row(I.doc, L('Политика конфиденциальности', 'Құпиялылық саясаты', 'Privacy policy'), L('читать', 'оқу', 'read'), 'data-act="demo-toast"')}</ul>
  <div class="f-bottom">${fButton(L('Удалить аккаунт', 'Аккаунтты жою', 'Delete account'), 'data-act="demo-toast"', 'light')}</div>` });
SCREENS['account'] = () => { const d = co().draft; if (d.accName === undefined) { d.accName = L('Алёна', 'Алёна', 'Alena'); d.accMail = 'alena@1234.ru'; d.accCity = L('Москва, Россия', 'Мәскеу, Ресей', 'Moscow, Russia'); }
  return { top: true, html: `${bar(L('Настройки', 'Параметрлер', 'Settings'))}<div class="acc"><img src="${IL}avatar-alena-photo.png" alt=""><h2>${L('Алёна', 'Алёна', 'Alena')}</h2><p>${L('Настройки аккаунта', 'Аккаунт параметрлері', 'Account settings')}</p></div>
    <div class="f-form m-form"><label>${L('Имя', 'Аты', 'Name')}</label>${field('accName', '')}<label>${L('Почта', 'Пошта', 'Email')}</label>${field('accMail', '')}<label>${L('Пароль', 'Құпиясөз', 'Password')}</label><input class="f-input" type="password" value="••••••••••••" aria-label="${L('Пароль', 'Құпиясөз', 'Password')}"><label>${L('Город', 'Қала', 'City')}</label>${field('accCity', '')}</div>
    <div class="f-bottom f-bottom--row m-acc-b"><button class="f-btn f-btn--text m-out" type="button" data-act="logout">${L('Выйти', 'Шығу', 'Log out')}</button><button class="f-btn f-btn--text" type="button" data-act="demo-toast">${L('Помощь', 'Көмек', 'Help')}</button></div>` }; };

/* ================= Achievements, subscription, inventory ================= */

SCREENS['achv'] = () => {
  const tile = (ic, name, st, kind) => `<div class="a-tile"><span>${ic}</span><b>${name}</b><i class="a-st a-st--${kind}">${kind === 'ok' ? ICONS.check : '!'} ${st}</i></div>`;
  return { top: true, html: `${backBtn()}${big(L('Достижения', 'Жетістіктер', 'Achievements'))}
    <div class="a-lvl"><b>${L('3 уровень', '3-деңгей', 'Level 3')}</b><small>${L('Осталось 50 xp до 4 уровня', '4-деңгейге 50 xp қалды', '50 xp left to level 4')}</small><i class="h-bar"><u style="width:50%"></u></i><img src="${IL}onb-slide4-onion-and-tomato.png" alt=""></div>
    <div class="a-grid">${tile(I.drop, L('Первый полив', 'Алғашқы суару', 'First watering'), L('получено', 'алынды', 'earned'), 'ok')}${tile(I.fire, L('Неделя подряд', 'Қатарынан апта', 'A week in a row'), L('получено', 'алынды', 'earned'), 'ok')}${tile(I.cup, L('Первый урожай', 'Алғашқы өнім', 'First harvest'), L('закрыто', 'жабық', 'locked'), 'lock')}${tile(I.cam, L('Фото-дневник', 'Фото-күнделік', 'Photo diary'), L('7 из 10 фото', '10 фотоның 7-і', '7 of 10 photos'), 'lock')}${tile(I.leaf, L('Зелёная кухня', 'Жасыл ас үй', 'Green kitchen'), L('закрыто', 'жабық', 'locked'), 'lock')}${tile(I.people, L('Друзья', 'Достар', 'Friends'), L('закрыто', 'жабық', 'locked'), 'lock')}</div>` };
};
SCREENS['sub'] = () => {
  const feats = [L('Персональные рекомендации', 'Жеке ұсынымдар', 'Personal recommendations'), L('AI-диагностика', 'AI-диагностика', 'AI diagnostics'), L('Аналитика датчика', 'Датчик аналитикасы', 'Sensor analytics'), L('Уход под сорт растения', 'Өсімдік сортына күтім', 'Care for the plant variety')];
  const plan = flowCtx.plan || 1;
  return { top: true, html: `${backBtn()}<h1 class="f-title m-sub-t">${L('Начни выращивать полезные продукты ещё удобнее!', 'Пайдалы өнімдерді одан да ыңғайлы өсіре бастаңыз!', 'Grow healthy food even more easily!')}</h1>
    <div class="s-tbl"><div class="s-h"><b>Free</b><b>PRO</b></div>${feats.map((f, i) => `<div class="s-r"><i class="${i === 0 ? 'is-on' : ''}"></i><span>${f}</span><i class="is-on"></i></div>`).join('')}</div>
    <div class="s-plans"><button type="button" class="s-plan ${plan === 0 ? 'is-sel' : ''}" data-act="sub-plan" data-i="0"><small>${L('1 месяц', '1 ай', '1 month')}</small><b>399 ₽</b><span>399 ₽ / ${L('месяц', 'ай', 'month')}</span></button>
    <button type="button" class="s-plan s-plan--best ${plan === 1 ? 'is-sel' : ''}" data-act="sub-plan" data-i="1"><em>${L('Выгоднее', 'Тиімдірек', 'Best value')}</em><small>${L('1 год', '1 жыл', '1 year')}</small><b>2990 ₽</b><span>250 ₽ / ${L('месяц', 'ай', 'month')}</span></button></div>
    <div class="f-bottom">${fButton(L('Попробовать 7 дней', '7 күн көру', 'Try for 7 days'), 'data-go="sub-pro"')}${fButton(L('Продолжить бесплатно', 'Тегін жалғастыру', 'Continue for free'), 'data-back', 'text')}</div>` };
};
ACTIONS['sub-plan'] = (b) => { flowCtx.plan = +b.dataset.i; flow.redraw(); };
SCREENS['sub-pro'] = () => ({ html: `${backBtn()}<div class="f-center f-center--mascot"><img class="sv-plan__art" src="${IL}onb-plan-pepper-and-lemon.png" alt="">
  <h1 class="f-title f-title--sm">${L('У вас подписка PRO', 'Сізде PRO жазылым бар', 'You have PRO')}</h1><p class="f-sub f-sub--big">${L('Будет действительна до 23.07.27', '23.07.27 дейін жарамды', 'Valid until 23.07.27')}</p></div>
  <div class="f-bottom">${fButton(L('На главную', 'Басты бетке', 'Home'), 'data-act="go-home"')}</div>` });
ACTIONS['go-home'] = () => { flow.close(); showTab('home'); };
SCREENS['inventory'] = () => {
  const it = [['inventory-fertilizer.png', L('Удобрение', 'Тыңайтқыш', 'Fertilizer'), L('Фосфорное · 2 кг', 'Фосфорлы · 2 кг', 'Phosphorus · 2 kg'), ''], ['inventory-soil.png', L('Грунт', 'Топырақ', 'Soil'), L('Чернозёмный · 100 гр', 'Қарашірік · 100 гр', 'Black soil · 100 g'), L('мало', 'аз', 'low')], ['inventory-drainage.png', L('Дренаж', 'Дренаж', 'Drainage'), L('Чернозёмный · 100 гр', 'Қарашірік · 100 гр', 'Black soil · 100 g'), '']];
  return { top: true, html: `${bar(L('Инвентарь', 'Инвентарь', 'Inventory'))}<ul class="m-rows m-rows--first">${it.map((i) => `<li class="m-inv"><img src="${IL}${i[0]}" alt=""><span class="m-row__t"><b>${i[1]} ${i[3] ? `<em class="m-low">${i[3]}</em>` : ''}</b><small>${i[2]}</small></span><button type="button" class="round-add" data-go="shop-go" aria-label="+">+</button></li>`).join('')}</ul>` };
};
SCREENS['shop-go'] = () => { setTimeout(() => { flow.close(); showTab('shop'); }, 0); return { html: '' }; };
