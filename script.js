const SITE_CONFIG = {
  name: 'Макси',
  relationshipStartDate: '2025-10-12',
  storagePrefix: 'maxi-little-world-v1'
};

const app = document.querySelector('#app');
const state = {
  section: 'intro',
  thisOrThatIndex: 0,
  boyfriendIndex: 0,
  jointIndex: 0,
  sentenceIndex: 0,
  heartIndex: 0
};

const thisOrThat = [
  'Поцелуй в шею или укус за губу?',
  'Встречать тебя только в моём белье или совсем без него?',
  'Долгая прелюдия на весь вечер или спонтанный страстный секс прямо сейчас?',
  'Мой шёпот на ушко или мои ногти у тебя на спине?',
  'Утренний секс перед работой или страсть поздней ночью?',
  'Совместный душ при свечах или горячая ванна с пеной на двоих?',
  'Флирт в публичном месте (где никто не видит) или откровенные фото в переписке?',
  'Повязка на глаза или связать руки нежным шелковым шарфом?',
  'Твои руки на моей талии или твои ладони на моих бедрах?',
  'Снять с меня одежду медленно зубами или сорвать её за секунду?',
  'Быть сверху и полностью контролировать процесс или подчиниться моему ритму?',
  'Глубокие медленные фрикции или быстрый безумный темп?',
  'Ласкать меня руками с открытыми глазами (глаза в глаза) или в полной темноте на ощупь?',
  'Секс перед огромным зеркалом или секс в абсолютной темноте?',
  'Легкое шлепанье по бедрам или крепкие сжатия и страстные укусы?',
  'Страстный доминирующий поцелуй или нежные поцелуи по всему телу от шеи до животика?',
  'Использовать съедобное масло/взбитые сливки или разогревающий лубрикант?',
  'Ты управляешь моими движениями или я делаю всё, что захочу, а ты просто наслаждаешься?',
  'Стоны мне прямо в губы или твой громкий контроль над моим дыханием?',
  'Оставить на мне засос/царапины или сохранить всё в тайне?',
  'Секс на кухонном столе или прямо на полу у дивана?',
  'Стоя у стены, когда ты держишь меня на весу, или классика на кровати?',
  'Оставить окна открытыми/шторы незадернутыми или полная приватность?',
  'Секс в машине на заднем сиденье или в отеле с панорамным видом?',
  'Быстрый секс в гардеробной/ванной во время вечеринки или бурная ночь дома?',
  'Использовать игрушки в процессе или только наши тела и руки?',
  'Оральные ласки для тебя в первую очередь или сначала довести до предела меня?',
  'Грязные разговоры (dirty talk) во время процесса или полная тишина, где слышно только дыхание?',
  'Долгая эстетичная прелюдия с маслом для массажа или грубый страстный секс «без прелюдий»?',
  'Заниматься этим под нашу любимую музыку или под звуки наших собственных стонов?'
];

const boyfriendQuestions = [
  'Какую пикантную сцену из фильма ты бы хотел повторить со мной?',
  'Что тебя больше соблазняет: мои губы или мой голос?',
  'Что во мне есть такого, что каждый раз сводит тебя с ума?',
  'Хотел бы ты видеть меня готовящей завтрак только в фартуке?',
  'Белье какого цвета мне идет больше всего?',
  'Если бы я попросила тебя прикоснуться прямо сейчас, ты бы прикоснулся?',
  'Что бы ты сделал, если бы не было никаких последствий?',
  'Какая мысль приходит тебе в голову каждый раз, когда ты видишь меня?',
  'В какой момент дня тебе особенно хочется, чтобы я была рядом физически?',
  'Что тебе хочется, чтобы я знала о твоих желаниях, но ты никогда не говорил вслух?',
  'Когда ты знакомился со мной, я была твоим «типажом»?',
  'Что я воспринимаю серьёзно, а тебе это кажется забавным?',
  'Какими тремя словами ты бы описал меня, когда я «злая от голода»?',
  'Если бы я была кошкой, то какая кличка у меня бы была?',
  'Что в моей реакции на то, что я не права, самое предсказуемое?',
  'Какую часть одежды тебе нравится снимать с меня больше всего?',
  'Представь, что ты в комнате с двадцатью девушками, и у тебя завязаны глаза. Никто из нас не может говорить — как ты найдёшь меня?',
  'Если бы ты потерял все воспоминания обо мне, что, по твоему мнению, могло бы вернуть тебя ко мне?',
  'Если бы мы только что встретились, как бы ты попытался меня завоевать?',
  'Если бы ты был девушкой, стал бы ты встречаться с собой-парнем?'
];

