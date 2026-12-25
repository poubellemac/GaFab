// Graphismes « Ninja Adventure » : ce fichier remplace seulement les dessins du jeu.
// Règles, tailles et zones de contact ne changent pas. Bouton « Graphismes » : revenir aux anciens dessins.
// Images fabriquées par outils/images.py (pack Ninja Adventure de Pixel-Boy et AAA, licence CC0, et dessins maison).
(function(){
const ancien=localStorage.getItem('gg_gfx')==='ancien',bouton=document.getElementById('gfx');
if(bouton){bouton.textContent='Graphismes : '+(ancien?'anciens':'nouveaux');bouton.onclick=()=>{localStorage.setItem('gg_gfx',ancien?'nouveau':'ancien');location.reload()}}
if(ancien||typeof GFX_DONNEES==='undefined')return;
const D=GFX_DONNEES,E=1.5;// 1 pixel du pack = 1,5 unité du jeu
const charge=src=>new Promise((ok,non)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>non(Error(src));i.src=src});

// ---------- images à l'échelle du pack ----------
// Une image garde la largeur et la hauteur (en unités) de l'ancien dessin : tout le code du jeu la place comme avant.
const dessine=CanvasRenderingContext2D.prototype.drawImage;
CanvasRenderingContext2D.prototype.drawImage=function(im,...a){const q=im&&im.gfx;if(!q)return dessine.call(this,im,...a);
 const lisse=this.imageSmoothingEnabled;this.imageSmoothingEnabled=false;
 if(a.length<=4){const kx=a.length===4?a[2]/im.width:1,ky=a.length===4?a[3]/im.height:1;dessine.call(this,im,0,0,q.l,q.h,a[0]+q.dx*kx,a[1]+q.dy*ky,q.l*q.e*kx,q.h*q.e*ky);if(q.salle&&this===X)solFleurs(q.salle)}
 else dessine.call(this,im,(a[0]-q.dx)/q.e,(a[1]-q.dy)/q.e,a[2]/q.e,a[3]/q.e,...a.slice(4));
 this.imageSmoothingEnabled=lisse};
// fleurs cassées (pots.js) : un morceau de sol propre les recouvre, juste après le dessin de la salle
let planche0=null,planche5=null;
function solFleurs(nom){S.salle=nom;const c=S.fcasse;if(!c||!c.size||!planche0)return;for(const[x,y,l,h,i,s]of D.fleurs[nom]||[])if(c.has(x+','+y)){const c5=nom.startsWith('c5_'),[a,b]=(c5?D.sprites5.sol_fleurs5:D.sprites.sol_fleurs)[i];dessine.call(X,c5?planche5:planche0,a,b,l,h,x*E,y*E,l*E,h*E);petalesDraw(x*E,(y+h)*E,s)}}
// l, h : taille en pixels du pack ; L, H : taille annoncée au jeu ; o.e échelle, o.c centré en hauteur, o.dx et o.dy décalage
function image(l,h,L,Ht,o={}){const c=document.createElement('canvas');c.width=l;c.height=h;const e=o.e||E;
 const r=v=>Math.round(v*2)/2;c.gfx={l,h,e,dx:o.dx!==undefined?o.dx:r((L-l*e)/2),dy:o.dy!==undefined?o.dy:r(o.c?(Ht-h*e)/2:Ht-h*e)};
 const g=c.getContext('2d');Object.defineProperty(c,'width',{value:L});Object.defineProperty(c,'height',{value:Ht});return[c,g]}

function installer(planche,decors,p5){planche0=planche;planche5=p5;
 for(const k in D.fleurs)FLEURS[k]=D.fleurs[k].map(([x,y,l,h,,s])=>({cle:x+','+y,x:(x+l/2)*E,y:(y+h/2)*E,sorte:s}));
 const sprite=(nom,i,L,Ht,o)=>{const[x,y,l,h]=D.sprites[nom][i],[c,g]=image(l,h,L,Ht,o);dessine.call(g,planche,x,y,l,h,0,0,l,h);return c};
 const suite=(nom,L,Ht,o,n)=>(n||D.sprites[nom].map((_,i)=>i)).map(i=>sprite(nom,i,L,Ht,o));
 // salle entière ; porte : passage ouvert en haut ; y0 : début de la partie gardée
 const salle=(nom,porte,y0=0)=>{const[n,i]=D.salles[nom],[c,g]=image(256,192,W,H,{dx:0,dy:0});dessine.call(g,decors[n],0,i*192+y0,256,192-y0,0,y0,256,192-y0);
  if(porte){const[x,y,l,h]=D.sprites.porte[0];dessine.call(g,planche,x,y,l,h,104,0,l,h)}if(!nom.startsWith('herbes'))c.gfx.salle=nom;return c};
 const cache={},garde=(k,f)=>cache[k]||(cache[k]=f());

 // toile deux fois plus fine : un pixel du pack y fait 3 pixels juste
 cv.width=W*2;cv.height=H*2;X.scale(2,2);X.imageSmoothingEnabled=false;
 // couleurs du pack pour tout ce qui reste dessiné par le code (armes, cœurs, effets)
 Object.assign(PAL.col,{'0':'#141b1b','1':'#345a52',v:'#74a334',V:'#adbc3a',g:'#adbc3a',q:'#74a334',Q:'#d3da66',j:'#d3865f',J:'#965340',n:'#965340',N:'#543c52',F:'#ffe18d',B:'#e0394c',
  S:'#71ddee',L:'#c9e6ea',w:'#ffffff',o:'#141b1b',h:'#4b2a20',H:'#80492c',k:'#f2b888',K:'#c97b54',f:'#ef914f',s:'#a34f20',t:'#a3754e',T:'#80492c',x:'#345a52',y:'#4a7f4b',z:'#74a334',Z:'#ffe18d',
  r:'#8d977f',R:'#b6beb0',u:'#5f7160',Y:'#ffd23e',O:'#c07a1c',P:'#cf736d'});
 build();

 // ---------- personnages et objets ----------
 const heros={};for(const f of['bas','haut','gauche','droite'])heros[f]=suite('hero_'+f,24,24);
 Object.assign(SPR,{hero:heros.bas.slice(0,2),heroBack:heros.haut.slice(0,2),side:[heros.droite[0],heros.droite[1],heros.droite[3]],
  heroCut:suite('heroCut_bas',24,24).slice(0,2),heroAlien:suite('heroAlien_bas',24,24).slice(0,2),
  woman:suite('femme',24,24),kid:suite('enfant',16,16),dino:suite('dino',16,16),spit:sprite('crachat',0,8,8,{c:1}),
  rock:suite('rock',30,24),bush:sprite('bush',0,34,26),coin:suite('coin',8,8,{c:1}),ship:sprite('ship',0,64,40,{c:1}),shipSmall:sprite('shipSmall',0,22,12,{c:1}),
  stick:sprite('baton',0,14,14,{c:1}),it_lien:sprite('lien',0,14,14,{c:1}),it_pierre:sprite('caillou',0,14,14,{c:1}),
  dhead:suite('dhead',26,20,{c:1}),bird:suite('bird',18,14,{c:1}),gbird:suite('gbird',64,48,{c:1}),egg:sprite('oeuf',0,10,12),feather:sprite('plume',0,10,6,{c:1}),
  croc:suite('petitcroco',26,12),grey:sprite('grey',0,12,12),alien:sprite('alien',0,48,48),alienCut:sprite('alien',1,48,48),
  pet:suite('tigreau',16,12),bebeLion:suite('lionceau',16,12)});
 SPR.pots={panier:sprite('panier',0,24,26),os:sprite('tas_os',0,26,20),pot0:sprite('pot',0,21,24),pot1:sprite('pot',1,17,20),pot2:sprite('pot',2,15,20)};
 applySkin=()=>{};
 const cote={up:'haut',down:'bas',left:'gauche',right:'droite'};
 drawHero=function(h,blink){shadow(h.x,h.y+7,h.z>0?Math.max(12,20-h.z/2|0):20,.3);if(blink||(S.inv>0&&(T*16|0)%2))return;
  const lance=h.thr0&&performance.now()-h.thr0<250,face=lance?dir4(Math.cos(h.tang),Math.sin(h.tang)):h.face,im=heros[cote[face]||'bas'];
  X.save();X.translate(h.x|0,(h.y-4-h.z)|0);if(h.roll>0)X.rotate(Math.round((1-h.roll/.25)*4)*Math.PI/2*(h.rvx<0||h.rvy<0?-1:1));
  X.drawImage(im[lance?4:vxMoving(h)?(h.walk/.12|0)%4:0],-12,-12);X.restore()};

 // ---------- animaux et ennemis ----------
 const betes={raptor:[20,16],mammouth:[50,42],mblanc:[65,54,{e:2}],rhino:[36,24],insecte:[18,14],ours:[34,28],trex:[58,48],tortue:[44,34,{c:1}],loup:[22,14],chauve:[14,8,{c:1,e:1}],
  chien:[22,15],sanglier:[28,20],aurochs:[52,38],vipere:[24,11,{c:1}],scorpion:[24,18],cobra:[24,24],croco:[46,18],hippo:[50,32],cheval:[50,40],
  pillard:[26,28],guerrier:[26,28],lanceur:[26,28],sorcier:[26,28],marin:[26,28],archer4:[26,28]};
 const art1=(k,v)=>Object.defineProperty(ART,k,{configurable:true,...v});
 for(const k in betes)art1(k,{value:suite(k,...betes[k])});
 ART.ours[2]=sprite('ours',2,30,38);
 for(const k of['lion','lionne']){const v=suite(k,38,26);art1(k,{value:[v[0],v[1],v[0]]})}
 const tigres=[suite('tigre',30,20),suite('tigreneige',30,20)];art1('tigre',{get:()=>tigres[S.map&&C1.ch===2?1:0]});
 raptorFrames=()=>ART.raptor;
 // ennemis armés : un personnage du pack par époque
 const epoque=ep=>garde('ep'+ep,()=>suite('ep_'+(D.epoques[ep]||D.epoques.ma),24,24));
 porteur=(g,ep,pas,dos)=>g.drawImage(epoque(ep)[(dos?2:0)+(pas?1:0)],-12,-22);

 // chapitre 5 : ses images sont dans une planche à part (outils/chapitre5.py), taille annoncée = taille réelle
 const cinq=(nom,x,y,l,h)=>{const[c,g]=image(l,h,l*E,h*E,{dx:0,dy:0});dessine.call(g,planche5,x,y,l,h,0,0,l,h);return c};
 SPR.c5={};for(const k in D.sprites5)if(k!=='sol_fleurs5')SPR.c5[k]=D.sprites5[k].map(b=>cinq(k,...b));
 for(const k of['corbeau','rat','sanglier_geant','druide'])art1(k,{value:SPR.c5[k]});

 // ---------- décors ----------
 doorCache=sprite('porte',0,64,56,{dx:-4,dy:-8});doorSprite=()=>doorCache;
 room=k=>garde('room'+k,()=>salle(k.includes('ufo')?'p_ufo':'p_plain',k.includes('open')));
 groundLayer=k=>{const o=!!S.door;return garde('sol'+k+o,()=>salle(k==='marais'?'p_marais':'p_carriere',o))};
 shipRoom=k=>garde('vol'+k,()=>salle(k==='sky'?'p_envol':k==='open'?'p_vaisseau_o':'p_vaisseau'));
 drawSideBg=()=>{sideBg=salle('p_falaise')};drawSideBg();
 buildNest=()=>{nestLayer=salle('p_nid',false,44)};buildNest();
 // l'arène des ennemis n'a pas de décor à elle : elle prend la clairière du prologue
 // une salle qui n'a pas encore d'image prend aussi cette clairière, au lieu de bloquer le jeu
 bgFor=id=>garde('c'+C1.ch+id,()=>{const n='c'+C1.ch+'_'+id;return salle(D.salles[n]?n:'p_plain')});
 grassC=salle('herbes');herbe3C=salle('herbes_ete');
 canopyC=sprite('couronne',0,160,110);snowCanC=sprite('couronne',1,160,110);
 const bois=[sprite('barricade',0,48,24),sprite('barricade',1,27,48)];
 exitsDraw=function(){const id=C1.cur,ex=RM(id).ex,o=S.open,rs=C1.rs[id];
  if(!o){if(ex.L)X.drawImage(bois[1],3,136);if(ex.R)X.drawImage(bois[1],W-30,136);if(ex.D)X.drawImage(bois[0],168,H-34);if(ex.U&&K(id)==='D2')X.drawImage(bois[0],168,34)}
  else if(ex.U&&K(id)!=='D2'&&(ex.U!=='END'||rs.done))X.drawImage(doorSprite(),DOOR.x0-8,8);
  if(o&&(T*2|0)%2)exitArrows()};
 // chapitre 4 : char, bateau, épave, cage, porte de bronze
 const roues=suite('char',30,31),nef=sprite('bateau',0,48,111),barque=sprite('epave',0,81,51),cage=suite('cage',28,27),bronze=sprite('porte_bronze',0,18,46);
 charDraw=(x,y,face,chute,roule)=>{X.save();X.translate(x|0,y|0);if(face<0)X.scale(-1,1);if(chute){shadowLocal(40);X.translate(0,-6);X.rotate(-1.25)}X.drawImage(roues[(roule||0)*8&1],-14,-28);X.restore()};
 bateauDraw=()=>{const k=S.bateau||0;if(k>0)X.drawImage(nef,W+22-k*58|0,95+Math.sin(T*2)|0)};
 epaveDraw=()=>{shadow(EPAVE.x,EPAVE.y+8,74,.35);X.drawImage(barque,EPAVE.x-40,EPAVE.y-43)};
 cageDraw=()=>{const x=CAGE.x+(S.criT>0?Math.sin(T*40):0)|0,y=CAGE.y;shadow(x,y+2,28,.3);X.drawImage(cage[0],x-14,y-25);X.drawImage(lionSpr()[(T*2|0)%2],x-8,y-12);X.drawImage(cage[1],x-14,y-25);if(S.criT>0)txt('miaou',x,y-46-(1.4-S.criT)*6,'Y',8)};
 porte4=x=>X.drawImage(bronze,x-3,137);
 const eau=eau4;eau4=(x0,y0,x1,y1,bord,nil)=>eau(x0,y0,x1,y1,bord,nil?'#5fb0b4':'#71c9dc',nil?'#7cc7c4':'#8ddde9');
}
Promise.all(['sprites','decors_0','decors_1','decors_2','decors_3','decors_4','decors_5','sprites_5'].map(n=>charge('images/'+n+'.png')))
 .then(([p,...d])=>{const p5=d.pop();installer(p,d,p5);window.__gfx=true},e=>console.warn('Graphismes : images absentes, anciens dessins gardés.',e.message));
})();
