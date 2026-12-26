const cv=document.getElementById('c'),X=cv.getContext('2d');X.imageSmoothingEnabled=false;
const W=384,H=288,VER='v14.5';
const FL={x0:32,x1:352,y0:66,y1:256};// zone où l'on marche
const DOOR={x0:168,x1:216};
// ---------- palettes ----------
const PAL={
 gb:{'0':'#0f380f','1':'#306230','2':'#8bac0f','3':'#9bbc0f','w':'#e0f8c0',
  v:'#306230',V:'#8bac0f',g:'#9bbc0f',q:'#8bac0f',Q:'#c8e890',j:'#8bac0f',J:'#306230',n:'#306230',N:'#0f380f',F:'#e0f8c0',B:'#0f380f',
  S:'#c8e890',L:'#9bbc0f',
  o:'#0f380f',h:'#306230',H:'#8bac0f',k:'#d8f0a8',K:'#8bac0f',E:'#ffffff',f:'#8bac0f',s:'#0f380f',t:'#8bac0f',T:'#306230',
  x:'#0f380f',y:'#306230',z:'#8bac0f',Z:'#c8e890',r:'#8bac0f',R:'#c8e890',u:'#306230',Y:'#e0f8c0',O:'#8bac0f',P:'#c8e890'},
 col:{'0':'#10180c','1':'#1f4a22','2':'#c8b070','3':'#f0d878','w':'#f4f0dc',
  v:'#3f8a32',V:'#7cc44a',g:'#5e9a3a',q:'#4a7e2e',Q:'#8cc858',j:'#9a7a4a',J:'#6e5432',n:'#6a4a2a',N:'#45301a',F:'#f4e070',B:'#d02848',
  S:'#9cd8f0',L:'#d8f0f8',
  o:'#2a1508',h:'#3b2414',H:'#6e4426',k:'#e9a877',K:'#b9724a',E:'#ffffff',f:'#ec9a2e',s:'#7a3a12',t:'#a0662e',T:'#6a3e1a',
  x:'#1e3d14',y:'#3f7a2a',z:'#78b23f',Z:'#e8e0a0',r:'#8e8a80',R:'#c0bcb0',u:'#5a5650',Y:'#ffd84a',O:'#b07818',P:'#f070a0'}};
const GREYS={a:'#1c1e26',b:'#4b5060',c:'#8c93a6',d:'#cdd2de',e:'#f4f8ff',G:'#f4f8ff'};
const palName='col';
const P={};
const FONT='"Press Start 2P",monospace';
// ---------- outils de dessin ----------
function canvasOf(w,h){const o=document.createElement('canvas');o.width=w;o.height=h;return o}
function spr(rows,over={}){const h=rows.length,w=rows[0].length,o=canvasOf(w,h),g=o.getContext('2d');
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let ch=rows[y][x];if(ch in over)ch=over[ch];if(ch==='.'||!P[ch])continue;g.fillStyle=P[ch];g.fillRect(x,y,1,1)}return o}
function grid(w,h=w){return Array.from({length:h},()=>Array(w).fill('.'))}
function ell(g,cx,cy,rx,ry,ramp){for(let y=0;y<g.length;y++)for(let x=0;x<g[0].length;x++){const nx=(x+.5-cx)/rx,ny=(y+.5-cy)/ry;if(nx*nx+ny*ny<=1){const d=nx*.55+ny*.8;g[y][x]=d<-.35?ramp[2]:d>.4?ramp[0]:ramp[1]}}}
function dot(g,x,y,c){x|=0;y|=0;if(g[y]&&g[y][x]!==undefined)g[y][x]=c}
function outline(g,c='o'){const m=g.map(r=>r.slice());for(let y=0;y<g.length;y++)for(let x=0;x<g[0].length;x++)if(g[y][x]==='.'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>g[y+b]&&g[y+b][x+a]&&g[y+b][x+a]!=='.'&&g[y+b][x+a]!==c))m[y][x]=c;return m.map(r=>r.join(''))}
function fix(rows,w=24){return rows.map(r=>(r+'.'.repeat(w)).slice(0,w))}
// ---------- sprites ----------
const heroHead=["........oo..oo..oo......",".....ooohhoohhoohhooo....","....ohhhHhhhhhhhHhhhho...","...ohhHhhhhhhhhhhHhhhho.."];
const heroFace=["..ohhhhhkkkkkkkkhhhhho..","..ohhhhkkkkkkkkkkhhhho..","..ohhhkoookkkkoookhhho..","..ohhhkkEoKkkKoEkkhhho..","..ohhhkkkkkKKkkkkkhhho..","..ohhhhkhhhhhhhhkhhhho..","...ohhhhhhhhhhhhhhhho...","...ohhhhhhHhhhhhhhhho..."];
const heroBackHead=["..ohhhhhhHhhhhhhhhhhho..","..ohhHhhhhhhhhhhHhhhho..","..ohhhhhhhhHhhhhhhhhho..","..ohhhhHhhhhhhhhhhHhho..","..ohhhhhhhhhhhhhhhhhho..","..ohhhhhhhhhHhhhhhhhho..","...ohhhhhhhhhhhhhhhho...","...ohhhhhhhhhhhhhhhho..."];
const heroBody=[".oLLooohhhhhhhhhhoooRRo.",".oLLoKkkkkhhhhkkfffoRRo.",".oLLoKkkkkkhhkkffsfoRRo.",".oLLoKkkkkkkkkffsffoRRo.",".oLLoKkkkkkkkffsfffoRRo.",".oLLooffffsffffsffooRRo.","..oo..ofsffffsffffso.oo.","......offffsffsffffo....","......oofsoffoffsfoo....","......okKo....oKko......"];
const heroBackBody=[".oLLooohhhhhhhhhhhooRRo.",".oLLoKkkkkkkkkkkfffoRRo.",".oLLoKkkkkkkkkkffsfoRRo.",".oLLoKkkkkkkkkffsffoRRo.",".oLLoKkkkkkkkffsfffoRRo.",".oLLooffffsffffsffooRRo.","..oo..ofsffffsffffso.oo.","......offffsffsffffo....","......oofsoffoffsfoo....","......okKo....oKko......"];
const legsA=["......okKo....oKko......","......oooo....oooo......"],legsB=[".....okKo......oKko.....",".....oooo......oooo....."];
const womanFace=["..ohhhhhkkkkkkkkhhhhho..","..ohhhhkkkkkkkkkkhhhho..","..ohhhkkookkkkookkhhho..","..ohhhkkEoKkkKoEkkhhho..","..ohhhkkkkkKKkkkkkhhho..","..ohhhkkkkkPPkkkkkhhho..","..ohhhhokkkkkkkkohhhho..","..ohhhhhokkkkkkohhhhho.."];
const womanBody=["..ohhooffffffffffoohho..",".oLLoffsffffsffffsfoRRo.",".oLLoffffsfffffsfffoRRo.",".oLLoffsfffffsffffsoRRo.",".oLLofffffsfffffsffoRRo.",".okkoffsffffsffffffokko.","..oooffffsffffsffffooo..","....offsffffffsffffo....","....oooooooooooooooo....","......okKo....oKko......"];
const kidRows=["....oooooooo....","...ohhHhhhhho...","..ohhkkkkkkhho..","..ohkoEkkEokho..","..ohkkkKKkkkho..","...ohkkkkkkho...","....oookkooo....","..okoffffffoko..","..okofsfffsoko..","..oooffffffooo..","....offsfffo....","....oooooooo....",".....oko.oko....",".....oko.oko....",".....ooo.ooo....","................"];
const dinoBase=["..........oooo..",".........oyyyyo.","........oyzEoyyo","........oyyyyyyo","........oyyyoooo","...oo...oyyZZZo.","..oyyo.oyyyZZo..",".oyyyyooyyyyZo..","oyyyyyyyyyyZZZo.",".ooyyyzyyyyyZZo.","...oyyyyyyyyZo..","....oyyyyyyyo..."];
const dinoLegsA=[".....oyo..oyo...",".....oyo..oyo...","....ooyo.ooyo...","....ooo..ooo...."],dinoLegsB=["......oyo.oyo...",".....oyo...oyo..","....ooyo...ooyo.","....ooo.....ooo."];
let SPR={};const roomCache={};
function build(){Object.assign(P,PAL[palName],GREYS);for(const k in roomCache)delete roomCache[k];
 const hb=(head,face,body,o)=>[spr(fix(head.concat(face,body,legsA)),o),spr(fix(head.concat(face,body,legsB)),o)];
 const arms={L:'k',R:'k'};
 SPR.hero=hb(heroHead,heroFace,heroBody,arms);SPR.heroBack=hb(heroHead,heroBackHead,heroBackBody,arms);
 SPR.woman=hb(heroHead,womanFace,womanBody,arms);SPR.heroCut=hb(heroHead,heroFace,heroBody,{L:'.',R:'k'});SPR.heroAlien=hb(heroHead,heroFace,heroBody,{L:'c',R:'k'});
 SPR.kid=[spr(kidRows),spr(kidRows.map((r,i)=>i>=12?(i===14?"....ooo..ooo....":"....oko..oko...."):r))];
 const dOpen=dinoBase.map((r,i)=>i===3?"........oyyyyo..":i===4?"........oyyo....":i===5?"...oo...oyyoooo.":r);
 SPR.dino=[spr(dinoBase.concat(dinoLegsA)),spr(dinoBase.concat(dinoLegsB)),spr(dOpen.concat(dinoLegsA))];
 SPR.rock=[0,1].map(v=>{const g=grid(30,24);ell(g,15,13,13.5-v*2,10-v,['u','r','R']);for(let i=0;i<5;i++)dot(g,9+i+v*3,8+i*.6,'u');dot(g,19,15,'u');dot(g,20,16,'u');dot(g,11,6,'R');dot(g,12,6,'R');return spr(outline(g))});
 // pièces : bronze (celles qu'on ramasse), argent = 10 bronze, or = 10 argent
 const piece=R=>[6,4,2,4].map(w=>{const g=grid(8);ell(g,4,4,w/2+.01,3.2,R);if(w>3){dot(g,3,3,'w')}return spr(outline(g))});
 SPR.coin=piece(['s','t','f']);
 SPR.stick=spr(outline((()=>{const g=grid(14);for(let i=0;i<11;i++){dot(g,1+i,12-i,'t');dot(g,2+i,12-i,'T')}dot(g,6,8,'T');dot(g,9,4,'t');return g})()));
 SPR.spit=spr(outline((()=>{const g=grid(8);ell(g,4,4,2.6,2.6,['y','z','Z']);return g})()));
 SPR.bush=spr(outline((()=>{const g=grid(34,26);ell(g,10,15,9,8,['1','v','V']);ell(g,24,15,9,8,['1','v','V']);ell(g,17,10,10,8,['1','v','V']);for(const[x,y]of[[8,12],[13,8],[20,11],[26,14],[16,17],[22,7],[10,18],[28,10]]){dot(g,x,y,'B');dot(g,x+1,y,'B');dot(g,x,y+1,'B')}return g})(),'0'));
 SPR.ship=spr(outline((()=>{const g=grid(64,40);ell(g,32,22,31,15,['b','c','d']);ell(g,32,24,24,9,['a','b','c']);ell(g,32,17,12,9,['b','d','e']);for(let i=0;i<10;i++){const a=i/10*6.283;dot(g,32+Math.cos(a)*27,22+Math.sin(a)*12,i%2?'G':'Y')}return g})(),'a'));
 SPR.shipSmall=spr(outline((()=>{const g=grid(22,12);ell(g,11,7,10,4.5,['b','c','d']);ell(g,11,5,4,3.4,['b','d','e']);return g})(),'a'));
 SPR.shadow={};
}
function shadowSpr(w){if(!SPR.shadow[w]){const h=Math.max(3,w/3|0),c=canvasOf(w,h),g=c.getContext('2d');g.fillStyle='#000';for(let y=0;y<h;y++)for(let x=0;x<w;x++){const nx=(x+.5-w/2)/(w/2),ny=(y+.5-h/2)/(h/2);if(nx*nx+ny*ny<=1)g.fillRect(x,y,1,1)}SPR.shadow[w]=c}return SPR.shadow[w]}
function shadow(x,y,w,a=.3){const s=shadowSpr(Math.round(w));X.globalAlpha=a;X.drawImage(s,(x-s.width/2)|0,(y-s.height/2)|0);X.globalAlpha=1}
// ---------- son ----------
let AC=null,sound=true;
function beep(f,d,t='square',v=.05,f2){if(!sound)return;try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=t;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
// ---------- décor ----------
function rng(s){return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
function room(kind){// open : passage ouvert en haut ; ufo : OVNI écrasé au loin
 const key=kind;if(roomCache[key])return roomCache[key];
 const o=canvasOf(W,H),g=o.getContext('2d'),r=rng(11);
 const px=(c,x,y,w=1,h=1)=>{g.fillStyle=P[c];g.fillRect(x|0,y|0,w,h)};
 const blob=(cx,cy,rx,ry,ramp)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++){const nx=x/rx,ny=y/ry;if(nx*nx+ny*ny<=1){const d=nx*.5+ny*.8;px(d<-.4?ramp[2]:d>.45?ramp[0]:ramp[1],cx+x,cy+y)}}};
 // sol : herbe, terre, fleurs, cailloux
 px('g',0,0,W,H);
 for(let i=0;i<14;i++){const cx=40+r()*300,cy=80+r()*170,rx=10+r()*22,ry=5+r()*9;for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++){const d=(x/rx)**2+(y/ry)**2;if(d<1&&(d<.7||((x+y)&1)))px('j',cx+x,cy+y)}}
 for(let i=0;i<420;i++){const x=r()*W,y=56+r()*210;px(r()<.5?'q':'Q',x,y);if(r()<.4)px('q',x+1,y-1)}
 for(let i=0;i<70;i++){const x=30+r()*326|0,y=64+r()*190|0;px('q',x,y,1,2);px('q',x-1,y-1,1,2);px('q',x+1,y-1,1,2);px('Q',x,y-2)}
 for(let i=0;i<22;i++){const x=34+r()*316,y=70+r()*180,c=r()<.5?'F':'P';px(c,x,y);px(c,x+1,y);px(c,x,y+1);px(c,x+1,y+1);px('B',x,y)}
 for(let i=0;i<30;i++){const x=34+r()*316,y=70+r()*180;px('u',x,y+1,2,1);px('r',x,y,2,1)}
 // haut : ciel, collines lointaines, (OVNI écrasé), arbres
 px('S',0,0,W,30);for(let i=0;i<8;i++)px('L',r()*W,3+r()*14,20+r()*40,2);
 for(let x=0;x<W;x++){const h=8+Math.sin(x*.05)*4+Math.sin(x*.13)*2;px('V',x,30-h,1,h)}
 if(kind.includes('ufo')){g.save();g.translate(312,22);g.rotate(-.35);g.drawImage(SPR.shipSmall,-11,-6);g.restore();for(let i=0;i<10;i++)px('Q',300+r()*24,24+r()*4,2,1)}
 for(let x=0;x<W;x++){const h=6+Math.sin(x*.11+2)*3;px('v',x,34-h,1,h+24)}
 // troncs
 for(let i=0;i<22;i++){const x=r()*W|0,w=5+r()*6|0;px('N',x,14,w,42);px('n',x+1,14,w-3,42);for(let y=18;y<56;y+=5+(r()*4|0))px('N',x+1+(r()*(w-2)|0),y,1,2)}
 // feuillage du haut
 for(let i=0;i<46;i++){const x=r()*W,y=4+r()*20;blob(x,y,10+r()*10|0,6+r()*4|0,['1','v','V'])}
 // sous-bois au pied du mur du haut
 for(let x=0;x<W;x+=10){blob(x+r()*6,50+r()*6,8+r()*4|0,5+r()*2|0,['1','v','V'])}
 if(kind.includes('open'))g.drawImage(doorSprite(),DOOR.x0-8,8);
 // murs gauche / droite : végétation dense
 for(const side of[0,1]){const x0=side?W-28:0;
  for(let y=20;y<272;y+=7){blob(x0+14+(r()*8-4),y,10+r()*4|0,7+r()*3|0,['1','v','V'])}
  for(let i=0;i<10;i++){const vx=side?W-30+r()*6:24+r()*6;let x=vx;for(let y=56+r()*60;y<56+r()*200;y++){x+=Math.sin(y*.3)*.4;px('1',x,y);if(r()<.25){px('V',x+(side?-2:1),y,2,1)}}}}
 // ombre du mur du bas
 px('0',0,264,W,24);for(let x=0;x<W;x+=2){px('0',x+((x/2)%2),263);if(!(x%4))px('0',x,262)}
 return roomCache[key]=o}
