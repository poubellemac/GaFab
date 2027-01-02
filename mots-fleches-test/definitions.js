// Petites définitions, une ligne par mot : mot français (comme dans mots.js)|définition en français|définition en anglais.
// Le jeu montre celle qui est dans la langue du mot affiché. Un mot sans ligne ici n'a simplement pas de lien.
const DEFINITIONS = `
un|Le premier nombre quand on compte.|The first number when you count.
deux|Le nombre de mains que l'on a.|The number of hands you have.
trois|Le nombre de côtés d'un triangle.|The number of sides of a triangle.
quatre|Le nombre de roues d'une voiture.|The number of wheels on a car.
cinq|Le nombre de doigts d'une main.|The number of fingers on one hand.
sept|Le nombre de jours dans une semaine.|The number of days in a week.
huit|Le nombre de pattes d'une araignée.|The number of legs a spider has.
neuf (chiffre)|Dix moins un.|Ten minus one.
dix|Le nombre de doigts des deux mains.|The number of fingers on two hands.
cent|Dix fois dix.|Ten times ten.
mille|Dix fois cent.|Ten times one hundred.
rouge|La couleur du sang et des tomates.|The colour of blood and tomatoes.
bleu|La couleur d'un ciel sans nuages.|The colour of the sky on a nice day.
vert|La couleur de l'herbe.|The colour of grass.
jaune|La couleur du citron et du soleil.|The colour of lemons and the sun.
noir|La couleur de la nuit et du charbon.|The colour of night and coal.
blanc|La couleur de la neige et du lait.|The colour of snow and milk.
gris|Un mélange de noir et de blanc.|A mix of black and white.
rose (couleur)|Un mélange de rouge et de blanc.|A mix of red and white.
marron|La couleur du chocolat.|The colour of chocolate.
chien|Un animal de la maison qui aboie.|A pet that barks.
chat|Un animal de la maison qui miaule.|A pet that says "meow".
cheval|Un grand animal que l'on monte avec une selle.|A big animal that you can ride.
vache|L'animal de la ferme qui donne du lait.|A farm animal that gives milk.
cochon|L'animal de la ferme qui donne le jambon.|A pink farm animal with a curly tail.
oiseau|Un animal avec des plumes et des ailes.|An animal with feathers and wings.
poisson|Un animal qui vit et respire dans l'eau.|An animal that lives and swims in water.
souris|Un tout petit animal que le chat chasse.|A very small animal that cats chase.
lapin|Un petit animal à longues oreilles qui aime les carottes.|A small animal with long ears that likes carrots.
canard|Un oiseau qui nage sur les étangs et dit « coin coin ».|A bird that swims on ponds and says "quack".
mouton|L'animal qui donne la laine.|A farm animal that gives wool.
ours|Un gros animal poilu qui aime le miel.|A big furry animal that loves honey.
loup|Un animal sauvage qui ressemble à un chien.|A wild animal that looks like a big dog.
singe|Un animal qui grimpe aux arbres et mange des bananes.|An animal that climbs trees and eats bananas.
poule|L'animal de la ferme qui pond des œufs.|A farm bird that lays eggs.
père|Le papa, l'homme qui a des enfants.|A man who has children, a dad.
mère|La maman, la femme qui a des enfants.|A woman who has children, a mum.
frère|Un garçon qui a les mêmes parents que vous.|A boy who has the same parents as you.
soeur|Une fille qui a les mêmes parents que vous.|A girl who has the same parents as you.
fils|L'enfant garçon de quelqu'un.|Someone's male child.
fille (enfant de)|L'enfant de quelqu'un, mais pas un garçon.|Someone's female child.
fille|Une jeune personne qui deviendra une femme.|A young person who will become a woman.
garçon|Une jeune personne qui deviendra un homme.|A young person who will become a man.
homme|Un adulte, comme un père ou un oncle.|An adult male person.
femme|Une adulte, comme une mère ou une tante.|An adult female person.
enfant|Une personne qui n'est pas encore adulte.|A young person, not yet an adult.
bébé|Un enfant qui vient de naître.|A very young child who cannot walk yet.
ami|Quelqu'un que l'on aime bien et avec qui on sort.|A person you like and enjoy being with.
oncle|Le frère de votre père ou de votre mère.|The brother of your father or mother.
tante|La sœur de votre père ou de votre mère.|The sister of your father or mother.
mari|L'homme avec qui une femme est mariée.|The man a woman is married to.
épouse|La femme avec qui un homme est marié.|The woman a man is married to.
roi|L'homme qui porte la couronne d'un pays.|A man who rules a country and wears a crown.
reine|La femme qui porte la couronne d'un pays.|A woman who rules a country and wears a crown.
tête|La partie du corps où se trouvent les yeux et le cerveau.|The top part of your body, above the neck.
main|Elle est au bout du bras et a cinq doigts.|It is at the end of your arm and has five fingers.
pied|On le met dans une chaussure.|You put it in a shoe.
bras|Il va de l'épaule à la main.|It goes from your shoulder to your hand.
jambe|On en a deux pour marcher.|You have two of them to walk.
oeil|Il sert à voir.|You see with it.
nez|Il sert à sentir les odeurs.|You smell with it.
bouche|Elle sert à manger et à parler.|You eat and speak with it.
oreille|Elle sert à entendre.|You hear with it.
dent|Elle est blanche et sert à mâcher.|It is white, in your mouth, and helps you bite.
cheveux|Ils poussent sur la tête.|It grows on your head.
dos|L'arrière du corps, entre le cou et les fesses.|The part of your body you cannot see, behind you.
coeur|Il bat dans la poitrine.|It beats in your chest.
doigt|Il y en a cinq à chaque main.|There are five of them on each hand.
genou|Il se plie au milieu de la jambe.|The middle part of your leg, where it bends.
visage|L'avant de la tête, avec les yeux, le nez et la bouche.|The front of your head, with eyes, nose and mouth.
cou|Il relie la tête au corps.|It joins your head to your body.
pain|On l'achète à la boulangerie.|Food made from flour. You use it for sandwiches.
eau|On la boit et elle coule du robinet.|You drink it and wash with it.
lait|La boisson blanche que donne la vache.|A white drink that comes from cows.
vin|Une boisson alcoolisée faite avec du raisin.|An alcoholic drink made from grapes.
bière|Une boisson alcoolisée avec de la mousse.|An alcoholic drink with foam, popular in pubs.
thé|Une boisson chaude que les Anglais adorent.|A hot drink that English people love.
café|Une boisson chaude et noire du matin.|A hot black drink that wakes you up.
beurre|On l'étale sur les tartines.|It is yellow and you put it on bread.
fromage|Il est fait avec du lait, comme le camembert.|A food made from milk, like cheddar.
oeuf|La poule le pond.|A hen lays it.
viande|Le bœuf et le porc en sont.|Food that comes from animals, like beef.
poulet|Une volaille que l'on mange souvent rôtie.|A farm bird that people often eat roasted.
riz|De petits grains blancs très mangés en Asie.|Small white grains eaten a lot in China.
sel|Il est blanc, vient de la mer et donne du goût.|It is white, comes from the sea and gives taste.
sucre|Il est blanc et doux, on en met dans le café.|It is white and sweet. You put it in coffee.
pomme|Le fruit rouge ou vert de la tarte normande.|A round red or green fruit that grows on trees.
poire|Un fruit vert ou jaune, plus large en bas.|A green or yellow fruit, wider at the bottom.
citron|Un fruit jaune très acide.|A yellow fruit that tastes very sour.
cerise|Un petit fruit rouge avec un noyau.|A small round red fruit with a stone inside.
fraise|Un fruit rouge que l'on mange avec de la chantilly.|A soft red fruit, often eaten with cream.
gâteau|Un dessert avec des bougies à l'anniversaire.|A sweet food you eat on your birthday.
soupe|Un plat liquide et chaud.|A hot liquid food, eaten from a bowl.
légume|Une plante que l'on mange, comme le haricot.|A plant you eat, like a potato or a bean.
carotte|Un légume orange et long.|A long orange vegetable.
oignon|Le légume qui fait pleurer quand on le coupe.|It makes you cry when you cut it.
repas|Le déjeuner en est un.|Breakfast and lunch are examples of it.
dîner|Ce que l'on mange le soir.|The food you eat in the evening.
jambon|De la viande de porc, souvent en tranches.|Pink meat from a pig, often in sandwiches.
maison|Un bâtiment où vit une famille.|A building where a family lives.
porte|On l'ouvre pour entrer dans une pièce.|You open it to go into a room.
fenêtre|On regarde dehors à travers elle.|You look outside through it.
mur|Il y en a quatre autour d'une pièce.|A room usually has four of them around it.
toit|Il couvre la maison.|It covers the top of a house.
chambre|La pièce où l'on dort.|The room where you sleep.
cuisine|La pièce où l'on prépare les repas.|The room where you cook.
jardin|L'endroit où l'on fait pousser des fleurs près de la maison.|A place with grass and flowers next to a house.
lit|On dort dedans.|You sleep in it.
chaise|On s'assoit dessus.|You sit on it.
lampe|Elle éclaire une pièce.|You turn it on when it is dark.
clé|Elle ouvre une serrure.|A small metal thing that opens a door.
tapis|Un grand tissu épais posé sur le sol.|A thick soft cover on the floor.
horloge|Elle donne l'heure sur le mur.|It hangs on the wall and tells the time.
miroir|On se regarde dedans.|You see yourself in it.
savon|On se lave les mains avec.|You wash your hands with it.
verre (à boire)|On boit de l'eau dedans.|You drink water from it, and you can see through it.
tasse|On boit le café dedans.|You drink tea or coffee from it.
assiette|On met la nourriture dessus.|A flat dish. You put your food on it.
couteau|Il sert à couper la viande.|You cut meat with it.
fourchette|Elle a des dents et sert à piquer les aliments.|You eat with it. It has three or four points.
cuillère|On mange la soupe avec.|You eat soup with it.
bouteille|Le vin est vendu dedans.|Wine is sold in it.
voiture|Un véhicule à quatre roues pour la famille.|It has four wheels and you drive it.
vélo|Il a deux roues et des pédales.|It has two wheels and no motor.
avion|Il vole et transporte des passagers.|It flies and carries people.
bateau|Il avance sur l'eau.|It travels on water.
camion|Un gros véhicule qui transporte des marchandises.|A big vehicle that carries goods.
route|Les voitures roulent dessus entre deux villes.|Cars drive on it from town to town.
rue|En ville, elle a un nom et des maisons des deux côtés.|A road in a town, with houses on both sides.
ville|Plus grande qu'un village.|A place with many houses, bigger than a village.
pays|La France en est un.|France is one.
gare|L'endroit où l'on prend le train.|The place where you take a train.
pont|Il permet de passer au-dessus d'une rivière.|You use it to cross a river.
école|Les enfants y apprennent à lire.|Children go there to learn.
église|Un bâtiment où l'on va à la messe.|A building where Christians pray.
magasin|Un endroit où l'on achète des choses.|A place where you buy things.
banque|On y garde son argent.|A place that keeps your money.
livre|Il a des pages et on le lit.|It has pages and you read it.
stylo|On écrit avec, il contient de l'encre.|You write with it. It has ink inside.
crayon|On écrit avec et cela s'efface à la gomme.|You draw with it. You can rub it out.
papier|On écrit dessus et on en fait des livres.|You write on it. Books are made of it.
lettre|On la met dans une enveloppe.|You put it in an envelope and post it.
mot|Une phrase en contient plusieurs.|A sentence is made of several of them.
nom|Il sert à vous appeler, il est sur votre carte d'identité.|What people call you.
jeu|Les échecs en sont un.|Chess is one. You play it for fun.
balle|Un objet rond que l'on lance.|A round thing you throw, kick or hit.
poupée|Un jouet qui ressemble à un bébé.|A toy that looks like a baby or a child.
cadeau|On l'offre à un anniversaire.|You give it to someone on their birthday.
argent (monnaie)|On paie avec.|You use it to buy things.
sac|On y met ses affaires pour les porter.|You carry your things in it.
boîte|Elle est souvent en carton et a un couvercle.|It is often made of cardboard, with a lid.
chapeau|On le porte sur la tête.|You wear it on your head.
chemise|Un vêtement à boutons, avec un col.|You wear it on your upper body. It has buttons.
robe|Un vêtement de femme d'une seule pièce.|A piece of clothing for women, in one piece.
jupe|Un vêtement de femme qui part de la taille.|Women wear it. It hangs from the waist.
manteau|On le met dehors quand il fait froid.|You wear it outside when it is cold.
chaussure|On la porte au pied.|You wear it on your foot.
chaussette|On la met entre le pied et la chaussure.|You wear it between your foot and your shoe.
gant|On le met à la main quand il fait froid.|You wear it on your hand when it is cold.
bague|Un bijou que l'on porte au doigt.|A piece of jewellery you wear on your finger.
soleil|Il brille le jour et nous réchauffe.|It shines during the day and keeps us warm.
lune|Elle brille la nuit et change de forme.|It shines at night. Men walked on it in 1969.
étoile|Un petit point brillant dans le ciel, la nuit.|A small bright point in the sky at night.
ciel|Les nuages et les avions y sont.|It is above us, with the clouds.
mer|Une grande étendue d'eau salée.|A very large area of salt water.
plage|Un endroit avec du sable où l'on se baigne.|A place with sand where you can swim.
île|Une terre entourée d'eau.|Land with water all around it.
montagne|Le Mont-Blanc en est une.|Everest is one.
rivière|L'eau y coule jusqu'à un fleuve.|A long line of water that goes to the sea.
lac|De l'eau douce entourée de terre.|Water with land all around it.
forêt|Un endroit plein d'arbres.|A place full of trees.
arbre|Il a un tronc, des branches et des feuilles.|A tall plant with a trunk and branches.
fleur|La rose et la tulipe en sont.|A rose is one. It smells good.
feuille (d'arbre)|Elle est verte et tombe en automne.|It is green and falls from the tree in autumn.
herbe|Elle est verte et les vaches la mangent.|It is green and cows eat it.
pierre|Un morceau de roche.|A small hard piece of rock.
feu|Il brûle et fait de la fumée.|It is hot, it burns and makes smoke.
pluie|L'eau qui tombe des nuages.|Water that falls from the clouds.
neige|Elle tombe en hiver, blanche et froide.|It is white and cold and falls in winter.
vent|L'air qui bouge et pousse les bateaux à voile.|Air that moves. It pushes sailing boats.
nuage|Il est blanc ou gris et apporte la pluie.|It is white or grey, in the sky, and brings rain.
terre|La planète où nous vivons.|The planet we live on.
jour|Il dure vingt-quatre heures.|It lasts twenty-four hours.
nuit|Le moment où il fait noir et où l'on dort.|The time when it is dark and you sleep.
matin|Le début de la journée.|The first part of the day.
soir|La fin de la journée, avant la nuit.|The end of the day, before the night.
semaine|Elle dure sept jours.|It lasts seven days.
mois|Il y en a douze dans une année.|There are twelve of them in a year.
année|Elle dure douze mois.|It lasts twelve months.
heure|Elle dure soixante minutes.|It lasts sixty minutes.
aujourd'hui|Le jour où nous sommes.|This day, not yesterday.
demain|Le jour après celui-ci.|The day after this one.
hier|Le jour avant celui-ci.|The day before this one.
lundi|Le premier jour de la semaine de travail.|The first working day of the week.
mardi|Le jour après lundi.|The second working day of the week.
jeudi|Le jour avant vendredi.|The day before Friday.
vendredi|Le dernier jour de la semaine de travail.|The last working day of the week.
samedi|Le premier jour du week-end.|The first day of the weekend.
dimanche|Le jour de la messe et du repos.|The second day of the weekend.
été (saison)|La saison la plus chaude.|The hottest season.
hiver|La saison la plus froide.|The coldest season.
printemps|La saison où les fleurs repoussent.|The season when flowers start to grow.
automne|La saison où les feuilles tombent.|The season when the leaves fall.
avril|Le quatrième mois, celui des poissons en papier.|The fourth month of the year.
mai|Le mois du muguet.|The fifth month of the year.
juin|Le mois où commence l'été.|The sixth month of the year.
juillet|Le mois de la fête nationale française.|The seventh month of the year.
août|Le mois où beaucoup de Français sont en vacances.|The eighth month of the year.
oui|Le contraire de non.|You say it when you agree.
non|Le contraire de oui.|You say it when you do not agree.
bonjour|On le dit quand on rencontre quelqu'un.|You say it when you meet someone.
merci|On le dit quand on reçoit quelque chose.|You say it when someone gives you something.
et|Il relie deux choses : toi ... moi.|It joins two things: you ... me.
ou|Il propose un choix : thé ... café ?|It gives a choice: tea ... coffee?
avec|Le contraire de sans.|The opposite of without.
dans|À l'intérieur de quelque chose.|Not out, but inside something.
sur|Le livre est posé ... la table.|The book is ... the table.
sous|Le chat dort ... le lit, on ne le voit pas.|Below something: the cat is ... the bed.
ici|À l'endroit où je suis.|In this place, not there.
il|On le dit pour parler d'un homme.|You use this word for a man: ... is my father.
elle|On le dit pour parler d'une femme.|You use this word for a woman: ... is my mother.
nous|Vous et moi ensemble.|You and I together.
grand|Le contraire de petit.|The opposite of small.
petit|Le contraire de grand.|The opposite of big.
court (pas long)|Le contraire de long.|The opposite of long.
bon|Le contraire de mauvais.|The opposite of bad.
mauvais|Le contraire de bon.|The opposite of good.
beau|Très agréable à regarder, comme un coucher de soleil.|Very nice to look at.
joli|Agréable à regarder, mignon.|Nice to look at, like a flower or a small house.
chaud|Le contraire de froid.|The opposite of cold.
froid|Le contraire de chaud.|The opposite of hot.
nouveau|Le contraire d'ancien.|The opposite of old, just bought or just made.
vieux|Le contraire de jeune.|The opposite of young.
jeune|Le contraire de vieux.|The opposite of old, for a person.
heureux|Content, plein de joie.|How you feel when life is good.
triste|On l'est quand on a envie de pleurer.|How you feel when you want to cry.
facile|Le contraire de difficile.|Not difficult at all.
rapide|Il va vite, comme une voiture de course.|Moving quickly, like a racing car.
lent|Comme un escargot ou une tortue.|Not quick, like a snail.
plein|On ne peut plus rien y mettre.|You cannot put anything more in it.
vide|Il n'y a rien dedans.|There is nothing inside.
riche|Il a beaucoup d'argent.|Having a lot of money.
pauvre|Il n'a pas beaucoup d'argent.|Having very little money.
gentil|Il aide les autres et ne fait pas de mal.|Nice to other people, always ready to help.
propre|Il vient d'être lavé.|Just washed.
sale (pas propre)|Il faut le laver.|It needs to be washed.
haut|Loin du sol, comme une montagne.|Far from the ground, like a mountain.
fort|Il peut porter des choses lourdes.|Able to carry heavy things.
être|Je suis, tu es, il est.|I am, you are, he is.
avoir|Posséder : j'ai, tu as, il a.|To own something: I ..., he has.
aller|Se rendre quelque part.|To move to another place, to leave from here.
venir|Se rapprocher de celui qui parle.|To move here, to the person who speaks.
manger|On le fait à table, avec une fourchette.|You do it with food.
boire|On le fait avec un verre d'eau.|You do it with water when you are thirsty.
dormir|On le fait la nuit, les yeux fermés.|You do it at night, with your eyes closed.
voir|On le fait avec les yeux.|You do it with your eyes.
dire|Exprimer quelque chose avec des mots.|To use words: "What did you ...?"
faire|Fabriquer ou accomplir quelque chose.|To make or complete an action, like your homework.
lire|On le fait avec un livre.|You do it with a book.
écrire|On le fait avec un stylo.|You do it with a pen.
parler|Utiliser sa voix pour s'exprimer.|To talk, to use your voice.
écouter|On le fait avec les oreilles, pour la musique.|You do it with music or the radio.
ouvrir|Le contraire de fermer.|The opposite of to close.
fermer|Le contraire d'ouvrir.|The opposite of to open.
donner|Offrir quelque chose à quelqu'un.|To hand something to another person, like a present.
prendre|Attraper avec la main et garder.|To get something with your hand. The opposite of to give.
jouer|S'amuser, comme les enfants.|To have fun with a game or a toy.
courir|Aller très vite avec ses jambes.|To move very fast on your legs.
marcher|Avancer à pied, sans se presser.|To move on foot, not fast.
nager|Avancer dans l'eau avec les bras et les jambes.|To move in water with your arms and legs.
chanter|Faire de la musique avec sa voix.|To make music with your voice.
danser|Bouger son corps sur la musique.|To move your body to music.
aimer|Avoir de l'amour pour quelqu'un.|To like someone very, very much.
acheter|Payer pour avoir quelque chose.|To get something with money.
vendre|Donner quelque chose contre de l'argent.|To give something for money.
travailler|Faire son métier.|To do a job.
aider|Rendre service à quelqu'un.|To do something useful for someone.
rire|On le fait quand une blague est drôle.|You do it when something is funny.
pleurer|On le fait quand on est triste, avec des larmes.|You do it when you are sad, with tears.
laver|Rendre propre avec de l'eau.|To make clean with water.
couper|On le fait avec un couteau ou des ciseaux.|You do it with a knife.
aile|L'oiseau en a deux pour voler.|A bird has two of them to fly.
aiguille|Fine et pointue, elle sert à coudre.|A thin sharp tool used for sewing.
allumette|Un petit bout de bois qui sert à faire du feu.|A small stick used to start a fire.
âme|La partie de nous qui ne mourrait jamais, selon les religions.|The part of a person that religions say never dies.
âne|Un animal à longues oreilles, plus petit que le cheval.|An animal like a small horse with long ears.
ange|Il a des ailes et vit au paradis.|It has wings and lives in heaven.
anniversaire|On le fête chaque année avec un gâteau.|You celebrate it every year with a cake.
arrêt|L'endroit où le bus prend les voyageurs.|The place where a bus lets people get on.
avocat (métier)|Il défend les gens au tribunal.|A person who defends you in court.
abeille|L'insecte qui fait le miel.|An insect that makes honey.
agneau|Le petit du mouton.|A young sheep.
araignée|Elle a huit pattes et tisse une toile.|It has eight legs and makes a web.
ascenseur|Il monte et descend dans les immeubles.|A machine that takes you up and down in a building.
barbe|Les poils sur le menton d'un homme.|Hair on a man's chin.
bois (matière)|La matière des arbres et des meubles.|The material that comes from trees.
bord|La limite d'une table ou d'un lac.|The outside limit of something, like a table.
bouton|Il sert à fermer une chemise.|A small round thing that closes a shirt.
brouillard|Un nuage au sol qui empêche de voir loin.|A thick cloud near the ground. It is hard to see in it.
bruit|Un son fort ou désagréable.|A loud or unpleasant sound.
bureau (meuble)|La table sur laquelle on travaille.|A table where you work or study.
bureau (lieu)|L'endroit où travaillent les employés.|A place where people work with computers.
but (football)|Le ballon entre dans la cage et la foule crie.|What you score when the ball goes into the net.
cadre|Il entoure un tableau ou une photo.|It goes around a picture on the wall.
cave|La pièce sous la maison où l'on garde le vin.|A room under a house, often used for wine.
ceinture|Elle tient le pantalon.|It holds up your trousers.
cerf|Un animal de la forêt qui porte des bois sur la tête.|A forest animal with branches on its head. Bambi is one.
cerveau|Il est dans la tête et sert à penser.|It is inside your head and you think with it.
champ|Un terrain où l'on cultive le blé.|A piece of land where farmers grow plants.
chanson|De la musique avec des paroles.|Music with words.
chance|Ce qui aide à gagner au loto.|When good things happen to you for no reason.
chèvre|L'animal de la ferme qui a une barbiche.|A farm animal with horns and a little beard.
cloche|Elle sonne dans l'église.|It rings in a church.
clou|On l'enfonce avec un marteau.|A thin piece of metal you hit into wood.
coin (angle)|L'endroit où deux murs se rejoignent.|The place where two walls meet.
colline|Plus petite qu'une montagne.|Like a mountain, but smaller.
coq|L'oiseau de la ferme qui chante le matin.|A male farm bird that sings in the morning.
corde|Elle sert à attacher ou à grimper.|You tie things or climb with it. It is long and strong.
corps|Il va de la tête aux pieds.|All of a person, from head to feet.
côté|La gauche en est un, la droite aussi.|Left is one, right is the other.
couverture|Elle tient chaud dans le lit.|It keeps you warm in bed.
couloir|Un long passage avec des portes.|A long passage with doors, in a hotel for example.
cuir|La peau d'animal dont on fait des chaussures.|Animal skin used to make shoes and bags.
dessin|Une image faite au crayon.|A picture made with a pencil.
dette|L'argent que l'on doit rendre.|Money you must pay back.
dieu|Celui que l'on prie à l'église.|People pray to him in church.
drapeau|Celui de la France est bleu, blanc, rouge.|The French one is blue, white and red.
droit (pas gauche)|La main avec laquelle la plupart des gens écrivent.|The opposite of left.
échelle|On monte dessus pour aller sur le toit.|You climb it to reach the roof.
écran|La partie du téléphone que l'on regarde.|The part of a phone or TV that you look at.
écureuil|Un petit animal roux qui mange des noisettes.|A small animal with a big tail that eats nuts.
élève|Il va à l'école.|A child who goes to school.
épaule|Elle est entre le cou et le bras.|It is between your neck and your arm.
épée|L'arme des chevaliers.|The long weapon of a knight.
erreur|Quelque chose de faux que l'on a fait.|Something you did wrong.
escalier|On le monte marche par marche.|You climb them to go to the next floor.
est (direction)|Là où le soleil se lève.|Where the sun rises.
étage|On y monte par l'ascenseur, dans un immeuble.|A tall building has many of them, one above the other.
étang|Un petit lac où vivent les canards.|A small lake where ducks swim.
facture|Le papier qui dit combien il faut payer.|A paper that says how much you must pay.
faim|L'envie de manger.|What you feel when you need to eat.
farine|La poudre blanche qui sert à faire le pain.|White powder used to make bread.
fer|Le métal de la tour Eiffel.|A strong metal. The Eiffel Tower is made of it.
ferme|L'endroit où vivent les vaches et les poules.|A place with cows, hens and fields.
fermier|Il élève des vaches et cultive la terre.|A person who has cows and grows food.
fête|On y danse et on s'amuse entre amis.|You dance and have fun there with friends.
fièvre|On l'a quand le corps dépasse 38 degrés.|When you are ill and your body is too hot.
film|On le regarde au cinéma.|You watch it at the cinema.
fin (terminus)|Le contraire du début.|The opposite of the beginning.
foule|Beaucoup de gens au même endroit.|A lot of people in one place.
four|On y cuit les pizzas et les gâteaux.|You bake cakes and pizzas in it.
fourmi|Un tout petit insecte qui travaille en groupe.|A very small insect that works in big groups.
frigo|Il garde les aliments au froid.|It keeps your food cold.
fumée|Elle sort de la cheminée ou d'une cigarette.|It comes from a fire or a cigarette.
genre|Une sorte, une catégorie.|A sort: "What ... of music do you like?"
grange|Le bâtiment de la ferme où l'on garde le foin.|A farm building for animals or hay.
grenouille|Un petit animal vert qui saute près de l'eau.|A small green animal that jumps near water.
guerre|Des pays qui se battent avec des soldats.|Fighting between countries, with soldiers.
hibou|Un oiseau de nuit aux grands yeux.|A bird with big eyes that hunts at night.
huile|On en met dans la salade et dans la poêle.|A liquid used to fry food. It can come from olives.
impôt|L'argent que l'on verse à l'État.|Money you must pay to the government.
infirmière|Elle soigne les malades à l'hôpital.|She takes care of sick people in a hospital.
joie|Un grand bonheur.|A feeling of great happiness.
journal|Il donne les nouvelles sur du papier.|You read the news in it.
joue|La partie du visage où l'on fait la bise.|The side of your face, where people kiss you.
laine|Elle vient du mouton et sert à tricoter.|It comes from sheep and makes warm pullovers.
langue (parlée)|Le français et l'anglais en sont.|English is one, French is another.
langue (bouche)|Elle est dans la bouche et sert à goûter.|It is in your mouth and you taste with it.
larme|Elle coule quand on pleure.|A drop of water from your eye when you cry.
lèvre|On y met du rouge.|One of the two red parts around your mouth.
lien|On clique dessus sur Internet.|You click on it on a web page.
ligne|Un trait droit, sur un cahier par exemple.|A long thin mark, like the ones in a notebook.
loi|La règle que tout le monde doit respecter dans un pays.|A rule that everyone in a country must follow.
lumière|Le soleil et les lampes la donnent.|The sun gives it. Without it, everything is dark.
maire|Il dirige la commune.|The person who runs a town.
malade|Il a besoin d'un médecin.|Not well, needing a doctor.
marché|On y achète des légumes en plein air.|A place, often outside, where you buy fresh food.
marteau|L'outil qui tape sur les clous.|A tool for hitting nails.
médecin|On va le voir quand on est malade.|You see him or her when you are sick.
mensonge|Le contraire de la vérité.|Something you say that is not true.
menton|Le bas du visage, sous la bouche.|The bottom of your face, under your mouth.
métier|Boulanger en est un, professeur aussi.|The work you do for money.
meuble|Une table, une armoire ou un lit.|Tables, chairs and beds.
miel|Les abeilles le fabriquent.|Bees make it. It is sweet.
monde|La Terre et tous ses pays.|All the countries together.
mort (la)|La fin de la vie.|The end of life.
mouche|Un insecte noir qui tourne autour de la nourriture.|A small insect that likes your food.
moulin|Il a des ailes et transforme le blé en farine.|A building where wheat becomes flour.
nappe|Elle recouvre la table pendant le repas.|It covers the table during a meal.
naissance|L'arrivée d'un bébé.|The moment when a baby arrives.
navire|Un très grand bateau.|A very big boat.
nid|L'oiseau y pond ses œufs.|A bird makes it for its eggs.
nord|La direction qu'indique la boussole.|The direction a compass shows.
oie|Un gros oiseau blanc de la ferme, qui donne le foie gras.|A big white bird, bigger than a duck.
ombre|Elle vous suit quand il y a du soleil.|A dark shape that follows you in the sun.
ongle|Il est dur, au bout du doigt, et on le coupe.|The hard part at the end of your finger.
or (métal)|Un métal jaune très cher.|A yellow metal that costs a lot.
orage|Il fait du tonnerre et des éclairs.|Bad weather with thunder and rain.
ordinateur|Une machine avec un clavier et une souris.|A machine with a keyboard and a mouse.
oreiller|On pose sa tête dessus pour dormir.|You put your head on it in bed.
os|Le squelette en a environ deux cents. Le chien les adore.|A hard white part inside your body. Dogs love it.
outil|Un marteau ou une scie, par exemple.|A hammer is one. You use it to work.
ouest|Là où le soleil se couche.|Where the sun sets.
paix|Le contraire de la guerre.|The opposite of war.
panier|On y met ses courses au marché.|You carry fruit or shopping in it.
parapluie|On l'ouvre quand il pleut.|You open it when it rains.
parc|Un grand jardin public.|A big public garden in a town.
passé|Ce qui a eu lieu avant aujourd'hui.|The time before now.
peau|Elle recouvre tout le corps.|It covers all your body.
peinture|On en met sur les murs avec un pinceau.|A coloured liquid you put on walls.
pelle|Elle sert à creuser un trou.|A tool for digging holes.
peur|Ce que l'on ressent devant un danger.|What you feel when there is danger.
phrase|Elle commence par une majuscule et finit par un point.|A group of words that ends with a full stop.
pièce (monnaie)|Un petit rond en métal dans le porte-monnaie.|A small round bit of metal money.
pièce (maison)|Le salon en est une, la cuisine aussi.|The kitchen is one. A house has several.
piège|On le pose pour attraper une souris.|You use it to catch a mouse.
pile (électrique)|Elle donne de l'énergie à la télécommande.|It gives power to a phone or a torch.
placard|Un meuble fermé où l'on range la vaisselle.|A piece of furniture with doors, for plates or food.
plafond|Le haut d'une pièce.|The top of a room, above your head.
poche|On y met ses clés, dans le pantalon.|A place for your keys in your trousers.
poids|Il est donné en kilos par la balance.|How heavy something is.
poivre|Il va avec le sel et fait éternuer.|A spice that goes with salt.
pompier|Il éteint les incendies.|He comes in a red truck to stop fires.
porc|La viande du cochon.|Meat from a pig.
poubelle|On y jette les déchets.|You throw rubbish in it.
poumon|On en a deux pour respirer.|You have two of them to breathe.
poussière|Elle se pose sur les meubles.|Fine dirt that falls on furniture.
prêtre|Il dit la messe.|A man who works in a Catholic church.
prix|Ce que coûte un objet.|How much something costs.
puits|Un trou profond où l'on prend de l'eau.|A deep hole where people get water.
queue|Le chien la remue quand il est content.|A dog moves it when it is happy.
raisin|Le fruit qui sert à faire le vin.|A small fruit used to make wine.
renard|Un animal roux et rusé qui vole des poules.|A clever red animal that steals hens.
rêve|Une histoire que l'on voit en dormant.|A story you see while you sleep.
réponse|Elle vient après la question.|It comes after a question.
réunion|Des collègues y discutent autour d'une table.|People at work sit and talk together there.
reçu|Le petit papier que l'on garde après avoir payé.|A small paper you get after you pay.
rideau|Un tissu devant la fenêtre.|Cloth that hangs in front of a window.
roue|Le vélo en a deux.|A bike has two of them.
ruban|Une bande de tissu autour d'un cadeau.|A thin band of cloth around a present.
sable|On fait des châteaux avec, à la plage.|You find it on a beach.
salaire|L'argent que l'on reçoit pour son travail.|Money you get every week or month for your job.
sang|Le liquide rouge dans le corps.|The red liquid in your body.
santé|On la souhaite en trinquant ou au Nouvel An.|You have it when you are not ill.
serpent|Un animal long, sans pattes.|A long animal with no legs.
serrure|On y met la clé.|You put a key in it.
serviette|On s'essuie avec après la douche.|You dry yourself with it.
siècle|Il dure cent ans.|It lasts one hundred years.
siège|On s'assoit dessus en voiture ou au cinéma.|A place to sit in a car or a theatre.
soie|Un tissu très doux fabriqué par un ver.|A very soft cloth made by worms.
soif|L'envie de boire.|What you feel when you need to drink.
soldat|Il fait partie de l'armée.|A person who fights in an army.
soldes|La période où les magasins baissent leurs prix.|The time when shops cut their prices.
sommeil|Ce qui manque quand on a mal dormi.|What you need at night when you are tired.
sort (destin)|Ce qui doit arriver et que l'on ne peut pas changer.|What will happen to you and you cannot change.
sourire|Le visage le montre quand on est content.|Your mouth makes it when you are happy.
sud|Le contraire du nord.|The opposite of north.
sueur|L'eau qui coule sur la peau quand on a chaud.|Water on your skin when you are hot.
tache|Une marque sale sur un vêtement.|A dirty mark on your clothes.
taille|Petit, moyen ou grand, pour un vêtement.|Small, medium or large.
tarte|Un dessert rond, souvent aux pommes.|A dessert often made with apples.
taureau|Le mâle de la vache.|A male cow with horns.
temps (météo)|Le soleil, la pluie ou la neige.|Sun, rain or snow.
temps (durée)|Ce que mesure une montre.|What a clock measures.
tigre|Un grand félin à rayures.|A big orange cat with black stripes.
timbre|On le colle sur une enveloppe.|You stick it on an envelope.
tiroir|On le tire pour ranger des couverts.|You pull it out to find spoons or socks.
tissu|On en fait des vêtements.|Clothes are made of it.
tortue|Un animal lent avec une carapace.|A slow animal with a shell on its back.
tour (bâtiment)|Un bâtiment très haut, comme celui d'Eiffel.|A tall thin building, like the one by Eiffel.
tour (rotation)|Au jeu, on attend le sien pour jouer.|In a game, you wait for yours to play.
trou|On le creuse dans le sol.|An empty space in the ground or in a sock.
usine|On y fabrique des voitures en série.|A place where machines make things.
vague|Les surfeurs glissent dessus.|Surfers ride it on the sea.
valise|On y met ses vêtements pour voyager.|You put your clothes in it when you travel.
vapeur|L'eau très chaude se transforme en elle.|What water becomes when it is very hot.
veau|Le petit de la vache.|A young cow.
vente|L'action de donner un objet contre de l'argent.|When something is sold.
ver|Un petit animal sans pattes qui vit dans la terre.|A small animal with no legs that lives in the ground.
vérité|Le contraire du mensonge.|What is true, not a lie.
vie|Elle va de la naissance à la mort.|The time between birth and death.
voile (bateau)|Le vent la gonfle et fait avancer le bateau.|The wind pushes it and the boat moves.
voisin|Il habite à côté de chez vous.|A person who lives next to you.
voix|Elle sert à parler et à chanter.|You use it to speak and sing.
vol (avion)|Un trajet en avion.|A journey by plane.
voleur|Il prend ce qui ne lui appartient pas.|A person who takes things that are not his.
voyage|On part loin avec une valise.|You go somewhere and come back.
vue|Ce que l'on admire du haut d'une montagne.|What you can see from a high place.
aveugle|Il ne voit pas.|Not able to see.
bas|Près du sol, le contraire de haut.|Near the ground, the opposite of high.
calme|Sans bruit ni agitation.|With no noise.
cher (prix)|Il coûte beaucoup d'argent.|It costs a lot of money.
cher (aimé)|Il commence une lettre : « ... ami ».|You write it at the start of a letter.
clair|Facile à comprendre ou à voir.|Easy to understand or to see through.
doux|Agréable à toucher, comme un chaton.|Nice to touch, like a baby's skin.
dur|Comme la pierre, le contraire de mou.|Like stone, not easy to break.
égal|Un et un sont ... à deux.|The same in number or size.
étroit|On y passe difficilement, le contraire de large.|Not wide: a ... street.
faible|Il manque de force.|Not strong.
fatigué|Il a besoin de se reposer.|Needing to rest or sleep.
faux|Le contraire de vrai.|Not true.
fou|Il a perdu la raison.|Crazy, not thinking normally.
gras|Comme le beurre ou les frites.|Too heavy, not thin.
gratuit|On ne paie rien.|You do not pay for it.
gros|Le contraire de mince.|Large, like an elephant.
humide|Un peu mouillé.|Not dry, with water on it.
large|Le contraire d'étroit.|Far from one side to the other.
léger|Comme une plume.|Easy to carry, like a feather.
libre|Il n'est pas en prison.|Not in prison, able to do what you want.
lourd|Difficile à porter.|Hard to carry, like a big stone.
mince|Le contraire de gros.|Not fat, not thick.
mûr|Un fruit prêt à être mangé.|A fruit ready to eat.
nu|Il ne porte aucun vêtement.|With no clothes on.
plat|Sans bosses, comme une table.|With no hills, like a table.
prêt|Il a tout préparé et peut partir.|You have done everything and can go now.
profond|Comme l'océan : le fond est loin.|Like the ocean: the bottom is far down.
rond|La forme d'une balle ou d'une roue.|Like a ball or a wheel.
sain|Bon pour le corps, en bonne forme.|Good for your body, not sick.
sauvage|Un animal qui ne vit pas avec l'homme.|Like a lion in Africa, not a pet.
sec|Le contraire de mouillé.|With no water, the opposite of wet.
sourd|Il n'entend pas.|Not able to hear.
sûr|Certain, sans aucun doute.|Certain, with no doubt.
tard|Après l'heure prévue.|After the right time.
tôt|Avant l'heure prévue ou au lever du jour.|Before the right time, or when the sun rises.
utile|Il sert à quelque chose.|It helps you do something.
vivant|Il respire, le contraire de mort.|Not dead.
vrai|Le contraire de faux.|Not false.
alors|À ce moment-là, dans ce cas.|At that time, or in that case.
après|Le contraire d'avant.|The opposite of before.
assez|Ni trop, ni trop peu : cela suffit.|As much as you need, not more.
aussi|Moi ..., je viens !|In addition: "I ... like tea."
avant|Le contraire d'après.|Earlier than.
car (parce que)|Il donne la raison : je mange ... j'ai faim.|It gives a reason. It answers "why?"
chaque|Tous, un par un : ... jour.|Every one, one by one.
comment|On demande de quelle manière : « ... ça marche ? »|You ask it to know the way: "... are you?"
contre|Le contraire de pour.|The opposite of for, when you do not agree.
dehors|Pas à l'intérieur de la maison.|Not in the house.
derrière|Le contraire de devant.|At the back of something.
devant|Plus loin en avant, en tête.|In front, further on.
encore|Une nouvelle fois.|One more time.
entre|Au milieu de deux choses.|In the middle of two things.
jamais|Le contraire de toujours.|The opposite of always.
loin|Le contraire de près.|Not near.
moins|Le contraire de plus.|The opposite of more.
où|On demande l'endroit : « ... est la gare ? »|You ask it to know the place.
pas (marche)|On en fait un en avançant le pied.|You make one when you move your foot.
peu|Le contraire de beaucoup.|Not many.
plus (davantage)|Le contraire de moins.|The opposite of less.
pour|Ce cadeau est ... toi.|This present is ... you.
près|Le contraire de loin.|Not far.
puis|Après cela, ensuite.|After that, next.
quand|On demande le moment : « ... pars-tu ? »|You ask it to know the time or the day.
qui|On demande une personne : « ... est là ? »|You ask it to know the person.
rien|Aucune chose, zéro.|Not one thing, zero.
sans|Le contraire d'avec.|The opposite of with.
si|Une condition : ... il pleut, je reste.|A condition: "... it rains, I will stay."
souvent|Beaucoup de fois.|Many times.
toujours|Le contraire de jamais.|The opposite of never.
tout|Il ne manque rien.|Everything or everyone.
très|Il rend un mot plus fort : ... bon.|It makes a word stronger: ... good.
trop|Plus qu'il ne faudrait.|More than you want: "It is ... hot!"
apprendre|On le fait à l'école.|You do it at school.
arrêter|Ne plus avancer, ne plus continuer.|To not move or continue any more.
arriver|Atteindre la fin du voyage.|To get to a place at the end of a trip.
attendre|On le fait à l'arrêt de bus.|You do it at the bus stop.
attraper|Saisir une balle au vol.|To get a ball in the air with your hands.
bâtir|Construire une maison.|To make a house.
brûler|Être en feu.|To be on fire.
cacher|Mettre là où personne ne trouvera.|To put something where no one can see it.
casser|Mettre un verre en morceaux.|To make something go into pieces.
changer|Devenir différent.|To become different.
chercher|Essayer de trouver.|To look for something.
choisir|Prendre une chose parmi plusieurs.|To take one thing from many.
commencer|Le contraire de finir.|To start.
compter|Dire un, deux, trois, quatre.|To say one, two, three, four.
conduire|Être au volant d'une voiture.|To make a car go where you want.
coudre|Assembler du tissu avec une aiguille et du fil.|To work with a needle and thread.
crier|Parler très fort.|To speak very loudly.
cuire|Préparer un aliment avec la chaleur.|To make food with heat.
demander|Poser une question.|To put a question.
devoir|Avoir de l'argent à rendre à quelqu'un.|To have to pay money back.
entendre|Percevoir un son.|You do it with your ears.
envoyer|Faire partir une lettre ou un message.|To make a letter or an email go to someone.
espérer|Souhaiter que cela arrive.|To want something good to happen.
essayer|Faire une tentative.|To see if you can do something.
finir|Arriver au bout de son travail.|To get to the end of your work.
frapper|Donner un coup.|To strike with your hand.
gagner|Être le premier.|To be first in a race or a game.
garder|Ne pas jeter, ne pas rendre.|To not give or throw something away.
geler|Se transformer en glace.|To become ice.
grimper|Monter à un arbre ou à une corde.|To go up a tree or a mountain.
jeter|Lancer, ou mettre à la poubelle.|To send a ball through the air.
laisser|Permettre, ne pas empêcher.|To not stop someone: "... me go!"
lever|Mettre plus haut, comme la main en classe.|To put your hand up.
louer|Payer chaque mois pour un logement.|To pay each month for a flat.
mentir|Ne pas dire la vérité.|To say things that are not true.
mettre|Poser quelque part.|To place something somewhere.
montrer|Faire voir.|To let someone see something.
mordre|Le chien méchant le fait avec ses dents.|A bad dog may do it with its teeth.
mourir|Cesser de vivre.|To stop living.
nourrir|Donner à manger.|To give food to an animal or a baby.
oublier|Ne plus se souvenir.|To not remember.
partir|S'en aller.|To go away from a place.
payer|Donner de l'argent pour un achat.|To give money for something.
penser|Faire travailler son cerveau.|To use your brain.
perdre|Le contraire de gagner ou de trouver.|The opposite of to win.
pleuvoir|Il faut un parapluie quand cela arrive.|You need an umbrella when it starts to do this.
porter (un sac)|Avoir une charge dans les bras ou sur le dos.|To have a bag in your hands and walk with it.
pousser|Le contraire de tirer.|The opposite of to pull.
pouvoir|Être capable de faire.|I am able to: "I ... swim."
prier|Parler à Dieu.|To speak to God.
quitter|Laisser pour de bon son travail ou un lieu.|To stop doing a job and go.
remplir|Mettre de l'eau jusqu'en haut du verre.|To put water in a glass up to the top.
rester|Ne pas partir.|To not go away.
réussir|Obtenir ce que l'on voulait.|To do what you wanted to do. Not to fail.
rêver|Voir des histoires en dormant.|To see stories in your sleep.
rouler|Avancer en tournant, comme une balle.|To move like a ball on the ground.
sauter|Quitter le sol avec les deux pieds.|To go up in the air with both feet.
savoir|Avoir la réponse en tête.|To have the answer in your head.
sentir|Percevoir par le toucher ou une émotion.|To have an emotion: "I ... sad."
servir|Apporter les plats aux clients.|To bring food to people in a restaurant.
signer|Écrire son nom en bas d'un contrat.|To write your name at the end of a letter.
sonner|Le téléphone et le réveil le font.|A phone or a bell does it.
suivre|Marcher derrière quelqu'un.|To walk behind someone.
tenir|Garder dans la main.|To keep something in your hand.
tirer|Le contraire de pousser.|The opposite of to push.
tomber|Glisser et se retrouver par terre.|To go down to the ground by accident.
toucher|Mettre la main dessus.|To put your hand on something.
tourner|Changer de direction, à gauche ou à droite.|To go left or right.
trouver|Voir enfin ce que l'on cherchait.|To see the thing you were looking for.
tuer|Faire mourir.|To make someone die.
verser|Faire couler du thé dans une tasse.|To make tea go into a cup.
visiter|Aller voir un musée ou une ville.|To go and see a town or a museum.
vivre|Être en vie, habiter quelque part.|To have a home somewhere: "I ... in Paris."
voler (dans l'air)|Se déplacer comme un oiseau.|To move like a bird.
voler (dérober)|Prendre ce qui est à un autre.|To take something that is not yours.
voter|Mettre un bulletin dans l'urne.|To choose a president with a paper in a box.
vouloir|Avoir envie de quelque chose.|To feel you would like something: "I ... a coffee!"
abri|Un lieu où l'on se protège de la pluie.|A place that protects you from bad weather.
accord|Les deux personnes pensent la même chose et signent.|When two people say yes to the same thing.
acier|Un métal très solide fait avec du fer.|A very strong metal made from iron.
adroit|Habile de ses mains.|Good at doing things with your hands.
aigle|Un grand oiseau de proie des montagnes.|A big hunting bird, a symbol of the USA.
aigre|Comme le goût du vinaigre.|With a taste like lemon or old milk.
aiguiser|Rendre un couteau plus coupant.|To make a knife cut better.
aimant|Il attire le fer.|It pulls iron and sticks to your fridge.
aîné|L'enfant né le premier.|The one who was born first.
aisselle|Le creux sous le bras.|The place under your arm.
amende|On la paie quand on roule trop vite.|Money you pay when you drive too fast.
amer|Comme le goût du café sans sucre.|With a taste like black coffee.
ampoule (lampe)|Elle est en verre et on la visse dans la lampe.|The glass part of a lamp that gives light.
ampoule (peau)|Elle fait mal au pied dans des chaussures neuves.|New shoes can give you one on your foot.
ancre|Elle empêche le bateau de bouger.|A heavy thing that stops a ship from moving.
angoisse|Une très grande inquiétude.|Very great pain or worry in your mind.
appât|On le met au bout de l'hameçon pour attirer le poisson.|Food used to catch a fish.
arc|L'arme de Robin des Bois.|Robin Hood's weapon.
argile|La terre du potier.|Soft earth used to make pots.
argent (métal)|Le métal de la médaille du deuxième.|The metal of the second medal.
armée|L'ensemble des soldats d'un pays.|All the soldiers of a country.
armure|Le vêtement en métal du chevalier.|The metal clothes of a knight.
artichaut|Un légume dont on mange les feuilles et le cœur.|A green vegetable. You eat its leaves and its heart.
atelier|Le lieu de travail d'un artisan.|A room where someone makes or repairs things.
aube|Le tout début du jour.|The very start of the day, when light appears.
audace|Le contraire de la timidité.|Being ready to take risks, not shy.
auteur|Il a écrit le livre.|The person who wrote the book.
autoroute|Une route rapide, souvent à péage.|A very fast road with many cars.
avare|Il n'aime pas dépenser son argent.|Not wanting to spend or give money.
avenir|Le temps qui viendra après.|The time that will come.
averse|Une pluie soudaine qui ne dure pas.|Rain that starts suddenly and does not last.
aveu|Le coupable le fait à la police.|When you say that you did something bad.
avis|Ce que l'on pense de quelque chose.|What you think about something.
avoine|La céréale que mangent les chevaux.|Horses eat them. Porridge is made of them.
baie (mer)|Un endroit où la mer entre dans la terre.|A place where the sea goes into the land.
baignoire|On y prend son bain.|You lie in it to wash yourself.
baleine|Le plus gros animal de la mer.|The biggest animal in the sea.
balai|La sorcière vole dessus, sinon il sert au ménage.|You clean the floor with it. Witches fly on it.
banlieue|Les quartiers autour d'une grande ville.|The area around a big city.
barrage|Un grand mur qui retient l'eau d'un fleuve.|A big wall that stops a river.
bassin|Les os du corps au niveau des hanches.|The bones between your back and your legs.
bave|Elle coule de la bouche du bébé ou du chien.|Water that falls from a dog's mouth.
bec|La bouche de l'oiseau.|The hard mouth of a bird.
béquille|Elle aide à marcher quand on a la jambe cassée.|It helps you walk with a broken leg.
berceau|Le lit d'un bébé.|A small bed for a baby.
berger|Il garde les moutons.|A person who looks after sheep.
bétail|Les vaches et les bœufs de la ferme.|Cows and bulls on a farm.
béton|Un mélange de ciment, d'eau et de sable.|Hard grey material used for buildings.
bijou|Un collier ou une bague, par exemple.|A ring or an expensive stone.
blague|Une petite histoire drôle.|A short funny story.
blé|La céréale du pain.|A plant used to make bread.
blessure|On la soigne avec un pansement.|A cut in your body.
boue|De la terre mélangée à de l'eau.|Wet earth. Pigs love it.
boussole|Son aiguille indique le nord.|It shows you where north is.
bouclier|Le chevalier se protège derrière.|A knight holds it to protect himself.
bourse|Un petit sac pour l'argent.|A small bag for money.
brique|Un bloc rouge pour construire des murs.|A red block used to build walls.
brise|Un vent léger.|A light wind.
brosse|On démêle ses cheveux avec.|You use it for your hair or your teeth.
brouette|Elle a une roue et deux poignées, au jardin.|It has one wheel and carries earth in the garden.
brume|Un brouillard léger.|A thin fog.
buisson|Plus petit qu'un arbre, avec beaucoup de branches.|A plant like a small tree with many branches.
buée|Elle couvre le miroir après une douche chaude.|It covers the mirror after a hot shower.
butin|Ce que les pirates ont volé.|The things that thieves or pirates take.
cadavre|Un corps sans vie.|A dead body.
caillou|Une toute petite pierre.|A very small smooth stone.
caisse|Une grande boîte en bois.|A big wooden box for bottles or fruit.
canicule|Plusieurs jours de très forte chaleur.|Many days of very hot weather.
caprice|Une envie soudaine et peu sérieuse.|A sudden wish with no good reason.
cendre|La poudre grise qui reste après le feu.|The grey powder left after a fire.
cercueil|On y met le mort avant de l'enterrer.|A box for a dead person.
chagrin|Une grande peine.|Great sadness after a death.
chaîne|Des anneaux de métal attachés entre eux.|Metal rings joined together.
chaleur|Ce que donne le feu ou le soleil.|What a fire or the sun gives.
champignon|On le cueille en forêt, il a un chapeau.|It has a hat, grows in forests and some are dangerous.
charbon|Un combustible noir sorti des mines.|A black stone that burns. It comes from mines.
chauve|Il n'a plus de cheveux.|With no hair on your head.
chêne|L'arbre qui donne des glands.|A big strong tree. Its fruit is the acorn.
cheminée|Le Père Noël passe par là.|Father Christmas comes down it.
cheville|Elle relie le pied à la jambe.|It joins your foot to your leg.
chou|Un légume vert et rond, base de la choucroute.|A round green vegetable with many leaves.
chute|Ce qui arrive quand on glisse.|What happens when you lose your balance.
cible|On vise son centre avec une flèche.|You try to hit its centre with an arrow.
cicatrice|La marque que laisse une blessure.|The mark an old cut leaves on your skin.
cidre|Une boisson alcoolisée aux pommes.|An alcoholic drink made from apples.
cil|Un petit poil au bord de l'œil.|A small hair around your eye.
ciseaux|Ils servent à couper le papier.|You cut paper with them.
citrouille|Le gros légume orange d'Halloween.|The big orange vegetable of Halloween.
clôture|Elle entoure un jardin ou un champ.|A kind of wall made of wood, around a garden.
col (vêtement)|Le haut de la chemise, autour du cou.|The part of a shirt around your neck.
colère|On crie quand on la ressent.|What you feel when you want to shout at someone.
colle|Elle sert à fixer deux papiers ensemble.|It makes two pieces of paper stay together.
collier|Un bijou qui se porte autour du cou.|A piece of jewellery for your neck.
concours|On y participe pour gagner un prix.|People take part in it to win a prize.
congé|Des jours sans travailler.|Days when you do not have to work.
conseil|Ce que l'on dit à un ami pour l'aider.|What you tell a friend to help him or her.
conte|Une histoire de fées ou de princesses.|A story, often with fairies.
coquille|Elle entoure l'œuf ou l'escargot.|The hard outside part of an egg or a nut.
corbeau|Un grand oiseau tout noir.|A big black bird.
corne|Le taureau en a deux sur la tête.|A bull has two of them on its head.
coton|Une plante blanche dont on fait des tee-shirts.|A white plant used to make T-shirts.
coude|Il se plie au milieu du bras.|The middle part of your arm, where it bends.
coup|Le boxeur en donne beaucoup.|A hard hit, by a boxer for example.
couronne|Le roi la porte sur la tête.|A king wears it on his head.
couture|Le travail avec une aiguille et du fil.|Work with a needle and thread.
crabe|Il a des pinces et marche de côté.|A sea animal that walks sideways.
crâne|Les os de la tête.|The bones of your head.
crapaud|Il ressemble à une grosse grenouille.|An animal like a big ugly frog.
cuivre|Un métal rouge utilisé pour les fils électriques.|A red metal used in electric wires.
cuisse|Le haut de la jambe.|The top part of your leg.
cygne|Un grand oiseau blanc au long cou.|A big white bird with a long neck.
dé (jeu)|Un petit cube que l'on lance pour jouer.|A small cube with one to six dots.
dé (couture)|Il protège le doigt quand on coud.|It protects your finger when you sew.
défaut|Le contraire d'une qualité.|A small thing that is not perfect.
défi|Quelque chose de difficile que l'on veut réussir.|Something difficult you want to do.
dégât|Ce que laisse une tempête sur une maison.|What a storm does to a house.
délai|Le temps donné pour finir un travail.|The last day to finish some work.
déluge|Une pluie énorme, comme pour Noé.|Too much water everywhere, as in the story of Noah.
dentelle|Un tissu fin avec des petits trous.|Fine cloth with small holes, often white.
départ|Le contraire de l'arrivée.|The opposite of arrival.
deuil|La période triste après la mort d'un proche.|The sad time after someone dies.
devise (phrase)|Liberté, Égalité, Fraternité.|A short sentence that gives your main idea in life.
diable|Il a des cornes et vit en enfer.|He is red, with horns, and lives in hell.
digue|Un mur qui protège la terre contre la mer.|A wall that keeps the sea out, in Holland for example.
don|De l'argent ou du sang offert sans rien demander.|Something you offer for nothing, or a natural talent.
dot|L'argent que la mariée apportait autrefois.|Money a bride's family gave long ago.
douane|Elle contrôle les bagages à la frontière.|They check your bags at the airport.
douleur|Ce que l'on ressent quand on a mal.|What you feel when something hurts.
drap|On dort entre deux, dans le lit.|A large thin piece of cloth on a bed.
duvet|De petites plumes très douces.|Very soft small feathers.
écaille|Le poisson en a partout sur la peau.|A fish has many of them on its skin.
écharpe|On la met autour du cou en hiver.|You wear it around your neck in winter.
éclair|On le voit juste avant d'entendre le tonnerre.|You see it just before the thunder.
écorce|La peau de l'arbre.|The skin of a tree.
écume|La mousse blanche des vagues.|White bubbles on the sea or on beer.
égout|L'eau sale de la ville y passe, sous la rue.|A tunnel under the street for dirty water.
élan (animal)|Un très grand cerf du Canada.|A very big deer from Canada.
émeute|Une foule en colère qui casse tout.|A crowd fighting in the street.
emploi|On le cherche quand on est au chômage.|Having paid work.
encre|Le liquide dans le stylo.|The liquid inside a pen.
enclume|Le forgeron tape dessus.|A heavy block where metal is hit with a hammer.
enfer|Le contraire du paradis.|The opposite of heaven.
enjeu|Ce que l'on peut gagner ou perdre.|What you can win or lose.
ennui|Ce que l'on ressent quand on n'a rien à faire.|What you feel when you have nothing to do.
entorse|On se la fait en se tordant la cheville.|You get one when you turn your ankle badly.
entrepôt|Un grand bâtiment où l'on stocke des marchandises.|A very big building where goods are kept.
envie|On la ressent devant la belle voiture du voisin.|What you feel when others have what you want.
épave|Un navire coulé au fond de la mer.|An old ship at the bottom of the sea.
épice|Le curry ou la cannelle, par exemple.|Curry or cinnamon, for example.
épinard|Le légume vert qui rend Popeye fort.|Popeye eats it to be strong.
épine|La rose en a et elle pique.|A rose has it, and it hurts your finger.
épingle|Une petite tige pointue pour fixer du tissu.|A small sharp piece of metal that holds cloth.
éponge|Elle absorbe l'eau quand on fait la vaisselle.|It is soft, takes in water and cleans plates.
ère|Une très longue période de l'histoire.|A very long period of history.
espion|James Bond en est un.|James Bond is one.
esprit|La partie de nous qui pense.|The part of you that thinks.
essence (carburant)|On la met dans le réservoir de la voiture.|You put it in your car to make it go.
essieu|La barre qui relie deux roues.|The bar between two wheels.
étain|Un métal gris des anciens petits soldats.|A soft grey metal, once used for toy soldiers.
étau|Il serre un objet sur l'établi.|A tool that holds things tight on a workbench.
étoffe|Le couturier en fait des robes.|Material used to make clothes.
évier|On y lave la vaisselle.|You wash the plates in it, in the kitchen.
falaise|Celle d'Étretat est blanche et haute.|A high wall of rock next to the sea.
fantôme|Il porte un drap blanc et fait peur.|A dead person who comes back at night.
fardeau|Une charge lourde à porter.|Something heavy or hard to carry.
faucon|Un oiseau de proie très rapide.|A bird that hunts, with very good eyes.
faute|Ce que l'on reproche à quelqu'un.|"It is your ...!" means you did it.
fée|Elle a une baguette magique.|A small magic lady with wings.
fente|On glisse la pièce dedans.|A thin hole where you put a coin.
feutre|Le tissu épais des chapeaux.|Thick soft cloth used for hats.
ficelle|Une corde très fine pour les paquets.|A thin rope for tying a parcel.
fil|On le passe dans une aiguille.|You put it through a needle.
filet|Le pêcheur y attrape des poissons.|You catch many fish with it.
flèche|On la tire avec un arc.|A bow sends it.
flamme|La partie brillante d'une bougie allumée.|The bright part of a candle.
foi|Croire en Dieu.|Believing in God.
foie|L'organe que l'alcool abîme.|Too much alcohol is bad for this part of the body.
foin|De l'herbe sèche pour les animaux.|Dry grass for horses and cows.
foire|Elle a des manèges et des stands.|An event with games, rides and animals.
fossé|Il est creusé au bord de la route.|A long hole at the side of a road, for water.
foudre|Elle peut tomber sur un arbre pendant l'orage.|Electricity from the sky that can hit a tree.
fouet|Le dompteur le fait claquer.|A long piece of leather. Indiana Jones has one.
foulard|Un carré de tissu fin autour du cou.|A thin, pretty piece of cloth around the neck.
fraude|Une tromperie pour gagner de l'argent.|Lying to people to get their money.
frein|Il sert à arrêter la voiture.|You use it to stop your car or bike.
frelon|Il ressemble à une très grosse guêpe.|An insect like a very big wasp.
frisson|Un tremblement de froid ou de peur.|A small shake of your body when you are cold.
front (visage)|Il est au-dessus des yeux.|The part of your face above your eyes.
fusée|Elle va dans l'espace.|It flies to the moon.
fusil|L'arme du chasseur.|A long gun.
gage|Une promesse ou un objet laissé en garantie.|A serious promise.
gazon|On le tond autour de la maison.|The short grass around a house.
gel|La température passe sous zéro.|Ice on the ground on a cold morning.
gibier|Les animaux que l'on chasse.|Wild animals that people hunt.
gilet|Il se porte sous la veste, sans manches.|Men wear it under a jacket. It has no sleeves.
girafe|L'animal au très long cou.|The African animal with a very long neck.
givre|Une fine couche blanche sur le pare-brise.|Thin white ice on your car window.
gorge|Elle fait mal quand on a une angine.|The inside of your neck. It hurts when you cough.
goudron|Il est noir et recouvre les routes.|Black sticky stuff used on roads.
goût|Sucré, salé, amer ou acide.|Sweet, salty or bitter.
goutte|Une toute petite quantité d'eau qui tombe.|A very small quantity of water that falls.
graine|On la met en terre pour avoir une plante.|You put it in the ground and a plant grows.
grêle|Des morceaux de glace qui tombent du ciel.|Balls of ice that fall from the sky.
grenier|La pièce sous le toit.|The room under the roof.
grève|Les ouvriers arrêtent le travail pour protester.|Workers stop work to get more money.
grippe|Une maladie d'hiver avec de la fièvre.|A winter illness with fever.
grotte|Les hommes préhistoriques peignaient dedans.|A big hole in a mountain. Bats live there.
grue|Elle soulève des charges sur le chantier.|A tall machine that lifts heavy things.
gué|On y traverse la rivière à pied.|A place where you can walk across a river.
guêpe|Un insecte jaune et noir qui pique.|A yellow and black insect that hurts you.
hache|Le bûcheron coupe du bois avec.|A tool for cutting down trees.
haie|Un mur de verdure entre deux jardins.|A green wall of plants between two gardens.
haine|Le contraire de l'amour.|The opposite of love.
hanche|Entre la taille et la cuisse, elle bouge en dansant.|The side of your body, below the waist.
hasard|Ce qui décide du résultat d'un dé.|Something nobody decides, like throwing a coin.
héritier|Il reçoit la fortune d'un mort.|He or she gets the money of a dead person.
héros|Il sauve tout le monde à la fin du film.|A very brave person who saves people.
honte|On rougit quand on la ressent.|What you feel when you did something bad.
houx|Une plante de Noël qui pique, à boules rouges.|A Christmas plant with red balls and sharp leaves.
huître|On y trouve parfois une perle.|A sea animal that may have a pearl inside.
humeur|Bonne ou mauvaise, selon les jours.|It can be good or bad: how you feel today.
hutte|Une petite maison en bois et en paille.|A very small and simple house.
ivoire|La matière blanche des défenses d'éléphant.|The white material from elephants.
ivre|Il a bu trop d'alcool.|After too much alcohol.
jeton|On le met dans le caddie à la place d'une pièce.|A small piece used in place of a coin.
joyau|Une pierre précieuse, comme le rubis.|A stone like a diamond or a ruby.
juge|Il décide au tribunal.|The person who decides in court.
jumeau|Il est né le même jour que son frère.|A brother born on the same day as you.
juré|Un citoyen choisi pour décider au procès.|One of twelve people who decide in court.
lame|La partie du couteau qui coupe.|The part of a knife that cuts.
larve|La chenille en est une.|A young insect, before it has wings.
laisse|Elle tient le chien en promenade.|You hold your dog with it.
levier|Une barre qui aide à soulever un poids.|A bar that helps you lift something heavy.
levure|Elle fait gonfler le pain.|It makes bread rise.
lézard|Un petit reptile qui aime le soleil.|A small animal with a long tail that loves the sun.
liège|La matière des bouchons de vin.|The material that closes a wine bottle.
lierre|Une plante qui grimpe sur les murs.|A green plant that climbs up walls.
lièvre|Il court contre la tortue dans la fable.|An animal like a big, fast rabbit.
lin (tissu)|Un tissu léger d'été, qui se froisse vite.|A light cloth for summer clothes.
loisir|Le temps libre pour s'amuser.|Free time for fun.
lutte|Un combat ou un gros effort.|A hard fight.
loutre|Elle nage dans les rivières et mange du poisson.|A furry animal that swims and eats fish.
lys|La fleur blanche des rois de France.|The white flower of the kings of France.
maçon|Il construit des murs.|A person who builds walls with stone.
maigre|Il n'a que la peau sur les os.|With very little fat.
maillot|Le cycliste en tête du Tour en porte un jaune.|The shirt of a football player.
maladroit|Il fait tout tomber.|Always dropping things.
manche (vêtement)|La partie de la chemise qui couvre le bras.|The part of a shirt that covers your arm.
manche (outil)|On tient le balai par là.|The part of a tool that you hold.
marais|Un terrain plein d'eau et de moustiques.|Wet land with water and mosquitoes.
marbre|Une belle pierre pour les statues.|A beautiful stone used for statues.
marée|La mer monte et descend avec elle.|The sea goes up and down with it.
marin (métier)|Popeye en est un.|A person who works on a ship.
mât|Il porte la voile du bateau.|The tall post in the middle of a sailing boat.
mèche|On l'allume pour que la bougie brûle.|The part of a candle that you light.
méchant|Il fait du mal exprès.|Very bad, like a witch in a story.
médaille|Le champion la reçoit sur le podium.|The winner gets a gold one.
mépris|Regarder quelqu'un comme s'il ne valait rien.|Thinking that someone is worth nothing.
meurtre|Le crime dans un roman d'Agatha Christie.|The crime in an Agatha Christie book.
meute|Un groupe de loups ou de chiens.|A group of wolves.
miette|Il en reste sur la table après le pain.|A very small piece of bread or cake.
mite|L'insecte qui fait des trous dans les pulls.|An insect that eats your pullovers.
moine|Il vit et prie dans un monastère.|A religious man who lives with others like him.
moisson|La récolte du blé en été.|When farmers cut the wheat in summer.
moteur|Il fait avancer la voiture.|The machine that makes a car move.
moule (forme)|On y verse la pâte à gâteau.|You pour a liquid into it to give it a shape.
mousse (plante)|Une plante verte et douce sur les pierres.|A soft green plant that grows on stones.
moyen (adjectif)|Ni bon ni mauvais, entre les deux.|Not high, not low, in the middle.
musée|Le Louvre en est un.|The Louvre is one.
nain|Blanche-Neige en connaît sept.|Snow White knows seven of them.
navet|Un légume blanc et violet, ou un mauvais film.|A white and purple vegetable that grows underground.
néant|Le vide total.|When there is absolutely no thing at all.
niveau|Débutant, moyen ou bon.|In this game: easy, medium or hard.
noeud|On en fait un pour fermer ses lacets.|You make one when you tie a rope.
noix|On la casse à Noël, elle ressemble à un petit cerveau.|A nut that looks like a small brain.
nouille|Une pâte longue et fine, dans la soupe chinoise.|A long thin piece of pasta in Chinese soup.
noyau|Le centre de la cerise ou de la Terre.|The centre of the planet or of an atom.
nuque|L'arrière du cou.|The back of your neck.
odeur|Le nez la sent.|Your nose notices it.
onde|La radio en utilise pour transmettre le son.|Radio and sound travel like this.
orge|La céréale de la bière.|A plant used to make beer.
orgueil|Se croire meilleur que les autres.|Thinking you are better than others.
orphelin|Il n'a plus de parents.|A child with no parents.
ortie|Une plante qui pique les jambes.|A green plant that burns your skin.
orteil|Il y en a cinq à chaque pied.|There are five of them on each foot.
osier|On en fait des paniers.|Baskets are made of it.
otage|Le bandit le garde contre une rançon.|A person kept by criminals to get money.
ourlet|Le bas plié et cousu du pantalon.|The bottom edge of a skirt, folded and sewn.
ovni|La soucoupe volante des extraterrestres.|A flying object from another planet, perhaps.
paille|On boit avec, ou les chevaux dorment dessus.|Dry yellow stems. Also a tube for drinking.
palais (du roi)|Le roi y habite.|A king or a queen lives in it.
panne|La voiture ne démarre plus.|When your car stops and does not work.
paon|Un oiseau qui fait la roue avec sa queue.|A bird with a big, beautiful blue and green tail.
papillon|L'insecte aux belles ailes, né d'une chenille.|An insect with big, colourful wings.
paresseux|Il ne veut pas travailler.|Not wanting to work.
pari|On le fait aux courses de chevaux.|Money you risk on a horse race.
paupière|Elle ferme l'œil.|The skin that closes over your eye.
pêche (fruit)|Un fruit d'été à la peau douce.|A summer fruit with soft skin and a stone.
péché|La gourmandise en est un.|Something bad that God does not like.
peigne|Il a des dents et sert à se coiffer.|It has teeth and you use it on your hair.
pente|On la descend à skis.|You ski down it.
perle|Une petite boule blanche née dans l'huître.|A small white ball found in an oyster.
perte|Le contraire du gain.|The opposite of a gain.
phare|Il guide les bateaux la nuit.|It helps ships at night.
phoque|Un animal gris qui aime la glace et le poisson.|A grey sea animal that lies on the ice.
piqûre|La guêpe la fait et ça gratte.|A bee gives it to you and it hurts.
pieuvre|Elle a huit bras et vit dans la mer.|A sea animal with eight arms.
pin (arbre)|Un arbre à aiguilles des Landes.|A tree with needles that stays green in winter.
pinceau|L'artiste peint avec.|An artist works with it.
plaie|Une coupure ouverte de la peau.|An open cut that needs a bandage.
plainte|Le client mécontent en fait une.|An unhappy customer makes one.
plaisir|Ce que l'on ressent en mangeant du chocolat.|A nice feeling. You say it after "thank you".
planche|Un long morceau de bois plat.|A long flat piece of wood.
plomb|Un métal gris et très lourd.|A very heavy grey metal.
plume|L'oiseau en est couvert.|A bird is covered with them. It is very light.
pneu|Il est en caoutchouc, autour de la roue.|The black rubber part of a wheel.
poignet|On y porte la montre.|You wear your watch on it.
poing|La main fermée.|A closed hand.
poireau|Un long légume blanc et vert pour la soupe.|A long green and white vegetable, symbol of Wales.
pois|Un petit légume vert et rond.|A very small, round, green vegetable.
poutre|Elle soutient le plafond.|A long piece of wood that holds up a roof.
prairie|Un grand champ d'herbe et de fleurs.|A field with grass and wild flowers.
preuve|Le détective la cherche.|It shows that something is true.
proie|L'animal que chasse le lion.|An animal that is hunted by another.
prune|Le fruit qui donne le pruneau.|A purple fruit with a stone inside.
puce (insecte)|Elle saute et fait se gratter le chien.|A tiny insect that jumps and lives on dogs.
pou|Il vit dans les cheveux des enfants.|A tiny insect that lives in children's hair.
purée|Des pommes de terre écrasées.|Soft potatoes with butter and milk.
quai|Le bateau s'y arrête.|Ships stop there to unload.
rame (barque)|On s'en sert pour faire avancer la barque.|You move a small boat with it.
rançon|L'argent demandé pour libérer un otage.|Money paid to free a person.
rang|Une place dans un classement.|Your place on a list, or in the army.
rasoir|Il coupe la barbe.|It cuts a man's beard.
rayon|Une ligne de lumière du soleil.|A line of light from the sun.
récolte|Les fruits ou les légumes ramassés.|Plants that a farmer grows and sells.
récif|Des rochers ou du corail sous la mer.|Rocks or coral just under the sea.
récit|On le raconte ou on le lit.|You tell it to children at bedtime.
regard|Ce que l'on fait avec des yeux fixes.|A long look.
rein|On en a deux, ils filtrent le sang.|You have two of them. They clean your blood.
remède|Il fait passer la maladie.|It makes an illness go away.
requin|Le poisson des « Dents de la mer ».|The dangerous fish with big teeth in "Jaws".
réseau|Le téléphone en a besoin pour appeler.|Many computers or phones connected together.
retard|Le train arrive après l'heure prévue.|When your train does not leave on time.
rhume|Le nez coule et on éternue.|A small illness: you sneeze and need a tissue.
ride (peau)|Une ligne sur le visage des personnes âgées.|A line on an old person's face.
rive|Le bord de la rivière.|The land next to the sea or a lake.
robinet|On l'ouvre pour avoir de l'eau.|You turn it and water comes out.
roche|La matière des montagnes.|The hard stuff mountains are made of.
roseau|Une plante haute au bord de l'eau.|A tall thin plant that grows near water.
rosée|Des gouttes d'eau sur l'herbe, le matin.|Drops of water on the grass in the morning.
rouille|Elle abîme le vieux fer et le rend orange.|The orange stuff on old iron.
royaume|Le pays d'un roi.|A country with a king or queen.
ruche|La maison des abeilles.|The house of the bees.
ruelle|Une petite rue étroite.|A very narrow street between buildings.
ruse|Un moyen malin de tromper quelqu'un.|A clever way to fool someone.
rusé|Malin comme un renard.|Clever like a fox.
sagesse|Les anciens en ont beaucoup.|What you learn with age and experience.
sage|Il réfléchit avant d'agir.|With a lot of experience and good judgement.
sanglier|Le cochon sauvage qu'adore Obélix.|A wild pig of the forest.
sapin|L'arbre de Noël.|The Christmas tree.
saule|Un arbre près de l'eau, on dit qu'il pleure.|A tree near water. It is often said to be weeping.
saumon|Un poisson rose, souvent fumé.|A pink fish that swims up rivers.
saut|Le kangourou en fait de très grands.|A big jump.
sauvetage|Les pompiers en font un quand quelqu'un est en danger.|When you save a person from danger.
scie|Elle a des dents et coupe le bois.|A tool with teeth that cuts wood.
seau|On le remplit d'eau pour laver le sol.|You carry water in it.
sein|La mère y nourrit son bébé.|A mother feeds her baby with it.
seigle|La céréale du pain qui va avec les huîtres.|A cereal used for dark bread.
semelle|Le dessous de la chaussure.|The bottom of a shoe.
sentier|Un petit chemin de randonnée.|A small way for walking in the forest.
seuil|On le franchit en entrant dans une maison.|The bottom of the door, where you enter a house.
sève|Le liquide qui circule dans l'arbre.|The liquid inside a tree.
sirène|Mi-femme, mi-poisson.|Half woman, half fish.
soin|Ce que l'infirmière donne au malade.|What a nurse gives you. "Take ...!"
sol|On marche dessus.|You walk on it.
souhait|On en fait un en soufflant les bougies.|You make one when you see a falling star.
souci|Un problème qui empêche de dormir.|A problem that keeps you awake at night.
soupir|On le pousse quand on est fatigué ou triste.|A long, tired breath out.
source|L'endroit où l'eau sort de terre.|The place where water comes out of the ground.
sourcil|La ligne de poils au-dessus de l'œil.|The line of hair above your eye.
sorcière|Elle a un balai et un chapeau pointu.|She has a broom and a black hat.
stage|L'étudiant y découvre le travail en entreprise.|A student does it to learn a job.
suie|La poudre noire dans la cheminée.|Black powder inside a chimney.
tablier|Le cuisinier le met pour ne pas se salir.|You wear it when you cook to stay clean.
talon|L'arrière du pied.|The back part of your foot.
tambour|On tape dessus pour faire de la musique.|You hit it to make music.
tamis|On y passe la farine pour enlever les grumeaux.|A kitchen tool with small holes, for flour.
tas|Des choses mises les unes sur les autres.|Many things put one on top of another.
taudis|Un logement très sale et en mauvais état.|A very poor part of a city.
taupe|Elle creuse des galeries dans le jardin.|An animal that makes holes in your garden.
taux|Celui du crédit est en pourcentage.|It is a percentage: the interest ...
témoin|Il a tout vu et le raconte au juge.|A person who saw the accident.
têtu|Il ne change jamais d'avis, comme un âne.|Like a donkey: never changes its mind.
thon|Un poisson souvent vendu en boîte.|A fish often sold in tins.
tiède|Ni chaud ni froid.|Not hot, not cold.
tige|Elle porte la fleur.|The long part of a flower, under the petals.
toile|Le peintre travaille dessus.|An artist paints on it.
tombe|On y dépose des fleurs à la Toussaint.|A place in the ground for a dead person.
tonneau|Le vin y vieillit.|A big round wooden container for wine or beer.
tonnerre|Le bruit de l'orage.|The loud noise in a storm.
torche|Elle éclaire dans le noir.|A light you hold in your hand.
trait|On le fait avec un crayon et une règle.|You make it with a pencil and a ruler.
traître|Il passe chez l'ennemi.|A person who helps the enemy.
tresse|Trois mèches de cheveux croisées.|Three pieces of hair crossed together.
trésor|Les pirates l'enterrent sur une île.|Pirates hide it on an island.
tribu|Un groupe de familles avec un même chef.|A group of people with one chief.
tronc|La partie de l'arbre entre les racines et les branches.|The thick part of a tree, or an elephant's nose.
trône|Le siège du roi.|The chair of a king.
troupeau|Un groupe de vaches ou de moutons.|A large group of cows.
truite|Un poisson de rivière, dans une mélodie de Schubert.|A river fish. Schubert wrote music about it.
tuile|Elle est en terre cuite, sur le toit.|A flat piece that covers a roof or a bathroom wall.
tuyau|L'eau passe dedans.|Water goes through it. Some people smoke one.
urne|On y met son bulletin de vote.|A vase for the ashes of a dead person.
usé|Il a trop servi.|Old and used too much.
vaisseau (navire)|Un grand bateau d'autrefois ou de l'espace.|A large ship.
vautour|Un oiseau qui mange des animaux morts.|A big bird that eats dead animals.
veine|Le sang y circule, sous la peau.|A blue line under your skin with blood in it.
velours|Un tissu doux et épais, pour les rideaux de théâtre.|A soft thick cloth, for a king's clothes.
verger|Un champ d'arbres fruitiers.|A field of fruit trees.
vertu|Le contraire du vice.|The opposite of vice.
verrou|On le tire pour bien fermer la porte.|A metal bar that keeps a door closed.
veuve|Son mari est mort.|A woman whose husband is dead.
vigne|La plante qui donne le raisin.|The plant that gives grapes.
vis|On la fixe avec un tournevis.|Like a nail, but you turn it.
vitesse|Elle est limitée à 130 sur l'autoroute.|How fast you go.
vitre|Le verre de la fenêtre.|The glass in a window.
voeu|Une promesse solennelle, comme celle du moine.|A serious promise at a wedding.
voie|Un chemin, ou les rails du train.|A road or a direction: "This ..., please!"
voûte|Le plafond arrondi d'une église.|A curved stone ceiling, or a strong room in a bank.
voyou|Un jeune bandit.|A violent bad man.
zèle|Une ardeur parfois exagérée au travail.|Very great energy for a cause.
aboyer|Le chien le fait.|A dog does it.
accrocher|Mettre un tableau au mur.|To put a picture on the wall.
agir|Faire quelque chose au lieu de parler.|To do something, or to play in a film.
déchirer|Mettre du papier en morceaux avec les mains.|To pull paper into pieces.
porter (un habit)|Avoir un vêtement sur soi.|To have clothes on your body.
ajouter|Mettre en plus.|To put one more. 2 + 2.
annuler|Décider que le rendez-vous n'aura pas lieu.|To say that a meeting will not happen.
appuyer|On le fait sur un bouton.|You do it to a button.
arroser|Donner de l'eau aux plantes.|To give a drink to your plants.
avaler|Faire descendre la nourriture dans la gorge.|To make food go down your throat.
avertir|Prévenir d'un danger.|To tell someone about a danger.
avouer|Dire que l'on est coupable.|To say "Yes, I did it."
bâiller|Ouvrir grand la bouche quand on est fatigué.|To open your mouth when you are tired.
balayer|Nettoyer le sol avec un balai.|To clean the floor with a broom.
bénir|Le prêtre le fait avec de l'eau.|A priest does it. People say it after a sneeze.
bouillir|L'eau le fait à cent degrés.|Water does it at 100 degrees.
chuchoter|Parler tout bas à l'oreille.|To speak very quietly.
coller|Fixer un timbre sur une enveloppe.|To put a stamp on an envelope.
coûter|Avoir un prix.|To have a price: "How much does it ...?"
creuser|Faire un trou dans la terre.|To make a hole in the ground.
croire|Penser que c'est vrai.|To think that something is true.
cueillir|Ramasser des fleurs ou des fruits.|To take flowers or fruit from a plant.
deviner|Trouver la réponse sans la connaître.|To give an answer when you do not know.
durer|Continuer un certain temps.|To go on for some time: "It will ... one hour."
échouer|Le contraire de réussir.|The opposite of to succeed.
effacer|On le fait avec une gomme.|You do it with a rubber.
élire|Choisir un président en votant.|To choose a president.
emprunter|Prendre un livre à la bibliothèque et le rendre.|To take a book from a library, then bring it back.
errer|Marcher sans but.|To walk with no special place to go.
éviter|Faire en sorte de ne pas rencontrer.|To stay away from something.
exiger|Demander avec force.|To ask very strongly.
flotter|Rester à la surface de l'eau.|To stay on top of the water.
fondre|La neige le fait au soleil.|Snow does it in the sun.
frotter|Passer la main plusieurs fois avec force.|To move your hand on something, again and again.
fuir|Partir en courant devant un danger.|To run away from danger.
gâcher|Jeter de la nourriture encore bonne.|To throw away good food.
glisser|On le fait sur la glace.|To move easily on ice.
grandir|Devenir plus haut avec l'âge.|To become bigger.
guérir|Ne plus être malade.|To become healthy again.
haïr|Le contraire d'aimer.|The opposite of to love.
hurler|Crier de toutes ses forces.|To shout very loudly, because of fear.
jurer|Promettre, ou dire des gros mots.|To promise, or to say bad words.
lécher|On le fait avec une glace.|You do it to an ice cream with your tongue.
lier|Attacher ensemble.|To tie together.
lutter|Se battre contre une difficulté.|To fight hard to do something.
mâcher|On le fait avec un chewing-gum.|You do it with gum.
manquer|Arriver après le départ du train.|To arrive after your bus has left.
mêler|Mettre ensemble plusieurs choses.|To put different things together.
mener|Être en tête et guider les autres.|To go first and show the others where to go.
mûrir|Le fruit le fait au soleil.|A fruit does it in the sun, before you eat it.
nier|Dire que ce n'est pas vrai.|To say that it is not true.
nouer|On le fait avec ses lacets.|You do it with your shoes or a rope.
nuire|Faire du mal à quelqu'un.|To hurt or damage.
obéir|Faire ce que l'on vous dit.|To do what you are told.
orner|Rendre plus beau avec des décorations.|To make something more beautiful.
oser|Avoir le courage de faire.|To be brave enough to do something.
parier|Miser de l'argent sur un cheval.|To risk money on a horse.
peser|Utiliser une balance.|To find how many kilos something is.
piquer|La guêpe et l'ortie le font.|A bee does it.
plaire|Rendre content, être apprécié.|To make someone happy. You also say it to be polite.
plier|On le fait avec une lettre ou une serviette.|You do it with a letter or a clean shirt.
plonger|Entrer dans l'eau la tête la première.|To go into the water head first.
prêter|Donner pour un temps, puis récupérer.|To give something for a time, then get it back.
punir|Priver un enfant de dessert.|To make a child pay for being bad.
raser|Enlever la barbe.|To cut off a beard.
régner|Le roi le fait.|A king or a queen does it.
rater|Ne pas réussir à toucher la cible.|To not hit the target.
rôtir|Cuire un poulet au four.|To cook a chicken in the oven.
saigner|On le fait quand on se coupe.|You do it when you cut your finger.
saisir|Prendre vite et avec force.|To take something quickly.
salir|Rendre sale.|To make dirty.
secouer|On le fait avec une bouteille de jus avant de l'ouvrir.|You do it to a bottle before you open it.
semer|Mettre des graines en terre.|To put seeds in the ground.
serrer|On le fait avec un citron pour avoir du jus.|You do it to a lemon to get juice.
souffler|On le fait sur les bougies.|You do it to candles on a cake.
soulever|Porter plus haut une chose lourde.|To move something heavy up.
subir|Devoir supporter une opération ou une épreuve.|To have an operation, for example.
taire|Ne pas dire un secret.|To make someone stop talking.
tisser|L'araignée le fait avec sa toile.|To make cloth from threads.
tondre|Couper l'herbe du jardin.|To cut the grass.
tousser|On le fait quand on a mal à la gorge.|You do it when you have a cold.
trahir|Donner les secrets d'un ami.|To tell a friend's secrets to the enemy.
traire|On le fait avec une vache, à la ferme.|A farmer does it to a cow.
trembler|On le fait de peur ou de froid.|Your hands do it when you are afraid.
tricher|Ne pas respecter les règles du jeu.|To not follow the rules of a game.
tricoter|Faire un pull avec de la laine.|To make a pullover with wool and needles.
vider|Enlever tout ce qu'il y a dedans.|To take everything out of something.
viser|Regarder la cible avant de tirer.|To point at the target before you shoot.
voguer|Avancer sur l'eau.|To travel on water with the wind.
six|Le nombre de faces d'un dé.|The number of sides on a dice.
long|Le contraire de court.|The opposite of short.
âge|Le nombre d'années que l'on a vécues.|The number of years you have lived.
air|On le respire.|You breathe it.
désert|Un endroit très sec, comme le Sahara.|A very dry place, like the Sahara.
lion|Le roi des animaux.|The king of the animals.
note|Le professeur la donne à un devoir.|A few words written to remember something.
question|Elle attend une réponse.|It waits for an answer.
rare|On n'en voit pas souvent.|You do not see it often.
rat|Comme une grosse souris, il vit dans les égouts.|Like a big mouse, it lives in sewers.
village|Plus petit qu'une ville.|Smaller than a town.
clown|Il a un nez rouge au cirque.|He has a red nose at the circus.
crime|Un acte très grave puni par la loi.|A very serious act against the law.
dune|Une colline de sable.|A hill of sand.
élite|Le groupe des meilleurs.|The group of the best people.
mule|La fille d'un âne et d'une jument.|Its father is a donkey, its mother a horse.
ode|Un poème solennel.|A solemn poem.
olive|Un petit fruit vert ou noir de Provence.|A small green or black fruit, good for oil.
poison|Il tue celui qui l'avale.|It kills the person who swallows it.
vice|Une mauvaise habitude, le contraire de la vertu.|A bad habit, the opposite of virtue.
aléa|Le joueur de dés vit avec, l'assureur le calcule.|An insurer puts a price on it.
âtre|Le cœur de la maison, quand il fait froid.|The warm heart of an old house.
auge|Le porc y trouve table mise.|A table laid for pigs.
aulne|Il aime avoir les pieds dans l'eau, au bord des rivières.|This tree likes to keep its feet wet.
amont|Le saumon s'y rend pour finir ses jours.|Where the salmon is heading.
apogée|Après lui, on ne peut que redescendre.|The glory time, before the decline.
aïeul|Il figure tout en haut de l'arbre, sans y grimper.|High up in the family tree.
amarre|Le bateau la largue avant de partir.|A ship slips it before leaving.
astuce|Le renard des fables n'en manque jamais.|The fox in the fable has plenty.
badaud|Un accident l'arrête, sans qu'il y soit pour rien.|He stops, stares and does nothing.
balafre|Le sabre la signe sur une joue.|A blade's long signature.
barde|Chez Astérix, on le fait taire avant le banquet.|Shakespeare, to his admirers.
bélier|Il a des cornes, défonce les portes et ouvre le zodiaque.|It has horns, breaks doors and opens the zodiac.
blaireau|Il creuse la nuit, ou fait mousser le savon le matin.|A striped face that digs at night.
bobine|Le fil y tourne en rond.|Thread goes round in circles on it.
bouleau|Il porte une écorce blanche qui pèle.|It wears white and peels.
bourreau|Personne ne voulait de lui comme voisin, encore moins comme client.|He had the last word on your neck.
bourrasque|Elle retourne les parapluies sans prévenir.|It turns umbrellas inside out.
braise|Elle rougit encore quand la fête est finie.|It still glows when the party is over.
brebis|Elle peut être égarée, galeuse, ou donner du roquefort.|Her milk makes Roquefort.
bribe|C'est tout ce qu'on attrape d'une conversation lointaine.|All you catch of a distant talk.
burin|Le marteau lui tape dessus, et la pierre cède.|It gets hit, and the stone gives way.
cachot|On y était au frais, mais sans vue.|Cool rooms, no view, no key.
cafard|On peut l'avoir dans la cuisine, ou dans le cœur.|Turn on the light, and it runs.
caille|Petite, ronde, et pourtant on la dit chaude.|Its eggs are tiny and speckled.
carquois|Cupidon le porte sur l'épaule.|Cupid wears it over his shoulder.
chaume|Il coiffe les vieilles maisons normandes.|A haircut for a country cottage.
chenil|On y dort mal : tout le monde aboie.|A noisy hotel: every guest barks.
chope|Elle mousse à Munich.|It foams in Munich.
cime|L'alpiniste y plante son drapeau.|Climbers plant a flag there.
ciguë|La dernière tisane de Socrate.|The last drink of Socrates.
cigogne|On lui prête beaucoup de naissances.|It gets the credit for many babies.
cire|Icare aurait dû s'en méfier.|Icarus should not have trusted it.
clairière|Un trou de lumière dans la forêt.|A hole of light in the forest.
colporteur|Son magasin tenait sur son dos.|He carried his shop on his back.
corvée|Personne ne se bat pour elle.|Nobody fights to do it.
coucou|Locataire sans scrupules, il sort aussi des horloges suisses.|A bad tenant that lives in clocks too.
courroux|La mauvaise humeur des dieux.|Grapes may have it, says Steinbeck.
crinière|Le lion la porte sans jamais la coiffer.|A lion never combs it.
dague|Une épée qui n'a pas grandi.|Macbeth saw one floating before him.
dédale|Sans le fil d'Ariane, on y reste.|Take a thread if you want to get out.
dédain|On le montre de haut, du bout des lèvres.|It looks down its nose at you.
dîme|Un dixième pour le curé.|One tenth for the Church.
douve|Le château s'y mire, l'ennemi s'y mouille.|The castle's wet belt.
ébène|Sur le piano, elle fait les dièses.|On a piano, it does the sharps.
échasse|Le berger landais y prenait de la hauteur.|It makes any clown tall.
écluse|Les bateaux y prennent l'ascenseur.|A lift for boats.
écueil|Sous l'eau ou dans un projet, mieux vaut le voir venir.|A trap waiting in every good plan.
effroi|Il dresse les cheveux et coupe les jambes.|Fear of what is still to come.
encens|Un des trois cadeaux des Rois mages.|It smokes, but nobody calls the firemen.
énigme|Le Sphinx en posait, et mangeait les perdants.|The Sphinx asked one, and ate the losers.
ermite|Il fuit la foule, comme un certain bernard.|A crab who loves borrowed shells, or a lonely saint.
essaim|Un seul nuage, mille dards.|One cloud, a thousand stings.
étal|Le poissonnier y couche ses soles.|The fishmonger's bed of ice.
étrier|Le cavalier y met le pied, et l'oreille en cache un.|A rider's foothold, and a tiny ear bone.
faille|San Francisco vit dessus.|A crack between friends or continents.
fange|Le cochon s'y vautre, la réputation s'y perd.|Good for pigs, bad for reputations.
faon|Bambi, avant les bois.|Bambi, before the antlers.
faucille|Elle accompagnait le marteau sur un drapeau.|It shared a flag with a hammer.
faux (outil)|L'outil préféré de la Mort.|Death never goes out without it.
festin|Obélix n'en laisse pas une miette.|Obelix leaves no crumbs after it.
fiel|Certains trempent leur plume dedans.|Bitter stuff, or sheer nerve.
fléau|Attila était celui de Dieu.|Attila was God's own.
fougère|Elle déroule sa crosse à l'ombre.|It unrolls in the shade, never flowers.
fourreau|L'épée y dort en temps de paix.|Where the sword sleeps in peacetime.
fronde|David l'a rendue célèbre aux dépens d'un géant.|David used it to cut a giant short.
fumier|Il sent mauvais, mais les roses l'adorent.|It stinks, but roses love it.
furet|Il court, il court, du bois joli.|A long thin hunter for narrow holes.
gerbe|De blé aux champs, de fleurs au cimetière.|Wheat tied at the waist.
geôlier|Il a toutes les clés, mais reste enfermé la journée.|He has all the keys, yet spends his days inside.
glaive|Le gladiateur lui doit son nom.|A heavy blade for a strong Scot.
gland|Le chêne commence petit, avec lui.|Every mighty oak starts as one.
glas|On ne sonne pas lui pour un mariage.|This bell never rings for a wedding.
gouffre|Il attire le spéléologue et l'argent des mauvais comptes.|Stare long enough, and it stares back.
gousse|Celle d'ail fait fuir les vampires.|Peas, whales and music can share one.
griffe|Le chat la rentre, le couturier la signe.|A cat hides it until it is needed.
grès|Les Vosges en rougissent.|Petra was carved in it.
grive|Faute d'elle, on mange des merles.|A speckled singer that loves snails.
guet|Le complice le fait pendant que l'autre vole.|The thief's friend who stays outside.
gui|On s'embrasse dessous au Nouvel An.|An excuse for a Christmas kiss.
hêtre|À l'oreille, il existe vraiment.|By the sound of it, sand and sea.
houe|Le jardinier s'y courbe sur ses rangs.|Bad news for weeds.
houle|Elle berce les marins et vide les estomacs.|It rocks sailors and empties stomachs.
huée|Le contraire d'un bis, pour un acteur.|The opposite of an encore.
if|Un conifère des cimetières, qui pose ses conditions en anglais.|Said aloud, it points at you. Archers loved its wood.
intrus|Cherchez-le : il n'a rien à faire là.|The guest nobody invited.
jachère|Le champ s'y repose un an.|A field on holiday.
jante|Le pneu s'y accroche.|The tyre hangs on to it.
jars|Le mari de l'oie.|What's good for the goose is good for him.
javelot|On le lance loin, sans espérer qu'il revienne.|An Olympic spear.
jonc|Il plie comme le roseau, et finit en corde ou en bague.|A water plant always in a hurry.
joug|Les bœufs le portent, les peuples le secouent.|Oxen bear it, peoples throw it off.
jument|La mère du poulain.|She gives you dreams at night, they say.
labeur|Le pain quotidien se gagne avec lui.|Double, double, and trouble, say the witches.
lacune|L'élève la comble, avec un peu de chance.|London asks you to mind it.
larcin|Un petit vol, sans avion.|Property, according to Proudhon.
lichen|Ni mousse ni champignon, il habille les pierres.|Half alga, half fungus, all patience.
lie|Le fond du tonneau, ou de la société.|The bottom of the barrel.
limace|Un escargot sans domicile fixe.|A homeless snail.
limon|Le Nil en faisait cadeau à l'Égypte.|The Nile's yearly gift to Egypt.
linceul|Le dernier vêtement, sans poches.|The last garment, without pockets.
litige|Le juge en vit.|What keeps judges busy.
loir|Il dort comme lui-même.|Alice met it asleep in a teapot.
loquet|Il ferme la porte sans clé.|It shuts the gate without a key.
lueur|Un reste d'espoir au fond du tunnel.|A little hope in someone's eye.
mâchoire|Samson se battit avec celle d'un âne.|It drops when you are amazed.
maillet|Le croquet et le juge en ont besoin.|Croquet needs it, and so do judges.
manoir|Les fantômes écossais y logent volontiers.|Scottish ghosts like to stay there.
massue|Hercule ne sortait pas sans elle.|Hercules carried it, and never paid to join.
meule|Elle écrase le blé, ou c'est un gros fromage.|A heavy thing to wear around your neck.
moyeu|Il reste au centre pendant que la roue tourne.|The wheel turns, it stays in the middle.
mufle|Le nez du bœuf, ou un homme sans manières.|A dog's nose, or what keeps it from biting.
natte|Tressée, sur le sol ou dans le dos.|The cat sat on it.
nectar|La boisson des dieux et des colibris.|Gods and hummingbirds drink it.
novice|Il débute, au couvent ou ailleurs.|The monastery's beginner.
ogre|Il sentait la chair fraîche avant le Petit Poucet.|Shrek is a friendly one.
orée|Le promeneur y quitte le soleil pour les arbres.|The city gives up there.
orfèvre|Il connaît le poids de l'or, en la matière.|He beats the precious metal for a living.
orme|Attendre sous lui, c'est attendre pour rien.|Freddy's nightmare street.
ouïe|Beethoven l'a perdue, pas la musique.|Beethoven lost it, and kept composing.
outre|Ulysse y transporta les vents.|Ulysses kept the winds in something like it.
oubli|Le fleuve Léthé en offrait.|The river Lethe offered it.
pacte|Faust en a signé un mauvais.|An ark was built to hold it.
pagaie|Sans elle, le canoë décide tout seul.|Without it, the canoe decides.
pavot|Il a endormi Dorothée sur la route d'Oz.|It sent Dorothy to sleep near Oz.
peuplier|Il monte droit en files au bord des routes.|A tall tree that stands in line.
pie|Bavarde, voleuse, et fan de ce qui brille.|One for sorrow, two for joy.
pilori|On y exposait les tricheurs aux tomates.|Head and hands out, tomatoes in.
poix|Elle colle aux doigts et aux assiégeants.|As black as it can be.
potence|Le pendu du jeu de lettres la dessine.|Every wrong letter builds it.
prêche|Le dimanche, il endort parfois.|Some sleep through it on Sundays.
proue|Jack et Rose y jouent les oiseaux.|Jack and Rose played birds there.
poupe|Le vent y pousse quand tout va bien.|The back of a ship, or a strict face.
quille|Elle stabilise le bateau, ou tombe au bowling.|It keeps the ship upright.
radeau|Celui de la Méduse est au Louvre.|Huck Finn's home on the river.
ragot|Il court plus vite que la vérité.|It runs faster than the truth.
rapace|Il a l'œil perçant et le bec crochu.|Hooked beak, or Jurassic star.
renne|Le moteur du Père Noël.|Santa's engine.
rictus|Un sourire qui n'a rien de gai.|The Cheshire cat leaves it behind.
rixe|Elle commence au bar et finit au poste.|It starts in a bar and ends in a cell.
ronce|Elle griffe d'abord, elle offre des mûres ensuite.|First it scratches, then it gives you jam.
rustre|Il mange avec les doigts et ne dit pas merci.|He eats with his fingers and never says thanks.
sabot|Le cheval le ferre, le paysan le chaussait.|A horse's shoe goes under it.
sablier|On le retourne pour recommencer.|Time runs out of its thin waist.
salve|Plusieurs coups d'un coup.|Many shots at once, or a tennis stroke.
sangsue|Le médecin d'autrefois la collait au malade.|The old doctor's hungry assistant.
scarabée|Sacré en Égypte, batteur à Liverpool.|Change one letter, and it plays in Liverpool.
sceau|À l'oreille, il porte l'eau ; en vrai, il porte la cire.|Wax that keeps a secret.
sceptre|Le roi le tient quand il a les mains libres.|A king's stick.
serf|Il appartenait à la terre du seigneur.|He belonged to his lord's land.
serre (oiseau)|L'aigle la referme sur le lièvre.|The eagle closes it on the hare.
sillon|La charrue le trace, le disque aussi.|A plough's line, or a worried brow's.
sobriquet|« Le Bref » pour Pépin.|"The Conqueror" for William.
socle|La statue s'y tient debout.|Statues and idols stand on it.
sosie|Un autre vous-même, sans lien de famille.|Your face, on someone else.
soufre|L'odeur du diable.|The devil's perfume.
sournois|Il sourit par-devant et frappe par-derrière.|Like a fox.
stupeur|Elle laisse bouche bée.|It leaves your mouth open.
taon|Il pique les vaches, et Io s'enfuit.|It bites cattle, and hurts.
tertre|Trop petit pour être une colline.|Too small to be a hill.
tique|Elle attend sa proie dans l'herbe haute.|It waits in the grass, or says tock next.
torpeur|Elle tombe sur la ville à l'heure de la sieste.|Winter state of the hedgehog.
toupie|Elle danse sur la pointe, puis tombe.|It spins until it drops, or sits on a mountain.
trappe|Le magicien et le moine y disparaissent.|Magicians love to vanish through it.
trêve|Les armes s'y taisent, surtout à Noël.|Guns fall silent, as at Christmas 1914.
treuil|Il sort le 4 × 4 de la boue.|It pulls the jeep out of the mud.
trac|Il monte avant que le rideau se lève.|Actors have them before the curtain.
usure|Le temps en est l'artisan, le banquier aussi.|And tear comes with it.
vacarme|Ce que les voisins reprochent à la fête.|What the neighbours hate about your party.
verglas|La chaussée devient patinoire.|Cars dance on it in winter.
vertige|Hitchcock en a fait un film.|Hitchcock made a film about it.
vestige|Il reste quand la ville a disparu.|What stays when the rest is gone.
yack|Il porte du poil long et les bagages des Tibétains.|Hairy porter of Tibet.
zeste|Un peu de citron, sans le jus.|Lemon skin, or joy of living.
bagout|Le camelot en vit.|The salesman's music, or the rain's.
cagnotte|Le loto la fait grossir chaque semaine.|Three cherries in a row.
chimère|Lion, chèvre et serpent, ou rêve impossible.|Lion, goat and snake in one.
cloison|On entend le voisin à travers.|A thin wall, or a country cut in two.
crépuscule|Le soleil y fait ses adieux.|When the sun says goodbye.
écho|Il a toujours le dernier mot en montagne.|It always has the last word.
éloge|On le fait souvent quand l'intéressé n'entend plus.|Everyone likes to hear it.
embûche|Elle attend le héros à chaque chapitre.|A small problem, or torn tights.
égarement|Un faux pas de la raison.|Erasmus wrote in praise of it.
fiasco|Le contraire d'un triomphe.|A failure, or an old computer disk.
friche|Les herbes folles y sont chez elles.|T. S. Eliot wrote a poem about one.
heurt|Deux choses s'y rencontrent trop vite.|Cymbals, colours or a punk band.
hoquet|Une bonne frayeur le fait passer.|A good fright may cure it.
idylle|L'amour avant la première dispute.|Love before the first quarrel.
indice (enquête)|Sherlock le ramasse avec une loupe.|You are reading one now.
ivraie|On la sépare du bon grain.|It is parted from the wheat.
jalousie|Othello en est mort, Desdémone aussi.|The green-eyed monster.
ardu|Comme une pente raide ou un problème de maths.|Like climbing Everest without shoes.
aride|Le désert, ou un livre sans images.|Like the Sahara, or a dull lecture.
blême|La couleur de la peur sur un visage.|The face of someone who saw a ghost.
câlin|L'enfant en réclame un avant de dormir.|A child asks for one at bedtime.
cupide|Midas l'était, et l'a regretté.|King Midas was, and regretted it.
désuet|Comme une lettre à la machine.|Like a fax machine.
épars|Comme des cheveux au vent ou des maisons au loin.|Like toys on a child's floor.
exigu|Comme un studio parisien.|Like a cheap seat on a plane.
fourbe|Il vous serre la main et vous fait les poches.|Shakes your hand and picks your pocket.
frêle|Un coup de vent pourrait l'emporter.|A breeze could carry them off.
hautain|Il regarde les autres depuis son nuage.|Nose in the air.
hirsute|Le peigne a renoncé.|Scooby-Doo's hungry friend.
indemne|La voiture est morte, pas lui.|The car is dead, the driver is fine.
las|Il a trop marché, ou trop attendu.|Ready to drop.
lugubre|Comme un cimetière sous la pluie.|Like a graveyard in the rain.
morne|Waterloo, selon Victor Hugo.|Like a wet Sunday with nothing on.
oisif|Il est assez riche pour ne rien faire.|Running, but going nowhere.
pieux|Il connaît le chemin de l'église, ou se plante en terre.|On their knees every evening.
rauque|Une voix de fumeur.|After the match, the fans are.
rêche|La barbe de trois jours au toucher.|Like sandpaper, or a bad joke.
sagace|Comme le nez de Sherlock.|Hard to fool in business.
svelte|La taille de guêpe lui va bien.|The opposite of stout.
tacite|Personne n'a rien dit, tout le monde a compris.|Nobody said it, everybody knew.
ténu|Comme un fil d'araignée.|Hanging by a thread.
terne|Ni brillant, ni drôle.|All work and no play makes Jack so.
vil|Le plomb, pour l'alchimiste.|Like a villain's heart.
vorace|Rien ne reste dans son assiette.|Like a shark, or a great reader.
abdiquer|Édouard VIII l'a fait par amour.|Edward VIII did it for love.
abolir|Faire à l'esclavage ce que fit Schœlcher.|What Lincoln did to slavery.
abattre|Le bûcheron le fait au chêne.|What a lumberjack does to trees.
affûter|Le boucher le fait avant de couper.|To give an edge to a blade or a skill.
amadouer|Obtenir par la douceur ce que la force n'a pas eu.|To win over with honey.
apaiser|La musique le fait aux mœurs, le lait au bébé.|What music does to a savage beast.
apprivoiser|Le renard le demande au Petit Prince.|The fox asks the Little Prince to do it.
bafouer|Traiter la loi comme un paillasson.|To treat the law like a doormat.
bannir|Ce que Vérone fit à Roméo.|What Verona did to Romeo.
bercer|La mère le fait au bébé, la mer au bateau.|Babies like it, and so did Elvis.
bouder|Bras croisés, lèvre en avant, plus un mot.|Arms crossed, lip out, not a word.
braire|L'âne n'a pas d'autre chanson.|The donkey's only song.
broder|Ajouter du fil au tissu, ou du faux au vrai.|To add thread to cloth, or lies to a story.
brouter|Déjeuner sur l'herbe, version vache.|A cow's picnic, or a scratched knee.
châtier|Qui aime bien le fait bien, dit-on.|What strict masters loved to do.
chérir|Jusqu'à ce que la mort nous sépare.|To love and... until death us do part.
couver|La poule le fait, la grippe aussi.|What hens and worried people do.
duper|Le renard l'a fait au corbeau.|What the fox did to the crow.
éclore|Le poussin et la rose le font au printemps.|A chick does it, and so does a plot.
élaguer|Le jardinier le fait à l'arbre, l'éditeur au roman.|The gardener does it, and it's a dried fruit.
enfreindre|Passer au rouge, par exemple.|To drive through a red light, in legal terms.
épier|La concierge le fait derrière son rideau.|What Bond does for a living.
esquiver|Le boxeur le fait au coup, le lâche à la question.|Boxers do it, and it's an American car.
évincer|Prendre la place de l'autre sans dire pardon.|To push a leader out of his chair.
flétrir|Ce que fait le bouquet au bout d'une semaine.|What a bouquet does after a week.
gémir|Le blessé le fait, le vieux parquet aussi.|The wounded do it, and so do complainers.
gravir|L'alpiniste le fait, l'ambitieux aussi, échelon par échelon.|What ivy and ambition both do.
hennir|La réponse du cheval.|The horse's reply.
humer|Ce que fait le nez au-dessus du vin.|What dogs do when they meet.
maudire|La treizième fée le fit au berceau.|What the bad fairy did at the cradle.
moudre|Don Quichotte a vu des géants occupés à cela.|Coffee beans know the feeling.
museler|Empêcher de mordre, le chien ou la presse.|To silence, or to tell a joke.
narguer|Tirer la langue, sans forcément la sortir.|To wave a red flag at a rival.
parer|Le gardien ou l'escrimeur doit le faire.|What a fencer does, then ripostes.
pétrir|Le boulanger le fait avant l'aube.|The baker does it before dawn.
railler|Cyrano le faisait mieux que personne sur son nez.|To imitate with cruelty.
renier|Pierre le fit trois fois avant le chant du coq.|What Peter did three times before dawn.
ronger|Le chien le fait à l'os, le remords à l'homme.|Rats do it to ropes, guilt to people.
rugir|La MGM le fait faire à son lion.|The MGM lion gets paid to do it.
scinder|Faire deux partis avec un seul.|A banana in a dessert, or a group in two.
sombrer|Le Titanic l'a fait en moins de trois heures.|The Titanic did it, and dishes go in one.
tituber|Marcher après le dernier verre de trop.|To walk after one glass too many.
tordre|Ce qu'on fait au linge mouillé.|What you do to a wet cloth.
traquer|Suivre la bête jusqu'à son dernier refuge.|To follow in silence, or part of a flower.
trinquer|Lever son verre, ou payer pour les autres.|What you do with champagne, or bread.
`;
if (typeof module !== 'undefined') module.exports = DEFINITIONS;
