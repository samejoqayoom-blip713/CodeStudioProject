const CACHE_NAME = "code-studio-v2";

const FILES = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./editor.html",
    "./editor.css",
    "./editor.js",
    "./projects.html",
    "./projects.css",
    "./projects.js",
    "./learn.html",
    "./learn.css",
    "./learn.js",
    "./lesson.html",
    "./lesson.css",
    "./lesson.js",
    "./quiz.html",
    "./quiz.css",
    "./quiz.js",
    "./manifest.json"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FILES))
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});