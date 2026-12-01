"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Module de sauvegarde et historique QCM
   Version 1.2
========================================== */


/* ==========================================
   1. CONFIGURATION
========================================== */

const CLE_HISTORIQUE_QCM =
    "hosa_m_academy_historique_qcm_v1";


/* ==========================================
   2. VALIDATION DU STOCKAGE
========================================== */

function verifierStockageQCM() {

    try {

        if (typeof localStorage === "undefined") {
            return false;
        }

        const cleTest = CLE_HISTORIQUE_QCM + "_test";

        localStorage.setItem(cleTest, "test");
        localStorage.removeItem(cleTest);

        return true;

    } catch (erreur) {

        console.error(
            "Stockage local indisponible :",
            erreur
        );

        return false;
    }
}


/* ==========================================
   3. LECTURE SÉCURISÉE DE L'HISTORIQUE
========================================== */

function lireHistoriqueQCMSecurise() {

    try {

        if (typeof localStorage === "undefined") {

            return {
                valide: false,
                historique: [],
                erreur: "Stockage local indisponible."
            };
        }

        const donnees = localStorage.getItem(
            CLE_HISTORIQUE_QCM
        );

        if (donnees === null) {

            return {
                valide: true,
                historique: [],
                erreur: null
            };
        }

        const historique = JSON.parse(donnees);

        if (!Array.isArray(historique)) {

            return {
                valide: false,
                historique: [],
                erreur: "Structure de l'historique invalide."
            };
        }

        const historiqueValide = historique.every(
            session =>
                session &&
                typeof session === "object" &&
                !Array.isArray(session) &&
                typeof session.sessionId === "string" &&
                session.sessionId.trim().length > 0
        );

        if (!historiqueValide) {

            return {
                valide: false,
                historique: [],
                erreur: "Une ou plusieurs sessions sont invalides."
            };
        }

        return {
            valide: true,
            historique: historique,
            erreur: null
        };

    } catch (erreur) {

        console.error(
            "Erreur de lecture de l'historique QCM :",
            erreur
        );

        return {
            valide: false,
            historique: [],
            erreur: "Impossible de lire l'historique."
        };
    }
}


/* ==========================================
   4. LECTURE DE L'HISTORIQUE
========================================== */

function lireHistoriqueQCM() {

    const resultat = lireHistoriqueQCMSecurise();

    if (!resultat.valide) {

        console.error(
            resultat.erreur
        );

        return [];
    }

    return resultat.historique;
}


/* ==========================================
   5. ENREGISTREMENT DE L'HISTORIQUE
========================================== */

function enregistrerHistoriqueQCM(historique) {

    if (!Array.isArray(historique)) {
        return false;
    }

    try {

        if (!verifierStockageQCM()) {
            return false;
        }

        const donnees = JSON.stringify(historique);

        localStorage.setItem(
            CLE_HISTORIQUE_QCM,
            donnees
        );

        return true;

    } catch (erreur) {

        console.error(
            "Erreur de sauvegarde de l'historique QCM :",
            erreur
        );

        return false;
    }
}


/* ==========================================
   6. GÉNÉRATION D'UN IDENTIFIANT
========================================== */

function genererIdentifiantSessionQCM() {

    if (
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
    ) {

        return crypto.randomUUID();
    }

    return (
        "session_" +
        Date.now() +
        "_" +
        Math.random().toString(36).slice(2, 10)
    );
}


/* ==========================================
   7. VALIDATION D'UNE SESSION
========================================== */

function validerSessionHistoriqueQCM(session) {

    const erreurs = [];

    if (
        !session ||
        typeof session !== "object" ||
        Array.isArray(session)
    ) {

        return {
            valide: false,
            erreurs: [
                "Les données de la session sont invalides."
            ]
        };
    }

    if (!Array.isArray(session.questions)) {

        erreurs.push(
            "La banque de questions est invalide."
        );
    }

    if (!Array.isArray(session.resultatsQuestions)) {

        erreurs.push(
            "Les résultats des questions sont invalides."
        );
    }

    if (
        Array.isArray(session.questions) &&
        Array.isArray(session.resultatsQuestions) &&
        session.questions.length !==
        session.resultatsQuestions.length
    ) {

        erreurs.push(
            "Le nombre de questions ne correspond pas " +
            "au nombre de résultats."
        );
    }

    return {
        valide: erreurs.length === 0,
        erreurs: erreurs
    };
}


