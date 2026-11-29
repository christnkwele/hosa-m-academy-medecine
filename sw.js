// ==========================================
// Ho-Sa-M Academy Médecine
// Service Worker - Version 4
// Gestion du fonctionnement hors connexion
// ==========================================

"use strict";

// Nom de la version actuelle du cache
const CACHE_NAME = "hosa-m-academy-v4";

// Préfixe réservé aux caches de Ho-Sa-M
const CACHE_PREFIX = "hosa-m-academy-";

// Adresse de base de l'application
const APP_SCOPE = self.registration.scope;

// Fichiers essentiels de l'application
const FILES_TO_CACHE = [
    new URL("./", APP_SCOPE).href,
    new URL("index.html", APP_SCOPE).href,
    new URL("CSS/style.css", APP_SCOPE).href,
    new URL("js/main.js", APP_SCOPE).href,
    new URL("manifest.json", APP_SCOPE).href
];


// ==========================================
// 1. INSTALLATION
// ==========================================

self.addEventListener("install", function (event) {

    event.waitUntil(

        caches.open(CACHE_NAME)

            .then(function (cache) {

                console.log(
                    "Ho-Sa-M : mise en cache des fichiers essentiels."
                );

                return cache.addAll(FILES_TO_CACHE);

            })

            .then(function () {

                return self.skipWaiting();

            })

    );

});


// ==========================================
// 2. ACTIVATION
// ==========================================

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


// ==========================================
// 3. GESTION DES REQUÊTES
// ==========================================

self.addEventListener("fetch", function (event) {

    const request = event.request;

    // Ne pas intercepter les requêtes autres que GET
    if (request.method !== "GET") {

        return;

    }

    const requestURL = new URL(request.url);

    // Ignorer les ressources provenant d'autres sites
    if (requestURL.origin !== self.location.origin) {

        return;

    }


    // ======================================
    // A. PAGES HTML
    // Priorité au réseau
    // ======================================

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

                    // Rechercher la page demandée dans le cache
                    const cachedPage = await caches.match(request);

                    if (cachedPage) {

                        return cachedPage;

                    }

                    // Rechercher la page d'accueil
                    const homePage = await caches.match(
                        new URL("index.html", APP_SCOPE).href
                    );

                    if (homePage) {

                        return homePage;

                    }

                    // Message de secours
                    return new Response(

                        "Ho-Sa-M Academy : cette page n'est pas disponible hors connexion.",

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


    // ======================================
    // B. RESSOURCES STATIQUES
    // Priorité au réseau, puis au cache
    // ======================================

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


// ==========================================
// FIN DU SERVICE WORKER
// Ho-Sa-M Academy Médecine
// ==========================================
