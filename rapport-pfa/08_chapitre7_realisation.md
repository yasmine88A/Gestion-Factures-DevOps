# Chapitre 7 — Réalisation & implémentation

> *Ce chapitre montre concrètement ce qui a été construit. Il détaille la stack technique avec sa justification, l'enchaînement des sprints, les interfaces principales (captures), le plan de tests structuré et les retours d'utilisateurs réels. Toute capture d'écran y est annotée et reliée aux cas d'utilisation du Ch.6.*

---

## 7.1 Environnement de développement ⚠️ étape obligatoire

### 7.1.1 Stack technique avec justification de chaque choix

**Tableau 14 — Stack technique justifiée**

| Couche | Technologie | Rôle | Justification du choix |
|--------|-------------|------|-----------------------|
| **Frontend** | **React 19** (Vite) | SPA principale | Composants réutilisables, virtual DOM, hooks, immense écosystème, exigé par le sujet PFA |
| | **Material UI v7** | Bibliothèque UI | Composants accessibles, thème centralisé, productivité maximale |
| | **React Router v7** | Navigation | Standard de fait, routes protégées (PrivateRoute, AdminRoute) |
| | **Formik + Yup** | Formulaires + validation | Réduit la boilerplate, validation déclarative, intégration MUI |
| | **Recharts** | Graphiques dashboard | Composants déclaratifs, performants, intégration React directe |
| | **jsPDF + jspdf-autotable** | PDF côté client | Pas de serveur PDF à maintenir, contrôle exact du rendu |
| **Auth** | **Firebase Authentication** | Connexion / inscription | Délégation sécurisée (mot de passe non stocké), JWT ID Token standard, exigé par le sujet |
| **Backend** | **Spring Boot 3** | API REST | Convention over configuration, démarrage rapide, écosystème mature |
| | **Spring Security 6** | Sécurité | Filtre JWT custom, gestion des rôles, CSRF, CORS |
| | **Spring Data MongoDB** | Persistance | Repositories auto-générés, mapping POJO ↔ document, requêtes typées |
| | **Spring Mail** | Envoi email | Standard Spring, support SMTP universel |
| **BDD** | **MongoDB 6** | Base documentaire | Schéma flexible, BSON natif JSON, scalabilité horizontale, conforme au sujet |
| **Outils dev** | **Git + GitHub** | Versioning | Standard, hébergement gratuit, intégration CI |
| | **VS Code + IntelliJ** | IDE | VS Code pour le front (extensions React/MUI), IntelliJ pour le back (refactor Java) |
| | **Postman** | Tests API manuels | Collections partageables, environnements |
| | **MongoDB Compass** | Inspection BDD | UI claire, exécution de requêtes ad hoc |
| | **Docker Compose** | Orchestration locale | Mongo en 1 commande, reproductibilité environnements |

### 7.1.2 Pipeline CI/CD envisagé

| Étape | Outil | Déclencheur |
|-------|-------|-------------|
| Lint frontend | ESLint (`npm run lint`) | À chaque commit (pre-commit hook) |
| Tests backend | `mvn test` | Push sur branche `feat/*` ou `main` |
| Build prod frontend | `npm run build` (Vite) | Tag de release |
| Build backend | `mvn package` → JAR | Tag de release |
| Déploiement | Render (auto-deploy depuis GitHub) | Push sur `main` |

> *En V1, la CI est simplifiée (lint + tests locaux). La pipeline GitHub Actions complète est planifiée en V2.*

---

## 7.2 Implémentation par sprint ⚠️ étape obligatoire

Le projet a été découpé en **8 sprints**, correspondant aux phases documentées dans `realisation-nouveau/`.

### Sprint 1 — Setup monorepo + Auth (S1–S2)

