// Présentation de la veille — [SUPPOSITIONS à compléter].
export const veille = {
  sujet: '[Sujet de veille — ex. : la sécurité des infrastructures dans les PME / le Zero Trust]',
  problematique:
    '[Question à laquelle votre veille répond — ex. : comment une PME peut-elle sécuriser son SI avec des moyens limités ?]',
  pourquoi: '[Pourquoi ce sujet : lien avec l’option SISR, le stage, votre projet professionnel.]',
  methode: [
    { etape: 'Collecter', texte: 'Flux RSS, alertes et newsletters agrégés dans un lecteur.' },
    { etape: 'Trier', texte: 'Lecture hebdomadaire, sélection des articles pertinents.' },
    { etape: 'Synthétiser', texte: 'Une fiche par article marquant : résumé, enjeux, avis.' },
    { etape: 'Partager', texte: 'Publication des synthèses sur cette page.' },
  ],
  outils: ['Feedly / Inoreader', 'Google Alerts', 'Netvibes', '[…]'],
  sources: [
    { nom: 'CERT-FR (ANSSI)', url: 'https://www.cert.ssi.gouv.fr/' },
    { nom: 'Cybermalveillance.gouv.fr', url: 'https://www.cybermalveillance.gouv.fr/' },
    { nom: 'LeMagIT', url: 'https://www.lemagit.fr/' },
    { nom: 'IT-Connect', url: 'https://www.it-connect.fr/' },
  ],
};
