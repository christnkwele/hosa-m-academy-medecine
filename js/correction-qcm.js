"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Module de correction QCM
   Version 1.0
========================================== */


/* ==========================================
   1. VALIDATION D'UNE QUESTION
========================================== */

function validerFormatQuestionQCM(question) {

    if (!question || typeof question !== "object") {
        return {
            valide: false,
            erreurs: ["La question est absente ou invalide."]
        };
    }

    const erreurs = [];

    if (!question.id) {
        erreurs.push("Identifiant de question manquant.");
    }

    if (!question.enonce) {
        erreurs.push("Énoncé manquant.");
    }

    if (!Array.isArray(question.propositions)) {
        erreurs.push("Les propositions doivent être un tableau.");
    }

    if (
        !Array.isArray(question.propositions) ||
        question.propositions.length < 2
    ) {
        erreurs.push("Au moins deux propositions sont requises.");
    }

    if (
        question.type !== "choix_unique" &&
        question.type !== "choix_multiple"
    ) {
        erreurs.push("Type de question non reconnu.");
    }

    if (Array.isArray(question.propositions)) {

        const ids = question.propositions.map(
            proposition => proposition.id
        );

        if (ids.some(id => !id)) {
            erreurs.push(
                "Chaque proposition doit posséder un identifiant."
            );
        }

        if (new Set(ids).size !== ids.length) {
            erreurs.push(
                "Les identifiants des propositions doivent être uniques."
            );
        }

        const bonnesReponses = question.propositions.filter(
            proposition => proposition.correcte === true
        );

        if (bonnesReponses.length === 0) {
            erreurs.push(
                "La question doit posséder au moins une réponse correcte."
            );
        }

        if (
            question.type === "choix_unique" &&
            bonnesReponses.length !== 1
        ) {
            erreurs.push(
                "Une question à choix unique doit avoir exactement une réponse correcte."
            );
        }

        if (
            question.type === "choix_multiple" &&
            bonnesReponses.length < 2
        ) {
            erreurs.push(
                "Une question à choix multiple doit avoir au moins deux réponses correctes."
            );
        }
    }

    return {
        valide: erreurs.length === 0,
        erreurs: erreurs
    };
}


/* ==========================================
   2. NORMALISATION DES RÉPONSES
========================================== */

function normaliserReponsesQCM(reponses) {

    if (!Array.isArray(reponses)) {
        return [];
    }

    return [...new Set(
        reponses.map(String)
    )];
}


/* ==========================================
   3. EXTRACTION DES BONNES RÉPONSES
========================================== */

function obtenirBonnesReponsesQCM(question) {

    if (
        !question ||
        !Array.isArray(question.propositions)
    ) {
        return [];
    }

    return question.propositions
        .filter(proposition => proposition.correcte === true)
        .map(proposition => proposition.id);
}


/* ==========================================
   4. CORRECTION CHOIX UNIQUE
========================================== */

