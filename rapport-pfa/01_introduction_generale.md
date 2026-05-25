<!-- ============================================================ -->
<!-- INTRODUCTION GÉNÉRALE — 2 à 3 pages                          -->
<!-- ============================================================ -->

# INTRODUCTION GÉNÉRALE

## 1. Contexte général du projet

L'économie marocaine compte aujourd'hui plus de **376 000 entreprises actives**, dont près de **93 % sont des Très Petites, Petites et Moyennes Entreprises (TPE-PME)** selon le Haut-Commissariat au Plan [HCP, 2024]. Pour la majorité d'entre elles, la facturation reste un acte quotidien, lourd en temps et porteur d'un fort risque d'erreur lorsqu'elle est gérée sur **Microsoft Excel, Word ou des modèles papier**. Dans le même temps, les exigences réglementaires se durcissent : la **Direction Générale des Impôts (DGI)** du Maroc a engagé un chantier de **facturation électronique** dont le déploiement progressif est prévu à partir de 2026, à l'image de ce qui existe déjà en France, en Italie ou en Espagne.

Cette transition impose aux entreprises de **structurer, archiver et tracer chaque facture émise**, et d'être capables de la transmettre dans un format normalisé. Or, les outils du marché — qu'ils soient locaux (logiciels comptables traditionnels) ou internationaux (Sage, QuickBooks, Zoho Invoice, Factomos) — présentent trois limites principales :

1. **un coût d'abonnement mensuel récurrent** rarement adapté à la trésorerie d'une TPE marocaine ;
2. **une faible adaptation au contexte local** : absence de l'**ICE marocain** comme champ natif, gestion limitée du dirham, peu ou pas de support de l'arabe ;
3. **une ergonomie pensée pour des entreprises matures**, avec des fonctionnalités souvent superflues pour un commerçant, un artisan ou une SARL de moins de cinq salariés.

C'est dans ce contexte que s'inscrit le présent projet de fin d'année : concevoir et réaliser une **application web légère, accessible et adaptée aux usages réels des PME marocaines**, intégrant les fondamentaux d'une facturation moderne — workflow de validation, signature électronique, code QR, PDF normalisé, multi-société et multi-devise.

## 2. Motivation et genèse

L'idée du projet est née d'un double constat issu d'observations de terrain et de discussions avec des dirigeants de TPE :

- **Côté gestionnaire** : la facturation manuelle entraîne des erreurs de calcul, des numéros de facture non séquentiels, des oublis de TVA et des retards d'encaissement. Les **relances clients** ne sont pas systématisées, ce qui fragilise la trésorerie.
- **Côté commerçant / dirigeant** : les outils existants apparaissent comme « trop gros pour des besoins simples ». Beaucoup préfèrent rester sur Excel — au prix d'une perte de temps considérable et d'une absence totale de pilotage analytique.

L'envie de **transformer cette douleur quotidienne en un produit numérique réellement utilisable** a constitué le moteur initial du projet. À cela s'ajoute, sur le plan académique, l'ambition d'aller **au-delà d'une démonstration pédagogique** : construire une application **livrable, viable et défendable** sur les plans technique, économique et opérationnel.

## 3. Problématique centrale

L'analyse du domaine et des frustrations terrain conduit à formuler la problématique du projet selon le canevas suivant :

> **Les TPE et PME marocaines rencontrent des difficultés à gérer efficacement leur facturation parce que les outils dont elles disposent sont soit trop manuels (Excel, papier), soit trop coûteux et complexes (suites comptables internationales), et ne sont que rarement adaptés au contexte réglementaire et culturel local.**

Cette problématique se décline en trois sous-questions opérationnelles auxquelles le rapport entend répondre :

1. **Sur le plan technique** : est-il possible de bâtir, avec une stack moderne open-source (React, Spring Boot, MongoDB), une application performante, sécurisée et maintenable à l'échelle d'un projet étudiant ?
2. **Sur le plan fonctionnel** : quelles fonctionnalités sont **réellement essentielles** pour qu'un gestionnaire de PME adopte l'outil au quotidien (workflow, PDF, signature, QR, relances, dashboard) ?
3. **Sur le plan entrepreneurial** : un tel produit peut-il, à terme, **exister économiquement** au Maroc sous forme de SaaS, et selon quel modèle d'affaires ?

## 4. Objectifs du rapport

Ce rapport poursuit quatre objectifs complémentaires :

- **Documenter rigoureusement la démarche** suivie, depuis l'exploration du problème jusqu'à la mise en production, en mobilisant des outils méthodologiques reconnus (Design Thinking, PESTEL, SWOT, Business Model Canvas, WBS, Gantt, RACI, matrice des risques).
- **Justifier les choix techniques** opérés à chaque étape — choix du frontend, du backend, de la base de données, du mode d'authentification, du modèle de déploiement.
- **Prouver la viabilité du produit** en triple validation : technique (le code fonctionne), opérationnelle (les utilisateurs s'y retrouvent), économique (le projet peut tenir financièrement).
- **Constituer un livrable défendable** lors de la soutenance, prêt à être présenté à un jury académique mais également utilisable comme **pitch deck** auprès d'un éventuel incubateur ou investisseur.

## 5. Organisation du rapport

Le rapport est structuré en **huit chapitres**, encadrés par une introduction générale et une conclusion :

- **Chapitre 1 — Exploration du problème et opportunité.** Démontre, méthodes du Design Thinking à l'appui, que le problème identifié est réel, mesurable et qu'il existe une opportunité claire d'y répondre.
- **Chapitre 2 — Analyse stratégique et étude de marché.** Positionne le projet dans son environnement externe à travers les analyses PESTEL, concurrentielle et SWOT, et établit la proposition de valeur unique.
- **Chapitre 3 — Cadrage du projet.** Formalise le projet comme un chef de projet professionnel : charte projet, choix du cycle de vie (Scrum/Agile), critique de l'existant.
- **Chapitre 4 — Spécification des besoins.** Décline les besoins fonctionnels (par profil utilisateur, priorisés MoSCoW), les besoins non fonctionnels (performance, sécurité, RGPD) et la matrice de traçabilité.
- **Chapitre 5 — Planification et management.** Présente le WBS, le diagramme de Gantt, la matrice RACI, le registre des risques (avec Pareto) et les KPIs de pilotage.
- **Chapitre 6 — Conception du système.** Modélise l'architecture (3-tiers React / Spring Boot / MongoDB), les cas d'utilisation UML, les diagrammes de séquence, le diagramme de classes, le schéma MongoDB et les maquettes UX/UI.
- **Chapitre 7 — Réalisation et implémentation.** Détaille la stack mise en œuvre, le déroulé par sprints, les interfaces livrées, le plan de tests et les retours utilisateurs.
- **Chapitre 8 — Viabilité entrepreneuriale et modèle d'affaires.** Valide la dimension économique : Business Model Canvas, étude de faisabilité, seuil de rentabilité, stratégie marketing, aspects juridiques (RGPD, Loi 09-08) et roadmap produit.

La **conclusion générale** dresse un triple bilan — technique, entrepreneurial et managérial — avant d'évoquer les perspectives d'évolution. Les **annexes** rassemblent les artefacts complémentaires : questionnaire de validation terrain, captures d'écran additionnelles, extraits de code et données financières détaillées.

---
