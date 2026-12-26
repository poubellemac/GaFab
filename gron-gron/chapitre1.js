// ===================== MODULE CHAPITRE 1 : l'âge de pierre (carte 3×3) =====================
// Cahier qui fait foi : cahier/chapitre1_carte.md. Carte : colonnes G, M, D ; lignes 1 (en bas) à 3 (en haut) ; salle secrète GG3.
// Départ en M1. Une salle vidée reste vide (on la retraverse librement). Un gros ennemi laisse son corps, puis un squelette quand on revient.
// Mort : on recommence la salle avec les pièces et les cœurs qu'on avait en y entrant.
// Réglages des ennemis : lus dans le bestiaire (BP), valeurs par défaut ci-dessous si le fichier manque. Vitesse en « GG » (1 GG = vitesse de Gron Gron).
// Le chapitre 2 (en bas du fichier) est une copie de ce chapitre, sans le bébé tigre à trouver : pour jouer avec le compagnon.
const GGS=70;
const C1={rs:{},cur:'M1',entry:'S',ch:1};
const ROOMS={
 M1:{n:'La clairière',ex:{L:'G1',R:'D1',U:'M2'}},
 G1:{n:'Le mammouth',ex:{U:'G2',R:'M1'}},
 D1:{n:'Le grand arbre',ex:{L:'M1',U:'D2'}},
 G2:{n:'Le marais',ex:{D:'G1',U:'G3'}},
 M2:{n:'La traversée',ex:{U:'M3'}},
 D2:{n:'Le tigre à dents de sabre',ex:{D:'D1',U:'D3'}},
 G3:{n:'Les hautes herbes',ex:{D:'G2',R:'M3'}},
 M3:{n:'Le T-rex',ex:{L:'G3',R:'D3',U:'END'}},
 D3:{n:'La grotte obscure',ex:{D:'D2',L:'M3'}},
 GG3:{n:'Le ventre du T-rex',ex:{U:'M3'}}};
// Chapitre 2 (hiver, v12.3) : même moteur, autre carte. k = type de salle du chapitre 1 qu'on réutilise, ou nouveau type.
const ROOMS2={
 M1:{n:'La plaine gelée',k:'M1',ex:{L:'G1',R:'D1',U:'M2'}},
 G1:{n:'Le grand sapin',k:'D1',ex:{R:'M1',U:'G2'}},
 D1:{n:'Les ours',k:'OURS',ex:{L:'M1',U:'D2'}},
 G2:{n:'Le tigre des neiges',k:'D2',ex:{D:'G1',U:'G3',R:'M2'}},
 M2:{n:'Le grand combat',k:'TRIO',ex:{L:'G2',R:'D2',D:'M1',U:'M3'}},
 D2:{n:'Les loups',k:'LOUPS',ex:{D:'D1',U:'D3',L:'M2'}},
 G3:{n:'La grotte gelée',k:'D3',ex:{D:'G2',R:'M3'}},
 M3:{n:'Le mammouth blanc',k:'BOSS2',ex:{L:'G3',R:'D3',D:'M2',U:'END'}},
 D3:{n:'Le rhinocéros',k:'RHINO',ex:{D:'D2',L:'M3'}},
 GG3:{n:'La grotte secrète',k:'SEC2',ex:{U:'M3'}}};
const CARTE3={};// chapitre 3 : rempli par chapitre3.js (ROOMS3 = l'arène, dans ennemis.js)
const CARTE4={};// chapitre 4 : rempli par chapitre4.js
const CARTE5={};// chapitre 5 : rempli par chapitre5.js
const CARTES={1:ROOMS,2:ROOMS2,3:CARTE3,4:CARTE4,5:CARTE5};
// prises pour les autres chapitres : ennemis de départ d'une salle, dessin particulier d'un ennemi
const SALLE_INIT={},DESSIN_ENNEMI={};
// à la mort d'un ennemi, quand on ramasse un objet, salle de départ, textes d'introduction, message quand la salle du boss est vidée
const MORT={},PRISE={},DEPART={3:'D1'};
const INTRO={1:['L\'âge de pierre','Explore la carte : 9 salles et un secret.','Un compagnon se cache quelque part...'],2:['L\'hiver','Explore la carte : 9 salles et un secret.','Le compagnon t\'accompagne.'],
 3:['Le néolithique','Explore la carte : 7 salles et un passage secret.','Trois guerriers t\'attendent au bout.']};
const BOSS_VAINCU={BOSS3:'Les trois guerriers sont vaincus !',BOSS2:'Le mammouth blanc est vaincu !',M3:'Le T-rex est vaincu !'};
const RM=id=>(C1.ch==='A'?ROOMS3:CARTES[C1.ch])[id],K=id=>{const r=RM(id);return r&&r.k||id};
// type : [id bestiaire, rayon, hauteur du centre, PV, vitesse (GG), dégâts, gros ?]
const ET={raptor:['raptor',6,6,3,.7,1],mammouth:['mammouth',20,16,20,.75,3,1],insecte:['insecte_geant',6,6,3,.5,1],tigre:['tigre_sabre',10,8,10,1.1,2],
 ours:['ours',13,12,10,1,2,1],trex:['trex',20,18,30,1,3,1],tortue:['tortue_geante',18,10,10,.5,3,1],chauve:['chauve_souris',4,10,1,.5,1],
 loup:['loup',7,6,3,.5,1],rhino:['rhinoceros',11,9,15,1,3,1],mblanc:['mammouth_blanc',26,20,40,.75,5,1]};
// PV d'un ennemi : « pv_chapitre_N » du bestiaire s'il existe (un même animal est plus solide dans les chapitres suivants), sinon « pv »
const pvDe=(id,d)=>BP(id,'pv_chapitre_'+C1.ch,BP(id,'pv',d));
function mk(type,x,y,o={}){if(typeof EA!=='undefined'&&EA[type])return mkArme(type,x,y,o);const B=ET[type],id=B[0];const e={type,id,x,y,tx:x,ty:y,r:B[1],cy:B[2],hp:pvDe(id,B[3]),sp:Math.min(1,BP(id,'vitesse',B[4]))*GGS,dmg:BP(id,'degats',B[5]),big:!!B[6],flash:0,face:1,ai:'walk',aiT:1+Math.random(),emerge:0,ph:Math.random()*6,...o};e.max=e.hp;seen(id);return e}
// ---------- dessins ----------
function frames(n,f){return Array.from({length:n},(_,i)=>f(i))}
function raptorFrames(){
 const make=(leg,open)=>{const g=grid(20,16),R=['s','f','Y'];
  for(let x=0;x<6;x++){const y=5+Math.round(x*.35);dot(g,x,y,x<2?'s':'f');if(x>1)dot(g,x,y+1,'s')}
  ell(g,9,8,4.6,3.2,R);for(const[x,y]of[[12,6],[13,5],[13,4],[14,4]])dot(g,x,y,'f');
  ell(g,15.5,3,2.6,1.9,R);dot(g,18,3,'f');dot(g,18,4,open?'.':'f');dot(g,19,3,'f');dot(g,15,2,'E');dot(g,16,2,'o');
  if(open){dot(g,17,5,'f');dot(g,18,5,'f');dot(g,18,4,'B');dot(g,17,4,'B')}else dot(g,17,4,'w');
  for(const[x,y]of[[7,6],[9,6],[11,7],[5,7]])dot(g,x,y,'T');for(let x=7;x<12;x++)dot(g,x,10,'Z');dot(g,13,8,'s');dot(g,14,9,'f');dot(g,15,9,'R');
  const L=leg?[[[8,11],[8,12],[7,13],[7,14],[6,14],[8,14]],[[11,11],[11,12],[12,13],[12,14],[13,14],[11,14]]]:[[[8,11],[9,12],[9,13],[10,14],[9,14],[11,14]],[[11,11],[10,12],[10,13],[9,14],[8,14],[10,14]]];
  L.forEach((leg,i)=>leg.forEach(([x,y],j)=>dot(g,x,y,j>3?'R':(i?'s':'f'))));return spr(outline(g))};
 return[make(0,0),make(1,0),make(0,1)]}
const ART={};
function art(k){if(ART[k])return ART[k];const A={
 raptor:()=>raptorFrames(),
 mammouth:()=>frames(2,f=>{const g=grid(50,42),R=['N','n','j'];ell(g,22,20,17,12,R);ell(g,37,15,9,9,R);
  for(const[x,o]of[[11,0],[17,1],[28,0],[33,1]])for(let y=28;y<38;y++){const xx=x+(f&&o?1:0);dot(g,xx,y,'N');dot(g,xx+1,y,'n');dot(g,xx+2,y,'n')}
  for(let i=0;i<15;i++){const xx=44+Math.sin(i*.22)*1.6;dot(g,xx,16+i,'n');dot(g,xx+1,16+i,'N')}for(let i=0;i<10;i++)dot(g,40+i*.8,23+Math.sin(i*.35)*3,'w');
  dot(g,39,12,'E');dot(g,40,12,'o');for(let i=0;i<22;i++)dot(g,7+i*1.4,9+((i*7)%4),'N');for(let i=0;i<5;i++)dot(g,30+i,7+(i%2),'N');return spr(outline(g))}),
 rhino:()=>frames(2,f=>{const g=grid(36,24),R=['u','r','R'];ell(g,15,12,13,8,R);ell(g,28,12,6,5,R);for(let i=0;i<5;i++){dot(g,33,9-i,'w');if(i<3)dot(g,32,9-i,'w')}dot(g,29,7,'w');
  dot(g,27,10,'o');for(const[x,o]of[[6,0],[11,1],[20,0],[24,1]])for(let y=18;y<23;y++){dot(g,x+(f&&o?1:0),y,'u');dot(g,x+1+(f&&o?1:0),y,'r')}dot(g,2,9,'u');dot(g,1,8,'u');return spr(outline(g))}),
 insecte:()=>frames(2,f=>{const g=grid(18,14);ell(g,8,f?3:4,5,2.2,['S','L','w']);ell(g,8,8,5,3,['x','y','z']);ell(g,13.5,7,2.6,2.6,['x','y','z']);dot(g,14,6,'B');dot(g,15,7,'B');
  for(let x=4;x<12;x+=2)dot(g,x,8,'x');for(const x of[5,8,11]){dot(g,x,11,'o');dot(g,x-1,12,'o')}dot(g,16,4,'o');dot(g,15,5,'o');return spr(outline(g))}),
 tigre:()=>frames(3,f=>{const g=grid(30,20),R=['s','f','Y'],dy=f===2?3:0;ell(g,13,10+dy,10,5-dy*.5,R);ell(g,24,8+dy,5,4.5,R);dot(g,22,4+dy,'s');dot(g,26,4+dy,'s');
  for(const x of[6,9,12,15,18])for(let y=6+dy;y<10+dy;y++)dot(g,x,y,'o');dot(g,25,7+dy,'o');dot(g,27,8+dy,'o');for(let i=0;i<3;i++){dot(g,24,12+dy+i,'w');dot(g,27,12+dy+i,'w')}
  for(let i=0;i<6;i++)dot(g,3-i*.4,8+dy-i*.6,'f');if(f<2)for(const[x,o]of[[7,0],[10,1],[17,0],[20,1]])for(let y=14;y<19;y++)dot(g,x+(f&&o?1:0),y,'s');return spr(outline(g))}),
 ours:()=>frames(3,f=>{if(f===2){const g=grid(30,38),R=['N','n','J'];ell(g,15,22,9,12,R);ell(g,15,8,6.5,6,R);dot(g,10,3,'N');dot(g,20,3,'N');ell(g,15,10,3,2,['n','j','j']);dot(g,15,9,'o');dot(g,12,6,'o');dot(g,18,6,'o');
   for(const s of[-1,1]){for(let i=0;i<8;i++)dot(g,15+s*(9+i*.6),18-i,'n');for(let i=0;i<3;i++)dot(g,15+s*(14+i*.5),10-i,'w')}for(const x of[10,19])for(let y=33;y<37;y++){dot(g,x,y,'N');dot(g,x+1,y,'n')}return spr(outline(g))}
  const g=grid(34,28),R=['N','n','J'];ell(g,15,16,12,8,R);ell(g,27,11,6,5.5,R);dot(g,24,6,'N');dot(g,29,6,'N');ell(g,31,13,2.5,2,['n','j','j']);dot(g,33,12,'o');dot(g,28,9,'o');
  for(const[x,o]of[[6,0],[10,1],[19,0],[23,1]])for(let y=22;y<27;y++){dot(g,x+(f&&o?1:0),y,'N');dot(g,x+1+(f&&o?1:0),y,'n')}return spr(outline(g))}),
 trex:()=>frames(3,f=>{const g=grid(58,48),R=['x','y','z'],open=f===2;ell(g,24,24,14,11,R);for(let i=0;i<14;i++)ell(g,10-i*.6,20+i*.2,4-i*.25,3-i*.18,R);
  ell(g,36,17,5,6,R);ell(g,44,12,10,7,R);if(open){ell(g,46,23,9,3,R);for(let x=38;x<54;x+=3){dot(g,x,17,'w');dot(g,x+1,21,'w')}for(let x=38;x<54;x++)dot(g,x,19,'B')}else{ell(g,45,18,9,3,R);for(let x=38;x<54;x+=3)dot(g,x,17,'w')}
  dot(g,46,9,'Y');dot(g,47,9,'o');for(let x=14;x<34;x++)dot(g,x,30,'Z');for(let x=18;x<32;x++)dot(g,x,28,'Z');dot(g,35,26,'y');dot(g,37,27,'y');dot(g,38,28,'w');
  for(const[x,o]of[[18,0],[28,1]])for(let y=33;y<46;y++){const xx=x+(f===1&&o?2:0)+(f===1&&!o?-1:0);dot(g,xx,y,'x');dot(g,xx+1,y,'y');dot(g,xx+2,y,'y');dot(g,xx+3,y,'x')}
  for(let i=0;i<8;i++)dot(g,16+i*2,16+(i%2),'x');return spr(outline(g))}),
 tortue:()=>frames(2,f=>{const g=grid(44,34);for(const[x,y]of[[8,8],[34,8],[8,26],[34,26]])ell(g,x+(f?1:0),y,4,3,['x','y','z']);ell(g,22,17,18,12,['N','J','n']);ell(g,22,15,15,9,['J','n','j']);
  for(const[x,y]of[[14,12],[22,10],[30,12],[18,18],[26,18],[22,14]]){for(let a=0;a<6.3;a+=.5)dot(g,x+Math.cos(a)*3.2,y+Math.sin(a)*2.4,'N')}return spr(outline(g))}),
 loup:()=>frames(2,f=>{const g=grid(22,14),R=['d','c','b'];ell(g,9,7,7,3.6,R);ell(g,17,5,3.6,3.2,R);dot(g,16,1,'b');dot(g,18,1,'b');for(let i=0;i<3;i++)dot(g,20+i,6,'c');dot(g,21,5,'o');dot(g,18,4,'B');
  for(let i=0;i<5;i++)dot(g,2-i*.4,5-i*.5,'c');for(const[x,o]of[[4,0],[7,1],[12,0],[15,1]])for(let y=10;y<14;y++)dot(g,x+(f&&o?1:0),y,'b');return spr(outline(g))}),
 mblanc:()=>art('mammouth').map(im=>{const o=canvasOf(im.width*1.3|0,im.height*1.3|0),g=o.getContext('2d');g.imageSmoothingEnabled=false;g.filter='grayscale(1) brightness(2.1) contrast(.9)';g.drawImage(im,0,0,o.width,o.height);return o}),
 chauve:()=>frames(2,f=>{const g=grid(14,8);ell(g,7,4,2.2,2.6,['a','b','b']);dot(g,6,3,'B');dot(g,8,3,'B');dot(g,6,0,'a');dot(g,8,0,'a');
  for(let i=1;i<6;i++){const y=f?2+i*.3:5-i*.5;dot(g,7-1-i,y,'a');dot(g,7+1+i,y,'a');if(i<5){dot(g,7-1-i,y+1,'b');dot(g,7+1+i,y+1,'b')}}return spr(outline(g))})
 };return ART[k]=A[k]()}