// ---------- état ----------
const keys={},lastTap={};let mouse={x:192,y:160,in:false},btnL=false,btnR=false;
let hearts=1,stageIn=null,prMelee=null,armure=0,rollOpt=localStorage.getItem('gg_roll')==='1',timerOpt=localStorage.getItem('gg_timer')==='1';
let S={},state='title',T=0,shake=0,caption='',capT=0,coins=0,hasSpear=false;
const DIRS={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const KEYDIR={z:'up',w:'up',arrowup:'up',s:'down',arrowdown:'down',q:'left',a:'left',arrowleft:'left',d:'right',arrowright:'right'};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*clamp(t,0,1);
function dir4(dx,dy){return Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down')}
function say(t,d=3){caption=t;capT=d}
// ---------- entrées ----------
function toLocal(e){const b=cv.getBoundingClientRect();return{x:(e.clientX-b.left)/b.width*W,y:(e.clientY-b.top)/b.height*H}}
cv.addEventListener('mousemove',e=>{Object.assign(mouse,toLocal(e));mouse.in=true});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('mousedown',e=>{e.preventDefault();Object.assign(mouse,toLocal(e));mouse.b=e.button;if(state!=='play'){click();return}if(e.button===0)btnL=true;if(e.button===2)btnR=true});
addEventListener('mouseup',e=>{if(e.button===0)btnL=false;if(e.button===2)btnR=false});
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();
 if(e.repeat)return;keys[k]=performance.now();
 if(state==='play'&&S.stageN===2)st2.key(k);
 else if(state==='play'&&(S.stageN===3||S.stageN===4)){const d=KEYDIR[k];if(d){const now=performance.now();if(lastTap[d]&&now-lastTap[d]<250)roll(d);lastTap[d]=now}if(k===' ')jump()}
 else if(state==='play'){const d=KEYDIR[k];if(d){const now=performance.now();if(lastTap[d]&&now-lastTap[d]<250)roll(d);lastTap[d]=now}if(k===' ')jump()}
 else if(k===' '||k==='enter'||k==='escape')click()});
addEventListener('keyup',e=>{delete keys[e.key.toLowerCase()]});
addEventListener('blur',()=>{for(const k in keys)delete keys[k];btnL=false;btnR=false});
function click(){if(SCREENS[state]&&SCREENS[state].click){SCREENS[state].click();return}
 if(state==='title'){startChapter(0)}
 else if(state==='story'){startStage()}
 else if(state==='intro'&&T>.4){state='play';T=0}
 else if(state==='dead'&&T>.8){restartStage()}
 else if(state==='ready'&&T>1.5){chapterDone()}
 else if(state==='end'&&T>1){state='title';T=0}}
function restartStage(){if(stageIn){coins=stageIn.coins;hearts=stageIn.hearts;armure=0;stats.coins=stageIn.sc}if(S.map){C1.restart();return}const n=S.stageN||1;if(n===2)st2.start();else if(n===3)st3.start();else if(n===4)st4.start();else startStage(S.kind)}
document.getElementById('skip').onclick=()=>startChapter(0);
document.getElementById('ch1').onclick=()=>startChapter(1);
document.getElementById('ch2').onclick=()=>startChapter(2);
document.getElementById('tree').onclick=()=>ouvrirArbre();
document.getElementById('reset').onclick=()=>{if(confirm('Tout remettre à zéro : pièces, achats, compagnon, cœurs, records et bestiaire ?')){if(typeof AR!=='undefined')AR.on=false;coins=0;bought.clear();mains=null;equip=['pierre','lance'];mel=loin=lan=feu=brs=null;saveGame();try{localStorage.removeItem('gg_best')}catch(e){}if(window.GGB)GGB.raz();rollOpt=false;localStorage.setItem('gg_roll',0);rollBtn.textContent='Roulade (test) : non';choixGG=choixArbre=ouverte=null;stats={coins:0,kills:0,deaths:0,secret:false,comp:false,t0:0,time:0};stageIn=null;pause=null;S={};hasSpear=false;armure=0;prMelee=null;CH=CHAPTERS[0];hearts=maxHearts();state='title';T=0;say('Nouvelle partie : tout est remis à zéro.',3)}};
document.getElementById('prog').onclick=()=>{state='prog';T=0;caption=''};
const rollBtn=document.getElementById('roll'),timerBtn=document.getElementById('timer');
rollBtn.onclick=()=>{rollOpt=!rollOpt;localStorage.setItem('gg_roll',rollOpt?1:0);rollBtn.textContent='Roulade (test) : '+(rollOpt?'oui':'non')};
timerBtn.onclick=()=>{timerOpt=!timerOpt;localStorage.setItem('gg_timer',timerOpt?1:0);timerBtn.textContent='Minuteur : '+(timerOpt?'oui':'non')};
rollBtn.textContent='Roulade (test) : '+(rollOpt?'oui':'non');timerBtn.textContent='Minuteur : '+(timerOpt?'oui':'non');
document.getElementById('best').onclick=()=>{if(window.GGB&&GGB.ouvrir)GGB.ouvrir();else say('Le bestiaire n\'est pas encore installé.',2)};
document.getElementById('st1').onclick=()=>{CH=CHAPTERS[0];startStage()};
document.getElementById('st2').onclick=()=>{CH=CHAPTERS[0];prMelee=prMelee||'baton';st2.start()};
document.getElementById('st3').onclick=()=>{CH=CHAPTERS[0];prMelee=prMelee||'baton';st3.start()};
document.getElementById('stM').onclick=()=>{CH=CHAPTERS[0];prMelee=prMelee||'baton';startStage('marais')};
document.getElementById('stC').onclick=()=>{CH=CHAPTERS[0];prMelee=prMelee||'baton';startStage('carriere')};
document.getElementById('dev').onclick=()=>window.open('bestiaire/index.html','_blank');
document.getElementById('frise').onclick=()=>window.open('https://poubellemac.github.io/GaFab/gron-gron/frise-des-ages/','_blank');
document.getElementById('st4a').onclick=()=>{CH=CHAPTERS[0];hasSpear=false;prMelee='massue';st4.start()};
document.getElementById('st4b').onclick=()=>{CH=CHAPTERS[0];hasSpear=true;prMelee='baton';st4.start()};
document.getElementById('snd').onclick=e=>{sound=!sound;e.target.textContent='Son : '+(sound?'oui':'non')};
const pl=()=>0;
// ---------- actions de Gron Gron ----------
function moveDir(){let best=null,bt=0;for(const k in keys)if(KEYDIR[k]&&keys[k]>bt){bt=keys[k];best=KEYDIR[k]}return best}
// Sans l'achat « diagonale », deux touches = la dernière appuyée ; si un mur ou un rocher l'arrête, l'autre touche prend le relais (v14.5 : Gron Gron ne se fige plus)
function moveVec(){let x=0,y=0;for(const k in keys){const d=KEYDIR[k];if(d){x+=DIRS[d][0];y+=DIRS[d][1]}}x=clamp(x,-1,1);y=clamp(y,-1,1);if(x&&y&&(!can('diag')||S.four)){const d=moveDir();if(d){const[a,b]=DIRS[d],autre=a?[0,y]:[x,0];[x,y]=S.hero&&bute(S.hero,a,b)?autre:[a,b]}}const l=Math.hypot(x,y);return l?[x/l,y/l]:null}
// ce sens est-il bouché ? On essaie un petit pas. Le rocher qui cache un passage compte comme libre : il faut pouvoir le pousser.
function bute(h,a,b){if(S.rocks&&S.rocks.some(k=>k.grave&&Math.hypot(k.x-h.x-a*4,k.y-h.y-b*4)<k.r+7))return false;const o={x:h.x+a*3,y:h.y+b*3};resoud(o);return(o.x-h.x)*a+(o.y-h.y)*b<1.2}
function jump(){const h=S.hero;if(!h||h.roll>0||S.noJump)return;
 if(!h.air){const m=moveVec();[h.jvx,h.jvy]=m&&h.stop<=0?[m[0]*spd(),m[1]*spd()]:[0,0];h.air=true;h.dbl=false;h.vz=128;beep(330,.12,'square',.04,520)}
 else if(!h.dbl&&can('dbl')){h.dbl=true;h.vz=128;beep(440,.12,'square',.04,700);puff(h.x,h.y-h.z,'Q',4)}}
