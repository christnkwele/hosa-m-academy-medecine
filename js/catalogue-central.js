/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   CATALOGUE PÉDAGOGIQUE CENTRALISÉ
   Version 1.0
===================================================== */

"use strict";

window.HoSaMCatalogue = (function () {

    const VERSION = "1.0.0";

    /*
     * STRUCTURE PÉDAGOGIQUE OFFICIELLE
     *
     * Discipline
     *   └── Branche
     *        └── Matière
     *             └── Cours
     *                  └── Chapitre
     *                       └── Sous-chapitre
     *                            └── Leçon
     */

    const structure = {
        disciplines: {}
    };

    /*
     * GÉNÉRATION DES IDENTIFIANTS
     */

    function genererIdentifiant(prefixe) {

        if (!prefixe || typeof prefixe !== "string") {
            throw new Error("Préfixe d'identifiant invalide.");
        }

        return prefixe.toUpperCase() + "-" +
            Date.now().toString(36) + "-" +
            Math.random().toString(36).slice(2, 8).toUpperCase();
    }

    /*
     * CRÉATION D'UN ÉLÉMENT PÉDAGOGIQUE
     */

    function creerElement(type, nom, donnees = {}) {

        if (!nom || typeof nom !== "string") {
            throw new Error("Le nom de l'élément est obligatoire.");
        }

        return {
            id: donnees.id || genererIdentifiant(type),
            type: type,
            nom: nom,
            description: donnees.description || "",
            ordre: Number.isInteger(donnees.ordre)
                ? donnees.ordre
                : 0,
            contenu: donnees.contenu || null,
            ressources: donnees.ressources || [],
            evaluations: donnees.evaluations || [],
            enfants: []
        };
    }

    /*
     * AJOUT D'UN ÉLÉMENT
     */

    function ajouterEnfant(parent, enfant) {

        if (!parent || !Array.isArray(parent.enfants)) {
            throw new Error("Parent pédagogique invalide.");
        }

        if (!enfant || !enfant.id || !enfant.type) {
            throw new Error("Élément pédagogique invalide.");
        }

        const existe = parent.enfants.some(
            element => element.id === enfant.id
        );

        if (existe) {
            throw new Error("Cet identifiant existe déjà.");
        }

        parent.enfants.push(enfant);

        parent.enfants.sort(
            (a, b) => a.ordre - b.ordre
        );

        return enfant;
    }

    /*
     * RECHERCHE D'UN ÉLÉMENT
     */

    function rechercher(id, parent = structure.disciplines) {

        if (!id || !parent) {
            return null;
        }

        const elements = Array.isArray(parent)
            ? parent
            : Object.values(parent);

        for (const element of elements) {

            if (!element) continue;

            if (element.id === id) {
                return element;
            }

            const resultat = rechercher(
                id,
                element.enfants || []
            );

            if (resultat) {
                return resultat;
            }
        }

        return null;
    }

    /*
     * VALIDATION DU CATALOGUE
     */

    function validerCatalogue() {

        const identifiants = new Set();
        const erreurs = [];

        function parcourir(elements, chemin = "") {

            for (const element of elements) {

                if (!element || typeof element !== "object") {
                    erreurs.push("Élément invalide : " + chemin);
                    continue;
                }

                if (!element.id) {
                    erreurs.push("Identifiant manquant : " + chemin);
                } else if (identifiants.has(element.id)) {
                    erreurs.push(
                        "Identifiant dupliqué : " + element.id
                    );
                } else {
                    identifiants.add(element.id);
                }

                if (!Array.isArray(element.enfants)) {
                    erreurs.push(
                        "Liste des enfants invalide : " + element.nom
                    );
                    continue;
                }

                parcourir(
                    element.enfants,
                    chemin + "/" + (element.nom || "Sans nom")
                );
            }
        }

        parcourir(Object.values(structure.disciplines));

        return {
            valide: erreurs.length === 0,
            erreurs: erreurs
        };
    }

    /*
     * API PUBLIQUE
     */

    return {

        version: VERSION,

        structure: structure,

        genererIdentifiant: genererIdentifiant,

        creerElement: creerElement,

        ajouterEnfant: ajouterEnfant,

        rechercher: rechercher,

        validerCatalogue: validerCatalogue

    };

})();￼Enter==================================================
   HO-SA-M ACADEMY MÉDECINE
   CATALOGUE PÉDAGOGIQUE CENTRALISÉ
   Version 1.0
===================================================== */

"use strict";

window.HoSaMCatalogue = (function () {

    const VERSION = "1.0.0";

    /*
     * STRUCTURE PÉDAGOGIQUE OFFICIELLE
     *
     * Discipline
     *   └── Branche
     *        └── Matière
     *             └── Cours
     *                  └── Chapitre
     *                       └── Sous-chapitre
     *                            └── Leçon
     */

    const structure = {
        disciplines: {}
    };

    /*
     * GÉNÉRATION DES IDENTIFIANTS
     */

    function genererIdentifiant(prefixe) {

        if (!prefixe || typeof prefixe !== "string") {
            throw new Error("Préfixe d'identifiant invalide.");
        }

        return prefixe.toUpperCase() + "-" +
            Date.now().toString(36) + "-" +
            Math.random().toString(36).slice(2, 8).toUpperCase();
    }

    /*
     * CRÉATION D'UN ÉLÉMENT PÉDAGOGIQUE
     */

    function creerElement(type, nom, donnees = {}) {

        if (!nom || typeof nom !== "string") {
            throw new Error("Le nom de l'élément est obligatoire.");
        }

        return {
            id: donnees.id || genererIdentifiant(type),
            type: type,
            nom: nom,
            description: donnees.description || "",
            ordre: Number.isInteger(donnees.ordre)
                ? donnees.ordre
                : 0,
            contenu: donnees.contenu || null,
            ressources: donnees.ressources || [],
            evaluations: donnees.evaluations || [],
            enfants: []
        };
    }

    /*
     * AJOUT D'UN ÉLÉMENT
     */

    function ajouterEnfant(parent, enfant) {

        if (!parent || !Array.isArray(parent.enfants)) {
            throw new Error("Parent pédagogique invalide.");
        }

        if (!enfant || !enfant.id || !enfant.type) {
            throw new Error("Élément pédagogique invalide.");
        }

        const existe = parent.enfants.some(
            element => element.id === enfant.id
        );

        if (existe) {
            throw new Error("Cet identifiant existe déjà.");
        }

        parent.enfants.push(enfant);

        parent.enfants.sort(
            (a, b) => a.ordre - b.ordre
        );

        return enfant;
    }

    /*
