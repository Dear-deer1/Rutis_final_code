/* Flows: first launch. Language -> splash -> 3 photo slides -> mascots slide -> sign in / sign up -> survey -> plan ready. */

const sv = () => state.survey;
const dotsRow = (n, i) => `<span class="o-dots">${Array.from({ length: n }, (_, k) => `<i class="${k === i ? 'is-on' : ''}"></i>`).join('')}</span>`;
const skipBtn = () => `<button class="f-skip" type="button" data-act="onb-skip">${L('Пропустить', 'Өткізу', 'Skip')}</button>`;
const navBtns = (next) => `<div class="f-bottom f-bottom--row"><button class="f-btn f-btn--light" type="button" data-back>${L('Назад', 'Артқа', 'Back')}</button>${fButton(L('Далее', 'Әрі қарай', 'Next'), next)}</div>`;

/* ---------- Language ---------- */

SCREENS['onb-lang'] = () => {
  const row = (code, name, sub) => `<button class="lang-row" type="button" data-act="onb-lang" data-code="${code}" aria-pressed="${state.lang === code}"><span><b>${name}</b><small>${sub}</small></span><i></i></button>`;
  return {
    html: `<img class="onb-lang__art" src="${IL}onb-language-mascots.png" alt="">
      <h1 class="f-title f-title--lg">Тіл · Язык · Language</h1>
      <p class="f-hint">${L('Язык можно поменять позже в настройках', 'Тілді кейін параметрлерден өзгертуге болады', 'You can change the language later in settings')}</p>
      <div class="lang-rows">${row('kz', 'Қазақша', 'Қазақ тілі')}${row('ru', 'Русский', 'Русский язык')}${row('en', 'English', 'English')}</div>
      <div class="f-bottom">${fButton(L('Продолжить', 'Жалғастыру', 'Continue'), 'data-go="onb-splash"')}</div>`,
  };
};
ACTIONS['onb-lang'] = (b) => { state.lang = b.dataset.code; saveState(); refresh(); flow.redraw(); };

/* ---------- Splash and slides ---------- */

SCREENS['onb-splash'] = () => ({
  html: `<h1 class="onb-logo">Rutis</h1>
    <p class="f-sub onb-hello">${L('Привет, начни выращивать свой огород вместе с нами', 'Сәлем, бақшаңды бізбен бірге өсіре баста', 'Hi! Start growing your garden with us')}</p>
    ${poseArt('mascot-group-all', 'png', 'pose--group')}
    <div class="f-bottom">${fButton(L('Начать вместе с нами', 'Бізбен бірге бастау', 'Start with us'), 'data-go="onb-s1"')}${fButton(L('Создать аккаунт / войти', 'Тіркелу / кіру', 'Sign up / log in'), 'data-go="auth-login"', 'text')}</div>`,
});

const slide = (i, photo, text) => ({
  html: `<div class="sl__photo" style="background-image:url(${PH}${photo})"></div>
    <div class="sl__card"><p>${text}</p>${dotsRow(3, i)}</div>
    <div class="f-bottom">${fButton(L('Продолжить', 'Жалғастыру', 'Continue'), `data-go="${i < 2 ? 'onb-s' + (i + 2) : 'onb-s4'}"`)}${skipBtn()}</div>`,
});
SCREENS['onb-s1'] = () => slide(0, 'onb-photo-1-tracker.jpg', L('Следи за ростом растений<br>в трекере', 'Өсімдіктердің өсуін<br>трекерде бақыла', 'Track your plants<br>growing in the tracker'));
SCREENS['onb-s2'] = () => slide(1, 'onb-photo-2-no-experience.jpg', L('Создавай домашний огород<br>без опыта', 'Үй бақшасын<br>тәжірибесіз жаса', 'Build a home garden<br>with no experience'));
SCREENS['onb-s3'] = () => slide(2, 'onb-photo-3-reminders.jpg', L('Получай напоминания<br>о поливе и уходе', 'Суару және күтім<br>туралы еске салғыш ал', 'Get reminders<br>about watering and care'));
SCREENS['onb-s4'] = () => ({
  html: `<img class="onb-s4__art" src="${IL}onb-slide4-onion-and-tomato.png" alt="">
    <h1 class="f-title f-title--md">${L('Выращивай свежие овощи и зелень прямо у себя дома', 'Балғын көкөніс пен жасылды үйде өсір', 'Grow fresh vegetables and greens right at home')}</h1>
    <div class="f-bottom">${fButton(L('Зарегистрироваться', 'Тіркелу', 'Sign up'), 'data-go="auth-register"')}${fButton(L('Войти', 'Кіру', 'Log in'), 'data-go="auth-login"', 'text')}</div>`,
});
ACTIONS['onb-skip'] = () => flow.open('onb-s4');

