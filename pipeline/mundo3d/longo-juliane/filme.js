// Canal Emily Castro — VÍDEO LONGO horizontal: "Ela caiu de 3 mil metros na Amazônia e sobreviveu 11 dias sozinha" (Juliane Koepcke, voo LANSA 508, 1971).
// Estilo "Longo" (ver GUIA-LONGOS.md). Fontes: Wikipedia (Juliane Koepcke), HowStuffWorks, The Irish Times (Franz Lidz), Correio Braziliense, Vice.
// Tom respeitoso: as vítimas aparecem só em telas de texto; nada de cena de corpo ou de ferimento.
import { longo } from "/longo.js";
export const cenario = "parque"; export const marca = "Emily Castro"; export const suave = true; export const formato = "horizontal";
export function montar(M) {
  const { L, F, P, U, THREE, add, caixa, cil, bola, cone, grupo, mat, passo, placa } = M, { seg, eo, io, back, lerp, rnd, clamp } = U, W = 1920, H = 1080; const E = longo(M);
  const fimL = i => i + 1 < M.tempos.linhas.length ? L(i + 1) : M.dur;
  // ===== mundo largo (igual ao modelo do Onoda) =====
  M.scene.children.filter(o => Math.abs(o.position.z + 6.92) < .06).forEach(o => o.visible = false);
  const chao = M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 120); chao.scale.x = 2.8; chao.material.color.set("#4f9a42");
  M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 2.6).visible = false;
  const sol = M.scene.children.find(o => o.isDirectionalLight); passo(() => { sol.position.x = M.cam.position.x - 7; sol.position.z = M.cam.position.z + 4; sol.target.position.set(M.cam.position.x + 2, 0, M.cam.position.z - 9); });
  for (let i = 0; i < 40; i++) { const m = add(new THREE.SphereGeometry(7 + rnd(i) * 4, 14, 8), ["#2f7a3a", "#3a8a44", "#2a6e35"][i % 3], -200 + i * 10.5, -3.5, -24 - (i % 2) * 6); m.scale.y = .8; m.castShadow = false; }
  for (let i = 0; i < 26; i++) { const g = grupo(-190 + i * 15, 9 + rnd(i) * 3, -30); [[0, 0, 1.3], [1.3, -.2, 1], [-1.3, -.25, .9]].forEach(([x, y, r]) => { const m = add(bola(r, 1), new THREE.MeshLambertMaterial({ color: "#fff", emissive: "#8fa8bb", flatShading: true }), x, y, 0, g); m.castShadow = false; }); }

  // ===== peças =====
  const palmeira = (x, z, s = 1, i = 0) => { const g = grupo(x, 0, z); g.scale.setScalar(s); g.rotation.y = i; for (let k = 0; k < 6; k++) add(cil(.13 - k * .01, .15 - k * .01, .7, 7), "#8a6a44", Math.sin(k * .35) * .25 * k / 3, .35 + k * .62, 0, g); for (let k = 0; k < 7; k++) { const f = add(cone(.28, 2.1, 4), ["#2f8a3a", "#3fa34d"][k % 2], 0, 3.9, 0, g); f.scale.z = .25; f.rotation.set(0, k * .9, 1.85); f.position.x = Math.cos(k * .9) * .2; } return g; };
  const moita = (x, z, s = 1, cor = "#3d9446") => { const g = grupo(x, 0, z); g.scale.setScalar(s); [[0, .4, 0, .55], [.45, .3, .1, .42], [-.42, .32, -.05, .4]].forEach(([a, b, d, r]) => add(bola(r, 1), cor, a, b, d, g)); return g; };
  const arvore = (x, z, s = 1, cor = "#2f8a3a") => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(cil(.15, .24, 2.6, 7), "#6a4a2e", 0, 1.3, 0, g); add(bola(1.2, 1), cor, 0, 3.2, 0, g); add(bola(.85, 1), cor, .8, 2.9, .2, g); add(bola(.8, 1), cor, -.75, 2.95, -.1, g); return g; };
  const placaTexto = (txt, w, h, fundo = "#14213d", cor = "#fff") => placa(w, h, (c, a, b) => { c.fillStyle = fundo; M.rr(c, 0, 0, a, b, 30); c.fill(); c.fillStyle = cor; c.textAlign = "center"; c.textBaseline = "middle"; let f = b * .55; c.font = `900 ${f}px Montserrat`; while (c.measureText(txt).width > a * .9) { f--; c.font = `900 ${f}px Montserrat`; } c.fillText(txt, a / 2, b / 2 + 4); });
  const selvaDensa = (x0, n, larg = 22, s0 = 1, zMin = -9, zMax = -2.5, seed = 0) => { for (let i = 0; i < n; i++) { const x = x0 + (rnd(i + seed) - .5) * larg, z = lerp(zMin, zMax, rnd(i * 3 + seed + 1)); if (i % 3 === 0) palmeira(x, z, s0 * (1 + rnd(i + seed + 5) * .4), i); else arvore(x, z, s0 * (.9 + rnd(i + seed + 7) * .5), ["#2f8a3a", "#3a9a44", "#26703a"][i % 3]); } };
  const agua = (x, z, w, d, cor = "#5aa0b8") => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d, Math.max(8, w | 0), Math.max(4, d | 0)), new THREE.MeshPhongMaterial({ color: cor, specular: "#bfe6f0", shininess: 50, flatShading: true })); m.rotation.x = -Math.PI / 2; m.position.set(x, .04, z); M.scene.add(m); passo(t => { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 1.2 + t * 2) * .03 + Math.sin(p.getY(i) * 1.5 - t * 1.3) * .025); p.needsUpdate = true; }); return m; };
  // fileira de 3 poltronas
  const fileira = (x, y, z, cor = "#3d5a99") => { const g = grupo(x, y, z); const m = mat(cor); [-.62, 0, .62].forEach(a => { add(caixa(.56, .14, .55, .04), m, a, .48, 0, g); add(caixa(.56, .78, .12, .05), m, a, .9, -.24, g); add(caixa(.5, .14, .1, .03), "#e8e3d6", a, 1.24, -.22, g); }); add(caixa(1.9, .08, .5, .02), "#8a8f99", 0, .38, 0, g); [-.8, .8].forEach(a => add(cil(.03, .03, .38, 6), "#8a8f99", a, .19, 0, g)); return g; };
  // avião de hélice (Electra estilizado)
  const electra = (s = 1) => { const g = grupo(0, -60, 0); g.scale.setScalar(s); const mb = mat("#e9ecef"), az = mat("#1f4e9c"); const f = add(M.capsula(.55, 6), mb, 0, 0, 0, g); f.rotation.z = Math.PI / 2; add(caixa(6.6, .12, .3, .03), az, 0, -.05, .53, g); add(caixa(6.6, .12, .3, .03), az, 0, -.05, -.53, g); add(caixa(1.6, .1, 9, .03), mb, .3, -.1, 0, g); add(caixa(.9, .08, 3, .02), mb, -3, .25, 0, g); add(caixa(1, 1.3, .08, .02), az, -3.1, .8, 0, g); const helices = []; [-2.6, -1.3, 1.3, 2.6].forEach(zz => { add(cil(.22, .2, 1.3, 10), mb, .7, -.2, zz, g).rotation.z = Math.PI / 2; const h = grupo(1.38, -.2, zz, g); [0, 1, 2, 3].forEach(k => { const p = add(caixa(.03, .75, .1, .01), "#9aa3ae", 0, 0, 0, h); p.rotation.x = k * Math.PI / 4; }); helices.push(h); }); for (let k = 0; k < 8; k++) [-1, 1].forEach(sd => add(caixa(.22, .18, .02, .01), "#3a4a6a", 1.8 - k * .5, .22, sd * .54, g)); passo(t => helices.forEach(h => h.rotation.x = t * 30)); return g; };
  const aviaoPeq = (cor = "#f2b632") => { const g = grupo(0, -60, 0); const m = mat(cor); add(M.capsula(.28, 2.2), m, 0, 0, 0, g).rotation.z = Math.PI / 2; add(caixa(.8, .06, 4, .02), m, 0, .2, 0, g); add(caixa(.5, .6, .05, .02), m, -1.3, .4, 0, g); return g; };
  const urubu = () => { const g = grupo(0, -60, 0); const m = mat("#1b1b1f"); add(bola(.22, 1), m, 0, 0, 0, g).scale.set(1.6, .8, .8); add(bola(.1, 1), "#c0503a", .32, .06, 0, g); const as = [-1, 1].map(s => { const a = add(caixa(.5, .03, .9, .01), m, 0, 0, s * .45, g); return a; }); g.as = as; return g; };
  const casaPalafita = (x, z, s = 1) => { const g = grupo(x, 0, z); g.scale.setScalar(s); [[-1.6, -1], [1.6, -1], [-1.6, 1], [1.6, 1]].forEach(([a, b]) => add(cil(.08, .08, 1, 6), "#5a3a1a", a, .5, b, g)); add(caixa(3.6, .15, 2.4, .03), "#8a6a44", 0, 1.05, 0, g); add(caixa(3.4, 1.4, 2.2, .04), "#c9a46a", 0, 1.8, 0, g); add(caixa(.8, .7, .06, .02), "#a9d4f2", -.9, 1.9, 1.11, g); add(caixa(.6, 1.1, .06, .02), "#5a3a1a", .8, 1.65, 1.11, g); const t = add(cone(2.9, 1.3, 4), "#a8863e", 0, 3.15, 0, g); t.rotation.y = Math.PI / 4; t.scale.z = .75; return g; };
  const cabana = (x, z) => { const g = grupo(x, 0, z); [[-1.2, -.9], [1.2, -.9], [-1.2, .9], [1.2, .9]].forEach(([a, b]) => add(cil(.06, .06, 2.5, 6), "#6b4a2a", a, 1.25, b, g)); for (let k = 0; k < 9; k++) { const f = add(caixa(3, .05, .55, .02), ["#4f8a3a", "#5f9a44"][k % 2], 0, 2.6 + Math.abs(k - 4) * -.08, -1.1 + k * .28, g); f.rotation.x = (k - 4) * .08; } add(caixa(1.8, .08, 1.2, .02), "#8a6a44", 0, .25, 0, g); return g; };
  const predio = (x, z, w, h, cor) => { const g = grupo(x, 0, z); add(new THREE.BoxGeometry(w, h, 2), cor, 0, h / 2, 0, g); for (let a = .9; a < h - .5; a += 1) for (let b = -w / 2 + .6; b < w / 2 - .3; b += .9) add(new THREE.BoxGeometry(.45, .55, .05), rnd(x + a * 3 + b) > .45 ? "#ffe9a3" : "#4a5d8a", b, a, 1.01, g); return g; };
  const camera35 = (x, z, gira = 0) => { const g = grupo(x, 0, z); g.rotation.y = gira; [0, 2.1, 4.2].forEach(a => { const p = add(cil(.025, .025, 1.5, 5), "#222", Math.cos(a) * .25, .7, Math.sin(a) * .25, g); p.rotation.set(Math.sin(a) * .18, 0, -Math.cos(a) * .18); }); add(caixa(.4, .35, .6, .05), "#1b1f2b", 0, 1.55, 0, g); add(cil(.12, .14, .3, 12), "#333", 0, 1.55, .42, g).rotation.x = Math.PI / 2; [-.12, .18].forEach((zz, i) => { const r = add(cil(.2, .2, .06, 16), "#333", 0, 1.9, zz, g); r.rotation.z = Math.PI / 2; }); return g; };

  // ===== lugares (todos ao longo do eixo x) =====
  const X = { selva: 0, panguana: 34, lima: -34, aero: -64, cabine: -94, ceu: 205, riacho: 94, rio: 124, cabana: 154, hospital: -124, kiel: -154, museu: -180 };
  // SELVA (lugar onde ela acordou)
  selvaDensa(X.selva, 26, 24, 1.1, -9, -2.6, 0); [[-6, 1.5], [6.5, 1.8], [-8.5, -1], [8.8, -.5]].forEach(([x, z], i) => arvore(X.selva + x, z, 1.2));
  [[-3, -1.6], [2.6, -1.5], [-5, 1.6], [5, 2.6], [0, -2.4], [-2, 3.2], [3.4, 3.6]].forEach(([x, z], i) => moita(X.selva + x, z, .9 + rnd(i) * .5, "#2f7f3a"));
  const filSelva = fileira(X.selva - .8, 0, -.4); filSelva.rotation.set(.12, .5, .18);
  const balas = grupo(X.selva - 1.4, 0, 1.2); add(caixa(.28, .06, .2, .03), "#ee4b86", 0, .05, 0, balas); add(caixa(.1, .04, .08, .02), "#ffd21f", .08, .1, .02, balas);
  // PANGUANA (casa de madeira à beira do rio)
  casaPalafita(X.panguana - 2, -3.2, 1.1); agua(X.panguana + 2, 6.5, 30, 5, "#7a8f5a");
  selvaDensa(X.panguana, 20, 26, 1.1, -10, -5.5, 40); arvore(X.panguana + 6, -2.5, 1.3); arvore(X.panguana - 8, -1, 1.2); palmeira(X.panguana + 9, 1.5, 1.2);
  const plPang = placaTexto("PANGUANA", 2.6, .6, "#22543d"); plPang.position.set(X.panguana + 3, 1.5, 1.6); M.scene.add(plPang); [2.1, 3.9].forEach(dx => add(cil(.05, .05, 1.3, 6), "#5a3a1a", X.panguana + dx, .65, 1.55));
  const passaros = [0, 1, 2].map(i => { const g = grupo(X.panguana - 4 + i * 2, 3, -1); add(bola(.16, 1), ["#e84a5f", "#f2b632", "#2f7df6"][i], 0, 0, 0, g).scale.set(1.4, 1, 1); add(cone(.05, .15, 4), "#f2b632", .25, 0, 0, g).rotation.z = -Math.PI / 2; return g; });
  passo(t => passaros.forEach((g, i) => { g.position.y = 3 + Math.sin(t * 2 + i) * .4; g.position.x = X.panguana - 4 + i * 2 + Math.sin(t * .7 + i) * 1.5; }));
  // LIMA (cidade e colégio)
  const cinza = add(new THREE.PlaneGeometry(30, 16), "#9aa0a8", X.lima, .015, -1); cinza.rotation.x = -Math.PI / 2; cinza.castShadow = false;
  for (let i = 0; i < 8; i++) predio(X.lima - 12 + i * 3.3, -8 - (i % 2) * 1.5, 2.8, 4 + rnd(i + 30) * 6, ["#d8c3a0", "#c9a77a", "#e6dccb"][i % 3]);
  { const g = grupo(X.lima + 1, 0, -4); add(caixa(7, 2.8, 2.4, .05), "#f2e6cf", 0, 1.4, 0, g); for (let k = -3; k <= 3; k++) add(caixa(.5, .6, .06, .02), "#4a5d8a", k * .95, 1.6, 1.21, g); const p = placaTexto("COLÉGIO", 3, .6, "#7a2e2e"); p.position.set(0, 2.45, 1.23); g.add(p); }
  const baloesForm = [[-2, "#ff5a7a"], [-1.2, "#ffd21f"], [3.2, "#3aa0ff"], [4, "#22b35e"]].map(([x, cor]) => M.obj.balao({ x: X.lima + x, y: 2.6, z: -2.2, cor }));
  // AEROPORTO
  const pista = add(new THREE.PlaneGeometry(34, 4), "#6f7480", X.aero, .02, -1); pista.rotation.x = -Math.PI / 2; pista.castShadow = false; for (let k = 0; k < 13; k++) { const f = add(new THREE.PlaneGeometry(1.2, .14), "#f4f1e8", X.aero - 15 + k * 2.5, .03, -1); f.rotation.x = -Math.PI / 2; f.castShadow = false; }
  { const g = grupo(X.aero - 7, 0, -7); add(caixa(8, 2.6, 3, .05), "#d9d2c0", 0, 1.3, 0, g); add(caixa(7, 1, .06, .02), "#a9d4f2", 0, 1.6, 1.51, g); const p = placaTexto("AEROPORTO · LIMA", 4, .6); p.position.set(0, 2.9, 1.53); g.add(p); add(cil(.4, .5, 4, 8), "#c9ced6", 5, 2, 0, g); add(caixa(1.4, .8, 1.4, .05), "#a9d4f2", 5, 4.3, 0, g); }
  const avChao = electra(1); avChao.position.set(X.aero + 3, 1.1, -1); avChao.rotation.y = .25;
  const escada = grupo(X.aero + 1.4, 0, .1); for (let k = 0; k < 5; k++) add(caixa(.6, .08, .25, .02), "#c9ced6", 0, .15 + k * .2, k * -.18, escada);
  // CABINE (corte do avião por dentro)
  { const g = grupo(X.cabine, 0, -1); add(caixa(14, .1, 4.6, .02), "#8a8f99", 0, .05, 0, g); add(caixa(14, 3, .1, .02), "#e9ecef", 0, 1.5, -2.3, g); for (let k = 0; k < 9; k++) add(caixa(.6, .5, .12, .05), "#bfe3ff", -6 + k * 1.5, 1.6, -2.22, g); add(caixa(14, .5, .8, .05), "#d9dde3", 0, 2.75, -1.9, g); }
  const filCab = []; for (let r = 0; r < 4; r++) [-1.05, 1.05].forEach(s => filCab.push(fileira(X.cabine - 3 + r * 1.6, 0, -1 + s * 0, ["#3d5a99", "#3d5a99"][0])));
  filCab.forEach((g, i) => { g.rotation.y = Math.PI / 2; g.position.z = i % 2 ? .7 : -1.9; g.position.x = X.cabine - 4.5 + Math.floor(i / 2) * 1.6; });
  const malas = [0, 1, 2].map(i => add(caixa(.5, .3, .35, .05), ["#7a4df0", "#d62839", "#f2b632"][i], X.cabine - 3 + i * 1.6, 2.4, -1.6));
  passo(t => malas.forEach((m, i) => { const a = P(48, "malas") + i * .25, k = seg(t, a, a + .45); m.position.y = lerp(2.4, .4, k * k); m.rotation.z = k * 1.5; }));
  // CÉU (a queda) — copa da floresta lá embaixo
  for (let i = 0; i < 160; i++) { const x = X.ceu + (rnd(i + 500) - .5) * 40, z = (rnd(i + 900) - .5) * 40 - 6; const g = grupo(x, 0, z); const s = .9 + rnd(i + 77) * 1.1; [[0, 1.4, 0, 1.3], [.8, 1.2, .3, .9], [-.7, 1.25, -.2, .95], [.2, 1.9, -.4, .8]].forEach(([a, b, d, r]) => add(bola(r * s, 1), ["#2f8a3a", "#3fa34d", "#26703a", "#4aa84a"][i % 4], a * s, b * s, d * s, g)); }
  const filQueda = fileira(0, -60, 0, "#3d5a99");
  const nuvQ = [0, 1, 2, 3, 4, 5].map(i => M.obj.nuvem({ x: X.ceu - 8 + i * 3.5, y: 30 + rnd(i) * 8, z: -6 + rnd(i + 3) * 6, e: 2.5 }));
  // RIACHO e RIO
  const riachoM = agua(X.riacho, 1.2, 30, 2.2); selvaDensa(X.riacho, 28, 28, 1.1, -11, -3.2, 70); [[-4, -.6], [3, -.8], [7, 3.4], [-8, 3.2]].forEach(([x, z], i) => moita(X.riacho + x, z, 1, "#2f7f3a"));
  const arraia = grupo(X.riacho + 2, .06, 1.3); { const s = add(cil(.45, .45, .05, 4), "#5a4a3a", 0, 0, 0, arraia); s.scale.set(1, 1, .8); add(caixa(.6, .03, .05, .01), "#5a4a3a", -.6, 0, 0, arraia); }
  agua(X.rio, 2, 32, 7, "#6f8f6a"); selvaDensa(X.rio, 26, 30, 1.2, -11, -3, 120);
  // CABANA dos madeireiros
  cabana(X.cabana - 1, -2.4); agua(X.cabana + 2, 4.2, 30, 5, "#6f8f6a"); selvaDensa(X.cabana, 20, 28, 1.1, -10, -5, 180); palmeira(X.cabana + 5, -1.5, 1.2); palmeira(X.cabana - 6, -1, 1.1, 2);
  const barco = grupo(X.cabana + 3, .05, 2.6); { const m = mat("#7a5232"); add(caixa(3, .35, .8, .12), m, 0, .18, 0, barco); add(caixa(.3, .5, .25, .04), "#3a3f4a", -1.55, .45, 0, barco); }
  passo(t => { const a = L(138) + .3; if (t >= a && t < fimL(139)) { barco.position.x = X.cabana + 3 + (t - a) * 1.6; } else barco.position.x = X.cabana + 3; });
  const galao = add(caixa(.3, .4, .2, .05), "#d62839", X.cabana - .2, .45, -2.3);
  // HOSPITAL
  { const g = grupo(X.hospital, 0, -4.5); add(caixa(8, 3, 2.5, .05), "#f4f6f8", 0, 1.5, 0, g); for (let k = -3; k <= 3; k++) add(caixa(.5, .6, .06, .02), "#a9d4f2", k * 1.05, 1.9, 1.26, g); add(caixa(1, .3, .06, .02), "#d62839", 0, 3.3, 1.2, g); add(caixa(.3, 1, .06, .02), "#d62839", 0, 3.3, 1.2, g); add(caixa(1.2, 1.6, .06, .02), "#a9d4f2", 0, .8, 1.26, g); }
  palmeira(X.hospital - 6, -1, 1.1); palmeira(X.hospital + 6.5, -.5, 1.2, 2);
  // KIEL (universidade) e MUNIQUE (coleção zoológica)
  { const g = grupo(X.kiel, 0, -4.5); add(caixa(8, 3.4, 2.5, .05), "#b5432b", 0, 1.7, 0, g); for (let k = -3; k <= 3; k++) add(caixa(.5, .8, .06, .02), "#f4f1e8", k * 1.05, 1.9, 1.26, g); const p = placaTexto("UNIVERSIDADE DE KIEL", 4.6, .55, "#14213d"); p.position.set(0, 3, 1.28); g.add(p); const t = add(cone(4.8, 1.4, 4), "#3a3f4a", 0, 4.1, 0, g); t.rotation.y = Math.PI / 4; t.scale.z = .5; }
  arvore(X.kiel - 7, -1, 1.1, "#4f9a55"); arvore(X.kiel + 7, -1.5, 1.2, "#5aa65a");
  const morcegos = [0, 1, 2, 3, 4].map(i => { const g = grupo(0, -60, 0); const m = mat("#2b2233"); add(bola(.14, 1), m, 0, 0, 0, g); g.as = [-1, 1].map(s => add(caixa(.35, .02, .25, .01), m, s * .25, 0, 0, g)); return g; });
  passo(t => { const on = t >= L(173) && t < fimL(174); morcegos.forEach((g, i) => { g.visible = on; if (!on) return; g.position.set(X.kiel + Math.sin(t * 1.3 + i * 1.3) * 3, 3 + Math.sin(t * 2 + i) * .6, -1 + Math.cos(t * 1.1 + i) * 1.5); g.as.forEach((a, s) => a.rotation.z = (s ? 1 : -1) * Math.sin(t * 18 + i) * .6); g.rotation.y = t + i; }); });
  { const g = grupo(X.museu, 0, -3.5); add(caixa(9, 3.2, .3, .05), "#e6dccb", 0, 1.6, -1.2, g); for (let r = 0; r < 4; r++) { add(caixa(8.4, .08, .8, .02), "#8a6a44", 0, .5 + r * .7, -.7, g); for (let k = 0; k < 14; k++) { const v = add(cil(.12, .12, .4, 8), new THREE.MeshPhongMaterial({ color: "#bfe3d0", transparent: true, opacity: .75 }), -3.9 + k * .6, .76 + r * .7, -.7, g); v.castShadow = false; add(bola(.07, 1), ["#7a5232", "#2f8a3a", "#e84a5f", "#2b2233"][(k + r) % 4], -3.9 + k * .6, .74 + r * .7, -.7, g); } } const p = placaTexto("COLEÇÃO ZOOLÓGICA · MUNIQUE", 5, .55, "#22543d"); p.position.set(0, 3.5, -1); g.add(p); }

  // ===== elenco (cada boneco aparece só nas janelas dele) =====
  const jan = new Map();
  const ator = o => { const b = M.boneco(o); jan.set(b, []); b.dy = []; b.ajuste = t => { b.g.visible = jan.get(b).some(([a, z]) => t >= a && t < z); for (const [a, z, f] of b.dy) if (t >= a && t < z) b.g.position.y += f(t); }; return b; };
  const ap = (b, t0, t1, x, z, gira = 0, pose = "parado", cara = "neutro") => { jan.get(b).push([t0, t1]); b.vai(t0 - .02, x, z, .02); b.gira(t0 - .4, gira); b.faz(t0, pose, cara); return b; };
  const sobe = (b, t0, t1, f) => b.dy.push([t0, t1, typeof f === "function" ? f : () => f]);
  const ju = ator({ pele: "#f2cfae", cabelo: "#e3bd5a", roupa: "#6fb3e8", calca: "#f2cfae", tenis: "#f4f1e8", penteado: "longo" });   // 17 anos, minivestido
  const juF = ator({ pele: "#f2cfae", cabelo: "#e3bd5a", roupa: "#f4f1e8", calca: "#2a3350", tenis: "#14161c", penteado: "longo" });   // formatura / embarque
  const juA = ator({ pele: "#efc8a4", cabelo: "#c9b07a", roupa: "#4f8a5a", calca: "#5a4a32", tenis: "#5a3a22", penteado: "coque", oculos: true });   // adulta, bióloga
  const maria = ator({ pele: "#efc8a4", cabelo: "#6b4a2a", roupa: "#c0504d", calca: "#3a3f5c", tenis: "#5a3a22", penteado: "coque", oculos: true });
  const hans = ator({ pele: "#efc8a4", cabelo: "#8a7a6a", roupa: "#b9a77a", calca: "#6b5a3a", tenis: "#5a3a22", barba: true, oculos: true });
  const herzog = ator({ pele: "#e8c39a", cabelo: "#3a2a1a", roupa: "#3a4a5a", calca: "#2a2a2a", tenis: "#14161c", penteado: "curto" });
  const erich = ator({ pele: "#efc8a4", cabelo: "#9a9a9a", roupa: "#2f5d8a", calca: "#2a3350", tenis: "#14161c", barba: true, oculos: true });
  const mad = [0, 1, 2].map(i => ator({ pele: ["#b98458", "#a8764e", "#9c6b43"][i], cabelo: "#15100c", roupa: ["#f4f1e8", "#2bb3a3", "#e84a5f"][i], calca: "#3b3226", tenis: "#5a3a22", bone: i === 1 ? "#d9c27a" : null }));
  const pass = Array.from({ length: 8 }, (_, i) => ator({ pele: ["#e8c39a", "#c48d5f", "#efcaa4", "#a8764e"][i % 4], cabelo: i % 3 ? "#15100c" : "#7a5a3a", roupa: ["#2f7df6", "#e84a5f", "#f2b632", "#f4f1e8", "#2bb3a3", "#7a5cd6"][i % 6], calca: "#2a3350", penteado: ["curto", "longo", "coque", "cachos"][i % 4] }));
  const forms = Array.from({ length: 5 }, (_, i) => ator({ pele: ["#e8c39a", "#c48d5f", "#efcaa4"][i % 3], cabelo: "#15100c", roupa: "#f4f1e8", calca: "#2a3350", tenis: "#14161c", penteado: ["curto", "longo", "coque", "topete", "cachos"][i] }));
  const resg = [0, 1].map(i => ator({ pele: ["#c48d5f", "#a8764e"][i], cabelo: "#15100c", roupa: "#f28c28", calca: "#3b3226", bone: "#f28c28" }));
  const med = ator({ pele: "#d9a074", cabelo: "#15100c", roupa: "#f4f6f8", calca: "#f4f6f8", tenis: "#f4f6f8", oculos: true });

  // ===== clima =====
  const janChuva = [[L(46), fimL(52)], [L(94), fimL(95)]], janNoite = [[L(94), fimL(95)], [L(127), fimL(129)]], janTemp = [[L(46), fimL(52)]];
  M.camada((c, t) => { if (janTemp.some(([a, b]) => t >= a && t < b)) { c.fillStyle = "rgba(20,24,40,.5)"; c.fillRect(0, 0, W, H); } if (janNoite.some(([a, b]) => t >= a && t < b)) { c.fillStyle = "rgba(8,14,50,.55)"; c.fillRect(0, 0, W, H); } if (janChuva.some(([a, b]) => t >= a && t < b)) { c.strokeStyle = "rgba(200,220,255,.35)"; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 110; i++) { const v = 1400 + rnd(i) * 900, y = (rnd(i + 200) * 1300 + t * v) % 1300 - 150, x = rnd(i + 90) * (W + 200) - 100 - y * .08; c.moveTo(x, y); c.lineTo(x - 6, y + 50 + rnd(i) * 30); } c.stroke(); } });
  const tom = (t0, t1, cor) => M.camada((c, t) => { if (t >= t0 && t < t1) { c.fillStyle = cor; c.fillRect(0, 0, W, H); } });
  const lista = (t0, t1, titulo, itens, { y0 = .32, dy = .15, tam = 54 } = {}) => E.tela(t0, t1, (c, t) => { E.txt(titulo, W / 2, H * .14, 56, "#f2b632"); itens.forEach(([e, s, a], i) => { const q = back(seg(t, a - .1, a + .2)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (y0 + i * dy)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -520, -50, 1040, 100, 22); c.fill(); E.emoji(e, -440, 2, 64); E.txt(s, 30, 4, tam, "#fff"); c.restore(); }); });
  const S = X.selva, cb = E.cobre; const mov = (x0, x1, t0, d, z) => t => [lerp(x0, x1, io(seg(t, t0, t0 + d))), 0, z];

  // ================== ABERTURA (0–12) ==================
  // a fileira caindo sobre a copa (linhas 0–2)
  const queda = (t0, t1, y0, y1, rz) => passo(t => { if (t < t0 || t >= t1) return; const k = seg(t, t0, t1); filQueda.position.set(X.ceu, lerp(y0, y1, k), 0); filQueda.rotation.set(Math.sin(t * 1.3) * .35, Math.sin(t * .6) * .5, rz + Math.sin(t * .9) * .35); });
  passo(t => { if (!((t >= 0 && t < fimL(2)) || (t >= L(53) && t < fimL(57)) || t >= M.dur + .4)) filQueda.position.y = -60; });
  queda(0, fimL(2), 30, 14, .2); queda(L(53), fimL(57), 34, 10, Math.PI * .8);
  const segue = (dx, dy, dz, ax = 0, ay = 0) => t => [filQueda.position.x + dx, filQueda.position.y + dy, filQueda.position.z + dz];
  const camQ = (t0, t1, offs) => { let i = 0; for (let t = t0; t < t1 - .8; t += 2.8, i++) { const [p, a] = offs[i % offs.length]; M.camera(t, [0, 0, 0], [0, 0, 0], { corta: true }); } };
  // câmera que acompanha a fileira: usa passo para posicionar a câmera durante a queda
  const janQ = [[0, fimL(2)], [L(53) + .01, fimL(57)]];
  const offQ = [[[2, 1.2, 3.6], [0, .6, 0]], [[-3, -1.4, 2.6], [0, .4, 0]], [[1, 5, 2], [0, -5, 0]], [[3.5, .4, -2], [0, .6, 0]]];
  passo(t => { const j = janQ.find(([a, b]) => t >= a && t < b); if (!j) return; const i = Math.floor((t - j[0]) / 2.8) % offQ.length, [p, a] = offQ[i], k = (t - j[0]) % 2.8, X0 = filQueda.position; M.cam.position.set(X0.x + p[0] * (1 - k * .03), X0.y + p[1], X0.z + p[2] * (1 - k * .03)); M.cam.lookAt(X0.x + a[0], X0.y + a[1], X0.z + a[2]); });
  ap(ju, 0, fimL(2), 0, 0, 0, "susto", "susto"); ap(ju, L(53), fimL(57), 0, 0, 0, "susto", "susto"); sobe(ju, 0, fimL(2), () => 0);
  const vq = new THREE.Vector3(); passo(t => { if (t >= M.dur + .4) return; if (!janQ.some(([a, b]) => t >= a && t < b)) { ju.g.rotation.x = 0; ju.g.rotation.z = 0; return; } vq.set(0, -.25, .06).applyEuler(filQueda.rotation).add(filQueda.position); ju.g.position.copy(vq); ju.g.rotation.copy(filQueda.rotation); });
  E.plano(0, [X.ceu, 40, 8], [X.ceu, 20, 0]);
  E.etq(.3, L(1), "24 de dezembro de 1971 · Peru", "azul"); E.etq(L(1), L(2), "3 mil metros de altura", "vermelho"); E.etq(L(2), fimL(2), "Sem paraquedas", "vermelho");
  ap(ju, L(3), fimL(3), S + .6, .8, .2, "parado", "susto"); E.plano(L(3), [S - 6, 8, 12], [S, 1, 0]); E.plano(L(3) + 2.2, [S + 1.1, 1.45, 3], [S + .6, 1.35, .8]); E.etq(L(3) + .2, fimL(3), "E sobreviveu", "verde");
  ap(ju, L(4), fimL(5), X.riacho - 6, 1.2, 1.5, "parado", "triste"); ju.vai(L(4) + .1, X.riacho + 2, 1.2, 9); cb(L(4), L(5), mov(X.riacho - 6, X.riacho + 2, L(4) + .1, 9, 1.2), ["lado", "medio", "aberto"]); E.etq(L(4) + .1, L(5), "O impressionante vem depois", "amarelo");
  lista(L(5), fimL(5), "11 DIAS", [["🧍‍♀️", "SOZINHA", P(5, "sozinha")], ["🩹", "MACHUCADA", P(5, "machucada")], ["👓", "SEM ÓCULOS", P(5, "oculos")], ["👟", "UM SAPATO SÓ", P(5, "sapato")]]);
  ap(ju, L(6), fimL(7), X.riacho + 2, 1.2, .2, "parado", "neutro"); cb(L(6), fimL(7), [X.riacho + 2, 0, 1.2], ["close", "aberto", "medio"]); E.etq(L(7) + .1, fimL(7), "3 perguntas", "roxo");
  E.tela(L(8), fimL(10), (c, t) => { E.txt("ATÉ O FINAL, VOCÊ VAI SABER:", W / 2, H * .16, 50, "#f2b632"); [["1", "QUE CONSELHO SALVOU A VIDA DELA?", L(8)], ["2", "QUE DIRETOR DE CINEMA IA NESSE VOO?", L(9)], ["3", "POR QUE ELA VOLTOU PRA SELVA?", L(10)]].forEach(([n, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.36 + i * .2)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -760, -60, 1520, 120, 24); c.fill(); c.fillStyle = "#ee3148"; c.beginPath(); c.arc(-680, 0, 40, 0, 7); c.fill(); E.txt(n, -680, 4, 52, "#fff"); E.txt(s, 40, 4, cabe2(s), "#fff"); c.restore(); }); });
  function cabe2(s) { return s.length > 30 ? 50 : 56; }
  ["conselho"].forEach(() => M.som(L(9), "etiqueta", .6)); M.som(L(10), "etiqueta", .6);
  ap(ju, L(11), fimL(12), X.panguana + 1, 1.2, .1, "parado", "feliz"); E.plano(L(11), [X.panguana + 1.4, 1.45, 3.8], [X.panguana + 1, 1.35, 1.2]); E.anel(L(11) + .1, fimL(11), ju); E.etq(L(11) + .1, fimL(11), "Juliane Koepcke", "laranja");
  E.plano(L(12), [X.panguana - 6, 4, 12], [X.panguana, 1, -1]);
  // ================== CAP. 1 — A MENINA DA FLORESTA (13–29) ==================
  E.capitulo(L(13) - .05, L(13) + 1.6, 1, "A menina da floresta");
  const PT = { lima: { x: .3, y: .62, nome: "LIMA" }, pang: { x: .52, y: .4, nome: "PANGUANA", cor: "#22b35e" }, puc: { x: .6, y: .32, nome: "PUCALLPA", cor: "#f2b632" } };
  const terraPeru = [[.18, .2], [.5, .1], [.72, .18], [.78, .45], [.62, .7], [.48, .9], [.3, .82], [.2, .6]];
  E.mapa(L(13) + 1.6, fimL(13), [{ ...PT.lima, terra: terraPeru, de: L(13) + 1.8 }], [], { titulo: "10 de outubro de 1954 · Lima, Peru" });
  ap(hans, L(14), fimL(17), X.lima - 1.2, .8, .3, "parado", "feliz"); ap(maria, L(14), fimL(17), X.lima + .2, .8, -.2, "parado", "feliz"); ap(ju, L(17), fimL(17), X.lima + 1.5, 1.4, -.3, "parado", "feliz");
  cb(L(14), fimL(14), [X.lima - .5, 0, .8], ["aberto", "medio"]); E.etq(L(14) + .1, fimL(14), "Pais alemães · cientistas", "azul");
  E.plano(L(15), [X.lima - .8, 1.5, 3.4], [X.lima - 1.2, 1.35, .8]); E.anel(L(15) + .1, fimL(15), hans); E.etq(L(15) + .1, fimL(15), "Hans-Wilhelm Koepcke · zoólogo", "laranja");
  E.plano(L(16), [X.lima + .6, 1.5, 3.4], [X.lima + .2, 1.35, .8]); maria.faz(L(16), "mostra", "feliz"); E.anel(L(16) + .1, fimL(16), maria); E.etq(L(16) + .1, fimL(16), "Maria Koepcke · especialista em aves", "roxo");
  cb(L(17), fimL(17), [X.lima, 0, 1], ["aberto", "lado"], { esc: 1.2 }); E.etq(L(17) + .1, fimL(17), "Uma infância nada comum", "amarelo");
  E.mapa(L(18), fimL(18), [{ ...PT.lima, terra: terraPeru }, { ...PT.pang, de: L(18) + 1.6 }], [[0, 1, L(18) + .3, L(18) + 1.8]], { titulo: "1968 · rumo à floresta" });
  ap(hans, L(19), fimL(21), X.panguana - .5, .8, .3, "mostra", "feliz"); ap(maria, L(19), fimL(21), X.panguana + .8, .9, -.2, "parado", "feliz"); ap(ju, L(19), fimL(21), X.panguana + 2, 1.2, -.3, "parado", "feliz");
  E.plano(L(19), [X.panguana - 7, 5, 11], [X.panguana - 1, 1.2, -2]); E.etq(L(19) + .1, fimL(19), "Estação de pesquisa na Amazônia", "verde");
  E.plano(L(20), [X.panguana + 3, 1.4, 5], [X.panguana + 3, 1.3, 1.6]); E.etq(L(20) + .1, fimL(20), "Panguana", "verde");
  E.plano(L(21), [X.panguana + .5, 2.2, 8], [X.panguana + 2, 1.3, 1]); E.etq(L(21) + .1, fimL(21), "Guarda esse nome: Panguana", "roxo");
  E.tela(L(22), fimL(23), (c, t) => { const a1 = [["🛍️", P(22, "shopping")], ["📺", P(22, "televisao")], ["🏘️", P(22, "vizinho")]], a2 = [["🐒", P(23, "macaco")], ["🐍", P(23, "cobra")], ["🦟", P(23, "mosquito")], ["🌧️", P(23, "chuva")]];
    E.txt("EM PANGUANA", W / 2, H * .14, 56, "#f2b632"); a1.forEach(([e, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W * (.3 + i * .2), H * .38); c.scale(q, q); E.emoji(e, 0, 0, 120); c.strokeStyle = "#ee3148"; c.lineWidth = 14; c.beginPath(); c.moveTo(-70, -70); c.lineTo(70, 70); c.stroke(); c.restore(); });
    a2.forEach(([e, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W * (.2 + i * .2), H * .72); c.scale(q, q); E.emoji(e, 0, 0, 130, Math.sin(t * 2 + i) * .12); c.restore(); }); });
  ap(ju, L(24), fimL(26), X.panguana + 1.5, 1.2, -.2, "parado", "feliz"); ap(hans, L(24), fimL(26), X.panguana, 1, .5, "mostra", "feliz");
  cb(L(24), fimL(25), [X.panguana + .7, 0, 1.1], ["medio", "close", "lado", "aberto"]); E.etq(L(24) + .1, fimL(24), "O que nenhuma escola ensina", "verde"); E.etq(L(25) + .1, fimL(25), "A floresta não perdoa distração", "amarelo");
  E.plano(L(26), [X.panguana - .2, 1.5, 3.6], [X.panguana + .1, 1.35, 1]); hans.faz(L(26), "aponta", "neutro"); E.etq(L(26) + .1, fimL(26), "Um conselho do pai", "laranja");
  E.tela(L(27), fimL(29), (c, t) => { E.txt("O CONSELHO DO PAI", W / 2, H * .16, 56, "#f2b632"); const q1 = back(seg(t, L(28), L(28) + .3)); if (q1 > 0) { c.save(); c.translate(W * .3, H * .52); c.scale(q1, q1); E.emoji("🧥", 0, -40, 200); E.txt("O MEU: LEVA CASACO", 0, 140, 46, "#fff"); c.restore(); } const q2 = back(seg(t, L(29), L(29) + .3)); if (q2 > 0) { c.save(); c.translate(W * .7, H * .52); c.scale(q2, q2); E.emoji("❓", 0, -40, 200); E.txt("O DELA: VALEU A VIDA", 0, 140, 46, "#f2b632"); c.restore(); } });
  // ================== CAP. 2 — A VÉSPERA DE NATAL (30–45) ==================
  E.capitulo(L(30) - .05, L(30) + 1.6, 2, "A véspera de Natal");
  ap(juF, L(30) + 1.6, fimL(34), X.lima + .5, .6, .1, "parado", "feliz"); E.plano(L(30) + 1.6, [X.lima - 5, 3, 9], [X.lima + .5, 1.3, -2]); E.etq(L(30) + 1.7, fimL(30), "Dezembro de 1971 · Lima", "azul");
  forms.forEach((b, i) => ap(b, L(31), fimL(31), X.lima - 2.2 + i * 1.2, 1.4 + (i % 2) * .4, (rnd(i) - .5) * .5, "comemora", "rindo")); juF.faz(L(31), "comemora", "rindo");
  cb(L(31), fimL(31), [X.lima, 0, 1], ["aberto", "medio"], { esc: 1.2 }); E.etq(L(31) + .1, fimL(31), "Formatura · 23 de dezembro", "verde");
  ap(maria, L(32), fimL(34), X.lima + 1.8, .7, -.5, "mostra", "neutro"); juF.faz(L(32), "parado", "neutro");
  E.plano(L(32), [X.lima + 2.1, 1.5, 3.4], [X.lima + 1.8, 1.35, .7]); E.etq(L(32) + .1, fimL(32), "A mãe queria ir antes", "roxo");
  E.plano(L(33), [X.lima + .8, 1.5, 3.3], [X.lima + .5, 1.35, .6]); juF.faz(L(33), "mostraD", "feliz"); E.etq(L(33) + .1, fimL(33), "Juliane queria a formatura", "laranja");
  cb(L(34), fimL(34), [X.lima + 1.1, 0, .7], ["medio", "aberto"]); E.etq(P(34, "Natal") - .2, fimL(34), "Natal com o pai, na floresta", "verde"); juF.faz(L(34), "comemora", "feliz"); maria.faz(L(34), "parado", "feliz");
  E.tela(L(35), fimL(35), (c, t) => { E.txt("VOOS LOTADOS", W / 2, H * .2, 70, "#fff"); for (let i = 0; i < 5; i++) { const q = back(seg(t, L(35) + .2 + i * .25, L(35) + .5 + i * .25)); if (q <= 0) continue; c.save(); c.translate(W * (.2 + i * .15), H * .52); c.scale(q, q); E.emoji("✈️", 0, 0, 100); c.restore(); } const q = back(seg(t, P(35, "lotados"), P(35, "lotados") + .3)); if (q > 0) { c.save(); c.translate(W / 2, H * .78); c.rotate(-.06); c.scale(q, q); c.strokeStyle = "#ee3148"; c.lineWidth = 10; M.rr(c, -260, -60, 520, 120, 16); c.stroke(); E.txt("ESGOTADO", 0, 4, 80, "#ee3148"); c.restore(); } });
  E.plano(L(36), [X.aero + 9, 2, 7], [X.aero + 3, 1.4, -1]); E.rotulo(L(36) + .4, fimL(36), avChao, "LANSA", { dy: 1.2, cor: "azul" }); E.etq(L(36) + .1, fimL(36), "O único voo com lugar", "amarelo");
  ap(hans, L(37), fimL(38), X.panguana, 1, .2, "aponta", "bravo"); tom(L(37), fimL(38), "rgba(120,90,40,.18)");
  E.plano(L(37), [X.panguana - 4, 2.5, 7], [X.panguana, 1, 1]); E.etq(L(37) + .1, fimL(37), "Um detalhe que dá arrepio", "vermelho");
  E.plano(L(38), [X.panguana + .4, 1.5, 3.2], [X.panguana, 1.35, 1]); E.etq(L(38) + .1, fimL(38), "“Evitem essa companhia”", "vermelho");
  E.plano(L(39), [X.aero + 5, .5, 6], [X.aero + 3, 2, -1]); E.etq(L(39) + .1, fimL(39), "Mas era o único voo", "amarelo");
  ap(juF, L(40), fimL(40), X.aero - 4, 2.5, 1.2, "parado", "feliz"); ap(maria, L(40), fimL(40), X.aero - 5, 2.8, 1.2, "parado", "feliz"); juF.vai(L(40) + .2, X.aero + 1, .9, 5); maria.vai(L(40) + .2, X.aero, 1.3, 5);
  cb(L(40), fimL(40), mov(X.aero - 4, X.aero + 1, L(40) + .2, 5, 1.4), ["aberto", "costas", "lado"], { esc: 1.2 }); E.etq(L(40) + .1, fimL(40), "24/12/1971 · voo 508", "azul");
  E.plano(L(41), [X.aero + 8, 1.2, 6], [X.aero + 3, 1.3, -1]); E.rotulo(P(41, "Lockheed") - .1, fimL(41), avChao, "Lockheed Electra", { dy: 1.2 });
  E.tela(L(42), fimL(42), (c, t) => { const f = seg(t, L(42), fimL(42) - .4); E.dial(W / 2, H * .46, 300, f, { cor: "#e9ecef" }); E.txt("92", W / 2, H * .44, 170, "#fff"); E.txt("86 passageiros + 6 tripulantes", W / 2, H * .86, 44, "#c9ced6", 800); });
  E.mapa(L(43), fimL(43), [{ ...PT.lima, terra: terraPeru }, { ...PT.pang }, { ...PT.puc, de: L(43) + 1.6 }], [[0, 2, L(43) + .3, L(43) + 1.8]], { titulo: "De Lima a Pucallpa" });
  pass.forEach((b, i) => { const r = i >> 1, s = i % 2; if (r === 1 && s === 1) return; ap(b, L(44), fimL(52), X.cabine - 4.5 + (r + (r >= 1 ? 1 : 0)) * 1.6 - .1, s ? .7 : -1.9, Math.PI / 2, "parado", "neutro"); sobe(b, L(44), fimL(52), -.32); });
  ap(juF, L(44), fimL(52), X.cabine - 2.9 - .1, -2.5, Math.PI / 2, "parado", "neutro"); ap(maria, L(44), fimL(52), X.cabine - 2.9 - .1, -1.85, Math.PI / 2, "parado", "neutro"); sobe(juF, L(44), fimL(52), -.32); sobe(maria, L(44), fimL(52), -.32);
  E.plano(L(44), [X.cabine + 1.5, 1.6, -.8], [X.cabine - 2.9, 1.2, -2.2]); E.rotulo(L(44) + .2, fimL(45), juF.cab, "Juliane · janela", { dy: .7, lado: -1 }); E.rotulo(L(45), fimL(45), maria.cab, "Maria", { dy: .7, cor: "roxo" });
  // ================== CAP. 3 — A TEMPESTADE (46–63) ==================
  E.capitulo(L(46), fimL(46), 3, "A tempestade");
  const avVoo = electra(1); passo(t => { const on = t >= L(47) && t < fimL(47) || t >= L(50) && t < fimL(50); avVoo.visible = on; if (on) { avVoo.position.set(X.ceu - 12 + (t - L(47)) * 1.2, 26, 0); avVoo.rotation.set(Math.sin(t * 3) * .08, 0, Math.sin(t * 2) * .04); } });
  E.plano(L(47), [X.ceu - 6, 27, 9], [X.ceu - 9, 26, 0]); E.etq(L(47) + .1, fimL(47), "Meia hora depois da decolagem", "azul"); M.som(L(47) + .3, "trovao", .8);
  pass.forEach(b => b.faz(L(48), "susto", "susto")); maria.faz(L(48), "susto", "susto");
  E.plano(L(48), [X.cabine + 2, 1.9, 0], [X.cabine - 3, 1.2, -1], { tremor: .12 }); E.plano(L(48) + 2.3, [X.cabine - 1.5, 2.2, .6], [X.cabine - 3.4, 1, -1.2], { tremor: .12 }); E.etq(L(48) + .1, fimL(48), "Turbulência", "vermelho");
  E.plano(L(49), [X.cabine - 2.2, 1.4, -1.2], [X.cabine - 3, 1.3, -2.4], { tremor: .08 }); juF.faz(L(49), "susto", "susto");
  M.clarao(P(49, "luz"), .5); M.clarao(L(50) + .1, .6); M.som(L(50), "trovao", 1);
  E.plano(L(50), [X.ceu + 3, 28, 9], [avVoo.position.x, 26, 0], { tremor: .2 }); E.etq(L(50) + .1, fimL(50), "Um raio atingiu o avião", "vermelho");
  E.plano(L(51), [X.cabine - 1.2, 1.5, -.6], [X.cabine - 2.9, 1.2, -2.1]); E.etq(L(51) + .1, fimL(51), "“Agora acabou”", "roxo"); maria.faz(L(51), "triste", "neutro");
  E.tela(L(52), fimL(52), (c, t, k) => { c.globalAlpha = k; E.txt("O AVIÃO SE DESFEZ NO AR", W / 2, H * .5, 80, "#fff"); c.globalAlpha = 1; });
  E.tela(L(53), fimL(53), (c, t, k) => { c.globalAlpha = k * .9; E.txt("…E O BARULHO PAROU", W / 2, H * .5, 70, "#c9ced6"); c.globalAlpha = 1; }, { som: null });
  E.etq(L(54) + .1, fimL(54), "Fora do avião", "vermelho"); E.etq(L(55) + .1, fimL(55), "Presa a uma fileira de 3 poltronas", "amarelo");
  E.etq(P(56, "couveflor") - .3, fimL(56), "“Parecia couve-flor”", "verde");
  E.tela(L(57), fimL(57), (c, t, k) => { c.fillStyle = `rgba(0,0,0,${k})`; c.fillRect(0, 0, W, H); }, { som: null, fundo: "rgba(0,0,0,0)" });
  E.tela(L(58), fimL(58), (c, t) => { const f = io(seg(t, L(58) + .2, fimL(58) - .2)); c.fillStyle = "#30323a"; M.rr(c, W * .45, H * .12, 60, H * .76, 30); c.fill(); c.fillStyle = "#ee3148"; M.rr(c, W * .45, H * .12, 60, H * .76 * f, 30); c.fill(); E.txt(Math.round(3000 * (1 - f)) + " m", W * .62, H * (.12 + .76 * f), 80, "#fff", 900, "left"); E.txt("A QUEDA", W * .3, H * .5, 70, "#f2b632"); });
  lista(L(59), fimL(63), "POR QUE ELA SOBREVIVEU?", [["🪑", "A FILEIRA FREOU COMO PARAQUEDAS", L(61)], ["🌬️", "VENTO DA TEMPESTADE SUBINDO", L(62)], ["🌳", "COPA DAS ÁRVORES COMO COLCHÃO", L(63)]], { y0: .4, dy: .18, tam: 46 });
  E.etq(L(59) + .1, fimL(60), "Ninguém sabe ao certo", "amarelo", { y: H * .88 });
  // ================== CAP. 4 — SOZINHA (64–79) ==================
  E.capitulo(L(64), L(64) + 1.6, 4, "Sozinha");
  ap(ju, L(64) + 1.6, fimL(79), S, .6, .3, "triste", "triste");
  E.plano(L(64) + 1.6, [S - 1.5, .7, 3.4], [S - .3, .7, .2]); E.etq(L(65) + .1, fimL(65), "25 de dezembro · manhã de Natal", "azul"); E.plano(L(65), [S + 1.2, 1.4, 3.2], [S, 1.3, .6]);
  cb(L(66), fimL(67), [S - .2, 0, .4], ["alto", "aberto", "lado"], { esc: 1.2 }); E.rotulo(L(66) + .3, fimL(66), filSelva, "A poltrona", { dy: 1, cor: "azul" }); E.etq(L(67) + .1, fimL(67), "O tamanho do problema", "vermelho");
  lista(L(68), fimL(71), "COMO ELA ESTAVA", [["🦴", "CLAVÍCULA QUEBRADA", L(68)], ["🩹", "CORTE NO BRAÇO · JOELHO", L(69)], ["👁️", "UM OLHO MUITO INCHADO", P(69, "olho")], ["👓", "SEM ÓCULOS (MÍOPE)", L(70)], ["👟", "UM SAPATO SÓ", L(71)]], { y0: .3, dy: .14, tam: 48 });
  cb(L(72), fimL(72), [S, 0, .6], ["aberto", "medio"], { esc: 1.3 }); E.etq(L(72) + .1, fimL(72), "Vestido curto · sem casaco", "amarelo");
  ju.faz(L(73), "acena", "triste"); ju.vai(L(73) + .2, S + 1.6, 1.4, 3); cb(L(73), fimL(74), mov(S, S + 1.6, L(73) + .2, 3, 1), ["medio", "lado", "close", "aberto"]); E.etq(L(73) + .1, fimL(74), "Procurando a mãe", "roxo");
  ju.faz(L(75), "pensa", "neutro"); E.plano(L(75), [S - 2.4, 1, 3.4], [S - 1.2, .4, 1.2]); E.rotulo(L(75) + .3, fimL(76), balas, "Saquinho de balas", { dy: .2, cor: "vermelho" }); E.etq(L(76) + .1, fimL(76), "Toda a comida que ela tinha", "vermelho", { y: H * .88 });
  ju.faz(L(77), "triste", "triste"); E.plano(L(77), [S + 1.9, 1.45, 3.3], [S + 1.6, 1.35, 1.4]); E.foco(L(77) + .3, fimL(78), 3); E.etq(L(77) + .1, fimL(78), "Imagina você no lugar dela", "azul");
  ju.faz(L(79), "pensa", "neutro"); E.plano(L(79), [S + 2, 1.5, 4.5], [S + 1.6, 1.3, 1.4]); E.etq(P(79, "lembrou") - .2, fimL(79), "Ela lembrou", "verde");
  // ================== CAP. 5 — SEGUE A ÁGUA (80–99) ==================
  E.capitulo(L(80), fimL(80), 5, "Segue a água");
  ap(hans, L(81), fimL(84), X.panguana + 3, 3, .1, "mostra", "feliz"); ap(ju, L(81), fimL(84), X.panguana + 4.4, 3.3, -.8, "parado", "feliz"); tom(L(81), fimL(84), "rgba(140,100,40,.2)");
  E.plano(L(81), [X.panguana + 3.5, 1.5, 6.4], [X.panguana + 3.4, 1.3, 3.1]); E.etq(L(81) + .1, fimL(81), "Lembra dele?", "roxo");
  hans.faz(L(82), "aponta", "neutro"); E.plano(L(82), [X.panguana + 1, 1.8, 7], [X.panguana + 3, 1, 5]); E.etq(L(82) + .1, fimL(83), "Se perder, procura água", "verde");
  E.papel(L(84), fimL(84), (c, w, h, t) => { const it = [["💧", "RIACHO", L(84)], ["🌊", "RIO", P(84, "rio")], ["🏠", "GENTE", P(84, "pessoas")]]; E.txt("O CONSELHO DO PAI", w / 2, 70, 44, "#14161c"); it.forEach(([e, s, a], i) => { const k = back(seg(t, a, a + .3)); if (k <= 0) return; c.save(); c.translate(150 + i * 270, 270); c.scale(k, k); E.emoji(e, 0, 0, 110); E.txt(s, 0, 110, 34, "#14161c", 900); if (i < 2) { c.fillStyle = "#d62839"; c.fillRect(105, -6, 40, 12); c.beginPath(); c.moveTo(145, -20); c.lineTo(168, 0); c.lineTo(145, 20); c.fill(); } c.restore(); }); }, { w: 860, h: 470 });
  cb(L(85), fimL(86), [S, 0, 0], ["alto", "aberto", "lado"], { esc: 1.5 }); E.etq(L(85) + .1, fimL(85), "Tudo parece igual", "amarelo"); E.etq(L(86) + .1, fimL(86), "A água sempre vai pra algum lugar", "azul");
  ap(ju, L(87), fimL(99), X.riacho - 8, 1.2, 1.5, "parado", "neutro"); ju.vai(L(87) + .2, X.riacho - 1, 1.2, 12); ju.vai(L(93), X.riacho + 3, 1.2, 6);
  cb(L(87), fimL(89), mov(X.riacho - 8, X.riacho - 1, L(87) + .2, 12, 1.2), ["aberto", "lado", "close", "medio", "baixo"]); E.etq(L(87) + .1, fimL(87), "O primeiro riacho", "azul"); E.etq(L(88) + .1, fimL(88), "Andando · atravessando · nadando", "verde"); E.etq(L(89) + .1, fimL(89), "Na margem: mato e espinho", "amarelo");
  E.plano(L(90), [X.riacho + 3.2, 1.2, 3.4], [X.riacho + 2, .1, 1.3]); E.rotulo(P(90, "arraias") - .2, fimL(91), arraia, "Arraia", { dy: .1, cor: "vermelho" }); E.etq(L(91) + .1, fimL(91), "Ferroada da cauda", "vermelho", { y: H * .88 });
  cb(L(92), fimL(93), t => t < L(93) ? [X.riacho - 1, 0, 1.2] : mov(X.riacho - 1, X.riacho + 3, L(93), 6, 1.2)(t), ["baixo", "medio"]); E.etq(L(92) + .1, fimL(92), "Cada passo com cuidado", "laranja"); E.etq(L(93) + .1, fimL(93), "De dia: calor e mosquito", "amarelo"); tom(L(93), fimL(93), "rgba(255,170,60,.14)");
  ju.faz(L(94), "triste", "triste"); cb(L(94), fimL(95), [X.riacho + 3, 0, 1.2], ["aberto", "close"]); E.etq(L(94) + .1, fimL(94), "De noite: frio e chuva", "azul"); E.etq(L(95) + .1, fimL(95), "Dormindo encostada nas árvores", "roxo");
  E.tela(L(96), fimL(96), (c, t, k) => { E.emoji("🍬", W / 2, H * .45, 220, Math.sin(t * 2) * .1); c.strokeStyle = "#ee3148"; c.lineWidth = 18; c.beginPath(); c.moveTo(W / 2 - 150, H * .3); c.lineTo(W / 2 + 150, H * .6); c.stroke(); E.txt("AS BALAS ACABARAM", W / 2, H * .8, 64, "#fff"); });
  ju.faz(L(97), "parado", "triste"); cb(L(97), fimL(99), [X.riacho + 3, 0, 1.2], ["alto", "lado", "medio"], { esc: 1.2 }); E.etq(L(98) + .1, fimL(98), "Época de chuva: nenhuma fruta", "amarelo"); E.etq(L(99) + .1, fimL(99), "Só a água do riacho", "azul");
  // ================== CAP. 6 — OS URUBUS (100–111) ==================
  E.capitulo(L(100), fimL(100), 6, "Os urubus");
  const urubus = [0, 1, 2, 3].map(urubu); passo(t => { const on = t >= L(101) && t < fimL(102); urubus.forEach((g, i) => { g.visible = on; if (!on) return; const a = t * .8 + i * 1.57; g.position.set(X.riacho + Math.cos(a) * 3.5, 6 + Math.sin(t + i) * .4, -3 + Math.sin(a) * 2.5); g.rotation.y = -a; g.as.forEach((w, s) => w.rotation.x = (s ? 1 : -1) * Math.sin(t * 6 + i) * .25); }); });
  ap(ju, L(101), fimL(102), X.riacho, 1.2, -.3, "susto", "susto"); E.plano(L(101), [X.riacho + .5, .9, 4.5], [X.riacho, 5, -3]); E.etq(L(101) + .1, fimL(101), "Dia 4", "azul"); E.plano(L(102), [X.riacho + .5, 1.5, 3.3], [X.riacho, 1.35, 1.2]); E.etq(L(102) + .1, fimL(102), "Ela entendeu", "vermelho");
  E.tela(L(103), fimL(107), (c, t, k) => { c.globalAlpha = k; E.txt("ELA ENCONTROU OUTRA FILEIRA DE POLTRONAS", W / 2, H * .3, 54, "#fff"); if (t > L(104)) E.txt("TRÊS PASSAGEIROS NÃO TINHAM SOBREVIVIDO", W / 2, H * .42, 50, "#c9ced6", 800); if (t > L(105)) E.txt("E SE FOSSE A MÃE?", W / 2, H * .58, 64, "#f2b632"); if (t > P(107, "nao")) { const q = back(seg(t, P(107, "nao"), P(107, "nao") + .3)); c.save(); c.translate(W / 2, H * .76); c.scale(q, q); E.txt("NÃO ERA", 0, 0, 90, "#22b35e"); c.restore(); } c.globalAlpha = 1; E.emoji("🕯️", W * .1, H * .85, 70); });
  ap(ju, L(108), fimL(111), X.riacho + 1, 1.2, .2, "triste", "triste"); E.plano(L(108), [X.riacho + 1.4, 1.45, 3.4], [X.riacho + 1, 1.35, 1.2]); E.foco(L(108) + .3, fimL(108), 3); E.etq(L(108) + .1, fimL(108), "Alívio e tristeza", "roxo");
  const avBusca = aviaoPeq("#e9ecef"); passo(t => { const on = t >= L(109) && t < fimL(110); avBusca.visible = on; if (on) avBusca.position.set(X.riacho - 20 + (t - L(109)) * 5, 13, -6); });
  ju.faz(L(109), "acena", "susto"); E.plano(L(109), [X.riacho + 2, .6, 5], [X.riacho, 8, -4]); E.etq(L(109) + .1, fimL(109), "Aviões de busca lá em cima", "azul");
  E.plano(L(110), [X.riacho + 1, 14, 3], [X.riacho + 1, 0, 1.2]); E.etq(L(110) + .1, fimL(111), "Invisível debaixo das árvores", "vermelho");
  // ================== CAP. 7 — A FERIDA (112–128) ==================
  E.capitulo(L(112), fimL(112), 7, "A ferida");
  E.tela(L(113), fimL(115), (c, t, k) => { c.globalAlpha = k; E.emoji("🩹", W / 2, H * .34, 180); E.txt("O CORTE INFECCIONOU", W / 2, H * .6, 70, "#fff"); if (t > L(114)) E.txt("MOSCAS · OVOS · LARVAS", W / 2, H * .74, 60, "#ee3148"); c.globalAlpha = 1; });
  ap(ju, L(116), fimL(118), X.rio - 6, 2.6, 1.4, "triste", "triste"); ju.vai(L(116) + .2, X.rio + 2, 2.4, 14); sobe(ju, L(117), fimL(118), -.45);
  cb(L(116), fimL(118), mov(X.rio - 6, X.rio + 2, L(116) + .2, 14, 2.4), ["close", "aberto", "lado", "alto", "medio"]); E.etq(L(116) + .1, fimL(116), "Fraca · fome · febre", "vermelho"); E.etq(L(117) + .1, fimL(117), "O riacho virou rio", "azul"); E.etq(L(118) + .1, fimL(118), "Alguém no fim do rio?", "amarelo");
  E.tela(L(119), P(119, "viu"), (c, t) => { const f = seg(t, L(119), P(119, "viu") - .2); E.dial(W / 2, H / 2, 300, f * 9 / 11, { cor: "#f2b632" }); E.txt("DIA " + Math.max(1, Math.round(f * 9)), W / 2, H / 2 + 6, 140, "#fff"); }, { som: "rebobina" });
  E.plano(P(119, "viu"), [X.cabana - 6, 1.5, 7], [X.cabana, 1, 0]);
  E.plano(L(120), [X.cabana + 6, 1.4, 6], [X.cabana + 3, .4, 2.6]); E.rotulo(L(120) + .2, fimL(120), barco, "Um barco", { dy: .5 });
  E.plano(L(121), [X.cabana - 3, 2.2, 5], [X.cabana - 1, 1.2, -2.4]); E.rotulo(L(121) + .3, fimL(121), galao, "Cabana de palha", { dy: 1.2, cor: "verde" });
  ap(ju, L(122), fimL(128), X.cabana - 5, 2.5, 1.2, "triste", "triste"); ju.vai(L(122) + .1, X.cabana - 1.3, -1.4, 3.5); cb(L(122), fimL(122), t => [lerp(X.cabana - 5, X.cabana - 1.3, io(seg(t, L(122) + .1, L(122) + 3.6))), 0, lerp(2.5, -1.4, io(seg(t, L(122) + .1, L(122) + 3.6)))], ["lado", "aberto"]);
  ju.faz(L(123), "pensa", "neutro"); ju.gira(L(122) + 3.4, .25); E.plano(L(123), [X.cabana - .8, 1.5, 1.6], [X.cabana - 1.3, 1.35, -1.4]); E.etq(L(123) + .1, fimL(123), "Uma decisão difícil", "roxo");
  E.plano(L(124), [X.cabana - 3, 1.6, 4], [X.cabana + 2, .5, 2.4]); E.etq(L(124) + .1, fimL(124), "Levar o barco?", "amarelo"); E.etq(L(125) + .1, fimL(125), "Não era dela", "vermelho"); E.plano(L(125), [X.cabana - .8, 1.5, 1.6], [X.cabana - 1.3, 1.35, -1.4]);
  ju.faz(L(126), "triste", "neutro"); cb(L(126), fimL(128), [X.cabana - 1.3, 0, -1.4], ["aberto", "medio", "lado"]); E.etq(L(126) + .1, fimL(126), "Ela ficou", "verde"); E.etq(L(127) + .1, fimL(128), "Esperando", "azul");
  // ================== CAP. 8 — AS VOZES (129–144) ==================
  ju.faz(L(129), "susto", "susto"); E.plano(L(129), [X.cabana - .8, 1.5, 1.5], [X.cabana - 1.3, 1.35, -1.4]); E.etq(L(129) + .1, fimL(129), "Vozes!", "vermelho"); M.som(L(129) + .2, "susto", .5);
  E.capitulo(L(130), L(130) + 1.6, 8, "As vozes");
  ap(ju, L(130) + 1.6, fimL(137), X.cabana - 1.3, -1.4, .5, "parado", "neutro"); mad.forEach((b, i) => ap(b, L(130) + 1.6, i < 2 ? fimL(139) : fimL(137), X.cabana + .6 + i * 1, .2 + (i % 2) * .6, -1.6 + i * .25, "parado", "neutro"));
  E.plano(L(130) + 1.6, [X.cabana + 1.5, 2, 5.5], [X.cabana, 1, -.6]); E.etq(L(130) + 1.7, fimL(130), "Três madeireiros", "laranja");
  mad.forEach(b => b.faz(L(131), "susto", "susto")); E.plano(L(131), [X.cabana + 1.6, 1.5, 3], [X.cabana + 1.5, 1.35, .4]); E.etq(L(131) + .1, fimL(131), "Que susto!", "amarelo");
  E.plano(L(132), [X.cabana - .2, 1.5, 2.2], [X.cabana - 1.3, 1.35, -1.4]); E.etq(L(132) + .1, fimL(132), "Um espírito da água?", "roxo");
  ju.faz(L(133), "mostra", "triste"); mad.forEach(b => b.faz(L(133), "parado", "neutro")); cb(L(133), fimL(134), [X.cabana, 0, -.5], ["medio", "close", "lado"]); E.etq(L(134) + .1, fimL(134), "O Peru inteiro procurava o avião", "azul");
  E.tela(L(135), fimL(137), (c, t, k) => { E.txt("OS PRIMEIROS SOCORROS", W / 2, H * .16, 56, "#f2b632"); const q = back(seg(t, L(136), L(136) + .3)); if (q > 0) { c.save(); c.translate(W / 2, H * .5); c.scale(q, q); E.emoji("⛽", 0, -20, 220); E.txt("GASOLINA NA FERIDA", 0, 170, 60, "#fff"); c.restore(); } if (t > L(137)) E.txt("…e as larvas foram saindo", W / 2, H * .86, 42, "#c9ced6", 800); });
  ap(ju, L(138), fimL(139), 0, 0, 1.57, "parado", "neutro"); passo(t => { if (t >= L(138) && t < fimL(139)) { ju.g.position.set(barco.position.x, .3, barco.position.z); } }); mad.slice(0, 2).forEach((b, i) => { passo(t => { if (t >= L(138) && t < fimL(139)) b.g.position.set(barco.position.x - .9 + i * 1.8, .3, barco.position.z); }); b.gira(L(138), 1.57); });
  cb(L(138), fimL(139), t => [X.cabana + 3 + Math.max(0, t - L(138) - .3) * 1.6, 0, 2.6], ["aberto", "lado", "alto", "medio"], { esc: 1.3 }); E.etq(L(138) + .1, fimL(138), "Rio abaixo, de canoa", "azul"); E.etq(L(139) + .1, fimL(139), "11 horas de viagem", "amarelo");
  const avResg = aviaoPeq("#f2b632"); passo(t => { const on = t >= L(140) && t < fimL(140); avResg.visible = on; if (on) avResg.position.set(X.rio - 14 + (t - L(140)) * 6, 9, -3); }); E.plano(L(140), [X.rio - 4, 5, 9], [X.rio - 6, 8.5, -3]); E.etq(L(140) + .1, fimL(140), "De avião até o hospital", "azul");
  E.tela(L(141), fimL(141), (c, t) => { E.dial(W / 2, H * .47, 300, seg(t, L(141), fimL(141) - .3), { cor: "#22b35e" }); E.txt("11", W / 2, H * .45, 200, "#fff"); E.txt("DIAS SOZINHA NA SELVA", W / 2, H * .86, 54, "#fff"); }, { som: "brilho" });
  ap(ju, L(142), fimL(144), X.hospital - .5, -1.2, .5, "parado", "feliz"); ap(hans, L(142), fimL(144), X.hospital + .7, -1.1, -.6, "parado", "feliz"); ap(med, L(142), fimL(142), X.hospital + 2.3, -1.8, -.8, "parado", "feliz");
  cb(L(142), fimL(142), [X.hospital + .1, 0, -1.1], ["medio", "close", "aberto"]); E.etq(L(142) + .1, fimL(142), "O reencontro com o pai", "verde");
  ju.faz(L(143), "triste", "triste"); hans.faz(L(143), "triste", "triste"); cb(L(143), fimL(144), [X.hospital + .1, 0, -1.1], ["close", "lado"]); E.etq(L(144) + .1, fimL(144), "E a mãe?", "vermelho");
  // ================== CAP. 9 — A BUSCA (145–155) ==================
  E.capitulo(L(145), fimL(145), 9, "A busca");
  ap(ju, L(146), fimL(148), X.riacho - 1, 1.6, .5, "aponta", "neutro"); resg.forEach((b, i) => ap(b, L(146), fimL(148), X.riacho + .5 + i * 1.1, 1.9 + i * .3, -.9, "parado", "neutro"));
  cb(L(146), fimL(148), [X.riacho, 0, 1.7], ["aberto", "medio", "close", "lado"]); E.etq(L(146) + .1, fimL(146), "Ainda machucada, ajudou na busca", "laranja"); E.etq(L(147) + .1, fimL(147), "Ela sabia o caminho: a água", "azul"); E.etq(L(148) + .1, fimL(148), "Os destroços foram achados", "amarelo");
  E.tela(L(149), fimL(149), (c, t, k) => { c.globalAlpha = k; E.emoji("🕯️", W / 2, H * .3, 120); E.txt("MARIA KOEPCKE", W / 2, H * .54, 90, "#fff"); E.txt("encontrada em 12 de janeiro de 1972", W / 2, H * .68, 44, "#c9ced6", 800); c.globalAlpha = 1; });
  E.tela(L(150), fimL(150), (c, t, k) => { c.globalAlpha = k; E.txt("92 A BORDO", W / 2, H * .4, 90, "#fff"); E.txt("1 SOBREVIVENTE", W / 2, H * .58, 90, "#22b35e"); c.globalAlpha = 1; });
  E.tela(L(151), fimL(153), (c, t, k) => { c.globalAlpha = k; E.txt("A PARTE QUE DÓI", W / 2, H * .3, 56, "#f2b632"); if (t > L(152)) E.txt("ATÉ 14 PESSOAS SOBREVIVERAM À QUEDA", W / 2, H * .48, 60, "#fff"); if (t > P(153, "morreram")) E.txt("e morreram esperando resgate", W / 2, H * .62, 48, "#c9ced6", 800); c.globalAlpha = 1; });
  ap(ju, L(154), fimL(155), X.riacho - 6, 1.2, 1.5, "parado", "neutro"); ju.vai(L(154) + .2, X.riacho + 1, 1.2, 7); cb(L(154), fimL(155), mov(X.riacho - 6, X.riacho + 1, L(154) + .2, 7, 1.2), ["lado", "medio", "baixo"]); E.etq(L(154) + .1, fimL(154), "Não foi só sorte", "amarelo"); E.etq(L(155) + .1, fimL(155), "Ela levantou e andou", "verde");
  // ================== CAP. 10 — O DIRETOR (156–168) ==================
  E.capitulo(L(156), fimL(156), 10, "O diretor");
  ap(herzog, L(157), fimL(161), X.aero - 6, 1.8, .2, "pensa", "neutro"); E.plano(L(157), [X.aero - 5, 1.6, 5.5], [X.aero - 6, 1.3, 1.8]); E.etq(L(157) + .1, fimL(157), "Lembra da pergunta 2?", "roxo");
  E.plano(L(158), [X.aero - 5.6, 1.45, 4.2], [X.aero - 6, 1.35, 1.8]); E.anel(P(158, "Herzog") - .2, fimL(158), herzog); E.etq(P(158, "Werner") - .2, fimL(158), "Werner Herzog · diretor alemão", "laranja");
  E.papel(L(159), fimL(160), (c, w, h, t) => { E.txt("CARTÃO DE EMBARQUE", w / 2, 70, 44, "#14161c"); c.fillStyle = "#c9ced6"; for (let i = 0; i < 3; i++) c.fillRect(60, 140 + i * 40, w - 120, 14); E.txt("LIMA – PUCALLPA · 24/12/1971", w / 2, 300, 34, "#14161c", 800); if (t > L(160)) { const a = back(seg(t, L(160), L(160) + .3)); c.save(); c.translate(w / 2, 400); c.rotate(-.08); c.scale(a, a); c.strokeStyle = "#d62839"; c.lineWidth = 9; M.rr(c, -260, -50, 520, 100, 14); c.stroke(); E.txt("MUDOU DE PLANOS", 0, 4, 52, "#d62839"); c.restore(); } }, { w: 820, h: 500 }); M.som(L(160) + .05, "tum", .8);
  ap(juF, L(161), fimL(161), X.aero - 3.5, 2.2, -1.4, "parado", "feliz"); herzog.vai(L(161), X.aero - 4.5, 2, 1.5); herzog.gira(L(161), 1.4); E.plano(L(161), [X.aero - 4, 1.6, 6], [X.aero - 4, 1.2, 2]); E.etq(L(161) + .1, fimL(161), "Se esbarraram no aeroporto?", "amarelo");
  const cam = camera35(S + 2.6, 2.4, -2.4); passo(t => cam.visible = t >= L(162) && t < fimL(165));
  ap(juA, L(162), fimL(165), S - .6, .4, .4, "parado", "neutro"); ap(herzog, L(162), fimL(165), S + 1.8, 2.8, -2.2, "parado", "neutro");
  cb(L(162), fimL(165), [S + .4, 0, 1.2], ["aberto", "medio", "close", "lado", "alto"]); E.etq(L(162) + .1, fimL(162), "1998 · Asas da Esperança", "azul"); E.etq(L(163) + .1, fimL(163), "De volta ao lugar da queda", "verde"); E.etq(L(164) + .1, fimL(164), "Mais de 25 anos depois", "amarelo"); juA.faz(L(165), "mostra", "neutro");
  E.tela(L(166), fimL(166), (c, t) => { E.emoji("🎞️", W / 2, H * .42, 220, Math.sin(t * 2) * .08); E.txt("1974 · UM FILME ITALIANO", W / 2, H * .78, 64, "#fff"); });
  juA.faz(L(167), "pensa", "neutro"); ap(juA, L(167), fimL(168), X.aero - 3, 2, .3, "cruza", "neutro"); E.plano(L(167), [X.aero - 2.6, 1.45, 4.6], [X.aero - 3, 1.35, 2]); E.etq(L(167) + .1, fimL(167), "Anos de pesadelos", "roxo"); E.plano(L(168), [X.aero - 7, 2.5, 8], [X.aero - 3, 1.2, 2]); E.etq(L(168) + .1, fimL(168), "Compreensível", "verde");
  // ================== CAP. 11 — A VOLTA (169–189) ==================
  E.capitulo(L(169), fimL(169), 11, "A volta pra selva");
  ap(juA, L(170), fimL(170), S, .4, .2, "pensa", "neutro"); cb(L(170), fimL(170), [S, 0, .4], ["aberto", "close"]); E.etq(L(170) + .1, fimL(170), "Distância da floresta?", "amarelo");
  E.mapa(L(171), fimL(171), [{ x: .25, y: .7, nome: "PERU" }, { x: .7, y: .3, nome: "ALEMANHA", cor: "#2f7df6", de: L(171) + 1.4 }], [[0, 1, L(171) + .2, L(171) + 1.6]]);
  ap(juA, L(172), fimL(174), X.kiel, .4, .1, "segura", "feliz"); cb(L(172), fimL(172), [X.kiel, 0, .4], ["aberto", "medio"], { esc: 1.3 }); E.etq(L(172) + .1, fimL(172), "Biologia em Kiel · 1980", "azul");
  E.plano(L(173), [X.kiel + 1, .8, 5], [X.kiel, 2.5, -1]); E.etq(L(173) + .1, fimL(173), "Doutorado: morcegos", "roxo"); cb(L(174), fimL(174), [X.kiel, 0, .4], ["close", "lado"]); E.etq(L(174) + .1, fimL(174), "Estudar a selva que quase a matou", "verde");
  ap(juA, L(175), fimL(176), X.kiel - .5, .5, .4, "parado", "feliz"); ap(erich, L(175), fimL(176), X.kiel + .8, .5, -.4, "parado", "feliz"); E.plano(L(175), [X.kiel + .2, 1.6, 4], [X.kiel + .1, 1.3, .5]); E.rotulo(P(175, "Erich") - .3, fimL(175), erich.cab, "Erich Diller · vespas", { dy: .7, cor: "azul" }); E.etq(L(175) + .1, fimL(175), "1989 · casamento", "roxo"); E.etq(L(176) + .1, fimL(176), "Juliane Diller", "laranja");
  ap(juA, L(177), fimL(178), X.museu + 2, .8, -.3, "mostra", "feliz"); cb(L(177), fimL(178), [X.museu, 0, .2], ["aberto", "close", "medio", "lado"]); E.etq(L(177) + .1, fimL(177), "Coleção Zoológica · Munique", "verde"); E.etq(L(178) + .1, fimL(178), "Nenhum bicho mordendo", "amarelo");
  E.papel(L(179), fimL(180), (c, w, h, t) => { c.fillStyle = "#1f4e9c"; c.fillRect(0, 0, w, h); E.emoji("🌳", w / 2, h * .62, 170); E.txt("2011", w / 2, 70, 44, "#f2b632"); const a = seg(t, L(180), L(180) + .4); c.globalAlpha = a; E.txt("QUANDO EU", w / 2, 160, 56, "#fff"); E.txt("CAÍ DO CÉU", w / 2, 225, 56, "#fff"); c.globalAlpha = 1; E.txt("JULIANE KOEPCKE", w / 2, h - 50, 30, "#fff", 800); }, { w: 480, h: 640, rot: .03 });
  E.plano(L(181), [X.panguana + 3.2, 1.4, 4.6], [X.panguana + 3, 1.3, 1.6]); E.etq(L(181) + .1, fimL(182), "Lembra de Panguana?", "roxo");
  E.tela(L(183), fimL(183), (c, t, k) => { c.globalAlpha = k; E.txt("2000", W / 2, H * .4, 120, "#f2b632"); E.txt("HANS-WILHELM KOEPCKE MORRE", W / 2, H * .58, 60, "#fff"); c.globalAlpha = 1; E.emoji("🕯️", W / 2, H * .76, 80); });
  ap(juA, L(184), fimL(189), X.panguana + 1, 1.2, .2, "parado", "feliz"); cb(L(184), fimL(185), [X.panguana + 1, 0, 1.2], ["aberto", "medio", "close", "alto"]); E.etq(L(184) + .1, fimL(184), "Ela assumiu Panguana", "verde"); E.etq(L(185) + .1, fimL(185), "A mesma floresta", "amarelo");
  E.tela(L(186), fimL(187), (c, t) => { E.txt("A ÁREA PROTEGIDA", W / 2, H * .15, 56, "#f2b632"); const f = eo(seg(t, L(187), fimL(187) - .4)), r = 60 + f * 330; c.fillStyle = "#22b35e"; c.globalAlpha = .85; c.beginPath(); c.arc(W / 2, H * .55, r, 0, 7); c.fill(); c.globalAlpha = 1; E.txt(f < .05 ? "180 HECTARES" : "MUITO MAIOR", W / 2, H * .55, 60, "#fff"); for (let i = 0; i < 9; i++) if (f * 9 > i) E.emoji("🌳", W / 2 + Math.cos(i * .7) * r * .7, H * .55 + Math.sin(i * .7) * r * .7, 50); });
  E.plano(L(188), [X.panguana + 1.4, 1.45, 3.6], [X.panguana + 1, 1.35, 1.2]); juA.faz(L(188), "comemora", "feliz"); E.anel(L(188) + .1, fimL(188), juA); E.etq(L(188) + .1, fimL(188), "Condecorada pelo Peru", "amarelo");
  juA.faz(L(189), "parado", "feliz"); E.plano(L(189), [X.panguana - 6, 5, 11], [X.panguana + 1, 1, 0]); E.etq(L(189) + .1, fimL(189), "Até hoje", "verde");
  // ================== BRASIL (190–194) ==================
  E.etq(L(190) + .1, fimL(191), "E o Brasil?", "verde"); E.plano(L(190), [X.riacho + 3, .6, 4], [X.riacho, .2, 1.2]);
  E.mapa(L(192), fimL(194), [{ x: .22, y: .55, nome: "PANGUANA", cor: "#22b35e", terra: [[.12, .2], [.45, .12], [.88, .22], [.92, .5], [.7, .9], [.4, .88], [.18, .7]] }, { x: .55, y: .38, nome: "RIO AMAZONAS", cor: "#2f7df6", de: L(192) + 1.5 }, { x: .82, y: .3, nome: "OCEANO ATLÂNTICO", cor: "#f2b632", de: P(193, "atlantico") }], [[0, 1, L(192) + .3, L(192) + 1.8], [1, 2, L(193) + .2, P(193, "atlantico")]], { titulo: "A mesma água passa pelo Brasil" });
  // ================== AS RESPOSTAS (195–206) ==================
  E.tela(L(195), fimL(198), (c, t) => { E.txt("AS RESPOSTAS", W / 2, H * .14, 56, "#f2b632"); [["1", "SEGUE A ÁGUA", L(196)], ["2", "WERNER HERZOG", L(197)], ["3", "…", L(198)]].forEach(([n, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.36 + i * .2)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -600, -60, 1200, 120, 24); c.fill(); c.fillStyle = "#22b35e"; c.beginPath(); c.arc(-520, 0, 40, 0, 7); c.fill(); E.txt(n, -520, 4, 52, "#fff"); E.txt(s, 40, 4, 60, "#fff"); c.restore(); }); });
  ap(juA, L(199), fimL(206), X.riacho, 1.2, .2, "parado", "neutro"); tom(L(199), fimL(206), "rgba(255,140,60,.14)");
  cb(L(199), fimL(201), [X.riacho, 0, 1.2], ["aberto", "close", "lado", "alto"]); E.etq(L(199) + .1, fimL(199), "A floresta nunca foi a vilã", "verde"); E.etq(L(201) + .1, fimL(201), "A floresta deixou ela viver", "verde");
  E.plano(L(202), [X.riacho - 6, 4, 10], [X.riacho, 1, 0]); E.etq(L(202) + .1, fimL(203), "Por que só ela?", "roxo");
  juA.faz(L(204), "mostra", "feliz"); E.plano(L(204), [X.riacho + .4, 1.45, 3.3], [X.riacho, 1.35, 1.2]); E.etq(L(204) + .1, fimL(204), "Protegendo o lugar que a salvou", "verde");
  cb(L(205), fimL(206), [X.riacho, 0, 1.2], ["baixo", "aberto"]); E.etq(L(205) + .1, fimL(205), "O conselho que parece bobo", "amarelo"); E.etq(L(206) + .1, fimL(206), "O riacho que leva pra casa", "azul");
  ap(juA, L(207), M.dur, X.panguana + 1, 1.2, .1, "acena", "feliz"); E.plano(L(207), [X.panguana + 1.4, 1.45, 3.8], [X.panguana + 1, 1.35, 1.2]); E.etq(L(207) + .2, M.dur, "Deixa o like e se inscreve", "vermelho"); E.etq(P(207, "comentarios") , M.dur, "Que conselho de família você nunca esqueceu?", "azul", { y: H * .88, tam: 34 });
  // ================== CAPA (depois do fim: segundo = duração + 1) ==================
  const TC = M.dur + .5; ap(ju, TC, TC + 9, 0, 0, 0, "susto", "susto");
  passo(t => { if (t < TC) return; filQueda.position.set(X.ceu, 18, 0); filQueda.rotation.set(.15, -.35, .25); vq.set(0, -.25, .06).applyEuler(filQueda.rotation).add(filQueda.position); ju.g.position.copy(vq); ju.g.rotation.copy(filQueda.rotation); M.cam.position.set(X.ceu + 1.2, 19.2, 5.8); M.cam.lookAt(X.ceu - 1.8, 19.4, 0); });
}
