"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Service Worker - Version 12
   Cache optimisé et fonctionnement hors ligne
========================================== */

const CACHE_NAME = "hosa-m-academy-v12";
const CACHE_PREFIX = "hosa-m-academy-";
const APP_SCOPE = self.registration.scope;

const CORE_FILES = [
    "./",
    "index.html",
    "bibliothèque.html",
    "discipline.html",
    "qcm.html",
    "manifest.json"
];

/*
 * Ressources complémentaires.
 * Plusieurs chemins sont proposés pour tenir compte
 * des différentes structures déjà utilisées dans le projet.
 */

const OPTIONAL_FILES = [
    "css/style.css",
    "CSS/style.css",

    "js/main.js",
    "js/banque-qcm.js",
    "js/correction-qcm.js",
    "js/historique-qcm.js",
    "js/resultats-qcm.js",
    "js/session-qcm.js",

    "actifs/icône-192.png",
    "actifs/icône-512.png",
    "actifs/icône-original-optimisé Ho-Sa-M Academy Médecine.png",
    "actifs/logo-groupe-hosam.png",
    "actifs/photo-fondateur.png",

    "assets/icon-192.png",
    "assets/icon-512.png",
    "assets/icon-original-optimized Ho-Sa-M Academy Médecine.png",
    "assets/logo-groupe-hosam.png",
    "assets/photo-fondateur.png"
];

const OFFLINE_MESSAGE =
    "Ho-Sa-M Academy : cette page est indisponible hors connexion.";


/* ==========================================
   1. OUTILS
========================================== */

function appURL(path) {
    return new URL(path, APP_SCOPE).href;
}

function isInsideAppScope(url) {
    return url.href.startsWith(APP_SCOPE);
}


/* ==========================================
   2. MISE EN CACHE SÉCURISÉE
========================================== */

async function cacheFile(cache, path) {
    const url = appURL(path);

    try {
        const response = await fetch(url, {
            cache: "no-store"
        });

        if (!response.ok || response.type !== "basic") {
            return false;
        }

        await cache.put(url, response.clone());
        return true;

    } catch (error) {
        console.warn("Ressource non mise en cache :", path);
        return false;
    }
}


/* ==========================================
   3. RECHERCHE DANS LE CACHE
========================================== */

async function findCachedResource(request) {
    const exactMatch = await caches.match(request);

    if (exactMatch) {
        return exactMatch;
    }

    const url = new URL(request.url);
    url.search = "";

    return await caches.match(url.href);
}


/* ==========================================
   4. RÉPONSE HORS CONNEXION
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
   5. INSTALLATION
========================================== */

self.addEventListener("install", event => {

    event.waitUntil((async () => {

        console.log("Installation Ho-Sa-M Academy V12.");

        const cache = await caches.open(CACHE_NAME);

        /*
         * Les pages essentielles sont chargées en priorité.
         * Une page essentielle inaccessible interrompt
         * l'installation afin d'éviter un cache incomplet.
         */

        const essentialResults = await Promise.all(
            CORE_FILES.map(path => cacheFile(cache, path))
        );

        if (essentialResults.some(result => !result)) {

            await caches.delete(CACHE_NAME);

            throw new Error(
                "Installation V12 interrompue : une page essentielle est inaccessible."
            );
        }

        /*
         * Les ressources complémentaires sont facultatives.
         * Leur absence ne bloque pas l'installation.
         */

        const optionalResults = await Promise.all(
            OPTIONAL_FILES.map(path => cacheFile(cache, path))
        );

        const successfulOptionalFiles =
            optionalResults.filter(Boolean).length;

        console.log(
            "Ressources complémentaires mises en cache :",
            successfulOptionalFiles,
            "/",
            OPTIONAL_FILES.length
        );

        await self.skipWaiting();

        console.log("Installation V12 terminée.");

    })());

});


/* ==========================================
   6. ACTIVATION
========================================== */

self.addEventListener("activate", event => {

    event.waitUntil((async () => {

        const cacheNames = await caches.keys();

        const oldCaches = cacheNames.filter(name =>
            name.startsWith(CACHE_PREFIX) &&
            name !== CACHE_NAME
        );

        await Promise.all(
            oldCaches.map(name => caches.delete(name))
        );

        await self.clients.claim();

        console.log("Ho-Sa-M Academy V12 activé.");

    })());

});


/* ==========================================
   7. GESTION DES REQUÊTES
========================================== */

self.addEventListener("fetch", event => {

    const request = event.request;

    if (request.method !== "GET") {
        return;
    }

    const requestURL = new URL(request.url);

    if (requestURL.origin !== self.location.origin) {
        return;
    }

    if (!isInsideAppScope(requestURL)) {
        return;
    }

    /*
     * A. PAGES HTML
     * Réseau prioritaire, cache en secours.
     */

    if (request.mode === "navigate") {

        event.respondWith((async () => {

            try {

                const response = await fetch(request);

                if (response.ok) {

                    const cache = await caches.open(CACHE_NAME);

                    await cache.put(request, response.clone());

                    return response;
                }

                const cachedPage =
                    await findCachedResource(request);

                if (cachedPage) {
                    return cachedPage;
                }

                return response;

            } catch (error) {

                const cachedPage =
                    await findCachedResource(request);

                if (cachedPage) {
                    return cachedPage;
                }

                const homePage = await caches.match(
                    appURL("index.html")
                );

                if (homePage) {
                    return homePage;
                }

                return offlineResponse();

            }

        })());

        return;
    }


    /*
     * B. RESSOURCES STATIQUES
     * Cache prioritaire pour accélérer l'affichage.
     */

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

    event.respondWith((async () => {

        const cachedResource =
            await findCachedResource(request);

        if (cachedResource) {

            /*
             * Retour immédiat de la ressource en cache.
             * Une actualisation réseau est lancée en arrière-plan.
             */

            fetch(request).then(async response => {

                if (response.ok && response.type === "basic") {

                    const cache = await caches.open(CACHE_NAME);

                    await cache.put(request, response.clone());

                }

            }).catch(() => {});

            return cachedResource;
        }

        try {

            const response = await fetch(request);

            if (response.ok && response.type === "basic") {

                const cache = await caches.open(CACHE_NAME);

                await cache.put(request, response.clone());

            }

            return response;

        } catch (error) {

            return offlineResponse(
                "Ho-Sa-M Academy : cette ressource est indisponible hors connexion."
            );

        }

    })());

});


/* ==========================================
   FIN DU SERVICE WORKER V12
========================================== */
