(async function() {
    let allCountries = [];
    let filteredCountries = [];
    let players = [];
    let activeP = 0;
    let flagsCount = 0;
    let attemptsInRound = 0;
    let timerInterval;
    let startTime;
    let elapsedOffset = 0;
    let gameSettings = {};
    let currentCorrectAnswer = "";
    let currentLang = "es";
    const SAVE_KEY = 'atlas_quiz_save';
    const COLORS = ['#ff2e63', '#ffd700', '#08d9d6'];

    const i18n = {
        es: {
            setupTitle: "🌍 Configura tu Aventura",
            lblMode: "👥 Exploradores",
            lblContinent: "📍 Continente",
            lblTime: "⏱️ Tiempo",
            lblFlags: "🚩 Banderas",
            modes: { "1": "1 Jugador", "2": "Duo (2)", "3": "Equipo Familiar (3)" },
            continents: { all: "Todo el Mundo", Africa: "África", Americas: "América", Asia: "Asia", Europe: "Europa", Oceania: "Oceanía" },
            times: { "0": "Sin límite", "180": "3 Minutos", "300": "5 Minutos" },
            infinite: "Infinitas",
            resume: "📂 Reanudar Partida Guardada",
            start: "¡Empezar Desafío!",
            save: "💾 Guardar",
            stop: "🛑 Salir",
            pass: "🤝 Ceder Turno",
            skip: "⏭️ Saltar",
            next: "Siguiente Bandera ✨",
            resultsTitle: "📊 Resumen de la Aventura",
            studyTitle: "💡 Recomendaciones de estudio:",
            playAgain: "Jugar de Nuevo",
            bravo: (n) => `🌟 ¡Bravo, ${n}!`,
            wrong: (n) => `❌ ${n} falló.`,
            noAttempts: "⚠️ Turnos agotados.",
            passed: (n) => `${n} no supo y cedió.`,
            saved: "¡Progreso guardado!",
            points: "Puntos",
            expert: (n) => `✅ ${n}: ¡Nivel Experto! Sin errores.`,
            study: (n, list) => `📖 ${n}, te faltó conocer: ${list}.`,
            playerDefault: (i) => `Jugador ${i}`,
            apiError: "No se pudieron cargar las banderas. Revisa tu conexión."
        },
        en: {
            setupTitle: "🌍 Configure your Adventure",
            lblMode: "👥 Explorers",
            lblContinent: "📍 Continent",
            lblTime: "⏱️ Time",
            lblFlags: "🚩 Flags",
            modes: { "1": "1 Player", "2": "Duo (2)", "3": "Family Team (3)" },
            continents: { all: "All World", Africa: "Africa", Americas: "Americas", Asia: "Asia", Europe: "Europe", Oceania: "Oceania" },
            times: { "0": "No limit", "180": "3 Minutes", "300": "5 Minutes" },
            infinite: "Unlimited",
            resume: "📂 Resume Saved Game",
            start: "Start Challenge!",
            save: "💾 Save",
            stop: "🛑 Quit",
            pass: "🤝 Pass Turn",
            skip: "⏭️ Skip",
            next: "Next Flag ✨",
            resultsTitle: "📊 Adventure Summary",
            studyTitle: "💡 Study recommendations:",
            playAgain: "Play Again",
            bravo: (n) => `🌟 Great job, ${n}!`,
            wrong: (n) => `❌ ${n} missed.`,
            noAttempts: "⚠️ Out of turns.",
            passed: (n) => `${n} passed the turn.`,
            saved: "Progress saved!",
            points: "Points",
            expert: (n) => `✅ ${n}: Expert level! No mistakes.`,
            study: (n, list) => `📖 ${n}, review: ${list}.`,
            playerDefault: (i) => `Player ${i}`,
            apiError: "Could not load flags. Check your connection."
        }
    };

    function getCountryName(c) {
        if (currentLang === 'es') {
            return c.translations?.spa?.common || c.name?.common || "Desconocido";
        }
        return c.name?.common || c.translations?.spa?.common || "Unknown";
    }

    function applyLanguage(lang) {
        currentLang = lang === 'en' ? 'en' : 'es';
        const t = i18n[currentLang];
        const setupH1 = document.querySelector('#setup-screen h1');
        if (setupH1) setupH1.textContent = t.setupTitle;
        document.getElementById('lbl-mode').textContent = t.lblMode;
        document.getElementById('lbl-continent').textContent = t.lblContinent;
        document.getElementById('lbl-time').textContent = t.lblTime;
        document.getElementById('lbl-flags').textContent = t.lblFlags;

        Array.from(document.getElementById('gameMode').options).forEach(opt => {
            if (t.modes[opt.value]) opt.textContent = t.modes[opt.value];
        });
        Array.from(document.getElementById('continentFilter').options).forEach(opt => {
            if (t.continents[opt.value]) opt.textContent = t.continents[opt.value];
        });
        Array.from(document.getElementById('timeLimit').options).forEach(opt => {
            if (t.times[opt.value]) opt.textContent = t.times[opt.value];
        });
        const infOpt = document.querySelector('#flagLimit option[value="0"]');
        if (infOpt) infOpt.textContent = t.infinite;

        document.getElementById('resume-game-btn').textContent = t.resume;
        document.getElementById('start-game-btn').textContent = t.start;
        document.getElementById('btn-save-quit').textContent = t.save;
        document.getElementById('btn-stop').textContent = t.stop;
        document.getElementById('pass-btn').textContent = t.pass;
        document.getElementById('skip-btn').textContent = t.skip;
        document.getElementById('next-btn').textContent = t.next;
        document.getElementById('results-title').textContent = t.resultsTitle;
        document.getElementById('study-title').textContent = t.studyTitle;
        document.getElementById('play-again-btn').textContent = t.playAgain;
    }

    function updatePlayerInputs() {
        const mode = parseInt(document.getElementById('gameMode').value, 10);
        for (let i = 1; i <= 3; i++) {
            const box = document.getElementById(`p${i}-box`);
            if (box) box.style.display = i <= mode ? '' : 'none';
        }
    }

    function checkSavedGame() {
        const raw = localStorage.getItem(SAVE_KEY);
        const resumeBtn = document.getElementById('resume-game-btn');
        if (!raw) {
            resumeBtn.style.display = 'none';
            return;
        }
        try {
            const data = JSON.parse(raw);
            if (Array.isArray(data?.players) && data.players.length > 0 && data.gameSettings) {
                resumeBtn.style.display = 'block';
            }
        } catch {
            localStorage.removeItem(SAVE_KEY);
            resumeBtn.style.display = 'none';
        }
    }

    window.addEventListener('message', (event) => {
        if (event.data?.tipo === 'SET_LANGUAGE') {
            applyLanguage(event.data.lang);
        }
    });

    async function init() {
        applyLanguage(currentLang);
        updatePlayerInputs();
        document.getElementById('gameMode').onchange = updatePlayerInputs;

        try {
            const res = await fetch("https://restcountries.com/v3.1/all?fields=name,flags,translations,region");
            allCountries = await res.json();
            document.getElementById('start-game-btn').onclick = startGame;
            document.getElementById('resume-game-btn').onclick = resumeGame;
            document.getElementById('btn-stop').onclick = () => endGame();
            document.getElementById('btn-save-quit').onclick = saveGame;
            document.getElementById('next-btn').onclick = () => newRound();
            document.getElementById('skip-btn').onclick = () => {
                players.forEach(p => p.mistakes.push(currentCorrectAnswer));
                newRound();
            };
            document.getElementById('pass-btn').onclick = () => {
                players[activeP].mistakes.push(currentCorrectAnswer);
                document.getElementById('feedback').textContent = i18n[currentLang].passed(players[activeP].name);
                handleTurnChange();
            };
            checkSavedGame();
        } catch (e) {
            console.error("Error API:", e);
            document.getElementById('feedback').textContent = i18n[currentLang].apiError;
        }
    }

    function applyContinentFilter() {
        filteredCountries = gameSettings.continent === "all"
            ? allCountries
            : allCountries.filter(c => c.region === gameSettings.continent);
        if (filteredCountries.length === 0) {
            filteredCountries = allCountries;
        }
    }

    function startGame() {
        localStorage.removeItem(SAVE_KEY);
        flagsCount = 0;
        activeP = 0;
        elapsedOffset = 0;

        gameSettings = {
            mode: parseInt(document.getElementById('gameMode').value, 10),
            continent: document.getElementById('continentFilter').value,
            timeLimit: parseInt(document.getElementById('timeLimit').value, 10),
            flagLimit: parseInt(document.getElementById('flagLimit').value, 10)
        };

        applyContinentFilter();

        players = [];
        for (let i = 1; i <= gameSettings.mode; i++) {
            players.push({
                name: document.getElementById(`p${i}-name`).value.trim() || i18n[currentLang].playerDefault(i),
                score: 0,
                color: COLORS[i - 1],
                mistakes: []
            });
        }

        document.getElementById('setup-screen').style.display = 'none';
        document.getElementById('game-screen').style.display = 'block';
        startTimer();
        newRound();
    }

    function resumeGame() {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return;
        try {
            const data = JSON.parse(raw);
            gameSettings = data.gameSettings;
            players = data.players;
            flagsCount = Math.max(0, (data.flagsCount || 1) - 1);
            activeP = data.activeP || 0;
            elapsedOffset = data.elapsed || 0;
            applyContinentFilter();

            document.getElementById('setup-screen').style.display = 'none';
            document.getElementById('game-screen').style.display = 'block';
            startTimer();
            newRound();
        } catch {
            localStorage.removeItem(SAVE_KEY);
            checkSavedGame();
        }
    }

    function startTimer() {
        clearInterval(timerInterval);
        startTime = Date.now();
        timerInterval = setInterval(() => {
            const elapsed = elapsedOffset + Math.floor((Date.now() - startTime) / 1000);
            if (gameSettings.timeLimit > 0 && elapsed >= gameSettings.timeLimit) endGame();
            const mins = Math.floor(elapsed / 60).toString().padStart(2, '0');
            const secs = (elapsed % 60).toString().padStart(2, '0');
            document.getElementById('timer-display').textContent = `⏱️ ${mins}:${secs}`;
        }, 1000);
    }

    function newRound() {
        attemptsInRound = 0;
        flagsCount++;
        if (gameSettings.flagLimit > 0 && flagsCount > gameSettings.flagLimit) return endGame();

        document.getElementById('flag-counter').textContent = `🚩 ${flagsCount}${gameSettings.flagLimit > 0 ? '/' + gameSettings.flagLimit : ''}`;
        document.getElementById('feedback').textContent = "";
        document.getElementById('next-btn').style.display = "none";
        document.getElementById('pass-btn').style.display = "block";
        document.getElementById('skip-btn').style.display = "block";

        const target = filteredCountries[Math.floor(Math.random() * filteredCountries.length)];
        currentCorrectAnswer = getCountryName(target);
        document.getElementById('flag-img').src = target.flags?.png || target.flags?.svg || "";

        const grid = document.getElementById('options-grid');
        grid.innerHTML = "";

        const pool = filteredCountries.length >= 4 ? filteredCountries : allCountries;
        const opts = [currentCorrectAnswer];
        while (opts.length < 4 && opts.length < pool.length) {
            const n = getCountryName(pool[Math.floor(Math.random() * pool.length)]);
            if (!opts.includes(n)) opts.push(n);
        }

        opts.sort(() => Math.random() - 0.5).forEach(o => {
            const btn = document.createElement('button');
            btn.className = 'option';
            const label = document.createElement('span');
            label.textContent = o;
            btn.appendChild(label);
            btn.onclick = () => checkAnswer(o, btn);
            grid.appendChild(btn);
        });
        updateScoreboard();
    }

    function checkAnswer(selected, btn) {
        btn.disabled = true;
        const tag = document.createElement('span');
        tag.className = 'player-tag';
        tag.style.backgroundColor = players[activeP].color;
        tag.textContent = players[activeP].name;
        btn.appendChild(tag);

        if (selected === currentCorrectAnswer) {
            btn.style.background = "#2ea44f";
            btn.style.color = "white";
            players[activeP].score += 10;
            document.getElementById('feedback').textContent = i18n[currentLang].bravo(players[activeP].name);
            revealAndStop();
        } else {
            btn.style.background = "#ff4d4d";
            btn.style.color = "white";
            players[activeP].mistakes.push(currentCorrectAnswer);
            document.getElementById('feedback').textContent = i18n[currentLang].wrong(players[activeP].name);
            handleTurnChange();
        }
    }

    function handleTurnChange() {
        attemptsInRound++;
        activeP = (activeP + 1) % gameSettings.mode;
        if (attemptsInRound >= gameSettings.mode) {
            document.getElementById('feedback').textContent = i18n[currentLang].noAttempts;
            revealAndStop();
        } else {
            updateScoreboard();
        }
    }

    function revealAndStop() {
        document.querySelectorAll('.option').forEach(btn => {
            btn.disabled = true;
            if (btn.firstChild?.textContent === currentCorrectAnswer) {
                btn.style.background = "#2ea44f";
                btn.style.color = "white";
            }
        });
        document.getElementById('next-btn').style.display = "block";
        document.getElementById('pass-btn').style.display = "none";
        document.getElementById('skip-btn').style.display = "none";
        updateScoreboard();
    }

    function updateScoreboard() {
        const sb = document.getElementById('scoreboard');
        sb.innerHTML = "";
        players.forEach((p, i) => {
            const div = document.createElement('div');
            div.className = `p-score ${i === activeP ? 'active-p' + (i + 1) : ''}`;
            div.textContent = `${p.name}: ${p.score}`;
            sb.appendChild(div);
        });
    }

    function saveGame() {
        const elapsed = elapsedOffset + Math.floor((Date.now() - startTime) / 1000);
        localStorage.setItem(SAVE_KEY, JSON.stringify({ players, flagsCount, activeP, elapsed, gameSettings }));
        alert(i18n[currentLang].saved);
    }

    function endGame() {
        clearInterval(timerInterval);
        localStorage.removeItem(SAVE_KEY);
        document.getElementById('game-screen').style.display = 'none';
        document.getElementById('results-screen').style.display = 'block';

        const t = i18n[currentLang];
        const statsCont = document.getElementById('final-stats-container');
        statsCont.innerHTML = "";
        players.forEach(p => {
            const row = document.createElement('div');
            row.className = 'result-row';
            const nameEl = document.createElement('strong');
            nameEl.style.color = p.color;
            nameEl.textContent = p.name;
            const scoreEl = document.createElement('span');
            scoreEl.textContent = `${p.score} ${t.points}`;
            row.appendChild(nameEl);
            row.appendChild(scoreEl);
            statsCont.appendChild(row);
        });

        const studyCont = document.getElementById('study-recommendations');
        studyCont.innerHTML = "";
        players.forEach(p => {
            const item = document.createElement('div');
            item.className = 'study-item';
            if (p.mistakes.length === 0) {
                item.textContent = t.expert(p.name);
            } else {
                const uniqueMistakes = [...new Set(p.mistakes)];
                item.textContent = t.study(p.name, uniqueMistakes.join(', '));
            }
            studyCont.appendChild(item);
        });
    }

    init();
})();
