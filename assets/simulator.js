/* ═══════════════════════════════════════════════════════════
   СИМУЛЯТОР РАБОТЫ CPU
   Демонстрация цикла Fetch–Decode–Execute
   ═══════════════════════════════════════════════════════════ */

const CPU_PROGRAM = [
  { addr: 0,  cmd: 'LOAD R1, [10]', desc: 'Загрузить значение из памяти[10] в регистр R1', mem: 10 },
  { addr: 1,  cmd: 'LOAD R2, [11]', desc: 'Загрузить значение из памяти[11] в регистр R2', mem: 11 },
  { addr: 2,  cmd: 'ADD R3, R1, R2', desc: 'Сложить R1+R2, результат в R3' },
  { addr: 3,  cmd: 'STORE [12], R3', desc: 'Сохранить R3 в памяти[12]', mem: 12 },
  { addr: 4,  cmd: 'INC R3', desc: 'Увеличить R3 на 1' },
  { addr: 5,  cmd: 'CMP R3, R1', desc: 'Сравнить R3 и R1' },
  { addr: 6,  cmd: 'JNE 2', desc: 'Если не равно — перейти к адресу 2' },
  { addr: 7,  cmd: 'HALT', desc: 'Остановить процессор' }
];

let cpuState = null;
let cpuTimer = null;

