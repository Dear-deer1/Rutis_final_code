/*
 * Shop tab: catalogue with category chips, and the cart screen.
 * The cart is kept in state.cart: { productId: quantity }.
 */

/* ---------- Catalogue ---------- */

const dots = (level) => [1, 2, 3].map((i) => `<i class="lvl lvl--${level}${i <= level ? ' is-on' : ''}"></i>`).join('');

const SUN = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>';
const PART_SUN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 6v3M4.500 10.500l2 2M19.500 10.500l-2 2"/></svg>';

function productCard(p, lang) {
  const info = p.level
    ? `<span class="p-chip">${dots(p.level)}</span><span class="p-chip">${p.light === 'part' ? PART_SUN : SUN}${formatDays(p.days, lang)}</span>`
    : `<span class="p-sub">${p.sub ? t(p.sub, lang) : p.subText}</span>`;
  return `
    <li class="product">
      <button class="product__open" type="button" data-product="${p.id}"><img class="product__img" src="${ART_DIR}${p.file}" alt=""><span class="product__name">${t(p.name, lang)}</span></button>
      <span class="product__info">${info}</span>
      <span class="product__buy">
        <span class="product__price">${formatPrice(p.price, lang)}</span>
        <button class="round-add" type="button" data-add="${p.id}" aria-label="${t('shop.addToCart', lang)}: ${t(p.name, lang)}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </span>
    </li>`;
}

function cartCount() {
  return Object.values(state.cart).reduce((sum, n) => sum + n, 0);
}

function renderShop() {
  const lang = state.lang;
  const items = PRODUCTS.filter((p) => state.shopCat === 'all' || p.cat === state.shopCat);
  $('#product-grid').innerHTML = items.map((p) => productCard(p, lang)).join('');
  document.querySelectorAll('#shop-filters [data-cat]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.cat === state.shopCat));
  });
  const badge = $('#cart-badge');
  badge.textContent = cartCount();
  badge.hidden = cartCount() === 0;
  $('#open-cart').setAttribute('aria-label', `${t('shop.cart', lang)} (${cartCount()})`);
}

// A tap on the active chip turns the filter off
$('#shop-filters').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-cat]');
  if (!btn) return;
  state.shopCat = state.shopCat === btn.dataset.cat ? 'all' : btn.dataset.cat;
  saveState();
  renderShop();
});

$('#product-grid').addEventListener('click', (e) => {
  const open = e.target.closest('[data-product]');
  if (open) return flow.open('product:' + open.dataset.product);
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  addToCart(btn.dataset.add, 1);
  btn.classList.remove('is-pop'); void btn.offsetWidth; btn.classList.add('is-pop'); // small bounce
});

/* ---------- Cart ---------- */

function addToCart(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) delete state.cart[id]; else state.cart[id] = next;
  saveState();
  renderShop();
  if (!$('#cart').hidden) renderCart();
}

function renderCart() {
  const lang = state.lang;
  const ids = Object.keys(state.cart);
  const sum = ids.reduce((s, id) => s + PRODUCT_BY_ID[id].price * state.cart[id], 0);
  const delivery = ids.length ? DELIVERY_PRICE : 0;
  const rows = ids.map((id) => {
    const p = PRODUCT_BY_ID[id];
    return `
      <li class="cart-item">
        <img src="${ART_DIR}${p.file}" alt="">
        <div class="cart-item__body">
          <p class="cart-item__name">${t(p.name, lang)}</p>
          <div class="cart-item__row">
            <span class="cart-item__price">${formatPrice(p.price * state.cart[id], lang)}</span>
            <span class="stepper">
              <button type="button" data-step="-1" data-id="${id}" aria-label="${t('cart.minus', lang)}">−</button>
              <span aria-live="polite">${state.cart[id]}</span>
              <button type="button" data-step="1" data-id="${id}" aria-label="${t('cart.plus', lang)}">+</button>
            </span>
          </div>
        </div>
      </li>`;
  }).join('');

  $('#cart').innerHTML = `
    <header class="cart__head">
      <button class="round-btn round-btn--dark" type="button" id="cart-back" aria-label="${t('cart.back', lang)}">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>
      </button>
      <h2 id="cart-title">${t('shop.cart', lang)}</h2>
    </header>
    <ul class="cart__items">${rows || `<li class="cart__empty">${t('cart.empty', lang)}</li>`}</ul>
    <div class="cart__bottom">
      <div class="promo">${t('cart.promo', lang)}</div>
      <dl class="summary">
        <div><dt>${t('cart.items', lang)}</dt><dd>${formatPrice(sum, lang)}</dd></div>
        <div><dt>${t('cart.delivery', lang)}</dt><dd>${formatPrice(delivery, lang)}</dd></div>
        <div class="summary__total"><dt>${t('cart.total', lang)}</dt><dd>${formatPrice(sum + delivery, lang)}</dd></div>
      </dl>
      <button class="btn-primary" type="button" id="cart-checkout" ${ids.length ? '' : 'disabled'}>${t('cart.checkout', lang)}</button>
    </div>`;
}

function openCart() {
  renderCart();
  $('#cart').hidden = false;
  requestAnimationFrame(() => { $('#cart').classList.add('is-open'); $('#cart-back').focus(); });
}
function closeCart() {
  $('#cart').classList.remove('is-open');
  $('#cart').hidden = true;
  $('#open-cart').focus();
}

$('#open-cart').addEventListener('click', openCart);
$('#cart').addEventListener('click', (e) => {
  if (e.target.closest('#cart-back')) return closeCart();
  if (e.target.closest('#cart-checkout')) { closeCart(); return flow.open('co-summary'); }
  const step = e.target.closest('[data-step]');
  if (step) addToCart(step.dataset.id, Number(step.dataset.step));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#cart').hidden) closeCart();
});

renderers.push(() => { renderShop(); if (!$('#cart').hidden) renderCart(); });
