---
titre: "Wiki.js sur Azure avec authentification Active Directory"
court: "Wiki.js sur Azure"
resume: "Déploiement d'un wiki de documentation sur Microsoft Azure (PoC), accès réservé aux comptes de l'annuaire AD, droits par groupe et double authentification."
contexte: "Formation"
periode: "Décembre 2026"
competences: ["C1.3", "C4.1", "C5.1", "C5.2"]
outils: ["Microsoft Azure", "Rocky Linux 9", "Wiki.js", "MariaDB", "Redis", "Windows Server 2025", "AD DS", "LDAP", "SELinux"]
ordre: 1
enBref:
  besoin: "Une documentation technique éparpillée (Google Drive, partage NFS, Teams, papier) et sans versionnage."
  solution: "Un wiki Wiki.js hébergé sur Azure, où chacun se connecte avec son compte Active Directory."
  resultat: "Un wiki opérationnel : connexion par compte AD, droits par groupe et double authentification."
schema:
  legende: "L’utilisateur ouvre le wiki, qui vérifie son compte auprès de l’annuaire."
  noeuds:
    - nom: "Utilisateur"
      role: "navigateur web"
      lien: { texte: "ouvre le wiki", port: "TCP 3000" }
    - nom: "Serveur wiki"
      role: "Rocky Linux 9"
      services: ["Wiki.js", "MariaDB", "Redis"]
      zone: "Microsoft Azure"
      lien: { texte: "vérifie le compte", port: "LDAP 389" }
    - nom: "Contrôleur de domaine"
      role: "Windows Server 2025"
      services: ["AD DS", "DNS"]
      zone: "Microsoft Azure"
---

## Contexte

TP du module R5 « Administration des services ». Une grande enseigne de distribution peine à gérer sa documentation technique : procédures éparpillées (Google Drive, partage NFS, Teams, papier), méthodes différentes selon les prestataires, aucun versionnage, et une partie supprimée par un ancien collaborateur.

Le chef de service informatique demande une **preuve de concept** : un wiki **Wiki.js** hébergé sur **Microsoft Azure**, accessible uniquement aux personnes habilitées.

**Contrainte :** le crédit Azure étudiant est limité à 100 $ ; les machines virtuelles doivent être éteintes entre chaque séance.

## Objectifs

- Déployer Wiki.js sur une VM Linux dans Azure et le faire tourner comme un service
- Centraliser l'authentification grâce à un contrôleur de domaine Active Directory, lui aussi sur Azure
- Attribuer les droits par groupe selon la matrice de droits, et imposer la double authentification

## Réalisation

**Partie 1 — Wiki.js sur Azure**

1. Création de la VM **Rocky Linux 9** (taille Standard_B2ts_v2, la moins chère : 2 vCPU, 1 Gio de RAM).
2. Compte de service `wiki` sans shell, dépôt EPEL, installation de Node.js, MariaDB, Redis et Nginx (après ajout d'un **swap** de 1 Gio : la VM manquait de mémoire).
3. Base **MariaDB** dédiée (`dbwiki`) et utilisateur aux droits limités à cette base ; **Redis** en écoute locale.
4. Configuration de Wiki.js, puis exécution en **service systemd** sous l'utilisateur `wiki`, redémarrage automatique.
5. Ouverture du port 3000 dans le **groupe de sécurité réseau** Azure et autorisation dans **SELinux**.

**Partie 2 — Authentification Active Directory**

6. VM **Windows Server**, rôle **AD DS**, nouvelle forêt `lab.local` (niveau fonctionnel 2025, DNS et catalogue global).
7. Arborescence d'OU par service (Comptabilité, IT) et comptes utilisateurs selon la matrice de droits.
8. Stratégie **LDAP / Active Directory** dans Wiki.js (bind DN, base de recherche, filtre `sAMAccountName`), port 389 ouvert sur Azure et sur le pare-feu Windows.
9. Groupes Wiki.js **IT** (lecture et écriture) et **Comptabilité** ; les nouveaux comptes AD n'ont que la lecture par défaut.
10. **Double authentification obligatoire** pour tous les utilisateurs.

## Tests et validation

| Test | Résultat |
| --- | --- |
| Connexion SSH à la VM Linux | OK |
| Services `redis` et `wiki` actifs et lancés au démarrage | OK |
| Accès web au wiki | OK |
| Domaine `lab.local` opérationnel | OK |
| Connexion au wiki avec un compte AD (compte créé à la 1re connexion) | OK |
| Double authentification demandée à la connexion | OK |

## Problèmes rencontrés

| Problème | Solution |
| --- | --- |
| Installation interrompue (« Killed ») : 1 Gio de RAM, pas de swap | Fichier swap de 1 Gio, rendu permanent |
| Wiki injoignable depuis le navigateur | Règle entrante TCP 3000 sur le NSG Azure |
| Service bloqué par SELinux | `semanage port` et `setsebool httpd_can_network_connect` |
| Wiki.js ne joint pas l'annuaire | Port 389 ouvert sur Azure et sur le pare-feu Windows |
| Liaison LDAP refusée (signature exigée) | Assouplissement de la stratégie de signature LDAP (acceptable pour un PoC) |

## Bilan et améliorations

J'ai déployé une infrastructure complète dans le cloud et appris à composer avec ses contraintes : coût, mémoire limitée, double filtrage réseau (NSG et pare-feu local), SELinux.

Pour aller vers la production :

- passer en **LDAPS** (port 636) plutôt que d'assouplir la signature LDAP ;
- placer Wiki.js derrière **Nginx en HTTPS** ;
- mettre en place la **sauvegarde** de la base ;
- donner une IP privée fixe au contrôleur de domaine et limiter les règles NSG aux IP d'administration.
