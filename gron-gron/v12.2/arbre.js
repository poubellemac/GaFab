// ===================== MODULE ARBRE =====================
// 1) Résumé du chapitre (stats) -> bouton Suivant.  2) Écran de progression des chapitres (objectifs, records).
// 3) Arbres d'évolution : ARMES (écran principal), GRON GRON (clic sur lui, bouton Sortie), COMPAGNON (rond près de Gron Gron, une fois trouvé).
// Achats et records gardés dans le navigateur (saveGame / saveBest du moteur).
// Un nœud = [id, nom, prix, effet]. Une branche montre l'achat suivant, puis les suivants en grisé.
// prix lus dans l'onglet Armes du bestiaire (prix du 1er achat, + prix_plus par achat suivant), valeurs par défaut sinon
const PR=(id,d,i=0)=>()=>WP(id,'prix',d)+i*WP(id,'prix_plus',5);
const TREE_W=[
 {id:'lance',name:'Lance',done:'Lance + propulseur',nodes:[['lance','Lance',PR('lance',20),'Javelot : 6 dégâts, reste planté dans les gros'],['propulseur','Propulseur',PR('propulseur',50),'La lance va 2 fois plus loin et fait 2 fois plus de dégâts','os']],x:192,y:62,gx:216,gy:42,side:1},
 {id:'cailloux',name:'Cailloux',done:'Maître archer',nodes:[['c2','2 cailloux',PR('caillou',20),'2 cailloux en l\'air à la fois'],['c3','3 cailloux',PR('caillou',20,1),'3 cailloux à la fois'],['c4','4 cailloux',PR('caillou',20,2),'4 cailloux : la mitraillette !'],
  ['couteaux','Couteaux',PR('couteaux',35),'Remplacent les cailloux : 3 dégâts, plus loin'],['k2','2 couteaux',PR('couteaux',35,1),'2 couteaux à la fois'],['k3','3 couteaux',PR('couteaux',35,2),'3 couteaux à la fois'],['k4','4 couteaux',PR('couteaux',35,3),'4 couteaux à la fois'],
  ['fronde','Fronde',PR('fronde',60),'Remplace les couteaux : plus loin, 1 pierre'],['f2','Fronde 2',PR('fronde',60,1),'Tire 2 pierres d\'un coup, en éventail'],['f3','Fronde 3',PR('fronde',60,2),'Tire 3 pierres d\'un coup, en éventail'],
  ['arc','Arc',PR('arc',90),'Remplace la fronde : flèches, très loin']],x:122,y:112,gx:94,gy:112},
 {id:'massue',name:'Massue',done:'Gros marteau',nodes:[['massue','Massue',PR('massue',20),'Coup en arc de 180° : 3 dégâts'],['dents','Massue à dents',PR('massue_dents',40),'5 dégâts'],['hache','Hache polie',PR('hache',60),'6 dégâts, coup plus rapide'],['marteau','Gros marteau',PR('marteau',80),'8 dégâts, étourdit les ennemis autour']],x:262,y:112,gx:290,gy:112}];
const TREE_P=[
 {id:'tir',name:'Tir',done:'Tireur d\'élite',nodes:[['tir360','Tir à 360°',10,'Viser partout (sinon 4 directions)'],['marche','Tir en marchant',100,'Plus d\'arrêt quand il tire']],x:192,y:62,gx:216,gy:42,side:1},
 {id:'vite',name:'Vitesse',done:'Rapide',nodes:[['diag','Diagonales',10,'Marcher en diagonale'],['v1','Plus vite',100,'+1 % de vitesse'],['v2','Plus vite',100,'+1 % de vitesse'],['v3','Plus vite',100,'+1 % de vitesse'],['v4','Plus vite',100,'+1 % de vitesse'],['v5','Plus vite',100,'+1 % de vitesse']],x:122,y:118,gx:94,gy:118},
 {id:'saut',name:'Saut',done:'Double saut',nodes:[['dbl','Double saut',100,'Espace en l\'air']],x:262,y:118,gx:290,gy:118},
 {id:'roul',name:'Roulade',done:'Acrobate',nodes:[['roulade','Roulade',50,'Double appui sur une direction'],['rtir','Tir en roulade',100,'Tirer pendant la roulade'],['rimm','Immortel',1000,'Invincible pendant la roulade'],['rdbl','Double roulade',100,'Une 2e roulade enchaînée']],x:138,y:182,gx:110,gy:194},
 {id:'coeur',name:'Cœurs',done:'3 cœurs',nodes:[['coeur1','+1 cœur',1000,'Un cœur de plus (3 au maximum)'],['coeur2','+1 cœur',1000,'Un cœur de plus (3 au maximum)']],x:246,y:182,gx:274,gy:194}];
