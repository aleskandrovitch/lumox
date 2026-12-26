---
name: nouvelle-veille
description: Ajoute une fiche de veille technologique au portfolio (sujet : les risques de sécurité liés à l’IA en entreprise) à partir d'un article, d'une vidéo ou d'un lien fourni par Alex.
argument-hint: "[lien ou texte de l'article]"
disable-model-invocation: true
---

# Ajouter une fiche de veille

Source fournie par Alex : $ARGUMENTS
S'il n'a rien fourni, demande-lui le lien ou le texte.

## Où va la fiche

Un fichier par information retenue : `src/content/veille/AAAA-MM-<mot-cle>.md` (crée le dossier s'il n'existe pas). Les fiches sont triées par date sur la page Veille. Le sujet et la méthode (collecte → curation → publication) sont dans `src/data/veille.ts` : relis-les pour rattacher la fiche au sujet.

## Étapes

1. **Lire la source.** Ouvre le lien si tu peux ; sinon travaille sur le texte collé par Alex. Si tu n'as accès ni à l'un ni à l'autre, dis-le et arrête-toi.
2. **Vérifier qu'elle passe la curation** (critères de `src/data/veille.ts`) : lien avec le sujet, information récente, source fiable, apport réel. Si elle ne passe pas, dis-le à Alex avec la raison au lieu de créer la fiche.
3. **Écrire la fiche** avec ce frontmatter (type `Veille` de `src/data/contenus.ts`) :

   ```yaml
   ---
   titre: "…"
   date: "AAAA-MM-JJ"          # date de publication de l'information, pas d'aujourd'hui
   type: "Article"             # Article, Vidéo, Podcast, Rapport, Publication ou Alerte
   auteur: "…"
   auteurQualite: "…"          # fonction ou réputation de l'auteur, si connue
   source: "…"                 # nom du média ou de l'organisme
   lien: "https://…"
   pertinence: 2               # 1 utile, 2 importante, 3 essentielle
   pourquoi: "Une phrase : ce que l'info apporte au sujet IA en entreprise."
   tags: ["…", "…"]
   ---
   ```

   Puis le texte :

   ```markdown
   **Résumé.** 3 à 5 lignes sur ce que dit la source.

   **Pourquoi c'est important.** L'impact pour une organisation ou pour le métier d'administrateur systèmes et réseaux.

   **Mon avis.** L'avis d'Alex.
   ```

4. **Ne rien inventer.** Auteur, date et chiffres viennent de la source ; s'ils manquent, laisse le champ facultatif de côté ou demande à Alex. « Mon avis » est l'avis d'Alex : s'il ne l'a pas donné, demande-le-lui ou retire ce paragraphe, n'écris pas à sa place. Pas de texte d'attente.
5. **Vérifier et résumer.** Les hooks lancent `astro check` et le build à la fin. Dis ensuite à Alex la pertinence et les tags choisis, et ce qu'il doit encore fournir.
