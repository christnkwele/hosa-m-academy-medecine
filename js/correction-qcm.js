"use strict";

/* =========================================================
   Ho-Sa-M Academy Médecine
   Module de correction et de notation QCM
   Version 1.1
========================================================= */


/* =========================================================
   1. VALIDATION DU FORMAT D'UNE QUESTION
========================================================= */

function validerFormatQuestionQCM(question) {

    if (
        !question ||
        typeof question !== "object" ||
        Array.isArray(question)
    ) {
        return {
            valide: false,
            erreurs: ["La question est absente ou invalide."]
        };
    }

    const erreurs = [];

    /* Identifiant */

    if (
        typeof question.id !== "string" ||
        question.id.trim() === ""
    ) {
        erreurs.push("Identifiant de question manquant ou invalide.");
    }

    /* Énoncé */

    if (
        typeof question.enonce !== "string" ||
        question.enonce.trim() === ""
    ) {
        erreurs.push("Énoncé manquant ou invalide.");
    }

    /* Type */

    if (
        question.type !== "choix_unique" &&
        question.type !== "choix_multiple"
    ) {
        erreurs.push("Type de question non reconnu.");
    }

    /* Propositions */

    if (!Array.isArray(question.propositions)) {

        erreurs.push("Les propositions doivent être un tableau.");

    } else {

        if (question.propositions.length < 2) {

            erreurs.push(
                "Au moins deux propositions sont requises."
            );

        }

        const ids = [];

        question.propositions.forEach(
            (proposition, index) => {

                if (
                    !proposition ||
                    typeof proposition !== "object" ||
                    Array.isArray(proposition)
                ) {

                    erreurs.push(
                        "La proposition " +
                        (index + 1) +
                        " est invalide."
                    );

                    return;
                }

                /* Identifiant de proposition */

                if (
                    typeof proposition.id !== "string" ||
                    proposition.id.trim() === ""
                ) {

                    erreurs.push(
                        "La proposition " +
                        (index + 1) +
                        " possède un identifiant invalide."
                    );

                } else {

                    ids.push(proposition.id);
                }

                /* Texte de proposition */

                if (
                    typeof proposition.texte !== "string" ||
                    proposition.texte.trim() === ""
                ) {

                    erreurs.push(
                        "La proposition " +
                        (index + 1) +
                        " possède un texte manquant."
                    );
                }

                /* Statut de correction */

                if (
                    typeof proposition.correcte !== "boolean"
                ) {

                    erreurs.push(
                        "La propriété correcte de la proposition " +
                        (index + 1) +
                        " doit être un booléen."
                    );
                }
            }
        );

        /* Unicité des identifiants */

        if (new Set(ids).size !== ids.length) {

            erreurs.push(
                "Les identifiants des propositions doivent être uniques."
            );
        }

        /* Nombre de bonnes réponses */

        const bonnesReponses = question.propositions.filter(
            proposition =>
                proposition &&
                proposition.correcte === true
        );

        if (bonnesReponses.length === 0) {

            erreurs.push(
                "La question doit posséder au moins une réponse correcte."
            );
        }

        /* Validation choix unique */

        if (
            question.type === "choix_unique" &&
            bonnesReponses.length !== 1
        ) {

            erreurs.push(
                "Une question à choix unique doit avoir exactement une réponse correcte."
            );
        }

        /* Validation choix multiple */

        if (
            question.type === "choix_multiple" &&
            bonnesReponses.length < 2
        ) {

            erreurs.push(
                "Une question à choix multiple doit avoir au moins deux réponses correctes."
            );
        }
    }

    /* Validation de la notation */

    if (question.notation !== undefined) {

        if (
            !question.notation ||
            typeof question.notation !== "object" ||
            Array.isArray(question.notation)
        ) {

            erreurs.push(
                "La notation de la question est invalide."
            );

        } else if (
            question.notation.points !== undefined &&
            (
                typeof question.notation.points !== "number" ||
                !Number.isFinite(question.notation.points) ||
                question.notation.points <= 0
            )
        ) {

            erreurs.push(
                "Les points attribués doivent être un nombre positif."
            );
        }
    }

    return {
        valide: erreurs.length === 0,
        erreurs: erreurs
    };
}


/* =========================================================
   2. NORMALISATION DES RÉPONSES ÉTUDIANTES
========================================================= */

