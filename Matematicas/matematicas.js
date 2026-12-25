(function () {
    const STORAGE_KEY = 'sokrateka_math_mistakes';

    let currentLang = 'es';
    let hideResults = false;
    let currentAnswer = null;
    let currentPrompt = '';
    let score = 0;
    let streak = 0;
    let total = 0;
    let mistakes = loadMistakes();

    const i18n = {
        es: {
            title: '🧮 Matemáticas',
            subtitle: 'Aprende las tablas y practica operaciones paso a paso.',
            tabTables: '✖️ Tablas de Multiplicar',
            tabOps: '🎯 Practicar Operaciones',
            lblTableSelect: 'Tabla del:',
            lblTableMax: 'Hasta el:',
            hideRes: '👁️ Ocultar resultados',
            showRes: '👀 Mostrar resultados',
            practiceThis: 'Practicar esta tabla',
            lblOpType: 'Operación:',
            lblDifficulty: 'Nivel:',
            lblFixedTable: 'Tabla fija:',
            allTables: 'Todas',
            ops: {
                mul: 'Multiplicación (×)',
                add: 'Suma (+)',
                sub: 'Resta (−)',
                div: 'División (÷)',
                mix: 'Mixto'
            },
            diffs: {
                easy: 'Fácil',
                medium: 'Medio',
                hard: 'Avanzado'
            },
            score: (n) => `✅ Aciertos: ${n}`,
            streak: (n) => `🔥 Racha: ${n}`,
            total: (n) => `📊 Total: ${n}`,
            correct: '🌟 ¡Correcto!',
            wrong: (ans) => `❌ Casi... la respuesta era ${ans}.`,
            next: 'Siguiente ➜',
            mistakesTitle: '📖 Para repasar:',
            clear: 'Limpiar'
        },
        en: {
            title: '🧮 Math',
            subtitle: 'Learn multiplication tables and practice operations step by step.',
            tabTables: '✖️ Times Tables',
            tabOps: '🎯 Practice Operations',
            lblTableSelect: 'Table of:',
            lblTableMax: 'Up to:',
            hideRes: '👁️ Hide answers',
            showRes: '👀 Show answers',
            practiceThis: 'Practice this table',
            lblOpType: 'Operation:',
            lblDifficulty: 'Level:',
            lblFixedTable: 'Fixed table:',
            allTables: 'All',
            ops: {
                mul: 'Multiplication (×)',
                add: 'Addition (+)',
                sub: 'Subtraction (−)',
                div: 'Division (÷)',
                mix: 'Mixed'
            },
            diffs: {
                easy: 'Easy',
                medium: 'Medium',
                hard: 'Hard'
            },
            score: (n) => `✅ Correct: ${n}`,
            streak: (n) => `🔥 Streak: ${n}`,
            total: (n) => `📊 Total: ${n}`,
            correct: '🌟 Correct!',
            wrong: (ans) => `❌ Almost... the answer was ${ans}.`,
            next: 'Next ➜',
            mistakesTitle: '📖 Review:',
            clear: 'Clear'
        }
    };

    function loadMistakes() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function saveMistakes() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mistakes.slice(-15)));
    }

    function populateTableSelects() {
        const tableSelect = document.getElementById('tableSelect');
        const fixedSelect = document.getElementById('fixedTableSelect');
        const prevTable = tableSelect.value || '2';
        const prevFixed = fixedSelect.value || 'all';

        tableSelect.innerHTML = '';
        fixedSelect.innerHTML = '';

        const allOpt = document.createElement('option');
        allOpt.value = 'all';
        allOpt.textContent = i18n[currentLang].allTables;
        fixedSelect.appendChild(allOpt);

        for (let i = 1; i <= 12; i++) {
            const opt1 = document.createElement('option');
            opt1.value = String(i);
            opt1.textContent = String(i);
            tableSelect.appendChild(opt1);

            const opt2 = document.createElement('option');
            opt2.value = String(i);
            opt2.textContent = String(i);
            fixedSelect.appendChild(opt2);
        }

        tableSelect.value = prevTable;
        fixedSelect.value = prevFixed;
    }

    function renderTable() {
        const n = parseInt(document.getElementById('tableSelect').value, 10) || 2;
        const max = parseInt(document.getElementById('tableMax').value, 10) || 10;
        const grid = document.getElementById('table-grid');
        grid.innerHTML = '';

        for (let i = 1; i <= max; i++) {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'table-item' + (hideResults ? ' hidden-result' : '');

            const expr = document.createElement('span');
            expr.textContent = `${n} × ${i} = `;

            const res = document.createElement('span');
            res.className = 'res';
            res.textContent = hideResults ? '?' : String(n * i);

            card.appendChild(expr);
            card.appendChild(res);

            card.onclick = () => {
                if (hideResults) {
                    card.classList.remove('hidden-result');
                    res.textContent = String(n * i);
                }
            };

            grid.appendChild(card);
        }
    }

    function applyLanguage(lang) {
        currentLang = lang === 'en' ? 'en' : 'es';
        const t = i18n[currentLang];

        document.getElementById('math-title').textContent = t.title;
        document.getElementById('math-subtitle').textContent = t.subtitle;
        document.getElementById('tab-tables').textContent = t.tabTables;
        document.getElementById('tab-ops').textContent = t.tabOps;
        document.getElementById('lbl-table-select').textContent = t.lblTableSelect;
        document.getElementById('lbl-table-max').textContent = t.lblTableMax;
        document.getElementById('btn-toggle-hide').textContent = hideResults ? t.showRes : t.hideRes;
        document.getElementById('btn-practice-this').textContent = t.practiceThis;
        document.getElementById('lbl-op-type').textContent = t.lblOpType;
        document.getElementById('lbl-difficulty').textContent = t.lblDifficulty;
        document.getElementById('lbl-fixed-table').textContent = t.lblFixedTable;
        document.getElementById('btn-next').textContent = t.next;
        document.getElementById('mistakes-title').textContent = t.mistakesTitle;
        document.getElementById('btn-clear-mistakes').textContent = t.clear;

        Array.from(document.getElementById('opType').options).forEach(opt => {
            if (t.ops[opt.value]) opt.textContent = t.ops[opt.value];
        });
        Array.from(document.getElementById('difficultySelect').options).forEach(opt => {
            if (t.diffs[opt.value]) opt.textContent = t.diffs[opt.value];
        });

        populateTableSelects();
        updateBadges();
        renderMistakes();
    }

    function switchTab(mode) {
        const isTables = mode === 'tables';
        document.getElementById('tab-tables').classList.toggle('active', isTables);
        document.getElementById('tab-ops').classList.toggle('active', !isTables);
        document.getElementById('panel-tables').style.display = isTables ? 'block' : 'none';
        document.getElementById('panel-ops').style.display = isTables ? 'none' : 'block';
        if (!isTables && currentAnswer === null) {
            nextQuestion();
        }
    }

    function randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function updateFixedTableVisibility() {
        const op = document.getElementById('opType').value;
        document.getElementById('fixed-table-group').style.display = op === 'mul' ? 'block' : 'none';
    }

    function generateQuestion() {
        const opSel = document.getElementById('opType').value;
        const diff = document.getElementById('difficultySelect').value;
        const fixed = document.getElementById('fixedTableSelect').value;

        const opsPool = ['mul', 'add', 'sub', 'div'];
        const op = opSel === 'mix' ? opsPool[randInt(0, opsPool.length - 1)] : opSel;

        let a, b, answer, symbol;

        if (op === 'mul') {
            symbol = '×';
            const maxFactor = diff === 'easy' ? 5 : diff === 'medium' ? 10 : 12;
            if (opSel === 'mul' && fixed !== 'all') {
                a = parseInt(fixed, 10);
                b = randInt(1, maxFactor);
            } else {
                a = randInt(1, maxFactor);
                b = randInt(1, maxFactor);
            }
            answer = a * b;
        } else if (op === 'add') {
            symbol = '+';
            const maxVal = diff === 'easy' ? 10 : diff === 'medium' ? 50 : 200;
            a = randInt(1, maxVal);
            b = randInt(1, maxVal);
            answer = a + b;
        } else if (op === 'sub') {
            symbol = '−';
            const maxVal = diff === 'easy' ? 15 : diff === 'medium' ? 50 : 200;
            a = randInt(2, maxVal);
            b = randInt(1, a);
            answer = a - b;
        } else {
            symbol = '÷';
            const maxDiv = diff === 'easy' ? 5 : diff === 'medium' ? 10 : 12;
            b = randInt(1, maxDiv);
            answer = randInt(1, maxDiv);
            a = b * answer;
        }

        return { prompt: `${a} ${symbol} ${b}`, answer };
    }

    function buildOptions(answer) {
        const opts = new Set([answer]);
        const spread = Math.max(4, Math.round(Math.abs(answer) * 0.35));
        let attempts = 0;

        while (opts.size < 4 && attempts < 40) {
            attempts++;
            const delta = randInt(1, spread) * (Math.random() < 0.5 ? -1 : 1);
            const candidate = answer + delta;
            if (candidate >= 0) opts.add(candidate);
        }
        let fallback = 1;
        while (opts.size < 4) {
            opts.add(answer + fallback++);
        }

        return Array.from(opts).sort(() => Math.random() - 0.5);
    }

    function updateBadges() {
        const t = i18n[currentLang];
        document.getElementById('badge-score').textContent = t.score(score);
        document.getElementById('badge-streak').textContent = t.streak(streak);
        document.getElementById('badge-total').textContent = t.total(total);
    }

    function renderMistakes() {
        const box = document.getElementById('mistakes-box');
        const list = document.getElementById('mistakes-list');
        if (mistakes.length === 0) {
            box.style.display = 'none';
            return;
        }
        box.style.display = 'block';
        list.textContent = mistakes.join('  ·  ');
    }

    function nextQuestion() {
        const q = generateQuestion();
        currentAnswer = q.answer;
        currentPrompt = q.prompt;

        document.getElementById('question-text').textContent = `${q.prompt} = ?`;
        document.getElementById('feedback-msg').textContent = '';
        document.getElementById('btn-next').style.display = 'none';

        const grid = document.getElementById('options-grid');
        grid.innerHTML = '';

        buildOptions(q.answer).forEach(val => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'option-btn';
            btn.textContent = String(val);
            btn.onclick = () => checkAnswer(val, btn);
            grid.appendChild(btn);
        });
    }

    function checkAnswer(selected, btn) {
        total++;
        const t = i18n[currentLang];
        const allBtns = document.querySelectorAll('.option-btn');
        allBtns.forEach(b => { b.disabled = true; });

        if (selected === currentAnswer) {
            score++;
            streak++;
            btn.classList.add('correct');
            document.getElementById('feedback-msg').textContent = t.correct;
        } else {
            streak = 0;
            btn.classList.add('wrong');
            allBtns.forEach(b => {
                if (parseInt(b.textContent, 10) === currentAnswer) {
                    b.classList.add('correct');
                }
            });
            document.getElementById('feedback-msg').textContent = t.wrong(currentAnswer);
            const entry = `${currentPrompt} = ${currentAnswer}`;
            if (!mistakes.includes(entry)) {
                mistakes.push(entry);
                saveMistakes();
                renderMistakes();
            }
        }

        updateBadges();
        document.getElementById('btn-next').style.display = 'inline-block';
    }

    window.addEventListener('message', (event) => {
        if (event.data?.tipo === 'SET_LANGUAGE') {
            applyLanguage(event.data.lang);
        }
    });

    function init() {
        populateTableSelects();
        applyLanguage(currentLang);
        renderTable();
        updateFixedTableVisibility();

        document.getElementById('tab-tables').onclick = () => switchTab('tables');
        document.getElementById('tab-ops').onclick = () => switchTab('ops');

        document.getElementById('tableSelect').onchange = renderTable;
        document.getElementById('tableMax').onchange = renderTable;

        document.getElementById('btn-toggle-hide').onclick = () => {
            hideResults = !hideResults;
            document.getElementById('btn-toggle-hide').textContent = hideResults
                ? i18n[currentLang].showRes
                : i18n[currentLang].hideRes;
            renderTable();
        };

        document.getElementById('btn-practice-this').onclick = () => {
            document.getElementById('opType').value = 'mul';
            updateFixedTableVisibility();
            document.getElementById('fixedTableSelect').value = document.getElementById('tableSelect').value;
            switchTab('ops');
            nextQuestion();
        };

        document.getElementById('opType').onchange = () => {
            updateFixedTableVisibility();
            nextQuestion();
        };
        document.getElementById('difficultySelect').onchange = nextQuestion;
        document.getElementById('fixedTableSelect').onchange = nextQuestion;
        document.getElementById('btn-next').onclick = nextQuestion;

        document.getElementById('btn-clear-mistakes').onclick = () => {
            mistakes = [];
            saveMistakes();
            renderMistakes();
        };
    }

    init();
})();