/* ---------- Sign in / sign up ---------- */

const authTop = (title) => `<img class="auth-logo" src="${IL}auth-logo.png" alt="Rutis"><h1 class="f-title f-title--md">${title}</h1>`;
const socials = () => `<p class="auth-or">${L('или', 'немесе', 'or')}</p><div class="auth-social"><button type="button" class="soc soc--vk" data-act="demo-toast" aria-label="VK">VK</button><button type="button" class="soc soc--ya" data-act="demo-toast" aria-label="Yandex">Я</button></div>`;
const mail = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>`;

SCREENS['auth-login'] = () => {
  const d = co().draft; if (d.loginEmail === undefined) d.loginEmail = 'alena@1234.ru'; if (d.loginName === undefined) d.loginName = L('Алена', 'Алена', 'Alena');
  return { top: true, html: `${backBtn()}<div class="auth">${authTop(L('Войти', 'Кіру', 'Log in'))}
    <div class="f-form f-form--auth">${field('loginEmail', 'E-mail')}${field('loginName', L('Имя', 'Аты', 'Name'))}</div>
    <button class="auth-link" type="button" data-act="auth-login-go">${L('Продолжить', 'Жалғастыру', 'Continue')}</button>
    <button class="auth-link" type="button" data-act="demo-toast">${L('Забыли пароль?', 'Құпиясөзді ұмыттыңыз ба?', 'Forgot password?')}</button>${socials()}</div>` };
};
ACTIONS['auth-login-go'] = () => { state.onboarded = true; saveState(); flow.close(); showToast('toast.welcome'); };

SCREENS['auth-register'] = () => ({
  top: true, html: `${backBtn()}<div class="auth">${authTop(L('Создать аккаунт', 'Аккаунт жасау', 'Create an account'))}
    <div class="f-form f-form--auth">${field('regEmail', L('Электронная почта', 'Электрондық пошта', 'Email'))}${field('regName', L('Ваше имя', 'Атыңыз', 'Your name'))}</div>
    <button class="auth-link" type="button" data-act="auth-register-go">${L('Продолжить', 'Жалғастыру', 'Continue')}</button>${socials()}</div>`,
});
ACTIONS['auth-register-go'] = () => {
  if (!/.+@.+\..+/.test(co().draft.regEmail || '')) { document.querySelector('[data-field=regEmail]').classList.add('is-bad'); return; }
  flow.open('auth-verify');
};
SCREENS['auth-verify'] = () => ({
  top: true, html: `${backBtn()}<div class="auth">${authTop(L('Подтвердите почту', 'Поштаны растаңыз', 'Confirm your email'))}
    <p class="f-sub">${L('Для подтверждения вашей почты введите код, который мы отправили', 'Поштаңызды растау үшін біз жіберген кодты енгізіңіз', 'Enter the code we sent to confirm your email')}</p>
    <div class="f-form f-form--auth">${field('code', L('Код из письма', 'Хаттағы код', 'Code from the email'), 'f-input--center')}</div>
    <button class="auth-link" type="button" data-act="auth-verify-go">${L('Продолжить', 'Жалғастыру', 'Continue')}</button>${socials()}</div>`,
});
ACTIONS['auth-verify-go'] = () => { if (!(co().draft.code || '').trim()) { document.querySelector('[data-field=code]').classList.add('is-bad'); return; } flow.open('sv-exp'); };

/* ---------- Survey ---------- */

const EXP = [['Новичок', 'Бастаушы', 'Beginner'], ['Пытаюсь разобраться', 'Түсінуге тырысамын', 'Figuring it out'], ['Есть, но неудачный', 'Бар, бірақ сәтсіз', 'Some, but unlucky'], ['Хорошо разбираюсь', 'Жақсы білемін', 'Know it well'], ['Эксперт', 'Сарапшы', 'Expert']];
SCREENS['sv-exp'] = () => ({
  html: `${skipBtn().replace('onb-skip', 'sv-skip')}
    <h1 class="f-title f-title--md sv-q">${L('Есть ли у вас опыт<br>в садоводстве?', 'Бақшашылықта<br>тәжірибеңіз бар ма?', 'Do you have any<br>gardening experience?')}</h1>
    <div class="sv-slider"><input type="range" min="0" max="4" step="1" value="${sv().exp}" id="sv-range" aria-label="${L('Опыт', 'Тәжірибе', 'Experience')}">
      <div class="sv-slider__row"><button type="button" class="sv-step" data-act="sv-exp-step" data-d="-1" aria-label="−">−</button><span id="sv-exp-label">${EXP[sv().exp][LANGS.indexOf(state.lang)]}</span><button type="button" class="sv-step" data-act="sv-exp-step" data-d="1" aria-label="+">+</button></div></div>
    ${navBtns('data-go="sv-count"')}`,
  onShow: (el) => {
    const r = el.querySelector('#sv-range'); const paint = () => r.style.setProperty('--p', (r.value / 4 * 100) + '%'); paint();
    r.addEventListener('input', () => { sv().exp = +r.value; saveState(); paint(); el.querySelector('#sv-exp-label').textContent = EXP[+r.value][LANGS.indexOf(state.lang)]; });
  },
});
ACTIONS['sv-exp-step'] = (b) => { const r = document.querySelector('#sv-range'); r.value = Math.max(0, Math.min(4, +r.value + +b.dataset.d)); r.dispatchEvent(new Event('input')); };
ACTIONS['sv-skip'] = () => flow.open('sv-plan');

SCREENS['sv-count'] = () => {
  const n = sv().count;
  return { html: `${skipBtn().replace('onb-skip', 'sv-skip')}
    ${n > 1 ? `<div class="sv-side"><img src="${IL}survey-plant-side-tomato.png" alt=""><img class="is-r" src="${IL}survey-plant-side-tomato.png" alt=""></div>` : ''}
    <h1 class="f-title f-title--md sv-q2">${L('Сколько растений<br>у вас сейчас?', 'Қазір қанша өсімдігіңіз<br>бар?', 'How many plants<br>do you have now?')}</h1>
    <img class="sv-plant" src="${IL}survey-plant-one-tomato.png" alt="">
    <div class="sv-count"><button type="button" class="sv-step sv-step--light" data-act="sv-count-step" data-d="-1" aria-label="−">−</button><b>${n}</b><button type="button" class="sv-step sv-step--light" data-act="sv-count-step" data-d="1" aria-label="+">+</button></div>
    ${navBtns('data-go="sv-freq"')}` };
};
ACTIONS['sv-count-step'] = (b) => { sv().count = Math.max(1, Math.min(9, sv().count + +b.dataset.d)); saveState(); flow.redraw(); };

const FREQ = [['Каждый день', 'Күн сайын', 'Every day'], ['2–3 раза в неделю', 'Аптасына 2–3 рет', '2–3 times a week'], ['Раз в неделю', 'Аптасына бір рет', 'Once a week'], ['По необходимости', 'Қажет болса', 'As needed']];
SCREENS['sv-freq'] = () => {
  const pts = FREQ.map((f, i) => { const a = (-52 + i * (104 / 3)) * Math.PI / 180; return { x: -70 + 215 * Math.cos(a), y: 180 + 215 * Math.sin(a), t: f[LANGS.indexOf(state.lang)], on: i === sv().freq, i }; });
  return { html: `${skipBtn().replace('onb-skip', 'sv-skip')}
    <h1 class="f-title f-title--md sv-q3">${L('Как часто вы готовы уделять<br>внимание растениям?', 'Өсімдіктерге қаншалықты<br>жиі көңіл бөле аласыз?', 'How often can you<br>look after your plants?')}</h1>
    <div class="dial" role="radiogroup"><svg viewBox="0 0 360 360" aria-hidden="true"><circle cx="-70" cy="180" r="215" fill="none" stroke="rgba(255,112,67,.55)" stroke-width="3"/></svg>
      ${pts.map((p) => `<button type="button" class="dial__pt ${p.on ? 'is-on' : ''}" role="radio" aria-checked="${p.on}" data-act="sv-freq-set" data-i="${p.i}" style="left:${p.x}px;top:${p.y}px"><i></i><span>${p.t}</span></button>`).join('')}</div>
    ${navBtns('data-go="sv-has"')}` };
};
ACTIONS['sv-freq-set'] = (b) => { sv().freq = +b.dataset.i; saveState(); flow.redraw(); };

const HAVE = [
  [L('У меня есть умный датчик', 'Менде ақылды датчик бар', 'I have a smart sensor'), `<img src="${PH.replace('photos', 'illustrations')}survey-have-sensor-photo.png" alt="">`],
  [L('У меня есть семена', 'Менде тұқым бар', 'I have seeds'), `<img src="${IL}survey-have-seeds-photo-a.png" alt="">`],
  [L('У меня пока ничего нет', 'Менде әзірге ештеңе жоқ', 'I have nothing yet'), `<img class="is-mascot" src="${IL}mascot-tomato-sad-pose-a.svg" alt="">`],
];
SCREENS['sv-has'] = () => ({
  html: `${skipBtn().replace('onb-skip', 'sv-skip')}
    <h1 class="f-title f-title--md sv-q3">${L('Выберите, что<br>у вас уже есть', 'Сізде не бар екенін<br>таңдаңыз', 'Choose what<br>you already have')}</h1>
    <div class="have" id="have">${HAVE.map((h) => `<div class="have__card"><div class="have__img">${h[1]}</div><p>${h[0]}</p></div>`).join('')}</div>
    <span class="o-dots o-dots--have" id="have-dots">${HAVE.map((_, i) => `<i class="${i === sv().has ? 'is-on' : ''}"></i>`).join('')}</span>
    ${navBtns('data-go="sv-plan"')}`,
  onShow: (el) => {
    const box = el.querySelector('#have'); const dots = el.querySelectorAll('#have-dots i');
    requestAnimationFrame(() => { box.scrollLeft = sv().has * box.clientWidth; });
    box.addEventListener('scroll', () => { const i = Math.round(box.scrollLeft / box.clientWidth); sv().has = i; dots.forEach((d, k) => d.classList.toggle('is-on', k === i)); saveState(); });
  },
});

SCREENS['sv-plan'] = () => ({
  html: `<img class="sv-plan__art" src="${IL}onb-plan-pepper-and-lemon.png" alt="">
    <h1 class="f-title f-title--md">${L('Ваш персональный<br>профиль готов', 'Жеке профиліңіз<br>дайын', 'Your personal<br>profile is ready')}</h1>
    <p class="f-sub f-sub--big">${L('Теперь выберите растения для своего домашнего огорода', 'Енді үй бақшаңыз үшін өсімдіктерді таңдаңыз', 'Now choose plants for your home garden')}</p>
    <div class="f-bottom">${fButton(L('Далее', 'Әрі қарай', 'Next'), 'data-act="sv-done"')}</div>`,
});
ACTIONS['sv-done'] = () => { state.onboarded = true; saveState(); flow.close(); showTab('shop'); };

/* ---------- Entry ---------- */

document.querySelector('#demo-onb').addEventListener('click', () => { flow.close(); flow.open('onb-lang'); });
