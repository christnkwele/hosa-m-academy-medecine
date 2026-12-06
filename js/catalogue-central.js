/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   CATALOGUE PÉDAGOGIQUE CENTRALISÉ
   Version 1.1.0
===================================================== */

"use strict";

window.HoSaMCatalogue = (function () {

    const VERSION = "1.1.0";

    const TYPES = [
        "discipline",
        "branche",
        "matiere",
        "cours",
        "chapitre",
        "sous-chapitre",
        "lecon"
    ];

    const STRUCTURE_AUTORISEE = {
        discipline: ["branche"],
        branche: ["matiere"],
        matiere: ["cours"],
        cours: ["chapitre"],
        chapitre: ["sous-chapitre"],
        "sous-chapitre": ["lecon"],
        lecon: []
    };

    const structure = {
        disciplines: []
    };

    /* IDENTIFIANTS */

    function genererIdentifiant(prefixe) {

        if (!prefixe || typeof prefixe !== "string") {
            throw new Error("Préfixe invalide.");
        }

        return prefixe.toUpperCase() + "-" +
            Date.now().toString(36) + "-" +
            Math.random().toString(36).slice(2, 8).toUpperCase();
    }

    /* CRÉATION D'UN ÉLÉMENT */

    function creerElement(type, nom, donnees = {}) {

        if (!TYPES.includes(type)) {
            throw new Error("Type pédagogique inconnu : " + type);
        }

        if (!nom || typeof nom !== "string") {
            throw new Error("Le nom est obligatoire.");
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

            ressources: Array.isArray(donnees.ressources)
                ? donnees.ressources
                : [],

            evaluations: Array.isArray(donnees.evaluations)
                ? donnees.evaluations
                : [],

            enfants: []
        };
    }

    /* AJOUT D'UNE DISCIPLINE */

    function ajouterDiscipline(nom, donnees = {}) {

        const discipline = creerElement(
            "discipline",
            nom,
            donnees
        );

        ajouterDansListe(
            structure.disciplines,
            discipline
        );

        return discipline;
    }

    /* AJOUT D'UN ÉLÉMENT À SON PARENT */

    function ajouterEnfant(parent, enfant) {

        if (!parent || !Array.isArray(parent.enfants)) {
            throw new Error("Parent invalide.");
        }

        if (!enfant || !TYPES.includes(enfant.type)) {
            throw new Error("Élément pédagogique invalide.");
        }

        const typesAutorises =
            STRUCTURE_AUTORISEE[parent.type];

        if (!typesAutorises.includes(enfant.type)) {
            throw new Error(
                "Hiérarchie pédagogique non autorisée."
            );
        }

        ajouterDansListe(parent.enfants, enfant);

        return enfant;
    }

    /* AJOUT ET CONTRÔLE DES DOUBLONS */

    function ajouterDansListe(liste, element) {

        if (liste.some(item => item.id === element.id)) {
            throw new Error(
                "Identifiant déjà utilisé : " + element.id
            );
        }

        liste.push(element);

        liste.sort(
            (a, b) => a.ordre - b.ordre
        );
    }

    /* RECHERCHE */

    function rechercher(id) {

        if (!id) return null;

        function parcourir(elements) {

            for (const element of elements) {

                if (element.id === id) {
                    return element;
                }

                const resultat = parcourir(
                    element.enfants || []
                );

                if (resultat) return resultat;
            }

            return null;
        }

        return parcourir(structure.disciplines);
    }

    /* VALIDATION */

    function validerCatalogue() {

        const identifiants = new Set();
        const erreurs = [];

        function parcourir(elements, parentType = null) {

            elements.forEach(element => {

                if (!element || typeof element !== "object") {
                    erreurs.push("Élément invalide.");
                    return;
                }

                if (!element.id) {
                    erreurs.push("Identifiant manquant : " + element.nom);
                } else if (identifiants.has(element.id)) {
                    erreurs.push("Identifiant dupliqué : " + element.id);
                } else {
                    identifiants.add(element.id);
                }

                if (!TYPES.includes(element.type)) {
                    erreurs.push("Type inconnu : " + element.type);
                    return;
                }

                if (
                    parentType &&
                    !STRUCTURE_AUTORISEE[parentType].includes(element.type)
                ) {
                    erreurs.push(
                        "Mauvaise hiérarchie : " + element.nom
                    );
                }

                if (!Array.isArray(element.enfants)) {
                    erreurs.push(
                        "Enfants invalides : " + element.nom
                    );
                    return;
                }

                parcourir(element.enfants, element.type);
            });
        }

        parcourir(structure.disciplines);

        return {
            valide: erreurs.length === 0,
            nombreIdentifiants: identifiants.size,
            erreurs: erreurs
        };
    }

    /* INTERFACE PUBLIQUE */

    return {

        version: VERSION,

        structure: structure,

        genererIdentifiant: genererIdentifiant,

        creerElement: creerElement,

        ajouterDiscipline: ajouterDiscipline,

        ajouterEnfant: ajouterEnfant,

        rechercher: rechercher,

        validerCatalogue: validerCatalogue

    };

})();
