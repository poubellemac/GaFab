# Module moteur (`moteur.js`)

## Affichage
- Canvas interne 384 × 288 px, agrandi d'un facteur entier (`fit()`), rendu pixelisé. Police : Press Start 2P (Google Fonts).
- `VER` = numéro de version affiché en haut à droite de chaque stage (ici `v10`) et sur l'écran titre.
- Palette couleurs `PAL.col` (clés d'une lettre). Principales : `0` noir, `2`/`3` jaunes texte, `w` blanc ; herbe `g q Q v V` ; terre `j J` ; bois `n N` ; peau `k K` ; cheveux `h H` ; peau de bête `f s` ; dinos `x y z Z` ; roche `r R u` ; pièces `Y O`. Gris des aliens `GREYS` : `a b c d e G`.
- Outils : `spr(lignes, remplacements)` transforme des lignes de caractères en sprite ; `grid`, `ell` (ellipse ombrée sur 3 couleurs), `dot`, `outline` (contour automatique) ; `shadow(x, y, largeur)` ombre ovale.
- `build()` fabrique les sprites communs : Gron Gron face/dos (24 px, 2 images de marche), version manchot (`heroCut`) et avec bras alien (`heroAlien`), femme, enfant, dino (3 images), rocher, pièce (4 images), bâton, crachat, buisson, vaisseau.
- `room(type)` : salle de jungle vue du dessus (mur du haut en arbres, murs latéraux en végétation, ombre noire en bas). Le décor est tiré au hasard avec une graine fixe : il est toujours identique. Types : `ufo` (OVNI écrasé au loin), `open` (passage ouvert en haut), `plain`. **Le passage ouvert n'est qu'un sprite de porte (`doorSprite`) posé sur le décor** : le reste ne change pas.
- `txt()` texte avec ombre ; `drawCaption()` bandeau de texte en bas ; `drawAim()` viseur.

## Viseur
4 modèles, bouton « Viseur » : croix (défaut), cercle, lunette, flèche. Contour noir. Choix gardé dans le navigateur (`gg_aim`). Le curseur système est caché sur le jeu.

## Contrôles
- ZQSD / WASD / flèches : bouger. Deux touches = diagonale (si la capacité `diag` est active, sinon la dernière touche gagne).
- Souris : viser à 360°. Clic gauche : pierre. Clic droit : lance (si Gron Gron l'a).
- Espace : saut (vue du dessus : saut en fausse 3D, vz 128, gravité 512 ; double saut si `dbl`).
- Double appui rapide (< 250 ms) sur une direction : roulade (0,25 s à 190 px/s, recharge 0,55 s), si `roulade`. Pas de saut pendant la roulade.
- Clic ou Espace/Entrée hors du jeu : passer un écran.

## Gron Gron
- Vitesse 70 px/s (88 avec `vite`). Une seule vie. Mort = on recommence le stage, les pièces sont gardées.
- Tir de pierre : vitesse 160 px/s, portée 1/3 de la salle (42 % avec `taille`), 1 dégât (2 avec `silex`), recharge 0,35 s (0,25 avec `silext`). Gron Gron s'arrête 0,2 s à chaque tir, sauf avec `marche`.
- Les pierres rebondissent sur les murs ; une pierre qui touche après un rebond donne 1 pièce bonus.
- **Geste du bras** : à chaque tir, un bras part en arrière puis vers l'avant pendant 0,25 s, dans la direction du tir (`throwStone`, `drawArm`), en vue du dessus comme de côté.

## Pièces
Chaque ennemi tué en lâche une. Elles vivent 10 s et clignotent à partir de 7 s. Ramassage à 12 px (40 px avec `aimant`). `gainCoin()` ajoute la pièce au total et aux stats du chapitre, puis sauvegarde.

## Chapitres et enchaînements
- `CHAPTERS[id] = { id, name, begin(), next:{…}, skin:{…} }`, défini dans chaque module de chapitre. `CH` = chapitre en cours.
- `startChapter(id)` : remet les stats à zéro, applique les couleurs du chapitre, lance `begin()`.
- `goNext(sortie)` : appelé par les salles à leur sortie (`'jungle'`, `'falaise'`, `'secret'`, `'nid'`) ; le chapitre décide où l'on va.
- `chapterDone()` : fin de chapitre, va à l'écran de résumé (module arbre).
- `SCREENS[état] = { draw, click, update }` : un module peut ajouter un écran sans toucher au moteur.

## Capacités (`can(id)`)
- Au prologue, Gron Gron a : `diag`, `roulade`, `dbl`.
- Ensuite, seulement ce qui est acheté dans l'arbre : `taille`, `silex`, `silext`, `diag`, `roulade`, `dbl`, `vite`, `aimant`, `marche`, `lance`.

## Statistiques et sauvegarde
- `stats` du chapitre : pièces ramassées, monstres tués (`kill()`), morts, passage secret trouvé.
- Sauvegarde navigateur `gg_save` : pièces en poche et achats. Bouton « Nouvelle partie » pour tout remettre à zéro.

## Couleurs des créatures (`applySkin`)
Pour chaque chapitre, `skin` donne, sprite par sprite (`dino`, `spit`, `dhead`, `gbird`, `grey`, `alien`, `alienCut`), une table « lettre de palette → nouvelle couleur ». Le moteur recolore les sprites d'origine et garde le résultat en cache.

## Armes des chapitres (v10.1)
- `equip=[gauche,droite]` est sauvegardé avec les pièces. Les armes sont `pierre` (cailloux, ou couteaux si acheté), `lance` (toujours possédée) et `massue` (si achetée). `slotW(i)` vérifie qu'on possède bien l'arme.
- `aimDir(h)` et `viser(dx,dy)` : visée à 360° vers la souris, dès le début, dans tous les stages (v14.1).
- `aimantPieces(h,dt,dy)` : attire les pièces au sol selon le niveau d'aimant ; `pvDe(id,d)` (chapitre1.js) : PV du chapitre en cours, sinon PV de base.
- `chFire(h,cibles,toucher)` gère les 2 clics :
  - cailloux : vitesse 160, portée `stoneRange()`, arrêt de 0,2 s sauf avec « tir en marchant » ;
  - lance : vitesse 230, portée de la moitié de la salle, `LANCE_DMG`=5. Elle se plante, et on la ramasse en passant dessus (`spearStep`, `spearDraw`) ;
  - massue : coup immédiat en arc de 180°, portée `MASSUE_R`=36, `MASSUE_DMG`=3, recharge 0,5 s (`swingDraw`).
- `stoneDmg()` : 1, puis 2 avec le silex, puis 3 avec les couteaux. `stoneDraw` dessine une lame quand les couteaux sont acquis.
- Bandeau des chapitres (`chHud`) : stage, armes « G:… D:… » (avec « (sol) » si la lance est plantée), pièces, vie, version.
- `applySkin` : un chapitre peut fournir `art[clé]()`, un dessin complet qui remplace le sprite. Sinon, il fournit `skin[clé]`, une recoloration.
- La lance fait aussi 5 dégâts au prologue.

## v12 (21/12/2026)
- Cœurs : `hearts`, `maxHearts()` (1 + coeur1 + coeur2 + coeurS, 3 max), `hurtHero(d)` (invincible 1,2 s, clignote), `drawHearts()`. Cœurs rendus en fin de chapitre.
- Début de stage : `enterStage()` note pièces et cœurs ; `restartStage()` les remet (pièces du stage perdues à la mort).
- `BP(id, champ, défaut)` lit le bestiaire (GGB.p) ; `kill(id)` et `seen(id)` alimentent ses compteurs.
- Options sous le jeu : Roulade (test), Minuteur (après 3 min 30, 2 min avant de mourir de faim), Progression, Bestiaire, Chapitre 2.
- Lance : 6 dégâts ; plantée dans un gros ennemi jusqu'à sa mort (`sp.stuck`). `meleeHit()` : bâton (1) et massue (3) du prologue.

## Prochaine version (notes du 21/12 soir, NE PAS CODER avant le go)
- RÈGLE GÉNÉRALE (prologue et tous les chapitres) : un ennemi touché par un tir est ralenti de 50 % pendant un court instant. Durée = réglage par ennemi « stun dégâts » dans la page développeur du bestiaire (0,3 s par défaut). Ne s'applique PAS aux boss (grand gris, oiseau géant, T-rex).
- Pièces par chapitre (Gaël, 21/12) : multiplicateur par chapitre appliqué au nombre de pièces de base de chaque ennemi (réglage « pièces » du bestiaire). Prologue × 1, chapitre 1 × 2, chapitre 2 × 3. Le multiplicateur est un réglage du chapitre (CHAPTERS[i].pieces), le bestiaire garde la valeur de base.
- Vitesse des ennemis (Gaël, 21/12) : RÈGLE GÉNÉRALE, aucun ennemi ne dépasse la vitesse de marche de Gron Gron dans son déplacement normal. Les attaques (charge du rhinocéros et du mammouth, piqué des oiseaux, etc.) gardent leur vitesse (confirmé par Gaël). Chauves-souris de la grotte D3 : 50 % de la vitesse de Gron Gron (elles sont à 120 % en v12).
- Branchement onglet Armes du bestiaire (PR 9) à faire à la prochaine MAJ : BP(id,champ) avec id = arme_baton, arme_caillou, arme_couteaux, arme_massue, arme_lance ; champs degats, portee (en GG, 1 GG = 24 px), lancee (1/0), vitesse (× 70 px/s), nombre, nombre_max, cadence (s), prix (1er achat), prix_plus (+ par achat suivant de la branche). L'arbre lit prix et prix_plus. Stun : BP(id,'stun') = ralenti en % (50, 0 pour les boss), BP(id,'stun_duree') = 0,3 s.

## v12.1 (codé le 21/12 soir)
Toutes les notes « Prochaine version » ci-dessus sont codées. Choix de Claude : prix fronde 60, arc 80, massue à dents 40, hache 60, marteau 80, propulseur 50 (réglables dans l'onglet Armes du bestiaire) ; ralenti appliqué en réduisant le déplacement (les minuteries d'attaque continuent) ; bébé tigre totalement caché dans l'herbe de G3 ; le compagnon rapporte la lance et le cœur du stage secret ; T-rex : recul 0,35 s à 90°, puis 2 s assommé, le rocher roule ~1,5 largeur ; Frogger : voies 19 px, bandes sûres 11 px, les animaux trop proches poussent celui de devant.

## Prochaine version (après v12.1, NE PAS CODER avant le go)
- RÈGLE ABSOLUE (Gaël, 21/12) : quand un ennemi apparaît ou réapparaît (vague, sortie d'un trou, plongée du crocodile, tête de dino…), pendant 1 à 1,5 s il ne fait aucun dégât, et il reste immobile. Prologue et tous les chapitres.
- Variante proposée par Gaël : un ennemi n'apparaît jamais à moins de 2 à 3 GG (48 à 72 px) de Gron Gron. On garde les deux (confirmé) : distance minimale ET délai. Délai = 1 s par défaut, réglage par ennemi dans le bestiaire (champ « apparition (s) »).
- Champ « apparition » prêt dans le bestiaire (branche claude/project-thread-bd516a, commit dcc2983) : la fusionner avec la prochaine mise à jour du jeu.

### Chapitre 2 : résistance des ennemis (21/12 22h20, NE PAS CODER)
- ABANDONNÉ (Gaël, 21/12 22h21) : pas de multiplicateur de PV par chapitre. Chaque ennemi garde une seule valeur de PV, réglée dans le bestiaire (les animaux changent d'un univers à l'autre).

## v12.2 (codé le 21/12, nuit)
- Règle absolue d'apparition : `APP(e)` = BP(id,'apparition',1). Quand `emerge` finit (vagues, crocodile qui sort de l'eau) ou à l'entrée d'une salle du chapitre 1, `e.calm` = 1 s : l'ennemi ne bouge pas, n'attaque pas, ne blesse pas ; il clignote (`calmDraw`) et peut déjà être touché. `farFrom(x,y)` : un ennemi n'apparaît jamais à moins de `SPAWN_MIN` = 60 px (2,5 GG) de Gron Gron (`spawnDino`, `spawnEdge`, `spawnCroc`). Non concernés : boss qui entrent, têtes de dino de la falaise (déjà annoncées 2 s avant).
- Fronde 2 et 3 : 2 ou 3 pierres d'un coup, en éventail (écart 0,2 rad).
