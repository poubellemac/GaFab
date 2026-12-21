# Module salles (`salles.js`)
Trois salles vues du dessus, réutilisées par tous les chapitres. Zone où l'on marche : x 32 → 352, y 66 → 256.

## Jungle (`startStage`, objet `jungle`)
- Décor `room('ufo')`, 1 ou 2 rochers placés au hasard (les pierres et les crachats rebondissent dessus, on ne peut pas les traverser).
- 6 petits dinos cracheurs (1 PV) en 3 vagues : 1, puis 2, puis 3. Une vague arrive quand la précédente est morte. Ils sortent des murs (gauche, droite ou haut).
- Dino : vitesse 20 px/s, marche vers Gron Gron, puis s'arrête 0,6 s (bouche ouverte) et crache (80 px/s). Contact ou crachat = mort.
- Le dernier dino lâche un bâton ; le ramasser ouvre le passage en haut (sprite de porte) ; sortie → `goNext('jungle')`.
- HUD : nom du chapitre et du stage, arme, pièces, VIE 1, version.

## Nid (`st3`)
- Grand nid au centre, œufs. Un oiseau géant (12 PV) : il entre par le haut, tourne autour, pique sur Gron Gron, lâche des plumes. 5 pièces à sa mort.
- Au centre du nid : la lance, à ramasser ; le passage s'ouvre en haut → `goNext('nid')`.
- Au chapitre 1 : le même oiseau en gris-bleu, appelé « ptérodactyle géant ».

## Vaisseau (`st4`)
- Mur du haut métallique, porte au centre, 2 hublots.
- 2 vagues de 3 petits gris (5 PV) ; la 2e arrive quand il n'en reste qu'un. Ils marchent 2,5 à 4 s, visent 1 s (ligne pointillée qui brille) puis tirent un laser (portée moitié de la salle). On l'esquive en sautant.
- Lance (clic droit) : vole à 230 px/s, portée moitié de la salle, 3 dégâts, se plante, se ramasse en passant dessus.
- Puis le boss (20 PV, 48 px), avec 2 petits gris : il marche, charge 1,5 s, tire un laser très long.
- Prologue : avec la lance, cinématique sans combat ; sans la lance, combat puis cinématique (module prologue).
- Chapitre 1 : toujours le combat ; boss mort → `chapterDone()`.

## v10.1
- Jungle : `spawnDino` prend ses PV dans `CH.dinoHp`, et `hurt(e,fx,fy,dmg)` accepte des dégâts. Dans un chapitre, la salle vidée affiche « Salle vidée ! », puis `goNext('jungle')` au bout de 1,6 s (`S.clearT`). Il n'y a ni bâton ni porte.
- Jungle et vaisseau : dans un chapitre, les tirs passent par `chFire` et `spearStep` du moteur. Au prologue, le code d'avant ne change pas.
- Vaisseau, dans un chapitre : après les 2 vagues, il n'y a pas de boss. On voit « Les petits gris sont vaincus ! », puis `chapterDone()`.

## v12 (21/12/2026)
Contacts, crachats, lasers et plumes enlèvent 1 cœur (`hurtHero`) ; le laser du grand gris tue. Fabrication de la massue (`drawCraft`) quand on ramasse la pierre taillée. Vaisseau sans la lance : petits gris puis grand gris, puis l'ancienne cinématique.
