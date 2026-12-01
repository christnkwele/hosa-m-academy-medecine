"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   CONTRÔLEUR DE SESSION QCM
   Version 1.0
========================================== */

(function (global) {

    /* ==========================================
       1. ÉTAT DU MODULE
    ========================================== */

    let sessionActive = null;


    /* ==========================================
       2. OUTILS INTERNES
    ========================================== */

    function obtenirDateISO() {
        return new Date().toISOString();
    }


    function obtenirIdentifiantSession() {

        if (
            typeof genererIdentifiantSessionQCM === "function"
        ) {
            return genererIdentifiantSessionQCM();
        }

        return "QCM-" + Date.now() + "-" +
            Math.random().toString(36).slice(2, 9);
    }


    function obtenirQuestionsDisponibles(discipline) {

        if (
            typeof obtenirQuestionsQCM !== "function"
        ) {
            throw new Error(
                "Le module de banque de questions n'est pas chargé."
            );
        }

        const banque = obtenirQuestionsQCM();

        if (!Array.isArray(banque)) {
            throw new Error(
                "La banque de questions est invalide."
            );
        }

        if (!discipline || typeof discipline !== "string") {
            throw new Error(
                "Aucune discipline n'a été précisée."
            );
        }

        const nomDiscipline = discipline.trim().toLowerCase();

        return banque.filter(question => {

            const nom = question &&
                question.classification &&
                question.classification.discipline;

            return (
                typeof nom === "string" &&
                nom.trim().toLowerCase() === nomDiscipline
            );
        });
    }


    function validerBanqueSession(questions) {

        if (
            !Array.isArray(questions) ||
            questions.length === 0
        ) {
            return {
                valide: false,
                erreurs: [
                    "Aucune question n'est disponible pour cette discipline."
                ]
            };
        }

        if (
            typeof validerFormatQuestionQCM !== "function"
        ) {
            return {
                valide: false,
                erreurs: [
                    "Le module de validation des questions n'est pas chargé."
                ]
            };
        }

        const erreurs = [];

        questions.forEach((question, index) => {

            const validation = validerFormatQuestionQCM(
                question
            );

            if (!validation || !validation.valide) {

                erreurs.push(
                    "Question " + (index + 1) +
                    " invalide : " +
                    (
                        validation &&
                        Array.isArray(validation.erreurs)
                            ? validation.erreurs.join(" ")
                            : "Format non reconnu."
                    )
                );
            }
        });

        return {
            valide: erreurs.length === 0,
            erreurs: erreurs
        };
    }


    function verifierSessionActive() {

        if (!sessionActive) {
            return {
                valide: false,
                erreur: "Aucune session QCM n'est actuellement active."
            };
        }

        if (sessionActive.terminee) {
            return {
                valide: false,
                erreur: "Cette session QCM est déjà terminée."
            };
        }

        return {
            valide: true,
            erreur: null
        };
    }


    function obtenirCopieReponses() {

        const copie = {};

        if (!sessionActive) {
            return copie;
        }

        Object.keys(sessionActive.reponses).forEach(id => {

            copie[id] = [
                ...sessionActive.reponses[id]
            ];
        });

        return copie;
    }


    /* ==========================================
       3. INITIALISATION D'UNE SESSION
    ========================================== */

    function demarrerSessionQCM(discipline) {

        try {

            if (sessionActive && !sessionActive.terminee) {
                return {
                    valide: false,
                    erreur:
                        "Une session est déjà en cours. " +
                        "Terminez-la avant d'en démarrer une autre."
                };
            }

            const questions = obtenirQuestionsDisponibles(
                discipline
            );

            const validation = validerBanqueSession(
                questions
            );

            if (!validation.valide) {
                return {
                    valide: false,
                    erreurs: validation.erreurs
                };
            }

            const dateDebut = obtenirDateISO();

            const modeDemonstration = questions.every(
                question =>
                    question.statut === "demonstration"
            );

            sessionActive = {

                sessionId: obtenirIdentifiantSession(),

                discipline: discipline.trim(),

                matiere:
                    questions[0].classification.matiere || "",

                titre:
                    "Évaluation QCM - " + discipline.trim(),

                questions: questions,

                reponses: {},

                indexCourant: 0,

                nombreQuestions: questions.length,

                dateDebut: dateDebut,

                dateFin: null,

                dureeSecondes: 0,

                terminee: false,

                modeDemonstration: modeDemonstration,

                resultatCorrection: null,

                bilanPedagogique: null
            };

            return {
                valide: true,
                sessionId: sessionActive.sessionId,
                discipline: sessionActive.discipline,
                nombreQuestions: sessionActive.nombreQuestions,
                modeDemonstration: modeDemonstration,
                questionCourante: obtenirQuestionCouranteQCM(),
                progression: obtenirProgressionQCM()
            };

        } catch (erreur) {

            return {
                valide: false,
                erreur: erreur.message
            };
        }
    }


    /* ==========================================
       4. ÉTAT DE LA SESSION
    ========================================== */

    function obtenirEtatSessionQCM() {

        if (!sessionActive) {
            return {
                active: false,
                terminee: false
            };
        }

        return {

            active: true,

            terminee: sessionActive.terminee,

            sessionId: sessionActive.sessionId,

            discipline: sessionActive.discipline,

            matiere: sessionActive.matiere,

            nombreQuestions: sessionActive.nombreQuestions,

            indexCourant: sessionActive.indexCourant,

            modeDemonstration:
                sessionActive.modeDemonstration,

            progression: obtenirProgressionQCM()
        };
    }


    /* ==========================================
       5. OBTENIR LA QUESTION COURANTE
    ========================================== */

    function obtenirQuestionCouranteQCM() {

        const verification = verifierSessionActive();

        if (!verification.valide) {
            return {
                valide: false,
                erreur: verification.erreur
            };
        }

        const index = sessionActive.indexCourant;

        const question = sessionActive.questions[index];

        if (!question) {
            return {
                valide: false,
                erreur: "Question introuvable."
            };
        }

        return {

            valide: true,

            numero: index + 1,

            total: sessionActive.nombreQuestions,

            question: question,

            reponseSelectionnee:
                [
                    ...(sessionActive.reponses[question.id] || [])
                ],

            progression: obtenirProgressionQCM()
        };
    }


    /* ==========================================
       6. PROGRESSION DE LA SESSION
    ========================================== */

    function obtenirProgressionQCM() {

        if (!sessionActive) {
            return null;
        }

        const nombreRepondues = Object.values(
            sessionActive.reponses
        ).filter(reponses => reponses.length > 0).length;

        const pourcentage = (
            nombreRepondues /
            sessionActive.nombreQuestions
        ) * 100;

        return {

            nombreQuestions:
                sessionActive.nombreQuestions,

            nombreRepondues:
                nombreRepondues,

            nombreRestantes:
                sessionActive.nombreQuestions -
                nombreRepondues,

            pourcentage:
                Math.round(pourcentage * 100) / 100,

            questionCourante:
                sessionActive.indexCourant + 1
        };
    }


    /* ==========================================
       7. ENREGISTREMENT D'UNE RÉPONSE
    ========================================== */

    function enregistrerReponseQCM(
        questionId,
        propositionsSelectionnees
    ) {

        const verification = verifierSessionActive();

        if (!verification.valide) {
            return verification;
        }

        const question = sessionActive.questions.find(
            element => element.id === questionId
        );

        if (!question) {
            return {
                valide: false,
                erreur: "Cette question n'existe pas dans la session."
            };
        }

        if (!Array.isArray(propositionsSelectionnees)) {
            return {
                valide: false,
                erreur:
                    "Les réponses doivent être fournies sous forme de tableau."
            };
        }

        const propositionsConnues = question.propositions.map(
            proposition => proposition.id
        );

        const reponses = [
            ...new Set(
                propositionsSelectionnees.map(String)
            )
        ];

        const inconnues = reponses.filter(
            id => !propositionsConnues.includes(id)
        );

        if (inconnues.length > 0) {
            return {
                valide: false,
                erreur:
                    "Une ou plusieurs propositions sélectionnées " +
                    "n'appartiennent pas à cette question."
            };
        }

        if (
            question.type === "choix_unique" &&
            reponses.length > 1
        ) {
            return {
                valide: false,
                erreur:
                    "Cette question n'autorise qu'une seule réponse."
            };
        }

        sessionActive.reponses[questionId] = reponses;

        return {

            valide: true,

            questionId: questionId,

            reponses: [
                ...reponses
            ],

            progression: obtenirProgressionQCM()
        };
    }


    /* ==========================================
       8. NAVIGATION ENTRE LES QUESTIONS
    ========================================== */

    function allerQuestionSuivanteQCM() {

        const verification = verifierSessionActive();

        if (!verification.valide) {
            return verification;
        }

        if (
            sessionActive.indexCourant >=
            sessionActive.nombreQuestions - 1
        ) {
            return {
                valide: false,
                finAtteinte: true,
                erreur: "Vous êtes arrivé à la dernière question."
            };
        }

        sessionActive.indexCourant++;

        return {
            valide: true,
            question: obtenirQuestionCouranteQCM(),
            progression: obtenirProgressionQCM()
        };
    }


    function allerQuestionPrecedenteQCM() {

        const verification = verifierSessionActive();

        if (!verification.valide) {
            return verification;
        }

        if (sessionActive.indexCourant <= 0) {
            return {
                valide: false,
                debutAtteint: true,
                erreur: "Vous êtes à la première question."
            };
        }

        sessionActive.indexCourant--;

        return {
            valide: true,
            question: obtenirQuestionCouranteQCM(),
            progression: obtenirProgressionQCM()
        };
    }


    function allerAQuestionQCM(numero) {

        const verification = verifierSessionActive();

        if (!verification.valide) {
            return verification;
        }

        if (
            !Number.isInteger(numero) ||
            numero < 1 ||
            numero > sessionActive.nombreQuestions
        ) {
            return {
                valide: false,
                erreur: "Numéro de question invalide."
            };
        }

        sessionActive.indexCourant = numero - 1;

        return {
            valide: true,
            question: obtenirQuestionCouranteQCM(),
            progression: obtenirProgressionQCM()
        };
    }


    /* ==========================================
       9. TERMINAISON ET CORRECTION
    ========================================== */

    function terminerSessionQCM(options) {

        const verification = verifierSessionActive();

        if (!verification.valide) {
            return verification;
        }

        options = options || {};

        const reponses = obtenirCopieReponses();

        const dateFin = obtenirDateISO();

        const dureeSecondes = Math.max(
            0,
            Math.round(
                (
                    new Date(dateFin).getTime() -
                    new Date(sessionActive.dateDebut).getTime()
                ) / 1000
            )
        );

        if (
            typeof corrigerSerieQCM !== "function"
        ) {
            return {
                valide: false,
                erreur:
                    "Le module de correction automatique n'est pas chargé."
            };
        }

        const correction = corrigerSerieQCM(
            sessionActive.questions,
            reponses
        );

        if (!correction || correction.valide !== true) {
            return {
                valide: false,
                erreur:
                    "La correction a échoué. " +
                    "La session n'a pas été enregistrée.",
                details: correction || null
            };
        }

        if (
            typeof obtenirResultatsPedagogiquesQCM !== "function"
        ) {
            return {
                valide: false,
                erreur:
                    "Le module des résultats pédagogiques n'est pas chargé."
            };
        }

        const bilan = obtenirResultatsPedagogiquesQCM(
            correction,
            sessionActive.questions
        );

        if (!bilan || bilan.valide !== true) {
            return {
                valide: false,
                erreur:
                    "Le bilan pédagogique n'a pas pu être généré.",
                details: bilan || null
            };
        }

        const sessionEnregistree = {

            sessionId: sessionActive.sessionId,

            discipline: sessionActive.discipline,

            matiere: sessionActive.matiere,

            titre: sessionActive.titre,

            dateDebut: sessionActive.dateDebut,

            dateFin: dateFin,

            dureeSecondes: dureeSecondes,

            nombreQuestions:
                sessionActive.nombreQuestions,

            questions: sessionActive.questions,

            reponses: reponses,

            resultatsQuestions:
                correction.resultatsQuestions,

            bilanPedagogique: bilan,

            statut: "terminee",

            version: 1,

            modeDemonstration:
                sessionActive.modeDemonstration
        };

        let historiqueSauvegarde = false;

        let messageHistorique =
            "Résultats calculés, mais historique non sauvegardé.";

        if (
            typeof sauvegarderSessionQCM === "function"
        ) {
            try {

                const sauvegarde = sauvegarderSessionQCM(
                    sessionEnregistree
                );

                historiqueSauvegarde =
                    sauvegarde === true ||
                    (
                        sauvegarde &&
                        sauvegarde.valide === true
                    ) ||
                    (
                        sauvegarde &&
                        sauvegarde.succes === true
                    );

                if (historiqueSauvegarde) {
                    messageHistorique =
                        "Session enregistrée dans l'historique.";
                } else if (sauvegarde && sauvegarde.erreur) {
                    messageHistorique = sauvegarde.erreur;
                }

            } catch (erreur) {

                messageHistorique =
                    "Erreur lors de l'enregistrement : " +
                    erreur.message;
            }
        }

        sessionActive.terminee = true;

        sessionActive.dateFin = dateFin;

        sessionActive.dureeSecondes = dureeSecondes;

        sessionActive.resultatCorrection = correction;

        sessionActive.bilanPedagogique = bilan;

        return {

            valide: true,

            sessionId: sessionActive.sessionId,

            discipline: sessionActive.discipline,

            nombreQuestions:
                sessionActive.nombreQuestions,

            correction: correction,

            bilanPedagogique: bilan,

            historiqueSauvegarde:
                historiqueSauvegarde,

            messageHistorique:
                messageHistorique,

            modeDemonstration:
                sessionActive.modeDemonstration,

            session: sessionEnregistree
        };
    }


    /* ==========================================
       10. ABANDON D'UNE SESSION
    ========================================== */

    function abandonnerSessionQCM() {

        if (!sessionActive) {
            return {
                valide: false,
                erreur: "Aucune session à abandonner."
            };
        }

        if (sessionActive.terminee) {
            return {
                valide: false,
                erreur:
                    "Une session terminée ne peut pas être abandonnée."
            };
        }

        sessionActive = null;

        return {
            valide: true,
            message: "La session a été abandonnée."
        };
    }


    /* ==========================================
       11. RÉCUPÉRATION DU BILAN
    ========================================== */

    function obtenirBilanSessionQCM() {

        if (!sessionActive || !sessionActive.terminee) {
            return {
                valide: false,
                erreur:
                    "Aucun bilan disponible. " +
                    "La session n'est pas terminée."
            };
        }

        return {
            valide: true,
            correction: sessionActive.resultatCorrection,
            bilanPedagogique: sessionActive.bilanPedagogique
        };
    }


    /* ==========================================
       12. API PUBLIQUE
    ========================================== */

    global.HoSaMSessionQCM = {

        demarrer: demarrerSessionQCM,

        obtenirEtat: obtenirEtatSessionQCM,

        obtenirQuestionCourante:
            obtenirQuestionCouranteQCM,

        obtenirProgression:
            obtenirProgressionQCM,

        enregistrerReponse:
            enregistrerReponseQCM,

        questionSuivante:
            allerQuestionSuivanteQCM,

        questionPrecedente:
            allerQuestionPrecedenteQCM,

        allerAQuestion:
            allerAQuestionQCM,

        terminer: terminerSessionQCM,

        abandonner: abandonnerSessionQCM,

        obtenirBilan: obtenirBilanSessionQCM
    };


})(window);


/* ==========================================
   FIN DU CONTRÔLEUR DE SESSION QCM
========================================== */
