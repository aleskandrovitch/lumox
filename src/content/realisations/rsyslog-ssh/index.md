---
titre: "Centralisation des journaux avec Rsyslog et attaque SSH"
court: "Journaux Rsyslog"
resume: "Centralisation des journaux d’un serveur SSH sur une machine dédiée avec Rsyslog, et simulation d’une attaque par dictionnaire avec Hydra."
contexte: "Formation"
periode: "Mai 2026"
competences: ["C5.1", "C5.2"]
outils: ["Debian 12", "Rsyslog", "OpenSSH", "Hydra", "VirtualBox"]
ordre: 6
enBref:
  besoin: "Surveiller les connexions à un serveur SSH et savoir reconnaître une attaque."
  solution: "Un serveur Rsyslog dédié, configuré pour recevoir les journaux, et une attaque simulée avec Hydra."
  resultat: "Serveur de journaux à l’écoute, envoi configuré et attaque lancée ; l’observation des journaux pendant l’attaque reste à faire."
schema:
  legende: "Le serveur attaqué envoie ses journaux à une machine dédiée."
  noeuds:
    - nom: "Machine d’attaque"
      role: "Debian 12"
      services: ["Hydra"]
      lien: { texte: "attaque par dictionnaire", port: "TCP 22" }
    - nom: "Serveur SSH"
      role: "Debian 12"
      services: ["OpenSSH", "Rsyslog"]
      lien: { texte: "envoie ses journaux", port: "UDP 514" }
    - nom: "Serveur de journaux"
      role: "Debian 12"
      services: ["Rsyslog"]
---

## Contexte

TP du module de cybersécurité. Une entreprise veut renforcer la sécurité de ses serveurs : les journaux sont centralisés sur une machine dédiée, et le serveur SSH est mis à l'épreuve par une attaque.

## Objectifs

- Installer Rsyslog sur un serveur dédié, à l'écoute sur le port UDP 514
- Y envoyer les journaux d'authentification du serveur SSH
- Simuler une attaque sur SSH et savoir la repérer dans les journaux
- Identifier les mesures de protection

## Réalisation

1. Préparation de trois machines **Debian 12** sur un réseau interne VirtualBox.
2. Installation de **Rsyslog** et activation de la réception UDP sur le port 514.
3. Configuration du serveur **SSH** et envoi de ses journaux d'authentification vers le serveur dédié.
4. Création d'un compte dédié pour tester les connexions distantes.
5. Attaque par dictionnaire avec **Hydra** depuis la troisième machine.
6. Étude des signes d'une attaque dans les journaux : échecs très rapprochés, même compte, même adresse source.

## Tests et validation

| Test | Résultat |
| --- | --- |
| Message de test dans le journal du serveur Rsyslog | OK |
| Rsyslog à l'écoute sur le port UDP 514 | OK |
| Serveur SSH à l'écoute sur le port 22 | OK |
| Connexion SSH avec le compte dédié | OK |
| Attaque Hydra lancée | 124 essais en une minute, aucun mot de passe trouvé |

## Problèmes rencontrés

| Problème | Solution |
| --- | --- |
| Dépôt PPA refusé (prévu pour Ubuntu) | Installation depuis les dépôts Debian |
| Commande `adduser` introuvable | Commande lancée avec `sudo` |
| Dictionnaire inaccessible dans le dossier partagé | Fichier utilisé depuis le dossier personnel |

## Bilan et améliorations

Centraliser les journaux permet de surveiller tous les serveurs depuis un seul endroit et de garder les traces même si une machine est compromise.

L'observation des journaux pendant l'attaque et la mise en place de Fail2ban n'ont pas été réalisées dans ce TP. Autres améliorations : envoi en TCP avec TLS, authentification par clé, interdiction de root et accès SSH limité aux postes d'administration.