// corps couché (assombri, sur le dos) et squelette
function corpseDraw(c){if(c.couche){const im=art(c.type)[0];X.save();X.translate(c.x|0,c.y|0);X.rotate(c.face<0?-Math.PI/2:Math.PI/2);X.filter='brightness(.6) saturate(.6)';X.drawImage(im,-13,-14);X.filter='none';X.restore();return}const im=art(c.type)[c.type==='trex'?2:0];X.save();X.translate(c.x|0,c.y|0);X.scale(c.face<0?-1:1,-1);X.filter='brightness(.5) saturate(.5)';X.drawImage(im,-im.width/2|0,-im.height+6);X.filter='none';X.restore()}
function skelDraw(c){const w=art(c.type)[0].width*.8,x=c.x-w/2,y=c.y-6;X.fillStyle=P.o;X.fillRect(x-1|0,y-1|0,w+2|0,4);X.fillStyle=P.R;X.fillRect(x|0,y|0,w|0,2);
 for(let i=4;i<w*.7;i+=4){X.fillStyle=P.o;X.fillRect(x+i-1|0,y-6|0,3,14);X.fillStyle=P.w;X.fillRect(x+i|0,y-5|0,1,12)}
 const hx=c.face<0?x-6:x+w;X.fillStyle=P.o;X.fillRect(hx-1|0,y-5|0,10,10);X.fillStyle=P.w;X.fillRect(hx|0,y-4|0,8,8);X.fillStyle=P.o;X.fillRect(hx+2|0,y-2|0,2,2);X.fillRect(hx+5|0,y-2|0,2,2)}
// ---------- décors ----------
const C1BG={};
function volcanoRoom(){if(C1BG.volc)return C1BG.volc;const o=canvasOf(W,H),g=o.getContext('2d'),r=rng(21);const f=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
 f('#3a2f2b',0,0,W,H);for(let i=0;i<900;i++)f(r()<.5?'#2a221f':'#4d403a',r()*W,56+r()*210,2,1);for(let i=0;i<18;i++)f('#1e1816',40+r()*300,80+r()*170,6+r()*10,1);
 f('#5a1e14',0,0,W,40);f('#8a2e18',0,26,W,14);g.fillStyle='#2a201c';g.beginPath();g.moveTo(60,58);g.lineTo(160,10);g.lineTo(224,10);g.lineTo(324,58);g.fill();
 g.fillStyle='#3d2f29';g.beginPath();g.moveTo(110,58);g.lineTo(170,14);g.lineTo(180,58);g.fill();f('#ff7a1a',164,8,56,4);f('#ffd84a',176,8,32,2);for(let i=0;i<5;i++)f('#ff7a1a',170+r()*44,12+r()*30,2,6+r()*10);
 for(let i=0;i<14;i++){g.fillStyle='rgba(60,50,50,'+(.3+r()*.3)+')';g.beginPath();g.arc(180+r()*30-i*2,6-i*.5,4+i,0,7);g.fill()}
 for(const side of[0,1]){const x0=side?W-30:0;f('#1e1816',x0,0,30,H);for(let y=40;y<270;y++){const x=x0+12+Math.sin(y*.08+side)*5;f('#ff7a1a',x,y,6,1);f('#ffd84a',x+2,y,2,1)}}
 f(P['0'],0,264,W,24);return C1BG.volc=o}
function bellyRoom(){if(C1BG.belly)return C1BG.belly;const o=canvasOf(W,H),g=o.getContext('2d'),r=rng(23);const f=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
 f('#4a0c14',0,0,W,H);for(let i=0;i<700;i++)f(r()<.5?'#5e1420':'#3a0810',r()*W,r()*H,2+r()*3,1);
 f('#8a2432',FL.x0-6,FL.y0-6,FL.x1-FL.x0+12,FL.y1-FL.y0+12);for(let i=0;i<500;i++)f(r()<.5?'#9c3040':'#76202c',FL.x0+r()*(FL.x1-FL.x0),FL.y0+r()*(FL.y1-FL.y0),3,1);
 // veines
 for(let i=0;i<9;i++){let x=FL.x0+r()*(FL.x1-FL.x0),y=FL.y0+r()*(FL.y1-FL.y0);for(let k=0;k<60;k++){x+=r()*2-1;y+=r()*2-.6;if(x>FL.x0&&x<FL.x1&&y>FL.y0&&y<FL.y1)f('#5a1020',x,y,1,1)}}
 // côtes : arcs blancs qui ferment la salle (haut, gauche, droite)
 const rib=(x0,y0,x1,y1,bend)=>{for(let t=0;t<=1;t+=.01){const x=x0+(x1-x0)*t+Math.sin(t*Math.PI)*bend[0],y=y0+(y1-y0)*t+Math.sin(t*Math.PI)*bend[1];f('#3a2a24',x-3,y-3,7,7);f('#e8dcc0',x-2,y-2,5,5);f('#fff8e8',x-1,y-2,2,2)}};
 for(let i=0;i<7;i++){const x=40+i*50;if(Math.abs(x-192)<30)continue;rib(x,0,x+(x<192?14:-14),58,[x<192?-8:8,4])}
 for(let i=0;i<5;i++){const y=70+i*40;if(Math.abs(y-160)<20)continue;rib(0,y,30,y+12,[0,-6]);rib(W,y,W-30,y+12,[0,-6])}
 f('#2a0408',176,0,32,24);f(P['0'],0,264,W,24);return C1BG.belly=o}
function caveRoom(){if(C1BG.cave)return C1BG.cave;const o=canvasOf(W,H),g=o.getContext('2d'),r=rng(31);const f=(c,x,y,w=1,h=1)=>{g.fillStyle=P[c]||c;g.fillRect(x|0,y|0,w,h)};
 f('u',0,0,W,H);for(let i=0;i<1400;i++)f(r()<.5?'o':'r',r()*W,r()*H,2,1);f('#2b2824',FL.x0-6,FL.y0-6,FL.x1-FL.x0+12,FL.y1-FL.y0+12);for(let i=0;i<500;i++)f(r()<.5?'#3a3631':'#1d1b18',FL.x0+r()*(FL.x1-FL.x0),FL.y0+r()*(FL.y1-FL.y0),2,1);
 for(let i=0;i<10;i++){const x=30+r()*324;for(let k=0;k<6+r()*10;k++)f('R',x-k*.2,k*2,3-k*.15,2)}
 // peinture rupestre (en haut à gauche)
 const px=86,py=24;f('#5c4a3a',px,py,64,32);const oc='#c8642a',dk='#5a1e10';
 for(let x=0;x<18;x++)for(let y=0;y<8;y++)if(((x-9)/9)**2+((y-4)/4)**2<1)f(oc,px+8+x,py+8+y);for(let i=0;i<4;i++)f(oc,px+10+i*4,py+16,2,6);for(let i=0;i<8;i++)f(dk,px+25+i*.4,py+10+i,1,1);
 for(const hx of[44,52,58]){f(dk,hx+px-6,py+10,2,2);f(dk,hx+px-6,py+12,1,6);f(dk,hx+px-8,py+18,1,4);f(dk,hx+px-5,py+18,1,4);f(dk,hx+px-9,py+13,6,1)}for(let i=0;i<10;i++)f(dk,px+30+i,py+12-i*.2,1,1);
 f(P['0'],0,264,W,24);return C1BG.cave=o}
function cliffTop(g){const r=rng(41);const f=(c,x,y,w=1,h=1)=>{g.fillStyle=P[c];g.fillRect(x|0,y|0,w,h)};f('r',0,0,W,58);for(let i=0;i<220;i++)f(r()<.5?'u':'R',r()*W,r()*56,2+r()*6,1);for(let i=0;i<14;i++){let x=r()*W;for(let y=0;y<56;y++){x+=r()-.5;f('u',x,y)}}
 f('o',0,56,W,2);for(let y=0;y<44;y++){const w=18-Math.max(0,y-30)*0;const ww=Math.sqrt(Math.max(0,1-((y-44)/40)**2))*20;f('0',192-ww,14+y,ww*2,1)}for(let x=0;x<W;x+=3)f(r()<.5?'v':'Q',x,57,2,2)}