function roll(d){const h=S.hero;if(!h||h.air||S.noJump||!can('roulade'))return;const again=h.roll>0&&can('rdbl')&&!h.r2;if(h.rcd>0&&!again)return;h.r2=again;h.roll=.25;h.rcd=.55;h.face=d;[h.rvx,h.rvy]=DIRS[d].map(v=>v*190);beep(160,.15,'triangle',.05,90)}
function puff(x,y,c,n=6){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=20+Math.random()*40;S.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:.4,c})}}
// collisions avec les rochers
function pushOut(o,r){for(const k of S.rocks){const dx=o.x-k.x,dy=o.y-k.y,d=Math.hypot(dx,dy)||1;if(d<k.r+r){o.x=k.x+dx/d*(k.r+r);o.y=k.y+dy/d*(k.r+r)}}}
// ---------- murs et rochers ensemble (v14.5) ----------
// S.murs(o) remet o dans la salle (portes et bord de l'eau compris) ; S.durs = obstacles du décor qui n'arrêtent que Gron Gron.
// On recommence jusqu'à ce que murs et rochers soient d'accord : avant, le mur poussait d'un côté, le rocher de l'autre, et Gron Gron restait coincé.
const mursSalle=o=>{o.x=clamp(o.x,FL.x0,FL.x1);o.y=clamp(o.y,FL.y0,FL.y1)};
const dursDe=()=>S.durs?[...S.rocks||[],...S.durs]:S.rocks||[];
function resoud(o,r=7){const murs=S.murs||mursSalle,L=dursDe();murs(o);for(let i=0;i<10;i++){let touche=false;for(const k of L){let dx=o.x-k.x,dy=o.y-k.y,d=Math.hypot(dx,dy);if(d>=k.r+r-.01)continue;touche=true;if(d<.5){dx=o.x<192?1:-1;dy=.3;d=1.05}o.x=k.x+dx/d*(k.r+r);o.y=k.y+dy/d*(k.r+r)}murs(o);if(!touche)break}}
// Gron Gron pousse droit sur un rocher : il glisse autour, du côté où il y a la place
function contourne(h,vx,vy,x0,y0,dt){const v=Math.hypot(vx,vy);if(!v||h.air||h.roll>0)return;const a=vx/v,b=vy/v;if((h.x-x0)*a+(h.y-y0)*b>v*dt*.35)return;
 const k=dursDe().find(k=>!k.grave&&Math.hypot(k.x-h.x,k.y-h.y)<k.r+8.5&&(k.x-h.x)*a+(k.y-h.y)*b>0);if(!k)return;
 // deux côtés possibles : le plus court, sauf si un mur ou un autre rocher le bouche
 const c=(h.x-k.x)*-b+(h.y-k.y)*a,s=c<0?-1:1,R=k.r+8,libre=s=>{const o={x:k.x-b*s*R,y:k.y+a*s*R},p={...o};resoud(o);return Math.hypot(o.x-p.x,o.y-p.y)<2},t=libre(s)?s:libre(-s)?-s:0;
 if(t){h.x-=b*t*v*.7*dt;h.y+=a*t*v*.7*dt;resoud(h)}}
// ---------- chapitres, capacités, statistiques, sauvegarde ----------
const CHAPTERS={},SCREENS={};let CH=null;
let stats={coins:0,kills:0,deaths:0,secret:false,comp:false,t0:0,time:0};
// mains = les 2 armes portées [clic gauche, clic droit] (noms de l'arbre), au choix parmi toutes celles qui sont acquises (Gaël, 26/12).
// equip, mel, loin, lan, feu, brs : ancien rangement, encore écrit dans la sauvegarde pour les vieilles versions ; tenir(i) y pose l'arme du clic i.
let bought=new Set(),mains=null,equip=['pierre','lance'],mel=null,loin=null,lan=null,feu=null,brs=null;
function loadGame(){try{const s=JSON.parse(localStorage.getItem('gg_save')||'{}');coins=s.coins||0;bought=new Set(s.bought||[]);if(Array.isArray(s.equip))equip=s.equip;mel=s.mel||null;loin=s.loin||null;lan=s.lan||null;feu=s.feu||null;brs=s.brs||null;mains=Array.isArray(s.mains)?s.mains.slice(0,2):null}catch(e){}}
function saveGame(){if(typeof AR!=='undefined'&&AR.on)return;try{rangeMains();localStorage.setItem('gg_save',JSON.stringify({coins,bought:[...bought],mains,equip,mel,loin,lan,feu,brs}))}catch(e){}}
function startChapter(id){pause=null;CH=CHAPTERS[id];stats={coins:0,kills:0,deaths:0,secret:false,comp:false,t0:performance.now(),time:0};hearts=maxHearts();armure=0;caption='';applySkin();CH.begin()}
function goNext(from){(CH.next[from]||CH.next.default)()}
function chapterDone(){stats.time=(performance.now()-stats.t0)/1000;hearts=maxHearts();armure=0;saveBest();saveGame();state='stats';T=0;caption=''}
// ---------- monnaie : une seule sorte de pièce, seul le nombre compte (Gaël, 25/12) ----------
// Dans l'histoire, une pièce représente la peau de l'animal, ou ce qu'on peut en vendre. Affichage : 950, 1K, 22,5K, 3M (arrondi en dessous).
function court(n){n=Math.max(0,Math.round(n));const f=(v,u)=>String(Math.floor(v*10+1e-6)/10).replace('.',',')+u;return n<1e3?String(n):n<1e6?f(n/1e3,'K'):f(n/1e6,'M')}
const prixTxt=n=>court(n)+(n>1?' pièces':' pièce');
// dessine une somme avec une pièce devant ; align 'left' ou 'center'. Rend la largeur.
function drawCoins(n,x,y,c='w',align='left'){const t=court(n),w=10+t.length*8;if(align==='center')x-=w/2;X.drawImage(SPR.coin[0],x|0,y-1);txt(t,(x|0)+10,y,c,8,'left');return w}
function gainCoin(v=1){coins+=v;stats.coins+=v}
function kill(id){stats.kills++;if(id)try{window.GGB&&GGB.tue(id)}catch(e){}}
function seen(id){try{window.GGB&&GGB.vu(id)}catch(e){}}
// réglage d'un ennemi lu dans le bestiaire (bestiaire/donnees.js), avec une valeur par défaut si le fichier manque
// RÈGLE ABSOLUE (v12.2) : un ennemi qui apparaît reste immobile et inoffensif pendant « apparition » s (1 s, bestiaire),
// et n'apparaît jamais à moins de SPAWN_MIN px (2,5 GG) de Gron Gron.
const SPAWN_MIN=60;
function APP(e){return BP(e.id||'?','apparition',1)}
function farFrom(x,y){const h=S&&S.hero;return !h||Math.hypot(x-h.x,y-h.y)>=SPAWN_MIN}
function calmDraw(o){if(o.e&&o.e.calm>0){X.save();X.globalAlpha=(T*8|0)%2?.35:.75;o.d();X.restore()}else o.d()}
function BP(id,k,d){try{if(window.GGB&&GGB.p){const v=GGB.p(id,k);if(v!==undefined&&v!==null&&v!==''&&!isNaN(v))return +v}}catch(e){}return d}
// ---------- cœurs ----------
// 1 cœur au départ, +1 par achat dans l'arbre (100 pièces), +1 au stage secret du chapitre 1 ; 3 au maximum.
// Le cœur du char (chapitre 4) s'ajoute par-dessus : 4 au maximum.
const coeursBase=()=>Math.min(3,1+['coeur1','coeur2','coeurS'].filter(b=>bought.has(b)).length);
const maxHearts=()=>coeursBase()+(bought.has('coeurChar')?1:0);
// début de stage : on note les pièces et les cœurs ; à la mort, on revient à ces valeurs
function enterStage(){stageIn={coins,hearts,armure,sc:stats.coins};if(S)S.inv=0;saveGame();rangeMains()}
function hurtHero(d=1){const h=S.hero;if(state!=='play'||!h||S.inv>0)return;if(h.roll>0&&can('rimm'))return;if(armure>0){const a=Math.min(armure,d);armure-=a;d-=a;if(d<=0){S.inv=1.2;shake=.15;beep(320,.2,'square',.06,140);puff(h.x,h.y-8,'c',8);say(armure?'La protection tient encore : '+armure+' cœur bleu.':'La protection a cassé, mais elle a pris le coup !',2);return}}hearts-=d;if(hearts<=0){hearts=0;die();return}S.inv=1.2;shake=.2;beep(220,.25,'square',.06,90);puff(h.x,h.y-8,'B',6);say('Aïe ! Il reste '+hearts+' cœur'+(hearts>1?'s':'')+'.',1.2)}
function heartAt(x,y,full){const c=full?P.B:P.u;X.fillStyle=P.o;X.fillRect(x,y+1,7,3);X.fillRect(x+1,y,2,6);X.fillRect(x+4,y,2,6);X.fillRect(x+2,y+5,3,2);
 X.fillStyle=c;X.fillRect(x+1,y+1,2,3);X.fillRect(x+4,y+1,2,3);X.fillRect(x+2,y+3,3,2);X.fillRect(x+3,y+5,1,1);if(full){X.fillStyle=P.w;X.fillRect(x+1,y+1,1,1)}}
// numéro de version : juste sous les cœurs, pour ne plus être écrit par-dessus
const drawVer=()=>txt(VER,W-4,13,'w',8,'right');
function drawHearts(xr){const n=maxHearts();for(let i=0;i<n;i++)heartAt(xr-(n-i)*9,2,i<hearts);for(let i=0;i<armure;i++)armureCoeur(xr-(n+i+1)*9,2)}
// ---------- records par chapitre (gardés dans le navigateur) ----------
const OBJ={0:[['time','Finir en moins de 5 min',s=>s.time<=300],['coins','Ramasser 25 pièces',s=>s.coins>=25],['secret','Trouver le passage secret',s=>s.secret],['anach','Anachronie : arme d\'une autre époque',s=>false]],
 1:[['time','Finir en moins de 12 min',s=>s.time<=720],['coins','Ramasser 60 pièces',s=>s.coins>=60],['secret','Trouver le stage secret',s=>s.secret],['comp','Trouver le compagnon',s=>s.comp],['anach','Anachronie : arme d\'une autre époque',s=>false]]};
function loadBest(){try{return JSON.parse(localStorage.getItem('gg_best')||'{}')}catch(e){return{}}}
function saveBest(){const B=loadBest(),id=CH?CH.id:0,b=B[id]||{obj:{}};b.done=1;b.time=b.time?Math.min(b.time,stats.time):stats.time;b.coins=Math.max(b.coins||0,stats.coins);b.secret=b.secret||stats.secret;b.comp=b.comp||stats.comp;
 for(const[k,,f]of OBJ[id]||[])if(f(stats))b.obj[k]=1;B[id]=b;try{localStorage.setItem('gg_best',JSON.stringify(B))}catch(e){}}
