Ho-Sa-M Academy Médecine

GUIDE DE DÉVELOPPEMENT

Version 1.0

Fondateur : Christ NKWELE NGIATA — Le Sauveur Homo Sapiens
Organisation fondatrice : Ho-Sa-M — Homo Sapiens ab Medicina
Projet : Développement d'une plateforme universitaire de formation médicale et biomédicale.

---

1. OBJECTIF DU GUIDE

Le présent guide définit la méthode pratique de développement de Ho-Sa-M Academy Médecine.

Il complète le cahier des charges général et le document d'architecture technique.

Il a pour objectifs de :

- Organiser les travaux de développement.
- Définir les outils nécessaires.
- Structurer les fichiers du projet.
- Décrire les étapes de programmation.
- Encadrer les tests.
- Préparer l'installation sur Android.
- Faciliter la maintenance et les améliorations futures.

Le développement sera progressif, documenté et vérifiable.

2. SITUATION INITIALE DU PROJET

Le projet possède actuellement :

- Un dépôt GitHub.
- Une première interface web.
- Des fichiers HTML, CSS et JavaScript.
- Un manifeste d'application web.
- Un service worker.
- Une documentation fonctionnelle.
- Une documentation d'architecture technique.

Le prototype web constitue une première base de travail.

Il ne représente pas encore l'application mobile complète décrite dans le cahier des charges.

La transformation vers une application Flutter sera organisée progressivement.

3. OUTILS DE DÉVELOPPEMENT

Les outils suivants seront utilisés selon les étapes du projet.

3.1. GitHub

GitHub servira à :

- Conserver le code source.
- Organiser les fichiers.
- Enregistrer les modifications.
- Suivre les différentes versions.
- Documenter les travaux.
- Faciliter la maintenance.

Le dépôt principal est :

"christnkwele/hosa-m-academy-medecine"

La branche principale de référence est "main".

3.2. Flutter et Dart

Flutter constituera la technologie cible de l'application mobile.

Dart sera le langage de programmation principal de cette application.

Flutter permettra de construire une interface adaptée aux appareils Android et de préparer une éventuelle extension vers d'autres plateformes.

3.3. Android Studio et Android SDK

Android Studio et Android SDK serviront à :

- Préparer l'environnement Android.
- Compiler l'application.
- Tester les fonctionnalités.
- Générer des fichiers APK.
- Examiner les erreurs techniques.

3.4. Visual Studio Code

Visual Studio Code pourra servir d'environnement de programmation pour :

- Flutter.
- Dart.
- Python.
- HTML.
- CSS.
- JavaScript.
- Les fichiers de configuration.

3.5. Python et FastAPI

Python et FastAPI serviront à construire le backend.

Ils permettront notamment de développer les services d'authentification, les API, la gestion des cours, les évaluations et les traitements documentaires.

3.6. PostgreSQL et SQLite

PostgreSQL sera utilisé pour la base de données distante.

SQLite servira au stockage local des données nécessaires au fonctionnement hors connexion.

4. ORGANISATION DU TRAVAIL

Le développement suivra une méthode progressive.

Chaque fonctionnalité devra passer par les étapes suivantes :

1. Définition du besoin.
2. Conception.
3. Organisation des fichiers.
4. Programmation.
5. Tests.
6. Correction des erreurs.
7. Validation.
8. Documentation.
9. Enregistrement dans GitHub.

Une fonctionnalité ne devra pas être considérée comme terminée uniquement parce que son interface apparaît à l'écran.

Elle devra également être testée.

5. ORGANISATION DU DÉPÔT

Le dépôt GitHub sera organisé progressivement.

La structure cible comprendra notamment :

- "documentation/" : documents de référence.
- "application/" : code de l'application Flutter.
- "backend/" : services et API.
- "base de données/" : organisation des données et migrations.
- "actifs/" : logos, icônes et illustrations.
- "cours/" : ressources pédagogiques.
- "qcm/" : banques de questions.
- "téléchargements/" : ressources distribuées.

Les fichiers seront ajoutés lorsque leur utilisation sera nécessaire.

