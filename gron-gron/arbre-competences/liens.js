// ===================== ARBRE DES COMPÉTENCES : LES LIENS =====================
// Les armes viennent de ../arbre-armes/armes.js. Par défaut, une arme part de celle d'avant dans sa ligne.
// PARENTS change ce départ : "Arme" : "Arme d'où elle part". C'est ce qui fait les embranchements.
const CENTRE="Caillou";
const PARENTS={
// les 4 grandes branches partent du caillou ; celle du bâton se coupe en tranchant / contondant après la massue
"Lance":"Caillou","Bâton":"Caillou","Torche":"Caillou",
// tirer et lancer
"Arquebuse":"Arbalète","Arbalète à répétition":"Arbalète","Arbalète de poing":"Arbalète","Orgue à canons":"Arbalète à répétition","Gatling":"Orgue à canons","Fusil d’assaut":"Fusil à répétition",
// frapper
"Marteau à énergie":"Marteau de guerre","Tronçonneuse":"Hache de guerre",
"Fouet électrique":"Fouet",
// exploser
"Fusée chinoise":"Flèche enflammée","Fusée Congreve":"Fusée chinoise","Roquette":"Fusée Congreve","Fusée V2":"Roquette","Missile":"Fusée V2",
"C4":"Dynamite",
// aider
"Cyberattaque":"Taser",
"Bolas":"Fronde",
// recollées ailleurs après le tri du 24/12
// v7 : tri et décisions de Gaël du 24/12 (tronc des cailloux jusqu'à l'arbalète, lances et jet en ligne droite, bras alien à part)
"Sarbacane":"Fronde 3","Arc":"Sarbacane","Arc composite":"Arc","Arc long, yumi":"Arc composite","Arbalète":"Arc long, yumi","Tromblon":"Arbalète","Hache de jet":"Boomerang","Tomahawk":"Hache de jet","Shuriken":"Tomahawk","Disque laser":"Shuriken","Sagaie en os":"Propulseur","Lance de bronze":"Sagaie en os","Javelot de fer":"Lance de bronze","Hallebarde":"Lance à feu","Arbalète lourde":"Hallebarde","Poignard de bronze":"Poignard en os","Marteau de guerre":"Hache polie","Taser":"Épée de chevalier","Bras alien soudé":"Caillou",
// v8 : suite du tri de Gaël, 24/12 au soir
"Dynamite":"Flèche enflammée","Grenade à main":"Dynamite","Bombe atomique":"Missile guidé","Frappe orbitale":"Bombe atomique","Mitraillette":"Gatling","Mitrailleuse lourde":"Mitraillette","Cocktail Molotov":"Mitrailleuse lourde","Lance-flammes":"Cocktail Molotov","Jet de plasma":"Lance-flammes","Poignard en os":"Massue","Katana":"Épée de bronze","Épée viking":"Katana","Épée de chevalier":"Épée viking","Lame laser":"Arme sonique","Os et dents de dinos":"Massue à dents","Masse d’armes":"Os et dents de dinos","Fléau d’armes":"Masse d’armes","Fouet":"Fléau d’armes","Hache de guerre":"Hache polie","Boomerang":"Sarbacane","Trident":"Javelot de fer","Lance à feu":"Trident","Fusil à plasma":"Fusil d’assaut"
};
// Sorties de l'arbre (toujours dans la page en lignes). Pour en remettre une : effacer son nom ici.
const ENLEVEES={
decor:["Fortifications","Tranchées","Griffe d’Archimède","Bélier","Tour de siège"], // liées à des bâtiments : peut-être utiles comme décor du jeu
ennemis:["Catapulte","Onagre","Trébuchet","Baliste, scorpion","Baliste à répétition","Arbalète géante",
 "Pirogue de guerre","Char de guerre","Trirème","Cavalerie","Éléphant de guerre","Char de Léonard","Galion","Ballon","Cuirassé","Zeppelin","Char d’assaut","Avion de combat","Hélicoptère","Sous-marin nucléaire","Avion furtif",
 "Canon de bronze","Canon de campagne","Canon Parrott","Canon antiaérien","Canon à rouages","Hwacha"], // machines de siège, canons et locomotion : pas pour Gron Gron, plutôt des ennemis plus tard
gael:["Filet","Lasso","Liane à nœud",
 "Hameçon en os","Grappin","Miroir ardent","Piège à fosse","Chausse-trape","Mine à poudre","Mine marine","Mine moderne","Mine à gravité","Fil barbelé","Bouclier en peau","Ceste","Griffes de tigre","Katar","Coup-de-poing américain","Bouclier, casque","Bouclier cerclé","Formation en tortue","Pavois","Bouclier antiémeute",
 "Chakram","Francisque","Couteau de silex","Poignard de silex","Poignard de cuivre","Épée franque","Épée dadao","Sabre d’abordage","Sabre de cavalerie","Gros marteau","Hache de bronze","Hache danoise","Macuahuitl","Kusarigama","Gants électriques","Dory grecque","Sarisse","Naginata","Lance de uhlan","Harpon barbelé","Rocher roulé","Pierre en cloche","Fusil hypodermique","Faux de guerre","Pique révolutionnaire","Lance à énergie","Poignée de cailloux","Fronde à grenaille","Pluie de flèches",
 "Biface","Xiphos","Glaive","Épée longue en fer","Épée bâtarde","Espadon","Rapière","Baïonnette","Nunchaku","Bâton de jet","Fusil à air comprimé","Fusil à vapeur","Laser anti-drone","Pistolet à silencieux","Pilum","Lance franque, viking","Lance de chevalier","Bombarde","Torpille","Mortier","Gaz","Grenade à mèche","Grenade aveuglante","Napalm","Feu grégeois","Pot à feu","Khépesh","Sabre courbe, dao","Canon à plasma","Hache de cuivre"], // « Reste pas » de Gaël, 24/12 (proposées par Claude : faux, pique révolutionnaire, lance à énergie, poignée de cailloux, fronde à grenaille, pluie de flèches, khépesh, sabre courbe, canon à plasma, hache de cuivre) : utilisables par des ennemis
bonus:["Cotte de mailles","Armure de plaques","Gilet pare-balles","Exosquelette"], // idée de Gaël : bonus à trouver dans le jeu, 1 ou 2 cœurs temporaires en plus
compagnon:["Animal dressé","Chien de guerre","Faucon","Pigeon voyageur","Avion télécommandé","Drone armé","Drone kamikaze","Nanorobots"], // à remettre dans l'arbre du compagnon (petit rond à côté de Gron Gron)
fusion:["Fléchettes empoisonnées","Gourdin en os"] // réunies avec la sarbacane et avec les os de dinos
};
// Armes rangées ici dans une autre ligne que sur la page en lignes
const AUTRE_LIGNE={"Lance à feu":"piques","Sagaie en os":"lance"};
// Les grandes branches (logique de Gaël : la façon de jouer) : [1re arme, nom, couleur du trait, 1 = fourche de la branche au-dessus]
const BRANCHES=[["2 cailloux","Cailloux : lancer, tirer","#6fb4e8"],["Lance","Lances : une par une","#f0b45a"],["Bâton","Corps à corps","#b79cf0"],["Poignard en os","Tranchant","#f2f2e6",1],["Massue à dents","Contondant","#e58fc0",1],["Torche","Feu et explosifs","#ff7f5c"],["Bras alien soudé","Bras alien : très cher, fin du jeu","#5fe0b0"]];
// Noms affichés ici à la place de ceux du catalogue
const RENOMME={"Os et dents de dinos":"Gourdin en os de dino"};
// Direction de chaque branche au départ du caillou, en degrés (0 = droite, 90 = bas, 180 = gauche, -90 = haut)
const CAP={"2 cailloux":0,"Lance":30,"Bâton":135,"Torche":-135,"Bras alien soudé":-60};
// Objets à trouver : simple note d'idée, sans effet sur l'arbre. [objet, où le trouver, 1 = déjà dans le jeu]
const OBJETS={
"Propulseur":["Un os","Sur un squelette.",1],
"Lance":["La lance perdue","Au nid de l’oiseau géant, stage secret du prologue.",1],
"Massue":["Un lien et une pierre taillée","Dans le marais puis la carrière du prologue.",1],
"Os et dents de dinos":["Une dent de T-rex","Chapitre Dinosaures, sur le boss."],
"Fronde":["Une lanière de cuir","Âge de pierre, sur un animal chassé."],
"Arc":["Une corde en boyau","Âge de pierre, sur un loup."],
"Sarbacane":["Du poison de plante","Pour ses fléchettes empoisonnées. Jungle, chapitre Aztèques et Incas."],
// (sortie) "Hache de cuivre":["Du minerai de cuivre","Chapitre Âge du cuivre, dans la montagne d’Ötzi."],
"Poignard de bronze":["De l’étain","Âge du bronze, sur un marchand : cuivre + étain = bronze."],
// (sortie) "Khépesh":["L’épée du pharaon","Chapitre Égypte, dans un tombeau."],
// (sortie) "Épée longue en fer":["Une forge","Chapitre César et la Gaule, dans un village gaulois."],
"Trident":["Le trident d’un gardien","Chapitre Atlantide."],
"Arbalète":["Une détente en bronze","Chapitre Chine impériale."],
// (sortie) "Feu grégeois":["Du naphte (pétrole)","Chapitre Croisades, étape à Constantinople."],
"Lance à feu":["La poudre noire","Chapitre Chine impériale. Sans elle, pas d’arme à feu."],
// (sortie) "Bombarde":["Une cloche à fondre","Chapitre guerre de Cent Ans, dans une église en ruine (avec la poudre de Chine)."],
"Arbalète lourde":["Un cranequin (manivelle pour tendre la corde)","Chapitre guerre de Cent Ans."],
// (sortie) "Hache danoise":["La hache d’un jarl","Chapitre Vikings, sur le drakkar."],
// (sortie) "Faucon":["Un œuf de faucon","Chapitre Empire mongol."],
"Katana":["De l’acier de sabre","Chapitre Japon féodal, chez un forgeron."],
"Shuriken":["L’étoile d’un ninja","Chapitre Japon féodal."],
// (sortie) "Macuahuitl":["Des lames d’obsidienne","Chapitre Aztèques et Incas, près d’un volcan."],
"Arquebuse":["Une mèche et un canon de fer","Chapitre Léonard de Vinci (avec la poudre de Chine)."],
"Pistolet à silex":["Un silex","Chapitre Pirates. Clin d’œil : la pierre du tout début ressert."],
"Fusil long rayé":["Un canon rayé","Chapitre Révolution américaine."],
"Fusée Congreve":["Une caisse de fusées anglaises","Chapitre Napoléon."],
"Revolver":["Des cartouches en métal","Chapitre Far West."],
"Dynamite":["De la nitroglycérine","Chapitre Far West, sur le chantier du chemin de fer."],
"Gatling":["Une manivelle","Chapitre guerre de Sécession, train blindé."],
"Taser":["Une bobine électrique","Chapitre Steampunk, chez le savant fou."],
"Fusil à lunette":["Une lentille de télescope","Temps modernes, dans l’atelier de Galilée."],
"Bombe atomique":["De l’uranium","Ère atomique, dans la base secrète."],
// (sortie) "Laser anti-drone":["Un rubis","Ère atomique, dans un labo : le premier laser (1960) utilisait un rubis."],
"Missile guidé":["Une puce GPS","Ère numérique, dans un satellite tombé."],
// (sortie) "Drone armé":["Une puce électronique","Ère numérique, sur un robot de sécurité."],
"Railgun":["Des aimants géants","Futur, sur un vaisseau."],
"Pistolaser":["Le pistolaser du boss","Sur le grand gris du prologue, bien plus tard."],
"Armes de cristal":["Un cristal d’énergie","Chapitre Atlantide."],
"Fusil à plasma":["Une cellule d’énergie alien","Chapitre Planète des aliens."]
};