| Élément | Contenu |
|---------|---------|
| **Objectif** | Squelettes React + Spring Boot opérationnels, auth Firebase end-to-end |
| **Durée** | 7 jours |
| **User stories couvertes** | BF-01, BF-02, BF-03 |
| **Livrables produits** | `facturation-api/` (Spring Boot 3 + Mongo), `gestion-factures/` adapté (Vite + MUI + ApiClient), filtre `FirebaseAuthenticationFilter`, endpoint `GET /users/me` |
| **Difficultés rencontrées** | Configuration `firebase-service-account.json` côté Spring, mise en place du filtre custom dans Spring Security 6 |

### Sprint 2 — Référentiel (S2–S3)

| Élément | Contenu |
|---------|---------|
| **Objectif** | CRUD complet sur articles, catégories, clients, paramètres |
| **Durée** | 6 jours |
| **User stories couvertes** | BF-04, BF-16, BF-17 |
| **Livrables produits** | Contrôleurs Spring (Client, Article, Category, Settings), services frontend (`clientService.js`, `articleService.js`, `categoryService.js`, `settingsService.js`), pages MUI (`ClientsList`, `AdminArticles`, `AdminCategories`) |
| **Difficultés rencontrées** | Gestion du référentiel partagé entre USER et ADMIN, validation Yup uniforme |

### Sprint 3 — Factures + 4 méthodes de calcul + workflow (S3–S5)

| Élément | Contenu |
|---------|---------|
| **Objectif** | Création de factures multi-lignes, calcul TVA (4 méthodes), workflow `EN_ATTENTE → VALIDEE / REJETEE / PAYEE` |
| **Durée** | 10 jours |
| **User stories couvertes** | BF-05, BF-06, BF-07, BF-08, BF-15 |
| **Livrables produits** | `InvoiceCalculationService.java` (logique des 4 méthodes), `InvoiceService.java`, `FactureController.java`, page `InvoiceCreate.jsx`, `InvoiceDetail.jsx`, `InvoicesList.jsx`, `AdminValidation.jsx` |
| **Difficultés rencontrées** | Cohérence entre calcul preview (front) et calcul final (back), gestion des transitions de statut |

### Sprint 4 — PDF + signature + QR (S5–S6)

| Élément | Contenu |
|---------|---------|
| **Objectif** | Génération PDF complète avec signature manuscrite et QR code |
| **Durée** | 5 jours |
| **User stories couvertes** | BF-09, BF-10 |
| **Livrables produits** | `pdfGenerator.js` (jsPDF + autoTable), `SignaturePad.jsx`, `InvoiceQrPayloadService.java`, `SignatureUtils.java` |
| **Difficultés rencontrées** | Mise en page PDF stable, gestion polices Arial / Unicode, encodage signature base64 |

### Sprint 5 — Notifications + Email (S5–S6)

| Élément | Contenu |
|---------|---------|
| **Objectif** | Notifications internes (icône cloche) + email client à la validation |
| **Durée** | 4 jours |
| **User stories couvertes** | BF-11, BF-15, BF-23 |
| **Livrables produits** | `NotificationService.java`, `NotificationController`, `NotificationMenu.jsx`, `EmailService.java` |
| **Difficultés rencontrées** | Configuration SMTP en environnement de dev, gestion asynchrone (`AsyncConfig`) |

### Sprint 6 — Dashboard + Export Excel + Relance + Archives (S6–S7)

| Élément | Contenu |
|---------|---------|
| **Objectif** | Tableaux de bord USER et ADMIN, export Excel, centre de relance, archives |
| **Durée** | 6 jours |
| **User stories couvertes** | BF-12, BF-13, BF-14, BF-18, BF-19 |
| **Livrables produits** | `DashboardService.java`, `DashboardController`, `InvoiceExportService.java`, `InvoiceArchiveService.java`, `UserDashboard.jsx`, `AdminDashboard.jsx`, `RelanceCenter.jsx`, `ArchivesPage.jsx` |
| **Difficultés rencontrées** | Filtrage par année (`YearBounds`), formatage Excel multi-feuilles |

### Sprint 7 — Multi-société + multi-devise (S7–S8)

