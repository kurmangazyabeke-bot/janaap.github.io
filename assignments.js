// ============================================================
// ASSIGNMENTS.JS — Interactive Exercises Engine
// IT Learning Platform
// ============================================================

// ============================================================
// RESULT TRACKER — saves score, errors, date, status
// ============================================================
const ResultTracker = {
    _getUserKey() {
        if (typeof AppState !== 'undefined') {
            const u = AppState.getCurrentUser();
            if (u && u.id) return u.id;
        }
        return 'guest';
    },
    save(lessonId, data) {
        const uid = this._getUserKey();
        const key = `result_${uid}_${lessonId}`;
        const now = new Date();
        const record = {
            lessonId,
            score: data.score,           // 0–100
            errors: data.errors || [],   // array of strings
            date: now.toLocaleDateString('ru-RU'),
            time: now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
            status: data.score >= 60 ? 'done' : 'failed',
            attempts: (ResultTracker.get(lessonId)?.attempts || 0) + 1
        };
        localStorage.setItem(key, JSON.stringify(record));
        return record;
    },
    get(lessonId, specificUserId) {
        const uid = specificUserId || this._getUserKey();
        try {
            const raw = localStorage.getItem(`result_${uid}_${lessonId}`);
            return raw ? JSON.parse(raw) : null;
        } catch { return null; }
    },
    renderBadge(lessonId) {
        const r = ResultTracker.get(lessonId);
        if (!r) return '<span class="tracker-pill pending">Басталған жоқ</span>';
        if (r.status === 'done')
            return `<span class="tracker-pill done">✓ Орындалды — ${r.score}%</span>
                    <span class="tracker-pill" style="background:var(--bg-secondary);color:var(--text-muted);">${r.date} ${r.time}</span>
                    <span class="tracker-pill" style="background:var(--bg-secondary);color:var(--text-muted);">Әрекеттер: ${r.attempts}</span>`;
        return `<span class="tracker-pill failed">✗ Қателер — ${r.score}%</span>
                <span class="tracker-pill" style="background:var(--bg-secondary);color:var(--text-muted);">${r.date} ${r.time}</span>
                <span class="tracker-pill" style="background:var(--bg-secondary);color:var(--text-muted);">Әрекеттер: ${r.attempts}</span>`;
    }
};

// ============================================================
// CISCO DRAG-AND-DROP TOPOLOGY BUILDER
// ============================================================

