// ==========================================
// Ho-Sa-M Academy Médecine
// Service Worker - Version 3
// Gestion du fonctionnement hors connexion
// ==========================================

const CACHE_NAME = "hosa-m-academy-v3";

const CACHE_PREFIX = "hosa-m-academy-";

// Fichiers essentiels de l'application
const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./CSS/style.css",
    "./js/main.js",
    "./manifest.json"
];

// ==========================================
// INSTALLATION
// ==========================================

self.addEventListener("install", (event) => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then((cache) => {

                console.log(
                    "Ho-Sa-M Academy : préparation du cache."
                );

                return cache.addAll(FILES_TO_CACHE);

            })
            .then(() => self.skipWaiting())

    );

});

// ==========================================
// ACTIVATION
// ==========================================

self.addEventListener("activate", (event) => {

    event.waitUntil(

        caches.keys()
            .then((cacheNames) => {

                const oldCaches = cacheNames.filter((name) => {

                    return (
                        name.startsWith(CACHE_PREFIX) &&
                        name !== CACHE_NAME
                    );

                });

                return Promise.all(

                    oldCaches.map((name) => caches.delete(name))

                );

            })
            .then(() => self.clients.claim())

    );

});

// ==========================================
// GESTION DES REQUÊTES
// ==========================================

self.addEventListener("fetch", (event) => {

    const request = event.request;

    // Ignorer les requêtes autres que GET
    if (request.method !== "GET") {
        return;
    }

    const url = new URL(request.url);

    // Ignorer les ressources externes
    if (url.origin !== self.location.origin) {
        return;
    }

    // ======================================
    // PAGES HTML : PRIORITÉ AU RÉSEAU
    // ======================================

    if (request.mode === "navigate") {

        event.respondWith(

            fetch(request)
                .then(async (response) => {

                    if (response.ok) {

                        const cache = await caches.open(CACHE_NAME);

                        await cache.put(
                            request,
                            response.clone()
                        );

                    }

                    return response;

                })
                .catch(async () => {

                    // Chercher la page demandée dans le cache
                    const cachedPage = await caches.match(request);

                    if (cachedPage) {
                        return cachedPage;
                    }

                    // Sinon, afficher la page d'accueil
                    const homePage = await caches.match(
                        "./index.html"
                    );

                    if (homePage) {
                        return homePage;
                    }

                    // Aucun fichier disponible
                    return new Response(
                        "Ho-Sa-M Academy : page indisponible hors connexion.",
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
    // AUTRES RESSOURCES : PRIORITÉ AU CACHE
    // ======================================

    event.respondWith(

        caches.match(request)
            .then(async (cachedResponse) => {

                // Utiliser la ressource déjà enregistrée
                if (cachedResponse) {
                    return cachedResponse;
                }

                // Sinon, tenter de la télécharger
                const response = await fetch(request);

                // Enregistrer les ressources valides
                if (
                    response.ok &&
                    response.type === "basic"
                ) {

                    const cache = await caches.open(CACHE_NAME);

                    await cache.put(
                        request,
                        response.clone()
                    );

                }

                return response;

            })

    );

});

// ==========================================
// FIN DU SERVICE WORKER
// ==========================================