// voies 20 % plus étroites (19 px), bandes sûres plus larges (11 px)
const LANES=[100,130,160,190,220],LANE_H=19;
function bgFor(id){const ck=C1.ch+id;if(C1BG[ck])return C1BG[ck];if(C1.ch===3)return C1BG[ck]=fond3(id);if(C1.ch===4)return C1BG[ck]=fond4(id);if(C1.ch===5)return C1BG[ck]=fond5(id);if(C1.ch===2&&K(id)==='SEC2')return C1BG[ck]=caveRoom();if(C1.ch===2)return C1BG[ck]=winterize(bgFor1(id));return C1BG[ck]=bgFor1(id)}
function bgFor1(id){if(K(id)==='GG3')return bellyRoom();if(K(id)==='D3')return caveRoom();
 const o=canvasOf(W,H),g=o.getContext('2d');g.drawImage(room('plain'),0,0);
 if(K(id)==='G2')g.drawImage(groundLayer('marais'),0,0);
 if(K(id)==='D2')cliffTop(g);
 if(K(id)==='M2'){const r=rng(51),hh=LANE_H/2|0;for(const y of LANES){g.fillStyle=P.J;g.fillRect(FL.x0-30,y-hh-1,FL.x1-FL.x0+60,LANE_H+2);g.fillStyle=P.j;g.fillRect(FL.x0-30,y-hh,FL.x1-FL.x0+60,LANE_H);for(let i=0;i<50;i++){g.fillStyle=P[r()<.5?'J':'n'];g.fillRect(FL.x0-30+r()*380,y-hh+1+r()*(LANE_H-2),2,1)}}}
 if(K(id)==='D1'){g.globalAlpha=.3;g.fillStyle='#000';g.beginPath();g.ellipse(192,176,60,22,0,0,7);g.fill();g.globalAlpha=1;g.fillStyle=P.o;g.fillRect(184,120,18,60);g.fillStyle=P.N;g.fillRect(185,120,16,59);g.fillStyle=P.n;g.fillRect(188,120,6,59);for(const[x,y,w]of[[176,174,10],[198,174,12]]){g.fillStyle=P.N;g.fillRect(x,y,w,6)}}
 return o}
// hiver : la verdure devient neige et sapins blancs, montagne dans le fond (chapitre 2)
function snowPix(g,w,h){const im=g.getImageData(0,0,w,h),d=im.data;for(let i=0;i<d.length;i+=4){const r=d[i],gg=d[i+1],b=d[i+2];if(gg>r+8&&gg>=b){const l=(r+gg+b)/3,t=Math.min(1,l/150);d[i]=150+t*95|0;d[i+1]=165+t*85|0;d[i+2]=190+t*65|0}}g.putImageData(im,0,0)}
let snowCanC=null;function snowCanopy(){if(snowCanC)return snowCanC;const c=canopy(),o=canvasOf(c.width,c.height),g=o.getContext('2d');g.drawImage(c,0,0);snowPix(g,o.width,o.height);return snowCanC=o}
function winterize(src){const o=canvasOf(W,H),g=o.getContext('2d');g.drawImage(src,0,0);snowPix(g,W,H);const sk=P.S;
const r=rng(91),sr=parseInt(sk.slice(1,3),16),sg=parseInt(sk.slice(3,5),16),sb=parseInt(sk.slice(5,7),16);
 const im2=g.getImageData(0,0,W,50),e=im2.data;for(let x=0;x<W;x++){const pk=Math.abs(x-250)<Math.abs(x-80)*1.2?250:80,top=Math.min(12+Math.abs(x-250)*.28,17+Math.abs(x-80)*.33)+Math.sin(x*.5)*.8;for(let y=Math.max(11,top|0);y<48;y++){const j=(y*W+x)*4,br=(e[j]+e[j+1]+e[j+2])/3,sky=Math.abs(e[j]-sr)<12&&Math.abs(e[j+1]-sg)<12&&Math.abs(e[j+2]-sb)<12;if(sky||br>150&&e[j+2]>=e[j]){const snow=y<top+6+Math.sin(x*.4)*2,lit=x<pk;e[j]=snow?240:lit?132:104;e[j+1]=snow?246:lit?142:112;e[j+2]=snow?255:lit?166:138}}}
 g.putImageData(im2,0,0);g.fillStyle='#fff';for(let i=0;i<60;i++)g.fillRect(r()*W|0,60+r()*200|0,1,1);return o}
let grassC=null;function grassLayer(){if(grassC)return grassC;const o=canvasOf(W,H),g=o.getContext('2d'),r=rng(61);
 g.fillStyle=P.v;g.fillRect(FL.x0-6,FL.y0-4,FL.x1-FL.x0+14,FL.y1-FL.y0+12);// fond plein : aucun pixel du sol (fleurs, cailloux) ne passe entre les herbes, le compagnon caché est vraiment invisible (v12.3)
 for(let y=FL.y0+4;y<FL.y1+8;y+=3)for(let x=FL.x0-6;x<FL.x1+8;x+=2+(r()*3|0)){const h=6+r()*6|0,c=r();g.fillStyle=P[c<.4?'q':c<.8?'v':'Q'];g.fillRect(x,y-h,1,h);if(r()<.3){g.fillStyle=P.V;g.fillRect(x+1,y-h+1,1,2)}}return grassC=o}
let canopyC=null;function canopy(){if(canopyC)return canopyC;const o=canvasOf(160,110),g=o.getContext('2d'),r=rng(71);const blob=(cx,cy,rx,ry)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++){const nx=x/rx,ny=y/ry;if(nx*nx+ny*ny<=1){const d=nx*.5+ny*.8;g.fillStyle=P[d<-.4?'V':d>.45?'1':'v'];g.fillRect(cx+x,cy+y,1,1)}}};
 for(let i=0;i<26;i++)blob(20+r()*120|0,14+r()*70|0,12+r()*10|0,9+r()*6|0);for(let i=0;i<30;i++){g.fillStyle=P[r()<.5?'B':'F'];g.fillRect(14+r()*130|0,10+r()*80|0,2,2)}return canopyC=o}
function heartBig(x,y){X.save();X.translate(x-7,y-12);X.scale(2,2);heartAt(0,0,true);X.restore()}
// ---------- rochers ----------
// 3 rochers en angle (un L) qui ferment le coin en bas à droite
const CORNER=[[280,248],[280,202],[344,200]],PETSPOT={x:330,y:236};
const PONDS=[[90,120,34,14],[300,170,40,16],[160,215,30,11],[250,96,26,10]];
function makeRocks(id){if(C1.ch===4)return rochers4(id);if(C1.ch===5)return rochers5(id);if(K(id)==='M2'||K(id)==='SEC2')return[];const R=CORNER.map(([x,y],i)=>({x,y,r:12,v:i%2})),r=rng(id.charCodeAt(0)*31+id.charCodeAt(1)*7+(id[2]?99:0)+(C1.seed||0));
 let n=K(id)==='D2'?3:1+(r()<.5?1:0)+(K(id)==='BOSS2'?1+(r()<.5?1:0):0),tries=0;while(n>0&&tries++<300){const x=80+r()*200,y=100+r()*120;
  if(Math.hypot(x-192,y-228)<50||Math.hypot(x-192,y-90)<40||Math.abs(y-160)<16&&(x<110||x>274))continue;if(R.some(o=>Math.hypot(o.x-x,o.y-y)<60))continue;
  if(K(id)==='G2'&&PONDS.some(([px,py,rx,ry])=>((x-px)/(rx+16))**2+((y-py)/(ry+16))**2<1))continue;if(K(id)==='D1'&&Math.hypot(x-192,y-160)<70)continue;R.push({x,y,r:12,v:R.length%2});n--}return R}
// ---------- salle ----------
function enterRoom(id,dir){C1.cur=id;C1.entry=dir;let rs=C1.rs[id];
 if(!rs)rs=C1.rs[id]={done:false,rocks:makeRocks(id),corpses:[],tree:0,paint:false,frog:null,arm:null};else for(const c of rs.corpses)c.skel=true;
 if(!rs.pots)rs.pots=creePots(id,rs.rocks);
 buildRoom();C1.entree={rs:structuredClone(rs),pas:structuredClone(C1.pas)};enterStage();if(state!=='intro'){state='play';T=0}say(RM(id).n,2)}
function heroAt(dir){const b={x:192,y:228,face:'up'};if(dir==='P')return{...TROU3[C1.cur],face:'down'};if(dir==='U')return{x:192,y:FL.y1-2,face:'up'};if(dir==='D')return{x:192,y:FL.y0+10,face:'down'};if(dir==='L')return{x:FL.x1-4,y:160,face:'left'};if(dir==='R')return{x:FL.x0+4,y:160,face:'right'};return b}
function buildRoom(){const id=C1.cur,rs=C1.rs[id],a=heroAt(C1.entry);
 S={map:1,room:id,hero:{x:a.x,y:a.y,z:0,vz:0,face:a.face,walk:0,cd:0,stop:0,roll:0,rcd:0,air:false,dbl:false,jvx:0,jvy:0},stones:[],shots:[],en:[],coinsOnFloor:[],parts:[],items:[],deco:[],
  rocks:rs.rocks.map(k=>({...k})),waves:[],wave:0,spawnT:1,killed:0,open:rs.done,lances:[],murs:mursC1,four:false,noJump:false,noShoot:false,mouth:null,anim:0};
 if(petOn())S.pet={x:a.x-18,y:a.y+4,carry:0,mode:'follow',face:1,t:null};
 const W3=(type,list)=>{S.waves=list;S.wtype=type};
 if(SALLE_INIT[K(id)]&&!rs.done)SALLE_INIT[K(id)](rs);
 if(C1.ch===3)passage3();if(C1.ch===4)salle4(id,rs);if(C1.ch===5)salle5(id,rs);
 if(K(id)==='AR'&&!rs.done)salleArene();
 if(K(id)==='M1'&&!rs.done)W3('raptor',[2,3,4]);
 if(K(id)==='G2'&&!rs.done)W3('insecte',[2,4,4]);
 if(K(id)==='D3'&&!rs.done)W3('chauve',[3,5,5]);
 if(K(id)==='G1'&&!rs.done){const e=mk('mammouth',FL.x0+34,FL.y1-22);S.en.push(e)}
 if((K(id)==='G3'||K(id)==='OURS')&&!rs.done){S.en.push(mk('ours',110,110),mk('ours',280,120))}
 if(K(id)==='LOUPS'&&!rs.done)W3('loup',[2,4,4]);
 if(K(id)==='RHINO'&&!rs.done)S.en.push(mk('rhino',192,110));
 if(K(id)==='TRIO'&&!rs.done){S.en.push(mk('ours',100,120),mk('rhino',290,110),mk('mammouth',192,96));say('Ours, rhinocéros et mammouth attaquent ensemble !',2)}
 if(K(id)==='BOSS2'&&!rs.done){S.en.push(mk('mblanc',192,100));say('Le mammouth blanc !',2)}
 if(K(id)==='SEC2'){if(!rs.gold)rs.gold=bought.has('sec2')?[]:Array.from({length:20},()=>({x:FL.x0+24+Math.random()*(FL.x1-FL.x0-48),y:FL.y0+20+Math.random()*(FL.y1-FL.y0-40)}));bought.add('sec2');saveGame();rs.done=true;S.open=true;
  for(const c of rs.gold)S.coinsOnFloor.push({x:c.x,y:c.y,t:0,z:0,vz:0,perm:1,src:c});if(rs.gold.length)say('Une grotte secrète pleine d\'or !',2.5)}
 if(K(id)==='D2'){if(petOn()){rs.done=true;S.open=true;S.deco.push({kind:'tigreDort',x:300,y:236})}else if(!rs.done)S.en.push(mk('tigre',192,100,{ai:'prowl',wx:192,wy:120}))}
 if(K(id)==='M3'&&!rs.done){const e=mk('trex',192,10,{ai:'enter',aiT:2.2});e.emerge=0;S.en.push(e);say('Le T-rex sort par la porte !',2)}
 if(K(id)==='GG3'&&!rs.done)S.en.push(mk('tortue',192,130,{ang:Math.PI/2,hs:'out',hl:0,aiT:3}));
 if(K(id)==='D1'||K(id)==='M2'){rs.done=true;S.open=true}
 if(K(id)==='M2'){S.four=true;S.noJump=true;S.noShoot=true;S.lane=LANES.map((y,i)=>{const dir=i%2?-1:1,mam=i%2===0,n=mam?2:3,sp=(mam?BP('mammouth','vitesse',.75):1.2)*GGS*(.85+i*.08),an=[],gap=mam?44:32;
   // 1 fois sur 3 : deux animaux à la queue leu leu ; 1 fois sur 3 : un animal 20 % plus lent ; 1 rhinocéros sur 5 est rouge, plus rapide, et pousse ceux de devant
   for(let k=0;k<n;k++){const x=FL.x0+k*(W/n)+(i*37)%60,rr=Math.random(),red=!mam&&Math.random()<.2,a={x,k:red?1.3:rr<1/3?.8:1,red};an.push(a);if(rr>2/3&&!red)an.push({x:x-dir*gap,k:a.k})}
   return{y,dir,mam,sp,gap,an}});
  if(!rs.frog){const r=rng(81);rs.frog=Array.from({length:15},()=>({x:FL.x0+20+r()*(FL.x1-FL.x0-40),y:LANES[r()*5|0]+r()*8-4}))}
  for(const c of rs.frog)S.coinsOnFloor.push({x:c.x,y:c.y,t:0,z:0,vz:0,perm:1,src:c})}
 if(K(id)==='G3'&&!petOn()&&C1.ch===1&&!rs.petGone)S.items.push({kind:'pet',x:PETSPOT.x,y:PETSPOT.y});
 for(const e of S.en)if(e.ai!=='enter'&&!e.emerge)e.calm=APP(e);// règle absolue : 1 s immobile et inoffensif à l'entrée
 S.pots=rs.pots;S.fcasse=rs.fcasse=rs.fcasse||new Set();if(rs.arm)poseArmure();
 if(rs.done)S.open=true}
