/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   MODULE CENTRAL DE LA BANQUE DE QUESTIONS QCM
===================================================== */

(function () {
    "use strict";

    let banqueQuestions = [];

    /* VALIDATION D'UNE QUESTION */
    function validerQuestionQCM(question) {

        if (!question || typeof question !== "object") {
            throw new Error("Question QCM invalide.");
        }

        if (
            typeof question.enonce !== "string" ||
            !question.enonce.trim()
        ) {
            throw new Error("L'énoncé de la question est obligatoire.");
        }

        if (
            question.reponseCorrecte === undefined ||
            question.reponseCorrecte === null
        ) {
            throw new Error("La réponse correcte est obligatoire.");
        }

        return true;
    }

    /* AJOUTER UNE OU PLUSIEURS QUESTIONS */
    function ajouterQuestionsQCM(questions) {

        const liste = Array.isArray(questions)
            ? questions
            : [questions];

        liste.forEach(validerQuestionQCM);

        liste.forEach(question => {

            const nouvelleQuestion = {
                ...question,

                id: question.id ||
                    "QCM-" + Date.now() + "-" +
                    Math.random().toString(36).slice(2, 8)
            };

            const index = banqueQuestions.findIndex(
                item => item.id === nouvelleQuestion.id
            );

            if (index !== -1) {
                banqueQuestions[index] = nouvelleQuestion;
            } else {
                banqueQuestions.push(nouvelleQuestion);
            }

        });

        return banqueQuestions.length;
    }

    /* OBTENIR TOUTES LES QUESTIONS */
    function obtenirQuestionsQCM() {
        return banqueQuestions.map(question => ({
            ...question
        }));
    }

    /* RECHERCHER UNE QUESTION PAR IDENTIFIANT */
    function obtenirQuestionQCM(id) {

        const question = banqueQuestions.find(
            item => item.id === id
        );

        return question ? { ...question } : null;
    }

    /* FILTRER LES QUESTIONS */
    function filtrerQuestionsQCM(criteres = {}) {

        return banqueQuestions
            .filter(question => {

                const disciplineValide =
                    !criteres.discipline ||
                    question.discipline === criteres.discipline;

                const chapitreValide =
                    !criteres.chapitre ||
                    question.chapitre === criteres.chapitre;

                const difficulteValide =
                    !criteres.difficulte ||
                    question.difficulte === criteres.difficulte;

                return (
                    disciplineValide &&
                    chapitreValide &&
                    difficulteValide
                );

            })
            .map(question => ({ ...question }));
    }

    /* MÉLANGER LES QUESTIONS */
    function melangerQuestionsQCM(questions) {

        const resultat = [...questions];

        for (let i = resultat.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [resultat[i], resultat[j]] =
                [resultat[j], resultat[i]];

        }

        return resultat;
    }

    /* CONSTITUER UNE SÉRIE DE QUESTIONS */
    function constituerSerieQCM(criteres = {}) {

        let questions = filtrerQuestionsQCM(criteres);

        if (criteres.melanger === true) {
            questions = melangerQuestionsQCM(questions);
        }

        if (
            Number.isInteger(criteres.nombre) &&
            criteres.nombre > 0
        ) {
            questions = questions.slice(0, criteres.nombre);
        }

        return questions;
    }

    /* COMPTER LES QUESTIONS */
    function compterQuestionsQCM(criteres = {}) {
        return filtrerQuestionsQCM(criteres).length;
    }

    /* SUPPRIMER UNE QUESTION */
    function supprimerQuestionQCM(id) {

        const longueurInitiale = banqueQuestions.length;

        banqueQuestions = banqueQuestions.filter(
            question => question.id !== id
        );

        return banqueQuestions.length < longueurInitiale;
    }

    /* VIDER LA BANQUE */
    function viderBanqueQCM() {
        banqueQuestions = [];
        return true;
    }

    /* EXPOSER LES FONCTIONS DU MODULE */
    window.HoSaMQMBanque = {

        validerQuestionQCM,
        ajouterQuestionsQCM,
        obtenirQuestionsQCM,
        obtenirQuestionQCM,
        filtrerQuestionsQCM,
        melangerQuestionsQCM,
        constituerSerieQCM,
        compterQuestionsQCM,
        supprimerQuestionQCM,
        viderBanqueQCM

    };

})();
