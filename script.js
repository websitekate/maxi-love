const SITE_CONFIG = {
  name: 'Макси',
  relationshipStartDate: '2025-10-12',
  storagePrefix: 'maxi-little-world-v2'
};

const thisOrThat = [
  { question: 'Поцелуй в шею или укус за губу?', options: ['Поцелуй в шею', 'Укус за губу'] },
  { question: 'Встречать тебя только в моём белье или совсем без него?', options: ['Только в моём белье', 'Совсем без него'] },
  { question: 'Долгая прелюдия на весь вечер или спонтанный страстный секс прямо сейчас?', options: ['Долгая прелюдия', 'Спонтанная страсть'] },
  { question: 'Мой шёпот на ушко или мои ногти у тебя на спине?', options: ['Мой шёпот', 'Мои ногти'] },
  { question: 'Утренний секс перед работой или страсть поздней ночью?', options: ['Утром', 'Поздней ночью'] },
  { question: 'Совместный душ при свечах или горячая ванна с пеной на двоих?', options: ['Душ при свечах', 'Ванна с пеной'] },
  { question: 'Флирт в публичном месте (где никто не видит) или откровенная переписка?', options: ['Тайный флирт', 'Откровенная переписка'] },
  { question: 'Повязка на глаза или связать руки нежным шелковым шарфом?', options: ['Повязка на глаза', 'Шёлковый шарф'] },
  { question: 'Твои руки на моей талии или твои ладони на моих бедрах?', options: ['Руки на талии', 'Ладони на бёдрах'] },
  { question: 'Снять с меня одежду медленно зубами или сорвать её за секунду?', options: ['Медленно', 'За секунду'] },
  { question: 'Быть сверху и полностью контролировать процесс или подчиниться моему ритму?', options: ['Контролировать', 'Подчиниться ритму'] },
  { question: 'Глубокие медленные фрикции или быстрый безумный темп?', options: ['Медленно и глубоко', 'Быстрый темп'] },
  { question: 'Ласкать меня руками с открытыми глазами (глаза в глаза) или в полной темноте на ощупь?', options: ['Глаза в глаза', 'В темноте'] },
  { question: 'Секс перед огромным зеркалом или секс в абсолютной темноте?', options: ['Перед зеркалом', 'В темноте'] },
  { question: 'Легкое шлепанье по бедрам или крепкие сжатия и страстные укусы?', options: ['Лёгкое шлёпанье', 'Страстные укусы'] },
  { question: 'Страстный доминирующий поцелуй или нежные поцелуи по всему телу от шеи до животика?', options: ['Доминирующий поцелуй', 'Нежные поцелуи'] },
  { question: 'Использовать съедобное масло/взбитые сливки или разогревающий лубрикант?', options: ['Масло/сливки', 'Разогревающий лубрикант'] },
  { question: 'Ты управляешь моими движениями или я делаю всё, что захочу, а ты просто наслаждаешься?', options: ['Ты управляешь', 'Я делаю всё сама'] },
  { question: 'Стоны мне прямо в губы или твой громкий контроль над моим дыханием?', options: ['Стоны в губы', 'Контроль дыхания'] },
  { question: 'Оставить на мне засос/царапины или сохранить всё в тайне?', options: ['Оставить следы', 'Сохранить в тайне'] },
  { question: 'Секс на кухонном столе или прямо на полу у дивана?', options: ['На кухонном столе', 'На полу у дивана'] },
  { question: 'Стоя у стены, когда ты держишь меня на весу, или классика на кровати?', options: ['У стены', 'Классика на кровати'] },
  { question: 'Оставить окна открытыми/шторы незадернутыми или полная приватность?', options: ['Открытые окна', 'Полная приватность'] },
  { question: 'Секс в машине на заднем сиденье или в отеле с панорамным видом?', options: ['В машине', 'В отеле с видом'] },
  { question: 'Быстрый секс в гардеробной/ванной во время вечеринки или бурная ночь дома?', options: ['Быстро и рискованно', 'Бурная ночь дома'] },
  { question: 'Использовать игрушки в процессе или только наши тела и руки?', options: ['Игрушки', 'Только мы'] },
  { question: 'Оральные ласки для тебя в первую очередь или сначала довести до предела меня?', options: ['Сначала для тебя', 'Сначала для меня'] },
  { question: 'Грязные разговоры (dirty talk) во время процесса или полная тишина, где слышно только дыхание?', options: ['Dirty talk', 'Только дыхание'] },
  { question: 'Долгая эстетичная прелюдия с маслом для массажа или грубый страстный секс «без прелюдий»?', options: ['Эстетичная прелюдия', 'Без прелюдий'] },
  { question: 'Заниматься этим под нашу любимую музыку или под звуки наших собственных стонов?', options: ['Под музыку', 'Под наши звуки'] }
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


const heartPhrases = [
  'Ты моё любимое место', 'С тобой спокойно', 'Ты моё солнышко', 'Я выбираю тебя',
  'Мне хорошо рядом с тобой', 'Ты — мой человек', 'Вот бы сейчас тебя обнять',
  'Ты делаешь мой мир теплее', 'Мне нравится наш маленький мир', 'Ты особенный для меня'
];

const SECTION_DEFS = {
  choice: { title: 'Это или то', stateKey: 'thisOrThat', list: thisOrThat, type: 'choice', doneTitle: 'Ну всё… ❤️', doneText: '30 выборов позади.' },
  boyfriend: { title: 'Вопросы для парня', stateKey: 'boyfriendQuestions', list: boyfriendQuestions, type: 'next', doneTitle: 'Ты дошёл до конца ❤️', doneText: '' },
  joint: { title: 'Вопросы для совместных ответов', stateKey: 'jointQuestions', list: jointQuestions, type: 'next', doneTitle: 'Вот и всё ❤️', doneText: '' },
  sentences: { title: 'Продолжи предложение', stateKey: 'unfinishedSentences', list: sentencePrompts, type: 'next', doneTitle: 'Ты дошёл до конца ❤️', doneText: '' }
};

const hubGroups = [
  { title: 'Узнать друг друга', cards: [
    ['choice', 'Это или то', 'Тридцать горячих выборов — быстро и без лишних объяснений.'],
    ['boyfriend', 'Вопросы для парня', 'Один вопрос за раз, чтобы читать и улыбаться.'],
    ['joint', 'Вопросы для совместных ответов', 'Большой разговор для двоих — от вкусов до фантазий.']
  ]},
  { title: 'Между нами', cards: [
    ['sentences', 'Продолжи предложение', 'Фразы, которые хочется мысленно закончить.'],
    ['heart', 'Сердце любви', 'Тихое сердце, которое отвечает на прикосновение.']
  ]},
  { title: 'Наше время', cards: [
    ['together', 'Мы вместе с…', 'Самый тёплый счётчик нашего времени.'],
    ['site-time', 'Время на сайте', 'Сколько минут ты уже в этом мире.']
  ]}
];

const app = document.querySelector('#app');
const progressKey = `${SITE_CONFIG.storagePrefix}:progress`;
let lastHeartPhrase = -1;
let heartCooldown = false;
let easterClicks = [];
let easterShownAt = 0;
let state = loadProgress();

function defaultProgress() {
  return {
    progress: { thisOrThat: 0, boyfriendQuestions: 0, jointQuestions: 0, unfinishedSentences: 0 },
    visited: {},
    completed: {}
  };
}

function loadProgress() {
  try { return { ...defaultProgress(), ...JSON.parse(sessionStorage.getItem(progressKey) || '{}') }; }
  catch { return defaultProgress(); }
}
function saveProgress() { sessionStorage.setItem(progressKey, JSON.stringify(state)); }
const key = (name) => `${SITE_CONFIG.storagePrefix}:${name}`;
const pad = (value, size = 2) => String(value).padStart(size, '0');
const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));

