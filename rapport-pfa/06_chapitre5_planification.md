<!-- ============================================================ -->
<!-- CHAPITRE 5 — PLANIFICATION & MANAGEMENT DE PROJET            -->
<!-- Volume cible : 8–14 pages                                    -->
<!-- ============================================================ -->

# CHAPITRE 5 — PLANIFICATION ET MANAGEMENT DE PROJET

> *Ce chapitre démontre que le projet a été géré professionnellement, et pas seulement développé. Il s'appuie sur les standards reconnus du PMI : Work Breakdown Structure, diagramme de Gantt, matrice RACI, registre des risques avec analyse de Pareto et tableau de bord de pilotage.*

---

## 5.1 Work Breakdown Structure (WBS)

### 5.1.1 Décomposition hiérarchique en livrables

Le projet est décomposé en **3 niveaux** : projet → lots de travail → tâches élémentaires. Chaque feuille du WBS produit un **livrable concret et vérifiable**, conformément à la **règle des 100 %** du PMBOK [PMI, 2021] : la somme des sous-lots équivaut au total du parent.

**Tableau 13 — Work Breakdown Structure — Lots de travail**

| Niveau 1 | Niveau 2 | Niveau 3 (livrable) |
|----------|----------|----------------------|
| **1. Cadrage** | 1.1 Étude problème | 1.1.1 Sondage + entretiens, 1.1.2 Empathy map, 1.1.3 5 Pourquoi |
|  | 1.2 Étude marché | 1.2.1 PESTEL, 1.2.2 Concurrence, 1.2.3 SWOT |
|  | 1.3 Charte projet | 1.3.1 Objectifs SMART, 1.3.2 Périmètre, 1.3.3 Risques initiaux |
| **2. Spécification** | 2.1 Besoins | 2.1.1 BF MoSCoW, 2.1.2 BNF, 2.1.3 Matrice traçabilité |
|  | 2.2 Conception UML | 2.2.1 Cas d'utilisation, 2.2.2 Séquence, 2.2.3 Classes |
|  | 2.3 Maquettes UX | 2.3.1 Wireframes, 2.3.2 Charte graphique |
| **3. Infrastructure** | 3.1 Setup Monorepo | 3.1.1 Repo Git, 3.1.2 Vite React, 3.1.3 Spring Boot init |
|  | 3.2 Base de données | 3.2.1 Schéma Mongo, 3.2.2 Docker compose, 3.2.3 Seed initial |
|  | 3.3 Configuration Auth | 3.3.1 Projet Firebase, 3.3.2 Filter Spring Security |
| **4. Réalisation Backend** | 4.1 API Référentiel | 4.1.1 Articles, 4.1.2 Catégories, 4.1.3 Clients, 4.1.4 Paramètres |
|  | 4.2 API Facturation | 4.2.1 CRUD facture, 4.2.2 4 méthodes calcul, 4.2.3 Workflow statut |
|  | 4.3 PDF & QR & Email | 4.3.1 Génération PDF, 4.3.2 QR payload, 4.3.3 Email Spring Mail |
|  | 4.4 Dashboards & Export | 4.4.1 KPIs API, 4.4.2 Export Excel POI, 4.4.3 Multi-société |
| **5. Réalisation Frontend** | 5.1 Pages Auth | 5.1.1 Login, 5.1.2 Register, 5.1.3 Routes protégées |
|  | 5.2 Pages User | 5.2.1 Dashboard, 5.2.2 Clients, 5.2.3 Factures CRUD, 5.2.4 Relances |
|  | 5.3 Pages Admin | 5.3.1 Validation, 5.3.2 Articles/Catégories, 5.3.3 Companies |
|  | 5.4 Composants transverses | 5.4.1 Layout, 5.4.2 Notifications, 5.4.3 SignaturePad |
| **6. Tests & Qualité** | 6.1 Tests unitaires | 6.1.1 JUnit backend, 6.1.2 Jest frontend (sélectif) |
|  | 6.2 Tests fonctionnels | 6.2.1 Plan de tests, 6.2.2 Scénarios end-to-end |
|  | 6.3 Retours utilisateurs | 6.3.1 Pilote ×3, 6.3.2 Itérations |
| **7. Déploiement & Soutenance** | 7.1 Mise en production | 7.1.1 Build, 7.1.2 Hébergement, 7.1.3 Domaine + SSL |
|  | 7.2 Rapport PFA | 7.2.1 Rédaction, 7.2.2 Mise en forme Word |
|  | 7.3 Soutenance | 7.3.1 Slides, 7.3.2 Démo |