const PC=()=>BP('bebe_tigre','prix',100);
const TREE_C=[
 {id:'cpie',name:'Pièces',done:'3 pièces',nodes:[['cp2','2 pièces',PC,'Ramène 2 pièces à la fois'],['cp3','3 pièces',PC,'Ramène 3 pièces à la fois']],x:122,y:112,gx:94,gy:112},
 {id:'cvite',name:'Vitesse',done:'Rapide',nodes:[['cv','Plus rapide',PC,'Le compagnon court plus vite que Gron Gron']],x:192,y:62,gx:216,gy:42,side:1},
 {id:'clan',name:'Objets',done:'Rapporteur',nodes:[['cl','Ramène les objets',PC,'Va chercher la lance plantée et les objets au sol']],x:286,y:112,gx:312,gy:112}];
const price=n=>typeof n[2]==='function'?n[2]():n[2];
const reqOk=n=>!n[4]||bought.has(n[4]);
const branchDone=b=>b.nodes.every(n=>bought.has(n[0]));
const GX=192,GY=112,NR=11,START={x:120,y:262,w:144,h:20},PET={x:192,y:154};
const inBox=(b)=>mouse.x>b.x&&mouse.x<b.x+b.w&&mouse.y>b.y&&mouse.y<b.y+b.h;
const WBTN=['pierre','lance','massue'].map((w,i)=>({w,x:30+i*112,y:190,w2:100,h:18}));
const hasPet=()=>bought.has('compagnon');
// le compagnon ne vaut que jusqu'au chapitre « dernier_chapitre » (bestiaire) ; ensuite il se récupère en refaisant sa mission
const petOn=()=>hasPet()&&(!CH||!CH.id||CH.id<=BP('bebe_tigre','dernier_chapitre',3));
// bébé tigre à dents de sabre (compagnon du chapitre 1)
function petSpr(){if(SPR.pet)return SPR.pet;return SPR.pet=[0,1].map(f=>{const g=grid(16,12),R=['s','f','Y'];
 ell(g,7,7,5,3,R);ell(g,12,5,3.2,3,R);dot(g,13,2,'s');dot(g,11,2,'s');dot(g,12,4,'o');dot(g,14,4,'o');dot(g,13,8,'w');dot(g,15,6,'o');
 for(const x of[5,7,9])dot(g,x,5,'o');for(let x=0;x<3;x++)dot(g,x,5-x*.6,'f');
 for(const[x,y]of f?[[4,10],[6,10],[9,10],[11,10]]:[[5,10],[5,11],[10,10],[10,11]])dot(g,x,y,'s');return spr(outline(g))})}
function drawGG(hint){const hov=Math.hypot(mouse.x-GX,mouse.y-GY)<17&&hint;X.fillStyle=hov?P.w:P.n;X.beginPath();X.arc(GX,GY,17,0,7);X.fill();X.fillStyle=P.J;X.beginPath();X.arc(GX,GY,15,0,7);X.fill();X.drawImage(SPR.heroAlien[0],GX-12,GY-14)}
function drawPetNode(){if(!hasPet())return;const hov=Math.hypot(mouse.x-PET.x,mouse.y-PET.y)<13;X.strokeStyle=P.n;X.lineWidth=2;X.beginPath();X.moveTo(GX,GY+17);X.lineTo(PET.x,PET.y-13);X.stroke();
 X.fillStyle=hov?P.w:P.f;X.beginPath();X.arc(PET.x,PET.y,13,0,7);X.fill();X.fillStyle=P['0'];X.beginPath();X.arc(PET.x,PET.y,11,0,7);X.fill();X.drawImage(petSpr()[0],PET.x-8,PET.y-7)}
