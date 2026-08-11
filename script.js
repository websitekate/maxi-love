const SITE_CONFIG = {
  name: 'Макси',
  relationshipStartDate: 'YYYY-MM-DD',
  storagePrefix: 'maxi-little-world-v1'
};

const app = document.querySelector('#app');
const state = { section: 'intro', introAnswered: false, thisOrThatIndex: 0, deepIndex: 0, sentenceIndex: 0, heartIndex: 0 };
const thisOrThat = [
  ['Обниматься', 'Целоваться'], ['Вечер дома', 'Прогулка вдвоём'], ['Море', 'Горы'],
  ['Фильм', 'Сериал'], ['Ночь', 'Утро'], ['Говорить часами', 'Молчать вместе'], ['Сладкое', 'Солёное']
];
const questions = [
  'Что делает тебя по-настоящему счастливым?', 'Какой наш момент ты хотел бы повторить?',
  'Что тебе больше всего нравится во мне?', 'Какой день вместе ты никогда не забудешь?',
  'Куда бы ты хотел однажды отправиться со мной?'
];
const deepQuestions = [
  'Когда ты чувствуешь себя по-настоящему любимым?', 'Что ты редко говоришь вслух, но хотел бы, чтобы я знала?',
  'Что для тебя значит быть вместе?', 'Каким ты представляешь наше будущее?',
  'Что ты хочешь однажды пережить вместе со мной?'
];
const sentences = [
  'Рядом с тобой я…', 'Я улыбаюсь, когда ты…', 'Больше всего я люблю, когда мы…',
  'Если бы мы могли прямо сейчас оказаться где угодно, я бы…', 'Через несколько лет я хочу, чтобы мы…',
  'Наш идеальный вечер — это…'
];
const heartPhrases = ['Ты моё любимое место', 'С тобой спокойно', 'Ты моё солнышко', 'Я выбираю тебя', 'Мне хорошо рядом с тобой', 'Ты — мой человек'];
const cards = [
  ['home', 'В начало', 'Вернуться в центр нашего маленького мира.'],
  ['choice', 'Это или то', 'Нежная игра из маленьких выборов.'],
  ['questions', 'Вопросы для любимой попочки', 'Ответы, которые останутся только здесь.'],
  ['deep', 'Разговоры по душам', 'Спокойные вопросы для честного тепла.'],
  ['sentences', 'Незаконченные предложения', 'Продолжи фразы так, как чувствуешь.'],
  ['heart', 'Сердце любви', 'Тихое сердце, которое отвечает на прикосновение.'],
  ['together', 'Мы вместе с…', 'Красивый счётчик нашего времени.'],
  ['site-time', 'Время на сайте', 'Сколько минут ты уже в этом мире.']
];

const key = (name) => `${SITE_CONFIG.storagePrefix}:${name}`;
const getJson = (name, fallback) => { try { return JSON.parse(localStorage.getItem(key(name))) ?? fallback; } catch { return fallback; } };
const setJson = (name, value) => localStorage.setItem(key(name), JSON.stringify(value));
const escapeHtml = (value = '') => value.replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));

function shell(title, subtitle, content) {
  return `<section class="panel view"><button class="home-btn" data-section="home" type="button">В начало</button><p class="eyebrow">${subtitle}</p><h1>${title}</h1>${content}</section>`;
}
function render(html) { app.innerHTML = html; bindCommon(); }
function bindCommon() { document.querySelectorAll('[data-section]').forEach(btn => btn.addEventListener('click', () => showSection(btn.dataset.section))); }
function showSection(section) {
  state.section = section === 'home' ? 'hub' : section;
  ({hub: renderHub, choice: renderChoice, questions: renderQuestions, deep: renderDeep, sentences: renderSentences, heart: renderHeart, together: renderTogether, 'site-time': renderSiteTime}[state.section] || renderHub)();
}

