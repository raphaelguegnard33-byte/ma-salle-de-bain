// Géométrie de la salle de bain (mètres). x : gauche→droite en entrant, z : 0 = mur de la porte, -1,89 = mur du lavabo.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const ROOM = { W: 3.02, D: 1.89, H: 2.5, XL: .90, XR: 2.07, PIER: 1.74 };

// Matières texturées : [fichier, taille réelle en m, rugosité, relief]
const tailles = (l, m, r, n, p = '') => Object.fromEntries(l.split(' ').map(k => [p + k, [p + k, m, r, n]]));
const TEX = {
  ...tailles('chene noyer noirbois chenec miel teck', .9, .5), calacatta: ['calacatta', 1.7, .14], emeraude: ['emeraude', 1.7, .1], noirmarbre: ['noirmarbre', 1.7, .12], travertin: ['travertin', 1.6, .55], blanc: ['blanc', 2, .9],
  ...tailles('fsauge famande feucalyptus folive femeraude fsapin fperle frose fterre focre fciel fnuit fnoir fbordeaux', .64, .13, .75),
  ...tailles('zellige zelligevert zclair zmajorelle zmelange', .8, .13, .8), zetoile: ['zetoile', .72, .13, .8],
  // sols
  ...tailles('marbre mcreme mrose mgris msauge mvert mnoir mbleu', 1.6, .28, 0, 's_'), ...tailles('travertin tnoce pgrise', 1.6, .55, 0, 's_'), ...tailles('bourgogne ardoise quartz', 1.2, .55, 0, 's_'),
  ...tailles('terrazzo tzblanc tzrose tzterre tzgris tznoir', 1, .38, 0, 's_'), ...tailles('damier dnoir dbeige dgris dterre deuca', 1.2, .25, 0, 's_'), ...tailles('ciment cbleu cterre cnoir evert ebleu', .8, .6, 0, 's_'), ...tailles('moulin', .9, .6, 0, 's_'),
  ...tailles('hexa hblanc hterre hnoir hbleu', .7, .4, 0, 's_'), ...tailles('chene bclair bnoyer bgris', 1.08, .5, 0, 's_'), ...tailles('lchene lnoyer lclair', .95, .5, 0, 's_'), ...tailles('beton bgclair bfonce bsauge', 2, .6, 0, 's_'), ...tailles('tomette', 1, .45, 0, 's_'), ...tailles('zblanc zsauge', .45, .25, 0, 's_'),
};
const FINI = { p: { roughness: .82 }, l: { roughness: .38 }, e: { roughness: .1 }, s: { roughness: .42 }, t: { roughness: 1, nm: 1 } }; // clés « lettre#couleur »
const BASE = {
  cuivre: { color: '#b8704a', roughness: .2, metalness: 1 },
  plafond: { color: '#f4f1ec', roughness: .95 }, porte: { color: '#f1eee8', roughness: .4 },
  noirmat: { color: '#17171a', roughness: .42, metalness: .6 }, laiton: { color: '#c99b4e', roughness: .24, metalness: 1 },
  or: { color: '#e0ae52', roughness: .13, metalness: 1 }, bronze: { color: '#8d6a4b', roughness: .28, metalness: 1 }, chrome: { color: '#d8dadd', roughness: .1, metalness: 1 },
  blancmat: { color: '#f2efe9', roughness: .38 }, blancbrillant: { color: '#f8f7f4', roughness: .06 }, noirbain: { color: '#1b1b1d', roughness: .35 },
  terre: { color: '#c2a886', roughness: .6 }, sable: { color: '#dccdb6', roughness: .5 },
  linge: { color: '#efe9df', roughness: 1, nm: 1 }, linge2: { color: '#b9a88f', roughness: 1, nm: 1 }, lingef: { color: '#2c2b2c', roughness: 1, nm: 1 }, lingev: { color: '#34584b', roughness: 1, nm: 1 }, linget: { color: '#bb8064', roughness: 1, nm: 1 },
  feuille: { color: '#3f6b3a', roughness: .5, side: 2 }, feuille2: { color: '#7c9270', roughness: .6, side: 2 }, tige: { color: '#6a5638', roughness: .9 }, terreau: { color: '#2a2019', roughness: 1 },
  ambre: { color: '#5e3416', roughness: .1 }, cire: { color: '#f3e8d3', roughness: .6 },
  nickel: { color: '#bdb6ab', roughness: .24, metalness: 1 }, laqblanc: { color: '#ece8e0', roughness: .42 }, laqsauge: { color: '#8f9c86', roughness: .4 }, laqrose: { color: '#cfae9f', roughness: .5 }, laqnuit: { color: '#1d2f4b', roughness: .35 }, laqgraph: { color: '#3b3d40', roughness: .4 }, laqbord: { color: '#4a1f29', roughness: .32 },
  lingeo: { color: '#8a8a63', roughness: 1, nm: 1 }, linges: { color: '#94a18a', roughness: 1, nm: 1 }, linger: { color: '#cfae9f', roughness: 1, nm: 1 }, lingen: { color: '#3a4f70', roughness: 1, nm: 1 }, lingeb: { color: '#6a3843', roughness: 1, nm: 1 }, lingeg: { color: '#8b8a88', roughness: 1, nm: 1 },
  ...Object.fromEntries(['ledm', 'lede', 'ledn'].map(k => [k, { color: '#ffffff', emissive: '#ffd9a6', emissiveIntensity: 3.2 }])), opalel: { color: '#fff7ea', emissive: '#ffdfb4', emissiveIntensity: 1.7, roughness: .3 }, spot: { color: '#ffffff', emissive: '#fff0dc', emissiveIntensity: 4 }, opale: { color: '#fff7ea', emissive: '#ffdfb4', emissiveIntensity: 1.7, roughness: .3 },
  flamme: { color: '#ffb75e', emissive: '#ffa23e', emissiveIntensity: 4 },
  verre: { color: '#a9b8b4', roughness: .02, metalness: 0, envMapIntensity: .3, transparent: true, opacity: .08, depthWrite: false, side: 2 },
  cannele: { color: '#e8f0ec', roughness: .12, envMapIntensity: .6, transparent: true, opacity: .34, depthWrite: false, side: 2 },
  miroir: { color: '#ffffff', roughness: .02, metalness: 1 }, art1: { color: '#c9b79c', roughness: .9 }, art2: { color: '#8a5a3c', roughness: .9 },
};

