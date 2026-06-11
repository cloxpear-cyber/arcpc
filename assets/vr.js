/* ═══════════════════════════════════════════════════════════
   3D / VR СБОРКА ПК
   Three.js + WebXR (опционально)
   ═══════════════════════════════════════════════════════════ */

let vrState = null;

function renderVR(root) {
  root.innerHTML = `
    <div class="section">
      <div class="content-header">
        <div class="breadcrumb"><a onclick="route('welcome')" style="cursor:pointer">Главная</a> <span>›</span> <span>Практика</span> <span>›</span> <span>VR-сборка</span></div>
        <h1>3D / VR сборка ПК</h1>
        <p class="subtitle">Полный 3D-режим с физическим корпусом, компонентами и анимацией установки. Если к компьютеру подключён VR-шлем (Quest, Vive, Index, Pico), нажмите «Войти в VR» — и вы окажетесь в виртуальной мастерской.</p>
      </div>
      <div class="content-body">
        <div class="info-box pink">
          <div class="info-icon">🥽</div>
          <div class="info-text"><span class="info-title">VR-режим</span>3D-сборка работает в любом современном браузере (Chrome, Edge, Firefox). Для VR требуется WebXR-совместимый шлем (Meta Quest 2/3/Pro, HTC Vive, Valve Index, Pico). На мобильных VR работает в браузере шлема.</div>
        </div>
        <div class="vr-wrap">
          <div class="vr-canvas-wrap">
            <canvas id="vrCanvas"></canvas>
            <div class="vr-overlay">
              <div class="vr-info">
                <div class="vr-info-step" id="vrStep">Шаг 1 / 7</div>
                <div class="vr-info-title" id="vrTitle">Установите блок питания</div>
                <div class="vr-info-desc" id="vrDesc">Кликните по компоненту внизу — он встанет на место.</div>
              </div>
              <div class="vr-controls">
                <button class="vr-btn vr-mode" id="vrXrBtn" onclick="enterVR()" style="display:none">🥽 Войти в VR</button>
                <button class="vr-btn" onclick="vrReset()">↺ Сначала</button>
                <button class="vr-btn" onclick="vrAutoBuild()">▶ Авто-сборка</button>
              </div>
            </div>
            <div class="vr-bottom" id="vrBottom"></div>
          </div>
          <div class="vr-help">
            <strong>Управление:</strong>
            <span class="touch-keys">Один палец — вращать · два пальца — масштаб и сдвиг.</span>
            <span class="desktop-keys">
            <kbd>ЛКМ</kbd> + перетаскивание — вращать камеру ·
            <kbd>ПКМ</kbd> или <kbd>WASD</kbd> — двигаться ·
            <kbd>Колесо</kbd> — приближение ·
            <kbd>R</kbd> — сбросить камеру.
            </span>
            <br>В VR-режиме используются контроллеры — наведите луч на компонент и нажмите триггер.
          </div>
        </div>
      </div>
    </div>
  `;
}

function initVR() {
  // Проверяем, не загружен ли уже Three.js
  if (typeof THREE === 'undefined') {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => loadOrbitControlsAndStart();
    script.onerror = () => fallbackVR();
    document.head.appendChild(script);
  } else {
    loadOrbitControlsAndStart();
  }
}

function loadOrbitControlsAndStart() {
  // OrbitControls для r128 — отдельный файл
  if (typeof THREE.OrbitControls === 'undefined') {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js';
    s.onload = () => startVRScene();
    s.onerror = () => startVRScene(); // OrbitControls не обязательны
    document.head.appendChild(s);
  } else {
    startVRScene();
  }
}

