// Compétences du bloc 1 du référentiel BTS SIO (communes SISR / SLAM).
// Le `code` sert à relier chaque réalisation à une compétence,
// comme dans le tableau de synthèse.
export const blocs = [
  {
    code: 'C1',
    titre: 'Gérer le patrimoine informatique',
    details: [
      'Recenser et identifier les ressources numériques',
      'Exploiter des référentiels, normes et standards',
      'Mettre en place et vérifier les niveaux d’habilitation',
      'Vérifier les conditions de la continuité d’un service',
      'Gérer des sauvegardes',
      'Vérifier le respect des règles d’utilisation des ressources',
    ],
  },
  {
    code: 'C2',
    titre: 'Répondre aux incidents et aux demandes d’assistance et d’évolution',
    details: [
      'Collecter, suivre et orienter des demandes',
      'Traiter des demandes concernant les services réseau et système',
      'Traiter des demandes concernant les applications',
    ],
  },
  {
    code: 'C3',
    titre: 'Développer la présence en ligne de l’organisation',
    details: [
      'Participer à la valorisation de l’image de l’organisation',
      'Référencer les services en ligne et mesurer leur visibilité',
      'Participer à l’évolution d’un site Web',
    ],
  },
  {
    code: 'C4',
    titre: 'Travailler en mode projet',
    details: [
      'Analyser les objectifs et les modalités d’organisation d’un projet',
      'Planifier les activités',
      'Évaluer les indicateurs de suivi d’un projet et analyser les écarts',
    ],
  },
  {
    code: 'C5',
    titre: 'Mettre à disposition des utilisateurs un service informatique',
    details: [
      'Réaliser les tests d’intégration et d’acceptation d’un service',
      'Déployer un service',
      'Accompagner les utilisateurs dans la mise en place d’un service',
    ],
  },
  {
    code: 'C6',
    titre: 'Organiser son développement professionnel',
    details: [
      'Mettre en place son environnement d’apprentissage personnel',
      'Mettre en œuvre des outils et stratégies de veille informationnelle',
      'Gérer son identité professionnelle',
      'Développer son projet professionnel',
    ],
  },
] as const;

export type CodeCompetence = (typeof blocs)[number]['code'];

// Compétences techniques SISR — niveau sur 4 [SUPPOSITIONS à ajuster].
export const techniques = [
  {
    domaine: 'Systèmes',
    items: [
      { nom: 'Windows Server / Active Directory', niveau: 3 },
      { nom: 'Linux (Debian, Ubuntu)', niveau: 3 },
      { nom: 'Virtualisation (Proxmox, VMware)', niveau: 3 },
      { nom: 'Scripting (Bash, PowerShell)', niveau: 2 },
    ],
  },
  {
    domaine: 'Réseaux',
    items: [
      { nom: 'TCP/IP, VLAN, routage', niveau: 3 },
      { nom: 'Cisco IOS', niveau: 2 },
      { nom: 'DHCP, DNS, services réseau', niveau: 3 },
      { nom: 'pfSense / pare-feu', niveau: 2 },
    ],
  },
  {
    domaine: 'Cybersécurité',
    items: [
      { nom: 'Durcissement & bonnes pratiques ANSSI', niveau: 2 },
      { nom: 'VPN (WireGuard, OpenVPN)', niveau: 2 },
      { nom: 'Supervision (Zabbix, GLPI)', niveau: 2 },
      { nom: 'Sauvegarde & PRA', niveau: 2 },
    ],
  },
];
