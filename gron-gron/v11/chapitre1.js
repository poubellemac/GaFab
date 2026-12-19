// ===================== MODULE CHAPITRE 1 =====================
// Les 3 premiers stages d'origine : jungle (raptors 1 PV) -> jungle (raptors 3 PV) -> devant le vaisseau (aliens verts 5 PV).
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
CHAPTERS[1]={id:1,name:'Chapitre 1',st:1,dinoHp:1,
 begin(){hasSpear=true;this.st=1;this.dinoHp=1;startStage()},
 next:{jungle:()=>{const c=CHAPTERS[1];if(c.st===1){c.st=2;c.dinoHp=3;startStage()}else st4.start()},default:()=>st4.start()},
 skin:{spit:{y:'#a0521c',z:'#e0943e',Z:'#f6e0b0'}},
 art:{dino:raptorFrames,grey:alienGreen}};
