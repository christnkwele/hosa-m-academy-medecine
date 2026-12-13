/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   MODULE DE GESTION DE L'HISTORIQUE DES QCM
   Version : fiabilisation IndexedDB
===================================================== */

(function () {
    "use strict";

    const HISTORIQUE_QCM_DB = "hosam_historique_qcm";
    const HISTORIQUE_QCM_STORE = "sessions";
    const HISTORIQUE_QCM_VERSION = 2;

    /* =================================================
       1. OUVERTURE DE LA BASE DE DONNÉES
    ================================================= */

    function ouvrirBaseHistoriqueQCM() {

        return new Promise((resolve, reject) => {

            if (!("indexedDB" in window)) {
                reject(
                    new Error(
                        "IndexedDB n'est pas disponible."
                    )
                );
                return;
            }

            let promesseTerminee = false;

            const request = indexedDB.open(
                HISTORIQUE_QCM_DB,
                HISTORIQUE_QCM_VERSION
            );

            request.onupgradeneeded = function (event) {

                const db = event.target.result;
                const transaction = event.target.transaction;

                let store;

                if (
                    !db.objectStoreNames.contains(
                        HISTORIQUE_QCM_STORE
                    )
                ) {

                    store = db.createObjectStore(
                        HISTORIQUE_QCM_STORE,
                        {
                            keyPath: "id",
                            autoIncrement: true
                        }
                    );

                } else {

                    store = transaction.objectStore(
                        HISTORIQUE_QCM_STORE
                    );

                }

                if (
                    !store.indexNames.contains(
                        "dateEnregistrement"
                    )
                ) {

                    store.createIndex(
                        "dateEnregistrement",
                        "dateEnregistrement",
                        {
                            unique: false
                        }
                    );

                }

            };

            request.onsuccess = function (event) {

                const db = event.target.result;

                if (promesseTerminee) {
                    db.close();
                    return;
                }

                db.onversionchange = function () {
                    db.close();
                };

                promesseTerminee = true;

                resolve(db);

            };

            request.onerror = function (event) {

                if (promesseTerminee) {
                    return;
                }

                promesseTerminee = true;

                reject(
                    event.target.error ||
                    new Error(
                        "Impossible d'ouvrir l'historique QCM."
                    )
                );

            };

            request.onblocked = function () {

                if (promesseTerminee) {
                    return;
                }

                promesseTerminee = true;

                reject(
                    new Error(
                        "L'ouverture de la base est bloquée. Fermez les autres onglets de l'application et réessayez."
                    )
                );

            };

        });

    }

    /* =================================================
       2. EXÉCUTION SÉCURISÉE DES TRANSACTIONS
    ================================================= */

    function executerTransactionQCM(
        db,
        mode,
        operation
    ) {

        return new Promise((resolve, reject) => {

            let transaction;
            let request;
            let resultat;
            let erreur = null;

            try {

                transaction = db.transaction(
                    HISTORIQUE_QCM_STORE,
                    mode
                );

                const store = transaction.objectStore(
                    HISTORIQUE_QCM_STORE
                );

                request = operation(store);

                if (
                    !request ||
                    typeof request !== "object" ||
                    typeof request.addEventListener !== "function"
                ) {

                    throw new Error(
                        "La requête IndexedDB est invalide."
                    );

                }

            } catch (error) {

                if (transaction) {
                    try {
                        transaction.abort();
                    } catch (abortError) {
                        // La transaction peut déjà être terminée.
                    }
                }

                db.close();
                reject(error);
                return;

            }

            request.onsuccess = function () {
                resultat = request.result;
            };

            request.onerror = function () {

                erreur =
                    request.error ||
                    new Error(
                        "Une erreur est survenue pendant la requête IndexedDB."
                    );

            };

            transaction.oncomplete = function () {

                db.close();

                resolve(resultat);

            };

            transaction.onerror = function () {

                erreur =
                    transaction.error ||
                    erreur ||
                    new Error(
                        "Une erreur est survenue pendant la transaction."
                    );

            };

            transaction.onabort = function () {

                db.close();

                reject(
                    erreur ||
                    transaction.error ||
                    new Error(
                        "La transaction IndexedDB a été interrompue."
                    )
                );

            };

        });

    }

    /* =================================================
       3. ENREGISTRER UNE SESSION
    ================================================= */

    async function enregistrerHistoriqueQCM(session) {

        if (
            !session ||
            typeof session !== "object" ||
            Array.isArray(session)
        ) {

            throw new Error(
                "Données de session invalides."
            );

        }

        const db = await ouvrirBaseHistoriqueQCM();

        return executerTransactionQCM(
            db,
            "readwrite",
            function (store) {

                const donnees = { ...session };

                // L'identifiant est généré par IndexedDB.
                delete donnees.id;

                donnees.dateEnregistrement =
                    new Date().toISOString();

                return store.add(donnees);

            }
        );

    }

    /* =================================================
       4. RÉCUPÉRER TOUT L'HISTORIQUE
    ================================================= */

    async function obtenirHistoriqueQCM() {

        const db = await ouvrirBaseHistoriqueQCM();

        const historique = await executerTransactionQCM(
            db,
            "readonly",
            function (store) {

                const index = store.index(
                    "dateEnregistrement"
                );

                return index.getAll();

            }
        );

        if (!Array.isArray(historique)) {
            return [];
        }

        // Tri chronologique décroissant.
        historique.sort((a, b) => {

            const dateA = Date.parse(
                a.dateEnregistrement || ""
            ) || 0;

            const dateB = Date.parse(
                b.dateEnregistrement || ""
            ) || 0;

            return dateB - dateA;

        });

        return historique;

    }

    /* =================================================
       5. RÉCUPÉRER UNE SESSION PAR SON IDENTIFIANT
    ================================================= */

    async function obtenirEntreeHistoriqueQCM(id) {

        if (
            id === undefined ||
            id === null ||
            id === ""
        ) {

            throw new Error(
                "Identifiant de session invalide."
            );

        }

        const db = await ouvrirBaseHistoriqueQCM();

        const entree = await executerTransactionQCM(
            db,
            "readonly",
            function (store) {
                return store.get(id);
            }
        );

        return entree || null;

    }

    /* =================================================
       6. SUPPRIMER UNE SESSION
    ================================================= */

    async function supprimerEntreeHistoriqueQCM(id) {

        if (
            id === undefined ||
            id === null ||
            id === ""
        ) {

            throw new Error(
                "Identifiant de session invalide."
            );

        }

        const db = await ouvrirBaseHistoriqueQCM();

        await executerTransactionQCM(
            db,
            "readwrite",
            function (store) {
                return store.delete(id);
            }
        );

        return true;

    }

    /* =================================================
       7. EXPOSER LES FONCTIONS
    ================================================= */

    window.HoSaMQMHistorique = {

        ouvrirBaseHistoriqueQCM,

        enregistrerHistoriqueQCM,

        obtenirHistoriqueQCM,

        obtenirEntreeHistoriqueQCM,

        supprimerEntreeHistoriqueQCM

    };

    /* =================================================
       8. COMPATIBILITÉ AVEC LE MODULE DE SESSIONS
    ================================================= */

    window.enregistrerHistoriqueQCM =
        enregistrerHistoriqueQCM;

})();
