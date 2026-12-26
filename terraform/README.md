# Infrastructure as Code — Terraform

## Projet Gestion Factures — DevOps EMSI

**Responsable :** Fadwa Zarii

## Objectif

Automatiser le provisionnement de l'infrastructure Docker de l'application Gestion Factures à l'aide de Terraform.

## Infrastructure

- Frontend React avec Nginx.
- Backend Spring Boot.
- Base de données MongoDB 7.
- Réseau Docker dédié.
- Volume persistant MongoDB.
- Authentification Firebase.
- Images applicatives récupérées depuis Docker Hub.

## Prérequis

- Git.
- Docker Desktop démarré.
- Terraform.
- Un fichier Firebase Service Account valide, conservé hors du dépôt Git.

## Commandes Terraform

- `terraform init` : initialisation du projet.
- `terraform fmt` : formatage du code.
- `terraform validate` : validation de la configuration.
- `terraform plan` : prévisualisation de l'infrastructure.
- `terraform apply` : provisionnement de l'infrastructure.
- `terraform output` : affichage des informations de déploiement.

## Configuration

Copier le fichier `terraform.tfvars.example` vers `terraform.tfvars`, puis adapter le chemin du fichier Firebase.

Les ports 8080 et 5173 doivent être disponibles.

## Sécurité

Les fichiers d'état Terraform, les variables locales sensibles et les clés privées Firebase ne doivent pas être publiés sur GitHub.

## Accès à l'application

- Frontend : http://localhost:5173
- Backend : http://localhost:8080
- Health check : http://localhost:8080/api/health

## Gestion des données

Terraform utilise un volume MongoDB dédié, indépendant de celui de Docker Compose. La suppression du volume entraîne la perte des données qu'il contient.