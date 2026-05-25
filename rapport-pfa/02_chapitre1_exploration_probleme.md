# Chapitre 1 — Exploration du problème & opportunité

> *Ce chapitre vise à démontrer que le problème de la facturation manuelle dans les TPE/PME marocaines existe réellement, qu'il affecte des utilisateurs identifiables et que la solution proposée répond à un besoin validé sur le terrain. Il applique une démarche Design Thinking complète, depuis le constat de départ jusqu'à la validation utilisateur.*

---

## 1.1 Contexte et constat de départ

### 1.1.1 Présentation du domaine et du secteur ciblé

La **facturation** est l'acte par lequel une entreprise formalise une transaction commerciale avec un client. Au Maroc, elle est encadrée par le **Code Général des Impôts** (article 145), qui impose la mention obligatoire de la TVA, de l'ICE, de la numérotation séquentielle et de la conservation des documents pendant **10 ans**.

Le secteur visé par ce projet est celui des **TPE et PME marocaines**, plus spécifiquement les structures de **1 à 50 salariés** opérant dans :

- les **services aux entreprises** (conseil, formation, agences digitales, freelances) ;
- le **commerce B2B** (revente, distribution, négoce) ;
- les **prestataires techniques** (informatique, maintenance, ingénierie).

Ces structures partagent un trait commun : elles **émettent suffisamment de factures pour que le sujet soit douloureux** (5 à 200 par mois), mais pas assez pour justifier l'achat d'un ERP complet comme SAP ou Sage 100.

### 1.1.2 Tendances numériques et transformation digitale

Plusieurs indicateurs confirment que le moment est propice à un projet de digitalisation de la facturation :

- Selon le **HCP**, **96 %** du tissu économique marocain est composé de TPE/PME [HCP, 2023].
- L'**ANRT** indique que **75,2 %** des entreprises marocaines disposaient d'une connexion Internet en 2022, contre 56 % en 2017 [ANRT, 2022].
- L'usage du **smartphone professionnel** progresse de plus de **15 % par an**, ouvrant la voie aux applications **responsive / mobile-first**.
- Au niveau international, le **marché mondial du logiciel de facturation** est estimé à **9,5 milliards USD en 2023** avec une croissance annuelle moyenne (CAGR) de **20,4 %** d'ici 2030 [Statista, 2024].
- La **Direction Générale des Impôts (DGI)** marocaine prépare la mise en place progressive de la **facturation électronique obligatoire** d'ici 2026–2027, suivant le modèle français et européen.

### 1.1.3 Difficultés observées et besoins non satisfaits

Plusieurs difficultés concrètes ont été observées sur le terrain :

- **Erreurs de calcul fréquentes** sur les remises composées ou la TVA différenciée par catégorie d'article ;
- **Numérotation non séquentielle** quand plusieurs personnes saisissent en parallèle ;
- **Aucune trace** de qui a créé, modifié ou validé une facture ;
- **Archivage chaotique** : factures stockées dans des dossiers Windows sans nomenclature, ou imprimées et classées physiquement ;
- **Suivi des paiements approximatif**, géré dans un fichier Excel séparé du fichier de facturation ;
- **Aucune relance automatique** des clients en retard.

---

## 1.2 Cartographie des frustrations utilisateurs

### 1.2.1 Méthode de collecte des frustrations

Pour cartographier les frustrations, j'ai combiné trois méthodes complémentaires :

1. **5 entretiens semi-directifs** avec des comptables, gérants de TPE et freelances (durée moyenne 30 minutes).
2. **Un sondage en ligne** diffusé via Google Forms (22 réponses exploitables, échantillon non probabiliste).
3. **Observations directes** lors de l'utilisation d'outils existants (Excel, factures manuscrites).

> *Le guide d'entretien et le questionnaire sont reproduits en **Annexe A**.*

### 1.2.2 Synthèse des principales frustrations

Le tableau ci-dessous synthétise les frustrations les plus citées par les utilisateurs interrogés. Il est mis en évidence dans le rapport car il fonde la légitimité du projet.

**Tableau 1 — Synthèse des frustrations utilisateurs (Top 8)**