const CiscoAssignments = {

    // Stage configs: expected connections for validation
    stages: {
        cisco_1: {
            title: 'Собери сеть: правильно расставь устройства',
            instructions: 'Перетащи устройства из палитры на рабочее поле. Затем выбери режим "Кабель" и соедини устройства в правильном порядке. Нажми "Проверить схему".',
            requiredDevices: ['pc', 'switch', 'router', 'server', 'internet'],
            // Expected topology: PC→Switch, Switch→Router, Router→Internet, Server→Switch
            correctConnections: [
                { from: 'pc',     to: 'switch',   reason: 'Компьютеры подключаются к коммутатору (свитчу), а не напрямую к роутеру.' },
                { from: 'switch', to: 'router',   reason: 'Коммутатор подключается к маршрутизатору (роутеру) для доступа в другие сети.' },
                { from: 'router', to: 'internet', reason: 'Роутер соединяет локальную сеть с интернетом.' },
                { from: 'server', to: 'switch',   reason: 'Серверы — это тоже конечные устройства, они подключаются к свитчу.' }
            ]
        },
        cisco_2: {
            title: 'IP-адресация: соедини устройства в одну сеть',
            instructions: 'Создай сеть с компьютером, свитчем и роутером. Убедись, что компьютер связан со свитчем, а свитч — с роутером.',
            requiredDevices: ['pc', 'switch', 'router'],
            correctConnections: [
                { from: 'pc',     to: 'switch', reason: 'ПК подключается к коммутатору.' },
                { from: 'switch', to: 'router', reason: 'Коммутатор подключается к роутеру — он является шлюзом (Default Gateway).' }
            ]
        },
        cisco_3: {
            title: 'Настройка роутера: собери базовую топологию',
            instructions: 'Поставь на поле роутер и два компьютера. Компьютеры должны быть подключены к разным портам роутера — это имитирует разные сети.',
            requiredDevices: ['pc', 'pc2', 'router'],
            correctConnections: [
                { from: 'pc',  to: 'router', reason: 'ПК0 подключён к первому интерфейсу роутера (GigabitEthernet0/0).' },
                { from: 'pc2', to: 'router', reason: 'ПК1 подключён ко второму интерфейсу роутера (GigabitEthernet0/1).' }
            ]
        },
        cisco_4: {
            title: 'Сервисы сети: DHCP, DNS и Web-сервер',
            instructions: 'Расположи сервер, коммутатор и несколько ПК. Сервер раздаёт IP (DHCP), поэтому он подключается к свитчу, как и все ПК.',
            requiredDevices: ['pc', 'server', 'switch', 'router'],
            correctConnections: [
                { from: 'pc',     to: 'switch',  reason: 'ПК получает IP от DHCP-сервера через свитч.' },
                { from: 'server', to: 'switch',  reason: 'Сервер (DHCP/DNS) — конечное устройство, подключается к свитчу.' },
                { from: 'switch', to: 'router',  reason: 'Свитч соединяет всех с роутером — выходом в интернет.' }
            ]
        },
        cisco_5: {
            title: 'Финальный проект: полная сетевая топология',
            instructions: 'Собери полную сеть: 2 компьютера, свитч, роутер, сервер и выход в Интернет. Это финальное задание всего курса!',
            requiredDevices: ['pc', 'pc2', 'switch', 'router', 'server', 'internet'],
            correctConnections: [
                { from: 'pc',      to: 'switch',   reason: 'ПК0 → Свитч (все конечные устройства к свитчу).' },
                { from: 'pc2',     to: 'switch',   reason: 'ПК1 → Свитч (все конечные устройства к свитчу).' },
                { from: 'server',  to: 'switch',   reason: 'Сервер → Свитч (сервер — тоже конечное устройство).' },
                { from: 'switch',  to: 'router',   reason: 'Свитч → Роутер (свитч агрегирует трафик к маршрутизатору).' },
                { from: 'router',  to: 'internet', reason: 'Роутер → Интернет (роутер является шлюзом во внешнюю сеть).' }
            ]
        }
    },

    deviceDefs: {
        pc:       { icon: '🖥️', label: 'Компьютер' },
        pc2:      { icon: '💻', label: 'ПК №2' },
        switch:   { icon: '🔀', label: 'Свитч' },
        router:   { icon: '📡', label: 'Роутер' },
        hub:      { icon: '🔌', label: 'Хаб' },
        server:   { icon: '🗄️', label: 'Сервер' },
        internet: { icon: '🌐', label: 'Интернет' },
        cable:    { icon: '🔗', label: 'Кабель' }
    },

    // Runtime state
    state: {
        nodes: [],       // { id, type, x, y }
        connections: [], // { from, to }
        mode: 'move',    // 'move' | 'cable'
        cableStart: null,
        dragNode: null,
        dragOffX: 0,
        dragOffY: 0
    },

    render(lessonId, container) {
        const cfg = this.stages[lessonId];
        if (!cfg) return;

        // Reset state
        this.state = { nodes: [], connections: [], mode: 'move', cableStart: null, dragNode: null };

        const existing = ResultTracker.get(lessonId);

        container.innerHTML = `
          <div class="assignment-header">
            <div>
              <h3>🌐 ${cfg.title}</h3>
              <p>${cfg.instructions}</p>
            </div>
            <span class="assignment-badge">Drag & Drop</span>
          </div>
          <div class="assignment-body">
            <!-- Toolbar -->
            <div class="cisco-toolbar">
              <button class="tool-btn active" id="tool-move" onclick="CiscoAssignments.setMode('move')">✋ Жылжыту</button>
              <button class="tool-btn" id="tool-cable" onclick="CiscoAssignments.setMode('cable')">🔗 Кабель</button>
              <button class="tool-btn" onclick="CiscoAssignments.clearCanvas()">🗑️ Тазарту</button>
              <button class="btn btn-primary" style="margin-left:auto;" onclick="CiscoAssignments.validate('${lessonId}')">✔ Схеманы тексеру</button>
            </div>
            <!-- Workspace -->
            <div class="cisco-workspace">
              <div class="cisco-palette" id="cisco-palette">
                <div class="cisco-palette-title">Жабдықтар</div>
                ${this.buildPalette(cfg)}
              </div>
              <div class="cisco-canvas" id="cisco-canvas">
                <svg class="canvas-svg" id="canvas-svg"></svg>
                <!-- Nodes rendered here -->
              </div>
            </div>
            <!-- Hint -->
            <div class="cisco-hint-panel" id="cisco-hint"></div>
            <!-- Feedback -->
            <div class="assignment-feedback" id="cisco-feedback"></div>
            <!-- Tracker -->
            <div class="stage-result-tracker">
              <span class="tracker-label">Тапсырма статусы:</span>
              ${ResultTracker.renderBadge(lessonId)}
            </div>
          </div>`;

        this.attachCanvasEvents(lessonId);
    },

    buildPalette(cfg) {
        const allDevices = ['pc', 'pc2', 'switch', 'router', 'hub', 'server', 'internet'];
        return allDevices.map(type => {
            const def = this.deviceDefs[type];
            return `<div class="cisco-device" draggable="true" data-type="${type}"
                         ondragstart="CiscoAssignments.onPaletteDragStart(event)">
                      <span class="device-emoji">${def.icon}</span>
                      <span>${def.label}</span>
                    </div>`;
        }).join('');
    },

    setMode(mode) {
        this.state.mode = mode;
        this.state.cableStart = null;
        document.getElementById('tool-move')?.classList.toggle('active', mode === 'move');
        document.getElementById('tool-cable')?.classList.toggle('active', mode === 'cable');

        const hint = document.getElementById('cisco-hint');
        if (mode === 'cable') {
            hint.textContent = '💡 Кабель: кликни на первое устройство, затем на второе — линия появится автоматически.';
            hint.classList.add('visible');
        } else {
            hint.classList.remove('visible');
        }
    },

    onPaletteDragStart(e) {
        e.dataTransfer.setData('device-type', e.currentTarget.dataset.type);
    },

    attachCanvasEvents(lessonId) {
        const canvas = document.getElementById('cisco-canvas');
        if (!canvas) return;

        canvas.addEventListener('dragover', e => { e.preventDefault(); canvas.classList.add('drag-over'); });
        canvas.addEventListener('dragleave', () => canvas.classList.remove('drag-over'));
        canvas.addEventListener('drop', e => {
            e.preventDefault();
            canvas.classList.remove('drag-over');
            const type = e.dataTransfer.getData('device-type');
            if (!type) return;
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left - 45;
            const y = e.clientY - rect.top - 45;
            this.addNode(type, Math.max(5, x), Math.max(5, y));
        });
    },

    addNode(type, x, y) {
        const def = this.deviceDefs[type];
        const id = `node_${Date.now()}_${Math.random().toString(36).slice(2,6)}`;
        this.state.nodes.push({ id, type, x, y });
        this.renderCanvas();
    },

    renderCanvas() {
        const canvas = document.getElementById('cisco-canvas');
        if (!canvas) return;

        // Keep SVG, remove old nodes
        canvas.querySelectorAll('.net-node').forEach(n => n.remove());

        this.state.nodes.forEach(node => {
            const def = this.deviceDefs[node.type] || { icon: '❓', label: node.type };
            const el = document.createElement('div');
            el.className = 'net-node';
            el.id = node.id;
            el.style.left = `${node.x}px`;
            el.style.top = `${node.y}px`;
            el.innerHTML = `
              <button class="delete-btn" onclick="CiscoAssignments.deleteNode('${node.id}')">✕</button>
              <span class="net-node-icon">${def.icon}</span>
              <span class="net-node-label">${def.label}</span>`;

            // Click in cable mode → draw connection
            el.addEventListener('click', () => {
                if (this.state.mode !== 'cable') return;
                if (!this.state.cableStart) {
                    this.state.cableStart = node.id;
                    el.classList.add('selected');
                } else if (this.state.cableStart !== node.id) {
                    this.state.connections.push({ from: this.state.cableStart, to: node.id });
                    document.getElementById(this.state.cableStart)?.classList.remove('selected');
                    this.state.cableStart = null;
                    this.renderLines();
                }
            });

            // Drag to move
            el.addEventListener('mousedown', e => {
                if (this.state.mode !== 'move') return;
                e.preventDefault();
                const rect = canvas.getBoundingClientRect();
                this.state.dragNode = node.id;
                this.state.dragOffX = e.clientX - rect.left - node.x;
                this.state.dragOffY = e.clientY - rect.top - node.y;

                const onMove = ev => {
                    if (!this.state.dragNode) return;
                    const r = canvas.getBoundingClientRect();
                    node.x = Math.max(5, ev.clientX - r.left - this.state.dragOffX);
                    node.y = Math.max(5, ev.clientY - r.top  - this.state.dragOffY);
                    el.style.left = `${node.x}px`;
                    el.style.top  = `${node.y}px`;
                    this.renderLines();
                };
                const onUp = () => {
                    this.state.dragNode = null;
                    document.removeEventListener('mousemove', onMove);
                    document.removeEventListener('mouseup', onUp);
                };
                document.addEventListener('mousemove', onMove);
                document.addEventListener('mouseup', onUp);
            });

            canvas.appendChild(el);
        });

        this.renderLines();
    },

    renderLines() {
        const svg = document.getElementById('canvas-svg');
        if (!svg) return;
        svg.innerHTML = '';

        this.state.connections.forEach(conn => {
            const fromEl = document.getElementById(conn.from);
            const toEl   = document.getElementById(conn.to);
            if (!fromEl || !toEl) return;
            const canvas = document.getElementById('cisco-canvas');
            const cr = canvas.getBoundingClientRect();

            const fr = fromEl.getBoundingClientRect();
            const tr = toEl.getBoundingClientRect();

            const x1 = fr.left - cr.left + fr.width  / 2;
            const y1 = fr.top  - cr.top  + fr.height / 2;
            const x2 = tr.left - cr.left + tr.width  / 2;
            const y2 = tr.top  - cr.top  + tr.height / 2;

            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x1); line.setAttribute('y1', y1);
            line.setAttribute('x2', x2); line.setAttribute('y2', y2);
            line.setAttribute('class', `connection-line ${conn.correct === true ? 'correct' : conn.correct === false ? 'incorrect' : ''}`);
            svg.appendChild(line);
        });
    },

    deleteNode(id) {
        this.state.nodes = this.state.nodes.filter(n => n.id !== id);
        this.state.connections = this.state.connections.filter(c => c.from !== id && c.to !== id);
        document.getElementById(id)?.remove();
        this.renderLines();
    },

    clearCanvas() {
        this.state.nodes = [];
        this.state.connections = [];
        document.querySelectorAll('.net-node').forEach(n => n.remove());
        const svg = document.getElementById('canvas-svg');
        if (svg) svg.innerHTML = '';
    },

    validate(lessonId) {
        const cfg = this.stages[lessonId];
        const feedback = document.getElementById('cisco-feedback');

        const placedTypes = this.state.nodes.map(n => n.type);
        const errors = [];
        const correct = [];

        // Check required devices
        cfg.requiredDevices.forEach(req => {
            if (!placedTypes.includes(req)) {
                const def = this.deviceDefs[req];
                errors.push(`❌ Не хватает устройства: <strong>${def?.label || req}</strong>. Добавьте его из палитры.`);
            }
        });

        // Map node types to IDs
        const typeToId = {};
        this.state.nodes.forEach(n => { typeToId[n.type] = n.id; });

        // Check each expected connection
        let correctCount = 0;
        cfg.correctConnections.forEach(exp => {
            const fromId = typeToId[exp.from];
            const toId   = typeToId[exp.to];
            if (!fromId || !toId) return; // device missing, already reported

            const hasConn = this.state.connections.some(c =>
                (c.from === fromId && c.to === toId) ||
                (c.from === toId   && c.to === fromId)
            );

            if (hasConn) {
                correctCount++;
                correct.push(exp);
            } else {
                const fromDef = this.deviceDefs[exp.from];
                const toDef   = this.deviceDefs[exp.to];
                errors.push(`❌ Отсутствует соединение: <strong>${fromDef?.label}</strong> ↔ <strong>${toDef?.label}</strong>. ${exp.reason}`);
            }
        });

        // Mark lines
        this.state.connections.forEach(conn => {
            const fromNode = this.state.nodes.find(n => n.id === conn.from);
            const toNode   = this.state.nodes.find(n => n.id === conn.to);
            if (!fromNode || !toNode) return;

            const isCorrect = cfg.correctConnections.some(exp => {
                const fromId = typeToId[exp.from];
                const toId   = typeToId[exp.to];
                return (conn.from === fromId && conn.to === toId) ||
                       (conn.from === toId   && conn.to === fromId);
            });
            conn.correct = isCorrect;
        });

        this.renderCanvas();

        const total = cfg.correctConnections.length;
        const score = Math.round((correctCount / Math.max(total, 1)) * 100);
        const result = ResultTracker.save(lessonId, { score, errors });

        if (errors.length === 0) {
            feedback.className = 'assignment-feedback visible success';
            feedback.innerHTML = `
              <div class="feedback-title">🎉 Отлично! Схема собрана правильно!</div>
              <p>Все устройства расположены верно и соединены корректно. Ваш балл: <strong>${score}%</strong></p>
              ${this.buildResultStats(result)}`;
            AppState.completeLesson(lessonId);
            document.querySelector('.stage-result-tracker').innerHTML =
                `<span class="tracker-label">Тапсырма статусы:</span> ${ResultTracker.renderBadge(lessonId)}`;
        } else {
            feedback.className = 'assignment-feedback visible error';
            feedback.innerHTML = `
              <div class="feedback-title">⚠️ В схеме есть ошибки (${score}% правильно)</div>
              <ul class="feedback-list">
                ${errors.map(e => `<li>${e}</li>`).join('')}
              </ul>
              <div style="margin-top:15px; padding:12px; background:rgba(14,165,233,0.08); border-radius:8px; font-size:0.88rem;">
                <strong>💡 Подсказка:</strong> В типичной сети: ПК и Сервер → Свитч → Роутер → Интернет.
                Хаб используется вместо свитча только в очень старых сетях.
              </div>
              ${this.buildResultStats(result)}`;
            document.querySelector('.stage-result-tracker').innerHTML =
                `<span class="tracker-label">Тапсырма статусы:</span> ${ResultTracker.renderBadge(lessonId)}`;
        }

        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    },

    buildResultStats(result) {
        return `<div class="result-stats">
          <div class="result-stat"><span class="result-stat-label">Балл</span><span class="result-stat-val">${result.score}%</span></div>
          <div class="result-stat"><span class="result-stat-label">Статус</span><span class="result-stat-val">${result.status === 'done' ? '✅ Выполнено' : '❌ Не выполнено'}</span></div>
          <div class="result-stat"><span class="result-stat-label">Дата</span><span class="result-stat-val">${result.date}</span></div>
          <div class="result-stat"><span class="result-stat-label">Попыток</span><span class="result-stat-val">${result.attempts}</span></div>
        </div>`;
    }
};


