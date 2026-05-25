# Chapitre 8 — Viabilité entrepreneuriale & modèle d'affaires

> *Ce chapitre démontre que le projet, au-delà de sa solidité technique, peut **exister économiquement et commercialement**. Il s'appuie sur le Business Model Canvas (BMC), une étude de faisabilité chiffrée, le calcul du seuil de rentabilité, la stratégie marketing et l'analyse de conformité juridique. Les segments du BMC reprennent les personas du Ch.4 et la proposition de valeur reprend la solution validée au Ch.1.*

---

## 8.1 Business Model Canvas — 9 blocs ⚠️ étape obligatoire

Le BMC ci-dessous est la **pierre angulaire** de l'analyse entrepreneuriale. Il est mis en évidence car il synthétise toute la dimension business du projet.

**Tableau 16 — Business Model Canvas (9 blocs) — Application Gestion Factures**

| # | Bloc | Contenu adapté au projet |
|---|------|--------------------------|
| **1** | **Segments clients** | • TPE marocaines 1–10 salariés (cœur de cible) <br/> • PME 11–50 salariés (segment Pro) <br/> • Freelances B2B (consultants, agences, IT) <br/> • Cabinets comptables (réseau de prescription) — _cohérent Ch.4 personas Khadija, Hicham, Yassine_ |
| **2** | **Proposition de valeur** | « Une application web simple, multi-société et conforme aux exigences marocaines (ICE, TVA, MAD), qui fait économiser 3 à 5 heures par semaine à chaque comptable, pour un tarif freemium à 49–99 MAD/mois. » — _cohérent solution Ch.1.6.3_ |
| **3** | **Canaux** | • Site web vitrine + SEO local (Maroc) <br/> • LinkedIn Ads (cibles : comptables, gérants TPE) <br/> • Partenariats cabinets comptables (commission) <br/> • Bouche-à-oreille via plan freemium <br/> • Démos webinars mensuelles |
| **4** | **Relations clients** | • Self-service (sign-up direct sur le site) <br/> • Support email + WhatsApp Business <br/> • Tutoriels vidéo (manuel utilisateur en Annexe E) <br/> • Communauté Facebook / LinkedIn de comptables |
| **5** | **Sources de revenus** | • **Plan Découverte** : gratuit (1 société, ≤ 20 factures/mois) <br/> • **Plan Pro** : 49 MAD/mois (3 sociétés, factures illimitées, signature/QR) <br/> • **Plan Business** : 99 MAD/mois (10 sociétés, multi-devise, export Excel avancé, support prio) <br/> • **Plan Cabinet** : 299 MAD/mois (sociétés illimitées, multi-utilisateurs) <br/> • Commission partenaires (10 % des abonnements apportés) |
| **6** | **Ressources clés** | • **Tech** : codebase React/Spring/Mongo + Firebase Auth <br/> • **Humaines** : 1 dev fullstack (porteur), futurs 1 marketeur + 1 support <br/> • **Marque** : nom + identité visuelle navy/or <br/> • **Capital initial** : ~ 30 000 MAD (cf. §8.2) |
| **7** | **Activités clés** | • Développement produit (sprints continus) <br/> • Acquisition clients (SEO, ads, partenariats) <br/> • Support utilisateur (helpdesk) <br/> • Veille réglementaire (DGI, RGPD, Loi 09-08) <br/> • Maintenance et sécurité |
| **8** | **Partenaires clés** | • **Hébergeur cloud** : Render / Railway / OVH <br/> • **MongoDB Atlas** (DBaaS) <br/> • **Firebase / Google** (auth) <br/> • **Brevo / Mailgun** (emails transactionnels) <br/> • **Cabinets d'expertise comptable** (canal B2B2C) <br/> • Stripe / CMI (futur paiement en ligne) |
| **9** | **Structure des coûts** | **Fixes mensuels (estimés)** : <br/> • Hébergement (Render + Mongo Atlas) : ~ 250 MAD <br/> • Domaine + email + SSL : ~ 50 MAD <br/> • Brevo (mails transactionnels) : ~ 0 MAD (free tier MVP) <br/> • Marketing initial : ~ 1 500 MAD <br/> **Variables** : commission paiement (3 %), coût client acquis (CAC ~ 80 MAD) |

