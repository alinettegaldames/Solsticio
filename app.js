const pixelRoot = "assets/Pixel app/Pixel app/";
const identityRoot = "assets/Identidad/Identidad /";
const vectorRoot = "assets/VECTORES/VECTORES/";

const routes = [
    {
        name: "Entrada principal",
        story: "Antes de avanzar, observa los materiales que rodean el camino. ¿Algo parecido podría conservar calor después de caer el sol?",
        morning: "Plaza mañana/Entrada plaza mañana.png",
        noon: "Plaza medio día/Entrada plaza.png",
        afternoon: "Plaza tarde/Entrada plaza tarde.png",
        night: "Plaza noche/Entrada plaza.png",
        mission: 1
    },
    {
        name: "Cruce hacia la plaza",
        story: "Desde el cruce se ven varios espacios abiertos. La sombra, la vegetación y el pavimento no ofrecen la misma sensación al recorrerlos.",
        morning: "Plaza mañana/Plaza soleada con fuente y jardines.png",
        noon: "Plaza medio día/Plaza ajardinada con fuente y paso de cebra.png",
        afternoon: "Plaza tarde/Plaza dorada al atardecer.png",
        night: "Plaza noche/Parque nocturno con fuente iluminada.png"
    },
    {
        name: "Entrada lateral",
        story: "Esta entrada da acceso a la caseta. Fíjate en qué sectores reciben sol directo y cuáles quedan protegidos.",
        morning: "Plaza mañana/Entrada derecha mañana.png",
        noon: "Plaza medio día/Entrada derecha.png",
        afternoon: "Plaza tarde/Entrada derecha.png",
        night: "Plaza noche/Entrada derecha noche.png"
    },
    {
        name: "Acceso zona izquierda",
        story: "Los árboles y las bancas cambian la experiencia del camino. Observa primero; compara después.",
        morning: "Plaza mañana/Entrada zona izquierda mañana.png",
        noon: "Plaza medio día/Entrada zona izquierda.png",
        afternoon: "Plaza tarde/Entrada zona izquierda tarde.png",
        night: "Plaza noche/Entrada zona izquierda noche.png"
    },
    {
        name: "Pasillo lateral",
        story: "El recorrido lateral conecta zonas más abiertas con otras bajo los árboles. No todas mantienen el mismo color ni la misma sombra.",
        morning: "Plaza mañana/Pasillo zona izquierda mañana.png",
        noon: "Plaza medio día/Pasillo zona izquierda.png",
        afternoon: "Plaza tarde/Zoom zona izquierda tarde.png",
        night: "Plaza noche/Pasillo zona izquierda noche.png"
    },
    {
        name: "Zona izquierda",
        story: "Una zona para detenerse. ¿Qué te gustaría medir aquí para separar una sensación de una observación con datos?",
        morning: "Plaza mañana/Zoom zona izquierda mañana.png",
        noon: "Plaza medio día/Zoom zona izquierda.png",
        afternoon: "Plaza tarde/Zoom zona izquierda tarde.png",
        night: "Plaza noche/Zoom zona izquierda noche.png"
    },
    {
        name: "Centro de la plaza",
        story: "Este es el punto de referencia. Recuerda la apariencia de la plaza al mediodía y compárala con la noche.",
        morning: "Plaza mañana/Centro plaza mañana.png",
        noon: "Plaza medio día/Centro plaza.png",
        afternoon: "Plaza tarde/Centro plaza tarde.png",
        night: "Plaza noche/Centro plaza noche.png"
    },
    {
        name: "Acercamiento a la fuente",
        story: "El agua, la piedra y las plantas aparecen juntas. En una investigación, habría que observar cada material por separado.",
        morning: "Plaza mañana/Plaza mañana fuente.png",
        noon: "Plaza medio día/Plaza fuente.png",
        afternoon: "Plaza tarde/Plaza tardefuente.png",
        night: "Plaza noche/Plaza noche fuente.png"
    },
    {
        name: "Juegos infantiles",
        story: "El juego también necesita lugares cómodos. Mira las superficies, los recorridos y los sitios donde se puede descansar.",
        morning: "Plaza mañana/Juegos mañana.png",
        noon: "Plaza medio día/Juegos.png",
        afternoon: "Plaza tarde/Juegos tarde.png",
        night: "Plaza noche/Juegos noche.png"
    },
    {
        name: "Acercamiento al cartel de juegos",
        story: "Los documentos ubican aquí un cartel. La revisión disponible marca esta imagen como pendiente.",
        pending: true
    },
    {
        name: "Columpios",
        story: "Vista lateral original de la zona de juegos. La colección no incluye una imagen individual identificada como “columpios”.",
        morning: "Plaza mañana/Juegos izquierda mañana.png",
        noon: "Plaza medio día/Juegos izquierda.png",
        afternoon: "Plaza tarde/Juegos izquierda tarde.png",
        night: "Plaza noche/Juegos izquierda noche.png"
    },
    {
        name: "Resbalines",
        story: "Vista original del lado opuesto de los juegos. La colección no incluye una imagen individual identificada como “resbalines”.",
        morning: "Plaza mañana/Juegos derecha mañana.png",
        noon: "Plaza medio día/Juegos derecha.png",
        afternoon: "Plaza tarde/Juegos derecha tarde.png",
        night: "Plaza noche/Juegos derecha noche.png"
    },
    {
        name: "Cartel de la plaza",
        story: "Este cartel identifica la plaza. Es también un buen punto para compartir recomendaciones con las personas del barrio.",
        morning: "Plaza mañana/Placa de Plaza mañana.png",
        noon: "Plaza medio día/Placa de Plaza.png",
        afternoon: "Plaza tarde/Placa de Plaza tarde.png",
        night: "Plaza noche/Placa de Plaza noche.png"
    },
    {
        name: "Caseta municipal",
        story: "La caseta ofrece un lugar para conversar con el barrio. Aquí empieza el recorrido interior.",
        morning: "Plaza mañana/Caseta mañana.png",
        noon: "Plaza medio día/Caseta.png",
        afternoon: "Plaza tarde/Caseta tarde.png",
        night: "Plaza noche/Caseta noche.png"
    },
    {
        name: "Vista desde la caseta",
        story: "Desde este computador podemos consultar un indicador climático. ARClim describe datos de referencia, no el tiempo actual.",
        morning: "Plaza mañana/Oficina municipal con vista al parque (1).png",
        noon: "Plaza medio día/Oficina municipal con parque soleado.png",
        afternoon: "Plaza tarde/Ventana municipal al atardecer.png",
        night: "Plaza noche/Oficina Municipal Bajo la Luna.png",
        mission: 2
    },
    {
        name: "Acercamiento al computador",
        story: "El segundo recorrido ubica aquí una toma cercana del computador. La revisión disponible la marca como pendiente.",
        pending: true
    },
    {
        name: "Edificio exterior",
        story: "La fachada es otro material del entorno urbano. Observa su apariencia sin asumir cómo se comporta térmicamente.",
        morning: "Plaza mañana/Entrada de Ladrillo al Amanecer.png",
        noon: "Plaza medio día/Entrada de Ladrillo con Flores y Sombras.png",
        afternoon: "Plaza tarde/Entrada al atardecer con flores rosas.png",
        night: "Plaza noche/Entrada nocturna con flores y luces cálidas.png"
    },
    {
        name: "Habitación",
        story: "El recorrido termina dentro. Propón una mejora para la plaza y explica por qué te gustaría probarla.",
        morning: "Plaza mañana/Copia de Copia de Copia de Habitación retro acogedora con rincón para mascotas.png",
        noon: "Plaza medio día/Copia de Copia de Habitación retro acogedora con rincón para mascotas.png",
        afternoon: "Plaza tarde/Habitación retro acogedora con rincón para mascotas.png",
        night: "Plaza noche/Copia de Habitación retro acogedora con rincón para mascotas.png",
        mission: 3
    }
];