function fallbackVR() {
  const canvas = document.getElementById('vrCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;
  ctx.fillStyle = '#0a1428';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.font = '18px Inter, sans-serif';
  ctx.fillText('Не удалось загрузить Three.js', canvas.width/2, canvas.height/2 - 10);
  ctx.font = '14px Inter, sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('Проверьте подключение к интернету и обновите страницу', canvas.width/2, canvas.height/2 + 16);
}

function startVRScene() {
  const canvas = document.getElementById('vrCanvas');
  if (!canvas) return;
  const wrap = canvas.parentElement;
  const W = wrap.clientWidth, H = wrap.clientHeight;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050a14);
  scene.fog = new THREE.Fog(0x050a14, 8, 30);

  const isMobile = window.matchMedia('(max-width: 768px)').matches
    || ('ontouchstart' in window && Math.min(window.innerWidth, window.innerHeight) < 820);

  // На телефоне корпус вертикальный и узкий — берём шире угол обзора
  // и отодвигаем камеру так, чтобы весь системный блок попал в кадр.
  const camera = new THREE.PerspectiveCamera(isMobile ? 68 : 60, W / H, 0.1, 100);
  const camStart = isMobile
    ? new THREE.Vector3(4.5, 4.2, 8.5)   // дальше и чуть выше — влезает по высоте
    : new THREE.Vector3(5, 4, 6);
  camera.position.copy(camStart);
  camera.lookAt(0, 2, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(W, H, false);
  // Тени дорогие и на части телефонов дают чёрный экран — отключаем на мобильных
  renderer.shadowMap.enabled = !isMobile;
  if (renderer.shadowMap.enabled) renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // VR-поддержка
  if (renderer.xr) {
    renderer.xr.enabled = true;
    if (navigator.xr) {
      navigator.xr.isSessionSupported('immersive-vr').then(supported => {
        if (supported) {
          const btn = document.getElementById('vrXrBtn');
          if (btn) btn.style.display = '';
        }
      }).catch(() => {});
    }
  }

  // OrbitControls
  let controls = null;
  if (THREE.OrbitControls) {
    controls = new THREE.OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2;
    controls.maxDistance = isMobile ? 24 : 18;
    controls.target.set(0, 2, 0);
    // Управление одним/двумя пальцами на сенсорных экранах
    controls.enablePan = true;
    if (THREE.TOUCH) {
      controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
    }
    controls.update();
  }

  // Освещение
  const ambient = new THREE.AmbientLight(0x6688aa, 0.7);
  scene.add(ambient);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
  dirLight.position.set(5, 10, 7);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(1024, 1024);
  scene.add(dirLight);

  const blueLight = new THREE.PointLight(0x3b82f6, 0.7, 12);
  blueLight.position.set(-3, 4, 2);
  scene.add(blueLight);

  const greenLight = new THREE.PointLight(0x06d6a0, 0.4, 10);
  greenLight.position.set(3, 2, -2);
  scene.add(greenLight);

  // Пол
  const floorGeo = new THREE.PlaneGeometry(40, 40);
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x0d1525, metalness: 0.3, roughness: 0.85 });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.01;
  floor.receiveShadow = true;
  scene.add(floor);

  // Сетка для эстетики
  const grid = new THREE.GridHelper(40, 40, 0x1f3055, 0x142035);
  grid.position.y = 0;
  scene.add(grid);

  // ── КОРПУС ПК ──
  const caseGroup = new THREE.Group();
  scene.add(caseGroup);

  const caseMat = new THREE.MeshStandardMaterial({
    color: 0x1a2236, metalness: 0.7, roughness: 0.3, transparent: true, opacity: 0.85
  });
  const caseFrameMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.4 });

  // Внешние стенки (рамка)
  const W_CASE = 2.2, H_CASE = 4.0, D_CASE = 4.4;
  const frameGeoArr = [
    [W_CASE, H_CASE, 0.05, 0, H_CASE/2, -D_CASE/2],   // back
    [0.05, H_CASE, D_CASE, -W_CASE/2, H_CASE/2, 0],    // left
    [W_CASE, 0.05, D_CASE, 0, 0, 0],                    // bottom
    [W_CASE, 0.05, D_CASE, 0, H_CASE, 0]                // top
  ];
  frameGeoArr.forEach(([w,h,d,x,y,z]) => {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(g, caseFrameMat);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    caseGroup.add(m);
  });

  // Стеклянная боковая стенка (полупрозрачная)
  const glassGeo = new THREE.BoxGeometry(0.04, H_CASE * 0.95, D_CASE * 0.95);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x88aaff, metalness: 0.0, roughness: 0.05, transmission: 0.95,
    transparent: true, opacity: 0.3, ior: 1.4
  });
  const glass = new THREE.Mesh(glassGeo, glassMat);
  glass.position.set(W_CASE/2, H_CASE/2, 0);
  caseGroup.add(glass);

  // Передняя — mesh-фронт (сетка)
  const meshFrontMat = new THREE.MeshStandardMaterial({ color: 0x1a2236, metalness: 0.5, roughness: 0.7 });
  const frontGeo = new THREE.BoxGeometry(W_CASE, H_CASE * 0.95, 0.08);
  const front = new THREE.Mesh(frontGeo, meshFrontMat);
  front.position.set(0, H_CASE/2, D_CASE/2);
  caseGroup.add(front);

  // ── СЛОТЫ-ПЛЕЙСХОЛДЕРЫ (полупрозрачные синие) ──
  const slots = {};
  const slotMat = new THREE.MeshBasicMaterial({
    color: 0x3b82f6, transparent: true, opacity: 0.18, side: THREE.DoubleSide
  });

  function makeSlot(name, w, h, d, pos) {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(g, slotMat.clone());
    m.position.copy(pos);
    m.userData.slotName = name;
    m.userData.installed = false;
    caseGroup.add(m);
    slots[name] = m;
    // Контур
    const edges = new THREE.EdgesGeometry(g);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x3b82f6 }));
    line.position.copy(pos);
    caseGroup.add(line);
    m.userData.outline = line;
    return m;
  }

  // PSU — внизу
  makeSlot('psu', W_CASE * 0.92, 0.7, D_CASE * 0.85, new THREE.Vector3(0, 0.4, 0));
  // Материнка
  makeSlot('motherboard', 1.6, 0.05, 2.2, new THREE.Vector3(-0.2, 1.6, 0));
  // CPU (на материнке)
  makeSlot('cpu', 0.4, 0.08, 0.4, new THREE.Vector3(-0.2, 1.7, 0.5));
  // Кулер
  makeSlot('cooler', 0.7, 0.7, 0.7, new THREE.Vector3(-0.2, 2.05, 0.5));
  // RAM
  const ramSlot = makeSlot('ram', 0.05, 0.5, 1.4, new THREE.Vector3(0.55, 1.85, 0));
  // GPU
  makeSlot('gpu', 1.7, 0.2, 0.8, new THREE.Vector3(-0.3, 1.3, 0.5));
  // Storage (M.2)
  makeSlot('storage', 0.6, 0.04, 0.15, new THREE.Vector3(-0.5, 1.65, -0.6));

  // ── РЕАЛЬНЫЕ КОМПОНЕНТЫ (появляются после установки) ──
  const components = {};

  function createComponent(name) {
    let mesh = null;
    if (name === 'psu') {
      const g = new THREE.BoxGeometry(W_CASE * 0.92, 0.7, D_CASE * 0.85);
      const m = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.85, roughness: 0.3 });
      mesh = new THREE.Mesh(g, m);
      mesh.position.set(0, 0.4, 0);
      // Вентилятор
      const fanG = new THREE.CircleGeometry(0.28, 16);
      const fanM = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.5, roughness: 0.7 });
      const fan = new THREE.Mesh(fanG, fanM);
      fan.rotation.x = -Math.PI / 2;
      fan.position.y = 0.36;
      mesh.add(fan);
    } else if (name === 'motherboard') {
      const g = new THREE.BoxGeometry(1.6, 0.05, 2.2);
      const m = new THREE.MeshStandardMaterial({ color: 0x14532d, metalness: 0.3, roughness: 0.8 });
      mesh = new THREE.Mesh(g, m);
      mesh.position.set(-0.2, 1.6, 0);
      // Сокет
      const skG = new THREE.BoxGeometry(0.45, 0.04, 0.45);
      const skM = new THREE.MeshStandardMaterial({ color: 0x6b7280, metalness: 0.9, roughness: 0.2 });
      const sk = new THREE.Mesh(skG, skM);
      sk.position.set(0, 0.05, 0.5);
      mesh.add(sk);
      // Чипы
      [[-0.4, 0.04, -0.5], [0.4, 0.04, -0.6]].forEach(p => {
        const cG = new THREE.BoxGeometry(0.2, 0.04, 0.2);
        const cM = new THREE.MeshStandardMaterial({ color: 0x1e293b });
        const c = new THREE.Mesh(cG, cM);
        c.position.set(...p);
        mesh.add(c);
      });
    } else if (name === 'cpu') {
      const g = new THREE.BoxGeometry(0.4, 0.08, 0.4);
      const m = new THREE.MeshStandardMaterial({ color: 0xc0c0c0, metalness: 1.0, roughness: 0.15 });
      mesh = new THREE.Mesh(g, m);
      mesh.position.set(-0.2, 1.7, 0.5);
      // Гравировка
      const dotG = new THREE.CircleGeometry(0.04, 8);
      const dotM = new THREE.MeshStandardMaterial({ color: 0x111827 });
      const dot = new THREE.Mesh(dotG, dotM);
      dot.rotation.x = -Math.PI / 2;
      dot.position.set(-0.15, 0.041, 0.15);
      mesh.add(dot);
    } else if (name === 'cooler') {
      // Башенный кулер
      const baseG = new THREE.BoxGeometry(0.5, 0.1, 0.5);
      const baseM = new THREE.MeshStandardMaterial({ color: 0xc0c0c0, metalness: 1.0, roughness: 0.2 });
      mesh = new THREE.Mesh(baseG, baseM);
      mesh.position.set(-0.2, 1.85, 0.5);
      // Радиатор
      for (let i = 0; i < 14; i++) {
        const finG = new THREE.BoxGeometry(0.55, 0.025, 0.55);
        const finM = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, metalness: 0.95, roughness: 0.25 });
        const fin = new THREE.Mesh(finG, finM);
        fin.position.y = 0.07 + i * 0.04;
        mesh.add(fin);
      }
      // Вентилятор
      const fanG = new THREE.CylinderGeometry(0.27, 0.27, 0.1, 24);
      const fanM = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.6, roughness: 0.5 });
      const fan = new THREE.Mesh(fanG, fanM);
      fan.position.set(0.4, 0.4, 0);
      fan.rotation.z = Math.PI / 2;
      mesh.add(fan);
    } else if (name === 'ram') {
      const g = new THREE.Group();
      [-0.3, -0.1, 0.1, 0.3].forEach((zo) => {
        const stickG = new THREE.BoxGeometry(0.04, 0.5, 0.13);
        const stickM = new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.4, roughness: 0.5 });
        const stick = new THREE.Mesh(stickG, stickM);
        stick.position.set(0, 0, zo);
        // Чёрные чипы памяти
        for (let i = 0; i < 4; i++) {
          const chG = new THREE.BoxGeometry(0.06, 0.08, 0.025);
          const chM = new THREE.MeshStandardMaterial({ color: 0x111827 });
          const ch = new THREE.Mesh(chG, chM);
          ch.position.set(0, -0.05 + i * 0.03 + 0.05, 0);
          stick.add(ch);
        }
        g.add(stick);
      });
      g.position.set(0.55, 1.85, 0);
      mesh = g;
    } else if (name === 'gpu') {
      // GPU = большая горизонтальная коробка
      const grp = new THREE.Group();
      const bodyG = new THREE.BoxGeometry(1.7, 0.2, 0.8);
      const bodyM = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.7, roughness: 0.4 });
      grp.add(new THREE.Mesh(bodyG, bodyM));
      // 3 вентилятора
      [-0.5, 0, 0.5].forEach(xo => {
        const fG = new THREE.CylinderGeometry(0.18, 0.18, 0.05, 16);
        const fM = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.5, roughness: 0.6 });
        const f = new THREE.Mesh(fG, fM);
        f.position.set(xo, 0.12, 0);
        f.rotation.x = Math.PI / 2;
        grp.add(f);
      });
      // RGB-полоска
      const rgbG = new THREE.BoxGeometry(1.6, 0.04, 0.05);
      const rgbM = new THREE.MeshBasicMaterial({ color: 0x06d6a0 });
      const rgb = new THREE.Mesh(rgbG, rgbM);
      rgb.position.set(0, 0.0, -0.4);
      grp.add(rgb);
      grp.position.set(-0.3, 1.3, 0.5);
      mesh = grp;
    } else if (name === 'storage') {
      const g = new THREE.BoxGeometry(0.6, 0.04, 0.15);
      const m = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.5, roughness: 0.5 });
      mesh = new THREE.Mesh(g, m);
      mesh.position.set(-0.5, 1.65, -0.6);
    }
    if (mesh) {
      mesh.castShadow = true;
      mesh.traverse(o => { o.castShadow = true; });
    }
    return mesh;
  }

  // ── СОСТОЯНИЕ СБОРКИ ──
  vrState = {
    scene, camera, renderer, controls, slots, components, caseGroup,
    step: 0, installed: new Set(), camStart, isMobile
  };

  // Браузер не должен перехватывать жесты над холстом (скролл/зум страницы)
  canvas.style.touchAction = 'none';

  // ── НИЖНЯЯ ПАНЕЛЬ С КОМПОНЕНТАМИ ──
  const bottom = document.getElementById('vrBottom');
  const order = ['psu', 'motherboard', 'cpu', 'cooler', 'ram', 'gpu', 'storage'];
  const labels = {
    psu: '🔌 БП', motherboard: '🔲 Плата', cpu: '⚡ CPU',
    cooler: '❄️ Кулер', ram: '💾 ОЗУ', gpu: '🎮 GPU', storage: '💿 SSD'
  };
  bottom.innerHTML = order.map(n => `<button class="vr-comp-btn" data-comp="${n}">${labels[n]}</button>`).join('');
  bottom.querySelectorAll('.vr-comp-btn').forEach(b => {
    b.addEventListener('click', () => installComponent(b.dataset.comp));
  });

  updateVRInfo();
  animateVR();
  window.addEventListener('resize', resizeVR);
  window.addEventListener('orientationchange', () => setTimeout(resizeVR, 250));

  // Холст часто получает нулевой размер до завершения анимации появления
  // раздела — принудительно пересчитываем размеры после отрисовки.
  requestAnimationFrame(resizeVR);
  setTimeout(resizeVR, 120);
  setTimeout(resizeVR, 400);

  // Клавиатура
  document.addEventListener('keydown', vrKeyHandler);
}

