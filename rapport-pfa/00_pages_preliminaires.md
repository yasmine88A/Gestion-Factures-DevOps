<!-- ============================================================ -->
<!-- PAGES PRÉLIMINAIRES — Numérotation romaine (i, ii, iii…)     -->
<!-- ============================================================ -->

# PAGE DE GARDE

<div align="center">

**[NOM_ECOLE]**

*[FILIERE] — 4ème Année Génie Informatique*

---

**RAPPORT DE PROJET DE FIN D'ANNÉE**

---

# Application Web de Gestion de Factures

### *Conception et réalisation d'une plateforme de facturation multi-société basée sur React, Spring Boot, MongoDB et Firebase Authentication*

---

**Réalisé par :**  
[NOM_ETUDIANT]

**Encadré par :**  
[NOM_ENCADRANT]

**Année académique :**  
[ANNEE_ACADEMIQUE]

**[VILLE] — Maroc**

</div>

---

<div style="page-break-after: always;"></div>

# DÉDICACES

> *À mes chers parents,*  
> *Qui n'ont jamais cessé de croire en moi, qui m'ont offert tout l'amour, le soutien et les sacrifices dont une carrière étudiante a besoin. Vous êtes la source de chaque ligne de code écrite dans ce projet.*

> *À mes frères et sœurs,*  
> *Pour leur présence, leur patience et leurs encouragements pendant les longues soirées de développement.*

> *À mes enseignants,*  
> *Qui m'ont transmis bien plus que des connaissances : une méthode, un goût de la rigueur et une curiosité durable.*

> *À mes amis et camarades de promotion,*  
> *Pour le partage, les débats techniques, les coups de main et les pauses café qui ont rendu cette année possible.*

> *À toute personne qui, de près ou de loin, a contribué à la réussite de ce travail,*  
> *Je dédie ce modeste rapport en signe de profonde reconnaissance.*

<div align="right">

***[NOM_ETUDIANT]***

</div>

---

<div style="page-break-after: always;"></div>

# REMERCIEMENTS

Au terme de ce travail, je tiens à exprimer ma profonde gratitude envers toutes les personnes qui ont contribué, directement ou indirectement, à l'aboutissement de ce projet de fin d'année.

Je remercie tout d'abord **mon encadrant pédagogique [NOM_ENCADRANT]** pour la qualité de son suivi, ses conseils avisés et la confiance qu'il m'a accordée tout au long de la réalisation de ce projet. Ses remarques pertinentes m'ont permis d'orienter mes choix techniques avec rigueur et de gagner en autonomie.

Mes remerciements vont également à **l'ensemble du corps professoral de [NOM_ECOLE]**, et plus particulièrement aux enseignants de la filière [FILIERE], pour la qualité de la formation dispensée durant ces années. Les connaissances acquises en génie logiciel, en bases de données, en architectures web et en gestion de projet ont constitué le socle de cette réalisation.

Je remercie chaleureusement **les membres du jury** qui ont accepté d'évaluer ce travail et de me consacrer leur temps précieux.

Enfin, je remercie **ma famille** pour son soutien inconditionnel, ainsi que **mes camarades de promotion** pour la dynamique d'entraide et les échanges qui ont enrichi cette expérience.

Que toutes ces personnes trouvent ici l'expression de ma sincère reconnaissance.

---

<div style="page-break-after: always;"></div>

# RÉSUMÉ

La digitalisation de la gestion administrative constitue aujourd'hui un enjeu stratégique pour les très petites et moyennes entreprises marocaines. Dans un contexte où la facturation électronique devient progressivement obligatoire et où les outils du marché restent souvent inadaptés aux besoins des PME (coûts élevés, complexité, absence d'arabe ou de dirham natif), de nombreuses structures continuent de gérer leurs factures sur des tableurs Excel, avec les risques d'erreurs, de pertes et de litiges que cela implique.

Le présent projet propose la conception et la réalisation d'une **application web complète de gestion de factures**, multi-société, dotée d'un workflow de validation, de génération de PDF signés, de QR codes, de notifications et de tableaux de bord analytiques. L'architecture repose sur **React 19** côté frontend (Single Page Application avec Material UI), **Spring Boot 3** côté backend (API REST sécurisée), **MongoDB** comme base de données orientée documents, et **Firebase Authentication** pour la gestion des identités et des jetons JWT.

