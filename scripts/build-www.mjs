// Copia los archivos del juego a www/ (la carpeta que Capacitor mete dentro del APK).
import { cpSync, rmSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const out = join(root, "www");
const files = ["index.html", "style.css", "sound.js", "app.js", "config.js", "manifest.webmanifest", "service-worker.js"];
// Solo lo que el juego usa (los .ai, .docx y vistas previas no van en el APK).
const folders = [
    "assets/ui", "assets/intro", "assets/iconos", "assets/Identidad",
    "assets/sprites/frames", "assets/sprites/acciones", "assets/Pixel app/Pixel app", "assets/fonts", "assets/audio"
];

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of files) cpSync(join(root, f), join(out, f));
for (const d of folders) {
    cpSync(join(root, d), join(out, d), {
        recursive: true,
        filter: (src) => !/\.(docx|ai)$/i.test(src)
    });
}
console.log("www/ listo");
