# Mots fléchés anglais-français – version 2

Jeu : https://poubellemac.github.io/GaFab/mots-fleches/

Grille de 10 × 10 fabriquée à chaque partie, jouable sur téléphone, sans compte. La définition est un mot dans une langue, la réponse est sa traduction dans l'autre.

- Menu : sens (anglais → français ou français → anglais) et niveau (début, moyen, bon). Une grille en cours est gardée pour chaque combinaison, dans le navigateur.
- « Vérifier » met les lettres fausses en rouge, « Indice » donne une lettre.
- Les 100 derniers mots d'un réglage sont évités dans les grilles suivantes.

- Chronomètre en haut, en pause quand la page est cachée ou le menu ouvert. Le meilleur temps est gardé pour chaque sens et niveau. Un indice n'ajoute pas de temps.
- Le clavier du jeu s'affiche sur téléphone et tablette ; sur ordinateur, on tape au clavier.

## Versions

- v2 (23/12/2026) : chronomètre, meilleurs temps, clavier caché sur ordinateur.
- v1 (23/12/2026) : première version, gardée dans `v1/`.

## Fichiers

- `mots.js` : les listes de mots par niveau. C'est ici qu'on ajoute ou corrige un mot (`français=anglais`).
- `generateur.js` : fabrication des grilles.
- `index.html` : écran de jeu.