Le rapport présente la démarche complète, depuis l'exploration du problème (Design Thinking, validation terrain, méthode des 5 Pourquoi), l'étude stratégique (PESTEL, SWOT, analyse concurrentielle), la planification (WBS, Gantt, RACI, matrice des risques), jusqu'à la conception détaillée (UML, schéma MongoDB, maquettes UX), la réalisation par sprints et la validation entrepreneuriale (Business Model Canvas, seuil de rentabilité, étude juridique RGPD / Loi 09-08).

Les résultats confirment la viabilité technique, économique et opérationnelle du projet : application fonctionnelle, livrable et orientée vers une commercialisation potentielle en SaaS sur le marché marocain.

**Mots-clés :** Facturation électronique, React, Spring Boot, MongoDB, Firebase, PME, Maroc, SaaS, multi-société, PDF, signature numérique, QR code, Design Thinking, Business Model Canvas.

---

<div style="page-break-after: always;"></div>

# ABSTRACT

The digitalization of administrative management has become a strategic priority for very small and medium-sized Moroccan enterprises. With electronic invoicing progressively becoming mandatory and existing market tools often unsuitable for SMEs (high costs, complexity, lack of native Arabic or Moroccan Dirham support), many businesses still manage their invoices on spreadsheets, with the resulting risks of errors, losses and disputes.

This project proposes the design and implementation of a **comprehensive web-based invoice management application**, multi-company enabled, featuring a validation workflow, signed PDF generation, QR codes, notifications and analytical dashboards. The architecture relies on **React 19** for the frontend (Single Page Application with Material UI), **Spring Boot 3** for the backend (secured REST API), **MongoDB** as the document-oriented database, and **Firebase Authentication** for identity and JWT token management.

The report covers the complete methodology, from problem exploration (Design Thinking, field validation, 5 Whys method), strategic study (PESTEL, SWOT, competitive analysis), planning (WBS, Gantt, RACI, risk matrix), to detailed design (UML, MongoDB schema, UX mockups), sprint-based implementation, and entrepreneurial validation (Business Model Canvas, break-even point, legal study GDPR / Moroccan Law 09-08).

Results confirm the project's technical, economic and operational viability: a functional, deliverable application oriented toward potential commercialization as a SaaS offering on the Moroccan market.

**Keywords:** Electronic invoicing, React, Spring Boot, MongoDB, Firebase, SME, Morocco, SaaS, multi-company, PDF, digital signature, QR code, Design Thinking, Business Model Canvas.

---

<div style="page-break-after: always;"></div>

# TABLE DES MATIÈRES

> *Table à générer automatiquement dans Word via Références → Table des matières.*

---

<div style="page-break-after: always;"></div>

# LISTE DES FIGURES

| N° | Titre | Page |
|----|-------|------|
| Figure 1 | Empathy map de l'utilisateur cible (comptable PME) | — |
| Figure 2 | Schéma 5 Pourquoi appliqué au problème de facturation | — |
| Figure 3 | Matrice impact / faisabilité des idées générées | — |
| Figure 4 | Matrice SWOT consolidée du projet | — |
| Figure 5 | Diagramme de Gantt prévisionnel du projet | — |
| Figure 6 | Matrice de probabilité × impact des risques | — |
| Figure 7 | Diagramme de Pareto des risques | — |
| Figure 8 | Architecture logicielle 3-tiers React / Spring Boot / MongoDB | — |
| Figure 9 | Diagramme de cas d'utilisation global | — |
| Figure 10 | Diagramme de séquence — Création et validation d'une facture | — |
| Figure 11 | Diagramme de séquence — Authentification Firebase | — |
| Figure 12 | Diagramme de classes du domaine métier | — |
| Figure 13 | Schéma des collections MongoDB | — |
| Figure 14 | Maquette — Tableau de bord utilisateur | — |
| Figure 15 | Maquette — Création d'une facture | — |
| Figure 16 | Capture — Écran de connexion | — |
| Figure 17 | Capture — Liste des factures avec filtres | — |
| Figure 18 | Capture — Création de facture (méthodes de calcul) | — |
| Figure 19 | Capture — PDF généré avec signature et QR code | — |
| Figure 20 | Capture — Dashboard admin avec graphiques | — |
| Figure 21 | Capture — Validation d'une facture par l'admin | — |
| Figure 22 | Business Model Canvas du projet | — |
| Figure 23 | Graphique du seuil de rentabilité | — |
| Figure 24 | Roadmap produit V1 → V3 | — |