// capacités : seulement ce qui est acheté dans l'arbre, tout de suite, même au prologue
// prologue : 1 seul saut, pas de roulade (sauf option de test), diagonales prêtées
const PROLOGUE_CAN=['diag'];
// rejouer le prologue une fois fini : Gron Gron garde ce qu'il a acheté (armes, bonus)
const prologueReplay=()=>!!(loadBest()[0]||{}).done;
function can(a){if(a==='roulade'&&rollOpt)return true;return bought.has(a)||!!(CH&&CH.id===0)&&PROLOGUE_CAN.includes(a)}
// cailloux en l'air en même temps : 1 au départ, +1 par achat (2, 3, 4 cailloux)
const nb=L=>L.filter(b=>can(b)).length;
// prologue : toujours un seul projectile à la fois, même avec d'anciens achats (Gaël, 25/12)
const maxStones=()=>CH&&CH.id===0?1:ARCS.includes(jetId())?quiver():Math.min(WP(jetId(),'nombre_max',4),WP(jetId(),'nombre',1)+nb(jetId()==='caillou'?['c2','c3','c4']:['k2','k3','k4'])),stoneOk=()=>S.stones.filter(s=>!CH.id||s.k===jetId()).length<maxStones();
// ---------- réglages des armes : lus dans l'onglet Armes du bestiaire (BP('arme_…')), valeurs par défaut sinon ----------
// [dégâts, portée (en GG = 24 px), vitesse (× 70 px/s), cadence (s)]
const RW={caillou:[1,5.3,2.3,.35],couteaux:[3,7.2,2.3,.35],fronde:[4,8.5,3,.4],sarbacane:[4,9,4,.4],arc:[8,10,4,.45],arc_composite:[10,11.5,4.5,.4],arc_long_yumi:[13,15,5,.6],arbalete:[20,16,6,1],
 boomerang:[8,7,3.4,.4],hache_de_jet:[10,6.5,3.6,.5],tomahawk:[13,9,4.2,.5],shuriken:[7,10,5,.4],disque_laser:[20,30,5.5,.5]};
// armes de jet (S.jets) : nombre en l'air ; elles ont leur propre vol (jetStep)
const JN={boomerang:1,hache_de_jet:2,tomahawk:2,shuriken:6,disque_laser:2};
// armes de loin qu'on peut « prendre en main » dans l'arbre : achat -> fiche
const LOIN={couteaux:'couteaux',fronde:'fronde',sarbacane:'sarbacane',arc:'arc',arc_comp:'arc_composite',arc_long:'arc_long_yumi',arbalete:'arbalete',boomerang:'boomerang',hache_de_jet:'hache_de_jet',tomahawk:'tomahawk',shuriken:'shuriken',disque_laser:'disque_laser'};
const loinId=()=>loin==='caillou'?'caillou':loin&&can(loin)?LOIN[loin]||null:null;
// arme de jet en main (chapitres seulement ; au prologue, Gron Gron garde ses cailloux, couteaux…)
const jetMain=()=>{const l=loinId();return JN[l]&&CH&&CH.id?l:null};
const MW={baton:[1,1.5,0,.36],massue:[3,1.5,0,.4],massue_dents:[5,1.5,0,.4],hache:[6,1.6,0,.3],marteau:[12,1.7,0,.45],
 poignard_en_os:[5,1.3,0,.22],poignard_de_bronze:[6,1.3,0,.2],epee_de_bronze:[12,1.8,0,.35],katana:[15,1.9,0,.28],
 epee_viking:[20,1.9,0,.4],epee_de_chevalier:[30,2.2,0,.5],taser:[32,1.5,0,.6],cyberattaque:[35,5,0,1.2],
 canon_a_micro_ondes:[42,7,0,.8],arme_sonique:[50,6,0,.9],lame_laser:[75,2.4,0,.3],os_et_dents_de_dinos:[7,1.7,0,.4],
 masse_d_armes:[12,1.6,0,.42],fleau_d_armes:[15,2.2,0,.55],fouet:[13,3.5,0,.45],fouet_electrique:[22,4,0,.45],
 hache_de_guerre:[13,1.8,0,.4],tronconneuse:[4,1.5,0,.12],marteau_de_guerre:[17,1.8,0,.6],marteau_a_energie:[26,2,0,.65]};
// armes de contact : largeur du coup en degrés (180 sinon ; 360 = tout autour) ; étourdissement d'origine [durée, rayon en GG]
const MA={poignard_en_os:120,poignard_de_bronze:120,epee_de_chevalier:200,taser:60,cyberattaque:360,canon_a_micro_ondes:30,arme_sonique:90,lame_laser:200,fleau_d_armes:360,fouet:50,fouet_electrique:50,tronconneuse:90},ME={marteau:[1,2],taser:[2,0],cyberattaque:[3,0],arme_sonique:[2,0],fouet_electrique:[1,0],marteau_de_guerre:[1,2],marteau_a_energie:[1.5,3]};
const LW={lance:[6,8,3.3,.5],propulseur:[12,16,4.5,.5]};
const WP=(id,k,d)=>BP('arme_'+id,k,d);
const WK=['degats','portee','vitesse','cadence'];
const wv=(T,id,i)=>WP(id,WK[i],T[id][i]);
// arcs et arbalète : ils tirent les flèches du carquois (1 avec l'arc, puis q2 à q5). Carquois vide : Gron Gron reprend son arme de jet d'avant.
const ARCS=['arc','arc_composite','arc_long_yumi','arbalete'];
const arcId=()=>loinId()?(ARCS.includes(loinId())?loinId():null):can('arbalete')?'arbalete':can('arc_long')?'arc_long_yumi':can('arc_comp')?'arc_composite':can('arc')?'arc':null;
const speciale=l=>!!(JN[l]||TIRS[l]);// arme de loin qui a son propre vol
const lanceurId=()=>loinId()&&!speciale(loinId())&&!ARCS.includes(loinId())?loinId():can('sarbacane')?'sarbacane':can('fronde')?'fronde':can('couteaux')?'couteaux':'caillou';
const rangedId=()=>arcId()||lanceurId();
// arme des projectiles simples (S.stones) : dans les chapitres, les flèches sont à part (S.arrows) ; au prologue, elles reviennent toutes seules
const jetId=()=>CH&&CH.id?lanceurId():rangedId();
const quiver=()=>1+nb(['q2','q3','q4','q5']);
const arrowsLeft=()=>quiver()-(S.arrows||[]).length-(S.pet&&S.pet.fl||0);
// arme de contact portée : celle choisie dans l'arbre (« Prendre en main »), sinon la dernière achetée. Achat et fiche ont le même nom, sauf la massue à dents.
const meleeAchat=a=>a==='dents'?'massue_dents':a!=='baton'&&MW[a]?a:null;
const meleeId=()=>{if(mel==='baton')return'baton';if(mel&&can(mel)&&meleeAchat(mel))return meleeAchat(mel);let r='massue';for(const a of bought)if(meleeAchat(a)&&can(a))r=meleeAchat(a);return r};
const lanceId=()=>lan&&can(lan)&&LW[lan]?lan:lan&&can(lan)&&TIRS[lan]&&CH&&CH.id?lan:can('propulseur')?'propulseur':'lance';
const spd=()=>70*(1+.01*nb(['v1','v2','v3','v4','v5'])),stoneRange=(k=jetId())=>wv(RW,k,1)*24,stoneDmg=(k=jetId())=>wv(RW,k,0),stoneCd=()=>wv(RW,jetId(),3),stoneSpd=(k=jetId())=>wv(RW,k,2)*70,coinR=()=>12;
// aimant (arbre de Gron Gron) : attire les pièces dans une zone autour de lui, 5 % de la largeur de l'écran par niveau
const AIMANT_V=170,aimantR=()=>nb(['aim1','aim2','aim3','aim4','aim5'])*.05*W;
function aimantPieces(h,dt,dy=0){const R=aimantR();if(!R)return;for(const c of S.coinsOnFloor){if(c.got)continue;const x=h.x-c.x,y=h.y-dy-c.y,d=Math.hypot(x,y);if(d<1||d>R+coinR())continue;
 const p=Math.min(d,AIMANT_V*dt);c.x+=x/d*p;c.y+=y/d*p;if(dy){c.vy=0;c.rest=0}}}
const lanceDmg=(k=lanceId())=>wv(LW,k,0),lanceRange=(k=lanceId())=>wv(LW,k,1)*24,lanceSpd=()=>wv(LW,lanceId(),2)*70;
// ---------- stun dégâts : un ennemi touché est ralenti (réglage par ennemi dans le bestiaire ; 0 pour les boss) ----------
// coupArme = l'arme qui frappe (lance ou arme de contact) ; vide = l'arme de jet. Elle peut étourdir (armurerie : etourdi, force, durée)
let coupArme=null,coupJet=null;// coupJet = la pierre, le couteau ou la fléchette qui touche
function ralentir(e,k,t){e.slowK=e.slowT>0?Math.max(e.slowK||0,k):k;e.slowT=Math.max(e.slowT||0,t)}
function etourdir(e,w){const d=WP(w,'etourdi_duree',ME[w]?ME[w][0]:1);ralentir(e,Math.min(1,WP(w,'etourdi_force',100)/100),d);e.dazed=d}
function stun(e,id){if(coupArme==='poison')return;const w=coupArme||coupJet||jetId();if(w==='sarbacane'){e.psn=WP('sarbacane','poison_duree',3);e.psnC=1}const k=BP(id,'stun',e.boss?0:50);if(k>0){ralentir(e,Math.min(1,k/100),BP(id,'stun_duree',.3));if(WP(w,'etourdi',ME[w]?1:0)>0)etourdir(e,w)}}
// à appeler après le déplacement d'un ennemi : réduit le chemin parcouru pendant le ralenti
function slowFix(e,x0,y0,dt){if(e.slowT>0){e.slowT-=dt;const f=1-e.slowK;e.x=x0+(e.x-x0)*f;e.y=y0+(e.y-y0)*f}}
// tir : la pierre part et le bras fait un petit geste
function throwStone(h,s){S.stones.push(s);h.thr0=performance.now();h.tang=Math.atan2(s.vy,s.vx)}
function drawArm(h,ox,oy,flip){if(!h.thr0)return;const k=(performance.now()-h.thr0)/250;if(k>=1)return;let a=h.tang;if(flip)a=Math.PI-a;
 const back=Math.cos(a)<0?-1:1,sw=(k<.35?-1.3*(k/.35):-1.3+1.7*((k-.35)/.65))*back;
 X.save();X.translate(ox,oy);X.rotate(a+sw);X.fillStyle=P.o;X.fillRect(0,-2,12,4);X.fillStyle=P.k;X.fillRect(1,-1,9,2);X.fillStyle=P.K;X.fillRect(9,-1,2,2);X.restore()}
// ---------- ARMES DES CHAPITRES : 2 armes portées (clic gauche / clic droit), choisies dans l'arbre ----------
const RNAME={caillou:'Cailloux',couteaux:'Couteaux',fronde:'Fronde',sarbacane:'Sarbacane',arc:'Arc',arc_composite:'Arc comp.',arc_long_yumi:'Arc long',arbalete:'Arbalète',boomerang:'Boomerang',hache_de_jet:'Hache jet',tomahawk:'Tomahawk',shuriken:'Shuriken',disque_laser:'Disque'},MNAME={baton:'Bâton',massue:'Massue',massue_dents:'Massue dents',hache:'Hache polie',marteau:'Marteau',
 poignard_en_os:'Poign. os',poignard_de_bronze:'Poign. brz',epee_de_bronze:'Épée brz.',katana:'Katana',epee_viking:'Ép. viking',
 epee_de_chevalier:'Épée chev.',taser:'Taser',cyberattaque:'Cyberatt.',canon_a_micro_ondes:'Micro-onde',arme_sonique:'Sonique',
 lame_laser:'Lame laser',os_et_dents_de_dinos:'Gourdin os',masse_d_armes:'Masse',fleau_d_armes:'Fléau',fouet:'Fouet',
 fouet_electrique:'Fouet él.',hache_de_guerre:'H. guerre',tronconneuse:'Tronçonn.',marteau_de_guerre:'Mart. gu.',marteau_a_energie:'Mart. én.'};