function normaliserReponsesQCM(reponses) {

    if (!Array.isArray(reponses)) {
        return [];
    }

    return [
        ...new Set(
            reponses
                .filter(
                    reponse =>
                        reponse !== null &&
                        reponse !== undefined
                )
                .map(String)
        )
    ];
}


/* =========================================================
   3. EXTRACTION DES BONNES RÉPONSES
========================================================= */

function obtenirBonnesReponsesQCM(question) {

    if (
        !question ||
        !Array.isArray(question.propositions)
    ) {
        return [];
    }

    return question.propositions
        .filter(
            proposition =>
                proposition &&
                proposition.correcte === true
        )
        .map(proposition => proposition.id);
}


/* =========================================================
   4. EXTRACTION DE TOUTES LES PROPOSITIONS
========================================================= */

function obtenirIdsPropositionsQCM(question) {

    if (
        !question ||
        !Array.isArray(question.propositions)
    ) {
        return [];
    }

    return question.propositions
        .filter(
            proposition =>
                proposition &&
                typeof proposition.id === "string"
        )
        .map(proposition => proposition.id);
}


/* =========================================================
   5. VALIDATION DES RÉPONSES ÉTUDIANTES
========================================================= */

function validerReponsesEtudiantQCM(
    question,
    reponsesEtudiant
) {

    const reponses = normaliserReponsesQCM(
        reponsesEtudiant
    );

    const idsAutorises = obtenirIdsPropositionsQCM(
        question
    );

    const reponsesInconnues = reponses.filter(
        id => !idsAutorises.includes(id)
    );

    if (reponsesInconnues.length > 0) {

        return {
            valide: false,
            reponses: reponses,
            erreurs: [
                "Une ou plusieurs réponses sélectionnées " +
                "ne correspondent pas aux propositions de la question."
            ],
            reponsesInconnues: reponsesInconnues
        };
    }

    if (
        question.type === "choix_unique" &&
        reponses.length > 1
    ) {

        return {
            valide: false,
            reponses: reponses,
            erreurs: [
                "Une question à choix unique ne peut recevoir qu'une seule réponse."
            ]
        };
    }

    return {
        valide: true,
        reponses: reponses,
        erreurs: []
    };
}


/* =========================================================
   6. CORRECTION D'UNE QUESTION À CHOIX UNIQUE
========================================================= */

function corrigerChoixUniqueQCM(
    question,
    reponsesEtudiant
) {

    const validationQuestion =
        validerFormatQuestionQCM(question);

    if (!validationQuestion.valide) {

        return {
            valide: false,
            questionId: question?.id ?? null,
            erreurs: validationQuestion.erreurs
        };
    }

    if (question.type !== "choix_unique") {

        return {
            valide: false,
            questionId: question.id,
            erreurs: [
                "Cette fonction est réservée aux questions à choix unique."
            ]
        };
    }

    const validationReponses =
        validerReponsesEtudiantQCM(
            question,
            reponsesEtudiant
        );

    if (!validationReponses.valide) {

        return {
            valide: false,
            questionId: question.id,
            erreurs: validationReponses.erreurs
        };
    }

    const bonnesReponses =
        obtenirBonnesReponsesQCM(question);

    const reponses =
        validationReponses.reponses;

    const reponseEtudiant =
        reponses.length === 1
            ? reponses[0]
            : null;

    const correcte =
        reponseEtudiant !== null &&
        reponseEtudiant === bonnesReponses[0];

    const pointsMaximum =
        question.notation?.points ?? 1;

    const pointsObtenus =
        correcte ? pointsMaximum : 0;

    let verdict;

    if (reponses.length === 0) {

        verdict = "non_repondu";

    } else if (correcte) {

        verdict = "correct";

    } else {

        verdict = "incorrect";
    }

    return {

        valide: true,

        questionId: question.id,

        type: question.type,

        reponsesEtudiant: reponses,

        bonnesReponses: bonnesReponses,

        correcte: correcte,

        pointsObtenus: pointsObtenus,

        pointsMaximum: pointsMaximum,

        pourcentage:
            pointsMaximum > 0
                ? (pointsObtenus / pointsMaximum) * 100
                : 0,

        verdict: verdict
    };
}


/* =========================================================
   7. CORRECTION D'UNE QUESTION À CHOIX MULTIPLE
========================================================= */

