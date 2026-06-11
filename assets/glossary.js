/* ═══════════════════════════════════════════════════════════
   ДИНАМИЧЕСКИЕ РАЗДЕЛЫ:
   глоссарий, пионеры, история, готовые сборки
   ═══════════════════════════════════════════════════════════ */

/* ── ГЛОССАРИЙ ── */
function renderGlossary(root) {
  const sorted = [...GLOSSARY].sort((a, b) => a.t.localeCompare(b.t, 'ru'));
  root.innerHTML = `
    <div class="section">
      <div class="content-header">
        <div class="breadcrumb"><a onclick="route('welcome')" style="cursor:pointer">Главная</a> <span>›</span> <span>Практика</span> <span>›</span> <span>Глоссарий</span></div>
        <h1>Глоссарий терминов</h1>
        <p class="subtitle">${sorted.length} ключевых терминов из мира архитектуры компьютера. Используй для подготовки к зачёту, защите диплома или просто для расширения кругозора.</p>
      </div>
      <div class="content-body">
        <div class="glossary-search-wrap">
          <span class="search-icon">🔎</span>
          <input type="text" class="glossary-search" id="glossarySearch" placeholder="Поиск термина или определения…">
        </div>
        <div id="glossaryList">
          ${sorted.map(g => `
            <div class="glossary-item" data-term="${g.t.toLowerCase()}" data-def="${g.d.toLowerCase()}">
              <div class="glossary-item-header" onclick="this.parentElement.classList.toggle('open')">
                <div class="glossary-term">${g.t}</div>
                <div class="glossary-toggle">▼</div>
              </div>
              <div class="glossary-item-body">
                <div class="glossary-item-content">${g.d}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function filterGlossary(e) {
  const v = (e.target.value || '').toLowerCase().trim();
  document.querySelectorAll('#glossaryList .glossary-item').forEach(it => {
    const t = it.dataset.term, d = it.dataset.def;
    const show = !v || t.includes(v) || d.includes(v);
    it.style.display = show ? '' : 'none';
    if (show && v) it.classList.add('open');
    if (!v) it.classList.remove('open');
  });
}

/* ── ПИОНЕРЫ ── */

/* Генератор красивого SVG-портрета.
   Используется как fallback, если файл images/pioneers/{id}.jpg
   отсутствует или не загрузился (например, без интернета на предзащите).
   Стиль зависит от эпохи учёного: чем старше — тем «золотистее» палитра. */
function pioneerSvg(p) {
  const yearMatch = (p.years || '').match(/(\d{4})/);
  const y = yearMatch ? parseInt(yearMatch[1]) : 1900;
  let bg1, bg2, accent, ring;
  if (y < 1850)      { bg1='#3b2a18'; bg2='#0e0905'; accent='#d6a85a'; ring='#8a6a35'; }   // XIX в. — сепия+золото
  else if (y < 1920) { bg1='#1d2a3d'; bg2='#080d15'; accent='#7fb8d9'; ring='#456a8a'; }   // ранний XX — сине-серый
  else if (y < 1960) { bg1='#2a1f3d'; bg2='#0d091a'; accent='#b88dd9'; ring='#6a4a8a'; }   // середина XX — фиолет
  else               { bg1='#0e2233'; bg2='#03101e'; accent='#3fb6f5'; ring='#1f6a90'; }   // современность — техно

  // Инициалы: первые буквы имени и фамилии; для пар — две заглавные.
  const cleaned = (p.name || '').replace(/[«»"().]/g,'').trim();
  const parts = cleaned.split(/\s+и\s+|\sи\s|\s+/).filter(Boolean);
  let initials;
  if (parts.length >= 2 && /\sи\s/.test(p.name)) {
    initials = (parts[0][0] + parts[parts.length-1][0]).toUpperCase();
  } else if (parts.length >= 2) {
    initials = (parts[0][0] + parts[1][0]).toUpperCase();
  } else {
    initials = (parts[0] || '?').slice(0,2).toUpperCase();
  }

  // Имя для подписи: коротко (фамилия или короткая форма)
  const surname = parts.length >= 2 ? parts[parts.length-1] : (parts[0] || '');

  // SVG 600x420 — соотношение под контейнер 280px высотой при ~420px ширине
  // (object-fit: cover в CSS, поэтому пропорции некритичны).
  // Внутри: радиальный градиент, виньетка по углам, монограмма в центре,
  // годы сверху, фамилия снизу, тонкая декоративная рамка.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice">
  <defs>
    <radialGradient id="g" cx="50%" cy="40%" r="75%">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </radialGradient>
    <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${ring}" stop-opacity="0.4"/>
    </linearGradient>
  </defs>
  <rect width="600" height="420" fill="url(#g)"/>
  <!-- декоративная сетка из точек -->
  <g fill="${accent}" opacity="0.08">
    ${Array.from({length:6}).map((_,r)=>Array.from({length:10}).map((_,c)=>`<circle cx="${30+c*60}" cy="${30+r*70}" r="1.4"/>`).join('')).join('')}
  </g>
  <!-- угловые виньетки -->
  <path d="M30,30 L30,75 M30,30 L75,30" stroke="${accent}" stroke-width="2" fill="none" opacity="0.6"/>
  <path d="M570,30 L570,75 M570,30 L525,30" stroke="${accent}" stroke-width="2" fill="none" opacity="0.6"/>
  <path d="M30,390 L30,345 M30,390 L75,390" stroke="${accent}" stroke-width="2" fill="none" opacity="0.6"/>
  <path d="M570,390 L570,345 M570,390 L525,390" stroke="${accent}" stroke-width="2" fill="none" opacity="0.6"/>
  <!-- центральный медальон -->
  <circle cx="300" cy="200" r="105" fill="none" stroke="url(#ringGrad)" stroke-width="2.5"/>
  <circle cx="300" cy="200" r="118" fill="none" stroke="${accent}" stroke-width="0.8" opacity="0.35"/>
  <!-- инициалы -->
  <text x="300" y="200" text-anchor="middle" dominant-baseline="central"
        font-family="Georgia, 'Playfair Display', serif" font-size="${initials.length>2?78:96}"
        font-weight="700" fill="${accent}" letter-spacing="2">${initials}</text>
  <!-- годы сверху -->
  <text x="300" y="62" text-anchor="middle"
        font-family="ui-monospace, 'JetBrains Mono', monospace" font-size="14"
        fill="${accent}" opacity="0.85" letter-spacing="3">${(p.years||'').toUpperCase()}</text>
  <!-- фамилия снизу -->
  <text x="300" y="365" text-anchor="middle"
        font-family="Georgia, 'Playfair Display', serif" font-size="22"
        font-weight="600" fill="#f5f5f5" opacity="0.95">${escapeXml(surname)}</text>
  <text x="300" y="390" text-anchor="middle"
        font-family="system-ui, sans-serif" font-size="11"
        fill="${accent}" opacity="0.7" letter-spacing="2">PIONEER OF COMPUTING</text>
</svg>`;
  return svg;
}

function escapeXml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
                  .replace(/"/g,'&quot;').replace(/'/g,'&apos;');
}

/* SVG → data-URI (URL-encoded, без base64 — короче и читабельнее в DOM) */
function pioneerSvgDataUri(p) {
  const svg = pioneerSvg(p);
  // encodeURIComponent + замена символов, безопасных для атрибута src
  const enc = encodeURIComponent(svg)
    .replace(/'/g, '%27')
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29');
  return 'data:image/svg+xml;charset=utf-8,' + enc;
}

function renderPioneers(root) {
  root.innerHTML = `
    <div class="section">
      <div class="content-header">
        <div class="breadcrumb"><a onclick="route('welcome')" style="cursor:pointer">Главная</a> <span>›</span> <span>Введение</span> <span>›</span> <span>Пионеры</span></div>
        <h1>Пионеры вычислительной техники</h1>
        <p class="subtitle">${PIONEERS.length} учёных и инженеров, чьи идеи и изобретения легли в основу современного компьютера. От Бэббиджа до Торвальдса — два столетия гениальных умов.</p>
      </div>
      <div class="content-body">
        <div class="info-box pink">
          <div class="info-icon">💡</div>
          <div class="info-text"><span class="info-title">Совет</span>Обратите внимание на возраст: многие совершили свои прорывы в 20–35 лет. Ада Лавлейс — в 27, Тьюринг — в 24, Возняк — в 25, Торвальдс — в 21, фон Нейман — в 41. Возраст — не помеха для великих открытий.</div>
        </div>
        <div class="pioneer-grid">
          ${PIONEERS.map(p => {
            // Ставим локальный jpg как primary, генерируем SVG-fallback на случай его отсутствия.
            // Это даёт три уровня защиты:
            //   1) есть images/pioneers/{id}.jpg  → реальное фото
            //   2) файла нет / 404               → красивый SVG-портрет с инициалами
            //   3) JS почему-то не запустился   → текстовая карточка всё равно отрендерится
            const fb = pioneerSvgDataUri(p).replace(/"/g, '&quot;');
            return `
            <div class="pioneer-card">
              <div class="pioneer-image">
                <img src="${p.image}" alt="${p.name}"
                     loading="lazy"
                     onerror="this.onerror=null;this.src=&quot;${fb}&quot;">
              </div>
              <div class="pioneer-body">
                <div class="pioneer-name">${p.name}</div>
                <div class="pioneer-years">${p.years} ${typeof p.age === 'number' ? '· прожил ' + p.age + ' лет' : ''}</div>
                <div class="pioneer-role">${p.role}</div>
                <div class="pioneer-bio">${p.bio}</div>
                ${p.achievements ? `<div class="pioneer-stats">
                  ${p.achievements.slice(0, 3).map(a => `<div class="pioneer-stat">
                    <div class="stat-num">★</div>
                    <div class="stat-lab">${a}</div>
                  </div>`).join('')}
                </div>` : ''}
                ${p.quote ? `<div style="margin-top:14px;padding:14px;background:var(--bg-secondary);border-left:3px solid var(--accent);border-radius:6px;font-style:italic;font-size:.92rem;color:var(--text-secondary);line-height:1.65">${p.quote}</div>` : ''}
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

/* ── ИСТОРИЯ (Timeline) ── */
function renderHistory(root) {
  root.innerHTML = `
    <div class="section">
      <div class="content-header">
        <div class="breadcrumb"><a onclick="route('welcome')" style="cursor:pointer">Главная</a> <span>›</span> <span>Введение</span> <span>›</span> <span>История</span></div>
        <h1>История вычислительной техники</h1>
        <p class="subtitle">От счётов 2400 года до н.э. до нейроморфных чипов 2026 года. ${TIMELINE.length} ключевых событий, изменивших мир.</p>
      </div>
      <div class="content-body">
        <h2><span class="h-accent"></span>Поколения ЭВМ</h2>
        <table class="styled-table">
          <thead><tr><th>Поколение</th><th>Годы</th><th>Элементная база</th><th>Производительность</th><th>Пример</th></tr></thead>
          <tbody>
            <tr><td><strong>I</strong></td><td>1946–1958</td><td>Электронные лампы</td><td>~10³ оп/с</td><td>ENIAC, БЭСМ-1</td></tr>
            <tr><td><strong>II</strong></td><td>1958–1964</td><td>Транзисторы</td><td>~10⁵ оп/с</td><td>IBM 7090, Минск-22</td></tr>
            <tr><td><strong>III</strong></td><td>1964–1971</td><td>Интегральные схемы</td><td>~10⁶ оп/с</td><td>IBM System/360, ЕС ЭВМ</td></tr>
            <tr><td><strong>IV</strong></td><td>1971 – н.в.</td><td>СБИС, микропроцессоры</td><td>10⁹–10¹² оп/с</td><td>Intel 4004 → Core i9, Apple M5</td></tr>
            <tr><td><strong>V</strong></td><td>В разработке</td><td>Квантовые, нейроморфные</td><td>10¹⁵+ оп/с</td><td>IBM Quantum, NVIDIA Blackwell</td></tr>
          </tbody>
        </table>

        <h2><span class="h-accent"></span>Хронология</h2>
        <div class="timeline">
          ${TIMELINE.map(t => `
            <div class="timeline-item">
              <div class="timeline-year">${t.year}</div>
              <div class="timeline-title">${t.title}</div>
              <div class="timeline-desc">${t.desc}</div>
            </div>
          `).join('')}
        </div>

        <div class="info-box green" style="margin-top:32px">
          <div class="info-icon">🚀</div>
          <div class="info-text"><span class="info-title">Темпы развития</span>За 80 лет производительность выросла в триллионы раз. Современный смартфон в 100 миллионов раз быстрее ENIAC при размере в 100 000 раз меньше и стоимости в 10 000 раз меньше с учётом инфляции.</div>
        </div>
      </div>
    </div>
  `;
}

/* ── ГОТОВЫЕ СБОРКИ ── */
function renderPrebuilds(root) {
  root.innerHTML = `
    <div class="section">
      <div class="content-header">
        <div class="breadcrumb"><a onclick="route('welcome')" style="cursor:pointer">Главная</a> <span>›</span> <span>Практика</span> <span>›</span> <span>Готовые сборки</span></div>
        <h1>Готовые сборки ПК · 2026</h1>
        <p class="subtitle">${PREBUILDS.length} проверенных конфигураций под разные задачи: от офиса до 4K-гейминга и машинного обучения. Все цены — из DNS на апрель 2026 года.</p>
      </div>
      <div class="content-body">
        <div class="info-box amber">
          <div class="info-icon">💰</div>
          <div class="info-text"><span class="info-title">Как пользоваться</span>Выбирай сборку под свою задачу. Каждая проверена на совместимость, баланс производительности и адекватную цену. Кликни «Собрать в 3D», чтобы пройти процесс сборки в VR-режиме.</div>
        </div>
        <div class="prebuild-grid">
          ${PREBUILDS.map(p => {
            const total = Object.values(p.components).reduce((sum, name) => {
              const item = findComponent(name);
              return sum + (item ? item.price : 0);
            }, 0);
            return `
              <div class="prebuild-card" style="--cat-color:${p.color}">
                <div class="prebuild-header">
                  <div class="prebuild-icon">${p.icon}</div>
                  <div class="prebuild-tag">${p.tag}</div>
                  <div class="prebuild-title">${p.name}</div>
                  <div class="prebuild-price">${total.toLocaleString('ru-RU')} ₽</div>
                </div>
                <div class="prebuild-body">
                  <div class="prebuild-desc">${p.desc}</div>
                  <ul class="prebuild-list">
                    ${Object.entries(p.components).map(([k, name]) => {
                      const item = findComponent(name);
                      return `<li>
                        <span class="item-name">${name}</span>
                        <span class="item-price">${item ? item.price.toLocaleString('ru-RU') + ' ₽' : '—'}</span>
                      </li>`;
                    }).join('')}
                  </ul>
                  <div class="prebuild-perf">
                    <div class="perf-item"><span class="perf-label">Задачи</span><span class="perf-val">${p.perf.tasks}</span></div>
                    <div class="perf-item"><span class="perf-label">Игры</span><span class="perf-val">${p.perf.games}</span></div>
                    <div class="perf-item"><span class="perf-label">Питание</span><span class="perf-val">${p.perf.power}</span></div>
                    <div class="perf-item"><span class="perf-label">Гарантия</span><span class="perf-val">${p.perf.warranty}</span></div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="source-note" style="margin-top:24px">Цены: DNS, апрель 2026 года. Конфигурации для учебных целей: при покупке всегда проверяйте совместимость, актуальные цены и наличие.</div>
      </div>
    </div>
  `;
}

function findComponent(name) {
  for (const cat of Object.values(COMPONENTS)) {
    const item = cat.find(c => c.name === name);
    if (item) return item;
  }
  return null;
}