const jointQuestions = [
  'Какое твоё любимое время суток?',
  'Твоя самая большая слабость?',
  'Как ты расслабляешься?',
  'Что для тебя самое важное?',
  'Веришь ли ты в Бога?',
  'Что тебя вдохновляет?',
  'Без каких трех вещей ты не мог(ла) бы прожить?',
  'Как бы ты описал(а) себя тремя словами?',
  'На что ты обращаешь внимание, когда впервые встречаешь кого-то?',
  'Какие у тебя друзья?',
  'Какую песню ты любишь прямо сейчас?',
  'Твоя любимая книга?',
  'Чего ты боишься?',
  'Сколько детей ты хочешь?',
  'Твой любимый цветок?',
  'Чай или кофе?',
  'Если бы ты мог(ла) играть на любом инструменте, какой бы это был?',
  'Любимый праздник?',
  'Какие места ты хочешь посетить?',
  'Обязательные бьюти-продукты / средства ухода?',
  'Что тебе в себе нравится больше всего?',
  'Как звали твоего первого питомца?',
  'Любимые приложения на телефоне?',
  'Где ты видишь себя через десять лет?',
  'Любимый режиссёр?',
  'Каких трёх знаменитостей ты бы пригласил(а) на чай?',
  'Любимые дизайнеры?',
  'Любимый аромат?',
  'Оптимист(ка) или пессимист(ка)?',
  'Что-то из детства, что у тебя всё ещё есть?',
  'Веришь ли ты в судьбу?',
  'Бриллианты или жемчуг?',
  'Что ты не умеешь делать?',
  'Что ты обычно ешь на завтрак?',
  'Какой твой любимый цвет?',
  'Что тебя злит?',
  'Какой твой совет людям?',
  'Любимый вкус мороженого?',
  'Ты предпочитаешь тёмный или молочный шоколад?',
  'Какой твой любимый фрукт?',
  'Винтаж или новое?',
  'Кто твой любимый супергерой?',
  'Сладкое или солёное?',
  'Кошки или собаки?',
  'Любимая актриса?',
  'На какой концерт ты хочешь пойти?',
  'Какой сериал ты сейчас смотришь?',
  'Любимая певица?',
  'Любимый певец?',
  'Любишь ли ты готовить и печь?',
  'Какие слова из песни застряли у тебя в голове прямо сейчас?',
  'Сбылась ли у тебя какая-нибудь странная детская мечта?',
  'Что тебя пугало в детстве? И когда страх прошёл?',
  'Какой был твой любимый мультфильм?',
  'Как ты думаешь, ты смог(ла) бы победить в конкурсе по поеданию хот-догов на скорость?',
  'Хотел(а) бы ты, чтобы мы умели читать мысли друг друга?',
  'Насколько длительной должна быть идеальная прелюдия?',
  'Какая часть твоего тела самая чувствительная?',
  'Тебе нравятся разговоры во время близости или они отвлекают?',
  'Есть ли у тебя какие-нибудь табу?',
  'Если бы наша пара снималась в ситкоме, то в каком?',
  'Ты бы предпочел(ла) встретить меня раньше или оставил(а) бы всё как есть?',
  'Прогулка без плана и разговор по душам или идеальное свидание «по расписанию»?',
  'Кино дома под пледом или на последних рядах в кинотеатре?',
  'Ужин, который мы готовим вместе или доставка из любимого ресторана?',
  'Чай и разговоры вдвоем или коктейли на шумной вечеринке?',
  'Встречать рассвет на крыше или провожать закат на пляже?',
  'Киномарафон или автопутешествие?',
  'Танцевать под дождем или любоваться закатом?',
  'Написать друг другу любовные письма или спеть вдвоем?',
  'Ужин под звездным небом или завтрак на пляже?',
  'Путешествовать по миру или строить дом своей мечты?',
  'Веришь ли ты, что можно полностью изменить свою жизнь после 30?',
  'Считаешь ли ты, что у каждого есть хотя бы один талант, который способен изменить мир?',
  'Можешь ли ты представить себя счастливым(ой) в одиночестве?',
  'Веришь ли ты, что дружба между мужчиной и женщиной без романтики возможна?',
  'Согласен(на) ли ты, что иногда врать — это правильно?',
  'Произносить мое имя через каждое слово или навсегда забыть свое?'
];

