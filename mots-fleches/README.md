# Mots fléchés – version 9

Jeu : https://poubellemac.github.io/GaFab/mots-fleches/

Grille de 10 × 10, 12 × 12, 15 × 15, 15 × 20 ou 20 × 20 fabriquée à chaque partie, jouable sur téléphone, sans compte. La définition est un mot dans une langue, la réponse est sa traduction dans l'autre.

- Menu : langue (toujours face au français), sens, niveau (enfant, début, moyen, bon, expert). Une grille en cours est gardée pour chaque combinaison, dans le navigateur.
- Chaque mot est vérifié dès qu'il est rempli : ses mauvaises lettres passent en rouge. « Indice » donne une lettre.
- Les 100 derniers mots d'un réglage sont évités dans les grilles suivantes.

- Chronomètre en haut, en pause quand la page est cachée ou le menu ouvert. Le meilleur temps est gardé pour chaque sens et niveau. Chaque indice ajoute 15 secondes.
- Hall of Fame en ligne : un tableau par langue, sens, niveau et taille, 10 meilleurs temps, 3 places au plus par nom. Le nom est mémorisé sur l'appareil. Si Supabase ne répond pas, le jeu marche quand même et le score est envoyé plus tard. Les règles sont dans le jeu, bouton « Règles ».
- Le clavier du jeu s'affiche sur téléphone et tablette ; sur ordinateur, on tape au clavier.

## Versions

- v9.3 (02/01/2027) : sur téléphone, la 15 × 20 prend toute la largeur et on glisse pour voir le bas.
- v9.2 (01/01/2027) : les flèches vont au prochain mot pas encore juste ; 15 × 20 et 20 × 20 dans les 5 langues.
- v9.1 (01/01/2027) : grilles 15 × 20 et 20 × 20 à l'essai, en anglais, avec leurs tableaux de scores. La v9 est gardée dans `v9/`.
- v9 (01/01/2027) : niveau « Expert » dans les 5 langues, mots rares et définitions indirectes, avec ses tableaux de scores.
- v8.3 (01/01/2027) : zoom à deux doigts sur la grille. La v8.2 est gardée dans `v8/`.
- v8.2 (26/12/2026) : bouton « Jouer » dans chaque tableau du Hall of Fame.
- v8.1 (23/12/2026) : mots trouvés rayés en rouge dans le menu « Enfant ».
- v8 (23/12/2026) : menu « Enfant » (7 × 7, liste des réponses à rayer, dessins, définitions en français, sans classement). La v7.1 est gardée dans `v7/`.
- v7.1 (23/12/2026) : seules les mauvaises lettres passent en rouge, pas le mot entier.
- v7 (23/12/2026) : vérification automatique, bouton « Vérifier » supprimé. La v6.5 est gardée dans `v6/`.
- v6.5 (23/12/2026) : allemand.
- v6.4 (23/12/2026) : la définition apparaît dans une bulle, juste à côté du mot touché.
- v6.3 (23/12/2026) : portugais (du Portugal).
- v6.2 (23/12/2026) : italien.
- v6.1 (23/12/2026) : la définition disparaît dès qu'on écrit ou qu'on touche ailleurs.
- v6 (23/12/2026) : choix de la langue (espagnol d'abord), définition affichée dès qu'on touche le mot dans la grille.
- v5 (23/12/2026) : petites définitions gratuites, tailles 12 × 12 et 15 × 15, tableaux par taille, gardée dans `v5/`.
- v4 (23/12/2026) : 3 places par nom, 15 secondes par indice, bouton « Règles », raison affichée quand un temps n'est pas inscrit, gardée dans `v4/`.
- v3 (23/12/2026) : Hall of Fame, 30 secondes par indice, gardée dans `v3/`.
- v2 (23/12/2026) : chronomètre, meilleurs temps, clavier caché sur ordinateur, gardée dans `v2/`.
- v1 (23/12/2026) : première version, gardée dans `v1/`.

## Fichiers

- `mots.js` : les listes de mots par niveau. C'est ici qu'on ajoute ou corrige un mot (`français=anglais`).
- `definitions.js` : une petite définition par mot, en français et en anglais.
- `langues/` : un fichier par langue autre que l'anglais, avec les mots et leurs définitions.
- `enfant.js` : les mots du menu « Enfant », avec leur dessin et leur définition en français.
- `generateur.js` : fabrication des grilles.
- `index.html` : écran de jeu.
- `supabase_classement.sql` : script du Hall of Fame, à coller dans le SQL Editor du projet bac à sable.
