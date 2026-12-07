/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   MODULE DE GESTION DES SESSIONS QCM
===================================================== */

(function () {
    "use strict";

    let sessionActive = null;

    /* DÉMARRER UNE SESSION */
    function demarrerSessionQCM(parametres = {}) {
        if (sessionActive) {
            throw new Error("Une session QCM est déjà en cours.");
        }

        if (!Array.isArray(parametres.questions) ||
            parametres.questions.length === 0) {
            throw new Error("Aucune question disponible pour cette session.");
        }

        sessionActive = {
            identifiantSession:
                "QCM-" + Date.now() + "-" +
                Math.random().toString(36).slice(2, 8),

            discipline: parametres.discipline || "Non précisée",
            chapitre: parametres.chapitre || "Non précisé",

            nombreQuestions: parametres.questions.length,
            questions: parametres.questions,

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
            numeroQuestion < 0 ||
            numeroQuestion >= sessionActive.nombreQuestions
        ) {
            throw new Error("Numéro de question invalide.");
        }

        const index = sessionActive.reponses.findIndex(
            item => item.numeroQuestion === numeroQuestion
        );

        const nouvelleReponse = {
            numeroQuestion,
            reponse,
            reponseCorrecte,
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

    /* CALCULER LA DURÉE */
    function calculerDureeSessionQCM() {
        if (!sessionActive) {
            return 0;
        }

        const debut = new Date(sessionActive.dateDebut).getTime();

        const fin = sessionActive.dateFin
            ? new Date(sessionActive.dateFin).getTime()
            : Date.now();

        return Math.max(
            0,
            Math.floor((fin - debut) / 1000)
        );
    }

    /* TERMINER, CORRIGER ET ENREGISTRER UNE SESSION */
    async function terminerSessionQCM(donneesSupplementaires = {}) {
        if (!sessionActive) {
            throw new Error("Aucune session QCM active.");
        }

        if (
            !window.HoSaMQMCorrection ||
            typeof window.HoSaMQMCorrection.corrigerDonneesSessionQCM !== "function"
        ) {
            throw new Error("Le module de correction QCM n'est pas chargé.");
        }

        if (
            !window.HoSaMQMResultats ||
            typeof window.HoSaMQMResultats.genererResultatsDepuisSessionQCM !== "function"
        ) {
            throw new Error("Le module de résultats QCM n'est pas chargé.");
        }

        if (typeof window.enregistrerHistoriqueQCM !== "function") {
            throw new Error("Le module d'historique QCM n'est pas chargé.");
        }

        const dateFin = new Date().toISOString();

        const dureeSecondes = Math.max(
            0,
            Math.floor(
                (
                    new Date(dateFin).getTime() -
                    new Date(sessionActive.dateDebut).getTime()
                ) / 1000
            )
        );

        /* CONSTRUIRE LA SESSION TERMINÉE */
        const sessionTerminee = {
            ...sessionActive,
            ...donneesSupplementaires,

            dateFin,
            dureeSecondes,
            statut: "terminee",

            questions: sessionActive.questions.map(
                question => ({ ...question })
            ),

            reponses: sessionActive.reponses.map(
                reponse => ({ ...reponse })
            )
        };

        /* EFFECTUER LA CORRECTION */
        const correction =
            window.HoSaMQMCorrection.corrigerDonneesSessionQCM(
                sessionTerminee
            );

        /* GÉNÉRER LES RÉSULTATS */
        const resultats =
            window.HoSaMQMResultats.genererResultatsQCM(
                correction,
                {
                    discipline: sessionTerminee.discipline,
                    chapitre: sessionTerminee.chapitre,
                    identifiantSession: sessionTerminee.identifiantSession,
                    dureeSecondes: sessionTerminee.dureeSecondes
                }
            );

        /* ASSOCIER LES RÉSULTATS À LA SESSION */
        sessionTerminee.correction = correction;
        sessionTerminee.resultats = resultats;

        /* ENREGISTRER DANS L'HISTORIQUE */
        await window.enregistrerHistoriqueQCM(sessionTerminee);

        /* LIBÉRER LA SESSION ACTIVE APRÈS ENREGISTREMENT */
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

    /* EXPOSER LES FONCTIONS */
    window.HoSaMQCMSessions = {
        demarrerSessionQCM,
        enregistrerReponseQCM,
        obtenirSessionActiveQCM,
        calculerDureeSessionQCM,
        terminerSessionQCM,
        annulerSessionQCM
    };

})();