Les noms des fichiers devront rester cohérents et compréhensibles.

6. DÉVELOPPEMENT DE L'INTERFACE

L'interface devra respecter l'identité officielle de Ho-Sa-M Academy Médecine.

Elle devra intégrer :

- Le logo officiel Ho-Sa-M.
- L'icône officielle de l'application.
- Les éléments graphiques validés.
- Une présentation adaptée aux téléphones.
- Une navigation simple.
- Une bonne lisibilité.
- Une organisation cohérente des menus.

Les images originales fournies par le fondateur devront être conservées sans remplacement ni modification non autorisée.

7. DÉVELOPPEMENT DES MODULES PÉDAGOGIQUES

Le développement commencera par les fonctions essentielles.

7.1. Gestion des disciplines

Chaque discipline devra posséder une organisation hiérarchique.

Discipline → Branche → Chapitre → Sous-chapitre → Leçon.

7.2. Gestion des cours

Le système devra permettre :

- La consultation des leçons.
- La navigation entre les chapitres.
- La recherche de notions.
- L'enregistrement des favoris.
- La prise de notes.
- Le téléchargement des contenus.

7.3. Gestion des QCM

Le module devra permettre :

- La présentation des questions.
- Le choix des réponses.
- Le calcul des résultats.
- L'affichage des corrections.
- La justification des réponses.
- Le suivi des performances.

7.4. Gestion des révisions

Le module de révision devra exploiter les résultats des évaluations pour proposer des entraînements adaptés.

8. DÉVELOPPEMENT DU BACKEND

Le backend sera construit avec Python et FastAPI.

Les opérations seront organisées en modules indépendants.

Les premiers services concerneront :

- L'authentification.
- Les utilisateurs.
- Les disciplines.
- Les cours.
- Les QCM.
- Les résultats.
- La bibliothèque.
- La synchronisation.

Les services plus avancés seront intégrés progressivement.

9. DÉVELOPPEMENT DE LA BASE DE DONNÉES

La base de données devra être conçue avant l'intégration des fonctionnalités qui en dépendent.

Elle devra notamment permettre de gérer les relations entre :

- Utilisateurs et profils.
- Disciplines et chapitres.
- Chapitres et leçons.
- Questions et corrections.
- Évaluations et résultats.
- Documents et contenus.
- Utilisateurs et progression.

Les modifications de structure devront être documentées et réalisées à l'aide de migrations.

10. INTÉGRATION DE L'INTELLIGENCE ARTIFICIELLE

L'intelligence artificielle sera intégrée après la mise en place des bases techniques nécessaires.

Le développement comprendra :

1. La définition des besoins.
2. Le choix des services compatibles.
3. La création d'une interface backend.
4. La sécurisation des clés d'accès.
5. La gestion des requêtes.
6. La maîtrise des coûts.
7. La vérification des réponses.
8. Les tests pédagogiques.

Les fonctions avancées pourront comprendre l'analyse de PDF, la génération de QCM, les explications médicales et l'assistance à la recherche scientifique.

11. IMPORTATION ET ANALYSE DES DOCUMENTS

Le système devra accepter les documents autorisés.

Le traitement devra permettre :

- L'importation.
- L'extraction du texte.
- La reconnaissance de la structure.
- La classification.
- L'identification des questions.
- La détection des incohérences.
- La proposition de corrections.
- La validation humaine.

Les documents originaux devront être préservés.

12. DÉVELOPPEMENT DU MODE HORS CONNEXION

Le mode hors connexion sera développé progressivement.

Il devra permettre la consultation des ressources téléchargées et l'utilisation des fonctions locales compatibles.

La synchronisation sera activée lorsque la connexion sera disponible.

Les tests devront vérifier qu'aucune donnée locale importante n'est perdue après une interruption de connexion.

13. TESTS ET VALIDATION

Chaque module devra être testé avant son intégration définitive.

Les tests comprendront :

- Tests de fonctionnement.
- Tests de navigation.
- Tests des formulaires.
- Tests des API.
- Tests des bases de données.
- Tests hors connexion.
- Tests de sécurité.
- Tests de compatibilité Android.