const times = {
    morning: { label: "Mañana", clock: "08:00" },
    noon: { label: "Mediodía", clock: "13:30" },
    afternoon: { label: "Tarde", clock: "18:00" },
    night: { label: "Noche", clock: "21:00" }
};

const missions = [
    {
        id: 1,
        title: "Superficies que guardan calor",
        description: "Observa un camino, una zona verde y una banca. Formula una pregunta antes de sacar conclusiones.",
        prompt: "¿Qué sería una buena forma de estudiar qué superficie de la plaza conserva más calor después del atardecer?",
        choices: [
            { text: "Afirmarlo solo por el color que vemos en el juego.", correct: false },
            { text: "Medir cada superficie a la misma hora, durante varios días, y comparar los resultados.", correct: true },
            { text: "Preguntar una sola vez a una persona que pasa por allí.", correct: false }
        ],
        success: "¡Bien! Una comparación necesita el mismo método, repeticiones y registro. Las escenas del juego son ilustraciones; no permiten medir por sí solas la temperatura de los materiales.",
        error: "Piénsalo otra vez: para comparar materiales necesitamos una observación repetible, no solo una impresión visual."
    },
    {
        id: 2,
        title: "La noche más cálida",
        description: "Consulta la definición de ARClim y distingue una referencia climática de una medición actual.",
        prompt: "Según ARClim, “Noche más cálida” corresponde a…",
        choices: [
            { text: "La temperatura mínima en el día de mayor temperatura mínima durante el periodo considerado.", correct: true },
            { text: "La temperatura que se espera para esta noche en Providencia.", correct: false },
            { text: "La cantidad de noches del último mes por sobre 20 °C.", correct: false }
        ],
        success: "Correcto. Este indicador resume un periodo de referencia. No informa el clima actual ni reemplaza observaciones meteorológicas recientes.",
        error: "No es un pronóstico ni un conteo de noches. Revisa la definición de ARClim en el Cuaderno climático."
    },
    {
        id: 3,
        title: "Una idea para la plaza",
        description: "Propón una mejora concreta. Explica qué observarías para saber si funciona.",
        prompt: "Escribe una propuesta para la plaza. Indica qué cambiarías, a quién podría beneficiar y qué observarías después.",
        proposal: true,
        success: "Tu propuesta quedó en el cuaderno. Convertir una idea en prueba significa explicar qué se cambiaría y cómo se observaría."
    }
];

