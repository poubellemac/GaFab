# Chapitre 2 : hiver (codé en v12.3, 23/12)

Aujourd'hui (v12.2), le chapitre 2 est une copie exacte du chapitre 1. Gaël veut en faire un vrai nouveau chapitre (23/12).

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

## v14.1 (25/12/2026)
PV relevés à la demande de Gaël, pour suivre les armes du joueur (réglage « PV » ou « PV au chapitre N » du bestiaire). Loup 6, ours 18, rhinocéros 24, mammouth 30, mammouth blanc 60 (validés par Gaël, à ajuster après essai) ; tigre 18 (proposition de Claude).
