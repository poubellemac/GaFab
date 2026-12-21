# Gron Gron : cahier des charges complet

Version du document : 15/12/2026. Ce document décrit le jeu tel qu'il existe (v3), avec les valeurs du code, ce qui a changé à chaque version, l'organisation des fichiers et les règles de travail. Il suffit pour tout refaire depuis zéro.

## 1. Le jeu en bref

- Genre : room clear vu du dessus, en pixel art.
- Plateforme : navigateur sur PC. Un seul fichier HTML (HTML + CSS + JavaScript, dessin sur canvas), sans bibliothèque.
- Histoire : des aliens enlèvent la famille de Gron Gron (GG), un homme des cavernes. Il les poursuit à travers les époques. Le jeu commence à la préhistoire, avec encore quelques dinosaures (pour les stages suivants).
- Vision : les graphismes s'améliorent au fil des époques. On part de la Game Boy (4 verts), puis 8 bits et 16 bits, et peut-être une 3D façon Doom à l'époque moderne ou future.
- Le prototype actuel couvre les 4 premiers stages (3 salles et le boss), puis une cinématique et l'écran « READY TO PLAY ».
- Décision de Gaël : les 4 premiers stages restent comme ils sont, c'est l'ouverture du jeu. Les nouvelles règles (section 11) s'appliquent aux stages suivants.

## 2. Écran et salle

- Résolution interne : 256 × 192 pixels, agrandie à l'écran sans lissage (pixels nets). Le facteur d'agrandissement est entier dès qu'il dépasse 2.
- Vue du dessus en fausse perspective :
  - Mur du haut : de y=0 à y=40, sur toute la largeur. On voit sa face.
  - Murs gauche et droit : bandes de 16 px (x 0–16 et 240–256). Leur raccord en diagonale avec le mur du haut donne l'effet de profondeur.
  - Mur du bas : simple ombre noire (y 176–192). Cette bande sert aussi aux sous-titres.
  - Sol : x 16–240, y 40–176, en dalles décalées de 12 × 8 px.
- Zone où les personnages peuvent bouger : x 20–236, y 46–170.
- Porte / passage : au centre du mur du haut (x 110–146). On sort par le haut quand la porte est ouverte et que GG est à moins de 12 px du centre.
- Bandeau du haut (HUD, 9 px) : à gauche le nom du stage, au centre les armes, à droite « VIE 1 » et la version.
- Barre de vie du boss : sous le bandeau, 100 px de large.
- Police : Press Start 2P (Google Fonts), en 8 px pour le texte et 16 px pour les titres.

## 3. Palettes

Le bouton « Palette » sous le jeu bascule entre deux palettes. La valeur par défaut est Game Boy, et le choix est mémorisé dans le navigateur.

Game Boy (jungle) :
- `#0f380f` (très foncé), `#306230` (foncé), `#8bac0f` (clair), `#9bbc0f` (sol), `#e0f8c0` (reflets, texte).
- Gron Gron : contours `#0f380f`, cheveux et barbe `#306230`, peau `#d8f0a8`, peau tachetée `#8bac0f` avec taches `#0f380f`, yeux blancs.

Couleurs :
- Sol en terre et pierre `#a8946a` / `#8a7650`, murs `#2e5a27`, feuillage `#5f9a35` / `#8cc84a`.
- Gron Gron : contours `#2a1508`, cheveux et barbe `#3b2414` / `#6e4426`, peau `#e9a877` / `#b9724a`, peau de bête orange `#ec9a2e` avec taches `#7a3a12`, bois `#a0662e` / `#6a3e1a`.
- Lézards : `#1e3d14`, `#3f7a2a`, `#78b23f`, `#c4e07a`.

Gris du vaisseau et des aliens (identiques dans les deux palettes) : `#1c1e26`, `#4b5060`, `#8c93a6`, `#cdd2de`, lueur `#f4f8ff`.

## 4. Personnages et tailles (v3)

