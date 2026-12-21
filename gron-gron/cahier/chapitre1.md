# Module chapitre 1 (`chapitre1.js`) – v10.1
- Reprend les **3 premiers stages d'origine** (v1 à v3). Pas de falaise, pas de nid, pas de boss.
  1. Stage 1, jungle (« La clairière ») : 6 raptors à 1 PV, en 3 vagues (1, puis 2, puis 3). Ils crachent comme les dinos du prologue.
  2. Stage 2, jungle : 6 raptors à 3 PV, mêmes vagues.
  3. Stage 3, devant le vaisseau : aliens verts à 5 PV, en 2 vagues de 3 (la 2e sort quand il n'en reste qu'un de la 1re). Ils visent 1 s, puis tirent un laser sur la moitié de la salle.
- Pas de porte ni d'objet de fin : une salle vidée affiche « Salle vidée ! », puis on passe au stage suivant au bout de 1,6 s.
- Fin du stage 3 : « Les petits gris sont vaincus ! », puis le résumé du chapitre, puis l'arbre.
- Gron Gron part avec les **cailloux et la lance**. Il porte 2 armes (clic gauche et clic droit), choisies dans l'arbre des armes. Ses capacités sont celles achetées dans l'arbre du personnage.
- Variables du chapitre : `st` (numéro du stage jungle, 1 ou 2) et `dinoHp` (1, puis 3).
- Dessins propres au chapitre (clé `art`, qui remplace le sprite du prologue) :
  - raptor : 20×16 px, vu de 3/4 comme les dinos du prologue. Orange avec des rayures, ventre clair, griffes. 2 images de marche, plus une image gueule ouverte quand il vise.
  - alien vert : 12×12 px, grosse tête verte à 3 yeux, combinaison grise avec ceinture jaune.
- Crachats recolorés en orange (clé `skin`).

## v11.1
- Entre les stages : quand la salle est vidée, l'escalier apparaît en haut (« Salle vidée ! Prends l'escalier en haut. »). On passe au stage suivant en le montant, et non plus automatiquement.
- Le stage 3 se passe au **volcan** (`volcanoRoom` dans `chapitre1.js`, clés `room` et `roomName` du chapitre), et plus devant le vaisseau :
  - ciel rouge et volcan qui fume ;
  - grotte au pied du volcan, d'où sortent les aliens verts ;
  - sol de roche sombre et rivières de lave sur les côtés (décor).

## Prochaine version (décidé le 21/12, pas encore codé)
- Dans un chapitre, quand on revient dans un stage déjà terminé, la salle est vide : il n'y a pas de combat à refaire et la sortie est déjà ouverte. La règle vaut pour le chapitre 1 et les suivants.
- **Cœurs** (21/12) : les ennemis plus petits que Gron Gron font perdre 1 cœur, les plus gros 2 cœurs. Le passage secret mène à un stage secret qui rapporte 1 cœur de plus.
- **Corps des gros ennemis** (21/12, prologue et chapitre 1, lecture confirmée par Gaël) :
  - un ennemi plus grand que Gron Gron laisse son corps au sol quand il meurt ;
  - si l'on sort du stage puis qu'on y revient, un squelette remplace le corps ;
  - quand on refait le chapitre, tout est remis à zéro : plus de corps ni de squelettes.
  - Exception : pas de corps ni de squelette pour l'oiseau géant du nid au prologue, puisqu'on n'y retourne jamais.
