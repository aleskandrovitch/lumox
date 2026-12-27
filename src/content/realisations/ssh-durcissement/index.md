---
titre: "Sécurisation SSH d’un serveur Rocky Linux"
court: "Sécurisation SSH"
resume: "Durcissement de l’accès SSH d’un serveur Linux (port, root, clés, Fail2ban, double authentification) et test par une attaque par dictionnaire."
contexte: "Formation"
periode: "Novembre 2026"
competences: ["C1.3", "C5.1"]
outils: ["Rocky Linux 9", "OpenSSH", "Fail2ban", "SELinux", "firewalld", "Hydra", "Google Authenticator"]
ordre: 3
enBref:
  besoin: "Protéger un serveur Linux accessible à distance en SSH contre les tentatives d’intrusion."
  solution: "Plusieurs protections empilées : port modifié, root interdit, clés, Fail2ban et double authentification."
  resultat: "Connexion root refusée, bannissement automatique après plusieurs échecs et code demandé à la connexion."
schema:
  legende: "La machine d’attaque teste des mots de passe sur le serveur SSH protégé."
  noeuds:
    - nom: "Machine d’attaque"
      role: "Rocky Linux 9"
      services: ["Hydra"]
      lien: { texte: "attaque par dictionnaire", port: "TCP 15000" }
    - nom: "Serveur à protéger"
      role: "Rocky Linux 9"
      services: ["OpenSSH", "Fail2ban", "SELinux", "firewalld"]
---

## Contexte

TP du module R5 « Administration des services ». Dans une société fictive, il faut durcir une machine Rocky Linux 9 exposée en SSH, puis vérifier l'efficacité des protections depuis une seconde machine.

## Objectifs

- Utiliser un compte nominatif avec `sudo` plutôt que root
- Changer le port SSH et adapter le pare-feu et SELinux
- Passer à une authentification par clé
- Tester une attaque par dictionnaire et bannir les adresses qui échouent trop souvent
- En bonus, ajouter une double authentification

## Réalisation

1. Compte nominatif membre du groupe `wheel`.
2. SSH déplacé sur le port **15000**, à trois endroits : `sshd_config`, **firewalld** et **SELinux**.
3. Connexion directe de **root** interdite (`PermitRootLogin no`).
4. Paire de **clés RSA 4096 bits** protégée par une phrase secrète, puis connexion par mot de passe désactivée.
5. **Fail2ban** : bannissement de 10 minutes après 5 échecs sur SSH.
6. Attaque par dictionnaire avec **Hydra** depuis la seconde machine.
7. Bonus : code à usage unique (**TOTP**) avec Google Authenticator, ajouté à la configuration PAM de SSH.

## Tests et validation

| Test | Résultat |
| --- | --- |
| Connexion SSH sur le port 15000 | OK |
| Connexion root | Refusée |
| Surveillance SSH de Fail2ban active | OK |
| Bannissement après échecs répétés | 30 échecs comptés, 1 adresse bannie |
| Levée du bannissement | OK |
| Code de vérification demandé à la connexion | OK |

Hydra n'a atteint que 28 à 44 essais par minute, soit plus de 11 000 heures estimées pour parcourir le fichier de mots de passe utilisé.

## Problèmes rencontrés

| Problème | Solution |
| --- | --- |
| Erreur SELinux à l'ajout du port | Commande relancée avec `sudo` |
| Mauvais chemin du fichier de configuration | Utilisation de `/etc/ssh/sshd_config` |
| Adresse du serveur modifiée entre deux séances | Commandes de connexion et cible d'attaque adaptées |

## Bilan et améliorations

Ce TP m'a fait travailler la **défense en profondeur** : chaque mesure seule est contournable, leur empilement rend l'attaque irréaliste.

Pistes d'amélioration : allonger la durée de bannissement, exclure le poste d'administration du bannissement, centraliser les journaux et superviser les tentatives.
