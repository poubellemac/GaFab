// ===================== MODULE ARBRE =====================
// 1) Page de résumé du chapitre (stats).  2) Arbre d'évolution.
// Les achats sont gardés dans le navigateur (saveGame / loadGame du moteur).
// Deux arbres : l'arbre des ARMES (écran principal, autour de Gron Gron) et l'arbre du PERSONNAGE (clic sur Gron Gron, bouton Sortie).
// Plus tard : un rond « compagnon » attaché à Gron Gron ouvrira l'arbre de l'animal.
const TREE_W=[
 {id:'lance',name:'Lance',done:'Acquise',nodes:[],x:192,y:58},
 {id:'cailloux',name:'Cailloux',done:'Maître du couteau',nodes:[['c2','2 cailloux',3,'2 cailloux en l\'air à la fois'],['taille','Pierre taillée',4,'Portée +25 %'],['c3','3 cailloux',5,'3 cailloux à la fois'],['silex','Silex',6,'2 dégâts par caillou'],['c4','4 cailloux',8,'4 cailloux : la mitraillette !'],['couteaux','Couteaux',10,'Couteaux lancés : 3 dégâts']],x:80,y:110},
 {id:'massue',name:'Massue',done:'Massue prête',nodes:[['massue','Massue',6,'Coup en arc de 180° : 3 dégâts']],x:304,y:110}];
const TREE_P=[
 {id:'depl',name:'Déplacement',done:'Acrobate',nodes:[['diag','Diagonales',3,'Marcher en diagonale'],['vite','Pas rapide',5,'Marche plus vite'],['roulade','Roulade',5,'Double appui sur une direction'],['dbl','Double saut',8,'Espace en l\'air'],['aimant','Aimant à pièces',5,'Ramasse les pièces de loin']],x:80,y:110},
 {id:'tir',name:'Tir',done:'Tireur d\'élite',nodes:[['tir360','Tir à 360°',3,'Viser partout (sinon 4 directions)'],['silext','Tir rapide',5,'Lance les cailloux plus vite'],['marche','Tir en marchant',8,'Plus d\'arrêt quand il tire']],x:304,y:110}];
const branchDone=b=>b.nodes.every(n=>bought.has(n[0]));
const GX=192,GY=126,START={x:120,y:262,w:144,h:20};
const inBox=(b)=>mouse.x>b.x&&mouse.x<b.x+b.w&&mouse.y>b.y&&mouse.y<b.y+b.h;
const WBTN=['pierre','lance','massue'].map((w,i)=>({w,x:30+i*112,y:184,w2:100,h:18}));
function drawGG(hint){const hov=Math.hypot(mouse.x-GX,mouse.y-GY)<24&&hint;X.fillStyle=hov?P.w:P.n;X.beginPath();X.arc(GX,GY,24,0,7);X.fill();X.fillStyle=P.J;X.beginPath();X.arc(GX,GY,21,0,7);X.fill();X.drawImage(SPR.heroAlien[0],GX-12,GY-14)}
function drawBranches(list){
 for(const o of list){const done=branchDone(o);X.strokeStyle=P.n;X.lineWidth=3;X.beginPath();X.moveTo(GX,GY);X.lineTo(o.x,o.y);X.stroke();
  if(!done){const n=o.nodes.filter(n=>bought.has(n[0])).length;for(let i=0;i<n;i++){const k=(i+1)/(o.nodes.length+1),x=lerp(GX,o.x,k),y=lerp(GY,o.y,k);X.fillStyle=P['3'];X.beginPath();X.arc(x,y,4,0,7);X.fill()}}}
 for(const o of list){const done=branchDone(o),nx=o.nodes.find(n=>!bought.has(n[0])),hov=Math.hypot(mouse.x-o.x,mouse.y-o.y)<26,afford=nx&&coins>=nx[2];
  X.fillStyle=done?P['3']:(afford?P.v:P.u);X.beginPath();X.arc(o.x,o.y,24,0,7);X.fill();X.fillStyle=P['0'];X.beginPath();X.arc(o.x,o.y,21,0,7);X.fill();
  if(hov){X.strokeStyle=P.w;X.lineWidth=2;X.beginPath();X.arc(o.x,o.y,26,0,7);X.stroke()}
  txt(o.name,o.x,o.y-34,'2',8);
  if(done){txt('OK',o.x,o.y-4,'3',8);wrap(o.done,14).forEach((l,i)=>txt(l,o.x,o.y+28+i*10,'3',8))}
  else{txt(String(nx[2]),o.x,o.y-8,afford?'3':'w',8);X.drawImage(SPR.coin[0],o.x-4,o.y+3);wrap(nx[1],12).forEach((l,i)=>txt(l,o.x,o.y+28+i*10,'w',8));if(hov)txt(nx[3],W/2,236,'2',8)}}}