function render(html) { app.innerHTML = html; bindCommon(); }
function bindCommon() { document.querySelectorAll('[data-section]').forEach((btn) => btn.addEventListener('click', () => showSection(btn.dataset.section))); }
function markVisited(section) { state.visited[section] = true; saveProgress(); }

function showSection(section) {
  const view = section === 'home' ? 'hub' : section;
  if (SECTION_DEFS[view]) return openSequential(view);
  if (view !== 'hub') markVisited(view);
  ({ hub: renderHub, heart: renderHeart, together: renderTogether, 'site-time': renderSiteTime }[view] || renderHub)();
}

function shell(title, subtitle, content) {
  return `<section class="panel view"><button class="home-btn" data-section="home" type="button">← В начало</button><p class="eyebrow">${subtitle}</p><h1>${title}</h1>${content}</section>`;
}

function renderIntro() {
  render(`<section class="intro view"><div class="secret-card"><p class="eyebrow">Маленький секрет</p><h1>Считаешь ли ты себя самым лучшим мужчиной?</h1><p>Ответь честно, моё любимое солнышко ❤️</p><div class="actions"><button class="primary" id="yes" type="button">ДА</button><button class="ghost" id="no" type="button">НЕТ</button></div><p class="note" id="intro-note"></p><div id="continue-wrap"></div></div></section>`);
  document.querySelector('#yes').addEventListener('click', () => finishIntro('Я так и знала.'));
  document.querySelector('#no').addEventListener('click', () => finishIntro('Неправда, но я принимаю эту милую скромность.'));
}
function finishIntro(note) {
  document.querySelector('#intro-note').textContent = note;
  document.querySelector('#continue-wrap').innerHTML = `<div class="reveal"><h2>Попочка моя любимая ❤️</h2><button class="primary" id="continue" type="button">Продолжить</button></div>`;
  document.querySelector('#continue').addEventListener('click', () => { app.classList.add('entering'); setTimeout(() => { app.classList.remove('entering'); renderHub(); }, 320); });
}

