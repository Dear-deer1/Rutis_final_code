/* Flows: planting a plant (QR -> instruction -> photo) and the soil sensor (connect, status, help). */
const PH = 'assets/photos/';
const IL = ART_DIR;

/* ---------- Planting ---------- */

SCREENS['plant-qr'] = () => ({
  bg: 'qr', top: true,
  html: `${backBtn('f-back--dark')}
    <h1 class="f-title f-title--ink">${L('Отсканируйте QR-код', 'QR-кодты сканерлеңіз', 'Scan the QR code')}</h1>
    <p class="f-sub f-sub--ink">${L('Наведите камеру на QR-код, он находится на задней стороне семян', 'Камераны QR-кодқа бағыттаңыз, ол тұқым қаптамасының артқы жағында', 'Point the camera at the QR code on the back of the seed pack')}</p>
    ${scanFrame(`<i class="scan__line"></i>`)}
    <div class="f-bottom">${fButton(L('Сканировать', 'Сканерлеу', 'Scan'), 'data-act="plant-scan"')}</div>`,
});
ACTIONS['plant-scan'] = () => {
  if (consumeFail()) return flow.replace('plant-fail');
  flow.open('plant-success');
};

SCREENS['plant-fail'] = () => ({
  html: `<div class="f-center f-center--mascot">${poseArt('mascot-tomato-sad', 'svg', 'pose--fail')}
    <h1 class="f-title">${L('Не получилось прочитать код', 'Кодты оқу мүмкін болмады', 'Could not read the code')}</h1>
    <p class="f-sub">${L('Протрите упаковку, добавьте света и держите камеру ровно', 'Қаптаманы сүртіп, жарық қосыңыз да, камераны тік ұстаңыз', 'Wipe the pack, add some light and hold the camera steady')}</p></div>
    <div class="f-bottom">${fButton(L('Попробовать снова', 'Қайта көру', 'Try again'), 'data-act="plant-retry"')}${fButton(L('На главную', 'Басты бетке', 'Home'), 'data-close', 'text')}</div>`,
});
ACTIONS['plant-retry'] = () => flow.replace('plant-qr');

SCREENS['plant-success'] = () => ({
  html: `<div class="f-head f-head--center"><h1 class="f-title">${L('Успешно', 'Сәтті', 'Success')}</h1><p class="f-sub">${L('Идет обработка данных', 'Деректер өңделуде', 'Processing data')}</p></div>
    ${scanFrame(`<img class="scan__qr" src="${PH}plant-qr-success-code.jpg" alt="">`)}
    <div class="f-bottom">${fButton(L('Перейти к инструкции', 'Нұсқаулыққа өту', 'Go to the instructions'), 'data-go="plant-howto"')}</div>`,
});

const stepCard = (n, art, text) => `
  <li class="step"><span class="step__n">${n} ${L('Шаг', 'Қадам', 'Step')}</span><p class="step__t">${text}</p>${art}</li>`;

SCREENS['plant-howto'] = () => {
  const steps = [
    stepCard(1, art('plant-step-1-watering-can.png', 'step__art step__art--can'), L('Подготовьте горшок и заполните его влажной почвой', 'Құмыраны дайындап, оны ылғал топырақпен толтырыңыз', 'Prepare the pot and fill it with moist soil')),
    stepCard(2, art('plant-step-2-tomato.png', 'step__art step__art--tom'), L('Поместите семена в небольшие лунки и присыпьте землёй', 'Тұқымды шағын шұңқырларға салып, топырақпен жабыңыз', 'Place the seeds in small holes and cover with soil')),
    stepCard(3, `<span class="step__art step__art--sun">${ICONS.sun}</span>`, L('Слегка полейте почву и поставьте горшок к источнику света', 'Топырақты сәл суарып, құмыраны жарыққа қойыңыз', 'Water the soil lightly and put the pot near the light')),
  ];
  if (state.sensor) steps.push(stepCard(4, art('plant-step-4-sensor-capsule.png', 'step__art step__art--cap'), L('Подключите датчик, по инструкции далее', 'Датчикті келесі нұсқаулық бойынша қосыңыз', 'Connect the sensor, see the next instructions')));
  return {
    top: true,
    html: `<div class="f-head f-head--center"><h1 class="f-title f-title--sm">${L('Инструкция высадки', 'Отырғызу нұсқаулығы', 'Planting instructions')}</h1><p class="f-plant">${L('Мята', 'Жалбыз', 'Mint')}</p></div>
      <ul class="steps">${steps.join('')}</ul>
      <div class="f-bottom f-bottom--fade">${fButton(L('Далее', 'Әрі қарай', 'Next'), state.sensor ? 'data-go="sensor-guide"' : 'data-go="plant-photo"')}</div>`,
  };
};

