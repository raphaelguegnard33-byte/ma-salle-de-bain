// Tout ce qu'on peut changer. Chaque choix : [clé, nom, valeur, famille]. Valeur : matière de scene.js, ou « lettre#couleur »
// (p = peinture mate, l = laque, e = émail brillant, s = satiné, t = tissu). Ajouter une ligne suffit pour ajouter un choix.
export const SOLS = [
  ...[['marbre', 'Marbre blanc'], ['mcreme', 'Marbre crème'], ['mrose', 'Marbre rosé'], ['mgris', 'Marbre gris'], ['msauge', 'Marbre sauge'], ['mvert', 'Marbre vert'], ['mnoir', 'Marbre noir'], ['mbleu', 'Marbre bleu gris']].map(a => [...a, 'Marbres']),
  ...[['travertin', 'Travertin clair'], ['tnoce', 'Travertin brun'], ['bourgogne', 'Pierre de Bourgogne'], ['pgrise', 'Pierre grise'], ['ardoise', 'Ardoise'], ['quartz', 'Quartzite verte']].map(a => [...a, 'Pierres']),
  ...[['terrazzo', 'Terrazzo vert'], ['tzblanc', 'Terrazzo blanc'], ['tzrose', 'Terrazzo rose'], ['tzterre', 'Terrazzo terracotta'], ['tzgris', 'Terrazzo gris'], ['tznoir', 'Terrazzo noir']].map(a => [...a, 'Terrazzos']),
  ...[['damier', 'Damier sauge'], ['dnoir', 'Damier noir'], ['dbeige', 'Damier beige'], ['dgris', 'Damier gris'], ['dterre', 'Damier terracotta'], ['deuca', 'Damier eucalyptus']].map(a => [...a, 'Damiers']),
  ...[['ciment', 'Rosaces vertes'], ['cbleu', 'Rosaces bleues'], ['cterre', 'Rosaces terracotta'], ['cnoir', 'Rosaces noires'], ['evert', 'Étoiles vertes'], ['ebleu', 'Étoiles bleues'], ['moulin', 'Triangles sauge']].map(a => [...a, 'Motifs']),
  ...[['hexa', 'Hexagones verts'], ['hblanc', 'Hexagones blancs'], ['hterre', 'Hexagones terracotta'], ['hnoir', 'Hexagones noirs'], ['hbleu', 'Hexagones bleutés']].map(a => [...a, 'Hexagones']),
  ...[['chene', 'Chêne, bâtons rompus'], ['bclair', 'Chêne blanchi, bâtons rompus'], ['bnoyer', 'Noyer, bâtons rompus'], ['bgris', 'Bois gris, bâtons rompus'], ['lchene', 'Chêne, lames droites'], ['lnoyer', 'Noyer, lames droites'], ['lclair', 'Chêne blanchi, lames droites']].map(a => [...a, 'Effet bois']),
  ...[['beton', 'Béton greige'], ['bgclair', 'Béton gris clair'], ['bfonce', 'Béton anthracite'], ['bsauge', 'Béton sauge']].map(a => [...a, 'Bétons']),
  ...[['tomette', 'Tomettes carrées'], ['zblanc', 'Mosaïque blanche'], ['zsauge', 'Mosaïque sauge']].map(a => [...a, 'Petits carreaux']),
].map(([k, n, f]) => [k, n, 's_' + k, f]);

