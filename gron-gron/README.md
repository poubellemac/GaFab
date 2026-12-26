# Gron Gron – prototype (v14.5)

Jeu « room clear » vu du dessus, en pixel art façon Game Boy.
Gron Gron, homme préhistorique, poursuit les aliens qui ont enlevé sa famille.

- Stage 1 : la forêt. 6 petits lézards (1 PV) en 3 vagues : 1, puis 2, puis 3. Le dernier lâche le bâton.
- Stage 2 : la jungle. 6 lézards (3 PV) en 3 vagues : 1, 2, 3. Le dernier lâche la corde, le bâton devient une lance.
- Stage 3 : devant le vaisseau. 2 vagues de 3 petits gris (5 PV). La 2e sort quand il ne reste qu'un gris de la 1re.
- Stage 4 : boss alien gris (20 PV, pistolaser) avec 2 petits gris, puis la cinématique.

## Jouer

Ouvrir `index.html` dans un navigateur sur PC, ou passer par GitHub Pages.

## Contrôles

v5-v6 (prologue) : ZQSD / WASD / flèches pour bouger, souris pour viser à 360°, clic gauche = pierre vers la souris (arrêt de 0,2 s), Espace = saut (Espace en l'air = double saut), deux appuis rapides sur une direction = roulade. Stage 2 (falaise) : Z / flèche haut / Espace = sauter, S / flèche bas = descendre d'un rebord.

v1 à v3 :

- Mode A (par défaut) : ZQSD / WASD / flèches pour bouger, souris pour viser, clic gauche = pierre, clic droit = bâton/lance.
- Mode B : Gron Gron suit le curseur.
- Mode C : clic gauche pour aller à un point, clic droit = pierre, Espace = bâton/lance.
- Touche M : changer de mode.
- Bouton « Palette » : Game Boy (vert) ou Couleurs.

## Versions

- v7 (16/12/2026) : déplacement en 8 directions (diagonales), falaise plus difficile (double saut court, rebords plus nombreux et décalés), pierres qui traversent les rebords, tête de dino qui rentre si on la touche, oiseaux venant de la droite, stage secret (sauter à droite de la falaise) : le nid de l'oiseau géant, avec la lance à récupérer. Conservée dans `v7/index.html`.
- v8 (16/12/2026) : lance lancée comme un javelot (clic droit), à ramasser là où elle se plante ; stage secret atteint seulement en sautant dans le vide à droite de la falaise ; nouveau stage devant le vaisseau (2 vagues de 3 petits gris à 5 PV qui tirent des lasers, portée moitié de la salle) ; avec la lance : cinématique sans combat contre le boss ; sans la lance : combat contre le boss (20 PV) puis ancienne cinématique ; READY TO PLAY ; lance et bâton redessinés. Conservée dans `v8/index.html`.
- v9 (18/12/2026) : falaise sur toute la largeur, sortie par le haut, rebords revus d'après la capture de Gaël ; double saut à hauteur fixe (corrige les sauts trop hauts) ; enchaînement falaise → nid → vaisseau ; viseur plus visible avec 4 modèles au choix (bouton « Viseur », choix mémorisé). Conservée dans `v9/index.html`.
- v10 (19/12/2026) : jeu découpé en modules (`moteur.js`, `salles.js`, `prologue.js`, `arbre.js`, `chapitre1.js`, reliés par `index.html`) ; falaise : rebords collés aux murs, tête de dino tuée = 1 pièce, passage secret par le trou d'une tête morte, sortie du haut vers le vaisseau ; geste du bras au tir ; porte dessinée sans changer le décor ; résumé de chapitre, arbre d'évolution, chapitre 1. Cahiers des charges par module : `cahier/`.
- v10.1 (19/12/2026) : chapitre 1 refait avec les 3 premiers stages (raptors et aliens verts redessinés, sans nid ni boss), arbre des armes et arbre du personnage séparés, 2 armes portées au choix, lance à 5 dégâts, couteaux, massue, tir à 360° à acheter. v10 gardée dans `v10/`.
- v11 (19/12/2026) : prologue à 2 chemins (falaise → marais → carrière → vaisseau, ou trou secret → nid → vaisseau), crocodiles qui plongent, lien et pierre taillée à ramasser, plus de boss au prologue, cailloux limités (1 à la fois, jusqu'à 4 avec l'arbre), boutons de stage et de frise des âges. v10.1 gardée dans `v10.1/`.
- v12.2 (21/12/2026, nuit) : règle absolue d'apparition (1 s immobile et inoffensif, jamais à moins de 2,5 GG), arbre des compétences refait (titres sur 2 lignes, achat suivant + 1 point grisé, infobulle avec les dégâts, fronde 1-2-3 en éventail, arc 90), un seul os, G3 et grotte plus lisibles, rochers aléatoires à chaque partie, onglet Compagnon du bestiaire branché, frise v10. Référence complète : GRON_GRON_REFERENCE.md. v12.1 gardée dans v12.1/.
- v12.4 (24/12/2026) : grand arbre des compétences dans le jeu (achats), armurerie pour régler chaque arme, prix ×1,5 à chaque nouvelle arme, pièces de bronze, d'argent et d'or, étourdissement réglable par arme, torche pour la grotte D3. v12.3 gardée dans `v12.3/`.
- v12.5 (24/12/2026) : lampe frontale à huile (halo 3,3 GG, vacille), lampe frontale électrique (4,5 GG, stable), lampe sur l'arme (faisceau vers la souris, 9 GG). v12.4 gardée dans `v12.4/`.
- v12.6 (24/12/2026) : sarbacane (poison), arc composite, arc long et arbalète jouables ; carquois de 1 à 5 flèches à ramasser (sol ou ennemi mort), que le compagnon peut ramener. v12.5 gardée dans `v12.5/`.
- v12.7 (24/12/2026) : 20 armes de contact jouables (tranchant, électricité, contondant), largeur du coup réglable, « Prendre en main » dans l'arbre pour choisir l'arme de contact portée, gros marteau à 12 dégâts. v12.6 gardée dans `v12.6/`.
- v14.5 (26/12/2026) : retours de jeu de Gaël. Deux armes portées au choix (`mains`), visibles dans l'arbre ; sol pâli (`outils/sol_uni.py`) ; pots traversables ; lances et flèches ramassées sur toute leur longueur ; murs et rochers résolus ensemble (`resoud`) ; chapitre 5 : délais, ronds écartés, plumes, matières affichées. v14.4 gardée dans `v14.4/`.
- v14.4 (25/12/2026) : chapitre 5, l'âge du fer (`chapitre5.js`, `cahier/chapitre5.md`, `outils/chapitre5.py`) : carte en triskell, forgeron et ses trois matières, corbeaux, rats, sanglier géant, clan rival, légionnaires, druide en trois formes, source secrète. v14.3 gardée dans `v14.3/`, avec ses valeurs dans `bestiaire/donnees-v14.3.js`.
- v14.1 (25/12/2026) : tir à 360° d'office, PV par chapitre (`pv_chapitre_N` dans `bestiaire/donnees.js`), aimant à pièces, arbre plus petit avec informations au survol et achat par double-clic. v14.0 gardée dans `v14.0/`. Les versions gardées lisent `bestiaire/donnees-v14.0.js` : leurs valeurs ne bougent plus.
- v14.3 (25/12/2026) : améliorations plus chères (cailloux 5/10/15, couteaux 30/35/40, fronde 50/60, carquois 60 à 90), un seul caillou à la fois au prologue, « Nouvelle partie » remet tout à zéro, paniers, tas d'os, pots et fleurs à casser (`pots.js`), une protection cachée par chapitre, mourir remet tout le stage à zéro. v14.2 gardée dans `v14.2/`.
- v14.2 (25/12/2026) : nouveaux graphismes dans le style Ninja Adventure, du prologue au chapitre 4 (`graphismes.js`, `images/`, détail dans `cahier/graphismes.md`), bouton « Graphismes » pour revenir aux anciens. Règles inchangées. v14.1 gardée dans `v14.1/`.
- v14.0 (25/12/2026) : petit arbre des compétences dans le jeu (`arbre-jeu.js`, données `arbre-donnees.js` fabriquées par `node arbre-competences/genere-arbre-jeu.js`), qui se compile au fil des achats ; bouton Upgrade et pause ; une seule monnaie (1K, 1M) ; prologue en tir en croix puis tir à 360° pour 1 pièce ; page « Arbre des compétences de développement » (v11). v13.3 gardée dans `v13.3/`.
- v13.3 (24/12/2026) : chapitre 4, l'âge du bronze (`chapitre4.js`, `cahier/chapitre4.md`) : carte en P, bord de mer, 7 nouveaux ennemis, boss du char, bébé lion à trouver. v13.2 gardée dans `v13.2/`.
- v13.2 (24/12/2026) : chapitre 3, le néolithique (`chapitre3.js`, `cahier/chapitre3.md`) : carte en H, passage secret, 5 ennemis, boss de trois guerriers empilés.
- v13.1 (24/12/2026) : 108 ennemis armés (`bestiaire/armes-ennemis.js`, `ennemis.js`) à essayer dans l'arène, pièces d'argent et d'or, frise des âges v11.
- v13.0 (24/12/2026) : toutes les armes de l'arbre jouables (`arsenal.js` : lances, armes à feu, explosifs, bras alien), armures bonus (cœurs bleus), 7 compagnons de combat, 5 sortes d'armes portées.
- v12.8 (24/12/2026) : armes de jet jouables (boomerang, hache de jet, tomahawk, shuriken, disque laser), « Prendre en main » choisit aussi l'arme de loin. v12.7 gardée dans `v12.7/`.
- v12.3.1 (24/12/2026) : bouton « Arbre des compétences » en bas du jeu (rangée Paramétrage). Rien d'autre ne change dans le jeu.
- v12.3 (23/12/2026) : chapitre 2 d'hiver (neige, sapins blancs, montagne ; coins de la carte échangés ; loups en D2 ; rhinocéros seul en D3 ; combat ours + rhinocéros + mammouth en M2, ouvert sur 4 côtés ; boss mammouth blanc qui fait rouler les rochers ; trou vers une grotte secrète à 20 pièces). Chapitre 1 : compagnon caché vraiment invisible en G3. v12.2 gardée dans v12.2/.
- v12.1 (21/12/2026, soir) : bestiaire branché (ennemis et armes réglables), ennemis ralentis quand on les touche, vitesse plafonnée, pièces ×2 au chapitre 1 et ×3 au chapitre 2, rochers en angle contournés, T-rex qui recule et fait rouler le rocher, ventre du T-rex, Frogger varié, os sur les squelettes, nouvelles armes (propulseur, fronde, arc, massue à dents, hache, marteau), arbre plus petit avec infobulles, boutons rangés en 3 groupes. v12 gardée dans `v12/`.
- v12 (21/12/2026) : cœurs, pièces du stage perdues à la mort, bâton puis massue au prologue, grand gris obligatoire sans la lance, nouvel arbre (Gron Gron, compagnon), écran de progression, chapitre 1 en carte 3×3, chapitre 2. v11.1 gardée dans `v11.1/`.
- v11.1 (19/12/2026) : crocodiles plus lents sous l'eau, escalier simple en sortie de salle, chapitre 1 avec escalier entre les stages et stage 3 au volcan. v11 gardée dans `v11/`.
- v6 (16/12/2026) : nouveau stage 2 du prologue, la falaise vue de côté. Rebords à franchir en sautant, oiseaux qui piquent sur Gron Gron, 2 trous d'où sort une tête de dino toutes les 10 s (signal 2 s avant), chute mortelle dans le vide, sortie en haut à gauche sans devoir tout tuer. Conservée dans `v6/index.html`.
- v5 (16/12/2026) : tir à 360° vers la souris, couleurs uniquement, intro embellie (soleil, papillons, oiseaux, fleurs), pas de saut pendant la roulade, pièce d'or bonus si la pierre touche après un rebond, pièces qui clignotent à 7 s et disparaissent à 10 s. Conservée dans `v5/index.html`.
- v4 (16/12/2026) : prologue refait (stage 1 seulement). Intro animée (cueillette, OVNI, enlèvement, lance, crash), salle plus grande (384 × 288), décor de jungle, ombres, OVNI écrasé qui fume au loin. Petits dinos cracheurs, 1 ou 2 rochers, pierre qui rebondit, saut et double saut (Espace), roulade (double appui), arrêt de 0,2 s à chaque tir, pièces. Contrôle clavier + souris uniquement. Conservée dans `v4/index.html`.
- v3 (15/12/2026) : nouveaux graphismes. Gron Gron en homme des cavernes (cheveux en bataille, barbe, peau de bête tachetée), sprites plus grands (24 px), lézards et aliens redessinés, palette Game Boy ou Couleurs. Conservée dans `v3/index.html`.
- v2 (15/12/2026) : vagues d'ennemis, PV revus, boss à 20 PV accompagné de 2 petits gris. Conservée dans `v2/index.html`.
- v1 (15/12/2026) : premier prototype (3 ennemis par stage, boss à 10 PV). Conservée dans `v1/index.html`.
- Cahier des charges complet : [CAHIER_DES_CHARGES.md](CAHIER_DES_CHARGES.md)
- Arbre des armes (v1.2, 24/12/2026) : une ligne par type d'arme, de l'âge de pierre au futur, avec toutes les armes de la frise. Pour le modifier : `arbre-armes/armes.js`. [arbre-armes/](arbre-armes/index.html), en ligne sur https://poubellemac.github.io/GaFab/gron-gron/arbre-armes/
- Arbre des compétences (v10, 24/12/2026) : achats, armurerie (`arbre-competences/fiches.js`), 103 armes, le carquois (4 cases) et 3 lampes en 5 grandes branches en étoile autour du caillou, avec embranchements, objets à trouver et tri « reste / reste pas ». Liens et objets : `arbre-competences/liens.js`. La version où le tri est enregistré : https://claude.ai/artifact/PL4SsHk8C4FGduux5x6BWk (privée, Gaël). Copie publique : https://poubellemac.github.io/GaFab/gron-gron/arbre-competences/
- Fiche chapitre (maquette du formulaire pour décrire un nouveau chapitre, export JSON) : [fiche-chapitre/](fiche-chapitre/index.html), en ligne sur https://poubellemac.github.io/GaFab/gron-gron/fiche-chapitre/