| # | Frustration exprimée | Fréquence (n=22) | Verbatim type |
|---|----------------------|------------------|---------------|
| 1 | Calculs TVA / remise à refaire à la main | 86 % | « Je passe une heure par semaine à vérifier les totaux » |
| 2 | Pas de visibilité sur les factures en attente de paiement | 82 % | « Je découvre les impayés au moment des relances » |
| 3 | Numérotation cassée quand plusieurs personnes facturent | 64 % | « Deux factures avec le même numéro, c'est arrivé deux fois » |
| 4 | Validation entre comptable et gérant non tracée | 59 % | « Le patron valide à l'oral, pas de preuve écrite » |
| 5 | Mise en page PDF incohérente, sans signature numérique | 55 % | « Chaque facture a une forme différente selon qui la fait » |
| 6 | Archivage / recherche difficiles | 50 % | « Trouver une facture de 2022, c'est mission impossible » |
| 7 | Pas de gestion multi-société dans Excel | 41 % | « J'ai 3 fichiers Excel pour 3 entités, c'est l'enfer » |
| 8 | Aucune relance automatique des retards | 36 % | « Je relance à la main, donc je relance rarement » |

> Ce tableau montre que **les six premières frustrations dépassent toutes les 50 % de citation**, ce qui démontre l'universalité du problème dans la cible visée. Les frustrations #4, #5 et #7 valident respectivement l'utilité du **workflow de validation**, de la **signature numérique** et de la **gestion multi-société** intégrés à la solution.

---

## 1.3 Formulation structurée du problème

### 1.3.1 Énoncé formel

En reprenant le format obligatoire `« Les [profil] rencontrent des difficultés à [action] parce que [cause racine] »`, le problème est formulé ainsi :

> **« Les comptables et gérants de TPE/PME marocaines rencontrent des difficultés à produire, valider, suivre et archiver leurs factures de manière fiable, conforme et collaborative, parce qu'ils utilisent des outils génériques (Excel, Word, papier) qui ne tracent ni les actions, ni les statuts, ni les paiements, et qui ne savent pas gérer plusieurs sociétés ni un workflow de validation. »**

### 1.3.2 Périmètre et délimitation

| Inclus dans le périmètre | Exclus du périmètre |
|--------------------------|---------------------|
| Création, modification, validation, rejet de factures | Saisie comptable complète (grand livre, bilan) |
| Gestion des clients, articles, catégories, paramètres société | Gestion de stock |
| Génération PDF avec signature et QR | Paie et gestion RH |
| Notifications workflow + email | Gestion bancaire automatisée |
| Dashboard analytique + export Excel | Téléchargement direct vers la DGI (V2) |
| Multi-société et multi-devise (MAD/EUR/USD) | Mobile native iOS/Android (V2) |

---

## 1.4 Démarche Design Thinking — Compréhension utilisateur

### 1.4.1 Profil utilisateur cible (empathy map)

Le persona principal est **Khadija, 34 ans, comptable** dans une PME de services à Casablanca (12 salariés). Son empathy map est synthétisée ci-dessous :

| Dimension | Contenu |
|-----------|---------|
| **Dit** | « Je perds trop de temps à refaire les mêmes opérations » · « Le patron veut un état à 17h » |
| **Pense** | « Si je me trompe sur une TVA, le client me le reproche » · « J'aimerais que ça se fasse tout seul » |
| **Fait** | Tient un fichier Excel pour les factures, un autre pour les paiements, imprime tout |
| **Ressent** | Stress en fin de mois, frustration face aux outils, peur des contrôles fiscaux |
| **Voit** | Des collègues plus avancés qui utilisent Sage mais qui se plaignent du prix |
| **Entend** | « Il faut digitaliser » sans qu'on lui propose un outil adapté à sa taille |
| **Gains attendus** | Gagner 5 heures par semaine, dormir tranquille, présenter des PDF propres |
| **Douleurs** | Erreurs récurrentes, perte de factures, validations orales non tracées |

### 1.4.2 Méthode QQOQCCP appliquée au problème

**Tableau 2 — QQOQCCP appliqué au problème de facturation**