// ---------- dégâts ----------
function c1Targets(){const L=[];for(const e of S.en){if(e.emerge>0||e.ai==='enter'||e.sous||e.parti)continue;/* sous : sous l'eau ; parti : il s'enfuit */if(e.type==='tortue'){if(e.hs!=='in'){const p=tortHead(e);L.push({x:p.x,y:p.y+6,r:7,cy:6,ref:e})}continue}L.push(e)}if(C1.ch===4)L.push(...cibles4());if(C1.ch===5)L.push(...cibles5());L.push(...potsCibles());return L}
function c1Hit(t,d,fx,fy,bounce){if(t.frappe){t.frappe();return}/* objet à casser */const e=t.ref||t;if(e.hp<=0||pare(e,fx,fy))return;if(e.encaisse){d=e.encaisse(e,d);if(!d)return}e.hp-=d;e.flash=.15;stun(e,e.id);if(!e.big){e.x+=fx*4;e.y+=fy*4}beep(e.hp>0?300:160,.08,'square',.05,60);puff(t.x,t.y-(t.cy||6),e.type==='chauve'?'b':'y',e.hp>0?4:12);
 if(bounce){S.coinsOnFloor.push({x:e.x+8,y:e.y,t:0,vz:80,z:0});say('Touché par rebond : pièce bonus !',1.5)}
 if(e.hp<=0)c1Die(e)}
function c1Die(e){if(!AR.on)kill(e.id);e.gone=1;S.en.splice(S.en.indexOf(e),1);S.killed++;
 // ennemi armé : ses pièces sont réglées pour lui, en argent et en or quand il est avancé ; pas de corps au sol
 if(e.type==='arme'){lacher(e.x,e.y,BP(e.id,'pieces',1));if(e.big){shake=.3;puff(e.x,e.y-(e.alt||0)-10,'f',20)}return}
 const n=BP(e.id,'pieces',e.big?3:1)*(C1.ch+1);if(C1.ch>=3)lacher(e.x,e.y,n);/* dès le chapitre 3 : peu de pièces au sol, qui en valent plusieurs */else for(let i=0;i<n;i++)S.coinsOnFloor.push({x:e.x+(Math.random()*16-8)*(n>1),y:e.y+(Math.random()*10-5)*(n>1),t:0,vz:60+Math.random()*40,z:0});
 const rs=C1.rs[C1.cur];if(e.big&&!e.encaisse&&C1.cur!=='GG3')rs.corpses.push({type:e.type,x:e.x,y:e.y,face:e.face});
 if(MORT[e.type])MORT[e.type](e);
 if(e.type==='mblanc'){S.hole={x:e.x,y:e.y};shake=.5;beep(70,1,'sawtooth',.06,30)}
 if(e.type==='trex'){S.mouth={x:e.x+e.face*22,y:e.y-2,t:10};shake=.5;beep(70,1,'sawtooth',.06,30)}
 if(e.type==='tortue'){if(!bought.has('coeurS'))S.items.push({kind:'coeur',x:e.x,y:e.y});else for(let i=0;i<4;i++)S.coinsOnFloor.push({x:e.x+i*6-9,y:e.y,t:0,vz:90,z:0})}}
function roomCleared(){const rs=C1.rs[C1.cur];if(rs.done)return;rs.done=true;S.open=true;
 if(AR.on){S.gagne=1.5;beep(600,.1,'square',.05);setTimeout(()=>beep(900,.15,'square',.05),100);say('Gagné !',3);return}
 if(petOn()&&petForme()==='p_nano'&&hearts<maxHearts())hearts++;
 beep(600,.1,'square',.05);setTimeout(()=>beep(900,.15,'square',.05),100);
 const bv=BOSS_VAINCU[K(C1.cur)];say(bv?bv+' L\'escalier du haut mène à la fin du chapitre.':'Salle vidée ! Les passages sont ouverts.',3)}
// ---------- tortue : tête qui sort ----------
function tortHead(e){const L=e.r+2+(e.hl||0);return{x:e.x+Math.cos(e.ang)*L,y:e.y-4+Math.sin(e.ang)*L*.8}}
// ---------- mise à jour ----------
function garderRochers(){C1.rs[C1.cur].rocks=S.rocks.filter(k=>!k.grave&&!k.fixe).map(({x,y,r,v})=>({x,y,r,v}))}
function c1Leave(dir){const rs=C1.rs[C1.cur];garderRochers();if(S.pet&&S.pet.carry)gainCoin(S.pet.val)
 if(K(C1.cur)==='SEC2')rs.gold=S.coinsOnFloor.filter(c=>c.src&&!c.got).map(c=>({x:c.x,y:c.y}));
 if(K(C1.cur)==='M2')rs.frog=S.coinsOnFloor.filter(c=>c.src&&!c.got).map(c=>({x:c.x,y:c.y}));
 const to=RM(C1.cur).ex[dir];beep(500,.3,'triangle',.05,900);if(to==='END'){chapterDone();return}enterRoom(to,dir)}
function spawnEdge(type){if(C1.ch===4&&naitre4(type))return;let x,y,tx,ty,n=0;do{const s=Math.random()*3|0;if(s===0){x=14;y=90+Math.random()*150;tx=44;ty=y}else if(s===1){x=370;y=90+Math.random()*150;tx=340;ty=y}else{x=50+Math.random()*284;y=50;tx=x;ty=82}}while(!farFrom(tx,ty)&&++n<15);
 const e=mk(typeof type==='function'?type():type,x,y,{tx,ty,emerge:.8,n:S.killed+S.en.length});if(e.A&&e.A.o.mv==='bord'){e.x=e.tx=S.hero.x>192?80:304;e.y=40;e.ty=FL.y0+12}S.en.push(e);puff(x,y,type==='chauve'?'b':'v',8)}
// garde o dans la salle : les murs, sauf devant un passage ouvert, et le bord de l'eau (chapitre 4)
function mursC1(o){const rs=C1.rs[C1.cur],ex=RM(C1.cur).ex,ou=S.open,cx=Math.abs(o.x-192)<16,cy=Math.abs(o.y-160)<14;
 o.x=clamp(o.x,ou&&ex.L&&cy?4:FL.x0,ou&&ex.R&&cy?W-4:FL.x1);o.y=clamp(o.y,ou&&ex.U&&cx&&(ex.U!=='END'||rs.done)?24:FL.y0,ou&&ex.D&&cx?H-4:FL.y1);
 if(o.y<FL.y0||o.y>FL.y1)o.x=clamp(o.x,178,206);if(o.x<FL.x0||o.x>FL.x1)o.y=clamp(o.y,148,172);
 if(S.mer)o.x=Math.min(o.x,S.mer-6);if(C1.ch===4&&C1.cur==='M3')o.y=Math.min(o.y,NIL_Y-4)}