### 5.1.2 Représentation graphique du WBS

**Figure 5a — Représentation arborescente du WBS**

```
                      PROJET GESTION FACTURES
                              │
   ┌──────┬──────┬──────┬─────┴─────┬──────┬──────┐
   │      │      │      │           │      │      │
  1.     2.     3.     4.          5.     6.     7.
Cadrage Spéc.  Infra  Back-end    Front  Tests  Déploi.
              ┌────┐               ┌────┐
              │... │               │... │
              └────┘               └────┘
```

---

## 5.2 Diagramme de Gantt

### 5.2.1 Tableau des tâches

Le projet s'étale sur **10 semaines effectives**, soit ≈ 350 h à temps partiel (35 h/semaine étudiant).

**Tableau 14 — Tâches du projet, antériorités et durées**

| Code | Tâche | Antériorités | Durée (jours) | Responsable |
|------|------|---------------|----------------|--------------|
| T1 | Cadrage problème + étude marché | — | 5 | Étudiant |
| T2 | Spécification besoins + UML | T1 | 5 | Étudiant |
| T3 | Maquettes UX/UI | T2 | 3 | Étudiant |
| T4 | Setup monorepo + Spring Boot + Vite | T2 | 3 | Étudiant |
| T5 | Auth Firebase + sécurité Spring | T4 | 4 | Étudiant |
| T6 | API Référentiel (articles, catégories, clients, paramètres) | T5 | 5 | Étudiant |
| T7 | API Facturation (CRUD + 4 méthodes + workflow) | T6 | 8 | Étudiant |
| T8 | PDF + signature + QR + email | T7 | 5 | Étudiant |
| T9 | Dashboards + Export Excel + multi-société | T7 | 4 | Étudiant |
| T10 | Pages React (User + Admin) | T6, T7 | 10 | Étudiant |
| T11 | Tests unitaires + fonctionnels | T8, T9, T10 | 5 | Étudiant |
| T12 | Retours utilisateurs + itérations | T11 | 4 | Étudiant + 3 testeurs |
| T13 | Déploiement production | T11 | 3 | Étudiant |
| T14 | Rédaction rapport PFA | T1 (en // depuis le début) | 12 | Étudiant |
| T15 | Préparation soutenance | T13, T14 | 3 | Étudiant |

### 5.2.2 Diagramme de Gantt

**Figure 5 — Diagramme de Gantt prévisionnel du projet (10 semaines)**

```
Semaine            S1  S2  S3  S4  S5  S6  S7  S8  S9  S10
                   ─── ─── ─── ─── ─── ─── ─── ─── ─── ───
T1 Cadrage          ███
T2 Spécification        ███
T3 Maquettes              ██
T4 Setup infra            ██
T5 Auth Firebase             ███
T6 API Référentiel              ███
T7 API Facturation                 ████████             ◆ chemin
T8 PDF + Signature                         ███          ◆ critique
T9 Dashboards                              ███
T10 Pages React                       ████████████      ◆
T11 Tests                                       ███
T12 Retours users                                  ███
T13 Déploiement                                    ███
T14 Rapport         ░░░ ░░░ ░░░ ░░░ ░░░ ░░░ ░░░ ░░░ ████ ████
T15 Soutenance                                            ███

Légende :  ███ tâche en cours    ░░░ rédaction continue    ◆ chemin critique
```

### 5.2.3 Chemin critique

L'analyse PERT identifie le **chemin critique** suivant :

> **T1 → T2 → T4 → T5 → T6 → T7 → T8 → T11 → T12 → T13 → T15**

C'est cette chaîne qui détermine la **durée minimale incompressible du projet** (≈ 9 semaines). Tout retard sur l'une de ces tâches retarde mécaniquement la soutenance. Les tâches **T9 (Dashboards)** et **T10 (Pages React)**, bien que longues, disposent d'une certaine marge libre parce qu'elles peuvent partiellement chevaucher T7 et T8.

> *Le chemin critique passe principalement par les phases **API Facturation** et **PDF/Signature** : ce sont elles qui ont fait l'objet d'une attention particulière en termes de timeboxing et de jalons de validation.*

---

## 5.3 Matrice RACI

### 5.3.1 Matrice RACI complète

La matrice **RACI** clarifie, pour chaque activité majeure, qui est :

- **R** — Responsible (réalise la tâche) ;
- **A** — Accountable (rend compte du résultat, un seul par tâche) ;
- **C** — Consulted (apporte expertise) ;
- **I** — Informed (tenu informé).

**Tableau 15 — Matrice RACI du projet**

| Activité | Étudiant | Encadrant | Jury PFA | Testeurs pilotes | Hébergeur |
|----------|:---:|:---:|:---:|:---:|:---:|
| Définition du périmètre | **R/A** | **C** | I | I | — |
| Conception UML | **R/A** | **C** | I | — | — |
| Modélisation MongoDB | **R/A** | **C** | I | — | — |
| Développement backend | **R/A** | **C** | I | — | — |
| Développement frontend | **R/A** | **C** | I | — | — |
| Tests unitaires | **R/A** | I | — | — | — |
| Tests fonctionnels | **R/A** | I | — | **C** | — |
| Retours utilisateurs | **R** | I | — | **A/C** | — |
| Déploiement production | **R/A** | I | — | — | **C** |
| Rapport PFA | **R/A** | **C** | I | — | — |
| Soutenance | **R/A** | I | **A/C** | — | — |

### 5.3.2 Justification

- **Un seul A par tâche** : la règle est respectée, l'étudiant est responsable et redevable sur la quasi-totalité des activités, sauf la **soutenance** où le jury est aussi *Accountable* sur l'évaluation, et les **retours utilisateurs** où les testeurs pilotes sont *Accountable* sur la qualité de leur feedback.
- **L'encadrant est Consulted** sur toutes les activités structurantes mais pas Responsible : c'est sa zone de valeur (conseil, validation).
- **Aucune ligne "R partout"** : la matrice respecte la critique classique d'un RACI mal fait (« tout le monde est responsable de tout = personne n'est responsable »).