// ------ Les six ambiances ------
export const STYLES = { // un seul esprit : zelliges verts fins, bois et laiton
  sauge: { nom: 'Sauge et chêne', peinture: 'sauge', douche: 'fsauge', dFond: 'fsauge', nicheIn: 'fsauge', sol: 's_marbre', estrade: 's_marbre', mur: 'blanc', fond: 'blanc', droite: 'arch', dMat: 'blanc', bois: 'chene', plan: 'calacatta', forme: 'oval', miroir: 'arch', meuble: 'tiroirs', deco: 'niches', linge2: 't#94a18a', plante: 'strelitzia', pot: 'blancmat', metal: 'laiton', vasque: 'blancbrillant', bain: 'blancmat', lampe: 'globe', verre: 'laitonarc', linge: 'linge', porte: 'porte', tete: 'rond' },
  amande: { nom: 'Vert amande et chêne', peinture: 'tilleul', douche: 'famande', dFond: 'famande', nicheIn: 'famande', sol: 's_travertin', estrade: 's_travertin', mur: 'blanc', fond: 'blanc', droite: 'arch', dMat: 'blanc', bois: 'chene', plan: 'travertin', forme: 'oval', miroir: 'round', meuble: 'flute', deco: 'niches', linge2: 't#94a18a', plante: 'olivier', pot: 'blancmat', metal: 'laiton', vasque: 'blancbrillant', bain: 'blancmat', lampe: 'globe', verre: 'laitonarc', linge: 'linge', porte: 'porte', tete: 'rond' },
  eucalyptus: { nom: 'Eucalyptus et chêne', peinture: 'eucalyptus', douche: 'feucalyptus', dFond: 'laqblanc', nicheIn: 'feucalyptus', sol: 's_marbre', estrade: 's_marbre', mur: 'blanc', fond: 'feucalyptus', droite: 'slats', dMat: 'chene', bois: 'chene', plan: 'calacatta', forme: 'oval', miroir: 'round', meuble: 'tiroirs', deco: 'shelves', linge2: 't#94a18a', plante: 'strelitzia', pot: 'blancmat', metal: 'laiton', vasque: 'blancbrillant', bain: 'blancmat', lampe: 'globe', verre: 'laitonarc', linge: 'linge', porte: 'porte', tete: 'rond' },
  olive: { nom: 'Olive et noyer', peinture: 'tilleulg', moulure: 1, douche: 'folive', dFond: 'folive', nicheIn: 'folive', sol: 's_travertin', estrade: 's_travertin', mur: 'blanc', fond: 'blanc', droite: 'arch', dMat: 'blanc', bois: 'noyer', plan: 'travertin', forme: 'oval', miroir: 'arch', meuble: 'flute', deco: 'niches', linge2: 't#8a8a63', plante: 'olivier', pot: 'sable', metal: 'laiton', vasque: 'blancbrillant', bain: 'blancmat', lampe: 'globe', verre: 'laitonarc', linge: 'linge', porte: 'porte', tete: 'rond' },
  emeraude: { nom: 'Émeraude et noyer', peinture: 'eau', moulure: 1, douche: 'femeraude', dFond: 'femeraude', nicheIn: 'femeraude', sol: 's_marbre', estrade: 's_marbre', mur: 'blanc', fond: 'blanc', droite: 'arch', dMat: 'blanc', bois: 'noyer', plan: 'calacatta', forme: 'slipper', miroir: 'round', meuble: 'tiroirs', deco: 'niches', linge2: 't#34584b', plante: 'strelitzia', pot: 'blancmat', jupe: 'laiton', metal: 'laiton', vasque: 'blancbrillant', bain: 'blancmat', lampe: 'globe', verre: 'laitonarc', linge: 'linge', porte: 'porte', tete: 'rond' },
  sapin: { nom: 'Vert sapin et noyer', peinture: 'saugec', moulure: 1, douche: 'fsapin', dFond: 'noirbois', nicheIn: 'fsapin', sol: 's_travertin', estrade: 's_travertin', mur: 'blanc', fond: 'fsapin', droite: 'slats', dMat: 'noyer', bois: 'noyer', plan: 'calacatta', forme: 'oval', miroir: 'arch', meuble: 'tiroirs', deco: 'shelves', linge2: 't#34584b', plante: 'strelitzia', pot: 'blancmat', metal: 'laiton', vasque: 'blancbrillant', bain: 'blancmat', lampe: 'globe', verre: 'laitonarc', linge: 'linge', porte: 'porte', tete: 'rond' },
};

