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
       OUVERTURE DE LA BASE DE DONNÉES
    ================================================= */

    function ouvrirBaseHistoriqueQCM() {
        return new Promise((resolve, reject) => {
            if (!("indexedDB" in window)) {
                reject(
                    new Error("IndexedDB n'est pas disponible.")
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
                        { unique: false }
                    );
                }
            };

            request.onsuccess = function (event) {
                const db = event.target.result;

                /* Si l'ouverture avait déjà échoué, fermer la base. */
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
                        "L'ouverture de la base est bloquée par un autre onglet. Fermez les autres onglets de l'application et réessayez."
                    )
                );
            };
        });
    }

    /* =================================================
       EXÉCUTER UNE TRANSACTION DE MANIÈRE SÉCURISÉE
    ================================================= */

    function executerTransactionQCM(
        db,
        mode,
        operation
    ) {
        return new Promise((resolve, reject) => {
            let transaction;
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

                resultat = operation(store);

            } catch (error) {
                db.close();
                reject(error);
                return;
            }

            transaction.oncomplete = function () {
                db.close();
                resolve(resultat);
            };

            transaction.onerror = function () {
                erreur =
                    transaction.error ||
                    new Error("Une erreur est survenue pendant la transaction.");
            };

            transaction.onabort = function () {
                db.close();

                reject(
                    erreur ||
                    transaction.error ||
                    new Error("La transaction IndexedDB a été interrompue.")
                );
            };
        });
    }

    /* =================================================
       ENREGISTRER UNE SESSION
    ================================================= */

    async function enregistrerHistoriqueQCM(session) {
        if (
            !session ||
            typeof session !== "object" ||
            Array.isArray(session)
        ) {
            throw new Error("Données de session invalides.");
        }

        const db = await ouvrirBaseHistoriqueQCM();

        return executerTransactionQCM(
            db,
            "readwrite",
            function (store) {
                const donnees = { ...session };

                /* L'identifiant est généré par IndexedDB. */
                delete donnees.id;

                donnees.dateEnregistrement =
                    new Date().toISOString();

                const request = store.add(donnees);

                return new Promise((resolve, reject) => {
                    request.onsuccess = function () {
                        resolve(request.result);
                    };

                    request.onerror = function () {
                        reject(
                            request.error ||
                            new Error(
                                "Impossible d'enregistrer cette session."
                            )
                        );
                    };
                });
            }
        );
    }

    /* =================================================
       RÉCUPÉRER TOUT L'HISTORIQUE
    ================================================= */

    async function obtenirHistoriqueQCM() {
        const db = await ouvrirBaseHistoriqueQCM();

        return executerTransactionQCM(
            db,
            "readonly",
            function (store) {
                const index = store.index(
                    "dateEnregistrement"
                );

                const request = index.getAll();

                return new Promise((resolve, reject) => {
                    request.onsuccess = function () {
                        resolve(
                            request.result.reverse()
                        );
                    };

                    request.onerror = function () {
                        reject(
                            request.error ||
                            new Error(
                                "Impossible de récupérer l'historique."
                            )
                        );
                    };
                });
            }
        );
    }

    /* =================================================
       RÉCUPÉRER UNE SESSION PAR SON IDENTIFIANT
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

        return executerTransactionQCM(
            db,
            "readonly",
            function (store) {
                const request = store.get(id);

                return new Promise((resolve, reject) => {
                    request.onsuccess = function () {
                        resolve(request.result || null);
                    };

                    request.onerror = function () {
                        reject(
                            request.error ||
                            new Error(
                                "Impossible de consulter cette session."
                            )
                        );
                    };
                });
            }
        );
    }

    /* =================================================
       SUPPRIMER UNE SESSION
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

        return executerTransactionQCM(
            db,
            "readwrite",
            function (store) {
                const request = store.delete(id);

                return new Promise((resolve, reject) => {
                    request.onsuccess = function () {
                        resolve(true);
                    };

                    request.onerror = function () {
                        reject(
                            request.error ||
                            new Error(
                                "Impossible de supprimer cette session."
                            )
                        );
                    };
                });
            }
        );
    }

    /* =================================================
       EXPOSER LES FONCTIONS
    ================================================= */

    window.HoSaMQMHistorique = {
        ouvrirBaseHistoriqueQCM,
        enregistrerHistoriqueQCM,
        obtenirHistoriqueQCM,
        obtenirEntreeHistoriqueQCM,
        supprimerEntreeHistoriqueQCM
    };

    /* COMPATIBILITÉ AVEC LE MODULE DE SESSIONS */
    window.enregistrerHistoriqueQCM =
        enregistrerHistoriqueQCM;

})();
