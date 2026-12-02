/* Flows: product page, checkout (address, contacts, payment, result) and order history. */

const co = () => state.checkout;
const cartIds = () => Object.keys(state.cart);
const itemsSum = () => cartIds().reduce((s, id) => s + PRODUCT_BY_ID[id].price * state.cart[id], 0);
const money = (rub) => formatPrice(rub, state.lang);

const totalsBlock = () => {
  const sum = itemsSum(), del = sum ? DELIVERY_PRICE : 0;
  return `<div class="f-promo">${L('Промокод', 'Промокод', 'Promo code')}</div>
    <dl class="summary f-summary">
      <div><dt>${L('Стоимость товаров', 'Тауарлар құны', 'Items')}</dt><dd>${money(sum)}</dd></div>
      <div><dt>${L('Доставка', 'Жеткізу', 'Delivery')}</dt><dd>${money(del)}</dd></div>
      <div class="summary__total"><dt>${L('Итог:', 'Барлығы:', 'Total:')}</dt><dd>${money(sum + del)}</dd></div>
    </dl>`;
};

/* Inputs keep what was typed in state.checkout.draft, so a language switch does not lose it */
const field = (name, placeholder, extra = '') => {
  const v = (co().draft[name] ?? '').toString().replace(/"/g, '&quot;');
  return `<input class="f-input ${extra}" data-field="${name}" value="${v}" placeholder="${placeholder}" autocomplete="off">`;
};
document.querySelector('#flow').addEventListener('input', (e) => {
  const f = e.target.dataset && e.target.dataset.field;
  if (!f) return;
  co().draft[f] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
  saveState();
  const need = document.querySelector('[data-needs]');
  if (need) need.disabled = !document.querySelector(need.dataset.needs).checked;
});

/* ---------- Order summary ---------- */

SCREENS['co-summary'] = () => {
  const step = (n, label, hint, done, go) => `
    <div class="co-step"><span class="co-step__n">${n}</span>
      <div><button class="co-pill ${done ? 'is-done' : ''}" type="button" data-go="${go}">${label}</button><small>${hint}</small></div></div>`;
  return {
    top: true,
    html: `${backBtn()}<h1 class="f-title f-title--bar">${L('Оформление заказа', 'Тапсырыс беру', 'Checkout')}</h1>
      <div class="co-steps">
        ${step(1, L('Адрес и способ доставки', 'Мекенжай және жеткізу тәсілі', 'Address and delivery'), L('Выберите способ доставки', 'Жеткізу тәсілін таңдаңыз', 'Choose a delivery method'), !!co().address, 'co-address')}
        ${step(2, L('Получатель', 'Алушы', 'Recipient'), L('Ввести контактные данные', 'Байланыс деректерін енгізу', 'Enter contact details'), !!co().contact, 'co-contact')}
        ${step(3, L('Оплата', 'Төлем', 'Payment'), L('Выбрать способ оплаты', 'Төлем тәсілін таңдау', 'Choose a payment method'), false, 'co-pay')}
      </div>
      <div class="f-grow"></div>${totalsBlock()}
      <div class="f-bottom">${fButton(L('Оформить заказ', 'Тапсырыс беру', 'Place order'), 'data-act="co-next"')}</div>`,
  };
};
ACTIONS['co-next'] = () => flow.open(!co().address ? 'co-address' : !co().contact ? 'co-contact' : 'co-pay');

/* ---------- Address, contacts ---------- */

SCREENS['co-address'] = () => {
  const d = co().draft; if (d.city === undefined) d.city = L('Москва', 'Мәскеу', 'Moscow');
  return {
    top: true,
    html: `${backBtn()}<h1 class="f-title f-title--bar f-title--two">${L('Адрес<br>и способ доставки', 'Мекенжай<br>және жеткізу', 'Address<br>and delivery')}</h1>
      <div class="f-form">
        ${field('city', L('Город', 'Қала', 'City'), 'f-input--light')}
        ${field('street', L('Улица и дом', 'Көше және үй', 'Street and house'))}
        <div class="f-two">${field('building', L('Корпус', 'Корпус', 'Building'))}${field('flat', L('Квартира', 'Пәтер', 'Flat'))}</div>
        <div class="f-two">${field('floor', L('Этаж', 'Қабат', 'Floor'))}${field('intercom', L('Домофон', 'Домофон', 'Intercom'))}</div>
        ${field('comment', L('Комментарии', 'Пікірлер', 'Comments'))}
      </div>
      <div class="f-bottom">${fButton(L('Готово', 'Дайын', 'Done'), 'data-act="co-save-address"')}</div>`,
  };
};
ACTIONS['co-save-address'] = () => {
  const d = co().draft;
  if (!(d.street || '').trim()) { document.querySelector('[data-field=street]').classList.add('is-bad'); return; }
  co().address = { city: d.city, street: d.street }; saveState(); flow.back();
};

SCREENS['co-contact'] = () => {
  const d = co().draft; if (d.email === undefined) d.email = 'alena@1234.ru';
  const box = (name, text) => `<label class="f-check"><input type="checkbox" data-field="${name}" ${d[name] ? 'checked' : ''}><i></i><span>${text}</span></label>`;
  return {
    top: true,
    html: `${backBtn()}<h1 class="f-title f-title--bar">${L('Контакты', 'Байланыс', 'Contacts')}</h1>
      <div class="f-form">${field('phone', L('Телефон', 'Телефон', 'Phone'))}${field('email', 'E-mail')}</div>
      <div class="f-grow"></div>
      <div class="f-checks">
        ${box('agree1', L('Я даю согласие на передачу моих персональных данных с целью осуществления доставки (возврата) товара третьим лицам', 'Тауарды жеткізу (қайтару) мақсатында жеке деректерімді үшінші тұлғаларға беруге келісемін', 'I agree to share my personal data with third parties for delivery (return) of the goods'))}
        ${box('agree2', L('Я даю согласие на получение рекламных рассылок в виде sms, email, push или в мессенджерах', 'Sms, email, push немесе мессенджерлер арқылы жарнамалық хабарламалар алуға келісемін', 'I agree to receive ads by sms, email, push or in messengers'))}
      </div>
      <div class="f-bottom">${fButton(L('Сохранить', 'Сақтау', 'Save'), 'data-act="co-save-contact"')}</div>`,
  };
};
ACTIONS['co-save-contact'] = () => {
  const d = co().draft;
  if (!(d.phone || '').trim() || !d.agree1) { document.querySelector(!(d.phone || '').trim() ? '[data-field=phone]' : '.f-check').classList.add('is-bad'); return; }
  co().contact = { phone: d.phone, email: d.email }; saveState(); flow.back();
};

/* ---------- Payment ---------- */

SCREENS['co-pay'] = () => ({
  top: true,
  html: `${backBtn()}<h1 class="f-title f-title--bar">${L('Оплата', 'Төлем', 'Payment')}</h1>
    <p class="f-label f-label--top">${L('Введите данные карты', 'Карта деректерін енгізіңіз', 'Enter card details')}</p>
    <div class="f-form">
      ${field('card', L('Номер карты', 'Карта нөмірі', 'Card number'))}
      <div class="f-two">${field('exp', L('Срок действия', 'Жарамдылық мерзімі', 'Expiry'))}${field('cvv', 'CVV')}</div>
      ${field('holder', L('Имя и фамилия владельца карты', 'Карта иесінің аты-жөні', 'Name on the card'))}
    </div>
    <div class="f-grow"></div>${totalsBlock()}
    <div class="f-bottom">${fButton(L('Оплатить', 'Төлеу', 'Pay'), 'data-act="co-pay-go"')}</div>`,
});
ACTIONS['co-pay-go'] = () => {
  const d = co().draft;
  if (!(co().address && co().contact)) return flow.back();
  if ((d.card || '').replace(/\D/g, '').length < 12) { document.querySelector('[data-field=card]').classList.add('is-bad'); return; }
  flow.open('co-wait');
};

SCREENS['co-wait'] = () => ({
  html: `<div class="f-center f-center--mascot">${poseArt('mascot-tomato-and-cucumber', 'png', 'pose--pair')}
    <h1 class="f-title f-title--sm">${L('Ожидание<br>подтверждения оплаты', 'Төлемді<br>растауды күтуде', 'Waiting for<br>payment confirmation')}</h1></div>`,
  onShow: () => flow.after(2200, () => flow.replace(consumeFail() ? 'co-fail' : 'co-done')),
});

SCREENS['co-done'] = () => ({
  html: `<button class="round-btn f-x" type="button" data-act="co-finish" aria-label="${L('Закрыть', 'Жабу', 'Close')}">${ICONS.cross}</button>
    <div class="f-center f-center--mascot">${poseArt('mascot-tomato-and-cucumber', 'png', 'pose--pair')}
    <h1 class="f-title f-title--sm">${L('Оплата прошла, чек отправлен на вашу электронную почту!', 'Төлем өтті, чек электрондық поштаңызға жіберілді!', 'Payment received, the receipt is on its way to your email!')}</h1>
    <p class="f-sub">${L('Ваш заказ будет 5–7 июня', 'Тапсырысыңыз 5–7 маусымда болады', 'Your order will arrive on June 5–7')}</p></div>
    <div class="f-bottom">${fButton(L('Завершить', 'Аяқтау', 'Finish'), 'data-act="co-finish"')}</div>`,
  onShow: () => {
    if (!state.lastOrderSaved) {
      state.orders.push({ no: 3900 + state.orders.length * 7 + 5, items: cartIds().map((id) => PRODUCT_BY_ID[id].file) });
      state.cart = {}; state.lastOrderSaved = true; saveState(); refresh();
    }
  },
});
ACTIONS['co-finish'] = () => { state.lastOrderSaved = false; saveState(); flow.close(); showTab('shop'); };

SCREENS['co-fail'] = () => ({
  html: `<div class="f-center f-center--mascot">${poseArt('mascot-tomato-sad', 'svg', 'pose--fail')}
    <h1 class="f-title f-title--sm">${L('Оплата не прошла', 'Төлем өтпеді', 'Payment failed')}</h1>
    <p class="f-sub">${L('Деньги не списаны. Проверьте данные карты или выберите другую', 'Ақша шешілген жоқ. Карта деректерін тексеріңіз немесе басқасын таңдаңыз', 'Nothing was charged. Check the card details or choose another one')}</p></div>
    <div class="f-bottom">${fButton(L('Попробовать снова', 'Қайта көру', 'Try again'), 'data-act="co-retry"')}${fButton(L('Вернуться в корзину', 'Себетке оралу', 'Back to cart'), 'data-act="co-cart"', 'text')}</div>`,
});
ACTIONS['co-retry'] = () => flow.replace('co-pay');
ACTIONS['co-cart'] = () => { flow.close(); showTab('shop'); document.querySelector('#open-cart').click(); };

/* ---------- Order history ---------- */

SCREENS['orders'] = () => {
  const thumbs = (files) => `<div class="o-thumbs">${files.map((f) => `<img src="${ART_DIR}${f}" alt="">`).join('')}</div>`;
  const card = (no, when, note, files) => `<li class="o-card"><div class="o-card__top"><b>${L('Заказ', 'Тапсырыс', 'Order')} №${no}</b><span>${when}</span></div><small>${note}</small>${thumbs(files)}</li>`;
  const mine = state.orders.map((o) => card(o.no, L('До 7 июня', '7 маусымға дейін', 'By June 7'), L('Доставка курьером', 'Курьермен жеткізу', 'Courier delivery'), o.items)).reverse().join('');
  const basil = 'product-03-basil.png', parsley = 'product-13-parsley.jpg';
  return {
    top: true,
    html: `${backBtn()}<h1 class="f-title f-title--bar">${L('Заказы', 'Тапсырыстар', 'Orders')}</h1>
      <div class="f-chip f-chip--light">${L('Активные заказы', 'Белсенді тапсырыстар', 'Active orders')}</div>
      <ul class="o-list">${mine}${card(3445, L('До 5 июня', '5 маусымға дейін', 'By June 5'), L('Ожидает в пункте выдачи', 'Беру нүктесінде күтуде', 'Waiting at the pickup point'), [basil, basil])}</ul>
      <div class="f-chip f-chip--light">${L('Завершённые заказы', 'Аяқталған тапсырыстар', 'Completed orders')}</div>
      <ul class="o-list">${card(3545, L('Пришло 25.04.2025', '25.04.2025 келді', 'Arrived 25.04.2025'), L('Доставка курьером', 'Курьермен жеткізу', 'Courier delivery'), [basil])}${card(3895, L('Пришло 25.04.2025', '25.04.2025 келді', 'Arrived 25.04.2025'), L('Доставка на пункт выдачи', 'Беру нүктесіне жеткізу', 'Delivery to a pickup point'), [basil, basil, basil])}</ul>`,
  };
};
document.querySelector('[data-orders]').addEventListener('click', () => flow.open('orders'));

/* ---------- Product page ---------- */

const PRODUCT_TEXT = {
  veg: ['Семена дают крепкие растения с сочными плодами. Легко растёт на подоконнике: нужен свет и регулярный полив.', 'Тұқымнан шырынды жемісті берік өсімдік өседі. Терезе алдында оңай өседі: жарық пен үнемі суару керек.', 'The seeds grow into sturdy plants with juicy fruit. Easy to grow on a windowsill: light and regular watering are enough.'],
  fruit: ['Ароматные ягоды и плоды дома круглый год. Любит свет и нежный полив.', 'Хош иісті жидектер мен жемістер жыл бойы үйде. Жарықты және жұмсақ суаруды ұнатады.', 'Fragrant fruit at home all year round. Likes light and gentle watering.'],
  herb: ['Семена дают ароматную и полезную зелень с насыщенным вкусом. Легко выращивать как в саду, так и в домашних условиях на подоконнике.', 'Тұқымнан хош иісті әрі пайдалы жасыл өседі. Бақта да, үйде терезе алдында да өсіру оңай.', 'The seeds give fragrant, healthy greens with a rich flavour. Easy to grow in the garden or on a windowsill at home.'],
  kit: ['Всё, что нужно, чтобы начать: горшок, почва и семена. Достаточно открыть коробку и посадить.', 'Бастау үшін бәрі бар: құмыра, топырақ және тұқым. Қорапты ашып, отырғызу жеткілікті.', 'Everything you need to start: a pot, soil and seeds. Just open the box and plant.'],
};
SCREENS['product'] = (id) => {
  const p = PRODUCT_BY_ID[id], lang = state.lang;
  const n = Object.values(state.cart).reduce((a, b) => a + b, 0);
  const info = p.level ? `<div class="pd-row"><div class="pd-box"><small>${L('Сложность', 'Күрделілігі', 'Difficulty')}</small><span class="pd-dots">${dots(p.level)}</span></div>
      <div class="pd-box pd-box--wide"><span>${p.light === 'part' ? PART_SUN : SUN}</span><p>${p.light === 'part' ? L('Хорошо растёт в полутени, достаточно 3–4 часов света в день.', 'Жартылай көлеңкеде жақсы өседі, күніне 3–4 сағат жарық жеткілікті.', 'Grows well in partial shade, 3–4 hours of light a day is enough.') : L('Любит яркий солнечный свет и растёт при 6–8 часах освещения в день.', 'Жарқын күн сәулесін ұнатады, күніне 6–8 сағат жарықта өседі.', 'Loves bright sun, grows with 6–8 hours of light a day.')}</p></div></div>
    <div class="pd-row"><div class="pd-box pd-box--grow"><small>${L('Сроки роста', 'Өсу мерзімі', 'Growth time')}</small><b>${formatDays(p.days, lang)}</b></div></div>` : '';
  return {
    top: true,
    html: `${backBtn()}<h1 class="f-title f-title--bar">${t(p.name, lang)}</h1>
      <button class="round-btn pd-cart" type="button" data-act="pd-cart" aria-label="${L('Корзина', 'Себет', 'Cart')}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.500l2 11h10l2-8H7"/><circle cx="9" cy="19.500" r="1.300"/><circle cx="17" cy="19.500" r="1.300"/></svg>${n ? `<span class="round-btn__badge">${n}</span>` : ''}</button>
      <img class="pd-img" src="${ART_DIR}${p.file}" alt="">${info}
      <p class="pd-text">${PRODUCT_TEXT[p.cat][LANGS.indexOf(lang)]}</p>
      <div class="f-bottom f-bottom--fade">${fButton(`${L('В корзину', 'Себетке', 'Add to cart')} · ${formatPrice(p.price, lang)}`, `data-act="pd-add" data-id="${p.id}"`)}</div>`,
  };
};
ACTIONS['pd-add'] = (b) => { addToCart(b.dataset.id, 1); flow.replace('product:' + b.dataset.id); };
ACTIONS['pd-cart'] = () => { flow.close(); showTab('shop'); openCart(); };
