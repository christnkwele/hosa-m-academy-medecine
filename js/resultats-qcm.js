"use strict";

/* ==========================================
   Ho-Sa-M Academy Médecine
   Module des résultats QCM
   Version 1.0
========================================== */


/* ==========================================
   1. VALIDATION DES DONNÉES
========================================== */

function validerResultatsQCM(resultats) {

    if (
        !resultats ||
        typeof resultats !== "object" ||
        !Array.isArray(resultats.resultatsQuestions)
    ) {
        return {
            valide: false,
            erreurs: [
                "Les résultats fournis sont invalides."
            ]
        };
    }

    return {
        valide: true,
        erreurs: []
    };
}


/* ==========================================
   2. CALCUL DU POURCENTAGE
========================================== */

function calculerPourcentageQCM(score, maximum) {

    if (
        typeof score !== "number" ||
        typeof maximum !== "number" ||
        maximum <= 0
    ) {
        return 0;
    }

    return formaterScoreQCM(
        (score / maximum) * 100
    );
}


/* ==========================================
   3. CALCUL DE LA NOTE SUR 20
========================================== */

function calculerNoteSur20QCM(score, maximum) {

    if (
        typeof score !== "number" ||
        typeof maximum !== "number" ||
        maximum <= 0
    ) {
        return 0;
    }

    return formaterScoreQCM(
        (score / maximum) * 20
    );
}


/* ==========================================
   4. ANALYSE DES RÉSULTATS GÉNÉRAUX
========================================== */

function analyserResultatsGenerauxQCM(resultats) {

    const validation = validerResultatsQCM(resultats);

    if (!validation.valide) {
        return validation;
    }

    const questions = resultats.resultatsQuestions;

    const scoreObtenu = questions.reduce(
        (total, resultat) =>
            total + (
                resultat.valide
                    ? resultat.pointsObtenus
                    : 0
            ),
        0
    );

    const scoreMaximum = questions.reduce(
        (total, resultat) =>
            total + (
                resultat.valide
                    ? resultat.pointsMaximum
                    : 0
            ),
        0
    );

    const statistiques = {
        nombreQuestions: questions.length,
        correctes: 0,
        partiellementCorrectes: 0,
        incorrectes: 0,
        nonRepondues: 0,
        invalides: 0
    };

    questions.forEach(resultat => {

        if (!resultat.valide) {
            statistiques.invalides++;
            return;
        }

        switch (resultat.verdict) {

            case "correct":
                statistiques.correctes++;
                break;

            case "partiellement_correct":
                statistiques.partiellementCorrectes++;
                break;

            case "incorrect":
                statistiques.incorrectes++;
                break;

            case "non_repondu":
                statistiques.nonRepondues++;
                break;
        }
    });

    const pourcentage = calculerPourcentageQCM(
        scoreObtenu,
        scoreMaximum
    );

    const noteSur20 = calculerNoteSur20QCM(
        scoreObtenu,
        scoreMaximum
    );

    return {
        valide: true,

        scoreObtenu: formaterScoreQCM(scoreObtenu),
        scoreMaximum: formaterScoreQCM(scoreMaximum),

        pourcentage: pourcentage,
        noteSur20: noteSur20,

        appreciation: obtenirAppreciationQCM(
            pourcentage
        ),

        statistiques: statistiques
    };
}


/* ==========================================
   5. ANALYSE PAR DISCIPLINE,
      MATIÈRE, CHAPITRE ET NOTION
========================================== */

function analyserPerformancesParNiveauQCM(
    resultats,
    questions,
    niveau
) {

    const niveauxAutorises = [
        "discipline",
        "matiere",
        "partie",
        "chapitre",
        "sousChapitre",
        "notion"
    ];

    if (!niveauxAutorises.includes(niveau)) {
        return [];
    }

    if (
        !Array.isArray(questions) ||
        !Array.isArray(resultats)
    ) {
        return [];
    }

    const groupes = {};

    resultats.forEach(resultat => {

        if (!resultat.valide) {
            return;
        }

        const question = questions.find(
            element => element.id === resultat.questionId
        );

        if (
            !question ||
            !question.classification
        ) {
            return;
        }

        const nom = question.classification[niveau];

        if (!nom) {
            return;
        }

        if (!groupes[nom]) {

            groupes[nom] = {
                nom: nom,
                nombreQuestions: 0,
                scoreObtenu: 0,
                scoreMaximum: 0
            };
        }

        groupes[nom].nombreQuestions++;

        groupes[nom].scoreObtenu +=
            resultat.pointsObtenus;

        groupes[nom].scoreMaximum +=
            resultat.pointsMaximum;
    });

    return Object.values(groupes).map(groupe => {

        const pourcentage = calculerPourcentageQCM(
            groupe.scoreObtenu,
            groupe.scoreMaximum
        );

        return {
            nom: groupe.nom,
            nombreQuestions: groupe.nombreQuestions,

            scoreObtenu: formaterScoreQCM(
                groupe.scoreObtenu
            ),

            scoreMaximum: formaterScoreQCM(
                groupe.scoreMaximum
            ),

            pourcentage: pourcentage,

            appreciation: obtenirAppreciationQCM(
                pourcentage
            )
        };
    });
}


