# lumox — Portfolio BTS SIO SISR

Site statique fait avec [Astro](https://astro.build), publié sur GitHub Pages :
**https://aleskandrovitch.github.io/lumox/**

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:4321/lumox/
npm run build    # génère dist/
```

## Où modifier quoi

| Je veux changer…                       | Fichier                                   |
| -------------------------------------- | ----------------------------------------- |
| Nom, e-mail, LinkedIn, école, accroche | `src/data/profil.ts`                      |
| Frise du parcours, projet pro          | `src/data/parcours.ts`                    |
| Compétences techniques (niveaux)       | `src/data/competences.ts`                 |
| Stages                                 | `src/data/stages.ts`                      |
| Sujet et méthode de veille             | `src/data/veille.ts`                      |
| Ajouter une réalisation                | nouveau dossier `src/content/realisations/<nom>/` avec un `index.md` |
| Ajouter un compte rendu PDF            | déposer le `.pdf` dans le dossier de la réalisation |
| Ajouter une fiche de veille            | nouveau fichier `src/content/veille/*.md` (copier un exemple : date, type, auteur, source, pertinence 1–3, pourquoi, tags) |
| Tableau de synthèse, CV (PDF)          | `public/docs/tableau-de-synthese.pdf`, `public/docs/cv.pdf` |
| Couleurs, polices                      | `src/styles/global.css` (variables en haut) |

Tout texte entre `[crochets]` est une supposition à remplacer.
Les fiches marquées `exemple: true` affichent un badge « exemple » : passez-le à `false` (ou supprimez la ligne) une fois le contenu réel écrit.

### Comptes rendus PDF

Tout PDF déposé dans `src/content/realisations/<nom>/` s'affiche automatiquement dans la page de la réalisation, avec une visionneuse intégrée (un onglet par PDF) et des boutons Ouvrir / Télécharger.
Le titre affiché vient du nom du fichier : `02-compte-rendu-tests.pdf` devient « Compte rendu tests » (le numéro au début sert juste à l'ordre).

Pour créer une réalisation, le plus simple est de copier un dossier existant et de modifier son `index.md`.

Une réalisation se rattache aux compétences du bloc 1 (grille officielle, annexe 8-3) via
`competences: ["C1.1", "C1.5", "C5.2"]`. Le premier chiffre est la compétence, le second la
sous-compétence, dans l'ordre de la grille (C1.5 = « Gérer des sauvegardes »). La liste complète
avec les codes est dans `src/data/competences.ts`. La matrice et la couverture de la page
Compétences se mettent à jour toutes seules ; une sous-compétence non couverte est marquée « à couvrir ».

## Sécurité

- À chaque publication, les métadonnées de tous les PDF (auteur, logiciel, dates, XMP) sont retirées automatiquement (`scripts/nettoyer-pdf.mjs`, lancé par `npm run build`). Les fichiers d'origine dans le dépôt ne sont pas modifiés.
- Les actions GitHub sont figées sur une empreinte précise ; Dependabot propose chaque semaine les mises à jour (npm et actions) sous forme de PR.

## Publication

Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque push sur `main`.
À faire une seule fois : *Settings → Pages → Build and deployment → Source : GitHub Actions*.