C1.update=function(dt){for(const p of S.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.9;p.vy*=.9;p.t-=dt}S.parts=S.parts.filter(p=>p.t>0);if(state!=='play')return;
 const h=S.hero,id=C1.cur,rs=C1.rs[id],ex=RM(id).ex;
 if(S.gagne>0){S.gagne-=dt;if(S.gagne<=0){state='arene';T=0;return}}
 if(S.anim>0){S.anim-=dt;if(S.anim<=0&&S.onAnim){S.onAnim();S.onAnim=null}return}
 h.cd-=dt;h.stop-=dt;h.rcd-=dt;let vx=0,vy=0;
 if(h.air){vx=h.jvx;vy=h.jvy}else if(h.roll>0){h.roll-=dt;vx=h.rvx;vy=h.rvy}else if(h.stop<=0){const m=moveVec();if(m){h.face=dir4(m[0],m[1]);vx=m[0]*spd();vy=m[1]*spd()}}
 if(vx||vy)h.walk+=dt;const x0=h.x,y0=h.y;h.x+=vx*dt;h.y+=vy*dt;
 if(h.air){h.z+=h.vz*dt;h.vz-=512*dt;if(h.z<=0){h.z=0;h.air=false;h.vz=0}}
 // murs, passages et rochers
 if(h.z<6){resoud(h);contourne(h,vx,vy,x0,y0,dt)}else mursC1(h);potsStep();
 if(h.y<34){c1Leave('U');return}if(h.y>FL.y1+16){c1Leave('D');return}if(h.x<14){c1Leave('L');return}if(h.x>W-14){c1Leave('R');return}
 // rochers qui roulent (poussés par le T-rex)
 for(const k of S.rocks)if(k.rt>0){k.rt-=dt;const f=Math.max(0,k.rt/.55);k.x+=k.vx*f*dt;k.y+=k.vy*f*dt;{const nx=clamp(k.x,FL.x0+12,FL.x1-12),ny=clamp(k.y,FL.y0+12,FL.y1-10);if(nx!==k.x||ny!==k.y){k.rt=0;beep(80,.15,'square',.04)}k.x=nx;k.y=ny}
  if(k.crush&&k.rt>0&&!k.hurt&&h.z<6&&Math.hypot(h.x-k.x,h.y-k.y)<k.r+6){k.hurt=1;hurtHero(BP('mammouth_blanc','rocher',2))}
  for(const q of S.rocks)if(q!==k){const ox=k.x-q.x,oy=k.y-q.y,od=Math.hypot(ox,oy)||1;if(od<k.r+q.r){k.x=q.x+ox/od*(k.r+q.r);k.y=q.y+oy/od*(k.r+q.r);k.rt=0}}}
 // squelette : la première fois qu'on passe dessus, Gron Gron ramasse un os
 for(const c of rs.corpses)if(c.skel&&!c.bone&&!bought.has('os')&&Math.hypot(c.x-h.x,c.y-6-h.y)<16&&h.z<6){c.bone=1;const first=!bought.has('os');bought.add('os');saveGame();S.boneAnim={x:h.x,y:h.y-20,t:1.4};beep(500,.1,'square',.05);setTimeout(()=>beep(800,.2,'square',.05),110);
  say(first?'Un os ! Dans l\'arbre des armes, il permet de fabriquer le propulseur.':'Encore un os.',3)}
 if(S.boneAnim){S.boneAnim.t-=dt;if(S.boneAnim.t<=0)S.boneAnim=null}
 // tir
 const tg=c1Targets;chFire(h,tg,(e,d,fx,fy)=>c1Hit(e,d,fx,fy));spearStep(dt,h,tg,(e,d,fx,fy)=>c1Hit(e,d,fx,fy));
 for(const s of S.stones){s.x+=s.vx*dt;s.y+=s.vy*dt;s.dist+=Math.hypot(s.vx,s.vy)*dt;
  if(s.x<FL.x0-6||s.x>FL.x1+6){s.vx=-s.vx;s.x=clamp(s.x,FL.x0-6,FL.x1+6);s.b++;beep(900,.03,'square',.02)}
  if(s.y<FL.y0-8||s.y>FL.y1+6){s.vy=-s.vy;s.y=clamp(s.y,FL.y0-8,FL.y1+6);s.b++;beep(900,.03,'square',.02)}
  const bounce=(k,r)=>{const dx=s.x-k.x,dy=s.y-k.y,d=Math.hypot(dx,dy)||1;if(d<r+2){const nx=dx/d,ny=dy/d,dp=s.vx*nx+s.vy*ny;if(dp<0){s.vx-=2*dp*nx;s.vy-=2*dp*ny;s.b++;beep(900,.03,'square',.02)}s.x=k.x+nx*(r+2);s.y=k.y+ny*(r+2)}};
  for(const k of S.rocks)bounce(k,k.r);
  if(s.dist>stoneRange(s.k)){s.dead=1;puff(s.x,s.y,'r',3);continue}
  for(const e of tg())if(Math.hypot(e.x-s.x,e.y-(e.cy||6)-s.y)<e.r+3){s.dead=1;coupJet=s.k;c1Hit(e,stoneDmg(s.k),s.vx/stoneSpd(s.k),s.vy/stoneSpd(s.k),s.b>0);coupJet=null;break}
  if(!s.dead)for(const e of S.en)if(e.type==='tortue')bounce({x:e.x,y:e.y-4},e.r-2)}
 S.stones=S.stones.filter(s=>!s.dead);
 // vagues
 if(S.wave<S.waves.length){const last=S.wave===2&&(S.wtype==='insecte'||S.wtype==='loup')?S.en.length<=1:S.en.length===0;if(last){S.spawnT-=dt;if(S.spawnT<=0){const n=S.waves[S.wave++];say('Vague '+S.wave+' / '+S.waves.length,1.5);for(let i=0;i<n;i++)spawnEdge(S.wtype);S.spawnT=1}}}
 // ennemis
 for(const e of S.en){e.flash-=dt;if(e.emerge>0){e.emerge-=dt;e.x+=(e.tx-e.x)*Math.min(1,dt*3);e.y+=(e.ty-e.y)*Math.min(1,dt*3);if(e.emerge<=0){e.emerge=0;e.calm=APP(e)}continue}if(e.calm>0){e.calm-=dt;continue}
  const x0=e.x,y0=e.y,dx=h.x-e.x,dy=h.y-e.y,d=Math.hypot(dx,dy)||1;e.aiT-=dt;AI[e.type](e,h,dt,dx,dy,d);slowFix(e,x0,y0,dt);if(AVOID[e.type])avoidRocks(e,h.x,h.y,dt);
  if((e.type!=='trex'||e.ai!=='enter')&&!e.parti){e.x=clamp(e.x,FL.x0+(e.big?8:0),FL.x1-(e.big?8:0));e.y=clamp(e.y,FL.y0+(e.big?6:0),FL.y1)}
  if(!e.big&&e.type!=='chauve'&&!e.vole)pushOut(e,e.r);
  for(const q of S.en)if(q!==e&&q.type===e.type&&!e.big){const ox=e.x-q.x,oy=e.y-q.y,od=Math.hypot(ox,oy)||1;if(od<e.r*2+2){e.x+=ox/od*20*dt;e.y+=oy/od*20*dt}}
  // contact avec Gron Gron
  if(h.z<6&&d<e.r+7&&!e.alt){if(e.big||e.type==='tigre'){const k=(e.r+7)/d;h.x=e.x+dx*k;h.y=e.y+dy*k;resoud(h)}const cd=e.cdmg!==undefined?e.cdmg:e.dmg;if(cd>0)hurtHero(cd)}}
 // rochers lancés par le mammouth
 for(const p of S.shots){p.k+=dt/p.dur;const x=lerp(p.x0,p.x1,p.k),y=lerp(p.y0,p.y1,p.k);p.x=x;p.y=y;p.z=Math.sin(Math.min(1,p.k)*Math.PI)*50+(1-p.k)*24;
  if(p.k>=.85&&!p.hit&&Math.hypot(h.x-x,h.y-y)<14&&h.z<10){p.hit=1;hurtHero(BP('mammouth','rocher',2))}
  if(p.k>=1){p.dead=1;shake=.15;beep(90,.2,'square',.05,40);puff(x,y,'r',8);const k={x:clamp(x,FL.x0+12,FL.x1-12),y:clamp(y,FL.y0+12,FL.y1-10),r:12,v:0};for(const q of S.rocks){const ox=k.x-q.x,oy=k.y-q.y,od=Math.hypot(ox,oy)||1;if(od<26){k.x=q.x+ox/od*26;k.y=q.y+oy/od*26}}S.rocks.push(k)}}
 S.shots=S.shots.filter(p=>!p.dead);
 ennemisStep(dt,h);if(state!=='play')return;
 // salle vidée ?
 if(!rs.done&&S.wave>=S.waves.length&&S.en.length===0&&S.shots.length===0&&(S.waves.length||S.killed>0))roomCleared();
 // pièces
 aimantPieces(h,dt);for(const c of S.coinsOnFloor){if(!c.perm)c.t+=dt;if(c.vz||c.z>0){c.z+=c.vz*dt;c.vz-=300*dt;if(c.z<0){c.z=0;c.vz=c.vz<-30?-c.vz*.4:0}}
  if(Math.hypot(c.x-h.x,c.y-h.y)<coinR()&&h.z<10){c.got=1;gainCoin(c.val);beep(988,.06,'square',.04);setTimeout(()=>beep(1318,.1,'square',.04),60)}}
 S.coinsOnFloor=S.coinsOnFloor.filter(c=>!c.got&&c.t<10);
 ROOM_UP[K(id)]&&ROOM_UP[K(id)](h,dt,rs);
 if(S.hero!==h)return;if(h.z<6)resoud(h);
 petStep(dt,h);lionStep(dt,h);
 // objets
 for(const it of S.items){if(Math.hypot(it.x-h.x,it.y-h.y)>12)continue;it.got=1;
  if(it.kind==='coeur'){bought.add('coeurS');hearts=Math.min(maxHearts(),hearts+1);saveGame();beep(600,.1,'square',.05);setTimeout(()=>beep(1200,.3,'square',.05),120);say('Un cœur de plus ! Gron Gron a maintenant '+maxHearts()+' cœur'+(maxHearts()>1?'s':'')+'.',3)}
  if(PRISE[it.kind])PRISE[it.kind](it,rs);
  if(it.kind==='armure'){const[n,c]=armureDuChapitre();armure=c;rs.arm=null;beep(500,.1,'square',.05);setTimeout(()=>beep(900,.25,'square',.05),110);say(n+' ! '+c+' cœur'+(c>1?'s bleus':' bleu')+' en plus, jusqu\'au prochain coup dur.',3)}
  if(it.kind==='pet'){rs.petGone=true;S.anim=2;S.petAnim={x:it.x,y:it.y};beep(700,.2,'triangle',.05,1200);seen('bebe_tigre');say('Un bébé tigre à dents de sabre ! Il veut suivre Gron Gron.',3);
   S.onAnim=()=>{bought.add('compagnon');stats.comp=true;saveGame();S.pet={x:it.x,y:it.y,carry:0,mode:'follow',face:-1,t:null};S.petAnim=null;say('Le compagnon te suit : il rapporte les pièces !',3)}}}
 S.items=S.items.filter(i=>!i.got);
 // trou du mammouth blanc : passage secret tant qu'on reste dans la salle
 if(S.hole&&Math.hypot(h.x-S.hole.x,h.y-S.hole.y)<14&&h.z<6){stats.secret=true;beep(200,.6,'sine',.05,60);S.hole=null;enterRoom('GG3','S');return}
 // bouche du T-rex : passage secret pendant 10 s
 if(S.mouth&&S.mouth.t>0){S.mouth.t-=dt;if(Math.hypot(h.x-S.mouth.x,h.y-S.mouth.y)<12&&h.z<6){stats.secret=true;beep(200,.6,'sine',.05,60);C1.cur='M3';const to='GG3';enterRoom(to,'S');return}}
};
// ---------- comportement de chaque ennemi ----------
const AVOID={raptor:1,insecte:1,loup:1,tigre:1,ours:1,tortue:1};
function avoidRocks(e,tx,ty,dt){for(const k of S.rocks){const ox=e.x-k.x,oy=e.y-k.y,od=Math.hypot(ox,oy)||1,R=k.r+e.r+1;if(od<R){const nx=ox/od,ny=oy/od;e.x=k.x+nx*R;e.y=k.y+ny*R;
  let tx2=-ny,ty2=nx;if((tx-e.x)*tx2+(ty-e.y)*ty2<0){tx2=-tx2;ty2=-ty2}e.x+=tx2*e.sp*dt;e.y+=ty2*e.sp*dt}}}
