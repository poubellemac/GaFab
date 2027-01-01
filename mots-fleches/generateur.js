// Fabrique une grille de mots fléchés. Une taille est un nombre de cases (10 = 10 × 10) ou largeur + hauteur (1520 = 15 × 20).
const dimensions = t => t > 99 ? [Math.floor(t / 100), t % 100] : [t, t];
// Chaque case est vide, une lettre, ou une définition (2 au maximum, une vers la droite, une vers le bas).
const sansPrecision = t => t.replace(/\s*\(.*?\)/g, '').trim();
const enReponse = t => sansPrecision(t).replace(/^to /, '').replace(/œ/g, 'oe').replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();

// Prépare les mots d'un niveau. MOTS : { debut, moyen, bon, expert }, des listes "français=mot étranger".
// sens : 'en-fr' (définition en anglais, réponse en français), 'fr-en', 'es-fr'...
// poids : les mots du niveau choisi passent avant ceux des niveaux plus faciles, qui servent à boucher les trous.
function preparerMots(MOTS, sens, niveau, taille = 10) {
  // Le niveau enfant ne se mélange pas avec les autres. Le niveau expert ne descend pas jusqu'aux mots les plus simples.
  const niveaux = { enfant: ['enfant'], expert: ['moyen', 'bon', 'expert'] }[niveau] || ['debut', 'moyen', 'bon'];
  const rang = niveaux.indexOf(niveau);
  const parReponse = new Map();
  for (let n = rang; n >= 0; n--) {
    for (const entree of MOTS[niveaux[n]].split(/[,\n]/)) {
      if (!entree.trim()) continue;
      const [fr, en] = entree.trim().split('=');
      if (enReponse(fr) === enReponse(en)) continue;      // "table = table" n'a aucun intérêt
      const [def, rep] = sens.endsWith('-fr') ? [en, fr] : [fr, en];
      const reponse = enReponse(rep);
      // Il faut garder une case pour la définition.
      if (!/^[A-Z]{2,}$/.test(reponse) || reponse.length >= Math.max(...dimensions(taille))) continue;
      if (parReponse.has(reponse)) continue;
      parReponse.set(reponse, { reponse, def, poids: n === rang ? (niveau === 'expert' ? 10 : 3) : 0 });
    }
  }
  const mots = [...parReponse.values()];
  mots.index = parReponse;
  mots.parLettre = {};
  for (const m of mots) [...m.reponse].forEach((l, i) => (mots.parLettre[l] ||= []).push([m, i]));
  return mots;
}

