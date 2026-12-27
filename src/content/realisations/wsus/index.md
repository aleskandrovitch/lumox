---
titre: "Serveur de mises à jour Windows (WSUS)"
court: "Serveur WSUS"
resume: "Installation d’un serveur WSUS sur Windows Server 2019 et configuration des postes par stratégie de groupe pour centraliser les mises à jour."
contexte: "Formation"
periode: "Juin 2026"
competences: ["C5.1", "C5.2"]
outils: ["Windows Server 2019", "WSUS", "Active Directory", "GPO", "Windows 7", "VirtualBox"]
ordre: 5
enBref:
  besoin: "Approuver et distribuer les mises à jour Windows depuis un point unique du réseau."
  solution: "Un serveur WSUS sur Windows Server 2019, indiqué aux machines par stratégie de groupe."
  resultat: "Console opérationnelle et stratégies appliquées aux deux machines ; il reste à valider une mise à jour complète."
schema:
  legende: "La stratégie de groupe indique au poste client d’utiliser le serveur WSUS."
  noeuds:
    - nom: "Poste client"
      role: "Windows 7"
      lien: { texte: "cherche ses mises à jour", port: "TCP 8530" }
    - nom: "Serveur WSUS"
      role: "Windows Server 2019"
      services: ["WSUS", "AD DS", "DNS"]
---

## Contexte

TP du module R5 « Administration des services », sur deux machines virtuelles VirtualBox : un serveur Windows Server 2019, contrôleur de domaine, et un client Windows 7.

## Objectifs

- Installer et configurer le rôle WSUS
- Diriger le client vers ce serveur
- Appliquer le réglage par stratégie de groupe (GPO) et le vérifier

## Réalisation

1. Préparation du réseau : adresses fixes, DNS et disque de 50 Go.
2. Installation du rôle **WSUS** avec ses composants (base de données interne, serveur web IIS).
3. Intégration du poste Windows 7 au domaine.
4. Nettoyage du serveur et règles d'**approbation automatique**, une pour les clients et une pour les serveurs.
5. GPO `WSUS_Clients`, liée à l'unité d'organisation des postes : elle donne l'adresse du serveur WSUS et son port, 8530.
6. En complément, GPO `WSUS_Serveurs` pour donner aux serveurs leurs propres règles.

## Tests et validation

| Test | Résultat |
| --- | --- |
| Résolution du nom de domaine | Conforme |
| Poste client présent dans l'annuaire | Conforme |
| GPO reçue par le client (`gpresult`) | Conforme |
| GPO reçue par le serveur (`gpresult`) | Conforme |
| Recherche de mises à jour, avant la GPO | Échec (code 80072EFE) |

## Problèmes rencontrés

| Problème | Suite donnée |
| --- | --- |
| WSUS ne fonctionne pas juste après l'installation | Console accessible ensuite, configuration poursuivie |
| Échec de la recherche de mises à jour sur le client | Client sans accès à Internet et pas encore dirigé vers WSUS : GPO `WSUS_Clients` appliquée |
| GPO des serveurs sans effet sur le contrôleur de domaine | GPO liée aussi à l'unité `Domain Controllers`, où se trouve son compte |

## Bilan et améliorations

Ce TP m'a fait travailler l'installation d'un rôle Windows Server, le ciblage des GPO par unité d'organisation et leur contrôle avec `gpresult`.

Il reste à relancer une recherche de mises à jour sur le client pour valider toute la chaîne, puis à générer un rapport de déploiement dans WSUS.
