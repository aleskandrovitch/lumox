// Veille technologique — sujet, méthode (entonnoir) et critères.
// Les valeurs entre [crochets] sont des suppositions à remplacer.
export const veille = {
  sujet: 'L’intelligence artificielle et son impact sur la cybersécurité : nouvelles menaces, nouvelles défenses.',
  problematique:
    '[Proposition] L’IA profite-t-elle davantage aux attaquants ou aux défenseurs, et comment un administrateur systèmes et réseaux doit-il adapter ses pratiques ?',
  pourquoi:
    '[À compléter] L’IA transforme les deux côtés de la sécurité : hameçonnage et logiciels malveillants générés automatiquement d’un côté, détection d’anomalies et automatisation de la réponse aux incidents de l’autre. C’est un enjeu direct pour un futur administrateur systèmes et réseaux.',

  // L'entonnoir : collecte → curation → publication
  collecte: {
    texte: 'Je rassemble automatiquement l’information à partir de sources choisies.',
    outils: ['Feedly / Inoreader (flux RSS)', 'Google Alertes', 'Newsletters', 'YouTube', 'LinkedIn / Mastodon', '[…]'],
  },
  curation: {
    texte: 'Je trie selon des critères précis, puis j’étiquette ce que je garde.',
    criteres: [
      'Lien direct avec le sujet (IA × cybersécurité)',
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
