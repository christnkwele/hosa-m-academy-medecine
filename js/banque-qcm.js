"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Banque de questions QCM
   Version 1.0
========================================== */

const BANQUE_QCM = [

    /* ======================================
       QUESTION 1
       Choix unique
    ====================================== */

    {
        id: "PH-GEN-001",
        version: 1,
        statut: "demonstration",

        classification: {
            discipline: "Physiologie",
            matiere: "Physiologie générale",
            partie: "Physiologie cellulaire",
            chapitre: "Membrane plasmique",
            sousChapitre: "Transport membranaire",
            notion: "Transport actif",
            tags: [
                "membrane plasmique",
                "transport actif",
                "ATP"
            ]
        },

        type: "choix_unique",
        difficulte: "facile",
        competence: "comprehension",

        enonce:
            "Quel mécanisme permet à une cellule de transporter " +
            "certaines substances contre leur gradient " +
            "électrochimique ?",

        propositions: [
            {
                id: "A",
                texte: "La diffusion simple",
                correcte: false
            },
            {
                id: "B",
                texte: "Le transport actif",
                correcte: true
            },
            {
                id: "C",
                texte: "La filtration passive",
                correcte: false
            },
            {
                id: "D",
                texte: "La diffusion facilitée uniquement",
                correcte: false
            }
        ],

        correction: {
            explicationGenerale:
                "Le transport actif permet le déplacement " +
                "de certaines substances contre leur gradient " +
                "électrochimique. Il nécessite une source " +
                "d'énergie, directement ou indirectement.",

            explicationPropositions: {
                A:
                    "Incorrecte. La diffusion simple suit " +
                    "un gradient et ne nécessite pas " +
                    "de consommation directe d'ATP.",

                B:
                    "Correcte. Le transport actif permet " +
                    "un déplacement contre le gradient " +
                    "électrochimique grâce à un mécanisme " +
                    "énergétique.",

                C:
                    "Incorrecte. La filtration est un " +
                    "mécanisme passif principalement " +
                    "lié à des gradients de pression.",

                D:
                    "Incorrecte. La diffusion facilitée " +
                    "est un transport passif qui suit " +
                    "un gradient."
            },

            rappelCours:
                "Le transport actif primaire utilise " +
                "directement une source d'énergie, " +
                "généralement l'hydrolyse de l'ATP. " +
                "Le transport actif secondaire utilise " +
                "indirectement l'énergie d'un gradient ionique.",

            erreurFrequente:
                "Confondre la diffusion facilitée, " +
                "qui est passive, avec le transport actif.",

            objectifPedagogique:
                "Distinguer les mécanismes de transport " +
                "passif et actif à travers la membrane."
        },

"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Banque de questions QCM
   Version 1.0
========================================== */

const BANQUE_QCM = [

    /* ======================================
       QUESTION 1
       Choix unique
    ====================================== */

    {
        id: "PH-GEN-001",
        version: 1,
        statut: "demonstration",

        classification: {
            discipline: "Physiologie",
            matiere: "Physiologie générale",
            partie: "Physiologie cellulaire",
            chapitre: "Membrane plasmique",
            sousChapitre: "Transport membranaire",
            notion: "Transport actif",
            tags: [
                "membrane plasmique",
                "transport actif",
                "ATP"
            ]
        },

        type: "choix_unique",
        difficulte: "facile",
        competence: "comprehension",

        enonce:
            "Quel mécanisme permet à une cellule de transporter " +
            "certaines substances contre leur gradient " +
            "électrochimique ?",

        propositions: [
            {
                id: "A",
                texte: "La diffusion simple",
                correcte: false
            },
            {
                id: "B",
                texte: "Le transport actif",
                correcte: true
            },
            {
                id: "C",
                texte: "La filtration passive",
                correcte: false
            },
            {
                id: "D",
                texte: "La diffusion facilitée uniquement",
                correcte: false
            }
        ],

        correction: {
            explicationGenerale:
                "Le transport actif permet le déplacement " +
                "de certaines substances contre leur gradient " +
                "électrochimique. Il nécessite une source " +
                "d'énergie, directement ou indirectement.",

            explicationPropositions: {
                A:
                    "Incorrecte. La diffusion simple suit " +
                    "un gradient et ne nécessite pas " +
                    "de consommation directe d'ATP.",

                B:
                    "Correcte. Le transport actif permet " +
                    "un déplacement contre le gradient " +
                    "électrochimique grâce à un mécanisme " +
                    "énergétique.",

                C:
                    "Incorrecte. La filtration est un " +
                    "mécanisme passif principalement " +
                    "lié à des gradients de pression.",

                D:
                    "Incorrecte. La diffusion facilitée " +
                    "est un transport passif qui suit " +
                    "un gradient."
            },

            rappelCours:
                "Le transport actif primaire utilise " +
                "directement une source d'énergie, " +
                "généralement l'hydrolyse de l'ATP. " +
                "Le transport actif secondaire utilise " +
                "indirectement l'énergie d'un gradient ionique.",

            erreurFrequente:
                "Confondre la diffusion facilitée, " +
                "qui est passive, avec le transport actif.",

            objectifPedagogique:
                "Distinguer les mécanismes de transport " +
                "passif et actif à travers la membrane."
        },

        notation: {
            points: 1
        },

        references: [],

        metadata: {
            auteur: "Ho-Sa-M Academy Médecine",
            typeContenu: "Question de démonstration"
        }
    },


    /* ======================================
       QUESTION 2
       Choix multiple
    ====================================== */

    {
        id: "PH-GEN-002",
        version: 1,
        statut: "demonstration",

        classification: {
            discipline: "Physiologie",
            matiere: "Physiologie générale",
            partie: "Physiologie cellulaire",
            chapitre: "Membrane plasmique",
            sousChapitre: "Transport membranaire",
            notion: "Transport passif",
            tags: [
                "diffusion",
                "osmose",
                "transport passif"
            ]
        },

        type: "choix_multiple",
        difficulte: "intermediaire",
        competence: "analyse",

        enonce:
            "Parmi les mécanismes suivants, lesquels " +
            "correspondent à des mécanismes de transport passif ?",

        propositions: [
            {
                id: "A",
                texte: "La diffusion simple",
                correcte: true
            },
            {
                id: "B",
                texte: "La diffusion facilitée",
                correcte: true
            },
            {
                id: "C",
                texte: "La pompe Na+/K+-ATPase",
                correcte: false
            },
            {
                id: "D",
                texte: "L'osmose",
                correcte: true
            }
        ],

        correction: {
            explicationGenerale:
                "Le transport passif correspond au déplacement " +
                "de substances suivant leur gradient " +
                "électrochimique, sans consommation directe " +
                "d'énergie métabolique par le mécanisme " +
                "de transport considéré.",

            explicationPropositions: {
                A:
                    "Correcte. La diffusion simple permet " +
                    "le déplacement spontané de certaines " +
                    "substances suivant leur gradient.",

                B:
                    "Correcte. La diffusion facilitée utilise " +
                    "des protéines membranaires, mais demeure " +
                    "un transport passif.",

                C:
                    "Incorrecte. La pompe Na+/K+-ATPase " +
                    "est un mécanisme de transport actif " +
                    "primaire utilisant l'énergie de l'ATP.",

                D:
                    "Correcte. L'osmose correspond au " +
                    "déplacement de l'eau à travers une " +
                    "membrane selon un gradient " +
                    "de potentiel hydrique."
            },

            rappelCours:
                "Les principaux mécanismes de transport " +
                "passif comprennent la diffusion simple, " +
                "la diffusion facilitée et l'osmose.",

            erreurFrequente:
                "Croire que tout transport impliquant " +
                "une protéine membranaire est nécessairement " +
                "un transport actif.",

            objectifPedagogique:
                "Reconnaître les différents mécanismes " +
                "de transport passif."
        },

        notation: {
            points: 1
        },

        references: [],

        metadata: {
            auteur: "Ho-Sa-M Academy Médecine",
            typeContenu: "Question de démonstration"
        }
    },


    /* ======================================
       QUESTION 3
       Choix unique
    ====================================== */

    {
        id: "PH-GEN-003",
        version: 1,
        statut: "demonstration",

        classification: {
            discipline: "Physiologie",
            matiere: "Physiologie générale",
            partie: "Physiologie cellulaire",
            chapitre: "Membrane plasmique",
            sousChapitre: "Transport membranaire",
            notion: "Pompe Na+/K+-ATPase",
            tags: [
                "sodium",
                "potassium",
                "ATPase",
                "transport actif primaire"
            ]
        },

        type: "choix_unique",
        difficulte: "intermediaire",
        competence: "comprehension",

        enonce:
            "Quel est le rapport habituel des ions " +
            "transportés par la Na+/K+-ATPase au cours " +
            "d'un cycle de fonctionnement ?",

        propositions: [
            {
                id: "A",
                texte:
                    "Deux ions sodium sortent et trois " +
                    "ions potassium entrent.",
                correcte: false
            },
            {
                id: "B",
                texte:
                    "Trois ions sodium sortent et deux " +
                    "ions potassium entrent.",
                correcte: true
            },
            {
                id: "C",
                texte:
                    "Trois ions sodium entrent et deux " +
                    "ions potassium sortent.",
                correcte: false
            },
            {
                id: "D",
                texte:
                    "Un ion sodium sort et un ion " +
                    "potassium entre.",
                correcte: false
            }
        ],

        correction: {
            explicationGenerale:
                "La Na+/K+-ATPase transporte habituellement " +
                "trois ions sodium vers l'extérieur de la " +
                "cellule et deux ions potassium vers " +
                "l'intérieur pour chaque ATP hydrolysé.",

            explicationPropositions: {
                A:
                    "Incorrecte. Le rapport ionique " +
                    "est inversé.",

                B:
                    "Correcte. Trois Na+ sortent et " +
                    "deux K+ entrent par cycle.",

                C:
                    "Incorrecte. Les directions des " +
                    "transports sont inversées.",

                D:
                    "Incorrecte. Le rapport n'est " +
                    "pas de un pour un."
            },

            rappelCours:
                "La Na+/K+-ATPase est un transporteur " +
                "actif primaire électrogène. Elle participe " +
                "au maintien des gradients ioniques " +
                "transmembranaires.",

            erreurFrequente:
                "Inverser le sens du transport du sodium " +
                "et du potassium ou oublier le rapport " +
                "trois pour deux.",

            objectifPedagogique:
                "Connaître le fonctionnement ionique " +
                "fondamental de la Na+/K+-ATPase."
        },

        notation: {
            points: 1
        },

        references: [],

        metadata: {
            auteur: "Ho-Sa-M Academy Médecine",
            typeContenu: "Question de démonstration"
        }
    }

];


/* ==========================================
   ACCÈS À LA BANQUE
========================================== */

function obtenirQuestionsQCM() {
    return BANQUE_QCM;
}


/* ==========================================
   RECHERCHE PAR IDENTIFIANT
========================================== */

function obtenirQuestionParIdQCM(id) {
    return BANQUE_QCM.find(
        question => question.id === id
    ) || null;
}


/* ==========================================
   FILTRAGE PAR DISCIPLINE
========================================== */

function obtenirQuestionsParDisciplineQCM(discipline) {
    return BANQUE_QCM.filter(
        question =>
            question.classification.discipline === discipline
    );
}


/* ==========================================
   FILTRAGE PAR MATIÈRE
========================================== */

function obtenirQuestionsParMatiereQCM(matiere) {
    return BANQUE_QCM.filter(
        question =>
            question.classification.matiere === matiere
    );
}


/* ==========================================
   FILTRAGE PAR CHAPITRE
========================================== */

function obtenirQuestionsParChapitreQCM(chapitre) {
    return BANQUE_QCM.filter(
        question =>
            question.classification.chapitre === chapitre
    );
}


/* ==========================================
   FILTRAGE PAR NOTION
========================================== */

function obtenirQuestionsParNotionQCM(notion) {
    return BANQUE_QCM.filter(
        question =>
            question.classification.notion === notion
    );
}


/* ==========================================
   FIN DU MODULE
========================================== */￼Enter        notation: {
            points: 1
        },

        references: [],

        metadata: {
            auteur: "Ho-Sa-M Academy Médecine",
            typeContenu: "Question de démonstration"
        }
    },


    /* ======================================
       QUESTION 2
       Choix multiple
    ====================================== */

    {
        id: "PH-GEN-002",
        version: 1,
        statut: "demonstration",

        classification: {
            discipline: "Physiologie",
            matiere: "Physiologie générale",
            partie: "Physiologie cellulaire",
            chapitre: "Membrane plasmique",
            sousChapitre: "Transport membranaire",
            notion: "Transport passif",
            tags: [
                "diffusion",
                "osmose",
                "transport passif"
            ]
        },

        type: "choix_multiple",
        difficulte: "intermediaire",
        competence: "analyse",

        enonce:
            "Parmi les mécanismes suivants, lesquels " +
            "correspondent à des mécanismes de transport passif ?",

        propositions: [
            {
                id: "A",
                texte: "La diffusion simple",
                correcte: true
            },
            {
                id: "B",
                texte: "La diffusion facilitée",
                correcte: true
            },
            {
                id: "C",
                texte: "La pompe Na+/K+-ATPase",
                correcte: false
            },
            {
                id: "D",
                texte: "L'osmose",
                correcte: true
            }
        ],

        correction: {
            explicationGenerale:
                "Le transport passif correspond au déplacement " +
                "de substances suivant leur gradient " +
                "électrochimique, sans consommation directe " +
                "d'énergie métabolique par le mécanisme " +
                "de transport considéré.",

            explicationPropositions: {
                A:
                    "Correcte. La diffusion simple permet " +
                    "le déplacement spontané de certaines " +
                    "substances suivant leur gradient.",

                B:
                    "Correcte. La diffusion facilitée utilise " +
                    "des protéines membranaires, mais demeure " +
                    "un transport passif.",

                C:
                    "Incorrecte. La pompe Na+/K+-ATPase " +
                    "est un mécanisme de transport actif " +
                    "primaire utilisant l'énergie de l'ATP.",

                D:
                    "Correcte. L'osmose correspond au " +
                    "déplacement de l'eau à travers une " +
                    "membrane selon un gradient " +
                    "de potentiel hydrique."
            },

            rappelCours:
                "Les principaux mécanismes de transport " +
                "passif comprennent la diffusion simple, " +
                "la diffusion facilitée et l'osmose.",

            erreurFrequente:
                "Croire que tout transport impliquant " +
          "une protéine membranaire est nécessairement " +
                "un transport actif.",

            objectifPedagogique:
                "Reconnaître les différents mécanismes " +
                "de transport passif."
        },

        notation: {
            points: 1
        },

        references: [],

        metadata: {
            auteur: "Ho-Sa-M Academy Médecine",
            typeContenu: "Question de démonstration"
        }
    },


    /* ======================================
       QUESTION 3
       Choix unique
    ====================================== */

    {
        id: "PH-GEN-003",
        version: 1,
        statut: "demonstration",

        classification: {
            discipline: "Physiologie",
            matiere: "Physiologie générale",
            partie: "Physiologie cellulaire",
            chapitre: "Membrane plasmique",
            sousChapitre: "Transport membranaire",
            notion: "Pompe Na+/K+-ATPase",
            tags: [
                "sodium",
                "potassium",
                "ATPase",
                "transport actif primaire"
            ]
        },

        type: "choix_unique",
        difficulte: "intermediaire",
        competence: "comprehension",

        enonce:
            "Quel est le rapport habituel des ions " +
            "transportés par la Na+/K+-ATPase au cours " +
            "d'un cycle de fonctionnement ?",

        propositions: [
            {
                id: "A",
                texte:
                    "Deux ions sodium sortent et trois " +
                    "ions potassium entrent.",
                correcte: false
            },
            {
                id: "B",
                texte:
                    "Trois ions sodium sortent et deux " +
                    "ions potassium entrent.",
                correcte: true
            },
            {
                id: "C",
                texte:
                    "Trois ions sodium entrent et deux " +
                    "ions potassium sortent.",
                correcte: false
            },
            {
                id: "D",
                texte:
                    "Un ion sodium sort et un ion " +
                    "potassium entre.",
                correcte: false
            }
        ],

        correction: {
            explicationGenerale:
                "La Na+/K+-ATPase transporte habituellement " +
                "trois ions sodium vers l'extérieur de la " +
                "cellule et deux ions potassium vers " +
                "l'intérieur pour chaque ATP hydrolysé.",

            explicationPropositions: {
                A:
                    "Incorrecte. Le rapport ionique " +
                    "est inversé.",

                B:
                    "Correcte. Trois Na+ sortent et " +
                    "deux K+ entrent par cycle.",

                C:
                    "Incorrecte. Les directions des " +
                    "transports sont inversées.",

