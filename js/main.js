/* ==========================================
   Ho-Sa-M Academy Médecine
   JavaScript principal
========================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    console.log("Ho-Sa-M Academy Médecine est prête.");

    // Vérifier la disponibilité des Service Workers
    if (!("serviceWorker" in navigator)) {

        console.warn(
            "Ce navigateur ne prend pas en charge les Service Workers."
        );

        return;
    }

    // Vérifier que l'application est dans un contexte sécurisé
    if (!window.isSecureContext) {

        console.warn(
            "Le fonctionnement hors connexion nécessite HTTPS ou localhost."
        );

        return;
    }

    // Déterminer automatiquement les chemins de l'application
    const serviceWorkerURL = new URL(
        "./sw.js",
        document.baseURI
    );

    const applicationScope = new URL(
        "./",
        document.baseURI
    );

    // Enregistrer le Service Worker
    navigator.serviceWorker.register(
        serviceWorkerURL.href,
        {
            scope: applicationScope.href,
            updateViaCache: "none"
        }
    )

    .then(function (registration) {

        console.log(
            "Service Worker enregistré avec succès."
        );

        console.log(
            "Périmètre de l'application :",
            registration.scope
        );

    })

    .catch(function (error) {

        console.error(
            "Erreur lors de l'enregistrement du Service Worker :",
            error
        );

    });

});
