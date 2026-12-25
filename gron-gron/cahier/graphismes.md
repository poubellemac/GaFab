# Graphismes « Ninja Adventure »

Tous les chapitres (prologue, 1 à 4) ont un second jeu de dessins, dans le style du pack Ninja Adventure
(Pixel-Boy et AAA, licence CC0). Le bouton « Graphismes » (réglages, sous le jeu) passe des nouveaux aux anciens.

- `graphismes.js` : chargé en dernier, il remplace seulement les fonctions de dessin. Les règles, les tailles
  annoncées et les zones de contact ne changent pas. Si une image manque, l'ancien dessin reste.
- `images/sprites.png` : personnages, animaux, objets. `images/decors_0.png` à `decors_4.png` : une salle
  par bande de 256 × 192, un fichier par chapitre (0 = prologue).
- `graphismes-donnees.js` : position de chaque image. Fichier fabriqué, ne pas le modifier à la main.
- Échelle : 1 pixel du pack = 1,5 unité du jeu, soit 24 unités pour un personnage de 16 pixels.

Refaire les images : `python3 outils/images.py "/chemin/Ninja Adventure - Asset Pack"` (Python et Pillow).
Le pack entier n'est pas dans le dépôt, seulement les morceaux utiles.

- `outils/crayon.py` : palette et petits outils de dessin ; `outils/gron.py` : Gron Gron, raptor, objets ;
  `outils/betes.py` : animaux absents du pack ; `outils/objets.py` : char, bateau, cage ; `outils/decors.py` : salles.

Restent dans l'ancien dessin (avec les couleurs du pack) : armes tenues et projectiles, machines et montures
des ennemis armés, 7 compagnons de combat, cœurs et icônes de l'arbre, rocher de la grotte à marée basse (plage).
