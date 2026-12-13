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

    if (!question || typeof question !== "object" || Array.isArray(question)) {
        throw new Error("Question QCM invalide.");
    }

    if (
        typeof question.enonce !== "string" ||
        !question.enonce.trim()
    ) {
        throw new Error("L'énoncé de la question est obligatoire.");
    }

    if (Array.isArray(question.propositions)) {

        if (question.propositions.length < 2) {
            throw new Error(
                "Une question QCM doit contenir au moins deux propositions."
            );
        }

        const identifiants = new Set();

        question.propositions.forEach(proposition => {

            if (
                !proposition ||
                typeof proposition !== "object" ||
                Array.isArray(proposition)
            ) {
                throw new Error("Une proposition QCM est invalide.");
            }

            if (
                (typeof proposition.id !== "string" &&
                 typeof proposition.id !== "number") ||
                String(proposition.id).trim() === ""
            ) {
                throw new Error(
                    "Chaque proposition doit posséder un identifiant valide."
                );
            }

            const identifiant = String(proposition.id)
                .trim()
                .toUpperCase();

            if (identifiants.has(identifiant)) {
                throw new Error(
                    "Les identifiants des propositions doivent être uniques."
                );
            }

            identifiants.add(identifiant);

            if (
                typeof proposition.texte !== "string" ||
                !proposition.texte.trim()
            ) {
                throw new Error(
                    "Chaque proposition doit contenir un texte valide."
                );
            }

            if (typeof proposition.correcte !== "boolean") {
                throw new Error(
                    "Chaque proposition doit préciser si elle est correcte."
                );
            }

        });

        const nombreCorrectes = question.propositions.filter(
            proposition => proposition.correcte === true
        ).length;

        if (nombreCorrectes === 0) {
            throw new Error(
                "La question doit contenir au moins une bonne réponse."
            );
        }

        return true;
    }

    const reponseCorrecte = question.reponseCorrecte;

    const reponseValide =
        (typeof reponseCorrecte === "string" &&
         reponseCorrecte.trim() !== "") ||
        (Array.isArray(reponseCorrecte) &&
         reponseCorrecte.length > 0 &&
         reponseCorrecte.every(
             reponse =>
                 (typeof reponse === "string" ||
                  typeof reponse === "number") &&
                 String(reponse).trim() !== ""
         ));

    if (!reponseValide) {
        throw new Error(
            "La question doit contenir des propositions corrigées ou une réponse correcte valide."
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
    question.id !== undefined &&
    question.id !== null &&
    String(question.id).trim() !== ""
        ? question.id
        : "QCM-" + Date.now() + "-" +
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