// dégâts affichés dans l'infobulle (onglet Armes du bestiaire)
const NODE_DMG={c2:'caillou',c3:'caillou',c4:'caillou',couteaux:'couteaux',k2:'couteaux',k3:'couteaux',k4:'couteaux',fronde:'fronde',f2:'fronde',f3:'fronde',arc:'arc',massue:'massue',dents:'massue_dents',hache:'hache',marteau:'marteau',lance:'lance',propulseur:'propulseur'};
const NODE_DEF={caillou:1,couteaux:3,fronde:4,arc:5,massue:3,massue_dents:5,hache:6,marteau:8,lance:6,propulseur:12};
function nodeTip(n,c){const t=[[n[1],c],[n[3],c==='u'?'u':'2']];const w=NODE_DMG[n[0]];if(w){const d=WP(w,'degats',NODE_DEF[w]),v=n[0]==='f2'?' x 2 pierres':n[0]==='f3'?' x 3 pierres':'';t.push(['Dégâts : '+d+v,c==='u'?'u':'w'])}return t}
let tip=null;
function drawTip(){if(!tip)return;const L=[];for(const[t,c]of tip)wrap(t,26).forEach(l=>L.push([l,c]));const w=214,hh=L.length*10+8;let x=clamp(mouse.x+10,4,W-w-4),y=clamp(mouse.y+12,26,H-hh-4);
 X.globalAlpha=.94;X.fillStyle=P['0'];X.fillRect(x,y,w,hh);X.globalAlpha=1;X.strokeStyle=P['3'];X.lineWidth=1;X.strokeRect(x+.5,y+.5,w-1,hh-1);L.forEach(([l,c],i)=>txt(l,x+6,y+5+i*10,c,8,'left'))}
function disc(x,y,r,ring,fill){X.fillStyle=ring;X.beginPath();X.arc(x,y,r,0,7);X.fill();X.fillStyle=fill;X.beginPath();X.arc(x,y,r-2,0,7);X.fill()}
function drawBranches(list){
 for(const o of list){X.strokeStyle=P.n;X.lineWidth=3;X.beginPath();X.moveTo(GX,GY);X.lineTo(o.x,o.y);X.stroke();X.strokeStyle=P.N;X.lineWidth=1;X.beginPath();X.moveTo(GX,GY);X.lineTo(o.x,o.y);X.stroke()}
 for(const o of list){const done=branchDone(o),i=o.nodes.findIndex(n=>!bought.has(n[0])),nx=o.nodes[i],after=nx&&o.nodes[i+1],hov=Math.hypot(mouse.x-o.x,mouse.y-o.y)<NR+2,ok=nx&&reqOk(nx),pr=nx?price(nx):0,afford=ok&&coins>=pr;
  // la suite : un seul point grisé, plus loin sur la branche
  if(after){X.strokeStyle=P.u;X.lineWidth=1;X.setLineDash([2,2]);X.beginPath();X.moveTo(o.x,o.y);X.lineTo(o.gx,o.gy);X.stroke();X.setLineDash([]);disc(o.gx,o.gy,5,P.u,'#2a3328');
   if(Math.hypot(mouse.x-o.gx,mouse.y-o.gy)<8)tip=[['Ensuite','u'],...nodeTip(after,'u'),[String(price(after))+' pièces','u']]}
  const lv=o.nodes.length>1?o.nodes.filter(n=>bought.has(n[0])).length+'/'+o.nodes.length:'';
  disc(o.x,o.y,NR,done?P['3']:!ok?P.u:afford?P.v:P.N,P['0']);if(hov){X.strokeStyle=P.w;X.lineWidth=1;X.beginPath();X.arc(o.x,o.y,NR+2,0,7);X.stroke()}
  const name=done?o.done:nx[1];
  // branche verticale (side) : nom et niveau à gauche du rond, prix à droite ; sinon nom au-dessus, prix et niveau dessous
  if(o.side)txt(name,o.x-NR-5,o.y-9,done?'3':'2',8,'right');else txt(name,o.x,o.y-NR-11,done?'3':'2',8);
  if(done){txt('OK',o.x,o.y-4,'3',8)}
  else{X.drawImage(SPR.coin[0],o.x-4,o.y-5);if(o.side)txt(!ok?'os ?':String(pr),o.x+NR+5,o.y-4,afford?'3':'w',8,'left');else txt(!ok?'os ?':String(pr),o.x,o.y+NR+3,afford?'3':'w',8)}
  if(lv&&!done)txt(lv,o.side?o.x-NR-5:o.x,o.side?o.y+2:o.y+NR+13,'u',8,o.side?'right':'center');
  if(hov){tip=done?[[o.name+' : '+o.done,'3'],['Branche terminée.','2']]:nodeTip(nx,'3');if(nx&&!ok)tip.push(['Il faut d\'abord ramasser un os sur un squelette.','B'])}}}