function corrigerChoixMultipleQCM(
    question,
    reponsesEtudiant
) {

    const validationQuestion =
        validerFormatQuestionQCM(question);

    if (!validationQuestion.valide) {

        return {
            valide: false,
            questionId: question?.id ?? null,
            erreurs: validationQuestion.erreurs
        };
    }

    if (question.type !== "choix_multiple") {

        return {
            valide: false,
            questionId: question.id,
            erreurs: [
                "Cette fonction est réservée aux questions à choix multiple."
            ]
        };
    }

    const validationReponses =
        validerReponsesEtudiantQCM(
            question,
            reponsesEtudiant
        );

    if (!validationReponses.valide) {

        return {
            valide: false,
            questionId: question.id,
            erreurs: validationReponses.erreurs
        };
    }

    const bonnesReponses =
        obtenirBonnesReponsesQCM(question);

    const reponses =
        validationReponses.reponses;

    /* Bonnes réponses sélectionnées */

    const bonnesSelectionnees =
        reponses.filter(
            id => bonnesReponses.includes(id)
        );

    /* Mauvaises réponses sélectionnées */

    const mauvaisesSelectionnees =
        reponses.filter(
            id => !bonnesReponses.includes(id)
        );

    const nombreBonnes =
        bonnesReponses.length;

    const nombreBonnesSelectionnees =
        bonnesSelectionnees.length;

    const nombreMauvaisesSelectionnees =
        mauvaisesSelectionnees.length;


    /*
       FORMULE DE NOTATION

       Score unitaire =
       (Bonnes réponses sélectionnées
       - Mauvaises réponses sélectionnées)
       / Nombre total de bonnes réponses.

       Le score est limité entre 0 et 1.

       Le score ne peut donc jamais être négatif
       ni dépasser le maximum autorisé.
    */

    let scoreUnitaire = (
        nombreBonnesSelectionnees -
        nombreMauvaisesSelectionnees
    ) / nombreBonnes;

    scoreUnitaire = Math.max(
        0,
        Math.min(1, scoreUnitaire)
    );


    /* Points */

    const pointsMaximum =
        question.notation?.points ?? 1;

    const pointsObtenus =
        scoreUnitaire * pointsMaximum;


    /* Verdict */

    let verdict;

    if (reponses.length === 0) {

        verdict = "non_repondu";

    } else if (scoreUnitaire === 1) {

        verdict = "correct";

    } else if (scoreUnitaire > 0) {

        verdict = "partiellement_correct";

    } else {

        verdict = "incorrect";
    }


    return {

        valide: true,

        questionId: question.id,

        type: question.type,

        reponsesEtudiant: reponses,

        bonnesReponses: bonnesReponses,

        bonnesSelectionnees: bonnesSelectionnees,

        mauvaisesSelectionnees: mauvaisesSelectionnees,

        nombreBonnes: nombreBonnes,

        nombreBonnesSelectionnees:
            nombreBonnesSelectionnees,

        nombreMauvaisesSelectionnees:
            nombreMauvaisesSelectionnees,

        scoreUnitaire: scoreUnitaire,

        pointsObtenus: pointsObtenus,

        pointsMaximum: pointsMaximum,

        pourcentage: scoreUnitaire * 100,

        verdict: verdict
    };
}


/* =========================================================
   8. CORRECTION GÉNÉRALE D'UNE QUESTION
========================================================= */

function corrigerQuestionQCM(
    question,
    reponsesEtudiant
) {

    if (!question) {

        return {
            valide: false,
            erreurs: ["Question introuvable."]
        };
    }

    switch (question.type) {

        case "choix_unique":

            return corrigerChoixUniqueQCM(
                question,
                reponsesEtudiant
            );

        case "choix_multiple":

            return corrigerChoixMultipleQCM(
                question,
                reponsesEtudiant
            );

        default:

            return {
                valide: false,
                questionId: question.id ?? null,
                erreurs: [
                    "Type de question non pris en charge."
                ]
            };
    }
}


/* =========================================================
   9. CORRECTION D'UNE SÉRIE DE QUESTIONS
========================================================= */

