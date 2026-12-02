# Offline Pack Planner

Préparez les révisions d’un trajet sans réseau. Indiquez la place disponible sur le téléphone et l’importance de trois ressources fictives. Le plan maximise la somme des points d’utilité dans la place disponible. À score égal, il privilégie le lot le plus léger. Il fournit une liste à copier ou télécharger soi-même.

## Essai en moins d’une minute

Prérequis : un navigateur moderne avec JavaScript. Téléchargez puis décompressez le projet et ouvrez index.html avec planner.js dans le même dossier. Aucun compte ni installation supplémentaire. Les données restent dans la page.

À 100 Mo, les exercices et les fiches tiennent ensemble (13 points). Tapez 80 dans la case de place disponible : le cours vidéo devient le meilleur choix (9 points). Tapez 44 : aucun fichier ne tient. Essayez aussi de changer vos notes pour faire passer une ressource en priorité.

Pour lancer depuis un terminal avec Python 3 installé :

~~~sh
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Depuis le dossier du projet, lancez la commande puis ouvrez http://localhost:8000. Chaque fichier est pris en entier, les tailles sont exprimées en Mo entiers et le calcul compare toutes les combinaisons des trois ressources. Modifiez les noms par défaut dans le tableau examples de planner.js pour préparer un autre trajet.

## Inspirations

[Kiwix Desktop](https://github.com/kiwix/kiwix-desktop) donne accès à des contenus web hors connexion sur Windows 10/11 et GNU/Linux. [Version 2.5.1 du 4 janvier 2026](https://github.com/kiwix/kiwix-desktop/releases/tag/2.5.1).

[Kiwix Android](https://github.com/kiwix/kiwix-android) permet aussi cette lecture sur téléphone. Sa [version 4.0.1 du 18 novembre 2026](https://github.com/kiwix/kiwix-android/releases/tag/4.0.1) rétablit notamment la distribution sur F-Droid. Les deux projets utilisent la licence GPL-3.0. Ils ont inspiré le scénario hors connexion. Ce calculateur intervient avant le transfert et utilise du code original et des données fictives, sans composant Kiwix ni dépendance externe.