export const PEINTURES = [
  ...[['tilleulc', 'Tilleul clair', '#d3d9bf'], ['tilleul', 'Tilleul', '#bcc4a1'], ['tilleulg', 'Tilleul gris', '#b0b69f'], ['saugec', 'Sauge clair', '#bcc7b1'], ['sauge', 'Sauge', '#93a287'], ['saugeg', 'Sauge gris', '#a5ad9d'], ['eau', "Vert d'eau", '#c3d3c9'], ['eucalyptusc', 'Eucalyptus clair', '#a4bab1'], ['eucalyptus', 'Eucalyptus', '#7a958b'],
    ['amande', 'Amande', '#c5d2a8'], ['pistache', 'Pistache', '#b3c48d'], ['menthe', 'Menthe', '#bcd8c4'], ['celadon', 'Céladon', '#a9c5ae'], ['jade', 'Jade doux', '#8db39e'], ['lichen', 'Lichen', '#a8b08c'], ['romarin', 'Romarin', '#7f8f7c'], ['argent', 'Vert argent', '#cdd3c8'], ['opaline', 'Opaline', '#dbe5d9'], ['tisane', 'Tisane', '#c9c99a'], ['lagune', 'Lagune', '#86aaa3']].map(a => [...a, 'Verts']),
  ...[['blancpur', 'Blanc pur', '#f7f6f2'], ['blanccasse', 'Blanc cassé', '#f1ece1'], ['lin', 'Lin', '#e9e0d0'], ['ivoire', 'Ivoire', '#f2e8d0'], ['craie', 'Craie', '#e6e4dc'], ['coquille', 'Coquille', '#f0e3d8']].map(a => [...a, 'Blancs']),
  ...[['sable', 'Sable', '#dccab0'], ['grege', 'Grège', '#c9bdac'], ['taupe', 'Taupe', '#a1917f'], ['ficelle', 'Ficelle', '#cdb99a'], ['caramel', 'Caramel', '#b98a5e'], ['ocre', 'Ocre', '#cf9f52'], ['moutarde', 'Moutarde', '#c09a3c']].map(a => [...a, 'Beiges et ocres']),
  ...[['poudre', 'Rose poudré', '#e5cbc2'], ['argile', 'Argile rosée', '#cda595'], ['nude', 'Nude', '#dcbcaa'], ['terracotta', 'Terracotta', '#b8694a'], ['brique', 'Brique', '#9a4b37'], ['pruneg', 'Prune', '#6a4450']].map(a => [...a, 'Roses et terres']),
  ...[['ciel', 'Bleu ciel', '#bcd2de'], ['brume', 'Bleu brume', '#a9bac3'], ['orage', "Bleu d'orage", '#6f8796'], ['canard', 'Bleu canard', '#2f6570'], ['majorelle', 'Majorelle', '#2c46b4'], ['nuit', 'Bleu nuit', '#22344f']].map(a => [...a, 'Bleus']),
  ...[['perle', 'Gris perle', '#d4d4d0'], ['galet', 'Galet', '#b0aea8'], ['beton', 'Gris béton', '#8f8f8c'], ['anthracite', 'Anthracite', '#46484b'], ['noir', 'Noir doux', '#252628']].map(a => [...a, 'Gris et noirs']),
].map(([k, n, c, f]) => [k, n, 'p' + c, f]);

const laques = [['lblanc', 'Laque blanche', 'l#ece8e0'], ['lsauge', 'Laque sauge', 'l#8f9c86'], ['ltilleul', 'Laque tilleul', 'l#bcc4a1'], ['leuca', 'Laque eucalyptus', 'l#7a958b'], ['lvert', 'Laque vert profond', 'l#2f4a3d'], ['lrose', 'Laque argile', 'l#cfae9f'], ['lnuit', 'Laque bleu nuit', 'l#1d2f4b'], ['lgraph', 'Laque graphite', 'l#3b3d40']];
const email = [['blancmat', 'Blanc mat', 'blancmat'], ['blancbrillant', 'Blanc brillant', 'blancbrillant'], ['sable', 'Sable', 'sable'], ['sauge', 'Sauge', 's#94a288'], ['tilleul', 'Tilleul', 's#c3caac'], ['eau', "Vert d'eau", 's#bccfc4'], ['vert', 'Vert profond', 'e#23443a'], ['rose', 'Argile rosée', 's#d0ab9c'], ['gris', 'Gris pierre', 's#a3a19b'], ['nuit', 'Bleu nuit', 'e#22344f'], ['noir', 'Noir mat', 'noirbain']];

