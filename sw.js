"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Service Worker - Version 9
========================================== */

const CACHE_NAME = "hosa-m-academy-v9";
const CACHE_PREFIX = "hosa-m-academy-";

const APP_SCOPE = self.registration.scope;

const OFFLINE_MESSAGE =
    "Ho-Sa-M Academy : cette page est indisponible hors connexion.";


/* ==========================================
   1. RESSOURCES À METTRE EN CACHE
========================================== */

const FILES_TO_CACHE = [

    /* Pages principales */
    "./",
    "index.html",
    "bibliothèque.html",
    "discipline.html",
    "qcm.html",

    /* Feuille de style */
    "CSS/style.css",

    /* Modules JavaScript généraux */
    "js/main.js",

    /* Modules du système QCM */
    "js/banque-qcm.js",
    "js/correction-qcm.js",
    "js/résultats-qcm.js",
    "js/historique-qcm.js",
    "js/session-qcm.js",

    /* Configuration PWA */
    "manifest.json",

    /* Icônes et images */
    "actifs/icône-192.png",
    "actifs/icône-512.png",
    "actifs/icône-original-optimisé Ho-Sa-M Academy Médecine.png",
    "actifs/logo-groupe-hosam.png",
    "actifs/photo-fondateur.png"

];


/* ==========================================
   2. OUTILS DE GESTION DES URL
========================================== */

function getAppURL(path) {

    return new URL(path, APP_SCOPE).href;

}


function isInsideAppScope(url) {

    return url.href.startsWith(APP_SCOPE);

}


/* ==========================================
   3. ENREGISTREMENT SÉCURISÉ DU CACHE
========================================== */

async function safeCachePut(cache, request, response) {

    try {

        if (
            !response ||
            !response.ok ||
            response.type !== "basic"
        ) {

            return false;

        }

        await cache.put(
            request,
            response.clone()
        );

        return true;

    } catch (error) {

        console.warn(
            "Impossible d'enregistrer cette ressource dans le cache :",
            request.url || request,
            error
        );

        return false;

    }

}


/* ==========================================
   4. MISE EN CACHE DES RESSOURCES
========================================== */

async function cacheResource(cache, path) {

    const url = getAppURL(path);

    try {

        const response = await fetch(url, {
            cache: "reload"
        });

        const saved = await safeCachePut(
            cache,
            url,
            response
        );

        if (saved) {

            console.log(
                "Ressource mise en cache :",
                path
            );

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


/* ==========================================
   5. RÉPONSE HORS CONNEXION
========================================== */

function offlineResponse(message = OFFLINE_MESSAGE) {

    return new Response(message, {

        status: 503,

        headers: {
            "Content-Type": "text/plain; charset=utf-8"
        }

    });

}


/* ==========================================
   6. RECHERCHE D'UNE RESSOURCE EN CACHE
========================================== */

async function findCachedResource(request) {

    const exactMatch = await caches.match(request);

    if (exactMatch) {

        return exactMatch;

    }

    const url = new URL(request.url);

    const cleanURL = new URL(url.href);

    cleanURL.search = "";

    const pathMatch = await caches.match(
        cleanURL.href
    );

    if (pathMatch) {

        return pathMatch;

    }

    return null;

}


/* ==========================================
   7. INSTALLATION
========================================== */

self.addEventListener("install", function(event) {

    event.waitUntil(

        (async function() {

            console.log(
                "Ho-Sa-M Academy : installation du cache v9."
            );

            const cache = await caches.open(CACHE_NAME);

            const results = await Promise.all(

                FILES_TO_CACHE.map(function(file) {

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
   8. ACTIVATION
========================================== */

self.addEventListener("activate", function(event) {

    event.waitUntil(

        (async function() {

            const cacheNames = await caches.keys();

            const oldCaches = cacheNames.filter(function(name) {

                return (
                    name.startsWith(CACHE_PREFIX) &&
                    name !== CACHE_NAME
                );

            });

            await Promise.all(

                oldCaches.map(async function(name) {

                    console.log(
                        "Suppression de l'ancien cache :",
                        name
                    );

                    await caches.delete(name);

                })

            );

            await self.clients.claim();

            console.log(
                "Ho-Sa-M Academy : Service Worker v9 activé."
            );

        })()

    );

});


/* ==========================================
   9. GESTION DES REQUÊTES
========================================== */

self.addEventListener("fetch", function(event) {

    const request = event.request;

    /* Ignorer les requêtes autres que GET */

    if (request.method !== "GET") {

        return;

    }

    const requestURL = new URL(request.url);

    /* Ignorer les ressources externes */

    if (requestURL.origin !== self.location.origin) {

        return;

    }

    /* Ne pas intercepter les URL hors périmètre */

    if (!isInsideAppScope(requestURL)) {

        return;

    }


    /* ======================================
       A. PAGES HTML
       Réseau prioritaire
    ====================================== */

    if (request.mode === "navigate") {

        event.respondWith(

            (async function() {

                try {

                    const response = await fetch(request);

                    if (response.ok) {

                        const cache = await caches.open(CACHE_NAME);

                        await safeCachePut(
                            cache,
                            request,
                            response
                        );

                    }

                    return response;

                } catch (error) {

                    console.warn(
                        "Navigation hors connexion :",
                        requestURL.href
                    );

                    /* Recherche de la page exacte */

                    const cachedPage =
                        await findCachedResource(request);

                    if (cachedPage) {

                        return cachedPage;

                    }

                    /* Recherche de la page d'accueil */

                    const homePage = await caches.match(
                        getAppURL("index.html")
                    );

                    if (homePage) {

                        return homePage;

                    }

                    /* Dernier recours */

                    const rootPage = await caches.match(
                        getAppURL("./")
                    );

                    if (rootPage) {

                        return rootPage;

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

        (async function() {

            try {

                const response = await fetch(request);

                if (response.ok) {

                    const cache = await caches.open(CACHE_NAME);

                    await safeCachePut(
                        cache,
                        request,
                        response
                    );

                }

                return response;

            } catch (error) {

                console.warn(
                    "Ressource indisponible sur le réseau :",
                    requestURL.href
                );

                const cachedResource =
                    await findCachedResource(request);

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
   FIN DU SERVICE WORKER v9
========================================== */
