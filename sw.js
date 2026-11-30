"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Service Worker - Version 5
========================================== */

const CACHE_NAME = "hosa-m-academy-v5";
const CACHE_PREFIX = "hosa-m-academy-";

const APP_SCOPE = self.registration.scope;

const FILES_TO_CACHE = [
    new URL("./", APP_SCOPE).href,
    new URL("index.html", APP_SCOPE).href,
    new URL("bibliotheque.html", APP_SCOPE).href,
    new URL("discipline.html", APP_SCOPE).href,

    new URL("css/style.css", APP_SCOPE).href,
    new URL("js/main.js", APP_SCOPE).href,

    new URL("manifest.json", APP_SCOPE).href,

    new URL("assets/icon-192.png", APP_SCOPE).href,
    new URL("assets/icon-512.png", APP_SCOPE).href,
    new URL("assets/logo-academy-medecine.png", APP_SCOPE).href,
    new URL("assets/logo-groupe-hosam.png", APP_SCOPE).href,
    new URL("assets/photo-fondateur.png", APP_SCOPE).href
];

/* ==========================================
   1. INSTALLATION
========================================== */

self.addEventListener("install", function (event) {

    event.waitUntil(

        caches.open(CACHE_NAME)

            .then(function (cache) {

                console.log(
                    "Ho-Sa-M Academy : installation du nouveau cache."
                );

                return cache.addAll(FILES_TO_CACHE);

            })

            .then(function () {

                return self.skipWaiting();

            })

    );

});

/* ==========================================
   2. ACTIVATION
========================================== */

self.addEventListener("activate", function (event) {

    event.waitUntil(

        caches.keys()

            .then(function (cacheNames) {

                const oldCaches = cacheNames.filter(function (name) {

                    return (
                        name.startsWith(CACHE_PREFIX) &&
                        name !== CACHE_NAME
                    );

                });

                return Promise.all(

                    oldCaches.map(function (name) {

                        console.log(
                            "Suppression de l'ancien cache :",
                            name
                        );

                        return caches.delete(name);

                    })

                );

            })

            .then(function () {

                return self.clients.claim();

            })

    );

});

/* ==========================================
   3. GESTION DES REQUÊTES
========================================== */

self.addEventListener("fetch", function (event) {

    const request = event.request;

    if (request.method !== "GET") {
        return;
    }

    const requestURL = new URL(request.url);

    if (requestURL.origin !== self.location.origin) {
        return;
    }

    /* --------------------------------------
       A. PAGES HTML
       Priorité au réseau
    -------------------------------------- */

    if (request.mode === "navigate") {

        event.respondWith(

            fetch(request)

                .then(async function (response) {

                    if (response.ok) {

                        const cache = await caches.open(CACHE_NAME);

                        await cache.put(
                            request,
                            response.clone()
                        );

                    }

                    return response;

                })

                .catch(async function () {

                    const cachedPage = await caches.match(request);

                    if (cachedPage) {
                        return cachedPage;
                    }

                    const homePage = await caches.match(
                        new URL("index.html", APP_SCOPE).href
                    );

                    if (homePage) {
                        return homePage;
                    }

                    return new Response(
                        "Ho-Sa-M Academy : cette page est indisponible hors connexion.",
                        {
                            status: 503,
                            headers: {
                                "Content-Type": "text/plain; charset=utf-8"
                            }
                        }
                    );

                })

        );

        return;
    }

    /* --------------------------------------
       B. RESSOURCES STATIQUES
    -------------------------------------- */

    const cacheableDestinations = [
        "style",
        "script",
        "image",
        "font",
        "manifest",
        "worker"
    ];

    if (!cacheableDestinations.includes(request.destination)) {
        return;
    }

    event.respondWith(

        fetch(request)

            .then(async function (response) {

                if (response.ok && response.type === "basic") {

                    const cache = await caches.open(CACHE_NAME);

                    await cache.put(
                        request,
                        response.clone()
                    );

                }

                return response;

            })

            .catch(async function () {

                const cachedResource = await caches.match(request);

                if (cachedResource) {
                    return cachedResource;
                }

                return new Response(
                    "Ressource indisponible hors connexion.",
                    {
                        status: 503,
                        headers: {
                            "Content-Type": "text/plain; charset=utf-8"
                        }
                    }
                );

            })

    );

});

/* ==========================================
   FIN DU SERVICE WORKER
========================================== */