/* ==========================================
   8. PRÉPARATION D'UNE SESSION
========================================== */

function preparerSessionHistoriqueQCM(session) {

    const validation = validerSessionHistoriqueQCM(
        session
    );

    if (!validation.valide) {
        return validation;
    }

    const lecture = lireHistoriqueQCMSecurise();

    if (!lecture.valide) {

        return {
            valide: false,
            erreurs: [
                "Impossible de préparer la sauvegarde : " +
                lecture.erreur
            ]
        };
    }

    const historique = lecture.historique;

    const sessionId =
        session.sessionId ||
        genererIdentifiantSessionQCM();

    if (
        historique.some(
            element => element.sessionId === sessionId
        )
    ) {

        return {
            valide: false,
            erreurs: [
                "Cette session existe déjà."
            ]
        };
    }

    const nouvelleSession = {

        sessionId: sessionId,

        discipline:
            session.discipline || "Non précisée",

        matiere:
            session.matiere || "Non précisée",

        titre:
            session.titre || "Séance de QCM",

        dateDebut:
            session.dateDebut || null,

        dateFin:
            new Date().toISOString(),

        dureeSecondes:
            Number.isFinite(session.dureeSecondes) &&
            session.dureeSecondes >= 0
                ? session.dureeSecondes
                : null,

        nombreQuestions:
            session.questions.length,

        questions:
            session.questions,

        resultatsQuestions:
            session.resultatsQuestions,

        bilanPedagogique:
            session.bilanPedagogique || null,

        statut: "terminee",

        version: 1
    };

    return {
        valide: true,
        session: nouvelleSession
    };
}


/* ==========================================
   9. SAUVEGARDE D'UNE SESSION
========================================== */

function sauvegarderSessionQCM(session) {

    if (!verifierStockageQCM()) {

        return {
            valide: false,
            erreurs: [
                "Le stockage local est indisponible."
            ]
        };
    }

    const preparation = preparerSessionHistoriqueQCM(
        session
    );

    if (!preparation.valide) {
        return preparation;
    }

    const lecture = lireHistoriqueQCMSecurise();

    if (!lecture.valide) {

        return {
            valide: false,
            erreurs: [
                "L'historique existant est invalide. " +
                "Aucune donnée n'a été écrasée."
            ]
        };
    }

    const historique = lecture.historique;

    historique.push(preparation.session);

    if (!enregistrerHistoriqueQCM(historique)) {

        return {
            valide: false,
            erreurs: [
                "La sauvegarde de la session a échoué."
            ]
        };
    }

    return {
        valide: true,
        message: "Session sauvegardée avec succès.",
        session: preparation.session
    };
}


/* ==========================================
   10. OBTENIR L'HISTORIQUE
========================================== */

function obtenirHistoriqueQCM() {

    return lireHistoriqueQCM().sort(
        (a, b) =>
            new Date(b.dateFin || 0).getTime() -
            new Date(a.dateFin || 0).getTime()
    );
}


/* ==========================================
   11. RECHERCHER UNE SESSION
========================================== */

function obtenirSessionQCM(sessionId) {

    if (
        typeof sessionId !== "string" ||
        !sessionId.trim()
    ) {
        return null;
    }

    return lireHistoriqueQCM().find(
        session => session.sessionId === sessionId
    ) || null;
}


/* ==========================================
   12. SUPPRIMER UNE SESSION
========================================== */