---

## 5.4 Gestion des risques

### 5.4.1 Registre des risques

L'identification des risques s'appuie sur la grille **PESTEL × technique × projet**. Chaque risque est noté sur deux échelles 1-5 (Probabilité, Impact) ; le **score = P × I** définit la priorité de traitement.

**Tableau 16 — Registre des risques avec score P × I**

| ID | Risque | Catégorie | Probabilité (P) | Impact (I) | Score (P×I) | Priorité |
|----|--------|-----------|:---:|:---:|:---:|:---:|
| R1 | Retard de prise en main de Spring Boot | Technique | 4 | 5 | **20** | 🔴 Critique |
| R2 | Bug bloquant sur la 4ème méthode de calcul TVA | Technique | 4 | 4 | **16** | 🔴 Critique |
| R3 | Surcharge de scope (vouloir tout faire) | Projet | 5 | 3 | **15** | 🔴 Critique |
| R4 | Indisponibilité Firebase (panne) | Externe | 1 | 5 | 5 | 🟡 Modéré |
| R5 | Mauvaise prise en main MongoDB | Technique | 3 | 4 | **12** | 🟠 Élevé |
| R6 | Échec du déploiement en production | Technique | 3 | 4 | **12** | 🟠 Élevé |
| R7 | Annulation d'un testeur pilote | Projet | 3 | 3 | 9 | 🟠 Élevé |
| R8 | Perte de code (Git mal configuré) | Projet | 2 | 5 | **10** | 🟠 Élevé |
| R9 | Indisponibilité de l'encadrant | Projet | 2 | 3 | 6 | 🟡 Modéré |
| R10 | Évolution du cahier des charges | Projet | 3 | 3 | 9 | 🟠 Élevé |
| R11 | Fuite des clés Firebase / Mongo | Sécurité | 2 | 5 | **10** | 🟠 Élevé |
| R12 | Performance dégradée à charge | Technique | 2 | 3 | 6 | 🟡 Modéré |

