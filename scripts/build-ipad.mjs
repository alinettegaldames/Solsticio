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
    cpSync(www, join(dir, "www"), { recursive: true });
    writeFileSync(join(dir, "www", "config.js"),
        `// Versión para iPad (Swift Playgrounds)\nwindow.SOLSTICIO_LAYOUT = "${v.layout}";\n`);

    const zip = join(out, `${v.folder}.zip`);
    const winTar = "C:\\Windows\\System32\\tar.exe";
    if (process.platform === "win32" && existsSync(winTar)) {
        execSync(`"${winTar}" -a -c -f "${zip}" "${v.folder}.swiftpm"`, { cwd: out, stdio: "inherit" });
    } else {
        execSync(`zip -qr "${zip}" "${v.folder}.swiftpm"`, { cwd: out, stdio: "inherit" });
    }
    console.log("iPad listo:", zip);
}
