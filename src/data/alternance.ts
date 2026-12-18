// Alternance — à compléter. Tant que `entreprise` est vide, la page Alternance
// n'apparaît pas dans le menu et n'affiche que l'essentiel.
export const alternance = {
  entreprise: '',
  secteur: '',
  lieu: '',
  poste: '',
  periode: '2025 – 2027',
  rythme: '',
  tuteur: '',
  contexte: '',
  infrastructure: [] as string[],
  missions: [] as string[],
  outils: [] as string[],
  apports: '',
};

export const alternanceRenseignee = alternance.entreprise.trim() !== '';