/* ==========================================
   6. IDENTIFICATION DES FORCES
========================================== */

function identifierForcesQCM(analyses) {

    if (!Array.isArray(analyses)) {
        return [];
    }

    return analyses
        .filter(element => element.pourcentage >= 75)
        .sort(
            (a, b) => b.pourcentage - a.pourcentage
        );
}


/* ==========================================
   7. IDENTIFICATION DES LACUNES
========================================== */

function identifierLacunesQCM(analyses) {

    if (!Array.isArray(analyses)) {
        return [];
    }

    return analyses
        .filter(element => element.pourcentage < 60)
        .sort(
            (a, b) => a.pourcentage - b.pourcentage
        );
}


/* ==========================================
   8. RECOMMANDATIONS PÉDAGOGIQUES
========================================== */

function genererRecommandationsQCM(analyses) {

    if (!Array.isArray(analyses)) {
        return [];
    }

    const recommandations = [];

    analyses.forEach(element => {

        if (element.pourcentage < 40) {

            recommandations.push({
                notion: element.nom,
                priorite: "tres_elevee",
                recommandation:
                    "Reprendre intégralement le cours " +
                    "et effectuer de nouveaux exercices."
            });

        } else if (element.pourcentage < 60) {

            recommandations.push({
                notion: element.nom,
                priorite: "elevee",
                recommandation:
                    "Réviser les notions fondamentales " +
                    "et refaire les QCM correspondants."
            });

        } else if (element.pourcentage < 75) {

            recommandations.push({
                notion: element.nom,
                priorite: "moderee",
                recommandation:
                    "Consolider les connaissances par " +
                    "des exercices supplémentaires."
            });
        }
    });

    return recommandations;
}


/* ==========================================
   9. BILAN PÉDAGOGIQUE COMPLET
========================================== */

function genererBilanPedagogiqueQCM(
    resultats,
    questions
) {

    const general = analyserResultatsGenerauxQCM(
        resultats
    );

    if (!general.valide) {
        return general;
    }

    const resultatsQuestions =
        resultats.resultatsQuestions;

    const analyses = {

        disciplines: analyserPerformancesParNiveauQCM(
            resultatsQuestions,
            questions,
            "discipline"
        ),

        matieres: analyserPerformancesParNiveauQCM(
            resultatsQuestions,
            questions,
            "matiere"
        ),

        parties: analyserPerformancesParNiveauQCM(
            resultatsQuestions,
            questions,
            "partie"
        ),

        chapitres: analyserPerformancesParNiveauQCM(
            resultatsQuestions,
            questions,
            "chapitre"
        ),

        sousChapitres: analyserPerformancesParNiveauQCM(
            resultatsQuestions,
            questions,
            "sousChapitre"
        ),

        notions: analyserPerformancesParNiveauQCM(
            resultatsQuestions,
            questions,
            "notion"
        )
    };

    return {

        valide: true,

        bilanGeneral: general,

        analyses: analyses,

        forces: identifierForcesQCM(
            analyses.notions
        ),

        lacunes: identifierLacunesQCM(
            analyses.notions
        ),

        recommandations: genererRecommandationsQCM(
            analyses.notions
        )
    };
}


/* ==========================================
   10. MODULE DES RÉSULTATS
========================================== */

function obtenirResultatsPedagogiquesQCM(
    resultatSession,
    questions
) {

    if (!Array.isArray(questions)) {
        return {
            valide: false,
            erreurs: [
                "La banque de questions est invalide."
            ]
        };
    }

    return genererBilanPedagogiqueQCM(
        resultatSession,
        questions
    );
}


/* ==========================================
   FIN DU MODULE
========================================== */
