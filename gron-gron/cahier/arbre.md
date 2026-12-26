# Module arbre (`arbre.js`) – v10.1

## Résumé de fin de chapitre (écran `stats`)
Titre « FIN DU PROLOGUE » ou « FIN DU CHAPITRE N ». Lignes : pièces ramassées, monstres tués, morts, passage secret (trouvé / non trouvé). Pièces en poche. Clic → arbre des armes.

## Deux arbres séparés
Règles communes :
- Chaque branche est un rond relié à Gron Gron. On y voit le prochain achat, son prix et son nom. Survol : description. Clic : achat si on a assez de pièces.
- Un achat fait apparaître le suivant de la branche. Les achats faits sont de petits points sur le trait.
- Une branche terminée se regroupe en un rond « OK » avec son titre.
- Les achats sont gardés dans le navigateur. Les prix sont provisoires.

### 1. Arbre des armes (écran `tree`, écran principal)
| Branche | Achats (prix) | Terminée |
|---|---|---|
| Lance | déjà acquise (5 dégâts) | « Acquise » |
| Cailloux | 2 cailloux (3) ; Pierre taillée (4) : portée +25 % ; 3 cailloux (5) ; Silex (6) : 2 dégâts ; 4 cailloux (8) : la mitraillette ; Couteaux (10) : 3 dégâts | « Maître du couteau » |

Au départ, Gron Gron ne lance qu'un caillou à la fois. Chaque achat « N cailloux » permet d'avoir N cailloux en l'air en même temps (`maxStones()` dans le moteur).
| Massue | Massue (6) : coup en arc de 180°, portée 36 px, 3 dégâts | « Massue prête » |

- **Armes portées** : 3 boutons (Cailloux ou Couteaux, Lance, Massue). Clic gauche sur un bouton : l'arme va sur le clic gauche. Clic droit : elle va sur le clic droit. Si l'arme est déjà sur l'autre clic, les deux armes s'échangent. Les boutons portent la marque G ou D. Par défaut : cailloux à gauche, lance à droite.
- Clic sur Gron Gron (au centre) : ouvre l'arbre du personnage.
- Bouton « CHAPITRE 1 > » : lance le chapitre 1.
- Plus tard : un rond « compagnon » attaché à Gron Gron, qui ouvrira l'arbre de l'animal.

### 2. Arbre du personnage (écran `treeP`)
| Branche | Achats (prix) | Terminée |
|---|---|---|
| Déplacement | Diagonales (3) ; Pas rapide (5) ; Roulade (5) ; Double saut (8) ; Aimant à pièces (5) | « Acrobate » |
| Tir | Tir à 360° (3) : viser vers la souris, sinon 4 directions ; Tir rapide (5) ; Tir en marchant (8) | « Tireur d'élite » |

- Bouton « < SORTIE » : retour à l'arbre des armes.

## Prochaine version (décidé le 21/12, pas encore codé)
Le bouton « Upgrades » de l'écran de progression ouvre l'arbre des armes. Les prix sont provisoires.

