/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   SERVICE WORKER — VERSION 6
===================================================== */

const CACHE_NAME = "hosam-academy-v6";
const CACHE_PREFIX = "hosam-academy-";


/* =====================================================
   RESSOURCES ESSENTIELLES
===================================================== */

const APP_FILES = [
    "./",
    "./index.html",
    "./discipline.html",
    "./qcm.html",
    "./css/style.css",
    "./js/main.js",
    "./manifest.json",
];


/* =====================================================
   RESSOURCES COMPLÉMENTAIRES
===================================================== */

const OPTIONAL_FILES = [
    // Icônes et identité visuelle
    "./assets/icon-192.png",
    "./assets/icon-512.png",
    "./assets/logo-academy-medecine.png",
    "./assets/logo-groupe-hosam.png",
    "./assets/photo-fondateur.png",

    // Anatomie générale : les neuf cours
    "./cours/anatomie-humaine/introduction-anatomie-humaine.html",
    "./cours/anatomie-humaine/terminologie-anatomique.html",
    "./cours/anatomie-humaine/ostéologie-générale.html",
    "./cours/anatomie-humaine/arthrologie-générale.html",
    "./cours/anatomie-humaine/myologie-generale.html",
    "./cours/anatomie-humaine/angiologie-générale.html",
    "./cours/anatomie-humaine/neuroanatomie-générale.html",
    "./cours/anatomie-humaine/anatomie-topographique-generale.html",
    "./cours/anatomie-humaine/anatomie-fonctionnelle-générale.html",

    // Moteur d'évaluation QCM
    "./js/banque-qcm.js",
    "./js/session-qcm.js",
    "./js/correction-qcm.js",
    "./js/résultats-qcm.js",
    "./js/historique-qcm.js"
];

/* =====================================================
   INSTALLATION
===================================================== */

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)

            .then(async cache => {

                // Mise en cache des ressources essentielles
                await cache.addAll(CORE_FILES);

                // Mise en cache individuelle des ressources complémentaires
                await Promise.allSettled(

                    OPTIONAL_FILES.map(file =>

                        cache.add(file).catch(error => {

                            console.warn(
                                "Ressource complémentaire indisponible :",
                                file,
                                error
                            );

                        })

                    )

                );

            })

            .then(() => self.skipWaiting())

    );

});


/* =====================================================
   ACTIVATION ET NETTOYAGE DES ANCIENS CACHES
===================================================== */

self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys()

            .then(cacheNames => {

                return Promise.all(

                    cacheNames

                        .filter(name =>
                            name.startsWith(CACHE_PREFIX) &&
                            name !== CACHE_NAME
                        )

                        .map(name => caches.delete(name))

                );

            })

            .then(() => self.clients.claim())

    );

});


/* =====================================================
   MISE EN CACHE DES RÉPONSES
===================================================== */

async function mettreEnCache(request, response) {

    if (!response || !response.ok || response.type !== "basic") {
        return;
    }

    const cache = await caches.open(CACHE_NAME);

    await cache.put(request, response.clone());

}


/* =====================================================
   GESTION DES PAGES HTML
   PRIORITÉ AU RÉSEAU
===================================================== */

async function gererNavigation(request) {

    try {

        const response = await fetch(request);

        await mettreEnCache(request, response);

        return response;

    } catch (error) {

        const cachedPage = await caches.match(request);

        if (cachedPage) {
            return cachedPage;
        }

        const homePage = await caches.match(
            new URL("./index.html", self.registration.scope).href
        );

        if (homePage) {
            return homePage;
        }

        return new Response(

            "Ho-Sa-M Academy Médecine : connexion indisponible.",

            {
                status: 503,
                headers: {
                    "Content-Type": "text/plain; charset=utf-8"
                }
            }

        );

    }

}


/* =====================================================
   GESTION DES AUTRES RESSOURCES
   PRIORITÉ AU CACHE
===================================================== */

async function gererRessource(request, event) {

    const cache = await caches.open(CACHE_NAME);

    const cachedResponse = await cache.match(request);

    if (cachedResponse) {

        // Actualisation en arrière-plan
        event.waitUntil(

            fetch(request)

                .then(response =>
                    mettreEnCache(request, response)
                )

                .catch(() => {})

        );

        return cachedResponse;

    }


    // Ressource absente du cache
    try {

        const response = await fetch(request);

        await mettreEnCache(request, response);

        return response;

    } catch (error) {

        return new Response(

            "Ressource indisponible hors connexion.",

            {
                status: 503,
                headers: {
                    "Content-Type": "text/plain; charset=utf-8"
                }
            }

        );

    }

}


/* =====================================================
   INTERCEPTION DES REQUÊTES
===================================================== */

self.addEventListener("fetch", event => {

    const request = event.request;

    // Ne traiter que les requêtes GET
    if (request.method !== "GET") {
        return;
    }

    const url = new URL(request.url);

    // Ignorer les ressources externes
    if (url.origin !== self.location.origin) {
        return;
    }


    // Pages HTML
    if (request.mode === "navigate") {

        event.respondWith(
            gererNavigation(request)
        );

        return;

    }


    // Autres ressources locales
    event.respondWith(
        gererRessource(request, event)
    );

});


/* =====================================================
   GESTION DES MISES À JOUR
===================================================== */

self.addEventListener("message", event => {

    if (event.data === "SKIP_WAITING") {

        self.skipWaiting();

    }

});