const archive = {
    identity: [
        ["Logotipo SOLSTICIO", `${identityRoot}5C9947ED-4F00-48F9-94DD-736F1E220021.png`, "Logotipo principal original.", null, ""],
        ["Isotipo de ciudad", `${identityRoot}8FBCCFEA-C0D6-464C-A2A5-337B6A5A9F9C.png`, "Isotipo usado como ícono de la PWA.", null, "dark"],
        ["Manual visual", `${identityRoot}F1D02992-A80E-433E-BB0C-852B1FCBDEB8.png`, "Manual de identidad, usos, tipografías y aplicaciones.", `${identityRoot}F1D02992-A80E-433E-BB0C-852B1FCBDEB8.png`, ""],
        ["Paleta cromática", `${identityRoot}8C3AC1B3-06ED-4A26-B9E9-8493DBBE7FB6.png`, "Siete colores base del universo Solsticio.", `${identityRoot}8C3AC1B3-06ED-4A26-B9E9-8493DBBE7FB6.png`, ""]
    ],
    characters: [
        ["Personaje humano · reposo", "assets/sprites/frames/human-idle.png", "Cuadro individual seleccionado de la hoja original.", `${pixelRoot}Personajes.png`, "dark"],
        ["Personaje humano · interacción", "assets/sprites/frames/human-interact.png", "Pose individual usada al abrir una misión.", `${pixelRoot}Personajes.png`, "dark"],
        ["Lily · reposo", "assets/sprites/frames/dog-idle.png", "Cuadro independiente de Lily, la perrita compañera de Pipe.", `${pixelRoot}Personajes.png`, "dark"],
        ["Lily · descanso", "assets/sprites/frames/dog-rest.png", "Pose independiente de Lily usada al terminar una escena.", `${pixelRoot}Personajes.png`, "dark"]
    ],
    vectors: [
        ["Botones", "assets/Archivo visual/vectores/Botones.ai.png", "Archivo editable original `.ai`.", `${vectorRoot}Botones.ai`, ""],
        ["Interacciones", "assets/Archivo visual/vectores/INTERACCIONES.ai.png", "Interacciones del juego en formato vectorial original.", `${vectorRoot}INTERACCIONES.ai`, ""],
        ["Vidas", "assets/Archivo visual/vectores/VIDAS.ai.png", "Indicadores originales de estado.", `${vectorRoot}VIDAS.ai`, ""],
        ["Ubicación", "assets/Archivo visual/vectores/UBICACION.ai.png", "Señalizaciones de ubicación originales.", `${vectorRoot}UBICACION.ai`, ""],
        ["Objetos educativos", "assets/Archivo visual/vectores/Objetos educativos.ai.png", "Elementos para actividades y aprendizaje.", `${vectorRoot}Objetos educativos.ai`, ""],
        ["Cama", "assets/Archivo visual/vectores/Cama zzz.ai.png", "Elemento de descanso original.", `${vectorRoot}Cama zzz.ai`, ""],
        ["Globos de texto", "assets/Archivo visual/vectores/GLOBOS DE TEXTO.ai.png", "Globos de diálogo originales.", `${vectorRoot}GLOBOS DE TEXTO.ai`, ""]
    ],
    route: [
        ["Recorrido.docx", "assets/Pixel app/Pixel app/Plaza mañana/Plaza mañana.png", "Versión base del recorrido visual de 18 espacios.", `${pixelRoot}Recorrido.docx`, ""],
        ["Recorrido(1).docx", "assets/Pixel app/Pixel app/Plaza noche/Plaza noche.png", "Revisión con los espacios 10 y 16 marcados como pendientes.", `${pixelRoot}Recorrido(1).docx`, ""]
    ]
};

