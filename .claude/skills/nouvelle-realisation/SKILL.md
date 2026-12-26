---
name: nouvelle-realisation
description: Ajoute une réalisation au portfolio à partir du compte rendu d'Alex (PDF ou Word) - fiche Markdown, compétences du bloc 1, PDF anonymisé.
argument-hint: "[chemin du compte rendu]"
disable-model-invocation: true
---

# Ajouter une réalisation

Alex fournit le compte rendu d'un TP, d'un projet ou d'une mission en alternance : $ARGUMENTS
S'il n'a rien fourni, demande-lui le fichier avant de commencer.

## Où vont les fichiers

Une réalisation = un dossier `src/content/realisations/<slug>/` qui contient :

- `index.md` : la fiche (frontmatter + texte) ;
- un ou plusieurs PDF : ils sont détectés et affichés automatiquement sur la page, triés par nom de fichier. Le nom du fichier devient le titre du document (`compte-rendu-tp-azure.pdf` → « Compte rendu tp azure »), donc nomme-le clairement, en minuscules avec des tirets. Un numéro au début (`01-`, `02-`) sert seulement à fixer l’ordre et n’apparaît pas dans le titre.

Prends `src/content/realisations/azure-wikijs-ad/` comme modèle de ton et de structure.

## Étapes

1. **Lire le compte rendu en entier.** Pour un `.docx`, convertis-le d'abord : `soffice --headless --convert-to pdf --outdir <dossier> <fichier>`.
2. **Choisir le slug** : court, en minuscules, avec des tirets, d'après le sujet (ex. `pfsense-vlan`, `ad-glpi`).
3. **Compétences** : reprends les codes écrits en haut de la 1re page du compte rendu. S'il n'y en a pas, propose-les à Alex en justifiant chacune. Chaque code doit exister dans `src/data/competences.ts` (C1.1 … C6.4, ou un bloc entier comme « C1 ») : vérifie-le dans ce fichier, n'invente pas de code.
4. **Écrire `index.md`** avec ce frontmatter (type `Realisation` de `src/data/contenus.ts`) :

   ```yaml
   ---
   titre: "…"
   resume: "Une ou deux phrases : ce qui a été fait et pourquoi."
   contexte: "Formation"   # ou "Alternance" ou "Personnel" (Alex est en alternance, jamais « Stage »)
   periode: "Mois AAAA"
   competences: ["C1.3", "C4.1"]
   outils: ["…", "…"]
   court: "…"              # nom court affiché sur l'accueil
   enBref:                  # une phrase chacun : le jury a très peu de temps
     besoin: "…"
     solution: "…"
     resultat: "…"
   schema:                  # facultatif : chaîne de machines, voir azure-wikijs-ad
     legende: "…"
     noeuds: [{ nom: "…", role: "…", lien: { texte: "…", port: "TCP 443" } }, { nom: "…", role: "…", zone: "…" }]
   ordre: 2                 # position dans la liste ; regarde les réalisations existantes
   ---
   ```

   Puis les sections, en ne gardant que celles que le compte rendu permet de remplir : `## Contexte`, `## Objectifs`, `## Réalisation`, `## Tests et validation`, `## Problèmes rencontrés`, `## Bilan et améliorations`.
   Écris en français, phrases simples, termes techniques exacts. **N'invente rien** : pas de résultat, de chiffre ni de détail absent du compte rendu, et aucun texte d'attente du type « à compléter ».
5. **Anonymiser le PDF publié.** Masque les mots de passe, les adresses IP et les données techniques sensibles (clés, jetons, noms d'hôtes internes du client si sensibles). Ne masque pas les infos sur Alex déjà publiques sur le portfolio, ni le nom de l'école ou du client.
   Le plus fiable est de corriger la source (le `.docx`) puis de la reconvertir en PDF. Un simple rectangle noir posé sur un PDF laisse le texte en dessous : ne fais pas ça.
6. **Vérifier.** Les hooks du projet signalent tout seuls une IP ou un mot de passe restés dans les fichiers, et lancent `astro check` puis le build à la fin. Corrige ce qu'ils remontent. Si un élément signalé est voulu par Alex, ajoute-le à `.claude/anonymisation-autorise.txt`.
7. **Résumer à Alex** : le slug, les compétences retenues (et celles que tu as proposées), ce que tu as masqué dans le PDF, et ce que tu n'as pas pu remplir faute d'information.