function clickBranches(list){for(const o of list){if(Math.hypot(mouse.x-o.x,mouse.y-o.y)<26){const nx=o.nodes.find(n=>!bought.has(n[0]));
 if(!nx){beep(200,.1);return true}if(coins<nx[2]){say('Il manque '+(nx[2]-coins)+' pièce(s) pour '+nx[1]+'.',2);beep(150,.15,'square',.04);return true}
 coins-=nx[2];bought.add(nx[0]);saveGame();say(nx[1]+' acquis !'+(branchDone(o)?' Branche terminée : '+o.done+'.':''),2.5);beep(700,.1,'square',.05,1200);return true}}return false}
function topBar(title){X.fillStyle='#14200f';X.fillRect(0,0,W,H);txt(title,W/2,6,'3',8);X.drawImage(SPR.coin[0],8,5);txt('x'+coins,18,6,'w',8,'left');txt(VER,W-4,6,'w',8,'right')}
function button(b,label){const hs=inBox(b);X.fillStyle=hs?P['3']:P['2'];X.fillRect(b.x,b.y,b.w,b.h);txt(label,b.x+b.w/2,b.y+6,'0',8)}
SCREENS.stats={
 draw(){X.fillStyle=P['0'];X.fillRect(0,0,W,H);const nm=CH?CH.name:'Prologue';
  txt('FIN '+(CH&&CH.id?'DU CHAPITRE '+CH.id:'DU PROLOGUE'),W/2,30,'3',16);X.drawImage(SPR.heroAlien[(T*3|0)%2],180,56);
  const L=[['Pièces ramassées',stats.coins],['Monstres tués',stats.kills],['Morts',stats.deaths],['Passage secret',stats.secret?'trouvé !':'non trouvé']];
  L.forEach(([a,v],i)=>{txt(a,90,104+i*24,'w',8,'left');txt(String(v),294,104+i*24,i===3&&stats.secret?'3':'2',8,'right')});
  txt('Pièces en poche : '+coins,W/2,210,'w');if(T>1&&(T*2|0)%2)txt('Cliquer : arbre d\'évolution',W/2,244,'3')},
 click(){if(T>1){state='tree';T=0}}};
SCREENS.tree={
 draw(){topBar('ARBRE DES ARMES');drawBranches(TREE_W);drawGG(true);
  txt('ARMES PORTÉES (clic gauche / droit)',W/2,170,'2',8);
  for(const b of WBTN){const own=owns(b.w),sel=[0,1].filter(i=>slotW(i)===b.w),hs=own&&inBox({x:b.x,y:b.y,w:b.w2,h:b.h});
   X.fillStyle=!own?P.u:sel.length?P['3']:(hs?P.w:P['2']);X.fillRect(b.x,b.y,b.w2,b.h);txt(own?WNAME[b.w]():'Massue ?',b.x+b.w2/2,b.y+5,'0',8);
   if(sel.length)txt(sel.map(i=>i?'D':'G').join('+'),b.x+b.w2-3,b.y+5,'0',8,'right')}
  txt('Gauche : '+WNAME[slotW(0)]()+'   Droite : '+WNAME[slotW(1)](),W/2,210,'w',8);
  if(Math.hypot(mouse.x-GX,mouse.y-GY)<24)txt('Clic : arbre du personnage',W/2,236,'2',8);
  txt('Clic sur Gron Gron : ses évolutions',W/2,248,'w',8);button(START,'CHAPITRE 1 >')},
 click(){if(inBox(START)){startChapter(1);return}
  if(Math.hypot(mouse.x-GX,mouse.y-GY)<24){state='treeP';T=0;beep(500,.08,'square',.04,800);return}
  for(const b of WBTN)if(inBox({x:b.x,y:b.y,w:b.w2,h:b.h})){if(!owns(b.w)){say('Achète d\'abord la massue dans l\'arbre.',2);beep(150,.15,'square',.04);return}
   const i=mouse.b===2?1:0,o=1-i;if(slotW(o)===b.w)equip[o]=slotW(i);equip[i]=b.w;saveGame();beep(800,.06,'square',.04);return}
  clickBranches(TREE_W)}};
SCREENS.treeP={
 draw(){topBar('ARBRE DE GRON GRON');drawBranches(TREE_P);drawGG(false);button(START,'< SORTIE')},
 click(){if(inBox(START)){state='tree';T=0;beep(400,.08,'square',.04,300);return}clickBranches(TREE_P)}};
