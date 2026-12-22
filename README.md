# lumox — Portfolio BTS SIO SISR

Site statique fait avec [Astro](https://astro.build), publié sur GitHub Pages :
**https://aleskandrovitch.github.io/lumox/**

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:4321/lumox/
npm run build    # génère dist/ (site en ligne) et cle-usb/ (version clé USB)
```

## Où modifier quoi

| Je veux changer…                       | Fichier                                   |
| -------------------------------------- | ----------------------------------------- |
| Nom, e-mail, LinkedIn, école, accroche | `src/data/profil.ts`                      |
| Frise du parcours, projet pro          | `src/data/parcours.ts`                    |
| Compétences techniques (niveaux)       | `src/data/competences.ts` (liste `techniques`) |
| Alternance (entreprise, missions)      | `src/data/alternance.ts`                  |
| Sujet et méthode de veille             | `src/data/veille.ts`                      |
| Ajouter une réalisation                | nouveau dossier `src/content/realisations/<nom>/` avec un `index.md` |
| Ajouter un compte rendu PDF            | déposer le `.pdf` dans le dossier de la réalisation |
| Ajouter une fiche de veille            | nouveau fichier `src/content/veille/*.md` (modèle ci-dessous) |
| Tableau de synthèse, CV (PDF)          | `public/docs/tableau-de-synthese.pdf`, `public/docs/cv.pdf` |
| Couleurs, polices                      | `src/styles/global.css` (variables en haut) |

Une section sans contenu est masquée automatiquement : e-mail et LinkedIn vides, pas de CV ni de tableau
de synthèse dans `public/docs/`, liste `techniques` vide, entreprise d'alternance vide (la page Alternance
sort alors du menu), aucune fiche de veille. Il suffit de remplir le fichier pour que la section apparaisse.

Modèle de fiche de veille (`src/content/veille/2027-01-mon-sujet.md`) :

```markdown
---
titre: "Titre de l'information"
date: "2027-01-15"          # date de publication de l'info (obsolescence)
type: "Article"             # Article, Vidéo, Podcast, Rapport, Publication, Alerte
auteur: "Nom de l'auteur"
auteurQualite: "chercheur en sécurité"   # réputation, fonction
source: "Nom du média"
lien: "https://…"
pertinence: 3               # 1 utile, 2 importante, 3 essentielle
pourquoi: "Ce que cette info apporte au sujet IA × cybersécurité."
tags: ["IA offensive", "hameçonnage"]
---

**Résumé.** …
```

Avant de publier un compte rendu, masquer mots de passe, adresses IP et autres données sensibles (texte et captures).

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

## Version clé USB

Une copie complète du site, PDF compris, qui s'ouvre par double-clic, sans internet ni installation : le secours pour le jour de l'oral.
Elle est refaite à chaque publication à partir du même contenu, il n'y a rien à maintenir en double.

1. Télécharger **https://aleskandrovitch.github.io/lumox/portfolio-cle-usb.zip** (ou lancer `npm run build` et prendre le dossier `cle-usb/`).
2. Clic droit sur le `.zip`, « Extraire tout », puis copier le dossier extrait sur la clé.
3. Sur la clé, double-cliquer sur `OUVRIR-LE-PORTFOLIO.html`.

La clé ne se met pas à jour toute seule : refaire ces étapes après chaque changement du site, et une dernière fois avant l'oral.
La date de génération est dans `LISEZ-MOI.txt`.

`scripts/version-cle.mjs` fait la conversion et bloque la construction si un lien interne est cassé.

## Travailler avec Claude Code

La configuration est dans le dépôt, elle s'applique à chaque session ouverte sur lumox :

- **`/nouvelle-realisation <compte rendu>`** : crée la fiche d'une réalisation à partir d'un compte rendu (PDF ou Word), avec les compétences et le PDF anonymisé.
- **`/nouvelle-veille <lien>`** : crée une fiche de veille à partir d'un article ou d'une vidéo.
- **Serveurs MCP** (`.mcp.json`, approuvés automatiquement) : la documentation officielle d'Astro, et Playwright pour que Claude ouvre le site dans un navigateur et vérifie le rendu.
- **Hooks** (`.claude/settings.json`), sans rien à lancer :
  - après chaque fichier modifié par Claude dans `src/` ou `public/`, y compris les PDF, une recherche d'adresses IP, de mots de passe et de clés oblige Claude à les masquer ;
  - quand Claude termine une tâche qui a touché au site, l'anonymisation est revérifiée, puis `npm run check` et `npm run build` sont lancés ; en cas d'erreur, Claude corrige avant de rendre la main.
  - Une valeur signalée à tort se met dans `.claude/anonymisation-autorise.txt`.