const sentencePrompts = [
  'Больше всего меня заводит, когда ты…',
  'Если бы мы прямо сейчас остались одни в пустой комнате, я бы…',
  'Моя самая смелая сексуальная фантазия о нас — это…',
  'Картина в голове, от которой у меня перехватывает дыхание, когда я думаю о тебе, — это…',
  'Я невероятно хочу, чтобы однажды ночью мы попробовали…',
  'Ты выглядишь чертовски сексуально, когда…',
  'Мне безумно хочется прикоснуться к тебе прямо сейчас в районе…',
  'Если бы я могла сделать с тобой всё, что захочу, я бы начала с…',
  'Самая пикантная мысль о тебе, которая приходила мне в голову в людном месте, — это…',
  'Мой идеальный сценарий для дождливого вечера вдвоем начинается с…',
  'Я теряю контроль, когда твои губы касаются моей…',
  'Из всех твоих прикосновений больше всего меня сводит с ума, когда ты…',
  'Мне больше всего нравится, когда во время близости ты шепчешь мне…',
  'Самая чувствительная зона на моём теле, о которой ты точно должен знать, — это…',
  'Если ты хочешь быстро завести меня, тебе достаточно просто…',
  'Когда твои руки оказываются у меня на бедрах, я сразу хочу…',
  'Самый страстный поцелуй между нами был, когда мы…',
  'Я обожаю, когда ты берешь контроль в свои руки и…',
  'Одежда на мне, которую тебе стоит снять в первую очередь, — это…',
  'Я хочу, чтобы твои ласки длились бесконечно, когда ты…',
  'Мой самый любимый момент нашей последней близости — это когда ты…',
  'Маленькая деталь, которую ты делаешь в постели и которая сводит меня с ума, — это…',
  'Вещь, которую я стесняюсь попросить вслух, но очень хочу попробовать, — это…',
  'Место вне дома, где я мечтаю с тобой уединиться, — это…',
  'Самый горячий вид на тебя — это когда ты…',
  'Нам обязательно нужно повторить тот случай, когда мы…',
  'Когда я вижу тебя только в белье, первая мысль в моей голове — …',
  'Если ты приготовишь мне завтрак абсолютно без одежды, я…',
  'Главное условие для идеальной ночи любви — это…',
  'Секрет, который я держу про свои желания к тебе, заключается в том, что…'
];

const heartPhrases = ['Ты моё любимое место', 'С тобой спокойно', 'Ты моё солнышко', 'Я выбираю тебя', 'Мне хорошо рядом с тобой', 'Ты — мой человек'];
const cards = [
  ['home', 'В начало', 'Вернуться в центр нашего маленького мира.'],
  ['choice', 'Это или то', 'Тридцать горячих выборов — быстро, легко и без лишних объяснений.'],
  ['boyfriend', 'Вопросы для парня', 'Один вопрос за раз, чтобы читать и улыбаться.'],
  ['joint', 'Вопросы для совместных ответов', 'Большой разговор для двоих — от вкусов до фантазий.'],
  ['sentences', 'Продолжи предложение', 'Фразы, которые хочется мысленно закончить.'],
  ['heart', 'Сердце любви', 'Тихое сердце, которое отвечает на прикосновение.'],
  ['together', 'Мы вместе с…', 'Самый тёплый счётчик нашего времени.'],
  ['site-time', 'Время на сайте', 'Сколько минут ты уже в этом мире.']
];

const key = (name) => `${SITE_CONFIG.storagePrefix}:${name}`;
const pad = (value, size = 2) => String(value).padStart(size, '0');

function shell(title, subtitle, content) {
  return `<section class="panel view"><button class="home-btn" data-section="home" type="button">В начало</button><p class="eyebrow">${subtitle}</p><h1>${title}</h1>${content}</section>`;
}

function render(html) {
  app.innerHTML = html;
  bindCommon();
}

function bindCommon() {
  document.querySelectorAll('[data-section]').forEach((btn) => btn.addEventListener('click', () => showSection(btn.dataset.section)));
}

function showSection(section) {
  state.section = section === 'home' ? 'hub' : section;
  const views = {
    hub: renderHub,
    choice: renderChoice,
    boyfriend: renderBoyfriendQuestions,
    joint: renderJointQuestions,
    sentences: renderSentences,
    heart: renderHeart,
    together: renderTogether,
    'site-time': renderSiteTime
  };
  (views[state.section] || renderHub)();
}

