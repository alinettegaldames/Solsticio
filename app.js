/* Solsticio · La ciudad no se enfría
 * Plano caminable estilo RPG + 18 escenas y 4 misiones (mañana, mediodía, tarde, noche),
 * según el diseño del informe (Bases informe 2.docx y 3.docx).
 * Todo el arte proviene de los archivos originales del equipo (sin redibujar). */

const PIX = "assets/Pixel app/Pixel app/";
const UI = "assets/ui/";
const ACC = "assets/sprites/acciones/";
const FRAMES = "assets/sprites/frames/";
const TIMES = ["morning", "noon", "afternoon", "night"];
const TIME_INFO = {
    morning: { label: "Mañana", clock: "08:00", icon: "☀" },
    noon: { label: "Mediodía", clock: "13:30", icon: "☼" },
    afternoon: { label: "Tarde", clock: "18:00", icon: "◒" },
    night: { label: "Noche", clock: "21:00", icon: "☾" }
};

/* ---------- Escenas (numeración del documento Recorrido.docx) ---------- */
const DEF_CHARS = { x: 62, b: 6, h: 34 };
const scenes = {
    1: { name: "Entrada principal", zone: "entrada", story: "Antes de avanzar, observa los materiales que rodean el camino. ¿Algo parecido podría conservar calor después de caer el sol?",
        files: { morning: "Plaza mañana/Entrada plaza mañana.png", noon: "Plaza medio día/Entrada plaza.png", afternoon: "Plaza tarde/Entrada plaza tarde.png", night: "Plaza noche/Entrada plaza.png" } },
    2: { name: "Cruce hacia la plaza", zone: "entrada", story: "Desde el cruce se ven varios espacios abiertos. La sombra, la vegetación y el pavimento no ofrecen la misma sensación.",
        files: { morning: "Plaza mañana/Plaza soleada con fuente y jardines.png", noon: "Plaza medio día/Plaza ajardinada con fuente y paso de cebra.png", afternoon: "Plaza tarde/Plaza dorada al atardecer.png", night: "Plaza noche/Parque nocturno con fuente iluminada.png" } },
    3: { name: "Entrada lateral", zone: "entrada", story: "Esta entrada da acceso a la caseta. Fíjate en qué sectores reciben sol directo y cuáles quedan protegidos.",
        files: { morning: "Plaza mañana/Entrada derecha mañana.png", noon: "Plaza medio día/Entrada derecha.png", afternoon: "Plaza tarde/Entrada derecha.png", night: "Plaza noche/Entrada derecha noche.png" } },
    4: { name: "Acceso zona izquierda", zone: "izquierda", story: "Los árboles y las bancas cambian la experiencia del camino. Observa primero; compara después.",
        files: { morning: "Plaza mañana/Entrada zona izquierda mañana.png", noon: "Plaza medio día/Entrada zona izquierda.png", afternoon: "Plaza tarde/Entrada zona izquierda tarde.png", night: "Plaza noche/Entrada zona izquierda noche.png" } },
    5: { name: "Pasillo lateral", zone: "izquierda", story: "El pasillo conecta zonas abiertas con otras bajo los árboles. No todas tienen la misma sombra.",
        files: { morning: "Plaza mañana/Pasillo zona izquierda mañana.png", noon: "Plaza medio día/Pasillo zona izquierda.png", afternoon: "Plaza tarde/Zoom zona izquierda tarde.png", night: "Plaza noche/Pasillo zona izquierda noche.png" } },
    6: { name: "Zona izquierda", zone: "izquierda", story: "Una zona para detenerse. La banca, la reja y la salida a la calle.",
        files: { morning: "Plaza mañana/Zoom zona izquierda mañana.png", noon: "Plaza medio día/Zoom zona izquierda.png", afternoon: "Plaza tarde/Parque urbano al atardecer pixelado.png", night: "Plaza noche/Zoom zona izquierda noche.png" },
        chars: { x: 55, b: 6, h: 34 } },
    7: { name: "Centro de la plaza", zone: "centro", story: "Este es el punto de referencia. Aquí empieza cada lectura del momento.",
        files: { morning: "Plaza mañana/Centro plaza mañana.png", noon: "Plaza medio día/Centro plaza.png", afternoon: "Plaza tarde/Centro plaza tarde.png", night: "Plaza noche/Centro plaza noche.png" },
        chars: { x: 50, b: 4, h: 26 } },
    8: { name: "Acercamiento a la fuente", zone: "centro", story: "El agua, la piedra y las plantas aparecen juntas. Cada material se comporta distinto.",
        files: { morning: "Plaza mañana/Zoom centro plaza mañana.png", noon: "Plaza medio día/Zoom centro plaza.png", afternoon: "Plaza tarde/Zoom centro plaza tarde.png", night: "Plaza noche/Zoom centro plaza noche.png" },
        chars: { x: 84, b: 4, h: 30 } },
    9: { name: "Juegos infantiles", zone: "juegos", story: "El juego también necesita lugares cómodos. Mira las superficies y los sitios donde se puede descansar.",
        files: { morning: "Plaza mañana/Juegos mañana.png", noon: "Plaza medio día/Juegos.png", afternoon: "Plaza tarde/Juegos tarde.png", night: "Plaza noche/Juegos noche.png" } },
    10: { name: "Cartel de juegos", zone: "juegos", story: "Un cartel junto a los juegos infantiles.", single: "Recorrido/10 Cartel juegos.png",
        chars: { x: 85, b: 2, h: 40 } },
    11: { name: "Columpios", zone: "juegos", story: "Los columpios, la banca y el suelo de la zona de juegos.",
        files: { morning: "Plaza mañana/Juegos izquierda mañana.png", noon: "Plaza medio día/Juegos izquierda.png", afternoon: "Plaza tarde/Juegos izquierda tarde.png", night: "Plaza noche/Juegos izquierda noche.png" } },
    12: { name: "Resbalines", zone: "juegos", story: "Metal y plástico al sol. Antes de usar un juego, conviene revisarlo.",
        files: { morning: "Plaza mañana/Juegos derecha mañana.png", noon: "Plaza medio día/Juegos derecha.png", afternoon: "Plaza tarde/Juegos derecha tarde.png", night: "Plaza noche/Juegos derecha noche.png" },
        chars: { x: 30, b: 4, h: 34 } },
    13: { name: "Cartel de la plaza", zone: "entrada", story: "Este cartel identifica la plaza.",
        files: { morning: "Plaza mañana/Placa de Plaza mañana.png", noon: "Plaza medio día/Placa de Plaza.png", afternoon: "Plaza tarde/Placa de Plaza tarde.png", night: "Plaza noche/Placa de Plaza noche.png" },
        chars: { x: 84, b: 2, h: 40 } },
    14: { name: "Caseta municipal", zone: "caseta", story: "La caseta municipal, junto a la salida hacia la calle.",
        files: { morning: "Plaza mañana/Caseta mañana.png", noon: "Plaza medio día/Caseta.png", afternoon: "Plaza tarde/Caseta tarde.png", night: "Plaza noche/Caseta noche.png" },
        chars: { x: 22, b: 4, h: 36 } },
    15: { name: "Vista desde la caseta", zone: "caseta", story: "Escritorio, computador y una ventana hacia la plaza.",
        files: { morning: "Plaza mañana/Oficina municipal con vista al parque (1).png", noon: "Plaza medio día/Oficina municipal con parque soleado.png", afternoon: "Plaza tarde/Ventana municipal al atardecer.png", night: "Plaza noche/Oficina Municipal Bajo la Luna.png" },
        chars: null },
    16: { name: "Computador", zone: "caseta", story: "El computador de la caseta.", single: "Recorrido/16 Computador.png", chars: null },
    17: { name: "Edificio de Pipe", zone: "casa", story: "La fachada de ladrillo del edificio. Afuera, el barrio.",
        files: { morning: "Plaza mañana/Entrada de Ladrillo al Amanecer.png", noon: "Plaza medio día/Entrada de Ladrillo con Flores y Sombras.png", afternoon: "Plaza tarde/Entrada al atardecer con flores rosas.png", night: "Plaza noche/Entrada nocturna con flores y luces cálidas.png" } },
    18: { name: "Habitación", zone: "casa", story: "La pieza de Pipe y Lily.", room: true,
        files: { morning: "Plaza mañana/Copia de Copia de Copia de Habitación retro acogedora con rincón para mascotas.png", noon: "Plaza medio día/Copia de Copia de Habitación retro acogedora con rincón para mascotas.png", afternoon: "Plaza tarde/Habitación retro acogedora con rincón para mascotas.png", night: "Plaza noche/Copia de Habitación retro acogedora con rincón para mascotas.png" },
        chars: { x: 62, b: 5, h: 40, noDog: true } }
};
const exits = {
    18: [17], 17: [18, 3], 3: [17, 1, 14], 1: [3, 2, 13], 2: [1, 7], 13: [1, 7],
    7: [2, 13, 8, 9, 4], 8: [7], 9: [7, 10, 11, 12], 10: [9], 11: [9], 12: [9],
    4: [7, 5], 5: [4, 6], 6: [5], 14: [3, 15], 15: [14, 16], 16: [15]
};
const zones = {
    casa: "Casa de Pipe", entrada: "Entradas de la plaza", centro: "Centro y fuente",
    juegos: "Juegos infantiles", izquierda: "Zona izquierda", caseta: "Caseta municipal"
};
const MAP_FILES = { morning: "Plaza mañana/Plaza mañana fuente.png", noon: "Plaza medio día/Plaza fuente.png", afternoon: "Plaza tarde/Plaza tardefuente.png", night: "Plaza noche/Plaza noche fuente.png" };

/* ---------- Lecturas de sensación (dato del juego, ilustrativo) ---------- */
const LEVELS = {
    fresco: { label: "Fresco", color: "#7db7e6" },
    templado: { label: "Templado", color: "#8bcf7a" },
    calido: { label: "Cálido", color: "#ffc857" },
    muy: { label: "Muy cálido", color: "#f28c38" }
};
const POINTS = {
    pav: { name: "Pavimento del centro", scene: 7, x: 70, y: 57, data: { morning: "templado", noon: "muy", afternoon: "muy", night: "calido" } },
    arb: { name: "Suelo bajo los árboles", scene: 7, x: 13, y: 74, data: { morning: "fresco", noon: "templado", afternoon: "calido", night: "templado" } },
    fue: { name: "Borde de la fuente", scene: 8, x: 50, y: 75, data: { morning: "fresco", noon: "templado", afternoon: "templado", night: "templado" } }
};

/* ---------- Corazones de cuidado (6 hábitos) ---------- */
const HABITS = [
    { id: "informarse", label: "Informarse", text: "Revisar la temperatura prevista para la noche." },
    { id: "sombra", label: "Sombra", text: "Preferir sombra y vegetación." },
    { id: "horario", label: "Horario", text: "Elegir el horario: evitar el sol entre las 11:00 y las 17:00." },
    { id: "superficies", label: "Superficies", text: "Tocar o revisar las superficies antes de usarlas." },
    { id: "agua", label: "Agua", text: "Llevar agua para personas y mascotas." },
    { id: "descanso", label: "Preparar el descanso", text: "Ventilar cuando afuera está más fresco, usar ropa de cama liviana y reducir fuentes de calor." }
];

/* ---------- Misiones ---------- */
const missions = [
    { id: 1, time: "morning", title: "Conoce el calor urbano", goal: "Conoce el territorio, aprende a usar el celular y haz las primeras lecturas.",
        steps: [
            { id: "phone", text: "Revisa el celular sobre el velador.", target: [18] },
            { id: "sign", text: "Sal a la plaza y lee el cartel de la plaza.", target: [13] },
            { id: "readings", text: "Haz tres lecturas: pavimento y suelo bajo los árboles (centro) y borde de la fuente.", target: [7, 8] },
            { id: "predict", text: "En la fuente: ¿qué superficie estará más caliente al mediodía?", target: [8] }
        ] },
    { id: 2, time: "noon", title: "Detectives del entorno", goal: "Comprueba tu predicción, revisa los juegos y encuentra sombra.",
        steps: [
            { id: "readings", text: "Repite las tres lecturas en el centro y la fuente.", target: [7, 8] },
            { id: "slide", text: "Ve a los juegos y revisa el resbalín.", target: [12] },
            { id: "sign10", text: "Lee el cartel de los juegos infantiles.", target: [10] },
            { id: "shades", text: "Encuentra 3 lugares con sombra en la zona izquierda.", target: [4, 5, 6] }
        ] },
    { id: 3, time: "afternoon", title: "Cuida a Lily", goal: "Elige un camino seguro para Lily, dale agua y averigua qué es una noche cálida.",
        steps: [
            { id: "readings", text: "Haz las lecturas de la tarde en el centro y la fuente.", target: [7, 8] },
            { id: "route", text: "En el centro, decide por dónde pasear con Lily.", target: [7] },
            { id: "water", text: "Dale agua a Lily en la banca de la zona izquierda.", target: [6] },
            { id: "computer", text: "Entra a la caseta municipal y lee el computador.", target: [16] }
        ] },
    { id: 4, time: "night", title: "Noches cálidas", goal: "Comprueba que el calor sigue de noche y prepara la pieza para dormir.",
        steps: [
            { id: "readings", text: "Haz las lecturas de la noche en el centro y la fuente.", target: [7, 8] },
            { id: "wall", text: "Vuelve a casa y toca el muro de ladrillo.", target: [17] },
            { id: "room", text: "Prepara la pieza para dormir.", target: [18] },
            { id: "tonight", text: "Elige qué harás esta noche.", target: [18] }
        ] }
];

const ROOM_DECISIONS = [
    { id: "ventana", title: "Ventana", options: [
        { text: "Abrirla ahora que afuera refresca", ok: true, say: "Entra aire más fresco. Buena idea." },
        { text: "Dejarla cerrada", ok: false, say: "Cerrada, el calor del día se queda adentro." }] },
    { id: "luces", title: "Luces", options: [
        { text: "Apagar lo que no se usa", ok: true, say: "Menos aparatos encendidos, menos calor." },
        { text: "Dejar todo encendido", ok: false, say: "Las luces y aparatos también suman calor." }] },
    { id: "cama", title: "Cama", options: [
        { text: "Sábana liviana", ok: true, say: "Liviana para una noche cálida." },
        { text: "Frazada", ok: false, say: "Con frazada va a costar dormir." }] },
    { id: "agua", title: "Agua a mano", options: [
        { text: "Sí, para los dos", ok: true, say: "Agua cerca para Pipe y para Lily." },
        { text: "No hace falta", ok: false, say: "De noche también nos hidratamos." }] },
    { id: "lily", title: "Cama de Lily", options: [
        { text: "En el lugar más fresco", ok: true, say: "Lily lo agradece." },
        { text: "Sobre el sofá con manta", ok: false, say: "Con manta, Lily va a pasar calor." }] },
    { id: "ventilador", title: "Ventilador", options: [
        { text: "Con la ventana abierta", ok: true, say: "Mueve el aire más fresco de afuera." },
        { text: "Con todo cerrado", ok: false, say: "Sin aire fresco, solo mueve el aire caliente." }] }
];
const TONIGHT = ["Ventilar cuando refresque", "Dejar agua a mano", "Cambiar la ropa de cama", "Revisar la temperatura de la noche"];