function renderHub() {
  const visitedCount = ['choice', 'boyfriend', 'joint', 'sentences', 'heart', 'together', 'site-time'].filter((id) => state.visited[id]).length;
  render(`<section class="hub view"><p class="eyebrow">Добро пожаловать, любимый ❤️</p><h1 id="hub-title" tabindex="0">Наш маленький мир</h1><p class="lead">Тёплое место для выборов, вопросов, тихих признаний и красивых счётчиков.</p><p class="hub-progress">Ты уже открыл ${visitedCount} из 7 уголков нашего мира ❤️</p><p class="easter" id="easter" aria-live="polite"></p><div class="hub-groups">${hubGroups.map((group) => `<section class="hub-group"><h2>${group.title}</h2><div class="grid">${group.cards.map(([id, title, text]) => cardMarkup(id, title, text)).join('')}</div></section>`).join('')}</div></section>`);
  const title = document.querySelector('#hub-title');
  title.addEventListener('click', handleEasterEgg);
  title.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); handleEasterEgg(); } });
}
function cardMarkup(id, title, text) {
  const visited = state.visited[id] ? ' visited' : '';
  const done = state.completed[SECTION_DEFS[id]?.stateKey || id] ? '<span class="card-check" aria-label="пройдено">✓</span>' : '';
  return `<button class="card${visited}" data-section="${id}" type="button"><span>${title}${done}</span><small>${text}</small></button>`;
}
function handleEasterEgg() {
  const now = Date.now();
  easterClicks = easterClicks.filter((time) => now - time < 1600).concat(now);
  if (easterClicks.length >= 4 && now - easterShownAt > 7000) {
    easterShownAt = now; document.querySelector('#easter').textContent = 'Ты действительно решил здесь задержаться? ❤️';
    setTimeout(() => { const el = document.querySelector('#easter'); if (el) el.textContent = ''; }, 3600);
  }
}

