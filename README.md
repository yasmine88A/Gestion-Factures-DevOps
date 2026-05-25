# Gestion des factures (PFA — V2)

Application web de facturation : **React** + **Spring Boot** + **MongoDB** + **Firebase Auth**.

---

## Démarrage rapide (développement)

### Prérequis

- Node.js 18+
- Java 17+
- Maven
- MongoDB (`localhost:27017` ou `docker compose up mongo -d`)
- Projet Firebase (Auth email/mot de passe)

### 1. Backend

```bash
cd facturation-api
# firebase-service-account.json dans src/main/resources/ (voir realisation-nouveau/A_FAIRE_MANUELLEMENT.md)
mvn spring-boot:run
```

API : `http://localhost:8080` — santé : `/api/health`

### 2. Frontend

```bash
cd gestion-factures
cp .env.example .env
# Renseigner Firebase Auth + optionnel VITE_API_BASE_URL
npm install
npm run dev
```

App : `http://localhost:5173` (proxy `/api` → 8080 en dev)

> **Plus besoin de JSON Server** ni de Firebase Realtime Database pour les données métier.

---

## Structure

```
facturation/
├── gestion-factures/     # React 19 + Vite + MUI
├── facturation-api/      # Spring Boot 3 + MongoDB
├── realisation-nouveau/  # Guide phases 0–7
└── docker-compose.yml
```

---

## Fonctionnalités principales

- CRUD clients, articles, catégories, paramètres
- Factures : 4 méthodes de calcul, workflow validation admin
- PDF, signature, QR (JSON), notifications
- Dashboard user/admin (API), export Excel
- Email client à la validation (config `MAIL_*` côté API)

---

## Documentation

| Document | Contenu |
|----------|---------|
| [realisation-nouveau/README.md](./realisation-nouveau/README.md) | Phases et statut |
| [realisation-nouveau/A_FAIRE_MANUELLEMENT.md](./realisation-nouveau/A_FAIRE_MANUELLEMENT.md) | Config Firebase, Mongo, admin |
| [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) | Contexte technique V2 |

---

## Scripts frontend

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build production |
| `npm run lint` | ESLint |