const WNAME={pierre:()=>RNAME[speciale(loinId())?loinId():rangedId()],lance:()=>{const l=lanceId();return TIRS[l]?TIRS[l].n:JAVELOTS[l]?JAVELOTS[l][4]:l==='propulseur'?'Lance+prop.':'Lance'},feu:()=>feuId()?TIRS[feuId()].n:'Explosif',bras:()=>TIRS[brasId()].n,massue:()=>MNAME[meleeId()],null:()=>'-'};
const owns=w=>w==='pierre'||(w==='feu'?!!feuId():w==='bras'?prologueReplay():bought.has(w));
// ----- les deux clics -----
const GENRE_W={loin:'pierre',mel:'massue',lan:'lance',feu:'feu',brs:'bras'},TRONC_LOIN=['couteaux','fronde','sarbacane','arc','arc_comp','arc_long','arbalete'];
// genre d'une arme de l'arbre : loin, mel (contact), lan (lances), feu (explosifs), brs (bras alien) ; null = pas une arme qu'on porte (lampe, carquois, amélioration)
const genreDe=id=>id==='caillou'?'loin':id==='baton'?'mel':ARMES[id]&&ARMES[id].g||null;
const portable=id=>!!id&&!!genreDe(id)&&aLui(id);
// les armes des deux clics ; un clic sans arme valable prend la meilleure de base : à gauche l'arme de jet, à droite la lance, sinon la massue
function lesMains(){if(!mains)mains=equip.map(w=>w==='pierre'?loin:w==='lance'?lan:w==='massue'?mel:w==='feu'?feuId():w==='bras'?brasId():null);
 const M=[0,1].map(i=>portable(mains[i])?mains[i]:null),L=[TRONC_LOIN.filter(a=>bought.has(a)).pop()||'caillou','caillou'],D=[bought.has('propulseur')?'propulseur':'lance',[...bought].filter(a=>genreDe(a)==='mel').pop(),'baton'];
 if(M[1]&&M[1]===M[0])M[1]=null;for(const i of[0,1])if(!M[i])M[i]=(i?D:L).find(a=>portable(a)&&a!==M[1-i])||null;return M}
// pose l'arme du clic i : les fonctions loinId, meleeId, lanceId, feuId et brasId parlent alors de cette arme
function tenir(i){const id=lesMains()[i],g=id&&genreDe(id);if(g==='loin')loin=id;else if(g==='mel')mel=id;else if(g==='lan')lan=id;else if(g==='feu')feu=id;else if(g==='brs')brs=id;return g?GENRE_W[g]:null}
function rangeMains(){const M=lesMains();if(!M.some(a=>genreDe(a)==='loin'))loin=null;const d=tenir(1),g=tenir(0);equip=[g||'pierre',d||'lance']}
// genre de l'arme du clic i, posée en main (voir tenir). Au prologue, Gron Gron n'a que ses armes de l'histoire.
const slotW=i=>tenir(i);
// met une arme acquise sur le clic i ; si elle était sur l'autre clic, les deux armes s'échangent
function porte(id,i){if(!portable(id))return false;const M=lesMains();if(M[1-i]===id)mains[1-i]=M[i];mains[i]=id;saveGame();return true}
// arme qu'on vient d'acheter : elle remplace celle du même genre déjà portée (d'abord celle dont elle descend dans l'arbre)
function porteAchat(id,avant){const g=genreDe(id);if(!g)return;const pere=[0,1].filter(i=>{for(let p=ARMES[id].p;p;p=ARMES[p].p)if(p===avant[i])return true;return false}),i=[...pere.filter(i=>genreDe(avant[i])===g),...[0,1].filter(i=>genreDe(avant[i])===g)][0];
 if(i!==undefined)mains[i]=id;else if(!avant[1]||avant[1]==='baton'||g==='lan'&&avant[1]==='massue')mains[1]=id}
// ----- lances jetées : chacune la sienne, on peut en porter deux différentes ; S.lances = celles qui volent ou sont au sol -----
const lanceEnMain=k=>!(S.lances||[]).some(s=>s.k===k)&&!(S.pet&&S.pet.spear===k);
// ramasser (Gaël, 26/12) : on touche l'arme sur toute sa longueur, dès qu'on passe à côté. a = angle du dessin au sol, de x0 à x1.
const RAMASSE=15;
function touche(h,x,y,a,x0,x1){const c=Math.cos(a),s=Math.sin(a);return[h.y,h.y-8].some(hy=>{const t=clamp((h.x-x)*c+(hy-y)*s,x0,x1);return Math.hypot(h.x-x-c*t,hy-y-s*t)<RAMASSE})}
const angleSol=sp=>sp.ang-.9*Math.sign(Math.cos(sp.ang)||1);
// visée : vers la souris, à 360°, dès le début du jeu
const viser=(dx,dy)=>{const l=Math.hypot(dx,dy)||1;return[dx/l,dy/l]};
function aimDir(h){let dx=mouse.x-h.x,dy=mouse.y-(h.y-10);if(Math.hypot(dx,dy)<4)[dx,dy]=DIRS[h.face];const[fx,fy]=viser(dx,dy);h.face=dir4(fx,fy);return[fx,fy]}
const MASSUE_R=36;
// l'ennemi est-il dans la largeur du coup ? (A en degrés ; collé à Gron Gron, il est toujours touché s'il est devant)
function dansCoup(dx,dy,d,fx,fy,A,r){const s=dx*fx+dy*fy;if(A>=360)return true;if(A===180||d<r+12)return s>=-2;return s>=Math.cos(A*Math.PI/360)*d-r*.7}
// ondes : pas de lame, un effet qui part de Gron Gron
const ONDES={cyberattaque:'3',canon_a_micro_ondes:'#ff8a3c',arme_sonique:'#8fd8ff'};
function meleeSon(m){if(m==='tronconneuse')beep(95+Math.random()*25,.11,'sawtooth',.035,80);else if(m==='lame_laser')beep(320,.16,'sawtooth',.03,140);else if(ONDES[m])beep(m==='arme_sonique'?90:700,.3,'sine',.07,m==='arme_sonique'?400:200);
 else if(m==='taser'||m==='fouet_electrique')beep(1400,.09,'square',.03,500);else if(m==='fouet')beep(1100,.07,'square',.04,150);else beep(/marteau|masse|fleau/.test(m)?140:/poignard|katana|epee/.test(m)?420:200,.12,'triangle',.06,80)}
function chFire(h,targets,hit){if(h.cd>0||(h.roll>0&&!can('rtir'))||S.noShoot)return;
 for(let i=0;i<2;i++){if(!(i?btnR:btnL))continue;const w=slotW(i);if(!w)continue;const tr=tirId(w);if(w==='lance'&&!tr&&!lanceEnMain(lanceId()))continue;const[fx,fy]=aimDir(h),ang=Math.atan2(fy,fx);h.thr0=performance.now();h.tang=ang;
  const arc=w==='pierre'&&arcId(),jm=w==='pierre'&&jetMain();
  if(tr){if(tirer(h,tr,fx,fy,ang))return;continue}
  if(jm){S.jets=S.jets||[];if(S.jets.filter(j=>j.k===jm).length>=WP(jm,'nombre',JN[jm]))continue;const v=wv(RW,jm,2)*70,nv=jm==='shuriken'?3:1;
   for(let j=0;j<nv;j++){const a=ang+(j-(nv-1)/2)*.22;S.jets.push({x:h.x+fx*8,y:h.y-6+fy*6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dist:0,b:0,rot:a,k:jm,hits:new Set()})}
   h.cd=wv(RW,jm,3);if(!h.air)h.stop=can('marche')?0:.2;if(jm==='disque_laser')beep(900,.15,'sawtooth',.03,300);else beep(jm==='shuriken'?1200:450,.1,'triangle',.05,jm==='shuriken'?700:250);return}
  if(arc&&arrowsLeft()>0){const v=wv(RW,arc,2)*70;(S.arrows=S.arrows||[]).push({x:h.x+fx*8,y:h.y-6+fy*6,vx:fx*v,vy:fy*v,dist:0,fly:true,ang,k:arc});h.cd=wv(RW,arc,3);if(!h.air)h.stop=can('marche')?0:.2;beep(arc==='arbalete'?220:500,.08,'triangle',.06,arc==='arbalete'?90:900)}
  else if(w==='pierre'){if(!stoneOk())continue;const v=stoneSpd();const k=jetId(),nv=k==='fronde'?1+(can('f2')?1:0)+(can('f3')?1:0):1;for(let j=0;j<nv;j++){const a=ang+(j-(nv-1)/2)*.2;S.stones.push({x:h.x+fx*8,y:h.y-4+fy*6,z:0,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dist:0,b:0,k})}/* fronde 2 et 3 : 2 ou 3 pierres d'un coup, en éventail */h.cd=stoneCd();if(!h.air)h.stop=can('marche')?0:.2;beep(700,.05,'square',.03,400)}
  else if(w==='lance'){const v=lanceSpd();(S.lances=S.lances||[]).push({x:h.x,y:h.y-8,vx:fx*v,vy:fy*v,dist:0,fly:true,ang,k:lanceId()});h.cd=wv(LW,lanceId(),3);if(!h.air)h.stop=can('marche')?0:.3;beep(300,.2,'sawtooth',.05,900)}
  else{const m=meleeId(),R=wv(MW,m,1)*24;A=WP(m,'angle',MA[m]||180),cd=wv(MW,m,3),d=m==='tronconneuse'?cd+.05:ONDES[m]?.35:clamp(cd*.5,.12,.25);h.swing={t:d,d,ang,kind:m,R,A};h.cd=cd;if(!h.air&&m!=='tronconneuse')h.stop=can('marche')?0:Math.min(.2,cd);meleeSon(m);
   const hitL=[];coupArme=m;for(const e of targets()){const dx=e.x-h.x,dy=e.y-6-(h.y-8),d=Math.hypot(dx,dy);if(d<R+e.r&&dansCoup(dx,dy,d,fx,fy,A,e.r)){hitL.push(e);hit(e,wv(MW,m,0),fx,fy);const b=e.ref||e;if(m==='arme_sonique'&&!b.big&&!b.boss){b.x=clamp(b.x+fx*24,FL.x0,FL.x1);b.y=clamp(b.y+fy*24,FL.y0,FL.y1)}}}
   // arme qui étourdit en zone (gros marteau) : les ennemis autour aussi
   coupArme=null;const rr=WP(m,'etourdi_rayon',ME[m]?ME[m][1]:0)*24;if(hitL.length&&rr>0&&WP(m,'etourdi',ME[m]?1:0)>0){shake=.25;for(const e of targets()){const b=e.ref||e;if(Math.hypot(e.x-h.x,e.y-h.y)<rr+e.r&&BP(b.id,'stun',b.boss?0:50)>0)etourdir(b,m)}}}
  return}}
// lance-javelot : se plante, se ramasse en passant à côté
function spearStep(dt,h,targets,hit){arrowStep(dt,h,targets,hit);jetStep(dt,h,targets,hit);tirsStep(dt,h,targets,hit);poisonStep(dt,hit);
 for(const sp of S.lances||[]){
  if(sp.fly){sp.x+=sp.vx*dt;sp.y+=sp.vy*dt;sp.dist+=Math.hypot(sp.vx,sp.vy)*dt;let stop=sp.dist>=lanceRange(sp.k)||sp.x<FL.x0-4||sp.x>FL.x1+4||sp.y<FL.y0-6||sp.y>FL.y1+4;
   for(const e of targets())if(Math.hypot(e.x-sp.x,e.y-(e.cy||6)-sp.y)<e.r+4){const v=Math.hypot(sp.vx,sp.vy)||1;coupArme=sp.k;if(sp.k==='lance_a_feu')feuDe(e,'lance_a_feu');hit(e,lanceDmg(sp.k),sp.vx/v,sp.vy/v);coupArme=null;stop=true;const b=e.ref||e;if(b.big&&b.hp>0){sp.fly=false;sp.stuck=b;sp.ox=sp.x-b.x;sp.oy=sp.y-b.y;beep(140,.1,'square',.05)}break}
   if(stop&&sp.fly){sp.fly=false;sp.x=clamp(sp.x,FL.x0,FL.x1);sp.y=clamp(sp.y,FL.y0,FL.y1);puff(sp.x,sp.y,'j',5);beep(140,.1,'square',.05)}}
  else if(sp.stuck){const b=sp.stuck;if(b.hp>0&&!b.gone){sp.x=b.x+sp.ox;sp.y=b.y+sp.oy}else{sp.stuck=null;sp.x=clamp(b.x,FL.x0,FL.x1);sp.y=clamp(b.y+4,FL.y0,FL.y1);say('La lance est tombée : va la ramasser.',1.5)}}
  else{pushOut(sp,8);if(touche(h,sp.x,sp.y,angleSol(sp),-22,26)){sp.got=1;beep(600,.08,'square',.05)}}}
 if(S.lances)S.lances=S.lances.filter(s=>!s.got)}