const STORAGE_KEY = "solsticio-progress-v1";
const CLIMATE_KEY = "solsticio-climate-v1";
const defaultProgress = {
    screen: "home",
    space: 0,
    time: "morning",
    visited: [0],
    missions: { 1: false, 2: false, 3: false },
    proposal: ""
};

let state = loadJSON(STORAGE_KEY, defaultProgress);
state.missions = { ...defaultProgress.missions, ...(state.missions || {}) };
let activeArchive = "identity";
let lastFocus = null;
let spriteIntervals = [];
let spriteResetTimer = null;
const spriteRoot = "assets/sprites/frames/";
const spriteAnimations = {
    human: {
        idle: ["human-idle.png"],
        observe: ["human-turn.png"],
        walk: ["human-walk-1.png", "human-walk-2.png", "human-walk-3.png", "human-walk-4.png", "human-walk-5.png", "human-walk-6.png", "human-walk-7.png"],
        interact: ["human-interact.png"],
        celebrate: ["human-celebrate.png"]
    },
    dog: {
        idle: ["dog-idle.png"],
        observe: ["dog-turn.png"],
        walk: ["dog-walk-1.png", "dog-walk-2.png", "dog-walk-3.png", "dog-walk-4.png", "dog-walk-5.png"],
        interact: ["dog-interact.png"],
        celebrate: ["dog-idle.png"],
        rest: ["dog-rest.png"]
    }
};

function loadJSON(key, fallback) {
    try {
        return { ...fallback, ...JSON.parse(localStorage.getItem(key) || "{}") };
    } catch (error) {
        console.warn(`No se pudo leer ${key}`, error);
        return { ...fallback };
    }
}

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
        showToast("No fue posible guardar el progreso en este dispositivo.");
    }
}

function showScreen(name) {
    document.querySelectorAll(".screen").forEach((screen) => {
        screen.classList.toggle("active", screen.dataset.screen === name);
    });
    document.querySelectorAll(".bottom-nav button").forEach((button) => {
        button.classList.toggle("active", button.dataset.nav === name || (name === "home" && button.dataset.nav === "explore"));
    });
    state.screen = name;
    saveProgress();
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector(`#game-screen`).focus({ preventScroll: true });
}

function routeImage(route) {
    return route.pending ? "" : pixelRoot + route[state.time];
}

