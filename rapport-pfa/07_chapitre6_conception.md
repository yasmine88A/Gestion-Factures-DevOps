# Chapitre 6 — Conception du système

> *Ce chapitre est le **plus important du rapport** : il modélise le système avant sa construction. Il s'appuie sur l'architecture 3-tiers React + Spring Boot + MongoDB, sur des diagrammes UML (cas d'utilisation, séquence, classes), sur le modèle documentaire MongoDB et sur les maquettes UX. **Règle d'or : chaque diagramme est suivi d'un paragraphe d'explication.***

---

## 6.1 Architecture globale du système ⚠️ étape obligatoire

### 6.1.1 Architecture logicielle 3-tiers

L'application repose sur une **architecture 3-tiers découplée**, conforme aux bonnes pratiques modernes :

- **Présentation** : React 19 (SPA) avec Material UI, Formik/Yup, React Router, contextes (`AuthContext`, `CompanyContext`, `UIContext`).
- **Logique métier** : Spring Boot 3 organisé en couches **MVC** (`Controller` → `Service` → `Repository`), avec Spring Security pour l'authentification/autorisation, et un filtre Firebase pour valider les ID tokens.
- **Persistance** : MongoDB 6 (modèle documentaire BSON) via **Spring Data MongoDB**, avec une collection par domaine métier.

**Figure 7 — Schéma d'architecture globale (vue annotée)**

```
┌──────────────────────────────────────────────────────────────────┐
│                        NAVIGATEUR (Client)                       │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  React 19 SPA (Vite, MUI v7, Formik/Yup, Recharts)         │  │
│  │  - Pages USER / ADMIN / Auth                               │  │
│  │  - Contexts : AuthContext, CompanyContext, UIContext       │  │
│  │  - Services REST : apiClient.js + *Service.js              │  │
│  │  - jsPDF (génération PDF côté client)                      │  │
│  └────────────────────────────────────────────────────────────┘  │
└────────────────┬──────────────────────────────┬──────────────────┘
                 │ HTTPS                        │ HTTPS
                 │ (Auth: ID Token Firebase)    │
                 ▼                              ▼
   ┌─────────────────────────┐    ┌──────────────────────────────┐
   │   Firebase Auth (Google)│    │ Spring Boot 3 — REST API     │
   │   - Email/Password      │    │ Base : /api/v1               │
   │   - Émet ID Token (JWT) │    │                              │
   └─────────────────────────┘    │ ┌─────────────────────────┐  │
                                  │ │ Security : JWT Firebase │  │
                                  │ │ + Filter X-Company-Id   │  │
                                  │ └────────────┬────────────┘  │
                                  │ ┌────────────▼───────────┐   │
                                  │ │ Controllers (REST)     │   │
                                  │ │ Invoice, Client,       │   │
                                  │ │ Article, Settings,     │   │
                                  │ │ Dashboard, Company...  │   │
                                  │ └────────────┬───────────┘   │
                                  │ ┌────────────▼───────────┐   │
                                  │ │ Services (métier)      │   │
                                  │ │ Calculation, Export,   │   │
                                  │ │ Pdf, QrPayload,        │   │
                                  │ │ Notification, Email    │   │
                                  │ └────────────┬───────────┘   │
                                  │ ┌────────────▼───────────┐   │
                                  │ │ Repositories Mongo     │   │
                                  │ └────────────┬───────────┘   │
                                  └──────────────┼───────────────┘
                                                 ▼
                                  ┌──────────────────────────────┐
                                  │ MongoDB 6                    │
                                  │ users, companies, settings,  │
                                  │ clients, articles,           │
                                  │ categories, factures,        │
                                  │ notifications                │
                                  └──────────────────────────────┘
```

**Explication.** La **Figure 7** présente l'architecture 3-tiers du projet. Le navigateur charge la SPA React qui communique exclusivement avec l'API Spring via HTTPS, en transmettant à chaque appel un **Firebase ID Token** (validé côté serveur par `FirebaseAuthenticationFilter`) et un en-tête `**X-Company-Id`** (intercepté par `CompanyContextFilter`) qui isole les données par société. Spring Boot suit le pattern MVC classique : les `Controllers` orchestrent les requêtes, les `Services` portent la logique métier (calculs, PDF, notifications) et les `Repositories` accèdent à MongoDB. **Aucune** donnée métier ne transite par Firebase, qui n'assure que l'authentification — ce qui réduit le risque de vendor lock-in. Cette architecture couvre les BNF de sécurité (BF-01, BF-02, BF-03) et de performance (multi-société natif).

### 6.1.2 Architecture matérielle / Cloud / Infrastructure


| Composant                       | Production                                       | Développement                              |
| ------------------------------- | ------------------------------------------------ | ------------------------------------------ |
| Frontend React (build statique) | Vercel / Netlify / Render (free tier)            | `vite dev` sur `localhost:5173`            |
| Backend Spring Boot             | Render / Railway / OVH (1 instance, 512 Mo–1 Go) | `mvn spring-boot:run` sur `localhost:8080` |
| MongoDB                         | MongoDB Atlas (M0 free, 512 Mo)                  | Docker Compose `mongo:6` local             |
| Authentification                | Firebase Auth (projet GCP)                       | Même projet (clé Web)                      |
| Email                           | SMTP (Brevo / Mailgun)                           | Mailtrap pour tests                        |
| Domaine + HTTPS                 | Let's Encrypt automatique                        | —                                          |


### 6.1.3 Patterns architecturaux mobilisés

- **Côté Backend** : MVC (Controller / Service / Repository), **DTO** (séparation domaine / contrat API), **Filter Chain** Spring Security, **Singleton** des beans Spring, **Strategy** sur les 4 méthodes de calcul.
- **Côté Frontend** : **SPA** (Single Page Application), **Context API** (état global authentification, société, UI), **Custom Hooks** (`useArticles`, `useClients`, `useInvoices`), **Container / Presentational components**, **Service layer** (`*Service.js`).

---

## 6.2 Modélisation des cas d'utilisation (UML) ⚠️ étape obligatoire

### 6.2.1 Acteurs du système


| Acteur                                    | Rôle                         | Exemples                                              |
| ----------------------------------------- | ---------------------------- | ----------------------------------------------------- |
| **USER (Comptable)**                      | Opérationnel quotidien       | Khadija — saisit clients, factures, suit paiements    |
| **ADMIN (Gérant)**                        | Supervision + validation     | Hicham — valide, gère articles, voit dashboard global |
| **Système externe — Firebase Auth**       | Authentifie les utilisateurs | Email/password                                        |
| **Système externe — Service mail (SMTP)** | Envoie les emails clients    | À la validation d'une facture                         |


### 6.2.2 Diagramme global des cas d'utilisation

**Figure 8 — Diagramme global des cas d'utilisation**

```
                                          ┌─────────────────────────┐
                                          │  Application Facturation │
                                          └─────────────────────────┘
                                                      │
       ┌───────────────────────────────────┬──────────┴──────────────────────────────────┐
       │                                   │                                              │
       │   USER (Comptable)                │   ADMIN (Gérant)                             │
       │                                   │                                              │
       │  • S'authentifier                 │  • S'authentifier                            │
       │  • Choisir la société active      │  • Choisir la société active                 │
       │  • Gérer ses clients              │  • Gérer ses clients                         │
       │  • Créer / modifier facture       │  • Créer / modifier facture                  │
       │  • Soumettre pour validation      │  • Valider / rejeter une facture             │
       │  • Enregistrer un paiement        │  • Gérer articles et catégories              │
       │  • Générer le PDF                 │  • Gérer paramètres société + logo           │
       │  • Signer la facture              │  • Gérer les sociétés                        │
       │  • Voir son dashboard             │  • Voir le dashboard global + graphiques     │
       │  • Voir les notifications         │  • Exporter en Excel                         │
       │  • Centre de relance              │                                              │
       │  • Archives                       │                                              │
       │                                   │                                              │
       └───────────────────────┬───────────┘                                              │
                               │                                                          │
                               ▼                                                          │
              ┌─────────────────────────────┐    ┌─────────────────────────────┐         │
              │   Firebase Auth (externe)   │    │ Service mail SMTP (externe) │◄────────┘
              │   (Authentifie utilisateur) │    │ (Envoi mail validation)     │
              └─────────────────────────────┘    └─────────────────────────────┘
```

**Explication.** La **Figure 8** montre que **USER et ADMIN partagent un socle commun** (auth, client, création/modification facture) mais que **les actions sensibles** (validation, gestion des référentiels, dashboard global, multi-société) sont **réservées au rôle ADMIN**. Les deux systèmes externes — Firebase Auth et le service SMTP — sont identifiés comme **dépendances explicites**, ce qui permet de prévoir leur substitution éventuelle (cf. risque R07).

### 6.2.3 Description textuelle de 3 cas d'utilisation principaux

#### CU-01 — Créer une facture


| Élément              | Contenu                                                                                                                                                                                                                                                                                                                                                                                                               |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Acteur principal** | USER                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Préconditions**    | Utilisateur authentifié, société active sélectionnée, au moins un client et un article existants                                                                                                                                                                                                                                                                                                                      |
| **Flux principal**   | 1. L'utilisateur clique sur « Nouvelle facture » 2. Il sélectionne un client 3. Il ajoute une ou plusieurs lignes (article + qté + prix) 4. Il choisit la méthode de calcul (1 à 4) + la devise 5. Le système calcule preview HT / TVA / TTC (`POST /factures/preview`) 6. L'utilisateur soumet → `POST /factures` 7. Le système attribue un numéro séquentiel, statut `EN_ATTENTE`, et envoie une notification ADMIN |
| **Flux alternatif**  | 4a. Si méthode 4 (TVA par catégorie) → utiliser le taux de TVA de la catégorie de chaque article                                                                                                                                                                                                                                                                                                                      |
| **Flux d'exception** | 6a. Si validation Yup échoue → afficher les erreurs 6b. Si l'API renvoie 400 → afficher snackbar erreur                                                                                                                                                                                                                                                                                                               |
| **Postconditions**   | Facture en base avec statut `EN_ATTENTE`, notification créée pour ADMIN                                                                                                                                                                                                                                                                                                                                               |


#### CU-02 — Valider / rejeter une facture (ADMIN)


| Élément              | Contenu                                                                                                                                                                                                                                                                                                                                                               |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Acteur principal** | ADMIN                                                                                                                                                                                                                                                                                                                                                                 |
| **Préconditions**    | Connecté, rôle ADMIN, facture en statut `EN_ATTENTE`                                                                                                                                                                                                                                                                                                                  |
| **Flux principal**   | 1. L'admin ouvre la page `/admin/validation` 2. Il consulte la liste filtrée des factures en attente 3. Il ouvre une facture, vérifie le contenu 4a. **Valider** → `PATCH /factures/{id}/validate` → statut `VALIDEE` 4b. **Rejeter** → saisit motif → `PATCH /factures/{id}/reject` → statut `REJETEE` 5. Notification au USER créateur (et email client si VALIDEE) |
| **Flux alternatif**  | Le statut peut ensuite passer à `PAYEE` par enregistrement de paiement                                                                                                                                                                                                                                                                                                |
| **Flux d'exception** | Si la facture n'est plus `EN_ATTENTE` (déjà traitée par un autre admin) → 409 Conflict                                                                                                                                                                                                                                                                                |
| **Postconditions**   | Statut à jour, notifications envoyées, log d'audit (`validatedByAdmin`, `dateValidation`)                                                                                                                                                                                                                                                                             |


#### CU-03 — Générer le PDF avec signature et QR


| Élément              | Contenu                                                                                                                                                                                                                                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Acteur principal** | USER                                                                                                                                                                                                                                                                                                          |
| **Préconditions**    | Facture existante (n'importe quel statut), signature optionnelle                                                                                                                                                                                                                                              |
| **Flux principal**   | 1. L'utilisateur ouvre `InvoiceDetail` 2. Il clique sur « Télécharger PDF » 3. Le composant `pdfGenerator.js` construit le document jsPDF 4. Si une signature est enregistrée, elle est insérée dans le PDF 5. Un QR code est généré avec l'URL/JSON `qrPayload` 6. Le navigateur déclenche le téléchargement |
| **Flux alternatif**  | Si l'utilisateur souhaite signer avant : `SignaturePad.jsx` → `PATCH /factures/{id}/signature`                                                                                                                                                                                                                |
| **Flux d'exception** | Erreur génération PDF → snackbar + bouton retry                                                                                                                                                                                                                                                               |
| **Postconditions**   | Fichier PDF téléchargé, sans modification de la facture                                                                                                                                                                                                                                                       |


---

## 6.3 Modélisation dynamique

### 6.3.1 Diagramme de séquence — Création de facture (CU-01)

**Figure 9 — Diagramme de séquence : création d'une facture**

```
USER          React (InvoiceCreate)      apiClient        Spring API           InvoiceCalcSvc    MongoDB     NotificationSvc
 │                  │                        │                  │                      │             │             │
 │ Saisit formulaire│                        │                  │                      │             │             │
 │─────────────────►│                        │                  │                      │             │             │
 │                  │  POST /factures/preview │                 │                      │             │             │
 │                  │───────────────────────►│                 │                      │             │             │
 │                  │                        │ ───────────────►│ calculer()          │             │             │
 │                  │                        │                  │─────────────────────►│             │             │
 │                  │                        │                  │◄─── totaux ─────────│             │             │
 │                  │◄────── preview JSON ───│◄────────────────│                      │             │             │
 │ Voit preview     │                        │                  │                      │             │             │
 │ Clique Soumettre │                        │                  │                      │             │             │
 │─────────────────►│  POST /factures        │                 │                      │             │             │
 │                  │───────────────────────►│ ───────────────►│ saveInvoice()        │             │             │
 │                  │                        │                  │─────────────────────►│             │             │
 │                  │                        │                  │ insert factures      │────────────►│             │
 │                  │                        │                  │◄──── _id ────────────│◄────────────│             │
 │                  │                        │                  │ create notif ADMIN   │             │             │
 │                  │                        │                  │────────────────────────────────────────────────►│
 │                  │◄────── 201 Created ────│                  │                      │             │             │
 │ Toast succès     │                        │                  │                      │             │             │
```

**Explication.** La **Figure 9** illustre la création d'une facture en deux étapes : un appel `**/preview`** non persistant (qui valide les calculs avant soumission) et un appel `**POST /factures**` qui persiste la facture et déclenche la notification destinée à l'administrateur. Cette séparation respecte le **principe Idempotence / Safety** des appels REST : le preview n'a pas d'effet de bord, ce qui permet à l'utilisateur d'ajuster les lignes sans polluer la base. La logique de calcul est centralisée dans `InvoiceCalculationService` côté serveur (source de vérité), tandis qu'un calcul équivalent côté React (`calculations.js`) sert uniquement à l'affichage instantané.

### 6.3.2 Diagramme de séquence — Authentification + initialisation session

```
USER         Login.jsx       Firebase Auth        AuthContext     apiClient      /users/me     /companies
 │              │                  │                   │              │              │             │
 │ email/pwd    │                  │                   │              │              │             │
 │─────────────►│                  │                   │              │              │             │
 │              │ signInWithEmail()│                   │              │              │             │
 │              │─────────────────►│                   │              │              │             │
 │              │◄──── User + IdToken ─────────────────│              │              │             │
 │              │                                      │              │              │             │
 │              │ onAuthStateChanged()                 │              │              │             │
 │              │─────────────────────────────────────►│              │              │             │
 │              │                                      │ getIdToken() │              │             │
 │              │                                      │─────────────►│              │             │
 │              │                                      │              │ GET /users/me│             │
 │              │                                      │              │─────────────►│             │
 │              │                                      │              │◄── profil ───│             │
 │              │                                      │              │ GET /companies             │
 │              │                                      │              │───────────────────────────►│
 │              │                                      │              │◄── companies ──────────────│
 │              │ Navigate(/dashboard)                 │              │              │             │
 │◄─────────────│                                      │              │              │             │
```

**Explication.** Le **Login** délègue l'authentification à Firebase, puis l'`**AuthContext`** récupère le profil métier côté API (`/users/me`) et la liste des sociétés accessibles (`/companies`). Cette double étape est nécessaire : Firebase ne connaît que l'utilisateur (UID + email), tandis que le rôle, les sociétés accessibles et la société active sont **propres au domaine métier** et donc stockés dans MongoDB. Cette séparation est conforme au choix architectural « Firebase = authentification seulement ».

### 6.3.3 Diagramme d'activité — Workflow de validation d'une facture

```
           ┌────────────────────────┐
           │  Facture créée         │
           │  (statut EN_ATTENTE)   │
           └───────────┬────────────┘
                       ▼
              ┌────────────────┐
              │ Admin consulte │
              └────────┬───────┘
                       │
            ┌──────────┴───────────┐
            │                      │
            ▼                      ▼
   ┌────────────────┐    ┌─────────────────┐
   │ Décision OK ?  │    │ Motif de rejet  │
   └──────┬─────────┘    └────────┬────────┘
          │ oui                   │
          ▼                       ▼
   ┌────────────────┐    ┌─────────────────┐
   │  VALIDEE       │    │  REJETEE        │
   │  + email client│    │  + notif USER   │
   └──────┬─────────┘    └─────────────────┘
          ▼
   ┌────────────────┐
   │ Paiement reçu ?│
   └──────┬─────────┘
          │ oui
          ▼
   ┌────────────────┐
   │  PAYEE         │
   └────────────────┘
```

---

## 6.4 Modélisation statique

### 6.4.1 Diagramme de classes (multiplicités obligatoires)

**Figure 10 — Diagramme de classes / Document Model MongoDB**

```
                         ┌────────────────────────┐
                         │       Company          │
                         │────────────────────────│
                         │ - id : String          │
                         │ - raisonSociale : Str  │
                         │ - ice : String         │
                         │ - adresse : String     │
                         │ - deviseDefaut : Devise│
                         │ - createdAt : Date     │
                         └────────────────────────┘
                            ▲             ▲
                            │ 1..*        │ 1..1
                            │             │
              ┌─────────────┴───┐  ┌──────┴───────────────┐
              │     User        │  │     Settings         │
              │─────────────────│  │──────────────────────│
              │ - id (Firebase) │  │ - companyId : String │
              │ - email : Str   │  │ - nomSociete : Str   │
              │ - nom : Str     │  │ - logoUrl : Str      │
              │ - role : Role   │  │ - rc, ice, rib : Str │
              │ - companyIds[]  │  │ - delaiPaiement : Nb │
              │ - activeCompany │  │ - deviseDefaut : Dev │
              └─────────────────┘  └──────────────────────┘
                       │
                       │ 1..*
                       ▼
              ┌────────────────────────┐         ┌──────────────────────┐
              │       Client           │ 1     * │      Invoice         │
              │────────────────────────│◄────────│──────────────────────│
              │ - id : ObjectId        │         │ - id : ObjectId      │
              │ - nom : String         │         │ - numero : String    │
              │ - email : String       │         │ - dateCreation : Date│
              │ - tel : String         │         │ - clientId : ObjId   │
              │ - adresse : String     │         │ - methodeCalcul:1..4 │
              │ - createdBy : Str(UID) │         │ - articles[]         │
              │ - companyId : String   │         │ - totalHt/tva/ttc : Nb│
              └────────────────────────┘         │ - statut : Statut    │
                                                 │ - signatureData : Str│
                                                 │ - qrPayload : String │
                                                 │ - devise : Devise    │
                                                 │ - companyId : String │
                                                 └──────────┬───────────┘
                                                            │ 1..*
                                                            ▼
                                                 ┌──────────────────────┐
                                                 │   InvoiceLine        │
                                                 │──────────────────────│
                                                 │ - articleId : ObjId? │
                                                 │ - designation : Str  │
                                                 │ - qte : Number       │
                                                 │ - prixUnitaire : Nb  │
                                                 │ - remise : Number    │
                                                 │ - totalLigne : Nb    │
                                                 │ - categorieId : ObjId│
                                                 └──────────┬───────────┘
                                                            │ 0..1
                                                            ▼
        ┌──────────────────────┐  1   *      ┌──────────────────────────┐
        │    Category          │◄────────────│      Article             │
        │──────────────────────│             │──────────────────────────│
        │ - id : ObjectId      │             │ - id : ObjectId          │
        │ - nom : String       │             │ - designation : String   │
        │ - tauxTva : Number   │             │ - prixUnitaire : Number  │
        │ - companyId : String │             │ - categorieId : ObjId    │
        └──────────────────────┘             │ - companyId : String     │
                                             └──────────────────────────┘

       ┌─────────────────────────┐
       │   Notification          │   * → 1   referenced via factureId / userId
       │─────────────────────────│
       │ - id : ObjectId         │
       │ - userId : String       │
       │ - type : NotifType      │
       │ - factureId : ObjectId  │
       │ - message : String      │
       │ - lu : Boolean          │
       │ - createdAt : Date      │
       └─────────────────────────┘

  <<enum>> Role       : USER, ADMIN
  <<enum>> Statut     : BROUILLON, EN_ATTENTE, VALIDEE, PAYEE, REJETEE
  <<enum>> Devise     : MAD, EUR, USD
  <<enum>> NotifType  : FACTURE_CREEE, FACTURE_VALIDEE, FACTURE_REJETEE
```

**Explication.** La **Figure 10** rend visible la **structure documentaire MongoDB** sous forme UML. Les multiplicités sont explicites : un `Client` peut être référencé par plusieurs `Invoice` (1..*), une `Invoice` contient une liste **embarquée** de `InvoiceLine` (1..*), chaque `InvoiceLine` référence optionnellement un `Article` (0..1) qui appartient à une `Category` (1..1). Le champ `**companyId`** apparaît dans toutes les collections « propriétaires » : c'est la clé d'isolation multi-société, vérifiée systématiquement par `CompanyContextFilter`. Ce diagramme couvre directement les besoins **BF-04 à BF-09**, **BF-15** à **BF-17** et **BF-22**.

### 6.4.2 Modèle documentaire MongoDB

Les principales **collections** sont :


| Collection      | Document type  | Champs clés                                                                                                                     |
| --------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `users`         | `User`         | `_id` (Firebase UID), `email`, `role`, `companyIds[]`, `activeCompanyId`                                                        |
| `companies`     | `Company`      | `_id`, `raisonSociale`, `ice`, `deviseDefaut`                                                                                   |
| `settings`      | `Settings`     | `companyId`, `logoUrl`, `delaiPaiementJours`, `deviseDefaut`                                                                    |
| `clients`       | `Client`       | `companyId`, `nom`, `email`, `tel`, `adresse`, `createdBy`                                                                      |
| `categories`    | `Category`     | `companyId`, `nom`, `tauxTva`                                                                                                   |
| `articles`      | `Article`      | `companyId`, `designation`, `prixUnitaire`, `categorieId`                                                                       |
| `factures`      | `Invoice`      | `companyId`, `numero`, `clientId`, `articles[]` (embarqué), `statut`, `totalHt/tva/ttc`, `signatureData`, `qrPayload`, `devise` |
| `notifications` | `Notification` | `userId`, `type`, `factureId`, `lu`, `createdAt`                                                                                |


**Index principaux** :

- `companies._id` (PK), `companies.raisonSociale`
- `factures` : `companyId + numero` (composé unique), `companyId + statut`, `companyId + createdBy`, `companyId + clientId`, `dateCreation`
- `notifications` : `userId + lu`, `createdAt`
- `users.email` (unique)
- `articles.categorieId`, `clients.email`

> *Le choix d'**embarquer** les lignes (`InvoiceLine`) dans le document `Invoice` est conforme aux best practices MongoDB : les lignes n'ont pas de vie autonome, sont lues 100 % du temps avec leur facture et leur cardinalité reste bornée (≤ ~ 200).*

### 6.4.3 Dictionnaire de données (extrait `factures`)


| Champ                           | Type                | Description                                              | Contraintes          |
| ------------------------------- | ------------------- | -------------------------------------------------------- | -------------------- |
| `_id`                           | ObjectId            | Identifiant MongoDB                                      | Auto                 |
| `numero`                        | String              | Numéro lisible (ex. `FAC-2026-0001`)                     | Unique par société   |
| `dateCreation`                  | Date                | Date de création                                         | Auto à `now()`       |
| `clientId`                      | ObjectId            | Référence `clients`                                      | Required             |
| `articles[]`                    | Array `InvoiceLine` | Lignes de facture                                        | `≥ 1` ligne          |
| `methodeCalcul`                 | Number (1–4)        | Méthode TVA / remise                                     | `∈ {1,2,3,4}`        |
| `remiseGlobale`                 | Number              | % méthode 3                                              | `0 ≤ x ≤ 100`        |
| `totalHt`, `tva`, `totalTtc`    | Number              | Totaux calculés serveur                                  | Required             |
| `statut`                        | String enum         | `BROUILLON`, `EN_ATTENTE`, `VALIDEE`, `PAYEE`, `REJETEE` | Required             |
| `dateDepot`, `dateEncaissement` | Date                | Suivi paiement                                           | Optionnel            |
| `validatedByAdmin`              | String (UID)        | Audit                                                    | Renseigné si VALIDEE |
| `dateValidation`                | Date                | Audit                                                    | Renseigné si VALIDEE |
| `motifRejet`                    | String              | Justification rejet                                      | Renseigné si REJETEE |
| `createdBy`                     | String (UID)        | Auteur                                                   | Required             |
| `signatureData`                 | String base64       | PNG signature manuscrite                                 | Optionnel            |
| `qrPayload`                     | String              | URL ou JSON encodé                                       | Optionnel            |
| `devise`                        | Enum                | `MAD`, `EUR`, `USD`                                      | Défaut `MAD`         |
| `tauxChange`                    | Number              | Taux vs MAD                                              | Optionnel            |
| `companyId`                     | String              | Société propriétaire                                     | Required, indexé     |


---

## 6.5 Maquettes UX / UI ⚠️ étape obligatoire (placée dans le Ch.6, pas le Ch.7)

### 6.5.1 Wireframes des interfaces principales

**Figure 11 — Wireframe du tableau de bord USER**

```
┌──────────────────────────────────────────────────────────────────┐
│  [Logo]   Société : [Euro Services ▼]      🔔 (2)   Khadija ⌄  │
├──────────────────────────────────────────────────────────────────┤
│ ┌─────────┐ │  Mon tableau de bord                              │
│ │SIDEBAR  │ │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐    │
│ │Dashboard│ │  │CA mois │ │Factures│ │En att. │ │Retards │    │
│ │Factures │ │  │ 24 500 │ │  12    │ │   3    │ │  2     │    │
│ │Clients  │ │  │  MAD   │ │ saisies│ │valid.  │ │ relance│    │
│ │Relance  │ │  └────────┘ └────────┘ └────────┘ └────────┘    │
│ │Archives │ │                                                   │
│ │Profil   │ │  Graphique : CA des 6 derniers mois              │
│ │─────────│ │  ▁▂▃▅▆▇                                          │
│ │ Admin ▼ │ │                                                   │
│ │Validate │ │  Top 5 clients  |  Factures récentes              │
│ │Articles │ │  ─────────────  |  ──────────────────             │
│ │Catégo.  │ │  1. Client A    |  FAC-2026-0010 - EN_ATTENTE     │
│ │Companies│ │  2. Client B    |  FAC-2026-0009 - VALIDEE        │
│ └─────────┘ │  ...            |  ...                            │
└──────────────────────────────────────────────────────────────────┘
```

**Explication.** Le wireframe ci-dessus illustre la **mise en page Material UI** retenue : sidebar fixe à gauche, app-bar en haut avec le sélecteur de société, le menu notifications et le menu utilisateur, et un contenu central organisé en **cartes KPI + graphique + tableaux**. Cette structure est répliquée sur toutes les pages internes pour assurer la cohérence et minimiser la charge cognitive.

### 6.5.2 Maquettes principales

**Figure 12 — Maquette haute fidélité : liste des factures**

```
┌──────────────────────────────────────────────────────────────────┐
│  Mes factures                                  [+ Nouvelle]      │
├──────────────────────────────────────────────────────────────────┤
│  [Statut ▼] [Du ___ Au ___] [Client ▼] [Devise ▼] [🔎 Rechercher]│
├──────────────────────────────────────────────────────────────────┤
│  N°            Date        Client           TTC      Statut  ⋮  │
│  FAC-2026-001  23/05/2026  Client SA      10 200    🟢 VAL  ... │
│  FAC-2026-002  24/05/2026  Sigma SARL      5 400    🟡 EN_AT... │
│  FAC-2026-003  25/05/2026  Atlas SARL     12 880    🔴 REJ  ... │
│  ...                                                              │
│                                          [< 1 2 3 ... 12 >]       │
└──────────────────────────────────────────────────────────────────┘
```

### 6.5.3 Principes UX retenus

- **Cohérence visuelle** : thème unique navy/or (`src/theme/theme.js`).
- **Feedback systématique** : Snackbar pour chaque action critique (succès, erreur).
- **Validation en temps réel** : Formik + Yup avec affichage inline des erreurs.
- **Responsive design** : grille MUI fluide, sidebar transformable en drawer mobile.
- **Accessibilité** : contraste suffisant, labels associés, navigation clavier.
- **Performance perçue** : skeleton loaders + optimistic UI sur les opérations rapides.
- **Onboarding implicite** : page d'inscription claire, dashboard pré-chargé avec données.

---

> *Le système est conçu, modélisé et maquetté. Le chapitre suivant entre dans la phase de **réalisation concrète** : stack justifiée, sprints exécutés, captures d'écran de l'application, plan de tests et retours utilisateurs.*

