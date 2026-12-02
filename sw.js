"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Service Worker - Version 11
   Cache sécurisé et gestion hors connexion
========================================== */

const CACHE_NAME = "hosa-m-academy-v11";
const CACHE_PREFIX = "hosa-m-academy-";

const APP_SCOPE = self.registration.scope;

const OFFLINE_MESSAGE =
    "Ho-Sa-M Academy : cette page est indisponible hors connexion.";


/* ==========================================
   1. RESSOURCES ESSENTIELLES
========================================== */

const CORE_FILES = [

    "./",
    "index.html",
    "bibliothèque.html",
    "discipline.html",
    "qcm.html",

    "css/style.css",

    "js/main.js",
    "js/banque-qcm.js",
    "js/correction-qcm.js",
    "js/historique-qcm.js",
    "js/resultats-qcm.js",
    "js/session-qcm.js",

    "manifest.json",

    "assets/icon-192.png",
    "assets/icon-512.png",
    "assets/icon-original-optimized Ho-Sa-M Academy Médecine.png",
    "assets/logo-groupe-hosam.png",
    "assets/photo-fondateur.png"

];


/* ==========================================
   2. OUTILS URL
========================================== */

function getAppURL(path) {

    return new URL(path, APP_SCOPE).href;

}


function isInsideAppScope(url) {

    return url.href.startsWith(APP_SCOPE);

}


/* ==========================================
   3. CACHE SÉCURISÉ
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

        console.error(
            "Erreur de mise en cache :",
            request.url || request,
            error
        );

        return false;

    }

}


/* ==========================================
   4. CHARGEMENT D'UNE RESSOURCE
========================================== */

async function cacheResource(cache, path) {

    const url = getAppURL(path);

    try {

        const response = await fetch(url, {
            cache: "reload"
        });

        if (!response.ok) {

            console.error(
                "Ressource essentielle inaccessible :",
                path,
                response.status
            );

            return false;

        }

        return await safeCachePut(
            cache,
            url,
            response
        );

    } catch (error) {

        console.error(
            "Échec du chargement :",
            path,
            error
        );

        return false;

    }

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
   6. RECHERCHE DANS LE CACHE
========================================== */

async function findCachedResource(request) {

    const exactMatch = await caches.match(request);

    if (exactMatch) {

        return exactMatch;

    }

    const url = new URL(request.url);

    const cleanURL = new URL(url.href);

    cleanURL.search = "";

    return await caches.match(cleanURL.href);

}


/* ==========================================
   7. INSTALLATION
========================================== */

self.addEventListener("install", function(event) {

    event.waitUntil(

        (async function() {

            console.log(
                "Installation Ho-Sa-M Academy - Cache v11"
            );

            const cache = await caches.open(CACHE_NAME);

            const results = await Promise.all(

                CORE_FILES.map(function(file) {

                    return cacheResource(cache, file);

                })

            );

            const successfulFiles = results.filter(Boolean).length;

            console.log(
                "Ressources mises en cache :",
                successfulFiles,
                "/",
                CORE_FILES.length
            );

            /* Vérification des ressources essentielles */

            if (successfulFiles !== CORE_FILES.length) {

                console.error(
                    "Installation interrompue : cache incomplet."
                );

                await caches.delete(CACHE_NAME);

                throw new Error(
                    "Installation du Service Worker annulée : ressources manquantes."
                );

            }

            console.log(
                "Installation du cache v11 réussie."
            );

            /* Activation immédiate après installation réussie */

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

            /*
             * Nettoyage des anciens caches après
             * installation réussie de la nouvelle version.
             */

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
                "Ho-Sa-M Academy : Service Worker v11 activé."
            );

        })()

    );

});


/* ==========================================
   9. GESTION DES REQUÊTES
========================================== */

self.addEventListener("fetch", function(event) {

    const request = event.request;

    /* GET uniquement */

    if (request.method !== "GET") {

        return;

    }

    const requestURL = new URL(request.url);

    /* Ressources externes ignorées */

    if (requestURL.origin !== self.location.origin) {

        return;

    }

    /* Ressources hors application ignorées */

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

                        return response;

                    }

                    console.warn(
                        "Réponse de navigation non valide, recherche dans le cache :",
                        requestURL.href,
                        response.status
                    );

                    /* Page exacte */

                    const cachedPage =
                        await findCachedResource(request);

                    if (cachedPage) {

                        return cachedPage;

                    }

                    /* Accueil */

                    const homePage = await caches.match(
                        getAppURL("index.html")
                    );

                    if (homePage) {

                        return homePage;

                    }

                    /* Racine */

                    const rootPage = await caches.match(
                        getAppURL("./")
                    );

                    if (rootPage) {

                        return rootPage;

                    }

                    return response;

                } catch (error) {

                    console.warn(
                        "Navigation hors connexion :",
                        requestURL.href
                    );

                    /* Page exacte */

                    const cachedPage =
                        await findCachedResource(request);

                    if (cachedPage) {

                        return cachedPage;

                    }

                    /* Accueil */

                    const homePage = await caches.match(
                        getAppURL("index.html")
                    );

                    if (homePage) {

                        return homePage;

                    }

                    /* Racine */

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

                /* Réseau prioritaire */

                const response = await fetch(request);

                if (response.ok) {

                    const cache = await caches.open(CACHE_NAME);

                    await safeCachePut(
                        cache,
                        request,
                        response
                    );

                    return response;

                }

                console.warn(
                    "Réponse réseau non valide, recherche dans le cache :",
                    requestURL.href,
                    response.status
                );

                /* Recherche dans le cache si le serveur renvoie une erreur */

                const cachedResource =
                    await findCachedResource(request);

                if (cachedResource) {

                    return cachedResource;

                }

                return response;

            } catch (error) {

                console.warn(
                    "Ressource hors réseau :",
                    requestURL.href
                );

                /* Recherche dans le cache */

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
   FIN DU SERVICE WORKER v11
========================================== */
