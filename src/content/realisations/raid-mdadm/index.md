---
titre: "Stockage RAID 0, 1 et 5 sous Linux"
court: "RAID sous Linux"
resume: "Mise en œuvre de trois niveaux de RAID logiciel avec mdadm sur Rocky Linux et simulation d’une panne de disque pour chacun."
contexte: "Formation"
periode: "Septembre 2026"
competences: ["C1.4", "C2.2", "C5.1"]
outils: ["Rocky Linux 9", "mdadm", "ext4", "VMware"]
ordre: 4
enBref:
  besoin: "Garder les données d’un serveur de stockage accessibles même si un disque tombe en panne."
  solution: "Trois niveaux de RAID logiciel (0, 1 et 5) montés avec mdadm, puis un disque retiré à chaque fois."
  resultat: "Le RAID 0 est inutilisable après la panne ; le RAID 5 continue de fonctionner en mode dégradé."
---

## Contexte

TP du module R5 sur la gestion des RAID. Un serveur de stockage (NAS) centralise les données d'une entreprise : elles doivent rester disponibles malgré une panne de disque.

## Objectifs

- Créer un RAID 0, un RAID 1 puis un RAID 5 avec `mdadm`
- Formater et monter chaque volume
- Retirer un disque et observer le comportement du système

## Réalisation

1. Création d'un compte nominatif avec droits `sudo`, installation de **mdadm** et vérification des disques.
2. **RAID 0** (agrégation) sur deux disques de 5 Go : 9,8 Go utilisables.
3. **RAID 1** (miroir) sur deux disques : 4,9 Go utilisables.
4. **RAID 5** (parité répartie) sur trois disques : 9,8 Go utilisables.
5. Pour chaque volume : formatage en **ext4**, point de montage et contrôle de la taille.
6. Entre deux essais : arrêt du volume et effacement des métadonnées RAID des disques.

## Tests et validation

Pour chaque niveau, la machine virtuelle est arrêtée, un disque est retiré, puis elle est redémarrée.

| Niveau | Capacité utile | Après le retrait d'un disque |
| --- | --- | --- |
| RAID 0 | Somme des disques | Volume inactif, données inaccessibles |
| RAID 1 | Un seul disque | Volume toujours actif |
| RAID 5 | Somme des disques moins un | Volume fonctionnel en mode dégradé |

## Problèmes rencontrés

| Problème | Solution |
| --- | --- |
| Volume renommé après redémarrage | RAID non déclaré dans `/etc/mdadm.conf` : utilisation du nouveau nom |
| RAID 5 non démarré avec un disque manquant | Démarrage forcé avec `mdadm --run` |
| Ancien système de fichiers détecté | Disques réutilisés : confirmation du formatage |

## Bilan et améliorations

Le RAID 0 privilégie la performance, le RAID 1 la redondance simple, et le RAID 5 offre un bon compromis pour un NAS d'entreprise.

Pistes d'amélioration : rendre la configuration persistante (`/etc/mdadm.conf` et `/etc/fstab`) et tester la reconstruction après remplacement du disque.