/* ---------- Mapa caminable (plano aéreo original, grilla de 32 px) ---------- */
const TILE = 32, MAP_W = 48, MAP_H = 32;
const WALK = [
    "################################################",
    "################################################",
    "################################################",
    "######################......####################",
    "########################..########.#############",
    "########################..########.#############",
    "################.#######..########.#############",
    "################.#######..########.#############",
    "################.#######..########.#############",
    "################.#######..########.#############",
    "################.#######..########.#############",
    "################.####.........####.#############",
    "################.####.#######.####.#############",
    "################.####.#######.####.#############",
    "################.####.#######.####.#############",
    "################......#######......#############",
    "################.####.#######.####.#############",
    "################.####.#######.####.#############",
    "################.####.#######.####.#############",
    "################.####.........####.#############",
    "################.#################.#############",
    "################.#################.#############",
    "################.#################.##.##########",
    "################.#################.##.##########",
    "################.#################.##.##########",
    "############.............................#######",
    "################.###############################",
    "################.###############################",
    "########..................######################",
    "################..##############################",
    "################################################",
    "################################################"
];
/* Puertas de cada lugar sobre el plano (casilla x, y) */
const POIS = {
    17: { x: 17, y: 29 }, 2: { x: 16, y: 27 }, 1: { x: 19, y: 25 }, 13: { x: 22, y: 25 },
    6: { x: 16, y: 20 }, 4: { x: 18, y: 15 }, 5: { x: 16, y: 10 },
    7: { x: 25, y: 11 }, 8: { x: 25, y: 19 },
    9: { x: 25, y: 7 }, 10: { x: 24, y: 4 }, 11: { x: 22, y: 3 }, 12: { x: 27, y: 3 },
    3: { x: 33, y: 15 }, 14: { x: 37, y: 22 }
};
const PARENT = { 18: 17, 15: 14, 16: 14 };

/* Casillas bajo la copa de los árboles (sombra) */
const SHADE = new Set();
const shadeRect = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) SHADE.add(`${x},${y}`); };
shadeRect(16, 6, 16, 24); shadeRect(17, 15, 20, 15); shadeRect(21, 12, 21, 18); shadeRect(29, 16, 29, 18); shadeRect(34, 4, 34, 10);
const inShade = (x, y) => SHADE.has(`${x},${y}`);
/* Calor de Lily por paso: [al sol, a la sombra] según la hora */
const HEAT_STEP = { morning: [1, -2], noon: [3, -3], afternoon: [2, -3], night: [1, -3] };
const WATER_MAX = 3;
/* Objetos educativos escondidos en la plaza (arte original del panel de objetos) */
const COLLECT = [
    { id: "termometro", x: 29, y: 13, img: "obj-termometro.png", name: "Termómetro", text: "Un termómetro mide la temperatura del aire. Pero lo que sentimos también depende del sol directo, del viento y del suelo que pisamos." },
    { id: "sombra", x: 16, y: 13, img: "obj-sombra.png", name: "Sombra", text: "Bajo un árbol grande el suelo se calienta mucho menos que el pavimento al sol. Además, las hojas refrescan el aire al evaporar agua." },
    { id: "reloj", x: 34, y: 6, img: "obj-reloj.png", name: "Reloj", text: "El calor se acumula durante el día: las horas más calurosas suelen llegar a media tarde, no justo al mediodía." },
    { id: "calor", x: 30, y: 25, img: "obj-calor.png", name: "Calor", text: "El asfalto y el cemento guardan el calor del sol y lo sueltan de noche. Por eso la ciudad tarda tanto en enfriarse." },
    { id: "agua", x: 12, y: 25, img: "obj-agua.png", name: "Agua", text: "Con calor hay que tomar agua seguido, aunque no tengas sed. ¡Lily también la necesita! (+1 botella)" }
];
const collectAt = (x, y) => COLLECT.find((c) => c.x === x && c.y === y && !state.found.includes(c.id));
const rootOf = (id) => PARENT[id] || id;
const SUBLINKS = {
    17: [{ to: 18, label: "Subir a la pieza" }],
    14: [{ to: 15, label: "Entrar a la caseta" }],
    15: [{ to: 16, label: "Acercarse al computador" }, { to: 14, label: "Salir de la caseta" }],
    16: [{ to: 15, label: "Volver a la oficina" }]
};
const walkable = (x, y) => y >= 0 && y < MAP_H && x >= 0 && x < MAP_W && WALK[y][x] === ".";
const poiAt = (x, y) => Object.entries(POIS).find(([, p]) => p.x === x && p.y === y)?.[0];

/* ---------- Estado ---------- */
const STORAGE_KEY = "solsticio-partida-v3";
const CLIMATE_KEY = "solsticio-climate-v1";
const freshState = () => ({
    v: 3, started: false, introDone: false, scene: 18, inScene: 18,
    pos: { x: 17, y: 29, dir: "up", face: "left" }, lily: { x: 16, y: 29, face: "right" },
    time: "morning", mission: 1, step: 0, hearts: {}, readings: {}, prediction: null, shades: [], cards: [],
    mapUnlocked: false, visited: [18], seen: {}, decisions: {}, roomDone: false, finalAction: null,
    finished: false, free: false, heat: 0, water: 2, found: [], settings: { size: "m", reduce: false, sound: true, music: true, arrows: true }
});
let state = loadState();
let screen = "home";
let busy = false;

function loadState() {
    try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
        if (raw && raw.v === 3) return { ...freshState(), ...raw, settings: { ...freshState().settings, ...(raw.settings || {}) } };
    } catch (error) { console.warn("No se pudo leer la partida", error); }
    return freshState();
}
function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (error) { toast("No fue posible guardar el progreso en este dispositivo."); }
}
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const reduce = () => state.settings.reduce;
const wait = (ms) => new Promise((r) => setTimeout(r, reduce() ? Math.min(ms, 200) : ms));
const mission = () => missions[state.mission - 1];
const step = () => (state.finished ? null : mission()?.steps[state.step]);
const stepIs = (id) => step()?.id === id;
const esc = (t) => { const d = document.createElement("div"); d.textContent = t ?? ""; return d.innerHTML; };

/* ---------- Disposición: vertical / horizontal ---------- */
function applyLayout() {
    const forced = window.SOLSTICIO_LAYOUT || "auto";
    const landscape = forced === "landscape" || (forced === "auto" && window.innerWidth > window.innerHeight && window.innerHeight < 900);
    document.documentElement.classList.toggle("layout-landscape", landscape);
    document.documentElement.classList.toggle("layout-portrait", !landscape);
    requestAnimationFrame(layoutWorld);
}

/* ---------- Pantallas ---------- */
function showScreen(name) {
    screen = name;
    const inGame = ["explore", "missions", "map", "diary", "settings"].includes(name);
    $("#game-shell").hidden = !inGame;
    $$(".app > .screen").forEach((s) => s.classList.toggle("active", s.dataset.screen === name));
    $$(".game-main .screen").forEach((s) => s.classList.toggle("active", s.dataset.screen === name));
    $$(".bottom-nav button").forEach((b) => b.classList.toggle("active", b.dataset.nav === name));
    if (name === "missions") renderMissions();
    if (name === "map") renderMap();
    if (name === "diary") { renderDiary(); $("#dot-diary").hidden = true; }
    if (name === "explore") { renderExplore(); requestAnimationFrame(layoutWorld); }
    window.scrollTo({ top: 0, behavior: "instant" });
}

/* ---------- Encabezado: corazones y momento del día ---------- */
function renderHearts() {
    $("#hearts").innerHTML = HABITS.map((h) => `<img src="${UI}corazon.png" class="${state.hearts[h.id] ? "on" : ""}" alt="${h.label}${state.hearts[h.id] ? " (ganado)" : ""}" title="${h.label}">`).join("");
}
function renderTime() {
    syncAmbience();
    const unlockedUpTo = state.finished ? 3 : TIMES.indexOf(mission().time);
    $("#time-control").innerHTML = TIMES.map((t, i) => {
        const locked = i > unlockedUpTo;
        const active = t === state.time;
        const clickable = state.free && !locked;
        return `<button type="button" data-time="${t}" class="${active ? "active" : ""} ${locked ? "locked" : ""}" ${clickable ? "" : "disabled"} aria-pressed="${active}">
            ${locked ? `<img src="${UI}ico-bloqueado.png" alt="">` : `<span>${TIME_INFO[t].icon}</span>`}${TIME_INFO[t].label}</button>`;
    }).join("");
}
function award(id) {
    if (state.hearts[id]) return;
    state.hearts[id] = true; save(); renderHearts();
    const h = HABITS.find((x) => x.id === id);
    toast(`♥ Corazón ganado: ${h.label}`);
    Sound.heart();
    $(`#hearts img[title="${h.label}"]`)?.classList.add("pop");
    bubble("¡GENIAL!", "pipe", 1800);
}
function addCard(id, title, text) {
    if (state.cards.some((c) => c.id === id)) return;
    state.cards.push({ id, title, text }); save();
    $("#dot-diary").hidden = false;
}

/* ---------- Paso de misión (visible en el mapa y en la escena) ---------- */
function stepTexts() {
    const cur = step();
    if (!cur) return [state.finished ? "RECORRIDO LIBRE" : "", state.finished ? "Día completo. Cambia el momento del día y recorre la plaza." : ""];
    let extra = "";
    if (cur.id === "readings") {
        const r = state.readings[state.time] || {};
        extra = ` (${Object.keys(POINTS).filter((k) => r[k]).length}/3)`;
    }
    if (cur.id === "shades") extra = ` (${state.shades.length}/3)`;
    return [`MISIÓN ${state.mission} · ${TIME_INFO[mission().time].label.toUpperCase()} · PASO ${state.step + 1}/${mission().steps.length}`, cur.text + extra];
}
let lastStepText = null;
function renderStep() {
    const [label, text] = stepTexts();
    $("#mission-step-label").textContent = label; $("#mission-step-text").textContent = text;
    $("#scene-step-label").textContent = label; $("#scene-step-text").textContent = text;
    $("#objective").hidden = $("#scene-objective").hidden = !label;
    // Cuando hay algo nuevo que hacer, el objetivo se muestra unos segundos y se vuelve a recoger
    if (text && text !== lastStepText) { lastStepText = text; showObjective(6000); }
}
function showObjective(ms = 6000) {
    clearTimeout(showObjective.t);
    $$(".objective").forEach((o) => o.classList.add("open"));
    if (ms) showObjective.t = setTimeout(() => $$(".objective").forEach((o) => o.classList.remove("open")), ms);
    requestAnimationFrame(onTileBanner);
}
function toggleObjective() {
    const open = !$("#objective").classList.contains("open");
    clearTimeout(showObjective.t);
    $$(".objective").forEach((o) => o.classList.toggle("open", open));
    requestAnimationFrame(onTileBanner);
}
function onTileBanner() {
    const obj = $("#objective"), banner = $("#place-banner");
    if (!banner.hidden) banner.style.top = `${obj.offsetTop + obj.offsetHeight + 8}px`;
}
function pendingTargets() {
    const cur = step();
    if (!cur) return [];
    if (cur.id === "readings") {
        const r = state.readings[state.time] || {};
        return [...new Set(Object.entries(POINTS).filter(([k]) => !r[k]).map(([, p]) => p.scene))];
    }
    if (cur.id === "shades") return cur.target.filter((s) => !state.shades.includes(s));
    return cur.target;
}
const targetPois = () => [...new Set(pendingTargets().map(rootOf))];

/* ---------- Mundo: plano caminable ---------- */
let TS = 40;           // tamaño en pantalla de una casilla
const STEP_MS = 190;
let moving = false, heldDir = null, autoPath = null, walkFrame = 0, dogFrame = 0, lilyPose = null, heatEvent = false;
// walking: hay un recorrido en curso (evita que se junten varios y Pipe salga corriendo)
// joyAlt: con la perilla en diagonal, la otra dirección para seguir si la principal está bloqueada
let walking = false, joyAlt = null;
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const walkFrames = {
    human: ["human-walk-1.png", "human-walk-2.png", "human-walk-3.png", "human-walk-4.png", "human-walk-5.png", "human-walk-6.png", "human-walk-7.png"],
    dog: ["dog-walk-1.png", "dog-walk-2.png", "dog-walk-3.png", "dog-walk-4.png", "dog-walk-5.png"]
};
const ACTION_SIZES = { "pipe-agachado": 0.76, "pipe-dando-agua": 0.8, "pipe-celular": 0.86, "pipe-bebiendo": 0.92, "pipe-mochila": 1, "pipe-mapa": 0.92, "pipe-senaletica": 1 };

