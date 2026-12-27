---
titre: "Stratégies de groupe Active Directory en PowerShell"
court: "GPO en PowerShell"
resume: "Création, paramétrage et liaison de trois stratégies de groupe (GPO) uniquement en PowerShell, une par service, puis contrôle sur un poste Windows 11."
contexte: "Formation"
periode: "Décembre 2026"
competences: ["C1.3", "C5.1", "C5.2"]
outils: ["Windows Server 2025", "Active Directory", "PowerShell", "GPO", "Windows 11"]
ordre: 2
enBref:
  besoin: "Donner à chaque service ses propres restrictions Windows et son fond d’écran."
  solution: "Trois GPO créées, paramétrées et liées en PowerShell sur le contrôleur de domaine."
  resultat: "Chaque service reçoit la bonne stratégie, vérifiée sur un poste Windows 11."
schema:
  legende: "À l’ouverture de session, le poste récupère la stratégie du service de l’utilisateur."
  noeuds:
    - nom: "Poste client"
      role: "Windows 11 Pro"
      lien: { texte: "récupère ses stratégies" }
    - nom: "Contrôleur de domaine"
      role: "Windows Server 2025 Core"
      services: ["AD DS", "DNS", "Partage des fonds d’écran"]
---

## Contexte

TP d'administration des systèmes sur le domaine `sisr.local`. Trois services (Administration, Support, Informatique) doivent recevoir chacun leurs restrictions de l'interface Windows et leur fond d'écran. Les utilisateurs, groupes et unités d'organisation (UO) existaient déjà.

**Contrainte :** tout faire avec le module PowerShell `GroupPolicy`, sur un serveur sans interface graphique.

## Objectifs

- Créer une GPO par service et la lier à son UO
- Saisir les sept valeurs de registre demandées
- Prouver sur le poste client que chaque stratégie est reçue et appliquée

## Réalisation

1. Chargement du module `GroupPolicy` et déclaration de variables (domaine, serveur, clés de registre).
2. Vérification du **partage réseau** des fonds d'écran : le poste client doit lire l'image par un chemin UNC, pas par un chemin local.
3. Création des GPO `SISR-U-Administration`, `SISR-U-Support` et `SISR-U-Informatique`, seulement si elles n'existent pas déjà.
4. Paramétrage avec `Set-GPRegistryValue` : boîte Exécuter, Panneau de configuration, lecteurs réseau, aide, recherche et fond d'écran.
5. Liaison de chaque GPO à son UO avec `New-GPLink`, sans doublon.
6. Configuration réseau du poste Windows 11 et jonction au domaine avec `Add-Computer`.

## Tests et validation

| Contrôle | Administration | Support | Informatique |
| --- | --- | --- | --- |
| GPO reçue | Oui, par héritage | Oui | Oui |
| Fond d'écran du service | OK | OK | OK |
| Exécuter et Panneau de configuration | Bloqués | Bloqués | Accessibles |

Le compte testé pour Administration se trouve dans la sous-UO Direction : la GPO de l'UO parente s'applique bien par **héritage**.

## Problèmes rencontrés

| Problème | Solution |
| --- | --- |
| Nom de l'image différent entre l'énoncé et le partage | Contrôle du contenu du partage et utilisation du nom réel |
| Le poste client devait résoudre le domaine pour le rejoindre | Adresse fixe et DNS pointant vers le contrôleur de domaine |
| Deux restrictions sans effet visible sous Windows 11 | Comportement attendu : elles visent l'ancien menu Démarrer |
| Masquer la boîte Exécuter gêne les tests | Fenêtre PowerShell ouverte avant d'appliquer la stratégie |

## Bilan et améliorations

J'ai appris à bien séparer quatre étapes : configurer, lier, appliquer et prouver. Une capture du serveur ne suffit pas à montrer que le client a reçu la stratégie.

Pour aller plus loin, le script pourrait utiliser une table de valeurs par service et une boucle, et la vérification pourrait lire systématiquement le registre du client.