| Personnage | Taille | Rayon de contact | Vitesse | PV |
|---|---|---|---|---|
| Gron Gron | 24 × 24 px | 8 px | 60 px/s | 1 vie |
| Petit lézard | 12 × 12 (moitié de GG) | 5 | 16 px/s | 1 |
| Lézard normal | 24 × 24 (taille de GG) | 9 | 24 px/s | 3 |
| Petit gris | 12 × 12 (moitié de GG) | 5 | 20 px/s | 5 |
| Boss alien gris | 48 × 48 (2 × GG) | 18 | 14 px/s | 20 |

- Les ennemis sont tous plus lents que GG. Ils foncent droit sur lui et s'écartent un peu les uns des autres. Un contact tue GG.
- Gron Gron : cheveux en bataille, grosse barbe, peau de bête tachetée sur une épaule, jambes nues, 2 images de marche. Trois variantes : normal, bras coupé, bras d'alien soudé.
- Les lézards sont vus du dessus, tête en haut, avec 2 images d'animation des pattes. Ils tournent par quarts de tour vers GG.
- Les aliens ont une grosse tête, de grands yeux noirs en amande et un corps fin. Le boss existe aussi en variante sans bras gauche, pour la cinématique.

## 5. Contrôles

Trois modes, choisis par les boutons sous le jeu ou la touche M. Le mode est mémorisé. Gaël préfère le mode A.

