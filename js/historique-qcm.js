"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Module de sauvegarde et historique QCM
   Version 1.0
========================================== */


/* ==========================================
   1. CONFIGURATION
========================================== */

const CLE_HISTORIQUE_QCM =
    "hosa_m_academy_historique_qcm_v1";


/* ==========================================
   2. ACCÈS AU STOCKAGE
========================================== */

function lireHistoriqueQCM() {

    try {

        const donnees = localStorage.getItem(
            CLE_HISTORIQUE_QCM
        );

        if (!donnees) {
            return [];
        }

        const historique = JSON.parse(donnees);

        return Array.isArray(historique)
            ? historique
            : [];

    } catch (erreur) {

        console.error(
            "Erreur de lecture de l'historique QCM :",
            erreur
        );

        return [];
    }
}


/* ==========================================
   3. ENREGISTREMENT DU STOCKAGE
========================================== */

function enregistrerHistoriqueQCM(historique) {

    if (!Array.isArray(historique)) {
        return false;
    }

    try {

        localStorage.setItem(
            CLE_HISTORIQUE_QCM,
            JSON.stringify(historique)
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
   4. GÉNÉRATION D'UN IDENTIFIANT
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
   5. VALIDATION D'UNE SESSION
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

    if (!Array.isArray(session.resultatsQuestions)) {

        erreurs.push(
            "Les résultats des questions sont absents."
        );
    }

    if (!Array.isArray(session.questions)) {

        erreurs.push(
            "La banque de questions de la session est absente."
        );
    }

    if (
        session.resultatsQuestions &&
        session.questions &&
        session.resultatsQuestions.length !==
        session.questions.length
    ) {

        erreurs.push(
            "Le nombre de résultats ne correspond pas " +
            "au nombre de questions."
        );
    }

    return {
        valide: erreurs.length === 0,
        erreurs: erreurs
    };
}


/* ==========================================
   6. PRÉPARATION DES DONNÉES
========================================== */

function preparerSessionHistoriqueQCM(session) {

    const validation = validerSessionHistoriqueQCM(
        session
    );

    if (!validation.valide) {
        return validation;
    }

    const historique = lireHistoriqueQCM();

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
                "Cette session existe déjà dans l'historique."
            ]
        };
    }

    const dateFin = new Date().toISOString();

    const nouvelleSession = {

        sessionId: sessionId,

        discipline: session.discipline || "Non précisée",

        matiere: session.matiere || "Non précisée",

        titre: session.titre || "Séance de QCM",

        dateDebut: session.dateDebut || null,

        dateFin: dateFin,

        dureeSecondes:
            Number.isFinite(session.dureeSecondes)
                ? Math.max(0, session.dureeSecondes)
                : null,

        nombreQuestions: session.questions.length,

        questions: session.questions,

        resultatsQuestions: session.resultatsQuestions,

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
   7. SAUVEGARDE D'UNE SESSION
========================================== */

function sauvegarderSessionQCM(session) {

    const preparation = preparerSessionHistoriqueQCM(
        session
    );

    if (!preparation.valide) {
        return preparation;
    }

    const historique = lireHistoriqueQCM();

    historique.push(preparation.session);

    const sauvegarde = enregistrerHistoriqueQCM(
        historique
    );

    if (!sauvegarde) {

        return {
            valide: false,
            erreurs: [
                "Impossible d'enregistrer la session."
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
   8. OBTENIR TOUT L'HISTORIQUE
========================================== */

function obtenirHistoriqueQCM() {

    return lireHistoriqueQCM().sort(
        (a, b) =>
            new Date(b.dateFin) -
            new Date(a.dateFin)
    );
}


/* ==========================================
   9. RECHERCHER UNE SESSION
========================================== */

function obtenirSessionQCM(sessionId) {

    if (!sessionId) {
        return null;
    }

    const historique = lireHistoriqueQCM();

    return historique.find(
        session => session.sessionId === sessionId
    ) || null;
}


/* ==========================================
   10. SUPPRIMER UNE SESSION
========================================== */

function supprimerSessionQCM(sessionId) {

    if (!sessionId) {
        return false;
    }

    const historique = lireHistoriqueQCM();

    const nouveauHistorique = historique.filter(
        session => session.sessionId !== sessionId
    );

    if (nouveauHistorique.length === historique.length) {
        return false;
    }

    return enregistrerHistoriqueQCM(
        nouveauHistorique
    );
}


/* ==========================================
   11. COMPTABILISER LES SESSIONS
========================================== */

function obtenirStatistiquesHistoriqueQCM() {

    const historique = lireHistoriqueQCM();

    return {

        nombreSessions: historique.length,

        nombreQuestions: historique.reduce(
            (total, session) =>
                total + session.nombreQuestions,
            0
        ),

        derniereSession: historique.length
            ? historique.sort(
                (a, b) =>
                    new Date(b.dateFin) -
                    new Date(a.dateFin)
            )[0]
            : null
    };
}


/* ==========================================
   12. COMPARER DEUX SESSIONS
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
            erreur: "Une ou plusieurs sessions sont introuvables."
        };
    }

    const bilanA = sessionA.bilanPedagogique?.bilanGeneral;
    const bilanB = sessionB.bilanPedagogique?.bilanGeneral;

    if (!bilanA || !bilanB) {

        return {
            valide: false,
            erreur: "Les bilans pédagogiques sont indisponibles."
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

        evolutionPourcentage:
            Number(
                (
                    bilanB.pourcentage -
                    bilanA.pourcentage
                ).toFixed(2)
            ),

        evolutionNote:
            Number(
                (
                    bilanB.noteSur20 -
                    bilanA.noteSur20
                ).toFixed(2)
            )
    };
}


/* ==========================================
   13. SUPPRIMER TOUT L'HISTORIQUE
========================================== */

function supprimerToutHistoriqueQCM() {

    try {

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
   FIN DU MODULE
========================================== */
