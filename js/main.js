/*
 * Ho-Sa-M Academy Médecine
 * Script JavaScript principal
 * Fondateur : Christ NKWELE NGIATA Le Sauveur
 */

document.addEventListener("DOMContentLoaded", () => {
    console.log("Bienvenue sur Ho-Sa-M Academy Médecine !");
});

// Activation du service worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(() => console.log("Service worker enregistré."))
            .catch((error) => console.error("Erreur :", error));
    });
}￼Enter
