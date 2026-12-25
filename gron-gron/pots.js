// ===================== MODULE POTS : objets à casser, avec une protection cachée par chapitre (v14.3) =====================
// Demande de Gaël (25/12) : une seule protection par chapitre, dans un pot tiré au hasard. Tout casser la fait trouver à coup sûr.
// Les autres sont vides, sauf 1 ou 2 pièces en tout dans le chapitre. Paniers et tas d'os aux chapitres 1 et 2, pots en terre ensuite.
// Toute arme les casse (ils font partie des cibles, voir c1Targets). À charger après chapitre5.js.
const POTS_SALLES={1:{M1:2,G1:2,D1:3,G2:2,D2:2,G3:3,D3:3},2:{M1:2,G1:3,D1:2,G2:2,D2:2,G3:3,D3:2},3:{D1:3,D2:2,D3:2,M2:4,G2:2,G1:3},4:{G1:2,G2:3,G3:4,M3:2,D3:3},5:{M2:3,G2:2,M1:3,G1:2,D2:2,D1:3}};
// places choisies (là où le décor montrait des pots) ; les autres sont tirées au hasard
const POTS_PLACES={3:{D1:[[150,152],[168,160]],M2:[[234,112],[254,121],[118,220]]},4:{G3:[[54,92],[74,86],[326,92],[52,232]]}};
const POT_SORTES={1:['panier','os'],2:['os','panier'],3:['pot0','pot1','pot2'],4:['pot0','pot1','pot0'],5:['pot0','pot1','panier']};
const POT_R=7;
// au début du chapitre : qui contient quoi (salle:numéro)
function tiragePots(ch){const L=Object.entries(POTS_SALLES[ch]||{}).flatMap(([s,n])=>Array.from({length:n},(_,i)=>s+':'+i)),prend=()=>L.splice(Math.random()*L.length|0,1)[0],R={};
 if(!L.length)return R;R[prend()]='armure';for(let n=1+(Math.random()<.5?1:0);n>0;n--)R[prend()]='piece';return R}
// une place est libre si elle ne gêne ni les passages, ni les rochers, ni l'eau, ni ce que la salle cache
function potLibre(id,x,y,R,L,ecart){const k=K(id),loin=(a,b,d)=>Math.hypot(a-x,b-y)>d;
 if(Math.abs(x-192)<46&&(y<112||y>200)||Math.abs(y-160)<28&&(x<104||x>280))return false;
 if(C1.ch<4&&k!=='BOSS2'&&x>262&&y>186||k==='D1'&&!loin(192,160,76)||k==='D2'&&!loin(300,236,40))return false;// coin fermé par les rochers, grand arbre, tigre qui dort
 if(k==='G2'&&PONDS.some(([px,py,rx,ry])=>((x-px)/(rx+14))**2+((y-py)/(ry+14))**2<1))return false;
 if(C1.ch===3&&TROU3[id]&&!loin(TROU3[id].x,TROU3[id].y,56)||C1.ch===4&&(id==='M3'&&y>NIL_Y-18||MER[id]&&x>MER[id]-24))return false;
 if(C1.ch===5&&(!loin(192,165,44)||(FIXES5[id]||[]).some(([a,b,r])=>!loin(a,b,r+22))||id==='D1'&&!loin(192,226,44)||id==='M2'&&x>250&&y>190))return false;// matière à prendre, village, baliste
 return R.every(o=>loin(o.x,o.y,o.r+POT_R+ecart))&&L.every(o=>loin(o.x,o.y,ecart+12))}
function creePots(id,rochers){const n=(POTS_SALLES[C1.ch]||{})[id]||0,L=[],places=(POTS_PLACES[C1.ch]||{})[id]||[],S0=POT_SORTES[C1.ch]||[];
 for(let i=0;i<n;i++){let p=places[i];if(p&&!rochers.every(o=>Math.hypot(o.x-p[0],o.y-p[1])>o.r+POT_R+2))p=null;
  for(let t=0;!p&&t<900;t++){const x=FL.x0+12+Math.random()*(FL.x1-FL.x0-24),y=FL.y0+16+Math.random()*(FL.y1-FL.y0-26);if(potLibre(id,x,y,rochers,L,t<500?16:4))p=[x,y]}
  if(!p)p=[110+i*22,120];
  L.push({x:p[0]|0,y:p[1]|0,sorte:S0[i%S0.length],dedans:C1.potsDedans&&C1.potsDedans[id+':'+i]||null,casse:0})}return L}
// ---------- casser ----------
const potsCibles=()=>(S.pots||[]).filter(p=>!p.casse).map(p=>({x:p.x,y:p.y,r:POT_R,cy:7,hp:1,big:0,pot:p,frappe(){this.hp=0;cassePot(p)}}));
function cassePot(p){if(p.casse)return;p.casse=1;const c=POT_COUL[p.sorte];beep(p.sorte==='os'?520:360,.09,'square',.05,120);setTimeout(()=>beep(240,.08,'triangle',.05,90),50);puff(p.x,p.y-7,c[2],5);puff(p.x,p.y-7,c[3],5);
 if(p.dedans==='piece')S.coinsOnFloor.push({x:p.x,y:p.y,t:0,vz:80,z:0});
 if(p.dedans==='armure'){C1.rs[C1.cur].arm={x:p.x,y:p.y};poseArmure();beep(700,.12,'square',.05,1100);say('Une protection était cachée dedans : '+armureDuChapitre()[0].toLowerCase()+' !',2.5)}}
