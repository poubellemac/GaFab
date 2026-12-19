// ===================== MODULE ARBRE =====================
// 1) Page de résumé du chapitre (stats).  2) Arbre d'évolution.
// Les achats sont gardés dans le navigateur (saveGame / loadGame du moteur).
const TREE=[
 {id:'cailloux',name:'Cailloux',done:'Maître du silex',nodes:[['taille','Pierre taillée',3,'Portée +25 %'],['silex','Silex',5,'2 dégâts par pierre'],['silext','Silex taillé',8,'Tir plus rapide']]},
 {id:'agile',name:'Agilité',done:'Acrobate',nodes:[['diag','Diagonales',3,'Marcher en diagonale'],['roulade','Roulade',5,'Double appui sur une direction'],['dbl','Double saut',8,'Espace en l\'air']]},
 {id:'vite',name:'Vitesse',done:'Coureur',nodes:[['vite','Pas rapide',3,'Marche plus vite'],['aimant','Aimant à pièces',5,'Ramasse les pièces de loin'],['marche','Tir en marchant',8,'Plus d\'arrêt quand il tire']]},
 {id:'arme',name:'Armes',req:'cailloux',done:'Lancier',nodes:[['lance','Lance',8,'Clic droit : lancer la lance']]}];
const branchDone=b=>b.nodes.every(n=>bought.has(n[0]));
const branchOpen=b=>!b.req||branchDone(TREE.find(x=>x.id===b.req));
const SLOTS=[[96,74],[288,74],[96,178],[288,178]];
function treeLayout(){return TREE.filter(branchOpen).map((b,i)=>({b,x:SLOTS[i][0],y:SLOTS[i][1]}))}
const GX=192,GY=126,START={x:120,y:262,w:144,h:20};
SCREENS.stats={
 draw(){X.fillStyle=P['0'];X.fillRect(0,0,W,H);const nm=CH?CH.name:'Prologue';
  txt('FIN '+(CH&&CH.id?'DU CHAPITRE '+CH.id:'DU PROLOGUE'),W/2,30,'3',16);X.drawImage(SPR.heroAlien[(T*3|0)%2],180,56);
  const L=[['Pièces ramassées',stats.coins],['Monstres tués',stats.kills],['Morts',stats.deaths],['Passage secret',stats.secret?'trouvé !':'non trouvé']];
  L.forEach(([a,v],i)=>{txt(a,90,104+i*24,'w',8,'left');txt(String(v),294,104+i*24,i===3&&stats.secret?'3':'2',8,'right')});
  txt('Pièces en poche : '+coins,W/2,210,'w');if(T>1&&(T*2|0)%2)txt('Cliquer : arbre d\'évolution',W/2,244,'3')},
 click(){if(T>1){state='tree';T=0}}};
SCREENS.tree={
 draw(){X.fillStyle='#14200f';X.fillRect(0,0,W,H);txt('ARBRE D\'ÉVOLUTION',W/2,6,'3',8);X.drawImage(SPR.coin[0],W/2-24,18);txt('x'+coins,W/2-14,19,'w',8,'left');
  const lay=treeLayout();
  for(const o of lay){const done=branchDone(o.b);X.strokeStyle=P.n;X.lineWidth=3;X.beginPath();X.moveTo(GX,GY);X.lineTo(o.x,o.y);X.stroke();
   if(!done){const n=o.b.nodes.filter(n=>bought.has(n[0])).length;for(let i=0;i<n;i++){const k=(i+1)/(o.b.nodes.length+1),x=lerp(GX,o.x,k),y=lerp(GY,o.y,k);X.fillStyle=P['3'];X.beginPath();X.arc(x,y,4,0,7);X.fill()}}}
  X.fillStyle=P.n;X.beginPath();X.arc(GX,GY,24,0,7);X.fill();X.fillStyle=P.J;X.beginPath();X.arc(GX,GY,21,0,7);X.fill();X.drawImage(SPR.heroAlien[0],GX-12,GY-14);
  for(const o of lay){const done=branchDone(o.b),nx=o.b.nodes.find(n=>!bought.has(n[0])),hov=Math.hypot(mouse.x-o.x,mouse.y-o.y)<26,afford=nx&&coins>=nx[2];
   X.fillStyle=done?P['3']:(afford?P.v:P.u);X.beginPath();X.arc(o.x,o.y,24,0,7);X.fill();X.fillStyle=P['0'];X.beginPath();X.arc(o.x,o.y,21,0,7);X.fill();
   if(hov){X.strokeStyle=P.w;X.lineWidth=2;X.beginPath();X.arc(o.x,o.y,26,0,7);X.stroke()}
   txt(o.b.name,o.x,o.y-34,'2',8);
   if(done){txt('OK',o.x,o.y-4,'3',8);txt(o.b.done,o.x,o.y+28,'3',8)}
   else{txt(String(nx[2]),o.x,o.y-8,afford?'3':'w',8);X.drawImage(SPR.coin[0],o.x-4,o.y+3);wrap(nx[1],12).forEach((l,i)=>txt(l,o.x,o.y+28+i*10,'w',8));if(hov)txt(nx[3],W/2,246,'2',8)}}
  txt('Clic gauche : Pierre   Clic droit : '+(bought.has('lance')?'Lance':'—'),W/2,232,'w',8);
  const hs=mouse.x>START.x&&mouse.x<START.x+START.w&&mouse.y>START.y&&mouse.y<START.y+START.h;
  X.fillStyle=hs?P['3']:P['2'];X.fillRect(START.x,START.y,START.w,START.h);txt('CHAPITRE 1 >',W/2,START.y+6,'0',8)},
 click(){const hs=mouse.x>START.x&&mouse.x<START.x+START.w&&mouse.y>START.y&&mouse.y<START.y+START.h;if(hs){startChapter(1);return}
  for(const o of treeLayout()){if(Math.hypot(mouse.x-o.x,mouse.y-o.y)<26){const nx=o.b.nodes.find(n=>!bought.has(n[0]));
   if(!nx){beep(200,.1);return}if(coins<nx[2]){say('Il manque '+(nx[2]-coins)+' pièce(s) pour '+nx[1]+'.',2);beep(150,.15,'square',.04);return}
   coins-=nx[2];bought.add(nx[0]);saveGame();say(nx[1]+' acquis !'+(branchDone(o.b)?' Branche terminée : '+o.b.done+'.':''),2.5);beep(700,.1,'square',.05,1200);return}}}};