| Élément | Contenu |
|---------|---------|
| **Objectif** | Support multi-tenant natif et facturation en plusieurs devises |
| **Durée** | 5 jours |
| **User stories couvertes** | BF-03, BF-20, BF-22 |
| **Livrables produits** | `Company.java`, `CompanyController`, `CompanyMigrationRunner` (migration des données existantes), `CompanyContext` (front), `CompanyContextFilter` (back), `AdminCompanies.jsx`, enum `Devise`, sélecteur dans `InvoiceCreate` |
| **Difficultés rencontrées** | Migration progressive du modèle (ajout `companyId` partout), isolation stricte des données |

### Sprint 8 — Tests, documentation, rapport PFA (S8)

| Élément | Contenu |
|---------|---------|
| **Objectif** | Sécuriser la qualité (tests), rédiger la documentation finale et le rapport PFA |
| **Durée** | 7 jours |
| **User stories couvertes** | Toutes — couverture de tests + revue |
| **Livrables produits** | Tests JUnit (`CompanyIsolationTest`, `InvoiceArchiveServiceTest`, `InvoiceExportServiceTest`, `InvoiceExportServiceYearFilterTest`, `InvoiceQrPayloadServiceDeviseTest`), collection Postman, rapport PFA (`rapport-pfa/`), README à jour |
| **Difficultés rencontrées** | Couverture exhaustive des cas limites, mise en page Word du rapport |

---

## 7.3 Interfaces graphiques principales ⚠️ étape obligatoire

> *Les captures sont à insérer dans le document Word final. Chaque capture doit être : (a) annotée, (b) précédée d'un titre numéroté, (c) reliée à un cas d'utilisation du Ch.6. Les emplacements ci-dessous indiquent la position cible.*

### 7.3.1 Capture — Dashboard administrateur

**Figure 13 — Dashboard administrateur (lié à CU générique « Consultation pilotage », BF-18)**