const los=(a,b,m=0)=>{for(const k of S.rocks){const vx=b.x-a.x,vy=b.y-a.y,L=vx*vx+vy*vy||1,t=clamp(((k.x-a.x)*vx+(k.y-a.y)*vy)/L,0,1),px=a.x+vx*t,py=a.y+vy*t;if(Math.hypot(k.x-px,k.y-py)<k.r+m)return false}return true};
const AI={
 raptor(e,h,dt,dx,dy,d){e.face=dx<0?-1:1;e.x+=dx/d*e.sp*dt;e.y+=dy/d*e.sp*dt},
 insecte(e,h,dt,dx,dy,d){e.face=dx<0?-1:1;if(e.back>0){e.back-=dt;e.x-=dx/d*e.sp*dt;e.y-=dy/d*e.sp*dt;return}
  const near=S.en.filter(q=>q.type===e.type&&!q.emerge&&Math.hypot(q.x-h.x,q.y-h.y)<48);if(near.length>2){const lastIn=near.reduce((a,b)=>b.n>a.n?b:a);if(lastIn===e){e.back=1}}
  e.x+=dx/d*e.sp*dt;e.y+=dy/d*e.sp*dt},
 chauve(e,h,dt,dx,dy,d){e.face=dx<0?-1:1;const w=Math.sin(T*6+e.ph)*.9;e.x+=(dx/d+(-dy/d)*w)*e.sp*dt;e.y+=(dy/d+(dx/d)*w)*e.sp*dt},
 mammouth(e,h,dt,dx,dy,d){e.cdmg=BP('mammouth','pietine',3);
  if(e.ai==='walk'||e.ai==='seek'){let best=null,bd=1e9;for(const k of S.rocks){const q=Math.hypot(k.x-e.x,k.y-e.y);if(q<bd){bd=q;best=k}}
   if(best){e.ai='seek';const ux=best.x-e.x,uy=best.y-e.y;e.face=ux<0?-1:1;if(bd<e.r+best.r+4){S.rocks.splice(S.rocks.indexOf(best),1);e.carry=1;e.ai='wind';e.aiT=BP('mammouth','visee',1.5);beep(150,.4,'sawtooth',.04,300)}else{e.x+=ux/bd*e.sp*dt;e.y+=uy/bd*e.sp*dt}}
   else{e.ai='charge';e.aiT=2}}
  else if(e.ai==='wind'){e.face=dx<0?-1:1;e.ang=Math.atan2(dy,dx);if(e.aiT<=0){const dist=Math.min(d,170);S.shots.push({x0:e.x,y0:e.y-30,x1:e.x+dx/d*dist,y1:e.y+dy/d*dist,k:0,dur:dist/150,x:e.x,y:e.y,z:30});e.carry=0;e.ai='rest';e.aiT=1;beep(250,.3,'sawtooth',.05,80)}}
  else if(e.ai==='rest'){if(e.aiT<=0)e.ai='seek'}
  else if(e.ai==='charge'){e.face=dx<0?-1:1;e.x+=dx/d*e.sp*1.3*dt;e.y+=dy/d*e.sp*1.3*dt;if(e.aiT<=0)e.ai='seek'}},
 tigre(e,h,dt,dx,dy,d){e.face=(e.ai==='dash'?e.tx-e.x:e.ai==='away'?-dx:dx)<0?-1:1;
  if(e.ai==='prowl'){const ux=e.wx-e.x,uy=e.wy-e.y,ud=Math.hypot(ux,uy)||1;if(ud<6){e.wx=80+Math.random()*220;e.wy=90+Math.random()*130}else{e.x+=ux/ud*e.sp*.5*dt;e.y+=uy/ud*e.sp*.5*dt;e.face=ux<0?-1:1}
   if(e.aiT<=0){e.aiT=.3;if(d<230){if(los(e,h)){e.ai='crouch';e.aiT=.5;e.tx=h.x;e.ty=h.y;beep(400,.3,'sine',.04,900)}else if(d<120){e.ai='away';e.aiT=1.5}}}}
  else if(e.ai==='away'){e.x-=dx/d*e.sp*.6*dt;e.y-=dy/d*e.sp*.6*dt;if(e.aiT<=0){e.ai='prowl';e.aiT=.3}}
  else if(e.ai==='crouch'){if(e.aiT<=0){e.ai='dash';e.aiT=1.4;beep(200,.3,'sawtooth',.05,60)}}
  else if(e.ai==='dash'){const ux=e.tx-e.x,uy=e.ty-e.y,ud=Math.hypot(ux,uy)||1;if(ud<6||e.aiT<=0){e.ai='prowl';e.aiT=.8}else{e.x+=ux/ud*e.sp*1.8*dt;e.y+=uy/ud*e.sp*1.8*dt}pushOut(e,e.r)}
  if(e.ai!=='dash')pushOut(e,e.r)},
 ours(e,h,dt,dx,dy,d){e.face=dx<0?-1:1;e.cdmg=0;
  if(e.ai==='walk'){e.x+=dx/d*e.sp*.55*dt;e.y+=dy/d*e.sp*.55*dt;if(d<36+e.r){e.ai='stand';e.aiT=.5;beep(120,.5,'sawtooth',.05,60)}}
  else if(e.ai==='stand'){if(e.aiT<=0){e.ai='swipe';e.aiT=2}}
  else if(e.ai==='swipe'){e.x+=dx/d*35*dt;e.y+=dy/d*35*dt;if(d<e.r+16&&h.z<6)hurtHero(e.dmg);if(e.aiT<=0){e.ai='cool';e.aiT=1}}
  else if(e.ai==='cool'){e.x-=dx/d*25*dt;e.y-=dy/d*25*dt;if(e.aiT<=0)e.ai='walk'}pushOut(e,e.r)},
 trex(e,h,dt,dx,dy,d){e.cdmg=e.ai==='charge'?BP('trex','pietine',3):0;
  if(e.ai==='enter'){e.y+=50*dt;if(e.y>110||e.aiT<=0){e.ai='toEdge';e.edge=null}return}
  if(e.ai==='toEdge'){if(!e.edge){const c=[[FL.x0+26,e.y],[FL.x1-26,e.y],[e.x,FL.y0+16],[e.x,FL.y1-12]];e.edge=c.reduce((a,b)=>Math.hypot(b[0]-e.x,b[1]-e.y)<Math.hypot(a[0]-e.x,a[1]-e.y)?b:a)}
   const ux=e.edge[0]-e.x,uy=e.edge[1]-e.y,ud=Math.hypot(ux,uy)||1;if(Math.abs(ux)>2)e.face=ux<0?-1:1;if(ud<4){e.ai='aim';e.aiT=BP('trex','visee',2);beep(300,2,'sine',.03,600)}else{e.x+=ux/ud*Math.min(ud/dt,e.sp)*dt;e.y+=uy/ud*Math.min(ud/dt,e.sp)*dt;avoidRocks(e,e.edge[0],e.edge[1],dt);if((e.edgeT=(e.edgeT||0)+dt)>4){e.edgeT=0;e.ai='aim';e.aiT=BP('trex','visee',2)}}}
  else if(e.ai==='aim'){e.edgeT=0;e.ang=Math.atan2(dy,dx);e.face=dx<0?-1:1;if(e.aiT<=0){e.ai='charge';e.vx=Math.cos(e.ang)*e.sp*3;e.vy=Math.sin(e.ang)*e.sp*3;beep(90,.6,'sawtooth',.06,40)}}
  else if(e.ai==='charge'){e.x+=e.vx*dt;e.y+=e.vy*dt;shake=Math.max(shake,.05);
   for(const k of S.rocks)if(Math.hypot(k.x-e.x,k.y-e.y)<e.r+k.r){shake=.4;beep(60,.5,'square',.06,30);const v=Math.hypot(e.vx,e.vy)||1,ux=e.vx/v,uy=e.vy/v,side=(k.x-e.x)*uy-(k.y-e.y)*ux>0?-1:1,px=-uy*side,py=ux*side;
    e.ai='recoil';e.aiT=.35;e.rvx=px*110;e.rvy=py*110;k.vx=-px*130;k.vy=-py*130;k.rt=.55;return}
   if(e.x<=FL.x0+8||e.x>=FL.x1-8||e.y<=FL.y0+6||e.y>=FL.y1){e.ai='bite';e.bn=0;e.aiT=.45;shake=.2}}
  else if(e.ai==='recoil'){e.x+=e.rvx*dt;e.y+=e.rvy*dt;if(e.aiT<=0){e.ai='stun';e.aiT=2}}
  else if(e.ai==='stun'){if(e.aiT<=0){e.ai='toEdge';e.edge=null}}
  else if(e.ai==='bite'){if(e.aiT<=0){const a=e.ang+[0,-Math.PI/4,Math.PI/4][e.bn],px=e.x+Math.cos(a)*(e.r+14),py=e.y-8+Math.sin(a)*(e.r+14);e.bite={x:px,y:py,t:.2};beep(160,.15,'square',.06,80);
    if(Math.hypot(h.x-px,h.y-8-py)<18&&h.z<8)hurtHero(BP('trex','morsure',5));e.bn++;e.aiT=.45;if(e.bn>=3){e.ai='toEdge';e.edge=null}}}
  if(e.bite){e.bite.t-=dt;if(e.bite.t<=0)e.bite=null}},
 loup(...a){AI.insecte(...a)},
 // rhinocéros : vise, fonce tout droit (3 dégâts), assommé 2 s s'il heurte un rocher
 rhino(e,h,dt,dx,dy,d){e.cdmg=e.ai==='charge'?e.dmg:0;
  if(e.ai==='walk'){e.ai='aim';e.aiT=BP('rhinoceros','visee',.8)}
  if(e.ai==='aim'){e.face=dx<0?-1:1;e.ang=Math.atan2(dy,dx);if(e.aiT<=0){e.ai='charge';e.vx=Math.cos(e.ang)*e.sp*2.2;e.vy=Math.sin(e.ang)*e.sp*2.2;beep(110,.4,'sawtooth',.05,50)}}
  else if(e.ai==='charge'){e.x+=e.vx*dt;e.y+=e.vy*dt;e.face=e.vx<0?-1:1;
   for(const k of S.rocks)if(Math.hypot(k.x-e.x,k.y-e.y)<e.r+k.r){const o=Math.hypot(e.x-k.x,e.y-k.y)||1;e.x=k.x+(e.x-k.x)/o*(e.r+k.r+1);e.y=k.y+(e.y-k.y)/o*(e.r+k.r+1);e.ai='stun';e.aiT=BP('rhinoceros','etourdi',2);e.dazed=e.aiT;shake=.3;beep(60,.4,'square',.06,30);return}
   if(e.x<=FL.x0+9||e.x>=FL.x1-9||e.y<=FL.y0+7||e.y>=FL.y1-1){e.ai='rest';e.aiT=.6;shake=.15}}
  else if(e.ai==='stun'||e.ai==='rest'){if(e.aiT<=0){e.ai='aim';e.aiT=BP('rhinoceros','visee',.8)}}},
 // mammouth blanc (boss du chapitre 2) : vise, charge jusqu'au mur, sonné 1,5 s ; les rochers percutés roulent 30-40 px selon le choc
 mblanc(e,h,dt,dx,dy,d){e.cdmg=e.ai==='charge'?e.dmg:0;
  if(e.ai==='walk'){e.ai='aim';e.aiT=BP('mammouth_blanc','visee',1.2)}
  if(e.ai==='aim'){e.face=dx<0?-1:1;e.ang=Math.atan2(dy,dx);if(e.aiT<=0){e.ai='charge';e.vx=Math.cos(e.ang)*e.sp*3.5;e.vy=Math.sin(e.ang)*e.sp*3.5;beep(80,.6,'sawtooth',.06,40)}}
  else if(e.ai==='charge'){e.x+=e.vx*dt;e.y+=e.vy*dt;e.face=e.vx<0?-1:1;shake=Math.max(shake,.05);
   for(const k of S.rocks){if(k.cool>0){k.cool-=dt;continue}const ox=k.x-e.x,oy=k.y-e.y,od=Math.hypot(ox,oy)||1;if(od<e.r+k.r){const v=BP('mammouth_blanc','roule',35)/.275;k.vx=ox/od*v;k.vy=oy/od*v;k.rt=.55;k.crush=1;k.hurt=0;k.cool=.4;shake=.3;beep(60,.4,'square',.06,30)}}
   if(e.x<=FL.x0+9||e.x>=FL.x1-9||e.y<=FL.y0+7||e.y>=FL.y1-1){e.ai='stun';e.aiT=BP('mammouth_blanc','etourdi',1.5);e.dazed=e.aiT;shake=.4;beep(50,.5,'square',.06,25)}}
  else if(e.ai==='stun'){if(e.aiT<=0){e.ai='aim';e.aiT=BP('mammouth_blanc','visee',1.2)}}},
 tortue(e,h,dt,dx,dy,d){e.cdmg=0;const want=Math.atan2(dy,dx);let da=want-e.ang;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;e.ang+=clamp(da,-1.2*dt,1.2*dt);
  if(e.hs==='out'){e.hl=Math.max(0,(e.hl||0)-80*dt);if(d>e.r+20){e.x+=dx/d*e.sp*dt;e.y+=dy/d*e.sp*dt}
   if(e.aiT<=0){e.aiT=.4;if(d<e.r+58&&Math.abs(da)<Math.PI/2){e.hs='in';e.aiT=.5;beep(200,.2,'sine',.04,120)}}}
  else if(e.hs==='in'){if(e.aiT<=0){e.hs='strike';e.aiT=.6;e.hl=0;beep(500,.15,'square',.05,200)}}
  else if(e.hs==='strike'){const k=1-e.aiT/.6;e.hl=k<.4?k/.4*48:48*(1-(k-.4)/.6);const p=tortHead(e);if(k<.6&&Math.hypot(h.x-p.x,h.y-8-p.y)<12&&h.z<8)hurtHero(e.dmg);if(e.aiT<=0){e.hs='out';e.aiT=3;e.hl=0}}
  const ox=h.x-e.x,oy=h.y-(e.y-2),od=Math.hypot(ox,oy)||1;if(od<e.r+5){h.x=e.x+ox/od*(e.r+5);h.y=e.y-2+oy/od*(e.r+5)}}};
// ---------- particularités des salles ----------
const ROOM_UP={
 D1(h,dt,rs){const under=Math.hypot(h.x-192,h.y-160)<34;if(under&&!S.underTree&&rs.tree<4){rs.tree++;for(let i=0;i<3;i++)S.coinsOnFloor.push({x:h.x+(i-1)*12,y:h.y+4,t:0,z:60+i*10,vz:0});beep(700,.1,'triangle',.04,1100);say(rs.tree<4?'Des pièces tombent de l\'arbre ! ('+rs.tree+'/4)':'L\'arbre n\'a plus de pièces.',1.5)}S.underTree=under;
  S.durs=[{x:193,y:178,r:7}]},
 M2(h,dt){for(const L of S.lane){for(const a of L.an){a.x+=L.dir*L.sp*a.k*dt;if(a.x>-40&&a.x<W+40)for(const b of L.an)if(b!==a&&b.x>-40&&b.x<W+40){const ahead=(b.x-a.x)*L.dir;if(ahead>0&&ahead<L.gap)b.x=a.x+L.dir*L.gap}}}
  for(const L of S.lane)for(const a of L.an){if(L.dir>0&&a.x>W+40)a.x=-40;if(L.dir<0&&a.x<-40)a.x=W+40;const r=L.mam?20:14;
   if(L.mam)for(const c of S.coinsOnFloor)if(Math.abs(c.x-a.x)<r+4&&Math.abs(c.y-L.y)<10){c.x=a.x+L.dir*(r+5);if(c.x<FL.x0-10||c.x>FL.x1+10)c.got=1}
   if(Math.abs(h.x-a.x)<r+5&&Math.abs(h.y-L.y)<LANE_H/2+1){hurtHero(L.mam?BP('mammouth','pietine',3):2);if(state==='play'){h.y=FL.y1-2;h.x=192;say('Retour au départ !',1.2)}}}},
 D3(h,dt,rs){if(!rs.paint&&h.y<FL.y0+14&&Math.abs(h.x-118)<34){rs.paint=true;for(let i=0;i<5;i++)S.coinsOnFloor.push({x:100+i*9,y:FL.y0+10,t:0,z:0,vz:110+i*10});beep(900,.3,'triangle',.05,1400);say('Une peinture rupestre ! 5 pièces.',2.5)}}};