function corrigerChoixUniqueQCM(question, reponsesEtudiant) {

    const validation = validerFormatQuestionQCM(question);

"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Module de correction QCM
   Version 1.0
========================================== */


/* ==========================================
   1. VALIDATION D'UNE QUESTION
========================================== */

function validerFormatQuestionQCM(question) {

    if (!question || typeof question !== "object") {
        return {
            valide: false,
            erreurs: ["La question est absente ou invalide."]
        };
    }

    const erreurs = [];

    if (!question.id) {
        erreurs.push("Identifiant de question manquant.");
    }

    if (!question.enonce) {
        erreurs.push("Énoncé manquant.");
    }

    if (!Array.isArray(question.propositions)) {
        erreurs.push("Les propositions doivent être un tableau.");
    }

    if (
        !Array.isArray(question.propositions) ||
        question.propositions.length < 2
    ) {
        erreurs.push("Au moins deux propositions sont requises.");
    }

    if (
        question.type !== "choix_unique" &&
        question.type !== "choix_multiple"
    ) {
        erreurs.push("Type de question non reconnu.");
    }

    if (Array.isArray(question.propositions)) {

        const ids = question.propositions.map(
            proposition => proposition.id
        );

        if (ids.some(id => !id)) {
            erreurs.push(
                "Chaque proposition doit posséder un identifiant."
            );
        }

        if (new Set(ids).size !== ids.length) {
            erreurs.push(
                "Les identifiants des propositions doivent être uniques."
            );
        }

        const bonnesReponses = question.propositions.filter(
            proposition => proposition.correcte === true
        );

        if (bonnesReponses.length === 0) {
            erreurs.push(
                "La question doit posséder au moins une réponse correcte."
            );
        }

        if (
            question.type === "choix_unique" &&
            bonnesReponses.length !== 1
        ) {
            erreurs.push(
                "Une question à choix unique doit avoir exactement une réponse correcte."
            );
        }

        if (
            question.type === "choix_multiple" &&
            bonnesReponses.length < 2
        ) {
            erreurs.push(
                "Une question à choix multiple doit avoir au moins deux réponses correctes."
            );
        }
    }

    return {
        valide: erreurs.length === 0,
        erreurs: erreurs
    };
}


/* ==========================================
   2. NORMALISATION DES RÉPONSES
========================================== */

function normaliserReponsesQCM(reponses) {

    if (!Array.isArray(reponses)) {
        return [];
    }

    return [...new Set(
        reponses.map(String)
    )];
}


/* ==========================================
   3. EXTRACTION DES BONNES RÉPONSES
========================================== */

function obtenirBonnesReponsesQCM(question) {

    if (
        !question ||
        !Array.isArray(question.propositions)
    ) {
        return [];
    }

    return question.propositions
        .filter(proposition => proposition.correcte === true)
        .map(proposition => proposition.id);
}


/* ==========================================
   4. CORRECTION CHOIX UNIQUE
========================================== */

function corrigerChoixUniqueQCM(question, reponsesEtudiant) {

    const validation = validerFormatQuestionQCM(question);

    if (!validation.valide) {
        return {
            valide: false,
            erreurs: validation.erreurs
        };
    }

    const bonnesReponses = obtenirBonnesReponsesQCM(question);

    const reponses = normaliserReponsesQCM(
        reponsesEtudiant
    );

    const reponseEtudiant = reponses[0] || null;

    const correcte =
        reponseEtudiant === bonnesReponses[0];

    const pointsMaximum = question.notation?.points ?? 1;

    const pointsObtenus = correcte
        ? pointsMaximum
        : 0;

    let verdict;

    if (!reponseEtudiant) {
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
        pourcentage: pointsMaximum > 0
            ? (pointsObtenus / pointsMaximum) * 100
            : 0,
        verdict: verdict
    };
}


/* ==========================================
   5. CORRECTION CHOIX MULTIPLE
========================================== */

function corrigerChoixMultipleQCM(question, reponsesEtudiant) {

    const validation = validerFormatQuestionQCM(question);

    if (!validation.valide) {
        return {
            valide: false,
            erreurs: validation.erreurs
        };
    }

    const bonnesReponses = obtenirBonnesReponsesQCM(question);

    const reponses = normaliserReponsesQCM(
        reponsesEtudiant
    );

    const bonnesSelectionnees = reponses.filter(
        id => bonnesReponses.includes(id)
    );

    const mauvaisesSelectionnees = reponses.filter(
        id => !bonnesReponses.includes(id)
    );

    const nombreBonnes = bonnesReponses.length;

    const nombreBonnesSelectionnees =
        bonnesSelectionnees.length;

    const nombreMauvaisesSelectionnees =
        mauvaisesSelectionnees.length;

    /*
       Formule :
       Score = (bonnes sélectionnées - mauvaises sélectionnées)
              / nombre total de bonnes réponses

       Le score est limité entre 0 et 1.
    */

    let scoreUnitaire = (
        nombreBonnesSelectionnees -
        nombreMauvaisesSelectionnees
    ) / nombreBonnes;

    scoreUnitaire = Math.max(
        0,
        Math.min(1, scoreUnitaire)
    );

    const pointsMaximum = question.notation?.points ?? 1;

    const pointsObtenus =
        scoreUnitaire * pointsMaximum;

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


/* ==========================================
   6. CORRECTION GÉNÉRALE
========================================== */

function corrigerQuestionQCM(question, reponsesEtudiant) {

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
                erreurs: [
                    "Type de question non pris en charge."
                ]
            };
    }
}


/* ==========================================
   7. CORRECTION D'UNE SÉRIE
========================================== */

