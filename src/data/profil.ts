// ─────────────────────────────────────────────────────────────
// Toutes les infos personnelles du site sont ici.
// Les valeurs entre [crochets] sont des SUPPOSITIONS à remplacer.
// ─────────────────────────────────────────────────────────────

export const profil = {
  prenom: 'Alexandre',
  nom: '[Nom]',
  titre: 'Étudiant BTS SIO — option SISR',
  accroche:
    "Administration systèmes & réseaux, infrastructure et cybersécurité. Je conçois, je déploie et je documente des services informatiques fiables.",
  localisation: '[Ville, France]',
  disponibilite: 'En recherche d’alternance / de poste pour 2027 [à confirmer]',
  email: '[prenom.nom@exemple.fr]',
  linkedin: '[https://www.linkedin.com/in/votre-profil]',
  github: 'https://github.com/aleskandrovitch',
  ecole: '[Nom du lycée / de l’école]',
  promotion: '2025 – 2027',
};

// Documents déposés dans public/docs/ (remplacer les fichiers d'exemple).
export const documents = {
  tableauSynthese: 'docs/tableau-de-synthese.pdf',
  cv: 'docs/cv.pdf',
};

// Navigation principale
export const navigation = [
  { href: '', label: 'Accueil', cmd: '~' },
  { href: 'parcours', label: 'Parcours', cmd: 'parcours' },
  { href: 'competences', label: 'Compétences', cmd: 'competences' },
  { href: 'realisations', label: 'Réalisations', cmd: 'realisations' },
  { href: 'stages', label: 'Stages', cmd: 'stages' },
  { href: 'veille', label: 'Veille', cmd: 'veille' },
  { href: 'contact', label: 'CV & contact', cmd: 'contact' },
];