function vrKeyHandler(e) {
  if (currentSection !== 'vr' || !vrState) return;
  if (e.key === 'r' || e.key === 'R') {
    const s = vrState.camStart || new THREE.Vector3(5, 4, 6);
    vrState.camera.position.copy(s);
    vrState.camera.lookAt(0, 2, 0);
    if (vrState.controls) vrState.controls.target.set(0, 2, 0);
  }
}

function resizeVR() {
  if (!vrState) return;
  const wrap = vrState.renderer.domElement.parentElement;
  if (!wrap) return;
  const W = wrap.clientWidth, H = wrap.clientHeight;
  if (W < 2 || H < 2) return; // холст ещё не получил размер — пропускаем
  vrState.camera.aspect = W / H;
  vrState.camera.updateProjectionMatrix();
  vrState.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  vrState.renderer.setSize(W, H, false);
}

let _vrFrame = 0;
function animateVR() {
  if (!vrState) return;
  vrState.renderer.setAnimationLoop(() => {
    _vrFrame++;
    if (vrState.controls) vrState.controls.update();
    // Пульсация активного слота
    const order = ['psu','motherboard','cpu','cooler','ram','gpu','storage'];
    const activeKey = order[vrState.step];
    Object.entries(vrState.slots).forEach(([k, m]) => {
      if (vrState.installed.has(k)) {
        m.visible = false;
        if (m.userData.outline) m.userData.outline.visible = false;
      } else if (k === activeKey) {
        m.visible = true;
        if (m.userData.outline) m.userData.outline.visible = true;
        m.material.opacity = 0.18 + Math.abs(Math.sin(_vrFrame * 0.06)) * 0.18;
      } else {
        m.visible = true;
        if (m.userData.outline) m.userData.outline.visible = true;
        m.material.opacity = 0.06;
      }
    });
    vrState.renderer.render(vrState.scene, vrState.camera);
  });
}

