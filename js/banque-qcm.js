/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   BANQUE CENTRALE DES QUESTIONS QCM
   Compatibilité avec l'ancien format pédagogique
===================================================== */

(function () {
    "use strict";

    let banqueQuestions = [];

    /* COPIE SÉCURISÉE DES DONNÉES */
    function copierDonnees(donnees) {
        if (typeof structuredClone === "function") {
            return structuredClone(donnees);
        }

        return JSON.parse(JSON.stringify(donnees));
    }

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

        const possedePropositions =
            Array.isArray(question.propositions) &&
            question.propositions.length >= 2;

        if (possedePropositions) {

            const nombreCorrectes =
                question.propositions.filter(
                    proposition => proposition.correcte === true
                ).length;

            const propositionsValides =
                question.propositions.every(
                    proposition =>
                        proposition &&
                        typeof proposition.texte === "string" &&
                        typeof proposition.correcte === "boolean"
                );

            if (!propositionsValides || nombreCorrectes === 0) {
                throw new Error(
                    "Les propositions ou leurs réponses correctes sont invalides."
                );
            }

            return true;
        }

        if (
            question.reponseCorrecte === undefined ||
            question.reponseCorrecte === null
        ) {
            throw new Error(
                "La question doit contenir des propositions corrigées ou une réponse correcte."
            );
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

            const nouvelleQuestion = copierDonnees(question);

            nouvelleQuestion.id =
                question.id ||
                "QCM-" + Date.now() + "-" +
                Math.random().toString(36).slice(2, 8);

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
        return copierDonnees(banqueQuestions);
    }

    /* RECHERCHER UNE QUESTION PAR IDENTIFIANT */
    function obtenirQuestionQCM(id) {

        const question = banqueQuestions.find(
            item => item.id === id
        );

        return question ? copierDonnees(question) : null;
    }

    /* LIRE UNE DONNÉE DE CLASSIFICATION */
    function obtenirClassification(question, propriete) {

        return (
            question.classification?.[propriete] ??
            question[propriete] ??
            null
        );
    }

    /* FILTRER LES QUESTIONS */
    function filtrerQuestionsQCM(criteres = {}) {

        return banqueQuestions.filter(question => {

            const disciplineValide =
                !criteres.discipline ||
                obtenirClassification(question, "discipline") ===
                criteres.discipline;

            const matiereValide =
                !criteres.matiere ||
                obtenirClassification(question, "matiere") ===
                criteres.matiere;

            const partieValide =
                !criteres.partie ||
                obtenirClassification(question, "partie") ===
                criteres.partie;

            const chapitreValide =
                !criteres.chapitre ||
                obtenirClassification(question, "chapitre") ===
                criteres.chapitre;

            const sousChapitreValide =
                !criteres.sousChapitre ||
                obtenirClassification(question, "sousChapitre") ===
                criteres.sousChapitre;

            const notionValide =
                !criteres.notion ||
                obtenirClassification(question, "notion") ===
                criteres.notion;

            const difficulteValide =
                !criteres.difficulte ||
                question.difficulte === criteres.difficulte;

            return (
                disciplineValide &&
                matiereValide &&
                partieValide &&
                chapitreValide &&
                sousChapitreValide &&
                notionValide &&
                difficulteValide
            );

        }).map(copierDonnees);
    }

    /* MÉLANGER LES QUESTIONS */
    function melangerQuestionsQCM(questions) {

        const resultat = copierDonnees(questions);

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

    /* EXPOSER LES FONCTIONS */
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