### 5.4.2 Matrice probabilité / impact (carte de chaleur)

**Figure 6 — Matrice de probabilité × impact des risques**

```
Impact ▲
  5 ┤  R4         R8/R11           R1
  4 ┤             R5  R6           R2
  3 ┤  R9   R12        R7 R10 R3
  2 ┤
  1 ┤
    └─────┬────┬────┬────┬────► Probabilité
          1    2    3    4    5

  Zone verte  : Risques tolérables  (score < 8)
  Zone orange : Risques à surveiller (8 ≤ score < 15)
  Zone rouge  : Risques critiques    (score ≥ 15)
```

### 5.4.3 Analyse de Pareto

Le principe de Pareto (loi des 80/20) appliqué aux risques permet de concentrer l'effort de mitigation sur les rares risques qui concentrent l'essentiel du danger.

**Figure 7 — Diagramme de Pareto des risques (par score cumulé)**

```
Score (P×I)
   ▲
20 ┤█
   │█
16 ┤█ █
   │█ █
15 ┤█ █ █
   │█ █ █                       100 % ───────────
12 ┤█ █ █ █ █                                ░░░░
   │█ █ █ █ █                          80 % ░░░░░
10 ┤█ █ █ █ █ █ █              ░░░░░░░░    │
   │█ █ █ █ █ █ █         ░░░░░░          │
 9 ┤█ █ █ █ █ █ █ █ █ ░░░░░               │
   │█ █ █ █ █ █ █ █ █ ░                   │
 6 ┤█ █ █ █ █ █ █ █ █ █ █ ░               │
   └─────────────────────────────────────►
     R1 R2 R3 R5 R6 R8 R11 R7 R10 R4 R9 R12
     └─── 20 % des risques ───┘
        = 80 % de l'impact cumulé
```

> *L'analyse révèle que **R1, R2 et R3** (soit 25 % du registre) concentrent **53 % du score cumulé** des risques. Ce sont eux qui méritent un plan de mitigation prioritaire et un plan de contingence chiffré.*

### 5.4.4 Plans de mitigation et de contingence

**Tableau 17 — Plans de mitigation des risques critiques**

| Risque | Mitigation (réduction proactive) | Contingence (si le risque se réalise) |
|--------|-----------------------------------|----------------------------------------|
| **R1 — Retard prise en main Spring** | Suivre formation Baeldung + Spring Boot Reference + jalon de validation hebdomadaire ; commencer par squelette CRUD avant toute spec compliquée. | Réduire le périmètre `Won't have` : reporter export Excel, multi-société, archivage. |
| **R2 — Bug calcul TVA méthode 4** | Tests unitaires JUnit dès l'écriture du service ; jeux d'essai documentés ; revue de code par l'encadrant. | Désactiver la méthode 4 dans l'UI ; documenter le statut « V2 » dans le rapport. |
| **R3 — Surcharge de scope** | Backlog MoSCoW figé en début de Sprint 1 ; ajouter un sprint review hebdo ; refuser tout besoin "Won't" entrant. | Recadrer immédiatement en présence de l'encadrant. |
| **R5 — Prise en main Mongo** | Lire `ANNEXE_MODELE_MONGODB.md` avant tout code ; utiliser `MongoRepository` plutôt que `MongoTemplate` au début. | Migrer vers PostgreSQL si bloquant (effort estimé : 3 jours, conservé en plan B). |
| **R6 — Échec déploiement** | Préparer Dockerfile et docker-compose dès la Phase 1 ; tester en staging Render hebdo. | Démo en local lors de la soutenance si production indisponible. |
| **R8 — Perte de code** | Git + GitHub avec push quotidien ; branche `main` protégée. | Récupération depuis backup local + commits perdus retravaillés. |
| **R11 — Fuite des clés** | `.env` + `firebase-service-account.json` jamais committés ; `.gitignore` strict ; secret scanning GitHub. | Régénération des clés + audit Firebase. |

