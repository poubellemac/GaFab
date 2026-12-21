// ===================== MODULE CHAPITRE 1 =====================
// Les 3 premiers stages d'origine : jungle (raptors 1 PV) -> jungle (raptors 3 PV) -> le volcan (aliens verts 5 PV).
// Salle vidée -> un escalier apparaît en haut, on le prend pour passer au stage suivant.
// Pas de nid, pas de boss. Fin du stage 3 -> résumé -> arbre.
// Gron Gron part avec les cailloux et la lance ; armes portées et capacités = ce qui est choisi/acheté dans l'arbre.
// Dessins propres au chapitre : raptor (3/4, comme les dinos du prologue) et alien vert à 3 yeux.
function raptorFrames(){
 const make=(leg,open)=>{const g=grid(20,16),R=['s','f','Y'];
  for(let x=0;x<6;x++){const y=5+Math.round(x*.35);dot(g,x,y,x<2?'s':'f');if(x>1)dot(g,x,y+1,'s')}// queue
  ell(g,9,8,4.6,3.2,R);// corps
  for(const[x,y]of[[12,6],[13,5],[13,4],[14,4]])dot(g,x,y,'f');// cou
  ell(g,15.5,3,2.6,1.9,R);dot(g,18,3,'f');dot(g,18,4,open?'.':'f');dot(g,19,3,'f');// tête + museau
  dot(g,15,2,'E');dot(g,16,2,'o');
  if(open){dot(g,17,5,'f');dot(g,18,5,'f');dot(g,18,4,'B');dot(g,17,4,'B')}else dot(g,17,4,'w');
  for(const[x,y]of[[7,6],[9,6],[11,7],[5,7]])dot(g,x,y,'T');// rayures
  for(let x=7;x<12;x++)dot(g,x,10,'Z');// ventre
  dot(g,13,8,'s');dot(g,14,9,'f');dot(g,15,9,'R');// bras + griffe
  const L=leg?[[[8,11],[8,12],[7,13],[7,14],[6,14],[8,14]],[[11,11],[11,12],[12,13],[12,14],[13,14],[11,14]]]
            :[[[8,11],[9,12],[9,13],[10,14],[9,14],[11,14]],[[11,11],[10,12],[10,13],[9,14],[8,14],[10,14]]];
  L.forEach((leg,i)=>leg.forEach(([x,y],j)=>dot(g,x,y,j>3?'R':(i?'s':'f'))));
  return spr(outline(g))};
 return[make(0,0),make(1,0),make(0,1)]}
function alienGreen(){return spr(["...oooooo...","..ozzzzzzo..",".ozZzzzzzzo.",".ozEozEozEo.",".ozzzzzzzzo.","..ozzyyzzo..","...ouuuuo...","..ouRRRRuo..",".ozuuYYuuzo.",".oo.ouuo.oo.","....ou.uo...","....oo.oo..."])}
// décor du stage 3 : le volcan (les aliens verts sortent d'une grotte au pied du volcan)
const volcCache={};
function volcanoRoom(open){const k=open?1:0;if(volcCache[k])return volcCache[k];const o=canvasOf(W,H),g=o.getContext('2d'),r=rng(21);
 const f=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
 f('#3a2f2b',0,0,W,H);for(let i=0;i<900;i++)f(r()<.5?'#2a221f':'#4d403a',r()*W,56+r()*210,2,1);// sol de roche
 for(let i=0;i<18;i++){const x=40+r()*300,y=80+r()*170;f('#1e1816',x,y,6+r()*10,1)}// fissures
 // ciel rouge, fumée, volcan
 f('#5a1e14',0,0,W,40);f('#8a2e18',0,26,W,14);
 g.fillStyle='#2a201c';g.beginPath();g.moveTo(60,58);g.lineTo(160,10);g.lineTo(224,10);g.lineTo(324,58);g.fill();
 g.fillStyle='#3d2f29';g.beginPath();g.moveTo(110,58);g.lineTo(170,14);g.lineTo(180,58);g.fill();
 f('#ff7a1a',164,8,56,4);f('#ffd84a',176,8,32,2);for(let i=0;i<5;i++)f('#ff7a1a',170+r()*44,12+r()*30,2,6+r()*10);// lave qui coule
 for(let i=0;i<14;i++){g.fillStyle='rgba(60,50,50,'+(.3+r()*.3)+')';g.beginPath();g.arc(180+r()*30-i*2,6-i*0.5,4+i,0,7);g.fill()}
 // grotte au pied du volcan (porte des aliens)
 g.fillStyle='#0c0a09';g.beginPath();g.ellipse(192,52,26,open?20:14,0,Math.PI,0);g.fill();f('#0c0a09',166,50,52,8);
 if(open){f('#ff7a1a',184,44,16,2)}
 // rivières de lave sur les côtés
 for(const side of[0,1]){const x0=side?W-30:0;f('#1e1816',x0,0,30,H);for(let y=40;y<270;y++){const x=x0+12+Math.sin(y*.08+side)*5;f('#ff7a1a',x,y,6,1);f('#ffd84a',x+2,y,2,1)}}
 // ombre du bas
 f(P['0'],0,264,W,24);
 return volcCache[k]=o}
CHAPTERS[1]={id:1,name:'Chapitre 1',st:1,dinoHp:1,room:volcanoRoom,roomName:'Le volcan',
 begin(){hasSpear=true;this.st=1;this.dinoHp=1;startStage()},
 next:{jungle:()=>{const c=CHAPTERS[1];if(c.st===1){c.st=2;c.dinoHp=3;startStage()}else st4.start()},default:()=>st4.start()},
 skin:{spit:{y:'#a0521c',z:'#e0943e',Z:'#f6e0b0'}},
 art:{dino:raptorFrames,grey:alienGreen}};