SCREENS['plant-photo'] = () => ({
  bg: 'photo',
  style: `background-image:url(${PH}plant-photo-soil-background.jpg)`,
  html: `<div class="f-head f-head--center f-head--over"><h1 class="f-title">${L('Сделать фотографию для архива', 'Мұрағат үшін фото түсіріңіз', 'Take a photo for the archive')}</h1><p class="f-sub">${L('Чтобы можно было отслеживать прогресс', 'Өсу барысын бақылау үшін', 'So that you can track the progress')}</p></div>
    ${scanFrame('<i class="scan__glass"></i>')}
    <div class="f-bottom">${fButton(L('Сделать фотографию', 'Фото түсіру', 'Take a photo'), 'data-go="plant-photo-done"')}${fButton(L('Пропустить', 'Өткізу', 'Skip'), 'data-act="plant-finish"', 'text')}</div>`,
  onShow: (el) => { el.style.backgroundImage = `url(${PH}plant-photo-soil-background.jpg)`; },
});

SCREENS['plant-photo-done'] = () => ({
  html: `<div class="f-head f-head--center"><h1 class="f-title">${L('Ваша фотография готова', 'Фотоңыз дайын', 'Your photo is ready')}</h1><p class="f-sub">${L('Она сохранится в архиве растения', 'Ол өсімдік мұрағатында сақталады', 'It will be saved in the plant archive')}</p></div>
    <img class="f-photo" src="${PH}plant-photo-soil-result.jpg" alt="">
    <div class="f-bottom">${fButton(L('Сохранить', 'Сақтау', 'Save'), 'data-act="plant-finish"')}</div>`,
});
ACTIONS['plant-finish'] = () => { flow.close(); showTab('garden'); showToast('toast.planted'); };

/* ---------- Sensor ---------- */

SCREENS['sensor-none'] = () => ({
  html: `${backBtn()}
    <div class="f-center f-center--top"><span class="mini-card"><b>${L('Вовчик', 'Вовчик', 'Vovchik')}</b><small>${L('Зелёный лук', 'Жасыл пияз', 'Green onion')}</small>${art('plant-vovchik-green-onion.svg', 'mini-card__art')}</span>
      <h1 class="f-title">${L('Датчик не подключён', 'Датчик қосылмаған', 'Sensor not connected')}</h1>
      <p class="f-sub">${L('Подключите датчик, чтобы видеть влажность, свет и температуру почвы.', 'Топырақтың ылғалдылығын, жарығын және температурасын көру үшін датчикті қосыңыз.', 'Connect the sensor to see soil moisture, light and temperature.')}</p></div>
    <div class="f-bottom">${fButton(L('Подключить датчик', 'Датчикті қосу', 'Connect sensor'), 'data-go="sensor-bt"')}${fButton(L('Купить датчик', 'Датчик сатып алу', 'Buy a sensor'), 'data-act="sensor-buy"', 'light')}</div>`,
});
ACTIONS['sensor-buy'] = () => { flow.close(); state.shopCat = 'kit'; saveState(); showTab('shop'); refresh(); };

SCREENS['sensor-bt'] = () => ({
  html: `${backBtn()}
    <div class="f-center f-center--top"><img class="f-round" src="${IL}sensor-bluetooth-basil.png" alt="">
      <h1 class="f-title">${L('Разрешите Bluetooth', 'Bluetooth-қа рұқсат беріңіз', 'Allow Bluetooth')}</h1>
      <p class="f-sub">${L('Он нужен, чтобы найти датчик рядом. Данные остаются на вашем телефоне.', 'Ол жақын жердегі датчикті табу үшін қажет. Деректер телефоныңызда қалады.', 'It is needed to find the sensor nearby. Data stays on your phone.')}</p></div>
    <div class="f-bottom">${fButton(L('Разрешить', 'Рұқсат ету', 'Allow'), 'data-go="sensor-qr"')}${fButton(L('Не сейчас', 'Қазір емес', 'Not now'), 'data-close', 'text')}</div>`,
});

