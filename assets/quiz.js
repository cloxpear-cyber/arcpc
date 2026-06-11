/* ═══════════════════════════════════════════════════════════
   ТЕСТЫ
   ═══════════════════════════════════════════════════════════ */

let quizState = null;

function renderQuiz(root) {
  const cats = [
    { id: 'basics',     name: 'Основы' },
    { id: 'components', name: 'Компоненты' },
    { id: 'advanced',   name: 'Углублённое' },
    { id: 'history',    name: 'История' },
    { id: 'prebuilds',  name: 'Сборки и цены' }
  ];
  root.innerHTML = `
    <div class="section">
      <div class="content-header">
        <div class="breadcrumb"><a onclick="route('welcome')" style="cursor:pointer">Главная</a> <span>›</span> <span>Практика</span> <span>›</span> <span>Тесты</span></div>
        <h1>Тесты для самопроверки</h1>
        <p class="subtitle">Более 50 вопросов в пяти категориях. После каждого ответа — пояснение со ссылкой на материал. Используй для подготовки к экзамену или защите.</p>
      </div>
      <div class="content-body">
        <div class="tabs" id="quizTabs">
          ${cats.map((c, i) => `<button class="tab-btn ${i===0?'active':''}" onclick="startQuiz('${c.id}')">${c.name}</button>`).join('')}
        </div>
        <div id="quizArea"></div>
      </div>
    </div>
  `;
}

function startQuiz(catId) {
  if (!QUIZ_DATA[catId]) return;
  document.querySelectorAll('#quizTabs .tab-btn').forEach((b, i) => {
    const cats = ['basics','components','advanced','history','prebuilds'];
    b.classList.toggle('active', cats[i] === catId);
  });
  quizState = {
    cat: catId,
    questions: [...QUIZ_DATA[catId]],
    idx: 0,
    correct: 0,
    answered: false,
    selected: -1
  };
  renderQuestion();
}

function renderQuestion() {
  const area = document.getElementById('quizArea');
  if (!area || !quizState) return;
  if (quizState.idx >= quizState.questions.length) {
    renderQuizResult();
    return;
  }
  const q = quizState.questions[quizState.idx];
  let dots = '';
  for (let i = 0; i < quizState.questions.length; i++) {
    const cls = i < quizState.idx ? 'done' : (i === quizState.idx ? 'current' : '');
    dots += `<div class="quiz-progress-dot ${cls}"></div>`;
  }
  area.innerHTML = `
    <div class="quiz-container">
      <div class="quiz-progress-bar">${dots}</div>
      <div style="font-size:.85rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.08em;font-weight:600;margin-bottom:8px">
        Вопрос ${quizState.idx + 1} из ${quizState.questions.length} · правильно: ${quizState.correct}
      </div>
      <div class="quiz-question">${q.q}</div>
      <div class="quiz-options" id="quizOptions">
        ${q.o.map((opt, i) => `
          <div class="quiz-option" data-idx="${i}">
            <div class="opt-marker">${String.fromCharCode(65 + i)}</div>
            <div>${opt}</div>
          </div>
        `).join('')}
      </div>
      <div id="quizFeedback"></div>
      <button class="quiz-btn" id="quizNext" disabled>Дальше →</button>
    </div>
  `;
  area.querySelectorAll('.quiz-option').forEach(el => {
    el.addEventListener('click', () => selectAnswer(parseInt(el.dataset.idx, 10)));
  });
  document.getElementById('quizNext').addEventListener('click', nextQuestion);
}

function selectAnswer(idx) {
  if (!quizState || quizState.answered) return;
  quizState.answered = true;
  quizState.selected = idx;
  const q = quizState.questions[quizState.idx];
  const opts = document.querySelectorAll('#quizOptions .quiz-option');
  opts.forEach((el, i) => {
    el.style.pointerEvents = 'none';
    if (i === q.a) el.classList.add('correct');
    if (i === idx && i !== q.a) el.classList.add('wrong');
  });
  const isCorrect = idx === q.a;
  if (isCorrect) quizState.correct++;
  // Пояснение
  const fb = document.getElementById('quizFeedback');
  if (fb && q.e) {
    fb.innerHTML = `<div class="quiz-feedback ${isCorrect ? 'correct' : 'wrong'}">
      <strong>${isCorrect ? '✓ Верно!' : '✗ Неверно.'}</strong> ${q.e}
    </div>`;
  }
  document.getElementById('quizNext').disabled = false;
}

function nextQuestion() {
  if (!quizState) return;
  quizState.idx++;
  quizState.answered = false;
  quizState.selected = -1;
  renderQuestion();
}

function renderQuizResult() {
  const area = document.getElementById('quizArea');
  if (!area) return;
  const total = quizState.questions.length;
  const score = quizState.correct;
  const pct = Math.round(score / total * 100);
  let msg = '', mark = '';
  if (pct >= 90) { msg = 'Отлично! Полное понимание материала.'; mark = '🏆'; }
  else if (pct >= 75) { msg = 'Хорошо! Почти всё понятно, повтори отдельные темы.'; mark = '⭐'; }
  else if (pct >= 50) { msg = 'Удовлетворительно. Стоит вернуться к материалу.'; mark = '📚'; }
  else { msg = 'Нужно изучить раздел заново. Не сдавайся!'; mark = '💪'; }
  area.innerHTML = `
    <div class="quiz-container">
      <div class="quiz-result">
        <div style="font-size:5rem;margin-bottom:12px">${mark}</div>
        <div class="score">${score}/${total}</div>
        <div class="score-label">${pct}% правильных ответов</div>
        <div style="margin:24px 0;font-size:1.1rem;color:var(--text-secondary)">${msg}</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:24px">
          <button class="quiz-btn" onclick="startQuiz('${quizState.cat}')">Пройти ещё раз</button>
          <button class="quiz-btn" style="background:none;border:1px solid var(--border);color:var(--text-secondary)" onclick="route('welcome')">К содержанию</button>
        </div>
      </div>
    </div>
  `;
}