function corrigerSerieQCM(questions, reponsesSession) {

    if (!Array.isArray(questions)) {
        return {
            valide: false,
            erreurs: ["La liste des questions est invalide."]
        };
    }

    const resultats = [];

    let scoreTotal = 0;
    let scoreMaximum = 0;

    let correctes = 0;
    let partiellementCorrectes = 0;
    let incorrectes = 0;
    let nonRepondues = 0;

    questions.forEach(question => {

        const reponses = reponsesSession?.[question.id] || [];

        const resultat = corrigerQuestionQCM(
            question,
            reponses
        );

        resultats.push(resultat);

        if (!resultat.valide) {
            return;
        }

        scoreTotal += resultat.pointsObtenus;
        scoreMaximum += resultat.pointsMaximum;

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

    const pourcentage = scoreMaximum > 0
        ? (scoreTotal / scoreMaximum) * 100
        : 0;

    const noteSur20 = scoreMaximum > 0
        ? (scoreTotal / scoreMaximum) * 20
        : 0;

    return {
        valide: true,

        nombreQuestions: questions.length,

        scoreObtenu: scoreTotal,
        scoreMaximum: scoreMaximum,

        pourcentage: pourcentage,
        noteSur20: noteSur20,

        correctes: correctes,
        partiellementCorrectes: partiellementCorrectes,
        incorrectes: incorrectes,
        nonRepondues: nonRepondues,

        resultatsQuestions: resultats
    };
}


/* ==========================================
   8. APPRECIATION
========================================== */

function obtenirAppreciationQCM(pourcentage) {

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

    return "Excellent niveau";
}


/* ==========================================
   9. FORMATAGE DES SCORES
========================================== */

function formaterScoreQCM(score, decimales = 2) {

    return Number(score.toFixed(decimales));
}


/* ==========================================
   FIN DU MODULE
========================================== */￼Enter    if (!validation.valide) {
        return {
            valide: false,
            erreurs: validation.erreurs
        };
    }

    const bonnesReponses = obtenirBonnesReponsesQCM(question);

    const reponses = normaliserReponsesQCM(
        reponsesEtudiant
    );

    const reponseEtudiant = reponses[0] || null;

    const correcte =
        reponseEtudiant === bonnesReponses[0];

    const pointsMaximum = question.notation?.points ?? 1;

    const pointsObtenus = correcte
        ? pointsMaximum
        : 0;

    let verdict;

    if (!reponseEtudiant) {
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
        pourcentage: pointsMaximum > 0
            ? (pointsObtenus / pointsMaximum) * 100
            : 0,
        verdict: verdict
    };
}


/* ==========================================
   5. CORRECTION CHOIX MULTIPLE
========================================== */

function corrigerChoixMultipleQCM(question, reponsesEtudiant) {

    const validation = validerFormatQuestionQCM(question);

    if (!validation.valide) {
        return {
            valide: false,
            erreurs: validation.erreurs
        };
    }

    const bonnesReponses = obtenirBonnesReponsesQCM(question);

    const reponses = normaliserReponsesQCM(
        reponsesEtudiant
    );

    const bonnesSelectionnees = reponses.filter(
        id => bonnesReponses.includes(id)
    );

    const mauvaisesSelectionnees = reponses.filter(
        id => !bonnesReponses.includes(id)
    );

    const nombreBonnes = bonnesReponses.length;

    const nombreBonnesSelectionnees =
        bonnesSelectionnees.length;

    const nombreMauvaisesSelectionnees =
        mauvaisesSelectionnees.length;

    /*
       Formule :
       Score = (bonnes sélectionnées - mauvaises sélectionnées)
              / nombre total de bonnes réponses

       Le score est limité entre 0 et 1.
    */

    let scoreUnitaire = (
        nombreBonnesSelectionnees -
        nombreMauvaisesSelectionnees
    ) / nombreBonnes;

    scoreUnitaire = Math.max(
        0,
        Math.min(1, scoreUnitaire)
    );

nst pointsMaximum = question.notation?.points ?? 1;

    const pointsObtenus =
        scoreUnitaire * pointsMaximum;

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


/* ==========================================
   6. CORRECTION GÉNÉRALE
========================================== */

function corrigerQuestionQCM(question, reponsesEtudiant) {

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
                erreurs: [
                    "Type de question non pris en charge."
                ]
            };
    }
}


/* ==========================================
   7. CORRECTION D'UNE SÉRIE
========================================== */

function corrigerSerieQCM(questions, reponsesSession) {

    if (!Array.isArray(questions)) {
        return {
            valide: false,
            erreurs: ["La liste des questions est invalide."]
        };
    }

    const resultats = [];

    let scoreTotal = 0;
    let scoreMaximum = 0;

    let correctes = 0;
    let partiellementCorrectes = 0;
    let incorrectes = 0;
    let nonRepondues = 0;