function layoutWorld() {
    const world = $("#world");
    if (!world || $("#game-shell").hidden || world.offsetParent === null) return;
    const W = world.clientWidth, H = world.clientHeight;
    if (!W || !H) return;
    // Casillas algo más pequeñas: se ve más plaza alrededor de Pipe y Lily
    const ideal = W > H ? H / 9.5 : W / 9.5;
    TS = Math.round(Math.max(28, Math.min(60, ideal)));
    const map = $("#world-map");
    map.style.width = `${MAP_W * TS}px`; map.style.height = `${MAP_H * TS}px`;
    $("#world-camera").style.width = `${MAP_W * TS}px`; $("#world-camera").style.height = `${MAP_H * TS}px`;
    world.style.setProperty("--ts", `${TS}px`);
    placeActors(true);
    renderPois();
}
window.addEventListener("resize", () => requestAnimationFrame(fitScene));
function renderWorldMap() {
    const src = PIX + MAP_FILES[state.time];
    if ($("#world-map").getAttribute("src") !== src) $("#world-map").src = src;
    $("#world").dataset.time = state.time;
}
function placeActor(el, x, y) {
    el.style.left = `${x * TS + TS / 2}px`;
    el.style.top = `${(y + 1) * TS - TS * 0.12}px`;
    el.style.zIndex = String(10 + y * 2);
}
function placeActors(instant = false) {
    const pipe = $("#actor-pipe"), lily = $("#actor-lily"), cam = $("#world-camera");
    [pipe, lily, cam].forEach((el) => el.classList.toggle("instant", instant));
    placeActor(pipe, state.pos.x, state.pos.y);
    placeActor(lily, state.lily.x, state.lily.y);
    lily.style.zIndex = String(9 + state.lily.y * 2);
    updateCamera();
    if (instant) requestAnimationFrame(() => [pipe, lily, cam].forEach((el) => el.classList.remove("instant")));
    poseIdle();
}
function updateCamera() {
    const world = $("#world");
    const W = world.clientWidth, H = world.clientHeight;
    const px = state.pos.x * TS + TS / 2, py = state.pos.y * TS + TS / 2;
    const cx = Math.max(0, Math.min(MAP_W * TS - W, px - W / 2));
    const cy = Math.max(0, Math.min(MAP_H * TS - H, py - H * (W > H ? 0.6 : 0.5)));   // deja a Pipe bajo el panel de objetivo
    $("#world-camera").style.transform = `translate(${-Math.round(cx)}px, ${-Math.round(cy)}px)`;
    world.dataset.cx = cx; world.dataset.cy = cy;
    updateEdgePin(cx, cy, W, H);
}
// drawn = hacia dónde mira el dibujo original (Pipe camina mirando a la derecha; Lily, a la izquierda)
function setFace(img, face, drawn = "left") { img.classList.toggle("flip", face !== drawn); }
function poseIdle() {
    if (moving) return;
    const pipe = $("#pipe-img"), dog = $("#lily-img");
    pipe.style.height = "";
    if (state.pos.dir === "down") { pipe.src = FRAMES + "human-idle.png"; setFace(pipe, "left"); }
    else { pipe.src = FRAMES + "human-turn.png"; setFace(pipe, state.pos.dir === "up" ? state.pos.face : state.pos.dir, "right"); }
    if (lilyPose) dog.src = FRAMES + lilyPose;
    else dog.src = FRAMES + (state.heat >= 60 ? "dog-interact.png" : "dog-idle.png");   // lengua afuera = jadea
    setFace(dog, "left");
    dog.classList.toggle("resting", dog.src.endsWith("dog-rest.png"));
    $("#lily-alert").hidden = state.heat < 80 || !!lilyPose;
}
function renderPois() {
    const box = $("#world-pois");
    const targets = targetPois();
    box.innerHTML = Object.entries(POIS).map(([id, p]) => {
        const target = targets.includes(Number(id));
        const visited = state.visited.includes(Number(id));
        return `<button type="button" class="poi ${target ? "target" : ""} ${visited ? "visited" : ""}" data-poi="${id}"
            style="left:${p.x * TS + TS / 2}px;top:${p.y * TS + TS / 2}px" aria-label="${esc(scenes[id].name)}">
            <img src="${UI}${target ? "ico-ubicacion.png" : "ico-examinar.png"}" alt=""></button>`;
    }).join("") + COLLECT.filter((c) => !state.found.includes(c.id)).map((c) =>
        `<img class="collect" src="${UI}${c.img}" alt="${esc(c.name)}" style="left:${c.x * TS + TS / 2}px;top:${c.y * TS + TS / 2}px">`).join("");
    updateCamera();
}
function updateEdgePin(cx, cy, W, H) {
    const pin = $("#edge-pin");
    const targets = targetPois().map((id) => POIS[id]).filter(Boolean);
    if (!targets.length || state.inScene) { pin.hidden = true; return; }
    const t = targets.sort((a, b) => (Math.abs(a.x - state.pos.x) + Math.abs(a.y - state.pos.y)) - (Math.abs(b.x - state.pos.x) + Math.abs(b.y - state.pos.y)))[0];
    const sx = t.x * TS + TS / 2 - cx, sy = t.y * TS + TS / 2 - cy;
    const m = 30;
    if (sx > m && sx < W - m && sy > m + 60 && sy < H - m) { pin.hidden = true; return; }
    pin.hidden = false;
    pin.style.left = `${Math.max(m, Math.min(W - m, sx))}px`;
    pin.style.top = `${Math.max(m + 64, Math.min(H - m - 10, sy))}px`;
}

/* Movimiento por casillas, con Lily siguiendo a Pipe */
function canControl() {
    return screen === "explore" && !state.inScene && !busy && $("#dialog-box").hidden && !$("#choice-dialog").open && $("#game-menu").hidden;
}
async function stepTo(dir) {
    const p = state.pos; const [dx, dy] = DIRS[dir];
    p.dir = dir; if (dx) p.face = dx < 0 ? "left" : "right";
    const nx = p.x + dx, ny = p.y + dy;
    if (!walkable(nx, ny)) { poseIdle(); return false; }
    const prev = { x: p.x, y: p.y };
    const lilyDx = prev.x - state.lily.x;
    if (lilyDx) state.lily.face = lilyDx < 0 ? "left" : "right";
    if (state.lily.x !== prev.x || state.lily.y !== prev.y) { state.lily.x = prev.x; state.lily.y = prev.y; }
    p.x = nx; p.y = ny;
    moving = true;
    const pipe = $("#pipe-img"), dog = $("#lily-img");
    pipe.style.height = "";
    setFace(pipe, p.face, "right"); setFace(dog, state.lily.face, "left");
    const frame = () => {
        pipe.src = FRAMES + walkFrames.human[walkFrame++ % 7];
        dog.src = FRAMES + walkFrames.dog[dogFrame++ % 5];
    };
    frame();
    Sound.step();
    const t = setTimeout(frame, STEP_MS / 2);
    placeActor($("#actor-pipe"), p.x, p.y);
    placeActor($("#actor-lily"), state.lily.x, state.lily.y);
    updateCamera();
    await new Promise((r) => setTimeout(r, STEP_MS));
    clearTimeout(t);
    moving = false;
    const [sun, shade] = HEAT_STEP[state.time];
    changeHeat(inShade(p.x, p.y) ? shade : sun);
    onTile();
    const obj = collectAt(p.x, p.y);
    if (obj) { heldDir = null; autoPath = null; setTimeout(() => pickUp(obj), 30); }
    return true;
}
async function walkLoop() {
    // Un solo recorrido a la vez: antes, al chocar con una pared, cada movimiento del dedo
    // (o cada repetición de la flecha) abría otro recorrido y al liberarse caminaban todos juntos.
    if (walking || moving) return;
    walking = true;
    try {
        while (canControl() && (heldDir || autoPath?.length)) {
            const dir = heldDir || autoPath.shift();
            let ok = await stepTo(dir);
            // Perilla en diagonal contra una pared: deslizarse por la otra dirección
            if (!ok && joyAlt && heldDir === dir) {
                const [ax, ay] = DIRS[joyAlt];
                if (walkable(state.pos.x + ax, state.pos.y + ay)) ok = await stepTo(joyAlt);
            }
            // Contra una pared: esperar un momento (antes se repetía sin pausa y congelaba el juego)
            if (!ok) { autoPath = null; await new Promise((r) => setTimeout(r, STEP_MS)); }
        }
    } finally {
        walking = false;
    }
    autoPath = null;
    poseIdle();
    save();
}
function findPath(tx, ty) {
    const key = (x, y) => `${x},${y}`;
    const start = key(state.pos.x, state.pos.y);
    const prev = { [start]: null }; const q = [[state.pos.x, state.pos.y]];
    while (q.length) {
        const [x, y] = q.shift();
        if (x === tx && y === ty) {
            const path = []; let k = key(x, y);
            while (prev[k]) { path.unshift(prev[k].dir); k = prev[k].from; }
            return path;
        }
        for (const [dir, [dx, dy]] of Object.entries(DIRS)) {
            const nx = x + dx, ny = y + dy, nk = key(nx, ny);
            if (!walkable(nx, ny) || nk in prev) continue;
            prev[nk] = { from: key(x, y), dir }; q.push([nx, ny]);
        }
    }
    return null;
}
function nearestWalkable(tx, ty) {
    let best = null, bd = 1e9;
    for (let y = Math.max(0, ty - 3); y <= Math.min(MAP_H - 1, ty + 3); y++)
        for (let x = Math.max(0, tx - 3); x <= Math.min(MAP_W - 1, tx + 3); x++)
            if (walkable(x, y)) { const d = Math.abs(x - tx) + Math.abs(y - ty); if (d < bd) { bd = d; best = [x, y]; } }
    return best;
}
function walkTo(tx, ty) {
    if (!canControl()) return;
    const goal = walkable(tx, ty) ? [tx, ty] : nearestWalkable(tx, ty);
    if (!goal) return;
    const path = findPath(goal[0], goal[1]);
    if (!path || !path.length) { if (path) tryEnter(); return; }
    autoPath = path;
    walkLoop();
}
function onTile() {
    const id = poiAt(state.pos.x, state.pos.y);
    const a = $("#a-button"), banner = $("#place-banner");
    const targets = targetPois();
    if (id) {
        a.disabled = false;
        $("#a-label").textContent = "Entrar";
        banner.textContent = scenes[id].name;
        banner.hidden = false;
        onTileBanner();   // siempre bajo el panel de objetivo
        $("#pipe-alert").hidden = !targets.includes(Number(id));
        $("#explore-title").textContent = scenes[id].name;
        $("#location-zone").textContent = zones[scenes[id].zone].toUpperCase();
    } else {
        a.disabled = false;
        $("#a-label").textContent = "Lily";
        banner.hidden = true;
        $("#pipe-alert").hidden = true;
        $("#explore-title").textContent = "Plaza Ambrosio del Río";
        $("#location-zone").textContent = `PROVIDENCIA · ${TIME_INFO[state.time].label.toUpperCase()} ${TIME_INFO[state.time].clock}`;
    }
}
function renderLilyHud() {
    syncAmbience();
    const h = Math.max(0, Math.min(100, Math.round(state.heat)));
    $("#heat-fill").style.width = `${h}%`;
    $("#lily-meter").classList.toggle("hot", h >= 60);
    $("#lily-meter").classList.toggle("danger", h >= 80);
    $(".heat-bar").setAttribute("aria-valuenow", h);
    $("#water-count").textContent = state.water;
}
function tryEnter() {
    const id = poiAt(state.pos.x, state.pos.y);
    if (id && canControl()) enterScene(Number(id));
}

/* ---------- Lily: calor, agua y cariño ---------- */
function changeHeat(delta) {
    const before = state.heat;
    state.heat = Math.max(0, Math.min(100, state.heat + delta));
    renderLilyHud();
    if (!moving) poseIdle();
    if (state.heat >= 60 && before < 60 && !state.seen.calor60) {
        state.seen.calor60 = true;
        bubble("¡GUAU!", "lily", 1500);
        toast("Lily empieza a jadear: busquen sombra o denle agua.");
    }
    if (state.heat >= 80 && before < 80) Sound.alert();
    if (state.heat >= 100 && !heatEvent) {
        heatEvent = true; heldDir = null; autoPath = null;
        setTimeout(lilyExhausted, STEP_MS + 40);
    }
}
function nearestShade() {
    const key = (x, y) => `${x},${y}`;
    const seen = new Set([key(state.pos.x, state.pos.y)]); const q = [[state.pos.x, state.pos.y]];
    while (q.length) {
        const [x, y] = q.shift();
        if (inShade(x, y)) return [x, y];
        for (const [dx, dy] of Object.values(DIRS)) {
            const nx = x + dx, ny = y + dy;
            if (walkable(nx, ny) && !seen.has(key(nx, ny))) { seen.add(key(nx, ny)); q.push([nx, ny]); }
        }
    }
    return null;
}
async function lilyExhausted() {
    if (screen !== "explore" || state.inScene) { heatEvent = false; return; }
    while (busy || moving) await wait(120);
    busy = true;
    lilyPose = "dog-rest.png"; poseIdle();
    await say([
        { who: "Narración", text: "Lily se echa en el suelo, jadeando. ¡Tiene demasiado calor para seguir caminando!" },
        { who: "Pipe", text: "¡Lily! Tranquila, ya te ayudo." }
    ]);
    if (state.water > 0) {
        state.water -= 1;
        pipeAction("pipe-dando-agua", 2400);
        lilyPose = "dog-interact.png"; poseIdle();
        await say([{ who: "Pipe", text: "Toma, bebe despacito. Con calor hay que darle agua seguido.", pose: "pipe-dando-agua" }]);
        state.heat = 40;
    } else {
        const spot = nearestShade();
        await shutter(() => {
            if (spot) {
                state.pos.x = spot[0]; state.pos.y = spot[1]; state.pos.dir = "down";
                const n = Object.values(DIRS).map(([dx, dy]) => [spot[0] + dx, spot[1] + dy]).find(([x, y]) => walkable(x, y));
                if (n) { state.lily.x = n[0]; state.lily.y = n[1]; }
            }
            placeActors(true); onTile();
        });
        await say([{ who: "Pipe", text: "No me queda agua... La traje en brazos a la sombra. Aquí el suelo está más fresco. En casa o en la caseta municipal puedo rellenar las botellas." }]);
        state.heat = 50;
    }
    lilyPose = null; heatEvent = false; busy = false;
    save(); renderLilyHud(); poseIdle();
}
async function openLilyMenu() {
    if (!canControl()) return;
    const shade = inShade(state.lily.x, state.lily.y) || inShade(state.pos.x, state.pos.y);
    const o = await ask({
        who: "Lily", label: "LILY", evaluate: false,
        title: state.heat >= 60 ? "Lily jadea con la lengua afuera. ¿Qué hacemos?" : "Lily te mira moviendo la cola. ¿Qué hacemos?",
        options: [
            { text: "Acariciarla", act: "pet", silent: true },
            { text: state.water ? `Darle agua (quedan ${state.water})` : "Darle agua (no queda)", act: "water", silent: true },
            { text: shade ? "Descansar a la sombra" : "Descansar aquí", act: "rest", silent: true },
            { text: "Seguir caminando", act: "none", silent: true }
        ]
    });
    busy = true;
    try {
        if (o.act === "pet") {
            pipeAction("pipe-agachado", 2000);
            lilyPose = "dog-interact.png"; poseIdle();
            bubble("¡GUAU!", "lily", 1600);
            const lines = ["¡Buena chica, Lily!", "¿Quién es la mejor compañera? ¡Tú!", "Gracias por acompañarme, Lily."];
            await say([{ who: "Pipe", text: lines[Math.floor(Math.random() * lines.length)], pose: "pipe-agachado" }]);
        } else if (o.act === "water") {
            if (state.water > 0) {
                state.water -= 1;
                pipeAction("pipe-dando-agua", 2200);
                lilyPose = "dog-interact.png"; poseIdle();
                bubble("¡GRACIAS!", "pipe", 1600);
                const was = state.heat;
                changeHeat(-45);
                await say([{ who: "Pipe", text: was >= 40 ? "Toma, Lily. Así se refresca por dentro." : "Toma un poquito. Mejor tomar agua antes de tener mucha sed.", pose: "pipe-dando-agua" }]);
            } else {
                await say([{ who: "Pipe", text: "Se acabó el agua. Puedo rellenar las botellas en casa o en la caseta municipal... ¡o buscar la botella perdida en la plaza!" }]);
            }
        } else if (o.act === "rest") {
            lilyPose = "dog-rest.png"; poseIdle();
            await wait(900);
            if (shade) {
                changeHeat(-35);
                await say([{ who: "Narración", text: "Lily se echa a la sombra y respira más tranquila. Bajo los árboles el suelo está mucho más fresco." }]);
            } else {
                changeHeat(state.time === "night" ? -10 : -5);
                await say([{ who: "Pipe", text: state.time === "night"
                    ? "Aunque ya es de noche, el pavimento todavía guarda el calor del día. Bajo los árboles se descansa mejor."
                    : "Aquí el pavimento quema. Busquemos un árbol: a la sombra descansa mucho mejor." }]);
            }
        }
    } finally {
        lilyPose = null; busy = false;
        save(); renderLilyHud(); poseIdle();
    }
}
async function pickUp(obj) {
    while (busy || moving) await wait(120);
    if (state.found.includes(obj.id)) return;
    busy = true;
    state.found.push(obj.id);
    if (obj.id === "agua") state.water = Math.min(WATER_MAX, state.water + 1);
    save(); renderPois(); renderLilyHud();
    Sound.found();
    bubble("¡GENIAL!", "pipe", 1600);
    await new Promise((resolve) => {
        const pop = $("#reading-pop");
        pop.innerHTML = `<div class="reading-card-big find-card">
            <p class="pixel-label">Objeto encontrado · ${state.found.length} de ${COLLECT.length}</p>
            <div class="reading-head"><img class="find-img" src="${UI}${obj.img}" alt=""></div>
            <h3>${esc(obj.name)}</h3>
            <p class="find-text">${esc(obj.text)}</p>
            <button class="img-button" type="button" id="reading-ok"><img src="${UI}btn-aceptar.png" alt="Aceptar"></button>
        </div>`;
        pop.hidden = false;
        $("#reading-ok").addEventListener("click", () => { pop.hidden = true; resolve(); }, { once: true });
    });
    if (state.found.length === COLLECT.length) {
        await say([{ who: "Pipe", text: "¡Encontramos los 5 objetos escondidos de la plaza! Quedaron todos en el Diario.", bubble: "¡GENIAL!" }]);
    }
    busy = false;
}
/* A la sombra y sin caminar, Lily se va refrescando */
setInterval(() => {
    if (screen !== "explore" || state.inScene || moving || busy || heatEvent || !state.heat) return;
    if (inShade(state.lily.x, state.lily.y) || inShade(state.pos.x, state.pos.y)) changeHeat(-2);
    else if (state.time === "morning" || state.time === "night") changeHeat(-0.5);
}, 1000);