function renderIntro() {
  render(`<section class="intro view"><div class="secret-card"><p class="eyebrow">Маленький секрет</p><h1>Считаешь ли ты себя самым лучшим мужчиной?</h1><p>Ответь честно, моё любимое солнышко ❤️</p><div class="actions"><button class="primary" id="yes">ДА</button><button class="ghost" id="no">НЕТ</button></div><p class="note" id="intro-note"></p><div id="continue-wrap"></div></div></section>`);
  document.querySelector('#yes').addEventListener('click', () => finishIntro('Я так и знала.'));
  document.querySelector('#no').addEventListener('click', () => finishIntro('Неправда, но я принимаю эту милую скромность.'));
}

function finishIntro(note) {
  document.querySelector('#intro-note').textContent = note;
  document.querySelector('#continue-wrap').innerHTML = `<div class="reveal"><h2>Попочка моя любимая ❤️</h2><button class="primary" id="continue">Продолжить</button></div>`;
  document.querySelector('#continue').addEventListener('click', () => {
    app.classList.add('entering');
    setTimeout(() => {
      app.classList.remove('entering');
      renderHub();
    }, 420);
  });
}

function renderHub() {
  render(`<section class="hub view"><p class="eyebrow">Добро пожаловать, любимый ❤️</p><h1>Наш маленький мир</h1><p class="lead">Тёплое место для выборов, вопросов, тихих признаний и красивых счётчиков.</p><div class="grid">${cards.map((card) => `<button class="card" data-section="${card[0]}"><span>${card[1]}</span><small>${card[2]}</small></button>`).join('')}</div></section>`);
}

function renderChoice() {
  const index = state.thisOrThatIndex;
  if (index >= thisOrThat.length) {
    renderCompletion('Это или то', 'готово', 'Ну всё… теперь я знаю о твоих предпочтениях немного больше ❤️');
    return;
  }

  const [firstOption, secondOption] = splitChoice(thisOrThat[index]);
  render(shell('Это или то', `${pad(index + 1)} / ${thisOrThat.length}`, `${progressBar(index, thisOrThat.length)}<article class="question-card"><p class="question-text">${thisOrThat[index]}</p><div class="choice-row"><button class="choice">${firstOption}</button><button class="choice">${secondOption}</button></div><p class="note" id="choice-note"></p></article>`));
  document.querySelectorAll('.choice').forEach((btn) => btn.addEventListener('click', () => {
    btn.classList.add('selected');
    document.querySelector('#choice-note').textContent = `Выбрано: ${btn.textContent}.`;
    setTimeout(() => {
      state.thisOrThatIndex += 1;
      renderChoice();
    }, 520);
  }));
}

function splitChoice(text) {
  const separators = [' или ', ' Или '];
  for (const separator of separators) {
    const index = text.indexOf(separator);
    if (index > -1) {
      const first = text.slice(0, index).replace(/[?…]+$/, '').trim();
      const second = text.slice(index + separator.length).replace(/[?]+$/, '').trim();
      return [first, second];
    }
  }
  return ['Первое', 'Второе'];
}

function renderBoyfriendQuestions() {
  renderSequential({
    title: 'Вопросы для парня',
    list: boyfriendQuestions,
    indexKey: 'boyfriendIndex',
    displayOffset: 1,
    doneTitle: 'Вопросы для парня',
    doneMessage: 'Кажется, ты знаешь меня уже слишком хорошо ❤️'
  });
}

function renderJointQuestions() {
  renderSequential({
    title: 'Вопросы для совместных ответов',
    list: jointQuestions,
    indexKey: 'jointIndex',
    displayOffset: 21,
    doneTitle: 'Вопросы для совместных ответов',
    doneMessage: 'Вот это разговор ❤️'
  });
}

function renderSentences() {
  renderSequential({
    title: 'Продолжи предложение',
    list: sentencePrompts,
    indexKey: 'sentenceIndex',
    displayOffset: 1,
    doneTitle: 'Продолжи предложение',
    doneMessage: 'Кажется, здесь было что продолжить… ❤️'
  });
}

function renderSequential({ title, list, indexKey, displayOffset, doneTitle, doneMessage }) {
  const index = state[indexKey];
  const displayNumber = index + displayOffset;
  const displayTotal = displayOffset + list.length - 1;
  const subtitle = `${pad(displayNumber)} / ${displayTotal}`;
  if (index >= list.length) {
    renderCompletion(doneTitle, 'готово', doneMessage);
    return;
  }

  render(shell(title, subtitle, `${progressBar(index, list.length)}<article class="question-card sequence-card"><span class="question-number">${pad(index + displayOffset)}</span><p class="question-text">${list[index]}</p><button class="primary next-btn" id="next-question">Далее</button></article>`));
  document.querySelector('#next-question').addEventListener('click', () => {
    const card = document.querySelector('.sequence-card');
    card.classList.add('leaving');
    setTimeout(() => {
      state[indexKey] += 1;
      renderSequential({ title, list, indexKey, displayOffset, doneTitle, doneMessage });
    }, 180);
  });
}

