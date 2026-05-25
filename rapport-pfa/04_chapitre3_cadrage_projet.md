# Chapitre 3 — Cadrage du projet

> *Après avoir validé le problème (Ch.1) et positionné stratégiquement la solution (Ch.2), ce chapitre formalise le projet comme le ferait un chef de projet : tableau de cadrage SMART, choix du cycle de vie, critique structurée de l'existant et justification des choix techniques.*

---

## 3.1 Tableau de cadrage complet (charte projet) ⚠️ étape obligatoire

Le tableau de cadrage ci-dessous constitue le **document de référence opérationnel** du projet. Toute évolution doit être tracée par rapport à cette charte.

**Tableau 5 — Tableau de cadrage projet**

| Rubrique | Contenu |
|----------|---------|
| **Nom du projet** | Application web de gestion de factures multi-société |
| **Contexte et objectif général** | Concevoir, développer et documenter une application web SaaS permettant aux comptables et gérants de TPE/PME marocaines de produire, valider, suivre et archiver leurs factures de manière fiable, conforme et collaborative. |
| **Objectifs spécifiques SMART** | • **S** : application web full-stack React + Spring Boot + MongoDB <br/> • **M** : couverture des 8 frustrations identifiées au Ch.1 + couverture du CDC à 100 % <br/> • **A** : projet réalisable par 1 étudiant sur 10–12 semaines à temps partiel <br/> • **R** : alignée sur la stack maîtrisée et l'écosystème open-source <br/> • **T** : livraison à la fin du semestre académique, soutenance dans les délais |
| **Périmètre INCLUS** | Auth Firebase + rôles USER/ADMIN · CRUD clients, articles, catégories, paramètres · 4 méthodes de calcul TVA · Workflow validation (`EN_ATTENTE → VALIDEE / REJETEE`) · PDF + signature + QR · Email à la validation · Multi-société + multi-devise · Notifications · Dashboard analytique · Export Excel · Archives |
| **Périmètre EXCLUS (V1)** | Comptabilité complète (grand livre, bilan) · Gestion de stock · Paie · App mobile native iOS/Android · Intégration directe DGI (e-facturation) · Connexion bancaire automatique · Module CRM avancé · Multilingue (FR/EN/AR) |
| **Parties prenantes** | Internes : étudiant porteur du projet, encadrant pédagogique, jury PFA. Externes : utilisateurs cibles interviewés (comptables, gérants), futurs clients prospects. |
| **Contraintes** | • **Délai** : 10–12 semaines (S1–S8 + finalisation) <br/> • **Budget** : 0 MAD direct (briques open-source + free tiers cloud) <br/> • **Techniques** : React JS, Spring Boot, MongoDB imposés par le sujet PFA <br/> • **Humaines** : 1 développeur étudiant à temps partiel |
| **Livrables attendus** | • Code source frontend (`gestion-factures/`) et backend (`facturation-api/`) <br/> • Base MongoDB structurée + seeds <br/> • Documentation technique (`realisation-nouveau/`) <br/> • Rapport PFA (ce document) <br/> • Présentation soutenance + démo live |
| **Critères de réussite** | • 100 % des besoins MoSCoW « Must » livrés <br/> • Au moins 3 utilisateurs ayant testé l'app <br/> • Aucun bug critique connu en soutenance <br/> • Couverture des tests fonctionnels ≥ 80 % des CU |
| **Hypothèses** | • L'utilisateur dispose d'un navigateur récent + Internet <br/> • Firebase Auth disponible (free tier suffit pour le MVP) <br/> • MongoDB local ou Atlas free tier suffisants pour la démo |

---

## 3.2 Choix et justification du cycle de vie

### 3.2.1 Tableau comparatif des cycles de vie

**Tableau 6 — Comparatif des cycles de vie projet**

| Cycle de vie | Forces | Faiblesses | Pertinence pour ce projet |
|--------------|--------|------------|---------------------------|
| **Cascade** | Simple, prévisible, documentation forte | Rigide, retour en arrière coûteux, livraison tardive | ❌ Inadapté : besoins évolutifs |
| **Cycle en V** | Tests bien planifiés à chaque niveau | Toujours linéaire, faible adaptabilité | 🟡 Possible mais lourd |
| **Agile (Scrum)** | Itérations courtes, valeur livrée tôt, retour utilisateur intégré | Demande discipline, dépend de l'engagement utilisateur | ✅ Très adapté |
| **Hybride (Agile + jalons cascade)** | Agile pour le dev + jalons fixes pour la soutenance | Demande coordination | ✅ Adapté au contexte PFA |
| **Lean Startup (MVP itératif)** | Validation marché à chaque étape | Risque de perdre la vue d'ensemble | ✅ Mixé avec Scrum |

### 3.2.2 Modèle retenu et justification

Le modèle retenu est un **Scrum adapté à un projet étudiant solo**, combiné à des jalons « cascade » imposés par le calendrier académique (cadrage, soutenance intermédiaire, soutenance finale).

