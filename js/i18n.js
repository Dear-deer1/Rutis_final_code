/*
 * Interface texts in three languages.
 * The Russian, Kazakh and English strings are the same as in the Figma
 * collection "Localization" (modes RU, KZ, EN).
 * Format:  key: [ru, kz, en]
 * The Kazakh strings for daily care are drafts and need a native speaker's check.
 */
const STRINGS = {
  'common.city': ['Москва', 'Алматы', 'Almaty'],
  'common.home': ['Главная', 'Басты бет', 'Home'],
  'common.garden': ['Огород', 'Бақша', 'Garden'],
  'common.shop': ['Магазин', 'Дүкен', 'Shop'],
  'common.profile': ['Профиль', 'Профиль', 'Profile'],
  'common.water': ['Полить', 'Суару', 'Water'],
  'common.prune': ['Обрезать', 'Кесу', 'Prune'],
  'common.transplant': ['Пересадить', 'Қайта отырғызу', 'Transplant'],
  'common.yesterday': ['вчера', 'кеше', 'yesterday'],
  'common.tolik': ['Толик • Помидор черри', 'Толик • Черри қызанағы', 'Tolik • Cherry tomato'],
  'common.done': ['Готово', 'Дайын', 'Done'],

  'home.alena': ['Алёна', 'Алёна', 'Alena'],
  'home.hi': ['Привет, Алёна!', 'Сәлем, Алёна!', 'Hi, Alena!'],
  'home.weather': ['Сегодня +22°, солнечно', 'Бүгін +22°, шуақты', 'Today +22°, sunny'],
  'home.advice': [
    'Убери томаты с южного подоконника — прямое солнце обожжёт листья',
    'Қызанақтарды оңтүстік терезе алдынан алып қой — тікелей күн жапырақтарды күйдіреді',
    'Move the tomatoes off the south windowsill — direct sun will scorch the leaves'],
  'home.inventory': ['Инвентарь', 'Құрал-жабдық', 'Inventory'],
  'home.needCare': ['растениям нужен уход', 'өсімдікке күтім керек', 'plants need care'],
  'home.fiveDays': ['5 дней', '5 күн', '5 days'],
  'home.untilHarvest': ['до ближайшего урожая', 'ең жақын егінге дейін', 'until the next harvest'],
  'home.diagTitle': ['Диагностика', 'Диагностика', 'Diagnostics'],
  'home.diagText': [
    'Проверь состояние растения или определи болезни по фото',
    'Өсімдіктің күйін тексер немесе ауруды фото бойынша анықта',
    'Check your plant\'s condition or identify diseases from a photo'],
  'home.aiScanner': ['ИИ-сканер', 'ЖИ-сканер', 'AI scanner'],
  'home.tasks': ['Задачи', 'Тапсырмалар', 'Tasks'],
  'home.forToday': ['на сегодня', 'бүгінге', 'for today'],
  'home.plants6': ['6 растений', '6 өсімдік', '6 plants'],
  'home.plants2': ['2 растения', '2 өсімдік', '2 plants'],

  'tasks.prepareNewPot': ['Подготовить новый горшок', 'Жаңа құмыра дайындау', 'Prepare a new pot'],
  'tasks.repotPlant': ['Перевалить растение', 'Өсімдікті ауыстырып отырғызу', 'Repot the plant'],
  'tasks.buryStem': ['Заглубить стебель', 'Сабақты тереңірек көму', 'Bury the stem deeper'],
  'tasks.checkSoil': [
    'Проверить, что верхние 2 см почвы сухие',
    'Топырақтың жоғарғы 2 см-і құрғақ екенін тексеріңіз',
    'Check that the top 2 cm of soil is dry'],
  'tasks.addWater': [
    'Если почва сухая, подлить 200–300 мл воды',
    'Топырақ құрғақ болса, 200–300 мл су құйыңыз',
    'If the soil is dry, add 200–300 ml of water'],
  'tasks.waterAll': ['Удобно полить все сразу', 'Барлығын бірден суарыңыз', 'Water them all at once'],
  'tasks.inspect': ['Осмотреть растение', 'Өсімдікті қарап шығу', 'Inspect the plant'],
  'tasks.removeLower': ['Удалить нижние листья', 'Төменгі жапырақтарды алып тастау', 'Remove the lower leaves'],
  'tasks.removeShoots': ['Удалить лишние пасынки', 'Артық жанама өркендерді алып тастау', 'Remove extra side shoots'],
  'tasks.pruneAll': ['Удобно обрезать все сразу', 'Барлығын бірден кесіңіз', 'Prune them all at once'],
  'tasks.konstantin': ['Константин • Огурец', 'Константин • Қияр', 'Konstantin • Cucumber'],
  'tasks.amigo': ['Амиго • Перец чили', 'Амиго • Чили бұрышы', 'Amigo • Chili pepper'],
  'tasks.murzik': ['Мурзик • Мини-лимон', 'Мурзик • Мини лимон', 'Murzik • Mini lemon'],
  'tasks.vasya': ['Вася • Болгарский перец', 'Вася • Болгар бұрышы', 'Vasya • Bell pepper'],
  'tasks.vovchik': ['Вовчик • Зелёный лук', 'Вовчик • Жасыл пияз', 'Vovchik • Green onion'],

  'react.bigPot': ['Ух ты, какой большой горшок!', 'Ой-бой, қандай үлкен құмыра!', 'Wow, what a big pot!'],
  'react.watered': ['Ура, мы попили!', 'Ура, су іштік!', 'Yay, we got a drink!'],
  'react.pruned': ['Спасибо за стрижку!', 'Кескенің үшін рақмет!', 'Thanks for the trim!'],
  'react.done': ['Готово!', 'Дайын!', 'Done!'],
  'react.next': ['К следующей задаче', 'Келесі тапсырмаға', 'To the next task'],
  'react.finish': ['Завершить', 'Аяқтау', 'Finish'],

  'care.tasksLeft': ['Осталось задач:', 'Қалған тапсырма:', 'Tasks left:'],
  'care.allDone': [
    'Все задачи на сегодня выполнены!',
    'Бүгінгі барлық тапсырма орындалды!',
    'All of today\'s tasks are done!'],

  'demo.reset': ['Начать заново', 'Қайта бастау', 'Start over'],
  'a11y.close': ['Закрыть', 'Жабу', 'Close'],
  'a11y.markDone': ['Отметить выполненной', 'Орындалды деп белгілеу', 'Mark as done'],
  /* ---- Garden ---- */
  'garden.all': ['все', 'барлығы', 'all'],
  'garden.needsCare': ['нужен уход', 'күтім керек', 'needs care'],
  'garden.add': ['Добавить растение', 'Өсімдік қосу', 'Add plant'],
  'sp.cucumber': ['Огурец', 'Қияр', 'Cucumber'],
  'sp.cherry': ['Черри', 'Черри', 'Cherry'],
  'sp.chili': ['Перчик чили', 'Чили бұрышы', 'Chili pepper'],
  'sp.lemon': ['Мини-лимон', 'Мини лимон', 'Mini lemon'],
  'sp.bell': ['Болгарский перец', 'Болгар бұрышы', 'Bell pepper'],
  'sp.onion': ['Зелёный лук', 'Жасыл пияз', 'Green onion'],
  'plant.konstantin': ['Константин', 'Константин', 'Konstantin'],
  'plant.tolik': ['Толик', 'Толик', 'Tolik'],
  'plant.amigo': ['Амиго', 'Амиго', 'Amigo'],
  'plant.murzik': ['Мурзик', 'Мурзик', 'Murzik'],
  'plant.vasya': ['Вася', 'Вася', 'Vasya'],
  'plant.vovchik': ['Вовчик', 'Вовчик', 'Vovchik'],

  /* ---- Shop ---- */
  'shop.vegetables': ['Овощи', 'Көкөністер', 'Vegetables'],
  'shop.fruits': ['Фрукты', 'Жемістер', 'Fruits'],
  'shop.herbs': ['Зелень', 'Көк шөптер', 'Herbs'],
  'shop.kits': ['Наборы', 'Жиынтықтар', 'Kits'],
  'shop.whatToPlant': ['Что лучше посадить', 'Не отырғызған дұрыс', 'What to plant'],
  'shop.pickedForYou': [
    'Подобрали для вас лучшие растения для выращивания именно с вашим опытом',
    'Сіздің тәжірибеңізге сай өсіруге ең қолайлы өсімдіктерді таңдадық',
    'We picked the best plants to grow for your experience level'],
  'shop.fromSixMonths': ['от 6 месяцев', '6 айдан бастап', 'from 6 months'],
  'shop.everythingToStart': ['Всё для старта', 'Бастау үшін қажеттінің бәрі', 'Everything to get started'],
  'shop.addToCart': ['В корзину', 'Себетке қосу', 'Add to cart'],
  'shop.cart': ['Корзина', 'Себет', 'Cart'],
  'prod.chili': ['Перец чили', 'Чили бұрышы', 'Chili pepper'],
  'prod.mint': ['Мята', 'Жалбыз', 'Mint'],
  'prod.basil': ['Базилик', 'Базилик', 'Basil'],
  'prod.cherry': ['Помидор черри', 'Черри қызанағы', 'Cherry tomato'],
  'prod.cucumber': ['Огурец', 'Қияр', 'Cucumber'],
  'prod.strawberry': ['Клубника', 'Құлпынай', 'Strawberry'],
  'prod.lemon': ['Мини-лимон', 'Мини-лимон', 'Mini lemon'],
  'prod.bell': ['Болгарский перец', 'Болгар бұрышы', 'Bell pepper'],
  'prod.dill': ['Укроп', 'Аскөк', 'Dill'],
  'prod.lettuce': ['Салат', 'Салат', 'Lettuce'],
  'prod.kit': ['Стартовый набор', 'Бастапқы жиынтық', 'Starter kit'],
  'prod.sensor': ['Датчик почвы', 'Топырақ датчигі', 'Soil sensor'],

  /* ---- Cart (texts from the Figma cart screen; empty state and toast are new) ---- */
  'cart.promo': ['Промокод', 'Промокод', 'Promo code'],
  'cart.items': ['Стоимость товаров', 'Тауарлар құны', 'Items'],
  'cart.delivery': ['Доставка', 'Жеткізу', 'Delivery'],
  'cart.total': ['Итого:', 'Барлығы:', 'Total:'],
  'cart.checkout': ['Оформить заказ', 'Тапсырыс беру', 'Checkout'],
  'cart.empty': ['В корзине пока пусто', 'Себет әзірге бос', 'Your cart is empty'],
  'cart.back': ['Назад', 'Артқа', 'Back'],
  'cart.minus': ['Убавить', 'Азайту', 'Remove one'],
  'cart.plus': ['Добавить', 'Қосу', 'Add one'],
  'cart.orderDemo': ['Оформление заказа не входит в демо', 'Тапсырыс беру демоға кірмейді', 'Checkout is not part of the demo'],

  /* ---- Profile ---- */
  'profile.level': ['3 уровень', '3-деңгей', 'Level 3'],
  'profile.orders': ['Заказы', 'Тапсырыстар', 'Orders'],
  'profile.settings': ['Настройки', 'Параметрлер', 'Settings'],
  'profile.subscription': ['Подписка', 'Жазылым', 'Subscription'],
  'profile.notifications': ['Уведомления', 'Хабарламалар', 'Notifications'],
  'profile.sensor': ['Датчик', 'Датчик', 'Sensor'],
  'profile.sensorText': ['Влажность, свет, температура', 'Ылғалдылық, жарық, температура', 'Moisture, light, temperature'],
  'common.community': ['Сообщество', 'Қауымдастық', 'Community'],
  'profile.communityText': ['Лента, челленджи, друзья', 'Лента, челленджтер, достар', 'Feed, challenges, friends'],

  'demo.onboarding': ['Показать онбординг', 'Онбордингті көрсету', 'Show onboarding'],
  'demo.fail': ['Следующий скан / оплата с ошибкой', 'Келесі скан / төлем қатемен', 'Next scan / payment fails'],
  'toast.planted': ['Растение добавлено в огород', 'Өсімдік бақшаға қосылды', 'Plant added to your garden'],
  'toast.welcome': ['С возвращением!', 'Қайта оралуыңызбен!', 'Welcome back!'],
  'toast.taskAdded': ['Задача добавлена, +10 exp', 'Тапсырма қосылды, +10 exp', 'Task added, +10 exp'],
  'toast.copied': ['Ссылка скопирована', 'Сілтеме көшірілді', 'Link copied'],
  'toast.demo': ['Этот раздел не входит в демо', 'Бұл бөлім демоға кірмейді', 'This part is not in the demo'],
};

const LANGS = ['ru', 'kz', 'en'];

/** Returns the text for a key in a language (falls back to Russian). */
function t(key, lang) {
  const row = STRINGS[key];
  if (!row) return key;
  const i = LANGS.indexOf(lang);
  return row[i] || row[0];
}
