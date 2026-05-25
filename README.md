# Gestion des factures — PFA V2

Application web de **gestion de facturation** pour PME : création et suivi de factures, gestion des clients et du catalogue, validation administrative, tableaux de bord, export PDF/Excel, notifications et **multi-société / multi-devise**.

**Stack :** React 19 · Spring Boot 3 · MongoDB · Firebase Authentication

---

## Sommaire

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Architecture](#architecture)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Comptes et rôles](#comptes-et-rôles)
- [Workflow des factures](#workflow-des-factures)
- [Multi-société et multi-devise](#multi-société-et-multi-devise)
- [Structure du projet](#structure-du-projet)
- [API REST](#api-rest)
- [Docker](#docker)
- [Tests](#tests)
- [Scripts utiles](#scripts-utiles)
- [Documentation complémentaire](#documentation-complémentaire)

---

## Aperçu

Le projet est un **monorepo** composé de deux applications :

| Composant | Dossier | Rôle |
|-----------|---------|------|
| **Frontend** | `gestion-factures/` | Interface React (Vite + Material UI) |
| **Backend** | `facturation-api/` | API REST Spring Boot + MongoDB |

L'authentification est déléguée à **Firebase Auth** (email / mot de passe). Toutes les données métier (clients, factures, articles, etc.) transitent par l'**API Spring Boot**, qui vérifie le token Firebase à chaque requête.

> **V2** : Firebase Realtime Database, JSON Server et `db.json` ne sont plus utilisés.

---

## Fonctionnalités

### Espace utilisateur (USER)

| Module | Description |
|--------|-------------|
| **Dashboard** | KPIs personnels, progression des paiements, factures récentes |
| **Clients** | CRUD clients avec recherche et filtres |
| **Factures** | Création, édition, détail, 4 méthodes de calcul, choix de la devise |
| **PDF & signature** | Génération PDF côté client (jsPDF), signature manuscrite, QR code JSON |
| **Paiements** | Suivi dépôt, encaissement, virement |
| **Relances** | Centre de relance pour factures en retard |
| **Archives** | Consultation et export des factures par année |
| **Profil** | Informations du compte connecté |
| **Notifications** | Alertes workflow (création, validation, rejet) |

### Espace administrateur (ADMIN)

Toutes les fonctionnalités USER, plus :

| Module | Description |
|--------|-------------|
| **Dashboard admin** | Statistiques globales, graphiques (Recharts) |
| **Sociétés** | CRUD sociétés, sélecteur multi-société dans la navbar |
| **Articles & catégories** | Catalogue avec taux TVA par catégorie |
| **Validation** | Approuver ou rejeter les factures en attente |
| **Export Excel** | Export des factures (filtres par statut, année) |
| **Email client** | Envoi automatique à la validation (si SMTP configuré) |

### Méthodes de calcul des factures

| # | Nom | Formule |
|---|-----|---------|
| 1 | Simple HT + TVA | `TTC = Σ(qté × prix) × 1,20` |
| 2 | Remise par ligne | `ligne = (qté × prix) × (1 − remise%)` puis TVA 20 % |
| 3 | Remise globale | `TTC = (HT − remise globale %) + TVA` |
| 4 | TVA par catégorie | Taux TVA hérité de la catégorie de l'article |

Le calcul est effectué côté **API** (`InvoiceCalculationService`) avec un aperçu temps réel côté front (`calculations.js`).

---

## Architecture

```
┌─────────────────┐     Bearer JWT      ┌──────────────────────┐
│  React (Vite)   │ ──────────────────► │  Spring Boot API     │
│  localhost:5173 │   X-Company-Id      │  localhost:8080      │
└────────┬────────┘                     └──────────┬───────────┘
         │                                         │
         │ Firebase Auth                           │ Spring Data
         ▼                                         ▼
┌─────────────────┐                     ┌──────────────────────┐
│  Firebase Auth  │                     │  MongoDB             │
│  (ID Token)     │                     │  localhost:27017     │
└─────────────────┘                     └──────────────────────┘
```

**Flux d'authentification :**

1. L'utilisateur se connecte via Firebase Auth (front).
2. Le front récupère un **ID Token** Firebase.
3. Chaque appel API inclut `Authorization: Bearer <token>`.
4. L'API vérifie le token via Firebase Admin SDK et charge le profil MongoDB (`users`).
5. Le header `X-Company-Id` active le contexte multi-société (`CompanyContextFilter`).

---

## Prérequis

| Outil | Version |
|-------|---------|
| Node.js | 18+ |
| Java | 17+ |
| Maven | 3.9+ |
| MongoDB | 7 (local ou Docker) |
| Compte Firebase | Auth email/mot de passe activé |

---

## Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/mohcinekh1/Gestion-factures.git
cd Gestion-factures
```

### 2. Démarrer MongoDB

```bash
docker compose up mongo -d
```

MongoDB écoute sur `mongodb://localhost:27017/facturation`.

### 3. Configurer Firebase

**Console Firebase :**

1. Créer un projet (ou utiliser un existant).
2. Activer **Authentication → Email/Password**.
3. Récupérer la config web (API Key, Auth Domain, Project ID…).
4. Générer une **clé de compte de service** : Paramètres → Comptes de service → Générer une nouvelle clé privée.

**Côté API :**

```bash
# Copier le JSON téléchargé vers :
facturation-api/src/main/resources/firebase-service-account.json
```

> Ce fichier est ignoré par Git. Un modèle est disponible dans `firebase-service-account.json.example`.

### 4. Démarrer l'API Spring Boot

```bash
cd facturation-api
mvn spring-boot:run
```

Vérification : [http://localhost:8080/api/health](http://localhost:8080/api/health)

Au premier démarrage, l'API :
- **seed** des catégories, articles et paramètres de démo (`DataInitializer`) ;
- **migre** les données vers le modèle multi-société (`CompanyMigrationRunner`) ;
- crée une 2ᵉ société démo « Euro Services SARL » (devise EUR).

### 5. Démarrer le frontend

```bash
cd gestion-factures
cp .env.example .env
# Renseigner les variables Firebase (voir section Configuration)
npm install
npm run dev
```

Application : [http://localhost:5173](http://localhost:5173)

En développement, Vite proxyfie `/api` vers `http://localhost:8080` (utile pour le scan QR depuis un téléphone sur le réseau local).

---

## Configuration

### Frontend — `gestion-factures/.env`

```env
# API (optionnel en dev grâce au proxy Vite)
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_PUBLIC_APP_URL=http://localhost:5173

# Firebase Auth (obligatoire)
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

### Backend — variables d'environnement

| Variable | Défaut | Description |
|----------|--------|-------------|
| `SPRING_DATA_MONGODB_URI` | `mongodb://localhost:27017/facturation` | URI MongoDB |
| `SERVER_PORT` | `8080` | Port HTTP |
| `APP_CORS_ORIGINS` | `http://localhost:5173` | Origines CORS autorisées |
| `FIREBASE_SERVICE_ACCOUNT` | `classpath:firebase-service-account.json` | Chemin du compte de service |
| `MAIL_ENABLED` | `false` | Activer l'envoi d'emails |
| `MAIL_HOST` | `smtp.gmail.com` | Serveur SMTP |
| `MAIL_PORT` | `587` | Port SMTP |
| `MAIL_USER` | — | Identifiant SMTP |
| `MAIL_PASSWORD` | — | Mot de passe / app password |
| `MAIL_FROM` | — | Adresse expéditeur |

Pour la configuration mail locale, copier `application-local.yml.example` vers `application-local.yml` dans `facturation-api/src/main/resources/`.

---

## Comptes et rôles

| Rôle | Accès |
|------|-------|
| `USER` | Espace utilisateur (clients, factures, relances, archives) |
| `ADMIN` | Espace admin + validation, sociétés, export global |

**Créer un compte :**

1. S'inscrire via `/register` dans l'application.
2. Au premier login, l'API crée automatiquement le profil MongoDB avec le rôle `USER`.

**Promouvoir un administrateur** (MongoDB) :

```javascript
// mongosh — remplacer FIREBASE_UID par l'UID Firebase du compte
use facturation
db.users.updateOne(
  { _id: "FIREBASE_UID" },
  { $set: { role: "ADMIN" } }
)
```

L'UID Firebase est visible dans la console Firebase (Authentication → Utilisateurs) ou dans le profil une fois connecté.

---

## Workflow des factures

```
BROUILLON ──► EN_ATTENTE ──► PAYEE
                    │
                    └──► REJETEE (avec motif)
```

| Statut | Description |
|--------|-------------|
| `BROUILLON` | Facture en cours de rédaction |
| `EN_ATTENTE` | Soumise, en attente de validation admin |
| `PAYEE` | Validée par l'admin (email client optionnel) |
| `REJETEE` | Refusée avec motif |
| `VALIDEE` | Statut réservé (legacy) |

**Actions disponibles :**

- **User** : créer, modifier (si `EN_ATTENTE`), enregistrer paiement, signer, télécharger PDF.
- **Admin** : valider (`PATCH /factures/{id}/validate`), rejeter (`PATCH /factures/{id}/reject`), export Excel.

---

## Multi-société et multi-devise

### Multi-société

Chaque entité métier (client, facture, article, catégorie, paramètres) est rattachée à une **société** via `companyId`.

- Le front envoie `X-Company-Id` sur chaque requête (sélecteur dans la navbar).
- L'utilisateur ne voit que les sociétés auxquelles il est affecté (`user.companyIds`).
- Les admins accèdent à toutes les sociétés.
- Numérotation des factures **unique par société**.

### Multi-devise

Devises supportées : **MAD**, **EUR**, **USD**.

- Devise par défaut configurable par société.
- Devise sélectionnable à la création de chaque facture.
- Propagation dans PDF, QR code JSON et export Excel.

---

## Structure du projet

```
facturation/
├── gestion-factures/              # Frontend React
│   ├── src/
│   │   ├── components/            # UI réutilisable (layout, factures, dashboard…)
│   │   ├── contexts/              # AuthContext, CompanyContext, UIContext
│   │   ├── hooks/                 # useClients, useInvoices, useArticles
│   │   ├── pages/
│   │   │   ├── auth/              # Login, Register
│   │   │   ├── user/              # Dashboard, clients, factures, archives…
│   │   │   └── admin/             # Dashboard, sociétés, articles, validation
│   │   ├── routes/                # PrivateRoute, AdminRoute
│   │   ├── services/              # apiClient + services métier (*Service.js)
│   │   ├── theme/                 # Thème MUI (navy / or)
│   │   └── utils/                 # calculations, pdfGenerator, qrcodeHelper…
│   ├── .env.example
│   └── vite.config.js             # Proxy /api → Spring Boot
│
├── facturation-api/               # Backend Spring Boot
│   ├── src/main/java/ma/facturation/
│   │   ├── config/                # Security, CORS, Firebase, seed, migration
│   │   ├── controller/            # REST controllers
│   │   ├── dto/                   # Request / Response objects
│   │   ├── model/                 # Entités MongoDB
│   │   ├── repository/            # Spring Data MongoDB
│   │   ├── security/              # Firebase filter, CompanyContext
│   │   └── service/               # Logique métier
│   ├── src/test/                  # Tests unitaires
│   └── Dockerfile
│
├── phases/                        # Guides de réalisation par phase
├── docker-compose.yml             # MongoDB + API (optionnel)
├── PROJECT_CONTEXT.md             # Contexte technique détaillé
└── README.md
```

---

## API REST

Base URL : `http://localhost:8080/api/v1`

Toutes les routes (sauf `/api/health`) requièrent un token Firebase valide.

| Ressource | Endpoints principaux |
|-----------|---------------------|
| **Santé** | `GET /api/health` |
| **Utilisateurs** | `GET /users/me`, `POST /users`, `PATCH /users/me/active-company` |
| **Sociétés** | `GET/POST/PUT/DELETE /companies` |
| **Clients** | CRUD `/clients` |
| **Articles** | CRUD `/articles` |
| **Catégories** | CRUD `/categories` |
| **Paramètres** | `GET/PUT /settings` |
| **Factures** | CRUD `/factures`, `POST /factures/preview`, `GET /factures/next-numero` |
| | `PATCH /factures/{id}/validate`, `/reject`, `/payment`, `/signature` |
| | `GET /factures/export`, `/archive/{year}`, `/archive/{year}/export` |
| **Dashboard** | `GET /dashboard/user/stats`, `/admin/stats`, `/admin/charts/*` |
| **Notifications** | `GET /notifications`, `PATCH /notifications/{id}/read` |
| **Admin** | `GET /admin/users` (rôle ADMIN requis) |

---

## Docker

```bash
# MongoDB seul (recommandé en dev)
docker compose up mongo -d

# MongoDB + API containerisée
docker compose up -d
```

| Service | Port | Image |
|---------|------|-------|
| `mongo` | 27017 | mongo:7 |
| `api` | 8080 | Build local (`facturation-api/Dockerfile`) |

> Pour l'API Docker, placer `firebase-service-account.json` dans `facturation-api/src/main/resources/` avant le build.

---

## Tests

```bash
cd facturation-api
mvn test
```

Tests couverts :

| Test | Sujet |
|------|-------|
| `CompanyIsolationTest` | Isolation des données entre sociétés |
| `InvoiceArchiveServiceTest` | Archivage par année |
| `InvoiceExportServiceTest` | Export Excel |
| `InvoiceExportServiceYearFilterTest` | Filtre année sur export |
| `InvoiceQrPayloadServiceDeviseTest` | QR code multi-devise |

---

## Scripts utiles

### Frontend (`gestion-factures/`)

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement (port 5173) |
| `npm run build` | Build production |
| `npm run preview` | Prévisualiser le build |
| `npm run lint` | ESLint |

### Backend (`facturation-api/`)

| Commande | Description |
|----------|-------------|
| `mvn spring-boot:run` | Démarrer l'API |
| `mvn test` | Lancer les tests |
| `mvn -DskipTests package` | Build JAR |

---

## Documentation complémentaire

| Document | Contenu |
|----------|---------|
| [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) | Contexte technique, règles de dev, stack V2 |
| [facturation-api/README.md](./facturation-api/README.md) | Démarrage rapide backend |
| [phases/](./phases/) | Guides pédagogiques par phase (setup, auth, CRUD, facturation, dashboard) |

---

## Sécurité — bonnes pratiques

- Ne **jamais** commiter `.env`, `firebase-service-account.json` ou `application-local.yml`.
- Les clés Firebase web (`.env`) sont publiques par nature ; la sécurité repose sur les **Firebase Security Rules** et la validation côté API.
- Le compte de service Firebase (API) doit rester **strictement côté serveur**.

---

## Licence

Projet académique — PFA (Projet de Fin d'Année).
