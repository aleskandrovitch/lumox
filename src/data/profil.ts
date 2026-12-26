// ─────────────────────────────────────────────────────────────
// Toutes les infos personnelles du site sont ici.
// Un champ laissé vide ('') n'est pas affiché sur le site.
// ─────────────────────────────────────────────────────────────

export const profil = {
  prenom: 'Alexandre',
  nom: 'Spisz',
  titre: 'Alternant BTS SIO — option SISR',
  accroche:
    "Administration systèmes & réseaux, infrastructure et cybersécurité. Je conçois, je déploie et je documente des services informatiques fiables.",
  localisation: 'Lille',
  disponibilite: 'En alternance',
  email: 's.alexandre02@hotmail.fr',
  linkedin: '', // vide = affiché « profil en cours de création »
  github: 'https://github.com/aleskandrovitch',
  ecole: 'Lycée Gaston Berger, Lille',
  promotion: '2025 – 2027',
};

// Documents à déposer dans public/docs/ (un document absent n'est pas proposé).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { alternanceRenseignee } from './alternance';

const existe = (chemin: string) => existsSync(join(process.cwd(), 'public', chemin));

export const documents = {
  tableauSynthese: 'docs/tableau-de-synthese.pdf',
  cv: 'docs/cv.pdf',
};
export const documentsPresents = {
  tableauSynthese: existe(documents.tableauSynthese),
  cv: existe(documents.cv),
};

// Navigation principale
export const navigation = [
  { href: '', label: 'Accueil', cmd: '~' },
  { href: 'parcours', label: 'Parcours', cmd: 'parcours' },
  { href: 'competences', label: 'Compétences', cmd: 'competences' },
  { href: 'realisations', label: 'Réalisations', cmd: 'realisations' },
  ...(alternanceRenseignee ? [{ href: 'alternance', label: 'Alternance', cmd: 'alternance' }] : []),
  { href: 'veille', label: 'Veille', cmd: 'veille' },
  { href: 'contact', label: documentsPresents.cv ? 'CV & contact' : 'Contact', cmd: 'contact' },
];