// flèches : elles restent dans l'ennemi touché jusqu'à sa mort, ou se plantent au sol ; on les ramasse en passant dessus
function arrowStep(dt,h,targets,hit){if(!S.arrows)return;const sol=(a,x,y)=>{a.fly=false;a.stuck=null;a.x=clamp(x,FL.x0,FL.x1);a.y=clamp(y,FL.y0,FL.y1)};
 for(const a of S.arrows){
  if(a.fly){a.x+=a.vx*dt;a.y+=a.vy*dt;const v=Math.hypot(a.vx,a.vy)||1;a.dist+=v*dt;
   for(const e of targets())if(Math.hypot(e.x-a.x,e.y-(e.cy||6)-a.y)<e.r+4){const b=e.ref||e;coupArme=a.k;hit(e,wv(RW,a.k,0),a.vx/v,a.vy/v);coupArme=null;a.fly=false;if(b.hp>0){a.stuck=b;a.ox=a.x-b.x;a.oy=a.y-b.y}else sol(a,b.x+Math.random()*16-8,b.y+4);break}
   if(a.fly&&(a.dist>=wv(RW,a.k,1)*24||a.x<FL.x0-4||a.x>FL.x1+4||a.y<FL.y0-6||a.y>FL.y1+4)){sol(a,a.x,a.y);puff(a.x,a.y,'j',3)}}
  else if(a.stuck){const b=a.stuck;if(b.hp>0&&(b===S.boss||S.en.includes(b))){a.x=b.x+a.ox;a.y=b.y+a.oy}else sol(a,b.x+Math.random()*16-8,b.y+4)}
  else{pushOut(a,8);if(touche(h,a.x,a.y-5,1.2,-9,8)){a.got=1;beep(700,.06,'square',.04)}}}
 S.arrows=S.arrows.filter(a=>!a.got)}
// armes de jet : le boomerang revient, la hache repousse, le tomahawk traverse, le disque rebondit et traverse
const TRAVERSE=['boomerang','tomahawk','disque_laser'],REBONDS=4;
function jetStep(dt,h,targets,hit){if(!S.jets)return;const x0=FL.x0-6,x1=FL.x1+6,y0=FL.y0-8,y1=FL.y1+6;
 for(const j of S.jets){const sp=wv(RW,j.k,2)*70,boom=j.k==='boomerang',disque=j.k==='disque_laser';j.rot+=dt*(disque||j.k==='shuriken'?22:15)*(j.vx<0?-1:1);
  if(j.ret){const dx=h.x-j.x,dy=h.y-6-j.y,d=Math.hypot(dx,dy)||1;if(d<12){j.dead=1;beep(700,.05,'square',.03);continue}j.vx=dx/d*sp;j.vy=dy/d*sp}
  j.x+=j.vx*dt;j.y+=j.vy*dt;j.dist+=sp*dt;
  if(!j.ret){let mur=false;const retour=()=>{j.ret=true;j.hits.clear()};
   if(j.x<x0||j.x>x1){j.vx=-j.vx;j.x=clamp(j.x,x0,x1);mur=true}if(j.y<y0||j.y>y1){j.vy=-j.vy;j.y=clamp(j.y,y0,y1);mur=true}
   for(const k of S.rocks||[]){const dx=j.x-k.x,dy=j.y-k.y,d=Math.hypot(dx,dy)||1;if(d<k.r+3){const nx=dx/d,ny=dy/d,dp=j.vx*nx+j.vy*ny;if(dp<0){j.vx-=2*dp*nx;j.vy-=2*dp*ny}j.x=k.x+nx*(k.r+3);j.y=k.y+ny*(k.r+3);mur=true}}
   if(mur){beep(900,.03,'square',.02);if(boom)retour();else if(disque&&j.b<REBONDS){j.b++;j.hits.clear()}else{j.dead=1;puff(j.x,j.y,'r',4);continue}}
   if(j.dist>=wv(RW,j.k,1)*24){if(boom&&!j.ret)retour();else if(!boom){j.dead=1;puff(j.x,j.y,'j',3);continue}}}
  for(const e of targets()){const b=e.ref||e;if(b.hp<=0||j.hits.has(b)||Math.hypot(e.x-j.x,e.y-(e.cy||6)-j.y)>=e.r+5)continue;j.hits.add(b);const fx=j.vx/sp,fy=j.vy/sp;coupArme=j.k;hit(e,wv(RW,j.k,0),fx,fy);coupArme=null;
   if(j.k==='hache_de_jet'&&!b.big&&!b.boss){b.x=clamp(b.x+fx*16,FL.x0,FL.x1);b.y=clamp(b.y+fy*16,FL.y0,FL.y1)}
   if(!TRAVERSE.includes(j.k)){j.dead=1;break}}}
 S.jets=S.jets.filter(j=>!j.dead)}
function jetsDraw(){for(const j of S.jets||[]){const f=(c,x,y,w,h)=>{X.fillStyle=P[c]||c;X.fillRect(x,y,w,h)},poly=(c,pts)=>{X.beginPath();pts.forEach(q=>X.lineTo(q[0],q[1]));X.closePath();X.lineJoin='round';X.lineWidth=2;X.strokeStyle=P.o;X.stroke();X.fillStyle=c;X.fill()};shadow(j.x,j.y+9,10,.25);
  if(j.k==='disque_laser'){const v=Math.hypot(j.vx,j.vy)||1;X.globalAlpha=.3;X.strokeStyle='#4ff0ff';X.lineWidth=4;X.beginPath();X.moveTo(j.x,j.y);X.lineTo(j.x-j.vx/v*16,j.y-j.vy/v*16);X.stroke();X.globalAlpha=1}
  X.save();X.translate(j.x|0,j.y|0);X.rotate(j.rot);
  if(j.k==='boomerang'){f('o',-3,-3,13,6);f('o',-3,-3,6,13);f('#d98b3a',-2,-2,11,4);f('#d98b3a',-2,-2,4,11);f('#fff1c9',6,-2,2,4);f('#fff1c9',-2,6,4,2)}
  else if(j.k==='hache_de_jet'){f('o',-10,-2,18,4);f('#9a6233',-9,-1,16,2);poly('#9aa8b3',[[2,-2],[7,-2],[10,8],[-1,8]]);f('w',1,6,7,1)}
  else if(j.k==='tomahawk'){f('o',-11,-2,20,4);f('#9a6233',-10,-1,18,2);f('#d8402f',-11,-1,2,4);f('#ffd34d',-9,2,2,3);poly('#cfd8df',[[3,-2],[7,-2],[11,9],[2,8]]);poly('#cfd8df',[[4,-2],[7,-2],[5,-7]]);f('w',4,6,5,1)}
  else if(j.k==='shuriken'){poly('#c9d3da',[[9,0],[3,3],[0,9],[-3,3],[-9,0],[-3,-3],[0,-9],[3,-3]]);f('o',-1,-1,3,3)}
  else{X.fillStyle=P.o;X.beginPath();X.arc(0,0,8,0,7);X.fill();X.fillStyle='#4ff0ff';X.beginPath();X.arc(0,0,7,0,7);X.fill();X.fillStyle='#143a46';X.beginPath();X.arc(0,0,4,0,7);X.fill();f('w',-1,-7,2,3);f('w',-1,4,2,3)}
  X.restore()}}
// poison de la sarbacane : des dégâts chaque seconde pendant quelques secondes
function poisonStep(dt,hit){for(const e of [...S.en,...(S.boss?[S.boss]:[])])if(e.psn>0&&e.hp>0){e.psn-=dt;e.psnC-=dt;if(e.psnC<=0||e.psn<=0){e.psnC=1;puff(e.x,e.y-(e.cy||6)-4,'3',5);coupArme='poison';hit(e,WP('sarbacane','poison',1),0,0);coupArme=null}}}
function arrowShape(k){const f=(c,x,y,w,h)=>{X.fillStyle=P[c];X.fillRect(x,y,w,h)},L=k==='arbalete'||k==='hud'?9:13;f(k==='hud'?'w':'t',4-L,-1,L,1);f('o',4,-2,4,4);f('u',4,-1,3,2);f('w',7,-1,1,1);f('B',3-L,-3,3,2);f('B',3-L,1,3,2)}
function arrowsDraw(){for(const a of S.arrows||[]){const sol=!a.fly&&!a.stuck;X.save();X.translate(a.x|0,a.y|0);if(sol){X.globalAlpha=.3;X.fillStyle='#000';X.fillRect(-6,1,12,2);X.globalAlpha=1;X.translate(0,-5);X.rotate(1.2)}else X.rotate(a.ang);arrowShape(a.k);X.restore();
 if(sol&&(T*3|0)%2){X.fillStyle=P.w;X.fillRect(a.x+3|0,a.y-14|0,1,1)}}}
function spearDraw(){arrowsDraw();jetsDraw();tirsDraw();ptirsDraw();for(const sp of S.lances||[]){X.save();X.translate(sp.x|0,sp.y|0);X.rotate(sp.ang);
 if(sp.fly)javelotDraw(-20,20,sp.k);else{X.globalAlpha=.3;X.fillStyle='#000';X.fillRect(-16,2,24,2);X.globalAlpha=1;X.rotate(angleSol(sp)-sp.ang);javelotDraw(-22,18,sp.k)}X.restore();
 if(!sp.fly&&(T*3|0)%2){X.fillStyle=P.w;X.fillRect(sp.x+3|0,sp.y-14|0,1,1)}}}
// prologue : coup de bâton (1 dégât) puis de massue (3 dégâts), clic droit, arc de 180°
function meleeHit(h,targets,hit,dmg,kind){const[fx,fy]=aimDir(h),ang=Math.atan2(fy,fx);const w=kind==='baton'?'baton':'massue',R=wv(MW,w,1)*24;h.swing={t:.2,d:.2,ang,kind,R};h.cd=wv(MW,w,3);h.thr0=performance.now();h.tang=ang;if(!h.air)h.stop=.2;beep(200,.12,'triangle',.06,80);
 coupArme=w;for(const e of targets()){const dx=e.x-h.x,dy=e.y-(e.cy||6)-(h.y-8),d=Math.hypot(dx,dy);if(d<R+e.r&&dx*fx+dy*fy>=-2)hit(e,dmg,fx,fy)}coupArme=null}
