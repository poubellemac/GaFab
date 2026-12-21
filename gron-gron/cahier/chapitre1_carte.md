# Chapitre 1 « Âge de pierre » : la carte (conception de Gaël, 21/12, pas encore codé)
Source : le tableau Google Sheets de Gaël « Chapitre1 age de pierre » (dossier Drive Fab / grand projet). Ce chapitre **remplacera** le chapitre 1 actuel, qui enchaîne 3 stages.

## Carte : 3 × 3 salles + 1 salle secrète
Colonnes G (gauche), M (milieu), D (droite). Lignes 1 (bas) à 3 (haut). Départ en **M1**.

| | G | M | D |
|---|---|---|---|
| 3 | Ours ×2 (compagnon caché) | **Boss T-rex** → fin du chapitre | Grotte obscure (chauves-souris) |
| 2 | Insectes géants | **Frogger** (M1 → M3) | Tigre à dents de sabre |
| 1 | Mammouth | **Départ** : vélociraptors | Arbre (pas d'ennemi) |

Salle secrète **GG3** (volcanique) : on y entre par la gueule du T-rex mort, puis retour au boss.

## Règles communes
- Unités : « 1 GG » = taille de Gron Gron ; vitesse « 1 GG » = vitesse de Gron Gron.
- Chaque salle a toujours **3 rochers en bas à droite**, plus 1 ou 2 rochers placés au hasard. Ce sont les rochers du prologue.
- Une salle déjà vidée reste vide quand on y revient.
- Les gros ennemis laissent leur corps au sol, puis un squelette quand on revient dans la salle.
- Cœurs : 1 au départ, 3 au maximum.
- Murs : le même sprite de forêt pour tous les murs du chapitre 1, sauf le haut de D2 (falaise).
- Armes : celles choisies dans l'arbre.
- Objectif de temps : environ 12 minutes. Il faut aussi le temps de chercher la salle secrète et le compagnon.

## Les salles
- **M1, départ** : vélociraptors (comme le chapitre 1 v11.1), en vagues de 2, 3 et 4. La dernière vague sort quand il ne reste qu'un raptor. Taille 0,4 GG, 3 PV, vitesse 0,7, 1 dégât. Sorties vers G1, D1 et M2.
- **G1, mammouth** (plaine, hautes herbes, murs de forêt) : 1 mammouth, 2 GG, 20 PV, vitesse 0,75. Il entre par le chemin de G2. Il va au rocher le plus proche, le prend, vise Gron Gron et le lance 1,5 s plus tard. Il passe ainsi de rocher en rocher. Les rochers restent dans la salle et il peut les reprendre. Dégâts : 2 par rocher, 3 en piétinant. Sorties vers G2 et M1.
- **D1, l'arbre** : pas d'ennemi, herbe haute, un arbre au milieu, murs de forêt. Passer sous l'arbre rapporte 3 pièces, 4 fois au maximum. Sorties vers M1 et D2.
- **G2, insectes géants** (marécage) : vagues de 2, 4 et 4 (10 en tout), la dernière sort quand il n'en reste qu'un. Taille 0,5 GG, 3 PV, vitesse 0,5, 1 dégât. S'il y a plus de 2 insectes à moins de 2 GG de Gron Gron, le dernier arrivé fait demi-tour. Sorties vers G1 et G3.
- **M2, le « Frogger »** (clin d'œil au grand classique) : pas de tir et pas de saut. Gron Gron se déplace en haut, en bas, à gauche et à droite, case par case. Sur 5 voies passent des mammouths et des rhinocéros, qu'il faut traverser. Les mammouths poussent des pièces, 15 au maximum. On entre par M1 et on sort par M3, uniquement vers le haut.
- **D2, tigre à dents de sabre** : au moins 5 rochers (les 3 du coin compris). 1 tigre, 1 GG, 10 PV, vitesse 1,1, 2 dégâts, entre par le haut.
  - Il n'attaque que s'il voit Gron Gron. Si Gron Gron est caché derrière un rocher, il lui tourne le dos et s'éloigne doucement dans la mauvaise direction.
  - Quand il le voit, il marque une pause, se ramasse, puis court vers l'endroit où il l'a vu, et recommence.
  - Si Gron Gron a trouvé le compagnon, le tigre devient immortel et inoffensif : il va se coucher entre les 3 rochers du coin.
  - Sorties vers D1 et D3.
- **G3, ours** (plaine aux hautes herbes : on ne voit pas les pieds de Gron Gron) : 2 ours, 1,5 GG, 10 PV, vitesse 1.
  - Dégâts : 2 par coup de patte (valeur proposée par Claude, validée).
  - Un ours marche vers Gron Gron. À 1,5 GG de lui, il se lève sur ses pattes arrière (0,5 s), puis avance vers l'endroit où était Gron Gron en donnant des coups de patte pendant 2 s, à vitesse 0,5.
  - **Compagnon** : un bébé tigre à dents de sabre, caché dans le coin en bas à droite, au croisement de deux lignes : celle qui part du bas en passant par le rocher le plus bas, et celle qui part du bord droit en passant par le rocher le plus à droite. Gron Gron le ramasse en passant dessus (petite animation de 2 s).
  - Sorties vers G2 et M3.
- **M3, boss T-rex** (hautes herbes) : 2 GG, 30 PV. Il entre par la porte de sortie.
  - Il va près d'un bord, vise Gron Gron (la direction s'affiche), attend 2 s, puis fonce. Il s'arrête là où était Gron Gron et donne 3 coups de dents : devant, à 45° à gauche et à 45° à droite. Il retourne ensuite au bord le plus proche et recommence.
  - S'il heurte un rocher, il s'arrête, ne mord pas, reste étourdi 2 s (des étoiles s'affichent), puis recommence.
  - Dégâts : 5 par morsure, 3 en piétinant.
  - Mort : il tombe, la gueule ouverte. En passant dedans dans les 10 s, on va à la salle secrète.
  - Sorties : en haut, fin du chapitre ; aussi vers G3 et D3.
- **GG3, salle secrète** (volcanique) : une tortue géante, 2 GG, 10 PV, vitesse 0,5, 3 dégâts. Elle arrive par le haut.
  - Elle rentre la tête (0,5 s), puis l'allonge de 2 GG vers Gron Gron, seulement dans un angle de 180° devant elle. Elle attaque quand Gron Gron est à 2 GG, toutes les 3 s.
  - Elle n'est touchable qu'à la tête et au cou.
  - Morte, elle donne **1 cœur de plus** (jamais au-delà de 3). Elle ne se joue **qu'une fois par sauvegarde**.
  - Sortie vers le haut, puis retour au boss.
- **D3, la grotte obscure** (proposée par Claude, validée par Gaël) :
  - noir complet, sauf un cercle de lumière autour de Gron Gron et quelques torches au mur ;
  - essaims de chauves-souris en vagues de 3, 5 puis 5 ; elles font 0,3 GG, ont 1 PV, font 1 dégât et volent en zigzag vers la lumière ;
  - au fond, une peinture rupestre : passer devant rapporte 5 pièces, une seule fois ;
  - sorties vers D2 et M3.
  - En **D2**, le mur du haut devient une **falaise** au lieu de la forêt : on y voit l'entrée de la grotte.

## Minuteur de stage (option, prologue et chapitre 1)
Après 3 à 4 minutes dans un stage, un compte à rebours de 2 minutes démarre. À zéro, Gron Gron meurt de faim ou d'épuisement. On peut activer ou désactiver le minuteur avec un bouton sous le jeu. **Désactivé par défaut** : on doit pouvoir prendre tout son temps.
