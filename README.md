# Gestion Factures - Projet DevOps EMSI

## Equipe

- Yasmine Anwar
- Fadwa Zarii

## Objectif du projet

Mettre en place une demarche DevOps sur une application
de gestion des factures existante.

## Technologies

| Technologie | Utilisation |
|---|---|
| React 19 | Frontend |
| Spring Boot 3 / Java 17 | Backend |
| MongoDB 7 | Base de donnees |
| Firebase Authentication | Authentification |
| Docker | Conteneurisation |
| Docker Compose | Orchestration locale |
| Nginx | Serveur frontend |
| Git et GitHub | Gestion des versions |
| GitHub Actions | CI/CD |
| Docker Hub | Registre des images |
| Trello | Gestion du projet |

## Architecture DevOps

```mermaid
flowchart TD
    A[Developpeurs] --> B[GitHub]
    B --> C[GitHub Actions]
    C --> D[Tests Backend]
    C --> E[Lint et Build Frontend]
    D --> F[Publication Docker Hub]
    E --> F
    F --> G[Deploiement local manuel]
    G --> H[Docker Compose]
    H --> I[React Nginx]
    H --> J[Spring Boot]
    J --> K[MongoDB]
    J --> L[Firebase Auth]
```

## Strategie Git

- main : version stable
- develop : integration
- feature/docker-backend
- feature/docker-frontend
- feature/docker-compose
- feature/ci-cd
- feature/documentation

Les modifications sont integrees via des Pull Requests.

## Pipeline CI/CD

Le workflow `.github/workflows/ci.yml` automatise :

1. Les tests Maven du backend.
2. La compilation du backend.
3. L'installation des dependances frontend.
4. La verification ESLint.
5. La compilation React.
6. La construction des images Docker.
7. La publication sur Docker Hub.

La publication est reservee aux push sur develop et main,
apres la reussite des verifications CI.

## Docker Hub

- [Backend](https://hub.docker.com/r/yasmine8888/gestion-factures-api)
- [Frontend](https://hub.docker.com/r/yasmine8888/gestion-factures-frontend)

Les images sont identifiees par le nom de la branche
et le SHA du commit Git.

## Configuration et demarrage

Prerequis : Git, Docker Desktop et Docker Compose V2.

```powershell
git clone https://github.com/yasmine88A/Gestion-Factures-DevOps.git
cd Gestion-Factures-DevOps
Copy-Item .\gestion-factures\.env.example .\gestion-factures\.env
```

Configurer les variables Firebase web dans
`gestion-factures/.env`.

Activer Email/Password dans Firebase Authentication.

Conserver la cle privee Firebase Admin hors du depot.

```powershell
$env:FIREBASE_KEY_PATH = "C:/chemin/vers/firebase-admin.json"
```

La configuration Firebase Admin doit correspondre au
projet Firebase utilise par le frontend.

### Construction locale

```powershell
docker compose --env-file .\gestion-factures\.env up -d --build
```

### Deploiement depuis Docker Hub

```powershell
$env:IMAGE_TAG = "develop"

docker pull yasmine8888/gestion-factures-api:develop
docker pull yasmine8888/gestion-factures-frontend:develop

docker compose --env-file .\gestion-factures\.env -f docker-compose.yml -f docker-compose.deploy.yml up -d --no-build
```

Les images publiees utilisent la configuration Firebase web
integree lors du build CI/CD.

### Acces aux services

| Service | Adresse |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| Health check | http://localhost:8080/api/health |
| MongoDB | mongo:27017 (reseau Docker interne) |

### Verification

```powershell
docker compose --env-file .\gestion-factures\.env ps
curl.exe -i http://localhost:8080/api/health
curl.exe -I http://localhost:5173/login
```

### Arret

```powershell
docker compose --env-file .\gestion-factures\.env down
```

Ne pas utiliser `down -v` si les donnees doivent etre conservees.

## Gestion de projet

Le tableau Trello Gestion Factures - DevOps EMSI
organise les taches dans quatre colonnes :

- To Do
- In Progress
- Testing
- Done

Les cartes contiennent les descriptions, checklists,
commentaires et preuves de validation.

## Resultats verifies

- 6 tests backend reussis.
- ESLint : 0 erreur et 5 avertissements.
- Build frontend reussi.
- 3 conteneurs operationnels.
- Publication automatique des images Docker.
- Deploiement local sans reconstruction.
- Authentification Firebase fonctionnelle.
- Creation et consultation de clients et factures.
- Persistance des donnees MongoDB.
- Pipeline develop numero 16 : succes en 2 min 48 s.

## Securite

- Exclusion des fichiers sensibles avec .gitignore et .dockerignore.
- Identifiants Docker Hub stockes dans GitHub Actions Secrets.
- Cle privee Firebase montee via Docker Compose Secrets.
- MongoDB non expose directement sur la machine hote.
- Analyse initiale du depot avec Gitleaks.

## Limites

- Livraison automatique et deploiement local manuel.
- Aucun deploiement automatique sur un serveur distant.
- Affectation initiale des utilisateurs aux societes a configurer.
- Avertissements ESLint et vulnerabilites npm restant a traiter.
- MongoDB configure pour une demonstration locale.

## Projet applicatif d'origine

Depot source : https://github.com/mohcinekh1/Gestion-factures

La documentation fonctionnelle originale est conservee ci-dessous.
Les instructions DevOps ci-dessus remplacent les anciennes
instructions de demarrage Docker.

---

## Infrastructure as Code — Terraform

**Responsable : Fadwa Zarii yassmine anwar **

### Objectif

Automatiser le déploiement local de l'infrastructure Docker avec Terraform.

### Ressources provisionnées

- Trois images Docker : frontend, backend et MongoDB.
- Trois conteneurs Docker.
- Un réseau Docker dédié.
- Un volume persistant MongoDB.
- Intégration de Firebase avec une clé privée conservée hors du dépôt Git.

### Déploiement

Depuis le dossier `terraform`, créer le fichier `terraform.tfvars` à partir de `terraform.tfvars.example` s'il n'existe pas, puis configurer le chemin de la clé Firebase.

Exécuter les commandes suivantes :

```powershell
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
terraform output
```

### Résultats de validation

- Initialisation et validation Terraform réussies.
- Déploiement des huit ressources réussi.
- MongoDB : Healthy.
- Backend : UP.
- Authentification Firebase fonctionnelle.
- Création d'un client et d'une facture réussie.
- Persistance des données après redémarrage des conteneurs.
- Plan Terraform final : No changes.

### Sécurité et limites

Les fichiers sensibles et les fichiers d'état Terraform sont exclus du dépôt Git.

La configuration actuelle est adaptée à Windows avec Docker Desktop et utilise les ports 8080 et 5173.

Terraform et Docker Compose constituent deux modes de déploiement alternatifs qui ne doivent pas utiliser simultanément les mêmes ports.

Documentation détaillée : [Guide Terraform](terraform/README.md).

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
│  (ID Token)     │                     │  mongo:27017     │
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
| Node.js | 22 |
| Java | 17+ |
| Maven | 3.9+ |
| MongoDB | 7 (local ou Docker) |
| Compte Firebase | Auth email/mot de passe activé |

---

## Installation

Voir la section [Configuration et demarrage](#configuration-et-demarrage) en haut du README.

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
| `SPRING_DATA_MONGODB_URI` | `mongodb://mongo:27017/facturation` | URI MongoDB |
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
├── docker-compose.yml             # MongoDB + API + Frontend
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

Voir les sections [Construction locale](#construction-locale) et [Deploiement depuis Docker Hub](#deploiement-depuis-docker-hub).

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