> *Cohérence vérifiée : les segments correspondent aux personas du Ch.4 (Khadija = TPE 1-10, Hicham = PME, Yassine = freelance) ; la proposition de valeur reprend mot pour mot la solution validée au Ch.1 §1.6.3.*

---

## 8.2 Étude de faisabilité technique ⚠️ étape obligatoire

### 8.2.1 Ressources matérielles et logicielles nécessaires

| Élément | Description | Coût indicatif |
|---------|-------------|----------------|
| Poste de développement | Ordinateur 16 Go RAM, SSD 512 Go | Déjà détenu |
| Hébergement frontend | Render Free / Vercel Hobby | 0 MAD/mois |
| Hébergement backend Spring Boot | Render Starter (512 Mo) | ~ 70 MAD/mois |
| MongoDB Atlas | M0 free (512 Mo, max 5 sociétés démo) puis M10 | 0 → 90 MAD/mois |
| Domaine + SSL Let's Encrypt | `.ma` ou `.com` | ~ 100 MAD/an |
| Firebase Auth | Free (≤ 50 000 MAU) | 0 MAD |
| Service mail (Brevo) | Free (300 mails/jour) puis Lite | 0 → 70 MAD/mois |
| Outils dev (VS Code, IntelliJ Community, Postman) | Gratuits | 0 |
| GitHub Pro (optionnel) | Pour Actions privées étendues | 40 MAD/mois (≈ 4 USD) |

### 8.2.2 Ressources humaines

| Profil | Charge V1 (MVP) | Charge V2 (croissance) |
|--------|-----------------|------------------------|
| Développeur fullstack | 1 personne, 10–12 semaines | 1 temps plein |
| Marketing digital | — | 0,5 ETP |
| Support utilisateur | — | 0,5 ETP |
| Designer UX/UI (mission ponctuelle) | — | Freelance 5 j/an |

### 8.2.3 Investissement initial estimé

**Tableau 17 — Investissement initial estimé pour le lancement commercial**

| Élément | Quantité | Coût unitaire (MAD) | Coût total (MAD) |
|---------|----------|---------------------|------------------|
| Développement logiciel (déjà réalisé en PFA) | — | — | 0 |
| Hébergement Cloud (Render + Mongo Atlas) — 12 mois | 12 mois | 200 | **2 400** |
| Domaine + SSL — 2 ans | 2 ans | 100 | **200** |
| Identité visuelle (logo pro + charte) | 1 | 1 500 | **1 500** |
| Site web vitrine | 1 | 4 000 | **4 000** |
| Marketing de lancement (LinkedIn Ads + SEO) | 3 mois | 2 500 | **7 500** |
| Création juridique (auto-entrepreneur Maroc) | 1 | 1 500 | **1 500** |
| Déclaration CNDP + frais avocat conformité | 1 | 3 000 | **3 000** |
| Tampons, factures pro, comptabilité (an 1) | 1 | 3 000 | **3 000** |
| Trésorerie de sécurité (6 mois) | 1 | 6 000 | **6 000** |
| **TOTAL investissement initial** | | | **≈ 29 100 MAD** |

> *Le projet est financièrement accessible à un étudiant entrepreneur ou à un porteur individuel sans levée de fonds. Le poste « développement » est zéro car la V1 est déjà livrée dans le cadre du PFA.*

---

## 8.3 Étude de faisabilité commerciale

### 8.3.1 Prévisions de ventes

**Hypothèses prudentes (scénario conservateur)** :

- 20 % de conversion gratuit → payant après 3 mois.
- 50 nouveaux comptes gratuits / mois au mois 6, puis +30 % / mois.
- Mix prix Pro/Business/Cabinet : 70 % / 25 % / 5 %.

| Mois | Nouveaux comptes gratuits | Comptes payants cumulés | CA mensuel (MAD) |
|------|--------------------------|-------------------------|------------------|
| M1 | 20 | 0 | 0 |
| M3 | 50 | 5 | 350 |
| M6 | 120 | 30 | 2 200 |
| M9 | 200 | 80 | 5 800 |
| M12 | 300 | 150 | 11 500 |
| M18 | 450 | 280 | 21 500 |
| M24 | 600 | 420 | 33 600 |

