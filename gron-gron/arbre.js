// ===================== MODULE ARBRE =====================
// 1) Résumé du chapitre (stats) -> bouton Suivant.  2) Écran de progression des chapitres (objectifs, records).
// 3) Arbres d'évolution : ARMES (écran principal), GRON GRON (clic sur lui, bouton Sortie), COMPAGNON (rond près de Gron Gron, une fois trouvé).
// Achats et records gardés dans le navigateur (saveGame / saveBest du moteur).
// Un nœud = [id, nom, prix, effet]. Une branche montre l'achat suivant, puis les suivants en grisé.
const TREE_W=[
 {id:'lance',name:'Lance',done:'Acquise',nodes:[['lance','Lance',20,'Javelot : 6 dégâts, reste planté dans les gros']],x:192,y:58},
 {id:'cailloux',name:'Cailloux',done:'Maître du couteau',nodes:[['c2','2 cailloux',10,'2 cailloux en l\'air à la fois'],['c3','3 cailloux',10,'3 cailloux à la fois'],['c4','4 cailloux',10,'4 cailloux : la mitraillette !'],
  ['couteaux','Couteaux',20,'Remplacent les cailloux : 3 dégâts'],['k2','2 couteaux',20,'2 couteaux à la fois'],['k3','3 couteaux',20,'3 couteaux à la fois'],['k4','4 couteaux',20,'4 couteaux à la fois']],x:80,y:110},
 {id:'massue',name:'Massue',done:'Massue prête',nodes:[['massue','Massue',20,'Coup en arc de 180° : 3 dégâts']],x:304,y:110}];
const TREE_P=[
 {id:'tir',name:'Tir',done:'Tireur d\'élite',nodes:[['tir360','Tir à 360°',10,'Viser partout (sinon 4 directions)'],['marche','Tir en marchant',100,'Plus d\'arrêt quand il tire']],x:192,y:50},
 {id:'vite',name:'Vitesse',done:'Rapide',nodes:[['diag','Diagonales',10,'Marcher en diagonale'],['v1','Plus vite',100,'+1 % de vitesse'],['v2','Plus vite',100,'+1 % de vitesse'],['v3','Plus vite',100,'+1 % de vitesse'],['v4','Plus vite',100,'+1 % de vitesse'],['v5','Plus vite',100,'+1 % de vitesse']],x:62,y:112},
 {id:'saut',name:'Saut',done:'Double saut',nodes:[['dbl','Double saut',100,'Espace en l\'air']],x:322,y:112},
 {id:'roul',name:'Roulade',done:'Acrobate',nodes:[['roulade','Roulade',50,'Double appui sur une direction'],['rtir','Tir en roulade',100,'Tirer pendant la roulade'],['rimm','Immortel',100,'Invincible pendant la roulade'],['rdbl','Double roulade',100,'Une 2e roulade enchaînée']],x:96,y:196},
 {id:'coeur',name:'Cœurs',done:'3 cœurs',nodes:[['coeur1','+1 cœur',100,'Un cœur de plus (3 au maximum)'],['coeur2','+1 cœur',100,'Un cœur de plus (3 au maximum)']],x:288,y:196}];
const TREE_C=[
 {id:'cpie',name:'Pièces',done:'3 pièces',nodes:[['cp2','2 pièces',100,'Ramène 2 pièces à la fois'],['cp3','3 pièces',100,'Ramène 3 pièces à la fois']],x:80,y:110},
 {id:'clan',name:'Lance',done:'Rapporteur',nodes:[['cl','Ramène la lance',100,'Va chercher la lance plantée au sol']],x:304,y:110}];
const branchDone=b=>b.nodes.every(n=>bought.has(n[0]));
const GX=192,GY=126,START={x:120,y:262,w:144,h:20},PET={x:GX+34,y:GY+30};
const inBox=(b)=>mouse.x>b.x&&mouse.x<b.x+b.w&&mouse.y>b.y&&mouse.y<b.y+b.h;
const WBTN=['pierre','lance','massue'].map((w,i)=>({w,x:30+i*112,y:184,w2:100,h:18}));
const hasPet=()=>bought.has('compagnon');
// bébé tigre à dents de sabre (compagnon du chapitre 1)
function petSpr(){if(SPR.pet)return SPR.pet;return SPR.pet=[0,1].map(f=>{const g=grid(16,12),R=['s','f','Y'];
 ell(g,7,7,5,3,R);ell(g,12,5,3.2,3,R);dot(g,13,2,'s');dot(g,11,2,'s');dot(g,12,4,'o');dot(g,14,4,'o');dot(g,13,8,'w');dot(g,15,6,'o');
 for(const x of[5,7,9])dot(g,x,5,'o');for(let x=0;x<3;x++)dot(g,x,5-x*.6,'f');
 for(const[x,y]of f?[[4,10],[6,10],[9,10],[11,10]]:[[5,10],[5,11],[10,10],[10,11]])dot(g,x,y,'s');return spr(outline(g))})}