// champ : propriété de la pièce ; vue : caméra qui montre le mieux le changement
export const GROUPES = [
  { id: 'sol', nom: 'Sol', champ: 'sol', vue: 'dessus', items: SOLS, cibles: { sol_estrade: 'Partout', sol: 'Passage', estrade: 'Estrades' } },
  { id: 'estrade', nom: 'Sol des estrades', champ: 'estrade', items: SOLS, cache: 1 },
  { id: 'peinture', nom: 'Peinture', titre: 'Peinture du mur de la baignoire', champ: 'peinture', vue: 'bain', items: PEINTURES, cibles: { peinture: 'Mur baignoire', murs: 'Autres murs', peinture_murs: 'Tous' } },
  { id: 'murs', nom: 'Autres murs', champ: 'mur', items: PEINTURES, cache: 1 },
  { id: 'zellige', nom: 'Zelliges', titre: 'Zelliges de la douche', champ: 'douche', vue: 'douche', items: [
    ...[['fsauge', 'Sauge'], ['famande', 'Amande'], ['feucalyptus', 'Eucalyptus'], ['folive', 'Olive'], ['femeraude', 'Émeraude, chevron'], ['fsapin', 'Sapin'], ['fperle', 'Blanc perle'], ['frose', 'Argile rosée'], ['fterre', 'Terracotta'], ['focre', 'Ocre'], ['fciel', 'Bleu ciel'], ['fnuit', 'Bleu nuit, chevron'], ['fnoir', 'Noir'], ['fbordeaux', 'Bordeaux']].map(a => [...a, 'Fins']),
    ...[['zclair', 'Bleu clair'], ['zmajorelle', 'Majorelle'], ['zmelange', 'Mélange de bleus'], ['zetoile', 'Étoiles marocaines'], ['zellige', 'Terracotta carré'], ['zelligevert', 'Vert carré']].map(a => [...a, 'Carrés']),
    ...[['calacatta', 'Marbre blanc'], ['emeraude', 'Marbre vert'], ['travertin', 'Travertin'], ['noirmarbre', 'Marbre noir']].map(a => [...a, 'Pierres'])].map(([k, n, f]) => [k, n, k, f]) },
  { id: 'finition', nom: 'Mur baignoire', titre: 'Style du mur de la baignoire', champ: 'finition', vue: 'bain', texte: 1, items: [['lisse', 'Lisse'], ['moulures', 'Moulures'], ['cadres', 'Cadres en métal'], ['arche', 'Arche en zelliges'], ['zelliges', 'Tout en zelliges'], ['tasseaux', 'Tasseaux de bois']] },
  { id: 'bois', nom: 'Meuble', titre: 'Bois ou laque', champ: 'bois', vue: 'face', items: [['chenec', 'Chêne blanchi', 'chenec'], ['chene', 'Chêne', 'chene'], ['miel', 'Chêne miel', 'miel'], ['teck', 'Teck', 'teck'], ['noyer', 'Noyer', 'noyer'], ['noirbois', 'Bois noir', 'noirbois'], ...laques] },
  { id: 'meuble', titre: 'Façade du meuble', champ: 'meuble', vue: 'face', avec: 'bois', texte: 1, items: [['tiroirs', 'Tiroirs lisses'], ['flute', 'Façade cannelée']] },
  { id: 'plan', titre: 'Plan de vasque', champ: 'plan', vue: 'face', avec: 'bois', items: [['calacatta', 'Marbre blanc', 'calacatta'], ['travertin', 'Travertin', 'travertin'], ['msauge', 'Marbre sauge', 's_msauge'], ['mrose', 'Marbre rosé', 's_mrose'], ['noirmarbre', 'Marbre noir', 'noirmarbre'], ['emeraude', 'Marbre vert', 'emeraude'], ['tzplan', 'Terrazzo vert', 's_terrazzo'], ['bplan', 'Béton', 's_beton']] },
  { id: 'vasque', titre: 'Couleur de la vasque', champ: 'vasque', vue: 'face', avec: 'bois', items: [...email, ['or', 'Doré', 'or']] },
  { id: 'metal', nom: 'Robinets', titre: 'Robinets, cadres et poignées', champ: 'metal', vue: 'douche', items: [['laiton', 'Laiton', 'laiton'], ['or', 'Or poli', 'or'], ['bronze', 'Bronze', 'bronze'], ['cuivre', 'Cuivre', 'cuivre'], ['nickel', 'Nickel', 'nickel'], ['chrome', 'Chrome', 'chrome'], ['noirmat', 'Noir mat', 'noirmat'], ['blancm', 'Blanc mat', 'l#f1eee8']] },
  { id: 'bain', nom: 'Baignoire', titre: 'Couleur de la baignoire', champ: 'bain', vue: 'bain', items: email },
  { id: 'forme', titre: 'Forme de la baignoire', champ: 'forme', vue: 'bain', avec: 'bain', texte: 1, items: [['oval', 'Ovale'], ['slipper', 'Dossiers relevés'], ['squircle', 'Rectangle arrondi']] },
  { id: 'verre', nom: 'Verrière', titre: 'Paroi de la douche', champ: 'verre', vue: 'douche', texte: 1, items: [['laitonarc', 'Verrière à arches'], ['grille', 'Verrière à carreaux'], ['lignes', 'Lignes verticales'], ['artdeco', 'Art déco'], ['simple', 'Vitre simple'], ['cannele', 'Verre cannelé arrondi']] },
  { id: 'tete', titre: 'Pomme de douche', champ: 'tete', vue: 'douche', avec: 'verre', texte: 1, items: [['rond', 'Ronde'], ['carre', 'Carrée']] },
  { id: 'miroir', nom: 'Miroir et lumière', titre: 'Forme du miroir', champ: 'miroir', vue: 'face', texte: 1, items: [['arch', 'Arche'], ['round', 'Rond'], ['rect', 'Rectangle']] },
  { id: 'lampe', titre: 'Luminaires', champ: 'lampe', vue: 'face', avec: 'miroir', texte: 1, items: [['globe', 'Globes'], ['tube', 'Tubes'], ['pendant', 'Suspensions']] },
  { id: 'lustre', titre: 'Lustre', champ: 'lustre', vue: 'face', avec: 'miroir', texte: 1, items: [['non', 'Sans lustre', 0], ['oui', 'Avec lustre', 1]] },
  { id: 'deco', nom: 'Déco', titre: 'Rangement mural', champ: 'deco', vue: 'face', texte: 1, items: [['niches', 'Niches en arche'], ['shelves', 'Étagères']] },
  { id: 'linge', titre: 'Serviettes et tapis', champ: 'linge2', vue: 'face', avec: 'deco', items: [['sauge', 'Sauge', 't#94a18a'], ['tilleul', 'Tilleul', 't#c3caac'], ['olive', 'Olive', 't#8a8a63'], ['eauc', "Vert d'eau", 't#b5cabf'], ['vert', 'Vert profond', 't#34584b'], ['blanc', 'Blanc', 't#f0ebe2'], ['sablel', 'Sable', 't#cbb99c'], ['rose', 'Rosé', 't#cfae9f'], ['terre', 'Terracotta', 't#b5735a'], ['nuit', 'Bleu nuit', 't#3a4f70'], ['gris', 'Gris', 't#8b8a88'], ['noir', 'Noir', 't#2c2b2c']] },
  { id: 'plante', titre: 'Plante', champ: 'plante', vue: 'bain', avec: 'deco', texte: 1, items: [['strelitzia', 'Grandes feuilles'], ['olivier', 'Olivier'], ['sans', 'Sans plante']] },
  { id: 'porte', titre: 'Porte', champ: 'porte', vue: 'porte', avec: 'deco', items: [['porte', 'Blanche', 'porte'], ['pchene', 'Chêne', 'chene'], ['pnoyer', 'Noyer', 'noyer'], ['psauge', 'Sauge', 'l#a9b59f'], ['peuca', 'Eucalyptus', 'l#7a958b'], ['pnoir', 'Noire', 'l#2b2b2d']] },
];
export const G = Object.fromEntries(GROUPES.map(g => [g.id, g]));
export const val = (g, k) => { const i = G[g].items.find(i => i[0] === k); return i && (i[2] ?? i[0]); };

