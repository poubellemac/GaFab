# Module chapitre1.js – chapitres 1 et 2 (v12)

La description complète du chapitre (salles, ennemis, valeurs) est dans **chapitre1_carte.md**, qui fait foi.
L'ancien chapitre 1 (3 stages à la suite, v10.1 à v11.1) est décrit dans old_chapitre1_v11.md et jouable dans `v11.1/`.

## Ce que fait le module
- Carte 3×3 : colonnes G, M, D ; lignes 1 (bas) à 3 (haut) ; salle secrète GG3 (par la gueule du T-rex mort, pendant 10 s). Départ en M1, fin par l'escalier du haut de M3.
- `ROOMS` : nom et sorties de chaque salle (U haut, D bas, L gauche, R droite). Sorties fermées par des troncs tant que la salle n'est pas vidée.
- `C1.rs[salle]` : état gardé pendant le chapitre (vidée, rochers, corps, arbre, peinture, pièces de la traversée). Une salle vidée reste vide.
- Corps : un ennemi plus grand que Gron Gron (mammouth, ours, T-rex) laisse son corps ; en revenant dans la salle, c'est un squelette. Refaire le chapitre remet tout à zéro.
- Mort : la salle recommence avec les pièces et les cœurs qu'on avait en y entrant.
- Rochers : 3 en bas à droite de chaque salle + 1 ou 2 au hasard (D2 : 6). Pas de rochers dans la traversée (M2).
- Réglages des ennemis lus dans le bestiaire avec `BP(id, champ, défaut)` ; vitesse en GG (× 70 px/s).
- Compagnon (bébé tigre, caché dans les hautes herbes de G3, coin en bas à droite derrière les 3 rochers) : suit Gron Gron, rapporte les pièces (1 à la fois, 2 et 3 dans son arbre), ramène la lance plantée si « Ramène la lance » est acheté. Avec le compagnon, le tigre de D2 dort entre les rochers.

## Choix faits par Claude (à valider)
- Tigre : rôde à 0,5 × sa vitesse, bondit à 1,8 × vers l'endroit où il a vu Gron Gron.
- Ours : approche à 0,55 × sa vitesse ; se lève 0,5 s à 1,5 GG, puis frappe en avançant 2 s.
- Mammouth : prend le rocher le plus proche, vise 1,5 s, le lance (2 dégâts) ; le rocher reste où il tombe. Sans rocher, il charge.
- T-rex : va au bord le plus proche, vise 2 s (ligne rouge), charge à 3 × sa vitesse, puis 3 morsures (devant, ±45°). Un rocher l'assomme 2 s.
- Tortue : la tête rentre 0,5 s puis sort de 2 GG ; seule la tête se touche, les pierres rebondissent sur la carapace. Donne +1 cœur (une seule fois par sauvegarde).
- Traversée (M2) : 5 voies, mammouths et rhinocéros (2 dégâts), 15 pièces poussées par les mammouths ; touché = retour en bas.
- Grand arbre (D1) : 3 pièces quand on passe dessous, 4 fois maximum.
- Grotte (D3) : peinture rupestre en haut à gauche = 5 pièces, une fois.

## Chapitre 2
Copie exacte du chapitre 1, sans bébé tigre à trouver : pour jouer avec le compagnon. Ouvert quand le chapitre 1 est fini (écran de progression) ou par le bouton « Chapitre 2 ».

