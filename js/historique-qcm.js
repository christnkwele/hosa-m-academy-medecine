/* =====================================================
   HO-SA-M ACADEMY MÉDECINE
   GESTION DE L'HISTORIQUE DES QCM
===================================================== */

const HISTORIQUE_QCM_DB = "hosam_historique_qcm";
const HISTORIQUE_QCM_STORE = "sessions";

/* OUVERTURE DE LA BASE DE DONNÉES */
function ouvrirBaseHistoriqueQCM() {
    return new Promise((resolve, reject) => {

        const request = indexedDB.open(
            HISTORIQUE_QCM_DB,
            1
        );

        request.onupgradeneeded = function (event) {
            const db = event.target.result;

            if (!db.objectStoreNames.contains(HISTORIQUE_QCM_STORE)) {
                db.createObjectStore(
                    HISTORIQUE_QCM_STORE,
                    { keyPath: "id", autoIncrement: true }
                );
            }
        };

        request.onsuccess = function (event) {
            resolve(event.target.result);
        };

        request.onerror = function (event) {
            reject(event.target.error);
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

        const transaction = db.transaction(
            HISTORIQUE_QCM_STORE,
            "readwrite"
        );

        const store = transaction.objectStore(
            HISTORIQUE_QCM_STORE
        );

        const request = store.add({
            ...session,
            dateEnregistrement: new Date().toISOString()
        });

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);

        transaction.oncomplete = () => db.close();
        transaction.onerror = () => db.close();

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

        const request = store.getAll();

        request.onsuccess = () => {
            resolve(
                request.result.sort((a, b) =>
                    new Date(b.dateEnregistrement) -
                    new Date(a.dateEnregistrement)
                )
            );
        };

        request.onerror = () => reject(request.error);

        transaction.oncomplete = () => db.close();
        transaction.onerror = () => db.close();

    });
}

/* SUPPRIMER UNE ENTRÉE DE L'HISTORIQUE */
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

        transaction.oncomplete = () => {
            db.close();
            resolve(true);
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };

    });
}
