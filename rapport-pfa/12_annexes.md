# Annexes

> *Les annexes regroupent les pièces complémentaires qui alourdiraient le corps du rapport mais qui restent utiles à la compréhension et à la reproductibilité du travail.*

---

## Annexe A — Guide d'entretien et questionnaire de validation terrain

### A.1 Guide d'entretien (semi-directif, 30 min)

> *Utilisé pour les 5 entretiens du Ch.1 §1.2.1*

1. **Présentation du participant**
   - Quel est votre poste / votre activité ?
   - Combien êtes-vous dans l'entreprise ?
   - Depuis combien de temps occupez-vous ce rôle ?

2. **Routine de facturation**
   - Combien de factures émettez-vous en moyenne par mois ?
   - Qui les émet ? Qui les valide ?
   - Quel(s) outil(s) utilisez-vous aujourd'hui ?

3. **Frustrations et incidents**
   - Décrivez une situation récente où la facturation a été source de stress.
   - Quelles erreurs revenez-vous le plus souvent corriger ?
   - Avez-vous déjà perdu une facture ou un paiement ?

4. **Workflow et collaboration**
   - Comment se passe la validation entre vous et votre supérieur ?
   - Comment suivez-vous les paiements en retard ?
   - Travaillez-vous avec plusieurs sociétés / entités ?

5. **Outils et besoins**
   - Avez-vous déjà testé un logiciel de facturation ? Pourquoi avez-vous abandonné ?
   - Si vous deviez décrire l'outil idéal, quelles seraient les 3 fonctions essentielles ?
   - Quel budget mensuel seriez-vous prêt à investir pour résoudre ce problème ?

6. **Réglementation**
   - Connaissez-vous le projet de **facturation électronique DGI** ?
   - Comment archivez-vous vos factures aujourd'hui ?

### A.2 Questionnaire en ligne (Google Forms — 22 réponses)

| # | Question | Type |
|---|----------|------|
| 1 | Quel est votre rôle ? (Comptable / Gérant / Freelance / Autre) | Choix unique |
| 2 | Combien de factures émettez-vous par mois ? (0–10 / 11–50 / 51–200 / 200+) | Choix unique |
| 3 | Quel outil utilisez-vous ? (Excel / Word / Sage / Autre logiciel) | Choix multiple |
| 4 | Combien d'heures par semaine consacrez-vous à la facturation ? (< 1h / 1-3h / 3-5h / > 5h) | Choix unique |
| 5 | Avez-vous déjà rencontré une erreur de calcul / numérotation ? | Oui / Non |
| 6 | Notez l'intérêt pour une app web simple, multi-société, signature, QR (1 à 5) | Échelle |
| 7 | Disposition à payer pour un tel outil (par tranche en MAD/mois) | Choix multiple |
| 8 | Quelles fonctionnalités vous intéressent en priorité ? (5 max) | Multi-choix |
| 9 | Souhaiteriez-vous être contacté pour tester la solution ? | Oui / Non + email |

> *Tableau des résultats agrégés présenté dans le Ch.1 §1.8.2.*

---

## Annexe B — Résultats bruts de la démarche Design Thinking

### B.1 Liste complète des idées du brainwriting 6-3-5

1. Application web SaaS multi-société de facturation
2. Add-in Excel avec macros de calcul
3. Plugin WordPress pour vendeurs en ligne
4. Application mobile (Flutter / React Native)
5. Bot WhatsApp Business pour saisir des factures
6. Service de comptable virtuel (humain + chatbot)
7. Marketplace de freelances comptables
8. API publique de calcul TVA Maroc
9. Extension navigateur pour scanner les factures fournisseurs
10. Solution full web + workflow + signature + QR + multi-devise
11. Carte de visite NFC pour générer une facture
12. Mode hors-ligne avec sync (PWA)
13. Intégration directe à un compte bancaire
14. Système de relance automatique par SMS
15. Module devis → facture en 1 clic
16. Tableau de bord prédictif (IA paiements)
17. White-label pour cabinets comptables
18. App "factures dictées" (voice-to-invoice)

### B.2 Synthèse de l'empathy map (matrice complète)

