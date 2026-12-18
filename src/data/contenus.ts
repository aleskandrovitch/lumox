import type { MarkdownInstance } from 'astro';
import type { CodeCompetence } from './competences';

export interface Realisation {
  titre: string;
  resume: string;
  contexte: 'Formation' | 'Stage' | 'Personnel';
  periode: string;
  competences: CodeCompetence[];
  outils: string[];
  exemple?: boolean;
  ordre?: number;
}

export interface Veille {
  titre: string;
  date: string;
  source: string;
  lien: string;
  tags: string[];
  exemple?: boolean;
}

const slug = (chemin: string) => chemin.split('/').pop()!.replace(/\.md$/, '');

export function getRealisations() {
  const fichiers = import.meta.glob<MarkdownInstance<Realisation>>('../content/realisations/*.md', { eager: true });
  return Object.entries(fichiers)
    .map(([chemin, mod]) => ({ slug: slug(chemin), ...mod }))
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
