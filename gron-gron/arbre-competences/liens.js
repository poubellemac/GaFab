// ===================== ARBRE DES COMPÉTENCES : LES LIENS =====================
// Les armes viennent de ../arbre-armes/armes.js. Par défaut, une arme part de celle d'avant dans sa ligne.
// PARENTS change ce départ : "Arme" : "Arme d'où elle part". C'est ce qui fait les embranchements.
const CENTRE="Caillou";
const PARENTS={
// premières branches, reliées au caillou
"Lance":"Caillou","Bâton":"Caillou","Biface":"Caillou","Gourdin en os":"Caillou","Rocher roulé":"Caillou","Torche":"Caillou","Piège à fosse":"Caillou","Animal dressé":"Caillou","Bouclier en peau":"Caillou","Bras alien soudé":"Caillou",
// tirer et lancer
"Poignée de cailloux":"3 cailloux","Arbalète":"Arc","Arc long, yumi":"Arc composite","Arquebuse":"Arbalète","Pluie de flèches":"Arc","Arbalète à répétition":"Arbalète","Arbalète de poing":"Arbalète","Baliste à répétition":"Baliste, scorpion","Orgue à canons":"Bombarde","Hwacha":"Fusée chinoise","Gatling":"Orgue à canons","Mitraillette":"Gatling","Canon à plasma":"Mitrailleuse lourde","Fusil à vapeur":"Fusil à culasse","Fusil d’assaut":"Fusil à répétition","Lance de bronze":"Lance","Javelot de fer":"Propulseur",
"Bâton de jet":"Bâton","Chakram":"Boomerang","Francisque":"Hache de jet","Shuriken":"Chakram","Tomahawk":"Francisque","Disque laser":"Shuriken",
"Sarbacane":"Bâton","Fusil à air comprimé":"Mousquet","Pistolet à silencieux":"Pistolet auto","Fusil hypodermique":"Fléchettes empoisonnées",
// frapper
"Hache de cuivre":"Hache polie","Masse d’armes":"Massue à dents","Macuahuitl":"Massue à dents","Marteau de guerre":"Gros marteau","Marteau à énergie":"Marteau de guerre","Tronçonneuse":"Hache de guerre","Gants électriques":"Coup-de-poing américain",
"Épée longue en fer":"Épée de bronze","Xiphos":"Épée de bronze","Épée franque":"Épée longue en fer","Épée de chevalier":"Épée franque","Sabre courbe, dao":"Khépesh","Épée bâtarde":"Épée de chevalier","Rapière":"Épée bâtarde","Sabre d’abordage":"Sabre courbe, dao","Baïonnette":"Rapière","Sabre de cavalerie":"Sabre d’abordage","Épée dadao":"Sabre courbe, dao","Lame laser":"Katana",
"Dory grecque":"Lance de bronze","Trident":"Harpon barbelé","Lance franque, viking":"Dory grecque","Naginata":"Lance franque, viking","Hallebarde":"Lance franque, viking","Pique révolutionnaire":"Hallebarde","Lance de uhlan":"Lance de chevalier",
"Sagaie en os":"Gourdin en os","Poignard en os":"Os et dents de dinos","Hameçon en os":"Harpon barbelé",
"Ceste":"Bouclier en peau","Fouet":"Bâton","Fléau d’armes":"Masse d’armes","Kusarigama":"Fouet","Nunchaku":"Fléau d’armes","Fouet électrique":"Fouet",
// exploser
"Baliste, scorpion":"Catapulte","Onagre":"Catapulte","Trébuchet":"Onagre","Fusée chinoise":"Lance à feu","Bombarde":"Trébuchet","Arbalète géante":"Baliste, scorpion","Canon de bronze":"Bombarde","Fusée Congreve":"Fusée chinoise","Canon Parrott":"Canon de campagne","Canon à rouages":"Canon de campagne","Torpille":"Fusée Congreve","Roquette":"Fusée Congreve","Canon antiaérien":"Canon Parrott","Fusée V2":"Roquette","Missile":"Fusée V2","Frappe orbitale":"Missile guidé",
"Pierre en cloche":"Rocher roulé","Grenade à main":"Grenade à mèche","Cocktail Molotov":"Pot à feu","Miroir ardent":"Torche","Feu grégeois":"Flèche enflammée","Lance-flammes":"Feu grégeois","Jet de plasma":"Lance-flammes",
"Fil barbelé":"Chausse-trape","Mine marine":"Mine à poudre","Mine moderne":"Mine à poudre","C4":"Dynamite","Mine à gravité":"Mine moderne",
// aider
"Grappin":"Hameçon en os","Gaz":"Grenade à mèche","Taser":"Gants électriques","Grenade aveuglante":"Grenade à main","Cyberattaque":"Taser",
"Chien de guerre":"Animal dressé","Faucon":"Animal dressé","Nanorobots":"Drone armé",
"Bouclier, casque":"Bouclier en peau","Cotte de mailles":"Bouclier, casque","Pavois":"Bouclier cerclé","Bouclier antiémeute":"Pavois","Gilet pare-balles":"Armure de plaques",
"Bolas":"Fronde",
// locomotion : une seule branche, à la suite (demande de Gaël, 24/12)
"Char de guerre":"Caillou","Trirème":"Char de guerre","Cavalerie":"Trirème","Éléphant de guerre":"Cavalerie","Char de Léonard":"Éléphant de guerre","Galion":"Char de Léonard","Ballon":"Galion","Cuirassé":"Ballon","Zeppelin":"Cuirassé","Char d’assaut":"Zeppelin","Avion de combat":"Char d’assaut","Hélicoptère":"Avion de combat","Avion furtif":"Hélicoptère",
"Avion télécommandé":"Pigeon voyageur"
};
// Sorties de l'arbre (toujours dans la page en lignes). Pour en remettre une : effacer son nom ici.
const ENLEVEES={
decor:["Fortifications","Tranchées","Griffe d’Archimède","Bélier","Tour de siège"], // liées à des bâtiments : peut-être utiles comme décor du jeu
gael:["Pirogue de guerre","Sous-marin nucléaire","Filet","Lasso","Liane à nœud"] // « Reste pas » de Gaël, 24/12
};
// Armes rangées ici dans une autre ligne que sur la page en lignes
const AUTRE_LIGNE={"Ballon":"vehicules"};
// Objets à trouver : simple note d'idée, sans effet sur l'arbre. [objet, où le trouver, 1 = déjà dans le jeu]
const OBJETS={
"Propulseur":["Un os","Sur un squelette.",1],
"Lance":["La lance perdue","Au nid de l’oiseau géant, stage secret du prologue.",1],
"Massue":["Un lien et une pierre taillée","Dans le marais puis la carrière du prologue.",1],
"Os et dents de dinos":["Une dent de T-rex","Chapitre Dinosaures, sur le boss."],
"Fronde":["Une lanière de cuir","Âge de pierre, sur un animal chassé."],
"Arc":["Une corde en boyau","Âge de pierre, sur un loup."],
"Fléchettes empoisonnées":["Du poison de plante","Jungle, chapitre Aztèques et Incas."],
"Hache de cuivre":["Du minerai de cuivre","Chapitre Âge du cuivre, dans la montagne d’Ötzi."],
"Poignard de bronze":["De l’étain","Âge du bronze, sur un marchand : cuivre + étain = bronze."],
"Khépesh":["L’épée du pharaon","Chapitre Égypte, dans un tombeau."],
"Épée longue en fer":["Une forge","Chapitre César et la Gaule, dans un village gaulois."],
"Miroir ardent":["Un bouclier poli","Chapitre Grèce, clin d’œil à Méduse."],
"Trident":["Le trident d’un gardien","Chapitre Atlantide."],
"Arbalète":["Une détente en bronze","Chapitre Chine impériale."],
"Éléphant de guerre":["Un éléphanteau à sauver","Chapitre Alexandre le Grand."],
"Feu grégeois":["Du naphte (pétrole)","Chapitre Croisades, étape à Constantinople."],
"Lance à feu":["La poudre noire","Chapitre Chine impériale. Sans elle, pas d’arme à feu."],
"Bombarde":["Une cloche à fondre","Chapitre guerre de Cent Ans, dans une église en ruine (avec la poudre de Chine)."],
"Arbalète lourde":["Un cranequin (manivelle pour tendre la corde)","Chapitre guerre de Cent Ans."],
"Hache danoise":["La hache d’un jarl","Chapitre Vikings, sur le drakkar."],
"Faucon":["Un œuf de faucon","Chapitre Empire mongol."],
"Katana":["De l’acier de sabre","Chapitre Japon féodal, chez un forgeron."],
"Shuriken":["L’étoile d’un ninja","Chapitre Japon féodal."],
"Macuahuitl":["Des lames d’obsidienne","Chapitre Aztèques et Incas, près d’un volcan."],
"Arquebuse":["Une mèche et un canon de fer","Chapitre Léonard de Vinci (avec la poudre de Chine)."],
"Char de Léonard":["Une page du carnet de Léonard","Chapitre Léonard de Vinci."],
"Arbalète géante":["Une autre page du carnet","Chapitre Léonard de Vinci."],
"Pistolet à silex":["Un silex","Chapitre Pirates. Clin d’œil : la pierre du tout début ressert."],
"Fusil long rayé":["Un canon rayé","Chapitre Révolution américaine."],
"Fusée Congreve":["Une caisse de fusées anglaises","Chapitre Napoléon."],
"Revolver":["Des cartouches en métal","Chapitre Far West."],
"Dynamite":["De la nitroglycérine","Chapitre Far West, sur le chantier du chemin de fer."],
"Fil barbelé":["Un rouleau de barbelé","Chapitre Far West, dans un ranch."],
"Gatling":["Une manivelle","Chapitre guerre de Sécession, train blindé."],
"Gants électriques":["Une bobine électrique","Chapitre Steampunk, chez le savant fou."],
"Fusil à lunette":["Une lentille de télescope","Temps modernes, dans l’atelier de Galilée."],
"Char d’assaut":["Un moteur","Chapitre Guerres mondiales."],
"Bombe atomique":["De l’uranium","Ère atomique, dans la base secrète."],
"Laser anti-drone":["Un rubis","Ère atomique, dans un labo : le premier laser (1960) utilisait un rubis."],
"Missile guidé":["Une puce GPS","Ère numérique, dans un satellite tombé."],
"Drone armé":["Une puce électronique","Ère numérique, sur un robot de sécurité."],
"Railgun":["Des aimants géants","Futur, sur un vaisseau."],
"Pistolaser":["Le pistolaser du boss","Sur le grand gris du prologue, bien plus tard."],
"Armes de cristal":["Un cristal d’énergie","Chapitre Atlantide."],
"Fusil à plasma":["Une cellule d’énergie alien","Chapitre Planète des aliens."]
};