function clickBranches(list){for(const o of list){if(Math.hypot(mouse.x-o.x,mouse.y-o.y)<NR+2){const nx=o.nodes.find(n=>!bought.has(n[0]));
 if(!nx){beep(200,.1);return true}if(!reqOk(nx)){say('Il faut d\'abord ramasser un os sur un squelette.',2);beep(150,.15,'square',.04);return true}
 if(nx[0].startsWith('coeur')&&maxHearts()>=3){say('Gron Gron a déjà 3 cœurs, le maximum.',2);beep(150,.15,'square',.04);return true}
 const pr=price(nx);if(coins<pr){say('Il manque '+(pr-coins)+' pièce(s) pour '+nx[1]+'.',2);beep(150,.15,'square',.04);return true}
 coins-=pr;bought.add(nx[0]);if(nx[0].startsWith('coeur'))hearts=maxHearts();saveGame();say(nx[1]+' acquis !'+(branchDone(o)?' Branche terminée : '+o.done+'.':''),2.5);beep(700,.1,'square',.05,1200);return true}}return false}
function topBar(title,sub){X.fillStyle='#14200f';X.fillRect(0,0,W,H);if(sub){X.fillStyle='#0c160a';X.fillRect(0,0,W,26);X.fillStyle=P.n;X.fillRect(0,26,W,1);txt(title,W/2,4,'3',8);txt(sub,W/2,15,'w',8)}else txt(title,W/2,6,'3',8);X.drawImage(SPR.coin[0],8,5);txt('x'+coins,18,6,'w',8,'left');txt(VER,W-4,6,'w',8,'right')}
function button(b,label,on=true){const hs=on&&inBox(b);X.fillStyle=!on?P.u:hs?P['3']:P['2'];X.fillRect(b.x,b.y,b.w,b.h);txt(label,b.x+b.w/2,b.y+6,'0',8)}
const mmss=s=>(s/60|0)+':'+String(s%60|0).padStart(2,'0');
// ---------- 1) résumé du chapitre ----------
SCREENS.stats={
 draw(){X.fillStyle=P['0'];X.fillRect(0,0,W,H);
  txt('FIN '+(CH&&CH.id?'DU CHAPITRE '+CH.id:'DU PROLOGUE'),W/2,22,'3',16);X.drawImage(SPR.heroAlien[(T*3|0)%2],180,44);
  const L=[['Temps',mmss(stats.time)],['Pièces ramassées',stats.coins],['Monstres tués',stats.kills],['Morts',stats.deaths],['Passage secret',stats.secret?'trouvé !':'non trouvé']];
  if(CH&&CH.id===1)L.push(['Compagnon',stats.comp?'trouvé !':'non trouvé']);
  L.forEach(([a,v],i)=>{txt(a,90,84+i*18,'w',8,'left');txt(String(v),294,84+i*18,(i===4&&stats.secret)||(i===5&&stats.comp)?'3':'2',8,'right')});
  if(CH&&CH.id===1&&stats.comp){X.globalAlpha=.9;X.fillStyle=P.J;X.fillRect(20,198,344,30);X.globalAlpha=1;X.drawImage(petSpr()[(T*4|0)%2],28,206);txt('Un compagnon a été trouvé ! Va voir ses',W/2+8,203,'3',8);txt('compétences dans l\'arbre de Gron Gron.',W/2+8,215,'3',8)}
  else txt('Pièces en poche : '+coins,W/2,212,'w');
  button(START,'SUIVANT >',T>1)},
 click(){if(T>1&&inBox(START)){state='prog';T=0;progSel=CH?CH.id:0}}};