function drawGG(hint){const hov=Math.hypot(mouse.x-GX,mouse.y-GY)<24&&hint;X.fillStyle=hov?P.w:P.n;X.beginPath();X.arc(GX,GY,24,0,7);X.fill();X.fillStyle=P.J;X.beginPath();X.arc(GX,GY,21,0,7);X.fill();X.drawImage(SPR.heroAlien[0],GX-12,GY-14)}
function drawPetNode(){if(!hasPet())return;const hov=Math.hypot(mouse.x-PET.x,mouse.y-PET.y)<13;X.strokeStyle=P.n;X.lineWidth=2;X.beginPath();X.moveTo(GX+16,GY+18);X.lineTo(PET.x,PET.y);X.stroke();
 X.fillStyle=hov?P.w:P.f;X.beginPath();X.arc(PET.x,PET.y,13,0,7);X.fill();X.fillStyle=P['0'];X.beginPath();X.arc(PET.x,PET.y,11,0,7);X.fill();X.drawImage(petSpr()[0],PET.x-8,PET.y-7)}
function nodeName(o,n){return o.id==='cailloux'&&can('couteaux')&&o.nodes.indexOf(n)<4?'Couteaux':n[1]}
function drawBranches(list){
 for(const o of list){const done=branchDone(o);X.strokeStyle=P.n;X.lineWidth=3;X.beginPath();X.moveTo(GX,GY);X.lineTo(o.x,o.y);X.stroke();
  if(!done){const n=o.nodes.filter(n=>bought.has(n[0])).length;for(let i=0;i<n;i++){const k=(i+1)/(o.nodes.length+1),x=lerp(GX,o.x,k),y=lerp(GY,o.y,k);X.fillStyle=P['3'];X.beginPath();X.arc(x,y,3,0,7);X.fill()}}}
 for(const o of list){const done=branchDone(o),i=o.nodes.findIndex(n=>!bought.has(n[0])),nx=o.nodes[i],hov=Math.hypot(mouse.x-o.x,mouse.y-o.y)<26,afford=nx&&coins>=nx[2];
  X.fillStyle=done?P['3']:(afford?P.v:P.u);X.beginPath();X.arc(o.x,o.y,24,0,7);X.fill();X.fillStyle=P['0'];X.beginPath();X.arc(o.x,o.y,21,0,7);X.fill();
  if(hov){X.strokeStyle=P.w;X.lineWidth=2;X.beginPath();X.arc(o.x,o.y,26,0,7);X.stroke()}
  txt(o.id==='cailloux'&&can('couteaux')?'Couteaux':o.name,o.x,o.y-34,'2',8);
  if(done){txt('OK',o.x,o.y-4,'3',8);wrap(o.done,14).forEach((l,i)=>txt(l,o.x,o.y+28+i*10,'3',8))}
  else{txt(String(nx[2]),o.x,o.y-8,afford?'3':'w',8);X.drawImage(SPR.coin[0],o.x-4,o.y+3);txt(nx[1],o.x,o.y+28,'w',8);
   const after=o.nodes[i+1];if(after)txt('puis '+after[1],o.x,o.y+38,'u',8);if(hov)txt(nx[3],W/2,250,'2',8)}}}
function clickBranches(list){for(const o of list){if(Math.hypot(mouse.x-o.x,mouse.y-o.y)<26){const nx=o.nodes.find(n=>!bought.has(n[0]));
 if(!nx){beep(200,.1);return true}if(nx[0].startsWith('coeur')&&maxHearts()>=3){say('Gron Gron a déjà 3 cœurs, le maximum.',2);beep(150,.15,'square',.04);return true}
 if(coins<nx[2]){say('Il manque '+(nx[2]-coins)+' pièce(s) pour '+nx[1]+'.',2);beep(150,.15,'square',.04);return true}
 coins-=nx[2];bought.add(nx[0]);if(nx[0].startsWith('coeur'))hearts=maxHearts();saveGame();say(nx[1]+' acquis !'+(branchDone(o)?' Branche terminée : '+o.done+'.':''),2.5);beep(700,.1,'square',.05,1200);return true}}return false}