function supprimerSessionQCM(sessionId) {

    if (
        typeof sessionId !== "string" ||
        !sessionId.trim()
    ) {
        return false;
    }

    const lecture = lireHistoriqueQCMSecurise();

    if (!lecture.valide) {
        return false;
    }

    const historique = lecture.historique;

    const nouveauHistorique = historique.filter(
        session => session.sessionId !== sessionId
    );

    if (
        nouveauHistorique.length === historique.length
    ) {
        return false;
    }

    return enregistrerHistoriqueQCM(
        nouveauHistorique
    );
}


/* ==========================================
   13. STATISTIQUES DE L'HISTORIQUE
========================================== */

function obtenirStatistiquesHistoriqueQCM() {

    const historique = obtenirHistoriqueQCM();

    const nombreQuestions = historique.reduce(
        (total, session) => {

            const nombre = Number(
                session.nombreQuestions
            );

            return total +
                (
                    Number.isFinite(nombre) && nombre >= 0
                        ? nombre
                        : 0
                );
        },
        0
    );

    return {

        nombreSessions: historique.length,

        nombreQuestions: nombreQuestions,

        derniereSession:
            historique.length > 0
                ? historique[0]
                : null
    };
}


/* ==========================================
   14. COMPARAISON DE DEUX SESSIONS
========================================== */

function comparerSessionsQCM(
    sessionIdA,
    sessionIdB
) {

    const sessionA = obtenirSessionQCM(
        sessionIdA
    );

    const sessionB = obtenirSessionQCM(
        sessionIdB
    );

    if (!sessionA || !sessionB) {

        return {
            valide: false,
            erreur: "Session introuvable."
        };
    }

    const bilanA =
        sessionA.bilanPedagogique?.bilanGeneral;

    const bilanB =
        sessionB.bilanPedagogique?.bilanGeneral;

    if (
        !bilanA ||
        !bilanB ||
        !Number.isFinite(bilanA.noteSur20) ||
        !Number.isFinite(bilanB.noteSur20) ||
        !Number.isFinite(bilanA.pourcentage) ||
        !Number.isFinite(bilanB.pourcentage)
    ) {

        return {
            valide: false,
            erreur: "Les bilans pédagogiques sont incomplets."
        };
    }

    return {

        valide: true,

        sessionA: {
            sessionId: sessionA.sessionId,
            date: sessionA.dateFin,
            note: bilanA.noteSur20,
            pourcentage: bilanA.pourcentage
        },

        sessionB: {
            sessionId: sessionB.sessionId,
            date: sessionB.dateFin,
            note: bilanB.noteSur20,
            pourcentage: bilanB.pourcentage
        },

        evolutionPourcentage: Number(
            (
                bilanB.pourcentage -
                bilanA.pourcentage
            ).toFixed(2)
        ),

        evolutionNote: Number(
            (
                bilanB.noteSur20 -
                bilanA.noteSur20
            ).toFixed(2)
        )
    };
}


/* ==========================================
   15. SUPPRESSION DE TOUT L'HISTORIQUE
========================================== */

function supprimerToutHistoriqueQCM() {

    try {

        if (typeof localStorage === "undefined") {
            return false;
        }

        localStorage.removeItem(
            CLE_HISTORIQUE_QCM
        );

        return true;

    } catch (erreur) {

        console.error(
            "Erreur de suppression de l'historique :",
            erreur
        );

        return false;
    }
}


/* ==========================================
   16. VÉRIFICATION DU MODULE
========================================== */

function verifierModuleHistoriqueQCM() {

    const stockageDisponible =
        verifierStockageQCM();

    const lecture =
        stockageDisponible
            ? lireHistoriqueQCMSecurise()
            : {
                valide: false,
                historique: []
            };

    return {

        stockageDisponible: stockageDisponible,

        historiqueValide: lecture.valide,

        nombreSessions:
            lecture.valide
                ? lecture.historique.length
                : 0,

        modulePret:
            stockageDisponible && lecture.valide
    };
}


/* ==========================================
   FIN DU MODULE
========================================== */