### 8.3.2 Coûts variables et CA projeté

| Produit / Plan | Prix mensuel (MAD) | Quantité mensuelle visée (M12) | CA mensuel (MAD) |
|----------------|--------------------|------------------------------|------------------|
| Plan Découverte (gratuit) | 0 | 300 nouveaux + 1 200 cumulés | 0 |
| Plan Pro | 49 | 105 | 5 145 |
| Plan Business | 99 | 38 | 3 762 |
| Plan Cabinet | 299 | 8 | 2 392 |
| **Total CA mensuel M12** | | | **≈ 11 300 MAD** |

---

## 8.4 Étude de faisabilité financière ⚠️ étape obligatoire

### 8.4.1 Calcul du seuil de rentabilité

**Hypothèses (mensualisées)** :

- **Charges fixes (CF)** = hébergement (~ 250) + outils (~ 100) + marketing minimum (~ 1 500) = **1 850 MAD / mois**
- **Charges variables (CV)** ≈ **10 %** du CA (commissions, support marginal, mails)
- **Prix moyen** d'un abonnement payant ≈ **75 MAD / mois** (panier mix)

**Formule du seuil de rentabilité (SR)** :

> SR (CA) = Charges Fixes / (1 − CV/CA) = 1 850 / (1 − 0,10) = **≈ 2 055 MAD/mois de CA**

→ Soit environ **27 à 28 abonnements payants moyens** pour atteindre le **point mort mensuel**.

D'après les prévisions du §8.3.1, ce seuil est atteint **entre le mois 6 et 7**.

**Figure 17 — Graphique du seuil de rentabilité (à intégrer dans le Word)**

```
CA / MAD
    │
12 000│                                            ●  ← M12 (≈ 11 300)
    │                                       ●
 9 000│                                  ●
    │                              ●
 6 000│                       ●
    │                  ●
 3 000│            ●                                     ── SR ≈ 2 055
    │       ●  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
    │    ● Point mort atteint ≈ M6–M7
    │  ●
    └────────────────────────────────────────────────► mois
       M1    M3    M6    M9   M12   M18   M24
```

### 8.4.2 Projections financières S1 / S2 / Année 1 / Année 2

**Tableau 18 — Projection de résultat (scénario conservateur)**

| Indicateur | S1 (M1-6) | S2 (M7-12) | **Année 1** | **Année 2** |
|------------|-----------|------------|-------------|-------------|
| CA cumulé (MAD) | 3 500 | 38 000 | **41 500** | **220 000** |
| Charges fixes (MAD) | 11 100 | 11 100 | **22 200** | **30 000** |
| Charges variables (10 %) | 350 | 3 800 | 4 150 | 22 000 |
| **Résultat net (MAD)** | **-7 950** | **+23 100** | **+15 150** | **+168 000** |

> L'année 1 est **bénéficiaire dès la fin S2**, avec un solde net positif sur l'exercice. L'année 2 montre une forte montée en charge, attendue grâce à l'effet réseau (cabinets comptables) et à la future obligation **e-facturation DGI**.

### 8.4.3 Analyse du taux de churn et de croissance

| Indicateur | Hypothèse réaliste | Objectif |
|------------|---------------------|----------|
| Churn mensuel (résiliation) | 5 % | < 3 % |
| Taux de conversion freemium → payant | 20 % | 25 % |
| Coût d'acquisition client (CAC) | 80 MAD | < 60 MAD |
| Lifetime Value (LTV) | 75 × 18 mois × 0.95^N ≈ ~ 900 MAD | LTV / CAC ≥ 5 |

---

## 8.5 Stratégie marketing et lancement

### 8.5.1 Segmentation

| Segment | Critères | Taille indicative au Maroc |
|---------|----------|----------------------------|
| **Freelances B2B** | 1 personne, < 30 ans, B2B, IT/Conseil/Design | ~ 50 000 |
| **TPE 1–10 salariés** | Commerce, services, B2B, < 5 MMAD CA | ~ 300 000 |
| **PME 11–50 salariés** | Multi-équipes, comptable interne, multi-société courant | ~ 100 000 |
| **Cabinets comptables** | Prescripteurs, gèrent 10–100 clients | ~ 5 000 |

### 8.5.2 Ciblage et positionnement

