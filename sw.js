"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Service Worker - Version 7
========================================== */

const CACHE_NAME = "hosa-m-academy-v7";
const CACHE_PREFIX = "hosa-m-academy-";

const APP_SCOPE = self.registration.scope;

const FILES_TO_CACHE = [
    "./",
    "index.html",
    "bibliotheque.html",
    "discipline.html",
    "css/style.css",
    "js/main.js",
    "manifest.json",
    "assets/icon-192.png",
    "assets/icon-512.png",
    "assets/logo-groupe-hosam.png",
    "assets/photo-fondateur.png"
];

const OFFLINE_MESSAGE =
    "Ho-Sa-M Academy : cette page est indisponible hors connexion.";

/* ==========================================
   OUTILS
========================================== */

function getAppURL(path) {
    return new URL(path, APP_SCOPE).href;
}

async function cacheResource(cache, path) {
    const url = getAppURL(path);

    try {
        const response = await fetch(url, {
            cache: "reload"
        });

        if (response.ok && response.type === "basic") {
            await cache.put(url, response.clone());

            console.log("Ressource mise en cache :", path);

            return true;
        }

        console.warn(
            "Ressource non mise en cache :",
            path,
            response.status
        );

    } catch (error) {
        console.warn(
            "Ressource inaccessible pendant l'installation :",
            path,
            error
        );
    }

    return false;
}

function offlineResponse(message = OFFLINE_MESSAGE) {
    return new Response(message, {
        status: 503,
        headers: {
            "Content-Type": "text/plain; charset=utf-8"
        }
    });
}

/* ==========================================
   1. INSTALLATION
========================================== */

self.addEventListener("install", function (event) {

    event.waitUntil(

        (async function () {

            const cache = await caches.open(CACHE_NAME);

            console.log(
                "Ho-Sa-M Academy : installation du cache v7."
            );

            const results = await Promise.all(
                FILES_TO_CACHE.map(function (file) {
                    return cacheResource(cache, file);
                })
            );

            const cachedCount = results.filter(Boolean).length;

            console.log(
                "Installation terminée :",
                cachedCount,
                "/",
                FILES_TO_CACHE.length,
                "ressources mises en cache."
            );

            await self.skipWaiting();

        })()

    );

});

/* ==========================================
   2. ACTIVATION
========================================== */

self.addEventListener("activate", function (event) {

    event.waitUntil(

        (async function () {

            const cacheNames = await caches.keys();

            const oldCaches = cacheNames.filter(function (name) {

                return (
                    name.startsWith(CACHE_PREFIX) &&
                    name !== CACHE_NAME
                );

            });

            await Promise.all(

                oldCaches.map(async function (name) {

                    console.log(
                        "Suppression de l'ancien cache :",
                        name
                    );

                    await caches.delete(name);

                })

            );

            await self.clients.claim();

            console.log(
                "Ho-Sa-M Academy : Service Worker v7 activé."
            );

        })()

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

    /* ======================================
       A. PAGES HTML
       Priorité au réseau
    ====================================== */

    if (request.mode === "navigate") {

        event.respondWith(

            (async function () {

                try {

                    const response = await fetch(request);

                    if (response.ok) {

                        const cache = await caches.open(CACHE_NAME);

                        await cache.put(
                            request,
                            response.clone()
                        );

                    }

                    return response;

                } catch (error) {

                    const cachedPage = await caches.match(request);

                    if (cachedPage) {
                        return cachedPage;
                    }

                    const cachedByPath = await caches.match(
                        requestURL.pathname,
                        {
                            ignoreSearch: true
                        }
                    );

                    if (cachedByPath) {
                        return cachedByPath;
                    }

                    const homePage = await caches.match(
                        getAppURL("index.html")
                    );

                    if (homePage) {
                        return homePage;
                    }

                    return offlineResponse();

                }

            })()

        );

        return;
    }

    /* ======================================
       B. RESSOURCES STATIQUES
    ====================================== */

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

        (async function () {

            try {

                const response = await fetch(request);

                if (response.ok && response.type === "basic") {

                    const cache = await caches.open(CACHE_NAME);

                    await cache.put(
                        request,
                        response.clone()
                    );

                }

                return response;

            } catch (error) {

                const cachedResource = await caches.match(request);

                if (cachedResource) {
                    return cachedResource;
                }

                return offlineResponse(
                    "Ho-Sa-M Academy : cette ressource est indisponible hors connexion."
                );

            }

        })()

    );

});

/* ==========================================
   FIN DU SERVICE WORKER v7
========================================== */