function installComponent(name) {
  if (!vrState || vrState.installed.has(name)) return;
  // Создаём и добавляем компонент
  const m = createComponentLazy(name);
  if (!m) return;
  vrState.scene.add(m);
  vrState.components[name] = m;
  vrState.installed.add(name);
  // Анимация установки сверху вниз
  const target = m.position.clone();
  m.position.y += 4;
  const start = performance.now();
  const dur = 600;
  function anim() {
    const t = Math.min(1, (performance.now() - start) / dur);
    const eased = 1 - Math.pow(1 - t, 3);
    m.position.y = target.y + 4 * (1 - eased);
    if (t < 1) requestAnimationFrame(anim);
  }
  requestAnimationFrame(anim);
  // Кнопка
  const btn = document.querySelector(`.vr-comp-btn[data-comp="${name}"]`);
  if (btn) btn.classList.add('installed');
  // Шаг
  const order = ['psu','motherboard','cpu','cooler','ram','gpu','storage'];
  const idx = order.indexOf(name);
  if (idx >= 0 && idx === vrState.step) vrState.step++;
  updateVRInfo();
}

// Обёртка над createComponent внутри замыкания startVRScene — продублирую логику здесь:
function createComponentLazy(name) {
  // Проще создать заново через startVRScene-внутреннюю функцию: мы имеем к ней доступ только там.
  // Поэтому реализуем дублирующую функцию здесь:
  if (!vrState) return null;
  const W_CASE = 2.2, H_CASE = 4.0, D_CASE = 4.4;
  let mesh = null;

  if (name === 'psu') {
    const g = new THREE.BoxGeometry(W_CASE * 0.92, 0.7, D_CASE * 0.85);
    const m = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.85, roughness: 0.3 });
    mesh = new THREE.Mesh(g, m);
    mesh.position.set(0, 0.4, 0);
    const fanG = new THREE.CircleGeometry(0.28, 16);
    const fanM = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.5, roughness: 0.7 });
    const fan = new THREE.Mesh(fanG, fanM);
    fan.rotation.x = -Math.PI / 2;
    fan.position.y = 0.36;
    mesh.add(fan);
  } else if (name === 'motherboard') {
    const g = new THREE.BoxGeometry(1.6, 0.05, 2.2);
    const m = new THREE.MeshStandardMaterial({ color: 0x14532d, metalness: 0.3, roughness: 0.8 });
    mesh = new THREE.Mesh(g, m);
    mesh.position.set(-0.2, 1.6, 0);
    const skG = new THREE.BoxGeometry(0.45, 0.04, 0.45);
    const skM = new THREE.MeshStandardMaterial({ color: 0x6b7280, metalness: 0.9, roughness: 0.2 });
    const sk = new THREE.Mesh(skG, skM);
    sk.position.set(0, 0.05, 0.5);
    mesh.add(sk);
  } else if (name === 'cpu') {
    const g = new THREE.BoxGeometry(0.4, 0.08, 0.4);
    const m = new THREE.MeshStandardMaterial({ color: 0xc0c0c0, metalness: 1.0, roughness: 0.15 });
    mesh = new THREE.Mesh(g, m);
    mesh.position.set(-0.2, 1.7, 0.5);
  } else if (name === 'cooler') {
    const grp = new THREE.Group();
    for (let i = 0; i < 14; i++) {
      const finG = new THREE.BoxGeometry(0.55, 0.025, 0.55);
      const finM = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, metalness: 0.95, roughness: 0.25 });
      const fin = new THREE.Mesh(finG, finM);
      fin.position.y = i * 0.04;
      grp.add(fin);
    }
    const fanG = new THREE.CylinderGeometry(0.27, 0.27, 0.08, 24);
    const fanM = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.6, roughness: 0.5 });
    const fan = new THREE.Mesh(fanG, fanM);
    fan.position.set(0.34, 0.28, 0);
    fan.rotation.z = Math.PI / 2;
    grp.add(fan);
    grp.position.set(-0.2, 1.85, 0.5);
    mesh = grp;
  } else if (name === 'ram') {
    const grp = new THREE.Group();
    [-0.3, -0.1, 0.1, 0.3].forEach((zo) => {
      const stickG = new THREE.BoxGeometry(0.04, 0.5, 0.13);
      const stickM = new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.4, roughness: 0.5 });
      const stick = new THREE.Mesh(stickG, stickM);
      stick.position.set(0, 0, zo);
      grp.add(stick);
    });
    grp.position.set(0.55, 1.85, 0);
    mesh = grp;
  } else if (name === 'gpu') {
    const grp = new THREE.Group();
    const bodyG = new THREE.BoxGeometry(1.7, 0.2, 0.8);
    const bodyM = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.7, roughness: 0.4 });
    grp.add(new THREE.Mesh(bodyG, bodyM));
    [-0.5, 0, 0.5].forEach(xo => {
      const fG = new THREE.CylinderGeometry(0.18, 0.18, 0.05, 16);
      const fM = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.5, roughness: 0.6 });
      const f = new THREE.Mesh(fG, fM);
      f.position.set(xo, 0.12, 0);
      f.rotation.x = Math.PI / 2;
      grp.add(f);
    });
    const rgbG = new THREE.BoxGeometry(1.6, 0.04, 0.05);
    const rgbM = new THREE.MeshBasicMaterial({ color: 0x06d6a0 });
    const rgb = new THREE.Mesh(rgbG, rgbM);
    rgb.position.set(0, 0, -0.4);
    grp.add(rgb);
    grp.position.set(-0.3, 1.3, 0.5);
    mesh = grp;
  } else if (name === 'storage') {
    const g = new THREE.BoxGeometry(0.6, 0.04, 0.15);
    const m = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.5, roughness: 0.5 });
    mesh = new THREE.Mesh(g, m);
    mesh.position.set(-0.5, 1.65, -0.6);
  }
  if (mesh) mesh.traverse(o => { o.castShadow = true; });
  return mesh;
}