function renderRoute() {
    const route = routes[state.space];
    const time = times[state.time];
    const image = document.querySelector("#scene-image");
    const pending = Boolean(route.pending);
    image.style.opacity = "0";
    window.setTimeout(() => {
        if (!pending) {
            image.src = routeImage(route);
            image.alt = `${route.name} de la Plaza Ambrosio del Río en ${time.label.toLowerCase()}`;
        }
        image.style.opacity = "1";
    }, 120);

    document.querySelector("#explore-title").textContent = route.name;
    document.querySelector("#space-number").textContent = String(state.space + 1).padStart(2, "0");
    document.querySelector("#ambient-chip").textContent = `${time.label} · ${time.clock}`;
    document.querySelector("#space-story").textContent = route.story;
    document.querySelector("#route-title").textContent = `${String(state.space + 1).padStart(2, "0")} · ${route.name}`;
    document.querySelector("#route-progress-fill").style.width = `${((state.space + 1) / routes.length) * 100}%`;
    document.querySelector("#current-space-button").textContent = `${state.space + 1} de ${routes.length}`;
    document.querySelector("#missing-scene").hidden = !pending;
    document.querySelector("#story-bubble").hidden = pending;
    document.querySelector("#open-space-action").hidden = pending && !route.mission;
    document.querySelector("#open-space-action").querySelector("strong").textContent = route.mission ? "Misión" : "Observar";
    document.querySelector("#previous-space").disabled = state.space === 0;
    document.querySelector("#next-space").textContent = state.space === routes.length - 1 ? "Terminar ✓" : "Siguiente →";

    document.querySelectorAll("[data-time]").forEach((button) => button.classList.toggle("active", button.dataset.time === state.time));
    renderMap();
    renderMissions();
    document.querySelector(".scene-characters").hidden = pending;
    if (!pending) animateSprites("idle");
}

function renderMap() {
    const map = document.querySelector("#route-map");
    map.innerHTML = routes.map((route, index) => `
        <button type="button" data-space="${index}" class="${index === state.space ? "active" : ""} ${state.visited.includes(index) ? "visited" : ""} ${route.pending ? "pending" : ""}" title="${route.name}">
            ${String(index + 1).padStart(2, "0")}
        </button>
    `).join("");
}

function goToSpace(index) {
    state.space = Math.max(0, Math.min(routes.length - 1, index));
    if (!state.visited.includes(state.space)) state.visited.push(state.space);
    saveProgress();
    renderRoute();
    animateSprites("walk");
    showToast(`${state.space + 1} / 18 · ${routes[state.space].name}`);
}

function renderMissions() {
    const completed = Object.values(state.missions).filter(Boolean).length;
    document.querySelector("#mission-count").textContent = `${completed}/3`;
    document.querySelector("#mission-total").textContent = `${completed} / 3`;
    document.querySelector("#mission-list").innerHTML = missions.map((mission) => {
        const complete = state.missions[mission.id];
        return `
            <article class="mission-card ${complete ? "complete" : ""}">
                <span class="mission-card-number">${complete ? "✓" : String(mission.id).padStart(2, "0")}</span>
                <div><h3>${mission.title}</h3><p>${mission.description}</p></div>
                <button class="pixel-button ${complete ? "" : "primary"}" type="button" data-mission="${mission.id}">
                    ${complete ? "Revisar" : "Abrir"} →
                </button>
            </article>
        `;
    }).join("");
}

function openMission(id) {
    const mission = missions.find((item) => item.id === id);
    if (!mission) return;
    lastFocus = document.activeElement;
    const container = document.querySelector("#mission-content");
    container.innerHTML = `
        <p class="pixel-label">Misión ${String(mission.id).padStart(2, "0")} · ${state.missions[id] ? "Completada" : "Por resolver"}</p>
        <h2>${mission.title}</h2>
        <p class="mission-lead">${mission.prompt}</p>
        ${mission.proposal ? `
            <textarea class="proposal-field" id="proposal" maxlength="500" placeholder="Mi propuesta es..." aria-label="Escribe tu propuesta">${escapeHTML(state.proposal)}</textarea>
            <button class="pixel-button primary mission-submit" type="button" id="save-proposal">Guardar propuesta</button>
        ` : `
            <div class="choice-list">${mission.choices.map((choice, index) => `<button type="button" class="choice-button" data-choice="${index}">${choice.text}</button>`).join("")}</div>
        `}
        <div id="mission-feedback"></div>
    `;
    document.querySelector("#mission-dialog").showModal();
    animateSprites("interact");

    if (mission.proposal) {
        document.querySelector("#save-proposal").addEventListener("click", () => {
            const proposal = document.querySelector("#proposal").value.trim();
            if (proposal.length < 20) {
                showMissionFeedback("Escribe al menos 20 caracteres y explica qué observarías después.", false);
                return;
            }
            state.proposal = proposal;
            completeMission(mission, true);
        });
    } else {
        container.querySelectorAll("[data-choice]").forEach((button) => {
            button.addEventListener("click", () => {
                const selected = mission.choices[Number(button.dataset.choice)];
                container.querySelectorAll(".choice-button").forEach((item) => item.classList.remove("selected", "wrong"));
                button.classList.add(selected.correct ? "selected" : "wrong");
                showMissionFeedback(selected.correct ? mission.success : mission.error, selected.correct);
                if (selected.correct) completeMission(mission, false);
            });
        });
    }
}

