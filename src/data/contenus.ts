import type { MarkdownInstance } from 'astro';

// Schéma d'architecture : une chaîne de machines, de gauche à droite.
// `lien` décrit la flèche qui mène à la machine suivante.
export interface Schema {
  legende: string;
  noeuds: { nom: string; role: string; services?: string[]; zone?: string; lien?: { texte: string; port?: string } }[];
}

export interface Realisation {
  titre: string;
  court?: string; // nom court, pour l'accueil
  resume: string;
  contexte: 'Formation' | 'Alternance' | 'Personnel';
  periode: string;
  competences: string[]; // ex. ["C1.1", "C1.5", "C5"]
  outils: string[];
  exemple?: boolean;
  ordre?: number;
  enBref?: { besoin: string; solution: string; resultat: string }; // une phrase chacun
  schema?: Schema;
}

export interface Veille {
  titre: string;
  date: string; // date de publication de l'info (AAAA-MM-JJ)
  type: 'Article' | 'Vidéo' | 'Podcast' | 'Rapport' | 'Publication' | 'Alerte';
  auteur: string;
  auteurQualite?: string; // réputation / fonction de l'auteur
  source: string;
  lien: string;
  pertinence: 1 | 2 | 3; // 1 = utile, 2 = importante, 3 = essentielle
  pourquoi: string; // en quoi l'info sert le sujet
  tags: string[];
  exemple?: boolean;
}

// Âge d'une info en mois (calculé au moment de la publication du site)
export const ageMois = (iso: string) => {
  const d = new Date(iso);
  const n = new Date();
  return (n.getFullYear() - d.getFullYear()) * 12 + (n.getMonth() - d.getMonth());
};

export const libellePertinence = ['', 'utile', 'importante', 'essentielle'] as const;

const slug = (chemin: string) => chemin.split('/').pop()!.replace(/\.md$/, '');
const dossier = (chemin: string) => chemin.split('/').at(-2)!;

export interface Pdf {
  titre: string;
  fichier: string;
  url: string;
}

// « compte-rendu_tp-1.pdf » → « Compte rendu tp 1 »
const titrePdf = (nom: string) => {
  const t = nom.replace(/\.pdf$/i, '').replace(/^\d+[-_ ]+/, '').replace(/[-_]+/g, ' ').trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

// Tous les PDF déposés dans le dossier d'une réalisation, triés par nom de fichier.
const pdfs = import.meta.glob<string>('../content/realisations/*/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function getRealisations() {
  const fichiers = import.meta.glob<MarkdownInstance<Realisation>>('../content/realisations/*/index.md', {
    eager: true,
  });
  return Object.entries(fichiers)
    .map(([chemin, mod]) => {
      const s = dossier(chemin);
      const documents: Pdf[] = Object.entries(pdfs)
        .filter(([p]) => dossier(p) === s)
        .sort(([a], [b]) => a.localeCompare(b, 'fr', { numeric: true }))
        .map(([p, u]) => {
          const fichier = p.split('/').pop()!;
          return { fichier, titre: titrePdf(fichier), url: u };
        });
      return { slug: s, documents, ...mod };
    })
    .sort((a, b) => (a.frontmatter.ordre ?? 99) - (b.frontmatter.ordre ?? 99));
}

export function getVeille() {
  const fichiers = import.meta.glob<MarkdownInstance<Veille>>('../content/veille/*.md', { eager: true });
  return Object.entries(fichiers)
    .map(([chemin, mod]) => ({ slug: slug(chemin), ...mod }))
    .sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date));
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