function updateVRInfo() {
  if (!vrState) return;
  const order = ['psu','motherboard','cpu','cooler','ram','gpu','storage'];
  const titles = {
    psu: 'Установите блок питания',
    motherboard: 'Установите материнскую плату',
    cpu: 'Установите процессор',
    cooler: 'Поставьте кулер CPU',
    ram: 'Установите оперативную память',
    gpu: 'Установите видеокарту',
    storage: 'Установите SSD-накопитель'
  };
  const descs = {
    psu: 'Закрепите БП в нижней части корпуса четырьмя винтами с задней стенки.',
    motherboard: 'Прикрутите плату к стойкам — обычно 9 точек крепления.',
    cpu: 'Поднимите рычаг сокета, совместите метку-треугольник, опустите CPU без давления.',
    cooler: 'Нанесите термопасту (горошину), установите кулер крест-накрест.',
    ram: 'Откройте защёлки, совместите ключ, нажмите до щелчка с двух сторон.',
    gpu: 'Откройте PCIe-защёлку, вставьте до щелчка, прикрутите к стенке.',
    storage: 'Вставьте M.2 под углом 30°, опустите и закрутите винтиком.'
  };
  const stepEl = document.getElementById('vrStep');
  const titleEl = document.getElementById('vrTitle');
  const descEl = document.getElementById('vrDesc');
  if (vrState.step >= order.length) {
    stepEl && (stepEl.textContent = 'Готово!');
    titleEl && (titleEl.textContent = '🎉 Сборка завершена');
    descEl && (descEl.textContent = 'Все компоненты установлены. Подключите кабели и запускайте ПК!');
  } else {
    const cur = order[vrState.step];
    stepEl && (stepEl.textContent = `Шаг ${vrState.step + 1} / ${order.length}`);
    titleEl && (titleEl.textContent = titles[cur]);
    descEl && (descEl.textContent = descs[cur]);
  }
}

function vrReset() {
  if (!vrState) return;
  Object.values(vrState.components).forEach(m => vrState.scene.remove(m));
  vrState.components = {};
  vrState.installed = new Set();
  vrState.step = 0;
  document.querySelectorAll('.vr-comp-btn').forEach(b => b.classList.remove('installed'));
  updateVRInfo();
}

function vrAutoBuild() {
  const order = ['psu','motherboard','cpu','cooler','ram','gpu','storage'];
  let i = 0;
  const interval = setInterval(() => {
    if (i >= order.length || !vrState || currentSection !== 'vr') {
      clearInterval(interval);
      return;
    }
    if (!vrState.installed.has(order[i])) installComponent(order[i]);
    i++;
  }, 700);
}

function enterVR() {
  if (!vrState || !vrState.renderer.xr) return;
  navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor', 'bounded-floor'] })
    .then(session => {
      vrState.renderer.xr.setSession(session);
    })
    .catch(err => alert('Не удалось войти в VR: ' + err.message));
}
