"use strict";

/*
 * HO-SA-M ACADEMY MÉDECINE
 * Nouveau catalogue pédagogique : Anatomie humaine
 *
 * Organisation :
 * Discipline
 *   └── Catégorie
 *       └── Matière
 *           └── Cours
 *               └── Chapitre
 *                   └── Sous-chapitre
 *                       └── Leçon
 *                           └── Ressources et évaluations
 *
 * Version initiale indépendante.
 * Ne remplace pas encore l'ancien catalogue.
 */

const anatomieHumaine = {

    id: "anatomie-humaine",

    nom: "Anatomie humaine",

    description:
        "Étude scientifique de la forme, de la structure, de l'organisation et des rapports anatomiques du corps humain.",

    version: "1.0.0",

    categories: [

        {
            id: "anatomie-generale",
            nom: "Anatomie générale",

            description:
                "Étude des principes fondamentaux, du langage anatomique, des méthodes descriptives et de l'organisation générale du corps humain.",

            matieres: [

                {
                    id: "introduction-anatomie",
                    nom: "Introduction à l'anatomie humaine",

                    cours: [
                        {
                            id: "introduction-anatomie-cours-1",
                            nom: "Généralités sur l'anatomie humaine",

                            chapitres: [
                                {
                                    id: "AH-AG-M01-C01",
                                    numero: 1,
                                    nom: "Définition, objet et importance de l'anatomie humaine",

                                    sousChapitres: [
                                        {
                                            id: "AH-AG-M01-C01-SC01",
                                            nom: "Définition scientifique de l'anatomie humaine",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        },
                                        {
                                            id: "AH-AG-M01-C01-SC02",
                                            nom: "Objet et champ d'étude de l'anatomie",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        },
                                        {
                                            id: "AH-AG-M01-C01-SC03",
                                            nom: "Étude de la forme, de la structure et de l'organisation du corps humain",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        },
                                        {
                                            id: "AH-AG-M01-C01-SC04",
                                            nom: "Importance de l'anatomie dans la formation médicale",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        },
                                        {
                                            id: "AH-AG-M01-C01-SC05",
                                            nom: "Relations entre anatomie, physiologie, histologie et embryologie",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        },
                                        {
                                            id: "AH-AG-M01-C01-SC06",
                                            nom: "Applications de l'anatomie dans la pratique médicale",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        }
                                    ],

                                    ressources: [],
                                    evaluations: [],
                                    statut: "structure-creee"
                                }
                            ]
                        }
                    ]
                },

                {
                    id: "terminologie-anatomique",
                    nom: "Terminologie anatomique et orientation",

                    cours: []
                },

                {
                    id: "organisation-corps-humain",
                    nom: "Organisation générale du corps humain",

                    cours: []
                },

                {
                    id: "anatomie-descriptive",
                    nom: "Anatomie descriptive",

                    cours: []
                },

                {
                    id: "anatomie-topographique",
                    nom: "Anatomie topographique et régionale",

                    cours: []
                },

                {
                    id: "anatomie-fonctionnelle",
                    nom: "Anatomie fonctionnelle",

                    cours: []
                },

                {
                    id: "anatomie-clinique",
                    nom: "Anatomie clinique et appliquée",

                    cours: []
                },

                {
                    id: "variations-anatomiques",
                    nom: "Variations anatomiques et anatomie comparée",

                    cours: []
                }
            ]
        },

        {
            id: "anatomie-speciale",
            nom: "Anatomie spéciale",

            description:
                "Étude détaillée des organes, des appareils et des systèmes du corps humain, de leur morphologie, de leur structure et de leurs rapports anatomiques.",

            matieres: [

                {
                    id: "anatomie-appareil-locomoteur",
                    nom: "Anatomie de l'appareil locomoteur",
                    cours: []
                },

                {
                    id: "anatomie-systeme-cardiovasculaire",
                    nom: "Anatomie du système cardiovasculaire",
                    cours: []
                },

                {
                    id: "anatomie-appareil-respiratoire",
                    nom: "Anatomie de l'appareil respiratoire",
                    cours: []
                },

                {
                    id: "anatomie-appareil-digestif",
                    nom: "Anatomie de l'appareil digestif",
                    cours: []
                },

                {
                    id: "anatomie-appareil-urinaire",
                    nom: "Anatomie de l'appareil urinaire",
                    cours: []
                },

                {
                    id: "anatomie-appareil-genital",
                    nom: "Anatomie de l'appareil génital",
                    cours: []
                },

                {
                    id: "anatomie-systeme-endocrinien",
                    nom: "Anatomie du système endocrinien",
                    cours: []
                },

                {
                    id: "anatomie-systeme-nerveux",
                    nom: "Anatomie du système nerveux",
                    cours: []
                },

                {
                    id: "anatomie-organes-sens",
                    nom: "Anatomie des organes des sens",
                    cours: []
                }
            ]
        },

        {
            id: "splanchnologie",
            nom: "Splanchnologie",

            description:
                "Étude anatomique des viscères et de leurs rapports dans les cavités corporelles.",

            matieres: [

                {
                    id: "splanchnologie-thoracique",
                    nom: "Splanchnologie thoracique",
                    cours: []
                },

                {
                    id: "splanchnologie-abdominale",
                    nom: "Splanchnologie abdominale",
                    cours: []
                },

                {
                    id: "splanchnologie-pelvienne",
                    nom: "Splanchnologie pelvienne",
                    cours: []
                }
            ]
        }
    ]
};


