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