- A, clavier + souris (par défaut) : ZQSD, WASD ou flèches pour bouger, en 4 directions (la dernière touche appuyée l'emporte). Clic gauche = pierre, clic droit = bâton ou lance, vers la souris.
- B, suit la souris : GG marche vers le curseur, en 4 directions. Clic gauche = pierre, clic droit = bâton ou lance.
- C, clic pour aller : clic gauche = aller à ce point. Clic droit = pierre. Espace ou clic molette = bâton ou lance.
- Visée : toujours en 4 directions, vers la souris (axe dominant). Si la souris est à moins de 10 px de GG, il tire dans la direction où il regarde.
- Dans les 4 premiers stages, GG peut tirer en marchant.

## 6. Armes

- Pierre : 1 dégât. Vitesse 150 px/s. Portée 1/3 de la largeur de l'écran (environ 85 px). Une pierre toutes les 0,35 s. Elle disparaît contre un mur.
- Bâton : 2 dégâts. Coup en demi-cercle (180°) de gauche à droite autour de la direction visée, d'un rayon de 48 px (2 fois le sprite de GG). L'animation dure 0,22 s, avec un coup toutes les 0,5 s. Les dégâts sont comptés une fois par coup.
- Lance (stages 3 et 4) : 3 dégâts, même arc et même portée. Elle a une pointe en pierre.
- Un ennemi touché clignote et recule de 5 px.

## 7. Les stages

Au début de chaque stage, un écran affiche le nom du stage (« Cliquer pour commencer »). À la mort de GG : « Gron Gron est tombé ! », puis un clic recommence le stage en cours. Au boss, on recommence au boss.

### Stage 1 : la forêt
- Décor : jungle, lianes sur les 3 murs.
- Arme : la pierre.
- Ennemis : 6 petits lézards (1 PV) en 3 vagues : 1, puis 2, puis 3. Une vague sort des murs (gauche, droite ou haut) quand la précédente est morte. Il y a 1,2 s avant la première vague, puis 1 s entre les vagues. Chaque lézard met 0,9 s à sortir des lianes.
- Fin : le dernier lézard lâche un bâton. La porte du haut ne s'ouvre qu'une fois le bâton ramassé.

### Stage 2 : les lézards
- Décor : le même.
- Armes : la pierre et le bâton.
- Ennemis : 6 lézards normaux (3 PV), en vagues de 1, 2 et 3.
- Fin : le dernier lâche la « corde de lézard ». Une animation de 3,2 s montre le bâton, la corde et la pierre qui se combinent en LANCE. Ensuite, la porte s'ouvre.

### Stage 3 : devant le vaisseau
- Décor : lianes à gauche et à droite. Le mur du haut est métallique, avec des rivets, une porte automatique au centre et un hublot de chaque côté.
- Armes : la pierre et la lance.
- Ennemis : petits gris (5 PV), en 2 vagues de 3. Ils sortent de la porte, qui s'ouvre pendant leur sortie. La 2e vague sort quand il ne reste qu'un gris de la 1re.
- Fin : quand les 6 gris sont morts, la porte s'ouvre et le boss arrive.

### Stage 4 : le boss
- Le boss alien gris sort de la porte (en 1,6 s) avec 2 petits gris.
- Cycle : il marche vers GG pendant 2 s, puis 1,6 à 2,6 s selon les cycles. Il ne s'approche pas à moins de 40 px.
- Pistolaser (100 dégâts, donc mort immédiate) :
  - Visée : il fige la direction de GG et ne bouge plus.
  - Charge : pendant 1,5 s, une boule de plus en plus lumineuse grossit, avec une ligne de visée en pointillé.
  - Tir : un rayon droit de 10 px de large, qui dure 0,35 s, avec une secousse d'écran. Pour l'éviter, il faut sortir de la ligne.

## 8. Cinématique de fin (13 s, sous-titres en bas)

1. 0 s : l'alien est à genoux. Les deux personnages se placent au centre.
2. 1,4 s : l'alien tranche le bras de GG avec une lame de lumière, et le bras vole.
3. 3 s : GG lance sa lance et coupe le bras de l'alien. Le bras tombe à côté de GG.
4. 4,8 s : l'alien est téléporté (colonnes de lumière, clignotement).
5. 5,6–8 s : le vaisseau (le mur du haut) décolle avec des flammes et l'écran tremble. Le ciel apparaît.
6. 8,4 s : GG s'écroule (couché) près du bras de l'alien.
7. 10 s : le bras rampe vers lui et se soude, avec un halo lumineux. GG devient immortel.
8. 10,6 s : GG se relève avec le bras gris.
9. 13 s : écran « READY TO PLAY », avec « Gron Gron est immortel. Prochaine époque... ».

## 9. Son

Bips synthétisés par le navigateur (Web Audio) : tir, coup, ennemi touché, ennemi mort, objet ramassé, charge et tir du laser, mort, cinématique. Un bouton « Son » les coupe.

## 10. Outils de test (sous le jeu)

Des boutons sautent directement à Stage 1, 2, 3, au Boss ou à la Cinématique.

## 11. Nouvelles règles pour la suite du jeu (après les 4 premiers stages)

- Soit GG bouge, soit il tire : jamais les deux à la fois. Chaque tir impose un arrêt de 0,2 s.
- La 3e arme devient la **massue**, et GG la lance.
- **Écart à trancher** : la v3 donne une lance aux stages 3 et 4. Gaël a décidé de garder les 4 premiers stages tels quels, donc la massue ne concerne que la suite.
- Dans les nouveaux stages, chaque ennemi tué lâche une pièce que GG doit ramasser.

## 12. À venir : l'arbre d'évolution

- Un seul arbre, dans le style de We March as One. Le rond central, c'est GG.
- Quand on achète une amélioration, la suivante apparaît avec son prix.
- Les évolutions se regroupent : une branche terminée devient un seul rond, qui ouvre de nouvelles branches. Exemple : la lance, puis on apprend à la lancer avec un propulseur. Une fois le propulseur maîtrisé, tout ne fait plus qu'un rond.
- L'argent vient des ennemis tués (les pièces à ramasser).
- On peut y découvrir de nouvelles armes, par exemple l'arc dès l'âge de pierre.
- Branche de la pierre : pierre, pierre taillée, puis silex, silex taillé, flèche en silex, etc. La pierre taillée permet d'inventer la hache et la lance (qui pique et se plante).
- Évolutions de GG : tirer en marchant, tirer en diagonale, aimant à pièces, marcher plus vite, etc.

## 13. Historique des versions

| Version | Contenu |
|---|---|
| v1 | Premier prototype. Sprites de 16 px, 3 ennemis par stage, lézards 1 PV et 2 PV, petits gris 3 PV, boss 10 PV seul. |
| v2 | Vagues d'ennemis (1, 2, 3), lézards du stage 2 à 3 PV, petits gris à 5 PV en 2 vagues, boss à 20 PV avec 2 petits gris. Numéro de version affiché. |
| v3 | Nouveaux graphismes : GG en vrai homme des cavernes, sprites à 24 px, lézards et aliens redessinés, boss à 48 px, armes en bois avec contour, palette Game Boy ou Couleurs. Portée du coup passée à 48 px (2 × le nouveau sprite). |
| v4 | Prologue refait, stage 1 seulement : intro animée, salle plus grande, dinos cracheurs, rochers, rebonds, saut, double saut, roulade, pièces, OVNI au loin (détails en section 16). |
| v5 | Corrections du prologue : tir à 360°, couleurs uniquement, intro embellie, pas de saut en roulade, pièce bonus sur rebond, pièces limitées à 10 s (détails en section 17). |
| v6 | Stage 2 du prologue : la falaise vue de côté (détails en section 18). |
| v7 | 8 directions, falaise plus dure, stage secret du nid (détails en section 19). |
| v8 | Lance-javelot, accès secret par le vide, stage devant le vaisseau, deux fins (détails en section 20). |
| v9 | Falaise pleine largeur, sortie en haut, double saut corrigé, viseurs (détails en section 21). |
| v10 | Modules, passage secret par le trou, geste du bras, résumé, arbre, chapitre 1 (détails en section 22 et dans `cahier/`). |
| v10.1 | Chapitre 1 = les 3 premiers stages d'origine (raptors redessinés, aliens verts, sans nid ni boss) ; 2 arbres séparés (armes / personnage) ; 2 armes portées au choix ; lance 5 dégâts ; couteaux ; massue ; tir à 360° à acheter (détails dans `cahier/`). |
| v11 | Prologue à 2 chemins : falaise → marais (crocodiles, lien) → carrière (pierre taillée, « la lance est là ») → vaisseau, ou trou secret → nid → vaisseau ; plus de combat de boss au prologue ; 1 caillou à la fois, +1 par achat jusqu'à 4 ; boutons de stage et de frise. |
| v11.1 | Crocodiles 2 fois plus lents sous l'eau ; petit escalier simple à la place de la porte ; chapitre 1 : escalier entre les stages, stage 3 au volcan. Frise des âges v8 : boomerang. |

## 14. Où sont les fichiers

- Dépôt GitHub public : https://github.com/poubellemac/GaFab (projets de Gaël et Fabien, compte poubellemac).
  - `gron-gron/index.html` : la version actuelle (v3).
  - `gron-gron/v1/index.html` et `gron-gron/v2/index.html` : les anciennes versions, conservées.
  - `gron-gron/README.md` : présentation et contrôles. `gron-gron/CAHIER_DES_CHARGES.md` : ce document.
- GitHub Pages (une fois activé dans Settings → Pages, branche main, dossier racine) :
  - https://poubellemac.github.io/GaFab/gron-gron/ (le chemin respecte les majuscules)
  - https://poubellemac.github.io/GaFab/gron-gron/v2/ et https://poubellemac.github.io/GaFab/gron-gron/v1/
- Artifact Claude (toujours la dernière version) : https://claude.ai/artifact/Rn77yht2Hen6Ryue9GLBzh
- Drive : Mon Drive/token/IA historique/Jeux et programme/gafab (spec v1 et ce cahier).

## 15. Règles de travail (Gaël)

- Toujours répondre en français, court et concret.
- Numéroter les questions.
- Avant de coder quoi que ce soit, demander l'accord de Gaël.
- Ne jamais rien supprimer (Drive, PC, GitHub) : renommer en « old_nom » à la place.
- Chaque changement du jeu donne une nouvelle version (v4, v5...). L'ancienne est gardée dans un sous-dossier, et le numéro de version s'affiche dans le jeu.
- Gaël travaille au fil de l'eau : toujours lui rappeler le contexte.

## 16. Version 4 : le prologue refait (stage 1)

Les sections 2 à 10 décrivent la v3, qui reste jouable dans `v3/`. La v4 remplace l'ouverture par un prologue. Seul le stage 1 est fait pour l'instant.

- Écran : 384 × 288 (surface 2,25 fois plus grande), affiché avec un agrandissement entier. Sol : x 24–360, y 56–264. Zone de marche : x 32–352, y 66–256. Passage en haut : x 168–216.
- Décor : clairière de jungle (herbe, terre, fleurs, cailloux), mur du haut en arbres avec du ciel au-dessus, végétation dense sur les côtés, ombre noire en bas. Tous les personnages ont une ombre au sol. On voit l'OVNI écrasé au loin, qui fume (en haut à droite).
- Intro animée (22 s, on peut la passer avec un clic ou Espace) : la famille cueille des baies (au début, tout va bien), le vaisseau arrive avec son ombre au sol, un rayon enlève la femme et les 2 enfants, Gron Gron lance sa lance, le vaisseau fume puis s'écrase au loin (éclair blanc), et Gron Gron part par le passage du haut.
- Gron Gron : vitesse 70 px/s, arme : la pierre seulement (il a lancé sa lance sur le vaisseau).
  - Tir : 4 directions vers la souris. Chaque tir arrête Gron Gron 0,2 s (il ne peut pas tirer et marcher en même temps). Une pierre toutes les 0,35 s.
  - Pierre : vitesse 160 px/s, portée totale 1/3 de la largeur (128 px). Elle rebondit sur les murs et les rochers, avec un angle de réflexion réel.
  - Saut (Espace) : environ 0,5 s en l'air, hauteur environ 16 px, il garde son élan. En l'air, il passe au-dessus des rochers, des crachats et des ennemis. Double saut : Espace à nouveau en l'air (une fois).
  - Roulade : deux appuis rapides (moins de 0,25 s) sur une même direction. Il fonce à 190 px/s pendant 0,25 s, puis attend 0,55 s avant la suivante. Il n'est pas invincible.
- Rochers : 1 ou 2 par partie, placés au hasard (rayon 12 px). Ils bloquent Gron Gron, les dinos et les crachats.
- Petits dinosaures cracheurs (16 px, 1 PV, 20 px/s), 6 en vagues de 1, 2 et 3, qui sortent de la végétation. Toutes les 2,5 à 3,5 s, s'ils sont à moins de 170 px, ils s'arrêtent, ouvrent la gueule pendant 0,6 s, puis crachent une boule (80 px/s) vers Gron Gron. Le contact ou un crachat tue.
- Pièces : chaque dino tué lâche une pièce à ramasser. Les pièces sont gardées à la mort, mais le stage recommence à zéro.
- Fin : le dernier dino lâche un bâton. Une fois le bâton ramassé, le passage du haut s'ouvre. L'écran de fin affiche les pièces.
- Bouton « Palette » (Game Boy / Couleurs), son, « Revoir l'intro », « Aller au stage 1 ». Les modes de contrôle B et C sont retirés : seul le mode clavier + souris reste.

## 17. Version 5 : corrections du prologue

- Tir à 360° : la pierre part exactement vers la souris (plus de limite à 4 directions). Gron Gron se tourne vers la direction la plus proche.
- Couleurs uniquement : la palette Game Boy et son bouton sont retirés.
- Intro : au début, tout va bien, avec la plus belle vue possible. Il y a des rayons de soleil, des papillons, des oiseaux dans le ciel, des fleurs, du pollen qui scintille, et les enfants sautillent. Quand l'OVNI arrive, l'image s'assombrit.
- Pas de saut pendant la roulade. Ce sera une évolution à débloquer plus tard.
- Rebond payant : une pierre qui touche un dino après au moins un rebond fait apparaître une pièce d'or en plus.
- Durée de vie des pièces : 10 s. Elles clignotent à partir de 7 s, puis plus vite à partir de 9 s.

## 18. Version 6 : stage 2 du prologue, la falaise (vue de côté)

- Enchaînement : en sortant du stage 1 par le passage du haut, on arrive au stage 2. À la mort, on recommence le stage 2, et les pièces sont gardées.
- Vue de côté : une paroi rocheuse avec lianes, le ciel en haut, un gouffre en bas. L'OVNI écrasé fume au loin, en haut à droite.
- Rebords (x début, x fin, hauteur y) : bas [16–170] et [236–368] à y=256 (avec un trou au milieu), [96–288] à y=204, [16–150] et [230–368] à y=152, [120–300] à y=100, haut [16–140] à y=50.
- Gron Gron de profil (24 px), tourné à gauche ou à droite :
  - marche à 72 px/s (Q/D, A/D ou flèches) ;
  - saut avec Z, flèche haut ou Espace (environ 56 px de haut, ce qui suffit pour passer d'un rebord au suivant), et double saut en l'air ;
  - descente d'un rebord avec S ou flèche bas ;
  - roulade au sol avec deux appuis rapides (190 px/s pendant 0,25 s), sans saut pendant la roulade ;
  - gravité de 600 px/s². On traverse les rebords par-dessous et on atterrit dessus en tombant. Une chute dans le gouffre est mortelle.
- Tir : pierre à 360° vers la souris, avec un arrêt de 0,2 s au sol et une pierre toutes les 0,35 s. Portée 128 px. Elle rebondit sur les bords de l'écran et sur les rebords, et un tir après rebond donne une pièce d'or en plus.
- Oiseaux (1 PV) : un nouvel oiseau toutes les 3 à 4,5 s, 3 au maximum en même temps. Ils arrivent par les côtés en volant en vague. Après 1,5 à 3 s, ils piquent droit sur Gron Gron (115 px/s pendant 1,3 s), puis repartent. Leur contact tue. Un oiseau tué lâche une pièce, qui tombe et se pose sur un rebord (ou se perd dans le vide).
- Trous à dino : 2 trous dans la paroi, juste au-dessus des rebords (x=190 sur le rebord y=204, x=210 sur le rebord y=100). Toutes les 10 s, avec un décalage entre les deux trous :
  - 2 s avant, des yeux jaunes clignotent et une zone lumineuse avertit ;
  - puis une tête de dino sort et croque pendant 0,6 s, à cet endroit précis (16 px de chaque côté du trou). Si Gron Gron s'y trouve, il meurt, sinon rien ne se passe.
- Sortie : en haut à gauche (une ouverture marquée « SORTIE »). On peut sortir sans avoir tué tous les oiseaux.
- Choix de Claude, en attendant ceux de Gaël : au stage 1, le dernier dino lâche toujours un bâton, et les dinos ont 1 PV.

## 19. Version 7 : corrections de la falaise et stage secret

- Stage 1 et stage secret : déplacement en 8 directions. Deux touches à la fois donnent une diagonale, à la même vitesse (70 px/s). Le saut garde l'élan en diagonale.
- Stage 2 (falaise) :
  - Les pierres traversent les rebords où l'on marche. Elles ne rebondissent que sur les bords de l'écran.
  - Une pierre qui touche la tête de dino sortie la fait rentrer tout de suite, et le trou repart pour 10 s.
  - Double saut court : il ne donne qu'environ 16 px de plus (72 px au total au lieu de 104), donc on ne peut plus sauter 2 rebords d'un coup.
  - Nouveaux rebords, espacés de 42 px et décalés : bas [16–150] et [250–330] à y=256, [110–230] à y=214, [16–120] et [260–392] à y=172 (celui de droite dépasse au-dessus du vide), [150–270] à y=130, [40–150] à y=88, haut [16–100] à y=46 avec la sortie.
  - Trous à dino : x=170 sur le rebord y=214, x=215 sur le rebord y=130.
  - Tous les oiseaux arrivent par la droite.
  - Le bord droit de la falaise s'ouvre sur le vide. Sauter (ou tomber) à droite de l'écran mène au stage secret.
- Stage secret, le nid de l'oiseau géant (vue du dessus), avec les choix de Claude :
  - Grand nid de branches au centre de la clairière, avec 3 œufs.
  - Oiseau géant (64 × 48 px, 12 PV) : il tourne autour du nid, puis alterne deux attaques.
    - Piqué : il vise 0,9 s (ligne pointillée jaune), puis fonce en ligne droite à 240 px/s.
    - Plumes : il lance 5 plumes en éventail (95 px/s).
    - Son contact et les plumes tuent. Un saut permet de les éviter.
  - Une pierre après rebond donne une pièce bonus. À sa mort, l'oiseau lâche 5 pièces, et la lance apparaît au centre du nid.
  - Ramasser la lance ouvre le passage du haut. En sortant, on arrive sur l'écran « Stage secret réussi ». La lance n'est pas encore utilisable comme arme : elle est seulement récupérée.

## 20. Version 8 : la lance et le vaisseau

- **Falaise** : le rebord de droite s'arrête à x = 340. On atteint le stage secret uniquement en sautant (ou en marchant) dans le vide à droite. Le trou du rebord du bas reste mortel.
- **Lance (javelot)** : clic droit, vers la souris, vitesse 230 px/s, portée moitié de la salle (192 px), 3 dégâts. Elle s'arrête au premier ennemi touché, à un mur ou au bout de sa portée, se plante, et se ramasse en passant dessus (14 px). Tant qu'elle est au sol, Gron Gron n'a que les pierres.
- **Dessins** : la lance a une pointe de pierre taillée en losange avec une ligature ; le bâton est un simple bâton.
- **Enchaînement** : sortie du stage secret → stage « devant le vaisseau ».
- **Stage devant le vaisseau** (vue du dessus, salle 384×288, mur métallique en haut avec porte et 2 hublots) : 2 vagues de 3 petits gris (5 PV) qui sortent par la porte ; la 2e vague arrive quand il ne reste qu'un gris de la 1re. Les gris marchent 2,5 à 4 s, visent 1 s (ligne pointillée qui brille), puis tirent un laser de portée moitié de la salle. Le laser tue (1 vie). On peut l'esquiver en sautant.
- **Avec la lance** (en main ou au sol) : après les 2 vagues, le boss sort et une cinématique sans combat se lance : Gron Gron lance sa lance et coupe le bras de l'alien, l'alien riposte et lui coupe le bras, l'alien est téléporté, le vaisseau s'envole, Gron Gron s'écroule, le bras alien se soude à lui.
- **Sans la lance** : après les 2 vagues, le boss (20 PV, 2 petits gris en renfort, pistolaser chargé 1,5 s, très long) se bat. Une fois vaincu : ancienne cinématique (l'alien coupe le bras de Gron Gron, Gron Gron riposte avec une pierre taillée, téléportation, envol, bras soudé).
- **Fin** : écran READY TO PLAY (Gron Gron avec le bras alien), clic = retour au titre.
- **Boutons de test** : « Vaisseau (sans lance) » et « Vaisseau (avec lance) ».
- v7 conservée dans `v7/index.html`.

## 21. Version 9 : falaise revue et viseurs

- **Falaise** : la paroi occupe toute la largeur (plus de ciel à gauche ni à droite). Le bord droit est un mur : plus de saut dans le vide.
- **Rebords** (x début, x fin, y) : 16-150/256, 250-330/256, 110-230/214, 16-120/172, 260-370/172, 150-270/130, 240-315/88, 16-100/46, 185-260/46. Le rebord 40-150/88 est retiré ; 240-315/88 et 185-260/46 sont ajoutés (capture annotée de Gaël).
- **Sortie** : tout en haut de l'écran (dépasser y = 22), signalée par 3 flèches jaunes.
- **Double saut** : vitesse fixe (vy = -170), sans cumul. Saut simple environ 57 px, double saut au sommet environ 77 px (avant : jusqu'à 135 px).
- **Enchaînement** : falaise → nid de l'oiseau géant (lance) → devant le vaisseau → fin.
- **Viseur** : dessiné par le jeu, avec un contour noir. 4 modèles : croix (par défaut), cercle, lunette, flèche. Bouton « Viseur » sous le jeu ; le choix est mémorisé dans le navigateur.
- v8 conservée dans `v8/index.html`.

## 22. Version 10 : modules, arbre et chapitre 1

À partir de la v10, le jeu est découpé en modules, et chaque module a son propre cahier des charges dans le dossier `cahier/` : `00_LISEZMOI.md` (vue d'ensemble), `moteur.md`, `salles.md`, `prologue.md`, `arbre.md`, `chapitre1.md`. Ce sont eux qui font foi pour la suite.

## 23. Version 12 : cœurs, prologue revu, arbre, progression, chapitres 1 et 2 en carte
Détails dans `cahier/` (moteur.md, prologue.md, arbre.md, chapitre1.md, chapitre1_carte.md). v11.1 gardée dans `v11.1/`.