/*
 * Exportation pour permettre l'utilisation
 * du catalogue dans les autres fichiers JavaScript.
 */

if (typeof window !== "undefined") {
    window.anatomieHumaine = anatomieHumaine;
}￼Enter"use strict";

/*
 * HO-SA-M ACADEMY MÉDECINE
 * Nouveau catalogue pédagogique : Anatomie humaine
 *
 * Organisation :
 * Discipline
 *   └── Catégorie
 *       └── Matière
 *           └── Cours
 *               └── Chapitre
 *                   └── Sous-chapitre
 *                       └── Leçon
 *                           └── Ressources et évaluations
 *
 * Version initiale indépendante.
 * Ne remplace pas encore l'ancien catalogue.
 */

const anatomieHumaine = {

    id: "anatomie-humaine",

    nom: "Anatomie humaine",

    description:
        "Étude scientifique de la forme, de la structure, de l'organisation et des rapports anatomiques du corps humain.",

    version: "1.0.0",

    categories: [

        {
            id: "anatomie-generale",
            nom: "Anatomie générale",

            description:
                "Étude des principes fondamentaux, du langage anatomique, des méthodes descriptives et de l'organisation générale du corps humain.",

            matieres: [

                {
                    id: "introduction-anatomie",
                    nom: "Introduction à l'anatomie humaine",

                    cours: [
                        {
                            id: "introduction-anatomie-cours-1",
                            nom: "Généralités sur l'anatomie humaine",
                       chapitres: [
                                {
                                    id: "AH-AG-M01-C01",
                                    numero: 1,
                                    nom: "Définition, objet et importance de l'anatomie humaine",

                                    sousChapitres: [
                                        {
                                            id: "AH-AG-M01-C01-SC01",
                                            nom: "Définition scientifique de l'anatomie humaine",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        },
                                        {
                                            id: "AH-AG-M01-C01-SC02",
                                            nom: "Objet et champ d'étude de l'anatomie",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        },
                                        {
                                            id: "AH-AG-M01-C01-SC03",
                                            nom: "Étude de la forme, de la structure et de l'organisation du corps humain",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        },
                                        {
                                            id: "AH-AG-M01-C01-SC04",
                                            nom: "Importance de l'anatomie dans la formation médicale",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        },
                                        {
                                            id: "AH-AG-M01-C01-SC05",
                                            nom: "Relations entre anatomie, physiologie, histologie et embryologie",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        },
                                        {
                                            id: "AH-AG-M01-C01-SC06",
                                            nom: "Applications de l'anatomie dans la pratique médicale",
                                            lecons: [],
                                            ressources: [],
                                            evaluations: []
                                        }
                                    ],

                                    ressources: [],
                                    evaluations: [],
                                    statut: "structure-creee"
                                }
                            ]
                        }
                    ]
                },

                {
                    id: "terminologie-anatomique",
                    nom: "Terminologie anatomique et orientation",

                    cours: []
                },

                {
                    id: "organisation-corps-humain",
                    nom: "Organisation générale du corps humain",

                    cours: []
                },

                {
                    id: "anatomie-descriptive",
                    nom: "Anatomie descriptive",

                    cours: []
                },

                {
                    id: "anatomie-topographique",
                    nom: "Anatomie topographique et régionale",

                    cours: []
                },

                {
                    id: "anatomie-fonctionnelle",
                    nom: "Anatomie fonctionnelle",

                    cours: []
                },

                {
                    id: "anatomie-clinique",
                    nom: "Anatomie clinique et appliquée",

                    cours: []
                },

                {
                    id: "variations-anatomiques",
                    nom: "Variations anatomiques et anatomie comparée",

                    cours: []
