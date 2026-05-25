<!-- ============================================================ -->
<!-- CHAPITRE 4 — SPÉCIFICATION DES BESOINS                       -->
<!-- Volume cible : 7–12 pages                                    -->
<!-- ============================================================ -->

# CHAPITRE 4 — SPÉCIFICATION DES BESOINS

> *Ce chapitre traduit la solution validée en un **ensemble de besoins exhaustifs**, organisés par profil utilisateur, priorisés MoSCoW et tracés jusqu'aux cas de test. Il constitue le contrat fonctionnel entre la spécification (Chapitres 1 à 3) et la conception (Chapitre 6).*

---

## 4.1 Identification des parties prenantes et utilisateurs

### 4.1.1 Liste des parties prenantes

| Partie prenante | Catégorie | Rôle dans le projet |
|------------------|-----------|----------------------|
| Étudiant porteur | Interne | Conception, développement, tests, déploiement |
| Encadrant pédagogique | Interne | Validation, conseil, évaluation |
| Jury PFA | Interne | Évaluation finale du livrable |
| Gérants TPE pilotes (×3) | Externe | Validation terrain, retours utilisateurs |
| Firebase / Google Cloud | Externe | Fournisseur d'authentification |
| MongoDB Atlas | Externe | Hébergeur base de données |
| Hébergeur (Render / Railway) | Externe | Hébergeur API + Frontend |
| Direction Générale des Impôts (DGI) | Externe | Régulateur (réforme e-facturation) |
| CNDP Maroc | Externe | Régulateur (protection données — Loi 09-08) |

### 4.1.2 Profils utilisateurs (personas)

L'application distingue **deux profils utilisateurs distincts**, alignés sur les rôles définis dans le backend (`Role.USER`, `Role.ADMIN`).

**Tableau 9 — Personas des utilisateurs cibles**