function renderIntro() {
  render(`<section class="intro view"><div class="secret-card"><p class="eyebrow">Маленький секрет</p><h1>Считаешь ли ты себя самым лучшим мужчиной?</h1><p>Ответь честно, моё любимое солнышко ❤️</p><div class="actions"><button class="primary" id="yes">ДА</button><button class="ghost" id="no">НЕТ</button></div><p class="note" id="intro-note"></p><div id="continue-wrap"></div></div></section>`);
  document.querySelector('#yes').addEventListener('click', () => finishIntro('Я так и знала.'));
  document.querySelector('#no').addEventListener('click', () => finishIntro('Неправда, но я принимаю эту милую скромность.'));
}
function finishIntro(note) {
  document.querySelector('#intro-note').textContent = note;
  document.querySelector('#continue-wrap').innerHTML = `<div class="reveal"><h2>Попочка моя любимая ❤️</h2><button class="primary" id="continue">Продолжить</button></div>`;
  document.querySelector('#continue').addEventListener('click', () => { app.classList.add('entering'); setTimeout(() => { app.classList.remove('entering'); renderHub(); }, 420); });
}
function renderHub() {
  render(`<section class="hub view"><p class="eyebrow">Добро пожаловать, любимый ❤️</p><h1>Наш маленький мир</h1><p class="lead">Тёплое место для выборов, вопросов, тихих признаний и пары красивых счётчиков.</p><div class="grid">${cards.map(c => `<button class="card" data-section="${c[0]}"><span>${c[1]}</span><small>${c[2]}</small></button>`).join('')}</div></section>`);
}
function renderChoice() {
  const i = state.thisOrThatIndex;
  if (i >= thisOrThat.length) return render(shell('Это или то', 'готово', `<p class="lead">Мне нравится любой твой выбор, если в нём есть мы.</p><button class="primary" id="again">Ещё раз</button>`)), document.querySelector('#again').onclick = () => { state.thisOrThatIndex = 0; renderChoice(); };
  const [a,b] = thisOrThat[i];
  render(shell('Это или то', `${i + 1} из ${thisOrThat.length}`, `<div class="progress"><span style="width:${(i/thisOrThat.length)*100}%"></span></div><h2>Что выбираешь сейчас?</h2><div class="choice-row"><button class="choice">${a}</button><button class="choice">${b}</button></div><p class="note" id="choice-note"></p>`));
  document.querySelectorAll('.choice').forEach(btn => btn.onclick = () => { btn.classList.add('selected'); document.querySelector('#choice-note').textContent = `Запомнила: ${btn.textContent}. Хороший выбор.`; setTimeout(() => { state.thisOrThatIndex++; renderChoice(); }, 650); });
}
function renderQuestions() { renderAnswerList('Вопросы для любимой попочки', 'мягкие вопросы', questions, 'questions'); }
function renderAnswerList(title, subtitle, list, storeName) {
  const answers = getJson(storeName, {});
  render(shell(title, subtitle, `<div class="stack">${list.map((q,i)=>`<label class="answer-card"><span>${q}</span><textarea data-i="${i}" placeholder="Напиши здесь…">${escapeHtml(answers[i] || '')}</textarea></label>`).join('')}</div><button class="primary" id="save">Сохранить</button><p class="note" id="saved"></p>`));
  document.querySelector('#save').onclick = () => { const next = {}; document.querySelectorAll('textarea').forEach(t => next[t.dataset.i] = t.value.trim()); setJson(storeName, next); document.querySelector('#saved').textContent = 'Сохранено только в этом браузере.'; };
}
function renderDeep() {
  const answers = getJson('deep', {}), i = state.deepIndex, q = deepQuestions[i];
  render(shell('Разговоры по душам', `${i + 1} из ${deepQuestions.length}`, `<label class="answer-card focus-card"><span>${q}</span><textarea id="deep-answer" placeholder="Можно коротко. Можно честно. Можно как чувствуешь.">${escapeHtml(answers[i] || '')}</textarea></label><button class="primary" id="next-deep">Следующий вопрос</button>`));
  document.querySelector('#next-deep').onclick = () => { answers[i] = document.querySelector('#deep-answer').value.trim(); setJson('deep', answers); state.deepIndex = (i + 1) % deepQuestions.length; renderDeep(); };
}
function renderSentences() {
  const answers = getJson('sentences', {}), i = state.sentenceIndex;
  render(shell('Незаконченные предложения', `${i + 1} из ${sentences.length}`, `<label class="answer-card focus-card sentence"><span>${sentences[i]}</span><textarea id="sentence-answer" placeholder="Продолжи мысль…">${escapeHtml(answers[i] || '')}</textarea></label><button class="primary" id="next-sentence">Сохранить и дальше</button>`));
  document.querySelector('#next-sentence').onclick = () => { answers[i] = document.querySelector('#sentence-answer').value.trim(); setJson('sentences', answers); state.sentenceIndex = (i + 1) % sentences.length; renderSentences(); };
}
function renderHeart() {
  render(shell('Сердце любви', 'прикоснись', `<button class="heart" id="heart" aria-label="Сердце любви">♥</button><p class="heart-phrase" id="heart-phrase">${heartPhrases[state.heartIndex]}</p>`));
  document.querySelector('#heart').onclick = (e) => { e.currentTarget.classList.remove('beat'); void e.currentTarget.offsetWidth; e.currentTarget.classList.add('beat'); state.heartIndex = (state.heartIndex + 1) % heartPhrases.length; document.querySelector('#heart-phrase').textContent = heartPhrases[state.heartIndex]; };
}
function durationParts(from, to = new Date()) {
  if (Number.isNaN(from.getTime()) || SITE_CONFIG.relationshipStartDate === 'YYYY-MM-DD') return null;
  let cursor = new Date(from), years = 0, months = 0;
  while (new Date(cursor.getFullYear()+1, cursor.getMonth(), cursor.getDate()) <= to) { cursor.setFullYear(cursor.getFullYear()+1); years++; }
  while (new Date(cursor.getFullYear(), cursor.getMonth()+1, cursor.getDate()) <= to) { cursor.setMonth(cursor.getMonth()+1); months++; }
  const ms = Math.max(0, to - cursor), days = Math.floor(ms/864e5), hours = Math.floor(ms/36e5)%24, minutes = Math.floor(ms/6e4)%60, seconds = Math.floor(ms/1000)%60;
  return {years, months, days, hours, minutes, seconds};
}
function renderTogether() { render(shell('Мы вместе уже…', 'счётчик любви', `<div class="timer-grid" id="relationship"></div><p class="note">Дата задаётся в SITE_CONFIG.relationshipStartDate.</p>`)); updateRelationship(); }
function updateRelationship() { const el = document.querySelector('#relationship'); if (!el) return; const p = durationParts(new Date(SITE_CONFIG.relationshipStartDate)); el.innerHTML = p ? Object.entries(p).map(([k,v]) => `<div><strong>${v}</strong><span>${({years:'лет',months:'месяцев',days:'дней',hours:'часов',minutes:'минут',seconds:'секунд'})[k]}</span></div>`).join('') : '<p class="note wide">Укажи настоящую дату начала отношений в конфигурации, и счётчик оживёт.</p>'; }
function renderSiteTime() { render(shell('Ты здесь уже…', 'время на сайте', `<div class="site-clock"><strong id="site-min">0</strong><span>мин</span><strong id="site-sec">0</strong><span>сек</span></div>`)); updateSessionTimer(); }
function updateSessionTimer() { const started = Number(sessionStorage.getItem(key('sessionStarted'))) || Date.now(); sessionStorage.setItem(key('sessionStarted'), String(started)); const diff = Math.floor((Date.now()-started)/1000); const m = document.querySelector('#site-min'), s = document.querySelector('#site-sec'); if (m && s) { m.textContent = Math.floor(diff/60); s.textContent = diff%60; } }
setInterval(() => { updateRelationship(); updateSessionTimer(); }, 1000);
renderIntro();