// ---------- 2) progression des chapitres (modèle : We March as One) ----------
let progSel=0;
const CH_LIST=[[0,'Prologue'],[1,'Chapitre 1'],[2,'Chapitre 2']];
const PBTN=[{x:8,y:262,w:120,h:20,l:'DÉMARRER'},{x:132,y:262,w:120,h:20,l:'UPGRADES'},{x:256,y:262,w:120,h:20,l:'REJOUER'}];
function crown(x,y,on){X.fillStyle=on?P.Y:P.u;X.fillRect(x,y+3,9,4);X.fillRect(x,y,2,3);X.fillRect(x+4,y-1,2,4);X.fillRect(x+7,y,2,3);if(on){X.fillStyle=P.B;X.fillRect(x+4,y+4,1,1)}}
const unlocked=id=>id===0||!!(loadBest()[id-1]||{}).done;
const nextCh=()=>{const B=loadBest();for(const[id]of CH_LIST)if(!(B[id]||{}).done)return unlocked(id)?id:null;return null};
SCREENS.prog={
 draw(){topBar('PROGRESSION');const B=loadBest();
  CH_LIST.forEach(([id,nm],i)=>{const y=24+i*30,b=B[id]||{},on=unlocked(id),sel=id===progSel;X.fillStyle=sel?P.J:on?'#22341a':'#161c14';X.fillRect(8,y,132,26);if(sel){X.strokeStyle=P['3'];X.lineWidth=2;X.strokeRect(9,y+1,130,24)}
   txt(nm,14,y+4,on?'w':'u',8,'left');const n=Object.keys(b.obj||{}).length,tot=(OBJ[id]||[]).length;if(tot){crown(14,y+16,n>0);txt(n+'/'+tot,26,y+15,on?'2':'u',8,'left')}if(b.done)txt('fini',134,y+15,'3',8,'right');else if(!on)txt('fermé',134,y+15,'u',8,'right')});
  const id=progSel,b=B[id]||{},on=unlocked(id);X.fillStyle='#1b2a1b';X.fillRect(148,24,228,230);
  txt(CH_LIST[id][1],262,30,'3',8);
  if(!on){txt('Termine le chapitre',262,90,'u',8);txt('précédent pour l\'ouvrir.',262,102,'u',8)}
  else{const L=[['Meilleur temps',b.time?mmss(b.time):'-'],['Record de pièces',b.coins||0],['Passage secret',b.secret?'trouvé':'non']];if(id===1)L.push(['Compagnon',b.comp?'trouvé':'non']);
   L.forEach(([a,v],i)=>{txt(a,156,48+i*13,'w',8,'left');txt(String(v),370,48+i*13,'2',8,'right')});
   txt('OBJECTIFS',262,108,'3',8);(OBJ[id]||[]).forEach(([k,lab],i)=>{const ok=!!(b.obj||{})[k],y=124+i*24;crown(156,y,ok);wrap(lab,26).forEach((l,j)=>txt(l,170,y-1+j*10,ok?'w':'u',8,'left'))})}
  const nx=nextCh();button(PBTN[0],nx===null?'BIENTÔT':nx?'CHAPITRE '+nx:'PROLOGUE',nx!==null&&!!CHAPTERS[nx]);button(PBTN[1],PBTN[1].l);button(PBTN[2],PBTN[2].l,on&&!!CHAPTERS[id])},
 click(){CH_LIST.forEach(([id],i)=>{if(inBox({x:8,y:24+i*30,w:132,h:26})){progSel=id;beep(600,.05,'square',.03)}});
  if(inBox(PBTN[0])){const nx=nextCh();if(nx!==null&&CHAPTERS[nx])startChapter(nx);return}
  if(inBox(PBTN[1])){state='tree';T=0;return}
  if(inBox(PBTN[2])&&unlocked(progSel)&&CHAPTERS[progSel])startChapter(progSel)}};