function completeMission(mission, closeAfter) {
    state.missions[mission.id] = true;
    saveProgress();
    renderMissions();
    animateSprites("celebrate");
    if (mission.id === 3) showMissionFeedback(mission.success, true);
    showToast(`Misión ${mission.id} completada`);
    if (closeAfter) setTimeout(() => document.querySelector("#mission-dialog").close(), 1300);
}

function showMissionFeedback(text, success) {
    const feedback = document.querySelector("#mission-feedback");
    feedback.className = `mission-feedback ${success ? "" : "error"}`;
    feedback.textContent = text;
}

function openObservation() {
    const route = routes[state.space];
    if (route.mission) {
        openMission(route.mission);
    } else {
        animateSprites("observe");
        showToast("Observa la escena y cambia la hora para comparar su iluminación.");
    }
}

function animateSprites(action) {
    spriteIntervals.forEach(clearInterval);
    spriteIntervals = [];
    clearTimeout(spriteResetTimer);

    const layer = document.querySelector(".scene-characters");
    if (!layer || layer.hidden) return;
    layer.classList.toggle("walking", action === "walk");
    layer.classList.toggle("interacting", action === "interact" || action === "celebrate");

    for (const character of ["human", "dog"]) {
        const frames = spriteAnimations[character][action] || spriteAnimations[character].idle;
        const image = document.querySelector(`#${character}-sprite`);
        let frame = 0;
        image.src = spriteRoot + frames[frame];
        if (action === "walk" && frames.length > 1) {
            spriteIntervals.push(setInterval(() => {
                frame = (frame + 1) % frames.length;
                image.src = spriteRoot + frames[frame];
            }, character === "human" ? 125 : 150));
        }
    }

    if (action === "walk") {
        spriteResetTimer = setTimeout(() => animateSprites("idle"), 1300);
    } else if (action === "observe") {
        spriteResetTimer = setTimeout(() => animateSprites("idle"), 900);
    } else if (action === "celebrate") {
        spriteResetTimer = setTimeout(() => animateSprites("idle"), 1800);
    }
}

function renderArchive(category) {
    document.querySelector("#archive-grid").innerHTML = archive[category].map(([name, image, description, source, imageClass]) => `
        <article class="archive-item">
            <div class="archive-item-image ${imageClass}"><img src="${image}" alt="Vista previa de ${name}" loading="lazy"></div>
            <div class="archive-item-copy">
                <h3>${name}</h3>
                <p>${description}</p>
                ${source ? `<a href="${source}" target="_blank" rel="noopener" download>Descargar original ↓</a>` : "<span class='pixel-label'>Original integrado</span>"}
            </div>
        </article>
    `).join("");
}

const CLIMATE_ENDPOINT = "https://arclim.mma.gob.cl/api/datos/comunas/json/?attributes=NOM_COMUNA%2c%24CLIMA%24warmest_night%24annual%24present";
const bundledClimate = {
    value: 16.1411,
    commune: "PROVIDENCIA",
    consultedAt: "2026-12-05T23:55:00-03:00",
    source: "ARClim · Ministerio del Medio Ambiente"
};

function renderClimate(data, status) {
    document.querySelector("#climate-value").textContent = Number(data.value).toLocaleString("es-CL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.querySelector("#climate-date").textContent = new Intl.DateTimeFormat("es-CL", {
        dateStyle: "medium",
        timeStyle: "short"
    }).format(new Date(data.consultedAt));
    const statusNode = document.querySelector("#climate-status");
    statusNode.textContent = status;
    statusNode.classList.toggle("error", status.startsWith("No se pudo"));
}