| Lettre | Question | Réponse |
|--------|----------|---------|
| **Q**ui | Qui est concerné ? | Comptables, gérants de TPE/PME, freelances |
| **Q**uoi | Quoi ? | Émission, validation, suivi, archivage de factures |
| **O**ù | Où ? | Au Maroc, dans les structures de 1 à 50 salariés |
| **Q**uand | Quand ? | Quotidien (saisie) et hebdo/mensuel (validation, relances) |
| **C**omment | Comment aujourd'hui ? | Excel, Word, papier, parfois petit logiciel local |
| **C**ombien | Combien ça coûte ? | 3 à 8 heures/semaine perdues + erreurs = pertes nettes |
| **P**ourquoi | Pourquoi maintenant ? | Digitalisation accélérée + future e-facturation DGI |

---

## 1.5 Analyse causale — Méthode des 5 Pourquoi

### 1.5.1 Application complète

**Problème observé** : « La facturation est lente, source d'erreurs et non traçable dans les PME. »

- **Pourquoi 1 ?** Parce que les utilisateurs travaillent sur Excel/Word, qui ne sont pas des outils métier.
- **Pourquoi 2 ?** Parce qu'ils ne trouvent pas de logiciel à la fois simple, abordable et adapté au contexte marocain (TVA, ICE, MAD).
- **Pourquoi 3 ?** Parce que le marché est dominé par des ERP coûteux (Sage, EBP) ou des outils étrangers non localisés (Facture.net).
- **Pourquoi 4 ?** Parce qu'aucun acteur n'a investi pour cibler spécifiquement la **TPE marocaine 1–50 salariés** avec une approche **freemium / mobile-first / multi-société native**.
- **Pourquoi 5 ?** Parce que la digitalisation des PME est restée marginale jusqu'à très récemment (post-Covid) et que les futurs effets de l'**e-facturation obligatoire DGI** ne sont pas encore intégrés par les fournisseurs historiques.

### 1.5.2 Reformulation précise et ciblée

La cause racine identifiée est donc :

> **« L'absence d'une solution SaaS de facturation moderne, abordable, multi-société et conforme à la réglementation marocaine, conçue spécifiquement pour les TPE/PME de 1 à 50 salariés. »**

C'est exactement le **vide stratégique** que ce projet vient combler.

---

## 1.6 Idéation et sélection de la solution

### 1.6.1 Brainwriting 6-3-5 (idées générées)

Lors d'une séance d'idéation (méthode 6-3-5 adaptée en solo + 3 amis), **18 idées** ont été générées. Les plus pertinentes :

1. Application web SaaS multi-société de facturation
2. Add-in Excel avec macros de calcul
3. Plugin WordPress pour vendeurs en ligne
4. Application mobile (Flutter / React Native)
5. Bot WhatsApp Business pour saisir des factures
6. Service de comptable virtuel (humain + chatbot)
7. Marketplace de freelances comptables
8. API publique de calcul TVA Maroc
9. Extension navigateur pour scanner les factures fournisseurs
10. Solution **full web + workflow + signature + QR + multi-devise**

### 1.6.2 Matrice d'impact × faisabilité

| Idée | Impact (1-5) | Faisabilité (1-5) | Score | Décision |
|------|--------------|-------------------|-------|----------|
| 1. App SaaS multi-société | 5 | 4 | **20** | ✅ Retenue |
| 10. Web + workflow + signature + QR + multi-devise | 5 | 4 | **20** | ✅ Fusionnée avec #1 |
| 4. App mobile Flutter | 4 | 2 | 8 | 🟡 Repoussée à V2 |
| 5. Bot WhatsApp | 3 | 2 | 6 | ❌ Abandonnée |
| 6. Comptable virtuel | 5 | 1 | 5 | ❌ Hors compétence |
| 2. Add-in Excel | 2 | 4 | 8 | ❌ Faible valeur |
| 8. API publique TVA | 3 | 3 | 9 | 🟡 Sous-produit possible |

### 1.6.3 Solution retenue et justification

La solution retenue est donc :

