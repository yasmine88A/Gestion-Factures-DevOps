# 📦 PROJECT CONTEXT — Application Web de Gestion des Factures (V2)

> Ce fichier est le **point de référence central** du projet.
> Architecture **V2** : React + Spring Boot + MongoDB + Firebase Auth uniquement.
> Guide de réalisation détaillé : `realisation-nouveau/`

---

## 🎯 Objectif du Projet

Développer une application web de gestion de factures complète avec :
- Création et suivi de factures
- Gestion des clients, articles et catégories
- Génération de PDF professionnels (signature, QR)
- Tableau de bord analytique (API)
- Export Excel
- Authentification avec rôles (Admin / User)
- Notifications workflow (création, validation, rejet)

---

## 🛠️ Stack Technique (V2)

| Couche | Technologie | Usage |
|--------|-------------|-------|
| Frontend | React 19 (Vite) | UI principale |
| UI Library | Material UI v7 | Composants & thème |
| Routing | React Router v7 | Navigation & protection routes |
| Forms | Formik + Yup | Validation formulaires |
| Auth | Firebase Authentication | Connexion / inscription (ID Token JWT) |
| API | Spring Boot 3 + REST | Toutes les données métier |
| Base de données | MongoDB | Clients, factures, articles, paramètres, notifications |
| PDF | jsPDF + jspdf-autotable | Génération factures PDF (client) |
| Charts | Recharts | Graphiques dashboard admin |
| Email | Spring Mail (optionnel) | Notification client à la validation |

**Hors périmètre V2 (supprimé)** : Firebase Realtime Database, JSON Server, `firebaseService.js`, `jsonService.js`, `db.json`.

---

## 👤 Profils Utilisateurs

### USER (Comptable / Agent)
- Saisir des clients
- Créer des factures avec articles (4 méthodes de calcul)
- Générer et télécharger des PDF + signature
- Suivre statuts et paiements (dépôt, encaissement, virement)
- Dashboard personnel (KPIs via API)
- Centre de relance

### ADMIN
- Tout ce que fait le USER, plus :
- Gérer articles, catégories, paramètres société
- Valider ou rejeter les factures
- Dashboard global + graphiques + export Excel

---

## 🗄️ Architecture des Données

### MongoDB (collections principales)

- `users` — profil Mongo lié au UID Firebase (`role`: `USER` | `ADMIN`)
- `clients`, `articles`, `categories`, `settings`
- `factures` — lignes, totaux, statut, dates suivi, signature
- `notifications` — alertes workflow

### Firebase

- **Uniquement Authentication** (email/mot de passe).
- Le frontend envoie le token Firebase dans `Authorization: Bearer …` vers l’API Spring.

### Services frontend (données)

| Service | Rôle |
|---------|------|
| `apiClient.js` | Requêtes HTTP authentifiées |
| `factureService.js`, `clientService.js`, `articleService.js`, … | CRUD métier |
| `dashboardService.js` | Stats et graphiques |
| `firebase.js` | `auth` uniquement |

---

## 💰 Méthodes de Facturation

| # | Nom | Logique |
|---|-----|---------|
| 1 | Simple HT + TVA | `TTC = Σ(qté × prix) × 1.20` |
| 2 | Remise par ligne | `ligne = (qté × prix) × (1 - remise%)` |
| 3 | Remise globale | `TTC = (HT - remise_globale%) + TVA` |
| 4 | TVA par catégorie | Taux selon catégorie article |

Calcul côté **API** (`InvoiceCalculationService`) + preview front (`calculations.js`).

---

## 📁 Structure du Projet (monorepo)

```
facturation/
├── gestion-factures/       # Frontend React
├── facturation-api/        # Backend Spring Boot
├── realisation-nouveau/    # Phases 0–7 + annexes
├── docker-compose.yml      # MongoDB (dev)
└── PROJECT_CONTEXT.md
```

---

## ✅ Règles de Développement (V2)

1. **Un composant = un seul rôle** — ne pas mélanger logique et présentation
2. **Toute donnée métier passe par l’API REST** — services `*Service.js` + `apiClient.js`
3. **Firebase = auth seulement** — pas de Realtime Database pour clients/factures
4. **Validation obligatoire** avec Yup sur les formulaires
5. **Responsive design** — Material UI
6. **Commit Git** après chaque étape validée
7. **Ne jamais exposer les clés secrètes** — `.env` local, compte de service Firebase côté API uniquement

---

## 🚦 Statut réalisation (V2)

| Phase | Statut |
|-------|--------|
| Phases 1–6 | ✅ Code livré (voir `realisation-nouveau/README.md`) |
| Nettoyage V1 | ✅ RTDB / JSON Server retirés du front |
| Phase 7 | ⬜ Tests, déploiement, rapports PFA |
| Phase finale (extensions CDC) | ⬜ Voir `PHASE_FINALE_EXTENSIONS_CDC.md` |

> Détail : `realisation-nouveau/README.md`

---

## 🎨 Identité Visuelle

Référence : `docs/design/UI_Model.png` — thème navy/or (`src/theme/theme.js`).
