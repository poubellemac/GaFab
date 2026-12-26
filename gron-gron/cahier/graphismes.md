# Graphismes « Ninja Adventure »

Tous les chapitres (prologue, 1 à 5) ont un second jeu de dessins, dans le style du pack Ninja Adventure
(Pixel-Boy et AAA, licence CC0). Le bouton « Graphismes » (réglages, sous le jeu) passe des nouveaux aux anciens.

- `graphismes.js` : chargé en dernier, il remplace seulement les fonctions de dessin. Les règles, les tailles
  annoncées et les zones de contact ne changent pas. Si une image manque, l'ancien dessin reste.
- `images/sprites.png` : personnages, animaux, objets. `images/decors_0.png` à `decors_5.png` : une salle
  par bande de 256 × 192, un fichier par chapitre (0 = prologue).
- `graphismes-donnees.js` : position de chaque image. Fichier fabriqué, ne pas le modifier à la main.
- Échelle : 1 pixel du pack = 1,5 unité du jeu, soit 24 unités pour un personnage de 16 pixels.

Refaire les images : `python3 outils/images.py "/chemin/Ninja Adventure - Asset Pack"` (Python et Pillow).
Le pack entier n'est pas dans le dépôt, seulement les morceaux utiles.

- `outils/crayon.py` : palette et petits outils de dessin ; `outils/gron.py` : Gron Gron, raptor, objets ;
  `outils/betes.py` : animaux absents du pack ; `outils/objets.py` : char, bateau, cage ; `outils/decors.py` : salles.

Restent dans l'ancien dessin (avec les couleurs du pack) : armes tenues et projectiles, machines et montures
des ennemis armés, 7 compagnons de combat, cœurs et icônes de l'arbre, rocher de la grotte à marée basse (plage).

Objets à casser (v14.3, règles dans `pots.js`) :
- pots, paniers et tas d'os : images `pot`, `panier`, `tas_os`. Ils ne sont plus peints dans les décors.
- fleurs : elles restent peintes dans les décors. `outils/fleurs.py` les repère et prépare `sol_fleurs`, le morceau de sol
  propre posé dessus quand la fleur est cassée. Positions : table `fleurs` de `graphismes-donnees.js`.
- En v14.3, le pack n'était pas disponible : les images ont été corrigées directement, et les outils adaptés sans
  pouvoir être relancés. À vérifier à la prochaine fabrication des images.

Chapitre 5 (v14.4) : `python3 outils/chapitre5.py "/chemin/du/pack"` ajoute `images/decors_5.png` et `images/sprites_5.png`
(tables `sprites5` et `sol_fleurs5`). À relancer après `outils/images.py`, qui refabrique `graphismes-donnees.js` en entier.
Une salle sans image prend la clairière du prologue au lieu de bloquer le jeu.

Sol plus uniforme (v14.5, demande de Gaël) : `python3 outils/sol_uni.py [dossier]` pâlit dans les décors tout ce qui n'arrête pas
Gron Gron. Il part des images d'origine (`v14.4/images`). Après une nouvelle fabrication avec le pack, copier les images neuves dans
un dossier et le lui donner. Exceptions par salle : table `BOITES`. Une chose solide du décor doit avoir sa zone de contact
(`FIXES5` au chapitre 5), sinon la rendre pâle. Les anciens graphismes ne changent pas.