function renderSimulator(root) {
  root.innerHTML = `
    <div class="section">
      <div class="content-header">
        <div class="breadcrumb"><a onclick="route('welcome')" style="cursor:pointer">Главная</a> <span>›</span> <span>Практика</span> <span>›</span> <span>Симулятор</span></div>
        <h1>Симулятор работы процессора</h1>
        <p class="subtitle">Пошаговая визуализация цикла Fetch–Decode–Execute (выборка команды → декодирование → исполнение). Кнопкой «Шаг» наблюдай, как меняются регистры, флаги и память.</p>
      </div>
      <div class="content-body">
        <div class="info-box">
          <div class="info-icon">⚙️</div>
          <div class="info-text"><span class="info-title">Что происходит в CPU</span>На каждом такте процессор: 1) <strong>извлекает</strong> команду из памяти по адресу PC (Fetch); 2) <strong>декодирует</strong> её — определяет код операции и операнды (Decode); 3) <strong>исполняет</strong> — выполняет операцию в АЛУ или обращается к памяти (Execute); 4) увеличивает PC и переходит к следующей команде.</div>
        </div>
        <div class="cpu-sim">
          <div class="cpu-grid">
            <div class="cpu-unit" id="unitPC">
              <div class="unit-name">PC · Счётчик команд</div>
              <div class="unit-value" id="cpuPC">0x00</div>
            </div>
            <div class="cpu-unit" id="unitIR">
              <div class="unit-name">IR · Регистр команды</div>
              <div class="unit-value" id="cpuIR" style="font-size:1rem">—</div>
            </div>
            <div class="cpu-unit" id="unitFL">
              <div class="unit-name">FLAGS</div>
              <div class="unit-value" id="cpuFL" style="font-size:1rem">ZF=0 CF=0</div>
            </div>
            <div class="cpu-unit" id="unitR1">
              <div class="unit-name">R1</div>
              <div class="unit-value" id="cpuR1">0</div>
            </div>
            <div class="cpu-unit" id="unitR2">
              <div class="unit-name">R2</div>
              <div class="unit-value" id="cpuR2">0</div>
            </div>
            <div class="cpu-unit" id="unitR3">
              <div class="unit-name">R3 · Результат</div>
              <div class="unit-value" id="cpuR3">0</div>
            </div>
          </div>
          <div class="cpu-controls">
            <button class="cpu-btn" onclick="cpuStep()">▶ Шаг</button>
            <button class="cpu-btn" onclick="cpuAutoRun()" id="cpuAutoBtn">⏵⏵ Авто</button>
            <button class="cpu-btn sec" onclick="cpuReset()">↺ Сброс</button>
          </div>
          <div class="cpu-log" id="cpuLog"></div>
        </div>

        <h2><span class="h-accent"></span>Программа в памяти</h2>
        <table class="styled-table">
          <thead><tr><th>Адрес</th><th>Команда</th><th>Что делает</th></tr></thead>
          <tbody>
            ${CPU_PROGRAM.map(c => `
              <tr id="prgRow-${c.addr}"><td class="mono">0x0${c.addr.toString(16).toUpperCase()}</td><td class="mono">${c.cmd}</td><td>${c.desc}</td></tr>
            `).join('')}
          </tbody>
        </table>

        <h2><span class="h-accent"></span>Память (RAM)</h2>
        <table class="styled-table" id="memTable">
          <thead><tr><th>Адрес</th><th>Значение</th><th>Назначение</th></tr></thead>
          <tbody>
            <tr id="memRow-10"><td class="mono">0x0A</td><td class="mono" id="mem-10">7</td><td>Операнд 1</td></tr>
            <tr id="memRow-11"><td class="mono">0x0B</td><td class="mono" id="mem-11">3</td><td>Операнд 2</td></tr>
            <tr id="memRow-12"><td class="mono">0x0C</td><td class="mono" id="mem-12">0</td><td>Результат</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function cpuReset() {
  if (cpuTimer) { clearInterval(cpuTimer); cpuTimer = null; }
  cpuState = {
    pc: 0,
    ir: '—',
    r1: 0, r2: 0, r3: 0,
    zf: 0, cf: 0,
    mem: { 10: 7, 11: 3, 12: 0 },
    halted: false,
    log: []
  };
  updCpu();
  const log = document.getElementById('cpuLog');
  if (log) log.innerHTML = '<div style="color:var(--text-muted)">Симулятор сброшен. Нажмите «Шаг» для начала.</div>';
}

function updCpu() {
  if (!cpuState) return;
  const pc = document.getElementById('cpuPC');
  const ir = document.getElementById('cpuIR');
  const fl = document.getElementById('cpuFL');
  const r1 = document.getElementById('cpuR1');
  const r2 = document.getElementById('cpuR2');
  const r3 = document.getElementById('cpuR3');
  if (pc) pc.textContent = '0x0' + cpuState.pc.toString(16).toUpperCase();
  if (ir) ir.textContent = cpuState.ir;
  if (fl) fl.textContent = `ZF=${cpuState.zf} CF=${cpuState.cf}`;
  if (r1) r1.textContent = cpuState.r1;
  if (r2) r2.textContent = cpuState.r2;
  if (r3) r3.textContent = cpuState.r3;
  ['10','11','12'].forEach(a => {
    const m = document.getElementById('mem-' + a);
    if (m) m.textContent = cpuState.mem[a];
  });
  // Подсветка текущей строки программы
  CPU_PROGRAM.forEach(c => {
    const row = document.getElementById('prgRow-' + c.addr);
    if (row) row.style.background = (c.addr === cpuState.pc && !cpuState.halted) ? 'var(--badge-bg)' : '';
  });
}

function cpuLog(...parts) {
  const log = document.getElementById('cpuLog');
  if (!log) return;
  const div = document.createElement('div');
  div.innerHTML = parts.join(' ');
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function cpuStep() {
  if (!cpuState) cpuReset();
  if (cpuState.halted) return;
  if (cpuState.pc >= CPU_PROGRAM.length) { cpuState.halted = true; cpuLog('<span class="log-step">[STOP]</span> Программа завершена'); return; }

  const cmd = CPU_PROGRAM[cpuState.pc];
  // FETCH
  cpuLog(`<span class="log-step">[FETCH]</span> PC=0x0${cpuState.pc.toString(16).toUpperCase()} → читаем команду`);
  cpuState.ir = cmd.cmd;
  // DECODE
  cpuLog(`<span class="log-step">[DECODE]</span> ${cmd.cmd} — ${cmd.desc}`);
  // EXECUTE
  cpuLog(`<span class="log-step">[EXEC]</span> <span class="log-action">${executeCpuCmd(cmd)}</span>`);
  // PC: если не было перехода, инкрементим
  if (!cpuState.pc_jumped) cpuState.pc++;
  cpuState.pc_jumped = false;
  if (cpuState.pc >= CPU_PROGRAM.length) cpuState.halted = true;
  updCpu();
}

function executeCpuCmd(cmd) {
  const c = cmd.cmd;
  if (c.startsWith('LOAD R1')) {
    cpuState.r1 = cpuState.mem[cmd.mem];
    return `R1 ← Mem[${cmd.mem}] = ${cpuState.r1}`;
  }
  if (c.startsWith('LOAD R2')) {
    cpuState.r2 = cpuState.mem[cmd.mem];
    return `R2 ← Mem[${cmd.mem}] = ${cpuState.r2}`;
  }
  if (c.startsWith('ADD R3')) {
    cpuState.r3 = cpuState.r1 + cpuState.r2;
    return `R3 ← R1 + R2 = ${cpuState.r1} + ${cpuState.r2} = ${cpuState.r3}`;
  }
  if (c.startsWith('STORE')) {
    cpuState.mem[cmd.mem] = cpuState.r3;
    return `Mem[${cmd.mem}] ← R3 = ${cpuState.r3}`;
  }
  if (c.startsWith('INC R3')) {
    cpuState.r3++;
    return `R3 ← R3 + 1 = ${cpuState.r3}`;
  }
  if (c.startsWith('CMP')) {
    cpuState.zf = (cpuState.r3 === cpuState.r1) ? 1 : 0;
    return `Сравниваем R3=${cpuState.r3} и R1=${cpuState.r1} → ZF=${cpuState.zf}`;
  }
  if (c.startsWith('JNE')) {
    if (cpuState.zf === 0) {
      cpuState.pc = 2;
      cpuState.pc_jumped = true;
      return `ZF=0 → переход на адрес 0x02`;
    }
    return `ZF=1 → переход не выполняется`;
  }
  if (c === 'HALT') {
    cpuState.halted = true;
    return `Процессор остановлен`;
  }
  return '';
}

function cpuAutoRun() {
  if (cpuTimer) {
    clearInterval(cpuTimer);
    cpuTimer = null;
    const btn = document.getElementById('cpuAutoBtn');
    if (btn) btn.textContent = '⏵⏵ Авто';
    return;
  }
  if (!cpuState) cpuReset();
  if (cpuState.halted) cpuReset();
  const btn = document.getElementById('cpuAutoBtn');
  if (btn) btn.textContent = '⏸ Стоп';
  cpuTimer = setInterval(() => {
    if (!cpuState || cpuState.halted) {
      clearInterval(cpuTimer);
      cpuTimer = null;
      if (btn) btn.textContent = '⏵⏵ Авто';
      return;
    }
    cpuStep();
  }, 800);
}