/* ---------- Transiciones ---------- */
async function shutter(fn, title = "", hold = 1300) {
    const sh = $("#shutter");
    $("#shutter-title").innerHTML = title;
    sh.classList.toggle("with-title", !!title);
    sh.classList.toggle("stage-mode", title.includes('class="stage"'));
    sh.classList.add("closed");
    Sound.door();
    await wait(title ? 650 : 330);
    await fn?.();
    if (title) await (typeof hold === "function" ? hold() : wait(hold));
    sh.classList.remove("closed");
    await wait(330);
}

// Cambio de etapa: escena de pantalla completa. El cielo cambia de color, el sol recorre
// su arco hasta la nueva hora (de noche se esconde tras los edificios y salen la luna y
// las estrellas), el reloj avanza, las ventanas de la ciudad se encienden al anochecer
// y luego aparecen el nombre de la etapa y la misión que empieza.
const SUN_ANGLE = { morning: 152, noon: 90, afternoon: 30, night: -18 };
const clockMin = (k) => { const [h, m] = TIME_INFO[k].clock.split(":").map(Number); return h * 60 + m; };
function stageScene(from, to, doneId) {
    const t = TIME_INFO[to];
    const labels = TIMES.map((k) => {
        const cls = k === to ? "now" : TIMES.indexOf(k) < TIMES.indexOf(to) ? "past" : "";
        return `<li class="${cls}"><b>${TIME_INFO[k].label}</b>${TIME_INFO[k].clock}</li>`;
    }).join("");
    const marks = ["morning", "noon", "afternoon"].map((k) => `<i class="mark" style="--a:${SUN_ANGLE[k]}deg"></i>`).join("");
    // estrellas en posiciones fijas (siempre las mismas) con parpadeo desfasado
    const stars = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37 + 11) % 97}%;top:${(i * 23 + 7) % 52}%;--d:${(i % 7) * .35}s"></i>`).join("");
    const city = [[8, 46, 0], [13, 78, 1], [11, 58, 0], [16, 104, 1], [10, 64, 0], [14, 88, 1], [12, 52, 0], [16, 70, 1]]
        .map(([w, h, alt]) => `<b class="${alt ? "alt" : ""}" style="--w:${w}%;--h:${h}px"></b>`).join("");
    const letters = [...t.label].map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
    return `<div class="stage" data-from="${from}" data-to="${to}" style="--from:${SUN_ANGLE[from]}deg;--to:${SUN_ANGLE[to]}deg">
        <div class="st-sky from"></div><div class="st-sky to"></div>
        <div class="st-stars">${stars}</div>
        <div class="st-clouds"><i style="--y:14%;--s:34s;--o:-6s"></i><i style="--y:27%;--s:46s;--o:-26s"></i><i style="--y:8%;--s:58s;--o:-40s"></i></div>
        <div class="st-arc"></div>${marks}
        <div class="st-arm"><div class="st-body"><div class="st-rays"></div><div class="st-glow"></div><div class="st-sun"></div></div></div>
        <div class="st-moon"></div><div class="st-flash"></div>
        <div class="st-city">${city}</div><div class="st-bushes"></div><div class="st-ground"></div>
        <div class="st-done">✓ Misión ${doneId} completada</div>
        <div class="st-clock" id="st-clock">${TIME_INFO[from].clock}</div>
        <div class="st-info">
            <h2 class="st-title">${letters}</h2>
            <ul class="sky-times">${labels}</ul>
            <p class="st-next"><small>Misión ${state.mission}</small>${esc(mission().title)}</p>
            <p class="st-tap">Toca para continuar</p>
        </div></div>`;
}
// Mueve el reloj desde la hora anterior a la nueva mientras el sol avanza
function runStageClock(from, to) {
    const a = clockMin(from), b = clockMin(to), t0 = performance.now() + 700, dur = 1900;
    const tick = (now) => {
        const el = $("#st-clock"); if (!el) return;
        const k = Math.min(1, Math.max(0, (now - t0) / dur)), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        const m = Math.round((a + (b - a) * e) / 5) * 5;
        el.textContent = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
        if (k < 1) requestAnimationFrame(tick); else { el.classList.add("arrived"); Sound.yes(); }
    };
    requestAnimationFrame(tick);
}
// Espera: al menos lo que dura la animación; después se cierra al tocar o sola a los pocos segundos
function stageHold() {
    if (reduce()) return wait(1500);
    return new Promise((resolve) => {
        const sh = $("#shutter"); let done = false;
        const onKey = (e) => { if (["Enter", " ", "Escape"].includes(e.key)) { e.preventDefault(); finish(); } };
        const finish = (e) => {
            if (done) return; done = true;
            sh.removeEventListener("pointerdown", finish); document.removeEventListener("keydown", onKey, true);
            // El toque que cierra la escena no debe llegar al juego que queda debajo:
            // se descarta solo ese clic (el siguiente toque ya funciona normal)
            if (e) {
                const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); off(); };
                const off = () => document.removeEventListener("click", swallow, true);
                document.addEventListener("click", swallow, true); setTimeout(off, 450);
            }
            resolve();
        };
        // Se puede continuar tocando la pantalla o con Enter, Espacio o Escape
        setTimeout(() => { if (done) return; sh.classList.add("can-skip"); sh.addEventListener("pointerdown", finish); document.addEventListener("keydown", onKey, true); }, 2800);
        setTimeout(() => finish(), 6500);
    }).finally(() => $("#shutter").classList.remove("can-skip"));
}

/* ---------- Escenas (ilustraciones de cada lugar) ---------- */
function sceneSrc(id, time = state.time) {
    const s = scenes[id];
    return PIX + (s.single || s.files[time]);
}
async function enterScene(id, { quiet = false } = {}) {
    if ((id === 17 || id === 14) && state.water < WATER_MAX) { state.water = WATER_MAX; setTimeout(() => toast(`Botellas de agua rellenas (${WATER_MAX}/${WATER_MAX})`), 900); }
    busy = true;
    heldDir = null; autoPath = null;
    await shutter(() => {
        state.inScene = id; state.scene = id;
        if (!state.visited.includes(id)) state.visited.push(id);
        save(); renderExplore();
    });
    busy = false;
    if (!quiet) await onEnter(id);
    renderExplore();
}
async function goSub(id) {
    busy = true;
    await shutter(() => {
        state.inScene = id; state.scene = id;
        if (!state.visited.includes(id)) state.visited.push(id);
        save(); renderExplore();
    });
    busy = false;
    await onEnter(id);
    renderExplore();
}
async function exitToWorld() {
    const root = rootOf(state.inScene);
    busy = true;
    await shutter(() => {
        state.inScene = null;
        const p = POIS[root];
        state.pos.x = p.x; state.pos.y = p.y; state.pos.dir = "down";
        if (state.lily.x === p.x && state.lily.y === p.y || Math.abs(state.lily.x - p.x) + Math.abs(state.lily.y - p.y) > 1) {
            const n = Object.values(DIRS).map(([dx, dy]) => [p.x + dx, p.y + dy]).find(([x, y]) => walkable(x, y));
            if (n) { state.lily.x = n[0]; state.lily.y = n[1]; }
        }
        save(); renderExplore(); layoutWorld();
    });
    busy = false;
    onTile();
    if (root === 17 && state.mission === 1 && state.step === 1 && !state.seen.salida) {
        state.seen.salida = true; save();
        bubble("¡VAMOS!", "pipe", 1600);
        await say([{ who: "Pipe", text: "Mochila lista. El cartel de la plaza está cruzando la calle. ¡Vamos, Lily!", pose: "pipe-mochila" }]);
    }
}
function renderExplore() {
    const inScene = state.inScene;
    $("#world").hidden = !!inScene;
    $("#scene-view").hidden = !inScene;
    renderStep();
    renderTime();
    if (inScene) renderSceneView();
    else { renderWorldMap(); renderPois(); onTile(); renderLilyHud(); }
}
function renderSceneView() {
    const id = state.inScene, s = scenes[id];
    const img = $("#scene-image");
    const src = sceneSrc(id);
    if (img.getAttribute("src") !== src) { img.onload = fitScene; img.src = src; }
    requestAnimationFrame(fitScene);
    img.alt = `${s.name} en la ${TIME_INFO[state.time].label.toLowerCase()}`;
    $("#explore-title").textContent = s.name;
    $("#location-zone").textContent = zones[s.zone].toUpperCase();
    $("#ambient-chip").textContent = `${TIME_INFO[state.time].label} · ${TIME_INFO[state.time].clock}`;
    $("#scene-view").dataset.time = state.time; // color del brillo del marco en vertical
    // Lily en su cama (habitación): diseño original de los cuatro estados
    const prop = $("#scene-prop");
    if (s.room) {
        let pose = "atenta";
        if (state.time === "night") pose = state.finished || state.finalAction ? "dormida" : state.roomDone ? "descansando" : "jadeando";
        prop.src = `${ACC}lily-cama-${pose}.png`; prop.alt = `Lily en su cama: ${pose}`; prop.hidden = false;
    } else prop.hidden = true;
    renderHotspots();
    // Acciones: salir y sub-lugares
    const locked = id === 18 && stepIs("phone");
    const pend = pendingTargets();
    const leads = (to) => pend.some((t) => t === to || (SUBLINKS[to] || []).some((l) => l.to === t && l.to !== id));
    const links = (SUBLINKS[id] || []).map((l) => `<button type="button" class="exit-button ${leads(l.to) ? "target" : ""}" data-sub="${l.to}"><img src="${UI}flecha-derecha.png" alt=""><span>${esc(l.label)}</span></button>`);
    const outLabel = id === 18 ? "Salir a la calle" : "Volver al mapa";
    if (!locked) links.unshift(`<button type="button" class="exit-button out" data-out="1"><img src="${UI}flecha-izquierda.png" alt=""><span>${outLabel}</span></button>`);
    $("#scene-actions").innerHTML = links.join("");
    $("#scene-backdrop").style.backgroundImage = `url("${src}")`;
}

function fitScene() {
    const frame = $("#scene-stage"), img = $("#scene-image"), canvas = $("#scene-canvas");
    if (!frame.clientWidth) return;
    const ratio = img.naturalWidth ? img.naturalWidth / img.naturalHeight : 1.5;
    if (document.documentElement.classList.contains("layout-portrait")) return fitWindow(frame, canvas, ratio);
    let w = frame.clientWidth, h = w / ratio;
    if (h > frame.clientHeight) { h = frame.clientHeight; w = h * ratio; }
    // En vertical la ilustración quedaba muy pequeña: se agranda para llenar el alto
    // (sin recortar ni deformar) y se puede deslizar de lado a lado.
    const pan = frame.clientHeight > h * 1.3;
    if (pan) { h = Math.min(frame.clientHeight, (frame.clientWidth * 2.4) / ratio); w = h * ratio; }
    frame.classList.toggle("pan", pan && w > frame.clientWidth + 4);
    canvas.style.width = `${Math.floor(w)}px`; canvas.style.height = `${Math.floor(h)}px`;
    if (frame.classList.contains("pan")) {
        const t = $("#hotspots .hotspot.target") || $("#hotspots .hotspot");
        const fx = t ? parseFloat(t.style.left) / 100 : 0.5;
        frame.scrollLeft = Math.max(0, fx * w - frame.clientWidth / 2);
    }
}

// Vertical, diseño "Ventana": la ilustración entera dentro de un marco pixel, entre la
// misión (arriba) y los botones / diálogo (abajo), con la hora en una cinta sobre el marco.
function fitWindow(frame, canvas, ratio) {
    const view = $("#scene-view"), vr = view.getBoundingClientRect();
    frame.classList.remove("pan");
    const obj = $("#scene-objective").getBoundingClientRect();
    const chipH = $("#ambient-chip").offsetHeight || 24;
    const top = Math.max(60, obj.bottom - vr.top) + chipH + 16;
    const bottom = Math.max(132, $("#scene-actions").offsetHeight + 26);
    view.style.setProperty("--win-top", `${Math.round(top)}px`);
    view.style.setProperty("--win-bottom", `${Math.round(bottom)}px`);
    const side = 16;
    let w = frame.clientWidth - side * 2, h = w / ratio;
    const maxH = frame.clientHeight - top - bottom;
    if (h > maxH) { h = Math.max(maxH, 80); w = h * ratio; } // pantallas muy bajas: igual cabe
    canvas.style.width = `${Math.floor(w)}px`; canvas.style.height = `${Math.floor(h)}px`;
    const cr = canvas.getBoundingClientRect();
    view.style.setProperty("--ribbon-top", `${Math.round(cr.top - vr.top - chipH - 4)}px`);}