function topBar(title){X.fillStyle='#14200f';X.fillRect(0,0,W,H);txt(title,W/2,6,'3',8);X.drawImage(SPR.coin[0],8,5);txt('x'+coins,18,6,'w',8,'left');txt(VER,W-4,6,'w',8,'right')}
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
 draw(){topBar('ARBRE DES ARMES');drawBranches(TREE_W);drawGG(true);drawPetNode();
  txt('ARMES PORTÉES (clic gauche / droit)',W/2,170,'2',8);
  for(const b of WBTN){const own=owns(b.w),sel=[0,1].filter(i=>slotW(i)===b.w),hs=own&&inBox({x:b.x,y:b.y,w:b.w2,h:b.h});
   X.fillStyle=!own?P.u:sel.length?P['3']:(hs?P.w:P['2']);X.fillRect(b.x,b.y,b.w2,b.h);txt(own?WNAME[b.w]():WNAME[b.w]()+' ?',b.x+b.w2/2,b.y+5,'0',8);
   if(sel.length)txt(sel.map(i=>i?'D':'G').join('+'),b.x+b.w2-3,b.y+5,'0',8,'right')}
  txt('Gauche : '+WNAME[slotW(0)]()+'   Droite : '+WNAME[slotW(1)](),W/2,210,'w',8);
  txt(Math.hypot(mouse.x-GX,mouse.y-GY)<24?'Clic : arbre de Gron Gron':'Clic sur Gron Gron : ses évolutions',W/2,226,Math.hypot(mouse.x-GX,mouse.y-GY)<24?'2':'w',8);
  button(START,'< RETOUR')},
 click(){if(inBox(START)){state='prog';T=0;return}
  if(Math.hypot(mouse.x-GX,mouse.y-GY)<24){state='treeP';T=0;beep(500,.08,'square',.04,800);return}
  if(hasPet()&&Math.hypot(mouse.x-PET.x,mouse.y-PET.y)<13){state='treeC';T=0;beep(500,.08,'square',.04,800);return}
  for(const b of WBTN)if(inBox({x:b.x,y:b.y,w:b.w2,h:b.h})){if(!owns(b.w)){say('Achète d\'abord '+(b.w==='lance'?'la lance':'la massue')+' dans l\'arbre.',2);beep(150,.15,'square',.04);return}
   const i=mouse.b===2?1:0,o=1-i;if(slotW(o)===b.w)equip[o]=slotW(i);equip[i]=b.w;saveGame();beep(800,.06,'square',.04);return}
  clickBranches(TREE_W)}};
SCREENS.treeP={
 draw(){topBar('ARBRE DE GRON GRON');drawBranches(TREE_P);drawGG(false);drawPetNode();if(hasPet()&&Math.hypot(mouse.x-PET.x,mouse.y-PET.y)<13)txt('Clic : arbre du compagnon',W/2,250,'2',8);button(START,'< SORTIE')},
 click(){if(inBox(START)){state='tree';T=0;beep(400,.08,'square',.04,300);return}
  if(hasPet()&&Math.hypot(mouse.x-PET.x,mouse.y-PET.y)<13){state='treeC';T=0;beep(500,.08,'square',.04,800);return}clickBranches(TREE_P)}};
SCREENS.treeC={
 draw(){topBar('ARBRE DU COMPAGNON');drawBranches(TREE_C);X.fillStyle=P.f;X.beginPath();X.arc(GX,GY,24,0,7);X.fill();X.fillStyle=P['0'];X.beginPath();X.arc(GX,GY,21,0,7);X.fill();X.save();X.translate(GX,GY);X.scale(2,2);X.drawImage(petSpr()[(T*3|0)%2],-8,-6);X.restore();
  txt('Bébé tigre à dents de sabre',W/2,166,'w',8);txt('Il suit Gron Gron, ne peut pas mourir,',W/2,184,'2',8);txt('et rapporte les pièces : '+petCap()+' à la fois.',W/2,196,'2',8);button(START,'< SORTIE')},
 click(){if(inBox(START)){state='treeP';T=0;beep(400,.08,'square',.04,300);return}clickBranches(TREE_C)}};
const petCap=()=>1+(bought.has('cp2')?1:0)+(bought.has('cp3')?1:0);