## Prochaine version (notes du 21/12 soir, NE PAS CODER avant le go)
- Rochers : TOUS les ennemis les contournent (ils ne passent plus à travers). La tortue du stage secret GG3 est le cas signalé par Gaël.
- Exception : le mammouth peut prendre un rocher et le lancer (déjà son attaque).
- Exception aussi : le T-rex ne contourne pas, il continue à s'assommer contre les rochers (confirmé par Gaël le 21/12).
- Squelette : la première fois que Gron Gron passe dessus, il ramasse un os (petite animation). L'os sert à fabriquer le couteau en os (arbre des armes, à préciser).
- Stage G3 (herbes hautes) : aujourd'hui l'herbe cache Gron Gron et les ennemis. Elle ne doit cacher que les pieds, ou rien.
- Le compagnon (bébé tigre) ne doit pas être visible : il reste caché derrière les 3 rochers du coin.
- Les 3 rochers du coin (toutes les salles) : aujourd'hui en ligne diagonale. À remplacer par un angle (forme en L, coin d'un carré) ou un arc de cercle serré, qui ferme le coin bas-droit où se cache le compagnon.
- Capture de Gaël (cahier/captures/20261221_G3_herbes_rochers_gael.png) : herbe = cache seulement les pieds (confirmé). Rochers du coin : garder le rocher du bas (280,248) et celui de droite (344,200) ; déplacer celui du milieu (316,226) au coin de l'angle, vers (282,202) : même x que le rocher du bas, même y que le rocher de droite. Le compagnon reste derrière, vers (336,244).
- Rochers en angle (L) : à appliquer aux 9 salles du chapitre 1, pas seulement à G3 (Gaël, 21/12). Sauf M2 : aucun rocher (confirmé par Gaël le 21/12).
- Sorties ouvertes : le trait qui clignote devant une sortie ouverte plaît à Gaël. Le remplacer par une flèche clignotante qui pointe vers la sortie.
- Salle G1 : le mammouth démarre dans le coin en bas à gauche de la salle (Gaël, 21/12).
- Stage secret (Gaël, 21/12) : plus de volcan. On entre par la bouche du T-rex mort, donc dans son ventre : décor rouge, des côtes qui ferment la salle. Le combat de la tortue se fait dedans.
- Salle du Frogger (rhinocéros / mammouths) : une fois sur 3, 2 animaux à la queue leu leu ; une fois sur 3, un animal 20 % plus lent ; zones sûres entre les voies +20 %, voies -20 % ; 1 rhinocéros sur 5 est rouge, plus rapide, et pousse ceux de devant.
- T-rex contre un rocher : il recule à 90° de sa direction (gauche ou droite, pour ne pas se cogner 10 fois au même rocher) ; le rocher roule dans le sens opposé sur 1 à 2 largeurs de rocher. Bug v12 : après plusieurs chocs, il s'assomme de plus en plus loin du rocher (~2 rochers).
- Rejouer : on peut refaire n'importe quel stage ou chapitre (prologue compris) avec les armes, bonus et compagnon déjà gagnés. Les pièces suivent le multiplicateur du chapitre (×1, ×2, ×3). Anachronie = idée de machine à voyager dans le temps, gardée pour plus tard.

## v12.1 (codé le 21/12 soir)
Toutes les notes « Prochaine version » ci-dessus sont codées. Choix de Claude : prix fronde 60, arc 80, massue à dents 40, hache 60, marteau 80, propulseur 50 (réglables dans l'onglet Armes du bestiaire) ; ralenti appliqué en réduisant le déplacement (les minuteries d'attaque continuent) ; bébé tigre totalement caché dans l'herbe de G3 ; le compagnon rapporte la lance et le cœur du stage secret ; T-rex : recul 0,35 s à 90°, puis 2 s assommé, le rocher roule ~1,5 largeur ; Frogger : voies 19 px, bandes sûres 11 px, les animaux trop proches poussent celui de devant.

## Prochaine version (après v12.1, NE PAS CODER avant le go)
- Grotte D3 : les flèches de sortie ne se voient pas dans le noir. Les dessiner au-dessus de l'obscurité (et plus grandes).
- Chauves-souris : deux yeux rouges bien visibles, aussi dans le noir (dessinés au-dessus de l'obscurité).
- Os : une fois l'os gagné, les autres squelettes n'en donnent plus (aujourd'hui chaque squelette en donne un, avec message et animation).
- G3 : les corps des ours (puis squelettes) et les rochers doivent rester visibles au-dessus de l'herbe (aujourd'hui l'herbe les recouvre). Seule exception : le bébé tigre caché.
- Rochers : seuls les 3 rochers du coin en bas à droite sont fixes. Les 1 ou 2 autres sont placés au hasard à chaque nouvelle partie du chapitre (aujourd'hui toujours au même endroit, car le tirage dépend du nom de la salle). Pendant une même partie, ils gardent leur place.

## v12.2 (codé le 21/12, nuit)
- Un seul os par sauvegarde. G3 : l'herbe est posée sous les corps, squelettes et rochers ; seule une touffe cache les pieds des personnages. Rochers : les 3 du coin fixes, les autres tirés au hasard à chaque nouvelle partie du chapitre (`C1.seed`). Grotte D3 : flèches de sortie et yeux rouges des chauves-souris dessinés au-dessus du noir (`exitArrows`).
- Ennemis présents à l'entrée d'une salle : 1 s immobiles et inoffensifs (règle d'apparition).

- [FAIT v12.3] (22/12) G3 : fond vert plein sous l'herbe haute. Il restait 2-3 pixels visibles à l'endroit du compagnon caché (PETSPOT 330,236). Les effacer, ne laisser que de l'herbe : le bébé tigre doit être vraiment invisible.
