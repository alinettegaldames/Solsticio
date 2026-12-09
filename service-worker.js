const CACHE_NAME = "solsticio-v17";
const APP_SHELL = [
    "./",
    "./index.html",
    "./style.css",
    "./assets/fonts/solsticio-pixel.ttf",
    "./sound.js",
    "./app.js",
    "./config.js",
    "./manifest.webmanifest",
    "./assets/iconos/icon-192.png",
    "./assets/iconos/icon-512.png",
    "./assets/Identidad/Identidad/5C9947ED-4F00-48F9-94DD-736F1E220021.png",
    "./assets/Identidad/Identidad/8FBCCFEA-C0D6-464C-A2A5-337B6A5A9F9C.png",
    "./assets/sprites/frames/human-idle.png",
    "./assets/sprites/frames/human-turn.png",
    "./assets/sprites/frames/human-walk-1.png",
    "./assets/sprites/frames/human-walk-2.png",
    "./assets/sprites/frames/human-walk-3.png",
    "./assets/sprites/frames/human-walk-4.png",
    "./assets/sprites/frames/human-walk-5.png",
    "./assets/sprites/frames/human-walk-6.png",
    "./assets/sprites/frames/human-walk-7.png",
    "./assets/sprites/frames/human-interact.png",
    "./assets/sprites/frames/human-celebrate.png",
    "./assets/sprites/frames/dog-idle.png",
    "./assets/sprites/frames/dog-turn.png",
    "./assets/sprites/frames/dog-walk-1.png",
    "./assets/sprites/frames/dog-walk-2.png",
    "./assets/sprites/frames/dog-walk-3.png",
    "./assets/sprites/frames/dog-walk-4.png",
    "./assets/sprites/frames/dog-walk-5.png",
    "./assets/sprites/frames/dog-interact.png",
    "./assets/sprites/frames/dog-rest.png",
    "./assets/Pixel app/Pixel app/Plaza maÃ±ana/Entrada plaza maÃ±ana.png"
];

self.addEventListener("install", (event) => {
    event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    const request = event.request;
    const url = new URL(request.url);
    if (request.method !== "GET" || url.origin === "https://arclim.mma.gob.cl") return;

    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
                    return response;
                })
                .catch(() => caches.match("./index.html"))
        );
        return;
    }

    if (url.origin === self.location.origin && (request.destination === "script" || request.destination === "style")) {
        event.respondWith(fetch(request).then((response) => {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            return response;
        }).catch(() => caches.match(request)));
        return;
    }

    if (url.origin === self.location.origin) {
        event.respondWith(
            caches.match(request).then((cached) => cached || fetch(request).then((response) => {
                if (response.ok && (request.destination === "image" || request.destination === "script" || request.destination === "style")) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                }
                return response;
            }))
        );
    }
});
