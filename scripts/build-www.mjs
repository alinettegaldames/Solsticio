// Copia los archivos del juego a www/ (la carpeta que va dentro del APK, del IPA y del proyecto de iPad).
//
// Además, SOLO en la copia www/ (los archivos originales no se tocan):
//  1. Cambia los nombres de carpetas y archivos con tildes, ñ o espacios por nombres simples
//     ("Plaza mañana/Entrada plaza mañana.png" → "Plaza-manana/Entrada-plaza-manana.png")
//     y actualiza las rutas dentro de app.js, style.css, index.html y service-worker.js.
//     Así las imágenes cargan igual en Android, iPhone/iPad y Swift Playgrounds: al empaquetar
//     un IPA o un zip, los nombres con tilde a veces llegan dañados y la imagen no aparece.
//  2. Quita de los PNG los datos extra que no son imagen (metadatos caBX/eXIf/tEXt…).
//     Los pixeles quedan idénticos: el dibujo no cambia.
import { cpSync, rmSync, mkdirSync, readdirSync, statSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const out = join(root, "www");
const files = ["index.html", "style.css", "sound.js", "app.js", "config.js", "manifest.webmanifest", "service-worker.js"];
const textFiles = ["app.js", "style.css", "index.html", "service-worker.js"];
// Solo lo que el juego usa (los .ai, .docx y vistas previas no van en el APK).
const folders = [
    "assets/ui", "assets/intro", "assets/iconos", "assets/Identidad",
    "assets/sprites/frames", "assets/sprites/acciones", "assets/Pixel app/Pixel app", "assets/fonts", "assets/audio"
];

/* ---------- 1. Nombres simples (sin tildes, ñ ni espacios) ---------- */
const SAFE = /^[A-Za-z0-9._-]+$/;
const safeName = (name) => SAFE.test(name) ? name : name
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/-+/g, "-").replace(/-+\./g, ".").replace(/^-+|-+$/g, "");
const safePath = (rel) => rel.split("/").map(safeName).join("/");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of files) cpSync(join(root, f), join(out, f));

// Copia cada carpeta directo con el nombre simple (sin renombrar después: OneDrive bloquea eso)
const renamed = new Map(); // ruta original (relativa a www, con "/") → ruta nueva
function copyTree(origRel) {
    const newRel = safePath(origRel);
    if (newRel !== origRel) renamed.set(origRel, newRel);
    const src = join(root, origRel);
    if (statSync(src).isDirectory()) {
        mkdirSync(join(out, newRel), { recursive: true });
        const used = new Map();
        for (const name of readdirSync(src)) {
            if (/\.(docx|ai)$/i.test(name)) continue;
            const key = safeName(name).toLowerCase();
            if (used.has(key)) throw new Error(`Dos archivos quedarían con el mismo nombre: "${used.get(key)}" y "${name}" en ${origRel}`);
            used.set(key, name);
            copyTree(`${origRel}/${name}`);
        }
    } else {
        cpSync(src, join(out, newRel));
    }
}
for (const d of folders) {
    copyTree(d);
    // También las carpetas de arriba (p. ej. "assets/Pixel app" → "assets/Pixel-app")
    const parts = d.split("/");
    for (let i = 2; i < parts.length; i++) {
        const o = parts.slice(0, i).join("/"), n = safePath(o);
        if (o !== n) renamed.set(o, n);
    }
}

// Reemplaza las rutas entre comillas: completas ("assets/…"), con "./" (service worker)
// y relativas a una carpeta ("Plaza mañana/x.png", usadas con PIX + …). Primero las más largas.
const pairs = new Map();
const conflict = new Set();
function addPair(from, to) {
    if (from === to || conflict.has(from)) return;
    if (pairs.has(from) && pairs.get(from) !== to) { pairs.delete(from); conflict.add(from); return; }
    pairs.set(from, to);
}
for (const [o, n] of renamed) {
    const os = o.split("/"), ns = n.split("/");
    const isDir = statSync(join(out, n)).isDirectory();
    for (let i = 0; i < os.length; i++) {
        const from = os.slice(i).join("/") + (isDir ? "/" : "");
        const to = ns.slice(i).join("/") + (isDir ? "/" : "");
        addPair(from, to);
        if (i === 0) addPair("./" + from, "./" + to);
    }
}
const ordered = [...pairs].sort((a, b) => b[0].length - a[0].length);
for (const f of textFiles) {
    let text = readFileSync(join(out, f), "utf8");
    for (const [from, to] of ordered) {
        for (const q of ['"', "'"]) text = text.split(q + from + q).join(q + to + q);
    }
    writeFileSync(join(out, f), text);
}

// Comprobación: ninguna ruta de imagen/sonido con tildes o espacios, y todas existen
const ASSET = /["'`]([^"'`\n]*\.(?:png|jpe?g|webp|gif|mp3|wav|ttf))["'`]/gi;
const bases = ["", "assets/Pixel-app/Pixel-app/", "assets/ui/", "assets/sprites/acciones/", "assets/sprites/frames/", "assets/intro/"];
const problems = [];
for (const f of textFiles) {
    const text = readFileSync(join(out, f), "utf8");
    for (const m of text.matchAll(ASSET)) {
        const ref = m[1].replace(/^\.\//, "");
        if (ref.includes("${")) continue;
        if (/[^A-Za-z0-9._/-]/.test(ref)) { problems.push(`${f}: ruta con tilde o espacio: ${ref}`); continue; }
        if (!bases.some((b) => existsSync(join(out, b + ref)))) problems.push(`${f}: no existe: ${ref}`);
    }
}
if (problems.length) {
    console.error("Rutas con problemas en www/:\n  " + problems.join("\n  "));
    process.exit(1);
}

/* ---------- 2. PNG sin metadatos (pixeles idénticos) ---------- */
const DROP = new Set(["caBX", "eXIf", "tEXt", "iTXt", "zTXt", "tIME"]);
let saved = 0;
function cleanPngs(dir) {
    for (const name of readdirSync(dir)) {
        const abs = join(dir, name);
        if (statSync(abs).isDirectory()) { cleanPngs(abs); continue; }
        if (!/\.png$/i.test(name)) continue;
        const b = readFileSync(abs);
        if (b.length < 8 || b.readUInt32BE(0) !== 0x89504e47) continue;
        const parts = [b.subarray(0, 8)];
        let p = 8, changed = false;
        while (p + 12 <= b.length) {
            const len = b.readUInt32BE(p);
            const type = b.toString("latin1", p + 4, p + 8);
            const end = p + 12 + len;
            if (DROP.has(type)) changed = true; else parts.push(b.subarray(p, end));
            p = end;
            if (type === "IEND") break;
        }
        if (changed) {
            const clean = Buffer.concat(parts);
            saved += b.length - clean.length;
            writeFileSync(abs, clean);
        }
    }
}
cleanPngs(join(out, "assets"));

console.log(`www/ listo (${renamed.size} nombres simplificados, ${(saved / 1048576).toFixed(1)} MB de metadatos quitados)`);