Les contenus médicaux nécessiteront une validation scientifique distincte des tests informatiques.

14. CRÉATION DE L'APPLICATION ANDROID

La création de l'application Android comprendra :

1. Préparation de l'environnement Flutter.
2. Configuration du projet.
3. Développement de l'interface.
4. Intégration des modules.
5. Tests sur émulateur ou appareil réel.
6. Correction des erreurs.
7. Génération de l'APK.
8. Installation de l'APK.
9. Vérification du fonctionnement.

La première distribution sera destinée aux tests.

Une publication plus large sera envisagée après validation.

15. SAUVEGARDE ET GESTION DES VERSIONS

Chaque modification importante devra être enregistrée dans GitHub.

Les messages de validation devront décrire clairement les modifications.

Exemples :

- "Création de l'interface d'accueil"
- "Ajout du module de disciplines"
- "Correction de la navigation"
- "Création de la banque de QCM"

Les fichiers importants devront être sauvegardés.

Les secrets, mots de passe et clés d'API ne devront jamais être publiés dans le dépôt.

16. MÉTHODE DE TRAVAIL ADAPTÉE AU FONDATEUR

Le développement sera conduit de manière progressive.

Chaque opération devra être expliquée clairement avant son exécution.

Les consignes devront être adaptées à l'environnement utilisé.

Pour chaque étape :

1. Indiquer le fichier à ouvrir.
2. Expliquer l'action à effectuer.
3. Présenter le contenu à ajouter lorsque nécessaire.
4. Préciser comment enregistrer.
5. Vérifier le résultat.
6. Passer à l'étape suivante.

Aucune modification importante ne devra être engagée sans vérifier l'état du travail précédent.

17. ORDRE PRIORITAIRE DE RÉALISATION

Le développement suivra les priorités suivantes :

Phase 1 : Fondation

- Identité visuelle.
- Organisation du dépôt.
- Documentation.
- Préparation technique.

Phase 2 : Première application

- Interface.
- Navigation.
- Accueil.
- Profil.
- Présentation des disciplines.

Phase 3 : Apprentissage

- Cours.
- Chapitres.
- Leçons.
- Bibliothèque.
- QCM.
- Corrections.

Phase 4 : Suivi pédagogique

- Comptes.
- Progression.
- Historique.
- Révisions.

Phase 5 : Fonctionnalités avancées

- Intelligence artificielle.
- Importation de PDF.
- Dictionnaire.
- Glossaire.
- Atlas médical.

Phase 6 : Modules spécialisés

- Laboratoire virtuel.
- Simulateur clinique.
- Recherche scientifique.
- Formation clinique.
- Communauté.

Phase 7 : Finalisation

- Sécurité.
- Optimisation.
- Tests.
- Installation Android.
- Distribution.

18. CRITÈRES DE QUALITÉ

Une version de Ho-Sa-M Academy Médecine devra respecter les critères suivants :

- Interface claire et cohérente.
- Navigation fonctionnelle.
- Données correctement organisées.
- Protection des comptes.
- Fonctionnalités testées.
- Contenus médicaux vérifiables.
- Documentation actualisée.
- Compatibilité avec les appareils ciblés.
- Gestion correcte des erreurs.
- Préservation du travail déjà réalisé.

19. ENGAGEMENT DE DÉVELOPPEMENT

Le développement de Ho-Sa-M Academy Médecine sera conduit avec rigueur, patience et ambition scientifique.

La priorité sera donnée à la qualité et à la cohérence plutôt qu'à l'accumulation rapide de fonctionnalités.

Chaque étape devra contribuer à la construction d'une plateforme utile, accessible et durable.

---

Ho-Sa-M Academy Médecine

Fondateur : Christ NKWELE NGIATA — Le Sauveur Homo Sapiens.

La connaissance est une arme, la science est une vie, et le partage est une mission.

Tous debout pour une seule cause ✊ : Sauver des vies avec Science 📚🩺, Cœur 🫀 et Passion 🌹🔥
