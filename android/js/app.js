/* Rutis Android: own UI code (Material 3). Shares only data.js, i18n.js and the illustrations with the iOS version. */
const A = '../assets/illustrations/', P = '../assets/photos/';
const S = JSON.parse(sessionStorage.getItem('rutis-android') || 'null') || {
  lang: 'ru', tab: 'home', filter: 'all', cat: 'all', cart: {}, orders: [], done: {}, xp: 0, pref: { water: true, feed: true, photo: true, harvest: true }, pro: false, addr: '', name: '', layer: [],
};
const save = () => sessionStorage.setItem('rutis-android', JSON.stringify(S));
const L = (ru, kz, en) => ({ ru, kz, en }[S.lang]);
const T = (k) => t(k, S.lang);
const $ = (s) => document.querySelector(s);
const icon = {
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', garden: '<g><circle cx="6" cy="6" r="1.800"/><circle cx="12" cy="6" r="1.800"/><circle cx="18" cy="6" r="1.800"/><circle cx="6" cy="12" r="1.800"/><circle cx="12" cy="12" r="1.800"/><circle cx="18" cy="12" r="1.800"/><circle cx="6" cy="18" r="1.800"/><circle cx="12" cy="18" r="1.800"/><circle cx="18" cy="18" r="1.800"/></g>',
  shop: '<path d="M4 4h16l1 5a3 3 0 0 1-5 2 3 3 0 0 1-4 0 3 3 0 0 1-4 0 3 3 0 0 1-5-2zM5 13v7h14v-7h-2v5H7v-5z"/>', profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6z"/>',
  back: '<path d="M20 11H7.800l5.600-5.600L12 4l-8 8 8 8 1.400-1.400L7.800 13H20z"/>', cart: '<path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM1 2v2h2l3.600 7.600-1.400 2.400c-.1.300-.2.600-.2 1 0 1.100.9 2 2 2h12v-2H7.400l1.100-2h7.500c.8 0 1.400-.4 1.700-1l3.600-6.500A1 1 0 0 0 20.400 4H5.200l-.9-2z"/>',
  plus: '<path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/>', check: '<path d="M9 16.200L4.800 12l-1.400 1.400L9 19 21 7l-1.400-1.400z"/>', box: '<path d="M20 2H4v4h16zM4 8v14h16V8zm11 6H9v-2h6z"/>',
  gear: '<path d="M19.400 13a7.500 7.500 0 0 0 0-2l2.100-1.600-2-3.500-2.500 1a7.300 7.300 0 0 0-1.700-1L15 3h-4l-.4 2.900a7.300 7.300 0 0 0-1.700 1l-2.500-1-2 3.500L6.600 11a7.500 7.500 0 0 0 0 2l-2.100 1.600 2 3.500 2.500-1c.5.400 1.100.7 1.700 1L11 21h4l.4-2.900c.6-.3 1.200-.6 1.700-1l2.500 1 2-3.500zM13 15.500a3.500 3.500 0 1 1 0-7 3.500 3.500 0 0 1 0 7z"/>',
  star: '<path d="M12 17.300l6.200 3.700-1.600-7L22 9.200l-7.200-.6L12 2 9.200 8.600 2 9.200 7.400 14 5.800 21z"/>', bell: '<path d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6V11c0-3.100-1.600-5.600-4.500-6.300V4a1.500 1.500 0 0 0-3 0v.7C7.600 5.400 6 7.900 6 11v5l-2 2v1h16v-1z"/>',
  globe: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.900 6h-3a15.700 15.700 0 0 0-1.400-3.600A8 8 0 0 1 18.900 8zM12 4c.8 1.200 1.500 2.500 1.900 4h-3.800c.4-1.500 1.100-2.800 1.900-4zM4.300 14a8.200 8.200 0 0 1 0-4h3.400a16.500 16.500 0 0 0 0 4zm.8 2h3a15.700 15.700 0 0 0 1.400 3.600A8 8 0 0 1 5.100 16zm3-8h-3a8 8 0 0 1 4.400-3.600C8.900 5.600 8.500 6.800 8.100 8zM12 20c-.8-1.200-1.500-2.500-1.900-4h3.800c-.4 1.500-1.100 2.800-1.900 4zm2.300-6H9.700a14.700 14.700 0 0 1 0-4h4.600a14.700 14.700 0 0 1 0 4zm.3 5.600c.6-1.100 1.100-2.300 1.400-3.600h3a8 8 0 0 1-4.400 3.600zm1.700-5.600a16.500 16.500 0 0 0 0-4h3.400a8.200 8.200 0 0 1 0 4z"/>',
};
const svg = (n, s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${icon[n]}</svg>`;
const money = (r) => formatPrice(r, S.lang);
const plantTasks = [['transplant', 'common.transplant', 'tasks.repotPlant', 100, 'common.yesterday'], ['water', 'common.water', 'tasks.addWater', 30], ['prune', 'common.prune', 'tasks.inspect', 60]];

function snack(msg) { const e = document.createElement('div'); e.className = 'snack'; e.textContent = msg; $('#app').append(e); setTimeout(() => e.remove(), 2200); }
function layer(html, kind = 'full') { S.layer.push({ html, kind }); render(); }
function closeLayer() { S.layer.pop(); render(); }
const topbar = (title, right = '') => `<div class="top"><button class="icon-btn" data-a="back" aria-label="${L('Назад', 'Артқа', 'Back')}">${svg('back')}</button><h1>${title}</h1>${right}</div>`;

/* ---------- tabs ---------- */
function homeView() {
  const left = plantTasks.filter((x) => !S.done[x[0]]).length;
  return `<div class="hello"><img class="hello__av" src="${A}avatar-alena-photo.png" alt=""><div class="hello__n">${T('home.alena')}<span class="pro">PRO</span><small>${T('common.city')}</small></div>
    <button class="btn" data-a="inventory">${svg('box', 20)} ${T('home.inventory')}</button></div>
    <div class="greet"><div>${T('home.hi')}<b>${T('home.weather')}</b>${L('Убери томаты с южного подоконника — прямое солнце обожжёт листья', 'Қызанақты оңтүстік терезеден алыңыз — тікелей күн жапырақты күйдіреді', 'Move the tomatoes off the south windowsill, direct sun will scorch the leaves')}</div></div>
    <div class="grid2"><button class="card stat" data-a="garden"><b>6</b><span>${T('home.needCare')}</span><img src="${A}home-card-needs-care-watering-can.svg" alt=""></button>
    <button class="card stat" data-a="harvest"><b>${T('home.fiveDays')}</b><span>${T('home.untilHarvest')}</span><img src="${A}home-card-harvest-countdown.svg" alt=""></button></div>
    <button class="card diag" data-a="diag"><b>${T('home.diagTitle')}</b><span>${T('home.diagText')}</span><small>${T('home.aiScanner')}</small><img src="${A}home-card-diagnostics-leaf.svg" alt=""></button>
    <div class="sec">${T('home.tasks')}<em>${left}</em><em>${S.xp} exp</em><small>${T('home.forToday')}</small></div>
    <div class="list">${plantTasks.map((x) => `<button class="li ${S.done[x[0]] ? 'done' : ''}" data-a="task" data-id="${x[0]}"><span class="cb ${S.done[x[0]] ? 'on' : ''}">${svg('check', 16)}</span><span class="li__t">${T(x[1])}<small>${T(x[2])}</small></span>${x[4] && !S.done[x[0]] ? `<span class="tag">${T(x[4])}</span>` : ''}<small>${x[3]} exp</small></button>`).join('')}</div>`;
}
function gardenView() {
  const ps = PLANTS.filter((p) => S.filter === 'all' || p.needsCare);
  return `<h1 class="large">${T('common.garden')}</h1><div class="chips">${['all', 'care'].map((f) => `<button class="chip" aria-pressed="${S.filter === f}" data-a="filter" data-id="${f}">${T(f === 'all' ? 'garden.all' : 'garden.needsCare')}</button>`).join('')}</div>
    <div class="pgrid">${ps.map((p) => `<button class="pcard" data-a="plant" data-id="${p.id}"><img src="${A}${p.file}" alt=""><span class="cnt ${p.alert ? 'alert' : ''}">${p.alert ? '!' : p.tasks}</span><b>${T(p.name)}</b><small>${T(p.species)}</small></button>`).join('')}</div>
    <button class="fab" data-a="add-plant">${svg('plus')}${T('garden.add')}</button>`;
}
const cats = [['all', L('Все', 'Барлығы', 'All')], ['veg', 'shop.vegetables'], ['fruit', 'shop.fruits'], ['herb', 'shop.herbs'], ['kit', 'shop.kits']];
const cartCount = () => Object.values(S.cart).reduce((a, b) => a + b, 0);
function shopView() {
  const ps = PRODUCTS.filter((p) => S.cat === 'all' || p.cat === S.cat);
  return `<div class="top"><h1 class="large" style="margin:0;flex:1">${T('common.shop')}</h1><button class="icon-btn" data-a="cart" aria-label="${T('shop.cart')}">${svg('cart')}${cartCount() ? `<span class="badge">${cartCount()}</span>` : ''}</button></div>
    <div class="chips">${cats.map((c) => `<button class="chip" aria-pressed="${S.cat === c[0]}" data-a="cat" data-id="${c[0]}">${c[1].includes('.') ? T(c[1]) : c[1]}</button>`).join('')}</div>
    <div class="pgrid">${ps.map((p) => `<div class="prod"><button data-a="product" data-id="${p.id}" style="width:100%;text-align:left"><img src="${A}${p.file}" alt=""><b>${T(p.name)}</b><small>${p.days ? formatDays(p.days, S.lang) : p.sub ? T(p.sub) : p.subText}</small><span class="price">${money(p.price)}</span></button><button class="add" data-a="add" data-id="${p.id}" aria-label="${T('shop.addToCart')}">${svg('plus')}</button></div>`).join('')}</div>`;
}
function profileView() {
  const row = (ic, tt, sub, a) => `<button class="li" data-a="${a}"><span class="av">${svg(ic)}</span><span class="li__t">${tt}<small>${sub}</small></span></button>`;
  return `<div class="center" style="padding-top:8px"><img src="${A}avatar-alena-photo.png" style="width:112px;height:112px;border-radius:50%;object-fit:cover" alt=""><h2>${S.name || T('home.alena')}</h2><p>${T('common.city')} · ${T('profile.level')}${S.pro ? ' · PRO' : ''}</p></div>
    <div class="list" style="margin-top:24px">${row('box', T('profile.orders'), S.orders.length ? `${S.orders.length}` : L('Пока нет заказов', 'Тапсырыс жоқ', 'No orders yet'), 'orders')}${row('star', T('profile.subscription'), S.pro ? L('PRO активна', 'PRO белсенді', 'PRO active') : 'Free', 'sub')}${row('bell', T('profile.notifications'), L('Полив, подкормка, фото, урожай', 'Суару, қоректендіру, фото, өнім', 'Watering, feeding, photos, harvest'), 'notif')}${row('globe', L('Язык', 'Тіл', 'Language'), { ru: 'Русский', kz: 'Қазақша', en: 'English' }[S.lang], 'lang')}${row('gear', T('profile.settings'), L('Аккаунт', 'Аккаунт', 'Account'), 'account')}</div>`;
}
const views = { home: homeView, garden: gardenView, shop: shopView, profile: profileView };

/* ---------- layers ---------- */
function productLayer(id) {
  const p = PRODUCT_BY_ID[id];
  return `${topbar(T(p.name), `<button class="icon-btn" data-a="cart">${svg('cart')}</button>`)}<div class="hero"><img src="${p.file === 'product-13-parsley.png' ? P : A}${p.file}" alt=""></div>
    <div class="meta">${p.days ? `<span>${formatDays(p.days, S.lang)}</span>` : ''}${p.level ? `<span>${L('Сложность', 'Күрделілік', 'Difficulty')}: ${p.level}/3</span>` : ''}${p.light ? `<span>${p.light === 'sun' ? L('Солнце', 'Күн', 'Sun') : L('Полутень', 'Жартылай көлеңке', 'Part shade')}</span>` : ''}</div>
    <p class="sum" style="font-size:16px">${L('Всё для выращивания в комплекте: семена, грунт, горшок и инструкция в приложении.', 'Өсіруге қажеттінің бәрі жиынтықта: тұқым, топырақ, құмыра және қосымшадағы нұсқаулық.', 'Everything to grow is included: seeds, soil, pot and the in-app guide.')}</p>
    <div class="sum total"><span>${money(p.price)}</span></div><button class="btn btn--block" data-a="add" data-id="${id}">${T('shop.addToCart')}</button>`;
}
const cartTotals = () => { const items = Object.entries(S.cart).filter(([, q]) => q).map(([id, q]) => [PRODUCT_BY_ID[id], q]); const sum = items.reduce((a, [p, q]) => a + p.price * q, 0); return { items, sum, total: sum + (items.length ? DELIVERY_PRICE : 0) }; };
function cartSheet() {
  const c = cartTotals();
  if (!c.items.length) return `<div class="handle"></div><div class="center" style="padding-top:8px"><h2>${T('shop.cart')}</h2><p>${T('cart.empty')}</p></div>`;
  return `<div class="handle"></div><h2 class="sec" style="margin-top:0">${T('shop.cart')}</h2><div class="list">${c.items.map(([p, q]) => `<div class="li"><img class="av" src="${A}${p.file}" alt=""><span class="li__t">${T(p.name)}<small>${money(p.price)}</small></span><span class="qty"><button data-a="minus" data-id="${p.id}" aria-label="${T('cart.minus')}">−</button>${q}<button data-a="plus" data-id="${p.id}" aria-label="${T('cart.plus')}">+</button></span></div>`).join('')}</div>
    <div style="margin:16px 0"><div class="sum"><span>${T('cart.items')}</span><span>${money(c.sum)}</span></div><div class="sum"><span>${T('cart.delivery')}</span><span>${money(DELIVERY_PRICE)}</span></div><div class="sum total"><span>${T('cart.total')}</span><span>${money(c.total)}</span></div></div>
    <button class="btn btn--block" data-a="checkout">${T('cart.checkout')}</button>`;
}
function checkoutLayer() {
  const c = cartTotals();
  return `${topbar(T('cart.checkout'))}<input class="field" data-in="addr" placeholder="${L('Адрес доставки', 'Жеткізу мекенжайы', 'Delivery address')}" value="${S.addr}"><input class="field" data-in="phone" placeholder="${L('Телефон', 'Телефон', 'Phone')}" inputmode="tel">
    <div class="sum"><span>${T('cart.items')}</span><span>${money(c.sum)}</span></div><div class="sum"><span>${T('cart.delivery')}</span><span>${money(DELIVERY_PRICE)}</span></div><div class="sum total"><span>${T('cart.total')}</span><span>${money(c.total)}</span></div>
    <button class="btn btn--block" style="margin-top:16px" data-a="pay">${L('Оплатить', 'Төлеу', 'Pay')} ${money(c.total)}</button>`;
}
function plantLayer(id) {
  const p = PLANT_BY_ID[id];
  return `${topbar(T(p.name))}<div class="hero"><img src="${A}${p.file}" alt=""></div><h2 style="font-size:24px;font-weight:400">${T(p.name)} · ${T(p.species)}</h2>
    <div class="meta"><span>${L('Влажность', 'Ылғалдылық', 'Moisture')}: 62%</span><span>${L('Свет', 'Жарық', 'Light')}: ${L('хорошо', 'жақсы', 'good')}</span><span>${L('Температура', 'Температура', 'Temp')}: 22°</span></div>
    <div class="sec" style="margin-top:8px">${L('Рост', 'Өсу', 'Growth')}</div><div class="prog"><u style="width:${40 + p.tasks * 8}%"></u></div>
    <div class="grid2" style="margin-top:20px"><button class="btn btn--tonal" data-a="toast" data-msg="${L('Полив отмечен', 'Суару белгіленді', 'Watering logged')}">${T('common.water')}</button><button class="btn btn--tonal" data-a="diag">${T('home.diagTitle')}</button></div>`;
}
const sw = (k, l) => `<button class="sw" role="switch" aria-checked="${S.pref[k]}" data-a="sw" data-id="${k}">${l}<i></i></button>`;
const layers = {
  notif: () => `${topbar(T('profile.notifications'))}${sw('water', L('Полив', 'Суару', 'Watering'))}${sw('feed', L('Подкормка', 'Қоректендіру', 'Feeding'))}${sw('photo', L('Фото-дневник', 'Фото-күнделік', 'Photo diary'))}${sw('harvest', L('Урожай', 'Өнім', 'Harvest'))}`,
  lang: () => `${topbar(L('Язык', 'Тіл', 'Language'))}<div class="list">${[['kz', 'Қазақша'], ['ru', 'Русский'], ['en', 'English']].map(([c, n]) => `<button class="li" data-a="setlang" data-id="${c}"><span class="cb ${S.lang === c ? 'on' : ''}" style="border-radius:50%">${svg('check', 16)}</span><span class="li__t">${n}</span></button>`).join('')}</div><p class="sum" style="margin-top:16px">${L('Казахский перевод — черновик.', 'Қазақша аударма — жоба.', 'The Kazakh translation is a draft.')}</p>`,
  sub: () => `${topbar(T('profile.subscription'))}<div class="center" style="padding-top:8px"><img src="${A}onb-plan-pepper-and-lemon.png" alt=""><h2>${S.pro ? L('У вас подписка PRO', 'Сізде PRO бар', 'You have PRO') : L('Попробуйте PRO', 'PRO көріңіз', 'Try PRO')}</h2><p>${L('Диагностика, аналитика датчика, уход под сорт.', 'Диагностика, датчик аналитикасы, сортқа күтім.', 'Diagnostics, sensor analytics, variety care.')}</p><p><b>399 ₽ / ${L('мес.', 'ай', 'mo')} · 2990 ₽ / ${L('год', 'жыл', 'yr')}</b></p>${S.pro ? '' : `<button class="btn btn--block" data-a="gopro">${L('Попробовать 7 дней', '7 күн көру', 'Try for 7 days')}</button>`}</div>`,
  orders: () => `${topbar(T('profile.orders'))}${S.orders.length ? `<div class="list">${S.orders.map((o) => `<div class="li"><span class="li__t">№ ${o.n}<small>${o.items} · ${money(o.total)}</small></span><span class="tag" style="background:#81E04133;color:var(--md-green)">${L('В пути', 'Жолда', 'On the way')}</span></div>`).join('')}</div>` : `<div class="center"><p>${L('Пока нет заказов', 'Тапсырыс жоқ', 'No orders yet')}</p></div>`}`,
  account: () => `${topbar(T('profile.settings'))}<input class="field" data-in="name" placeholder="${L('Имя', 'Аты', 'Name')}" value="${S.name}"><input class="field" value="alena@1234.ru" aria-label="Email"><input class="field" value="${T('common.city')}" aria-label="${L('Город', 'Қала', 'City')}"><button class="btn btn--tonal btn--block" data-a="reset">${L('Сбросить демо', 'Демоны қалпына келтіру', 'Reset demo')}</button>`,
  inventory: () => `${topbar(T('home.inventory'))}<div class="list">${[['inventory-fertilizer.png', L('Удобрение', 'Тыңайтқыш', 'Fertilizer'), '2 kg'], ['inventory-soil.png', L('Грунт', 'Топырақ', 'Soil'), '100 g'], ['inventory-drainage.png', L('Дренаж', 'Дренаж', 'Drainage'), '100 g']].map((i) => `<div class="li"><img class="av" src="${A}${i[0]}" alt=""><span class="li__t">${i[1]}<small>${i[2]}</small></span><button class="icon-btn" data-a="shopgo" aria-label="+">${svg('plus')}</button></div>`).join('')}</div>`,
  harvest: () => `${topbar(L('Урожай', 'Өнім', 'Harvest'))}<div class="card" style="background-image:linear-gradient(#0009,#0009),url(${P}harvest-photo-growing.jpg);background-size:cover"><small>${L('Ближайший сбор', 'Жақын жиналым', 'Next harvest')}</small><h2 style="font-size:22px;font-weight:400;margin:4px 0">${L('Толик · Помидор черри', 'Толик · Черри қызанақ', 'Tolik · Cherry tomato')}</h2><b style="color:var(--md-primary)">${L('Через 5 дней', '5 күннен кейін', 'In 5 days')}</b><div class="prog"><u style="width:75%"></u></div></div><div class="sec">${L('Растут', 'Өсуде', 'Growing')}</div><div class="list">${PLANTS.slice(0, 3).map((p) => `<div class="li"><img class="av" src="${A}${p.file}" alt=""><span class="li__t">${T(p.name)}<small>${T(p.species)}</small></span></div>`).join('')}</div>`,
  diag: () => `${topbar(T('home.diagTitle'))}<div class="hero" style="padding:0;overflow:hidden"><img src="${P}diag-result-photo.jpg" style="max-height:none;width:100%;height:100%;object-fit:cover" alt=""></div><div class="card" style="background:#FFB4AB22"><b>${L('Подсыхают края листьев', 'Жапырақ жиектері кебуде', 'Leaf edges are drying')}</b><p class="sum">${L('Похоже на нехватку влаги и ожог. Полейте растение и отодвиньте от стекла.', 'Ылғал жетіспеуі мен күйікке ұқсайды. Суарып, әйнектен алыстатыңыз.', 'Looks like thirst and sun scorch. Water the plant and move it away from the glass.')}</p></div><button class="btn btn--block" style="margin-top:16px" data-a="toast" data-msg="${L('Сохранено в дневник', 'Күнделікке сақталды', 'Saved to diary')}">${L('Сохранить в дневник', 'Күнделікке сақтау', 'Save to diary')}</button>`,
  done: () => `<div class="center"><img src="${A}mascot-tomato-and-cucumber-pose-a.png" alt=""><h2>${L('Заказ оформлен!', 'Тапсырыс рәсімделді!', 'Order placed!')}</h2><p>№ ${S.orders[S.orders.length - 1]?.n}</p><button class="btn btn--block" data-a="toprofile">${L('К заказам', 'Тапсырыстарға', 'To orders')}</button></div>`,
};

/* ---------- render and events ---------- */
function render() {
  const keep = $('.page')?.scrollTop || 0;
  const tabs = [['home', 'common.home'], ['garden', 'common.garden'], ['shop', 'common.shop'], ['profile', 'common.profile']];
  $('#app').innerHTML = `<div class="status"><span>9:30</span><span>▾ ◢ ▮</span></div><main class="page">${views[S.tab]()}</main>
    <nav class="nav">${tabs.map(([k, l]) => `<button data-a="tab" data-id="${k}" ${S.tab === k ? 'aria-current="page"' : ''}><i>${svg(k === 'garden' ? 'garden' : k)}</i>${T(l)}</button>`).join('')}</nav>
    ${S.layer.map((l, i) => l.kind === 'sheet' ? `<div class="scrim" data-a="back"></div><div class="sheet">${typeof l.html === 'function' ? l.html() : l.html}</div>` : `<div class="full">${typeof l.html === 'function' ? l.html() : l.html}</div>`).join('')}`;
  $('.page').scrollTop = keep;
  $('#lang').innerHTML = LANGS.map((c) => `<button aria-pressed="${S.lang === c}" data-a="setlang" data-id="${c}">${c.toUpperCase()}</button>`).join('');
  document.documentElement.lang = S.lang === 'kz' ? 'kk' : S.lang; save();
}
const open = (name, kind) => { S.layer.push({ html: layers[name], kind: kind || 'full' }); render(); };
document.addEventListener('input', (e) => { const k = e.target.dataset.in; if (k) { S[k] = e.target.value; save(); } });
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]'); if (!b) return; const id = b.dataset.id;
  const act = {
    tab: () => { S.tab = id; S.layer = []; render(); }, back: closeLayer, filter: () => { S.filter = id; render(); }, cat: () => { S.cat = id; render(); },
    task: () => { if (!S.done[id]) { S.done[id] = true; S.xp += plantTasks.find((x) => x[0] === id)[3]; snack(L('Готово!', 'Дайын!', 'Done!')); } else { S.done[id] = false; S.xp -= plantTasks.find((x) => x[0] === id)[3]; } render(); },
    plant: () => layer(() => plantLayer(id)), product: () => layer(() => productLayer(id)),
    add: () => { S.cart[id] = (S.cart[id] || 0) + 1; snack(`${T(PRODUCT_BY_ID[id].name)} · ${T('shop.addToCart')}`); render(); },
    cart: () => { if (S.layer.at(-1)?.kind === 'sheet') return; S.layer.push({ html: cartSheet, kind: 'sheet' }); render(); },
    plus: () => { S.cart[id]++; render(); }, minus: () => { S.cart[id] = Math.max(0, S.cart[id] - 1); render(); },
    checkout: () => { S.layer.pop(); layer(checkoutLayer); },
    pay: () => { const c = cartTotals(); if (!c.items.length) return snack(T('cart.empty')); S.orders.push({ n: 1000 + S.orders.length * 7 + 241, items: c.items.map(([p, q]) => `${T(p.name)} ×${q}`).join(', '), total: c.total }); S.cart = {}; S.layer = []; open('done'); },
    toprofile: () => { S.layer = []; S.tab = 'profile'; render(); open('orders'); },
    notif: () => open('notif'), lang: () => open('lang'), sub: () => open('sub'), orders: () => open('orders'), account: () => open('account'), inventory: () => open('inventory'), harvest: () => open('harvest'), diag: () => open('diag'),
    sw: () => { S.pref[id] = !S.pref[id]; render(); }, setlang: () => { S.lang = id; render(); }, gopro: () => { S.pro = true; render(); snack(L('PRO активирована', 'PRO белсенді', 'PRO activated')); },
    garden: () => { S.tab = 'garden'; S.filter = 'care'; S.layer = []; render(); }, shopgo: () => { S.layer = []; S.tab = 'shop'; render(); },
    'add-plant': () => snack(L('Сканирование QR доступно в iOS-версии', 'QR сканерлеу iOS нұсқасында бар', 'QR scanning is in the iOS version')), toast: () => snack(b.dataset.msg),
    reset: () => { sessionStorage.removeItem('rutis-android'); location.reload(); },
  }[b.dataset.a];
  if (act) act();
});
render();