> *Reportée dans le Ch.1 §1.4.1. Documents annexes : photos des post-its de la séance.*

---

## Annexe C — Données financières détaillées

### C.1 Détail mensuel de la projection Année 1 (scénario conservateur)

| Mois | Nouveaux comptes | Payants cumulés | CA (MAD) | CV (10 %) | CF (MAD) | Résultat net (MAD) |
|:----:|:----------------:|:---------------:|:--------:|:---------:|:--------:|:------------------:|
| M1 | 20 | 0 | 0 | 0 | 1 850 | -1 850 |
| M2 | 30 | 0 | 0 | 0 | 1 850 | -1 850 |
| M3 | 50 | 5 | 350 | 35 | 1 850 | -1 535 |
| M4 | 65 | 12 | 850 | 85 | 1 850 | -1 085 |
| M5 | 85 | 20 | 1 400 | 140 | 1 850 | -590 |
| M6 | 120 | 30 | 2 200 | 220 | 1 850 | 130 |
| M7 | 150 | 45 | 3 300 | 330 | 1 850 | 1 120 |
| M8 | 180 | 60 | 4 400 | 440 | 1 850 | 2 110 |
| M9 | 200 | 80 | 5 800 | 580 | 1 850 | 3 370 |
| M10 | 230 | 105 | 7 700 | 770 | 1 850 | 5 080 |
| M11 | 260 | 125 | 9 200 | 920 | 1 850 | 6 430 |
| M12 | 300 | 150 | 11 500 | 1 150 | 1 850 | 8 500 |
| **Total Année 1** | | | **46 700** | **4 670** | **22 200** | **+19 830** |

> *Les valeurs présentées au Ch.8 §8.4.2 sont des **agrégats arrondis** par semestre.*

### C.2 Détail des sources de coûts fixes

| Poste | Mensuel (MAD) | Annuel (MAD) |
|-------|:-------------:|:------------:|
| Hébergement Render (backend) | 70 | 840 |
| MongoDB Atlas M10 | 90 | 1 080 |
| CDN + frontend Render Static | 0 | 0 |
| Domaine + SSL | 8 | 100 |
| Brevo plan Lite (mails) | 70 | 840 |
| Outils dev (IntelliJ Ultimate optionnel) | 0 | 0 |
| Marketing minimum (LinkedIn Ads / SEO) | 1 500 | 18 000 |
| Comptabilité externe | 100 | 1 200 |
| Trésorerie / divers | 12 | 140 |
| **Total** | **1 850** | **22 200** |

---

## Annexe D — Extraits de code source significatifs

### D.1 `InvoiceCalculationService.java` (squelette — Spring Boot)

> *Cœur du calcul des 4 méthodes de TVA — extrait représentatif.*

```java
@Service
public class InvoiceCalculationService {

    public CalculationResult calculate(int methode,
                                       List<InvoiceLine> lignes,
                                       BigDecimal remiseGlobale,
                                       Map<String, BigDecimal> tauxTvaParCategorie) {
        switch (methode) {
            case 1: return calculerSimpleHtTva(lignes);
            case 2: return calculerRemiseParLigne(lignes);
            case 3: return calculerRemiseGlobale(lignes, remiseGlobale);
            case 4: return calculerTvaParCategorie(lignes, tauxTvaParCategorie);
            default: throw new IllegalArgumentException("Méthode " + methode + " inconnue");
        }
    }

    private CalculationResult calculerSimpleHtTva(List<InvoiceLine> lignes) {
        BigDecimal ht = lignes.stream()
                .map(l -> l.getQte().multiply(l.getPrixUnitaire()))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal tva = ht.multiply(new BigDecimal("0.20"));
        BigDecimal ttc = ht.add(tva);
        return new CalculationResult(ht, tva, ttc);
    }

    // ... méthodes 2, 3, 4 sur le même modèle ...
}
```

### D.2 `apiClient.js` (extrait — interception Firebase Token)

```js
import axios from 'axios';
import { auth } from './firebase';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
});

apiClient.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  const companyId = localStorage.getItem('activeCompanyId');
  if (companyId) {
    config.headers['X-Company-Id'] = companyId;
  }
  return config;
});

export default apiClient;
```

