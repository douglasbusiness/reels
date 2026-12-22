// MOTOR "MUNDO 3D" — um único cenário contínuo, bonecos low-poly, câmera que viaja, objetos que "pulam" na tela.
// Cada vídeo é um filme.js que exporta montar(M). Tudo é função do tempo (determinístico): M.render(t).
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export { THREE };
export let W = 1080, H = 1920;   // formato "horizontal" (vídeos longos) troca para 1920×1080
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a)), io = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, eo = k => 1 - Math.pow(1 - k, 3);
const back = (k, s = 1.9) => k <= 0 ? 0 : k >= 1 ? 1 : 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2);
const rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const U = { clamp, lerp, seg, io, eo, back, rnd };
const limpa = w => w.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");

export function criarMundo({ tempos, cenario = "parque", marca = "@douglas.business00", suave = false, formato = "vertical" }) {
  if (formato === "horizontal") { W = 1920; H = 1080; } else { W = 1080; H = 1920; }
  const noturno = cenario === "noite" || cenario === "ruanoite";
  const gl = document.createElement("canvas"); const R = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: true });
  R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
  const out = document.getElementById("out"); out.width = W; out.height = H; const c = out.getContext("2d");
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(formato === "horizontal" ? 30 : 36, W / H, .1, 160);
  const passos = [], sons = [], M = { THREE, scene, cam, sons, dur: tempos.dur, U };
  const passo = f => passos.push(f);
  const som = (t, nome, vol = 1) => sons.push({ t: +t.toFixed(3), nome, vol });

  // ---------- tempo pela fala ----------
  M.L = i => tempos.linhas[i].ini; M.F = i => tempos.linhas[i].fim;
  M.P = (i, palavra, n = 0) => { const a = tempos.linhas[i].palavras.filter(p => limpa(p.w) === limpa(palavra)); if (!a[n]) throw new Error(`palavra "${palavra}" não está na linha ${i}`); return a[n].s; };

  // ---------- materiais e peças ----------
  const mat = (cor, o = {}) => new THREE.MeshLambertMaterial({ color: cor, flatShading: o.liso || suave ? false : true, ...(o.tex ? { map: o.tex, color: "#fff" } : {}), ...(o.alfa ? { transparent: true, opacity: o.alfa } : {}) });
  const add = (geo, m, x = 0, y = 0, z = 0, pai = scene) => { const o = new THREE.Mesh(geo, typeof m === "string" ? mat(m) : m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; pai.add(o); return o; };
  const caixa = (w, h, d, r = .05) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
  const bola = (r, d = 2) => new THREE.IcosahedronGeometry(r, d), cil = (a, b, h, n = 12) => new THREE.CylinderGeometry(a, b, h, n), cone = (r, h, n = 10) => new THREE.ConeGeometry(r, h, n);
  const capsula = (r, h) => new THREE.CapsuleGeometry(r, h, 3, 10);
  const grupo = (x = 0, y = 0, z = 0, pai = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); pai.add(g); return g; };
  function placa(w, h, desenha, px = 256) {                        // plano com desenho em canvas
    const cv = document.createElement("canvas"); cv.width = Math.round(w * px); cv.height = Math.round(h * px); const x = cv.getContext("2d");
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; desenha(x, cv.width, cv.height);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false }));
    m.redesenha = f => { x.clearRect(0, 0, cv.width, cv.height); f(x, cv.width, cv.height); tx.needsUpdate = true; }; return m;
  }
  const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
  Object.assign(M, { mat, add, caixa, bola, cil, cone, capsula, grupo, placa, rr, passo, som });

  // ---------- cenários (variar por vídeo) ----------
  const CEN = {
    parque: { ceu: ["#2f8fe8", "#a9e0ff"], chao: "#7cc653", faixa: "#e9d6a4", fundo: ["#5bb04a", "#4a9c46", "#3d8a4a"] },
    neve: { ceu: ["#4c9be6", "#d7efff"], chao: "#eef5fb", faixa: "#cfe1ef", fundo: ["#c5dbec", "#a9c7df", "#8fb3d0"] },
    deserto: { ceu: ["#f08a4b", "#ffe0a8"], chao: "#e9b872", faixa: "#d79c55", fundo: ["#d98a4e", "#c47340", "#a95d3a"] },
    cidade: { ceu: ["#3c8fe0", "#c4e8ff"], chao: "#b9c2cc", faixa: "#8d98a6", fundo: ["#6f86b8", "#8a9fca", "#5c73a4"] },
    ruanoite: { ceu: ["#050a24", "#1c2b6b"], chao: "#34363f", faixa: "#5d606b", fundo: ["#232c4a", "#1c2440", "#2a3354"] },
    noite: { ceu: ["#141c4a", "#5b4a9c"], chao: "#4d8a5b", faixa: "#a99b7d", fundo: ["#2f5d55", "#29504e", "#234447"] },
  }[cenario];
  { // céu em degradê, sol, luz
    const s = document.createElement("canvas"); s.width = 4; s.height = 256; const x = s.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(.25, CEN.ceu[0]); g.addColorStop(.62, CEN.ceu[1]); x.fillStyle = g; x.fillRect(0, 0, 4, 256);
    const tx = new THREE.CanvasTexture(s); tx.colorSpace = THREE.SRGBColorSpace; scene.background = tx;
    scene.add(new THREE.HemisphereLight(cenario === "ruanoite" ? "#9fb0ff" : "#ffffff", CEN.chao, cenario === "ruanoite" ? .75 : cenario === "noite" ? 1.25 : 1.75));
    const sol = new THREE.DirectionalLight(noturno ? "#c9d4ff" : "#fff1d6", cenario === "ruanoite" ? .8 : cenario === "noite" ? 1.7 : 2.5); sol.position.set(-7, 12, 9); sol.target.position.set(2, 0, 0); sol.castShadow = true;
    sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -13, right: 13, top: 12, bottom: -10, near: 1, far: 40 }); sol.shadow.bias = -.0006; sol.shadow.normalBias = .03; scene.add(sol, sol.target);
    const ch = add(new THREE.PlaneGeometry(160, 120), CEN.chao, 0, 0, 0); ch.rotation.x = -Math.PI / 2; ch.castShadow = false;
    const fx = add(new THREE.PlaneGeometry(160, 2.6), CEN.faixa, 0, .012, -5.2); fx.rotation.x = -Math.PI / 2; fx.castShadow = false;
    const semSombra = o => { o.castShadow = false; o.receiveShadow = false; return o; };
    const arvore = (x, z, s, i) => { const g = grupo(x, 0, z); g.scale.setScalar(s); g.rotation.y = i;
      if (cenario === "deserto") { add(capsula(.22, 1.6), "#3f9b5a", 0, 1, 0, g); const b = add(capsula(.14, .5), "#3f9b5a", .45, 1.3, 0, g); add(cil(.12, .12, .4), "#3f9b5a", .28, 1.08, 0, g).rotation.z = 1.57; b.castShadow = true; return; }
      add(cil(.13, .2, 1.5, 7), "#8a5a34", 0, .75, 0, g);
      if (cenario === "neve") [0, 1, 2].forEach(k => { add(cone(1 - k * .24, 1.1, 8), k === 2 ? "#f5fbff" : "#2f8a63", 0, 1.6 + k * .62, 0, g); });
      else { const v = ["#3fa34d", "#56b848", "#2f9152"][i % 3]; add(bola(.95, 1), v, 0, 2.2, 0, g); add(bola(.65, 1), v, .6, 1.85, .2, g); add(bola(.6, 1), v, -.58, 1.9, -.1, g); } };
    const predio = (x, z, i) => { const h = 4 + rnd(i) * 6, g = grupo(x, 0, z); add(new THREE.BoxGeometry(2.6, h, 2), CEN.fundo[i % 3], 0, h / 2, 0, g); for (let a = 0; a < h - 1; a += .9) for (let b = -1; b < 2; b++) semSombra(add(new THREE.BoxGeometry(.4, .5, .05), rnd(i * 9 + a * 7 + b) > .4 ? (cenario === "ruanoite" ? new THREE.MeshBasicMaterial({ color: "#ffd98a" }) : "#ffe9a3") : "#4a5d8a", b * .75, a + .8, 1.01, g)); };
    if (cenario === "cidade" || cenario === "ruanoite") { for (let i = 0; i < 16; i++) predio(-24 + i * 3.2, -13 - (i % 3), i); }
    else for (let i = 0; i < 9; i++) { const m = semSombra(add(new THREE.SphereGeometry(6 + rnd(i) * 3, 14, 8), CEN.fundo[i % 3], -32 + i * 8, -3.2 - rnd(i + 5), -20 - (i % 2) * 5)); m.scale.y = cenario === "deserto" ? 1 : .85; }
    [[-5.6, -3.1, 1.15], [-2.9, -8, 1.3], [1.1, -8.6, 1.2], [4.4, -7.9, 1.4], [8.2, -3.6, 1.2], [10.5, -7.5, 1.5], [-9, -7, 1.5], [13.5, -3, 1.25], [-8.5, -1.5, 1]].forEach(([x, z, s], i) => arvore(x, z, s, i));
    for (let i = 0; i < 46; i++) { const x = -9 + rnd(i) * 22, z = -3.6 + rnd(i + 70) * 7.5; if (cenario === "parque" || cenario === "noite") { const f = grupo(x, 0, z); if (i % 2) { add(cone(.05, .2, 4), "#4f9e3c", 0, .1, 0, f); add(cone(.04, .15, 4), "#4f9e3c", .07, .07, 0, f); } else { add(cil(.012, .012, .2, 4), "#3c8f3c", 0, .1, 0, f); add(bola(.055, 0), ["#ff6f91", "#ffd23f", "#ffffff", "#b388ff"][i % 4], 0, .22, 0, f); } } else if (i % 2) add(bola(.06 + rnd(i) * .1, 0), CEN.faixa, x, .03, z); }
    if (cenario !== "deserto" && cenario !== "cidade" && cenario !== "ruanoite") for (let i = 0; i < 30; i++) { const x = -18 + i * 1.3; add(caixa(.16, .75, .08, .03), "#fbf6ea", x, .42, -6.9); if (i % 1 === 0) add(new THREE.BoxGeometry(1.3, .09, .05), "#fbf6ea", x + .6, .52, -6.95); }
    const nuvens = []; for (let i = 0; i < 7; i++) { const g = grupo(-20 + i * 7, 8 + rnd(i) * 4, -26); [[0, 0, 1.2], [1.2, -.2, .9], [-1.2, -.25, .85], [.5, .5, .8]].forEach(([x, y, r]) => semSombra(add(bola(r, 1), new THREE.MeshLambertMaterial({ color: "#fff", emissive: noturno ? "#334" : "#8fa8bb", flatShading: true }), x, y, 0, g))); nuvens.push([g, g.position.x]); }
    passo(t => nuvens.forEach(([g, x], i) => g.position.x = x + t * (.08 + i * .01)));
  }

  // ---------- animação dos objetos ----------
  const visiveis = new Map();
  const regra = o => { if (!visiveis.has(o)) { const r = { o, es: [], s: o.scale.clone(), y: o.position.y, br: [] }; visiveis.set(o, r); } return visiveis.get(o); };
  M.pop = (o, t, { de = "pop", som: s = de === "cai" ? "tum" : "pop", vol = 1 } = {}) => { regra(o).es.push({ t, on: true, de }); if (s) som(t + (de === "cai" ? .2 : 0), s, vol); return o; };
  M.some = (o, t, { som: s } = {}) => { regra(o).es.push({ t, on: false }); if (s) som(t, s); return o; };
  M.brilha = (o, t, d = .7) => { regra(o).br.push([t, t + d]); som(t, "brilho", .8); return o; };      // pisca em amarelo: "este é o conceito"
  const brilhoBase = new Map();
  passo(t => visiveis.forEach(r => {
    const es = r.es.sort((a, b) => a.t - b.t); let k = es.length && es[0].on ? 0 : 1, dy = 0, at = null; for (const e of es) if (t >= e.t) at = e;
    if (at) { if (at.on) { if (at.de === "cai") { const q = seg(t, at.t, at.t + .22); dy = (1 - q * q) * 3.4; const a = seg(t, at.t + .22, at.t + .5); k = 1; r.o.scale.set(r.s.x * (1 + Math.sin(a * 6.28) * .12 * (1 - a)), r.s.y * (1 - Math.sin(a * 6.28) * .16 * (1 - a)), r.s.z * (1 + Math.sin(a * 6.28) * .12 * (1 - a))); } else k = back(seg(t, at.t, at.t + .32)); } else k = 1 - eo(seg(t, at.t, at.t + .18)); }
    r.o.visible = k > .002; if (!(at && at.on && at.de === "cai")) r.o.scale.copy(r.s).multiplyScalar(Math.max(k, .001)); r.o.position.y = r.y + dy;
    if (r.br.length) { let b = 0; for (const [a, z] of r.br) if (t >= a && t < z) b = Math.min(1, (t - a) / .06) * (1 - seg(t, z - .2, z)); r.o.traverse(m => { if (m.material && m.material.emissive) { if (!brilhoBase.has(m)) { m.material = m.material.clone(); brilhoBase.set(m, 1); } m.material.emissive.set("#ffd21f"); m.material.emissiveIntensity = b * .62; } }); }
  }));
  // movimento livre: M.move(obj,[{t,x,y,z,ry,s}]) com suavização
  M.move = (o, ks, d = .6) => passo(t => { let a = ks[0], b = null; for (const k of ks) if (t >= k.t) { if (b) a = { ...a, ...b }; b = k; } const q = b ? io(seg(t, b.t, b.t + (b.d || d))) : 0; const g = (p, v) => b && b[p] !== undefined ? lerp(a[p] ?? v, b[p], q) : a[p]; for (const p of ["x", "y", "z"]) { const v = g(p, o.position[p]); if (v !== undefined) o.position[p] = v; } const ry = g("ry", 0); if (ry !== undefined) o.rotation.y = ry; });
  M.confete = (t0, x, y, z, n = 70, cores = ["#ffd21f", "#ff5a7a", "#3ddc84", "#3aa0ff", "#ffffff"], d = 2.4) => { const ps = []; for (let i = 0; i < n; i++) { const m = add(new THREE.BoxGeometry(.07, .07, .015), cores[i % cores.length], x, y, z); m.receiveShadow = false; ps.push([m, (rnd(i) - .5) * 4.6, 2.5 + rnd(i + 9) * 4, (rnd(i + 31) - .5) * 2.6, rnd(i + 50) * 9]); } passo(t => { const u = t - t0, on = u > 0 && u < d; for (const [m, vx, vy, vz, w] of ps) { m.visible = on; if (on) { const a = 1 - Math.exp(-u * 2); m.position.set(x + vx * a / 1.3, Math.max(.02, y + vy * a / 2 - 1.5 * u * u * .8), z + vz * a / 1.3); m.rotation.set(w * u, w * u * 1.3, 0); m.scale.setScalar(1 - seg(u, d - .4, d) * .99); } } }); };
  M.poeira = (t0, x, y, z, cor = "#e7d9b8", n = 18) => { const ps = []; for (let i = 0; i < n; i++) { const m = add(bola(.09 + rnd(i) * .07, 0), cor, x, y, z); ps.push([m, Math.cos(i * 2.4) * (.6 + rnd(i)), .5 + rnd(i + 3) * 1.3, Math.sin(i * 2.4) * (.6 + rnd(i + 8))]); } passo(t => { const u = t - t0, on = u > 0 && u < .7; for (const [m, vx, vy, vz] of ps) { m.visible = on; if (on) { const a = eo(u / .7); m.position.set(x + vx * a, Math.max(.05, y + vy * a - u * u * 1.6), z + vz * a); m.scale.setScalar(1 - u / .72); } } }); };

  // ---------- bonecos ----------
  // braço: [ombro x (frente), ombro z (lado), cotovelo x, cotovelo z]   corpo: [inclinação, cabeça x]
  const POSES = {
    parado: { e: [.05, .1, -.18, 0], d: [.05, .1, -.18, 0], c: [0, 0] },
    comemora: { e: [0, 2.65, -.25, 0], d: [0, 2.65, -.25, 0], c: [-.06, -.16], pula: 1 },
    triste: { e: [-.12, .05, -.12, 0], d: [-.12, .05, -.12, 0], c: [.12, .1] },
    cruza: { e: [-.62, .12, -.25, -1.85], d: [-.5, .12, -.4, -1.85], c: [-.03, 0] },
    aponta: { e: [.05, .1, -.18, 0], d: [-1.45, .12, -.05, 0], c: [.03, 0] },
    apontaE: { e: [-1.45, .12, -.05, 0], d: [.05, .1, -.18, 0], c: [.03, 0] },
    mostra: { e: [-.5, .95, -.5, .2], d: [.05, .1, -.18, 0], c: [0, 0] },
    mostraD: { e: [.05, .1, -.18, 0], d: [-.5, .95, -.5, .2], c: [0, 0] },
    pensa: { e: [-.45, 0, -.6, -1.35], d: [-1.1, -.22, -2.0, -.7], c: [.02, -.06] },
    susto: { e: [-.5, 2.1, -.9, .5], d: [-.5, 2.1, -.9, .5], c: [-.12, -.1] },
    segura: { e: [-.95, -.12, -.55, 0], d: [-.95, -.12, -.55, 0], c: [.02, .12] },
    acena: { e: [.05, .1, -.18, 0], d: [0, 2.5, -.2, 0], c: [0, -.05], acena: 1 },
    ombros: { e: [-.35, .55, -.5, .75], d: [-.35, .55, -.5, .75], c: [0, -.05] },
  };
  M.boneco = ({ x = 0, z = 0, gira = 0, pele = "#e8b48c", cabelo = "#2b1a12", roupa = "#ff7a1a", calca = "#22345f", tenis = "#ffffff", penteado = "curto", bone = null, oculos = false, barba = false, estampa = null, altura = 1 } = {}) => {
    const g = grupo(x, 0, z); g.scale.setScalar(altura); const corpo = grupo(0, .82, 0, g); const mp = mat(pele), mr = mat(roupa), mc = mat(calca), mt = mat(tenis), mh = mat(cabelo);
    const pernas = [-1, 1].map(s => { const q = grupo(s * .135, .84, 0, g); add(capsula(.105, .22), mc, 0, -.18, 0, q); const j = grupo(0, -.4, 0, q); add(capsula(.095, .22), mc, 0, -.15, 0, j); add(caixa(.19, .13, .34, .06), mt, 0, -.375, .06, j); add(caixa(.2, .05, .35, .02), "#39415a", 0, -.425, .06, j); return [q, j]; });
    const tr = add(new THREE.LatheGeometry([[0, -.06], [.2, -.06], [.27, .04], [.29, .2], [.27, .38], [.2, .52], [.09, .6], [0, .62]].map(p => new THREE.Vector2(...p)), 12), mr, 0, 0, 0, corpo); tr.scale.z = .82;
    if (estampa) { const p = placa(.4, .27, (c, w, h) => { c.textAlign = "center"; c.lineJoin = "round"; c.font = `900 ${h * .42}px Montserrat`; let f = h * .42; while (c.measureText(estampa[0]).width > w * .92) { f--; c.font = `900 ${f}px Montserrat`; } c.lineWidth = 10; c.strokeStyle = "#14213d"; c.strokeText(estampa[0], w / 2, h * .45); c.fillStyle = "#ffd21f"; c.fillText(estampa[0], w / 2, h * .45); f = h * .25; c.font = `900 ${f}px Montserrat`; while (c.measureText(estampa[1]).width > w * .9) { f--; c.font = `900 ${f}px Montserrat`; } c.strokeText(estampa[1], w / 2, h * .8); c.fillStyle = "#fff"; c.fillText(estampa[1], w / 2, h * .8); }, 700); p.position.set(0, .26, .262); p.rotation.x = -.04; corpo.add(p); }
    const cab = grupo(0, .64, 0, corpo); add(cil(.08, .09, .12), mp, 0, 0, 0, cab); const cr = add(bola(.275, 2), mp, 0, .25, 0, cab); cr.scale.set(1, .98, .95); [-1, 1].forEach(s => add(bola(.06, 1), mp, s * .27, .23, 0, cab)); add(bola(.035, 1), mp, 0, .21, .27, cab);
    const calota = (r, th, y = .27) => { const m = add(new THREE.SphereGeometry(r, 14, 8, 0, 6.2832, 0, th), mh, 0, y, -.02, cab); m.rotation.x = -.28; return m; };
    calota(.3, 1.45); if (penteado === "longo") { const m = add(caixa(.5, .5, .16, .07), mh, 0, .12, -.2, cab); m.rotation.x = .05; } if (penteado === "coque") add(bola(.13, 1), mh, 0, .58, -.12, cab); if (penteado === "cachos") for (let i = 0; i < 9; i++) add(bola(.12, 1), mh, Math.cos(i * .7) * .22, .42 + (i % 3) * .05, Math.sin(i * .7) * .2 - .07, cab);
    if (penteado === "topete") for (let i = 0; i < 5; i++) add(cone(.07, .18, 5), mh, -.16 + i * .08, .55, .04, cab).rotation.z = (2 - i) * .22;
    if (bone) { const b = mat(bone); const m = add(new THREE.SphereGeometry(.315, 14, 7, 0, 6.2832, 0, 1.36), b, 0, .29, -.01, cab); m.rotation.x = -.1; const ab = add(cil(.2, .2, .03, 14), b, 0, .375, .3, cab); ab.scale.z = .95; ab.rotation.x = .16; add(bola(.03, 1), b, 0, .605, -.03, cab); }
    if (barba) { const m = add(new THREE.SphereGeometry(.285, 14, 6, Math.PI, Math.PI, 1.75, .95), mh, 0, .25, .0, cab); m.rotation.y = Math.PI; m.scale.z = .95; }
    const preto = new THREE.MeshBasicMaterial({ color: "#17120f" }), branco = new THREE.MeshBasicMaterial({ color: "#fff" }); const ol = [-1, 1].map(s => { const q = grupo(s * .1, .285, .248, cab); const a = add(new THREE.SphereGeometry(.036, 10, 8), preto, 0, 0, 0, q); a.scale.z = .5; const b = add(new THREE.SphereGeometry(.013, 6, 5), branco, .012, .014, .018, q); a.castShadow = b.castShadow = false; return q; });
    const sob = [-1, 1].map(s => { const m = add(caixa(.085, .02, .02, .008), mh, s * .1, .36, .25, cab); m.castShadow = false; return m; });
    if (oculos) { const mo = mat("#1b1f2b"); [-1, 1].forEach(s => { add(new THREE.TorusGeometry(.075, .012, 6, 18), mo, s * .1, .285, .272, cab); }); add(new THREE.BoxGeometry(.06, .014, .014), mo, 0, .29, .28, cab); }
    const mb = new THREE.MeshBasicMaterial({ color: "#7a1f1f" }), arco = (r, inv) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, .0125, 6, 14, Math.PI * .8), mb); m.rotation.z = (inv ? 0 : Math.PI) + Math.PI * .1; m.position.set(0, inv ? .085 : .155, .262); cab.add(m); return m; };
    const boca = { feliz: arco(.065, false), triste: arco(.058, true), neutro: add(caixa(.1, .018, .012, .006), mb, 0, .125, .262, cab), susto: add(new THREE.SphereGeometry(.05, 10, 8), mb, 0, .115, .245, cab), rindo: add(new THREE.SphereGeometry(.072, 12, 6, 0, 6.2832, 1.57, 1.57), mb, 0, .155, .232, cab) }; boca.susto.scale.set(.8, 1.1, .4); boca.rindo.scale.z = .5; Object.values(boca).forEach(m => m.castShadow = false);
    const bracos = [1, -1].map(s => { const o = grupo(s * .285, .45, 0, corpo); add(bola(.105, 1), mr, 0, 0, 0, o); add(capsula(.07, .2), roupa, 0, -.15, 0, o).material = mr; const j = grupo(0, -.3, 0, o); add(capsula(.06, .17), mp, 0, -.11, 0, j); add(bola(.082, 1), mp, 0, -.26, 0, j); return [o, j, s]; });
    const ks = [], rs = [], ms = []; const B = { g, cab, corpo, mao: bracos.map(b => b[1]), ajuste: null };
    B.faz = (t, pose, cara) => { ks.push({ t, pose, cara }); ks.sort((a, b) => a.t - b.t); if (cara === "susto") som(t, "susto", .6); return B; };
    B.gira = (t, ry) => { rs.push({ t, ry }); rs.sort((a, b) => a.t - b.t); return B; }; B.vai = (t, x, z, d = .7) => { ms.push({ t, x, z, d }); ms.sort((a, b) => a.t - b.t); return B; };
    const bols = [-1, 1].map(s => { const b = grupo(s * .235, .74, .05, g); const m = add(cone(.085, .24, 6), "#f4f1e8", s * .05, 0, 0, b); m.rotation.z = s * 2.5; m.scale.z = .5; return b; }); let temBolso = false;
    B.bolsoVazio = (t0, t1) => { temBolso = true; bols.forEach(b => { M.pop(b, t0); M.some(b, t1); }); return B; }; passo(() => { if (!temBolso) bols.forEach(b => b.visible = false); });
    const fase = rnd(x * 7 + z * 3) * 6;
    passo(t => {
      let a = { pose: "parado", cara: "feliz", t: -9 }, b = a; for (const k of ks) if (t >= k.t) { a = b; b = { ...b, ...Object.fromEntries(Object.entries(k).filter(e => e[1] !== undefined)) }; }
      const q = back(seg(t, b.t, b.t + .3), 1.3), pa = POSES[a.pose], pb = POSES[b.pose]; const mix = (u, v) => u.map((n, i) => lerp(n, v[i], q));
      const e = mix(pa.e, pb.e), d = mix(pa.d, pb.d), co = mix(pa.c, pb.c); const resp = Math.sin(t * 2.6 + fase);
      let px = x, pz = z, anda = 0; for (const m of ms) if (t >= m.t) { const k = seg(t, m.t, m.t + m.d); const nx = lerp(px, m.x, io(k)), nz = lerp(pz, m.z, io(k)); if (k > 0 && k < 1) anda = 1; px = nx; pz = nz; }
      let ry = gira; for (const r of rs) if (t >= r.t) ry = lerp(ry, r.ry, io(seg(t, r.t, r.t + .32))); g.rotation.y = ry;
      const pulo = pb.pula ? Math.abs(Math.sin((t - b.t) * 7.5)) * .13 * (t - b.t < 2.2 ? 1 : .35) : 0; g.position.set(px, pulo + anda * Math.abs(Math.sin(t * 14)) * .04, pz);
      const ac = pb.acena ? Math.sin(t * 11) * .3 : 0;
      [[bracos[0], e, 0], [bracos[1], d, ac]].forEach(([[o, j, s], v, w], i) => { const an = anda * Math.sin(t * 14 + i * 3.14) * .5; o.rotation.set(v[0] + an, 0, s * (v[1] + w + resp * .02)); j.rotation.set(v[2], 0, s * v[3]); });
      pernas.forEach(([q2, j], i) => { const an = anda * Math.sin(t * 14 + i * 3.14) * .6; q2.rotation.x = an - co[0] * .2; j.rotation.x = Math.max(0, -an) * .9; });
      corpo.rotation.x = co[0]; corpo.position.y = .82 + resp * .006; cab.rotation.set(co[1], Math.sin(t * .9 + fase) * .05, resp * .018);
      const cara = b.cara; for (const n in boca) boca[n].visible = n === cara; const pisca = ((t + fase) % 3.1) < .11 ? .12 : 1; ol.forEach(o => o.scale.set(cara === "susto" ? 1.25 : 1, (cara === "susto" ? 1.25 : 1) * pisca, 1)); sob.forEach((m, i) => { const s = i ? 1 : -1; m.position.y = cara === "susto" ? .4 : cara === "triste" ? .365 : .36; m.rotation.z = s * (cara === "triste" ? -.38 : cara === "bravo" ? .38 : -.06); });
      B.ajuste && B.ajuste(t);
    });
    return B;
  };
  M.protagonista = (o = {}) => M.boneco({ roupa: "#ff7a1a", bone: "#1d2b53", estampa: ["DOUGLAS", "TRÁFEGO PAGO"], ...o });
  M.figurante = (i, o = {}) => M.boneco({ ...[{ pele: "#8a5534", cabelo: "#1c120d", roupa: "#e84a5f", penteado: "topete" }, { pele: "#f0c6a0", cabelo: "#a4522a", roupa: "#2bb3a3", penteado: "longo" }, { pele: "#6d4128", cabelo: "#140d0a", roupa: "#f2b632", penteado: "cachos" }, { pele: "#d99f74", cabelo: "#3a2418", roupa: "#7a5cd6", penteado: "coque" }, { pele: "#f2cfae", cabelo: "#d8a545", roupa: "#3f7fe0", penteado: "curto", oculos: true }][i % 5], calca: ["#22345f", "#3b3f52", "#5a3d2b"][i % 3], ...o });

  // ---------- objetos prontos ----------
  const O = M.obj = {};
  // quadro/outdoor: desenhos(t, ctx, w, h) é chamado a cada quadro
  O.quadro = ({ x = 0, z = -2, gira = 0, w = 1.9, h = 3, base = 1.5, cor = "#ff7a1a", desenha }) => { const g = grupo(x, 0, z); g.rotation.y = gira; [-1, 1].forEach(s => add(cil(.06, .07, base + .3, 8), "#2b3040", s * w * .34, (base + .3) / 2, -.04, g)); add(caixa(w + .16, h + .16, .14, .06), "#f3f5f8", 0, base + h / 2, 0, g); add(caixa(w + .3, .16, .3, .06), cor, 0, base + h + .13, .02, g); const p = placa(w, h, () => { }, 300); p.position.set(0, base + h / 2, .082); g.add(p); passo(t => g.visible && p.redesenha((c, a, b) => desenha(c, a, b, t))); return g; };
  O.caixote = ({ x = 0, y = 0, z = 0, w = 1.5, h = .5, d = 1.2, cor = "#d9a066", faixa = "#ff7a1a", desenho }) => { const g = grupo(x, y, z); add(caixa(w, h, d, .05), cor, 0, h / 2, 0, g); add(caixa(w + .07, .07, d + .07, .03), faixa, 0, .035, 0, g); add(caixa(w + .05, .06, d + .05, .03), "#b97f48", 0, h - .02, 0, g); const p = placa(w * .74, h * .68, (c, a, b) => { c.fillStyle = "#fff"; rr(c, 4, 4, a - 8, b - 8, 22); c.fill(); c.lineWidth = 8; c.strokeStyle = faixa; c.stroke(); desenho(c, a, b); }, 380); p.position.set(0, h * .5 + .01, d / 2 + .008); g.add(p); return g; };
  O.balao = ({ x = 0, y = 2, z = 0, cor = "#ff5a7a", texto = "" }) => { const g = grupo(x, y, z); const b = add(new THREE.SphereGeometry(.42, 18, 12), mat(cor, { liso: true }), 0, 0, 0, g); b.scale.y = 1.15; add(cone(.07, .1, 6), cor, 0, -.5, 0, g); add(cil(.008, .008, 1.3, 4), "#ffffff", 0, -1.18, 0, g); const p = placa(.8, .24, (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .8; c.font = `900 ${f}px Montserrat`; while (c.measureText(texto).width > w * .94) { f--; c.font = `900 ${f}px Montserrat`; } c.lineJoin = "round"; c.lineWidth = 9; c.strokeStyle = "rgba(0,0,0,.45)"; c.strokeText(texto, w / 2, h / 2); c.fillStyle = "#fff"; c.fillText(texto, w / 2, h / 2); }, 420); p.position.z = .44; g.add(p); const f = rnd(x * 5) * 6; passo(t => { g.rotation.z = Math.sin(t * 1.5 + f) * .07; }); return g; };
  O.porquinho = ({ x = 0, y = 0, z = 0, cor = "#ff9fb8", e = 1 }) => { const g = grupo(x, y, z), m = mat(cor); g.scale.setScalar(e); const b = add(bola(.42, 2), m, 0, .55, 0, g); b.scale.set(1.2, 1, .95); add(cil(.13, .14, .14, 10), m, .55, .55, 0, g).rotation.z = 1.57; [-.05, .05].forEach(s => add(bola(.022, 0), "#b5506c", .63, .56, s, g)); [[-.28, .2], [.25, .2], [-.28, -.2], [.25, -.2]].forEach(([a, c]) => add(cil(.08, .08, .24, 8), m, a, .12, c, g)); [-.17, .17].forEach(s => { add(cone(.09, .16, 4), m, .25, .97, s, g); add(new THREE.SphereGeometry(.035, 8, 6), new THREE.MeshBasicMaterial({ color: "#1b1210" }), .43, .68, s * .95, g); }); add(new THREE.TorusGeometry(.08, .02, 5, 10), m, -.52, .62, 0, g); add(caixa(.24, .02, .05, .008), "#8d3550", 0, .972, 0, g); return g; };
  O.moeda = ({ x = 0, y = 0, z = 0, r = .17 }) => { const g = grupo(x, y, z); const a = add(cil(r, r, .05, 18), mat("#ffc928", { liso: true }), 0, 0, 0, g); a.rotation.x = 1.57; const b = add(cil(r * .72, r * .72, .06, 18), mat("#ffe27a", { liso: true }), 0, 0, 0, g); b.rotation.x = 1.57; return g; };
  O.carteira = ({ x = 0, y = 0, z = 0, e = 1 }) => { const g = grupo(x, y, z); g.scale.setScalar(e); const a = add(caixa(.7, .46, .06, .04), "#7a4526", 0, 0, -.06, g); a.rotation.x = -.35; const b = add(caixa(.7, .46, .06, .04), "#8d5230", 0, 0, .1, g); b.rotation.x = .35; add(caixa(.6, .1, .05, .02), "#5b3019", 0, -.18, .02, g); return g; };
  O.nuvem = ({ x = 0, y = 3, z = 0, e = 1 }) => { const g = grupo(x, y, z); g.scale.setScalar(e); [[0, 0, .42], [.42, -.05, .32], [-.42, -.06, .3], [.18, .22, .3], [-.2, .18, .28]].forEach(([a, b, r]) => add(bola(r, 1), "#77808c", a, b, 0, g)); const ps = []; const mg = new THREE.MeshBasicMaterial({ color: "#8fd3ff" }); for (let i = 0; i < 26; i++) { const m = add(new THREE.BoxGeometry(.012, .2, .012), mg, 0, 0, 0, g); m.castShadow = false; ps.push([m, (rnd(i) - .5) * 1.2, rnd(i + 5), (rnd(i + 40) - .5) * .5]); } passo(t => { if (g.visible) ps.forEach(([m, a, f, c]) => m.position.set(a, -.3 - ((t * 1.7 + f) % 1) * 2.7, c)); }); return g; };
  O.cofreMaquina = ({ x = 0, z = 0, cor = "#1fa35a", rotulo = "ORÇAMENTO" }) => { const g = grupo(x, 0, z); add(caixa(1.1, 1.25, .9, .1), cor, 0, .68, 0, g); add(caixa(1.2, .14, 1, .05), "#14703d", 0, .07, 0, g); add(cil(.42, .2, .34, 14), "#59616e", 0, 1.46, 0, g); const p = placa(.86, .24, (c, w, h) => { c.fillStyle = "#ffd21f"; rr(c, 2, 2, w - 4, h - 4, 16); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .5}px Montserrat`; c.fillText(rotulo, w / 2, h * .54); }, 400); p.position.set(0, 1.08, .46); g.add(p); const bt = grupo(0, .58, .47, g); const d = add(cil(.23, .23, .05, 20), "#f5f7fa", 0, 0, 0, bt); d.rotation.x = 1.57; add(caixa(.06, .2, .06, .02), "#e23b4e", 0, .09, .05, bt); g.botao = bt; return g; };
  O.cursor = ({ x = 0, y = 0, z = 0, e = 1 }) => { const s = new THREE.Shape([[0, 0], [0, -1], [.24, -.77], [.4, -1.12], [.56, -1.05], [.41, -.71], [.72, -.71]].map(p => new THREE.Vector2(...p))); const m = add(new THREE.ExtrudeGeometry(s, { depth: .12, bevelSize: .03, bevelThickness: .03 }), mat("#f7f9fc"), x, y, z); m.scale.setScalar(e); return m; };
  O.livre = (f, x = 0, y = 0, z = 0) => { const g = grupo(x, y, z); f(g); return g; };

  // ---------- câmera: lista de tomadas; viaja rápido e depois deriva devagar ----------
  const tomadas = []; M.camera = (t, pos, alvo, { d = .5, corta = false, zoom = .05, tremor = 0 } = {}) => { tomadas.push({ t, pos, alvo, d, corta, zoom, tremor }); tomadas.sort((a, b) => a.t - b.t); if (!corta && t > .05) som(t, "vento", .55); };
  const V = a => new THREE.Vector3(...a); const estado = (i, t) => { const s = tomadas[i], fim = tomadas[i + 1]?.t ?? M.dur, p = V(s.pos), a = V(s.alvo), k = clamp((t - s.t) / Math.max(1.5, fim - s.t)); p.lerp(a, s.zoom * k); p.x += Math.sin(t * .5 + i) * .05; return [p, a]; };
  passo(t => { let i = 0; tomadas.forEach((s, j) => { if (t >= s.t) i = j; }); let [p, a] = estado(i, t); const s = tomadas[i]; if (i > 0 && !s.corta) { const k = io(seg(t, s.t, s.t + s.d)), [p0, a0] = estado(i - 1, Math.min(t, s.t + .2)); p = p0.lerp(p, k); a = a0.lerp(a, k); } if (s.tremor) { const u = t - s.t, f = s.tremor * Math.exp(-u * 5); p.x += Math.sin(u * 70) * f; p.y += Math.cos(u * 61) * f; } cam.position.copy(p); cam.lookAt(a); cam.updateMatrixWorld(); });

  // ---------- camadas 2D ----------
  const camadas = []; const texto = (s, x, y, f, cor, borda, lw, peso = 800) => { c.font = `${peso} ${f}px Montserrat`; c.lineJoin = "round"; if (lw) { c.lineWidth = lw; c.strokeStyle = borda; c.strokeText(s, x, y); } c.fillStyle = cor; c.fillText(s, x, y); };
  const cabe = (s, f, max, peso = 800) => { c.font = `${peso} ${f}px Montserrat`; const w = c.measureText(s).width; return w > max ? f * max / w : f; };
  const CORES = { azul: "#2f7df6", verde: "#22b35e", amarelo: "#e0a800", vermelho: "#ee3148", roxo: "#7a4df0", laranja: "#ff7a1a", rosa: "#ee4b86", cinza: "#6b7280" };
  const vida = (t, a, b) => back(seg(t, a, a + .22), 1.7) * (1 - eo(seg(t, b - .14, b)));
  // etiqueta branca com borda colorida (o que está acontecendo)
  M.etiqueta = (t0, t1, s, cor = "azul", y = 560) => { som(t0, "etiqueta", .55); camadas.push(t => { if (t < t0 || t > t1) return; const k = vida(t, t0, t1); if (k <= 0) return; const f = cabe(s, 45, 800); c.font = `800 ${f}px Montserrat`; const w = c.measureText(s).width + 92, h = f * 1.72; c.save(); c.translate(W / 2, y); c.scale(k, k); c.shadowColor = "rgba(0,0,0,.28)"; c.shadowBlur = 14; c.shadowOffsetY = 6; c.fillStyle = "#fff"; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.shadowColor = "transparent"; c.lineWidth = 7; c.strokeStyle = CORES[cor]; c.stroke(); c.fillStyle = CORES[cor]; c.beginPath(); c.arc(-w / 2 + 34, 0, 9, 0, 7); c.fill(); c.textAlign = "left"; c.textBaseline = "middle"; texto(s, -w / 2 + 56, 3, f, "#12161f"); c.restore(); }); };
  // selo amarelo inclinado (nome do conceito)
  M.selo = (t0, t1, s, y = 452) => { som(t0, "selo", .8); camadas.push(t => { if (t < t0 || t > t1) return; const k = vida(t, t0, t1); c.save(); c.translate(W / 2, y); c.rotate(-.06 + Math.sin((t - t0) * 2) * .008); c.scale(k, k); c.textAlign = "center"; c.textBaseline = "middle"; const f = cabe(s, 98, 860, 900); texto(s, 0, 5, f, "#1a1306", "#1a1306", f * .3, 900); texto(s, 0, 0, f, "#ffcf1a", "#1a1306", f * .21, 900); c.restore(); }); };
  // explosão de quadrinho
  M.estouro = (t0, t1, s, y = 640) => { som(t0, "tcharam"); camadas.push(t => { if (t < t0 || t > t1) return; const k = vida(t, t0, t1); c.save(); c.translate(W / 2, y); c.rotate(-.07); c.scale(k, k); c.beginPath(); for (let i = 0; i < 28; i++) { const r = i % 2 ? 1 : .82, a = i / 28 * 6.2832; c.lineTo(Math.cos(a) * 400 * r, Math.sin(a) * 165 * r); } c.closePath(); c.fillStyle = "#ffe53b"; c.fill(); c.lineWidth = 10; c.lineJoin = "round"; c.strokeStyle = "#15110a"; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; const f = cabe(s, 104, 600, 900); texto(s, 0, 4, f, "#e8432a", "#fff", 14, 900); c.restore(); }); };
  // balão de fala preso na cabeça de um boneco
  const naTela = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; };
  const topo = (b, dx = 0, dy = .75) => { const v = new THREE.Vector3(dx, dy, 0); b.cab.localToWorld(v); return naTela(v); };
  M.fala = (t0, t1, b, s, lado = 1) => { som(t0, "etiqueta", .6); camadas.push(t => { if (t < t0 || t > t1) return; const k = vida(t, t0, t1), [hx, hy] = topo(b, 0, .5); c.font = "900 52px Montserrat"; const w = c.measureText(s).width + 84, x = clamp(hx + lado * 150, w / 2 + 30, W - w / 2 - 30), y = Math.max(170, hy - 110); c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = "#fff"; c.strokeStyle = "#12161f"; c.lineWidth = 8; c.lineJoin = "round"; c.beginPath(); c.moveTo(-lado * 50, 38); c.lineTo(hx - x, hy - y + 10); c.lineTo(-lado * 5, 40); c.closePath(); c.fill(); c.stroke(); rr(c, -w / 2, -56, w, 112, 56); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-lado * 48, 36); c.lineTo((hx - x) * .5 - lado * 20, (hy - y) * .5); c.lineTo(-lado * 8, 36); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; texto(s, 0, 4, 52, "#12161f", null, 0, 900); c.restore(); }); };
  // símbolos que sobem da cabeça: "❤️" "❗" "❓" "💤" "💡" "💸" "⭐"
  M.emote = (t0, t1, b, s, { n = 1, tam = 92 } = {}) => camadas.push(t => { if (t < t0 || t > t1) return; const [x, y] = topo(b); for (let i = 0; i < n; i++) { const u = n > 1 ? ((t - t0) * .8 + i / n) % 1 : 0, k = vida(t, t0, t1) * (n > 1 ? Math.sin(u * Math.PI) : 1); c.save(); c.translate(x + (n > 1 ? (rnd(i) - .5) * 230 : 0), y - (n > 1 ? u * 150 : Math.abs(Math.sin((t - t0) * 5)) * 14)); c.scale(k, k); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${tam * (n > 1 ? .7 : 1)}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); } });
  // rebobinar: véu lilás + riscos + setas
  M.rebobina = (t0, d = .55) => { som(t0, "rebobina"); camadas.push(t => { if (t < t0 || t > t0 + d) return; const k = Math.sin(seg(t, t0, t0 + d) * Math.PI); c.fillStyle = `rgba(214,206,255,${.42 * k})`; c.fillRect(0, 0, W, H); c.fillStyle = `rgba(255,255,255,${.75 * k})`; for (let i = 0; i < 5; i++) c.fillRect(0, (rnd(i + Math.floor(t * 30)) * H), W, 5 + i * 4); c.beginPath(); [0, 70].forEach(o => { c.moveTo(W / 2 - 80 + o, 860); c.lineTo(W / 2 - 10 + o, 805); c.lineTo(W / 2 - 10 + o, 915); }); c.fill(); }); };
  M.clarao = (t0, d = .25) => camadas.push(t => { if (t >= t0 && t < t0 + d) { c.fillStyle = `rgba(255,255,255,${.55 * (1 - (t - t0) / d)})`; c.fillRect(0, 0, W, H); } });
  M.camada = f => camadas.push(t => f(c, t, { texto, rr, cabe, naTela, vida, W, H }));

  // ---------- legenda: UMA palavra por vez ----------
  const destaques = new Set(); M.destaca = (linha, ...ps) => ps.forEach(p => destaques.add(linha + ":" + limpa(p)));
  const fila = tempos.linhas.flatMap((l, i) => l.palavras.map(p => ({ ...p, i }))); let yl = 1325; M.alturaLegenda = y => yl = y;
  const legenda = t => { let p = null; for (const q of fila) if (t >= q.s - .02) p = q; if (!p || t > tempos.linhas.at(-1).fim + .5) return; let s = p.w.replace(/[.,;:!?"“”…]+$/g, "").replace(/^["“]/, ""); if (!s) return; s = s[0].toUpperCase() + s.slice(1); const k = .9 + .1 * eo(seg(t, p.s - .02, p.s + .07)), f = cabe(s, 84, 900); c.save(); c.translate(W / 2, yl); c.scale(k, k); c.textAlign = "center"; c.textBaseline = "middle"; c.shadowColor = "rgba(0,0,0,.35)"; c.shadowBlur = 10; c.shadowOffsetY = 6; texto(s, 0, 0, f, "#000", "#0c0c0f", f * .24); c.shadowColor = "transparent"; texto(s, 0, 0, f, destaques.has(p.i + ":" + limpa(p.w)) ? "#ffcf1a" : "#fff"); c.restore(); };
  const vinheta = (() => { const v = document.createElement("canvas"); v.width = W / 4; v.height = H / 4; const x = v.getContext("2d"), g = x.createRadialGradient(W / 8, H / 8, H / 12, W / 8, H / 8, H / 6.2); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(8,12,40,.3)"); x.fillStyle = g; x.fillRect(0, 0, v.width, v.height); return v; })();
  M.assinatura = (t0, s = marca) => camadas.push(t => { if (t < t0) return; const k = eo(seg(t, t0, t0 + .3)); c.save(); c.globalAlpha = k; c.font = "800 50px Montserrat"; const w = c.measureText(s).width + 80; c.fillStyle = "rgba(15,20,40,.78)"; rr(c, (W - w) / 2, 1440, w, 100, 24); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; texto(s, W / 2, 1492, 50, "#fff"); c.restore(); });

  M.capa = (t, l1, l2, cor = "#ffcf1a") => { M.modoCapa = true; M.render(t, true); c.save(); c.textAlign = "center"; c.textBaseline = "middle"; [[l1, 400, "#fff", 150], [l2, 560, cor, 170]].forEach(([s, y, k, m]) => { c.save(); c.translate(W / 2, y); c.rotate(-.04); const f = cabe(s, m, 960, 900); texto(s, 0, 8, f, "#101018", "#101018", f * .3, 900); texto(s, 0, 0, f, k, "#101018", f * .2, 900); c.restore(); }); c.restore(); };
  M.render = (t, limpo) => { passos.forEach(f => f(t)); scene.updateMatrixWorld(); R.render(scene, cam); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; const fl = M.filtro ? M.filtro(t) : ""; if (fl) { c.filter = fl; c.drawImage(gl, -20, -20, W + 40, H + 40); c.filter = "none"; } else c.drawImage(gl, 0, 0); c.drawImage(vinheta, 0, 0, W, H); if (limpo) return; camadas.forEach(f => { c.save(); f(t); c.restore(); }); (M.legendaFn || legenda)(t); };
  // ganchos para estilos extras (ex.: curioso.js do canal Emily Castro): não mudam nada nos vídeos antigos
  Object.assign(M, { ctx: c, fila, tempos, aux: { texto, rr, cabe, vida, naTela, topo, CORES, W, H } });
  return M;
}
