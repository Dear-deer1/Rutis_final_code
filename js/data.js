/*
 * Demo data. The app has no backend, so plants and products are fixed.
 * Names and prices are the same as on the Figma screens.
 */

/* ---------- Garden ---------- */
// tasks: number in the small badge of the card; alert: orange "!" mark;
// needsCare: shown by the filter "needs care" (demo rule: 3 or more tasks)
const PLANTS = [
  { id: 'konstantin', name: 'plant.konstantin', species: 'sp.cucumber', file: 'plant-konstantin-cucumber.png',   tasks: 3, alert: false, needsCare: true  },
  { id: 'tolik',      name: 'plant.tolik',      species: 'sp.cherry',   file: 'plant-tolik-cherry-tomato.svg',   tasks: 4, alert: true,  needsCare: true  },
  { id: 'amigo',      name: 'plant.amigo',      species: 'sp.chili',    file: 'plant-amigo-chili-pepper.png',    tasks: 2, alert: false, needsCare: false },
  { id: 'murzik',     name: 'plant.murzik',     species: 'sp.lemon',    file: 'plant-murzik-mini-lemon.png',     tasks: 2, alert: false, needsCare: false },
  { id: 'vasya',      name: 'plant.vasya',      species: 'sp.bell',     file: 'plant-vasya-bell-pepper.png',     tasks: 3, alert: false, needsCare: true  },
  { id: 'vovchik',    name: 'plant.vovchik',    species: 'sp.onion',    file: 'plant-vovchik-green-onion.svg',   tasks: 4, alert: false, needsCare: true  },
];
const PLANT_BY_ID = Object.fromEntries(PLANTS.map((p) => [p.id, p]));

/* ---------- Shop ---------- */
// price: in roubles (RU market). For KZ and EN the price is in tenge, 5 times more (as in Figma).
// level: difficulty 1..3 dots; light: 'sun' or 'part' (icon in the chip)
// days: [from, to] or 'sixMonths'
const PRODUCTS = [
  { id: 'chili',      cat: 'veg',   name: 'prod.chili',      file: 'product-01-chili-pepper.png',  price: 500,  level: 2, light: 'sun',  days: [70, 90] },
  { id: 'mint',       cat: 'herb',  name: 'prod.mint',       file: 'product-02-mint.png',          price: 500,  level: 1, light: 'part', days: [7, 14] },
  { id: 'basil',      cat: 'herb',  name: 'prod.basil',      file: 'product-03-basil.png',         price: 500,  level: 2, light: 'sun',  days: [70, 90] },
  { id: 'cherry',     cat: 'veg',   name: 'prod.cherry',     file: 'product-04-cherry-tomato.png', price: 500,  level: 1, light: 'sun',  days: [7, 14] },
  { id: 'cucumber',   cat: 'veg',   name: 'prod.cucumber',   file: 'product-05-cucumber.png',      price: 450,  level: 2, light: 'sun',  days: [50, 60] },
  { id: 'strawberry', cat: 'fruit', name: 'prod.strawberry', file: 'product-06-strawberry.png',    price: 600,  level: 3, light: 'sun',  days: [90, 120] },
  { id: 'lemon',      cat: 'fruit', name: 'prod.lemon',      file: 'product-07-mini-lemon.png',    price: 900,  level: 3, light: 'sun',  days: 'sixMonths' },
  { id: 'bell',       cat: 'veg',   name: 'prod.bell',       file: 'product-08-bell-pepper.png',   price: 500,  level: 2, light: 'sun',  days: [80, 100] },
  { id: 'dill',       cat: 'herb',  name: 'prod.dill',       file: 'product-09-dill.png',          price: 250,  level: 1, light: 'sun',  days: [30, 40] },
  { id: 'lettuce',    cat: 'herb',  name: 'prod.lettuce',    file: 'product-10-lettuce.png',       price: 300,  level: 1, light: 'sun',  days: [25, 35] },
  { id: 'kit',        cat: 'kit',   name: 'prod.kit',        file: 'product-11-starter-kit.png',   price: 2490, sub: 'shop.everythingToStart' },
  { id: 'sensor',     cat: 'kit',   name: 'prod.sensor',     file: 'product-12-soil-sensor.png',   price: 1990, subText: 'Bluetooth' },
];
const PRODUCT_BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const DELIVERY_PRICE = 200; // roubles

/** Price text for the current market: RU in roubles, KZ and EN in tenge (x5). */
function formatPrice(rub, lang) {
  if (lang === 'ru') return `${rub} ₽`;
  const tenge = String(rub * 5).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${tenge} ₸`;
}

/** "70–90 days" in the current language. */
function formatDays(days, lang) {
  if (days === 'sixMonths') return t('shop.fromSixMonths', lang);
  const unit = { ru: 'дней', kz: 'күн', en: 'days' }[lang];
  return `${days[0]}–${days[1]} ${unit}`;
}
