/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   MODULE DE GESTION DE L'HISTORIQUE DES QCM
===================================================== */

(function () {
    "use strict";

    const HISTORIQUE_QCM_DB = "hosam_historique_qcm";
    const HISTORIQUE_QCM_STORE = "sessions";
    const HISTORIQUE_QCM_VERSION = 2;

    /* OUVERTURE DE LA BASE DE DONNÉES */
    function ouvrirBaseHistoriqueQCM() {
        return new Promise((resolve, reject) => {
            if (!("indexedDB" in window)) {
                reject(new Error("IndexedDB n'est pas disponible."));
                return;
            }

            const request = indexedDB.open(
                HISTORIQUE_QCM_DB,
                HISTORIQUE_QCM_VERSION
            );

            request.onupgradeneeded = function (event) {
                const db = event.target.result;
                const transaction = event.target.transaction;

                let store;

                if (!db.objectStoreNames.contains(HISTORIQUE_QCM_STORE)) {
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

                if (!store.indexNames.contains("dateEnregistrement")) {
                    store.createIndex(
                        "dateEnregistrement",
                        "dateEnregistrement",
                        { unique: false }
                    );
                }
            };

            request.onsuccess = function (event) {
                const db = event.target.result;

                db.onversionchange = function () {
                    db.close();
                };

                resolve(db);
            };

            request.onerror = function (event) {
                reject(
                    event.target.error ||
                    new Error("Impossible d'ouvrir l'historique QCM.")
                );
            };

            request.onblocked = function () {
                reject(
                    new Error(
                        "La mise à jour de la base est bloquée par un autre onglet."
                    )
                );
            };
        });
    }

    /* ENREGISTRER UNE SESSION */
    async function enregistrerHistoriqueQCM(session) {
        if (!session || typeof session !== "object") {
            throw new Error("Données de session invalides.");
        }

        const db = await ouvrirBaseHistoriqueQCM();

        return new Promise((resolve, reject) => {
            let resultatId = null;
            let erreur = null;

            const transaction = db.transaction(
                HISTORIQUE_QCM_STORE,
                "readwrite"
            );

            const store = transaction.objectStore(
                HISTORIQUE_QCM_STORE
            );

            const donnees = { ...session };

            /* L'identifiant IndexedDB est généré automatiquement. */
            delete donnees.id;

            donnees.dateEnregistrement = new Date().toISOString();

            const request = store.add(donnees);

            request.onsuccess = function () {
                resultatId = request.result;
            };

            request.onerror = function () {
                erreur = request.error;
            };

            transaction.oncomplete = function () {
                db.close();
                resolve(resultatId);
            };

            transaction.onerror = function () {
                erreur = transaction.error || erreur;
            };

            transaction.onabort = function () {
                db.close();

                reject(
                    erreur ||
                    transaction.error ||
                    new Error("L'enregistrement de la session a échoué.")
                );
            };
        });
    }

    /* RÉCUPÉRER TOUT L'HISTORIQUE */
    async function obtenirHistoriqueQCM() {
        const db = await ouvrirBaseHistoriqueQCM();

        return new Promise((resolve, reject) => {
            const transaction = db.transaction(
                HISTORIQUE_QCM_STORE,
                "readonly"
            );

            const store = transaction.objectStore(
                HISTORIQUE_QCM_STORE
            );

            const index = store.index("dateEnregistrement");
            const request = index.getAll();

            let historique = [];
            let erreur = null;

            request.onsuccess = function () {
                historique = request.result.reverse();
            };

            request.onerror = function () {
                erreur = request.error;
            };

            transaction.oncomplete = function () {
                db.close();
                resolve(historique);
            };

            transaction.onerror = function () {
                erreur = transaction.error || erreur;
            };

            transaction.onabort = function () {
                db.close();

                reject(
                    erreur ||
                    transaction.error ||
                    new Error("Impossible de récupérer l'historique.")
                );
            };
        });
    }

    /* RÉCUPÉRER UNE SESSION PAR SON IDENTIFIANT */
    async function obtenirEntreeHistoriqueQCM(id) {
        const db = await ouvrirBaseHistoriqueQCM();

        return new Promise((resolve, reject) => {
            const transaction = db.transaction(
                HISTORIQUE_QCM_STORE,
                "readonly"
            );

            const store = transaction.objectStore(
                HISTORIQUE_QCM_STORE
            );

            const request = store.get(id);

            request.onsuccess = function () {
                resolve(request.result || null);
            };

            request.onerror = function () {
                reject(request.error);
            };

            transaction.oncomplete = function () {
                db.close();
            };

            transaction.onabort = function () {
                db.close();
                reject(
                    transaction.error ||
                    new Error("Impossible de consulter cette session.")
                );
            };
        });
    }

    /* SUPPRIMER UNE SESSION */
    async function supprimerEntreeHistoriqueQCM(id) {
        const db = await ouvrirBaseHistoriqueQCM();

        return new Promise((resolve, reject) => {
            const transaction = db.transaction(
                HISTORIQUE_QCM_STORE,
                "readwrite"
            );

            const store = transaction.objectStore(
                HISTORIQUE_QCM_STORE
            );

            store.delete(id);

            transaction.oncomplete = function () {
                db.close();
                resolve(true);
            };

            transaction.onerror = function () {
                db.close();
                reject(transaction.error);
            };

            transaction.onabort = function () {
                db.close();

                reject(
                    transaction.error ||
                    new Error("La suppression a échoué.")
                );
            };
        });
    }

    /* EXPOSER LES FONCTIONS */
    window.HoSaMQMHistorique = {
        ouvrirBaseHistoriqueQCM,
        enregistrerHistoriqueQCM,
        obtenirHistoriqueQCM,
        obtenirEntreeHistoriqueQCM,
        supprimerEntreeHistoriqueQCM
    };

    /* COMPATIBILITÉ AVEC LE MODULE DE SESSIONS */
    window.enregistrerHistoriqueQCM = enregistrerHistoriqueQCM;

})();
