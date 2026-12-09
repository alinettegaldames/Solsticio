// Genera los dos APK de prueba (vertical y horizontal) y los copia a dist/.
// Requiere Android Studio instalado (trae Java y el SDK de Android).
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import os from "node:os";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const android = join(root, "android");
const env = { ...process.env };

if (!env.JAVA_HOME) {
    for (const p of ["C:/Program Files/Android/Android Studio/jbr", "/Applications/Android Studio.app/Contents/jbr/Contents/Home"]) {
        if (existsSync(p)) { env.JAVA_HOME = p; break; }
    }
}
if (!env.ANDROID_HOME) {
    const sdk = join(os.homedir(), process.platform === "win32" ? "AppData/Local/Android/Sdk" : "Library/Android/sdk");
    if (existsSync(sdk)) env.ANDROID_HOME = sdk;
}
if (!env.JAVA_HOME || !env.ANDROID_HOME) {
    console.error("Falta Android Studio (Java o el SDK de Android). Instálalo y ábrelo una vez antes de generar el APK.");
    process.exit(1);
}

const gradle = process.platform === "win32" ? `"${join(android, "gradlew.bat")}"` : "./gradlew";
execSync(`${gradle} assembleVerticalDebug assembleHorizontalDebug`, { cwd: android, stdio: "inherit", env });

const dist = join(root, "dist");
mkdirSync(dist, { recursive: true });
for (const flavor of ["vertical", "horizontal"]) {
    const apk = join(android, "app/build/outputs/apk", flavor, "debug", `app-${flavor}-debug.apk`);
    const target = join(dist, `Solsticio-${flavor}.apk`);
    copyFileSync(apk, target);
    console.log("APK listo:", target);
}
