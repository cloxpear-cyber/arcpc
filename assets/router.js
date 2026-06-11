/* ═══════════════════════════════════════════════════════════
   РОУТЕР: загрузка секций
   ───────────────────────────────────────────────────────────
   Раньше использовался fetch('sections/...'). Это блокирует
   запуск по file:// (двойной клик), поэтому теперь HTML-секции
   встроены в объект SECTIONS (assets/sections.js).
   Папка sections/ оставлена как backup — fetch к ней
   используется только если SECTIONS почему-то не подгружен.
   ═══════════════════════════════════════════════════════════ */

const ALL_SECTIONS = [
  'welcome', 'history', 'pioneers', 'neumann',
  'cpu', 'memory', 'motherboard', 'gpu', 'storage', 'psu', 'cooling', 'bus',
  'pipeline', 'cache', 'isa',
  'builder', 'vr', 'prebuilds', 'simulator', 'quiz', 'glossary'
];

const visitedSections = new Set();
let currentSection = null;
const sectionCache = {};

function route(id) {
  if (!ALL_SECTIONS.includes(id)) id = 'welcome';
  loadSection(id);
  document.querySelectorAll('.sidebar-item').forEach(i => {
    i.classList.toggle('active', i.dataset.section === id);
  });
  visitedSections.add(id);
  currentSection = id;
  updateProgress();
  closeSidebar();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  history.replaceState(null, '', '#' + id);
}

async function loadSection(id) {
  const root = document.getElementById('contentRoot');

  // 1. Кэш предыдущих рендеров
  if (sectionCache[id]) {
    root.innerHTML = sectionCache[id];
    initSection(id);
    return;
  }

  // 2. Динамические разделы (генерируются JS-ом) — приоритет выше встроенного HTML
  if (renderFallback(id, root)) {
    initSection(id);
    return;
  }

  // 3. Встроенные HTML-секции (из assets/sections.js) — основной путь
  if (typeof SECTIONS === 'object' && SECTIONS && SECTIONS[id]) {
    const html = SECTIONS[id];
    sectionCache[id] = html;
    root.innerHTML = html;
    initSection(id);
    return;
  }

  // 4. Резервный fetch (если кто-то удалил sections.js, но оставил sections/*.html
  //    и запустил через http-сервер). При file:// этот блок честно покажет ошибку.
  root.innerHTML = '<div class="loading"><div class="loading-spinner"></div><div class="loading-text">Загрузка…</div></div>';
  try {
    const res = await fetch(`sections/${id}.html`, { cache: 'no-cache' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const html = await res.text();
    sectionCache[id] = html;
    root.innerHTML = html;
    initSection(id);
  } catch (e) {
    root.innerHTML = `<div class="content-header">
      <h1>Раздел не загружен</h1>
      <p class="subtitle">Не удалось загрузить раздел «${id}». Убедитесь, что файл <code>assets/sections.js</code> подключён в <code>index.html</code>.</p>
      <p class="subtitle" style="color:var(--text-muted);font-size:.9rem;margin-top:8px">${e.message}</p>
    </div>`;
  }
}

/* ── Динамические разделы (генерируются JS-ом) ── */
function renderFallback(id, root) {
  if (id === 'pioneers')   { renderPioneers(root); return true; }
  if (id === 'history')    { renderHistory(root); return true; }
  if (id === 'prebuilds')  { renderPrebuilds(root); return true; }
  if (id === 'glossary')   { renderGlossary(root); return true; }
  if (id === 'quiz')       { renderQuiz(root); return true; }
  if (id === 'simulator')  { renderSimulator(root); return true; }
  if (id === 'builder')    { renderBuilder(root); return true; }
  if (id === 'vr')         { renderVR(root); return true; }
  return false;
}

/* ── После рендера секции ── */
function initSection(id) {
  if (id === 'pioneers')   { /* уже отрендерено */ }
  if (id === 'builder')    initBuilder();
  if (id === 'vr')         initVR();
  if (id === 'quiz')       startQuiz('basics');
  if (id === 'simulator')  cpuReset();
  if (id === 'glossary')   { const inp = document.getElementById('glossarySearch'); if (inp) inp.addEventListener('input', filterGlossary); }
}

/* ── Прогресс ── */
function updateProgress() {
  const total = ALL_SECTIONS.length;
  const done = visitedSections.size;
  const pct = Math.round(done / total * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').textContent = `${done} из ${total} разделов`;
}

/* ── Sidebar mobile ── */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('show');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('show');
}

/* ── Тема ── */
function toggleTheme() {
  const h = document.documentElement;
  const next = h.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  h.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
}
try {
  const t = localStorage.getItem('theme');
  if (t) document.documentElement.setAttribute('data-theme', t);
} catch (e) {}