---

<div style="page-break-after: always;"></div>

# LISTE DES TABLEAUX

| N° | Titre | Page |
|----|-------|------|
| Tableau 1 | Synthèse des frustrations utilisateurs identifiées | — |
| Tableau 2 | Méthode QQOQCCP appliquée au problème | — |
| Tableau 3 | Brainwriting 6-3-5 — Idées générées | — |
| Tableau 4 | Analyse PESTEL du marché de la facturation | — |
| Tableau 5 | Analyse concurrentielle des solutions de facturation au Maroc | — |
| Tableau 6 | Tableau de cadrage projet (charte) | — |
| Tableau 7 | Comparatif des cycles de vie projet | — |
| Tableau 8 | Étude critique de l'existant | — |
| Tableau 9 | Personas des utilisateurs cibles | — |
| Tableau 10 | Besoins fonctionnels par profil utilisateur (MoSCoW) | — |
| Tableau 11 | Besoins non fonctionnels | — |
| Tableau 12 | Matrice de traçabilité besoin → fonctionnalité → test | — |
| Tableau 13 | WBS — Lots de travail | — |
| Tableau 14 | Tâches du projet (antériorités et durées) | — |
| Tableau 15 | Matrice RACI | — |
| Tableau 16 | Registre des risques avec score P × I | — |
| Tableau 17 | Plans de mitigation des risques critiques | — |
| Tableau 18 | Stack technique et justifications | — |
| Tableau 19 | Plan de tests | — |
| Tableau 20 | Bilan qualité — Bugs identifiés et corrigés | — |
| Tableau 21 | Retours utilisateurs et améliorations apportées | — |
| Tableau 22 | Business Model Canvas (9 blocs) | — |
| Tableau 23 | Investissement initial du projet | — |
| Tableau 24 | Prévisions de ventes — Année 1 | — |
| Tableau 25 | Projections financières S1 / S2 / Année 1 / Année 2 | — |

---

<div style="page-break-after: always;"></div>

# LISTE DES ABRÉVIATIONS ET ACRONYMES

| Acronyme | Signification |
|----------|---------------|
| API | Application Programming Interface |
| BMC | Business Model Canvas |
| BNF | Besoin Non Fonctionnel |
| BF | Besoin Fonctionnel |
| CDC | Cahier Des Charges |
| CI/CD | Continuous Integration / Continuous Deployment |
| CORS | Cross-Origin Resource Sharing |
| CRUD | Create, Read, Update, Delete |
| CU | Cas d'Utilisation |
| DTO | Data Transfer Object |
| HCP | Haut-Commissariat au Plan (Maroc) |
| HT | Hors Taxes |
| HTTPS | HyperText Transfer Protocol Secure |
| ICE | Identifiant Commun de l'Entreprise (Maroc) |
| IDE | Integrated Development Environment |
| JPA | Java Persistence API |
| JSON | JavaScript Object Notation |
| JWT | JSON Web Token |
| KPI | Key Performance Indicator |
| MAD | Dirham Marocain |
| MoSCoW | Must / Should / Could / Won't have |
| MVC | Model — View — Controller |
| MVP | Minimum Viable Product |
| NoSQL | Not Only SQL |
| PESTEL | Politique, Économique, Social, Technologique, Environnemental, Légal |
| PFA | Projet de Fin d'Année |
| PME / TPE | Petite et Moyenne / Très Petite Entreprise |
| QR | Quick Response (code) |
| RACI | Responsible, Accountable, Consulted, Informed |
| REST | Representational State Transfer |
| RGPD | Règlement Général sur la Protection des Données |
| SaaS | Software as a Service |
| SMART | Specific, Measurable, Achievable, Realistic, Time-bound |
| SPA | Single Page Application |
| SR | Seuil de Rentabilité |
| SWOT | Strengths, Weaknesses, Opportunities, Threats |
| TPE | Très Petite Entreprise |
| TTC | Toutes Taxes Comprises |
| TVA | Taxe sur la Valeur Ajoutée |
| UI / UX | User Interface / User Experience |
| UID | Unique IDentifier |
| UML | Unified Modeling Language |
| UVP | Unique Value Proposition |
| WBS | Work Breakdown Structure |

---
