// Alternance — à compléter. Tant que `entreprise` est vide, la page Alternance
// n'apparaît pas dans le menu et n'affiche que l'essentiel.
export const alternance = {
  entreprise: 'Econocom',
  client: 'Rabot Dutilleul', // client chez qui j'interviens
  secteur: 'Entreprise de services du numérique (ESN)',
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