const prDmg=()=>wv(MW,prMelee==='massue'?'massue':'baton',0);
// dessin des autres armes de contact, tournées vers la droite puis pivotées ; L = bout de l'arme
const FORME0=['baton','massue','massue_dents','hache','marteau'];
const LAMES={poignard_en_os:['#efe6cf','#c9b98f',4],poignard_de_bronze:['#e0a04a','#9c6322',4],epee_de_bronze:['#e0a04a','#9c6322',4],katana:['#f2f6fa','#8fa3b5',3],epee_viking:['#cfd8df','#7f8f9c',5],epee_de_chevalier:['#e9eff4','#8797a5',5],lame_laser:['#ffffff','#ff3b5c',5]};
function contactDraw(h,s,k,a,A,f){const m=s.kind,R=s.R,L=Math.max(18,R-2);X.save();X.translate(h.x|0,h.y-10|0);
 if(ONDES[m]){const c=P[ONDES[m]]||ONDES[m];X.strokeStyle=c;for(let i=0;i<4;i++){const r=R*Math.min(1,k*1.15)-i*9;if(r<6)continue;X.globalAlpha=(1-k*.75)*(1-i*.2);X.lineWidth=3;X.beginPath();X.arc(0,0,r,A>=6.28?0:s.ang-A/2,A>=6.28?6.3:s.ang+A/2);X.stroke()}X.restore();return}
 if(m==='fouet'||m==='fouet_electrique'){const l=R*Math.sin(Math.min(1,k*1.25+.15)*Math.PI*.62+.35),el=m==='fouet_electrique';X.rotate(s.ang);f('o',4,-2,8,4);f('t',5,-1,6,2);
  for(const[w,c]of[[4,P.o],[2,el?'#7fe3ff':'#a8693a']]){X.strokeStyle=c;X.lineWidth=w;X.beginPath();X.moveTo(11,0);for(let i=1;i<=12;i++){const u=i/12;X.lineTo(11+(l-11)*u,Math.sin(u*6-k*9)*9*(1-k)*u+(el?(i%2?3:-3):0))}X.stroke()}X.restore();return}
 if(m!=='tronconneuse'&&m!=='taser'){X.globalAlpha=.35*(1-k);X.strokeStyle=m==='lame_laser'?'#ff3b5c':P.w;X.lineWidth=3;X.beginPath();X.arc(0,0,R-6,s.ang-A/2,a);X.stroke();X.globalAlpha=1}
 X.rotate(m==='taser'?s.ang:a);
 if(LAMES[m]){const[c1,c2,e]=LAMES[m],g=m==='katana'?10:9;f('o',2,-2,g,4);f(m==='katana'?'#b3263a':'#7a4a24',3,-1,g-2,2);if(m!=='poignard_en_os'){f('o',g+1,-5,4,10);f(m==='lame_laser'?'#5b6770':'#d8a63a',g+2,-4,2,8)}
  if(m==='lame_laser'){X.globalAlpha=.4;f(c2,g+4,-5,L-g-2,10);X.globalAlpha=1;f(c2,g+4,-3,L-g-3,6);f(c1,g+4,-1,L-g-4,2)}
  else{const y=-(e+2)/2|0;f('o',g+4,y,L-g-7,e+2);f('o',L-3,y+1,2,e);f('o',L-1,-1,2,2);f(c1,g+4,y+1,L-g-7,e);f(c1,L-3,-1,2,2);f(c2,g+4,y+e-1,L-g-7,1);if(e>4)f(c2,g+6,y+(e>>1)+1,L-g-12,1)}X.restore();return}
 if(m==='taser'){f('o',4,-4,12,8);f('#f2c230',5,-3,10,6);f('o',7,1,3,5);X.strokeStyle='#9fe8ff';X.lineWidth=2;for(let j=0;j<2;j++){X.beginPath();X.moveTo(16,0);for(let x=20;x<=L;x+=4)X.lineTo(x,(Math.random()-.5)*12);X.stroke()}X.restore();return}
 if(m==='tronconneuse'){const v=Math.random()*2-1;X.translate(v,v);f('o',4,-6,13,12);f('#e2542b',5,-5,11,10);f('#ffd34d',7,-3,4,3);f('o',16,-4,L-15,8);f('#c7d0d6',17,-2,L-18,4);for(let x=17+(performance.now()/30%4|0);x<L;x+=4){f('w',x,-4,2,1);f('w',x,3,2,1)}X.restore();return}
 if(m==='fleau_d_armes'){f('o',4,-2,14,4);f('t',5,-1,12,2);for(let x=19;x<L-9;x+=4)f('#aab4bb',x,-1,2,2);const x=L-9;f('o',x,-6,12,12);f('#7d8a94',x+1,-5,10,10);f('#c9d3da',x+3,-3,3,3);for(const[u,v]of[[-2,-1],[12,-1],[5,-8],[5,6]])f('#c9d3da',x+u,v,2,2);X.restore();return}
 f('o',4,-2,L-8,4);f(m==='marteau_a_energie'?'#5b6770':'t',5,-1,L-10,2);const x=L-12;
 if(m==='os_et_dents_de_dinos'){f('o',10,-3,L-14,6);f('#efe6cf',11,-2,L-16,4);for(const y of[-6,1]){f('o',L-8,y-1,8,7);f('#efe6cf',L-7,y,6,5)}for(const u of[15,21,27])if(u<L-10){f('w',u,-6,2,4);f('w',u,2,2,4)}}
 else if(m==='masse_d_armes'){f('o',x,-6,12,12);f('#7d8a94',x+1,-5,10,10);f('#c9d3da',x+3,-3,3,3);for(const[u,v]of[[12,-1],[5,-8],[5,6],[0,-7],[10,-7],[0,5],[10,5]])f('#c9d3da',x+u,v,2,2)}
 else if(m==='hache_de_guerre'){f('o',x-1,2,9,5);f('o',x-4,6,15,6);f('#9aa8b3',x,2,7,5);f('#9aa8b3',x-3,7,13,3);f('w',x-3,10,13,1);f('o',x+1,-6,5,4);f('#9aa8b3',x+2,-5,3,3);f('o',x+7,-2,3,4)}
 else{const en=m==='marteau_a_energie',c=en?'#4a5560':'#8c99a4';f('o',x-1,-10,13,20);f(c,x,-9,11,18);f(en?'#5ff0e0':'#c9d3da',x,-9,11,3);f(en?'#5ff0e0':'#c9d3da',x,6,11,3);if(en)f('#5ff0e0',x+4,-3,3,6);if(k>.7&&en){X.globalAlpha=.5*(1-k);X.strokeStyle='#5ff0e0';X.lineWidth=3;X.beginPath();X.arc(x+5,0,20,0,7);X.stroke()}}
 X.restore()}
// massue : coup en arc de 180° devant Gron Gron
function swingDraw(h,dt){const s=h.swing;if(!s)return;s.t-=1/60;if(s.t<=0){h.swing=null;return}const k=1-s.t/(s.d||.25),A=(s.A||180)*Math.PI/180,a=s.kind==='tronconneuse'?s.ang:s.ang-A/2+k*A,f=(c,x,y,w,hh)=>{X.fillStyle=P[c]||c;X.fillRect(x,y,w,hh)};
 if(MW[s.kind]&&!FORME0.includes(s.kind)){contactDraw(h,s,k,a,A,f);return}
 X.save();X.translate(h.x|0,h.y-10|0);X.globalAlpha=.35*(1-k);X.strokeStyle=P.w;X.lineWidth=3;X.beginPath();X.arc(0,0,(s.R||MASSUE_R)-6,s.ang-1.57,a);X.stroke();X.globalAlpha=1;
 X.rotate(a);f('o',4,-2,20,4);f('t',5,-1,18,2);const kd=s.kind;
 if(kd==='baton'){X.restore();return}
 if(kd==='hache'){f('o',18,-7,9,14);f('u',19,-6,7,12);f('w',25,-5,1,10);f('r',20,-5,2,2);X.restore();return}
 if(kd==='marteau'){f('o',19,-7,12,14);f('u',20,-6,10,12);f('R',21,-5,8,3);f('r',20,3,10,2);X.restore();return}
 f('o',20,-4,10,8);f('T',21,-3,8,6);f('t',22,-3,3,2);if(kd==='massue_dents')for(const[x,y]of[[22,-6],[26,-6],[24,5],[28,5],[30,-1]])f('w',x,y,2,2);X.restore()}
// pierre ou couteau en vol
function stoneDraw(s,yo){const k=s.k||rangedId(),f=(c,x,y,w,h)=>{X.fillStyle=P[c];X.fillRect(x,y,w,h)};
 if(k==='sarbacane'){X.save();X.translate(s.x|0,s.y-yo|0);X.rotate(Math.atan2(s.vy,s.vx));f('o',-4,-1,9,2);f('3',4,-1,2,2);f('w',-6,-2,3,4);X.restore();return}
 if(k==='couteaux'||ARCS.includes(k)){X.save();X.translate(s.x|0,s.y-yo|0);X.rotate(Math.atan2(s.vy,s.vx));
  if(k==='couteaux'){f('o',-6,-2,7,4);f('n',-5,-1,5,2);f('o',1,-3,2,6);f('o',3,-2,5,4);f('w',3,-1,5,1);f('u',3,0,4,1);f('o',8,-1,2,2);f('w',8,-1,1,1)}
  else{f('t',-9,-1,15,1);f('o',6,-2,4,4);f('u',6,-1,3,2);f('w',9,-1,1,1);f('B',-10,-3,3,2);f('B',-10,1,3,2)}X.restore();return}
 if(k==='fronde'){f('o',s.x-3|0,s.y-yo-3|0,6,6);f('u',s.x-2|0,s.y-yo-2|0,4,4);f('w',s.x-2|0,s.y-yo-2|0,1,1);return}
 X.fillStyle=P.o;X.fillRect(s.x-2|0,s.y-yo-2|0,4,4);X.fillStyle=P.r;X.fillRect(s.x-1|0,s.y-yo-1|0,2,2)}
function chHud(t){txt(t,4,2,'3',8,'left');if(S.noShoot){txt('Pas de tir ici !',W/2,2,'w',8);drawCoins(coins,246,2);drawHearts(W-4);return}const s=n=>{const w=slotW(n);return WNAME[w]()+(w==='lance'&&!tirId('lance')&&!lanceEnMain(lanceId())?'(sol)':'')};txt('G:'+s(0)+' D:'+s(1),56,2,'w',8,'left');drawCoins(coins,246,2);drawHearts(W-4);quiverHud();rechargeHud()}
// carquois : une petite flèche par place, grise si elle est dehors
function quiverHud(){if(![0,1].some(i=>slotW(i)==='pierre'&&arcId()&&!speciale(loinId())))return;const n=quiver(),l=arrowsLeft();X.fillStyle=P['0'];X.fillRect(0,11,n*18+7,13);for(let i=0;i<n;i++){X.save();X.translate(16+i*18,18);X.globalAlpha=i<l?1:.25;arrowShape('hud');X.restore()}}
// couleurs des créatures selon le chapitre (même dessin, autres couleurs)
const SPR0={},SKC={};
function hexInt(h){return parseInt(h.slice(1),16)}
function recolor(c,map){const o=canvasOf(c.width,c.height),g=o.getContext('2d');g.drawImage(c,0,0);const d=g.getImageData(0,0,o.width,o.height),a=d.data,mm={};
 for(const k in map)mm[hexInt(P[k])]=hexInt(map[k]);
 for(let i=0;i<a.length;i+=4){if(!a[i+3])continue;const t=mm[(a[i]<<16)|(a[i+1]<<8)|a[i+2]];if(t!==undefined){a[i]=t>>16;a[i+1]=(t>>8)&255;a[i+2]=t&255}}g.putImageData(d,0,0);return o}
function applySkin(){const sk=(CH&&CH.skin)||{};for(const k of['dino','spit','dhead','gbird','grey','alien','alienCut']){if(SPR[k]&&!SPR0[k])SPR0[k]=SPR[k];if(!SPR0[k])continue;
 const art=CH&&CH.art&&CH.art[k];if(art){const key=CH.id+'art'+k;SPR[k]=SKC[key]||(SKC[key]=art())}else if(sk[k]){const key=CH.id+k;SPR[k]=SKC[key]||(SKC[key]=Array.isArray(SPR0[k])?SPR0[k].map(c=>recolor(c,sk[k])):recolor(SPR0[k],sk[k]))}else SPR[k]=SPR0[k]}}
// porte : seul ce sprite change quand le passage s'ouvre, le décor reste le même
let doorCache=null;
// sortie : un petit escalier de pierre tout simple qui monte vers le haut
function doorSprite(){if(doorCache)return doorCache;const o=canvasOf(64,56),g=o.getContext('2d');const px=(c,x,y,w=1,h=1)=>{g.fillStyle=P[c];g.fillRect(x|0,y|0,w,h)};
 px('0',14,0,36,8);for(let i=0;i<7;i++){const y=8+i*7,w=18+i*2.2,x=32-w;px('o',x-1,y,w*2+2,7);px('u',x,y,w*2,6);px('R',x,y,w*2,2);px('r',x,y+2,w*2,1)}
 px('o',10,8,3,48);px('o',51,8,3,48);return doorCache=o}
