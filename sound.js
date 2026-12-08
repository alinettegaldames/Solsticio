/* Solsticio · Sonido del juego.
 * Efectos: sonidos 8-bit generados al momento (Web Audio) con ondas de pulso,
 * triángulo y ruido, al estilo de las consolas antiguas.
 * Música: una canción tranquila por etapa del día. Al cambiar de etapa, la anterior
 * termina de bajar antes de que empiece la nueva (nunca suenan dos a la vez).
 * Además acompaña lo que pasa: baja cuando alguien habla o hay una tarjeta abierta,
 * se apaga casi del todo en el menú y se "ahoga" cuando Lily tiene mucho calor. */
const Sound = (() => {
    // v iguala el volumen de cada pista · end = segundo en que vuelve a empezar (salta silencios finales)
    const TRACKS = {
        morning:   { src: "assets/audio/musica-manana.mp3",   v: 1.8, end: 77.4 },   // Begin Your Journey
        noon:      { src: "assets/audio/musica-mediodia.mp3", v: 1.0 },              // very lush and swag
        afternoon: { src: "assets/audio/musica-tarde.mp3",    v: 1.65 },             // A Lonely Cherry Tree
        night:     { src: "assets/audio/musica-noche.mp3",    v: 0.65 }              // centaur forest
    };
    const SCREEN_TRACK = { home: "morning", intro: "morning", end: "afternoon" };
    const MUSIC_VOLUME = 0.15;   // música de fondo: siempre por debajo de los efectos
    const SFX_LEVEL = 0.55;

    let ctx = null, master, sfxBus, pulse25, noiseBuf;
    let musicGain = null, duckGain = null, musicFilter = null;
    let sfxOn = true, musicOn = true, unlocked = false, wantMusic = false, away = false;
    let lastBlip = 0, stepAlt = false, pauseTimer = null;
    let loaded = null, switching = null, switchTimer = null;

    // Un único reproductor: al cambiar de etapa se cambia su archivo, así nunca se superponen
    const song = new Audio();
    song.loop = true; song.preload = "auto"; song.volume = 0;
    song.addEventListener("timeupdate", () => {
        const tr = TRACKS[loaded];
        if (tr && tr.end && song.currentTime >= tr.end) song.currentTime = 0;
    });

    /* ---------- Arranque (los navegadores piden un toque antes de sonar) ---------- */
    function init() {
        if (ctx) {
            if (ctx.state === "suspended" && !away && !document.hidden) ctx.resume();
        } else {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) {
                ctx = new AC();
                master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
                sfxBus = ctx.createGain(); sfxBus.gain.value = sfxOn ? SFX_LEVEL : 0; sfxBus.connect(master);
                // Onda de pulso al 25 % (el timbre típico de las consolas de 8 bits)
                const n = 32, re = new Float32Array(n), im = new Float32Array(n);
                for (let k = 1; k < n; k++) im[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * 0.25);
                pulse25 = ctx.createPeriodicWave(re, im);
                noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
                const d = noiseBuf.getChannelData(0);
                for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
                // La canción pasa por un filtro y dos volúmenes: ánimo del momento y "agacharse" ante jingles
                try {
                    const src = ctx.createMediaElementSource(song);
                    musicFilter = ctx.createBiquadFilter(); musicFilter.type = "lowpass"; musicFilter.Q.value = 0.7;
                    musicFilter.frequency.value = moodTarget().f;
                    musicGain = ctx.createGain(); musicGain.gain.value = 0;
                    duckGain = ctx.createGain(); duckGain.gain.value = 1;
                    src.connect(musicFilter); musicFilter.connect(musicGain); musicGain.connect(duckGain); duckGain.connect(master);
                    song.volume = 1;
                } catch (e) { musicGain = null; }
            }
        }
        unlocked = true;
        if (song.paused) updateMusic();   // en iPad el primer toque a veces no basta: se reintenta en el siguiente
    }
    ["pointerdown", "keydown", "touchstart", "touchend", "click"].forEach((ev) => document.addEventListener(ev, init, { capture: true, passive: true }));

    /* ---------- Salir y volver a la app: todo el sonido se detiene ---------- */
    function goAway() {
        away = true;
        clearTimeout(pauseTimer);
        song.pause();
        if (musicGain) { musicGain.gain.cancelScheduledValues(0); musicGain.gain.value = 0; }
        if (ctx && ctx.state === "running") ctx.suspend();
    }
    function comeBack() {
        if (document.hidden) return;
        away = false;
        if (ctx && unlocked) ctx.resume();
        updateMusic();
    }
    document.addEventListener("visibilitychange", () => (document.hidden ? goAway() : comeBack()));
    window.addEventListener("pagehide", goAway);
    window.addEventListener("pageshow", comeBack);
    window.addEventListener("solsticio-pause", goAway);     // avisos de Android (MainActivity)
    window.addEventListener("solsticio-resume", comeBack);

    const midi = (name) => {
        const m = /^([A-G])(b|#)?(\d)$/.exec(name);
        const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
        return 440 * Math.pow(2, (base + (Number(m[3]) + 1) * 12 - 69) / 12);
    };

    /* ---------- Piezas básicas ---------- */
    function tone({ f, f2 = null, d = 0.08, type = "pulse", v = 0.5, at = 0 }) {
        if (!ctx) return;
        const t = ctx.currentTime + at;
        const o = ctx.createOscillator(), g = ctx.createGain();
        if (type === "pulse") o.setPeriodicWave(pulse25); else o.type = type;
        o.frequency.setValueAtTime(f, t);
        if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(v, t + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g); g.connect(sfxBus);
        o.start(t); o.stop(t + d + 0.02);
    }
    function noise({ d = 0.05, v = 0.3, at = 0, freq = 2000, q = 0.8 }) {
        if (!ctx) return;
        const t = ctx.currentTime + at;
        const s = ctx.createBufferSource(); s.buffer = noiseBuf;
        const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q;
        const g = ctx.createGain();
        g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        s.connect(f); f.connect(g); g.connect(sfxBus);
        s.start(t); s.stop(t + d + 0.02);
    }
    const seq = (notes, gap, opts = {}) => notes.forEach((n, i) => n && tone({ f: midi(n), d: gap * 1.6, at: i * gap, ...opts }));
    const ok = () => ctx && sfxOn && !away;

    // Baja la música un momento para que se escuche un jingle y luego vuelve sola
    function duck(level, seconds) {
        if (!duckGain || !musicOn) return;
        const t = ctx.currentTime;
        duckGain.gain.cancelScheduledValues(t);
        duckGain.gain.setTargetAtTime(level, t, 0.05);
        duckGain.gain.setTargetAtTime(1, t + seconds, 0.6);
    }

    /* ---------- Efectos ---------- */
    const sfx = {
        step() { if (!ok()) return; stepAlt = !stepAlt; noise({ d: 0.035, v: 0.12, freq: stepAlt ? 900 : 700, q: 1.2 }); },
        blip() {
            if (!ok()) return;
            const now = performance.now(); if (now - lastBlip < 55) return; lastBlip = now;
            tone({ f: 620 + Math.random() * 90, d: 0.03, v: 0.12 });
        },
        click() { if (ok()) { tone({ f: 660, d: 0.04, v: 0.25 }); tone({ f: 990, d: 0.05, v: 0.2, at: 0.035 }); } },
        menu(open) { if (ok()) seq(open ? ["C5", "G5"] : ["G5", "C5"], 0.05, { v: 0.25 }); },
        door() { if (ok()) { noise({ d: 0.22, v: 0.18, freq: 500, q: 0.6 }); tone({ f: 220, f2: 330, d: 0.18, type: "triangle", v: 0.35 }); } },
        // Termómetro: más frío = notas bajas; más caliente = notas altas
        reading(level = 1) {
            if (!ok()) return;
            const sets = [["C5", "E5", "G5"], ["D5", "F#5", "A5"], ["E5", "G#5", "B5"], ["F5", "A5", "C6", "F6"]];
            tone({ f: 300, f2: 300 + level * 260, d: 0.25, type: "triangle", v: 0.3 });
            seq(sets[level] || sets[1], 0.07, { v: 0.3, at: 0.22 });
        },
        found() { if (!ok()) return; duck(0.5, 0.7); seq(["C5", "E5", "G5", "C6", null, "G5", "C6"], 0.075, { v: 0.32 }); },
        heart() { if (!ok()) return; duck(0.45, 0.6); seq(["E5", "G5", "E6"], 0.08, { v: 0.32 }); tone({ f: midi("B6"), d: 0.25, v: 0.12, at: 0.26 }); },
        yes() { if (ok()) seq(["G5", "C6"], 0.07, { v: 0.3 }); },
        no() { if (ok()) { tone({ f: 330, f2: 220, d: 0.18, v: 0.3 }); tone({ f: 233, f2: 175, d: 0.2, v: 0.25, at: 0.14 }); } },
        bark() { if (ok()) { tone({ f: 520, f2: 260, d: 0.09, v: 0.35 }); noise({ d: 0.06, v: 0.12, freq: 1400 }); tone({ f: 560, f2: 280, d: 0.1, v: 0.35, at: 0.14 }); } },
        drink() { if (ok()) [0, 0.12, 0.24].forEach((at, i) => tone({ f: 300 + i * 60, f2: 700 + i * 80, d: 0.09, type: "triangle", v: 0.35, at })); },
        alert() { if (ok()) [0, 0.16].forEach((at) => tone({ f: 880, d: 0.09, v: 0.22, at })); },
        fanfare() {
            if (!ok()) return;
            duck(0.25, 1.3);
            seq(["C5", "E5", "G5", "C6", null, "A5", "C6", null, "E6"], 0.09, { v: 0.32 });
            tone({ f: midi("C3"), d: 0.6, type: "triangle", v: 0.4, at: 0.36 });
        }
    };

    /* ---------- Ambiente: la música cambia de "ánimo" según lo que pasa ---------- */
    // v = volumen relativo · f = brillo (filtro: más bajo = más suave y apagado)
    const TIME_MOOD = {
        morning:   { v: 1,    f: 16000 },   // clara y despierta
        noon:      { v: 1,    f: 14000 },
        afternoon: { v: 1,    f: 11000 },   // más tibia
        night:     { v: 0.9,  f: 7000 }     // suave, para ir a descansar
    };
    const mood = { screen: "home", time: "morning", talk: false, card: false, menu: false, heat: 0 };
    function moodTarget() {
        let v, f;
        if (mood.screen === "home" || mood.screen === "end") { v = 1; f = 16000; }
        else if (mood.screen === "intro") { v = 0.7; f = 6000; }
        else ({ v, f } = TIME_MOOD[mood.time] || TIME_MOOD.morning);
        if (mood.heat >= 80) { v *= 0.85; f = Math.min(f, 1500); }     // calor fuerte: música pesada y ahogada
        else if (mood.heat >= 60) f = Math.min(f, 3500);
        if (mood.talk) v *= 0.6;                                         // alguien habla: se baja para leer
        if (mood.card) v *= 0.55;                                        // tarjeta o lectura abierta
        if (mood.menu) { v *= 0.45; f = Math.min(f, 900); }              // menú: como en pausa
        return { v, f };
    }
    const shouldPlay = () => wantMusic && musicOn && unlocked && !away && !document.hidden;
    const trackKey = () => SCREEN_TRACK[mood.screen] || (TRACKS[mood.time] ? mood.time : "morning");

    function setGain(value, tc) {
        if (musicGain) {
            const t = ctx.currentTime;
            musicGain.gain.cancelScheduledValues(t);
            musicGain.gain.setTargetAtTime(value, t, tc);
        } else song.volume = Math.max(0, Math.min(1, value));
    }
    function load(key) {
        loaded = key;
        song.src = TRACKS[key].src;
        song.load();
    }

    function updateMusic(tc = 0.35) {
        const play = shouldPlay();
        const key = trackKey();
        if (loaded === key && switching) { clearTimeout(switchTimer); switching = null; }
        if (play && loaded !== key) {
            if (loaded && !song.paused) {
                // Cambio de etapa: primero se apaga la canción actual y recién después entra la nueva
                if (switching === key) return;
                switching = key;
                setGain(0, 0.25);
                clearTimeout(switchTimer);
                switchTimer = setTimeout(() => { switching = null; song.pause(); load(key); updateMusic(); }, 1300);
                return;
            }
            load(key);
        }
        const { v, f } = moodTarget();
        const target = play && loaded ? MUSIC_VOLUME * v * TRACKS[loaded].v : 0;
        if (musicGain) {
            const t = ctx.currentTime;
            musicGain.gain.cancelScheduledValues(t);
            musicGain.gain.setTargetAtTime(target, t, song.paused ? 0.8 : tc);
            musicFilter.frequency.cancelScheduledValues(t);
            musicFilter.frequency.setTargetAtTime(f, t, tc * 1.5);
        } else {
            song.volume = Math.max(0, Math.min(1, target));
        }
        clearTimeout(pauseTimer);
        if (play && loaded) {
            if (song.paused) song.play().catch(() => {});
        } else if (!song.paused) {
            pauseTimer = setTimeout(() => { if (!shouldPlay()) song.pause(); }, 700);
        }
    }

    return {
        ...sfx,
        music() { wantMusic = true; updateMusic(); },
        // Recibe partes del estado del juego: { screen, time, talk, card, menu, heat }
        ambience(next) {
            let changed = false;
            for (const k in next) if (mood[k] !== next[k]) { mood[k] = next[k]; changed = true; }
            if (changed && unlocked) updateMusic();
        },
        configure({ sound = true, music = true } = {}) {
            sfxOn = sound; musicOn = music;
            if (ctx) sfxBus.gain.setTargetAtTime(sfxOn ? SFX_LEVEL : 0, ctx.currentTime, 0.05);
            updateMusic();
        },
        _seek: (t) => { song.currentTime = t; },
        _now: () => ({
            track: loaded, switching, paused: song.paused, time: +song.currentTime.toFixed(1), away, ctx: ctx && ctx.state,
            gain: musicGain ? +musicGain.gain.value.toFixed(3) : +song.volume.toFixed(2),
            filter: musicFilter ? Math.round(musicFilter.frequency.value) : null, mood: { ...mood }
        })
    };
})();
