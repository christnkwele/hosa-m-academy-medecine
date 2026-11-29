/* ==================================================
   Ho-Sa-M Academy Médecine
   JavaScript principal de l'application
   ================================================== */

"use strict";

(function () {

    const APP_NAME = "Ho-Sa-M Academy Médecine";

    /**
     * Initialisation générale
     */
    function initialiserApplication() {

        console.log(APP_NAME + " : application initialisée.");

        initialiserServiceWorker();
        surveillerConnexion();

    }

    /**
     * Enregistrement et gestion du Service Worker
     */
    async function initialiserServiceWorker() {

        if (!("serviceWorker" in navigator)) {
            console.warn(
                "Ce navigateur ne prend pas en charge les Service Workers."
            );
            return;
        }

        if (!window.isSecureContext) {
            console.warn(
                "Le fonctionnement hors connexion nécessite HTTPS ou localhost."
            );
            return;
        }

        const serviceWorkerURL = new URL(
            "./sw.js",
            document.baseURI
        );

        const applicationScope = new URL(
            "./",
            document.baseURI
        );

        try {

            const registration =
                await navigator.serviceWorker.register(
                    serviceWorkerURL.href,
                    {
                        scope: applicationScope.href,
                        updateViaCache: "none"
                    }
                );

            console.log(
                "Service Worker enregistré avec succès."
            );

            console.log(
                "Périmètre de l'application :",
                registration.scope
            );

            surveillerMisesAJour(registration);

            if (navigator.onLine) {
                registration.update().catch(function (error) {
                    console.warn(
                        "Vérification des mises à jour impossible :",
                        error
                    );
                });
            }

        } catch (error) {

            console.error(
                "Erreur lors de l'enregistrement du Service Worker :",
                error
            );

        }

    }

    /**
     * Détection des nouvelles versions
     */
    function surveillerMisesAJour(registration) {

        registration.addEventListener(
            "updatefound",
            function () {

                const nouveauWorker = registration.installing;

                if (!nouveauWorker) {
                    return;
                }

                nouveauWorker.addEventListener(
                    "statechange",
                    function () {

                        if (
                            nouveauWorker.state === "installed" &&
                            navigator.serviceWorker.controller
                        ) {

                            console.log(
                                "Une nouvelle version de Ho-Sa-M Academy est disponible."
                            );

                        }

                    }
                );

            }
        );

    }

    /**
     * Surveillance de la connexion Internet
     */
    function surveillerConnexion() {

        window.addEventListener("online", function () {

            console.log(
                APP_NAME + " : connexion Internet rétablie."
            );

        });

        window.addEventListener("offline", function () {

            console.warn(
                APP_NAME + " : fonctionnement hors connexion."
            );

        });

    }

    /**
     * Lancement après chargement du document
     */
    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiserApplication,
            { once: true }
        );

    } else {

        initialiserApplication();

    }

})();
