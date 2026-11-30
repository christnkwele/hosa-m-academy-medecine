"use strict";

const CACHE_NAME = "hosam-academy-v6";

const APP_FILES = [
    "./",
    "./index.html",
    "./bibliotheque.html",
    "./discipline.html",
    "./css/style.css",
    "./js/main.js",
    "./manifest.json",
    "./assets/icon-192.png",
    "./assets/icon-512.png",
    "./assets/logo-academy-medecine.png",
    "./assets/logo-groupe-hosam.png",
    "./assets/photo-fondateur.png"
];

// Installation et mise en cache des fichiers essentiels.
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_FILES))
            .then(() => self.skipWaiting())
    );
});

// Activation et suppression des anciennes versions du cache.
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys =>
                Promise.all(
                    keys
                        .filter(key => key !== CACHE_NAME)
                        .map(key => caches.delete(key))
                )
            )
            .then(() => self.clients.claim())
    );
});

// Gestion des requêtes.
self.addEventListener("fetch", event => {
    const request = event.request;

    if (request.method !== "GET") {
        return;
    }

    // Pour les pages : privilégier la version en ligne.
    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request)
                .then(response => {
                    const copy = response.clone();

                    caches.open(CACHE_NAME)
                        .then(cache => cache.put(request, copy));

                    return response;
                })
                .catch(() =>
                    caches.match(request)
                        .then(response =>
                            response || caches.match("./index.html")
                        )
                )
        );

        return;
    }

    // Pour les autres ressources : cache puis réseau.
    event.respondWith(
        caches.match(request)
            .then(cachedResponse => {
                if (cachedResponse) {
                    return cachedResponse;
                }

                return fetch(request).then(response => {
                    if (response && response.status === 200) {
                        const copy = response.clone();

                        caches.open(CACHE_NAME)
                            .then(cache => cache.put(request, copy));
                    }

                    return response;
                });
            })
    );
});