async function refreshClimate() {
    const button = document.querySelector("#refresh-climate");
    button.disabled = true;
    button.textContent = "Consultando…";
    const previous = loadJSON(CLIMATE_KEY, bundledClimate);
    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 12000);
        const response = await fetch(CLIMATE_ENDPOINT, { cache: "no-store", signal: controller.signal });
        clearTimeout(timeout);
        if (!response.ok) throw new Error(`ARClim respondió ${response.status}`);
        const payload = await response.json();
        const value = payload.data?.values?.find((row) => row[0] === "PROVIDENCIA")?.[1];
        if (typeof value !== "number" || !Number.isFinite(value)) throw new Error("Providencia no apareció en la respuesta");
        const fresh = { ...bundledClimate, value, consultedAt: new Date().toISOString() };
        localStorage.setItem(CLIMATE_KEY, JSON.stringify(fresh));
        renderClimate(fresh, "Datos obtenidos de ARClim y guardados en este dispositivo.");
        showToast("Dato ARClim actualizado");
    } catch (error) {
        console.warn("Falló la consulta ARClim", error);
        renderClimate(previous, `No se pudo conectar con ARClim. Se conserva el último dato consultado el ${formatDate(previous.consultedAt)}.`);
        showToast("Sin conexión: se muestra el último dato guardado.");
    } finally {
        button.disabled = false;
        button.innerHTML = "<span>↻</span> Actualizar";
    }
}

function formatDate(date) {
    return new Intl.DateTimeFormat("es-CL", { dateStyle: "medium", timeStyle: "short" }).format(new Date(date));
}

function showToast(message) {
    const toast = document.querySelector("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2700);
}

function escapeHTML(text) {
    const element = document.createElement("div");
    element.textContent = text || "";
    return element.innerHTML;
}

document.querySelector("#start-game").addEventListener("click", () => {
    state.screen = "explore";
    state.space = state.space || 0;
    renderRoute();
    showScreen("explore");
});

document.querySelectorAll("[data-nav]").forEach((button) => button.addEventListener("click", () => showScreen(button.dataset.nav)));
document.querySelectorAll("[data-time]").forEach((button) => {
    button.addEventListener("click", () => {
        state.time = button.dataset.time;
        saveProgress();
        renderRoute();
        animateSprites("observe");
    });
});

document.querySelector("#previous-space").addEventListener("click", () => goToSpace(state.space - 1));
document.querySelector("#next-space").addEventListener("click", () => {
    if (state.space === routes.length - 1) {
        showScreen("missions");
        return;
    }
    goToSpace(state.space + 1);
});
document.querySelector("#open-space-action").addEventListener("click", openObservation);
document.querySelector("#toggle-route").addEventListener("click", () => {
    const map = document.querySelector("#route-map");
    map.hidden = !map.hidden;
    document.querySelector("#toggle-route").textContent = map.hidden ? "Ver mapa" : "Cerrar mapa";
});
document.querySelector("#current-space-button").addEventListener("click", () => {
    const map = document.querySelector("#route-map");
    map.hidden = false;
    map.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
document.querySelector("#route-map").addEventListener("click", (event) => {
    const button = event.target.closest("[data-space]");
    if (button) goToSpace(Number(button.dataset.space));
});
document.querySelector("#mission-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-mission]");
    if (button) openMission(Number(button.dataset.mission));
});
document.querySelector("#refresh-climate").addEventListener("click", refreshClimate);
document.querySelectorAll("[data-archive]").forEach((button) => {
    button.addEventListener("click", () => {
        activeArchive = button.dataset.archive;
        document.querySelectorAll("[data-archive]").forEach((item) => item.classList.toggle("active", item === button));
        renderArchive(activeArchive);
    });
});
document.querySelectorAll("[data-open-install]").forEach((button) => {
    button.addEventListener("click", () => document.querySelector("#install-dialog").showModal());
});
document.querySelectorAll("dialog .dialog-close").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => lastFocus?.focus());
});
document.querySelector("#mission-dialog").addEventListener("close", () => animateSprites("idle"));

renderRoute();
renderArchive(activeArchive);
renderClimate(loadJSON(CLIMATE_KEY, bundledClimate), "Último dato disponible guardado localmente. Usa “Actualizar” para consultar ARClim.");
if (state.visited.length > 1 || Object.values(state.missions).some(Boolean)) {
    document.querySelector("#home-save-note").textContent = `Hay una partida guardada: ${state.visited.length} de 18 espacios visitados.`;
}
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("service-worker.js").catch((error) => console.warn("No se pudo registrar la PWA", error));
    });
}