function openSequential(section) {
  markVisited(section);
  const def = SECTION_DEFS[section];
  const savedIndex = state.progress[def.stateKey] || 0;
  if (savedIndex > 0 && savedIndex < def.list.length && !state.completed[def.stateKey]) renderResume(def, section, savedIndex);
  else renderSequential(def, section, Math.min(savedIndex, def.list.length - 1));
}
function renderResume(def, section, savedIndex) {
  render(shell(def.title, 'продолжить?', `<article class="question-card resume-card"><p class="question-text small">Ты уже начал этот раздел</p><p class="resume-text">Продолжить с ${pad(savedIndex + 1)} вопроса?</p><div class="actions"><button class="primary" id="resume" type="button">Продолжить</button><button class="ghost" id="restart" type="button">Начать сначала</button></div></article>`));
  document.querySelector('#resume').addEventListener('click', () => renderSequential(def, section, savedIndex));
  document.querySelector('#restart').addEventListener('click', () => { state.progress[def.stateKey] = 0; state.completed[def.stateKey] = false; saveProgress(); renderSequential(def, section, 0); });
}
function renderSequential(def, section, index) {
  if (index >= def.list.length) return completeSection(def);
  state.progress[def.stateKey] = index; saveProgress();
  const item = def.list[index];
  const text = def.type === 'choice' ? item.question : item;
  const options = def.type === 'choice' ? `<div class="choice-row">${item.options.map((option) => `<button class="choice" type="button" aria-pressed="false">${escapeHtml(option)}</button>`).join('')}</div><p class="note choice-reaction" id="choice-note"></p>` : '<button class="primary next-btn" id="next-question" type="button">Далее</button>';
  render(shell(def.title, `${pad(index + 1)} / ${def.list.length}`, `${progressBar(index + 1, def.list.length)}<article class="question-card sequence-card"><p class="question-text">${escapeHtml(text)}</p>${options}</article>`));
  if (def.type === 'choice') bindChoiceOptions(def, section, index); else document.querySelector('#next-question').addEventListener('click', () => advanceQuestion(def, section, index));
}
function bindChoiceOptions(def, section, index) {
  let locked = false;
  document.querySelectorAll('.choice').forEach((btn) => btn.addEventListener('click', () => {
    if (locked) return; locked = true;
    btn.classList.add('selected'); btn.setAttribute('aria-pressed', 'true');
    document.querySelectorAll('.choice').forEach((other) => { if (other !== btn) other.classList.add('dimmed'); other.disabled = true; });
    const reactions = ['', 'Запомнила ❤️', '', 'Интересно…', '', 'Хорошо, идём дальше ❤️', 'Вот это выбор…'];
    document.querySelector('#choice-note').textContent = reactions[index % reactions.length];
    setTimeout(() => advanceQuestion(def, section, index), 420);
  }));
}
function advanceQuestion(def, section, index) {
  const card = document.querySelector('.sequence-card');
  if (card) card.classList.add('leaving');
  setTimeout(() => renderSequential(def, section, index + 1), 220);
}
function completeSection(def) {
  state.progress[def.stateKey] = 0; state.completed[def.stateKey] = true; saveProgress();
  const extra = def.doneText ? `<p class="completion-note">${def.doneText}</p>` : '';
  render(shell(def.title, 'готово', `<article class="question-card completion-card"><p class="question-text">${def.doneTitle}</p>${extra}<div class="actions"><button class="primary" data-section="home" type="button">Вернуться к разделам</button><button class="ghost" id="again" type="button">Пройти ещё раз</button></div></article>`));
  document.querySelector('#again').addEventListener('click', () => { state.completed[def.stateKey] = false; state.progress[def.stateKey] = 0; saveProgress(); renderSequential(def, Object.keys(SECTION_DEFS).find((key) => SECTION_DEFS[key] === def), 0); });
}
function progressBar(current, total) { return `<div class="progress" aria-hidden="true"><span style="width:${(current / total) * 100}%"></span></div>`; }