function corrigerSerieQCM(
    questions,
    reponsesSession
) {

    if (!Array.isArray(questions)) {

        return {
            valide: false,
            erreurs: [
                "La liste des questions est invalide."
            ]
        };
    }

    const resultats = [];

    let scoreTotal = 0;

    let scoreMaximum = 0;

    let correctes = 0;

    let partiellementCorrectes = 0;

    let incorrectes = 0;

    let nonRepondues = 0;

    let questionsInvalides = 0;


    questions.forEach(question => {

        const reponses =
            reponsesSession?.[question?.id] ?? [];

        const resultat =
            corrigerQuestionQCM(
                question,
                reponses
            );

        resultats.push(resultat);

        /* Les questions invalides sont exclues du score */

        if (!resultat.valide) {

            questionsInvalides++;

            return;
        }

        scoreTotal += resultat.pointsObtenus;

        scoreMaximum += resultat.pointsMaximum;


        /* Comptage des verdicts */

        switch (resultat.verdict) {

            case "correct":

                correctes++;

                break;

            case "partiellement_correct":

                partiellementCorrectes++;

                break;

            case "incorrect":

                incorrectes++;

                break;

            case "non_repondu":

                nonRepondues++;

                break;
        }
    });


    /* Calcul global */

    const pourcentage =
        scoreMaximum > 0
            ? (scoreTotal / scoreMaximum) * 100
            : 0;

    const noteSur20 =
        scoreMaximum > 0
            ? (scoreTotal / scoreMaximum) * 20
            : 0;


    return {

        valide: questionsInvalides === 0,

        nombreQuestions: questions.length,

        nombreQuestionsValides:
            questions.length - questionsInvalides,

        questionsInvalides:
            questionsInvalides,

        scoreObtenu: scoreTotal,

        scoreMaximum: scoreMaximum,

        pourcentage: pourcentage,

        noteSur20: noteSur20,

        correctes: correctes,

        partiellementCorrectes:
            partiellementCorrectes,

        incorrectes: incorrectes,

        nonRepondues: nonRepondues,

        resultatsQuestions: resultats
    };
}


/* =========================================================
   10. APPRECIATION PÉDAGOGIQUE
========================================================= */

function obtenirAppreciationQCM(pourcentage) {

    if (
        typeof pourcentage !== "number" ||
        !Number.isFinite(pourcentage)
    ) {

        return "Résultat non disponible";
    }

    if (pourcentage < 0) {

        return "Résultat invalide";
    }

    if (pourcentage < 40) {

        return "Maîtrise insuffisante";
    }

    if (pourcentage < 60) {

        return "Maîtrise fragile";
    }

    if (pourcentage < 75) {

        return "Maîtrise satisfaisante";
    }

    if (pourcentage < 90) {

        return "Bon niveau";
    }

    if (pourcentage <= 100) {

        return "Excellent niveau";
    }

    return "Résultat supérieur au maximum prévu";
}


/* =========================================================
   11. FORMATAGE DES SCORES
========================================================= */

function formaterScoreQCM(
    score,
    decimales = 2
) {

    if (
        typeof score !== "number" ||
        !Number.isFinite(score)
    ) {

        return null;
    }

    if (
        !Number.isInteger(decimales) ||
        decimales < 0 ||
        decimales > 10
    ) {

        decimales = 2;
    }

    return Number(
        score.toFixed(decimales)
    );
}


/* =========================================================
   12. CONSTRUCTION DU RÉSUMÉ DES RÉSULTATS
========================================================= */

function construireResumeQCM(resultat) {

    if (
        !resultat ||
        typeof resultat !== "object" ||
        !resultat.valide
    ) {

        return {
            valide: false,
            message: "Impossible de construire le résumé."
        };
    }

    return {

        nombreQuestions:
            resultat.nombreQuestions,

        nombreQuestionsValides:
            resultat.nombreQuestionsValides,

        questionsInvalides:
            resultat.questionsInvalides,

        scoreObtenu:
            formaterScoreQCM(resultat.scoreObtenu),

        scoreMaximum:
            formaterScoreQCM(resultat.scoreMaximum),

        pourcentage:
            formaterScoreQCM(resultat.pourcentage),

        noteSur20:
            formaterScoreQCM(resultat.noteSur20),

        correctes:
            resultat.correctes,

        partiellementCorrectes:
            resultat.partiellementCorrectes,

        incorrectes:
            resultat.incorrectes,

        nonRepondues:
            resultat.nonRepondues,

        appreciation:
            obtenirAppreciationQCM(resultat.pourcentage)
    };
}


/* =========================================================
   FIN DU MODULE DE CORRECTION QCM
   Ho-Sa-M Academy Médecine
========================================================= */
