// Fabrique ../arbre-donnees.js, la liste des armes lue par le petit arbre du jeu (arbre-jeu.js).
// À relancer après chaque changement de armes.js, icones.js, liens.js, fiches.js ou bestiaire/donnees.js :
//   node arbre-competences/genere-arbre-jeu.js
// Le jeu ne charge pas ces fichiers directement : ils ont des noms de variables en commun avec lui.
const fs=require("fs"),vm=require("vm"),path=require("path"),ici=f=>fs.readFileSync(path.join(__dirname,f),"utf8");
const src=["../arbre-armes/armes.js","../arbre-armes/icones.js","liens.js","../bestiaire/donnees.js","fiches.js"].map(ici).join("\n;\n");
const calcul=()=>{
 const slug=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/œ/g,"oe").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 const L=[],PAR={},HORS=new Set(Object.values(ENLEVEES).flat());
 LIGNES.forEach(l=>l.armes.forEach((a,j)=>{if(HORS.has(a[0]))return;const n={cle:a[0],nom:RENOMME[a[0]]||a[0],ep:a[1],ic:a[2],ligne:LIGNES.find(x=>x.id==AUTRE_LIGNE[a[0]])||l,id:slug(a[0]),enf:[]};n.pn=PARENTS[a[0]]??(j?l.armes[j-1][0]:null);L.push(n);PAR[a[0]]=n}));
 const C=PAR[CENTRE];L.forEach(n=>{if(n!==C)n.p=PAR[n.pn]||C});
 L.forEach(n=>{n.brs=[];for(let q=n;q;q=q.p){const b=BRANCHES.find(b=>b[0]==q.cle);if(b)n.brs.push(b)}});
 faireFiches(L,slug);
 const genre=n=>{if(!n.jouable||n.plus||!("degats" in n.fiche.v)||n.ligne.id=="carquois"||!n.achat)return null;if(n.fiche.contact)return"mel";
  return{"2 cailloux":"loin","Lance":"lan","Torche":"feu","Bras alien soudé":"brs"}[n.brs[0]&&n.brs[n.brs.length-1][0]]||null};
 const id=n=>n.achat||n.id;
 return{armes:L.map(n=>{const k=n.donne?null:n.ligne.id=="carquois"?"prix_"+n.cle.match(/\d/)[0]:n.plus?"prix_plus":"prix";
  return{id:id(n),nom:n.nom,p:n===C?null:id(n.p),c:EP[n.ep][1],ep:EP[n.ep][0],ic:n.ic,b:n.brs[0]?n.brs[0][2]:"#4d8fc4",f:n.fiche.id,k,prix:k?n.fiche.v[k]:0,g:genre(n),...(n.objet?{objet:n.objet}:{}),...(n.donne?{donne:1}:{})}}),
  icones:Object.fromEntries([...new Set(L.map(n=>n.ic))].map(k=>[k,I[k]]))}};
const ctx={};ctx.window=ctx;vm.createContext(ctx);
const D=vm.runInContext(src+"\n;("+calcul+")()",ctx);
const ids=D.armes.map(a=>a.id);if(new Set(ids).size!==ids.length||D.armes.some(a=>a.p&&!ids.includes(a.p)))throw Error("identifiants en double ou parent absent");
fs.writeFileSync(path.join(__dirname,"../arbre-donnees.js"),"// Fichier fabriqué par arbre-competences/genere-arbre-jeu.js : ne pas le modifier à la main.\nconst ARBRE={armes:[\n"+D.armes.map(a=>JSON.stringify(a)).join(",\n")+"],\nicones:{\n"+Object.entries(D.icones).map(e=>JSON.stringify(e[0])+":"+JSON.stringify(e[1])).join(",\n")+"}};\n");
console.log(D.armes.length+" armes, "+Object.keys(D.icones).length+" icônes");