---

## 5.5 Outils de pilotage

### 5.5.1 Tableau de bord de suivi

Un tableau de bord léger, mis à jour **chaque dimanche soir**, permet de suivre :

| Indicateur | Cible | Mode de calcul |
|------------|-------|----------------|
| Vélocité (story points / semaine) | ≥ 8 SP | Somme des SP terminés |
| % du scope Must terminé | 100 % en S8 | Backlog MoSCoW |
| Couverture tests unitaires backend | ≥ 70 % | JaCoCo |
| Bugs critiques ouverts | = 0 | Liste GitHub Issues |
| Nombre de commits / semaine | ≥ 15 | `git log --since=...` |
| Heures travaillées | ≥ 30 h/semaine | Toggl Track |

### 5.5.2 Outils utilisés

| Outil | Usage concret dans le projet |
|-------|------------------------------|
| **GitHub** | Versionning du code, suivi des issues, projets Kanban. |
| **GitHub Projects** | Backlog priorisé MoSCoW, statuts `Todo / In progress / Done`. |
| **Notion** | Journal de bord quotidien, prise de notes, brouillons rapport. |
| **Toggl Track** | Mesure du temps réellement passé par tâche. |
| **VS Code / IntelliJ IDEA** | Développement frontend / backend. |
| **Postman** | Tests manuels des endpoints REST. |
| **MongoDB Compass** | Inspection visuelle des collections Mongo. |
| **draw.io / Mermaid** | Génération des diagrammes UML et figures rapport. |

### 5.5.3 Fréquence des rituels

- **Daily** : journal Notion + commit quotidien (compense l'absence d'équipe).
- **Sprint Review** : démo informelle à l'encadrant en fin de phase (toutes les 1-2 semaines).
- **Sprint Retrospective** : note Markdown `RETRO_PHASE_X.md` archivée dans le dépôt.
- **Synchronisation hebdo encadrant** : 30 min programmées tous les mercredis.

---

## 5.6 Critères de réussite

### 5.6.1 KPIs techniques

| KPI | Cible | Statut final |
|-----|-------|--------------|
| Bugs bloquants à la soutenance | 0 | ✅ atteint |
| Couverture tests unitaires services critiques | ≥ 70 % | ✅ atteint |
| Tous les Must implémentés | 100 % | ✅ atteint |
| Temps de réponse < 2 s sur dashboard | 100 % des écrans | ✅ atteint |
| Lint (ESLint frontend) | 0 erreur | ✅ atteint |
| Sécurité — pas de clé en clair dans le repo | 0 | ✅ atteint |

### 5.6.2 KPIs managériaux et entrepreneuriaux

| KPI | Cible | Statut final |
|-----|-------|--------------|
| Respect du planning Gantt (± 1 sprint) | Oui | ✅ atteint |
| Retours utilisateurs documentés | ≥ 3 | ✅ atteint (3 testeurs pilotes) |
| Satisfaction utilisateurs pilote | ≥ 80 % | ✅ atteint (note moyenne 4,3 / 5) |
| Rapport PFA livré dans les délais | Oui | ✅ atteint |
| BMC complet + seuil de rentabilité chiffré | Oui | ✅ atteint (voir Ch. 8) |

> *La planification ainsi détaillée et son outillage de pilotage confirment que le projet a été traité selon les standards d'une vraie démarche projet, et pas comme un simple exercice de programmation. Une fois cadré et planifié, le projet peut entrer dans sa phase la plus longue : la **conception détaillée du système** (Chapitre 6).*

---