### Arbre des armes
- **Cailloux** : au départ, un seul caillou à la fois. +1 caillou en même temps coûte **10 pièces**, 3 fois (jusqu'à 4 cailloux).
- **Couteaux**, juste après les cailloux : ils apparaissent en **grisé** tant qu'ils ne sont pas disponibles, pour qu'on voie qu'il y a une suite. Ils marchent comme les cailloux mais font plus de dégâts : un seul couteau à la fois au départ, puis +1 couteau par amélioration, 3 fois.
- **Lance** : la fabriquer coûte **20 pièces**. Elle est gratuite si on l'a trouvée (au nid).
- Une évolution qu'on ne peut pas encore acheter est affichée en grisé, pour voir ce qui reste à débloquer.

### Arbre de Gron Gron (clic sur Gron Gron)
- La branche « Déplacement » devient **« Plus vite »** : 100 pièces par amélioration (taux à préciser).
- La branche « Tir » devient **« Double saut »** : 100 pièces.
- Nouvelle branche **« Roulade »** :
  1. roulade simple, 50 pièces ;
  2. tirer pendant la roulade, 100 pièces (en grisé avant d'être disponible) ;
  3. immortel pendant la roulade, 100 pièces (en grisé) ;
  4. double roulade, 100 pièces (en grisé).
- Si le joueur a trouvé le **compagnon**, un rond « compagnon » apparaît à côté de Gron Gron. Un clic dessus ouvre l'arbre du compagnon.

### Compagnon (à préparer)
- Il suit Gron Gron partout. Il est immortel pour l'instant : on ne peut pas le tuer. Sa durée de vie reste à définir.
- Quand Gron Gron tue un ennemi, le compagnon va chercher la pièce et la lui ramène. Dès qu'il l'a prise, la pièce ne disparaît plus et n'est plus sur le terrain.
- Améliorations : il ramène 1 pièce à la fois au départ, puis 2, puis 3.
- Dans certains cas, il pourra aussi ramener une arme, par exemple la lance plantée.

### Précisions du 21/12
- **Plus vite** : on garde bien +1 % de vitesse par achat (100 pièces). L'arbre dure tout le jeu et les pièces s'accumulent : un gain plus fort rendrait Gron Gron trop rapide pour être jouable.
- **Couteaux** : ils se débloquent une fois les 4 cailloux achetés. Le couteau validé **remplace** alors le rond des cailloux dans l'arbre, pour que l'arbre ne grandisse pas trop.
- **Durée de vie du compagnon** (pas encore fixée) : soit un temps chronométré, soit 1 ou 2 chapitres.
- **Chapitres prévus** : 10 à 15. Chaque chapitre a un passage secret. Un chapitre sur 3 a un compagnon à trouver.
- **Compagnon du chapitre 1** : un bébé tigre à dents de sabre (dicté « bébé dans le sabin », à confirmer).
- **Cœurs** (21/12) : nouvelle compétence de Gron Gron, **+1 cœur pour 100 pièces**. Le nombre de cœurs au départ reste à préciser (aujourd'hui, Gron Gron n'a qu'une vie, « VIE 1 »).
- **Cœurs, suite** (21/12) :
  - Gron Gron commence avec **1 cœur**.
  - S'il est touché et qu'il lui reste des cœurs, il clignote et devient invincible pendant 1 à 1,5 s, puis continue le stage.
  - À 0 cœur, il meurt et recommence le stage, avec la règle des pièces : on perd les pièces et les bonus gagnés pendant le stage.
  - Il retrouve tous ses cœurs à la fin de chaque chapitre.
  - Après une mort, il recommence le stage avec le nombre de cœurs qu'il avait en y entrant.
- **Lance** (21/12, valable partout où il y a la lance) :
  - elle fait **6 dégâts** (5 aujourd'hui) ;
  - lancée sur un ennemi plus grand que Gron Gron, elle reste plantée dans l'ennemi tant qu'il n'est pas mort ;
  - une fois l'ennemi mort, Gron Gron peut la récupérer.
  - pendant que la lance est plantée, Gron Gron se bat avec son autre arme ; la lance reste dans l'ennemi jusqu'à ce qu'il meure (confirmé par Gaël).

## v12 (21/12/2026) : codé
- Armes : Lance 20 (acquise si trouvée au nid) ; Cailloux : +1 caillou ×3 (10 chacun), puis Couteaux 20 (remplacent les cailloux) et +1 couteau ×3 (20 chacun) ; Massue 20 (acquise si fabriquée au prologue). Pierre taillée et silex ne sont plus proposés (un achat ancien garde son effet).
- Gron Gron : Tir (360° 10, tir en marchant 100), Vitesse (diagonales 10, puis +1 % ×5 à 100), Saut (double saut 100), Roulade (50, puis tir en roulade, immortel, double roulade à 100), Cœurs (+1 ×2 à 100, 3 maximum).
- Compagnon : rond à côté de Gron Gron une fois trouvé ; arbre : 2 pièces (100), 3 pièces (100), ramène la lance (100).
- Chaque rond montre l'achat suivant, puis le d'après en grisé (« puis… »).
- Écran de progression (We March as One) : liste des chapitres, records (meilleur temps, record de pièces, secret, compagnon), objectifs avec couronne, boutons Démarrer / Upgrades / Rejouer. Records dans le navigateur (clé gg_best).
- Objectifs : prologue (5 min, 25 pièces, secret, anachronie) ; chapitres 1 et 2 (12 min, 60 pièces, secret, compagnon pour le 1, anachronie). L'anachronie reste grisée tant qu'il n'y a pas d'arme d'une autre époque. Nombres de pièces choisis par Claude.

## Prochaine version (notes du 21/12 soir, NE PAS CODER avant le go)
- Prix ×10 (Gaël, 21/12, confirmé) : +1 cœur 100 → 1 000 pièces ; immortel en roulade 100 → 1 000. Rien d'autre ne change pour l'instant (double roulade, double saut, tir en roulade restent à 100 ; cailloux, couteaux, vitesse inchangés).
- Massue (Gaël, 21/12) : le coup de massue est trop lent. Le rendre 15 à 20 % plus rapide (choix : 20 %, l'animation du coup dure 20 % de moins). Le coup de bâton aussi (confirmé).
- Compagnon (Gaël, 21/12) : plus lent, il se déplace à peu près à la vitesse de Gron Gron, même quand il va chercher une pièce. Nouveau bonus dans son arbre : « plus rapide » à 100 pièces (confirmé). Son arbre : ramasser plus de pièces (2 puis 3), aller plus vite, et « ramène les objets » qui remplace « ramène la lance » (lance, os, objets au sol).
- Prix des cailloux (Gaël, 21/12) : chaque achat coûte 5 de plus que le précédent. Confirmé : 2e caillou 20, 3e 25, 4e 30, couteaux 35, 2e couteau 40, 3e 45, 4e 50 (v12 : 10, 10, 10, 20, 20, 20, 20). Couteaux = 3 fois les dégâts du caillou, soit 3 (déjà le cas en v12).
- Onglet dev de réglage des armes (nom, distance, jet ou non, dégâts, vitesse de l'objet, prix dans l'arbre) : confié au fil du bestiaire. Le jeu devra lire ces valeurs (comme BP pour les ennemis).
- Couteaux : un vrai dessin de couteau (aujourd'hui on dirait des cartouches). Portée de départ des couteaux : ~35 % de plus que les cailloux (réglable).
- Propulseur : débloqué par l'os (ramassé sur un squelette), 50 pièces, lance ×2 en portée et en dégâts.
- Branche de loin : après les couteaux, fronde puis arc.
- Branche massue : massue → massue à dents → hache polie (plus rapide) → gros marteau (étourdit les ennemis autour). Dégâts croissants.
- Règle : armes de près au moins +50 % de dégâts par rapport aux armes de loin du même niveau.
- Affichage : arbre 50 % plus petit ; infobulle au survol d'un rond (prix + effet).
- Lance oubliée dans un stage : elle réapparaît au stage suivant.

## v12.1 (codé le 21/12 soir)
Toutes les notes « Prochaine version » ci-dessus sont codées. Choix de Claude : prix fronde 60, arc 80, massue à dents 40, hache 60, marteau 80, propulseur 50 (réglables dans l'onglet Armes du bestiaire) ; ralenti appliqué en réduisant le déplacement (les minuteries d'attaque continuent) ; bébé tigre totalement caché dans l'herbe de G3 ; le compagnon rapporte la lance et le cœur du stage secret ; T-rex : recul 0,35 s à 90°, puis 2 s assommé, le rocher roule ~1,5 largeur ; Frogger : voies 19 px, bandes sûres 11 px, les animaux trop proches poussent celui de devant.

## Prochaine version (après v12.1, NE PAS CODER avant le go)
- Lance trouvée au nid (raccourci) = déjà acquise, rien à payer. Massue fabriquée à la carrière (chemin normal) = déjà acquise, rien à payer. L'autre arme reste à acheter. Le code v12.1 l'ajoute déjà aux achats (salles.js), mais Gaël voit encore un prix : bug à trouver (sauvegarde ? affichage du rond ?) et à corriger.
- Gaël a fait le prologue PAR LE RACCOURCI (nid) et voit quand même la lance payante dans l'arbre : bug confirmé à corriger.
- Affichage de l'arbre (Gaël, 21/12) : pour chaque branche, montrer le rond en cours (achat suivant, avec son prix) ET, plus loin sur la branche, un petit point grisé pour ce qui viendra juste après (un seul). Quand le rond en cours est acheté, il est absorbé : le point grisé devient le rond en cours et un nouveau point grisé apparaît. Ex. : Cailloux en cours → point grisé « Couteaux » une fois les cailloux finis. Pareil pour la lance et la massue. Si une branche se divise en deux, deux points grisés. Zone de l'arbre encore 50 % plus petite.

### Retours 21/12 22h20 (capture cahier/captures/arbre_fronde.png, NE PAS CODER)
- BUG : le rond de la branche cailloux affiche « Couteaux » alors que la prochaine étape est la fronde. brName affiche l'arme actuelle : il doit nommer l'étape à venir.
- Infobulle : retirer la ligne « Prix », déjà écrit sous le rond. Ajouter les dégâts infligés.
- Fronde 1, 2, 3 avant l'arc : chaque niveau tire 1, puis 2, puis 3 pierres d'un coup (en éventail).
- Prix validés (21/12 22h23) : fronde 60, 70, 80 ; arc 90 (réglables dans l'onglet Armes).
- Titres des 3 écrans (Gaël, 21/12 22h29) : sur deux lignes, « ARBRE DES COMPÉTENCES » puis, à la ligne, « ARMES », « GRON GRON » ou « COMPAGNON ». L'arbre entier doit être plus soigné (alignements, espacements, lisibilité), sans nouveau graphisme particulier.
- Durée de vie du compagnon (idée de Gaël, 21/12 22h32, à tester) : valable sur quelques chapitres seulement ; au chapitre 3 ou 4 il disparaît et un nouveau compagnon est à trouver ; on récupère l'ancien en refaisant sa mission (G3 du chapitre 1). Garder ou non : à essayer.
- Frise des âges (Gaël, 21/12 22h35) : mettre à jour la lignée d'armes du jeu avec l'arbre actuel (aujourd'hui elle passe de caillou à fronde sans les couteaux). Artifact + dépôt, version +1.

## v12.2 (codé le 21/12, nuit)
- Titres sur 2 lignes (`topBar(titre, sous-titre)`) : « ARBRE DES COMPÉTENCES » + ARMES / GRON GRON / COMPAGNON.
- Chaque branche : rond de l'achat suivant (son nom au-dessus, ou à gauche pour la branche du haut ; prix dessous ou à droite ; niveau n/N en petit), puis UN point grisé relié en pointillés (survol = ce qui vient ensuite, avec son prix). Les achats faits ne sont plus des points sur le trait. Positions resserrées (rond à ~70 px du centre au lieu de ~90, rayon 11).
- Bug « lance/massue payantes » : c'était le nom de la branche (« Lance », « Massue ») qui restait affiché alors que le rond vendait le propulseur ou la massue à dents. Le nom est maintenant celui de l'achat suivant.
- Infobulle : nom, effet, dégâts (onglet Armes), plus de ligne Prix.
- Fronde 1/2/3 : nœuds fronde, f2, f3 (60, 70, 80 : prix_plus 10 dans l'onglet Armes), arc 90.
- Compagnon : prix des achats = BP('bebe_tigre','prix'), pièces rapportées = pieces..pieces_max, vitesse = vitesse × vitesse_achat avec « Plus rapide », présent seulement jusqu'au chapitre dernier_chapitre (3) (`petOn`).

## v12.4 (codé le 24/12)
- Les armes ne sont plus dans `arbre.js` (TREE_W retiré) : `ouvrirArbre()` affiche `arbre-competences/index.html#dans-jeu` dans un cadre par-dessus le jeu. Fermeture : message `gg-jeu`, puis le jeu relit `gg_save` et `ggb_reglages`. Dans l'autre sens, l'arbre peut ouvrir le jeu (« Tester le jeu », `#dans-arbre`, message `gg-arbre`).
- `arbre-competences/fiches.js` : armes jouables (JOUABLE), améliorations (AMELIORE), règle des prix, champs de l'armurerie, valeurs proposées. Les armes jouables prennent leurs valeurs dans `bestiaire/donnees.js`.
- Étourdissement par arme : `etourdi`, `etourdi_force`, `etourdi_duree`, `etourdi_rayon` (moteur : `coupArme`, `etourdir`). Jamais sur les boss.
- Monnaie : `monnaie`, `prixTxt`, `drawCoins` (moteur).

## v12.5 (codé le 24/12)
- Lumière : torche → lampe frontale à huile → lampe frontale électrique → lampe sur l'arme (achats `lampe_huile`, `lampe_elec`, `lampe_arme`). La meilleure achetée donne le halo ; la lampe sur l'arme ajoute un faisceau vers la souris. Dessin : `darkDraw` dans `chapitre1.js`, valeurs `halo` et `faisceau` dans `bestiaire/donnees.js`.

## v12.6 (codé le 24/12)
- `moteur.js` : `arcId` (meilleur arc acheté), `lanceurId` (cailloux à sarbacane), `jetId` (arme des projectiles simples), `quiver` / `arrowsLeft`, `S.arrows` et `arrowStep` (vol, plantée dans l'ennemi, au sol, ramassée), `poisonStep`, `quiverHud`. Achats : `sarbacane`, `arc_comp`, `arc_long`, `arbalete`, `q2` à `q5`.
- `chapitre1.js`, `petStep` : modes `arrow` et `backA` du compagnon (il faut `cl`).

## v12.7 (codé le 24/12)
- `moteur.js` : 20 armes de contact dans `MW` (valeurs), `MA` (largeur du coup en degrés), `ME` (étourdissement d'origine). `dansCoup` décide qui est touché, `contactDraw` dessine l'arme, `ONDES` = armes sans lame (cyberattaque, micro-ondes, sonique), `meleeSon` = le bruit. L'identifiant d'achat est le même que celui de la fiche (`katana` / `arme_katana`), sauf `dents` = `arme_massue_dents`.
- Arme de contact portée : `mel` dans `gg_save` (bouton « Prendre en main » de l'arbre), sinon la dernière achetée (`meleeId`).
- Champ `angle` dans `extra` (bestiaire) et dans l'armurerie.

## v12.8 (codé le 24/12)
- `moteur.js` : armes de jet dans `RW` (valeurs) et `JN` (nombre en l'air), projectiles dans `S.jets`, `jetStep` (vol, retour, rebonds, touches) et `jetsDraw`. `TRAVERSE` = celles qui traversent, `REBONDS` = 4 pour le disque. Une même arme ne touche un ennemi qu'une fois par passage (`hits`, remis à zéro au retour ou au rebond).
- Arme de loin portée : `loin` dans `gg_save`, choisie dans l'arbre ; `LOIN` relie l'achat à la fiche. Vide = la meilleure du tronc (`arcId`, puis `lanceurId`).

## v13.0 (codé le 24/12)
- `arsenal.js` (chargé après `moteur.js`) : `TIRS` (48 armes à tirer, lancer ou poser), `JAVELOTS` (6 lances à ramasser), `ARMURES`, `COMPAGNONS`. `tirer` crée les projectiles (`S.tirs`), `tirsStep` les fait avancer, `boum` = explosion, `brule` = ennemi en feu, `S.feux` = flaques. `S.pret` = recharge des explosifs et du bras, à part.
- `gg_save` : `lan`, `feu`, `brs` en plus de `loin` et `mel` (arme portée de chaque sorte). `moteur.js` : `armure` (cœurs bleus, pas sauvegardés).
- Fiches : 54 armes ajoutées dans `bestiaire/donnees.js` et `JOUABLE` ; champs `plombs`, `feu`, `feu_duree`.
- `chapitre1.js` : `poseArmure` (protection sortie d'un pot, voir `pots.js`), dessin des compagnons. Arbre du compagnon : branche `cforme`.

## v14.0 (codé le 25/12, règles de Gaël du 25/12)
- `arbre-jeu.js` : petit arbre progressif (`SCREENS.tree`), « Mes armes » (`treeM`), pause (`metEnPause`, `reprendre`, `SCREENS.pause`), achat du 360° (`achat360`).
- Points de compilation : tableau `REGLES` = [case qui reste, armes absorbées, armes qui déclenchent, nom]. `caseDe(id)` donne la case d'une arme, `arbreVisible()` les cases à montrer, `placeArbre()` leur place (tout tient toujours à l'écran).
- `arbre-donnees.js` est fabriqué par `node arbre-competences/genere-arbre-jeu.js` : à relancer après tout changement de l'arbre, des icônes, des fiches ou du bestiaire (armes). Les réglages de l'armurerie sont relus par `BP`.
- `depense(n)` : toute dépense passe par là ; pendant un stage, elle baisse aussi les pièces rendues à la mort (`stageIn`).
- Page `arbre-competences/` = « Arbre des compétences de développement » (v11) : « Retour au jeu » toujours actif ; le bouton précédent du navigateur la ferme (`popstate`).
- Monnaie : `court` (950, 1K, 22,5K, 3M), `prixTxt`, `drawCoins` ; `monnaie`, argent et or supprimés.

## v14.1 (codé le 25/12, demandes de Gaël du 25/12)
- `tir360` et l'écran `achat360` sont supprimés : tir à 360° d'office. Une ancienne sauvegarde qui contient `tir360` marche toujours.
- Branche « Aimant » dans `TREE_P` (`aim1` à `aim5`) ; attraction dans `aimantPieces()` (moteur.js), appelée par tous les stages.
- `infoArme()` : informations au survol (prix du bestiaire, dégâts, portée, texte « effet »). `doubleClic(id)` : achat par double-clic, remis à zéro après chaque achat. Dans les arbres ronds, un clic choisit la branche (`choixGG`), le bouton ACHETER ou un double-clic achète.
- Couleurs `VERT`, `OR`, `GRIS` ; cases de 14 px, zone de clic plus large que le dessin (`c.h`), la plus proche gagne (`caseSous`).

## v14.5 (codé le 26/12, retours de Gaël)
- `mains` (moteur.js, dans `gg_save`) = les 2 armes portées [clic gauche, clic droit], noms de l'arbre. `lesMains()` donne les armes valables (et les choix par défaut), `porte(id, i)` en met une sur un clic, `porteAchat` place une arme achetée. `tenir(i)` (et `slotW(i)`) pose l'arme du clic i : ensuite `loinId`, `meleeId`, `lanceId`, `feuId` et `brasId` parlent d'elle. Toujours l'appeler juste avant de les lire.
- `equip`, `loin`, `mel`, `lan`, `feu`, `brs` : encore écrits pour les anciennes versions, qui partagent la même sauvegarde. Sans `mains`, ils servent à le reconstruire.
- Lances jetées : `S.lances` (liste, `k` = quelle lance) remplace `S.spearObj` dans les chapitres ; le vaisseau du prologue garde `S.spearObj`. Pierres : dégâts et portée lus avec `s.k`.
- `touche()` : ramassage sur toute la longueur du dessin. `resoud()` : murs et rochers ensemble, avec `S.murs` (limites de la salle) et `S.durs` (obstacles du décor). `contourne()` : glisser autour d'un rocher.
- La page `arbre-competences/` suit les mêmes règles (`mainsDe`, `prend`, `achatEnMain`).
