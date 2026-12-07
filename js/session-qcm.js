/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   MODULE DE GESTION DES SESSIONS QCM
===================================================== */

(function () {
    "use strict";

    let sessionActive = null;

    /* CRÉER UNE NOUVELLE SESSION */
    function demarrerSessionQCM(parametres = {}) {

        if (sessionActive) {
            throw new Error("Une session QCM est déjà en cours.");
        }

        sessionActive = {
            identifiantSession:
                "QCM-" + Date.now() + "-" +
                Math.random().toString(36).slice(2, 8),

            discipline: parametres.discipline || "Non précisée",

            chapitre: parametres.chapitre || "Non précisé",

            nombreQuestions: Array.isArray(parametres.questions)
                ? parametres.questions.length
                : 0,

            questions: Array.isArray(parametres.questions)
                ? parametres.questions
                : [],

            reponses: [],

            dateDebut: new Date().toISOString(),

            dateFin: null,

            dureeSecondes: 0,

            statut: "en_cours"
        };

        return sessionActive;
    }

    /* ENREGISTRER UNE RÉPONSE */
    function enregistrerReponseQCM(
        numeroQuestion,
        reponse,
        reponseCorrecte = null
    ) {

        if (!sessionActive) {
            throw new Error("Aucune session QCM active.");
        }

        if (
            !Number.isInteger(numeroQuestion) ||
            numeroQuestion < 0
        ) {
            throw new Error("Numéro de question invalide.");
        }

        const index = sessionActive.reponses.findIndex(
            item => item.numeroQuestion === numeroQuestion
        );

        const nouvelleReponse = {
            numeroQuestion: numeroQuestion,
            reponse: reponse,
            reponseCorrecte: reponseCorrecte,
            dateReponse: new Date().toISOString()
        };

        if (index !== -1) {
            sessionActive.reponses[index] = nouvelleReponse;
        } else {
            sessionActive.reponses.push(nouvelleReponse);
        }

        return nouvelleReponse;
    }

    /* CONSULTER LA SESSION ACTIVE */
    function obtenirSessionActiveQCM() {
        return sessionActive;
    }

    /* CALCULER LA DURÉE DE LA SESSION */
    function calculerDureeSessionQCM() {

        if (!sessionActive) {
            return 0;
        }

        const debut = new Date(sessionActive.dateDebut).getTime();

        const fin = sessionActive.dateFin
            ? new Date(sessionActive.dateFin).getTime()
            : Date.now();

        return Math.max(0, Math.floor((fin - debut) / 1000));
    }

    /* TERMINER ET ENREGISTRER LA SESSION */
    async function terminerSessionQCM(donneesSupplementaires = {}) {

        if (!sessionActive) {
            throw new Error("Aucune session QCM active.");
        }

        sessionActive.dateFin = new Date().toISOString();

        sessionActive.dureeSecondes =
            calculerDureeSessionQCM();

        sessionActive.statut = "terminee";

        Object.assign(
            sessionActive,
            donneesSupplementaires
        );

        const sessionTerminee = {
            ...sessionActive,
            reponses: sessionActive.reponses.map(reponse => ({
                ...reponse
            })),
            questions: sessionActive.questions
        };

        /* TRANSMISSION À L'HISTORIQUE */
        if (typeof window.enregistrerHistoriqueQCM !== "function") {
            throw new Error(
                "Le module historique-qcm.js n'est pas chargé."
            );
        }

        await window.enregistrerHistoriqueQCM(sessionTerminee);

        sessionActive = null;

        return sessionTerminee;
    }

    /* ANNULER UNE SESSION */
    function annulerSessionQCM() {

        if (!sessionActive) {
            return false;
        }

        sessionActive = null;

        return true;
    }

    /* EXPOSER LES FONCTIONS DU MODULE */
    window.HoSaMQCMSessions = {
        demarrerSessionQCM,
        enregistrerReponseQCM,
        obtenirSessionActiveQCM,
        calculerDureeSessionQCM,
        terminerSessionQCM,
        annulerSessionQCM
    };

})();
