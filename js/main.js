/* ==================================================
   Ho-Sa-M Academy Médecine
   JavaScript principal de l'application
   Version : Installation PWA
   ================================================== */

"use strict";

(function () {

    const APP_NAME = "Ho-Sa-M Academy Médecine";

    let deferredInstallPrompt = null;
    let installButton = null;

    /**
     * Vérification de l'installation
     */
    function applicationDejaInstallee() {

        return (
            window.matchMedia("(display-mode: standalone)").matches ||
            window.navigator.standalone === true
        );

    }

    /**
     * Création du bouton d'installation
     */
    function creerBoutonInstallation() {

        if (installButton) {
            return;
        }

        installButton = document.createElement("button");

        installButton.id = "installAppButton";
        installButton.type = "button";
        installButton.textContent = "⬇ Installer l'application";

        installButton.hidden = true;

        Object.assign(installButton.style, {
            position: "fixed",
            right: "16px",
            bottom: "20px",
            zIndex: "9999",
            padding: "13px 18px",
            border: "2px solid #D8B45A",
            borderRadius: "10px",
            background: "#0B1F45",
            color: "#FFFFFF",
            fontSize: "14px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 14px rgba(0,0,0,0.25)"
        });

        document.body.appendChild(installButton);

        installButton.addEventListener(
            "click",
            installerApplication
        );

        mettreAJourBoutonInstallation();

    }

    /**
     * Actualisation de l'affichage du bouton
     */
    function mettreAJourBoutonInstallation() {

        if (!installButton) {
            return;
        }

        installButton.hidden = (
            applicationDejaInstallee() ||
            !deferredInstallPrompt
        );

    }

    /**
     * Capture immédiate de l'événement d'installation
     */
    window.addEventListener(
        "beforeinstallprompt",
        function (event) {

            event.preventDefault();

            deferredInstallPrompt = event;

            mettreAJourBoutonInstallation();

            console.log(
                APP_NAME + " : installation disponible."
            );

        }
    );

    /**
     * Détection de l'installation terminée
     */
    window.addEventListener(
        "appinstalled",
        function () {

            deferredInstallPrompt = null;

            mettreAJourBoutonInstallation();

            console.log(
                APP_NAME + " : application installée avec succès."
            );

        }
    );

    /**
     * Lancement de l'installation
     */
    async function installerApplication() {

        if (!deferredInstallPrompt) {
            return;
        }

        const promptEvenement = deferredInstallPrompt;

        deferredInstallPrompt = null;

        mettreAJourBoutonInstallation();

        try {

            await promptEvenement.prompt();

            const choix = await promptEvenement.userChoice;

            console.log(
                "Résultat de l'installation :",
                choix.outcome
            );

            if (choix.outcome === "accepted") {

                console.log(
                    APP_NAME + " : installation acceptée."
                );

            } else {

                console.log(
                    APP_NAME + " : installation reportée."
                );

            }

        } catch (error) {

            console.error(
                "Erreur pendant l'installation :",
                error
            );

        }

    }

    /**
     * Enregistrement du Service Worker V7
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
                "L'installation nécessite HTTPS ou localhost."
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
     * Surveillance des mises à jour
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
     * Surveillance de la connexion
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
     * Initialisation générale
     */
    function initialiserApplication() {

        console.log(
            APP_NAME + " : application initialisée."
        );

        creerBoutonInstallation();

        initialiserServiceWorker();

        surveillerConnexion();

    }

    /**
     * Démarrage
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