// ---------- compagnon ----------
function petStep(dt,h){const p=S.pet;if(!p||p.cible||p.ko>0)return;const sp=spd()*BP('bebe_tigre','vitesse',1)*(bought.has('cv')?BP('bebe_tigre','vitesse_achat',1.3):1),go=(x,y)=>{const ux=x-p.x,uy=y-p.y,ud=Math.hypot(ux,uy)||1;if(ud>1){p.x+=ux/ud*Math.min(ud,sp*dt);p.y+=uy/ud*Math.min(ud,sp*dt);p.face=ux<0?-1:1;p.walk=(p.walk||0)+dt}return ud},cap=petCap();
 const lanceSol=()=>(S.lances||[]).find(s=>!s.fly&&!s.stuck);
 const landed=()=>(S.arrows||[]).filter(a=>!a.fly&&!a.stuck);
 const free=()=>S.coinsOnFloor.filter(c=>!c.got&&c.z<4&&!c.pet);
 if(p.mode==='follow'){const fx=h.x-18*(h.face==='left'?-1:1),d=go(fx,h.y+4);if(d<3)p.walk=0;
  if(bought.has('cl')&&lanceSol()){p.mode='spear';return}
  const it=bought.has('cl')&&S.items.find(i=>i.kind.startsWith('coeur')&&!i.pet);if(it){it.pet=1;p.item=it;p.mode='item';return}
  if(bought.has('cl')&&landed().length){p.mode='arrow';return}
  const L=free();if(L.length){p.t=L.reduce((a,b)=>Math.hypot(b.x-p.x,b.y-p.y)<Math.hypot(a.x-p.x,a.y-p.y)?b:a);p.t.pet=1;p.mode='fetch'}}
 else if(p.mode==='fetch'){const c=p.t;if(!c||c.got||!S.coinsOnFloor.includes(c)){p.mode=p.carry?'back':'follow';return}if(go(c.x,c.y)<6){c.got=1;p.carry++;p.val=(p.val||0)+(c.val||1);beep(1200,.05,'square',.03);
   const L=free();if(p.carry<cap&&L.length){p.t=L.reduce((a,b)=>Math.hypot(b.x-p.x,b.y-p.y)<Math.hypot(a.x-p.x,a.y-p.y)?b:a);p.t.pet=1}else p.mode='back'}}
 else if(p.mode==='back'){if(go(h.x,h.y)<14){if(p.carry){gainCoin(p.val);beep(988,.08,'square',.04)}p.carry=p.val=0;p.mode='follow'}}
 else if(p.mode==='item'){const it=p.item;if(!it||it.got||!S.items.includes(it)){p.item=null;p.mode='follow';return}if(go(it.x,it.y)<8){it.x=p.x;it.y=p.y;p.mode='backI'}}
 else if(p.mode==='backI'){const it=p.item;if(!it||it.got){p.item=null;p.mode='follow';return}go(h.x,h.y);it.x=p.x;it.y=p.y-6}
 else if(p.mode==='spear'){const s=lanceSol();if(!s){p.mode='follow';return}if(go(s.x,s.y)<8){S.lances=S.lances.filter(l=>l!==s);p.spear=s.k;p.mode='backS'}}
 // flèches : il en ramasse autant que de pièces à la fois, puis les rend
 else if(p.mode==='arrow'){const L=landed();if(!L.length||p.fl>=cap){p.mode=p.fl?'backA':'follow';return}const a=L.reduce((a,b)=>Math.hypot(b.x-p.x,b.y-p.y)<Math.hypot(a.x-p.x,a.y-p.y)?b:a);if(go(a.x,a.y)<8){S.arrows.splice(S.arrows.indexOf(a),1);p.fl=(p.fl||0)+1;beep(900,.05,'square',.03)}}
 else if(p.mode==='backA'){if(go(h.x,h.y)<14){p.fl=0;beep(700,.06,'square',.04);p.mode='follow'}}
 else if(p.mode==='backS'){if(go(h.x,h.y)<14){p.spear=0;beep(600,.08,'square',.05);p.mode='follow'}}}
function petDraw(p){shadow(p.x,p.y+2,12,.25);X.save();X.translate(p.x|0,p.y|0);if(p.face<0)X.scale(-1,1);const pf=petForme(),pv=pf&&COMPAGNONS[pf].vol;X.globalAlpha=p.ko>0?.25:1;X.drawImage(petSpr()[pv?(T*8|0)%2:p.walk&&(p.walk*8|0)%2?1:0],pf?-10:-8,pv?-24+Math.sin(T*5)*2|0:pf?-12:-10);X.globalAlpha=1;X.restore();
 for(let i=0;i<p.carry;i++)X.drawImage(SPR.coin[0],p.x-4+i*5-(p.carry-1)*2.5|0,p.y-18);if(p.spear){X.save();X.translate(p.x|0,p.y-8|0);javelotDraw(-10,12,p.spear);X.restore()}for(let i=0;i<(p.fl||0);i++){X.save();X.translate(p.x|0,p.y-10-i*3|0);arrowShape('arc');X.restore()}}
// ---------- dessin ----------
function exitsDraw(){const id=C1.cur,ex=RM(id).ex,o=S.open,rs=C1.rs[id];const f=(c,x,y,w,h)=>{X.fillStyle=P[c]||c;X.fillRect(x,y,w,h)};
 const logs=(x,y,vert)=>{for(let i=0;i<3;i++){if(vert){f('o',x+i*9,y,8,34);f('n',x+1+i*9,y+1,6,32);f('j',x+2+i*9,y+1,2,32)}else{f('o',x,y+i*9,40,8);f('n',x+1,y+1+i*9,38,6);f('j',x+1,y+2+i*9,38,2)}}};
 const dark=K(id)==='D3'||K(id)==='GG3';
 if(ex.L){f(dark?'#1d1b18':'j',0,146,FL.x0,28);if(!o)logs(6,143,true)}
 if(ex.R){f(dark?'#1d1b18':'j',FL.x1,146,W-FL.x1,28);if(!o)logs(FL.x1+4,143,true)}
 if(ex.D){f(dark?'#1d1b18':'j',176,FL.y1+6,32,H-FL.y1);if(!o)logs(172,FL.y1+4,false)}
 if(ex.U){if(K(id)==='D2'){if(!o)logs(172,30,false)}else if(o&&(ex.U!=='END'||rs.done))X.drawImage(doorSprite(),DOOR.x0-8,8)}
 if(o&&(T*2|0)%2)exitArrows()}
function exitArrows(){const id=C1.cur,ex=RM(id).ex;const arrow=(x,y,dx,dy)=>{X.fillStyle=P['0'];for(let i=0;i<6;i++){const w=6-i;if(dx)X.fillRect(x+dx*i-(dx<0?0:0),y-w,1+1,w*2+1);else X.fillRect(x-w,y+dy*i,w*2+1,2)}X.fillStyle=P.Y;for(let i=0;i<5;i++){const w=5-i;if(dx)X.fillRect(x+dx*i,y-w+1,1,w*2-1);else X.fillRect(x-w+1,y+dy*i,w*2-1,1)}};
  if(ex.L)arrow(10,160,-1,0);if(ex.R)arrow(W-10,160,1,0);if(ex.D)arrow(192,H-20,0,1);if(ex.U&&ex.U!=='END'&&K(id)!=='D2')arrow(192,40,0,-1)}

C1.draw=function(){const id=C1.cur,rs=C1.rs[id],h=S.hero;X.drawImage(bgFor(id),0,0);exitsDraw();const herbe=K(id)==='G3'?grassLayer():K(id)==='VIPER'?herbe3():null;if(herbe)X.drawImage(herbe,0,0);if(C1.sous)C1.sous();
 for(const c of rs.corpses)if(c.skel)skelDraw(c);else corpseDraw(c);
 if(S.mouth&&S.mouth.t>0&&K(id)==='M3'){}
 if(S.hole){X.fillStyle=P['0'];X.beginPath();X.ellipse(S.hole.x,S.hole.y,16,7,0,0,7);X.fill();X.fillStyle='#2b3440';X.beginPath();X.ellipse(S.hole.x,S.hole.y-1,13,5,0,0,7);X.fill();X.fillStyle=P['0'];X.beginPath();X.ellipse(S.hole.x,S.hole.y+1,10,4,0,0,7);X.fill()}
 debrisDraw();ennemisSol();
 for(const it of S.items){if(it.kind==='armure'){shadow(it.x,it.y+8,20);armureDraw(it.x,it.y-3-Math.abs(Math.sin(T*3))*3)}if(it.kind.startsWith('coeur')){shadow(it.x,it.y+6,14);heartBig(it.x,it.y-Math.abs(Math.sin(T*4))*3)}}
 for(const c of S.coinsOnFloor){if(c.t>7&&(c.t*(c.t>9?16:8)|0)%2)continue;shadow(c.x,c.y+3,8,.25);X.drawImage(SPR[c.k||'coin'][(T*8+c.x|0)%4],c.x-4|0,c.y-6-c.z|0)}
 const L=[];for(const k of S.rocks)L.push({y:k.y+6,rock:1,d:()=>{if(k.fixe)return;if(k.grave){graveDraw(k);return}if(k.v===2){menhirDraw(k);return}/* menhir, chapitre 5 */shadow(k.x,k.y+8,28,.3);X.drawImage(SPR.rock[k.v],k.x-15|0,k.y-14|0)}});
 for(const dd of S.deco)L.push({y:dd.y,d:dd.d||(()=>{const im=art('tigre')[2];shadow(dd.x,dd.y+2,26,.3);X.drawImage(im,dd.x-15|0,dd.y-16|0);if((T|0)%3===0){txt('z',dd.x+14,dd.y-22-(T%1)*6,'w',8)}})});
 for(const p of S.pots||[])if(!p.casse)L.push({y:p.y,d:()=>potDraw(p)});
 for(const e of S.en)L.push({y:e.y,e,fx:e.type==='chauve'?undefined:e.x,d:()=>enemyDraw(e)});
 if(K(id)==='M2')for(const Ln of S.lane)for(const a of Ln.an)L.push({y:Ln.y,d:()=>{const im=art(Ln.mam?'mammouth':'rhino')[(T*(a.red?7:4)|0)%2];shadow(a.x,Ln.y+2,Ln.mam?40:28,.3);X.save();X.translate(a.x|0,Ln.y|0);if(Ln.dir<0)X.scale(-1,1);if(a.red)X.filter='sepia(1) saturate(6) hue-rotate(-30deg) brightness(.9)';X.drawImage(im,-im.width/2|0,-im.height+4);X.filter='none';X.restore()}});
 L.push({y:h.y+.5,fx:h.x,d:()=>{if(state==='dead'){if(T<.6)drawHero(h,(T*20|0)%2)}else drawHero(h,false)}});
 if(S.pet)L.push({y:S.pet.y,fx:S.pet.x,d:()=>petDraw(S.pet)});
 if(herbe){// herbe déjà posée sous les corps et les rochers (v12.2) ; une touffe cache seulement les pieds des personnages
  L.sort((a,b)=>a.y-b.y).forEach(o=>{calmDraw(o);if(o.fx!==undefined){X.save();X.beginPath();X.rect(o.fx-15,o.y-4,30,12);X.clip();X.drawImage(herbe,0,0);X.restore()}})}
 else L.sort((a,b)=>a.y-b.y).forEach(calmDraw);
 if(K(id)==='D1'){const k=Math.hypot(h.x-192,h.y-160)<40;X.globalAlpha=k?.55:1;X.drawImage(C1.ch===2?snowCanopy():canopy(),112,70);X.globalAlpha=1}
 for(const p of S.shots){shadow(p.x,p.y+6,20,.3);X.drawImage(SPR.rock[1],p.x-15|0,p.y-14-p.z|0)}
 if(C1.sur)C1.sur();
 ennemisAir();spearDraw();swingDraw(h);for(const s of S.stones){shadow(s.x,s.y+5,8,.25);stoneDraw(s,0)}
 for(const p of S.parts){X.fillStyle=P[p.c];X.fillRect(p.x|0,p.y|0,2,2)}
 if(S.boneAnim){const b=S.boneAnim,k=1-b.t/1.4,y=b.y-k*16|0;X.globalAlpha=Math.min(1,b.t*2);X.fillStyle=P.o;X.fillRect(b.x-6|0,y-2,13,5);X.fillStyle=P.w;X.fillRect(b.x-5|0,y-1,11,3);X.fillRect(b.x-7|0,y-3,3,3);X.fillRect(b.x-7|0,y+1,3,3);X.fillRect(b.x+4|0,y-3,3,3);X.fillRect(b.x+4|0,y+1,3,3);X.globalAlpha=1}
 for(const e of S.en)if(e.dazed>0){e.dazed-=1/60;for(let i=0;i<3;i++){const a=T*6+i*2.1;txt('*',e.x+Math.cos(a)*10,e.y-(e.cy||6)*2-12+Math.sin(a)*3,'Y',8)}}
 if(S.petAnim){const k=1-S.anim/2,p=S.petAnim;X.save();X.translate(lerp(p.x,h.x-16,k)|0,lerp(p.y,h.y,k)-Math.abs(Math.sin(k*9))*14|0);X.scale(1.5,1.5);X.drawImage((p.img||petSpr())[(T*8|0)%2],-8,-10);X.restore();heartAt(h.x-20,h.y-40-k*10|0,true)}
 if(K(id)==='D3'||K(id)==='MINE'&&!rs.done){darkDraw(h);if(K(id)==='MINE')eboulDraw();// au-dessus du noir : flèches de sortie et yeux rouges des chauves-souris
  if(S.open&&(T*2|0)%2)exitArrows();for(const e of S.en)if(e.type==='rat'){X.fillStyle='#ff2a1a';X.fillRect(e.x+e.face*8|0,e.y-6|0,2,2)}else if(e.type==='chauve'&&!(e.flash>0&&(T*30|0)%2)){X.fillStyle='rgba(255,40,30,.35)';X.fillRect(e.x-3|0,e.y-13|0,7,4);X.fillStyle='#ff2a1a';X.fillRect(e.x-2|0,e.y-12|0,2,2);X.fillRect(e.x+1|0,e.y-12|0,2,2)}}};
