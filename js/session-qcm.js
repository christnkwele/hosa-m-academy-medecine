/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   MODULE DE GESTION DES SESSIONS QCM
   Version : gestion complète et sécurisée
===================================================== */

(function () {
    "use strict";

    let sessionActive = null;
    let terminaisonEnCours = false;

    /* =================================================
       1. COPIER LES DONNÉES SANS CONSERVER LES RÉFÉRENCES
    ================================================= */

    function copierDonneesQCM(donnees) {

        if (
            donnees === null ||
            donnees === undefined ||
            typeof donnees !== "object"
        ) {
            return donnees;
        }

        if (typeof structuredClone === "function") {
            return structuredClone(donnees);
        }

        return JSON.parse(JSON.stringify(donnees));
    }

    /* =================================================
       2. VÉRIFIER L'EXISTENCE D'UNE SESSION
    ================================================= */

    function verifierSessionActive() {

        if (!sessionActive) {
            throw new Error(
                "Aucune session QCM active."
            );
        }

    }

    /* =================================================
       3. DÉMARRER UNE SESSION
    ================================================= */

    function demarrerSessionQCM(parametres = {}) {

        if (sessionActive || terminaisonEnCours) {
            throw new Error(
                "Une session QCM est déjà en cours."
            );
        }

        if (
            !Array.isArray(parametres.questions) ||
            parametres.questions.length === 0
        ) {
            throw new Error(
                "Aucune question disponible pour cette session."
            );
        }

        const questions = copierDonneesQCM(
            parametres.questions
        );

        sessionActive = {

            identifiantSession:
                "QCM-" +
                Date.now() +
                "-" +
                Math.random().toString(36).slice(2, 8),

            discipline:
                parametres.discipline || "Non précisée",

            matiere:
                parametres.matiere || "Non précisée",

            partie:
                parametres.partie || "Non précisée",

            chapitre:
                parametres.chapitre || "Non précisé",

            nombreQuestions: questions.length,

            questions,

            reponses: [],

            indexQuestionCourante: 0,

            dateDebut: new Date().toISOString(),

            dateFin: null,

            dureeSecondes: 0,

            statut: "en_cours"

        };

        return obtenirSessionActiveQCM();

    }

    /* =================================================
       4. ENREGISTRER OU MODIFIER UNE RÉPONSE
    ================================================= */

    function enregistrerReponseQCM(
        numeroQuestion,
        reponse,
        reponseCorrecte = null
    ) {

        verifierSessionActive();

        if (
            !Number.isInteger(numeroQuestion) ||
            numeroQuestion < 0 ||
            numeroQuestion >= sessionActive.nombreQuestions
        ) {
            throw new Error(
                "Numéro de question invalide."
            );
        }

        const index = sessionActive.reponses.findIndex(
            item =>
                item.numeroQuestion === numeroQuestion
        );

        const reponseCopiee = copierDonneesQCM(reponse);

        const nouvelleReponse = {

            numeroQuestion,

            reponse: reponseCopiee,

            reponseEtudiant:
                copierDonneesQCM(reponseCopiee),

            reponseCorrecte:
                copierDonneesQCM(reponseCorrecte),

            dateReponse: new Date().toISOString()

        };

        if (index !== -1) {

            sessionActive.reponses[index] =
                nouvelleReponse;

        } else {

            sessionActive.reponses.push(
                nouvelleReponse
            );

        }

        return copierDonneesQCM(nouvelleReponse);

    }

    /* =================================================
       5. OBTENIR LA SESSION ACTIVE
    ================================================= */

    function obtenirSessionActiveQCM() {

        if (!sessionActive) {
            return null;
        }

        return copierDonneesQCM(sessionActive);

    }

    /* =================================================
       6. OBTENIR LA QUESTION COURANTE
    ================================================= */

    function obtenirQuestionCouranteQCM() {

        verifierSessionActive();

        return copierDonneesQCM(
            sessionActive.questions[
                sessionActive.indexQuestionCourante
            ]
        );

    }

    /* =================================================
       7. PASSER À LA QUESTION SUIVANTE
    ================================================= */

    function questionSuivanteQCM() {

        verifierSessionActive();

        if (
            sessionActive.indexQuestionCourante >=
            sessionActive.nombreQuestions - 1
        ) {
            return false;
        }

        sessionActive.indexQuestionCourante++;

        return obtenirQuestionCouranteQCM();

    }

    /* =================================================
       8. REVENIR À LA QUESTION PRÉCÉDENTE
    ================================================= */

    function questionPrecedenteQCM() {

        verifierSessionActive();

        if (
            sessionActive.indexQuestionCourante <= 0
        ) {
            return false;
        }

        sessionActive.indexQuestionCourante--;

        return obtenirQuestionCouranteQCM();

    }

    /* =================================================
       9. VÉRIFIER SI UNE RÉPONSE EST RENSEIGNÉE
    ================================================= */

    function estReponseRenseigneeQCM(reponse) {

        if (
            reponse === null ||
            reponse === undefined
        ) {
            return false;
        }

        if (typeof reponse === "string") {
            return reponse.trim().length > 0;
        }

        if (Array.isArray(reponse)) {

            return reponse.some(
                element =>
                    element !== null &&
                    element !== undefined &&
                    String(element).trim().length > 0
            );

        }

        return true;

    }

    /* =================================================
       10. OBTENIR LA PROGRESSION
    ================================================= */

    function obtenirProgressionQCM() {

        verifierSessionActive();

        const reponsesEnregistrees =
            sessionActive.reponses.filter(item => {

                const reponse =
                    item.reponseEtudiant ??
                    item.reponse;

                return estReponseRenseigneeQCM(
                    reponse
                );

            }).length;

        const questionsSansReponse =
            sessionActive.nombreQuestions -
            reponsesEnregistrees;

        const pourcentage =
            sessionActive.nombreQuestions > 0
                ? Math.round(
                    (
                        reponsesEnregistrees /
                        sessionActive.nombreQuestions
                    ) * 100
                )
                : 0;

        return {

            nombreQuestions:
                sessionActive.nombreQuestions,

            questionCourante:
                sessionActive.indexQuestionCourante + 1,

            reponsesEnregistrees,

            questionsSansReponse,

            pourcentage,

            premiereQuestion:
                sessionActive.indexQuestionCourante === 0,

            derniereQuestion:
                sessionActive.indexQuestionCourante ===
                sessionActive.nombreQuestions - 1

        };

    }

    /* =================================================
       11. CALCULER LA DURÉE DE LA SESSION
    ================================================= */

    function calculerDureeSessionQCM() {

        if (!sessionActive) {
            return 0;
        }

        const debut =
            new Date(sessionActive.dateDebut).getTime();

        const fin = sessionActive.dateFin
            ? new Date(sessionActive.dateFin).getTime()
            : Date.now();

        return Math.max(
            0,
            Math.floor((fin - debut) / 1000)
        );

    }

    /* =================================================
       12. TERMINER, CORRIGER ET ENREGISTRER LA SESSION
    ================================================= */

    async function terminerSessionQCM(
        donneesSupplementaires = {}
    ) {

        verifierSessionActive();

        if (terminaisonEnCours) {
            throw new Error(
                "La terminaison de cette session est déjà en cours."
            );
        }

        terminaisonEnCours = true;

        try {

            if (
                !window.HoSaMQMCorrection ||
                typeof window.HoSaMQMCorrection
                    .corrigerDonneesSessionQCM !== "function"
            ) {

                throw new Error(
                    "Le module de correction QCM n'est pas chargé."
                );

            }

            if (
                !window.HoSaMQMResultats ||
                typeof window.HoSaMQMResultats
                    .genererResultatsQCM !== "function"
            ) {

                throw new Error(
                    "Le module de résultats QCM n'est pas chargé."
                );

            }

            if (
                typeof window.enregistrerHistoriqueQCM !==
                "function"
            ) {

                throw new Error(
                    "Le module d'historique QCM n'est pas chargé."
                );

            }

            if (
                !donneesSupplementaires ||
                typeof donneesSupplementaires !== "object" ||
                Array.isArray(donneesSupplementaires)
            ) {

                throw new Error(
                    "Les données supplémentaires de la session sont invalides."
                );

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

                ...copierDonneesQCM(sessionActive),

                ...copierDonneesQCM(
                    donneesSupplementaires
                ),

                identifiantSession:
                    sessionActive.identifiantSession,

                discipline:
                    sessionActive.discipline,

                matiere:
                    sessionActive.matiere,

                partie:
                    sessionActive.partie,

                chapitre:
                    sessionActive.chapitre,

                nombreQuestions:
                    sessionActive.nombreQuestions,

                questions:
                    copierDonneesQCM(
                        sessionActive.questions
                    ),

                reponses:
                    copierDonneesQCM(
                        sessionActive.reponses
                    ),

                dateDebut:
                    sessionActive.dateDebut,

                dateFin,

                dureeSecondes,

                statut: "terminee"

            };

            /* EFFECTUER LA CORRECTION AUTOMATIQUE */

            const correction =
                window.HoSaMQMCorrection
                    .corrigerDonneesSessionQCM(
                        sessionTerminee
                    );

            /* GÉNÉRER LES RÉSULTATS PÉDAGOGIQUES */

            const resultats =
                window.HoSaMQMResultats
                    .genererResultatsQCM(
                        correction,
                        {

                            discipline:
                                sessionTerminee.discipline,

                            chapitre:
                                sessionTerminee.chapitre,

                            identifiantSession:
                                sessionTerminee.identifiantSession,

                            dureeSecondes:
                                sessionTerminee.dureeSecondes

                        }
                    );

            /* ASSOCIER LA CORRECTION ET LES RÉSULTATS */

            sessionTerminee.correction = correction;

            sessionTerminee.resultats = resultats;

            /* ENREGISTRER DANS L'HISTORIQUE */

            const identifiantHistorique =
                await window.enregistrerHistoriqueQCM(
                    sessionTerminee
                );

            sessionTerminee.id = identifiantHistorique;

            /* LIBÉRER LA SESSION APRÈS ENREGISTREMENT RÉUSSI */

            sessionActive = null;

            return copierDonneesQCM(sessionTerminee);

        } finally {

            terminaisonEnCours = false;

        }

    }

    /* =================================================
       13. ANNULER UNE SESSION
    ================================================= */

    function annulerSessionQCM() {

        if (terminaisonEnCours) {
            throw new Error(
                "Impossible d'annuler une session pendant son enregistrement final."
            );
        }

        if (!sessionActive) {
            return false;
        }

        sessionActive = null;

        return true;

    }

    /* =================================================
       14. INTERFACE MODERNE
    ================================================= */

    const apiSessions = {

        demarrerSessionQCM,

        enregistrerReponseQCM,

        obtenirSessionActiveQCM,

        obtenirQuestionCouranteQCM,

        questionSuivanteQCM,

        questionPrecedenteQCM,

        obtenirProgressionQCM,

        calculerDureeSessionQCM,

        terminerSessionQCM,

        annulerSessionQCM

    };

    window.HoSaMQMSessions = apiSessions;

    /* =================================================
       15. COMPATIBILITÉ AVEC L'ANCIENNE INTERFACE
    ================================================= */

    window.HoSaMSessionQCM = {

        demarrer: demarrerSessionQCM,

        obtenirQuestionCourante:
            obtenirQuestionCouranteQCM,

        enregistrerReponse: function (reponse) {

            verifierSessionActive();

            return enregistrerReponseQCM(
                sessionActive.indexQuestionCourante,
                reponse
            );

        },

        questionSuivante: questionSuivanteQCM,

        questionPrecedente: questionPrecedenteQCM,

        obtenirProgression: obtenirProgressionQCM,

        terminer: terminerSessionQCM,

        abandonner: annulerSessionQCM

    };

})();