> **Une application web SaaS de gestion de factures multi-société, basée sur React 19 + Spring Boot 3 + MongoDB + Firebase Auth, intégrant nativement workflow de validation, signature numérique, QR code, multi-devise, notifications, dashboard analytique et export Excel.**

Elle combine **impact maximal** (couvre les 8 frustrations principales) et **faisabilité élevée** (stack maîtrisée, briques open-source matures, écosystème riche).

---

## 1.7 Hypothèses de départ

| Type d'hypothèse | Énoncé | Comment la tester |
|------------------|--------|-------------------|
| **Hypothèse problème** | « ≥ 70 % des comptables PME estiment perdre plus de 3h/semaine sur la facturation. » | Sondage Google Forms |
| **Hypothèse solution** | « Une app web simple avec workflow et PDF auto suffit à diviser ce temps par 3. » | Prototype + tests utilisateurs |
| **Hypothèse valeur** | « ≥ 50 % des répondants seraient prêts à payer 49–99 MAD / mois pour cet outil. » | Question tarification dans le sondage |

---

## 1.8 Validation terrain ⚠️ étape critique

### 1.8.1 Méthode de validation

La validation a été menée en **deux temps** :

1. **Sondage quantitatif** (Google Forms) — 22 réponses exploitables, profils ciblés (comptables, gérants TPE, freelances B2B).
2. **Entretiens qualitatifs** — 5 entretiens approfondis pour confirmer les motivations et la disposition à payer.

### 1.8.2 Résultats clés et décision GO / PIVOT / ABANDON

| Indicateur mesuré | Résultat | Verdict |
|-------------------|----------|---------|
| Perte de temps déclarée > 3h/semaine | **77 %** | ✅ Hypothèse problème validée |
| Intérêt pour la solution (note ≥ 4/5) | **82 %** | ✅ Hypothèse solution validée |
| Disposition à payer 49–99 MAD/mois | **55 %** | ✅ Hypothèse valeur validée |
| Souhait fonctionnalité multi-société | **41 %** | ✅ Justifie le multi-société natif |
| Intérêt pour signature + QR | **64 %** | ✅ Justifie ces modules |

**Décision : GO.** Les trois hypothèses fondamentales sont validées au-dessus du seuil critique de 50 %, et plusieurs fonctionnalités secondaires (multi-société, signature, QR) ont reçu un intérêt suffisant pour être intégrées au MVP.

---

## 1.9 Adéquation Problème–Solution (Problem–Solution Fit)

### 1.9.1 Pourquoi cette solution répond à ce problème

| Frustration utilisateur (Tableau 1) | Réponse apportée par le projet |
|--------------------------------------|---------------------------------|
| Calculs manuels à refaire | 4 méthodes de calcul automatiques (HT+TVA, remise ligne, remise globale, TVA par catégorie) |
| Pas de visibilité sur les impayés | Dashboard + centre de relance + statuts factures |
| Numérotation cassée | Génération séquentielle côté API (`/factures/next-numero`) |
| Validation non tracée | Workflow ADMIN explicit (`EN_ATTENTE → VALIDEE / REJETEE`) avec horodatage et auteur |
| Mise en page PDF incohérente | Template PDF unifié (jsPDF) avec signature et QR |
| Archivage difficile | Page Archives + recherche + filtres + export Excel |
| Pas de multi-société | Multi-société natif (`X-Company-Id` côté API) |
| Pas de relance | Centre de relance + notifications |

### 1.9.2 Transition vers l'analyse stratégique

Le problème est défini, validé, et la solution répond précisément aux besoins exprimés. Avant de cadrer le projet sur le plan opérationnel (Ch.3), il convient de **positionner cette solution dans son environnement externe** : marché, concurrents, environnement légal et économique. C'est l'objet du **Chapitre 2**, qui présente l'analyse stratégique et l'étude de marché.

---

> *Ce chapitre a permis de démontrer que le problème de la facturation manuelle est réel, mesurable et partagé par la grande majorité des comptables et gérants de TPE/PME marocaines. La solution proposée, validée par le terrain, présente un Problem–Solution Fit fort. Le chapitre suivant analyse l'environnement de marché dans lequel elle s'insère.*