// La tarjeta de la misión se puede abrir y cerrar: volver a acomodar la ventana
if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(fitScene)).observe($("#scene-objective"));

/* ---------- Puntos interactivos dentro de la escena ---------- */
const ICONS = { examinar: "ico-examinar.png", interactuar: "ico-interactuar.png", hablar: "ico-hablar.png", lectura: "obj-termometro.png", sombra: "obj-sombra.png" };
function hotspotsFor(id) {
    const list = [];
    const cur = step();
    const m = state.mission;
    for (const [key, p] of Object.entries(POINTS)) {
        if (p.scene !== id) continue;
        const read = state.readings[state.time]?.[key];
        const wanted = cur?.id === "readings";
        if (wanted || read) list.push({ id: `read-${key}`, x: p.x, y: p.y, icon: "lectura", label: `Medir: ${p.name}`, target: wanted && !read, done: !!read, tap: () => doReading(key) });
    }
    if (id === 18 && m === 1 && stepIs("phone")) list.push({ id: "phone", x: 31, y: 50, icon: "interactuar", label: "Tomar el celular", target: true, tap: tapPhone });
    if (id === 13) list.push({ id: "sign13", x: 50, y: 70, icon: "examinar", label: "Leer el cartel", target: stepIs("sign"), tap: tapPlaza });
    if (id === 8 && stepIs("predict")) list.push({ id: "predict", x: 22, y: 30, icon: "hablar", label: "Hacer una predicción", target: true, tap: tapPredict });
    if (id === 12) list.push({ id: "slide", x: 66, y: 57, icon: "examinar", label: "Revisar el resbalín", target: stepIs("slide"), tap: tapSlide });
    if (id === 10) list.push({ id: "sign10", x: 50, y: 52, icon: "examinar", label: "Leer el cartel", target: stepIs("sign10"), tap: tapJuegos });
    const shadeSpots = { 4: { x: 30, y: 76 }, 5: { x: 44, y: 74 }, 6: { x: 28, y: 79 } };
    if (shadeSpots[id] && (stepIs("shades") || state.shades.includes(id))) {
        list.push({ id: `shade-${id}`, ...shadeSpots[id], icon: "sombra", label: "Marcar sombra", target: stepIs("shades") && !state.shades.includes(id), done: state.shades.includes(id), tap: () => tapShade(id) });
    }
    if (id === 7 && stepIs("route")) list.push({ id: "route", x: 50, y: 80, icon: "hablar", label: "¿Por dónde paseamos?", target: true, tap: tapRoute });
    if (id === 6 && stepIs("water")) list.push({ id: "water", x: 80, y: 70, icon: "interactuar", label: "Dar agua a Lily", target: true, tap: tapWater });
    if (id === 16) list.push({ id: "pc16", x: 50, y: 72, icon: "interactuar", label: "Leer «Noches cálidas»", target: stepIs("computer"), tap: tapComputer });
    if (id === 17 && (stepIs("wall") || (m === 4 && state.step > 1))) list.push({ id: "wall", x: 22, y: 45, icon: "interactuar", label: "Tocar el muro", target: stepIs("wall"), tap: tapWall });
    if (id === 18 && (stepIs("room") || stepIs("tonight"))) list.push({ id: "room", x: 50, y: 52, icon: "interactuar", label: stepIs("room") ? "Preparar la pieza" : "¿Qué haré esta noche?", target: true, tap: stepIs("room") ? tapRoom : tapTonight });
    return list;
}
function renderHotspots() {
    const box = $("#hotspots");
    const list = hotspotsFor(state.inScene);
    box.innerHTML = list.map((h) => `
        <button type="button" class="hotspot ${h.target ? "target" : ""} ${h.done ? "done" : ""}" data-h="${h.id}" style="left:${h.x}%;top:${h.y}%" aria-label="${esc(h.label)}">
            <img src="${UI}${ICONS[h.icon]}" alt="">
            ${h.done ? `<img class="hotspot-check" src="${UI}ico-confirmar.png" alt="">` : ""}
            ${h.target ? `<span class="hotspot-label">${esc(h.label)}</span>` : ""}
        </button>`).join("");
    box.querySelectorAll(".hotspot").forEach((btn) => btn.addEventListener("click", async () => {
        if (busy || !$("#dialog-box").hidden) return;
        const h = list.find((x) => x.id === btn.dataset.h);
        busy = true;
        try { await h.tap(); } finally { busy = false; }
        renderExplore();
    }));
}

/* Reacciones al entrar en un lugar */
async function onEnter(id) {
    const s = scenes[id];
    if (!state.seen[`${id}-${state.time}`]) {
        state.seen[`${id}-${state.time}`] = true; save();
        busy = true;
        await say([{ who: "Narración", text: `${s.name}. ${s.story}` }]);
        busy = false;
    }
    if (id === 17 && state.mission === 1 && state.step === 1 && !state.seen.mochila) {
        state.seen.mochila = true; save();
    }
}

/* ---------- Globos de texto (diseño original, texto en español) ---------- */
// Globos originales del diseño (en inglés, tal como vienen dibujados)
const GLOBOS = {
    "¡HOLA, LILY!": "hello", "¡GUAU!": "wow", "¡VAMOS!": "ok", "¡OK!": "ok", "¡SÍ!": "yes", "¡UPS!": "oops",
    "¡GENIAL!": "cool", "¡GRACIAS!": "thanks", "¡MUCHAS GRACIAS!": "thank-you", "¡CHAO!": "bye"
};
const GLOBO_SOUND = { "¡SÍ!": "yes", "¡OK!": "yes", "¡VAMOS!": "yes", "¡UPS!": "no", "¡GUAU!": "bark", "¡GRACIAS!": "drink", "¡MUCHAS GRACIAS!": "heart" };
function bubble(text, who = "pipe", ms = 1800, waited = false) {
    if (!waited && GLOBO_SOUND[text]) Sound[GLOBO_SOUND[text]]();
    if (reduce()) return;
    const inMap = screen === "explore" && !state.inScene && !$("#world").hidden;
    const boxOpen = !$("#dialog-box").hidden;
    // En las ilustraciones no hay personajes: el globo sale solo del retrato de la caja de
    // diálogo. Si la caja todavía no aparece (p. ej. al ganar un corazón justo antes de
    // hablar), se espera un momento; si no aparece, no se muestra globo (ya suena y avisa).
    if (!inMap && !boxOpen) {
        if (!waited && state.inScene) setTimeout(() => { if (!$("#dialog-box").hidden) bubble(text, who, ms, true); }, 400);
        if (state.inScene) return;
    }
    const layer = $("#say-layer");
    const el = document.createElement("div");
    el.className = "say-bubble";
    if (GLOBOS[text]) { el.classList.add("pic"); el.innerHTML = `<img src="${UI}globos/globo-${GLOBOS[text]}.png" alt="${esc(text)}">`; }
    else el.textContent = text;
    const main = $("#game-screen").getBoundingClientRect();
    let anchor = null;
    if (inMap) anchor = $(who === "lily" ? "#lily-img" : "#pipe-img");
    else if (boxOpen) { anchor = $("#dialog-portrait"); el.classList.add("from-box"); }
    if (anchor) {
        const r = anchor.getBoundingClientRect();
        el.style.left = `${r.left - main.left + r.width * 0.35}px`;
        el.style.top = `${r.top - main.top - 4}px`;
    } else return; // sin personaje ni diálogo del que salir: no se muestra un globo suelto
    layer.appendChild(el);
    // Que el globo no quede cortado en los bordes de la pantalla (personaje en una orilla)
    const bw = el.offsetWidth, bh = el.offsetHeight, x0 = parseFloat(el.style.left), y0 = parseFloat(el.style.top);
    const minX = 4 + bw * 0.12, maxX = main.width - 4 - bw * 0.88;
    el.style.left = `${Math.max(minX, Math.min(maxX, x0))}px`;
    el.style.top = `${Math.max(4 + bh, y0)}px`;
    setTimeout(() => el.classList.add("out"), ms);
    setTimeout(() => el.remove(), ms + 300);
}

/* ---------- Caja de diálogo estilo RPG ---------- */
let pendingPose = null;
function pipeAction(name, ms = 2200) {
    pendingPose = name;
    if (!state.inScene && screen === "explore") {
        const img = $("#pipe-img");
        img.src = `${ACC}${name}.png`; setFace(img, "left");
        img.style.height = `calc(var(--ts) * 1.55 * ${ACTION_SIZES[name] || 1})`;
        clearTimeout(pipeAction.t);
        pipeAction.t = setTimeout(() => { img.style.height = ""; poseIdle(); }, ms);
    }
}
function portraitFor(line) {
    if (line.who === "Pipe") return line.pose ? `${ACC}${line.pose}.png` : pendingPose ? `${ACC}${pendingPose}.png` : FRAMES + "human-idle.png";
    if (line.who === "Lily") return FRAMES + (line.pose || "dog-interact.png");
    return null;
}
let typing = null;
function typeText(el, full, speed = 28) {
    return new Promise((resolve) => {
        clearInterval(typing);
        if (reduce()) { el.textContent = full; typing = null; resolve(); return; }
        let n = 0; el.textContent = "";
        typing = setInterval(() => {
            n += 1; el.textContent = full.slice(0, n);
            if (/[\wáéíóúñ¿¡]/i.test(full[n - 1] || "")) Sound.blip();
            if (n >= full.length) { clearInterval(typing); typing = null; resolve(); }
        }, speed);
        typeText.finish = () => { clearInterval(typing); typing = null; el.textContent = full; resolve(); };
    });
}
function openBox(line) {
    const box = $("#dialog-box");
    box.hidden = false;
    $("#speaker").textContent = line.who === "Narración" ? "" : line.who || "Pipe";
    $("#speaker").hidden = line.who === "Narración";
    const src = portraitFor(line);
    $("#dialog-portrait").hidden = !src;
    if (src) {
        const img = $("#portrait-img");
        img.src = src;
        img.classList.toggle("dog", line.who === "Lily");
    }
    box.classList.toggle("narration", line.who === "Narración");
    $("#app").classList.add("busy");
}
function closeBox() {
    $("#dialog-box").hidden = true;
    $("#dialog-choices").hidden = true;
    $("#dialog-arrow").hidden = true;
    $("#app").classList.remove("busy");
    pendingPose = null;
    // Los globos que salían del retrato se van junto con la caja
    $$("#say-layer .say-bubble.from-box").forEach((b) => b.classList.add("out"));
}
// El toque que avanza o cierra un diálogo no debe "atravesar" la caja y activar
// lo que queda debajo (caminar por el mapa o tocar un punto de la escena).
let lastDialogTap = 0;
document.addEventListener("click", (e) => {
    if (performance.now() - lastDialogTap > 450) return;
    if (e.target.closest?.("#intro-skip, .choice, #reading-ok, dialog")) return;
    e.stopPropagation(); e.preventDefault();
}, true);
function waitTap() {
    return new Promise((resolve) => {
        const arrow = $("#dialog-arrow");
        arrow.hidden = false;
        const handler = (e) => {
            if (e.type === "keydown" && !["Enter", " ", "z", "Z"].includes(e.key)) return;
            e.preventDefault?.();
            lastDialogTap = performance.now();
            document.removeEventListener("pointerdown", handler, true);
            document.removeEventListener("keydown", handler, true);
            arrow.hidden = true;
            resolve();
        };
        setTimeout(() => {
            document.addEventListener("pointerdown", handler, true);
            document.addEventListener("keydown", handler, true);
        }, 120);
    });
}
function tapToFinish() {
    return new Promise((resolve) => {
        const handler = (e) => {
            if (e.type === "keydown" && !["Enter", " ", "z", "Z"].includes(e.key)) return;
            lastDialogTap = performance.now();
            document.removeEventListener("pointerdown", handler, true);
            document.removeEventListener("keydown", handler, true);
            resolve(true);
        };
        document.addEventListener("pointerdown", handler, true);
        document.addEventListener("keydown", handler, true);
        tapToFinish.cancel = () => { document.removeEventListener("pointerdown", handler, true); document.removeEventListener("keydown", handler, true); };
    });
}
async function showLine(line) {
    openBox(line);
    if (line.bubble) bubble(line.bubble, line.who === "Lily" ? "lily" : "pipe", 1700);
    const text = $("#dialog-text");
    const done = typeText(text, line.text);
    const tap = tapToFinish();
    const first = await Promise.race([done.then(() => "done"), tap.then(() => "tap")]);
    if (first === "tap") typeText.finish?.(); else tapToFinish.cancel?.();
    await waitTap();
}
async function say(lines) {
    const wasBusy = busy;
    busy = true;
    for (const line of lines) await showLine(line);
    closeBox();
    busy = wasBusy;
}

/* Preguntas con menú de opciones dentro de la caja */
async function ask({ label, title, options, evaluate = true, who = "Pipe" }) {
    const wasBusy = busy;
    busy = true;
    let chosen = null;
    while (!chosen) {
        openBox({ who });
        $("#speaker").textContent = label || who;
        $("#speaker").hidden = false;
        await typeText($("#dialog-text"), title);
        const menu = $("#dialog-choices");
        menu.innerHTML = options.map((o, i) => `<button type="button" class="choice" data-i="${i}"><img src="${UI}flecha-derecha.png" alt="">${esc(o.text)}</button>`).join("");
        menu.hidden = false;
        const o = await new Promise((resolve) => {
            menu.querySelectorAll(".choice").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); resolve(options[Number(b.dataset.i)]); }, { once: true }));
        });
        menu.hidden = true;
        const good = !evaluate || o.ok;
        if (evaluate) bubble(good ? "¡SÍ!" : "¡UPS!", "pipe", 1500);
        if (!o.silent) await showLine({ who, text: o.feedback || (good ? "¡Bien!" : "Piénsalo otra vez.") });
        if (good) chosen = o;
    }
    closeBox();
    busy = wasBusy;
    return chosen;
}
function info({ label, title, html }) {
    return new Promise((resolve) => {
        const dialog = $("#choice-dialog");
        $("#choice-content").innerHTML = `
            <p class="pixel-label">${esc(label)}</p>
            <h2>${esc(title)}</h2>
            <div class="info-body ${(html.match(/class="phone-card"/g) || []).length === 2 ? "pair" : ""}">${html}</div>
            <div class="choice-actions"><button class="img-button" type="button" id="info-ok"><img src="${UI}btn-aceptar.png" alt="Aceptar"></button></div>`;
        $("#info-ok").addEventListener("click", () => dialog.close());
        dialog.onclose = () => resolve();
        dialog.showModal();
    });
}

