# Gron Gron, essai sous Godot 4.8

Une seule salle du chapitre 1, **la clairière (M1)**, pour comparer Godot au jeu web. Le jeu web (`../gron-gron/`) ne change pas.

## Jouer
1. Ouvrir Godot, puis « Importer » et choisir `project.godot` (ou le zip du projet).
2. Appuyer sur **F5**.

Touches : ZQSD ou flèches pour marcher, souris pour viser, clic gauche pour lancer une pierre.

## Ce qui est repris du jeu web (1 GG = 16 pixels)
- Vagues de 2, 3 puis 4 vélociraptors ; la dernière sort quand il n'en reste qu'un.
- Raptor : 3 PV, vitesse 0,7, 1 dégât au contact, ralenti de 50 % pendant 0,3 s quand il est touché.
- Apparition : 1 s immobile et inoffensif, jamais à moins de 2,5 GG de Gron Gron.
- Pierre : portée d'un tiers de salle, 0,35 s de recharge, arrêt de 0,2 s au tir, pièce bonus après un rebond.
- 3 rochers fixes en bas à droite, 1 ou 2 au hasard. 1 cœur au départ.
- Pas encore repris : saut, roulade, lance, arbre des armes, compagnon, autres salles.

## Régler sans coder
Ouvrir une scène de `scenes/`, cliquer sur le nœud du haut et changer les valeurs dans l'inspecteur, à droite :
- `heros.tscn` : vitesse, recharge, cœurs ;
- `raptor.tscn` : points de vie, vitesse, dégâts ;
- `pierre.tscn` : vitesse, portée, dégâts ;
- `salle.tscn` : nombre de raptors par vague.

## Images et sons
- `sprites/` : Gron Gron, vélociraptor, pièce, viseur, dessinés pour le jeu par `outils/dessine_sprites.py`.
- `pack_ninja/` : décors, effets, police, sons et musique du pack Ninja Adventure (pixel-boy, licence CC0). Seuls les fichiers utiles sont ici, pas les 90 Mo.

## Fabriquer le .exe Windows
Dans Godot : Projet, « Exporter », préréglage « Windows ». Godot propose de télécharger les modèles d'export la première fois (environ 1,3 Go).