SCREENS['sensor-qr'] = () => ({
  bg: 'qr', top: true,
  html: `${backBtn('f-back--dark')}
    <h1 class="f-title f-title--ink">${L('Наведите камеру на QR-код', 'Камераны QR-кодқа бағыттаңыз', 'Point the camera at the QR code')}</h1>
    <p class="f-sub f-sub--ink">${L('Он находится в инструкции', 'Ол нұсқаулықта', 'It is in the instruction leaflet')}</p>
    ${scanFrame(`<i class="scan__line"></i>`)}
    <div class="f-bottom">${fButton(L('Сканировать', 'Сканерлеу', 'Scan'), 'data-go="sensor-connecting"')}</div>`,
});

SCREENS['sensor-connecting'] = () => ({
  html: `<div class="f-head f-head--center"><h1 class="f-title">${L('Подключение датчика', 'Датчикті қосу', 'Connecting the sensor')}</h1><p class="f-sub">${L('Идет обработка данных', 'Деректер өңделуде', 'Processing data')}</p></div>
    ${scanFrame(`<img class="scan__qr" src="${PH}sensor-connecting-qr.jpg" alt="">`)}
    <div class="f-bottom"></div>`,
  onShow: () => flow.after(1600, () => {
    if (consumeFail()) return flow.replace('sensor-error');
    state.sensor = true; saveState(); flow.replace('sensor-connected');
  }),
});

SCREENS['sensor-connected'] = () => ({
  html: `<div class="f-center f-center--mascot">${poseArt('mascot-tomato-and-cucumber', 'png', 'pose--pair')}
    <h1 class="f-title f-title--sm">${L('Датчик подключен!', 'Датчик қосылды!', 'Sensor connected!')}</h1>
    <p class="f-sub f-sub--big">${L('Ваша подписка на 1 год активирована', 'Сіздің 1 жылдық жазылымыңыз іске қосылды', 'Your 1-year subscription is active')}</p></div>
    <div class="f-bottom">${fButton(L('Посадить растение', 'Өсімдік отырғызу', 'Plant something'), 'data-act="sensor-plant"')}</div>`,
});
ACTIONS['sensor-plant'] = () => flow.replace('plant-qr');

SCREENS['sensor-error'] = () => ({
  top: true,
  html: `${backBtn()}
    <div class="f-head"><span class="pill pill--bad">${ICONS.cross} ${L('Нет связи', 'Байланыс жоқ', 'No connection')}</span>
      <h1 class="f-title f-title--left">${L('Не удаётся подключить датчик', 'Датчикті қосу мүмкін емес', 'Cannot connect the sensor')}</h1></div>
    <p class="f-label">${L('Попробуйте по порядку:', 'Ретімен көріңіз:', 'Try in order:')}</p>
    <ul class="f-rows">
      ${[[L('Включите Bluetooth', 'Bluetooth қосыңыз', 'Turn on Bluetooth'), L('в шторке или настройках', 'мәзірде немесе баптауларда', 'in the control centre or settings')],
         [L('Поднесите телефон ближе', 'Телефонды жақынырақ ұстаңыз', 'Move the phone closer'), L('на расстояние до 1 метра', '1 метрге дейінгі қашықтықта', 'within 1 metre')],
         [L('Нажмите кнопку на датчике', 'Датчиктегі батырманы басыңыз', 'Press the button on the sensor'), L('и держите 3 секунды', 'және 3 секунд ұстаңыз', 'and hold for 3 seconds')]]
        .map((r, i) => `<li class="f-row"><span class="f-row__n">${i + 1}</span><span class="f-row__t"><b>${r[0]}</b><small>${r[1]}</small></span>${ICONS.chev}</li>`).join('')}
    </ul>
    <div class="f-bottom">${fButton(L('Повторить', 'Қайталау', 'Retry'), 'data-go="sensor-connecting"')}${fButton(L('Нужна помощь', 'Көмек керек', 'Need help'), 'data-act="demo-toast"', 'text')}</div>`,
});
ACTIONS['demo-toast'] = () => showToast('toast.demo');