/* ---------- Lectura de calor (tarjeta grande y legible) ---------- */
function showReading(name, lv, pose = "pipe-agachado") {
    return new Promise((resolve) => {
        const pop = $("#reading-pop");
        const order = ["fresco", "templado", "calido", "muy"];
        const key = Object.keys(LEVELS).find((k) => LEVELS[k] === lv);
        Sound.reading(order.indexOf(key));
        const idx = order.indexOf(key);
        pop.innerHTML = `<div class="reading-card-big" style="--lv:${lv.color};--n:${idx + 1}">
            <p class="reading-ribbon">Lectura de calor</p>
            <h3>${esc(name)}</h3>
            <div class="reading-head">
                <img class="sprite-image reading-pose" src="${ACC}${pose}.png" alt="Pipe mide">
                <img class="reading-thermo" src="${UI}obj-termometro.png" alt="">
            </div>
            <div class="reading-gauge" aria-hidden="true">
                <i class="reading-pointer" style="--at:${idx}"></i>
                ${order.map((k, i) => `<span class="${i <= idx ? "fill" : ""} ${k === key ? "on" : ""}" style="--c:${LEVELS[k].color};--i:${i}"></span>`).join("")}
            </div>
            <div class="reading-scale">${order.map((k) => `<small class="${k === key ? "on" : ""}">${LEVELS[k].label}</small>`).join("")}</div>
            <div class="reading-level">${lv.label}</div>
            <p class="reading-note">Dato ilustrativo del juego</p>
            <button class="img-button" type="button" id="reading-ok"><img src="${UI}btn-aceptar.png" alt="Aceptar"></button>
        </div>`;
        pop.hidden = false;
        const close = () => { pop.hidden = true; resolve(); };
        $("#reading-ok").addEventListener("click", close, { once: true });
    });
}

/* ---------- Acciones de misión ---------- */
async function doReading(key) {
    const p = POINTS[key];
    const lv = LEVELS[p.data[state.time]];
    state.readings[state.time] = { ...(state.readings[state.time] || {}), [key]: p.data[state.time] };
    save();
    await showReading(p.name, lv);
    renderStep(); renderHotspots();
    const r = state.readings[state.time];
    if (stepIs("readings") && Object.keys(POINTS).every((k) => r[k])) {
        if (state.mission === 2) {
            const pred = state.prediction ? POINTS[state.prediction]?.name : null;
            await say([
                { who: "Pipe", text: "El pavimento marca muy cálido. Bajo los árboles, apenas templado.", pose: "pipe-agachado" },
                ...(pred ? [{ who: "Pipe", text: `En la mañana predijimos: «${pred}». ${state.prediction === "pav" ? "¡Acertamos!" : "El pavimento se calentó más."}`, bubble: state.prediction === "pav" ? "¡SÍ!" : "¡UPS!" }] : [])
            ]);
        } else if (state.mission === 4) {
            await say([
                { who: "Pipe", text: "Ya es de noche y el pavimento sigue cálido." },
                { who: "Lily", text: "(Lily jadea. Tiene calor.)", pose: "dog-interact.png" },
                { who: "Pipe", text: "Abramos el Diario y comparemos los cuatro momentos." }
            ]);
            $("#dot-diary").hidden = false;
        } else {
            await say([{ who: "Pipe", text: "Tres lecturas listas. Quedan anotadas en el Diario.", bubble: "¡OK!" }]);
        }
        nextStep();
    } else {
        const left = Object.keys(POINTS).filter((k) => !r[k]).map((k) => POINTS[k]);
        if (stepIs("readings") && left.length) toast(`Falta: ${left.map((x) => x.name).join(" y ")}`);
    }
}
async function tapPhone() {
    pipeAction("pipe-celular", 3000);
    await info({
        label: "Celular de Pipe · Clima",
        title: "Otra noche cálida",
        html: `<div class="phone-card"><img src="${UI}obj-reloj.png" alt=""><div><span class="tag game">Dato del juego · ilustrativo</span><p>Hoy: día caluroso. Esta noche se anuncia otra noche cálida.</p></div></div>
               <div class="phone-card"><img src="${UI}obj-termometro.png" alt=""><div><span class="tag real">Dato real · ARClim</span>
               <p>En Providencia, las noches cálidas por verano pasarían de <strong>18,9</strong> a <strong>105,57</strong> (proyección 2035–2065, escenario SSP5-8.5). Más de cinco veces.</p></div></div>
               <p class="mission-lead">Una noche cálida es aquella cuya temperatura mínima supera el percentil 90 de las mínimas del período de referencia.</p>`
    });
    addCard("arclim", "Dato real · ARClim", "Noches cálidas por verano en Providencia: de 18,9 a 105,57 (2035–2065, SSP5-8.5).");
    await say([
        { who: "Pipe", text: "Otra noche cálida... Con razón no dormimos.", pose: "pipe-celular" },
        { who: "Pipe", text: "Salgamos a la plaza a entender por qué. Primero, el cartel de la plaza.", pose: "pipe-mochila", bubble: "¡VAMOS!" }
    ]);
    nextStep();
}
async function tapPlaza() {
    pipeAction("pipe-senaletica", 2600);
    await info({
        label: "Ficha del lugar",
        title: "Plaza Ambrosio del Río",
        html: `<p class="mission-lead">Providencia. Un sector muy pavimentado: el pavimento y los muros acumulan calor de día y lo liberan lentamente de noche. Los árboles y el agua ayudan a moderarlo con sombra y evaporación.</p>
               <div class="phone-card"><img src="${UI}ico-mapa.png" alt=""><div><span class="tag game">Mapa habilitado</span><p>Desde ahora puedes abrir el Mapa en el celular para ir rápido a los lugares visitados.</p></div></div>`
    });
    const first = !state.mapUnlocked;
    state.mapUnlocked = true;
    addCard("plaza", "Ficha del lugar", "Plaza Ambrosio del Río, Providencia: mucho pavimento; árboles y agua moderan el calor.");
    save();
    if (first) toast("Mapa habilitado");
    if (stepIs("sign")) {
        await say([{ who: "Pipe", text: "Vamos al centro de la plaza, junto a la fuente, a hacer las primeras lecturas.", pose: "pipe-senaletica" }]);
        nextStep();
    }
}
async function tapPredict() {
    const o = await ask({
        label: "Predicción",
        title: "¿Qué superficie crees que estará más caliente al mediodía?",
        evaluate: false,
        options: [
            { text: "Pavimento del centro", key: "pav", feedback: "Anotado. Al mediodía lo comprobamos." },
            { text: "Suelo bajo los árboles", key: "arb", feedback: "Anotado. Al mediodía lo comprobamos." },
            { text: "Borde de la fuente", key: "fue", feedback: "Anotado. Al mediodía lo comprobamos." }
        ]
    });
    if (!o) return;
    state.prediction = o.key; save();
    award("informarse");
    await say([{ who: "Pipe", text: "Volvamos cuando el sol esté arriba." }]);
    await completeMission();
}
async function tapSlide() {
    const lv = LEVELS[state.time === "noon" || state.time === "afternoon" ? "muy" : state.time === "morning" ? "templado" : "calido"];
    await showReading("Resbalín", lv);
    if (!stepIs("slide")) return;
    const o = await ask({
        label: "Superficies",
        title: "El resbalín marca muy cálido. ¿Qué hacemos?",
        options: [
            { text: "Probar con la mano y volver con sombra", ok: true, feedback: "Eso. Tocar antes de usar toma dos segundos." },
            { text: "Usarlo igual, es un momento", ok: false, feedback: "El metal y el plástico al sol pueden quemar. Mejor revisarlo antes." }
        ]
    });
    if (!o) return;
    award("superficies");
    await say([{ who: "Pipe", text: "Ahora leamos el cartel de los juegos infantiles." }]);
    nextStep();
}
async function tapJuegos() {
    pipeAction("pipe-senaletica", 2400);
    if (!stepIs("sign10")) {
        await info({ label: "Cartel", title: "Juega más fresco", html: juegosTips() });
        return;
    }
    const o = await ask({
        label: "Horario",
        title: "¿A qué hora conviene traer a los niños a jugar?",
        options: [
            { text: "En la mañana", ok: true, feedback: "Correcto: en la mañana o al atardecer el sol pega menos." },
            { text: "Al mediodía", ok: false, feedback: "Entre las 11:00 y las 17:00 el sol es más fuerte. Prueba otro horario." },
            { text: "Al atardecer", ok: true, feedback: "Correcto: al atardecer o en la mañana el sol pega menos." }
        ]
    });
    if (!o) return;
    award("horario");
    addCard("juega", "Juega más fresco", "Mejor en la mañana o al atardecer. Entre 11:00 y 17:00, busca sombra. Toca el juego antes de usarlo. Lleva agua y gorro.");
    await info({ label: "Cartel", title: "Juega más fresco", html: juegosTips() });
    await say([{ who: "Pipe", text: "Ahora busquemos tres lugares con sombra en la zona izquierda de la plaza." }]);
    nextStep();
}
const juegosTips = () => `<ul class="tips">
    <li><img src="${UI}obj-reloj.png" alt="">Mejor en la mañana o al atardecer.</li>
    <li><img src="${UI}obj-sombra.png" alt="">Entre las 11:00 y las 17:00, busca sombra.</li>
    <li><img src="${UI}ico-interactuar.png" alt="">Toca el juego antes de usarlo.</li>
    <li><img src="${UI}obj-agua.png" alt="">Lleva agua y gorro.</li></ul>`;
async function tapShade(id) {
    if (state.shades.includes(id) || !stepIs("shades")) return;
    state.shades.push(id); save();
    renderStep(); renderHotspots();
    bubble("¡SÍ!", "pipe", 1300);
    if (state.shades.length >= 3) {
        award("sombra");
        await say([{ who: "Pipe", text: "Tres sombras encontradas. Descansemos aquí hasta que baje un poco el sol." }]);
        await completeMission();
    } else {
        await say([{ who: "Pipe", text: `Sombra registrada (${state.shades.length}/3). Busquemos otra en la zona izquierda.` }]);
    }
}
async function tapRoute() {
    await say([{ who: "Pipe", text: "El suelo todavía está caliente. ¿Por dónde paseamos?", pose: "pipe-agachado" }]);
    const o = await ask({
        label: "Cuida a Lily",
        title: "¿Por dónde paseamos con Lily?",
        options: [
            { text: "Por la vereda al sol", ok: false, feedback: "Lily se detiene y levanta una pata: el pavimento al sol puede quemarle las almohadillas." },
            { text: "Por el pasillo con árboles", ok: true, feedback: "Tierra y sombra: mejor para sus patas." }
        ]
    });
    if (!o) return;
    await say([
        { who: "Lily", text: "¡Guau!", bubble: "¡GUAU!" },
        { who: "Pipe", text: "Vamos por el pasillo hasta la banca de la zona izquierda." }
    ]);
    nextStep();
}
async function tapWater() {
    await say([
        { who: "Pipe", text: "Toma, Lily. Agua fresca.", pose: "pipe-dando-agua" },
        { who: "Lily", text: "(Lily toma agua y mueve la cola.)", bubble: "¡GRACIAS!" }
    ]);
    award("agua");
    await say([
        { who: "Pipe", text: "Y para mí también.", pose: "pipe-bebiendo" },
        { who: "Pipe", text: "La caseta municipal está abierta en la tarde. Vamos a ver el computador." }
    ]);
    nextStep();
}
async function tapComputer() {
    await info({
        label: "Computador · Pestaña",
        title: "Noches cálidas",
        html: `<p class="mission-lead">Cuando baja el sol, el pavimento y los muros devuelven el calor que guardaron durante el día. Por eso algunas noches no refrescan.</p>
               <div class="phone-card"><img src="${UI}obj-termometro.png" alt=""><div><span class="tag real">Dato real · ARClim</span><p>Providencia: de 18,9 a 105,57 noches cálidas por verano (2035–2065, SSP5-8.5).</p></div></div>`
    });
    if (!stepIs("computer")) return;
    const items = [
        { q: "Cuando se pone el sol, la ciudad se enfría de inmediato.", v: false, why: "El pavimento y los muros liberan calor lentamente durante la noche." },
        { q: "Una noche cálida solo es incómoda; no afecta el descanso.", v: false, why: "El calor nocturno dificulta dormir y descansar bien." },
        { q: "La sombra y los árboles ayudan a que un lugar se caliente menos.", v: true, why: "Dan sombra y refrescan con la evaporación de sus hojas." }
    ];
    for (const [i, it] of items.entries()) {
        await ask({
            label: `Verdadero o falso · ${i + 1}/3`,
            title: it.q,
            options: [
                { text: "Verdadero", ok: it.v === true, feedback: it.v ? `Verdadero. ${it.why}` : `No: ${it.why}` },
                { text: "Falso", ok: it.v === false, feedback: !it.v ? `Falso. ${it.why}` : `No: ${it.why}` }
            ]
        });
    }
    addCard("noches", "Noches cálidas", "La ciudad no se enfría de inmediato: el calor guardado de día se libera de noche.");
    await say([{ who: "Pipe", text: "¡Muchas gracias por la información!", bubble: "¡MUCHAS GRACIAS!" }]);
    await completeMission(async () => {
        state.inScene = 15; state.scene = 15; save(); renderExplore();
    }, async () => {
        await say([{ who: "Pipe", text: "Por la ventana se encienden las farolas. Ya es de noche. ¿Refrescará?" }]);
    });
}
async function tapWall() {
    await showReading("Muro de ladrillo", LEVELS[state.time === "night" ? "calido" : "templado"]);
    await say([{ who: "Pipe", text: "El muro todavía devuelve calor. Con razón adentro cuesta dormir." }]);
    if (stepIs("wall")) {
        await say([{ who: "Pipe", text: "Subamos a la pieza a prepararla para dormir." }]);
        nextStep();
    }
}
async function tapRoom() {
    state.decisions = {};
    for (const d of ROOM_DECISIONS) {
        const o = await ask({
            label: `Preparar la pieza · ${d.title}`,
            title: `${d.title}: ¿qué hacemos?`,
            evaluate: false,
            options: d.options.map((x) => ({ ...x, feedback: x.say }))
        });
        if (!o) return;
        state.decisions[d.id] = o.ok;
        bubble(o.ok ? "¡OK!" : "¡UPS!", "pipe", 1100);
        save();
    }
    const good = Object.values(state.decisions).filter(Boolean).length;
    if (good >= 4) {
        state.roomDone = true;
        state.readings.night = { ...(state.readings.night || {}), room: "templado" };
        save();
        award("descanso");
        renderSceneView();
        await showReading("Habitación", LEVELS.templado, "pipe-mochila");
        await say([
            { who: "Pipe", text: `${good} de 6 decisiones recomendadas. La pieza pasó de cálida a templada.` },
            { who: "Lily", text: "(Lily se acomoda en su cama.)", bubble: "¡GRACIAS!" }
        ]);
        nextStep();
    } else {
        await say([{ who: "Pipe", text: `Solo ${good} de 6 ayudan a refrescar la pieza. Probemos otra vez.`, bubble: "¡UPS!" }]);
    }
}
async function tapTonight() {
    const o = await ask({
        label: "Antes de dormir",
        title: "Esta noche voy a…",
        evaluate: false,
        options: TONIGHT.map((t) => ({ text: t, feedback: "Anotado en tu Diario." }))
    });
    if (!o) return;
    state.finalAction = o.text; save();
    renderSceneView();
    await say([
        { who: "Pipe", text: "Buenas noches, Lily.", bubble: "¡CHAO!" },
        { who: "Narración", text: "La ciudad no se enfría de un momento a otro. Pero tú sí puedes prepararte." }
    ]);
    state.finished = true; state.free = true; save();
    showEnd();
}

