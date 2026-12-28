// Mode réaliste : quand la vue est immobile, on additionne des dizaines d'images où chaque lampe se déplace un peu.
// La moyenne donne des ombres douces, des coins plus sombres et une lumière qui rebondit sur les murs.
import * as THREE from 'three';
const N = 80, DUREE = 7000;
const EMP = [[[.45, -.45], [1.18, -.5]], [[1.8, -.5], [1.5, -1.35]], [[2.55, -.4], [2.55, -1.3]]]; // les spots du plafond, deux par deux
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const quasi = (i, k) => ((i + 1) * [.8566749, .7338919, .6287067, .5385972, .4614029, .3952739, .3386199, .2900863, .245122, .1987654][k]) % 1;

export function realiste(R, scene, cam, { W, D, H }) {
  const amb = { value: 1 }, V = new THREE.Vector3();
  const lampe = (c, i, a, d) => { const l = new THREE.SpotLight(c, i, 9, a, 1, d); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.camera.near = .04; l.shadow.bias = -.0006; l.shadow.normalBias = .012; l.shadow.radius = 3; l.visible = false; scene.add(l, l.target); return l; };
  const SP = [0, 1, 2].map(() => lampe('#fff0dc', 2.9, 1.12, 1.7)), PL = lampe('#fff3e4', 5.6, 1.3, 1.5), MU = lampe('#fff6ec', 2.6, 1.35, 1.1), SO = lampe('#fff1e2', 2, 1.35, 1), AP = lampe('#ffe3bd', 1.5, 1.38, 1.4), RU = lampe('#ffe0b4', 1.7, 1.35, 1.2);
  const L = [...SP, PL, MU, SO, AP, RU]; for (const l of L) l.userData.i = l.intensity;
  const hemi = new THREE.HemisphereLight('#fff4e6', '#c9b49a', .16); hemi.visible = false; scene.add(hemi);
  // Petites lueurs tout près des bandeaux et des appliques (sans ombre) : [groupe, puissance, portée, x, y, z, demi-longueur sur z, sur x]
  const LU = [['lede', .16, .75, .98, .14, -.5, .42, 0], ['lede', .16, .75, .98, .14, -1.35, .42, 0], ['lede', .16, .75, 1.99, .14, -.5, .42, 0], ['lede', .16, .75, 1.99, .14, -1.35, .42, 0], ['ledn', .2, .8, 1.5, .4, -1.62, 0, .4], ['ledn', .1, .6, 1.5, 1.66, -1.7, 0, .3], ['opale', .16, .9, 1.02, 1.72, -1.7, 0, 0], ['opale', .16, .9, 1.97, 1.72, -1.7, 0, 0]]
    .map(d => { const l = new THREE.PointLight('#ffd9a6', d[1], d[2], 1.4); l.userData.d = d; scene.add(l); return l; });
  const met = (l, x, y, z, dx, dy, dz) => { l.position.set(x, y, z); l.target.position.set(x + dx, y + dy, z + dz); l.target.updateMatrixWorld(); };
  let lustre = false, appl = true;
  const lueurs = f => LU.forEach((l, k) => { const d = l.userData.d; l.position.set(d[3] + f(k) * d[7], d[4], d[5] + f(k) * d[6]); });
  const fixe = () => {
    EMP.forEach(([a, b], k) => met(SP[k], (a[0] + b[0]) / 2, H - .02, (a[1] + b[1]) / 2, 0, -1, 0));
    met(PL, W / 2, H - .03, -D / 2, 0, -1, 0); met(MU, W / 2, 1.5, -.04, 0, -.1, -1); met(SO, 1.5, .05, -.6, 0, 1, 0); met(RU, W - .42, H - .05, -D / 2, .1, -1, 0);
    if (appl) met(AP, 1.5, 1.75, -D + .2, 0, -.15, 1); else met(AP, 1.5, H - .3, -.75, 0, -1, 0); lueurs(() => 0);
  };
  function bouge(i) {
    const q = k => quasi(i, k), a = q(0) * 6.283, r = .06 * Math.sqrt(q(1)), m = i % 4, u = q(7), y = .5 + q(6) * 1.8;
    EMP.forEach((p, k) => { const e = p[(i + k) % 2]; met(SP[k], e[0] + Math.cos(a + k * 2) * r, H - .02, e[1] + Math.sin(a + k * 2) * r, 0, -1, 0); });
    met(PL, .12 + q(2) * (W - .24), H - .03, -.1 - q(3) * (D - .2), (q(4) - .5) * .5, -1, (q(5) - .5) * .5);
    // rebonds sur les murs, puis sur le sol
    if (m === 0) met(MU, .04, y, -.08 - u * (D - .16), 1, -.1, 0); else if (m === 1) met(MU, W - .04, y, -.08 - u * (D - .16), -1, -.1, 0); else if (m === 2) met(MU, .1 + u * (W - .2), y, -.04, 0, -.1, -1); else met(MU, .1 + u * (W - .2), Math.max(1.5, y), -D + .16, 0, -.1, 1);
    met(SO, .95 + q(8) * 1.05, .05, -.1 - q(9) * (D - .7), 0, 1, 0);
    met(RU, W - .07, H - .05, -.06 - q(3) * (D - .12), -.35, -1, 0);
    if (lustre && (!appl || i % 3 === 2)) met(AP, 1.5 + Math.cos(a) * .2, H - .3, -.75 + Math.sin(a) * .2, 0, -1, 0); else met(AP, 1.5 + (i % 2 ? .475 : -.475) + (q(1) - .5) * .08, 1.72 + (q(4) - .5) * .1, -D + .15, 0, -.1, 1);
    lueurs(k => (q(k) - .5) * 2);
  }
  function patch(me) { const m = me.material; if (!m?.isMeshStandardMaterial || m.userData.am) return; m.userData.am = 1; m.onBeforeCompile = recette; m.needsUpdate = true; }
  function recette(s) { s.uniforms.uAmb = amb; s.fragmentShader = 'uniform float uAmb;\n' + s.fragmentShader.replace('#include <lights_fragment_maps>', THREE.ShaderChunk.lights_fragment_maps.replace(/(iblIrradiance \+= getIBLIrradiance\( geometryNormal \));/, '$1 * uAmb;') + '\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\nradiance = min(radiance, vec3(2.5));\n#endif\n').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_NORMALMAP\nmaterial.roughness = max(material.roughness, .27);\n#endif\n'); }

  // --- Images intermédiaires ---
  const flot = R.extensions.has('EXT_color_buffer_float') ? THREE.FloatType : THREE.HalfFloatType, near = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter };
  const P = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }), T = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...near });
  let A = new THREE.WebGLRenderTarget(4, 4, { type: flot, depthBuffer: false, ...near }), B = A.clone();
  const F1 = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }), F2 = F1.clone();
  const oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(); quad.frustumCulled = false; qs.add(quad);
  const sh = (u, f) => new THREE.ShaderMaterial({ uniforms: Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }])), vertexShader: VS, fragmentShader: 'varying vec2 v;' + f, depthTest: false, depthWrite: false });
  const mAdd = sh({ a: null, t: null, k: 1 }, 'uniform sampler2D a,t;uniform float k;void main(){vec4 x=min(texture2D(t,v),vec4(12.));gl_FragColor=mix(texture2D(a,v),x,k);}');
  const mix = 'uniform sampler2D p,a;uniform float f;vec4 im4(vec2 u){return mix(texture2D(p,u),texture2D(a,u),f);}vec3 im(vec2 u){return im4(u).rgb;}';
  const mLum = sh({ p: null, a: null, f: 0, d: new THREE.Vector2() }, mix + 'uniform vec2 d;void main(){vec3 s=vec3(0.);for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2)s+=min(im(v+d*vec2(i,j)),vec3(6.));s*=.25;gl_FragColor=vec4(s*smoothstep(1.1,2.6,max(s.r,max(s.g,s.b))),1.);}');
  const mFlou = sh({ t: null, d: new THREE.Vector2() }, 'uniform sampler2D t;uniform vec2 d;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/20.);s+=texture2D(t,v+d*float(i)).rgb*g;w+=g;}gl_FragColor=vec4(s/w,1.);}');
  const mFin = sh({ p: null, a: null, f: 0, b: null }, mix + 'uniform sampler2D b;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}void main(){vec4 z=im4(v);vec3 c=z.rgb+texture2D(b,v).rgb*.2;vec2 q=v-.5;c*=1.-.18*smoothstep(.15,.75,dot(q,q)*1.6);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\ngl_FragColor.rgb=mix(vec3(.133,.11,.094),gl_FragColor.rgb,clamp(z.a,0.,1.));gl_FragColor.rgb+=(h(gl_FragCoord.xy)-.5)/255.;}');
  const passe = (m, cible) => { quad.material = m; R.setRenderTarget(cible); R.render(qs, oc); };
  const fond = scene.background; let n = N, on = false, debut = 0; const taille = new THREE.Vector2();

  function dessine() { // assemble, ajoute le halo des lampes, affiche
    const f = THREE.MathUtils.smoothstep(n, 14, 60); for (const m of [mLum, mFin]) { m.uniforms.p.value = P.texture; m.uniforms.a.value = A.texture; m.uniforms.f.value = f; }
    mLum.uniforms.d.value.set(1 / taille.x, 1 / taille.y); passe(mLum, F1);
    for (const e of [1, 2.2]) { mFlou.uniforms.t.value = F1.texture; mFlou.uniforms.d.value.set(e / F1.width, 0); passe(mFlou, F2); mFlou.uniforms.t.value = F2.texture; mFlou.uniforms.d.value.set(0, e / F1.height); passe(mFlou, F1); }
    mFin.uniforms.b.value = F1.texture; passe(mFin, null);
  }
  function pas() {
    bouge(n); cam.setViewOffset(taille.x, taille.y, quasi(n, 1) - .5, quasi(n, 3) - .5, taille.x, taille.y);
    R.shadowMap.needsUpdate = true; R.setRenderTarget(T); R.render(scene, cam); cam.clearViewOffset();
    mAdd.uniforms.a.value = A.texture; mAdd.uniforms.t.value = T.texture; mAdd.uniforms.k.value = 1 / (n + 1); passe(mAdd, B); [A, B] = [B, A]; n++;
    if (n === N) ranger();
  }
  const ranger = () => { fixe(); ombre = true; };
  let ombre = true;
  return {
    get actif() { return on; }, get fini() { return n >= N; }, get n() { return n; },
    // lum : { groupe: allumé ? 1 : 0 } pour les lampes présentes dans la pièce ; tot : part de lumière restante (1 = tout allumé)
    regler(v, group, lum, tot) {
      on = v; group?.traverse(patch); for (const l of L) l.visible = v; hemi.visible = v; lustre = !!lum.opalel; appl = !!lum.opale; hemi.intensity = .5 - .34 * Math.min(1, tot * 6); hemi.color.set(tot ? '#fff4e6' : '#b9c8e6');
      for (const l of SP) l.intensity = l.userData.i * lum.spot; for (const l of [PL, MU, SO]) l.intensity = l.userData.i * tot; AP.intensity = AP.userData.i * (appl + 1.6 * lustre); RU.intensity = RU.userData.i * lum.ledm * .9; for (const l of LU) l.intensity = l.userData.d[1] * (lum[l.userData.d[0]] ?? 0);
      amb.value = v ? .5 : 1; scene.background = v ? null : fond; R.setClearColor(0, v ? 0 : 1); fixe(); ombre = true; n = N; },
    // La vue bouge : une image directe, avec les lampes à leur place
    direct() {
      R.getDrawingBufferSize(taille); if (P.width !== taille.x || P.height !== taille.y) { for (const t of [P, T, A, B]) t.setSize(taille.x, taille.y); for (const t of [F1, F2]) t.setSize(Math.max(1, taille.x >> 2), Math.max(1, taille.y >> 2)); }
      fixe(); if (ombre || n) R.shadowMap.needsUpdate = true; ombre = false; n = 0; debut = performance.now();
      R.setRenderTarget(P); R.render(scene, cam); dessine();
    },
    // La vue est immobile : on affine
    affine() { if (n >= N) return; pas(); dessine(); if (performance.now() - debut > DUREE && n >= 60) { n = N; ranger(); } },
    complet(k = 64) { if (n >= N) return dessine(); while (n < k) pas(); dessine(); },
  };
}