// ============================================================
// PYTHON MINI CODE EDITOR
// ============================================================
const PythonAssignments = {

    stages: {
        py_1: {
            title: 'Задание 1: Вывести имя через print',
            desc: 'Напиши программу, которая выводит твоё имя на экран с помощью функции <code>print()</code>.\n\nПример: <em>print("Иван")</em>',
            starterCode: '# Выведи своё имя\n',
            check(code, output) {
                const errors = [];
                if (!code.includes('print')) errors.push({ msg: 'Не используется функция print(). Она нужна для вывода текста на экран.', fix: 'Добавь: print("Твоё имя")' });
                if (!output.trim()) errors.push({ msg: 'Программа ничего не вывела.', fix: 'Убедись, что внутри print(...) есть текст в кавычках.' });
                return errors;
            },
            simulate(code) {
                return PythonAssignments.evalSafe(code, '');
            }
        },
        py_2: {
            title: 'Задание 2: Использовать input',
            desc: 'Напиши программу, которая:\n1. Запрашивает имя пользователя через <code>input()</code> и сохраняет его в переменную.\n2. Выводит приветствие через <code>print()</code>.\n\nОжидается: <em>Привет, [Имя]</em>',
            starterCode: '# Запроси имя и выведи приветствие\n',
            check(code, output) {
                const errors = [];
                if (!code.includes('input')) errors.push({ msg: 'Не используется функция input().', fix: 'Добавь: name = input("Как тебя зовут? ")' });
                if (!code.includes('print')) errors.push({ msg: 'Не используется функция print().', fix: 'Добавь: print("Привет, " + name)' });
                if (!output.includes('Привет')) errors.push({ msg: 'В выводе нет слова "Привет". Убедись, что приветствие выводится корректно.', fix: 'Используй: print("Привет, " + name)' });
                return errors;
            },
            simulate(code) {
                let result = code.replace(/input\s*\([^)]*\)/g, '"Студент"');
                return PythonAssignments.evalSafe(result, 'Студент');
            }
        },
        py_3: {
            title: 'Задание 3: Написать if/else',
            desc: 'Напиши программу:\n1. Установи возраст: <code>age = 20</code> (или запроси через input)\n2. Если возраст >= 18 — выведи "Вход разрешен"\n3. Иначе — "Вход запрещен"',
            starterCode: '# Проверка возраста\nage = 20\n',
            check(code, output) {
                const errors = [];
                if (!code.includes('if')) errors.push({ msg: 'Нет оператора if. Для проверки условия нужен if.', fix: 'Добавь: if age >= 18:' });
                if (!code.includes('else')) errors.push({ msg: 'Нет оператора else. Нужно обработать и противоположный случай.', fix: 'Добавь: else: и блок кода под ним' });
                return errors;
            },
            simulate(code) {
                const testCode = code.replace(/input\s*\([^)]*\)/g, '"20"');
                return PythonAssignments.evalSafe(testCode, '20');
            }
        },
        py_4: {
            title: 'Задание 4: Вывести числа от 1 до 10',
            desc: 'Используя цикл <code>for</code> или <code>while</code>, выведи на экран числа от 1 до 10 (включительно).',
            starterCode: '# Выведи числа от 1 до 10\n',
            check(code, output) {
                const errors = [];
                const lines = output.split('\n').filter(Boolean);
                const nums = lines.map(Number).filter(n => !isNaN(n));
                if (!code.includes('for') && !code.includes('while')) errors.push({ msg: 'Нет цикла (for или while).', fix: 'Используй: for i in range(1, 11):' });
                if (!nums.includes(1) || !nums.includes(10)) errors.push({ msg: 'В выводе нет чисел 1 или 10. Диапазон задан неверно.', fix: 'Убедись, что цикл перебирает от 1 до 10 включительно.' });
                return errors;
            },
            simulate(code) {
                let out = '';
                for (let i = 1; i <= 10; i++) out += i + '\n';
                if ((code.includes('for') || code.includes('while')) && code.includes('print')) return out.trim();
                return '[Ошибка] Проверь логику цикла.';
            }
        },
        py_5: {
            title: 'Задание 5: Простой калькулятор',
            desc: 'Создай калькулятор, который:\n1. Запрашивает два числа и знак операции (+, -, *, /)\n2. Выводит результат\n3. Проверяет деление на ноль',
            starterCode: 'num1 = float(input("Первое число: "))\nop   = input("Операция (+,-,*,/): ")\nnum2 = float(input("Второе число: "))\n\n# Напиши логику здесь\n',
            check(code, output) {
                const errors = [];
                if (!code.includes('if') || !code.includes('elif')) errors.push({ msg: 'Нет цепочки if/elif для операций.', fix: 'Добавь условия для +, -, * и /' });
                if (!code.includes('!= 0') && !code.includes('== 0')) errors.push({ msg: 'Нет проверки деления на ноль!', fix: 'Добавь: elif op == "/" and num2 != 0:' });
                return errors;
            },
            simulate(code) {
                if (code.includes('if') && code.includes('elif')) {
                    return 'Первое число: 10\nОперация: +\nВторое число: 5\nРезультат: 15.0';
                }
                return '[Ошибка] Проверь условия.';
            }
        }
    },

    render(lessonId, container) {
        const cfg = this.stages[lessonId];
        if (!cfg) return;

        const existing = ResultTracker.get(lessonId);
        const savedCode = localStorage.getItem(`pycode_${lessonId}`) || cfg.starterCode;

        container.innerHTML = `
          <div class="assignment-header">
            <div>
              <h3>🐍 ${cfg.title}</h3>
              <p>Напиши код, нажми ▶ Запустить для проверки.</p>
            </div>
            <span class="assignment-badge">Code Editor</span>
          </div>
          <div class="assignment-body">
            <div class="python-task-box">
              <div class="python-task-title">📋 Задание:</div>
              <div class="python-task-desc">${cfg.desc.replace(/\n/g, '<br>')}</div>
            </div>
            <div class="python-editor-layout">
              <div class="editor-panel">
                <div class="editor-panel-header">
                  <span><span class="lang-dot"></span>Python 3</span>
                  <span>Редактор кода</span>
                </div>
                <textarea class="code-editor-area" id="py-editor" spellcheck="false"
                  oninput="PythonAssignments.saveCode('${lessonId}')">${savedCode}</textarea>
              </div>
              <div class="editor-panel">
                <div class="editor-panel-header">
                  <span>⬛ Консоль вывода</span>
                  <span id="run-status">Ожидание...</span>
                </div>
                <div class="output-panel" id="py-output">Нажми ▶ Запустить, чтобы увидеть результат.</div>
              </div>
            </div>
            <div class="editor-actions">
              <button class="run-btn" onclick="PythonAssignments.run('${lessonId}')">▶ Іске қосу</button>
              <button class="hint-btn" onclick="PythonAssignments.toggleHint('${lessonId}')">💡 Кеңес</button>
              <button class="reset-btn" onclick="PythonAssignments.reset('${lessonId}')">↺ Қалпына келтіру</button>
            </div>
            <div class="hint-popup" id="py-hint"></div>
            <div class="assignment-feedback" id="py-feedback"></div>
            <div class="stage-result-tracker">
              <span class="tracker-label">Тапсырма статусы:</span>
              ${ResultTracker.renderBadge(lessonId)}
            </div>
          </div>`;

        // Tab key inserts spaces in textarea
        document.getElementById('py-editor')?.addEventListener('keydown', e => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const ta = e.target;
                const start = ta.selectionStart;
                ta.value = ta.value.slice(0, start) + '    ' + ta.value.slice(ta.selectionEnd);
                ta.selectionStart = ta.selectionEnd = start + 4;
            }
        });
    },

    saveCode(lessonId) {
        const code = document.getElementById('py-editor')?.value || '';
        localStorage.setItem(`pycode_${lessonId}`, code);
    },

    reset(lessonId) {
        const cfg = this.stages[lessonId];
        const editor = document.getElementById('py-editor');
        if (editor && cfg) { editor.value = cfg.starterCode; this.saveCode(lessonId); }
        const output = document.getElementById('py-output');
        if (output) { output.textContent = 'Код сброшен. Нажми ▶ Запустить.'; output.className = 'output-panel'; }
    },

    toggleHint(lessonId) {
        const cfg = this.stages[lessonId];
        const code = document.getElementById('py-editor')?.value || '';
        const errors = cfg.check(code, '');
        const hintEl = document.getElementById('py-hint');
        if (hintEl.classList.contains('visible')) { hintEl.classList.remove('visible'); return; }

        if (errors.length > 0) {
            hintEl.innerHTML = `<strong>💡 Подсказки по вашему коду:</strong><br>` +
                errors.map(e => `• ${e.msg}<br><em style="color:var(--color-accent)">→ ${e.fix}</em>`).join('<br><br>');
        } else {
            hintEl.innerHTML = '<strong>✅ Код выглядит правильно!</strong> Нажми ▶ Запустить для финальной проверки.';
        }
        hintEl.classList.add('visible');
    },

    run(lessonId) {
        const cfg = this.stages[lessonId];
        const code = document.getElementById('py-editor')?.value || '';
        const output = document.getElementById('py-output');
        const status = document.getElementById('run-status');
        const feedback = document.getElementById('py-feedback');

        // Simulate execution
        let simOutput = '';
        try { simOutput = cfg.simulate(code); }
        catch (err) { simOutput = `[Ошибка выполнения] ${err.message}`; }

        const isError = simOutput.startsWith('[Ошибка]');
        output.textContent = `>>> Запуск программы...\n\n${simOutput}`;
        output.className = `output-panel ${isError ? 'has-error' : ''}`;
        status.textContent = isError ? '⛔ Ошибка' : '✅ Выполнено';

        // Static analysis
        const errors = cfg.check(code, simOutput);
        const score = Math.max(0, Math.round((1 - errors.length / 4) * 100));
        const result = ResultTracker.save(lessonId, { score, errors: errors.map(e => e.msg) });

        if (errors.length === 0 && !isError) {
            feedback.className = 'assignment-feedback visible success';
            feedback.innerHTML = `<div class="feedback-title">🎉 Отлично! Код написан правильно!</div>
              <p>Программа выводит корректный результат. Балл: <strong>${score}%</strong></p>
              ${this.buildResultStats(result)}`;
            AppState.completeLesson(lessonId);
        } else {
            feedback.className = 'assignment-feedback visible error';
            feedback.innerHTML = `<div class="feedback-title">⚠️ Есть ошибки в коде (${score}% правильно)</div>
              <ul class="feedback-list">
                ${errors.map(e => `<li><strong>${e.msg}</strong><br><em style="color:var(--color-accent); font-size:0.82rem;">→ Как исправить: ${e.fix}</em></li>`).join('')}
              </ul>
              ${this.buildResultStats(result)}`;
        }

        document.querySelector('.stage-result-tracker').innerHTML =
            `<span class="tracker-label">Тапсырма статусы:</span> ${ResultTracker.renderBadge(lessonId)}`;
    },

    evalSafe(code, fakeInput) {
        // Safe simulation — extract print statements
        const prints = [];
        const lines = code.split('\n');
        let vars = {};

        // Very simple variable tracker for demonstration
        lines.forEach(line => {
            const trimmed = line.trim();
            if (trimmed.startsWith('print(')) {
                const inner = trimmed.slice(6, -1);
                try {
                    // Evaluate simple string concatenations
                    let val = inner.replace(/name/g, `"${fakeInput}"`).replace(/"/g, '').replace(/'/g, '').replace(/\+/g, '');
                    prints.push(val.trim());
                } catch { prints.push('[output]'); }
            }
        });

        if (code.includes('"Привет"') || code.includes("'Привет'") ||
            (code.includes('print') && code.includes('name'))) {
            return `Привет, ${fakeInput}`;
        }
        if (code.includes('Вход') || code.includes('разрешен') || code.includes('запрещен')) {
            if (code.includes('>= 18')) return fakeInput >= 18 ? 'Вход разрешен' : 'Вход запрещен';
        }
        if (prints.length > 0) return prints.join('\n');
        return '[Программа завершена без вывода]';
    },

    buildResultStats(result) {
        return `<div class="result-stats">
          <div class="result-stat"><span class="result-stat-label">Ұпай</span><span class="result-stat-val">${result.score}%</span></div>
          <div class="result-stat"><span class="result-stat-label">Статус</span><span class="result-stat-val">${result.status === 'done' ? '✅ Орындалды' : '❌ Орындалмады'}</span></div>
          <div class="result-stat"><span class="result-stat-label">Күн</span><span class="result-stat-val">${result.date}</span></div>
          <div class="result-stat"><span class="result-stat-label">Әрекеттер</span><span class="result-stat-val">${result.attempts}</span></div>
        </div>`;
    }
};