function oldDoorSprite(){const o=canvasOf(64,56),g=o.getContext('2d');const px=(c,x,y,w=1,h=1)=>{g.fillStyle=P[c];g.fillRect(x|0,y|0,w,h)};
 for(let y=6;y<56;y++){const w=20+10*(y-6)/50;px('J',32-w,y,w*2,1)}for(let i=0;i<50;i++)px('j',14+((i*37)%36),10+((i*23)%44),2,1);
 px('o',3,0,8,56);px('N',4,1,6,55);px('n',5,1,3,55);px('o',53,0,8,56);px('N',54,1,6,55);px('n',55,1,3,55);px('o',2,0,60,7);px('N',3,1,58,5);px('n',4,2,56,2);
 return o}
// ---------- mise à jour ----------
function update(dt){if(arbreFrame)return;T+=dt;if(capT>0){capT-=dt;if(capT<=0)caption=''}shake=Math.max(0,shake-dt);
 if(state==='story'){story.update(dt);return}
 if(state==='cut'){updCut4(dt);return}
 if(SCREENS[state]){if(SCREENS[state].update)SCREENS[state].update(dt);return}
 if(state!=='play'&&state!=='dead')return;
 if(S.inv>0)S.inv-=dt;
 if(state==='play'&&timerOpt){S.tSt=(S.tSt||0)+dt;if(S.tSt>330){say('Gron Gron est mort de faim !',3);hearts=0;die();return}}
 if(state==='play')fleursStep();
 if(S.map){C1.update(dt);return}
 if(S.stageN===2){st2.update(dt);return}
 if(S.stageN===3){st3.update(dt);return}
 if(S.stageN===4){st4.update(dt);return}
 jungle.update(dt)
}
function die(){if(state!=='play')return;hearts=0;stats.deaths++;state='dead';T=0;shake=.4;beep(300,.6,'square',.06,40);puff(S.hero.x,S.hero.y-8,'o',14)}
// ---------- dessin ----------
function txt(s,x,y,c='w',size=8,align='center'){X.font=size+'px '+FONT;X.textAlign=align;X.textBaseline='top';X.fillStyle=P['0'];X.fillText(s,x+1,y+1);X.fillStyle=P[c];X.fillText(s,x,y)}
function wrap(s,max){const w=s.split(' '),L=[];let l='';for(const x of w){if((l+' '+x).trim().length>max){L.push(l.trim());l=x}else l+=' '+x}if(l.trim())L.push(l.trim());return L}
function weapon(x0,len,spear){X.fillStyle=P.o;X.fillRect(x0,-2,len,4);X.fillStyle=P.t;X.fillRect(x0+1,-1,len-2,2);X.fillStyle=P.T;X.fillRect(x0+1,0,len-2,1);
 if(spear){const t=x0+len;X.fillStyle=P.o;for(let i=0;i<10;i++){const hw=i<4?1+i:Math.max(0,(10-i)*.6|0);X.fillRect(t+i,-hw-1,1,hw*2+2)}X.fillStyle=P.u;for(let i=1;i<9;i++){const hw=i<4?i:Math.max(0,(9-i)*.6|0);X.fillRect(t+i,-hw,1,hw*2)}X.fillStyle=P.r;for(let i=2;i<7;i++)X.fillRect(t+i,-1,1,1);X.fillStyle=P.Q||P.o;X.fillRect(t-4,-2,1,4);X.fillRect(t-2,-2,1,4)}}
function drawHero(h,blink){const back=h.face==='up',fr=(vxMoving(h)&&(h.walk%0.3<.15))?1:0,img=(back?SPR.heroBack:SPR.hero)[fr];
 shadow(h.x,h.y+7,h.z>0?Math.max(12,20-h.z/2|0):20,.3);
 if(blink||(S.inv>0&&(T*16|0)%2))return;
 X.save();X.translate(h.x|0,(h.y-4-h.z)|0);
 if(h.roll>0){X.rotate(Math.round((1-h.roll/.25)*4)*Math.PI/2*(h.rvx<0||h.rvy<0?-1:1))}
 X.drawImage(img,-12,-12);drawArm(h,0,-1,false);X.restore()}
function vxMoving(h){return h.stop<=0&&(moveVec()||h.air||h.roll>0)}
function draw(){X.save();if(shake>0)X.translate((Math.random()*4-2)|0,(Math.random()*4-2)|0);
 if(SCREENS[state]){SCREENS[state].draw();X.restore();drawCaption();return}
 if(state==='title'){X.drawImage(room('ufo'),0,0);X.globalAlpha=.6;X.fillStyle=P['0'];X.fillRect(0,0,W,H);X.globalAlpha=1;
  txt('GRON GRON',W/2,40,'3',16);txt('Prologue',W/2,62,'w');txt('Version '+VER.slice(1),W/2,76,'2');
  const L=['Une famille, une clairière, des baies...','et un vaisseau venu du ciel.'];L.forEach((l,i)=>txt(l,W/2,98+i*12,'w'));
  X.globalAlpha=.85;X.fillStyle=P['0'];X.fillRect(40,126,304,52);X.globalAlpha=1;txt('Z Q S D ou flèches : bouger',W/2,131,'3');txt('Espace : sauter      Souris : viser',W/2,145,'w');txt('Clic gauche / droit : armes',W/2,159,'w');
  const fr=(T*4|0)%2;shadow(192,214,16);X.drawImage(SPR.hero[fr],180,190);shadow(150,214,12);X.drawImage(SPR.dino[fr],142,198);shadow(234,214,16);X.drawImage(SPR.woman[0],222,190);
  if((T*2|0)%2)txt('Cliquer ou Espace pour jouer',W/2,236,'3');X.restore();drawCaption();return}
 if(state==='story'){story.draw();X.restore();drawCaption();return}
 if(state==='end'){X.fillStyle=P['0'];X.fillRect(0,0,W,H);X.drawImage(SPR.hero[(T*3|0)%2],168,50,48,48);
  txt(S.stageN===3?'STAGE SECRET RÉUSSI':'FIN DU STAGE 2',W/2,120,'3',16);txt('En poche : '+prixTxt(coins),W/2,148,'w');txt(hasSpear?'Gron Gron a retrouvé sa lance !':'Gron Gron est en haut de la falaise.',W/2,170,'2');txt('Le vaisseau fume au loin... La suite bientôt.',W/2,184,'2');if(T>1&&(T*2|0)%2)txt('Cliquer pour revenir au titre',W/2,236,'2');X.restore();return}
 if(S.map){C1.draw();X.restore();C1.hud();drawCaption();drawTimer();return}
 if(S.stageN===2){st2.draw();X.restore();st2.hud();drawCaption();drawTimer();return}
 if(S.stageN===3){st3.draw();X.restore();st3.hud();drawCaption();return}
 if(state==='cut'){drawCut4();X.restore();drawCaption();return}
 if(state==='ready'){X.fillStyle=P['0'];X.fillRect(0,0,W,H);X.drawImage(SPR.heroAlien[(T*3|0)%2],168,40,48,48);txt('GRON GRON',W/2,104,'3',16);txt('est immortel.',W/2,126,'w');txt('Sa famille est emportée à travers les âges...',W/2,150,'2');txt('En poche : '+prixTxt(coins),W/2,170,'w');if((T*2|0)%2)txt('READY TO PLAY',W/2,204,'3',16);if(T>1.5)txt('Cliquer pour continuer',W/2,244,'w');X.restore();return}
 if(S.stageN===4){st4.draw();X.restore();st4.hud();drawCaption();return}
 jungle.draw();drawTimer()}
function drawTimer(){if(!timerOpt||!S||!(S.tSt>210)||state!=='play')return;const r=Math.max(0,330-S.tSt|0);X.fillStyle=P['0'];X.fillRect(W/2-58,13,116,12);txt('Faim : '+(r/60|0)+':'+String(r%60).padStart(2,'0'),W/2,15,(T*2|0)%2?'B':'w',8)}
function drawCaption(){if(!caption||state==='tree')return;/* le petit arbre affiche ses messages lui-même */const L=wrap(caption,46).slice(0,2),y=state==='treeP'||state==='treeC'?234:264;/* au-dessus des boutons */X.fillStyle=P['0'];X.fillRect(0,y,W,24);L.forEach((l,i)=>txt(l,W/2,y+3+i*10+(L.length===1?5:0),'w',8))}
// ---------- viseur (4 modèles au choix) ----------
const AIMS=['croix','cercle','lunette','flèche'];let aimType=+(localStorage.getItem('gg_aim')||0)%4;
function drawAim(){if(!mouse.in)return;const x=Math.round(mouse.x),y=Math.round(mouse.y);
 // dans les arbres : une petite flèche, pour ne pas cacher les cases
 if(state.startsWith('tree')){for(let i=0;i<9;i++){const l=i<7?i+1:9-i;X.fillStyle='#000';X.fillRect(x-1,y+i-1,l+2,3)}for(let i=0;i<8;i++){X.fillStyle='#fff';X.fillRect(x,y+i,i<6?i+1:8-i,1)}return}
 X.save();
 const two=(f)=>{X.fillStyle='#000';f(1);X.fillStyle='#fff';f(0)};
 if(aimType===0)two(o=>{X.fillRect(x-7-o,y-1-o,5+2*o,3+2*o);X.fillRect(x+3-o,y-1-o,5+2*o,3+2*o);X.fillRect(x-1-o,y-7-o,3+2*o,5+2*o);X.fillRect(x-1-o,y+3-o,3+2*o,5+2*o)});
 else if(aimType===1){X.lineWidth=4;X.strokeStyle='#000';X.beginPath();X.arc(x+.5,y+.5,7,0,7);X.stroke();X.lineWidth=2;X.strokeStyle='#ff3';X.beginPath();X.arc(x+.5,y+.5,7,0,7);X.stroke();two(o=>X.fillRect(x-1-o,y-1-o,3+2*o,3+2*o))}
 else if(aimType===2){X.lineWidth=4;X.strokeStyle='#000';X.beginPath();X.arc(x+.5,y+.5,9,0,7);X.stroke();X.lineWidth=2;X.strokeStyle='#f44';X.beginPath();X.arc(x+.5,y+.5,9,0,7);X.stroke();two(o=>{X.fillRect(x-13-o,y-o,10+2*o,1+2*o);X.fillRect(x+4-o,y-o,10+2*o,1+2*o);X.fillRect(x-o,y-13-o,1+2*o,10+2*o);X.fillRect(x-o,y+4-o,1+2*o,10+2*o)})}
 else{X.fillStyle='#000';X.beginPath();X.moveTo(x-1,y-2);X.lineTo(x+12,y+9);X.lineTo(x+6,y+10);X.lineTo(x+9,y+16);X.lineTo(x+6,y+17);X.lineTo(x+3,y+11);X.lineTo(x-1,y+15);X.closePath();X.fill();X.fillStyle='#fff';X.beginPath();X.moveTo(x+1,y+2);X.lineTo(x+9,y+9);X.lineTo(x+5,y+9);X.lineTo(x+7,y+14);X.lineTo(x+6,y+14);X.lineTo(x+4,y+9);X.lineTo(x+1,y+12);X.closePath();X.fill()}
 X.restore()}
const aimBtn=document.getElementById('aim');aimBtn.textContent='Viseur : '+AIMS[aimType];
aimBtn.onclick=()=>{aimType=(aimType+1)%4;localStorage.setItem('gg_aim',aimType);aimBtn.textContent='Viseur : '+AIMS[aimType]};
cv.addEventListener('mouseleave',()=>{mouse.in=false});
// ---------- taille d'affichage : agrandissement entier ----------
function fit(){const aw=Math.min(innerWidth-48,1240),ah=innerHeight-60;let s=Math.min(aw/W,ah/H);s=s>=2?Math.floor(s):Math.max(1,s);cv.style.width=W*s+'px';cv.style.height=H*s+'px'}
addEventListener('resize',fit);
