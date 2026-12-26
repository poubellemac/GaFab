# Chapitre 5 : l'âge du fer (codé en v14.4, 25/12)

Gaël a laissé carte blanche (« Je te laisse me surprendre pour ce stage »). Tout ce qui suit est un choix de Claude, à confirmer.

## Carte en triskell : un village et trois branches
```
G3 sanglier    | M3 BOSS       | D3 source secrète
   géant       |    (grille)   |
G2 corbeaux    | M2 VILLAGE,   | D2 voie romaine
               |    départ     |
G1 mine (rats) | M1 clan rival | D1 camp romain
```
Les trois branches tournent dans le même sens autour du village : M2, G2, G3 ; M2, M1, G1 ; M2, D2, D1. On les fait dans l'ordre qu'on veut.

## Le forgeron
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

## Ennemis (valeurs réglables dans le bestiaire)
| Ennemi | PV | Dégâts | Attaque |
|---|---|---|---|
| Corbeau | 20 | 1 | Tourne en l'air au-dessus des rochers, croasse 0,6 s (trait rouge), plonge. Chipe jusqu'à 3 pièces au sol, les rend à sa mort |
| Rat de la mine | 14 | 1 | Rapide, zigzague |
| Sanglier géant | 140 | 2 | Vise 0,9 s, charge, rebondit une fois sur les bords. Sous la moitié de ses PV : deux rebonds et cinq mottes de boue. Un rocher l'assomme 2 s |
| Druide | 240 | 1 puis 2 | Voir le boss |

Les guerriers et les légionnaires sont les ennemis armés de l'arène (26, 34, 52 et 68 PV).
Pierres de la mine : deux toutes les 7 s, dont une là où est Gron Gron, annoncées 2,3 s par un cercle rouge (Gaël 26/12, v14.5). Les cercles sont à 94 px au moins l'un de l'autre : une roulade (48 px) ne finit jamais dans le cercle d'à côté. 1 dégât à Gron Gron, 12 aux rats.

## Boss : le druide aux trois visages
Trois formes de 80 PV. Un coup ne peut pas sauter une forme. Entre deux formes, 1,3 s de fumée : il ne blesse pas et ne prend pas de dégâts.
1. **L'homme** : serpe d'or qui revient vers lui, racines sous les pieds (3 cercles annoncés 1,95 s, écartés comme ceux de la mine, 1 dégât et ralenti 1,2 s, on peut sauter), puis il disparaît et réapparaît ailleurs.
2. **Le sanglier blanc** : charge avec deux rebonds (2 dégâts). Les menhirs l'assomment 2 s.
3. **Le grand corbeau** : cinq plumes noires en éventail (vitesse 120 au lieu de 150 depuis la v14.5), piqué (2 dégâts), et il appelle des corbeaux (2 à la fois au plus). Ils partent avec lui.

## Source sacrée (D3, secrète)
Une fois le druide vaincu, le gui du vieux chêne brille, à droite du cercle. Trois coups, avec n'importe quelle arme, ouvrent le tronc. Dedans : 20 pièces de 1 et 4 pièces de 10, une seule fois par sauvegarde (marqueur « sec5 »), et une eau qui rend tous les cœurs.

## Compagnon
Pas de nouveau compagnon : le bébé lion du chapitre 4 reste, avec son rugissement et ses achats.

## Pièces et protection
- Animaux et druide : valeur du bestiaire × 6 (corbeau et rat 6, sanglier 30, druide 60). Ennemis armés : 5, baliste 15, comme dans l'arène.
- En tout, environ 370 pièces, plus 60 dans la source. Objectif : 200 pièces. Temps : 15 min.
- Protection cachée dans un pot : la cotte de mailles, 2 cœurs bleus.

## Code
- `chapitre5.js` : tout le chapitre (carte `CARTE5`, `salle5`, `ferStep`, `villageStep`, `eboulStep`, `druideStep`, IA, dessins, décors `fond5`). Charger après `chapitre4.js`, avant `pots.js`.
- `chapitre1.js` : `e.vole` (passe au-dessus des rochers), `e.encaisse(e, d)` reçoit maintenant les dégâts, rocher `v:2` = menhir.
- `outils/chapitre5.py` : fabrique `images/decors_5.png` et `images/sprites_5.png`.
