# Gron Gron : cahier des charges complet (document de référence)

Version du document : 17 (26/12/2026), état du jeu : **v14.5** (en ligne).
Ce fichier est **la référence unique** pour refaire le jeu, par exemple sous Godot. Il se met à jour au fil de l'eau : on ne le duplique pas. Une ancienne version se renomme en `old_…`.
Copies : Google Doc « Gron Gron — cahier des charges complet (référence) » (Drive, dossier gafab) et dépôt GitHub `poubellemac/GaFab`, fichier `gron-gron/GRON_GRON_REFERENCE.md`.
Le détail technique de la version HTML est dans `gron-gron/cahier/*.md`. Les valeurs chiffrées des ennemis et des armes sont dans `gron-gron/bestiaire/donnees.js`, réglables dans la page développeur du bestiaire.

Légende : **[FAIT]** = codé. **[À FAIRE]** = décidé par Gaël, prévu pour la prochaine mise à jour. **[IDÉE]** = gardé pour plus tard.

---

## 1. Le jeu en bref
- Jeu d'action en pixel art, vue du dessus en fausse 3D (sauf la falaise du prologue, vue de côté). Genre « room clear » : une salle de la taille de l'écran, on la vide, les sorties s'ouvrent.
- Histoire : Gron Gron (GG), homme préhistorique. Des aliens enlèvent sa femme et ses 2 enfants. Il les poursuit à travers les époques. Au prologue, il perd un bras et reçoit un bras alien qui le rend immortel, mais il perd ses capacités et doit les racheter avec des pièces.
- Progression : prologue, puis 10 à 15 chapitres (un par époque ou univers). Chaque chapitre a un passage secret. Un chapitre sur 3 a un compagnon à trouver. Les graphismes s'améliorent au fil des époques.
- Cible : PC (navigateur aujourd'hui). Plus tard : version « en dur » (Godot), Steam en premier.
- Commandes : ZQSD / WASD / flèches pour bouger, souris pour viser, clic gauche et clic droit pour les 2 armes, Espace pour sauter, double appui sur une direction pour la roulade (si achetée).

## 2. Unités et constantes
- Écran interne : 384 × 288 px, zone de jeu x 32 → 352, y 66 → 256 (16 GG de large).
- **1 GG** = taille de Gron Gron = 24 px. **Vitesse 1 GG** = vitesse de marche de Gron Gron = 70 px/s.
- Saut vue du dessus : vitesse verticale 128, gravité 512. Falaise : gravité 600, saut -262 (≈ 57 px), double saut à vitesse fixe -170.
- Roulade : 0,25 s à 190 px/s, recharge 0,55 s, pas de saut pendant la roulade.
- Tir : Gron Gron s'arrête 0,2 s à chaque tir (sauf « tir en marchant »). Geste du bras visible à chaque tir (0,25 s).

## 3. RÈGLES ABSOLUES (valables partout)
1. **Apparition des ennemis** [FAIT] : un ennemi qui apparaît ou réapparaît (vague, trou, plongée…) est **immobile et inoffensif pendant 1 s** (réglable par ennemi : champ « apparition »), ET il n'apparaît **jamais à moins de 2,5 GG** (60 px) de Gron Gron. Pendant ce délai il clignote, et on peut déjà le toucher (validé par Gaël ; le délai pourra être raccourci : réglage « apparition » du bestiaire). Valable aussi pour les ennemis présents à l'entrée d'une salle et pour le crocodile qui sort de l'eau. Exceptions : les boss qui entrent (T-rex, grand gris, oiseau géant) et les têtes de dino de la falaise, déjà annoncées 2 s avant par un signal.
2. **Vitesse** [FAIT] : aucun ennemi ne se déplace plus vite que Gron Gron. Les attaques (charge, piqué) gardent leur vitesse.
3. **Ralenti à l'impact (« stun dégâts »)** [FAIT] : un ennemi touché est ralenti de 50 % pendant 0,3 s (réglable par ennemi). Jamais sur les boss.
4. **Pièces à la mort** [FAIT] : les pièces gagnées dans un stage ne comptent qu'à la fin du stage. Si Gron Gron meurt, il repart avec les pièces et les cœurs qu'il avait en entrant dans le stage.
5. **Cœurs** [FAIT] : 1 cœur au départ, 3 maximum, plus celui du char au chapitre 4 (donc 4). Les cœurs bleus des armures s'ajoutent, pour un chapitre. Touché avec des cœurs restants : clignote, invincible 1,2 s. À 0 : mort, le stage recommence. Tous les cœurs sont rendus à la fin de chaque chapitre.
6. **Dégâts reçus** [FAIT] : prologue, tout ennemi = 1 cœur. À partir du chapitre 1 : ennemi plus petit que GG = 1 cœur, plus grand = 2 cœurs (sauf valeurs spéciales du bestiaire, ex. T-rex 5).
7. **Pièces par chapitre** [FAIT] : valeur du bestiaire × multiplicateur du chapitre (prologue ×1, chapitre 1 ×2, chapitre 2 ×3, chapitre 3 ×4, chapitre 4 ×5, chapitre 5 ×6). PV : un même animal peut être plus solide dans un chapitre suivant (réglage « PV au chapitre N » du bestiaire) [FAIT v14.1, Gaël 25/12, remplace la décision du 21/12].
8. **Pièces au sol** [FAIT] : vivent 10 s, clignotent à partir de 7 s. Une pierre qui touche après un rebond sur un mur donne 1 pièce bonus.
9. **Salles déjà faites** [FAIT] : une salle vidée reste vide quand on y revient (sortie ouverte). Refaire le chapitre remet tout à zéro.
10. **Corps** [FAIT] : un ennemi plus grand que GG laisse son corps au sol ; en revenant dans la salle, c'est un squelette. Exception : l'oiseau du nid (on n'y retourne pas).
11. **Rochers** [FAIT] : tous les ennemis les contournent, sauf le mammouth (il les lance) et le T-rex (il s'y assomme).
12. **Rejouer** [FAIT] : on peut rejouer n'importe quel stage ou chapitre, prologue compris, avec les armes, bonus et compagnon déjà gagnés.
13. **Lance** [FAIT] : lancée sur un ennemi plus grand que GG, elle reste plantée jusqu'à sa mort, puis se ramasse. Pendant ce temps, GG se bat avec son autre arme. Une lance oubliée dans un stage réapparaît au stage suivant.
14. **Armes de près** [FAIT] : au moins +50 % de dégâts par rapport aux armes de loin du même niveau.
15. **Deux armes portées** [FAIT] : une sur le clic gauche, une sur le clic droit, choisies dans l'arbre.

## 4. Écrans et enchaînement
Titre (touches affichées) → histoire animée → prologue → résumé du chapitre → **Suivant** (un clic n'importe où) → écran de progression → Démarrer / Upgrades (arbre) / Rejouer.
- **Résumé de fin de chapitre** [FAIT] : pièces ramassées, monstres tués, morts, passage secret trouvé ou non.
- **Écran de progression** [FAIT] (modèle : *We March as One*) : à gauche la liste des chapitres ; à droite le détail (meilleur temps, record de pièces, secret, compagnon) et les objectifs. Objectif réussi = couronne ; pas encore réussi = grisé.
- **Objectifs, identiques pour tous les chapitres** : temps (prologue 5 min, chapitres 12 min, chapitre 5 : 15 min), pièces (prologue 25, chapitres 1 et 2 : 60, chapitre 3 : 100, chapitre 4 : 160, chapitre 5 : 200), stage secret trouvé, anachronie (finir avec une arme d'une autre époque), compagnon trouvé (s'il y en a un).
- **Meilleurs scores** gardés par chapitre. En HTML : navigateur (localStorage). **Godot : vrai fichier de sauvegarde, puis sauvegarde en ligne (Supabase).**
- **Minuteur de stage** [FAIT, option désactivée par défaut] : après 3 min 30 dans un stage, compte à rebours de 2 min, puis Gron Gron meurt de faim.

## 5. Prologue
### Histoire animée
Clairière paisible, la famille cueille des baies. Un vaisseau enlève la femme et les 2 enfants. Gron Gron lance sa lance : le vaisseau fume et s'écrase au loin. Il part à sa poursuite.

### Règles du prologue
- **De base, dès le début et partout** [FAIT v14.1, Gaël 25/12] : tir à 360° vers la souris, un seul caillou à la fois (pas de 2e tir tant que le caillou n'a pas fini sa course ou touché un ennemi) et un saut. Le reste (roulade, double saut, tir en marchant...) s'achète dans l'arbre de Gron Gron. Le tir en croix et l'achat du 360° de la v14.0 sont supprimés.
- Tout achat est actif tout de suite, même au prologue [v14.0, choix de Claude].
1 seul saut, 1 seul caillou en l'air à la fois, pas de roulade (option de test pour l'activer). Tous les ennemis font perdre 1 cœur.

### Les stages
1. **Clairière** (vue du dessus) : petits dinos cracheurs (1 PV), vagues de 1, 2, 3. Ils marchent vers GG, s'arrêtent 0,6 s bouche ouverte et crachent. Le dernier lâche le **bâton** (clic droit, coup en arc, 1 dégât), qui ouvre l'escalier du haut.
2. **Falaise** (vue de côté) : paroi sur toute la largeur, rebords collés aux murs, chute = mort. S / bas : descendre d'un rebord. Les pierres traversent les rebords. Oiseaux (1 PV) venant de la droite, qui piquent. 2 trous à dino : toutes les 10 s, signal 2 s avant, une tête sort et croque 0,6 s. Tête tuée = 1 pièce.
   - **Passage secret** (sans aucun signe visuel) : tuer la **tête du bas** puis passer sur son trou avant qu'une nouvelle tête sorte → **nid**. La tête du haut n'ouvre rien.
   - **Chemin normal** : sortie tout en haut → stage 3.
3. **Marais** : crocodiles (3 PV), vagues 1, 2, 3. Toutes les 2 à 3,5 s, l'un plonge 2,5 s : invisible, intouchable, nage à 1,1 × sa vitesse de marche, des bulles montrent où il passe. Il ne mord qu'hors de l'eau. Le dernier lâche le **lien**.
4. **Carrière** : dinos cracheurs (3 PV), vagues 2, 3, 4. Le dernier lâche la **pierre taillée** : petite animation bâton + lien + pierre = **massue** (« La massue est là ! »), 3 dégâts au clic droit.
5. **Nid** (secret) : oiseau géant (12 PV) qui tourne, pique, lâche des plumes. Au centre, la **lance**. Sortie → vaisseau.
6. **Devant le vaisseau** : 2 vagues de 3 petits gris (5 PV) qui visent 1 s puis tirent un laser (on l'esquive en sautant).
   - Avec la massue (chemin normal) : ensuite combat obligatoire du **grand gris** (20 PV), puis cinématique.
   - Avec la lance (raccourci) : cinématique sans combat.
### Cinématique finale
Gron Gron coupe le bras du boss (lance, ou pierre taillée), l'alien coupe celui de Gron Gron et se téléporte, le vaisseau s'envole, Gron Gron s'écroule, le bras alien se soude à lui. READY TO PLAY.
- La lance trouvée ou la massue fabriquée sont **acquises gratuitement** dans l'arbre. [FAIT : la confusion venait du nom affiché sur la branche, qui montrait l'arme déjà possédée au lieu de l'achat suivant (« Propulseur », « Massue à dents »).]

## 6. Chapitre 1 « Âge de pierre » (carte 3 × 3)
Conception de Gaël (Google Sheets « Chapitre1 âge de pierre »). Colonnes G / M / D, lignes 1 (bas) à 3 (haut). Départ M1. Objectif ≈ 12 min.

| | G | M | D |
|---|---|---|---|
| 3 | Ours ×2 (compagnon caché) | Boss T-rex → fin | Grotte obscure |
| 2 | Insectes géants | Traversée « Frogger » | Tigre à dents de sabre |
| 1 | Mammouth | Départ : raptors | Grand arbre (pas d'ennemi) |

Salle secrète : **ventre du T-rex** (on entre par sa gueule ouverte, dans les 10 s après sa mort).

### Règles communes
- Sorties fermées (troncs) tant que la salle n'est pas vidée ; ouvertes = **flèche clignotante** vers la sortie.
- Rochers : **3 rochers fixes en L** dans le coin bas-droit de chaque salle (sauf M2, aucun rocher), plus 1 ou 2 au hasard. Les rochers non fixes changent de place à chaque nouvelle partie du chapitre et gardent leur place pendant la partie. [FAIT]
- Murs : forêt partout, sauf le haut de D2 (falaise avec l'entrée de la grotte).
- **Os** : en passant sur un squelette, Gron Gron ramasse un os (petite animation), qui débloque le propulseur. Un seul os par sauvegarde : les squelettes suivants n'en donnent plus. [FAIT]

### Les salles
- **M1, départ** : vélociraptors (0,4 GG, 3 PV), vagues 2, 3, 4 (la dernière quand il en reste 1). Sorties G1, D1, M2.
- **G1, mammouth** : part du coin bas-gauche. Va au rocher le plus proche, le prend, vise 1,5 s, le lance (2 dégâts). Les rochers restent et il peut les reprendre. Sans rocher, il charge (3 en piétinant).
- **D1, grand arbre** : pas d'ennemi. Passer dessous = 3 pièces, 4 fois maximum.
- **G2, insectes géants** (marécage) : vagues 2, 4, 4. S'il y a plus de 2 insectes à moins de 2 GG de GG, le dernier arrivé fait demi-tour.
- **M2, traversée « Frogger »** (clin d'œil) : pas de tir, pas de saut, déplacement case par case. 5 voies de mammouths et rhinocéros. 1 fois sur 3, 2 animaux à la queue leu leu ; 1 fois sur 3, un animal 20 % plus lent ; 1 rhinocéros sur 5 est rouge, plus rapide, et pousse ceux de devant. Les mammouths poussent des pièces (15 max). Touché = retour en bas. Sortie uniquement vers M3.
- **D2, tigre à dents de sabre** : au moins 5 rochers. Il n'attaque que s'il voit GG ; caché derrière un rocher, GG le voit s'éloigner. Quand il le voit : pause, se ramasse, bondit vers l'endroit vu. **Avec le compagnon, il dort entre les rochers du coin.**
- **G3, ours ×2** (hautes herbes : elles ne cachent que les pieds) : l'ours approche, se lève 0,5 s à 1,5 GG, puis avance 2 s en donnant des coups de patte (2 dégâts). **Compagnon caché** derrière les 3 rochers du coin. Corps, squelettes et rochers restent visibles au-dessus de l'herbe. [FAIT]
- **D3, grotte obscure** : noir sauf un cercle de lumière autour de GG et des torches. Sans la torche (achat, 40), le cercle de GG est tout petit ; avec elle, rayon 2,7 GG (réglable). [FAIT v12.4] Ensuite : lampe frontale à huile (60, rayon 3,3 GG, vacille), électrique (90, 4,5 GG, stable), lampe sur l'arme (135, faisceau de 9 GG vers la souris). [FAIT v12.5] Chauves-souris (0,3 GG, 1 PV, 50 % de la vitesse de GG) en vagues 3, 5, 5, en zigzag vers la lumière. Peinture rupestre = 5 pièces, une fois. Flèches de sortie et yeux rouges des chauves-souris dessinés au-dessus du noir. [FAIT]
- **M3, boss T-rex** (30 PV, 5 dégâts par morsure, 3 en piétinant) : va au bord, vise 2 s (direction affichée), fonce là où était GG, 3 morsures (devant, ±45°), recommence. Contre un rocher : recule à 90° de sa direction, le rocher roule de 1 à 2 largeurs dans l'autre sens, puis il est assommé 2 s (étoiles). Mort : il tombe gueule ouverte (10 s pour entrer). Sortie du haut = fin du chapitre.
- **Ventre du T-rex (secret)** : décor rouge, côtes en guise de murs. Tortue géante (10 PV, 3 dégâts) : rentre la tête 0,5 s puis l'allonge de 2 GG vers GG, dans un angle de 180° devant elle, toutes les 3 s. Seuls la tête et le cou se touchent. Morte : **+1 cœur** (3 max), une seule fois par sauvegarde.
- **Compagnon trouvé** : message en fin de chapitre, « va voir l'arbre de Gron Gron ».

## 7. Chapitre 2 (hiver) [FAIT v12.3]
Même forme que le chapitre 1 (carte 3 × 3), dans la neige : loups, ours, rhinocéros, combat à trois au milieu, boss mammouth blanc et grotte secrète. Pièces ×3. Pas de compagnon à trouver. Les chapitres 1 à 3 se rejouent avec le bébé tigre. Détail dans l'annexe « chapitre 2 : hiver ».

## 7 bis. Chapitre 3 (néolithique) [FAIT v13.2]
Carte en H de 7 salles, départ en bas à droite, boss en haut à gauche, passage secret entre D3 et G1. Chiens errants, sangliers, aurochs, tribu pillarde, vipères, loups et ours. Boss : guerrier, lanceur et sorcier empilés. Pièces ×4. Détail dans l'annexe « chapitre 3 ».

## 7 ter. Chapitre 4 (âge du bronze) [FAIT v13.3]
Carte en P de 7 salles, une par animal de l'époque : loups, scorpions, cobras, crocodiles du Nil, hippopotames, lions (puis les Peuples de la mer en bateau). Bord de mer en D3 et D2, grotte secrète à marée basse. Boss : un cheval qui tire un char avec un archer ; battre l'archer d'abord donne un cœur définitif. Bébé lion à trouver. Pièces ×5. Détail dans l'annexe « chapitre 4 ».

## 7 quater. Chapitre 5 (âge du fer) [FAIT v14.4]
Carte en triskell : un village calme au centre et trois branches de deux salles, à faire dans l'ordre qu'on veut. Le forgeron a besoin du charbon, du minerai et du soufflet, un au bout de chaque branche ; il ouvre alors la grille du boss. Corbeaux voleurs de pièces, sanglier géant, clan rival, mine noire avec rats et pierres qui tombent, légionnaires et baliste. Boss : un druide qui change deux fois de forme. Source secrète dans le vieux chêne. Le bébé lion reste le compagnon. Pièces ×6. Détail dans l'annexe « chapitre 5 ».

## 8. Compagnon
- **Bébé lion** [FAIT v13.3] : trouvé au chapitre 4, il remplace le bébé tigre à partir de là et garde tous les achats. Son rugissement fige les ennemis à moins de 4 GG pendant 1 s, toutes les 10 s.
- Chapitre 1 : bébé tigre à dents de sabre. Il suit Gron Gron partout, à la vitesse de GG. Immortel pour l'instant.
- Réglages dans l'onglet Compagnon du bestiaire : vitesse (1), vitesse après achat (1,3), pièces rapportées (1 au départ, 3 max), prix des achats (100), dernier chapitre valide (3). [FAIT]
- Quand GG tue un ennemi, il va chercher la pièce et la ramène ; dès qu'il l'a prise, elle ne disparaît plus.
- Son arbre (rond à côté de GG dans l'arbre du personnage, visible une fois trouvé) : ramène 2 pièces (100), 3 pièces (100), plus rapide (100), **ramène les objets** (100 : lance plantée, cœur du secret, objets au sol).
- [FAIT v13.3 : tigre jusqu'au chapitre 3, lion ensuite ; idée d'origine du 21/12] Durée de vie : un compagnon ne vaut que pour quelques chapitres, puis on en trouve un nouveau. À tester : faut-il garder cette règle ? Nom à lui donner. Évolue avec les époques (tigre/loup → chien → drone).

- **Compagnons de combat** [FAIT v13.0] : une branche de plus dans son arbre. Le compagnon change de forme et attaque, sans perdre ses autres talents : chien de guerre (150), faucon (225), pigeon voyageur (340, porte 2 fois plus), avion télécommandé (505, petites bombes), drone armé (760, tire), drone kamikaze (1 140, explose puis revient), nanorobots (1 710, tirent et rendent 1 cœur par salle vidée). Prix et dégâts proposés par Claude.

## 9. Arbre d'évolution
Règles d'affichage :
- Écran principal = **petit arbre progressif** des armes, GG au milieu [FAIT v14.0]. Règles de Gaël (25/12) :
  - Sur chaque branche : ce qu'on a, et seulement la prochaine compétence à acheter. Le reste est caché. À une division, toutes les suites se voient.
  - Au départ : bras alien, torche, bâton, 2e caillou, lance. La lance acquise fait apparaître le propulseur (il demande un os).
  - **Compilation** : à chaque changement de style d'arme, les anciennes armes entrent dans une seule case. Clic sur la case : elle se redéveloppe ; « X fermer » ou clic à côté : elle se referme.
  - Points de compilation validés par Gaël : cailloux, couteaux, fronde (une case par famille), puis sarbacane (tout ce qui précède), arbalète (sarbacane et arcs, à la 1re arme à poudre), cocktail Molotov (armes à rafale), armes à plasma et laser (armes à poudre de leur ligne), disque laser (armes de jet), carquois (une case) ; arbalète lourde (lances), arquebuse à croc, railgun ; massue (bâton), épée de bronze (poignards), taser (épées), lame laser (électricité et ondes), fouet, marteau à énergie, tronçonneuse ; fusée chinoise, missile (fusées), bombe atomique (missiles), grenade à plasma ; lampes (une case). Bras alien : pas de compilation.
  - Une arme sautée (ex. bolas) reste visible, accrochée à la case compilée. Tout acheté : 29 cases au lieu de 110.
  - Couleurs [FAIT v14.1, Gaël 25/12] : vert = acquis, doré = achetable maintenant, gris = pas assez de pièces ou pas encore possible. Cases deux fois plus petites, GG garde sa taille.
  - Cases carrées, icônes et traits comme le grand arbre. Clic sur une case : prix en bas, puis bouton ACHETER, pour une arme pas encore acquise.
  - **Armes portées** [FAIT v14.5, Gaël 26/12] : toujours affichées en bas de l'arbre (GAUCHE et DROIT), avec une étiquette G ou D sur leur case. Clic gauche ou clic droit sur une arme acquise = elle passe sur ce clic. Si elle était sur l'autre, les deux s'échangent. L'écran « Mes armes » n'existe plus. Bouton GRON GRON (ou clic sur lui) : arbre du personnage.
- **Upgrade** [FAIT v14.0] : bouton sous le jeu, ouvre le petit arbre à tout moment. Le stage est en pause et reprend au même endroit. Une dépense est gardée même si GG meurt ensuite dans le stage.
- Arbre du personnage et du compagnon (ronds) :
- Chaque branche montre le rond en cours (achat suivant, prix sous le rond) et **un seul point grisé** pour la suite. À l'achat, le rond est absorbé et le point grisé devient le rond en cours. Branche qui se divise = 2 points. Le niveau de la branche (ex. 7/11) est affiché en petit. Survol du point grisé : ce qui vient ensuite. Zone de l'arbre resserrée. [FAIT]
- **Survol** [FAIT v14.1, Gaël 25/12] : passer la souris sur une compétence montre son nom, son prix (et ce qu'il manque), ses dégâts, sa portée et son effet. Une case compilée montre aussi ce qu'elle contient. Vaut pour les arbres des armes, de Gron Gron et du compagnon.
- **Achat** [FAIT v14.1, Gaël 25/12] : un double-clic achète, un clic simple choisit et montre le bouton ACHETER. Jamais deux achats pour un double-clic.
- Titres sur deux lignes : « ARBRE DES COMPÉTENCES », puis « ARMES », « GRON GRON » ou « COMPAGNON ». Présentation plus soignée (alignements, espacements, cadre des armes portées). [FAIT]
- Bouton par arme pour la mettre sur le clic gauche ou droit.
- Prix réglables dans l'armurerie (bouton de l'arbre des compétences).

### Arbre des armes [FAIT v12.4]
- **Arbre des compétences de développement** (`arbre-competences/`, 110 cases, toutes jouables) : page de paramétrage, ouverte par le bouton du même nom sous le jeu [nom et rôle décidés par Gaël le 25/12, v14.0]. On y règle chaque arme (armurerie) et on peut aussi y acheter. « Retour au jeu » ou le bouton précédent du navigateur ramène au jeu, qui était en pause.
- **Armurerie** : bouton dans l'arbre (liste de toutes les armes), ou clic sur une arme. On y change prix, dégâts, portée, vitesse, cadence, nombre, étourdissement (oui/non, force, durée, rayon), explosion, lumière. Le jeu en tient compte tout de suite.
- **Prix (règle de Gaël)** : améliorer la même arme coûte presque le prix de l'arme, et toujours moins que l'arme suivante [décidé le 25/12, v14.3] : cailloux 2, 3, 4 = 5, 10, 15 ; couteaux 2, 3, 4 = 30, 35, 40 ; fronde 2, 3 = 50, 60 ; carquois 2 à 5 = 60, 70, 80, 90. Il faut acheter toutes les améliorations d'une arme pour voir la suivante. Première nouvelle arme d'une branche = 40, puis ×1,5 à chaque nouvelle arme (arrondi à 5 au-dessus de 100). Bras alien : 3 améliorations très chères (100, 150 et 225 or, prix proposés).
- Jouables aujourd'hui : cailloux 1-4, couteaux 1-4 (40), fronde 1-3 (60), sarbacane (90), arc (135), arc composite (205), arc long (305), arbalète (455) ; boomerang (135), hache de jet (205), tomahawk (305), shuriken (455), disque laser (685) ; massue (40), massue à dents (60), hache polie (90), gros marteau (135) et les 20 autres armes de contact (valeurs en section 10) ; lance (40), propulseur (60, il faut l'os) ; torche (40), lampes (60, 90, 135). Lance trouvée au nid et massue fabriquée au prologue = gratuites.
- **Toutes les armes de l'arbre sont jouables** [FAIT v13.0] : 54 de plus (lances, armes à feu, explosifs, bras alien), valeurs en section 10. Valeurs proposées par Claude, à confirmer par Gaël.
- **5 sortes d'armes portées** [FAIT v13.0] : de loin, lance, de contact, explosif, bras alien. On en porte 2 à la fois, une par clic, **au choix parmi toutes les armes acquises** [Gaël 26/12, v14.5] : deux armes de loin, deux lances différentes, etc. Une arme achetée prend la place de celle de la même sorte.
- **Lances** [FAIT v13.0] : les 6 premières (sagaie à hallebarde) se lancent et se ramassent. À partir de l'arbalète lourde, on tire sans ramasser.
- **Explosifs** [FAIT v13.0] : ils rechargent à part, l'autre arme reste utilisable. Ils ne blessent pas Gron Gron. C4 : 1er clic pour poser, 2e clic pour faire sauter. Missile guidé : suit l'ennemi. Bombe atomique et frappe orbitale : touchent très large, boss compris.
- **Bras alien** [FAIT v13.0] : le bras soudé est donné à la fin du prologue (4 dégâts, un tir toutes les 3 s), puis 3 améliorations très chères.
- **Armes de contact** [FAIT v12.7] : Chaque arme a une largeur de coup (180° = tout ce qui est devant, 360° = tout autour). Exception à la règle 14 : le fouet, moins fort car il touche de loin.
- **Armes de jet** [FAIT v12.8] : elles ne se ramassent pas. Le boomerang traverse les ennemis et revient dans la main, il touche donc à l'aller et au retour. La hache de jet repousse l'ennemi. Le tomahawk traverse tous les ennemis. Le shuriken part par 3 en éventail (6 en l'air au plus). Le disque laser rebondit 4 fois et traverse les ennemis.
- **Arme de loin portée** [FAIT v12.8] : sans choix du joueur, c'est la meilleure du tronc cailloux → arbalète. Au prologue rejoué, les armes de jet ne servent pas : Gron Gron garde son arme du tronc.
- **Sarbacane** : 4 dégâts, puis poison (1 dégât par seconde pendant 3 s ; ne se cumule pas). [FAIT v12.6]
- **Carquois** [FAIT v12.6] : 1 flèche donnée avec l'arc, puis 2, 3, 4 et 5 flèches (60, 70, 80, 90). Il sert à tous les arcs et à l'arbalète. Une flèche reste dans l'ennemi touché jusqu'à sa mort, puis tombe près du corps ; ratée, elle se plante au sol. On la reprend en passant à côté. Le compagnon les ramène s'il a « Ramène les objets », autant que de pièces à la fois. Changer de salle remplit le carquois. Carquois vide : Gron Gron tire avec son arme de jet d'avant. En haut à gauche, une petite flèche par place, grise si elle est dehors.
- Dégâts : arc 8, arc composite 10, arc long 13, arbalète 20 (1 s pour recharger). Comme la lance, ces armes sont plus fortes car il faut ramasser le projectile.
- Au prologue rejoué, les flèches reviennent toutes seules et la sarbacane n'empoisonne pas.

### Protections et décors à casser [FAIT v14.3]
- **Une protection par chapitre** [décidé par Gaël le 25/12], cachée dans un pot, un panier ou un tas d'os tiré au hasard à chaque partie. En cassant tout, on est sûr de la trouver.
- Noms adaptés à l'époque : chapitre 1 peau de bête, chapitre 2 fourrure épaisse, chapitre 3 tunique de cuir, chapitre 4 cuirasse de bronze, âge du fer cotte de mailles, puis armure de plaques, gilet pare-balles, exosquelette.
- Elle ajoute 1 ou 2 **cœurs bleus temporaires** (1, 1, 2, 2 du chapitre 1 au chapitre 4, puis 2, choix de Claude), qui partent en premier. Ils sont perdus à la mort et en fin de chapitre.
- Les autres pots sont vides, sauf 1 ou 2 pièces en tout par chapitre.
- Paniers et tas d'os aux chapitres 1 et 2, pots en terre à partir du néolithique. Ils se cassent avec toute arme, de près ou de loin. Gron Gron **passe à travers sans les casser** [Gaël 26/12, v14.5].
- **Ce qui bloque** [Gaël 26/12, v14.5] : rochers, arbres, murs, maisons, eau de la mer et du Nil. Tout le reste se traverse. Au dessin : contour noir net = ça bloque ou ça se casse ; pâle et plat = on passe.
- **Ramassage** [Gaël 26/12, v14.5] : lances et flèches au sol se ramassent sur toute leur longueur, dès qu'on passe à côté (15 px).
- **Murs** [v14.5] : Gron Gron glisse le long des murs et contourne les rochers, il ne reste jamais coincé. Sans l'achat des diagonales, si la dernière touche pousse vers un mur, l'autre touche tenue prend le relais.
- **Fleurs** : elles se cassent aussi, du prologue au chapitre 5, sans rien donner et sans arrêter les tirs. Les crânes du décor aussi (choix de Claude). Le chapitre 2 n'a pas de fleurs, c'est l'hiver. Avec les anciens graphismes, les fleurs ne se cassent pas.
- **Rochers** : indestructibles. Seuls certains ennemis les bougent (et Gron Gron pour le rocher du passage secret du chapitre 3).

### Mort et stage remis à zéro [décidé par Gaël le 25/12, FAIT v14.3]
Mourir remet tout le stage à son état de départ : ennemis, cadavres, épave du char, rochers, pots, fleurs, protection, pièces. Les cadavres restent seulement quand le stage est gagné. Les achats, le compagnon et les cœurs définitifs sont gardés.

### Nouvelle partie [FAIT v14.3]
Elle efface tout : pièces, achats, armes portées, compagnon, cœurs, protection, records et bestiaire découvert. Les réglages de l'armurerie sont gardés.

### Monnaie [FAIT v14.0]
Une seule sorte de pièce, seul le nombre compte (Gaël, 25/12). Affichage : 950, puis 1K à partir de 1000, 22,5K, puis M pour les millions (arrondi en dessous). L'argent et l'or sont supprimés ; valeurs gardées (1 or = 100 pièces : bombe atomique 10K, frappe orbitale 15K).
Explication dans l'univers (Gaël) : une pièce représente la peau de l'animal, ou ce qu'on peut en vendre.
Un ennemi avancé lâche 8 pièces au plus, qui se partagent sa valeur. Pièces par niveau d'ennemi armé : 1, 2, 5, 10, 20, 50, 100, 200 ; machine × 3, boss × 5 (proposition de Claude). Le compagnon les rapporte à leur vraie valeur.

### Arbre du personnage
| Branche | Achats |
|---|---|
| Tir | Tir en marchant 100 (le tir à 360° est donné dès le début) |
| Vitesse | Diagonales 10 ; puis +1 % de vitesse par achat, 100 chacun (voulu faible : l'arbre dure tout le jeu) |
| Saut | Double saut 100 |
| Roulade | Roulade 50 → tir en roulade 100 → immortel en roulade 1 000 → double roulade 100 |
| Cœurs | +1 cœur : 1 000 (3 cœurs max, plus celui du char au chapitre 4) |
| Aimant [FAIT v14.1, Gaël] | Attire les pièces dans une zone autour de GG : 5 % de la largeur de l'écran par niveau, 5 niveaux (25 %). Prix 20, 30, 45, 70, 105 (validés par Gaël) |
| Compagnon | voir section 8 |

- Frise des âges [FAIT, frise v11] : l'arbre actuel (110 cases, 5 branches) et la liste des 108 armes des ennemis. L'ancienne frise est gardée dans frise-des-ages/v10/.

## 10. Armes : valeurs actuelles (bestiaire)
Portée en GG (24 px), vitesse du projectile en GG (70 px/s), cadence = secondes entre 2 coups.

| Arme | Dégâts | Portée | Lancée | Vitesse | Nombre (départ/max) | Cadence | Prix | + par achat |
|---|---|---|---|---|---|---|---|---|
| Bâton | 1 | 1,5 | non | – | 1/1 | 0,36 | 0 | 0 |
| Cailloux | 1 | 5,3 | oui | 2,3 | 1/4 | 0,35 | – | 5 |
| Couteaux | 3 | 7,2 | oui | 2,3 | 1/4 | 0,35 | 40 | 5 |
| Fronde | 4 | 8,5 | oui | 3 | 1/4 | 0,4 | 60 | 5 |
| Sarbacane (+ poison 1/s, 3 s) | 4 | 9 | oui | 4 | 1/4 | 0,4 | 90 | 0 |
| Arc (carquois 1 à 5) | 8 | 10 | oui | 4 | 1/1 | 0,45 | 135 | 0 |
| Arc composite (carquois) | 10 | 11,5 | oui | 4,5 | 1/1 | 0,4 | 205 | 0 |
| Arc long (carquois) | 13 | 15 | oui | 5 | 1/1 | 0,6 | 305 | 0 |
| Arbalète (carquois) | 20 | 16 | oui | 6 | 1/1 | 1 | 455 | 0 |
| Boomerang (aller et retour) | 8 | 7 | oui | 3,4 | 1/1 | 0,4 | 135 | 0 |
| Hache de jet | 10 | 6,5 | oui | 3,6 | 2/2 | 0,5 | 205 | 0 |
| Tomahawk | 13 | 9 | oui | 4,2 | 2/2 | 0,5 | 305 | 0 |
| Shuriken (3 d'un coup) | 7 | 10 | oui | 5 | 6/6 | 0,4 | 455 | 0 |
| Disque laser (4 rebonds) | 20 | 30 au total | oui | 5,5 | 2/2 | 0,5 | 685 | 0 |
| Massue | 3 | 1,5 | non | – | 1/1 | 0,4 | 40 | 0 |
| Massue à dents | 5 | 1,5 | non | – | 1/1 | 0,4 | 60 | 0 |
| Hache en pierre polie | 6 | 1,6 | non | – | 1/1 | 0,3 | 90 | 0 |
| Gros marteau | 12 | 1,7 | non | – | 1/1 | 0,45 | 135 | 0 |
| Poignard en os | 5 | 1,3 | non | – | 1/1 | 0,22 | 60 | 0 |
| Poignard de bronze | 6 | 1,3 | non | – | 1/1 | 0,2 | 90 | 0 |
| Épée de bronze | 12 | 1,8 | non | – | 1/1 | 0,35 | 135 | 0 |
| Katana | 15 | 1,9 | non | – | 1/1 | 0,28 | 205 | 0 |
| Épée viking | 20 | 1,9 | non | – | 1/1 | 0,4 | 305 | 0 |
| Épée de chevalier (200°) | 30 | 2,2 | non | – | 1/1 | 0,5 | 455 | 0 |
| Taser (60°, étourdit 2 s) | 32 | 1,5 | non | – | 1/1 | 0,6 | 685 | 0 |
| Cyberattaque (360°, étourdit 3 s) | 35 | 5 | non | – | 1/1 | 1,2 | 1025 | 0 |
| Canon à micro-ondes (30°) | 42 | 7 | non | – | 1/1 | 0,8 | 1540 | 0 |
| Arme sonique (90°, étourdit 2 s, repousse) | 50 | 6 | non | – | 1/1 | 0,9 | 2305 | 0 |
| Lame laser (200°) | 75 | 2,4 | non | – | 1/1 | 0,3 | 3460 | 0 |
| Gourdin en os de dino | 7 | 1,7 | non | – | 1/1 | 0,4 | 90 | 0 |
| Masse d'armes | 12 | 1,6 | non | – | 1/1 | 0,42 | 135 | 0 |
| Fléau d'armes (360°) | 15 | 2,2 | non | – | 1/1 | 0,55 | 205 | 0 |
| Fouet (50°) | 13 | 3,5 | non | – | 1/1 | 0,45 | 305 | 0 |
| Fouet électrique (50°, étourdit 1 s) | 22 | 4 | non | – | 1/1 | 0,45 | 455 | 0 |
| Hache de guerre | 13 | 1,8 | non | – | 1/1 | 0,4 | 135 | 0 |
| Tronçonneuse (90°, en continu) | 4 | 1,5 | non | – | 1/1 | 0,12 | 205 | 0 |
| Marteau de guerre (étourdit 1 s, rayon 2) | 17 | 1,8 | non | – | 1/1 | 0,6 | 205 | 0 |
| Marteau à énergie (étourdit 1,5 s, rayon 3) | 26 | 2 | non | – | 1/1 | 0,65 | 305 | 0 |
| Lance | 6 | 8 | oui | 3,3 | 1/1 | 0,5 | 40 | 0 |
| Propulseur (lance) | 12 | 16 | oui | 4,5 | 1/1 | 0,5 | 60 | 0 |
| Arquebuse | 20 | 13,6 | oui | 9 | 1/1 | 1,1 | 685 | 0 |
| Mousquet | 21 | 14,3 | oui | 10 | 1/1 | 0,9 | 1025 | 0 |
| Fusil à culasse | 23 | 15 | oui | 12 | 1/1 | 0,7 | 1540 | 0 |
| Fusil à répétition | 28 | 15,7 | oui | 13 | 1/1 | 0,45 | 2305 | 0 |
| Fusil d’assaut | 14 | 16 | oui | 13 | 1/1 | 0,13 | 3460 | 0 |
| Fusil à plasma | 50 | 16 | oui | 11 | 1/1 | 0,4 | 5190 | 0 |
| Lance de bronze | 17 | 10,8 | oui | 4 | 1/1 | 0,5 | 135 | 0 |
| Javelot de fer | 20 | 12,5 | oui | 4,8 | 1/1 | 0,45 | 205 | 0 |
| Arbalète lourde | 39 | 15 | oui | 8 | 1/1 | 1,4 | 1025 | 0 |
| Arquebuse à croc | 46 | 15 | oui | 11 | 1/1 | 1,4 | 1540 | 0 |
| Fusil long rayé | 54 | 16 | oui | 14 | 1/1 | 1,3 | 2305 | 0 |
| Fusil à lunette | 64 | 24 | oui | 18 | 1/1 | 1,2 | 3460 | 0 |
| Railgun | 76 | 30 | oui | 34 | 1/1 | 1,2 | 5190 | 0 |
| Arbalète de poing | 12 | 10 | oui | 7 | 1/1 | 0,5 | 685 | 0 |
| Pistolet à silex | 18 | 9 | oui | 9 | 1/1 | 0,65 | 1025 | 0 |
| Revolver | 20 | 11 | oui | 11 | 1/1 | 0,4 | 1540 | 0 |
| Pistolet auto | 17 | 12 | oui | 12 | 1/1 | 0,22 | 2305 | 0 |
| Pistolaser | 30 | 14 | oui | 14 | 1/1 | 0,25 | 3460 | 0 |
| Arbalète à répétition | 7 | 12 | oui | 7 | 1/1 | 0,25 | 685 | 0 |
| Orgue à canons (8 d'un coup) | 10 | 12 | oui | 9 | 1/1 | 1,4 | 1025 | 0 |
| Gatling | 8 | 13 | oui | 11 | 1/1 | 0,12 | 1540 | 0 |
| Mitrailleuse lourde | 16 | 16 | oui | 13 | 1/1 | 0,12 | 3460 | 0 |
| Mitraillette | 10 | 13 | oui | 12 | 1/1 | 0,1 | 2305 | 0 |
| Tromblon (6 d'un coup) | 5 | 5 | oui | 8 | 1/1 | 0,9 | 685 | 0 |
| Fusil de chasse (7 d'un coup) | 6 | 7 | oui | 10 | 1/1 | 0,8 | 1025 | 0 |
| Fusil à pompe (8 d'un coup) | 7 | 7 | oui | 11 | 1/1 | 0,7 | 1540 | 0 |
| Éclateur à énergie (7 d'un coup) | 12 | 8 | oui | 11 | 1/1 | 0,6 | 2305 | 0 |
| Trident | 24 | 12,2 | oui | 4,5 | 1/1 | 0,5 | 305 | 0 |
| Hallebarde | 33 | 11 | oui | 4 | 1/1 | 0,7 | 685 | 0 |
| Sagaie en os | 14 | 10 | oui | 4 | 1/1 | 0,45 | 90 | 0 |
| Fusée chinoise (explosion 1,5 GG) | 7 | 10 | oui | 4 | 1/1 | 1,2 | 90 | 0 |
| Fusée Congreve (explosion 1,8 GG) | 10 | 11 | oui | 5 | 1/1 | 1,2 | 135 | 0 |
| Roquette (explosion 2 GG) | 14 | 12 | oui | 7 | 1/1 | 1,1 | 205 | 0 |
| Fusée V2 (explosion 3 GG) | 24 | 16 | oui | 1 | 1/1 | 2,5 | 305 | 0 |
| Bombe atomique (explosion 20 GG) | 300 | 16 | oui | 1 | 1/1 | 20 | 10000 | 0 |
| Missile (explosion 2 GG) | 22 | 16 | oui | 8 | 1/1 | 1,2 | 455 | 0 |
| Missile guidé (explosion 2 GG) | 26 | 24 | oui | 6 | 1/1 | 1,2 | 685 | 0 |
| Missile hypersonique (explosion 2,5 GG) | 36 | 24 | oui | 20 | 1/1 | 1,4 | 1025 | 0 |
| Frappe orbitale (explosion 3,5 GG) | 400 | 16 | oui | 1 | 1/1 | 15 | 15000 | 0 |
| Grenade à main (explosion 2 GG) | 22 | 9 | oui | 3,8 | 1/1 | 1,2 | 135 | 0 |
| Lance-grenades (explosion 2 GG) | 25 | 13 | oui | 7 | 1/1 | 0,9 | 205 | 0 |
| Grenade à plasma (explosion 2,5 GG) | 34 | 10 | oui | 4,5 | 1/1 | 1,2 | 305 | 0 |
| Flèche enflammée (feu 2/s, 3 s) | 6 | 9,5 | oui | 4,5 | 1/1 | 0,9 | 60 | 0 |
| Lance à feu (feu 4/s, 3 s) | 28 | 12,9 | oui | 4,5 | 1/1 | 0,6 | 455 | 0 |
| Lance-flammes | 5 | 4,5 | oui | 4 | 1/1 | 0,05 | 7785 | 0 |
| Cocktail Molotov (explosion 2 GG, feu 10/s, 3 s) | 20 | 8 | oui | 3,5 | 1/1 | 1,2 | 5190 | 0 |
| Jet de plasma | 9 | 5,5 | oui | 5 | 1/1 | 0,05 | 11675 | 0 |
| Dynamite (explosion 2,5 GG) | 18 | 6,5 | oui | 3 | 1/1 | 1,3 | 90 | 0 |
| C4 (explosion 3 GG) | 30 | 4 | oui | 3 | 1/1 | 1 | 135 | 0 |
| Bolas (étourdit 1,5 s) | 4 | 8 | oui | 4 | 1/1 | 0,7 | 90 | 0 |
| Bras alien soudé | 4 | 8 | oui | 6 | 1/1 | 3 | 0 | 0 |
| Armes de cristal (3 d'un coup) | 60 | 12 | oui | 9 | 1/1 | 0,9 | 10000 | 0 |
| Armes aliens (2 d'un coup) | 90 | 20 | oui | 6 | 1/1 | 0,9 | 15000 | 0 |
| Bras alien amélioré | 130 | 30 | oui | 24 | 1/1 | 0,8 | 22500 | 0 |

Coups de massue et de bâton : animation 20 % plus rapide. « + par achat » = prix de chaque amélioration. [FAIT]

## 11. Ennemis : valeurs actuelles (bestiaire)
Taille et vitesse en GG ; dégâts en cœurs ; attaque = secondes entre 2 attaques ; stun = ralenti % / durée s.

| Ennemi | Où | Taille | PV | Dégâts | Vitesse | Attaque | Pièces (base) | Stun |
|---|---|---|---|---|---|---|---|---|
| Petit dino cracheur | Prologue : clairière (1 PV), carrière (3 PV) | 0,6 | 1 | 1 | 0,29 | 2,2 | 1 | 50 / 0,3 |
| Oiseau de la falaise | Prologue : falaise | 0,5 | 1 | 1 | 1 | 2,2 | 1 | 50 / 0,3 |
| Tête de dino | Prologue : falaise | 0,6 | 1 | 1 | 0 | 10 | 1 | 50 / 0,3 |
| Oiseau géant (boss) | Prologue : nid | 2 | 12 | 1 | 0,5 | 2 | 5 | 0 |
| Crocodile | Prologue : marais | 1 | 3 | 1 | 0,31 | 2,7 | 1 | 50 / 0,3 |
| Petit gris | Prologue : vaisseau | 0,5 | 5 | 1 | 0,29 | 2,7 | 1 | 50 / 0,3 |
| Grand gris (boss) | Prologue : vaisseau | 1,3 | 20 | 1 (laser : mort) | 0,2 | 2 | 5 | 0 |
| Vélociraptor | Ch.1 M1 | 0,4 | 3 | 1 | 0,7 | 2,2 | 1 | 50 / 0,3 |
| Mammouth | Ch.1 G1 (+ Frogger) | 2 | 20 (ch.2 : 30) | 2 | 0,75 | 1,5 | 3 | 50 / 0,3 |
| Insecte géant | Ch.1 G2 | 0,5 | 3 | 1 | 0,5 | 1,5 | 1 | 50 / 0,3 |
| Tigre à dents de sabre | Ch.1 D2 | 1 | 10 (ch.2 : 18) | 2 | 1 | 2 | 3 | 50 / 0,3 |
| Ours | Ch.1 G3 | 1,5 | 10 (ch.2 : 18, ch.3 : 24) | 2 | 1 | 2 | 3 | 50 / 0,3 |
| Chauve-souris | Ch.1 D3 | 0,3 | 1 | 1 | 0,5 | 1 | 1 | 50 / 0,3 |
| T-rex (boss) | Ch.1 M3 | 2 | 30 | 5 | 1,2 | 2 | 10 | 0 |
| Tortue géante (boss) | Ch.1 secret | 2 | 10 | 3 | 0,5 | 3 | 5 | 0 |
| Loup | Ch.2 D2 | 0,6 | 6 (ch.3 : 8, ch.4 : 12) | 1 | 0,5 | 1 | 1 | 50 / 0,3 |
| Rhinocéros laineux | Ch.2 D3 seul ; M2 avec l'ours et le mammouth | 1,5 | 24 | 3 | 1 | 0,8 | 3 | 50 / 0,3 |
| Mammouth blanc (boss) | Ch.2 M3 | 3 | 60 | 5 | 0,75 | 1,2 | 10 | 0 |
| Chien errant | Ch.3 D1 : départ (vagues 3-4-5) | 0,5 | 8 | 1 | 0,7 | 1,4 | 1 | 50 / 0,3 |
| Sanglier | Ch.3 D2 : champs de blé (×3) | 0,8 | 16 | 1 | 0,8 | 2 | 1 | 50 / 0,3 |
| Aurochs | Ch.3 D3 | 2 | 36 | 3 | 0,8 | 2 | 3 | 50 / 0,3 |
| Pillard | Ch.3 M2 : village (vagues 2-3-4) | 1 | 12 | 1 | 0,6 | 1,6 | 1 | 50 / 0,3 |
| Vipère | Ch.3 G1 : hautes herbes (vagues 3-4-5) | 0,4 | 5 | 1 | 0,35 | 1,6 | 1 | 50 / 0,3 |
| Les trois guerriers (boss) | Ch.3 G3 | 1 | 15 | 1 | 0,6 | 2 | 10 | 0 |
| Scorpion | Ch.4 G2 : désert (vagues 3-4-5) | 0,6 | 12 | 1 | 0,6 | 1,6 | 1 | 50 / 0,3 |
| Cobra | Ch.4 G3 : temple (vagues 2-3-4) | 0,7 | 14 | 1 | 0,4 | 2 | 1 | 50 / 0,3 |
| Crocodile du Nil | Ch.4 M3 : le Nil (vagues 2-3-3) | 1,4 | 24 | 2 | 0,9 | 3 | 1 | 50 / 0,3 |
| Hippopotame | Ch.4 D3 : estuaire (×2) | 2 | 48 | 3 | 0,7 | 2,5 | 3 | 50 / 0,3 |
| Lionne | Ch.4 D2 : plage (×2) | 1,1 | 20 | 1 | 0,8 | 1,6 | 1 | 50 / 0,3 |
| Lion | Ch.4 D2 : plage (×1) | 1,5 | 40 | 2 | 0,7 | 2 | 3 | 50 / 0,3 |
| Peuple de la mer | Ch.4 D2 : débarquent après les lions (vagues 3-4) | 1 | 20 | 1 | 0,6 | 1,6 | 1 | 50 / 0,3 |
| Cheval du char (boss) | Ch.4 M2 | 2,5 | 64 | 3 | 0,9 | 3 | 6 | 0 |
| Archer du char (boss) | Ch.4 M2 | 1 | 32 | 1 | 0,7 | 0,6 | 4 | 0 |
| Corbeau | Ch.5 G2 : forêt (vagues 3-4-5), M3 : appelés par le druide | 1 | 20 | 1 | 0,9 | 2 | 1 | 50 / 0,3 |
| Rat de la mine | Ch.5 G1 : mine (vagues 3-4-5) | 0,6 | 14 | 1 | 0,95 | 1 | 1 | 50 / 0,3 |
| Sanglier géant | Ch.5 G3 | 2,2 | 140 | 2 | 0,8 | 3 | 5 | 0 |
| Druide aux trois visages (boss) | Ch.5 M3 | 1 | 240 (3 × 80) | 1 puis 2 | 0,8 | 2 | 10 | 0 |

Pièces réelles = pièces de base × multiplicateur du chapitre. Champ « apparition » = 1 s pour tous. [FAIT]

### Ennemis armés [FAIT v13.1]
Règle de Gaël : une arme sortie de l'arbre n'est pas supprimée, elle sert à un ennemi. Les 108 armes sorties ont chacune leur ennemi (moyens de transport et machines compris). Les 5 fortifications et engins de siège « décor » n'en font pas partie.
- **Où** : dans l'arène (bouton « Arène des ennemis », rangée Paramétrage), car ils ne sont encore placés dans aucun chapitre. On choisit un ennemi ou « Tout le niveau ». Armes prêtées du bon niveau, ou les siennes. 3 cœurs bleus. Rien n'y est gagné ni perdu.
- **8 niveaux** : Pierre, Bronze, Fer et Antiquité, Moyen Âge, Temps modernes, Révolutions, Guerres, Futur. PV : 8, 16, 26, 36, 60, 85, 110, 180 (machine × 2, boss × 4). Dégâts : 1 à 3.
- **7 façons d'attaquer** : contact (arc rouge, puis coup), charge (trait rouge, puis fonce ; sonné 1,5 s sur un rocher), tir (trait rouge), en cloche (cercle rouge au sol), attraper (Gron Gron est bloqué 1,2 s, la roulade libère), piège au sol (actif après 1 s), bouclier (arrête les coups de face, sauf explosions ; baissé pendant l'attaque).
- **Machines** : fixes (catapulte, canon), au bord de l'eau en haut (bateaux), volantes (avion, zeppelin : hors de portée des armes de contact), roulantes (char, cavalerie, éléphant).
- Toute attaque est annoncée et la visée se fige 0,2 s avant. La règle d'apparition (1 s immobile, 60 px) s'applique.
- Valeurs réglables dans la page développeur du bestiaire. Toutes sont des propositions de Claude, à confirmer.
- **Code** : bestiaire/armes-ennemis.js (liste et valeurs), ennemis.js (comportements, dessins, arène). Dans une salle : mk('e_glaive', x, y).

Liste des 108 armes, par niveau :

- **1. Pierre** (12) : Biface ; Couteau de silex ; Poignard de silex ; Poignée de cailloux ; Bâton de jet ; Rocher roulé ; Hameçon en os ; Harpon barbelé ; Liane à nœud ; Piège à fosse ; Bouclier en peau ; Pirogue de guerre.
- **2. Bronze** (7) : Poignard de cuivre ; Hache de cuivre ; Hache de bronze ; Khépesh ; Lasso ; Char de guerre ; Macuahuitl.
- **3. Fer et Antiquité** (22) : Filet ; Xiphos ; Dory grecque ; Sarisse ; Bouclier cerclé ; Épée longue en fer ; Glaive ; Pilum ; Bouclier, casque ; Formation en tortue ; Ceste ; Chausse-trape ; Miroir ardent ; Fronde à grenaille ; Chakram ; Trirème ; Catapulte ; Onagre ; Baliste, scorpion ; Baliste à répétition ; Éléphant de guerre (boss) ; Pierre en cloche.
- **4. Moyen Âge** (24) : Francisque ; Épée franque ; Lance franque, viking ; Hache danoise ; Feu grégeois ; Pot à feu ; Pluie de flèches ; Lance de chevalier ; Cavalerie ; Pavois ; Épée bâtarde ; Grappin ; Faux de guerre ; Sabre courbe, dao ; Épée dadao ; Nunchaku ; Katar ; Griffes de tigre ; Kusarigama ; Naginata ; Trébuchet ; Hwacha ; Bombarde ; Grenade à mèche.
- **5. Temps modernes** (10) : Espadon ; Rapière ; Sabre d’abordage ; Arbalète géante ; Char de Léonard ; Canon à rouages ; Galion (boss) ; Canon de bronze ; Mine à poudre ; Fusil à air comprimé.
- **6. Révolutions** (10) : Pique révolutionnaire ; Baïonnette ; Sabre de cavalerie ; Lance de uhlan ; Canon de campagne ; Canon Parrott ; Ballon ; Cuirassé (boss) ; Mine marine ; Fusil à vapeur.
- **7. Guerres** (14) : Coup-de-poing américain ; Fil barbelé ; Gaz ; Mortier ; Torpille ; Zeppelin (boss) ; Char d’assaut ; Canon antiaérien ; Avion de combat ; Napalm ; Pistolet à silencieux ; Fusil hypodermique ; Hélicoptère ; Sous-marin nucléaire (boss).
- **8. Futur** (9) : Bouclier antiémeute ; Grenade aveuglante ; Mine moderne ; Gants électriques ; Laser anti-drone ; Avion furtif ; Mine à gravité ; Lance à énergie ; Canon à plasma.

## 12. Bestiaire (pages séparées)
- **Page développeur** : tous les réglages des ennemis (onglet Ennemis) et des armes (onglet Armes), modifiables sans mise à jour du jeu ; bouton Exporter pour les rendre définitifs.
- **Page joueur** : liste des ennemis avec icône, nom et nombre de fois tués ; ceux jamais croisés sont grisés et cachés.

## 13. Boutons sous le jeu (version HTML)
- **Jeu** : intro, stages du prologue, nid, vaisseau, chapitres 1 à 5, progression, arbre, nouvelle partie.
- **Arbre des compétences** (rangée Jeu) : ouvre le grand arbre.
- **Paramétrage** : arène des ennemis, bestiaire joueur, bestiaire développeur, frise des âges.
- **Réglages** : son, viseur (4 modèles), roulade (test), minuteur.

## 14. Idées gardées pour plus tard
- Écran titre : touches ZQSD + Espace pour naviguer dans les menus.
- Langues : bouton avec 7 langues (anglais, chinois, hindi, espagnol, arabe, portugais, russe) ; seul l'anglais sera traduit avant la version « en dur ».
- Anachronie : une machine à voyager dans le temps permettra de refaire les époques passées.
- Mini-carte achetable dans l'arbre. Branche « look » (cosmétique). Outils et armes en os.
- Chapitres possibles : voir la frise des âges et la boîte à chapitres (Égypte, Grèce, Vikings, Charlemagne, Napoléon, Far West, futur…).
- Clins d'œil aux grands jeux 2D (situation, gag), sans copier personnages ni graphismes.
- Structure des chapitres : chaque chapitre a une forme (carré 3×3, « 8 », « 9 »…), chaque case est un stage.

## 14 bis. Choix de Claude, à confirmer par Gaël
Tout est codé et réglable. Ces points n'ont pas encore été validés :
1. Dégâts, portée et cadence des armes (section 10).
2. Carquois : prix 20, 25, 30 et 35 ; vide, Gron Gron tire avec son arme d'avant ; changer de salle le remplit.
3. Gros marteau à 12 dégâts (règle 14), fouet moins fort car il touche de loin.
4. Prix des 3 améliorations du bras alien : 100, 150 et 225 or.
5. Ennemis armés : PV, dégâts et pièces.
6. Compagnons de combat : prix (150 à 1 710) et dégâts.
7. Protections : 1, 1, 2, 2 cœurs bleus du chapitre 1 au chapitre 4, puis 2.
8. Chapitre 4 : le cœur du char dépasse le maximum de 3, la grotte s'ouvre à marée basse, PV et dégâts des animaux, objectif de 160 pièces. PV du boss montés en v14.1.
9. v14.1 : PV des chapitres 3 et 4, à ajuster après essai.
10. Chapitre 5 (carte blanche de Gaël) : carte en triskell et quête du forgeron, PV et dégâts, druide en trois formes, source secrète, pas de nouveau compagnon, objectifs de 200 pièces et 15 min.

Validés le 25/12 : prix de l'aimant (20, 30, 45, 70, 105), tigre du chapitre 2 à 18 PV.

Déjà validés le 24/12 : règle des prix (40, puis ×1,5 ; améliorations revues le 25/12), monnaie, bombe atomique 10K, frappe orbitale 15K, bras alien de base faible, pièces du chapitre 3 (4, 12 et 40), 1 s de répit du boss du chapitre 3, plans des chapitres 3 et 4.

## 15. Historique des versions
v1–v3 prototype (15/12) · v4–v9 prologue refait, falaise, nid, vaisseau (16–18/12) · v10 jeu découpé en modules (19/12) · v10.1 arbres séparés, chapitre 1 en 3 stages · v11 prologue à 2 chemins (marais, carrière) · v11.1 escaliers, volcan, frise v8 · v12 cœurs, progression, chapitre 1 en carte 3×3, chapitre 2, compagnon, bestiaire (21/12) · v12.1 bestiaire branché, nouvelles armes, ralenti, Frogger varié, ventre du T-rex, boutons groupés (21/12 soir) · **v12.2** règle d'apparition, arbre des compétences refait (titres, point grisé, infobulle avec dégâts, fronde 1-2-3), un seul os, G3 et grotte plus lisibles, rochers aléatoires, onglet Compagnon branché (21/12 nuit).

Jeu en ligne : https://poubellemac.github.io/GaFab/gron-gron/ (compte GitHub : poubellemac).

- [FAIT v12.3] (22/12) Chapitre 1, G3 : le compagnon caché laisse 2-3 pixels visibles. Ne dessiner que de l'herbe à cet endroit.

- [FAIT v12.3] (23/12) Chapitre 2 d'hiver (neige, sapins blancs, montagne au fond), coins de la carte échangés, combat ours + rhinocéros + mammouth en M2 à la place du Frogger, rhinocéros 15 PV / 3 dégâts / charge / assommé 2 s, loups à la place des insectes, boss = un mammouth blanc qui charge et fait rouler les rochers ; à sa mort, un trou mène à une grotte secrète avec 20 pièces. Mammouth blanc 3 GG, 40 PV, piétinement 5, rocher 2, sonné 1,5 s ; trou ouvert tant qu'on est dans la salle ; 20 pièces une seule fois par sauvegarde ; D3 = rhinocéros seul. Détail : cahier/chapitre2.md.

- [FAIT v12.4] (24/12) Grand arbre des compétences dans le jeu, armurerie, prix ×1,5, monnaie bronze / argent / or, torche et halo de la grotte.

- [FAIT v12.5] (24/12) Lampe frontale à huile, lampe frontale électrique, lampe sur l'arme.

- [FAIT v12.6] (24/12) Sarbacane, arc composite, arc long, arbalète, carquois avec flèches à ramasser.

- [FAIT v12.7] (24/12) 20 armes de contact jouables, « Prendre en main », largeur du coup réglable, gros marteau à 12 dégâts (règle 14).

- [FAIT v12.8] (24/12) Armes de jet jouables (boomerang, hache de jet, tomahawk, shuriken, disque laser), choix de l'arme de loin.
- [FAIT v13.0] (24/12) Toutes les armes de l'arbre jouables (54 de plus), 5 sortes d'armes portées, armures bonus (cœurs bleus), 7 compagnons de combat.
- [FAIT v13.1] (24/12) 108 ennemis armés et leur arène, pièces d'argent et d'or, frise v11.
- [FAIT v13.2] (24/12) Chapitre 3, le néolithique : carte en H, passage secret, 5 nouveaux ennemis, boss de trois guerriers empilés. Prix décidés par Gaël : bombe atomique 10K, frappe orbitale 15K.
- [FAIT v13.3] (24/12) Chapitre 4, l'âge du bronze : carte en P, bord de mer, 7 nouveaux ennemis, boss du char, bébé lion, cœur bonus.
- [FAIT v14.0] (25/12) Petit arbre progressif qui se compile, bouton Upgrade et pause, « Mes armes », monnaie unique (K, M), prologue en tir en croix puis 360° à 1 pièce, version écrite sous les cœurs, « Nouvelle partie » ramène au titre.
- [FAIT v14.1] (25/12) Tir à 360° d'office, PV par chapitre et ennemis plus solides aux chapitres 2, 3 et 4, aimant à pièces, arbre plus petit (vert, doré, gris), informations au survol, achat par double-clic.
- [FAIT v14.2] (25/12) Nouveaux graphismes dans le style du pack Ninja Adventure (CC0), du prologue au chapitre 4, animaux absents du pack dessinés dans le même style (demande de Gaël). Bouton pour revenir aux anciens. Restent dans l’ancien dessin : armes tenues, projectiles, machines et montures, 7 compagnons de combat, cœurs et icônes de l’arbre.
- [FAIT v14.3] (25/12) Améliorations plus chères, un seul caillou à la fois dans tout le prologue même avec d'anciens achats, « Nouvelle partie » complète, pots, paniers, tas d'os et fleurs à casser, une protection par chapitre, stage remis à zéro à la mort, arène des ennemis réparée (elle plantait avec les nouveaux graphismes).
- [FAIT v14.4] (25/12) Chapitre 5, l'âge du fer : carte en triskell, quête du forgeron, 4 nouveaux ennemis, premiers ennemis armés de l'arène dans un chapitre, boss en trois formes, source secrète, nouveaux et anciens graphismes. Une salle sans image ne bloque plus le jeu.
- [FAIT v14.5] (26/12) Retours de jeu de Gaël : deux armes portées au choix et visibles dans l'arbre, sol plus uniforme, pots traversables, ramassage sur toute la longueur, blocage près des murs corrigé, chapitre 5 (pierres de la mine, racines et plumes du druide, trois matières toujours affichées).

## Annexe : chapitre 2 : hiver (codé en v12.3, 23/12)

Jusqu'à la v12.2, le chapitre 2 était une copie exacte du chapitre 1. Gaël en a fait un vrai nouveau chapitre (23/12).

## Décor
- Sol enneigé, sapins blancs à la place de la forêt.
- Une montagne dans le fond, en haut des salles.

## Carte 3×3 (coins échangés pour donner l'impression d'un nouveau chapitre)
| | G | M | D |
|---|---|---|---|
| 3 | Grotte | Boss : mammouths laineux blancs | Mammouth |
| 2 | Tigre (+ falaise de la grotte en haut) | Ours + rhinocéros + mammouth ensemble | Loups |
| 1 | Arbre | Départ | Ours ×2 |

- La grotte reste en haut à gauche ; son entrée est dans la falaise de G2.
- Tigre et insectes échangés ; les insectes deviennent des loups (mêmes règles).

## M2 : le combat du milieu (remplace le Frogger)
- Ours, rhinocéros et mammouth attaquent en même temps. Le mammouth lance des rochers de loin, l'ours attaque de près, le rhinocéros fonce.
- On peut entrer par M1, G2 ou D2. Les portes se ferment pendant le combat.
- Combat fini : les 4 côtés s'ouvrent (G2, D2, M1, M3).

## Rhinocéros (nouvel ennemi de combat)
- 24 PV (15 avant la v14.1), 3 dégâts, charge en ligne droite.
- Assommé 2 s s'il heurte un rocher.

## Boss M3 : le mammouth blanc (décision du 23/12, remplace les vagues)
- Un seul mammouth blanc, un peu plus gros que le mammouth normal. Il ne ramasse pas les rochers.
- Il charge, puis s'arrête contre le mur qu'il a percuté.
- S'il piétine Gron Gron : 4 ou 5 dégâts (valeur à fixer).
- S'il percute un rocher, le rocher roule sur 30 à 40 px. L'angle suit une physique simple (selon le point d'impact). Un mur arrête le rocher.
- Un rocher qui roule blesse aussi Gron Gron (dégâts à fixer).
- 1 ou 2 rochers de plus dans la salle.
- À sa mort, un trou s'ouvre dans le sol : y entrer mène à la salle secrète.

## Salle secrète
- Une grotte avec 20 pièces éparpillées, qui ne disparaissent pas.

## Valeurs validées (23/12, « oui pour tout »)
- Mammouth blanc : 3 GG de large, 60 PV, piétinement 5, rocher qui roule 2, sonné 1,5 s après un mur, visée 1,2 s.
- Le trou reste ouvert tant qu'on est dans la salle ; l'escalier du haut finit le chapitre.
- Les 20 pièces de la grotte secrète : une seule fois par sauvegarde (marqueur « sec2 »).
- D3 : un rhinocéros seul (24 PV, 3 dégâts, visée 0,8 s, assommé 2 s contre un rocher).

## Code (v12.3)
- chapitre1.js : table ROOMS2 (carte du chapitre 2) ; RM(id) donne la salle du chapitre en cours, K(id) son type (on réutilise les types du chapitre 1 : D1 arbre, D2 falaise + tigre, D3 grotte ; nouveaux types OURS, LOUPS, TRIO, RHINO, BOSS2, SEC2).
- Décor : winterize() recolore la verdure en neige et ajoute la montagne ; snowCanopy() pour le grand sapin.
- Ennemis : loup (règles de l'insecte), rhino, mblanc (IA dans AI) ; valeurs dans le bestiaire (loup, rhinoceros, mammouth_blanc).

## Annexe : chapitre 3 : le néolithique (codé en v13.2, 24/12)

Demandé et validé par Gaël le 24/12 (« OK pour tout »).

### Carte en H : 7 salles
```
G3 BOSS            D3 secret
G2  ———  M2  ———   D2
G1                 D1 départ
```
Trajet normal : D1, D2, M2, G2, G3. D3 et G1 sont facultatives. Le passage secret relie D3 et G1 et évite M2.

| Salle | Décor | Ennemis |
|---|---|---|
| D1 | Campement abandonné | Chiens errants, vagues de 3, 4 et 5 |
| D2 | Champs de blé | 3 sangliers |
| D3 | Pré clôturé | 1 aurochs, rocher gravé |
| M2 | Village pillé, maisons en feu | Tribu pillarde, vagues de 2, 3 et 4 |
| G2 | Lisière, souches | 1 ours et 4 loups |
| G1 | Hautes herbes | Vipères, vagues de 3, 4 et 5, rocher gravé |
| G3 | Cercle de menhirs | Boss |

### Passage secret
Un rocher gravé d'une spirale. Une fois la salle vidée, rester appuyé contre lui une demi-seconde : il glisse et découvre un trou. Le trou mène à l'autre salle, dans les deux sens. On peut l'ouvrir depuis D3 ou depuis G1.

### Ennemis (valeurs réglables dans le bestiaire)
| Ennemi | PV | Dégâts | Attaque |
|---|---|---|---|
| Chien errant | 8 | 1 | Tourne à 2,5 GG, puis bondit et recule |
| Sanglier | 16 | 1 | Vise 0,7 s, charge jusqu'au mur ; un rocher l'assomme 1,2 s |
| Aurochs | 36 | 3 | Deux charges de suite, puis souffle 1,4 s ; un rocher l'assomme 2 s |
| Pillard | 12 | 1 | Un sur deux à la massue, l'autre à la fronde (contourne les rochers pour viser) |
| Vipère | 5 | 1 | Lente, cachée dans l'herbe ; siffle 0,5 s, puis mord d'un bond |

### Boss : les trois guerriers
- Guerrier, lanceur et sorcier empilés, 5 PV chacun.
- Celui du bas agit, puis grimpe tout en haut. Le suivant se retrouve en bas et agit à son tour.
- On ne touche que celui du bas. Chaque touche retire 1 PV, quelle que soit l'arme.
- Guerrier : coup d'épée devant lui, même dans le vide (2 dégâts). Lanceur : sagaie en ligne droite (2 dégâts). Sorcier : zone de 2 GG qui ralentit de 50 % pendant 6 s, ou soin de 1 PV au plus blessé, en alternance. Un saut passe au-dessus de la zone.
- Un mort reste au sol, les autres continuent. Seul, le sorcier ne peut plus soigner.
- Celui qui grimpe lâche la lance et les flèches plantées en lui.
- Confirmé par Gaël le 24/12 : après une touche, 1 s de répit (il clignote). Sans lui, les couteaux tuaient la pile en 7 s, avant son premier tour. Avec, le combat dure environ 18 s au minimum.

### Pièces
Règle du jeu : valeur du bestiaire × (chapitre + 1), donc ×4 ici. Petit ennemi 4, gros 12, boss 40 (chapitre 2 : 3, 9 et 30). Elles tombent en 8 pièces au plus.

### Code
- `chapitre3.js` : tout le chapitre (carte `CARTE3`, IA, dessins, décors `fond3`, passage `TROU3`, zones, boss `trio`).
- `chapitre1.js` : quelques prises ajoutées : `CARTES`, `SALLE_INIT` (ennemis d'une salle), `DESSIN_ENNEMI`, `C1.sous` et `C1.sur` (calques), `e.encaisse` (dégâts particuliers d'un ennemi).
- Charger après `chapitre1.js` et `ennemis.js`.

## Annexe : chapitre 4 : l'âge du bronze (codé en v13.3, 24/12)

Demandé par Gaël le 24/12, 8 points validés (« OK pour tous les points »).

### Carte en P : 7 salles et une grotte
```
G3 cobras     | M3 crocodiles | D3 hippopotames (mer)
G2 scorpions  | M2 BOSS       | D2 lions (plage)
G1 loups,     |               | D1 grotte secrète
   départ     |               |    (hors du P)
```
Trajet : G1, G2, G3, M3, D3, D2, M2. Une porte de bronze ferme le passage entre G2 et M2 ; elle s'ouvre quand le boss est battu.

| Salle | Décor | Ennemis |
|---|---|---|
| G1 | Steppe, tertres | Loups, vagues de 3, 4 et 5 |
| G2 | Désert, pyramides | Scorpions, vagues de 3, 4 et 5 |
| G3 | Temple égyptien | Cobras, vagues de 2, 3 et 4 |
| M3 | Rive du Nil | Crocodiles, vagues de 2, 3 et 3 |
| D3 | Estuaire, mer à droite | 2 hippopotames |
| D2 | Plage, mer à droite | 1 lion et 2 lionnes, puis les Peuples de la mer en bateau, vagues de 3 et 4 |
| M2 | Arène d'un palais | Boss |

On ne nage pas : ni dans la mer, ni dans le Nil. Une arme ou une pièce qui tombe à l'eau revient au bord.

### Grotte secrète (D1)
Une fois D2 vidée, la marée monte et descend (9 s haute, 7 s basse). À marée basse, l'entrée d'une grotte se découvre en bas à droite de la plage. Dedans : 20 pièces de 1 et 3 pièces de 10, une seule fois par sauvegarde (marqueur « sec4 »).

### Ennemis (valeurs réglables dans le bestiaire)
| Ennemi | PV | Dégâts | Attaque |
|---|---|---|---|
| Scorpion | 12 | 1 | Avance de côté, lève la queue 0,55 s, pique ; venin : ralenti 2 s |
| Cobra | 14 | 1 | Se dresse 0,6 s, crache du venin tout droit ; mord de près |
| Crocodile du Nil | 24 | 2 | Nage caché (bulles), sort la tête 1 s, bondit sur la rive, reste 1,3 s à terre |
| Hippopotame | 48 | 3 | Charge jusqu'au mur ; onde au sol de 2,3 GG à sauter (1 dégât) ; un rocher l'assomme 2 s |
| Lionne | 20 | 1 | Tourne autour de Gron Gron, puis bondit |
| Lion | 40 | 2 | Bondit de loin ; rugit (cercle de 3 GG annoncé 0,9 s) : ralenti 1,5 s |
| Peuple de la mer | 20 | 1 | Un sur deux à l'épée, l'autre à l'arc |

### Boss : le char
- Deux ennemis séparés : le cheval (64 PV) et l'archer (32 PV, sur le char).
- Le cheval vise 1 s, fonce jusqu'au mur (3 dégâts), souffle 1,6 s. Un rocher coince le char 2,5 s. Sous la moitié de ses PV, il charge deux fois de suite.
- L'archer tire pendant la course (1 dégât par flèche), jamais à l'arrêt.
- **L'archer meurt d'abord** : le cheval s'enfuit et l'archer laisse un cœur. Il est définitif, une seule fois par sauvegarde, et s'ajoute au maximum de 3 (donc 4 cœurs). Les fois suivantes : les pièces du cheval à la place.
- **Le cheval meurt d'abord** : le char se renverse, l'archer finit à pied, pas de bonus.

### Bébé lion
- Dans une cage derrière la barque échouée de D2. Une fois la salle vidée, il miaule toutes les 5 s. On casse la cage en 3 coups, avec n'importe quelle arme.
- Il remplace le bébé tigre à partir du chapitre 4. Tous les achats de l'arbre du compagnon sont communs (vitesse, pièces, objets, compagnons de combat). Avant de l'avoir trouvé, aucun compagnon au chapitre 4.
- Rugissement : les ennemis à moins de 4 GG sont figés 1 s, toutes les 10 s. Il marche aussi quand un compagnon de combat a pris sa place.
- Quand on rejoue les chapitres 1 à 3, c'est le bébé tigre qui suit.

### Pièces
Valeur du bestiaire × 5. Petit ennemi 5, lion et hippopotame 15, cheval 30, archer 20. Objectif : 160 pièces.

### Code
- `chapitre4.js` : tout le chapitre (carte `CARTE4`, `salle4`, `bronzeStep`, `plageStep`, IA, dessins, décors `fond4`, `lionStep`).
- `chapitre1.js` : prises ajoutées : `MORT` (à la mort d'un ennemi), `PRISE` (objet ramassé), `DEPART`, `INTRO`, `BOSS_VAINCU`, `e.sous` (sous l'eau, intouchable), `e.parti` (il s'enfuit).
- `arbre.js` : `petOn`, `petLion`, `A_COMPAGNON`. `moteur.js` : `coeursBase` (3 au maximum) et `maxHearts` (avec le cœur du char).
- Charger après `chapitre3.js`.

## Annexe : chapitre 5 : l'âge du fer (codé en v14.4, 25/12)

Gaël a laissé carte blanche (« Je te laisse me surprendre pour ce stage »). Tout ce qui suit est un choix de Claude, à confirmer.

### Carte en triskell : un village et trois branches
```
G3 sanglier    | M3 BOSS       | D3 source secrète
   géant       |    (grille)   |
G2 corbeaux    | M2 VILLAGE,   | D2 voie romaine
               |    départ     |
G1 mine (rats) | M1 clan rival | D1 camp romain
```
Les trois branches tournent dans le même sens autour du village : M2, G2, G3 ; M2, M1, G1 ; M2, D2, D1. On les fait dans l'ordre qu'on veut.

### Le forgeron
- Le forgeron de M2 demande trois choses : le charbon (G3), le minerai de fer (G1) et le soufflet (D1). La bulle au-dessus de lui coche ce qui est livré.
- Une matière apparaît au milieu de la salle quand elle est vidée. Elle reste là tant qu'on ne l'a pas prise. Les trois sont toujours affichées en haut, au milieu : grises tant qu'elles manquent, en couleur une fois trouvées, cochées une fois données. Elles partent quand la grille est ouverte.
- Les trois livrées, il forge la clé (2,6 s) et la grille du nord s'ouvre sur le boss.
- La marmite rend tous les cœurs, une fois. Elle se remplit à chaque livraison.
- Le village est calme : aucun ennemi.

| Salle | Décor | Ennemis |
|---|---|---|
| M2 | Village gaulois, forge, marmite | Aucun |
| G2 | Forêt sombre, arbres morts | Corbeaux, vagues de 3, 4 et 5 |
| G3 | Clairière des charbonniers | Un sanglier géant |
| M1 | Lande, palissades | Guerriers du clan rival, vagues de 2, 3 et 3 : épée longue en fer ou bouclier cerclé (2 boucliers au plus) |
| G1 | Mine, dans le noir tant qu'elle n'est pas vidée | Rats, vagues de 3, 4 et 5 ; des pierres tombent du plafond |
| D2 | Voie romaine pavée | Légionnaires, vagues de 2, 3 et 4 : glaive ou pilum (2 pilums au plus) |
| D1 | Camp romain | Une baliste et 2 boucliers, puis 3 légionnaires, puis une formation en tortue et un pilum |
| M3 | Cercle de pierres, triskell au sol | Boss |

### Ennemis (valeurs réglables dans le bestiaire)
| Ennemi | PV | Dégâts | Attaque |
|---|---|---|---|
| Corbeau | 20 | 1 | Tourne en l'air au-dessus des rochers, croasse 0,6 s (trait rouge), plonge. Chipe jusqu'à 3 pièces au sol, les rend à sa mort |
| Rat de la mine | 14 | 1 | Rapide, zigzague |
| Sanglier géant | 140 | 2 | Vise 0,9 s, charge, rebondit une fois sur les bords. Sous la moitié de ses PV : deux rebonds et cinq mottes de boue. Un rocher l'assomme 2 s |
| Druide | 240 | 1 puis 2 | Voir le boss |

Les guerriers et les légionnaires sont les ennemis armés de l'arène (26, 34, 52 et 68 PV).
Pierres de la mine : deux toutes les 7 s, dont une là où est Gron Gron, annoncées 2,3 s par un cercle rouge (Gaël 26/12, v14.5). Les cercles sont à 94 px au moins l'un de l'autre : une roulade (48 px) ne finit jamais dans le cercle d'à côté. 1 dégât à Gron Gron, 12 aux rats.

### Boss : le druide aux trois visages
Trois formes de 80 PV. Un coup ne peut pas sauter une forme. Entre deux formes, 1,3 s de fumée : il ne blesse pas et ne prend pas de dégâts.
1. **L'homme** : serpe d'or qui revient vers lui, racines sous les pieds (3 cercles annoncés 1,95 s, écartés comme ceux de la mine, 1 dégât et ralenti 1,2 s, on peut sauter), puis il disparaît et réapparaît ailleurs.
2. **Le sanglier blanc** : charge avec deux rebonds (2 dégâts). Les menhirs l'assomment 2 s.
3. **Le grand corbeau** : cinq plumes noires en éventail (vitesse 120 au lieu de 150 depuis la v14.5), piqué (2 dégâts), et il appelle des corbeaux (2 à la fois au plus). Ils partent avec lui.

### Source sacrée (D3, secrète)
Une fois le druide vaincu, le gui du vieux chêne brille, à droite du cercle. Trois coups, avec n'importe quelle arme, ouvrent le tronc. Dedans : 20 pièces de 1 et 4 pièces de 10, une seule fois par sauvegarde (marqueur « sec5 »), et une eau qui rend tous les cœurs.

### Compagnon
Pas de nouveau compagnon : le bébé lion du chapitre 4 reste, avec son rugissement et ses achats.

### Pièces et protection
- Animaux et druide : valeur du bestiaire × 6 (corbeau et rat 6, sanglier 30, druide 60). Ennemis armés : 5, baliste 15, comme dans l'arène.
- En tout, environ 370 pièces, plus 60 dans la source. Objectif : 200 pièces. Temps : 15 min.
- Protection cachée dans un pot : la cotte de mailles, 2 cœurs bleus.

### Code
- `chapitre5.js` : tout le chapitre (carte `CARTE5`, `salle5`, `ferStep`, `villageStep`, `eboulStep`, `druideStep`, IA, dessins, décors `fond5`). Charger après `chapitre4.js`, avant `pots.js`.
- `chapitre1.js` : `e.vole` (passe au-dessus des rochers), `e.encaisse(e, d)` reçoit maintenant les dégâts, rocher `v:2` = menhir.
- `outils/chapitre5.py` : fabrique `images/decors_5.png` et `images/sprites_5.png`.
