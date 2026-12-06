/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   CATALOGUE PÉDAGOGIQUE CENTRALISÉ
   Version 1.2.0
   Module autonome : ne modifie aucune page existante.
===================================================== */

(function (global) {
    "use strict";

    const VERSION = "1.2.0";

    const TYPES = Object.freeze([
        "discipline",
        "branche",
        "matiere",
        "cours",
        "chapitre",
        "sous-chapitre",
        "lecon"
    ]);

    const STRUCTURE_AUTORISEE = Object.freeze({
        discipline: ["branche"],
        branche: ["matiere"],
        matiere: ["cours"],
        cours: ["chapitre"],
        chapitre: ["sous-chapitre"],
        "sous-chapitre": ["lecon"],
        lecon: []
    });

    const structure = { disciplines: [] };
    const identifiantsReserves = new Set();
    const elementsCrees = new WeakSet();
    const elementsAjoutes = new WeakSet();

    function verifierDonnees(donnees) {
        if (donnees === undefined) return {};

        if (
            donnees === null ||
            typeof donnees !== "object" ||
            Array.isArray(donnees)
        ) {
            throw new TypeError(
                "Les données complémentaires doivent être un objet."
            );
        }

        return donnees;
    }

    function genererIdentifiant(prefixe) {
        if (
            typeof prefixe !== "string" ||
            !prefixe.trim()
        ) {
            throw new TypeError(
                "Le préfixe de l'identifiant est invalide."
            );
        }

        let id;

        do {
            const aleatoire =
                global.crypto &&
                typeof global.crypto.randomUUID === "function"
                    ? global.crypto.randomUUID()
                        .replace(/-/g, "")
                        .slice(0, 12)
                        .toUpperCase()
                    : Math.random()
                        .toString(36)
                        .slice(2, 14)
                        .toUpperCase();

            id =
                prefixe.trim().toUpperCase() +
                "-" +
                Date.now().toString(36).toUpperCase() +
                "-" +
                aleatoire;

        } while (identifiantsReserves.has(id));

        return id;
    }

    function creerElement(type, nom, donnees) {
        donnees = verifierDonnees(donnees);

        if (!TYPES.includes(type)) {
            throw new TypeError(
                "Type pédagogique inconnu : " + type
            );
        }

        if (
            typeof nom !== "string" ||
            !nom.trim()
        ) {
            throw new TypeError(
                "Le nom de l'élément est obligatoire."
            );
        }

        if (
            donnees.ordre !== undefined &&
            (
                !Number.isInteger(donnees.ordre) ||
                donnees.ordre < 0
            )
        ) {
            throw new TypeError(
                "L'ordre doit être un entier positif ou nul."
            );
        }

        if (
            donnees.description !== undefined &&
            typeof donnees.description !== "string"
        ) {
            throw new TypeError(
                "La description doit être une chaîne de caractères."
            );
        }

        if (
            donnees.ressources !== undefined &&
            !Array.isArray(donnees.ressources)
        ) {
            throw new TypeError(
                "Les ressources doivent être présentées sous forme de tableau."
            );
        }

        if (
            donnees.evaluations !== undefined &&
            !Array.isArray(donnees.evaluations)
        ) {
            throw new TypeError(
                "Les évaluations doivent être présentées sous forme de tableau."
            );
        }

        if (
            donnees.id !== undefined &&
            (
                typeof donnees.id !== "string" ||
                !donnees.id.trim()
            )
        ) {
            throw new TypeError(
                "L'identifiant fourni est invalide."
            );
        }

        const id = donnees.id
            ? donnees.id.trim()
            : genererIdentifiant(type);

        if (identifiantsReserves.has(id)) {
            throw new Error(
                "Identifiant déjà réservé : " + id
            );
        }

        identifiantsReserves.add(id);

        const element = {
            id: id,
            type: type,
            nom: nom.trim(),

            description: donnees.description || "",

            ordre:
                donnees.ordre === undefined
                    ? 0
                    : donnees.ordre,

            contenu:
                donnees.contenu === undefined
                    ? null
                    : donnees.contenu,

            ressources: donnees.ressources
                ? donnees.ressources.slice()
                : [],

            evaluations: donnees.evaluations
                ? donnees.evaluations.slice()
                : [],

            enfants: []
        };

        elementsCrees.add(element);

        return element;
    }

    function trier(liste) {
        liste.sort(function (a, b) {
            return a.ordre - b.ordre;
        });
    }

    function ajouterDiscipline(nom, donnees) {
        const discipline = creerElement(
            "discipline",
            nom,
            donnees
        );

        structure.disciplines.push(discipline);

        elementsAjoutes.add(discipline);

        trier(structure.disciplines);

        return discipline;
    }

    function appartientAuCatalogue(cible) {
        function parcourir(liste) {
            for (const element of liste) {
                if (element === cible) return true;

                if (parcourir(element.enfants)) {
                    return true;
                }
            }

            return false;
        }

        return parcourir(structure.disciplines);
    }

    function ajouterEnfant(parent, enfant) {
        if (
            !parent ||
            typeof parent !== "object" ||
            !Array.isArray(parent.enfants)
        ) {
            throw new TypeError(
                "Le parent fourni est invalide."
            );
        }

        if (
            !appartientAuCatalogue(parent) ||
            !elementsAjoutes.has(parent)
        ) {
            throw new Error(
                "Le parent ne fait pas partie du catalogue."
            );
        }

        if (
            !enfant ||
            typeof enfant !== "object" ||
            !elementsCrees.has(enfant)
        ) {
            throw new TypeError(
                "L'enfant doit être créé par creerElement()."
            );
        }

        if (elementsAjoutes.has(enfant)) {
            throw new Error(
                "Cet élément est déjà présent dans le catalogue."
            );
        }

        const typesAutorises =
            STRUCTURE_AUTORISEE[parent.type];

        if (
            !typesAutorises ||
            !typesAutorises.includes(enfant.type)
        ) {
            throw new Error(
                "Hiérarchie pédagogique non autorisée : " +
                parent.type +
                " → " +
                enfant.type
            );
        }

        parent.enfants.push(enfant);

        elementsAjoutes.add(enfant);

        trier(parent.enfants);

        return enfant;
    }

    function rechercher(id) {
        if (
            typeof id !== "string" ||
            !id
        ) {
            return null;
        }

        function parcourir(liste) {
            for (const element of liste) {
                if (element.id === id) {
                    return element;
                }

                const resultat = parcourir(element.enfants);

                if (resultat) return resultat;
            }

            return null;
        }

        return parcourir(structure.disciplines);
    }

    function validerCatalogue() {
        const erreurs = [];
        const ids = new Set();

        function parcourir(liste, typeParent, chemin) {
            if (!Array.isArray(liste)) {
                erreurs.push(
                    "Liste invalide à : " + chemin
                );
                return;
            }

            liste.forEach(function (element, index) {
                const position =
                    chemin +
                    " / élément " +
                    (index + 1);

                if (
                    !element ||
                    typeof element !== "object" ||
                    Array.isArray(element)
                ) {
                    erreurs.push(
                        "Élément invalide à : " + position
                    );
                    return;
                }

                if (
                    typeof element.id !== "string" ||
                    !element.id.trim()
                ) {
                    erreurs.push(
                        "Identifiant absent à : " + position
                    );
                } else if (ids.has(element.id)) {
                    erreurs.push(
                        "Identifiant dupliqué : " + element.id
                    );
                } else {
                    ids.add(element.id);
                }

                if (!TYPES.includes(element.type)) {
                    erreurs.push(
                        "Type inconnu à : " + position
                    );
                    return;
                }

                if (
                    typeParent === null &&
                    element.type !== "discipline"
                ) {
                    erreurs.push(
                        "Seul un élément de type discipline est autorisé à la racine : " +
                        position
                    );
                } else if (
                    typeParent !== null &&
                    !STRUCTURE_AUTORISEE[typeParent].includes(
                        element.type
                    )
                ) {
                    erreurs.push(
                        "Hiérarchie incorrecte à : " + position
                    );
                }

                if (
                    typeof element.nom !== "string" ||
                    !element.nom.trim()
                ) {
                    erreurs.push(
                        "Nom absent ou invalide à : " + position
                    );
                }

                if (
                    !Number.isInteger(element.ordre) ||
                    element.ordre < 0
                ) {
                    erreurs.push(
                        "Ordre invalide à : " + position
                    );
                }

                if (!Array.isArray(element.ressources)) {
                    erreurs.push(
                        "Ressources invalides à : " + position
                    );
                }

                if (!Array.isArray(element.evaluations)) {
                    erreurs.push(
                        "Évaluations invalides à : " + position
                    );
                }

                if (!Array.isArray(element.enfants)) {
                    erreurs.push(
                        "Liste des enfants invalide à : " + position
                    );
                } else {
                    parcourir(
                        element.enfants,
                        element.type,
                        position + " / " + element.nom
                    );
                }
            });
        }

        parcourir(
            structure.disciplines,
            null,
            "Catalogue"
        );

        return {
            version: VERSION,
            valide: erreurs.length === 0,
            nombreElements: ids.size,
            erreurs: erreurs
        };
    }

    global.HoSaMCatalogue = Object.freeze({

        version: VERSION,

        structure: structure,

        genererIdentifiant: genererIdentifiant,

        creerElement: creerElement,

        ajouterDiscipline: ajouterDiscipline,

        ajouterEnfant: ajouterEnfant,

        rechercher: rechercher,

        validerCatalogue: validerCatalogue

    });

})(window);
