# Gron Gron, essai sous Godot 4.8

Une seule salle du chapitre 1, **la clairière (M1)**, jouée deux fois : d'abord en 2D, puis en 3D par les yeux de Gron Gron, quelle que soit la sortie prise. Le but est de comparer Godot au jeu web. Le jeu web (`../gron-gron/`) ne change pas.

## Jouer
1. Ouvrir Godot, puis « Importer » et choisir `project.godot` (ou le zip du projet).
2. Appuyer sur **F5**.

Touches : ZQSD ou flèches pour marcher, souris pour viser, clic gauche pour lancer une pierre, **Espace** pour une roulade (dans la direction de marche, ou en arrière si aucune touche n'est appuyée).

En 3D : la souris tourne la tête, on avance dans la direction du regard. **V** passe de la vue par les yeux à la vue derrière le dos. **Échap** libère la souris, un clic la reprend. Le radar, en haut à droite, montre les raptors en rouge et les pièces en jaune ; le devant est vers le haut. Une flèche rouge au bord de l'écran annonce un raptor hors de la vue.

## Ce qui est repris du jeu web (1 GG = 16 pixels)
- Vagues de 2, 3 puis 4 vélociraptors ; la dernière sort quand il n'en reste qu'un.
- Raptor : 3 PV, vitesse 0,7, 1 dégât au contact, ralenti de 50 % pendant 0,3 s quand il est touché.
- Apparition : 1 s immobile et inoffensif, jamais à moins de 2,5 GG de Gron Gron.
- Pierre : portée d'un tiers de salle, 0,35 s de recharge, arrêt de 0,2 s au tir, pièce bonus après un rebond.
- 3 rochers fixes en bas à droite, 1 ou 2 au hasard. 1 cœur au départ.
- Roulade : 0,25 s, comme dans le jeu web, mais offerte dès le départ. Elle ne rend pas invincible.
- En 3D seulement : raptors 30 % plus lents, et 2 au plus attaquent en même temps ; les autres tournent autour.
- Pas encore repris : saut, lance, arbre des armes, compagnon, autres salles.

## Régler sans coder
Ouvrir une scène de `scenes/`, cliquer sur le nœud du haut et changer les valeurs dans l'inspecteur, à droite :
- `heros.tscn` : vitesse, recharge, cœurs ;
- `raptor.tscn` : points de vie, vitesse, dégâts ;
- `pierre.tscn` : vitesse, portée, dégâts ;
- `salle.tscn` : nombre de raptors par vague.

- `salle_3d.tscn` : hauteur des yeux, recul de la caméra, vitesse de la souris, vitesse des raptors, nombre d'attaquants.

## Comment marche la 3D
`scripts/salle_3d.gd` fait tourner la salle 2D, cachée, et la dessine en 3D. Il n'y a donc qu'un seul jeu de règles : un réglage de la 2D change aussi la 3D. Pour passer une autre salle en 3D, on change « salle_2d » dans l'inspecteur. L'enchaînement 2D puis 3D est dans `scripts/partie.gd`.

## Images et sons
- `modeles/` : Gron Gron, raptor, arbres, rochers en 3D, fabriqués par `outils/fabrique_modeles.py`.
- `sprites/` : Gron Gron, vélociraptor, pièce, viseur, dessinés pour le jeu par `outils/dessine_sprites.py`.
- `pack_ninja/` : décors, effets, police, sons et musique du pack Ninja Adventure (pixel-boy, licence CC0). Seuls les fichiers utiles sont ici, pas les 90 Mo.

## Fabriquer le .exe Windows
Dans Godot : Projet, « Exporter », préréglage « Windows ». Godot propose de télécharger les modèles d'export la première fois (environ 1,3 Go).

## Fabriquer l'installeur Windows
`installeur/gron_gron.nsi` se compile avec NSIS (la commande est en haut du fichier). Il installe le jeu pour l'utilisateur, sans mot de passe administrateur, avec les raccourcis et un désinstalleur (Paramètres > Applications, ou menu Démarrer). Réinstaller par-dessus met le jeu à jour.
