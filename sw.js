/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   SERVICE WORKER — VERSION 5
===================================================== */

const CACHE_NAME = "hosam-academy-v5";

const APP_FILES = [
    "./",
    "./index.html",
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


/* =====================================================
   INSTALLATION
===================================================== */

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => {

                return cache.addAll(APP_FILES);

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
                        .filter(name => name !== CACHE_NAME)
                        .map(name => caches.delete(name))

                );

            })
            .then(() => self.clients.claim())

    );

});


/* =====================================================
   GESTION DES REQUÊTES
===================================================== */

self.addEventListener("fetch", event => {

    const request = event.request;

    // Ne traiter que les requêtes GET
    if (request.method !== "GET") {
        return;
    }

    const url = new URL(request.url);

    // Ne pas intercepter les ressources externes
    if (url.origin !== self.location.origin) {
        return;
    }


    // Pages HTML : priorité au réseau
    if (
        request.mode === "navigate" ||
        request.destination === "document"
    ) {

        event.respondWith(

            fetch(request)
                .then(response => {

                    if (response && response.ok) {

                        const responseCopy = response.clone();

                        caches.open(CACHE_NAME)
                            .then(cache => {
                                cache.put(request, responseCopy);
                            });

                    }

                    return response;

                })
                .catch(async () => {

                    const cachedPage = await caches.match(request);

                    if (cachedPage) {
                        return cachedPage;
                    }

                    const homePage = await caches.match("./index.html");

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

                })

        );

        return;
    }


    // Autres ressources : priorité au cache
    event.respondWith(

        caches.match(request)
            .then(cachedResponse => {

                if (cachedResponse) {

                    // Mise à jour en arrière-plan
                    fetch(request)
                        .then(response => {

                            if (response && response.ok) {

                                caches.open(CACHE_NAME)
                                    .then(cache => {
                                        cache.put(request, response);
                                    });

                            }

                        })
                        .catch(() => {});

                    return cachedResponse;

                }


                // Ressource absente du cache
                return fetch(request)
                    .then(response => {

                        if (response && response.ok) {

                            const responseCopy = response.clone();

                            caches.open(CACHE_NAME)
                                .then(cache => {
                                    cache.put(request, responseCopy);
                                });

                        }

                        return response;

                    });

            })

    );

});


/* =====================================================
   MESSAGE DE MISE À JOUR
===================================================== */

self.addEventListener("message", event => {

    if (event.data === "SKIP_WAITING") {

        self.skipWaiting();

    }

});
