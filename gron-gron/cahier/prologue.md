# Module prologue (`prologue.js`)

## Enchaînement
Titre → histoire animée → jungle → falaise → (sortie du haut) vaisseau → cinématique → READY TO PLAY → résumé → arbre.
Passage secret : falaise → nid → vaisseau.

## Histoire animée (`story`, 22 s)
Clairière paisible : papillons, oiseaux, fleurs. La famille cueille des baies. Un vaisseau arrive et enlève la femme et les 2 enfants. Gron Gron lance sa lance de toutes ses forces : le vaisseau fume et s'écrase au loin. Gron Gron part à sa poursuite. Clic ou Espace : passer.

## Falaise (`st2`), vue de côté
- Paroi rocheuse sur toute la largeur, ciel en haut, gouffre en bas. Gravité 600 ; saut vy -262 (environ 57 px) ; double saut à vitesse fixe -170 (environ 77 px au maximum).
- Rebords (x début, x fin, y) : 0-150/256, 250-330/256, 110-230/214, 0-120/172, 260-384/172, 150-270/130, 240-315/88, 0-100/46, 185-260/46. Les rebords touchent les murs. S ou flèche bas : descendre d'un rebord. Chute dans le vide = mort.
- Les pierres traversent les rebords et ne rebondissent que sur les bords de l'écran.
- Oiseaux (1 PV) : arrivent tous par la droite, planent puis piquent sur Gron Gron.
- 2 trous à dino (x 170 au-dessus du rebord y 214, x 215 au-dessus du rebord y 130). Toutes les 10 s, un signal lumineux 2 s avant, puis une tête sort et croque à cet endroit pendant 0,6 s.
- **Tête tuée** (une pierre pendant qu'elle est sortie) : 1 pièce, compte comme monstre tué.
- **Passage secret** : tant qu'aucune nouvelle tête n'est ressortie (10 s), passer devant le trou d'une tête morte fait tomber dans le nid. Aucun signe visuel. Le résumé indique « passage secret trouvé ».
- Sortie : tout en haut de l'écran (3 flèches jaunes) → vaisseau.

## Cinématique finale
- Avec la lance : le boss sort ; Gron Gron lance sa lance et lui coupe le bras ; l'alien riposte et coupe le bras de Gron Gron ; l'alien est téléporté ; le vaisseau s'envole ; Gron Gron s'écroule ; le bras alien se soude à lui : il devient immortel.
- Sans la lance (boss vaincu) : l'alien coupe le bras de Gron Gron, Gron Gron lui coupe le bras avec une pierre taillée, puis même fin.
- Écran READY TO PLAY, puis clic → résumé du chapitre.

## v11 : deux chemins
1. Stage 1, la clairière (vue du dessus) : petits dinos cracheurs, en vagues de 1, 2 et 3. Le dernier lâche le **bâton**, qui ouvre la porte du haut.
2. Stage 2, la falaise (vue de côté) :
   - **Chemin secret** : tuer une tête de dino, puis passer sur son trou avant qu'une nouvelle tête sorte. On arrive au **nid** (oiseau géant), on y récupère la **lance**, puis on passe devant le vaisseau.
   - **Chemin normal** : la sortie du haut mène au stage 3.
3. Stage 3, le marais (vue du dessus, mares, pas de rochers) : crocodiles à 3 PV, en vagues de 1, 2 et 3.
   - Toutes les 2 à 3,5 s, un crocodile plonge pendant 2,5 s. Il devient alors invisible et intouchable, nage 2,2 fois plus vite vers Gron Gron, et des bulles bleues montrent où il passe.
   - Il ne mord que quand il est sorti de l'eau. Le dernier lâche le **lien**.
4. Stage 4, la carrière (sol gris, 3 rochers) : dinos cracheurs à 3 PV, en vagues de 2, 3 et 4 (9 en tout). Le dernier lâche la **pierre taillée**. Quand on la ramasse, le message « LA LANCE EST LÀ ! (2e arme) » s'affiche, et la lance est prête pour le vaisseau.
5. Devant le vaisseau : 2 vagues de 3 petits gris. **Le boss n'est plus combattu au prologue** : après les gris, la cinématique de la lance se lance directement (bras coupés, bras alien soudé). Puis READY TO PLAY, le résumé et l'arbre.
- Au prologue, Gron Gron ne lance qu'**un caillou à la fois** : il doit attendre que le caillou en vol disparaisse avant d'en lancer un autre.
- Code : `startStage(kind)` avec `kind` = `jungle`, `marais` ou `carriere`. Les variantes sont dans `salles.js` (`STG`, `ITEMS`, `groundLayer`, `spawnCroc`, `crocStep`, `drawCroc`). L'enchaînement est dans `CHAPTERS[0].next` de `prologue.js`.
- Boutons de test sous le jeu : Stage 1 (clairière), Stage 2 (falaise), Stage 3 (marais), Stage 4 (carrière), Nid (secret), Frise des âges (ouvre la frise dans un nouvel onglet), Vaisseau.

## v11.1
- Sous l'eau, les crocodiles nagent 2 fois moins vite : 1,1 fois leur vitesse de marche, au lieu de 2,2.
- Sortie des salles vues du dessus : un petit escalier de pierre tout simple (`doorSprite`) remplace la porte en bois. L'ancien dessin est gardé dans `oldDoorSprite`.

## Prochaine version (décidé le 21/12, pas encore codé)
- Écran titre : afficher les touches (ZQSD ou flèches, Espace pour sauter).
- Prologue : un seul saut (pas de double saut), un seul caillou à la fois, pas de roulade. Une option sous le jeu permet de l'activer pour tester. Ailleurs, la roulade s'achète dans l'arbre du personnage.
- Bâton (trouvé à la fin de la clairière) : utilisable au clic droit à partir de la falaise, y compris sur la falaise. Coup en arc, 1 dégât.
- Carrière : en ramassant la pierre, une petite animation montre bâton + lien + pierre = **massue** (« La massue est là ! »). La massue remplace le bâton au clic droit (3 dégâts).
- Devant le vaisseau : l'intro affiche « Avec la massue » ou « Avec la lance ». Par le chemin normal (massue), après les petits gris, combat obligatoire contre le grand gris (20 PV), puis l'ancienne cinématique. Par le raccourci du nid (lance), cinématique sans combat.
- **Règle générale des pièces (tout le jeu)** : les pièces gagnées pendant un stage ne comptent qu'une fois le stage terminé. Si Gron Gron meurt, il repart avec le nombre de pièces qu'il avait en entrant dans le stage. Cette règle remplace celle du 16/12, où les pièces étaient gardées à la mort.
- Falaise : **seule la tête du bas** (trou en x 170, y 214) ouvre le passage secret quand on la tue. La tête du haut ne l'ouvre pas : il n'y a qu'un seul passage secret.

## Écran de progression des chapitres (décidé le 21/12, pas encore codé)
Modèle donné par Gaël : l'écran de progression de *We March as One* (capture dans les fichiers du projet : `gron-gron/modele_progression_gael.png`).
- Fin d'un chapitre : la page de résumé, puis un bouton **« Suivant »**.
- « Suivant » ouvre l'écran de progression :
  - à gauche, la liste des chapitres (Prologue, Chapitre 1, etc.) ;
  - à droite, le détail du chapitre sélectionné : meilleur temps, pièces récupérées, passage secret trouvé ou non, et les **objectifs**.
- Objectifs (exemples) : 40 pièces gagnées grâce aux rebonds ; passage secret trouvé ; chapitre fini en moins de 5 minutes.
  - Un objectif réussi affiche une petite icône (couronne, etc.).
  - Un objectif pas encore réussi est grisé, pour voir ce qui reste à faire.
- Boutons de cet écran : **démarrer** le chapitre suivant, **Upgrades** (ouvre l'arbre des compétences), **Rejouer** le chapitre sélectionné pour améliorer ses stats.
- Les records et objectifs sont gardés dans le navigateur, comme les pièces.
- **Objectifs, identiques pour tous les chapitres** (précisé le 21/12) :
  1. **Temps** : finir le chapitre en moins de N minutes (5 min pour le prologue).
  2. **Pièces** : atteindre un nombre de pièces (par exemple 40 grâce aux rebonds).
  3. **Stage bonus** : avoir trouvé le passage secret.
  4. **Anachronie** : finir le chapitre avec une arme qui n'est pas de la bonne époque.
  5. **Compagnon** (seulement s'il y en a un dans le chapitre) : l'avoir trouvé. Si l'objectif reste grisé, le joueur sait qu'il a raté le compagnon et peut rejouer pour le chercher.
- **Meilleurs scores** : on garde le meilleur résultat de chaque chapitre (temps, pièces, objectifs réussis). En HTML, ils sont gardés dans le navigateur (`localStorage`), comme les pièces. Ils sont donc perdus si on change de navigateur ou si on vide ses données. **Pour la version « en dur » (Godot)** : prévoir un vrai fichier de sauvegarde, puis une sauvegarde en ligne (Supabase).
- **Cœurs** (21/12) : au prologue, tous les ennemis font perdre 1 cœur.

## v12 (21/12/2026) : codé
Tout ce qui est dans « Prochaine version » ci-dessus est codé : 1 saut, 1 caillou, pas de roulade (option « Roulade (test) » sous le jeu), bâton au clic droit dès la sortie du stage 1 (1 dégât, falaise comprise), fabrication de la massue à la fin de la carrière (3 dégâts), seule la tête du bas ouvre le secret, grand gris obligatoire sans la lance, cœurs, pièces du stage perdues à la mort, minuteur en option (désactivé), touches affichées sur l'écran titre, résumé → Suivant → écran de progression.
Prologue → arbre : la lance trouvée au nid est acquise dans l'arbre ; la massue fabriquée aussi. Sinon chacune coûte 20 pièces.

## Notes du 21/12 soir
- Fin du prologue : un clic n'importe où = Suivant. On garde ce fonctionnement (Gaël).
