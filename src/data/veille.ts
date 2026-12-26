// Veille technologique — sujet, méthode (entonnoir) et critères.
export const veille = {
  sujet: 'L’IA en entreprise : quand l’outil devient une faille',
  problematique:
    'Quels risques l’IA fait-elle entrer dans l’entreprise, et comment un administrateur systèmes et réseaux peut-il les limiter ?',

  // Les trois axes suivis
  axes: [
    { titre: 'Fuites de données', texte: 'Données confiées à une IA, outils utilisés sans autorisation.' },
    { titre: 'Assistants piégés', texte: 'IA manipulées par des instructions cachées dans un document ou un message.' },
    { titre: 'Attaques dopées à l’IA', texte: 'Deepfakes et hameçonnage plus crédibles, plus faciles à produire.' },
  ],

  pourquoi:
    'Les outils d’IA entrent dans les entreprises, parfois sans l’accord du service informatique. Ils font gagner du temps, mais ils ouvrent aussi de nouvelles failles. Savoir les repérer et les encadrer est un enjeu direct pour un futur administrateur systèmes et réseaux.',

  // L'entonnoir : collecte → curation → publication
  collecte: {
    texte: 'Je rassemble automatiquement l’information à partir de sources choisies.',
    outils: ['Feedly / Inoreader (flux RSS)', 'Google Alertes', 'Newsletters', 'YouTube', 'LinkedIn / Mastodon'],
  },
  curation: {
    texte: 'Je trie selon des critères précis, puis j’étiquette ce que je garde.',
    criteres: [
      'Lien direct avec l’un des trois axes',
      'Information récente, pas obsolète',
      'Auteur ou source reconnus et fiables',
      'Apport réel : fait nouveau, chiffre, retour d’expérience',
    ],
  },
  publication: {
    texte: 'Je publie ici une fiche par information retenue, avec mon analyse.',
  },

  // Pour chaque information retenue
  grille: [
    { cle: 'date', titre: 'Date', texte: 'Quand l’info a été publiée : elle peut devenir obsolète.' },
    { cle: 'auteur', titre: 'Auteur', texte: 'Qui l’a écrite : sa réputation, sa qualité, sa spécialité.' },
    { cle: 'pertinence', titre: 'Pertinence', texte: 'Pourquoi cette info compte pour mon sujet.' },
    { cle: 'source', titre: 'Source', texte: 'Où elle a été publiée, avec le lien d’origine.' },
  ],

  sources: [
    { nom: 'CERT-FR (ANSSI)', url: 'https://www.cert.ssi.gouv.fr/' },
    { nom: 'ANSSI', url: 'https://cyber.gouv.fr/' },
    { nom: 'Cybermalveillance.gouv.fr', url: 'https://www.cybermalveillance.gouv.fr/' },
    { nom: 'LeMagIT', url: 'https://www.lemagit.fr/' },
    { nom: 'IT-Connect', url: 'https://www.it-connect.fr/' },
  ],
};

// Au-delà de cet âge (en mois), une fiche est signalée « à revérifier ».
export const ageObsolescenceMois = 12;
