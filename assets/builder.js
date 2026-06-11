/* ═══════════════════════════════════════════════════════════
   2D BUILDER — пошаговая сборка ПК
   ═══════════════════════════════════════════════════════════ */

let buildState = null;

function renderBuilder(root) {
  root.innerHTML = `
    <div class="section">
      <div class="content-header">
        <div class="breadcrumb"><a onclick="route('welcome')" style="cursor:pointer">Главная</a> <span>›</span> <span>Практика</span> <span>›</span> <span>Собери ПК</span></div>
        <h1>Интерактивная сборка ПК</h1>
        <p class="subtitle">Пошагово собери компьютер с нуля. На каждом этапе выбери компонент из реального каталога DNS (апрель 2026) — справа подскажем, что и как делать. Корпус слева заполняется в реальном времени.</p>
      </div>
      <div class="content-body">
        <div class="info-box">
          <div class="info-icon">💡</div>
          <div class="info-text"><span class="info-title">Как пользоваться</span>Нажимай на компонент справа — он установится в корпус. Хочешь пропустить — кнопка «Пропустить». Можно сбросить и начать заново. Для 3D-сборки переходи в раздел <a onclick="route('vr')" style="cursor:pointer;color:var(--accent)">VR-сборка</a>.</div>
        </div>
        <div class="build-layout">
          <div class="build-case-wrap">
            <div class="build-case-title">Системный блок</div>
            <div class="case-svg-wrap">
              <svg id="builderSvg" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Корпус -->
                <rect x="10" y="10" width="380" height="580" rx="14" fill="var(--case-bg)" stroke="var(--case-border)" stroke-width="2"/>
                <rect x="20" y="20" width="360" height="560" rx="10" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="3"/>

                <!-- Слот: Материнка -->
                <g class="case-slot" id="cs-mb">
                  <rect class="slot-bg" x="40" y="60" width="240" height="320" rx="8"/>
                  <text class="slot-icon" x="160" y="175">🔲</text>
                  <text class="slot-label" x="160" y="210">МАТЕРИНСКАЯ ПЛАТА</text>
                  <text class="slot-cname" x="160" y="240" id="cn-mb"></text>
                </g>

                <!-- Слот: CPU (на материнке) -->
                <g class="case-slot" id="cs-cpu" style="display:none">
                  <rect class="slot-bg" x="100" y="90" width="100" height="80" rx="6"/>
                  <text class="slot-icon" x="150" y="125">⚡</text>
                  <text class="slot-label" x="150" y="148">CPU</text>
                  <text class="slot-cname" x="150" y="163" id="cn-cpu"></text>
                </g>

                <!-- Слот: Кулер (поверх CPU) -->
                <g class="case-slot" id="cs-cooler" style="display:none">
                  <rect class="slot-bg" x="90" y="80" width="120" height="100" rx="8"/>
                  <text class="slot-icon" x="150" y="120">❄️</text>
                  <text class="slot-label" x="150" y="145">ОХЛАЖДЕНИЕ</text>
                  <text class="slot-cname" x="150" y="160" id="cn-cooler"></text>
                </g>

                <!-- Слот: ОЗУ -->
                <g class="case-slot" id="cs-ram" style="display:none">
                  <rect class="slot-bg" x="220" y="80" width="50" height="170" rx="4"/>
                  <text class="slot-icon" x="245" y="155">💾</text>
                  <text class="slot-label" x="245" y="178" style="font-size:9px">ОЗУ</text>
                  <text class="slot-cname" x="245" y="195" id="cn-ram" style="font-size:7px"></text>
                </g>

                <!-- Слот: GPU -->
                <g class="case-slot" id="cs-gpu" style="display:none">
                  <rect class="slot-bg" x="40" y="270" width="240" height="80" rx="6"/>
                  <text class="slot-icon" x="160" y="305">🎮</text>
                  <text class="slot-label" x="160" y="328">ВИДЕОКАРТА</text>
                  <text class="slot-cname" x="160" y="343" id="cn-gpu"></text>
                </g>

                <!-- Слот: Накопитель -->
                <g class="case-slot" id="cs-storage" style="display:none">
                  <rect class="slot-bg" x="295" y="60" width="85" height="65" rx="6"/>
                  <text class="slot-icon" x="337" y="90">💿</text>
                  <text class="slot-label" x="337" y="108" style="font-size:8px">SSD/HDD</text>
                  <text class="slot-cname" x="337" y="120" id="cn-storage" style="font-size:7px"></text>
                </g>

                <!-- Слот: PSU (всегда виден) -->
                <g class="case-slot" id="cs-psu">
                  <rect class="slot-bg" x="40" y="490" width="320" height="80" rx="6"/>
                  <text class="slot-icon" x="200" y="525">🔌</text>
                  <text class="slot-label" x="200" y="548">БЛОК ПИТАНИЯ</text>
                  <text class="slot-cname" x="200" y="563" id="cn-psu"></text>
                </g>
              </svg>
            </div>
          </div>

          <div class="build-panel" id="buildPanel">
            <div class="loading"><div class="loading-spinner"></div></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function initBuilder() {
  buildState = {
    step: 0,
    selected: {},
    total: 0
  };
  // Скрыть слоты, появляющиеся после установки материнки
  ['cs-cpu','cs-cooler','cs-ram','cs-gpu','cs-storage'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  // Сбросить заполнение слотов
  document.querySelectorAll('#builderSvg .case-slot').forEach(s => s.classList.remove('filled','active','just-installed'));
  // Сбросить названия
  ['cn-psu','cn-mb','cn-cpu','cn-cooler','cn-ram','cn-gpu','cn-storage'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  renderBuildStep();
}

function renderBuildStep() {
  const panel = document.getElementById('buildPanel');
  if (!panel || !buildState) return;
  if (buildState.step >= BUILD_STEPS.length) {
    renderBuildDone();
    return;
  }
  const st = BUILD_STEPS[buildState.step];
  // Подсветить активный слот
  document.querySelectorAll('#builderSvg .case-slot').forEach(s => s.classList.remove('active'));
  if (st.svg) {
    const el = document.getElementById(st.svg);
    if (el) el.classList.add('active');
  }

  let pips = '';
  for (let i = 0; i < BUILD_STEPS.length; i++) {
    const cls = i < buildState.step ? 'done' : (i === buildState.step ? 'cur' : '');
    pips += `<div class="build-pip ${cls}"></div>`;
  }

  let choices = '';
  st.items.forEach((item, idx) => {
    choices += `<div class="build-choice" data-step="${st.key}" data-idx="${idx}">
      <div>
        <div class="ch-name">${item.name}</div>
        <div class="ch-spec">${item.spec || ''}</div>
      </div>
      <div class="ch-price">${item.price > 0 ? item.price.toLocaleString('ru-RU') + ' ₽' : '—'}</div>
    </div>`;
  });

  panel.innerHTML = `
    <div class="build-step-header">
      <div class="build-step-num">Шаг ${buildState.step + 1} из ${BUILD_STEPS.length}</div>
      <div class="build-step-title">${st.label}</div>
      <div class="build-step-desc">${st.desc}</div>
    </div>
    <div class="build-pips">${pips}</div>
    <div class="build-choices">${choices}</div>
    <div class="build-acts">
      <button class="build-btn sec" onclick="buildPrev()" ${buildState.step===0?'disabled':''}>← Назад</button>
      <button class="build-btn sec" onclick="buildSkip()">Пропустить</button>
      <button class="build-btn sec" onclick="buildReset()" title="Сбросить и начать заново">↺</button>
    </div>
  `;
  panel.querySelectorAll('.build-choice').forEach(el => {
    el.addEventListener('click', () => buildSelect(el.dataset.step, parseInt(el.dataset.idx, 10)));
  });
}

function buildSelect(stepKey, idx) {
  const st = BUILD_STEPS.find(s => s.key === stepKey);
  if (!st) return;
  const item = st.items[idx];
  buildState.selected[stepKey] = item;
  // SVG: пометить слот как заполненный
  if (st.svg) {
    const el = document.getElementById(st.svg);
    if (el) {
      el.classList.add('filled','just-installed');
      setTimeout(() => el.classList.remove('just-installed'), 900);
    }
  }
  if (st.cn) {
    const cn = document.getElementById(st.cn);
    if (cn) {
      const short = item.name.length > 22 ? item.name.slice(0, 20) + '…' : item.name;
      cn.textContent = short;
    }
  }
  if (st.after) st.after();
  buildState.step++;
  setTimeout(() => renderBuildStep(), 350);
}

function buildPrev() {
  if (buildState.step > 0) {
    buildState.step--;
    const st = BUILD_STEPS[buildState.step];
    if (st && buildState.selected[st.key]) {
      delete buildState.selected[st.key];
      if (st.svg) {
        const el = document.getElementById(st.svg);
        if (el) el.classList.remove('filled');
      }
      if (st.cn) {
        const cn = document.getElementById(st.cn);
        if (cn) cn.textContent = '';
      }
    }
    renderBuildStep();
  }
}

function buildSkip() {
  buildState.step++;
  renderBuildStep();
}

function buildReset() {
  initBuilder();
}

function renderBuildDone() {
  document.querySelectorAll('#builderSvg .case-slot').forEach(s => s.classList.remove('active'));
  const panel = document.getElementById('buildPanel');
  if (!panel) return;
  let total = 0;
  let lines = '';
  Object.entries(buildState.selected).forEach(([k, v]) => {
    if (v.price > 0) total += v.price;
    const stepObj = BUILD_STEPS.find(s => s.key === k);
    const stepLabel = stepObj ? stepObj.label : k;
    lines += `<div>${stepLabel}: <span>${v.name}</span> ${v.price > 0 ? '— <span style="color:var(--accent)">'+v.price.toLocaleString('ru-RU')+' ₽</span>' : ''}</div>`;
  });
  if (!lines) lines = '<div style="color:var(--text-muted)">Ничего не было выбрано</div>';
  panel.innerHTML = `
    <div class="build-done">
      <div class="d-icon">🎉</div>
      <div class="d-title">Сборка завершена!</div>
      <div style="color:var(--text-secondary);margin-bottom:10px">Поздравляем — ваш ПК готов к запуску. Подсоедините монитор, клавиатуру, мышь и нажмите Power.</div>
      <div class="d-total">${total.toLocaleString('ru-RU')} ₽</div>
      <div class="d-list">${lines}</div>
      <div style="margin-top:24px;display:flex;gap:10px">
        <button class="build-btn pri" onclick="buildReset()">Собрать заново</button>
        <button class="build-btn sec" onclick="route('vr')">Попробовать в 3D →</button>
      </div>
      <div class="source-note" style="margin-top:18px">Цены: DNS, апрель 2026 года. Собранная конфигурация — для учебных целей.</div>
    </div>
  `;
}
