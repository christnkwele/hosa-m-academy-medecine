/* ==================================
   Ho-Sa-M Academy Médecine
   JavaScript principal
================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Ho-Sa-M Academy est prête.");

    // Enregistrement du Service Worker
    if ("serviceWorker" in navigator) {

        window.addEventListener("load", function () {

            navigator.serviceWorker.register("./sw.js")
                .then(function (registration) {

                    console.log(
                        "Service Worker enregistré avec succès :",
                        registration.scope
                    );

                })
                .catch(function (error) {

                    console.error(
                        "Erreur d'enregistrement du Service Worker :",
                        error
                    );

                });

        });

    }

});