// ---------- 3) arbres ----------
SCREENS.tree={
 draw(){tip=null;topBar('ARBRE DES COMPÉTENCES','ARMES');drawBranches(TREE_W);drawGG(true);drawPetNode();
  X.fillStyle='#0c160a';X.fillRect(20,174,344,64);X.strokeStyle=P.n;X.strokeRect(20.5,174.5,343,63);txt('ARMES PORTÉES (clic gauche / droit)',W/2,178,'2',8);
  for(const b of WBTN){const own=owns(b.w),sel=[0,1].filter(i=>slotW(i)===b.w),hs=own&&inBox({x:b.x,y:b.y,w:b.w2,h:b.h});
   X.fillStyle=!own?P.u:sel.length?P['3']:(hs?P.w:P['2']);X.fillRect(b.x,b.y,b.w2,b.h);txt(own?WNAME[b.w]():WNAME[b.w]()+' ?',b.x+b.w2/2,b.y+5,'0',8);
   if(sel.length)txt(sel.map(i=>i?'D':'G').join('+'),b.x+b.w2-3,b.y+5,'0',8,'right')}
  txt('Gauche : '+WNAME[slotW(0)]()+'   Droite : '+WNAME[slotW(1)](),W/2,216,'w',8);
  txt(Math.hypot(mouse.x-GX,mouse.y-GY)<17?'Clic : arbre de Gron Gron':'Clic sur Gron Gron : ses évolutions',W/2,246,Math.hypot(mouse.x-GX,mouse.y-GY)<17?'2':'w',8);
  button(START,'< RETOUR');drawTip()},
 click(){if(inBox(START)){state='prog';T=0;return}
  if(Math.hypot(mouse.x-GX,mouse.y-GY)<17){state='treeP';T=0;beep(500,.08,'square',.04,800);return}
  if(hasPet()&&Math.hypot(mouse.x-PET.x,mouse.y-PET.y)<13){state='treeC';T=0;beep(500,.08,'square',.04,800);return}
  for(const b of WBTN)if(inBox({x:b.x,y:b.y,w:b.w2,h:b.h})){if(!owns(b.w)){say('Achète d\'abord '+(b.w==='lance'?'la lance':'la massue')+' dans l\'arbre.',2);beep(150,.15,'square',.04);return}
   const i=mouse.b===2?1:0,o=1-i;if(slotW(o)===b.w)equip[o]=slotW(i);equip[i]=b.w;saveGame();beep(800,.06,'square',.04);return}
  clickBranches(TREE_W)}};
SCREENS.treeP={
 draw(){tip=null;topBar('ARBRE DES COMPÉTENCES','GRON GRON');drawBranches(TREE_P);drawGG(false);drawPetNode();if(hasPet()&&Math.hypot(mouse.x-PET.x,mouse.y-PET.y)<13)txt('Clic : arbre du compagnon',W/2,250,'2',8);button(START,'< SORTIE');drawTip()},
 click(){if(inBox(START)){state='tree';T=0;beep(400,.08,'square',.04,300);return}
  if(hasPet()&&Math.hypot(mouse.x-PET.x,mouse.y-PET.y)<13){state='treeC';T=0;beep(500,.08,'square',.04,800);return}clickBranches(TREE_P)}};
SCREENS.treeC={
 draw(){tip=null;topBar('ARBRE DES COMPÉTENCES','COMPAGNON');drawBranches(TREE_C);X.fillStyle=P.f;X.beginPath();X.arc(GX,GY,17,0,7);X.fill();X.fillStyle=P['0'];X.beginPath();X.arc(GX,GY,15,0,7);X.fill();X.save();X.translate(GX,GY);X.scale(1.5,1.5);X.drawImage(petSpr()[(T*3|0)%2],-8,-6);X.restore();
  txt('Bébé tigre à dents de sabre',W/2,166,'w',8);txt('Il suit Gron Gron, ne peut pas mourir,',W/2,184,'2',8);txt('et rapporte les pièces : '+petCap()+' à la fois.',W/2,196,'2',8);button(START,'< SORTIE');drawTip()},
 click(){if(inBox(START)){state='treeP';T=0;beep(400,.08,'square',.04,300);return}clickBranches(TREE_C)}};
const petCap=()=>Math.min(BP('bebe_tigre','pieces_max',3),BP('bebe_tigre','pieces',1)+(bought.has('cp2')?1:0)+(bought.has('cp3')?1:0));