// Un essai complet : pose les mots un par un en les croisant, jusqu'à ne plus pouvoir.
function essayerGrille(mots, recents, taille = 10, alea = Math.random) {
  const [N, H] = dimensions(taille), total = N * H;   // N : largeur, H : hauteur
  const lettres = Array(total).fill(null);
  const defs = Array(total).fill(null);              // { droite: mot, bas: mot }
  const occupe = { H: Array(total).fill(false), V: Array(total).fill(false) };
  const poses = [], utilises = new Set(), defsUtilisees = new Set();
  const dedans = (l, c) => l >= 0 && c >= 0 && l < H && c < N;
  const lettre = (l, c) => dedans(l, c) ? lettres[l * N + c] : null;

  // Où écrire la définition d'un mot qui commence en (l, c) : [case, côté de sortie de la flèche]
  function casesDef(sens, l, c, interdites) {
    const choix = sens === 'H' ? [[l, c - 1, 'droite'], [l - 1, c, 'bas']] : [[l - 1, c, 'bas'], [l, c - 1, 'droite']];
    return choix.filter(([a, b, cote]) => {
      if (!dedans(a, b)) return false;
      const i = a * N + b;
      return !lettres[i] && !interdites.has(i) && defs[i]?.[cote] === undefined;
    }).map(([a, b, cote]) => ({ i: a * N + b, cote }));
  }

  function etudier(m, sens, l, c) {
    const n = m.reponse.length, dl = sens === 'V' ? 1 : 0, dc = 1 - dl;
    const finL = l + dl * (n - 1), finC = c + dc * (n - 1);
    if (!dedans(l, c) || !dedans(finL, finC)) return null;
    if (lettre(l - dl, c - dc) || lettre(finL + dl, finC + dc)) return null;
    const croise = sens === 'H' ? 'V' : 'H', nouvelles = new Set(), secondaires = [];
    let croisements = 0;
    for (let k = 0; k < n; k++) {
      const a = l + dl * k, b = c + dc * k, i = a * N + b;
      if (defs[i] || occupe[sens][i]) return null;
      if (lettres[i]) { if (lettres[i] !== m.reponse[k]) return null; croisements++; continue; }
      nouvelles.add(i);
      if (!lettre(a - dc, b - dl) && !lettre(a + dc, b + dl)) continue;
      // La lettre touche ses voisines : l'ensemble doit former un vrai mot de la liste.
      let da = a, db = b, mot = m.reponse[k];
      while (lettre(da - dc, db - dl)) { da -= dc; db -= dl; if (occupe[croise][da * N + db]) return null; mot = lettre(da, db) + mot; }
      let fa = a, fb = b;
      while (lettre(fa + dc, fb + dl)) { fa += dc; fb += dl; if (occupe[croise][fa * N + fb]) return null; mot += lettre(fa, fb); }
      const autre = mots.index.get(mot);
      if (!autre || autre === m || utilises.has(mot) || secondaires.some(s => s.m === autre)) return null;
      secondaires.push({ m: autre, sens: croise, l: da, c: db });
    }
    if (!nouvelles.size) return null;
    const tous = [{ m, sens, l, c }, ...secondaires], pris = new Set();
    const textes = new Set(defsUtilisees);
    let neuves = 0;
    for (const p of tous) {
      if (textes.has(p.m.def)) return null;
      textes.add(p.m.def);
      const choix = casesDef(p.sens, p.l, p.c, nouvelles).filter(x => !pris.has(x.i + x.cote));
      if (!choix.length) return null;
      p.place = choix.find(x => defs[x.i]) || choix[Math.floor(alea() * choix.length)];
      pris.add(p.place.i + p.place.cote);
      if (!defs[p.place.i]) neuves++;
    }
    let score = croisements * 6 + secondaires.length * 9 + nouvelles.size * 1.5 - neuves + alea() * 6;
    for (const p of tous) score += p.m.poids - (recents.has(p.m.reponse) ? 12 : 0);
    return { score, tous };
  }

  function poser({ tous }) {
    for (const { m, sens, l, c, place } of tous) {
      const id = poses.length, cases = [];
      for (let k = 0; k < m.reponse.length; k++) {
        const i = sens === 'H' ? l * N + c + k : (l + k) * N + c;
        lettres[i] = m.reponse[k]; occupe[sens][i] = true; cases.push(i);
      }
      (defs[place.i] ||= {})[place.cote] = id;
      utilises.add(m.reponse); defsUtilisees.add(m.def);
      poses.push({ reponse: m.reponse, def: m.def, sens, cases, caseDef: place.i, cote: place.cote });
    }
  }

  // Premier mot : assez long, dans le coin en haut à gauche.
  let premier = null;
  for (let t = 0; t < 200 && !premier; t++) {
    const m = mots[Math.floor(alea() * mots.length)];
    if (m.reponse.length < 5 || (t < 150 && (recents.has(m.reponse) || !m.poids))) continue;
    premier = alea() < .5 ? etudier(m, 'H', Math.floor(alea() * 2), 1) : etudier(m, 'V', 1, Math.floor(alea() * 2));
  }
  if (!premier) return null;
  poser(premier);

  for (;;) {
    let mieux = null;
    for (let i = 0; i < total; i++) {
      if (!lettres[i]) continue;
      const l = Math.floor(i / N), c = i % N;
      for (const sens of ['H', 'V']) {
        if (occupe[sens][i]) continue;
        for (const [m, k] of mots.parLettre[lettres[i]] || []) {
          if (utilises.has(m.reponse)) continue;
          const e = etudier(m, sens, sens === 'H' ? l : l - k, sens === 'H' ? c - k : c);
          if (e && (!mieux || e.score > mieux.score)) mieux = e;
        }
      }
    }
    if (!mieux) break;
    poser(mieux);
  }

  const nbLettres = lettres.filter(Boolean).length, nbDefs = defs.filter(Boolean).length;
  const croisees = lettres.filter((x, i) => x && occupe.H[i] && occupe.V[i]).length;
  const repetes = poses.filter(p => recents.has(p.reponse)).length;
  return { taille, lettres, defs, mots: poses, vides: total - nbLettres - nbDefs,
    note: nbLettres + nbDefs * .4 + croisees * .5 - repetes * 3 };
}

// Garde la meilleure grille trouvée en un temps limité, sans bloquer l'écran.
async function genererGrille(mots, recents, taille = 10, dureeMs = 1500) {
  const fin = Date.now() + dureeMs;
  let mieux = null;
  do {
    const g = essayerGrille(mots, recents, taille);
    if (g && (!mieux || g.note > mieux.note)) mieux = g;
    await new Promise(r => setTimeout(r));
  } while (Date.now() < fin || !mieux);
  return mieux;
}

if (typeof module !== 'undefined') module.exports = { dimensions, enReponse, sansPrecision, preparerMots, essayerGrille, genererGrille };