**Justifications concrètes** :

1. Le **CDC évolue** au cours du projet (ajout multi-société et multi-devise en phase finale) : Scrum permet d'intégrer ces changements sans tout casser ;
2. Les **utilisateurs testeurs** ont besoin de voir des versions intermédiaires pour donner du feedback utile ;
3. La **stack technique** (React + Spring Boot) se prête bien aux livraisons fréquentes (build rapide, hot reload) ;
4. Les **phases du dossier `realisation-nouveau/`** correspondent à autant de **sprints** (1 phase = 1 sprint = 1–2 semaines).

**Cérémonies Scrum adaptées** :

| Cérémonie | Fréquence | Adaptation solo |
|-----------|-----------|-----------------|
| Sprint planning | Début de chaque phase | Plan documenté dans `realisation-nouveau/PHASE_N.md` |
| Daily standup | Quotidien | Note personnelle dans un journal de bord |
| Sprint review | Fin de phase | Démo à un testeur + ajustement du backlog |
| Sprint retrospective | Fin de phase | Réflexion écrite : ce qui a marché / à améliorer |
| Backlog refinement | Hebdomadaire | Mise à jour des `PHASE_*.md` |

---

## 3.3 Étude critique de l'existant ⚠️ étape obligatoire

L'étude critique de l'existant se concentre sur les **solutions actuellement utilisées par les utilisateurs cibles** (et non sur des solutions purement académiques). Elle reprend et approfondit l'analyse concurrentielle du Ch.2.

**Tableau 7 — Étude critique de l'existant**

| Solution actuelle | Description | Limites concrètes observées |
|-------------------|-------------|------------------------------|
| **Excel / Word / Papier** | Fichiers locaux ou modèles personnels | • Pas de calcul TVA paramétrable <br/> • Aucune traçabilité <br/> • Doublons de numéros <br/> • Risque de perte / corruption fichier |
| **Sage 100c** | ERP local complet | • Coût ≥ 3 000 MAD/an <br/> • Installation lourde <br/> • Formation longue <br/> • Pas SaaS, donc maintenance interne |
| **EBP Compta** | Logiciel local ou hybride | • Interface datée <br/> • Multi-société payant en option <br/> • Pas de signature numérique native |
| **Facture.net** | SaaS gratuit FR | • Hébergé en France (problème RGPD inverse) <br/> • Mono-société <br/> • Pas de workflow de validation <br/> • Pas localisé Maroc |
| **Zoho Invoice** | SaaS international | • UI en anglais (ou traduction approximative) <br/> • ICE et TVA Maroc non gérés nativement <br/> • Coût plein > 200 MAD/mois |
| **QuickBooks** | SaaS américain | • Très complet mais cher <br/> • Pas de localisation MAD/ICE de qualité |
| **Solutions sur-mesure (SSII MA)** | Développement local | • Coût initial élevé (10 000+ MAD) <br/> • Pas de mises à jour <br/> • Dépendance fournisseur |

### Critique argumentée

L'étude révèle trois faiblesses structurelles communes aux solutions existantes :

1. **Aucun acteur n'offre simultanément** la simplicité d'un Facture.net, la conformité d'un Sage et le multi-société d'un ERP **à un tarif abordable**.
2. **Aucune solution** intègre nativement la **signature numérique + QR code** dès le plan d'entrée.
3. **Le marché marocain** est mal couvert : les acteurs sont soit des géants internationaux non localisés, soit des PME locales sans solution SaaS moderne.

→ Le projet trouve sa **légitimité** dans ce vide concurrentiel.

---

## 3.4 Justification et différenciation de la solution proposée

### 3.4.1 Avantages différenciateurs

| Avantage | Description | Concurrents qui le proposent |
|----------|-------------|------------------------------|
| **Localisation Maroc native** | ICE, TVA 20 %, MAD, archivage 10 ans, conformité loi 09-08 | Aucun à ce niveau |
| **Multi-société natif** | Switch instantané via header HTTP `X-Company-Id` | Sage (payant), Cegid |
| **Workflow validation USER/ADMIN** | Tracé, horodaté, motivé en cas de rejet | Cegid, partiellement EBP |
| **Signature numérique + QR code** | Intégrés dès la V1, base64 PNG + URL/JSON QR | Aucun en freemium |
| **Stack moderne** | React 19 + Spring Boot 3 + MongoDB | Différenciateur dev / scalabilité |
| **Tarification freemium** | 0 MAD plan découverte, 49–99 MAD plan Pro | Facture.net, Henrri (mais limités) |

### 3.4.2 Positionnement technique et fonctionnel

Sur une carte à deux axes (richesse fonctionnelle × simplicité d'usage), le projet se positionne dans le **quadrant supérieur droit** : **riche** (workflow, multi-société, PDF, signature, QR, dashboard, export) **et simple** (SPA Material UI, formulaires guidés, validation Yup).

> *Le chapitre suivant traduit ces choix stratégiques en besoins fonctionnels et non fonctionnels détaillés.*