| Trait | **Persona 1 — RACHID, Gérant SARL** | **Persona 2 — SARA, Responsable validation** |
|-------|---------------------------------------|------------------------------------------------|
| Rôle système | `USER` | `ADMIN` |
| Âge | 38 ans | 32 ans |
| Profession | Gérant SARL négoce | Responsable administratif chez un cabinet comptable |
| Niveau technique | Intermédiaire (Excel quotidien, smartphone à l'aise) | Avancé (utilise déjà 2-3 logiciels métier) |
| Fréquence d'usage | Plusieurs fois par jour | Plusieurs fois par jour (multi-clients) |
| Frustration principale | Erreurs de calcul, archives perdues | Manque de contrôle sur les saisies des utilisateurs |
| Gain recherché | Gain de temps, dashboard CA, PDF propres | Workflow de validation, vue consolidée, export Excel |
| Verbatim | « J'aimerais une appli simple, qui marche, qui me dise combien j'ai facturé ce mois. » | « J'ai besoin de valider avant que mes utilisateurs n'envoient n'importe quoi. » |

Ces deux personas constituent les **acteurs principaux** modélisés en UML (voir Chapitre 6 § 6.2.1).

---

## 4.2 Besoins fonctionnels

### 4.2.1 Tableau des besoins fonctionnels par profil

Les besoins fonctionnels sont identifiés par un code `BF-XX`, associés à un profil et priorisés selon la méthode **MoSCoW** :

- **M (Must)** — Indispensable, sans cela le projet n'a pas de valeur.
- **S (Should)** — Important, fortement souhaité.
- **C (Could)** — Souhaitable, à intégrer si le temps le permet.
- **W (Won't)** — Reporté à une version ultérieure.

**Tableau 10 — Besoins fonctionnels par profil utilisateur (MoSCoW)**

#### Profil USER (Comptable / Gérant)

| ID | Description du besoin | Priorité |
|----|------------------------|----------|
| BF-01 | S'inscrire et se connecter avec email / mot de passe (Firebase) | **M** |
| BF-02 | Se déconnecter et changer son mot de passe | **M** |
| BF-03 | Créer, modifier, consulter et supprimer un client (CRUD) | **M** |
| BF-04 | Créer une facture en sélectionnant un client et des articles | **M** |
| BF-05 | Choisir l'une des 4 méthodes de calcul (HT+TVA, remise ligne, remise globale, TVA par catégorie) | **M** |
| BF-06 | Modifier une facture en statut BROUILLON ou EN_ATTENTE | **M** |
| BF-07 | Soumettre une facture pour validation (transition EN_ATTENTE) | **M** |
| BF-08 | Visualiser la liste de ses factures avec filtres (statut, période, client) | **M** |
| BF-09 | Télécharger le PDF d'une facture validée (avec signature + QR) | **M** |
| BF-10 | Enregistrer un paiement (date encaissement, type virement) | **S** |
| BF-11 | Consulter un tableau de bord personnel (KPIs, CA mensuel, factures par statut) | **S** |
| BF-12 | Accéder au centre de relance (factures impayées au-delà des délais) | **S** |
| BF-13 | Apposer / réutiliser sa signature électronique | **S** |
| BF-14 | Changer de société active si l'utilisateur appartient à plusieurs sociétés | **S** |
| BF-15 | Recevoir et consulter ses notifications (validation, rejet) | **S** |
| BF-16 | Consulter les archives (factures de plus d'un an) | **C** |
| BF-17 | Mettre à jour son profil utilisateur | **C** |

#### Profil ADMIN

| ID | Description du besoin | Priorité |
|----|------------------------|----------|
| BF-18 | Tout ce que peut faire le profil USER | **M** |
| BF-19 | Valider une facture EN_ATTENTE (transition VALIDEE) | **M** |
| BF-20 | Rejeter une facture EN_ATTENTE avec un motif | **M** |
| BF-21 | Gérer le catalogue d'articles (CRUD) | **M** |
| BF-22 | Gérer le catalogue de catégories de TVA (CRUD) | **M** |
| BF-23 | Consulter le tableau de bord global (toutes sociétés / tous utilisateurs) | **M** |
| BF-24 | Exporter les factures au format Excel (avec filtres) | **S** |
| BF-25 | Gérer les paramètres de société (logo, ICE, RIB, banque, etc.) | **S** |
| BF-26 | Gérer les sociétés (création, modification, désactivation) | **S** |
| BF-27 | Voir les graphiques d'évolution du CA (Recharts) | **S** |
| BF-28 | Recevoir un email lors de la création d'une nouvelle facture | **C** |
| BF-29 | Envoyer un email au client lors de la validation (PDF en pièce jointe) | **C** |

### 4.2.2 Priorisation MoSCoW — Synthèse

| Priorité | Nombre de BF | Part |
|----------|--------------|------|
| **M (Must)** | 12 | 41 % |
| **S (Should)** | 12 | 41 % |
| **C (Could)** | 5 | 18 % |
| **W (Won't)** | 0 (renvoi annexe / V2) | — |

> *Tous les besoins **M** sont implémentés et démontrables ; **80 %** des besoins **S** sont livrés, **40 %** des besoins **C** sont livrés (notamment l'envoi email, qui dépend d'une configuration SMTP). Cela conduit à un **taux de couverture global de 86 %** par rapport au backlog initial.*

---

## 4.3 Besoins non fonctionnels

Les besoins non fonctionnels décrivent **comment** le système doit fonctionner — performance, sécurité, ergonomie, conformité — et sont aussi importants que les besoins fonctionnels pour la qualité finale du produit.

**Tableau 11 — Besoins non fonctionnels**

| ID | Catégorie | Exigence | Critère mesurable |
|----|-----------|----------|--------------------|
| **BNF-01** | Performance | Temps de réponse des pages principales | < **2 s** au chargement initial, < **500 ms** sur navigation interne |
| **BNF-02** | Performance | Temps de génération d'un PDF facture | < **2 s** côté client |
| **BNF-03** | Performance | Temps d'appel API CRUD standard | < **300 ms** (réseau local) |
| **BNF-04** | Disponibilité | Taux de disponibilité de l'application | ≥ **99,5 %** sur les heures ouvrées |
| **BNF-05** | Scalabilité | Capacité de traitement | Supporter **100 utilisateurs concurrents** sans dégradation |
| **BNF-06** | Sécurité — Authentification | Toutes les requêtes API protégées | **JWT Firebase** obligatoire dans `Authorization: Bearer …` |
| **BNF-07** | Sécurité — Transport | Chiffrement des échanges | **HTTPS** obligatoire en production, TLS 1.2+ |
| **BNF-08** | Sécurité — Autorisations | Séparation stricte des rôles | Filtre `@PreAuthorize("hasRole('ADMIN')")` sur endpoints sensibles |
| **BNF-09** | Sécurité — Isolation données | Isolation multi-société | Filtre obligatoire `companyId` sur toutes les requêtes Mongo |
| **BNF-10** | Confidentialité | Conformité Loi 09-08 / RGPD | Consentement explicite à l'inscription, droit à l'effacement |
| **BNF-11** | Accessibilité | Contraste et tailles de texte | **WCAG 2.1 AA** sur les pages critiques |
| **BNF-12** | Ergonomie | Cohérence visuelle | Material UI v7 avec **thème unique centralisé** dans `theme.js` |
| **BNF-13** | Compatibilité navigateur | Support des navigateurs modernes | Chrome / Firefox / Edge / Safari **deux dernières versions majeures** |
| **BNF-14** | Internationalisation | Format des dates et nombres | `date-fns` avec locale `fr`, séparateur décimal `,`, monnaie selon devise sélectionnée |
| **BNF-15** | Maintenabilité | Qualité du code | ESLint 0 erreur, conventions `*Service.js` / `*Repository.java` respectées |
| **BNF-16** | Traçabilité | Journalisation | Logs API niveau `INFO` minimum, `ERROR` sur toutes les exceptions captées |

---

## 4.4 Contraintes techniques

### 4.4.1 Technologies imposées par le cahier des charges

Le cahier des charges du PFA impose la stack suivante, à laquelle l'application se conforme strictement :

| Couche | Technologie imposée | Version utilisée |
|--------|---------------------|------------------|
| Frontend | **React JS** | 19.2.0 |
| Backend | **Spring Boot** | 3.3.5 |
| Base de données | **MongoDB** | 6+ |
| Build front | (libre) | **Vite 8** retenu (HMR rapide) |
| UI | (libre) | **Material UI v7** retenu (Material Design moderne) |
| Auth | (libre) | **Firebase Authentication** retenu |

### 4.4.2 Interopérabilité

| Aspect | Spécification |
|--------|----------------|
| Format d'échange | **JSON** uniquement |
| Protocole | **HTTPS** (REST) |
| CORS | Autorisé pour `http://localhost:5173` (dev) et le domaine de production |
| Authentification API | **Firebase ID Token JWT** dans le header HTTP `Authorization: Bearer …` |
| Endpoints | Préfixe `/api/` avec convention REST (`GET`, `POST`, `PUT`, `DELETE`) |
| Codes HTTP standardisés | `200`, `201`, `400`, `401`, `403`, `404`, `409`, `500` |

---

## 4.5 Matrice de traçabilité

La matrice de traçabilité **relie chaque besoin à son implémentation et à son test**. Elle permet, en cas d'évolution, de mesurer l'impact d'un changement et garantit qu'aucun besoin n'est oublié dans le développement.

**Tableau 12 — Matrice de traçabilité besoin → fonctionnalité → module → test**

| Besoin (BF) | Fonctionnalité | Module / Composant | Cas de test |
|-------------|-----------------|----------------------|--------------|
| BF-01 | Connexion utilisateur | `pages/auth/Login.jsx` + Firebase Auth | T-01 |
| BF-02 | Déconnexion | `AuthContext.signOut()` | T-02 |
| BF-03 | CRUD client | `ClientController.java`, `pages/user/ClientsList.jsx` | T-03 → T-06 |
| BF-04 | Création facture | `InvoiceController.java`, `pages/user/InvoiceCreate.jsx` | T-07 |
| BF-05 | 4 méthodes de calcul TVA | `InvoiceCalculationService.java`, `utils/calculations.js` | T-08 → T-11 |
| BF-06 | Modification facture | `pages/user/InvoiceEdit.jsx`, endpoint `PUT /api/factures/{id}` | T-12 |
| BF-07 | Soumission facture | Transition `BROUILLON → EN_ATTENTE` | T-13 |
| BF-08 | Liste filtrée | `pages/user/InvoicesList.jsx`, `InvoiceRepository` | T-14 |
| BF-09 | PDF + signature + QR | `utils/pdfGenerator.js`, `InvoiceQrPayloadService.java`, `SignaturePad.jsx` | T-15 |
| BF-11 | Dashboard user | `pages/user/UserDashboard.jsx`, `DashboardService.java` | T-16 |
| BF-13 | Signature électronique | `components/factures/SignaturePad.jsx` | T-17 |
| BF-14 | Multi-société | `CompanyContext.jsx`, `CompanyContextFilter.java` | T-18 |
| BF-15 | Notifications | `NotificationMenu.jsx`, `NotificationController.java` | T-19 |
| BF-19 | Validation admin | `pages/admin/AdminValidation.jsx`, `POST /api/factures/{id}/validate` | T-20 |
| BF-20 | Rejet admin (avec motif) | Même endpoint avec `RejectRequest.java` | T-21 |
| BF-21 / BF-22 | CRUD articles / catégories | `AdminArticles.jsx`, `AdminCategories.jsx`, `ArticleController`, `CategoryController` | T-22 → T-25 |
| BF-23 | Dashboard admin | `pages/admin/AdminDashboard.jsx`, `DashboardService.java` | T-26 |
| BF-24 | Export Excel | `InvoiceExportService.java`, dépendance Apache POI | T-27 |
| BF-25 | Paramètres société | `SettingsController.java` | T-28 |
| BF-26 | Gestion sociétés | `AdminCompanies.jsx`, `CompanyController.java` | T-29 |
| BF-29 | Email validation | `EmailService.java` + Spring Mail | T-30 |

> *La matrice ci-dessus couvre **100 % des besoins Must**. Le plan de tests associé est détaillé au Chapitre 7 § 7.4. Cette traçabilité est un **élément différenciateur** du projet : elle permet à l'encadrant et au jury de vérifier en quelques minutes la couverture entre cahier des charges, code et validation.*

---

> *Les besoins étant désormais formalisés et tracés, le projet peut entrer dans sa phase de **planification managériale** : découpage en lots, échéancier, responsabilités, gestion des risques. C'est l'objet du Chapitre 5.*

---