- **Cible principale (M1–M12)** : **TPE 1–10 salariés** (densité + sensibilité prix + simplicité de décision).
- **Cible secondaire (M12+)** : cabinets comptables (effet levier).
- **Positionnement** : « La facturation moderne **simple et localisée Maroc**, pour la TPE qui n'a pas besoin d'un ERP ».

### 8.5.3 Mix marketing 4P

| P | Détail |
|---|--------|
| **Produit** | App web SaaS, multi-société, signature, QR, multi-devise, dashboard, export. Mises à jour mensuelles. |
| **Prix** | Freemium 0 MAD · Pro 49 MAD · Business 99 MAD · Cabinet 299 MAD. **Stratégie de pénétration** au lancement, avec montée progressive vers l'**alignement** sur la valeur. |
| **Place (distribution)** | Web app (https://app.[domaine]) responsive — accessible sur mobile et desktop. API REST publique partielle pour intégrations futures. |
| **Promotion** | SEO local (« logiciel facturation Maroc », « facture ICE TVA »), LinkedIn Ads ciblées comptables, webinars mensuels, parrainages, partenariats cabinets, présence salons PME. |

---

## 8.6 Aspects juridiques et réglementaires

### 8.6.1 Statut juridique envisagé

| Phase | Statut | Pourquoi |
|-------|--------|----------|
| Lancement / MVP | **Auto-entrepreneur Maroc** | Simplicité administrative, charges réduites, plafond CA 500 000 MAD |
| Croissance (>500 k MAD CA) | **SARL** ou **SARL AU** | Crédibilité B2B, possibilité d'embauche, séparation patrimoniale |
| Internationalisation | **SAS / SARL FR** + partenariat MA | Adapté aux levées de fonds européennes |

### 8.6.2 Conformité données personnelles

- **Loi 09-08 (Maroc)** : déclaration à la **CNDP** (Commission Nationale de contrôle de la protection des Données à caractère Personnel) — **obligatoire**.
- **RGPD (UE)** : applicable dès qu'un utilisateur européen ou un client européen est traité.
- **Mesures techniques** : HTTPS, JWT Firebase, hachage gestion mots de passe déléguée à Firebase, séparation des données par `companyId`, droit à l'oubli implémenté (suppression compte + anonymisation factures).
- **Mentions légales** : politique de confidentialité, CGU et CGV à publier sur le site.

### 8.6.3 Propriété intellectuelle

- **Marque** : dépôt OMPIC (Office Marocain de la Propriété Industrielle et Commerciale) — ~ 1 500 MAD.
- **Code source** : propriété du porteur, hébergé sur GitHub privé.
- **Bibliothèques tierces** : conformité licences MIT / Apache 2.0 (React, Spring, MongoDB Community) — audit licence systématique.

---

## 8.7 Scalabilité et roadmap produit

### 8.7.1 Roadmap V1 → V2 → V3

| Version | Période | Fonctionnalités majeures |
|---------|---------|---------------------------|
| **V1 (MVP)** | T0 – M3 | Auth, CRUD, 4 méthodes calcul, workflow, PDF, signature, QR, dashboard, export Excel, multi-société, multi-devise |
| **V2** | M4 – M9 | App mobile (React Native), paiement en ligne (Stripe/CMI), import OCR factures fournisseur, intégration Sage/Cegid |
| **V3** | M10 – M18 | E-facturation DGI Maroc (dépôt direct), IA d'aide à la saisie, devis → facture automatique, multi-langue (AR/FR/EN), API publique |

### 8.7.2 Marchés à conquérir et leviers de croissance

- **Marchés** : Maroc → Maghreb (Tunisie, Algérie) → Afrique francophone subsaharienne.
- **Leviers** :
  - Adoption massive due à l'obligation **e-facturation DGI** (effet réglementaire).
  - Marketplace de **plugins** (intégration banque, OCR, expert-comptable).
  - Effet **freemium viral** (l'utilisateur invite son comptable).
  - White-label pour cabinets comptables.

---

> *Le projet est techniquement fonctionnel, commercialement viable et juridiquement encadré. Le seuil de rentabilité est atteint dès le 6ᵉ mois selon le scénario conservateur. La conclusion générale synthétise les apports de ce travail.*