> *[Insérer ici la capture d'écran de `AdminDashboard.jsx` montrant les KPIs : CA total, factures encaissées, en attente, montant moyen, graphique mensuel + répartition par statut.]*

**Annotations à ajouter sur la capture** :
1. Sélecteur de société active (en haut, à droite) → BF-03
2. Cartes KPI (CA, en attente, rejetées, montant moyen) → `GET /dashboard/admin/stats`
3. Graphique CA mensuel (Recharts) → `GET /dashboard/admin/charts/monthly-revenue`
4. Répartition par statut (donut) → `GET /dashboard/admin/charts/invoices-by-status`
5. Bouton « Export Excel » → `GET /factures/export` (BF-19)

### 7.3.2 Capture — Création d'une facture multi-lignes

**Figure 14 — Création d'une facture (lié à CU-01, §6.2.3, BF-05)**

> *[Insérer la capture de `InvoiceCreate.jsx` montrant la sélection du client, l'ajout de lignes, le choix de la méthode de calcul, le calcul preview en bas et le bouton soumettre.]*

**Annotations à ajouter** :
1. Sélection client (autocomplete) → liste `GET /clients`
2. Liste des lignes avec qté / prix / remise → composant `LineRow`
3. Bouton « Ajouter ligne »
4. Sélecteur de méthode de calcul (1 à 4) + devise → `Devise.java`
5. Encart **Preview** (HT, TVA, TTC) — recalculé à chaque modification
6. Bouton « Soumettre pour validation » → `POST /factures` (statut `EN_ATTENTE`)

### 7.3.3 Capture — Détail facture + signature + QR

**Figure 15 — Détail facture, génération PDF avec signature et QR (lié à CU-03, §6.2.3, BF-09 / BF-10)**

> *[Insérer la capture de `InvoiceDetail.jsx` avec : entête société, infos client, lignes, totaux, statut coloré, boutons (Modifier, Télécharger PDF, Signer, Enregistrer paiement).]*

**Annotations à ajouter** :
1. Bandeau statut coloré (vert/jaune/rouge)
2. Bloc société (logo, ICE, RIB) → `settings`
3. Bloc client + lignes
4. Bouton « Signer » → ouvre `SignaturePad.jsx` (BF-10)
5. Bouton « Télécharger PDF » → `pdfGenerator.js` avec QR + signature
6. Section paiement (date dépôt, date encaissement, type virement) → `PATCH /factures/{id}/payment`

### 7.3.4 Capture — Validation administrateur

> *[Insérer la capture de `AdminValidation.jsx` listant les factures `EN_ATTENTE` avec actions « Valider » et « Rejeter (motif) ».]*

Lié à **CU-02 (§6.2.3)** et **BF-15**.

### 7.3.5 Capture — Centre de relance

> *[Insérer la capture de `RelanceCenter.jsx` listant les factures en retard de paiement, avec priorisation par ancienneté.]*

Lié à **BF-13**.

### 7.3.6 Capture — Multi-société (changement de contexte)

> *[Insérer la capture montrant le sélecteur de société dans le header et la rafraîchissement instantanée des données après changement.]*

Lié à **BF-03**, **BF-20**.

---

## 7.4 Tests et validation technique ⚠️ étape obligatoire

### 7.4.1 Plan de tests fonctionnels

**Tableau 15 — Plan de tests fonctionnels (extrait représentatif)**

| ID Test | Description | Préconditions | Résultat attendu | Résultat réel | Statut |
|---------|-------------|---------------|-----------------|---------------|--------|
| T-01 | Inscription nouvel utilisateur | Aucune | Compte créé + profil Mongo + redir Dashboard | Idem | ✅ |
| T-02 | Connexion utilisateur existant | Compte créé | Token Firebase obtenu + profil récupéré | Idem | ✅ |
| T-03 | Changement de société active | User avec ≥ 2 sociétés | `activeCompanyId` mis à jour + données rafraîchies | Idem | ✅ |
| T-04 | Création d'un client | Auth, société active | Client créé en base avec `companyId` | Idem | ✅ |
| T-05 | Suppression d'un client utilisé | Client lié à ≥ 1 facture | Erreur 409 Conflict explicite | Idem | ✅ |
| T-06 | Création facture méthode 1 (HT + TVA 20 %) | Auth | Totaux corrects, statut `EN_ATTENTE` | Idem | ✅ |
| T-07 | Filtrage liste factures par statut | ≥ 5 factures de statuts variés | Liste filtrée correcte | Idem | ✅ |
| T-08 | Soumettre une facture déjà validée | Facture `VALIDEE` | Bouton désactivé / 409 si forcé | Idem | ✅ |
| T-09 | Enregistrement paiement (encaissement) | Facture `VALIDEE` | Statut → `PAYEE`, `dateEncaissement` renseignée | Idem | ✅ |
| T-10 | Téléchargement PDF | Facture existante | PDF généré, lisible, mentions légales OK | Idem | ✅ |
| T-11 | Ajout signature manuscrite | Facture existante | `signatureData` (base64) sauvegardée + intégrée au PDF | Idem | ✅ |
| T-12 | Notification après création facture | USER crée facture | Notification `FACTURE_CREEE` reçue par ADMIN | Idem | ✅ |
| T-13 | Dashboard USER (KPIs) | Auth USER | Cartes affichées avec valeurs cohérentes | Idem | ✅ |
| T-14 | Centre de relance | ≥ 2 factures en retard | Liste triée par ancienneté | Idem | ✅ |
| T-15 | Archives année passée | Factures de N-1 | Liste filtrée par `YearBounds` | Idem | ✅ |
| T-16 | Validation facture par ADMIN | Facture `EN_ATTENTE` | Statut → `VALIDEE` + email + notification USER | Idem | ✅ |
| T-17 | CRUD article (ADMIN) | Catégorie existante | Article créé / mis à jour / supprimé | Idem | ✅ |
| T-18 | CRUD catégorie (ADMIN) | Auth ADMIN | Catégorie créée avec `tauxTva` | Idem | ✅ |
| T-19 | Mise à jour des paramètres société | Auth ADMIN | Logo, ICE, RIB persistés | Idem | ✅ |
| T-20 | Dashboard ADMIN + graphiques | Auth ADMIN | KPIs + Recharts affichés | Idem | ✅ |
| T-21 | Export Excel des factures | Auth | Fichier `.xlsx` téléchargé, colonnes complètes | Idem | ✅ |
| T-22 | Création société (ADMIN) | Auth ADMIN | Société + settings créés, ajoutée à `companyIds` | Idem | ✅ |
| T-23 | Facture en devise EUR | Devise activée | Totaux affichés en EUR + champ `tauxChange` enregistré | Idem | ✅ |
| T-24 | Isolation multi-société | User société A | Données société B invisibles | Idem | ✅ |
| T-25 | Endpoint `/health` accessible sans auth | — | `{ "status": "UP" }` | Idem | ✅ |

### 7.4.2 Tests unitaires backend (JUnit)

| Classe de test | Couverture |
|----------------|-----------|
| `CompanyIsolationTest` | Vérifie qu'aucune fuite de données entre sociétés ne se produit |
| `InvoiceArchiveServiceTest` | Tests d'archivage et de restauration |
| `InvoiceExportServiceTest` | Génération Excel : structure et contenu |
| `InvoiceExportServiceYearFilterTest` | Filtrage par année (bornes incluses) |
| `InvoiceQrPayloadServiceDeviseTest` | Construction du payload QR avec devise |

> Les tests sont exécutés avec `mvn test`. Cible : **≥ 80 % de couverture sur les services critiques**, **100 %** sur `InvoiceCalculationService` (couvert par les 4 méthodes).

### 7.4.3 Tests d'intégration API (Postman + MockMvc)

Une **collection Postman** regroupe :
- Auth + récupération profil
- CRUD complet (clients, articles, catégories)
- Cycle de vie facture : create → preview → submit → validate → payment
- Notifications, dashboard, export
- Multi-société : switch + vérification d'isolation

### 7.4.4 Bilan qualité

| Type de défaut | Identifiés | Corrigés | Reste ouverts |
|----------------|:----------:|:--------:|:-------------:|
| Bug bloquant | 4 | 4 | 0 |
| Bug majeur | 8 | 8 | 0 |
| Bug mineur (UI, libellés) | 14 | 12 | 2 (cosmétiques) |
| Demande d'amélioration UX | 6 | 4 | 2 (V2) |

---

## 7.5 Retour utilisateur et itérations

### 7.5.1 Trois retours utilisateurs documentés

| Utilisateur | Feedback exprimé | Amélioration apportée |
|-------------|------------------|----------------------|
| **Comptable PME (35 ans)** | « La preview du total avant soumission rassure énormément, mais j'aimerais voir le détail des taxes par ligne. » | Ajout de la décomposition TVA par ligne dans le composant preview |
| **Gérant TPE (44 ans)** | « Quand je rejette une facture, je veux comprendre pourquoi 1 mois plus tard. Mettez l'historique. » | Champ `motifRejet` rendu visible + dans le PDF + dans `AdminValidation` |
| **Freelance IT (29 ans)** | « Cool le multi-devise mais je ne vois pas le taux de change utilisé sur le PDF. » | Ajout du taux de change indicatif dans le PDF si `devise ≠ MAD` |

### 7.5.2 Itérations suite aux tests utilisateurs

À l'issue des tests utilisateurs, **6 itérations majeures** ont été appliquées :

1. Simplification de la page `InvoiceCreate` (groupement des champs en sections claires).
2. Renforcement des libellés Yup (messages d'erreur en français explicite).
3. Ajout de tooltips d'aide sur les méthodes de calcul.
4. Refonte de la `Sidebar` pour séparer visuellement section USER et section ADMIN.
5. Amélioration du composant `NotificationMenu` (badge non lus + groupement par jour).
6. Optimisation de la première peinture (lazy-load des pages admin).

---

> *L'application est livrée, testée et améliorée par les retours du terrain. Le dernier chapitre démontre maintenant sa viabilité économique et entrepreneuriale.*