/* ---------- Progreso de misión ---------- */
function nextStep() {
    state.step += 1;
    save();
    renderExplore();
    if (step()) toast(`Siguiente: ${step().text}`);
    // La tarjeta de la misión da un pequeño salto para avisar que cambió el paso
    $$(".objective").forEach((o) => { o.classList.remove("bump"); void o.offsetWidth; o.classList.add("bump"); });
}
async function completeMission(beforeOpen, afterOpen) {
    const done = mission();
    if (state.mission >= 4) return;
    Sound.fanfare();
    state.mission += 1; state.step = 0; state.time = mission().time;
    state.heat = 0; state.water = Math.max(state.water, 2);
    if (state.mission === 4) state.seen.salida = true;
    save();
    $("#dot-missions").hidden = false;
    // Escena de cambio de etapa: el sol avanza por el cielo hasta la nueva hora
    setTimeout(() => $("#shutter-title .stage")?.classList.add("go"), 700);
    if (!reduce()) runStageClock(done.time, state.time);
    await shutter(async () => {
        await beforeOpen?.();
        renderExplore();
        renderHearts();
    }, stageScene(done.time, state.time, done.id), stageHold);
    if (afterOpen) await afterOpen();
    renderExplore();
}

/* ---------- Misiones, mapa y diario ---------- */
function renderMissions() {
    $("#dot-missions").hidden = true;
    $("#mission-list").innerHTML = missions.map((m) => {
        const done = state.finished || m.id < state.mission;
        const current = !state.finished && m.id === state.mission;
        const locked = !state.finished && m.id > state.mission;
        return `<article class="mission-card ${done ? "complete" : ""} ${locked ? "locked" : ""} ${current ? "current" : ""}">
            <header class="mission-card-head">
                <span class="mission-card-number">${done ? "✓" : String(m.id).padStart(2, "0")}</span>
                <div><p class="mission-time">${TIME_INFO[m.time].label}</p><h3>${m.title}</h3></div>
                ${done ? `<img class="mission-badge" src="${UI}btn-completada.png" alt="Completada">` : ""}
            </header>
            <p class="mission-goal">${m.goal}</p>
            ${current ? `<ol class="step-list">${m.steps.map((s, i) => `<li class="${i < state.step ? "done" : i === state.step ? "now" : ""}">
                <img src="${UI}${i < state.step ? "ico-confirmar.png" : i === state.step ? "ico-alerta.png" : "ico-bloqueado.png"}" alt=""><span>${esc(s.text)}</span></li>`).join("")}</ol>` : ""}
            ${locked ? `<p class="lock-note"><img src="${UI}ico-bloqueado.png" alt="">Disponible ${m.time === "noon" ? "al mediodía" : m.time === "afternoon" ? "en la tarde" : "en la noche"}</p>` : ""}
            ${current ? `<div class="mission-go"><button class="img-button" type="button" data-go="explore"><img src="${UI}btn-ver-mision.png" alt="Ver misión"></button></div>` : ""}
        </article>`;
    }).join("");
    $$("#mission-list [data-go]").forEach((b) => b.addEventListener("click", () => showScreen("explore")));
}
function renderMap() {
    const locked = !state.mapUnlocked;
    $("#map-lock-note").textContent = locked ? "Lee el cartel de la plaza para habilitar el mapa." : "Toca un lugar visitado para ir directo.";
    $("#map-image").src = PIX + MAP_FILES[state.time];
    $("#map-image-wrap").classList.toggle("locked", locked);
    const targets = pendingTargets();
    $("#map-pins").innerHTML = Object.entries(POIS).map(([id, p]) => `<img class="map-pin ${targets.includes(Number(id)) ? "target" : ""}" src="${UI}${targets.includes(Number(id)) ? "ico-ubicacion.png" : "ico-examinar.png"}" style="left:${(p.x + 0.5) / MAP_W * 100}%;top:${(p.y + 0.5) / MAP_H * 100}%" alt="">`).join("")
        + `<img class="map-pin me" src="${FRAMES}human-idle.png" style="left:${(state.pos.x + 0.5) / MAP_W * 100}%;top:${(state.pos.y + 0.5) / MAP_H * 100}%" alt="Pipe">`;
    $("#map-list").innerHTML = Object.entries(zones).map(([z, label]) => {
        const items = Object.entries(scenes).filter(([, s]) => s.zone === z);
        return `<div class="map-zone"><h4>${label}</h4>${items.map(([id, s]) => {
            const n = Number(id);
            const visited = state.visited.includes(n);
            const here = n === state.inScene;
            const next = targets.includes(n);
            const shade = state.shades.includes(n);
            return `<button type="button" class="map-item ${here ? "here" : ""} ${visited ? "visited" : ""}" data-go="${n}" ${locked || !visited || here ? "disabled" : ""}>
                <img src="${UI}${here ? "ico-ubicacion.png" : next ? "ico-alerta.png" : visited ? "flecha-derecha.png" : "ico-bloqueado.png"}" alt="">
                <span>${esc(s.name)}${shade ? " · sombra" : ""}</span></button>`;
        }).join("")}</div>`;
    }).join("");
    $$("#map-list [data-go]").forEach((b) => b.addEventListener("click", async () => {
        const n = Number(b.dataset.go), root = rootOf(n);
        state.pos.x = POIS[root].x; state.pos.y = POIS[root].y;
        state.lily.x = state.pos.x; state.lily.y = state.pos.y;
        const nb = Object.values(DIRS).map(([dx, dy]) => [state.pos.x + dx, state.pos.y + dy]).find(([x, y]) => walkable(x, y));
        if (nb) { state.lily.x = nb[0]; state.lily.y = nb[1]; }
        state.inScene = null; save();
        showScreen("explore");
        await enterScene(n);
    }));
}
function readingsTable() {
    const rows = [...Object.entries(POINTS).map(([k, p]) => [k, p.name]), ["room", "Habitación"]];
    return `<table><thead><tr><th></th>${TIMES.map((t) => `<th>${TIME_INFO[t].label}</th>`).join("")}</tr></thead><tbody>
        ${rows.map(([k, name]) => `<tr><th>${name}</th>${TIMES.map((t) => {
            const v = state.readings[t]?.[k];
            return `<td>${v ? `<span class="level" style="--lv:${LEVELS[v].color}">${LEVELS[v].label}</span>` : "—"}</td>`;
        }).join("")}</tr>`).join("")}
    </tbody></table>`;
}
function renderDiary() {
    $("#readings-table").innerHTML = readingsTable();
    $("#prediction-note").textContent = state.prediction ? `Predicción de la mañana: «${POINTS[state.prediction].name}» estará más caliente al mediodía.` : "";
    $("#habits-list").innerHTML = HABITS.map((h, i) => `<article><img class="heart ${state.hearts[h.id] ? "on" : ""}" src="${UI}corazon.png" alt=""><div><h4>${String(i + 1).padStart(2, "0")} · ${h.label}</h4><p>${h.text}</p></div></article>`).join("");
    $("#cards-list").innerHTML = state.cards.length ? state.cards.map((c) => `<article><span>✦</span><div><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></div></article>`).join("") : `<p class="empty">Todavía no hay tarjetas.</p>`;
    $("#collect-count").textContent = `${state.found.length}/${COLLECT.length}`;
    $("#collect-list").innerHTML = COLLECT.map((c) => state.found.includes(c.id)
        ? `<article><img src="${UI}${c.img}" alt=""><div><h4>${c.name}</h4><p>${esc(c.text)}</p></div></article>`
        : `<article class="missing"><img src="${UI}${c.img}" alt=""><div><h4>???</h4><p>Escondido en algún rincón de la plaza.</p></div></article>`).join("");
    renderClimateCard();
}

/* ---------- Dato ARClim (Noche más cálida, referencia) ---------- */
const CLIMATE_ENDPOINT = "https://arclim.mma.gob.cl/api/datos/comunas/json/?attributes=NOM_COMUNA%2c%24CLIMA%24warmest_night%24annual%24present";
const bundledClimate = { value: 16.1411, consultedAt: "2026-12-05T23:55:00-03:00" };
function climateData() {
    try { return { ...bundledClimate, ...JSON.parse(localStorage.getItem(CLIMATE_KEY) || "{}") }; } catch { return bundledClimate; }
}
function fmtDate(d) { return new Intl.DateTimeFormat("es-CL", { dateStyle: "medium", timeStyle: "short" }).format(new Date(d)); }
function renderClimateCard(status = "") {
    const c = climateData();
    $("#climate-card").innerHTML = `
        <div class="climate-card-head"><div><span class="pixel-label">Dato real · ARClim</span><h2>Noches cálidas</h2></div><img src="${UI}obj-termometro.png" alt="" class="climate-art"></div>
        <div class="climate-compare"><div><small>Referencia</small><strong>18,9</strong></div><span>→</span><div><small>2035–2065</small><strong>105,57</strong></div></div>
        <p class="definition">Noches cálidas por verano (octubre–marzo) en Providencia, escenario SSP5-8.5. Una noche cálida es aquella cuya mínima supera el percentil 90 de las mínimas del período de referencia.</p>
        <hr>
        <div class="climate-card-head"><div><span class="pixel-label">Indicador ARClim</span><h3>Noche más cálida</h3></div>
            <button type="button" class="refresh-button" id="refresh-climate"><span>↻</span> Actualizar</button></div>
        <div class="climate-value"><strong>${Number(c.value).toLocaleString("es-CL", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong><span>°C</span></div>
        <p class="definition">Temperatura mínima en el día de mayor temperatura mínima, período histórico 1980–2010. Consulta: ${fmtDate(c.consultedAt)}.</p>
        <div class="data-warning">Dato climático de referencia calculado a partir de simulaciones. No es una medición actual ni un pronóstico.</div>
        <p class="climate-status ${status.startsWith("No se pudo") ? "error" : ""}" role="status">${esc(status)}</p>`;
    $("#refresh-climate").addEventListener("click", refreshClimate);
}
async function refreshClimate() {
    const btn = $("#refresh-climate");
    btn.disabled = true; btn.textContent = "Consultando…";
    try {
        const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 12000);
        const res = await fetch(CLIMATE_ENDPOINT, { cache: "no-store", signal: ctrl.signal });
        clearTimeout(t);
        if (!res.ok) throw new Error(`ARClim respondió ${res.status}`);
        const payload = await res.json();
        const value = payload.data?.values?.find((row) => row[0] === "PROVIDENCIA")?.[1];
        if (typeof value !== "number" || !Number.isFinite(value)) throw new Error("Sin dato para Providencia");
        localStorage.setItem(CLIMATE_KEY, JSON.stringify({ value, consultedAt: new Date().toISOString() }));
        renderClimateCard("Dato obtenido de ARClim y guardado en este dispositivo.");
    } catch (error) {
        console.warn("Falló la consulta ARClim", error);
        renderClimateCard(`No se pudo conectar con ARClim. Se conserva el dato del ${fmtDate(climateData().consultedAt)}.`);
    }
}


/* ---------- Final: Tu día ---------- */
function showEnd() {
    const good = Object.values(state.hearts).filter(Boolean).length;
    $("#end-content").innerHTML = `
        <div class="end-layout">
            <section class="end-hero">
                <img class="game-logo" src="assets/Identidad/Identidad/5C9947ED-4F00-48F9-94DD-736F1E220021.png" alt="Solsticio">
                <p class="pixel-label">Fin del día</p>
                <h1 id="end-title">Tu día</h1>
                <img class="end-art" src="${ACC}lily-cama-dormida.png" alt="Lily duerme en su cama">
                <p class="end-quote">La ciudad no se enfría de un momento a otro. Pero tú sí puedes prepararte.</p>
            </section>
            <section class="end-panel">
                <div class="end-block">
                    <h2 class="end-h"><span>Corazones de cuidado</span><b class="end-count">${good} / 6</b></h2>
                    <div class="end-hearts">${HABITS.map((h) => `<figure><img class="heart ${state.hearts[h.id] ? "on" : ""}" src="${UI}corazon.png" alt=""><figcaption>${h.label}</figcaption></figure>`).join("")}</div>
                </div>
                <div class="end-block">
                    <h2 class="end-h"><span>Tus lecturas de calor</span></h2>
                    <div class="end-table">${readingsTable()}</div>
                </div>
                <div class="end-cards">
                    <div class="phone-card"><img src="${UI}obj-termometro.png" alt=""><div><span class="tag real">Dato real · ARClim</span><p>Noches cálidas por verano en Providencia: de 18,9 a 105,57 (2035–2065).</p></div></div>
                    ${state.finalAction ? `<div class="phone-card"><img src="${UI}ico-confirmar.png" alt=""><div><span class="tag game">Esta noche voy a…</span><p>${esc(state.finalAction)}</p></div></div>` : ""}
                </div>
            </section>
        </div>
        <div class="end-actions">
            <button class="img-button" type="button" id="end-share"><img src="${UI}btn-aceptar.png" alt="Compartir"><span>Compartir</span></button>
            <button class="img-button" type="button" id="end-explore"><img src="${UI}btn-continuar.png" alt="Explorar libremente"><span>Explorar libremente</span></button>
            <button class="img-button" type="button" id="end-restart"><img src="${UI}btn-jugar.png" alt="Jugar de nuevo"><span>Jugar de nuevo</span></button>
        </div>
        <p class="credits">Solsticio · un videojuego de La ciudad no se enfría · Alinette Galdames, Constanza Díaz y Felipe Stuven.<br>Fuentes: ARClim (Ministerio del Medio Ambiente) y campaña de verano del Minsal. Las lecturas del juego son ilustrativas.</p>`;
    showScreen("end");
    $("#end-share").addEventListener("click", async () => {
        const text = `Terminé Solsticio con ${good} de 6 corazones de cuidado. La ciudad no se enfría de un momento a otro, pero sí puedo prepararme.`;
        try { if (navigator.share) await navigator.share({ title: "Solsticio", text }); else { await navigator.clipboard.writeText(text); toast("Texto copiado"); } } catch { /* cancelado */ }
    });
    $("#end-explore").addEventListener("click", () => { state.inScene = null; save(); showScreen("explore"); });
    $("#end-restart").addEventListener("click", () => restart());
}