const cache = {}, attente = {};
export function materials(texBase, maxAniso = 4) {
  const L = new THREE.TextureLoader(), out = {};
  const tex = (f, srgb) => cache[f] ??= (() => { let t; attente[f] = new Promise(r => { t = L.load(`${texBase}${f}.jpg`, r, undefined, r); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; return t; })();
  const mat = key => out[key] ??= (() => {
    let m;
    if (TEX[key]) {
      const [f, , r, n] = TEX[key];
      m = new THREE.MeshStandardMaterial({ map: tex(f, true), roughness: r });
      if (n) { m.normalMap = tex(f + '_n'); m.normalScale.set(n, n); }
      if (key === 'onyx') { m.emissiveMap = m.map; m.emissive.set('#ffffff'); m.emissiveIntensity = .62; }
    } else {
      const { nm, ...p } = key[1] === '#' ? { ...FINI[key[0]], color: key.slice(1) } : BASE[key]; m = new THREE.MeshStandardMaterial(p);
      if (nm) { m.normalMap = tex('eponge_n'); m.normalScale.set(.7, .7); }
    }
    m.name = key; return m;
  })();
  mat.pret = () => Promise.all(Object.values(attente)); // toutes les images demandées sont là
  return mat;
}

// S : description complète de la pièce, donnée par resoudre() dans choix.js
export function build(S, h, mat) {
  const id = '', { W, D, H, XL, XR, PIER } = ROOM, bins = new Map();
  let R = 7; const rnd = () => (R = (R * 16807) % 2147483647) / 2147483647;
  const mx = new THREE.Matrix4(), V = (x, y, z) => new THREE.Vector3(x, y, z);
  // Ajoute une géométrie, avec des UV en mètres réels calculés face par face
  function add(g, key, x = 0, y = 0, z = 0, ry = 0, front = false, rx = 0, rz = 0) {
    g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.applyMatrix4(mx.makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z));
    const p = g.attributes.position, s = TEX[key]?.[1] ?? .25, uv = new Float32Array(p.count * 2), a = V(), b = V(), c = V(), e = V(), n = V();
    for (let i = 0; i < p.count; i += 3) {
      a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
      n.crossVectors(e.subVectors(b, a), c.clone().sub(a)); const X = Math.abs(n.x), Y = Math.abs(n.y), Z = Math.abs(n.z);
      [a, b, c].forEach((q, k) => { const u = Y >= X && Y >= Z ? [q.x, -q.z] : X > Z ? [q.z + .37, q.y] : [q.x, q.y]; uv[(i + k) * 2] = u[0] / s; uv[(i + k) * 2 + 1] = u[1] / s; });
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const k = (front ? 'F_' : 'R_') + key; bins.has(k) || bins.set(k, []); bins.get(k).push(g);
  }
  const box = (w, hh, d, k, x, y, z, f, ry = 0) => add(new THREE.BoxGeometry(w, hh, d), k, x, y, z, ry, f);
  const rbox = (w, hh, d, r, k, x, y, z, f) => add(new RoundedBoxGeometry(w, hh, d, 3, Math.min(r, w / 2.01, hh / 2.01, d / 2.01)), k, x, y, z, 0, f);
  const cyl = (r1, r2, hh, k, x, y, z, o = {}) => add(new THREE.CylinderGeometry(r1, r2, hh, o.s ?? 32), k, x, y, z, 0, o.f, o.rx, o.rz);
  const tube = (pts, r, k, f) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p)), false, 'catmullrom', .25), 40, r, 12), k, 0, 0, 0, 0, f);
  const sph = (r, k, x, y, z) => add(new THREE.SphereGeometry(r, 28, 20), k, x, y, z);
  // Mur : rectangle visible de l'intérieur seulement
  const wall = (w, hh, k, x, y, z, ry, f) => add(new THREE.PlaneGeometry(w, hh), k, x, y, z, ry, f);
  const PI = Math.PI, m = S.metal, wood = S.bois;

  // --- Sol, plafond, murs ---
  add(new THREE.PlaneGeometry(W, D), S.sol, W / 2, 0, -D / 2, 0, false, -PI / 2);
  add(new THREE.PlaneGeometry(W, D), 'plafond', W / 2, H, -D / 2, 0, false, PI / 2);
  wall(D, H, S.douche, 0, H / 2, -D / 2, PI / 2);
  wall(XR - XL, H, S.mur, (XL + XR) / 2, H / 2, -D, 0);
  wall(W - XR, H, S.fond, (XR + W) / 2, H / 2, -D, 0);
  // Mur technique de la douche (décroché de 15 cm visible sur les photos), avec niche
  { const nx = .47, nw = .34, ny = h + 1.02, nh = .34, z = -PIER, t = .10;
    wall(nx, H, S.douche, nx / 2, H / 2, z, 0); wall(XL - nx - nw, H, S.douche, (XL + nx + nw) / 2, H / 2, z, 0);
    wall(nw, ny, S.douche, nx + nw / 2, ny / 2, z, 0); wall(nw, H - ny - nh, S.douche, nx + nw / 2, (H + ny + nh) / 2, z, 0);
    wall(nw, nh, S.dFond && id === 'spa' ? 'pierre' : S.douche, nx + nw / 2, ny + nh / 2, z - t, 0);
    box(nw, .008, t, m, nx + nw / 2, ny, z - t / 2); box(nw, .008, t, m, nx + nw / 2, ny + nh, z - t / 2); box(.008, nh, t, m, nx, ny + nh / 2, z - t / 2); box(.008, nh, t, m, nx + nw, ny + nh / 2, z - t / 2);
    box(nw - .03, .008, .01, 'ledn', nx + nw / 2, ny + nh - .01, z - .02);
    cyl(.027, .027, .15, 'ambre', nx + .07, ny + .08, z - .05); cyl(.012, .012, .035, 'noirmat', nx + .07, ny + .172, z - .05);
    cyl(.027, .027, .13, S.bain === 'noirbain' ? 'sable' : 'noirbain', nx + .15, ny + .07, z - .05); cyl(.012, .012, .035, m, nx + .15, ny + .152, z - .05);
    rbox(.09, .025, .06, .01, 'cire', nx + .26, ny + .017, z - .05);
    wall(D - PIER, H, S.douche, XL, H / 2, -(D + PIER) / 2, PI / 2); }

  // --- Mur de droite, derrière la baignoire ---
  if (S.droite === 'slats') { wall(D, H, S.dFond, W, H / 2, -D / 2, -PI / 2); const n = 38; for (let i = 0; i < n; i++) box(.028, H - h, .03, S.dMat, W - .014, (H + h) / 2, -(i + .5) * D / n); box(.012, .012, D, 'ledm', W - .04, H - .012, -D / 2); }
  else if (S.droite === 'arch') {
    const s = new THREE.Shape([[0, 0], [D, 0], [D, H - h], [0, H - h]].map(p => new THREE.Vector2(...p))), o = new THREE.Path(), r = .62, c = D / 2, y = 1.42;
    o.moveTo(c - r, .0001); o.lineTo(c - r, y); o.absarc(c, y, r, PI, 0, true); o.lineTo(c + r, .0001); o.closePath(); s.holes.push(o);
    add(new THREE.ExtrudeGeometry(s, { depth: .055, bevelEnabled: false, curveSegments: 40 }), S.dMat, W, h, 0, PI / 2 * -1 + 0, false); // repositionné ci-dessous
    const l = bins.get('R_' + S.dMat), g = l[l.length - 1], b = new THREE.Box3().setFromBufferAttribute(g.attributes.position); g.translate(W - b.max.x, 0, -b.max.z);
    wall(D, H, S.dFond, W - .001, H / 2, -D / 2, -PI / 2);
    const arc = [[W - .045, h + .02, -c + r - .012]]; for (let i = 0; i <= 14; i++) { const a = i / 14 * PI; arc.push([W - .045, h + y + Math.sin(a) * (r - .012), -c + Math.cos(a) * (r - .012)]); } arc.push([W - .045, h + .02, -c - r + .012]);
    tube(arc, .006, 'ledm');
  } else {
    wall(D, H, S.dMat, W, H / 2, -D / 2, -PI / 2);
    if (S.droite === 'onyx') for (const z of [0, .63, 1.26, 1.89]) box(.012, H - h, .014, m, W - .006, (H + h) / 2, -Math.min(D - .007, Math.max(.007, z)));
    if (S.droite === 'panel') { box(.012, .012, D, 'ledm', W - .012, H - .012, -D / 2); if (S.moulure) for (const [z, w] of [[.33, .44], [.945, .62], [1.56, .44]]) { const y0 = h + .16, y1 = H - .2, q = .02; for (const s of [-1, 1]) box(q, y1 - y0, q, S.dMat, W - .008, (y0 + y1) / 2, -z + s * w / 2); for (const y of [y0, y1]) box(q, q, w + q, S.dMat, W - .008, y, -z); } }
    if (S.droite === 'cadres') for (const [z, w] of [[.33, .42], [.945, .62], [1.56, .42]]) { const y0 = h + .25, y1 = H - .2, q = .012; for (const s of [-1, 1]) box(q, y1 - y0, q, m, W - .006, (y0 + y1) / 2, -z + s * w / 2); for (const y of [y0, y1]) box(q, q, w + q, m, W - .006, y, -z); }
  }

  // --- Les deux estrades, bandeau lumineux sous le nez de marche ---
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? 0 : XR, w = s < 0 ? XL : W - XR, e = s < 0 ? XL : XR, es = s < 0 && S.estradeG || S.estrade;
    rbox(w, .045, D, .008, es, x0 + w / 2, h - .0225, -D / 2); box(w - .05, h - .045, D, es, x0 + w / 2 + s * .025, (h - .045) / 2, -D / 2);
    box(.012, .01, D - .02, 'lede', e + s * .03, h - .052, -D / 2);
    box(.004, .003, D - .04, m, e + s * .035, h + .0005, -D / 2); // bande antidérapante
  }

  // --- Douche ---
  box(.72, .004, .05, m, .45, h + .002, -PIER + .06); for (let i = 0; i < 14; i++) box(.03, .001, .012, 'noirbain', .125 + i * .05, h + .0046, -PIER + .06);
  cyl(.01, .01, .24, m, .45, H - .12, -1.22); S.tete === 'carre' ? rbox(.32, .014, .32, .005, m, .45, H - .24, -1.22) : cyl(.16, .16, .014, m, .45, H - .24, -1.22, { s: 48 });
  { const z = -PIER, x = .24, y = h + 1.05; rbox(.09, .24, .014, .012, m, x, y, z + .008); for (const d of [-.06, .06]) cyl(.026, .026, .045, m, x, y + d, z + .035, { rx: PI / 2 });
    cyl(.011, .011, .035, m, x - .12, y - .02, z + .018, { rx: PI / 2 }); cyl(.011, .009, .2, m, x - .12, y + .09, z + .045); cyl(.03, .03, .022, m, x - .12, y + .19, z + .055, { rx: 1.2 });
    tube([[x - .12, y - .01, z + .045], [x - .13, y - .35, z + .05], [x - .07, y - .52, z + .05], [x - .01, y - .3, z + .045], [x, y - .11, z + .02]], .006, m); }
  if (id === 'spa' || id === 'medi') { cyl(.15, .15, .03, wood, .27, h + .43, -.32); for (let i = 0; i < 3; i++) { const a = i * 2.09 + .4; tube([[.27 + Math.cos(a) * .09, h + .42, -.32 + Math.sin(a) * .09], [.27 + Math.cos(a) * .14, h, -.32 + Math.sin(a) * .14]], .012, wood); } rbox(.2, .035, .15, .015, S.linge2, .27, h + .463, -.32); rbox(.19, .035, .14, .015, S.linge, .27, h + .498, -.32); }

  // --- Verrière (entrée côté porte) ---
  { const x = XL - .035, z0 = -PIER, z1 = -.80, top = S.verre === 'cannele' ? 2.15 : H, L = z1 - z0, zc = (z0 + z1) / 2, hh = top - h, yc = h + hh / 2, t = .028;
    const v = z => box(t, hh, t, m, x, yc, z), hz = (y, a = z0, b = z1, q = t) => box(q * .92, q, b - a - 2 * t, m, x, y, (a + b) / 2);
    if (S.verre === 'cannele') { // variante : verre cannelé, bord arrondi, sans quadrillage
      const pts = [], r = .28; for (let i = 0; i <= 90; i++) pts.push([x, z0 + (L - r) * i / 90]); for (let i = 1; i <= 30; i++) { const a = i / 30 * PI / 2; pts.push([x - r + Math.cos(a) * r, z1 - r + Math.sin(a) * r]); }
      const P = [], I = [], n = 360, at = u => { const q = u * (pts.length - 1), i = Math.min(pts.length - 2, q | 0), f = q - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]]; };
      for (let i = 0; i <= n; i++) { const [a, b, dz, dx] = at(i / n), l = Math.hypot(dz, dx), o = Math.abs(Math.sin(i / n * PI * 45)) * .007; for (const y of [h + .012, top]) P.push(a + dz / l * o, y, b - dx / l * o); if (i) I.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2 - 1, i * 2, i * 2 + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); add(g, 'cannele');
      for (const y of [h + .008, top]) tube(pts.filter((_, i) => i % 6 === 0).map(p => [p[0] + .003, y, p[1]]), .009, m);
    } else {
      wall(L - .02, hh - .02, 'verre', x, yc, zc, PI / 2); v(z0 + t / 2); v(z1 - t / 2); hz(h + t / 2); hz(top - t / 2);
      const q = .018, cols = n => { for (let i = 1; i < n; i++) box(q, hh, q, m, x, yc, z0 + L * i / n); };
      if (S.verre === 'grille') { cols(3); for (const y of [h + .85, h + 1.45]) hz(y, z0, z1, q); if (id === 'medi') box(.03, .85, L - .03, S.estrade, x, h + .425, zc); }
      if (S.verre === 'lignes') { cols(5); hz(h + 1.9, z0, z1, q); }
      if (S.verre === 'laitonarc') { cols(2); hz(h + 1.72, z0, z1, q); for (const k of [0, 1]) { const c = z0 + L * (k + .5) / 2, r = L / 4 - .02, a = []; for (let i = 0; i <= 16; i++) { const f = i / 16 * PI; a.push([x, h + 1.72 - r + Math.sin(f) * r, c + Math.cos(f) * r]); } tube(a, .007, m); } }
      if (S.verre === 'artdeco') { cols(2); hz(h + .35, z0, z1, q); hz(h + 1.75, z0, z1, q); for (let i = 1; i < 8; i++) { const a = i / 8 * PI, r = L / 2 - .02; tube([[x, h + 1.76, zc], [x, h + 1.76 + Math.sin(a) * Math.min(.44, r / Math.max(.25, Math.abs(Math.cos(a)))) * .98, zc + Math.cos(a) * r]], .0055, m); } }
    } }

  // --- Vasques et baignoire : surface continue en anneaux ---
  function tub(a, b, hh, o) { // a : demi-largeur x, b : demi-longueur z
    const n = 96, rg = [], t = o.t ?? .03, e = o.e ?? 2; // [retrait, y, échelle]
    for (let i = 0; i <= 14; i++) { const u = i / 14; rg.push([(o.pied ?? .22) * Math.pow(1 - u, 1.8), u * hh, 0]); }
    for (let i = 1; i <= 5; i++) { const w = i / 5 * PI; rg.push([0, hh + Math.sin(w) * t * .35, (1 - Math.cos(w)) / 2 * t]); }
    for (let i = 1; i <= 18; i++) { const u = i / 18; rg.push([.34 * Math.pow(u, 2.6), hh - (hh - .09 * (hh / .57)) * Math.sin(u * PI / 2) ** 1.0, t]); }
    for (const q of [.55, .8, .97, 1]) rg.push([.34 + .66 * q, .09 * (hh / .57) - .012 * q * (hh / .57), t]);
    const P = [], I = [];
    rg.forEach(([k, y, d], j) => { for (let i = 0; i < n; i++) { const w = i / n * 2 * PI, c = Math.cos(w), s = Math.sin(w), f = q => Math.sign(q) * Math.pow(Math.abs(q), 2 / e), up = (o.up ?? 0) * Math.pow(Math.abs(s), 3) * (y / hh) ** 2; P.push(f(c) * (a - d) * (1 - k), y + up, f(s) * (b - d) * (1 - k * a / b * (k > .5 ? b / a : 1))); }
      if (j) for (let i = 0; i < n; i++) { const p = (j - 1) * n + i, q = (j - 1) * n + (i + 1) % n; I.push(p, p + n, q, q, p + n, q + n); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const bx = 2.56, bz = -.93, bh = .56, BL = .74;
  { const F = { oval: { e: 2.35, pied: .26, t: .035 }, slipper: { e: 2.1, pied: .3, t: .03, up: .13 }, squircle: { e: 4.2, pied: .1, t: .028 } }[S.forme];
    add(tub(.355, BL, bh, F), S.bain, bx, h, bz);
    if (S.jupe) { const g = new THREE.TorusGeometry(1, .012, 8, 90); g.scale(.262, BL * .86, 1); add(g, m, bx, h + .02, bz, 0, false, PI / 2); }
    cyl(.028, .028, .004, m, bx, h + .083, bz);
    // Mitigeur sur pied
    const z = -D + .085, y = h + .92; cyl(.045, .045, .012, m, bx, h + .006, z); tube([[bx, h, z], [bx, h + .5, z], [bx, y - .06, z], [bx, y, z + .05], [bx, y, z + .16], [bx, y - .015, z + .2], [bx, y - .06, z + .215]], .014, m); cyl(.02, .02, .06, m, bx + .04, h + .72, z, { rz: PI / 2 }); cyl(.006, .006, .07, m, bx + .07, h + .75, z);
    cyl(.012, .01, .2, m, bx - .07, h + .78, z + .02); box(.07, .01, .012, m, bx - .035, h + .72, z + .01); tube([[bx - .07, h + .68, z + .02], [bx - .1, h + .4, z + .03], [bx - .03, h + .3, z + .03], [bx, h + .55, z + .012]], .006, m);
    // Pont de baignoire
    const tz = bz + .16, ty = h + bh + .024; rbox(.80, .02, .17, .006, wood, bx, ty, tz); cyl(.035, .033, .07, 'cire', bx - .2, ty + .045, tz); sph(.006, 'flamme', bx - .2, ty + .09, tz); cyl(.028, .028, .06, 'cire', bx - .12, ty + .04, tz + .02); rbox(.2, .03, .13, .012, S.linge2, bx + .16, ty + .025, tz); rbox(.19, .028, .12, .012, S.linge, bx + .16, ty + .053, tz); }

  // --- Meuble vasque ---
  const vx = (XL + XR) / 2 + .01, vw = 1.02, vd = .46, vz = -D + vd / 2;
  rbox(vw, .36, vd - .02, .012, wood, vx, .66, vz - .01); rbox(vw + .02, .04, vd + .01, .006, S.plan, vx, .86, vz + .005); box(vw - .04, .008, .012, 'ledn', vx, .476, vz + .1);
  if (S.meuble === 'flute') { const n = 38; for (let i = 0; i < n; i++) cyl(.0128, .0128, .35, wood, vx - vw / 2 + (i + .5) * vw / n, .66, vz + vd / 2 - .018, { s: 12 }); box(vw, .008, .012, m, vx, .833, vz + vd / 2 - .008); }
  else { box(vw - .02, .004, .004, 'noirbain', vx, .66, vz + vd / 2 - .0195); for (const y of [.79, .61]) { box(.26, .012, .012, m, vx, y, vz + vd / 2 + .004); for (const s of [-1, 1]) box(.012, .012, .024, m, vx + s * .12, y, vz + vd / 2 - .008); } }
  add(tub(.235, .165, .125, S.forme === 'squircle' ? { e: 5, pied: .08, t: .016 } : { e: 2, pied: .32, t: .014 }), S.vasque, vx, .88, vz + .04);
  { const z = -D, y = 1.115; cyl(.022, .022, .012, m, vx, y, z + .006, { rx: PI / 2 }); tube([[vx, y, z], [vx, y, z + .15], [vx, y - .01, z + .185], [vx, y - .035, z + .195]], .011, m); for (const s of [-1, 1]) { cyl(.02, .02, .012, m, vx + s * .1, y, z + .006, { rx: PI / 2 }); cyl(.011, .011, .05, m, vx + s * .1, y, z + .03, { rx: PI / 2 }); box(.055, .009, .009, m, vx + s * .1, y, z + .055); } }
  cyl(.032, .032, .13, 'ambre', vx + .36, .945, vz - .06); cyl(.007, .007, .045, 'noirmat', vx + .36, 1.03, vz - .06); box(.045, .009, .012, 'noirmat', vx + .345, 1.053, vz - .06);
  cyl(.04, .036, .07, S.vasque === 'or' ? 'or' : 'sable', vx - .36, .915, vz - .06); cyl(.12, .12, .008, m, vx + .36, .884, vz - .05);
  // Panier et serviettes roulées au sol sous le meuble
  for (let i = 0; i < 4; i++) cyl(.055, .055, .3, i % 2 ? S.linge : S.linge2, vx - .21 + i * .125, .058, vz - .02, { rx: PI / 2 });

  // --- Miroir rétroéclairé ---
  { const z = -D + .035, disc = (grow, k, zz, dep) => { let s = new THREE.Shape(), y = 1.66; if (S.miroir === 'round') s.absarc(0, 0, .40 + grow, 0, 2 * PI); else if (S.miroir === 'arch') { const w = .34 + grow; s.moveTo(-w, -.43 - grow); s.lineTo(w, -.43 - grow); s.lineTo(w, .12); s.absarc(0, .12, w, 0, PI); s.lineTo(-w, -.43 - grow); } else { const w = .43 + grow, q = .44 + grow; s.moveTo(-w, -q); s.lineTo(w, -q); s.lineTo(w, q); s.lineTo(-w, q); s.closePath(); }
      add(dep ? new THREE.ExtrudeGeometry(s, { depth: dep, bevelEnabled: false, curveSegments: 48 }) : new THREE.ShapeGeometry(s, 48), k, vx, y, zz); };
    disc(-.02, 'ledn', -D + .012, .006); disc(.012, m, z - .012, .012); disc(0, 'miroir', z + .003, 0); }
  // Luminaires de part et d'autre
  for (const s of [-1, 1]) { const x = vx + s * .475, z = -D;
    if (S.lampe === 'globe') { cyl(.035, .035, .014, m, x, 1.62, z + .007, { rx: PI / 2 }); tube([[x, 1.62, z], [x, 1.62, z + .07], [x, 1.66, z + .085]], .007, m); sph(.055, 'opale', x, 1.72, z + .085); }
    if (S.lampe === 'tube') { box(.024, .62, .02, m, x, 1.66, z + .012); cyl(.013, .013, .56, 'opale', x, 1.66, z + .036); }
    if (S.lampe === 'pendant') { cyl(.003, .003, H - 1.86, 'noirmat', x, (H + 1.86) / 2, z + .13); if (id === 'medi') { for (let i = 0; i < 9; i++) { const a = i / 8, r = .03 + .07 * Math.sin(a * PI * .8 + .25); add(new THREE.TorusGeometry(r, .005, 6, 28), 'chene', x, 1.88 - a * .15, z + .13, 0, false, PI / 2); } sph(.03, 'opale', x, 1.78, z + .13); } else { cyl(.035, .075, .13, 'linge', x, 1.80, z + .13); cyl(.066, .066, .004, 'opale', x, 1.737, z + .13); } } }
  if (S.lustre) { const y = H - .2; cyl(.05, .05, .02, m, vx, H - .01, -.75); cyl(.006, .006, .2, m, vx, H - .1, -.75); for (const [r, d, n] of [[.2, 0, 20], [.12, -.07, 12]]) { add(new THREE.TorusGeometry(r, .008, 8, 48), m, vx, y + d, -.75, 0, false, PI / 2); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; cyl(.008, .008, .08, 'opalel', vx + Math.cos(a) * r, y + d - .045, -.75 + Math.sin(a) * r, { s: 10 }); } } }

  // --- Déco au-dessus de la robinetterie de baignoire ---
  const sx = (XR + W) / 2 + (S.droite === 'arch' ? -.03 : 0);
  const items = [(x, y, z) => { rbox(.24, .05, .13, .02, S.linge, x, y + .025, z); rbox(.23, .05, .125, .02, S.linge2, x, y + .075, z); }, (x, y, z) => { cyl(.03, .045, .16, 'terre', x, y + .08, z); cyl(.015, .03, .05, 'terre', x, y + .185, z); }, (x, y, z) => { cyl(.03, .03, .1, 'cire', x, y + .05, z); cyl(.026, .026, .06, 'cire', x + .07, y + .03, z + .01); }, (x, y, z) => { cyl(.028, .028, .14, 'ambre', x, y + .07, z); cyl(.02, .02, .11, 'sable', x + .065, y + .055, z); }, (x, y, z) => trail(x, y, z)];
  function leaf(len, w, bend, k, x, y, z, ry, tilt) { const P = [], I = [], n = 8; for (let i = 0; i <= n; i++) { const u = i / n, q = Math.sin(Math.pow(u, .75) * PI) * w / 2, yy = -bend * u * u * len, zz = u * len; P.push(-q, yy + q * .3, zz, 0, yy, zz, q, yy + q * .3, zz); if (i) for (const s of [0, 1]) { const a = (i - 1) * 3 + s, b = i * 3 + s; I.push(a, b, a + 1, a + 1, b, b + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.rotateX(-tilt); g.rotateY(ry); g.computeVertexNormals(); add(g, k, x, y, z); }
  function trail(x, y, z) { cyl(.05, .038, .085, S.bain === 'noirbain' ? 'sable' : 'blancmat', x, y + .043, z); for (let j = 0; j < 9; j++) { const a = j / 9 * 2 * PI; let px = x + Math.cos(a) * .03, py = y + .09, pz = z + Math.sin(a) * .03; const L = 4 + (rnd() * 5 | 0); for (let i = 0; i < L; i++) { leaf(.05, .034, .5, 'feuille', px, py, pz, a * 2 + i * 2.1, .2 - i * .1); px += Math.cos(a) * .014; pz = Math.max(-D + .02, pz + Math.sin(a) * .008 + .006); py -= i < 2 ? -.008 : .032; } } }
  if (S.deco === 'shelves') [1.42, 1.76, 2.1].forEach((y, i) => { box(.76, .026, .17, S.fond === 'noyer' ? 'noirbois' : wood, sx, y, -D + .085); box(.72, .006, .008, 'ledn', sx, y - .016, -D + .03); const pick = [[0, 3], [1, 4], [2, 0]][i]; items[pick[0]](sx - .2, y + .013, -D + .09); items[pick[1]](sx + .2, y + .013, -D + .09); });
  else [-.21, .21].forEach((dx, i) => { const w = .15, y0 = 1.42, r = w; const s = new THREE.Shape(); s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, .42); s.absarc(0, .42, r, 0, PI); s.lineTo(-w, 0); const o = new THREE.Path(), q = w - .014; o.moveTo(-q, .014); o.lineTo(q, .014); o.lineTo(q, .42); o.absarc(0, .42, q, 0, PI); o.lineTo(-q, .014); const f = s.clone(); f.holes.push(o); add(new THREE.ExtrudeGeometry(f, { depth: .13, bevelEnabled: false, curveSegments: 28 }), id === 'palace' ? 'or' : S.mur, sx + dx, y0, -D); add(new THREE.ShapeGeometry(s, 28), id === 'palace' ? 'calacatta' : S.nicheIn ?? 'zellige', sx + dx, y0, -D + .004); box(.25, .014, .12, id === 'palace' ? 'or' : wood, sx + dx, y0 + .27, -D + .06); box(.2, .006, .006, 'ledn', sx + dx, y0 + .26, -D + .02); items[i ? 4 : 1](sx + dx, y0 + .277, -D + .065); items[i ? 2 : 3](sx + dx - .03, y0 + .014, -D + .065); });

  // --- Grande plante, au bout de la baignoire côté porte ---
  if (S.plante !== 'sans') { const px = W - .155, pz = -.115; cyl(.09, .07, .2, { spa: 'sable', marbre: 'blancmat', medi: 'terre', noir: 'noirbain', palace: 'or', onyx: 'noirbain' }[id] ?? S.pot, px, h + .1, pz); cyl(.082, .082, .006, 'terreau', px, h + .198, pz);
    if (S.plante === 'strelitzia') for (let i = 0; i < 8; i++) { const a = -1.9 - i * .42 + rnd() * .2, L = .45 + rnd() * .55, r = .05 + rnd() * .09, ex = Math.min(W - .05, px + Math.cos(a) * r), ez = Math.min(-.03, pz + Math.sin(a) * r); tube([[px, h + .19, pz], [(px + ex) / 2, h + .2 + L * .5, (pz + ez) / 2], [ex, h + .2 + L, ez]], .006, 'feuille'); leaf(.34, .15, .45, 'feuille', ex, h + .2 + L, ez, Math.atan2(-.9 - rnd() * .5, Math.cos(a) * .9 - .5 + rnd() * .5) * 0 + PI + .3 + (rnd() - .3) * 1.5, .75 + rnd() * .4); }
    else { tube([[px, h + .19, pz], [px - .015, h + .5, pz - .01], [px + .005, h + .8, pz]], .011, 'tige'); for (let i = 0; i < 24; i++) { const a = rnd() * 2 * PI, y0 = h + .65 + rnd() * .2, L = .16 + rnd() * .18, ex = Math.min(W - .03, px + Math.cos(a) * L * .7), ez = Math.min(-.02, pz + Math.sin(a) * L * .7), ey = y0 + L * .9; tube([[px, y0, pz], [ex, ey, ez]], .0025, 'tige'); for (let j = 0; j < 12; j++) { const u = .25 + j / 14; leaf(.055, .014, .2, 'feuille2', px + (ex - px) * u, y0 + (ey - y0) * u, pz + (ez - pz) * u, rnd() * 6.28, rnd() * 1 - .1); } } } }

  // --- Tapis, spots ---
  rbox(.62, .016, .46, .008, S.linge2, vx - .03, .009, -.98);
  for (const [x, z] of [[.45, -.45], [1.18, -.5], [1.8, -.5], [2.55, -.4], [2.55, -1.3], [vx, -1.35]]) { cyl(.045, .045, .006, m, x, H - .003, z); cyl(.034, .034, .008, 'spot', x, H - .0045, z); }

  // --- Mur de la porte (masqué quand on regarde depuis l'entrée) ---
  { const a = .93, b = 1.66, dh = 2.04, c = (a + b) / 2; wall(XL, H, S.douche, XL / 2, H / 2, 0, PI, true); wall(XR - XL, H, S.mur, (XL + XR) / 2, H / 2, 0, PI, true); wall(W - XR, H, S.mur, (XR + W) / 2, H / 2, 0, PI, true);
    const p = S.porte, fr = p === 'porte' ? 'porte' : p; box(.065, dh + .06, .03, fr, a - .0, (dh + .06) / 2, -.015, true); box(.065, dh + .06, .03, fr, b + .032, (dh + .06) / 2, -.015, true); box(b - a - .035, .065, .029, fr, c + .016, dh + .0275, -.0145, true);
    box(b - a - .03, dh, .012, p, c + .016, dh / 2, -.006, true); for (const [y0, y1] of [[.14, .92], [1.02, 1.9]]) { const w = .5, q = .018; for (const y of [y0, y1]) box(w, q, .012, p, c + .016, y, -.016, true); for (const s of [-1, 1]) box(q, y1 - y0, .012, p, c + .016 + s * w / 2, (y0 + y1) / 2, -.016, true); }
    const hx = b - .05; rbox(.035, .2, .01, .005, m, hx, 1.02, -.017, true); cyl(.009, .009, .05, m, hx, 1.05, -.04, { rx: PI / 2, f: true }); cyl(.009, .009, .11, m, hx - .05, 1.05, -.062, { rz: PI / 2, f: true });
    // Sèche-serviettes étroit vertical
    const rx = 1.895; for (const s of [-1, 1]) cyl(.012, .012, 1.35, m, rx + s * .135, 1.2, -.06, { f: true }); for (let i = 0; i < 16; i++) cyl(.008, .008, .27, m, rx, .6 + i * .08, -.06, { rz: PI / 2, f: true, s: 12 }); rbox(.22, .55, .03, .012, S.linge, rx, 1.32, -.085, true); }

  const G = new THREE.Group(), F = new THREE.Group(); F.name = 'FRONT'; G.add(F);
  for (const [k, l] of bins) { const key = k.slice(2), me = new THREE.Mesh(mergeGeometries(l), mat(key)); me.name = k; const glow = ['ledm', 'lede', 'ledn', 'spot', 'opale', 'opalel', 'flamme', 'verre', 'cannele', 'miroir'].includes(key); me.castShadow = !glow && key !== 'plafond'; me.receiveShadow = !glow; (k[0] === 'F' ? F : G).add(me); }
  return G;
}