function renderCompletion(title, subtitle, message) {
  render(shell(title, subtitle, `<article class="question-card completion-card"><p class="question-text">${message}</p><button class="primary" data-section="home" type="button">Вернуться к разделам</button></article>`));
}

function progressBar(index, total) {
  return `<div class="progress" aria-hidden="true"><span style="width:${(index / total) * 100}%"></span></div>`;
}

function renderHeart() {
  render(shell('Сердце любви', 'прикоснись', `<button class="heart" id="heart" aria-label="Сердце любви">♥</button><p class="heart-phrase" id="heart-phrase">${heartPhrases[state.heartIndex]}</p>`));
  document.querySelector('#heart').addEventListener('click', (event) => {
    event.currentTarget.classList.remove('beat');
    void event.currentTarget.offsetWidth;
    event.currentTarget.classList.add('beat');
    state.heartIndex = (state.heartIndex + 1) % heartPhrases.length;
    document.querySelector('#heart-phrase').textContent = heartPhrases[state.heartIndex];
  });
}

function addCalendarUnit(date, unit, amount) {
  const next = new Date(date);
  if (unit === 'year') next.setFullYear(next.getFullYear() + amount);
  if (unit === 'month') next.setMonth(next.getMonth() + amount);
  return next;
}

function durationParts(from, to = new Date()) {
  if (Number.isNaN(from.getTime())) return null;
  if (to < from) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };

  let cursor = new Date(from);
  let years = 0;
  while (addCalendarUnit(cursor, 'year', 1) <= to) {
    cursor = addCalendarUnit(cursor, 'year', 1);
    years += 1;
  }

  let months = 0;
  while (addCalendarUnit(cursor, 'month', 1) <= to) {
    cursor = addCalendarUnit(cursor, 'month', 1);
    months += 1;
  }

  const remainder = to - cursor;
  return {
    years,
    months,
    days: Math.floor(remainder / 86400000),
    hours: Math.floor(remainder / 3600000) % 24,
    minutes: Math.floor(remainder / 60000) % 60,
    seconds: Math.floor(remainder / 1000) % 60
  };
}

function renderTogether() {
  render(shell('Мы вместе с…', 'с 12 октября 2025', `<div class="love-counter"><p class="counter-kicker">Мы вместе уже</p><div class="counter-feature" id="relationship-feature"></div><div class="counter-row" id="relationship-row"></div></div>`));
  updateRelationship();
}

function counterCard(value, label, className = '') {
  return `<div class="counter-card ${className}"><strong>${value}</strong><span>${label}</span></div>`;
}

function updateRelationship() {
  const feature = document.querySelector('#relationship-feature');
  const row = document.querySelector('#relationship-row');
  if (!feature || !row) return;

  const start = new Date(`${SITE_CONFIG.relationshipStartDate}T00:00:00`);
  const parts = durationParts(start);
  if (!parts) {
    feature.innerHTML = '<p class="note wide">Дата временно недоступна.</p>';
    row.innerHTML = '';
    return;
  }

  feature.innerHTML = [
    counterCard(parts.years, 'лет'),
    counterCard(parts.months, 'месяцев'),
    counterCard(pad(parts.days, 3), 'дней', 'days-card')
  ].join('');
  row.innerHTML = [
    counterCard(pad(parts.hours), 'часов'),
    counterCard(pad(parts.minutes), 'минут'),
    counterCard(pad(parts.seconds), 'секунд')
  ].join('');
}

function renderSiteTime() {
  render(shell('Ты здесь уже…', 'время на сайте', `<div class="site-clock"><strong id="site-min">0</strong><span>мин</span><strong id="site-sec">0</strong><span>сек</span></div>`));
  updateSessionTimer();
}

function updateSessionTimer() {
  const started = Number(sessionStorage.getItem(key('sessionStarted'))) || Date.now();
  sessionStorage.setItem(key('sessionStarted'), String(started));
  const diff = Math.floor((Date.now() - started) / 1000);
  const minutes = document.querySelector('#site-min');
  const seconds = document.querySelector('#site-sec');
  if (minutes && seconds) {
    minutes.textContent = Math.floor(diff / 60);
    seconds.textContent = diff % 60;
  }
}

setInterval(() => {
  updateRelationship();
  updateSessionTimer();
}, 1000);

renderIntro();
