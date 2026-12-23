# Mots fléchés anglais-français – version 3

Jeu : https://poubellemac.github.io/GaFab/mots-fleches/

Grille de 10 × 10 fabriquée à chaque partie, jouable sur téléphone, sans compte. La définition est un mot dans une langue, la réponse est sa traduction dans l'autre.

- Menu : sens (anglais → français ou français → anglais) et niveau (début, moyen, bon). Une grille en cours est gardée pour chaque combinaison, dans le navigateur.
- « Vérifier » met les lettres fausses en rouge, « Indice » donne une lettre.
- Les 100 derniers mots d'un réglage sont évités dans les grilles suivantes.

- Chronomètre en haut, en pause quand la page est cachée ou le menu ouvert. Le meilleur temps est gardé pour chaque sens et niveau. Chaque indice ajoute 30 secondes.
- Hall of Fame en ligne : 6 tableaux (2 sens × 3 niveaux), 10 meilleurs temps, une ligne par joueur. Le nom est mémorisé sur l'appareil. Si Supabase ne répond pas, le jeu marche quand même.
- Le clavier du jeu s'affiche sur téléphone et tablette ; sur ordinateur, on tape au clavier.

## Versions

- v3 (23/12/2026) : Hall of Fame, 30 secondes par indice.
- v2 (23/12/2026) : chronomètre, meilleurs temps, clavier caché sur ordinateur, gardée dans `v2/`.
- v1 (23/12/2026) : première version, gardée dans `v1/`.

## Fichiers

- `mots.js` : les listes de mots par niveau. C'est ici qu'on ajoute ou corrige un mot (`français=anglais`).
- `generateur.js` : fabrication des grilles.
- `index.html` : écran de jeu.
- `supabase_classement.sql` : script du Hall of Fame, à coller dans le SQL Editor du projet bac à sable.