// Mélange un modèle et les choix faits par-dessus → description complète de la pièce
export function resoudre(modele, o) {
  const S = { ...modele, peinture: val('peinture', modele.peinture), finition: modele.moulure ? 'moulures' : 'lisse' }, fondZ = modele.fond === modele.douche;
  for (const g of GROUPES) if (o[g.id] !== undefined && val(g.id, o[g.id]) !== undefined) S[g.champ] = val(g.id, o[g.id]);
  S.nicheIn = S.douche; if (fondZ) S.fond = S.douche; else if (o.murs) S.fond = S.mur;
  Object.assign(S, { droite: 'panel', dMat: S.peinture, dFond: S.douche, moulure: S.finition === 'moulures' });
  if (S.finition === 'cadres') S.droite = 'cadres';
  if (S.finition === 'arche') S.droite = 'arch';
  if (S.finition === 'zelliges') S.dMat = S.douche;
  if (S.finition === 'tasseaux') Object.assign(S, { droite: 'slats', dMat: S.bois, dFond: 'noirbois' });
  return S;
}
// Choix actif d'un groupe (pour l'affichage) : celui de la personne, sinon celui du modèle
export function actif(modele, o, id) { if (o[id] !== undefined) return o[id]; const g = G[id], v = resoudre(modele, o)[g.champ] ?? 0; return (g.items.find(i => (i[2] ?? i[0]) === v) ?? [])[0]; }
