# Rapport PFA — Application Web de Gestion de Factures

> **Projet de Fin d'Année** — 4ème année Génie Informatique  
> **Stack** : React JS · Spring Boot · MongoDB · Firebase Authentication  
> **Question centrale** : *Ce projet mérite-t-il d'exister techniquement, économiquement et opérationnellement ?*

Ce dossier contient le rapport PFA rédigé en **Markdown**, découpé en un fichier par section pour faciliter la révision itérative et l'assemblage final en **Word (.docx)**.

Le cahier des charges de rédaction est défini dans [`../PFA_RAPPORT_BRIEF_CURSOR.md`](../PFA_RAPPORT_BRIEF_CURSOR.md).

---

## Ordre d'assemblage (→ `.docx`)

Assembler les fichiers **dans cet ordre** pour produire le document final :

| # | Fichier | Contenu | Volume cible |
|---|---------|---------|--------------|
| 1 | [`00_pages_preliminaires.md`](./00_pages_preliminaires.md) | Page de garde, dédicaces, remerciements, résumés FR/EN, listes figures/tableaux/abréviations | 5–8 p. |
| 2 | [`01_introduction_generale.md`](./01_introduction_generale.md) | Contexte, motivation, problématique, objectifs, organisation | 2–3 p. |
| 3 | [`02_chapitre1_exploration_probleme.md`](./02_chapitre1_exploration_probleme.md) | Design Thinking, 5 Pourquoi, validation terrain, Problem–Solution Fit | 8–15 p. |
| 4 | [`03_chapitre2_analyse_strategique.md`](./03_chapitre2_analyse_strategique.md) | PESTEL, concurrence, Porter, SWOT, UVP | 8–14 p. |
| 5 | [`04_chapitre3_cadrage_projet.md`](./04_chapitre3_cadrage_projet.md) | Charte projet SMART, cycle de vie, critique de l'existant | 5–9 p. |
| 6 | [`05_chapitre4_specification_besoins.md`](./05_chapitre4_specification_besoins.md) | Personas, BF MoSCoW, BNF, traçabilité | 7–12 p. |
| 7 | [`06_chapitre5_planification.md`](./06_chapitre5_planification.md) | WBS, Gantt, RACI, registre des risques, Pareto | 8–14 p. |
| 8 | [`07_chapitre6_conception.md`](./07_chapitre6_conception.md) | Architecture, UML, MongoDB, maquettes UX | 12–20 p. |
| 9 | [`08_chapitre7_realisation.md`](./08_chapitre7_realisation.md) | Stack, sprints, captures, tests, retours utilisateurs | 10–18 p. |
| 10 | [`09_chapitre8_viabilite_entrepreneuriale.md`](./09_chapitre8_viabilite_entrepreneuriale.md) | BMC, faisabilité, seuil de rentabilité, marketing, juridique | 8–14 p. |
| 11 | [`10_conclusion_generale.md`](./10_conclusion_generale.md) | Bilans technique, entrepreneurial, managérial, perspectives | 2–3 p. |
| 12 | [`11_bibliographie.md`](./11_bibliographie.md) | Bibliographie & nétographie (≥ 15 références) | 1–3 p. |
| 13 | [`12_annexes.md`](./12_annexes.md) | Questionnaire, Design Thinking, finances, code, manuel | 5–20 p. |

**Volume total visé** : 90–120 pages (A4, Arial 12 pt).

---

## Conventions de rédaction

| Élément | Règle |
|---------|-------|
| Police (Word) | Arial 12 pt corps · 14 pt H2 · 16 pt H1 |
| Marges | 2,5 cm (tous côtés) · A4 |
| Interligne | 1,15 ou 1,5 |
| Pages préliminaires | Numérotation romaine (i, ii, iii…) |
| Corps du rapport | Numérotation arabe (1, 2, 3…) |
| Figures | `Figure N — Titre` + paragraphe explicatif (3–5 lignes min.) |
| Tableaux | `Tableau N — Titre` + commentaire après le tableau |
| Citations | `[Source, Année]` pour toute donnée chiffrée |

---

## Placeholders à compléter avant impression

Remplacer dans **`00_pages_preliminaires.md`** (et partout où ils apparaissent) :

| Placeholder | Description |
|-------------|-------------|
| `[NOM_ETUDIANT]` | Nom complet de l'étudiant |
| `[NOM_ENCADRANT]` | Encadrant pédagogique |
| `[NOM_ECOLE]` | Établissement |
| `[FILIERE]` | Ex. Génie Informatique |
| `[ANNEE_ACADEMIQUE]` | Ex. 2025–2026 |
| `[VILLE]` | Ville de l'école |

---

## Statut du rapport

### Contenu rédigé

- [x] Structure complète (13 fichiers + README)
- [x] Pages préliminaires (texte — placeholders à remplir)
- [x] Introduction générale
- [x] Chapitre 1 — Exploration du problème & opportunité
- [x] Chapitre 2 — Analyse stratégique & étude de marché
- [x] Chapitre 3 — Cadrage du projet
- [x] Chapitre 4 — Spécification des besoins
- [x] Chapitre 5 — Planification & management
- [x] Chapitre 6 — Conception du système
- [x] Chapitre 7 — Réalisation & implémentation (texte — captures à insérer)
- [x] Chapitre 8 — Viabilité entrepreneuriale
- [x] Conclusion générale
- [x] Bibliographie (35 références)
- [x] Annexes (A à F)

### Finalisation restante

- [ ] Remplir les placeholders (nom, école, encadrant…)
- [ ] Insérer les **captures d'écran annotées** (Ch.7 §7.3)
- [ ] Convertir les diagrammes ASCII en **figures UML** (PlantUML / Mermaid → PNG)
- [ ] Harmoniser les **personas** entre chapitres (Ch.1, Ch.4, Ch.8)
- [ ] Vérifier le workflow statuts factures (`EN_ATTENTE → PAYEE`, pas `VALIDEE`)
- [ ] Générer la **table des matières automatique** dans Word
- [ ] Compléter les **numéros de page** dans les listes figures/tableaux
- [ ] Assemblage et mise en forme **`.docx`** final

---

## Lien avec le code source

| Zone du rapport | Dossier / fichier projet |
|-----------------|--------------------------|
| Architecture & API | `facturation-api/` |
| Frontend React | `gestion-factures/` |
| Documentation technique | `realisation-nouveau/`, `PROJECT_CONTEXT.md` |
| Docker local | `docker-compose.yml` |

---

## Assemblage Word (procédure rapide)

1. Copier le contenu de chaque fichier `.md` dans l'ordre du tableau ci-dessus.
2. Appliquer les styles Word (Titre 1, Titre 2, Normal).
3. Insérer les captures et diagrammes aux emplacements marqués `[Insérer…]`.
4. Générer la table des matières : *Références → Table des matières*.
5. Mettre à jour les listes des figures et tableaux avec les numéros de page.
6. Relire la cohérence inter-chapitres (personas, statuts, numérotation).

---

*Dernière mise à jour : mai 2026*
