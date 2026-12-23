# Mots fléchés anglais-français – version 5

Jeu : https://poubellemac.github.io/GaFab/mots-fleches/

Grille de 10 × 10, 12 × 12 ou 15 × 15 fabriquée à chaque partie, jouable sur téléphone, sans compte. La définition est un mot dans une langue, la réponse est sa traduction dans l'autre.

- Menu : sens (anglais → français ou français → anglais) et niveau (début, moyen, bon). Une grille en cours est gardée pour chaque combinaison, dans le navigateur.
- « Vérifier » met les lettres fausses en rouge, « Indice » donne une lettre.
- Les 100 derniers mots d'un réglage sont évités dans les grilles suivantes.

- Chronomètre en haut, en pause quand la page est cachée ou le menu ouvert. Le meilleur temps est gardé pour chaque sens et niveau. Chaque indice ajoute 15 secondes.
- Hall of Fame en ligne : 18 tableaux (2 sens × 3 niveaux × 3 tailles), 10 meilleurs temps, 3 places au plus par nom. Le nom est mémorisé sur l'appareil. Si Supabase ne répond pas, le jeu marche quand même et le score est envoyé plus tard. Les règles sont dans le jeu, bouton « Règles ».
- Le clavier du jeu s'affiche sur téléphone et tablette ; sur ordinateur, on tape au clavier.

## Versions

- v5 (23/12/2026) : petites définitions gratuites, tailles 12 × 12 et 15 × 15, tableaux par taille.
- v4 (23/12/2026) : 3 places par nom, 15 secondes par indice, bouton « Règles », raison affichée quand un temps n'est pas inscrit, gardée dans `v4/`.
- v3 (23/12/2026) : Hall of Fame, 30 secondes par indice, gardée dans `v3/`.
- v2 (23/12/2026) : chronomètre, meilleurs temps, clavier caché sur ordinateur, gardée dans `v2/`.
- v1 (23/12/2026) : première version, gardée dans `v1/`.

## Fichiers

- `mots.js` : les listes de mots par niveau. C'est ici qu'on ajoute ou corrige un mot (`français=anglais`).
- `definitions.js` : une petite définition par mot, en français et en anglais.
- `generateur.js` : fabrication des grilles.
- `index.html` : écran de jeu.
- `supabase_classement.sql` : script du Hall of Fame, à coller dans le SQL Editor du projet bac à sable.