// Gron Gron ne passe pas à travers ; un rocher qui tombe ou roule dessus casse aussi
function potsStep(h){for(const p of S.pots||[]){if(p.casse)continue;if(S.rocks.some(k=>Math.hypot(k.x-p.x,k.y-p.y)<k.r+3)){cassePot(p);continue}
 if(h.z<6){const dx=h.x-p.x,dy=h.y-p.y,d=Math.hypot(dx,dy)||1;if(d<POT_R+6){h.x=clamp(p.x+dx/d*(POT_R+6),FL.x0,FL.x1);h.y=clamp(p.y+dy/d*(POT_R+6),FL.y0,FL.y1)}}}}
// ---------- dessins (graphismes.js met ceux du pack dans SPR.pots) ----------
const POT_COUL={panier:['#5a3a1c','#a87c3c','j','n'],os:['#8a8272','#efe6cf','w','R'],pot0:['#7a3a1c','#d2722e','f','s'],pot1:['#7a3a1c','#d2722e','f','s'],pot2:['#6a1a1c','#c0392b','B','s']};
function potAncien(k){const[o,c]=POT_COUL[k],g=canvasOf(20,20),x=g.getContext('2d'),f=(a,X0,Y0,w,h)=>{x.fillStyle=a;x.fillRect(X0,Y0,w,h)};
 if(k==='os'){f(o,2,13,16,6);f(c,3,14,14,2);f(c,5,17,10,1);f(o,6,4,9,10);f(c,7,5,7,7);f('#1a1410',8,7,2,2);f('#1a1410',11,7,2,2)}
 else{f(o,3,5,14,14);f(c,4,6,12,12);f(o,5,3,10,4);f('#2a1a10',6,4,8,2);if(k==='panier')for(let i=0;i<3;i++)f(o,4,9+i*3,12,1);else f('rgba(255,255,255,.35)',5,9,2,5)}return g}
const potImage=k=>SPR.pots&&SPR.pots[k]||(potAncien[k]=potAncien[k]||potAncien(k));
function potDraw(p){const im=potImage(p.sorte);shadow(p.x,p.y+1,im.width,.3);X.drawImage(im,p.x-im.width/2|0,p.y+2-im.height|0)}
function debrisDraw(){for(const p of S.pots||[])if(p.casse){const[o,c]=POT_COUL[p.sorte];for(const[a,b,w]of[[-8,-2,5],[2,-4,4],[-2,1,6],[6,0,3]]){X.fillStyle=o;X.fillRect(p.x+a-1,p.y+b-1,w+2,4);X.fillStyle=c;X.fillRect(p.x+a,p.y+b,w,2)}}}
// ===================== FLEURS À CASSER (Gaël, 25/12) : du prologue au chapitre 5 =====================
// Les fleurs (et les crânes du désert) font partie de l'image de la salle. Cassées, graphismes.js pose dessus un morceau de sol propre.
// Elles ne donnent rien et n'arrêtent pas les tirs : la pierre continue sa course. Les rochers, eux, ne se cassent pas.
// Avec les anciens graphismes, FLEURS reste vide : rien à casser. FLEURS = {salle: [{cle, x, y, sorte}]}, rempli par graphismes.js.
const FLEURS={},FLEUR_COUL=[['B','R','g'],['Y','f','g'],['w','L','g'],['w','R','w']];// tulipe, tournesol, fleur blanche, crâne
function fleursStep(){const L=FLEURS[S.salle];if(!L||!S.hero)return;const c=S.fcasse=S.fcasse||new Set(),h=S.hero,s=h.swing;if(c.size>=L.length)return;
 const vol=[...S.stones||[],...S.jets||[],...(S.arrows||[]).filter(a=>a.fly),...(S.tirs||[]).filter(o=>!o.ciel&&!o.lob)];if(S.spearObj&&S.spearObj.fly)vol.push(S.spearObj);
 for(const f of L){if(c.has(f.cle))continue;let ok=vol.some(o=>Math.hypot(o.x-f.x,o.y-f.y)<11)||(S.booms||[]).some(b=>Math.hypot(b.x-f.x,b.y-f.y)<b.r+4);
  if(!ok&&s&&s.t>0){const dx=f.x-h.x,dy=f.y-(h.y-8),d=Math.hypot(dx,dy)||1;ok=d<s.R+6&&(s.A>=360||d<14||(dx*Math.cos(s.ang)+dy*Math.sin(s.ang))/d>Math.cos((s.A||180)*Math.PI/360)-.05)}
  if(ok){c.add(f.cle);const q=FLEUR_COUL[f.sorte];puff(f.x,f.y,q[0],5);puff(f.x,f.y,q[2],3);beep(f.sorte===3?520:760,.05,'triangle',.03,300)}}}
// quelques pétales restent au sol
function petalesDraw(x,y,k){const q=FLEUR_COUL[k];[[3,-5,0],[10,-3,1],[16,-7,0],[13,-10,2]].forEach(([a,b,i])=>{X.fillStyle=P[q[i]]||q[i];X.fillRect(x+a|0,y+b|0,3,2)})}