### D.3 `FirebaseAuthenticationFilter.java` (extrait — filtre Spring Security)

```java
public class FirebaseAuthenticationFilter extends OncePerRequestFilter {

    private final FirebaseTokenService tokenService;

    @Override
    protected void doFilterInternal(HttpServletRequest req,
                                    HttpServletResponse res,
                                    FilterChain chain) throws IOException, ServletException {
        String header = req.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            String idToken = header.substring(7);
            try {
                AuthenticatedUser user = tokenService.verifyAndLoad(idToken);
                UsernamePasswordAuthenticationToken auth =
                    new UsernamePasswordAuthenticationToken(user, null, user.getAuthorities());
                SecurityContextHolder.getContext().setAuthentication(auth);
            } catch (FirebaseAuthException e) {
                SecurityContextHolder.clearContext();
            }
        }
        chain.doFilter(req, res);
    }
}
```

> *Les extraits ci-dessus représentent les **briques sensibles** du projet. Le code source complet est disponible dans le dépôt Git (`facturation-api/` et `gestion-factures/`).*

---

## Annexe E — Manuel utilisateur (résumé)

### E.1 Installation et accès

1. Aller sur **https://app.[domaine].ma**.
2. Cliquer sur **« Créer un compte »** → email + mot de passe.
3. Le profil utilisateur est créé automatiquement côté API (`POST /users`).
4. Sélectionner ou créer une **société** (ADMIN uniquement pour créer).

### E.2 Création d'une première facture

1. Menu **Clients** → Ajouter un client (nom, email, tel, adresse).
2. Menu **Factures** → bouton **« Nouvelle »**.
3. Choisir le client, ajouter une ou plusieurs lignes (désignation, qté, prix, remise).
4. Choisir la **méthode de calcul** (1 à 4) et éventuellement la **devise**.
5. Visualiser le **preview** (HT / TVA / TTC) puis cliquer **« Soumettre »**.
6. La facture passe en statut **`EN_ATTENTE`**, une notification est envoyée à l'ADMIN.

### E.3 Validation administrateur

1. Menu **Admin → Validation**.
2. Sélectionner une facture `EN_ATTENTE`.
3. Cliquer sur **« Valider »** (passe en `VALIDEE` + email client) ou sur **« Rejeter »** (motif obligatoire).

### E.4 Gestion multi-société

- Cliquer sur le **sélecteur de société** en haut à droite → l'ensemble des données se rafraîchit.
- Pour créer une nouvelle société : **Admin → Sociétés → Ajouter**.

### E.5 Génération PDF et signature

1. Dans **Détail facture**, cliquer sur **« Signer »** → dessiner la signature dans le pad.
2. Cliquer sur **« Télécharger PDF »** → le navigateur télécharge le fichier avec QR + signature intégrés.

### E.6 Export Excel et archives

- Menu **Factures** → bouton **« Exporter Excel »** : génère un `.xlsx` avec toutes les colonnes utiles.
- Menu **Archives** : navigation par année (`YearBounds`) et accès aux factures clôturées.

---

## Annexe F — Compte-rendus de réunions de suivi (extraits)

| Date | Type | Sujet principal | Décisions clés |
|------|------|-----------------|----------------|
| S0 | Réunion encadrant | Cadrage projet, choix stack | Spring Boot 3 + Mongo + Firebase validé |
| S2 | Sprint review | Auth + référentiel | OK — Passage au sprint Factures |
| S4 | Sprint review | Calculs TVA + workflow | Ajustements méthode 4 (TVA par catégorie) |
| S5 | Réunion encadrant | Revue intermédiaire | Validation périmètre + ajout multi-société |
| S6 | Sprint review | PDF + signature + QR | Bug encodage Unicode corrigé |
| S7 | Test utilisateurs | 3 sessions guidées | 6 itérations UX listées Ch.7 §7.5.2 |
| S8 | Réunion encadrant | Pré-soutenance | Validation rapport + démo |

> *Les comptes-rendus complets sont disponibles dans le journal de bord du porteur de projet (Notion).*