SCREENS['sensor-guide'] = () => ({
  top: true,
  html: `<div class="f-head f-head--center"><h1 class="f-title f-title--sm">${L('Инструкция датчика', 'Датчик нұсқаулығы', 'Sensor instructions')}</h1></div>
    <ul class="steps">
      ${stepCard(1, art('plant-step-4-sensor-capsule.png', 'step__art step__art--cap'), L('Зарядите устройство перед первым использованием', 'Алғашқы қолданар алдында құрылғыны зарядтаңыз', 'Charge the device before first use'))}
      ${stepCard(2, art('sensor-step-2-lemon.png', 'step__art step__art--m'), L('Вставьте датчик в почву рядом с растением', 'Датчикті өсімдік жанындағы топыраққа қадаңыз', 'Insert the sensor into the soil next to the plant'))}
      ${stepCard(3, art('sensor-step-3-chili-plant.png', 'step__art step__art--photo'), L('Включите Bluetooth и подключите датчик в приложении', 'Bluetooth қосып, датчикті қосымшада қосыңыз', 'Turn on Bluetooth and connect the sensor in the app'))}
      ${stepCard(4, art('sensor-step-4-pepper.png', 'step__art step__art--m'), L('Дождитесь синхронизации данных', 'Деректер синхрондалуын күтіңіз', 'Wait for the data to sync'))}
    </ul>
    <div class="f-bottom f-bottom--fade">${fButton(L('Готово', 'Дайын', 'Done'), 'data-go="plant-photo"')}</div>`,
});

SCREENS['sensor-status'] = () => {
  const tile = (v, l) => `<div class="metric"><b>${v}</b><small>${l}</small></div>`;
  return {
    top: true,
    html: `${backBtn()}
      <h1 class="f-title f-title--left f-title--xl">${L('Датчик', 'Датчик', 'Sensor')}</h1>
      <div class="sensor-card"><img src="${IL}sensor-bluetooth-basil.png" alt=""><div><b>${L('Датчик почвы · Толик', 'Топырақ датчигі · Толик', 'Soil sensor · Tolik')}</b><span class="pill pill--ok">${ICONS.check} ${L('Подключён', 'Қосылған', 'Connected')}</span></div></div>
      <div class="metrics">${tile('64%', L('Влажность почвы', 'Топырақ ылғалдылығы', 'Soil moisture'))}${tile('23 °C', L('Температура', 'Температура', 'Temperature'))}${tile(L('1 200 лк', '1 200 лк', '1,200 lx'), L('Освещённость', 'Жарықтандыру', 'Light'))}${tile('87%', L('Заряд датчика', 'Датчик заряды', 'Battery'))}</div>
      <div class="chart"><small>${L('Влажность за сутки', 'Тәуліктік ылғалдылық', 'Moisture, 24 h')}</small>
        <svg viewBox="0 0 340 90" preserveAspectRatio="none" aria-hidden="true"><polyline points="4,70 50,52 96,62 150,40 200,48 250,22 300,28 336,26" fill="none" stroke="var(--ios-accent-orange)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>
        <small>${L('сейчас в норме · полив через 2 дня', 'қазір қалыпты · 2 күннен кейін суару', 'normal now · water in 2 days')}</small></div>
      <div class="f-bottom">${fButton(L('Отключить датчик', 'Датчикті ажырату', 'Disconnect sensor'), 'data-act="sensor-off"', 'light')}</div>`,
  };
};
ACTIONS['sensor-off'] = () => { state.sensor = false; saveState(); flow.replace('sensor-none'); };

/* ---------- Entry points ---------- */

document.querySelector('#add-plant').addEventListener('click', (e) => { e.stopImmediatePropagation(); flow.open('plant-qr'); }, true);
const sensorRow = document.querySelector('[data-sensor-row]');
if (sensorRow) sensorRow.addEventListener('click', (e) => { e.stopImmediatePropagation(); flow.open(state.sensor ? 'sensor-status' : 'sensor-none'); }, true);