/* ---------- Introducción animada ---------- */
const INTRO = [
    { img: "despertando-1.png", lines: ["Verano en Providencia.", "El día fue largo y caluroso. Por fin, Pipe se quedó dormido."] },
    { img: "despertando-2.png", lines: ["Pero llegó la noche... y el calor no se fue.", "Las paredes y el pavimento devolvían el calor guardado durante el día."] },
    { img: "despertando-3.png", lines: ["Pipe despertó acalorado.", "En su camita, Lily jadeaba."] },
    { img: "despertando-4.png", lines: ["Otra noche sin dormir bien.", "Hoy saldrán a la plaza a entender por qué.", "¿Va a refrescar esta noche?"] }
];
let introRun = 0;
async function playIntro() {
    const run = ++introRun;
    showScreen("intro");
    const alive = () => run === introRun && screen === "intro";
    const img = $("#intro-image"), next = $("#intro-image-next"), line = $("#intro-line");
    for (const [i, shot] of INTRO.entries()) {
        if (!alive()) return;
        $("#intro-backdrop").style.backgroundImage = `url("assets/intro/${shot.img}")`;
        if (i === 0) { img.src = `assets/intro/${shot.img}`; img.classList.remove("zoom"); void img.offsetWidth; img.classList.add("zoom"); }
        else {
            next.src = `assets/intro/${shot.img}`;
            next.classList.remove("zoom"); void next.offsetWidth; next.classList.add("zoom", "show");
            await wait(900);
            if (!alive()) return;
            img.src = next.src; img.classList.remove("zoom"); void img.offsetWidth; img.classList.add("zoom");
            next.classList.remove("show");
        }
        $("#intro-step").textContent = `${i + 1} / ${INTRO.length}`;
        for (const text of shot.lines) {
            if (!alive()) return;
            $("#intro-arrow").hidden = true;
            const done = typeText(line, text, 48);
            const tap = tapToFinish();
            const first = await Promise.race([done.then(() => "done"), tap.then(() => "tap")]);
            if (first === "tap") typeText.finish?.(); else tapToFinish.cancel?.();
            if (!alive()) return;
            $("#intro-arrow").hidden = false;
            await Promise.race([wait(2300), new Promise((r) => { const t = tapToFinish(); t.then(r); setTimeout(() => tapToFinish.cancel?.(), 2400); })]);
        }
    }
    if (alive()) startGameplay(true);
}
async function startGameplay(fromIntro = false) {
    introRun++;
    state.started = true; state.introDone = true; save();
    showScreen("explore");
    renderHearts();
    renderExplore();
    if (state.mission === 1 && state.step === 0 && !state.seen.despertar) {
        state.seen.despertar = true; state.seen["18-morning"] = true; save();
        await wait(fromIntro ? 500 : 200);
        await say([
            { who: "Pipe", text: "Uf... otra noche de calor. Casi no dormimos, Lily.", bubble: "¡HOLA, LILY!" },
            { who: "Lily", text: "¡Guau!", bubble: "¡GUAU!" },
            { who: "Pipe", text: "Revisemos el celular. Está sobre el velador." }
        ]);
        renderExplore();
    }
}
function restart() {
    const settings = state.settings;
    state = freshState(); state.settings = settings; save();
    renderHearts();
    playIntro();
}

/* ---------- Ajustes ---------- */
function applySettings() {
    document.documentElement.dataset.text = state.settings.size;
    document.documentElement.classList.toggle("reduce-motion", state.settings.reduce);
    $$("#text-size button").forEach((b) => b.classList.toggle("active", b.dataset.size === state.settings.size));
    const rm = $("#reduce-motion");
    rm.textContent = state.settings.reduce ? "Sí" : "No";
    rm.setAttribute("aria-pressed", String(state.settings.reduce));
    for (const k of ["sound", "music", "arrows"]) {
        const b = $(`#toggle-${k}`);
        b.textContent = state.settings[k] ? "Sí" : "No";
        b.setAttribute("aria-pressed", String(state.settings[k]));
    }
    document.documentElement.classList.toggle("no-arrows", !state.settings.arrows);
    Sound.configure({ sound: state.settings.sound, music: state.settings.music });
}

/* ---------- Utilidades ---------- */
function toast(message) {
    const t = $("#toast");
    t.textContent = message;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 2800);
}

/* ---------- Eventos ---------- */
$("#start-game").addEventListener("click", () => {
    if (state.started) { restart(); return; }
    playIntro();
});
$("#continue-game").addEventListener("click", () => {
    if (state.finished && !state.free) { showEnd(); return; }
    startGameplay();
});
$("#intro-skip").addEventListener("click", (e) => { e.stopPropagation(); tapToFinish.cancel?.(); startGameplay(true); });
// Flechas (mantener presionado para seguir caminando)
$$("#pad button").forEach((b) => {
    const start = (e) => { e.preventDefault(); if (performance.now() - lastDialogTap < 150) return; heldDir = b.dataset.dir; autoPath = null; b.classList.add("pressed"); walkLoop(); };
    const stop = () => { if (heldDir === b.dataset.dir) heldDir = null; b.classList.remove("pressed"); };
    b.addEventListener("pointerdown", start);
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, stop));
    b.addEventListener("contextmenu", (e) => e.preventDefault());
});
$("#a-button").addEventListener("click", () => { if (poiAt(state.pos.x, state.pos.y)) tryEnter(); else openLilyMenu(); });
// Perilla: apoyar el dedo en el plano y arrastrar hacia donde quieres caminar (sin soltar).
// Un toque corto sin arrastrar sigue funcionando como antes (Pipe camina hasta ese punto).
const joy = { id: null, x: 0, y: 0, active: false, used: false };
const JOY_DEAD = 14, JOY_MAX = 44;
function joyStop() {
    if (joy.active && heldDir) heldDir = null;
    joy.id = null; joy.active = false; joyAlt = null;
    $("#joystick").hidden = true;
}
$("#world").addEventListener("pointerdown", (e) => {
    if (e.target.closest(".pad, .a-button, .objective") || joy.id !== null) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    joy.used = false;
    if (!canControl() || performance.now() - lastDialogTap < 150) return;
    joy.id = e.pointerId; joy.x = e.clientX; joy.y = e.clientY; joy.active = false;
});
$("#world").addEventListener("pointermove", (e) => {
    if (e.pointerId !== joy.id) return;
    const dx = e.clientX - joy.x, dy = e.clientY - joy.y, dist = Math.hypot(dx, dy);
    if (!joy.active) {
        if (dist < JOY_DEAD || !canControl()) return;
        joy.active = joy.used = true; autoPath = null;
        try { $("#world").setPointerCapture(e.pointerId); } catch { /* sin captura */ }
        const r = $("#world").getBoundingClientRect(), base = $("#joystick");
        base.style.left = `${joy.x - r.left}px`; base.style.top = `${joy.y - r.top}px`;
        base.hidden = false;
    }
    if (!canControl()) { joyStop(); return; }
    const k = Math.min(1, JOY_MAX / Math.max(dist, 1));
    $("#joystick i").style.transform = `translate(${Math.round(dx * k)}px, ${Math.round(dy * k)}px)`;
    const horiz = Math.abs(dx) > Math.abs(dy);
    const dir = dist < JOY_DEAD ? null : horiz ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
    const side = horiz ? dy : dx;
    joyAlt = !dir || Math.abs(side) < JOY_DEAD * 0.6 ? null : horiz ? (side > 0 ? "down" : "up") : (side > 0 ? "right" : "left");
    if (dir !== heldDir) heldDir = dir;
    if (dir) walkLoop(); // si ya está caminando, no hace nada (sigue con la nueva dirección)
});
// Se escucha en toda la ventana: si se suelta fuera del plano (p. ej. sobre un diálogo que
// acaba de abrirse), la perilla igual se libera y no queda bloqueada.
["pointerup", "pointercancel"].forEach((ev) => window.addEventListener(ev, (e) => { if (e.pointerId === joy.id) joyStop(); }));
$("#world").addEventListener("lostpointercapture", (e) => { if (e.pointerId === joy.id) joyStop(); });
// Tocar el plano: Pipe camina hasta ahí
$("#world").addEventListener("click", (e) => {
    if (joy.used) { joy.used = false; return; } // venía de arrastrar la perilla
    if (e.target.closest(".pad, .a-button, .objective")) return;
    if (!canControl()) return;
    const poi = e.target.closest("[data-poi]");
    const world = $("#world").getBoundingClientRect();
    let tx, ty;
    if (poi) { const p = POIS[poi.dataset.poi]; tx = p.x; ty = p.y; }
    else {
        tx = Math.floor((e.clientX - world.left + Number($("#world").dataset.cx || 0)) / TS);
        ty = Math.floor((e.clientY - world.top + Number($("#world").dataset.cy || 0)) / TS);
    }
    if (!poi && tx === state.lily.x && (ty === state.lily.y || ty === state.lily.y - 1)) { openLilyMenu(); return; }
    if (tx === state.pos.x && ty === state.pos.y) { if (poiAt(tx, ty)) tryEnter(); else openLilyMenu(); return; }
    walkTo(tx, ty);
});
document.addEventListener("keydown", (e) => {
    const map = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
    if (map[e.key] && canControl()) { e.preventDefault(); heldDir = map[e.key]; walkLoop(); }
    if ((e.key === "Enter" || e.key === " ") && canControl()) { e.preventDefault(); tryEnter(); }
});
document.addEventListener("keyup", (e) => {
    const map = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
    if (map[e.key] === heldDir) heldDir = null;
});
$("#scene-actions").addEventListener("click", async (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled || busy || !$("#dialog-box").hidden) return;
    if (b.dataset.out) await exitToWorld();
    else if (b.dataset.sub) await goSub(Number(b.dataset.sub));
});
$("#time-control").addEventListener("click", (e) => {
    const b = e.target.closest("[data-time]");
    if (!b || b.disabled || !state.free || busy) return;
    state.time = b.dataset.time; save(); setMenu(false); renderExplore();
});
$$("[data-nav]").forEach((b) => b.addEventListener("click", () => {
    if (busy && !$("#dialog-box").hidden) return;
    if (b.dataset.nav === "map" && !state.mapUnlocked) toast("Lee el cartel de la plaza para habilitar el mapa.");
    setMenu(false);
    showScreen(b.dataset.nav);
}));
$$(".objective").forEach((o) => {
    o.addEventListener("click", (e) => { e.stopPropagation(); toggleObjective(); });
    o.addEventListener("pointerdown", (e) => e.stopPropagation());
});
/* Menú plegable: las secciones del celular solo aparecen al tocar «Menú» */
function setMenu(open) {
    if (open !== $("#game-menu").hidden) return;
    Sound.menu(open);
    $("#game-menu").hidden = !open;
    $("#menu-button").setAttribute("aria-expanded", String(open));
    $("#menu-button").classList.toggle("open", open);
    if (open) { heldDir = null; autoPath = null; }
}
$("#menu-button").addEventListener("click", () => {
    if (busy && !$("#dialog-box").hidden) return;
    setMenu($("#game-menu").hidden);
});
$("#game-menu").addEventListener("click", (e) => { if (e.target === e.currentTarget) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#game-menu").hidden) setMenu(false); });
// El punto de aviso del menú refleja los avisos de Misiones y Diario
const syncMenuDot = () => { $("#dot-menu").hidden = $("#dot-missions").hidden && $("#dot-diary").hidden; };
new MutationObserver(syncMenuDot).observe($("#dot-missions"), { attributes: true, attributeFilter: ["hidden"] });
new MutationObserver(syncMenuDot).observe($("#dot-diary"), { attributes: true, attributeFilter: ["hidden"] });
$$("#text-size button").forEach((b) => b.addEventListener("click", () => { state.settings.size = b.dataset.size; save(); applySettings(); }));
$("#reduce-motion").addEventListener("click", () => { state.settings.reduce = !state.settings.reduce; save(); applySettings(); });
$("#toggle-sound").addEventListener("click", () => { state.settings.sound = !state.settings.sound; save(); applySettings(); });
$("#toggle-music").addEventListener("click", () => { state.settings.music = !state.settings.music; save(); applySettings(); });
$("#toggle-arrows").addEventListener("click", () => { state.settings.arrows = !state.settings.arrows; heldDir = null; save(); applySettings(); });
// Toque suave en los botones (las flechas ya suenan con los pasos)
document.addEventListener("click", (e) => {
    const b = e.target.closest("button, .hotspot");
    if (!b || b.disabled || b.matches("[data-dir], #menu-button")) return;
    Sound.click();
}, true);
$("#reset-game").addEventListener("click", async () => {
    const o = await ask({ label: "Reiniciar", title: "¿Borrar la partida guardada?", evaluate: false,
        options: [{ text: "Sí, empezar de nuevo", yes: true, feedback: "Partida borrada." }, { text: "No, seguir jugando", yes: false, feedback: "Seguimos." }] });
    if (o?.yes) restart();
});
$$("dialog .dialog-close").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));
window.addEventListener("resize", applyLayout);
window.addEventListener("orientationchange", () => setTimeout(applyLayout, 200));
$("#world-map").addEventListener("load", layoutWorld);

/* ---------- Música de ambiente: sigue lo que está pasando en pantalla ---------- */
var ambienceQueued = false;   // var: puede usarse antes de esta línea
function syncAmbience() {
    if (ambienceQueued) return;
    ambienceQueued = true;
    setTimeout(() => {
        ambienceQueued = false;
        Sound.ambience({
            screen,
            time: state.time,
            heat: screen === "explore" ? state.heat : 0,
            talk: !$("#dialog-box").hidden,
            card: !$("#reading-pop").hidden || !!document.querySelector("dialog[open]"),
            menu: !$("#game-menu").hidden
        });
    }, 30);
}
new MutationObserver(syncAmbience).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["hidden", "open", "class"] });

/* ---------- Inicio ---------- */
applySettings();
Sound.music();
syncAmbience();
applyLayout();
renderHearts();
if (state.started) {
    $("#continue-game").hidden = false;
    const n = Object.values(state.hearts).filter(Boolean).length;
    $("#home-save-note").textContent = state.finished ? `Partida terminada con ${n} de 6 corazones.` : `Partida guardada: misión ${state.mission} de 4 · ${n} de 6 corazones.`;
}
const isNative = !!window.Capacitor?.isNativePlatform?.();
if ("serviceWorker" in navigator && !isNative && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("service-worker.js").catch((e) => console.warn("PWA sin service worker", e)));
}