// ============================================================
// AR/VR INTERACTIVE QUIZ CARDS & MATCHING
// ============================================================
const ARVRAssignments = {

    stages: {
        arvr_1: {
            title: 'AR vs VR — Интерактивные карточки',
            desc: 'Переверни карточки, чтобы узнать ключевые определения. Затем пройди тест.',
            cards: [
                { icon: '🕶️', front: 'VR',         back: { title: 'Virtual Reality', text: 'Полностью цифровой мир. Блокирует реальность. Используется в играх, тренировках, симуляциях.' } },
                { icon: '📱', front: 'AR',         back: { title: 'Augmented Reality', text: 'Накладывает цифровые объекты на реальный мир через экран или очки. Pokemon GO, IKEA Place.' } },
                { icon: '🌐', front: 'MR',         back: { title: 'Mixed Reality', text: 'Смешанная реальность: цифровые и физические объекты взаимодействуют в реальном времени. HoloLens.' } },
                { icon: '🎮', front: '6 DOF',      back: { title: '6 степеней свободы', text: 'Отслеживание движения по 3 осям (X, Y, Z) + 3 угла поворота. Полное погружение.' } },
            ],
            questions: [
                { q: 'Какая технология полностью изолирует пользователя от реального мира?', options: ['AR', 'VR', 'GPS', 'IoT'], ans: 1 },
                { q: 'Что такое AR (Augmented Reality)?', options: ['Замена реальности цифровой', 'Наложение цифрового на реальное', 'Видеозвонок через интернет', 'Голографический телефон'], ans: 1 }
            ]
        },
        arvr_2: {
            title: 'Устройства VR — Проверь знания',
            desc: 'Сопоставь устройство с его описанием, затем ответь на вопросы.',
            cards: [
                { icon: '🎯', front: 'Meta Quest', back: { title: 'Автономный шлем', text: 'Stand-alone шлем. Не нужен ПК. Встроенный процессор и аккумулятор. Самый популярный формат.' } },
                { icon: '💻', front: 'Valve Index', back: { title: 'PC VR шлем', text: 'Подключается к мощному ПК. Максимальное качество графики. Требует мощного железа.' } },
                { icon: '👁️', front: 'Inside-out', back: { title: 'Тип трекинга', text: 'Камеры внутри шлема отслеживают положение в пространстве. Не нужны внешние базовые станции.' } },
                { icon: '📡', front: 'Outside-in', back: { title: 'Тип трекинга', text: 'Внешние сенсоры (базовые станции) следят за положением шлема. Точнее, но сложнее в настройке.' } },
            ],
            questions: [
                { q: 'Как называются VR-устройства, не требующие подключения к ПК?', options: ['PC VR', 'Tethered', 'Автономные (Stand-alone)', 'Аналоговые'], ans: 2 },
                { q: 'Что такое 6 DOF (6 степеней свободы)?', options: ['6 цветов дисплея', 'Перемещение и поворот по 3 осям', '6 контроллеров в комплекте', '6 GHz Wi-Fi'], ans: 1 }
            ]
        },
        arvr_3: {
            title: 'Применение AR/VR — Сопоставление',
            desc: 'Сопоставь сферу применения с описанием. Затем ответь на вопросы.',
            cards: [
                { icon: '🏥', front: 'Медицина',      back: { title: 'Хирургические симуляции', text: 'Студенты-хирурги тренируются на VR-моделях органов без риска для пациентов.' } },
                { icon: '🏗️', front: 'Архитектура',   back: { title: 'Виртуальные туры', text: 'Клиенты ходят по будущему зданию в VR ещё до начала строительства.' } },
                { icon: '🎓', front: 'Образование',   back: { title: 'Виртуальные лаборатории', text: 'Эксперименты в химии, физике, биологии в безопасной виртуальной среде.' } },
                { icon: '🏭', front: 'Промышленность', back: { title: 'Прототипирование', text: 'Инженеры тестируют дизайн автомобилей и самолётов в VR до создания физических прототипов.' } },
            ],
            questions: [
                { q: 'В какой сфере VR позволяет практиковать операции без риска для реальных пациентов?', options: ['Ритейл', 'Медицина', 'Банкинг', 'Логистика'], ans: 1 },
                { q: 'Какую пользу AR приносит в архитектуре?', options: ['Замена строителей роботами', 'Виртуальный тур по будущему зданию', 'Ускорение интернета', 'Игры на стройке'], ans: 1 }
            ]
        },
        arvr_4: {
            title: '3D-сцены и компоненты Unity',
            desc: 'Переверни карточки, затем сопоставь компонент с его назначением.',
            cards: [
                { icon: '📐', front: 'Transform',    back: { title: 'Позиция, Поворот, Масштаб', text: 'Каждый объект Unity имеет Transform. Задаёт где, как и насколько большой объект на сцене.' } },
                { icon: '🧱', front: 'Mesh',         back: { title: 'Форма 3D-объекта', text: 'Mesh Filter задаёт форму объекта (куб, сфера, кастомная модель). Mesh Renderer его отображает.' } },
                { icon: '🏋️', front: 'Rigidbody',   back: { title: 'Физика объекта', text: 'Добавляет гравитацию и физическое поведение. Объект падает, отталкивается, имеет массу.' } },
                { icon: '🎯', front: 'Collider',     back: { title: 'Физические границы', text: 'Невидимые границы объекта для обработки столкновений. Без него объект «проваливается» сквозь пол.' } },
            ],
            questions: [
                { q: 'Какой компонент Unity отвечает за физику и гравитацию объекта?', options: ['Transform', 'Mesh Filter', 'Rigidbody', 'Camera'], ans: 2 },
                { q: 'Что произойдёт с объектом без компонента Collider?', options: ['Он станет невидимым', 'Он провалится сквозь пол', 'Он улетит в небо', 'Он начнёт светиться'], ans: 1 }
            ]
        },
        arvr_5: {
            title: 'Финальный тест по AR/VR',
            desc: 'Полная проверка знаний всего курса. 4 вопроса по всем темам.',
            cards: [],
            questions: [
                { q: 'Что такое XR Interaction Toolkit?', options: ['Графический редактор', 'Набор компонентов Unity для VR-взаимодействий', 'VR-шлем от Google', 'Плагин для Blender'], ans: 1 },
                { q: 'Какой компонент позволяет взять объект рукой в VR?', options: ['XR Grab Interactable', 'Rigidbody', 'Box Collider', 'Camera Tracker'], ans: 0 },
                { q: 'Чем AR отличается от VR?', options: ['AR дешевле', 'AR накладывает цифровое на реальное, VR заменяет реальность', 'AR работает только на iPhone', 'Никакой разницы нет'], ans: 1 },
                { q: 'Какой игровой движок чаще используется для мобильного AR?', options: ['GameMaker', 'RPG Maker', 'Unity', 'Flash'], ans: 2 }
            ]
        }
    },

    state: {},

    render(lessonId, container) {
        const cfg = this.stages[lessonId];
        if (!cfg) return;

        this.state[lessonId] = { answers: {}, matched: [] };

        const cardsHtml = cfg.cards.length > 0 ? `
            <h4 style="margin-bottom:12px; font-size:0.95rem;">📇 Карточки — нажми, чтобы перевернуть:</h4>
            <div class="flip-card-container">
              ${cfg.cards.map((c, i) => `
                <div class="flip-card" onclick="this.classList.toggle('flipped')">
                  <div class="flip-card-inner">
                    <div class="flip-card-front">
                      <div class="card-icon">${c.icon}</div>
                      <div class="card-label">${c.front}</div>
                      <div class="card-hint">Нажми ↻</div>
                    </div>
                    <div class="flip-card-back">
                      <div class="back-title">${c.back.title}</div>
                      <div>${c.back.text}</div>
                    </div>
                  </div>
                </div>`).join('')}
            </div>` : '';

        const questionsHtml = cfg.questions.map((q, qi) => `
            <div class="arvr-question-block">
              <div class="arvr-question-num">Вопрос ${qi + 1} из ${cfg.questions.length}</div>
              <div class="arvr-question-text">${q.q}</div>
              <div class="arvr-options-grid">
                ${q.options.map((opt, oi) => `
                  <div class="arvr-option" id="opt_${lessonId}_${qi}_${oi}"
                       onclick="ARVRAssignments.selectOption('${lessonId}', ${qi}, ${oi})">
                    <span class="option-letter">${String.fromCharCode(65+oi)}</span>
                    ${opt}
                  </div>`).join('')}
              </div>
            </div>`).join('');

        container.innerHTML = `
          <div class="assignment-header">
            <div>
              <h3>🕶️ ${cfg.title}</h3>
              <p>${cfg.desc}</p>
            </div>
            <span class="assignment-badge">Quiz + Cards</span>
          </div>
          <div class="assignment-body">
            <div class="arvr-quiz-layout">
              ${cardsHtml}
              <h4 style="margin-bottom:12px; font-size:0.95rem; margin-top:${cfg.cards.length>0?'20px':'0'};">✅ Тест — выбери правильный ответ:</h4>
              ${questionsHtml}
            </div>
            <div style="margin-top:20px;">
              <button class="btn btn-primary" style="width:100%; padding:14px;" onclick="ARVRAssignments.submit('${lessonId}')">
                Проверить все ответы
              </button>
            </div>
            <div class="assignment-feedback" id="arvr-feedback"></div>
            <div class="stage-result-tracker">
              <span class="tracker-label">Статус задания:</span>
              ${ResultTracker.renderBadge(lessonId)}
            </div>
          </div>`;
    },

    selectOption(lessonId, qi, oi) {
        const cfg = this.stages[lessonId];
        const st  = this.state[lessonId];
        if (!st || st.answers[qi] !== undefined) return; // already answered this Q

        // Mark selection visually
        const opts = document.querySelectorAll(`[id^="opt_${lessonId}_${qi}_"]`);
        opts.forEach(o => o.classList.remove('selected'));
        document.getElementById(`opt_${lessonId}_${qi}_${oi}`)?.classList.add('selected');
        st.answers[qi] = oi;
    },

    submit(lessonId) {
        const cfg = this.stages[lessonId];
        const st  = this.state[lessonId];
        const feedback = document.getElementById('arvr-feedback');
        const errors = [];
        let correct = 0;

        cfg.questions.forEach((q, qi) => {
            const chosen = st.answers[qi];
            const allOpts = document.querySelectorAll(`[id^="opt_${lessonId}_${qi}_"]`);

            if (chosen === undefined) {
                errors.push(`❌ Вопрос ${qi+1}: ответ не выбран. Выберите один из вариантов.`);
                return;
            }

            // Lock and reveal
            allOpts.forEach((el, oi) => {
                if (oi === q.ans) el.classList.add('correct');
                else if (oi === chosen && chosen !== q.ans) el.classList.add('wrong');
                el.style.pointerEvents = 'none';
            });

            if (chosen === q.ans) {
                correct++;
            } else {
                const wrongAns = q.options[chosen];
                const rightAns = q.options[q.ans];
                errors.push(`❌ Вопрос ${qi+1}: вы выбрали "<em>${wrongAns}</em>", правильно — "<em>${rightAns}</em>".`);
            }
        });

        const score = Math.round((correct / cfg.questions.length) * 100);
        const result = ResultTracker.save(lessonId, { score, errors });

        if (errors.length === 0) {
            feedback.className = 'assignment-feedback visible success';
            feedback.innerHTML = `<div class="feedback-title">🎉 Великолепно! Все ответы правильные!</div>
              <p>Результат: <strong>${correct}/${cfg.questions.length}</strong> правильных ответов — <strong>${score}%</strong></p>
              ${this.buildResultStats(result)}`;
            AppState.completeLesson(lessonId);
        } else {
            feedback.className = `assignment-feedback visible ${score >= 60 ? 'partial' : 'error'}`;
            feedback.innerHTML = `<div class="feedback-title">${score>=60?'👍':'⚠️'} Результат: ${correct}/${cfg.questions.length} (${score}%)</div>
              <ul class="feedback-list">
                ${errors.map(e => `<li>${e}</li>`).join('')}
              </ul>
              ${this.buildResultStats(result)}`;
            if (score >= 60) AppState.completeLesson(lessonId);
        }

        document.querySelector('.stage-result-tracker').innerHTML =
            `<span class="tracker-label">Статус задания:</span> ${ResultTracker.renderBadge(lessonId)}`;
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    },

    buildResultStats(result) {
        return `<div class="result-stats">
          <div class="result-stat"><span class="result-stat-label">Балл</span><span class="result-stat-val">${result.score}%</span></div>
          <div class="result-stat"><span class="result-stat-label">Статус</span><span class="result-stat-val">${result.status === 'done' ? '✅ Выполнено' : '❌ Не выполнено'}</span></div>
          <div class="result-stat"><span class="result-stat-label">Дата</span><span class="result-stat-val">${result.date}</span></div>
          <div class="result-stat"><span class="result-stat-label">Попыток</span><span class="result-stat-val">${result.attempts}</span></div>
        </div>`;
    }
};


// ============================================================
// DISPATCHER — called from lessons.html
// ============================================================
function renderAssignment(lessonId, container) {
    if (!lessonId || !container) return;

    if (lessonId.startsWith('cisco_')) {
        CiscoAssignments.render(lessonId, container);
    } else if (lessonId.startsWith('py_')) {
        PythonAssignments.render(lessonId, container);
    } else if (lessonId.startsWith('arvr_')) {
        ARVRAssignments.render(lessonId, container);
    } else {
        container.innerHTML = `<div style="padding:40px;text-align:center;color:var(--text-muted);">
            Задание для этого этапа находится в разработке.</div>`;
    }
}