function renderHeart() {
  render(shell('Сердце любви', 'прикоснись', `<div class="heart-wrap"><button class="heart" id="heart" aria-label="Сердце любви">♥</button><div class="particles" id="particles" aria-hidden="true"></div></div><p class="heart-phrase" id="heart-phrase">${heartPhrases[0]}</p>`));
  document.querySelector('#heart').addEventListener('click', pulseHeart);
}
function pulseHeart(event) {
  const heart = event.currentTarget;
  heart.classList.remove('beat'); void heart.offsetWidth; heart.classList.add('beat');
  if (!heartCooldown) { createParticles(); heartCooldown = true; setTimeout(() => { heartCooldown = false; }, 260); }
  let next; do { next = Math.floor(Math.random() * heartPhrases.length); } while (next === lastHeartPhrase && heartPhrases.length > 1);
  lastHeartPhrase = next; document.querySelector('#heart-phrase').textContent = heartPhrases[next];
}
function createParticles() {
  const box = document.querySelector('#particles'); if (!box) return; box.innerHTML = '';
  for (let i = 0; i < 10; i += 1) {
    const dot = document.createElement('span');
    dot.style.setProperty('--x', `${Math.cos((Math.PI * 2 * i) / 10) * (46 + Math.random() * 28)}px`);
    dot.style.setProperty('--y', `${Math.sin((Math.PI * 2 * i) / 10) * (42 + Math.random() * 26)}px`);
    box.appendChild(dot);
  }
  setTimeout(() => { if (box) box.innerHTML = ''; }, 700);
}

function addCalendarUnit(date, unit, amount) { const next = new Date(date); if (unit === 'year') next.setFullYear(next.getFullYear() + amount); if (unit === 'month') next.setMonth(next.getMonth() + amount); if (unit === 'day') next.setDate(next.getDate() + amount); return next; }
function durationParts(from, to = new Date()) {
  if (Number.isNaN(from.getTime()) || to < from) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  let cursor = new Date(from), years = 0, months = 0;
  while (addCalendarUnit(cursor, 'year', 1) <= to) { cursor = addCalendarUnit(cursor, 'year', 1); years += 1; }
  while (addCalendarUnit(cursor, 'month', 1) <= to) { cursor = addCalendarUnit(cursor, 'month', 1); months += 1; }
  let days = 0;
  while (addCalendarUnit(cursor, 'day', 1) <= to) { cursor = addCalendarUnit(cursor, 'day', 1); days += 1; }
  const remainder = to - cursor;
  return { years, months, days, hours: Math.floor(remainder / 3600000) % 24, minutes: Math.floor(remainder / 60000) % 60, seconds: Math.floor(remainder / 1000) % 60 };
}
function renderTogether() { render(shell('Мы вместе с…', '12 октября 2025 года началась наша история', `<div class="love-counter"><p class="counter-kicker">Мы вместе уже</p><div class="counter-feature" id="relationship-feature"></div><p class="counter-time" id="relationship-time"></p></div>`)); updateRelationship(); }
function counterCard(value, label, className = '') { return `<div class="counter-card ${className}"><strong>${value}</strong><span>${label}</span></div>`; }
function updateRelationship() {
  const feature = document.querySelector('#relationship-feature'); const time = document.querySelector('#relationship-time'); if (!feature || !time) return;
  const parts = durationParts(new Date(`${SITE_CONFIG.relationshipStartDate}T00:00:00`));
  feature.innerHTML = [counterCard(parts.years, 'лет'), counterCard(parts.months, 'месяцев'), counterCard(parts.days, 'дней', 'days-card')].join('');
  time.textContent = `${pad(parts.hours)} часов · ${pad(parts.minutes)} минут · ${pad(parts.seconds)} секунд`;
}
function renderSiteTime() { render(shell('Время на сайте', 'тихий счётчик', `<div class="site-time-card"><p>Ты здесь уже</p><div class="site-clock"><div><strong id="site-min">00</strong><span>минут</span></div><b>:</b><div><strong id="site-sec">00</strong><span>секунд</span></div></div><p class="completion-note">Мне нравится, что ты здесь ❤️</p></div>`)); updateSessionTimer(); }
function updateSessionTimer() {
  const started = Number(sessionStorage.getItem(key('sessionStarted'))) || Date.now(); sessionStorage.setItem(key('sessionStarted'), String(started));
  const diff = Math.floor((Date.now() - started) / 1000); const minutes = document.querySelector('#site-min'); const seconds = document.querySelector('#site-sec');
  if (minutes && seconds) { minutes.textContent = pad(Math.floor(diff / 60)); seconds.textContent = pad(diff % 60); }
}
setInterval(() => { updateRelationship(); updateSessionTimer(); }, 1000);
renderIntro();