const TORCH=[[60,70],[324,70],[60,246],[324,246]];
let darkC=null;
function darkDraw(h){if(!darkC)darkC=canvasOf(W,H);const g=darkC.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.fillStyle='rgba(0,0,0,.93)';g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';
 const hole=(x,y,r)=>{const gr=g.createRadialGradient(x,y,r*.3,x,y,r);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 // tout petit halo gratuit ; le grand halo vient avec la torche puis les lampes (arbre des compétences, rayon réglable dans l'armurerie)
 // la meilleure lumière achetée remplace les autres ; la flamme de la lampe à huile vacille, l'électrique est stable
 const elec=can('lampe_elec'),huile=can('lampe_huile'),torche=can('torche');
 hole(h.x,h.y-8,elec?WP('lampe_elec','halo',4.5)*24:huile?WP('lampe_huile','halo',3.3)*24+Math.sin(T*13)*3+Math.sin(T*31)*2:torche?WP('torche','halo',2.7)*24+Math.sin(T*9)*2:28+Math.sin(T*9));
 if(can('lampe_arme')){// faisceau vers la souris
  const a=Math.atan2(mouse.y-(h.y-10),mouse.x-h.x),R=WP('lampe_arme','faisceau',9)*24,gr=g.createRadialGradient(h.x,h.y-10,0,h.x,h.y-10,R);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.6,'rgba(0,0,0,.85)');gr.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gr;g.beginPath();g.moveTo(h.x,h.y-10);g.arc(h.x,h.y-10,R,a-.3,a+.3);g.fill()}
 for(const[x,y]of TORCH)hole(x,y,36+Math.sin(T*11+x)*3);X.drawImage(darkC,0,0);
 for(const[x,y]of TORCH){X.fillStyle=P.n;X.fillRect(x-1,y,3,8);X.fillStyle=(T*10|0)%2?P.f:P.Y;X.fillRect(x-2,y-5,5,5);X.fillStyle=P.Y;X.fillRect(x-1,y-3,3,2)}}
function enemyDraw(e){if(e.type==='arme'){armeDraw(e);return}const hit=e.flash>0&&(T*30|0)%2;if(DESSIN_ENNEMI[e.type]){DESSIN_ENNEMI[e.type](e,hit);return}const im=art(e.type);
 if(e.type==='tortue'){shadow(e.x,e.y+6,40,.3);if(e.hs!=='in'){const p=tortHead(e),L=e.r+2+(e.hl||0);X.strokeStyle=P.o;X.lineWidth=5;X.beginPath();X.moveTo(e.x,e.y-4);X.lineTo(p.x,p.y);X.stroke();X.strokeStyle=P.y;X.lineWidth=3;X.stroke();
   if(!hit){X.fillStyle=P.o;X.beginPath();X.arc(p.x,p.y,6,0,7);X.fill();X.fillStyle=P.z;X.beginPath();X.arc(p.x,p.y,5,0,7);X.fill();X.fillStyle=P.o;X.fillRect(p.x+Math.cos(e.ang)*2-1|0,p.y+Math.sin(e.ang)*2-2|0,2,2)}}
  if(e.hs==='in'&&(T*10|0)%2){X.fillStyle=P.Y;X.fillRect(e.x-1,e.y-26,2,5)}X.drawImage(im[(T*2|0)%2],e.x-22|0,e.y-21|0);return}
 const w=im[0].width,big=e.big;shadow(e.x,e.y+1,Math.max(10,w*.7),.3);if(hit)return;
 let fr=(T*(e.type==='chauve'?10:5)|0)%2;if(e.type==='raptor'&&(e.aiT%1.2)<.2)fr=2;if(e.type==='tigre'&&e.ai==='crouch')fr=2;if(e.type==='trex'&&(e.ai==='bite'||e.ai==='aim'))fr=2;if(e.type==='trex'&&(e.ai==='stun'||e.ai==='recoil'))fr=0;
 let img=im[fr];if(e.type==='ours'&&(e.ai==='stand'||e.ai==='swipe'))img=im[2];
 const zy=e.type==='chauve'?-10:0;X.save();X.translate(e.x|0,e.y+zy|0);if(e.face<0)X.scale(-1,1);X.drawImage(img,-img.width/2|0,-img.height+3);X.restore();
 if(e.ai==='crouch'&&(T*8|0)%2)txt('!',e.x,e.y-26,'Y',8);
 if(e.carry){X.drawImage(SPR.rock[1],e.x-15|0,e.y-58|0)}
 if(e.type==='mammouth'&&e.ai==='wind'){X.globalAlpha=.4;X.strokeStyle=P.Y;X.setLineDash([3,4]);X.beginPath();X.moveTo(e.x,e.y-30);X.lineTo(S.hero.x,S.hero.y);X.stroke();X.setLineDash([]);X.globalAlpha=1}
 if((e.type==='rhino'||e.type==='mblanc')&&e.ai==='aim'&&(T*8|0)%2){X.globalAlpha=.45;X.strokeStyle=P.B;X.lineWidth=2;X.setLineDash([5,5]);X.beginPath();X.moveTo(e.x,e.y-8);X.lineTo(e.x+Math.cos(e.ang)*200,e.y-8+Math.sin(e.ang)*200);X.stroke();X.setLineDash([]);X.lineWidth=1;X.globalAlpha=1}
 if(e.type==='trex'){if(e.ai==='aim'){const k=1-e.aiT/2;X.globalAlpha=.3+.4*k;X.strokeStyle=P.B;X.lineWidth=3;X.setLineDash([6,5]);X.beginPath();X.moveTo(e.x,e.y-10);X.lineTo(e.x+Math.cos(e.ang)*260,e.y-10+Math.sin(e.ang)*260);X.stroke();X.setLineDash([]);X.lineWidth=1;X.globalAlpha=1}
  if(e.ai==='stun')for(let i=0;i<3;i++){const a=T*5+i*2.1;txt('*',e.x+Math.cos(a)*16,e.y-48+Math.sin(a)*4,'Y',8)}
  if(e.bite){X.globalAlpha=.6;X.fillStyle=P.w;X.beginPath();X.arc(e.bite.x,e.bite.y,12,0,7);X.fill();X.globalAlpha=1}}
 if(big&&e.hp>0){const bw=Math.min(60,w);X.fillStyle=P['0'];X.fillRect(e.x-bw/2|0,e.y-img.height-4|0,bw,4);X.fillStyle=P.B;X.fillRect(e.x-bw/2+1|0,e.y-img.height-3|0,(bw-2)*e.hp/e.max|0,2)}}
C1.hud=function(){X.fillStyle=P['0'];X.fillRect(0,0,W,11);chHud(AR.on?'Arène':C1.cur==='GG3'?'SECRET':'CH'+C1.ch+' '+C1.cur);drawVer();
 if(state==='intro'){X.globalAlpha=.88;X.fillStyle=P['0'];X.fillRect(0,86,W,110);X.globalAlpha=1;txt('CHAPITRE '+C1.ch,W/2,96,'3',16);const I=INTRO[C1.ch]||INTRO[1];txt(I[0],W/2,118,'w');
  txt(I[1],W/2,138,'2');txt(I[2],W/2,150,'2');if(POTS_SALLES[C1.ch])txt(C1.ch<3?'Casse paniers et os : une protection s\'y cache.':'Casse les pots : une protection s\'y cache.',W/2,162,'2');if((T*2|0)%2)txt('Cliquer pour commencer',W/2,176,'3')}
 if(state==='dead'&&T>.6){X.globalAlpha=.9;X.fillStyle=P['0'];X.fillRect(0,110,W,56);X.globalAlpha=1;txt('Gron Gron est tombé !',W/2,122,'w');if(T>.8)txt('Cliquer pour recommencer (pièces perdues)',W/2,144,'3')}};
// Mourir remet la salle comme à l'entrée : ennemis, cadavres, épave, cœur au sol, rochers, pots, fleurs, protection, pièces (règle de Gaël, 25/12).
// Salle déjà gagnée : elle le reste, avec ses cadavres. Les achats, le compagnon et les cœurs définitifs sont dans "bought", donc gardés.
C1.restart=function(){const e=C1.entree,av=C1.rs[C1.cur];if(e){const rs=C1.rs[C1.cur]=structuredClone(e.rs);
  if(av.done){rs.done=true;rs.corpses=av.corpses;rs.coeur=av.coeur;rs.epave=av.epave}else C1.pas=structuredClone(e.pas)}
 buildRoom();enterStage();state='play';T=0};
const poseArmure=()=>S.items.push({kind:'armure',...C1.rs[C1.cur].arm});// protection sortie d'un pot (pots.js)
function c1Begin(ch){C1.ch=ch;C1.rs={};C1.potsDedans=tiragePots(ch);C1.seed=Math.random()*1e6|0;C1.pas=null;const dep=DEPART[ch]||'M1';C1.cur=dep;C1.entry='S';hasSpear=true;state='intro';T=0;enterRoom(dep,'S');state='intro'}
CHAPTERS[1]={id:1,name:'Chapitre 1',begin(){c1Begin(1)},next:{}};
// ===================== CHAPITRE 2 : copie du chapitre 1, avec le compagnon (pas de bébé tigre à trouver) =====================
CHAPTERS[2]={id:2,name:'Chapitre 2',begin(){c1Begin(2)},next:{}};
OBJ[2]=[['time','Finir en moins de 12 min',s=>s.time<=720],['coins','Ramasser 60 pièces',s=>s.coins>=60],['secret','Trouver le stage secret',s=>s.secret],['anach','Anachronie : arme d\'une autre époque',s=>false]];
