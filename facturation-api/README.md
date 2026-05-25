# facturation-api

API REST Spring Boot — Gestion de facturation (PFA V2).

## Prérequis

- Java 17+
- Maven 3.9+
- MongoDB sur `localhost:27017` (Docker ou installation locale)

## Démarrage rapide

```bash
# 1. MongoDB (à la racine du monorepo)
docker compose up mongo -d

# 2. API
mvn spring-boot:run
```

## Endpoints Phase 1

| URL | Description |
|-----|-------------|
| http://localhost:8080/api/health | Santé |
| http://localhost:8080/api/v1/categories | Catégories (seed) |
| http://localhost:8080/api/v1/articles | Articles (seed) |
| http://localhost:8080/api/v1/settings | Paramètres société |

## Variables d'environnement

| Variable | Défaut |
|----------|--------|
| `SPRING_DATA_MONGODB_URI` | `mongodb://localhost:27017/facturation` |
| `SERVER_PORT` | `8080` |
| `APP_CORS_ORIGINS` | `http://localhost:5173` |

Voir [../realisation-nouveau/A_FAIRE_MANUELLEMENT.md](../realisation-nouveau/A_FAIRE_MANUELLEMENT.md) pour les étapes manuelles.
