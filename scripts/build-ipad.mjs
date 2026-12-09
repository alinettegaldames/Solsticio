// Genera dos proyectos de Swift Playgrounds para iPad (vertical y horizontal) en dist/ipad/
// y un .zip de cada uno para pasarlos al iPad. Usa la carpeta www/ (correr antes build-www.mjs).
import { execSync } from "node:child_process";
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const www = join(root, "www");
const out = join(root, "dist", "ipad");
if (!existsSync(join(www, "index.html"))) {
    console.error("Falta www/. Corre primero: node scripts/build-www.mjs");
    process.exit(1);
}

const pkgTemplate = readFileSync(join(root, "scripts/ipad/Package.swift.txt"), "utf8");
const appTemplate = readFileSync(join(root, "scripts/ipad/SolsticioApp.swift.txt"), "utf8");

const versions = [
    {
        folder: "Solsticio-Vertical", name: "Solsticio Vertical", layout: "portrait",
        bundle: "cl.laciudadnoseenfria.solsticio.vertical",
        orientations: [".portrait", ".portraitUpsideDown(.when(deviceFamilies: [.pad]))"]
    },
    {
        folder: "Solsticio-Horizontal", name: "Solsticio Horizontal", layout: "landscape",
        bundle: "cl.laciudadnoseenfria.solsticio.horizontal",
        orientations: [".landscapeRight", ".landscapeLeft"]
    }
];

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const v of versions) {
    const dir = join(out, `${v.folder}.swiftpm`);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "Package.swift"), pkgTemplate
        .replace("__PACKAGE__", v.folder.replace("-", ""))
        .replace("__NAME__", v.name)
        .replace("__BUNDLE__", v.bundle)
        .replace("__ORIENTATIONS__", v.orientations.map((o) => `                ${o}`).join(",\n")));
    writeFileSync(join(dir, "SolsticioApp.swift"), appTemplate.replace("__LAYOUT__", v.layout));
    // Ícono de la app (el mismo de Android: assets/iconos/icon-512.png sobre fondo crema)
    const iconSet = join(dir, "Assets.xcassets", "AppIcon.appiconset");
    mkdirSync(iconSet, { recursive: true });
    writeFileSync(join(dir, "Assets.xcassets", "Contents.json"), JSON.stringify({ info: { author: "xcode", version: 1 } }, null, 2));
    writeFileSync(join(iconSet, "Contents.json"), JSON.stringify({
        images: [{ filename: "AppIcon.png", idiom: "universal", platform: "ios", size: "1024x1024" }],
        info: { author: "xcode", version: 1 }
    }, null, 2));
    cpSync(join(root, "scripts/ipad/AppIcon.png"), join(iconSet, "AppIcon.png"));
    cpSync(www, join(dir, "www"), { recursive: true });
    writeFileSync(join(dir, "www", "config.js"),
        `// Versión para iPad (Swift Playgrounds)\nwindow.SOLSTICIO_LAYOUT = "${v.layout}";\n`);

    const zip = join(out, `${v.folder}.zip`);
    const winTar = "C:\\Windows\\System32\\tar.exe";
    if (process.platform === "win32" && existsSync(winTar)) {
        // hdrcharset=UTF-8: los nombres con tildes y ñ (p. ej. "Plaza mañana") llegan bien al iPad
        execSync(`"${winTar}" -a -c -f "${zip}" --options zip:hdrcharset=UTF-8 "${v.folder}.swiftpm"`, { cwd: out, stdio: "inherit" });
    } else {
        execSync(`zip -qr "${zip}" "${v.folder}.swiftpm"`, { cwd: out, stdio: "inherit" });
    }
    console.log("iPad listo:", zip);
}
