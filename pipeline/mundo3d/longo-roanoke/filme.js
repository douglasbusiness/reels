// Canal Emily Castro — VÍDEO LONGO horizontal: "Mais de 100 pessoas sumiram e deixaram só uma palavra: o mistério de Roanoke".
// Estilo "Longo" (ver GUIA-LONGOS.md). Categoria 2 (mistério real), separando fato de teoria.
// Fontes: NPS (Fort Raleigh: The John White Colony, Major Theories), National Geographic (2018 e 2020), World History Encyclopedia,
// relato de John White de 1590 (Hakluyt), Encyclopedia Virginia, NCpedia (Simon Fernandes), ScienceDaily e Univ. de Arkansas (seca), American Heritage e Coastal Carolina Indians (John Lawson).
// Tom respeitoso: mortes (Wingina, George Howe, afogados) só em telas de texto.
import { longo } from "/longo.js";
export const cenario = "parque"; export const marca = "Emily Castro"; export const suave = true; export const formato = "horizontal";
export function montar(M) {
  const { L, F, P, U, THREE, add, caixa, cil, bola, cone, grupo, mat, passo, placa } = M, { seg, eo, io, back, lerp, rnd, clamp } = U, W = 1920, H = 1080; const E = longo(M);
  const fimL = i => i + 1 < M.tempos.linhas.length ? L(i + 1) : M.dur;
  // ===== mundo largo =====
  M.scene.children.filter(o => Math.abs(o.position.z + 6.92) < .06).forEach(o => o.visible = false);
  const chao = M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 120); chao.scale.x = 2.8; chao.material.color.set("#5a9e48");
  M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 2.6).visible = false;
  const sol = M.scene.children.find(o => o.isDirectionalLight); passo(() => { sol.position.x = M.cam.position.x - 7; sol.position.z = M.cam.position.z + 4; sol.target.position.set(M.cam.position.x + 2, 0, M.cam.position.z - 9); });
  for (let i = 0; i < 40; i++) { const m = add(new THREE.SphereGeometry(7 + rnd(i) * 4, 14, 8), ["#3f8a4e", "#4f9a55", "#356f45"][i % 3], -200 + i * 10.5, -3.5, -30 - (i % 2) * 6); m.scale.y = .8; m.castShadow = false; }
  for (let i = 0; i < 26; i++) { const g = grupo(-190 + i * 15, 10 + rnd(i) * 3, -36); [[0, 0, 1.3], [1.3, -.2, 1], [-1.3, -.25, .9]].forEach(([x, y, r]) => { const m = add(bola(r, 1), new THREE.MeshLambertMaterial({ color: "#fff", emissive: "#8fa8bb", flatShading: true }), x, y, 0, g); m.castShadow = false; }); }

  // ===== peças =====
  const pinheiro = (x, z, s = 1) => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(cil(.12, .18, 1.2, 7), "#6a4a2e", 0, .6, 0, g); [0, 1, 2].forEach(k => add(cone(1.1 - k * .28, 1.3, 8), ["#2f6e3e", "#357a44", "#3d8a4a"][k], 0, 1.4 + k * .75, 0, g)); return g; };
  const arvore = (x, z, s = 1, cor = "#3a8a44") => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(cil(.15, .24, 2.4, 7), "#6a4a2e", 0, 1.2, 0, g); add(bola(1.15, 1), cor, 0, 3, 0, g); add(bola(.8, 1), cor, .8, 2.7, .2, g); add(bola(.75, 1), cor, -.75, 2.75, -.1, g); return g; };
  const moita = (x, z, s = 1, cor = "#3d8a46") => { const g = grupo(x, 0, z); g.scale.setScalar(s); [[0, .4, 0, .55], [.45, .3, .1, .42], [-.42, .32, -.05, .4]].forEach(([a, b, d, r]) => add(bola(r, 1), cor, a, b, d, g)); return g; };
  const mata = (x0, n, larg = 24, s0 = 1, zMin = -11, zMax = -5, seed = 0) => { for (let i = 0; i < n; i++) { const x = x0 + (rnd(i + seed) - .5) * larg, z = lerp(zMin, zMax, rnd(i * 3 + seed + 1)); if (i % 2) pinheiro(x, z, s0 * (1 + rnd(i + seed + 5) * .5)); else arvore(x, z, s0 * (.9 + rnd(i + seed + 7) * .4), ["#3a8a44", "#2f7a3a", "#468f4a"][i % 3]); } };
  const plano = (x, z, w, d, cor, y = .015) => { const m = add(new THREE.PlaneGeometry(w, d), cor, x, y, z); m.rotation.x = -Math.PI / 2; m.castShadow = false; m.receiveShadow = true; return m; };
  const agua = (x, z, w, d, cor = "#2f74b0") => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d, Math.max(8, w / 1.5 | 0), Math.max(4, d / 1.5 | 0)), new THREE.MeshPhongMaterial({ color: cor, specular: "#bfe6f0", shininess: 50, flatShading: true })); m.rotation.x = -Math.PI / 2; m.position.set(x, .05, z); M.scene.add(m); m.forte = 1; passo(t => { const p = m.geometry.attributes.position, f = m.forte; for (let i = 0; i < p.count; i++) p.setZ(i, (Math.sin(p.getX(i) * .9 + t * 1.6) * .06 + Math.sin(p.getY(i) * 1.1 - t * 1.2) * .05) * f); p.needsUpdate = true; }); return m; };
  const placaTexto = (txt, w, h, fundo = "#14213d", cor = "#fff") => placa(w, h, (c, a, b) => { c.fillStyle = fundo; M.rr(c, 0, 0, a, b, 30); c.fill(); c.fillStyle = cor; c.textAlign = "center"; c.textBaseline = "middle"; let f = b * .55; c.font = `900 ${f}px Montserrat`; while (c.measureText(txt).width > a * .9) { f--; c.font = `900 ${f}px Montserrat`; } c.fillText(txt, a / 2, b / 2 + 4); });
  // letras entalhadas na madeira
  const entalhe = (txt, w, h) => placa(w, h, (c, a, b) => { c.fillStyle = "#8a6a44"; c.fillRect(0, 0, a, b); for (let i = 0; i < 14; i++) { c.strokeStyle = "rgba(60,40,20,.25)"; c.lineWidth = 3; c.beginPath(); c.moveTo(0, b * rnd(i + 3)); c.lineTo(a, b * rnd(i + 9)); c.stroke(); } c.textAlign = "center"; c.textBaseline = "middle"; let f = b * .62; c.font = `900 ${f}px Georgia`; while (c.measureText(txt).width > a * .9) { f--; c.font = `900 ${f}px Georgia`; } c.fillStyle = "#3a2410"; c.fillText(txt, a / 2 + 3, b / 2 + 5); c.fillStyle = "#f1dcb0"; c.fillText(txt, a / 2, b / 2 + 2); });
  // navio do século XVI (casco ao longo do eixo x)
  const navio = (x, z, s = 1, cor = "#7a4e2a") => { const g = grupo(x, 0, z); g.scale.setScalar(s); const m = mat(cor); add(caixa(5, .9, 1.5, .2), m, 0, .45, 0, g); add(caixa(1.4, .8, 1.4, .1), m, -2, 1.2, 0, g); add(caixa(1, .5, 1.3, .1), m, 2.2, 1, 0, g); add(caixa(5.1, .12, 1.55, .02), "#3a2410", 0, .92, 0, g); add(cone(.5, 1, 4), m, 2.9, .55, 0, g).rotation.z = -Math.PI / 2;
    [[-1, 3], [.6, 3.6], [2.2, 2.6]].forEach(([a, h]) => { add(cil(.07, .08, h, 6), "#5a3a1a", a, .9 + h / 2, 0, g); [[.55, 1.1], [.82, .85]].forEach(([f, sw]) => { const v = add(caixa(.06, h * .28, sw * 1.4, .02), "#f4efe0", a + .08, .9 + h * f, 0, g); v.rotation.y = .1; }); });
    const band = placa(.7, .45, (c, a, b) => { c.fillStyle = "#fff"; c.fillRect(0, 0, a, b); c.fillStyle = "#d62839"; c.fillRect(a * .42, 0, a * .16, b); c.fillRect(0, b * .38, a, b * .24); }); band.position.set(.95, 4.85, 0); band.rotation.y = Math.PI / 2; g.add(band); g.balanca = 1; return g; };
  const navios = []; const nav = (...a) => { const g = navio(...a); navios.push(g); return g; };
  passo(t => navios.forEach((g, i) => { g.rotation.z = Math.sin(t * .9 + i) * .04 * g.balanca; g.rotation.x = Math.sin(t * .7 + i * 2) * .03 * g.balanca; g.position.y = Math.sin(t * 1.1 + i) * .06 * g.balanca; }));
  const barquinho = (x, z) => { const g = grupo(x, 0, z); const m = mat("#8a5a34"); add(caixa(1.8, .3, .7, .1), m, 0, .15, 0, g); add(caixa(.1, .1, .7, .02), "#5a3a1a", .3, .32, 0, g); return g; };
  const casaCol = (x, z, s = 1, gira = 0) => { const g = grupo(x, 0, z); g.scale.setScalar(s); g.rotation.y = gira; add(caixa(2.4, 1.5, 1.8, .03), "#b98c5a", 0, .75, 0, g); for (let k = 0; k < 6; k++) add(caixa(2.42, .04, 1.82, .01), "#8a6236", 0, .2 + k * .25, 0, g); add(caixa(.5, .9, .05, .02), "#5a3a1a", .5, .45, .91, g); add(caixa(.4, .35, .05, .02), "#e9e2cf", -.6, .95, .91, g); const t = add(cone(1.9, 1.2, 4), "#c9a85a", 0, 2.05, 0, g); t.rotation.y = Math.PI / 4; t.scale.set(1.05, 1, .85); add(caixa(.25, .7, .25, .03), "#7a6a5a", .8, 2.3, -.3, g); return g; };
  const casaIndig = (x, z, s = 1, gira = 0) => { const g = grupo(x, 0, z); g.scale.setScalar(s); g.rotation.y = gira; const m = add(new THREE.CylinderGeometry(1.1, 1.1, 3, 14, 1, false, 0, Math.PI), "#b59a68", 0, 0, 0, g); m.rotation.z = Math.PI / 2; m.position.y = 0; for (let k = 0; k < 5; k++) { const a = add(new THREE.TorusGeometry(1.12, .03, 5, 14, Math.PI), "#6b4a2a", -1.2 + k * .6, 0, 0, g); a.rotation.y = Math.PI / 2; } add(caixa(.05, .8, .5, .01), "#3a2a1a", 1.5, .4, 0, g); return g; };
  const fogueira = (x, z) => { const g = grupo(x, 0, z); for (let i = 0; i < 5; i++) { const m = add(cil(.05, .05, .6, 5), "#5a3a1a", 0, .08, 0, g); m.rotation.set(Math.PI / 2, i * 1.2, 0); } const fs = [0, 1, 2].map(i => { const m = add(cone(.18 - i * .04, .5 - i * .1, 6), new THREE.MeshBasicMaterial({ color: ["#ff7a1a", "#ffb02e", "#ffe27a"][i] }), 0, .3, 0, g); m.castShadow = false; return m; }); passo(t => fs.forEach((m, i) => m.scale.y = 1 + Math.sin(t * 13 + i * 2) * .25)); return g; };
  const fumaca = (x, z, t0, t1, cor = "#8a8f99") => { const ps = []; for (let i = 0; i < 16; i++) { const m = add(bola(.6 + rnd(i) * .5, 1), new THREE.MeshLambertMaterial({ color: cor, transparent: true, opacity: .75 }), x, -20, z); m.castShadow = false; ps.push(m); } passo(t => { const on = t >= t0 && t < t1; ps.forEach((m, i) => { m.visible = on; if (!on) return; const u = (t * .12 + i / 16) % 1; m.position.set(x + Math.sin(i * 2 + t * .3) * .5 + u * 2, 1 + u * 12, z); m.scale.setScalar(.5 + u * 1.6); m.material.opacity = .75 * (1 - u); }); }); };
  const bau = (x, z, gira = 0, cor = "#6a4a2a") => { const g = grupo(x, 0, z); g.rotation.y = gira; add(caixa(.9, .5, .55, .04), cor, 0, .25, 0, g); const tampa = add(caixa(.9, .08, .55, .03), cor, 0, .75, -.25, g); tampa.rotation.x = -1.2; add(caixa(.92, .06, .57, .01), "#3a3f4a", 0, .4, 0, g); return g; };
  const cavalete = (x, z, gira = 0) => { const g = grupo(x, 0, z); g.rotation.y = gira; [-.25, .25].forEach(a => { const p = add(cil(.025, .025, 1.6, 5), "#6a4a2a", a, .8, 0, g); p.rotation.z = a * .3; }); const q = placa(.7, .55, (c, a, b) => { c.fillStyle = "#f6efdc"; c.fillRect(0, 0, a, b); c.strokeStyle = "#2f6e8a"; c.lineWidth = 6; c.beginPath(); c.moveTo(a * .1, b * .7); c.bezierCurveTo(a * .3, b * .2, a * .6, b * .9, a * .9, b * .35); c.stroke(); c.fillStyle = "#c0503a"; c.beginPath(); c.arc(a * .5, b * .45, b * .08, 0, 7); c.fill(); }); q.position.set(0, 1.25, .05); g.add(q); return g; };
  const milho = (x, z) => { const g = grupo(x, 0, z); add(cil(.3, .25, .35, 10), "#a8864e", 0, .18, 0, g); for (let i = 0; i < 4; i++) add(capsula2(), "#f2c23a", Math.cos(i * 1.6) * .1, .4, Math.sin(i * 1.6) * .1, g).rotation.z = .3 * (i - 1.5); return g; };
  function capsula2() { return new THREE.CapsuleGeometry(.05, .18, 3, 6); }

  // ===== lugares (todos ao longo do eixo x) =====
  const X = { londres: -136, porto: -104, forte: -70, vila: -36, croat: 0, praia: 34, vila90: 70, mar: 112, escav: 150, sitio: 186 };
  // LONDRES (palácio e corte)
  plano(X.londres, -1, 30, 18, "#a9a59a");
  { const g = grupo(X.londres, 0, -6); add(caixa(10, 3.6, 2.6, .05), "#c9b99a", 0, 1.8, 0, g); [-5, 5].forEach(a => { add(cil(1, 1, 5.2, 10), "#bba98a", a, 2.6, 0, g); add(cone(1.25, 1.6, 10), "#5a6a8a", a, 6, 0, g); }); for (let k = -3; k <= 3; k++) add(caixa(.5, .9, .06, .02), "#4a5d8a", k * 1.2, 2.2, 1.31, g); add(caixa(1.4, 1.8, .06, .02), "#5a3a1a", 0, .9, 1.31, g); [-2.5, 2.5].forEach(a => { add(cil(.04, .04, 2.4, 5), "#444", a, 4.8, 0, g); const b = placa(1, .6, (c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.fillStyle = "#d62839"; c.fillRect(w * .42, 0, w * .16, h); c.fillRect(0, h * .38, w, h * .24); }); b.position.set(a + .5, 5.6, 0); g.add(b); }); }
  const trono = grupo(X.londres + 2, 0, -2.4); add(caixa(1, 1.6, .2, .05), "#8a1f2a", 0, .8, -.3, trono); add(caixa(1, .5, .8, .05), "#b8862e", 0, .25, 0, trono);
  [-6, 6].forEach(a => moita(X.londres + a, -3, 1.1, "#4a8a3e"));
  // PORTO (cais com navios)
  agua(X.porto, -14, 34, 18); plano(X.porto, 1, 34, 10, "#cdb88a");
  { const g = grupo(X.porto, 0, -5); add(caixa(18, .3, 2, .05), "#8a6a44", 0, .3, 0, g); for (let k = 0; k < 9; k++) add(cil(.12, .12, 1, 6), "#5a3a1a", -8 + k * 2, .1, .9, g); }
  [[-9, -2], [-6, -2.5], [7, -2]].forEach(([a, b], i) => { const g = grupo(X.porto + a, 0, b); add(caixa(.6, .6, .6, .05), "#a07a4a", 0, .3, 0, g); add(cil(.3, .3, .7, 10), "#7a5232", .8, .35, .1, g); });
  const navPorto = [nav(X.porto - 5, -9, 1.3), nav(X.porto + 4, -11, 1.1), nav(X.porto + 11, -13, 1)];
  for (let i = 0; i < 4; i++) { const g = grupo(X.porto - 14 + i * 3.2, 0, 4); add(caixa(2.4, 2.4 + rnd(i) * 1.2, 2, .05), ["#d8c3a0", "#c9a77a", "#e6dccb"][i % 3], 0, 1.3, 0, g); }
  // FORTE de 1585 (barranco de terra, barracas, artista)
  agua(X.forte, -15, 34, 16); plano(X.forte, -3, 34, 8, "#d9c48f");
  { const g = grupo(X.forte - 3, 0, -2); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, m = add(caixa(1.6, .6, .5, .2), "#8a7a4a", Math.cos(a) * 3, .3, Math.sin(a) * 2.2, g); m.rotation.y = -a + Math.PI / 2; } }
  [[-5, -3], [-1.5, -3.4]].forEach(([a, b]) => { const g = grupo(X.forte + a, 0, b); const t = add(cone(1, 1.4, 4), "#e9e2cf", 0, .7, 0, g); t.rotation.y = Math.PI / 4; });
  const cav = cavalete(X.forte + 3.2, .6, -.4); mata(X.forte + 2, 10, 30, 1, -6, -4.5, 300);
  const naviosForte = [nav(X.forte - 6, -10, 1.2), nav(X.forte + 3, -12, 1.2), nav(X.forte + 10, -11, 1.1)];
  // VILA de 1587 (casas inglesas)
  plano(X.vila, 0, 30, 14, "#7a9e50"); mata(X.vila, 26, 30, 1.1, -13, -7, 40); [[-9, 1.5], [9.5, 2], [-10, -3], [10, -2.5]].forEach(([x, z]) => pinheiro(X.vila + x, z, 1.2));
  const casas = [[-5, -4, .2], [-1.5, -4.6, 0], [2.2, -4.4, -.1], [5.6, -3.6, -.3]].map(([x, z, r]) => casaCol(X.vila + x, z, 1, r));
  const fogoVila = fogueira(X.vila + .2, 1.6);
  const poste87 = grupo(X.vila + 4.2, 0, .9); add(cil(.12, .14, 2.2, 8), "#6a4a2a", 0, 1.1, 0, poste87);
  // CROATOAN 1587 / ilha de Manteo (aldeia + mar atrás)
  agua(X.croat, -14, 34, 14, "#3a86b8"); plano(X.croat, -1, 34, 12, "#e2cf98");
  [[-6, -4, .3], [-2, -4.8, 0], [3, -4.5, -.2]].forEach(([x, z, r]) => casaIndig(X.croat + x, z, .9, r)); fogueira(X.croat + .5, -1.2);
  [[-10, -2], [9, -3], [11, 1]].forEach(([x, z]) => pinheiro(X.croat + x, z, 1.1));
  // PRAIA de 1590 (fumaça no mato, barquinho que vira)
  agua(X.praia, -12, 36, 16, "#2f74b0"); plano(X.praia, 0, 36, 10, "#e2cf98"); [-15, -13, -11, 11, 13, 15].forEach((dx, i) => { (i % 2 ? arvore : pinheiro)(X.praia + dx, -3 + (i % 3), 1.1); });
  // (a mata da praia fica na frente do mar? não: mar atrás, mata dos lados)
  const navPraia = [nav(X.praia - 4, -12, 1.3), nav(X.praia + 6, -14, 1.2)];
  const bote = barquinho(X.praia + 1, -7); passo(t => { const a = L(96) + .6, k = seg(t, a, a + 1.6); bote.rotation.x = t >= L(96) && t < fimL(97) ? k * 2.6 : 0; bote.position.y = t >= L(96) && t < fimL(97) ? -k * .25 + Math.sin(t * 3) * .05 : Math.sin(t * 2) * .05; bote.rotation.z = Math.sin(t * 1.8) * .08; });
  fumaca(X.praia - 8, -3, L(91), fimL(94));
  // VILA de 1590 (paliçada vazia, poste CROATOAN, árvore CRO, baús, pegadas)
  plano(X.vila90, 0, 30, 16, "#d9c48f"); mata(X.vila90, 26, 30, 1.1, -14, -9, 160);
  const pal = grupo(X.vila90 + 2, 0, -3.5); const R = 4.2;
  for (let k = 0; k < 44; k++) { const a = k / 44 * Math.PI * 2; if (Math.abs(a - Math.PI / 2) < .22) continue; add(cil(.13, .15, 2.6 + rnd(k) * .3, 6), "#7a5a36", Math.cos(a) * R, 1.3, Math.sin(a) * R * .8, pal); }
  const posteC = grupo(X.vila90 + 2 + Math.cos(Math.PI / 2 + .25) * R, 0, -3.5 + Math.sin(Math.PI / 2 + .25) * R * .8); add(cil(.22, .24, 3.2, 8), "#6a4a2a", 0, 1.6, 0, posteC); const pc = entalhe("CROATOAN", 1.9, .42); pc.position.set(0, 1.9, .25); posteC.add(pc);
  posteC.rotation.y = 0;
  [[-1, -1], [1.2, -1.4], [-1.8, .6]].forEach(([a, b], i) => { const g = grupo(X.vila90 + 2 + a, 0, -3.5 + b); for (let k = 0; k < 5; k++) { const m = add(caixa(1.8, .12, .2, .02), "#8a6236", 0, .08 + k * .13, (k % 2) * .1, g); m.rotation.y = rnd(k + i * 5) * .4; } });
  const arvCRO = grupo(X.vila90 - 8, 0, -1); add(cil(1.8, 2.4, .7, 12), "#c9b37a", 0, .35, 0, arvCRO); add(cil(.22, .3, 3, 8), "#6a4a2e", 0, 2.2, 0, arvCRO); add(bola(1.3, 1), "#2f7a3a", 0, 4.2, 0, arvCRO); add(bola(.9, 1), "#3a8a44", .8, 3.9, .3, arvCRO); const cro = entalhe("CRO", .7, .38); cro.position.set(0, 2, .3); arvCRO.add(cro);
  const baus = [[-.8, .2, .3], [.4, .5, -.2], [1.4, -.1, .5], [-1.6, -.4, -.6], [2.2, .7, .1]].map(([a, b, r]) => bau(X.vila90 + 2 + a, -3.2 + b, r));
  const papeis = []; for (let i = 0; i < 10; i++) { const m = add(new THREE.PlaneGeometry(.3, .22), new THREE.MeshLambertMaterial({ color: "#efe6cf", side: THREE.DoubleSide }), X.vila90 + 1 + rnd(i) * 3, .03, -3 + rnd(i + 4) * 1.4); m.rotation.set(-Math.PI / 2, 0, rnd(i) * 3); m.castShadow = false; papeis.push(m); }
  const armadura = grupo(X.vila90 + 3.4, 0, -2.6); add(caixa(.5, .5, .3, .1), "#8a5a34", 0, .25, 0, armadura); add(bola(.18, 1), "#7a4a2a", 0, .6, 0, armadura);
  for (let i = 0; i < 12; i++) { const m = add(new THREE.CircleGeometry(.09, 10), "#a8925e", X.vila90 - 3 + i * .55, .03, 2.2 + Math.sin(i * 1.7) * .3); m.rotation.x = -Math.PI / 2; m.scale.y = 1.7; m.castShadow = false; }
  const fogo90 = fogueira(X.vila90 - 4, -6.5); const luz90 = new THREE.PointLight("#ff8a30", 0, 10, 1.4); luz90.position.set(0, 1.5, 0); fogo90.add(luz90); passo(t => { const on = t >= L(98) && t < fimL(101); fogo90.visible = on; luz90.intensity = on ? 6 + Math.sin(t * 15) * 1.5 : 0; });
  // MAR aberto (tempestade)
  agua(X.mar, -2, 60, 40, "#245f94"); const navMar = nav(X.mar, -2, 1.4); const navMar2 = nav(X.mar + 9, -9, 1.1);
  const ancoras = [0, 1, 2, 3].map(i => { const g = grupo(X.mar - 2 + i * .9, -20, 1); add(cil(.04, .04, .7, 6), "#3a3f4a", 0, .35, 0, g); add(new THREE.TorusGeometry(.22, .04, 5, 12, Math.PI), "#3a3f4a", 0, 0, 0, g).rotation.z = Math.PI; return g; });
  // ESCAVAÇÃO em Hatteras (antiga Croatoan)
  plano(X.escav, 0, 30, 14, "#e2cf98"); agua(X.escav, -16, 34, 14, "#3a86b8"); [[-9, -3], [-11, 1], [9, -4], [10.5, .5]].forEach(([x, z]) => pinheiro(X.escav + x, z, 1.1));
  const cova = (x, z, w, d) => { plano(x, z, w, d, "#7a5a3a", .02); for (let a = -w / 2; a <= w / 2 + .01; a += 1) { const s = add(caixa(.02, .02, d, .005), "#f4f1e8", x + a, .12, z); s.castShadow = false; } for (let b = -d / 2; b <= d / 2 + .01; b += 1) { const s = add(caixa(w, .02, .02, .005), "#f4f1e8", x, .12, z + b); s.castShadow = false; } [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]].forEach(([a, b]) => add(cil(.03, .03, .4, 5), "#d9c48f", x + a, .2, z + b)); };
  cova(X.escav, -1.5, 4, 3); const tenda = grupo(X.escav - 4.5, 0, -4); [[-1, -.8], [1, -.8], [-1, .8], [1, .8]].forEach(([a, b]) => add(cil(.04, .04, 2, 5), "#ccc", a, 1, b, tenda)); add(caixa(2.3, .06, 1.9, .02), "#2f7df6", 0, 2, 0, tenda);
  const achado = (x, z, tipo) => { const g = grupo(x, .05, z); if (tipo === "espada") { add(caixa(.5, .04, .06, .01), "#8a7a5a", 0, .03, 0, g); add(new THREE.TorusGeometry(.1, .015, 5, 10, Math.PI), "#9a8a6a", .25, .03, 0, g).rotation.x = Math.PI / 2; } if (tipo === "cano") add(cil(.035, .035, .9, 8), "#5a5040", 0, .04, 0, g).rotation.z = Math.PI / 2; if (tipo === "lousa") { add(caixa(.35, .02, .25, .01), "#3a3f4a", 0, .02, 0, g); add(cil(.012, .012, .2, 5), "#777", .05, .04, .16, g).rotation.z = Math.PI / 2; } return g; };
  const acEsp = achado(X.escav - .8, -1.2, "espada"), acCano = achado(X.escav + .9, -2, "cano"), acLousa = achado(X.escav + .2, -.6, "lousa");
  [[2.8, .3], [3.4, -.4]].forEach(([a, b]) => { const g = grupo(X.escav + a, 0, b); add(cil(.2, .16, .35, 10), "#d62839", 0, .18, 0, g); });
  // SÍTIO X (interior, mata fechada)
  plano(X.sitio, 0, 30, 14, "#6f8f4a"); mata(X.sitio, 24, 30, 1.1, -13, -5.5, 220); cova(X.sitio, -1.4, 3, 2);
  const cacos = [0, 1, 2, 3, 4].map(i => { const m = add(new THREE.CylinderGeometry(.12, .12, .03, 8, 1, false, 0, 2), ["#c9b98a", "#d9c48a", "#bfa26a"][i % 3], X.sitio - 1 + i * .5, .07, -1.3 + Math.sin(i) * .4); return m; });
  const placaX = placaTexto("SÍTIO X", 2, .5, "#22543d"); placaX.position.set(X.sitio + 3.4, 1.3, .4); M.scene.add(placaX); add(cil(.05, .05, 1.1, 6), "#5a3a1a", X.sitio + 3.4, .55, .38);

  // ===== elenco =====
  const jan = new Map();
  const ator = o => { const b = M.boneco(o); jan.set(b, []); b.dy = []; b.ajuste = t => { b.g.visible = jan.get(b).some(([a, z]) => t >= a && t < z); for (const [a, z, f] of b.dy) if (t >= a && t < z) b.g.position.y += f(t); }; return b; };
  const ap = (b, t0, t1, x, z, gira = 0, pose = "parado", cara = "neutro") => { jan.get(b).push([t0, t1]); b.vai(t0 - .02, x, z, .02); b.gira(t0 - .4, gira); b.faz(t0, pose, cara); return b; };
  const sobe = (b, t0, t1, f) => b.dy.push([t0, t1, typeof f === "function" ? f : () => f]);
  const whiteJ = ator({ pele: "#efc8a4", cabelo: "#6b4a2a", roupa: "#2f4f7a", calca: "#3a2a1a", tenis: "#3a2a1a", barba: true });   // 1585, artista
  const white = ator({ pele: "#efc8a4", cabelo: "#9a9a9a", roupa: "#2f4f7a", calca: "#3a2a1a", tenis: "#3a2a1a", barba: true });     // governador
  const raleigh = ator({ pele: "#f0cfae", cabelo: "#3a2418", roupa: "#9c2a3a", calca: "#f4f1e8", tenis: "#14161c", barba: true, penteado: "topete" });
  const rainha = ator({ pele: "#f6dcc4", cabelo: "#d9692a", roupa: "#f4f1e8", calca: "#e3c56a", tenis: "#e3c56a", penteado: "cachos" });
  const lane = ator({ pele: "#e8c39a", cabelo: "#4a3020", roupa: "#9aa3ae", calca: "#3a3f4a", tenis: "#14161c", barba: true });
  const fern = ator({ pele: "#d9a874", cabelo: "#15100c", roupa: "#f4f1e8", calca: "#3a2a1a", tenis: "#14161c", barba: true, bone: "#c0392b" });
  const eleanor = ator({ pele: "#f2cfae", cabelo: "#7a4a22", roupa: "#4f8a5a", calca: "#4f8a5a", tenis: "#3a2a1a", penteado: "longo" });
  const ananias = ator({ pele: "#efc8a4", cabelo: "#2b1a12", roupa: "#8a6a44", calca: "#3a2a1a", tenis: "#3a2a1a", penteado: "curto" });
  const manteo = ator({ pele: "#b07a4e", cabelo: "#15100c", roupa: "#c9a46a", calca: "#8a6236", tenis: "#8a6236", penteado: "longo" });
  const howe = ator({ pele: "#efc8a4", cabelo: "#a4522a", roupa: "#c9b07a", calca: "#5a4a32", tenis: "#3a2a1a" });
  const horton = ator({ pele: "#efc8a4", cabelo: "#d8d8d8", roupa: "#7a8a5a", calca: "#c9b07a", tenis: "#5a3a22", oculos: true, barba: true, bone: "#d9c27a" });
  const arq = [0, 1].map(i => ator({ pele: ["#c48d5f", "#f0c6a0"][i], cabelo: ["#15100c", "#a4522a"][i], roupa: ["#f28c28", "#2bb3a3"][i], calca: "#5a4a32", tenis: "#5a3a22", bone: ["#f4f1e8", null][i], penteado: ["curto", "coque"][i] }));
  const colonos = Array.from({ length: 7 }, (_, i) => ator({ pele: ["#efc8a4", "#f2cfae", "#e8c39a"][i % 3], cabelo: ["#2b1a12", "#7a4a22", "#c9a86a", "#3a2418"][i % 4], roupa: ["#8a6a44", "#5a6a8a", "#a85a3a", "#6a7a4a", "#8a4a5a"][i % 5], calca: ["#3a2a1a", "#4a3a2a"][i % 2], tenis: "#3a2a1a", penteado: ["curto", "longo", "coque", "curto", "longo", "topete", "coque"][i] }));
  const crianca = ator({ pele: "#f2cfae", cabelo: "#c9a86a", roupa: "#d9c27a", calca: "#5a4a32", tenis: "#3a2a1a", altura: .62 });
  const soldados = [0, 1, 2].map(i => ator({ pele: ["#efc8a4", "#e8c39a", "#f2cfae"][i], cabelo: "#3a2418", roupa: "#9aa3ae", calca: "#5a3a22", tenis: "#14161c", barba: i === 1 }));
  const indios = [0, 1, 2, 3].map(i => ator({ pele: ["#a8714a", "#b07a4e", "#9c6b43", "#a5734a"][i], cabelo: "#15100c", roupa: ["#c9a46a", "#b8945a", "#a8864e", "#c0a070"][i], calca: "#8a6236", tenis: "#8a6236", penteado: ["longo", "coque", "longo", "curto"][i] }));
  const mar1 = [0, 1, 2].map(i => ator({ pele: ["#e8c39a", "#c48d5f", "#efcaa4"][i], cabelo: "#2b1a12", roupa: ["#2f4f7a", "#f4f1e8", "#8a4a3a"][i], calca: "#3a3f4a", tenis: "#14161c", bone: ["#2f4f7a", null, "#5a3a1a"][i], barba: i === 1 }));
  // bebê (trouxinha) no colo
  const bebe = grupo(0, -30, 0); add(bola(.12, 1), "#f6f1e4", 0, 0, 0, bebe).scale.set(1.4, 1, 1); add(bola(.065, 1), "#f2cfae", .15, .04, 0, bebe);
  const colo = [];   // [t0, t1, boneco]
  passo(t => { const j = colo.find(([a, b]) => t >= a && t < b); if (!j) { bebe.position.y = -30; return; } const b = j[2]; bebe.position.set(b.g.position.x + Math.sin(b.g.rotation.y) * .32, b.g.position.y + 1.05, b.g.position.z + Math.cos(b.g.rotation.y) * .32); bebe.rotation.y = b.g.rotation.y + Math.PI / 2; });

  // ===== clima =====
  const janNoite = [[L(98), fimL(101)], [L(130), fimL(133)]], janChuva = [[L(130), fimL(135)]];
  M.camada((c, t) => { if (janNoite.some(([a, b]) => t >= a && t < b)) { c.fillStyle = "rgba(8,14,50,.55)"; c.fillRect(0, 0, W, H); } if (janChuva.some(([a, b]) => t >= a && t < b)) { c.fillStyle = "rgba(20,24,40,.35)"; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(200,220,255,.35)"; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 110; i++) { const v = 1400 + rnd(i) * 900, y = (rnd(i + 200) * 1300 + t * v) % 1300 - 150, x = rnd(i + 90) * (W + 200) - 100 - y * .15; c.moveTo(x, y); c.lineTo(x - 10, y + 50 + rnd(i) * 30); } c.stroke(); } });
  passo(t => { const tempest = janChuva.some(([a, b]) => t >= a && t < b); navios.forEach(g => g.balanca = tempest ? 4 : 1); });
  const tom = (t0, t1, cor) => M.camada((c, t) => { if (t >= t0 && t < t1) { c.fillStyle = cor; c.fillRect(0, 0, W, H); } });
  const sepia = (t0, t1) => tom(t0, t1, "rgba(150,110,50,.16)");
  const lista = (t0, t1, titulo, itens, { y0 = .32, dy = .15, tam = 54 } = {}) => E.tela(t0, t1, (c, t) => { E.txt(titulo, W / 2, H * .14, 56, "#f2b632"); itens.forEach(([e, s, a], i) => { const q = back(seg(t, a - .1, a + .2)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (y0 + i * dy)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -680, -52, 1360, 104, 22); c.fill(); c.fillStyle = "#fff"; E.emoji(e, -600, 2, 76); E.txt(s, 40, 4, tam, "#fff"); c.restore(); }); });
  const frase = (t0, t1, l1, l2, { cor2 = "#c9ced6", emoji = null } = {}) => E.tela(t0, t1, (c, t, k) => { c.globalAlpha = k; if (emoji) E.emoji(emoji, W / 2, H * .28, 120); E.txt(l1, W / 2, H * (emoji ? .52 : .45), cabe(l1, 80), "#fff"); if (l2) E.txt(l2, W / 2, H * (emoji ? .66 : .6), cabe(l2, 50), cor2, 800); c.globalAlpha = 1; });
  function cabe(s, f) { c0.font = `900 ${f}px Montserrat`; while (c0.measureText(s).width > W * .86 && f > 20) { f -= 2; c0.font = `900 ${f}px Montserrat`; } return f; }
  const c0 = M.ctx;
  const et = (i, s, cor = "laranja", o) => E.etq(L(i) + .1, fimL(i), s, cor, o);
  const cb = E.cobre; const mov = (x0, x1, t0, d, z) => t => [lerp(x0, x1, io(seg(t, t0, t0 + d))), 0, z];
  const close = (i, b, x, z, { dx = .4, d = 2.6, ate } = {}) => E.plano(L(i), [x + dx, 1.5, z + d], [x, 1.35, z]);
  // mapas
  const terraAm = [[.05, .05], [.42, .05], [.46, .3], [.4, .55], [.3, .8], [.12, .95], [.05, .95]], terraEu = [[.72, .08], [.95, .06], [.95, .5], [.82, .62], [.74, .45]];
  const PT = { ing: { x: .82, y: .22, nome: "INGLATERRA", cor: "#2f7df6", terra: terraEu }, roa: { x: .38, y: .42, nome: "ROANOKE", terra: terraAm }, acores: { x: .66, y: .5, nome: "AÇORES", cor: "#f2b632" } };
  const terraCosta = [[.05, .05], [.55, .05], [.5, .25], [.58, .45], [.52, .7], [.6, .95], [.05, .95]], ilhas = [[.64, .3], [.67, .3], [.7, .62], [.66, .9], [.63, .9], [.67, .62]];

  // ================== ABERTURA (0–13) ==================
  ap(white, 0, fimL(1), X.vila90 - 2, 6, 3.14, "parado", "susto"); white.vai(.3, X.vila90 + 1.5, 2.4, 5);
  E.plano(0, [X.vila90 - 3, 9, 12], [X.vila90 + 1, .5, -3]); et(0, "Agosto de 1590", "azul");
  E.plano(L(1), [X.vila90 + 1.9, 1.5, 4.8], [X.vila90 + 1.5, 1.35, 2.4]); white.faz(L(1), "susto", "susto"); et(1, "A vila tinha sumido", "vermelho");
  lista(L(2), fimL(3), "SUMIRAM", [["👥", "MAIS DE 100 PESSOAS", L(2)], ["👧", "A FILHA E A NETA DELE", P(2, "filha")], ["⚰️", "NENHUM CORPO · NENHUM TÚMULO", L(3)]]);
  E.plano(L(4), [X.vila90 + 4.5, 2.4, 4], [posteC.position.x, 1.6, posteC.position.z]); et(4, "Só uma palavra", "amarelo");
  E.plano(L(5), [posteC.position.x + .1, 1.95, posteC.position.z + 2.1], [posteC.position.x, 1.9, posteC.position.z]); M.som(L(5), "tum", .9); E.etq(L(5) + .1, fimL(5), "Croatoan", "vermelho", { y: H * .88 });
  E.plano(L(6), [X.vila90 - 6, 7, 11], [X.vila90 + 2, 1, -3]); et(6, "Mais de 400 anos depois", "roxo");
  E.tela(L(7), fimL(8), (c, t, k) => { c.globalAlpha = k; E.txt("A COLÔNIA PERDIDA", W / 2, H * .4, 110, "#fff"); E.txt("DE ROANOKE", W / 2, H * .54, 110, "#f2b632"); if (t > L(8)) { const q = back(seg(t, L(8), L(8) + .3)); c.save(); c.translate(W / 2, H * .76); c.scale(q, q); c.fillStyle = "#22b35e"; M.rr(c, -330, -45, 300, 90, 20); c.fill(); E.txt("FATO", -180, 3, 52, "#fff"); c.fillStyle = "#7a4df0"; M.rr(c, 30, -45, 300, 90, 20); c.fill(); E.txt("TEORIA", 180, 3, 52, "#fff"); c.restore(); } c.globalAlpha = 1; }, { som: "misterio" });
  E.tela(L(9), fimL(12), (c, t) => { E.txt("ATÉ O FINAL, VOCÊ VAI SABER:", W / 2, H * .16, 50, "#f2b632"); [["1", "O QUE SIGNIFICAVA A PALAVRA NO POSTE?", L(10)], ["2", "POR QUE A FALTA DE UM DESENHO ACALMOU TODOS?", L(11)], ["3", "QUE PISTA ESTAVA EMBAIXO DE UM REMENDO?", L(12)]].forEach(([n, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.36 + i * .2)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -800, -60, 1600, 120, 24); c.fill(); c.fillStyle = "#ee3148"; c.beginPath(); c.arc(-720, 0, 40, 0, 7); c.fill(); E.txt(n, -720, 4, 52, "#fff"); E.txt(s, 40, 4, s.length > 38 ? 44 : 50, "#fff"); c.restore(); }); });
  [L(10), L(11), L(12)].forEach(a => M.som(a, "etiqueta", .6));
  E.plano(L(13), [X.londres - 8, 6, 14], [X.londres, 2, -4]);
  // ================== CAP. 1 — O HOMEM QUE DESENHAVA (14–23) ==================
  E.capitulo(L(14) - .05, L(14) + 1.6, 1, "O homem que desenhava");
  ap(raleigh, L(14) + 1.6, fimL(15), X.londres - 1, 0, .3, "parado", "feliz"); ap(rainha, L(15), fimL(15), X.londres + 2, -1.6, -.3, "parado", "neutro");
  E.plano(L(14) + 1.6, [X.londres - .6, 1.5, 3], [X.londres - 1, 1.35, 0]); E.anel(L(14) + 1.7, fimL(14), raleigh); E.etq(L(14) + 1.7, fimL(14), "Walter Raleigh", "laranja");
  cb(L(15), fimL(15), [X.londres + .5, 0, -.8], ["aberto", "medio"]); raleigh.gira(L(15), .9); raleigh.faz(L(15), "mostra", "feliz"); et(15, "Permissão da rainha", "roxo");
  E.mapa(L(16), fimL(17), [{ ...PT.ing }, { x: .3, y: .7, nome: "ESPANHA E PORTUGAL JÁ ESTAVAM LÁ", cor: "#f2b632", terra: terraAm, de: L(16) + .6 }, { x: .38, y: .86, nome: "BRASIL · 1500", cor: "#22b35e", de: L(17) }], [], { titulo: "Quase 100 anos de vantagem" });
  E.mapa(L(18), fimL(18), [{ ...PT.ing }, { ...PT.roa, de: L(18) + 1.8 }], [[0, 1, L(18) + .3, L(18) + 2]], { titulo: "1585 · primeira expedição" });
  E.mapa(L(19), fimL(19), [{ x: .45, y: .45, nome: "ROANOKE", terra: terraCosta }, { x: .3, y: .25, nome: "CAROLINA DO NORTE", cor: "#2f7df6", de: L(19) + .5 }], [], { titulo: "Hoje: Estados Unidos" });
  ap(lane, L(20), fimL(21), X.forte - 2, .6, .3, "aponta", "bravo"); soldados.forEach((b, i) => ap(b, L(20), fimL(21), X.forte - 4 + i * 1.3, 2 + (i % 2) * .5, -.2 + i * .1, "parado", "neutro"));
  cb(L(20), fimL(20), [X.forte - 2.5, 0, 1.2], ["aberto", "medio"]); E.rotulo(P(20, "Ralph") - .1, fimL(20), lane.cab, "Ralph Lane", { dy: .7 });
  ap(whiteJ, L(21), fimL(23), X.forte + 2.4, 1.2, -.5, "segura", "feliz");
  E.plano(L(21), [X.forte + 5, 2, 5], [X.forte + 3, 1.2, .8]); et(21, "Um artista na expedição", "verde");
  E.plano(L(22), [X.forte + 2.7, 1.5, 3.8], [X.forte + 2.4, 1.35, 1.2]); E.anel(L(22) + .1, fimL(22), whiteJ); et(22, "John White", "laranja");
  E.plano(L(23), [X.forte + 1, 1.6, 4.6], [X.forte + 2.8, 1.2, .9]); et(23, "Guarda esse nome", "roxo");
  // ================== CAP. 2 — OS QUINZE HOMENS (24–33) ==================
  E.capitulo(L(24), fimL(24), 2, "Os quinze homens");
  indios.forEach((b, i) => ap(b, L(25), fimL(27), X.forte + 4 + i * 1.1, 2 + (i % 2) * .6, -1.2, i ? "parado" : "mostra", "feliz")); ap(lane, L(25), fimL(27), X.forte + 1, 2, 1.2, "parado", "feliz"); ap(soldados[0], L(25), fimL(27), X.forte, 2.6, 1.2, "parado", "neutro");
  const milhos = [milho(X.forte + 3.2, 2.4), milho(X.forte + 2.6, 1.8)]; passo(t => milhos.forEach(m => m.visible = t >= L(25) && t < fimL(27)));
  cb(L(25), fimL(25), [X.forte + 3, 0, 2.2], ["aberto", "medio", "lado"]); et(25, "Primeiro: troca de comida", "verde");
  et(26, "A relação azedou", "amarelo"); E.plano(L(26), [X.forte + 3, 1.6, 6], [X.forte + 3, 1.2, 2]); indios.forEach(b => b.faz(L(26), "cruza", "bravo")); lane.faz(L(26), "aponta", "bravo");
  cb(L(27), fimL(27), [X.forte + 3, 0, 2.2], ["close", "lado", "aberto"]); et(27, "Cobrando cada vez mais", "vermelho");
  frase(L(28), fimL(28), "O CHEFE WINGINA FOI MORTO", "pelos homens de Ralph Lane", { emoji: "🕯️" });
  ap(lane, L(29), fimL(29), X.forte - 1, 1, 3.4, "parado", "neutro"); soldados.forEach((b, i) => ap(b, L(29), fimL(29), X.forte - 3 + i, 1.4, 3.3, "parado", "neutro"));
  cb(L(29), fimL(29), [X.forte - 1, 0, -3], ["aberto", "costas", "alto"], { esc: 1.6 }); E.etq(L(29) + .1, fimL(29), "1586 · carona com Francis Drake", "azul");
  E.plano(L(30), [X.forte - 8, 3, 6], [X.forte, 1, -6]); et(30, "Semanas depois: Grenville", "azul");
  E.tela(L(31), fimL(33), (c, t) => { E.txt("FICARAM NA ILHA", W / 2, H * .15, 56, "#f2b632"); const n = Math.min(15, Math.floor(seg(t, L(31) + .3, L(31) + 2) * 15)); for (let i = 0; i < n; i++) E.emoji("🧍‍♂️", W * (.18 + (i % 8) * .09), H * (.4 + Math.floor(i / 8) * .18), 80); E.txt("15 HOMENS", W / 2, H * .8, 80, "#fff"); if (t > L(32)) E.txt("e vizinhos que agora eram inimigos", W / 2, H * .9, 40, "#ee3148", 800); });
  et(33, "Esses quinze vão fazer falta", "vermelho", { y: H * .06 });
  // ================== CAP. 3 — A SEGUNDA CHANCE (34–43) ==================
  E.capitulo(L(34), fimL(34), 3, "A segunda chance");
  ap(raleigh, L(35), fimL(36), X.vila - .8, 1.2, .2, "mostra", "feliz");
  E.tela(L(35), fimL(35), (c, t, k) => { E.emoji("🛡️", W / 2, H * .42, 220); c.strokeStyle = "#ee3148"; c.lineWidth = 18; c.beginPath(); c.moveTo(W / 2 - 150, H * .25); c.lineTo(W / 2 + 150, H * .6); c.stroke(); E.txt("FORTE DE SOLDADOS? NÃO", W / 2, H * .8, 60, "#fff"); }, { som: "erro" });
  colonos.forEach((b, i) => ap(b, L(36), fimL(36), X.vila - 4 + i * 1.3, 1 + (i % 2) * .7, (rnd(i) - .5) * .6, "parado", "feliz")); ap(crianca, L(36), fimL(36), X.vila + .8, 2.4, 0, "parado", "feliz");
  cb(L(36), fimL(36), [X.vila, 0, 1.3], ["aberto", "medio"], { esc: 1.3 }); et(36, "Uma vila com famílias", "verde");
  ap(white, L(37), fimL(37), X.vila + .5, 1.2, .1, "parado", "feliz"); E.plano(L(37), [X.vila + .8, 1.5, 3.8], [X.vila + .5, 1.35, 1.2]); E.anel(L(37) + .1, fimL(37), white); et(37, "Governador: John White", "laranja");
  colonos.forEach((b, i) => ap(b, L(38), fimL(40), X.porto - 7 + i * 1.2, -3.4, 3.14, "parado", "neutro")); ap(crianca, L(38), fimL(40), X.porto - 2.5, -2.8, 3.14, "parado", "feliz");
  cb(L(38), fimL(38), [X.porto - 3, 0, -3.5], ["costas", "aberto"], { esc: 1.6 }); et(38, "1587 · mais de 100 pessoas", "azul");
  E.tela(L(39), fimL(39), (c, t) => { const it = [["👩", "17", "MULHERES", L(39)], ["🧒", "~11", "CRIANÇAS", P(39, "onze")]]; it.forEach(([e, n, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W * (.32 + i * .36), H * .5); c.scale(q, q); E.emoji(e, 0, -120, 150); E.txt(n, 0, 60, 120, "#f2b632"); E.txt(s, 0, 160, 50, "#fff"); c.restore(); }); });
  ap(eleanor, L(40), fimL(40), X.porto + 1, -1.2, .2, "parado", "feliz"); ap(ananias, L(40), fimL(40), X.porto + 2.3, -1.3, -.3, "parado", "feliz");
  E.plano(L(40), [X.porto + 1.7, 1.5, 2.4], [X.porto + 1.6, 1.3, -1.25]); E.rotulo(P(40, "Eleanor") - .1, fimL(40), eleanor.cab, "Eleanor · grávida", { dy: .7, lado: -1, cor: "verde" }); E.rotulo(P(40, "Ananias") - .1, fimL(40), ananias.cab, "Ananias Dare", { dy: .7, cor: "azul" });
  E.mapa(L(41), fimL(42), [{ ...PT.roa }, { x: .35, y: .22, nome: "CHESAPEAKE", cor: "#22b35e", de: P(42, "Chesapeake") - .3 }], [[0, 1, P(42, "norte") - .3, P(42, "Chesapeake")]], { titulo: "O plano" });
  E.plano(L(43), [X.forte - 2, 4, 8], [X.forte, 1, -8]); et(43, "22 de julho de 1587", "azul");
  // ================== CAP. 4 — O PILOTO (44–57) ==================
  E.capitulo(L(44), fimL(44), 4, "O piloto");
  ap(fern, L(45), fimL(51), X.forte + 1, 1.4, .2, "cruza", "neutro");
  E.plano(L(45), [X.forte + 1.3, 1.5, 4], [X.forte + 1, 1.35, 1.4]); E.anel(L(45) + .1, fimL(45), fern); et(45, "Simão Fernandes", "laranja");
  E.mapa(L(46), fimL(46), [{ ...PT.acores, terra: [[.6, .45], [.72, .45], [.72, .56], [.6, .56]], de: L(46) + .3 }, { x: .85, y: .4, nome: "PORTUGAL", cor: "#22b35e", terra: [[.8, .3], [.9, .3], [.9, .5], [.8, .5]] }], [], { titulo: "Nascido na ilha Terceira, nos Açores" });
  E.papel(L(47), fimL(48), (c, w, h, t) => { E.txt("CURRÍCULO", w / 2, 60, 44, "#14161c"); E.txt("SIMÃO FERNANDES", w / 2, 120, 34, "#14161c", 800); [["⚓", "PILOTO PARA A ESPANHA", L(47)], ["🏴‍☠️", "PIRATA", P(47, "pirata")]].forEach(([e, s, a], i) => { const k = back(seg(t, a, a + .3)); if (k <= 0) return; c.save(); c.translate(w / 2, 230 + i * 110); c.scale(k, k); E.emoji(e, -250, 0, 70); E.txt(s, 40, 4, 40, "#14161c", 900); c.restore(); }); if (t > L(48)) { const a = back(seg(t, L(48), L(48) + .3)); c.save(); c.translate(w / 2, 470); c.rotate(-.08); c.scale(a, a); c.strokeStyle = "#22b35e"; c.lineWidth = 9; M.rr(c, -200, -45, 400, 90, 14); c.stroke(); E.txt("CONTRATADO", 0, 4, 48, "#22b35e"); c.restore(); } }, { w: 760, h: 560 });
  E.plano(L(49), [X.forte + 2, 1.5, 4], [X.forte + 1, 1.3, 1.4]); et(49, "Guarda esse nome também", "roxo");
  ap(white, L(50), fimL(51), X.forte - .6, 1.6, .8, "mostra", "triste"); fern.faz(L(50), "aponta", "bravo"); fern.gira(L(50), -.8);
  cb(L(50), fimL(51), [X.forte + .2, 0, 1.5], ["medio", "close", "lado", "aberto"]); et(50, "“Até Chesapeake, não”", "vermelho"); et(51, "A colônia ficou ali", "amarelo"); white.faz(L(51), "ombros", "triste");
  ap(white, L(52), fimL(55), X.vila - 6, 2.6, 1.4, "parado", "neutro"); white.vai(L(52) + .2, X.vila - 1, 2, 5); colonos.slice(0, 3).forEach((b, i) => { ap(b, L(52), fimL(55), X.vila - 7 - i, 3 + i * .3, 1.4, "parado", "neutro"); b.vai(L(52) + .4, X.vila - 2.5 - i, 2.6 + i * .3, 5); });
  const matoCasa = casas.map((g, i) => { const m = moita(g.position.x + .6, g.position.z + 1.1, .8, "#4a7a3a"); return m; }); passo(t => matoCasa.forEach(m => m.visible = t >= L(52) && t < fimL(55)));
  cb(L(52), fimL(53), mov(X.vila - 6, X.vila - 1, L(52) + .2, 5, 2.4), ["costas", "aberto", "lado", "medio"]); et(52, "Imagina você chegando", "azul"); et(53, "Casas abandonadas", "amarelo");
  white.faz(L(54), "susto", "susto"); white.gira(L(54) - .3, 0); E.plano(L(54), [X.vila - .6, 1.5, 4.2], [X.vila - 1, 1.35, 2]); et(54, "Dos outros 14: nenhum sinal", "vermelho");
  E.plano(L(55), [X.vila - 8, 6, 11], [X.vila, 1, -2]); et(55, "O mistério já tinha começado", "roxo");
  ap(howe, L(56), fimL(56), X.croat - 8, 1, 1.6, "parado", "neutro"); howe.vai(L(56) + .2, X.croat - 5, .6, 4); cb(L(56), fimL(56), mov(X.croat - 8, X.croat - 5, L(56) + .2, 4, .8), ["lado", "aberto"]); et(56, "George Howe · sozinho", "laranja");
  frase(L(57), fimL(57), "GEORGE HOWE FOI ATACADO E MORTO", "menos de uma semana depois da chegada", { emoji: "🕯️" });
  // ================== CAP. 5 — A PRIMEIRA CRIANÇA (58–65) ==================
  E.capitulo(L(58), fimL(58), 5, "O aliado");
  ap(manteo, L(59), fimL(62), X.croat - .5, 1.2, .2, "parado", "feliz"); indios.forEach((b, i) => ap(b, L(60), fimL(61), X.croat + 1.5 + i * 1.1, .4 + (i % 2) * .6, -.4, "parado", "feliz"));
  E.plano(L(59), [X.croat - .2, 1.5, 3.8], [X.croat - .5, 1.35, 1.2]); E.anel(L(59) + .1, P(59, "croatoan"), manteo); E.etq(L(59) + .1, fimL(59), "Manteo", "laranja");
  E.mapa(L(60), fimL(60), [{ ...PT.roa, x: .45, y: .4, terra: terraCosta }, { x: .66, y: .72, nome: "CROATOAN", cor: "#22b35e", terra: ilhas, de: P(60, "Croatoan") - .2 }], [[0, 1, L(60) + .4, P(60, "Croatoan")]], { titulo: "Hoje: ilha de Hatteras" });
  cb(L(61), fimL(61), [X.croat + 1.5, 0, .7], ["aberto", "alto"], { esc: 1.3 }); E.etq(L(61) + .1, fimL(61), "Guarda esse nome: Croatoan", "roxo");
  ap(white, L(62), fimL(62), X.vila + 1.4, 1.8, -.6, "mostra", "feliz"); ap(manteo, L(62), fimL(62), X.vila, 1.4, .5, "parado", "feliz"); colonos.slice(0, 4).forEach((b, i) => ap(b, L(62), fimL(62), X.vila - 3 + i * 1.4, 3.2, 3.14, "parado", "feliz"));
  cb(L(62), fimL(62), [X.vila + .6, 0, 1.6], ["medio", "close"]); E.anel(L(62) + .3, fimL(62), manteo); et(62, "Batizado · título de lorde", "amarelo");
  E.capitulo(L(63), L(63) + 1.6, 6, "A primeira criança");
  ap(eleanor, L(63) + 1.6, fimL(66), X.vila - .4, 1.4, .2, "segura", "feliz"); ap(ananias, L(63) + 1.6, fimL(65), X.vila + 1, 1.2, -.4, "parado", "feliz"); colo.push([L(63) + 1.6, fimL(66), eleanor]);
  E.plano(L(63) + 1.6, [X.vila + 1.6, 1.9, 4.6], [X.vila - .4, 1.3, 1.4]); E.etq(L(63) + 1.7, fimL(63), "18 de agosto de 1587", "azul");
  E.plano(L(64), [X.vila - 1.4, 1.8, 3.8], [X.vila - .4, 1.35, 1.4]); E.anel(L(64) + .1, fimL(64), eleanor, 170); et(64, "Virginia Dare", "laranja");
  colonos.forEach((b, i) => ap(b, L(65), fimL(65), X.vila - 4 + i * 1.3, 3 + (i % 2) * .5, 3.14, "comemora", "rindo"));
  cb(L(65), fimL(65), [X.vila, 0, 2], ["aberto", "alto"], { esc: 1.3 }); E.etq(L(65) + .1, fimL(65), "1ª criança inglesa nascida na América", "verde");
  // ================== CAP. 7 — O CÓDIGO (66–77) ==================
  ap(white, L(66), fimL(66), X.vila + 1, 1.6, -.3, "parado", "feliz"); E.plano(L(66), [X.vila + .4, 1.6, 4.2], [X.vila + .3, 1.2, 1.5]); et(66, "Avô e governador", "verde");
  lista(L(67), fimL(67), "FALTAVA", [["🍞", "COMIDA", L(67)], ["🔨", "FERRAMENTAS", P(67, "ferramentas")], ["📦", "QUASE TUDO", P(67, "quase")]]);
  E.capitulo(L(68), L(68) + 1.6, 7, "O código");
  colonos.forEach((b, i) => ap(b, L(68) + 1.6, fimL(71), X.vila - 4 + i * 1.1, 3 + (i % 2) * .5, 3.14, "parado", "neutro")); ap(white, L(68) + 1.6, fimL(77), X.vila + .2, .4, .1, "parado", "neutro");
  cb(L(68) + 1.6, fimL(68), [X.vila, 0, 1.8], ["costas", "medio"]); colonos[2].faz(L(68) + 1.6, "aponta", "neutro"); et(68, "Volta e traz suprimentos", "amarelo", { y: H * .06 });
  white.faz(L(69), "cruza", "triste"); close(69, white, X.vila + .2, .4); et(69, "Ele não queria ir", "roxo");
  white.faz(L(70), "pensa", "triste"); E.plano(L(70), [X.vila - 1.2, 1.4, 3], [X.vila + .2, 1.3, .4]); et(70, "Medo de parecer abandono", "vermelho");
  white.faz(L(71), "ombros", "neutro"); cb(L(71), fimL(71), [X.vila, 0, 1.6], ["aberto", "lado"]); et(71, "Acabou aceitando", "verde");
  white.faz(L(72), "aponta", "neutro"); white.gira(L(72), .9); E.plano(L(72), [X.vila + 3, 1.7, 4.2], [X.vila + 3.6, 1.4, .9]); et(72, "Um código", "laranja"); E.rotulo(L(72) + .3, fimL(72), poste87, "Um poste", { dy: 2.1, cor: "azul" });
  E.papel(L(73), fimL(74), (c, w, h, t) => { E.txt("O CÓDIGO COMBINADO", w / 2, 60, 42, "#14161c"); c.fillStyle = "#8a6a44"; M.rr(c, 70, 120, w - 140, 110, 14); c.fill(); E.txt("NOME DO DESTINO", w / 2, 178, 46, "#f1dcb0"); E.txt("= MUDAMOS PRA LÁ, TUDO BEM", w / 2, 280, 32, "#22833e", 900); if (t > L(74)) { const k = back(seg(t, L(74), L(74) + .3)); c.save(); c.translate(0, 220); c.globalAlpha = clamp(k); c.fillStyle = "#8a6a44"; M.rr(c, 70, 120, w - 140, 110, 14); c.fill(); E.txt("NOME DO DESTINO  ✝", w / 2, 178, 46, "#f1dcb0"); E.txt("= SAÍMOS POR PERIGO", w / 2, 280, 32, "#d62839", 900); c.restore(); } }, { w: 860, h: 640 });
  E.etq(P(74, "cruz") - .1, fimL(74), "Guarda esse detalhe: a cruz", "vermelho", { y: H * .06 });
  ap(eleanor, L(75), fimL(77), X.porto + .5, -1.4, .2, "segura", "triste"); colo.push([L(75), fimL(77), eleanor]); ap(white, L(75), fimL(77), X.porto - 2, -3.6, 3.4, "acena", "triste"); white.vai(L(75) + 1.5, X.porto - 3, -4.6, 2);
  cb(L(75), fimL(77), [X.porto - .5, 0, -2], ["aberto", "close", "medio", "lado"]); et(75, "Fim de agosto · White embarcou", "azul"); et(76, "A neta: poucos dias de vida", "roxo"); et(77, "“Volto em poucos meses”", "amarelo");
  // ================== CAP. 8 — A ARMADA (78–87) ==================
  E.capitulo(L(78), L(78) + 1.6, 8, "A Armada");
  ap(white, L(78) + 1.6, fimL(78), X.porto, -1, .2, "susto", "susto"); E.plano(L(78) + 1.6, [X.porto - 4, 3, 7], [X.porto, 1.3, -3]); E.etq(L(78) + 1.7, fimL(78), "Inglaterra se preparando pra guerra", "vermelho");
  E.tela(L(79), fimL(79), (c, t) => { E.txt("A INVENCÍVEL ARMADA", W / 2, H * .16, 64, "#f2b632"); for (let i = 0; i < 24; i++) { const q = back(seg(t, L(79) + .3 + i * .06, L(79) + .6 + i * .06)); if (q <= 0) continue; c.save(); c.translate(W * (.12 + (i % 8) * .108), H * (.38 + Math.floor(i / 8) * .17)); c.scale(q, q); E.emoji("⛵", 0, 0, 80); c.restore(); } E.txt("Filipe II, da Espanha", W / 2, H * .9, 44, "#fff", 800); });
  ap(rainha, L(80), fimL(81), X.londres + 2, -2.2, 0, "aponta", "bravo"); E.plano(L(80), [X.londres + 2.3, 1.5, .6], [X.londres + 2, 1.35, -2.2]); et(80, "Navios grandes: proibidos", "vermelho");
  ap(white, L(81), fimL(81), X.londres - 1, .6, .4, "ombros", "triste"); E.plano(L(81), [X.londres - .7, 1.5, 3.2], [X.londres - 1, 1.35, .6]); et(81, "Nada pessoal", "amarelo");
  const navPeq = [nav(X.mar - 6, -1, .8), nav(X.mar - 2, -4, .75)]; passo(t => { const on = t >= L(82) && t < fimL(84); navPeq.forEach((g, i) => { g.visible = on; if (on) g.position.x = X.mar - 8 + i * 4 + (t - L(82)) * .6; }); navMar.visible = !on; navMar2.visible = !on; });
  cb(L(82), fimL(82), t => [X.mar - 5 + (t - L(82)) * .6, 0, -2.5], ["aberto", "lado"], { esc: 1.8 }); et(82, "1588 · dois navios pequenos", "azul");
  E.tela(L(83), fimL(84), (c, t) => { E.emoji("🏴‍☠️", W * .3, H * .42, 180); E.txt("ATACAR OUTROS BARCOS", W * .3, H * .7, 44, "#fff"); if (t > L(84)) { const q = back(seg(t, L(84), L(84) + .3)); c.save(); c.translate(W * .7, H * .42); c.scale(q, q); E.emoji("💥", 0, 0, 180); E.txt("PERDERAM A BRIGA", 0, H * .28, 44, "#ee3148"); c.restore(); } });
  E.tela(L(85), fimL(85), (c, t) => { E.txt("1588", W / 2, H * .35, 120, "#f2b632"); E.txt("A ARMADA FOI DERROTADA", W / 2, H * .6, 64, "#fff"); });
  E.anos(L(86), fimL(86), 1588, 1590);
  ap(eleanor, L(87), fimL(87), X.vila - .4, 1.4, .2, "segura", "triste"); colo.push([L(87), fimL(87), eleanor]); colonos.forEach((b, i) => ap(b, L(87), fimL(87), X.vila - 4 + i * 1.2, 1 + (i % 2) * .8, 3.14, "parado", "triste"));
  cb(L(87), fimL(87), [X.vila, 0, 1], ["costas", "aberto", "alto"], { esc: 1.3 }); et(87, "Do outro lado: esperando", "roxo");
  // ================== CAP. 9 — A VOLTA (88–101) ==================
  E.capitulo(L(88), fimL(88), 9, "A volta");
  ap(white, L(89), fimL(89), X.mar - 1, -2, 1.6, "parado", "neutro"); sobe(white, L(89), fimL(89), () => 1.05 + navMar.position.y); passo(t => { if (t >= L(89) && t < fimL(89)) white.g.position.x = navMar.position.x - 1; });
  cb(L(89), fimL(89), [X.mar, 1, -2], ["aberto", "lado", "alto"], { esc: 1.6 }); et(89, "De carona · caçando tesouro", "amarelo");
  ap(white, L(90), fimL(93), X.praia - 1, 2.2, 3.4, "parado", "neutro"); mar1.forEach((b, i) => ap(b, L(90), fimL(93), X.praia + .5 + i * 1.2, 2.6 + i * .3, 3.2, "parado", "neutro"));
  E.plano(L(90), [X.praia + 2, 2.6, 8], [X.praia - 2, 1, -6]); et(90, "15 de agosto de 1590", "azul");
  white.faz(L(91), "aponta", "feliz"); white.gira(L(91), 2.6); E.plano(L(91), [X.praia - .2, 1.5, 4.8], [X.praia - 1, 1.35, 2.2]); et(91, "Esperança", "verde");
  E.plano(L(92), [X.praia + 3, 1.4, 6], [X.praia - 8, 5, -3]); et(92, "Fumaça", "amarelo");
  white.faz(L(93), "comemora", "feliz"); cb(L(93), fimL(93), [X.praia, 0, 2.5], ["close", "aberto"]); et(93, "Alguém estava lá", "verde");
  E.plano(L(94), [X.praia - 8, 3, 6], [X.praia - 8, 1, -3]); et(94, "Ninguém", "vermelho");
  E.plano(L(95), [X.praia + 5, 2, 4], [X.praia + 1, .3, -7]); et(95, "17 de agosto", "azul");
  E.plano(L(96), [X.praia + 3.5, 1.2, -1.5], [X.praia + 1, .3, -7], { tremor: .08 }); et(96, "Ondas fortes", "vermelho"); M.som(L(96) + .8, "tum", .7);
  frase(L(97), fimL(97), "7 HOMENS MORRERAM AFOGADOS", "entre eles o capitão Edward Spicer", { emoji: "🕯️" });
  ap(white, L(98), fimL(101), X.vila90 - 6, 4, 2.4, "parado", "neutro"); mar1.forEach((b, i) => ap(b, L(98), fimL(101), X.vila90 - 7.5 + i * .9, 4.8 + i * .4, 2.6, "parado", "neutro"));
  cb(L(98), fimL(99), [X.vila90 - 6, 0, 4.3], ["lado", "costas", "medio"]); et(98, "Já era noite", "azul"); et(99, "Uma fogueira", "amarelo");
  mar1[1].faz(L(100), "segura", "feliz"); cb(L(100), fimL(100), [X.vila90 - 6.5, 0, 4.6], ["aberto", "lado"], { esc: 1.3 }); E.etq(L(100) + .1, fimL(100), "🎺 Canções inglesas", "verde");
  M.camada((c, t) => { if (t < L(100) + .3 || t >= fimL(100)) return; for (let i = 0; i < 6; i++) { const u = ((t - L(100)) * .4 + i / 6) % 1; c.globalAlpha = 1 - u; E.emoji(i % 2 ? "🎵" : "🎶", W * (.3 + i * .08) + Math.sin(t * 2 + i) * 30, H * (.75 - u * .5), 70); } c.globalAlpha = 1; });
  white.faz(L(101), "triste", "triste"); E.plano(L(101), [X.vila90 - 5.6, 1.5, 6.4], [X.vila90 - 6, 1.35, 4]); et(101, "Ninguém respondeu", "vermelho");
  // ================== CAP. 10 — A PALAVRA NO POSTE (102–127) ==================
  E.capitulo(L(102), L(102) + 1.6, 10, "A palavra no poste");
  ap(white, L(102) + 1.6, fimL(127), X.vila90 - 5, 3, 1.2, "parado", "neutro"); mar1.forEach((b, i) => ap(b, L(102) + 1.6, fimL(121), X.vila90 - 6.5 + i * .8, 3.8 + i * .3, 1.2, "parado", "neutro"));
  E.plano(L(102) + 1.6, [X.vila90 - 9, 4, 10], [X.vila90 - 4, 1, 0]); E.etq(L(102) + 1.7, fimL(102), "18 de agosto de 1590", "azul");
  E.tela(L(103), fimL(104), (c, t) => { E.emoji("🎂", W / 2, H * .38, 200); E.txt("3 ANOS", W / 2, H * .64, 110, "#f2b632"); if (t > L(104)) E.txt("ANIVERSÁRIO DE VIRGINIA DARE", W / 2, H * .8, 56, "#fff"); }, { som: "tristeza" });
  E.plano(L(105), [X.vila90 - 2, 3.2, 6.5], [X.vila90 - .5, 0, 2.2]); et(105, "Pegadas de pés descalços", "amarelo");
  white.vai(L(106), X.vila90 - 7.2, 1.2, 2.5); E.plano(L(106), [X.vila90 - 5, 2, 4], [X.vila90 - 8, 2, -1]); et(106, "Uma árvore no barranco", "verde");
  E.plano(L(107), [X.vila90 - 7.9, 2.05, 1.4], [X.vila90 - 8, 2, -1]); E.etq(L(107) + .1, fimL(107), "C · R · O", "vermelho", { y: H * .88 }); M.som(L(107), "tum", .8);
  white.faz(L(108), "pensa", "neutro"); white.gira(L(108), .3); E.plano(L(108), [X.vila90 - 6.8, 1.5, 3.8], [X.vila90 - 7.2, 1.35, 1.2]); et(108, "O código dele mesmo", "roxo");
  white.vai(L(109), X.vila90 + 1.5, 2.2, 4); cb(L(109), fimL(109), mov(X.vila90 - 7.2, X.vila90 + 1.5, L(109), 4, 2.2), ["costas", "lado"]); et(109, "Até a vila", "azul");
  E.plano(L(110), [X.vila90 + 2, 6, 6], [X.vila90 + 2, 0, -3.5]); et(110, "As casas não estavam lá", "vermelho");
  E.tela(L(111), fimL(112), (c, t) => { const q1 = back(seg(t, L(111), L(111) + .3)); if (q1 > 0) { c.save(); c.translate(W * .3, H * .48); c.scale(q1, q1); E.emoji("🔥", 0, -40, 180); c.strokeStyle = "#ee3148"; c.lineWidth = 16; c.beginPath(); c.moveTo(-110, -150); c.lineTo(110, 70); c.stroke(); E.txt("QUEIMADAS? NÃO", 0, 150, 46, "#fff"); c.restore(); } const q2 = back(seg(t, L(112), L(112) + .3)); if (q2 > 0) { c.save(); c.translate(W * .7, H * .48); c.scale(q2, q2); E.emoji("🪵", 0, -40, 180); E.txt("DESMONTADAS", 0, 150, 46, "#22b35e"); c.restore(); } });
  cb(L(113), fimL(113), [X.vila90 + 2, 0, -3.5], ["alto", "aberto", "lado"], { esc: 1.6 }); et(113, "Uma paliçada nova", "amarelo");
  white.vai(L(114) - .5, posteC.position.x - .9, posteC.position.z + 1.6, .5); white.gira(L(114), .3);
  E.plano(L(114), [posteC.position.x + 1.5, 1.7, posteC.position.z + 3.4], [posteC.position.x - .3, 1.6, posteC.position.z]); E.etq(P(114, "Croatoan") - .2, fimL(114), "Croatoan", "vermelho");
  E.plano(L(115), [posteC.position.x + .1, 1.95, posteC.position.z + 1.9], [posteC.position.x, 1.9, posteC.position.z]); E.anel(L(115) + .1, fimL(116), { cab: posteC.children[1] }, 200); et(115, "Sem nenhuma cruz", "verde"); et(116, "Nenhum sinal de perigo", "verde");
  white.vai(L(117), X.vila90 + 1.2, -1.6, 2); cb(L(117), fimL(117), [X.vila90 + 1.5, 0, -2], ["medio", "lado"]); et(117, "White procurou mais", "azul");
  white.faz(L(118), "susto", "susto"); E.plano(L(118), [X.vila90 + 3, 2.2, .6], [X.vila90 + 2, .3, -3.2]); et(118, "5 baús desenterrados", "amarelo");
  white.faz(L(119), "triste", "triste"); E.plano(L(119), [X.vila90 + 1.5, 1.5, .8], [X.vila90 + 1.2, 1.35, -1.6]); et(119, "Três eram dele", "roxo");
  lista(L(120), fimL(120), "O QUE ELE ACHOU", [["📚", "LIVROS RASGADOS", L(120)], ["🗺️", "MAPAS ESTRAGADOS PELA CHUVA", P(120, "mapas")], ["🛡️", "ARMADURA ENFERRUJADA", P(120, "armadura")]]);
  E.plano(L(121), [X.vila90 + 1.4, 1.4, .4], [X.vila90 + 1.2, 1.3, -1.6]); E.foco(L(121) + .3, fimL(121), 3); et(121, "Três anos tentando voltar", "azul");
  white.faz(L(122), "comemora", "feliz"); E.plano(L(122), [X.vila90 + 1.6, 1.5, 1.2], [X.vila90 + 1.2, 1.35, -1.6]); et(122, "Mesmo assim: feliz", "verde");
  E.mapa(L(123), fimL(124), [{ ...PT.roa, x: .45, y: .4, terra: terraCosta }, { x: .66, y: .72, nome: "CROATOAN", cor: "#22b35e", terra: ilhas, de: L(123) + .4 }], [[0, 1, L(124) - .2, L(124) + 1.2]], { titulo: "A ilha do aliado Manteo" });
  E.tela(L(125), fimL(126), (c, t) => { c.fillStyle = "#8a6a44"; M.rr(c, W / 2 - 420, H * .3, 840, 160, 20); c.fill(); E.txt("CROATOAN", W / 2, H * .3 + 84, 96, "#f1dcb0"); const q = back(seg(t, L(125) + .2, L(125) + .5)); c.save(); c.translate(W / 2 + 500, H * .38); c.scale(q, q); c.fillStyle = "#22b35e"; c.beginPath(); c.arc(0, 0, 60, 0, 7); c.fill(); E.txt("✓", 0, 4, 80, "#fff"); c.restore(); E.txt("SEM CRUZ", W / 2, H * .62, 70, "#22b35e"); if (t > L(126)) E.txt("= SAÍRAM EM PAZ", W / 2, H * .76, 60, "#fff"); });
  white.faz(L(127), "pensa", "neutro"); E.plano(L(127), [X.vila90 - 6, 3, 8], [X.vila90 + 1, 1.2, -1.6]); et(127, "Ou era o que ele queria acreditar", "roxo");
  // ================== CAP. 11 — A TEMPESTADE (128–141) ==================
  E.mapa(L(128), fimL(129), [{ ...PT.roa, x: .45, y: .4, terra: terraCosta }, { x: .66, y: .72, nome: "CROATOAN", cor: "#22b35e", terra: ilhas, de: L(128) + .4 }], [[0, 1, L(128) + .3, L(128) + 1.6]], { titulo: "Uns 80 km ao sul" });
  E.capitulo(L(130), L(130) + 1.6, 11, "A tempestade");
  cb(L(130) + 1.6, fimL(130), [X.mar, 1, -2], ["aberto", "lado"], { esc: 1.8 }); M.som(L(130) + 1.8, "trovao", .9); M.clarao(L(130) + 2, .5);
  passo(t => { ancoras.forEach((g, i) => { const a = L(131) + i * .7, k = seg(t, a, a + .6); g.visible = t >= L(131) && t < fimL(132) && i < 3; g.position.set(X.mar - 3 + i * .9, lerp(1.2, -1.2, k), 1.3); }); });
  E.plano(L(131), [X.mar - 1, 1.2, 5.2], [X.mar - 2, .4, 1], { tremor: .12 }); et(131, "As âncoras se foram", "vermelho");
  E.tela(L(132), fimL(132), (c, t) => { for (let i = 0; i < 4; i++) { E.emoji("⚓", W * (.26 + i * .16), H * .45, 140); if (i < 3 && t > L(132) + .3 + i * .3) { c.strokeStyle = "#ee3148"; c.lineWidth = 14; c.beginPath(); c.moveTo(W * (.26 + i * .16) - 70, H * .45 - 70); c.lineTo(W * (.26 + i * .16) + 70, H * .45 + 70); c.stroke(); } } E.txt("SOBROU 1 DE 4", W / 2, H * .78, 70, "#fff"); });
  mar1.forEach((b, i) => ap(b, L(133), fimL(133), X.mar - 1.2 + i * 1, -2, .2, "cruza", "bravo")); mar1.forEach(b => sobe(b, L(133), fimL(133), () => 1.05 + navMar.position.y)); E.plano(L(133), [X.mar - .2, 2.6, 2.6], [X.mar - .2, 2.2, -2], { tremor: .06 }); et(133, "Os marinheiros se recusaram", "vermelho");
  E.mapa(L(134), fimL(135), [{ ...PT.roa }, { x: .3, y: .7, nome: "CARIBE", cor: "#22b35e", de: L(134) + .3 }, { ...PT.acores, de: P(135, "Acores") - .2 }, { ...PT.ing, so: [0, 0] }], [[0, 1, L(134) + .2, L(134) + 1.5], [1, 2, L(135) + .2, P(135, "Acores")]], { titulo: "Empurrados pela tempestade" });
  ap(fern, L(136), fimL(137), X.forte + 1, 1.4, .2, "acena", "feliz"); sepia(L(136), fimL(137)); E.plano(L(136), [X.forte + 1.3, 1.5, 4], [X.forte + 1, 1.35, 1.4]); et(136, "Lembra dele?", "roxo"); E.etq(L(137) + .1, fimL(137), "Os Açores: a terra de Simão Fernandes", "laranja");
  E.mapa(L(138), fimL(138), [{ ...PT.acores, terra: terraEu.map(([a, b]) => [a - .02, b + .3]) }, { ...PT.ing, de: L(138) + 1.2 }], [[0, 1, L(138) + .2, L(138) + 1.4]], { titulo: "De volta pra Inglaterra" });
  ap(white, L(139), fimL(141), X.londres - 1, .8, .5, "triste", "triste"); cb(L(139), fimL(140), [X.londres - 1, 0, .8], ["aberto", "close", "lado"]); et(139, "Nunca mais voltou à América", "vermelho"); et(140, "Nunca mais viu a filha e a neta", "roxo");
  E.papel(L(141), fimL(141), (c, w, h, t) => { E.txt("1593", w / 2, 70, 44, "#14161c"); c.fillStyle = "#c9ced6"; for (let i = 0; i < 5; i++) c.fillRect(60, 130 + i * 40, w - 120 - (i === 4 ? 200 : 0), 14); E.txt("“…entrego tudo a Deus”", w / 2, 380, 40, "#14161c", 800); E.txt("— John White", w / 2 + 120, 440, 30, "#14161c", 800); }, { w: 720, h: 500 });
  // ================== CAP. 12 — FATO OU TEORIA (142–163) ==================
  E.capitulo(L(142), fimL(143), 12, "Fato ou teoria");
  lista(L(144), fimL(148), "✅ O QUE É FATO", [["🪵", "CASAS DESMONTADAS COM CALMA", L(145)], ["⚰️", "NENHUM CORPO, NENHUM TÚMULO", L(146)], ["✝️", "CROATOAN ESCRITO · SEM CRUZ", L(147)], ["✍️", "SABIAM O CÓDIGO E TIVERAM TEMPO", L(148)]], { y0: .32, dy: .16, tam: 46 });
  E.tela(L(149), fimL(149), (c, t) => { E.txt("AS TEORIAS", W / 2, H * .45, 120, "#7a4df0"); E.txt("4 HIPÓTESES", W / 2, H * .62, 54, "#fff", 800); });
  E.tela(L(150), fimL(150), (c, t) => { E.txt("TEORIA 1", W / 2, H * .3, 60, "#7a4df0"); E.txt("MORTOS POR POVOS INDÍGENAS", W / 2, H * .5, 70, "#fff"); });
  E.mapa(L(151), fimL(151), [{ ...PT.roa, x: .45, y: .55, terra: terraCosta }, { x: .38, y: .2, nome: "JAMESTOWN · 1607", cor: "#2f7df6", de: L(151) + .6 }], [], { titulo: "Mais ao norte" });
  E.papel(L(152), fimL(153), (c, w, h, t) => { E.txt("SEGUNDO RELATOS DA ÉPOCA…", w / 2, 70, 36, "#14161c"); E.txt("O chefe Powhatan teria", w / 2, 170, 40, "#14161c", 800); E.txt("mandado matar um grupo", w / 2, 225, 40, "#14161c", 800); E.txt("de ingleses", w / 2, 280, 40, "#14161c", 800); if (t > L(153)) { const a = back(seg(t, L(153), L(153) + .3)); c.save(); c.translate(w / 2, 400); c.rotate(-.06); c.scale(a, a); c.strokeStyle = "#d62839"; c.lineWidth = 9; M.rr(c, -280, -45, 560, 90, 14); c.stroke(); E.txt("NENHUMA PROVA FÍSICA", 0, 4, 44, "#d62839"); c.restore(); } }, { w: 800, h: 500 });
  E.tela(L(154), fimL(154), (c, t) => { E.txt("TEORIA 2", W / 2, H * .3, 60, "#7a4df0"); E.txt("UM ATAQUE ESPANHOL", W / 2, H * .5, 80, "#fff"); });
  ap(mar1[0], L(155), fimL(156), X.vila90 + 1, 2, .2, "pensa", "neutro"); ap(mar1[2], L(155), fimL(156), X.vila90 + 2.5, 2.4, -.3, "ombros", "neutro"); tom(L(155), fimL(156), "rgba(180,40,40,.10)");
  cb(L(155), fimL(156), [X.vila90 + 1.7, 0, 2], ["aberto", "medio", "close", "lado"]); et(155, "Os espanhóis procuraram", "amarelo"); et(156, "1588 · nenhum inglês", "vermelho");
  E.tela(L(157), fimL(157), (c, t) => { E.txt("TEORIA 3", W / 2, H * .3, 60, "#7a4df0"); E.txt("A FOME", W / 2, H * .5, 100, "#fff"); });
  E.tela(L(158), fimL(159), (c, t) => { const f = seg(t, L(158) + .3, L(158) + 3); for (let i = 0; i < 12; i++) { c.strokeStyle = i === 3 && t > P(158, "seca") ? "#ee3148" : "#c9a46a"; c.lineWidth = i === 3 && t > P(158, "seca") ? 9 : 4; c.beginPath(); c.arc(W / 2, H * .45, 30 + i * 24 * f, 0, 7); c.stroke(); } E.txt("A PIOR SECA EM 800 ANOS", W / 2, H * .86, 60, "#fff"); }, { som: "vento" });
  E.tela(L(160), fimL(160), (c, t) => { E.txt("TEORIA 4", W / 2, H * .3, 60, "#7a4df0"); E.txt("A MAIS SIMPLES", W / 2, H * .5, 90, "#fff"); });
  colonos.forEach((b, i) => ap(b, L(161), fimL(163), X.croat - 3 + i * .9, 1 + (i % 2) * .7, .2, "parado", "feliz")); ap(manteo, L(161), fimL(163), X.croat + 4, .6, -.6, "acena", "feliz"); indios.slice(0, 2).forEach((b, i) => ap(b, L(161), fimL(163), X.croat + 5.2 + i, 1 + i * .4, -.6, "parado", "feliz"));
  cb(L(161), fimL(163), [X.croat + 1, 0, 1], ["aberto", "medio", "alto", "lado"], { esc: 1.4 }); et(161, "Fizeram o que escreveram", "verde"); et(162, "Foram para Croatoan", "verde"); et(163, "Pelo menos uma parte", "amarelo");
  // ================== CAP. 13 — AS PISTAS NA AREIA (164–177) ==================
  E.capitulo(L(164), fimL(164), 13, "As pistas na areia");
  ap(horton, L(165), fimL(171), X.escav - 1.6, .6, .4, "segura", "feliz"); arq.forEach((b, i) => ap(b, L(165), fimL(171), X.escav + 1 + i * 1.3, .2 + i * .5, -.4, "segura", "neutro"));
  cb(L(165), fimL(165), [X.escav, 0, 0], ["aberto", "alto", "medio"], { esc: 1.2 }); E.rotulo(P(165, "Horton") - .2, fimL(165), horton.cab, "Mark Horton", { dy: .7, lado: -1 }); et(165, "Desde 2013 · ilha de Hatteras", "azul");
  E.plano(L(166), [X.escav + 2, 3, 3], [X.escav, 0, -1.4]); et(166, "Objetos ingleses antigos", "amarelo");
  E.plano(L(167), [X.escav - .4, 1.3, .8], [X.escav - .8, 0, -1.2]); E.rotulo(L(167) + .2, fimL(167), acEsp, "Cabo de espada", { dy: .1 });
  E.plano(L(168), [X.escav + 1.4, 1.3, .2], [X.escav + .9, 0, -2]); E.rotulo(L(168) + .2, fimL(168), acCano, "Cano de arma", { dy: .1, cor: "vermelho" });
  E.plano(L(169), [X.escav + .6, 1.2, 1], [X.escav + .2, 0, -.6]); E.rotulo(L(169) + .2, fimL(169), acLousa, "Lousa e lápis", { dy: .1, cor: "azul" });
  ap(whiteJ, L(170), fimL(171), X.forte + 2.4, 1.2, -.5, "segura", "feliz"); sepia(L(170), fimL(171)); E.plano(L(170), [X.forte + 4.2, 1.8, 4], [X.forte + 2.9, 1.3, .9]); et(170, "Lembra do artista?", "roxo"); E.etq(L(171) + .1, fimL(171), "Pois é", "laranja", { y: H * .88 });
  E.tela(L(172), fimL(174), (c, t) => { E.txt("O PROBLEMA", W / 2, H * .15, 60, "#ee3148"); E.txt("ACHADOS JUNTO COM COISAS DE DÉCADAS DEPOIS", W / 2, H * .32, 44, "#fff", 800); if (t > L(174)) { const q = back(seg(t, L(174), L(174) + .3)); c.save(); c.translate(W / 2, H * .6); c.scale(q, q); c.fillStyle = "rgba(34,179,94,.25)"; M.rr(c, -760, -70, 700, 140, 20); c.fill(); E.txt("LEMBRANÇA DE FAMÍLIA?", -410, 4, 40, "#fff"); c.fillStyle = "rgba(122,77,240,.3)"; M.rr(c, 60, -70, 700, 140, 20); c.fill(); E.txt("TROCA COM OUTROS INGLESES?", 410, 4, 38, "#fff"); c.restore(); } });
  E.papel(L(175), fimL(177), (c, w, h, t) => { E.txt("JOHN LAWSON · EXPLORADOR", w / 2, 60, 36, "#14161c"); E.txt("sobre o povo de Hatteras:", w / 2, 120, 30, "#555", 800); const it = [["“Alguns antepassados", "eram brancos”", L(176)], ["“Sabiam falar", "num livro”", P(176, "livro")], ["“Olhos cinzentos”", "", L(177)]]; it.forEach(([a, b, s], i) => { const k = seg(t, s, s + .3); c.globalAlpha = k; E.txt(a, w / 2, 200 + i * 110, 40, "#14161c", 900); if (b) E.txt(b, w / 2, 245 + i * 110, 40, "#14161c", 900); c.globalAlpha = 1; }); }, { w: 820, h: 560 });
  // ================== CAP. 14 — O REMENDO NO MAPA (178–193) ==================
  E.capitulo(L(178), fimL(178), 14, "O remendo no mapa");
  const mapaW = (c, w, h, t, mostra = 0, luz = 0) => { c.fillStyle = luz ? "#fff6d6" : "#e9dcb8"; c.fillRect(0, 0, w, h); c.fillStyle = "#7fb3c9"; c.fillRect(0, 0, w * .62, h); c.fillStyle = "#d9c48f"; c.beginPath(); c.moveTo(w * .62, 0); c.lineTo(w, 0); c.lineTo(w, h); c.lineTo(w * .55, h); c.bezierCurveTo(w * .7, h * .7, w * .5, h * .5, w * .66, h * .3); c.closePath(); c.fill(); c.fillStyle = "#7fb3c9"; c.beginPath(); c.ellipse(w * .78, h * .42, w * .14, h * .05, 0, 0, 7); c.fill(); c.fillStyle = "#c9a46a"; [[.3, .4], [.36, .62], [.4, .8]].forEach(([a, b]) => { c.beginPath(); c.ellipse(w * a, h * b, 20, 8, 1.2, 0, 7); c.fill(); }); E.txt("ALBEMARLE", w * .78, h * .35, 26, "#2f4f7a", 800);
    c.fillStyle = luz ? "rgba(233,220,184,.45)" : "#e3d3a8"; c.fillRect(w * .86, h * .36, 110, 90); c.strokeStyle = "#a8925e"; c.lineWidth = 3; c.strokeRect(w * .86, h * .36, 110, 90);
    if (mostra > 0) { c.save(); c.globalAlpha = mostra; c.translate(w * .86 + 55, h * .36 + 45); c.fillStyle = "#d62839"; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 15 : 38, a = i / 10 * Math.PI * 2 - Math.PI / 2; i ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.restore(); } };
  E.papel(L(179), fimL(180), (c, w, h, t) => mapaW(c, w, h, t), { w: 1000, h: 620 }); E.etq(L(179) + .1, fimL(180), "O mapa de John White", "laranja", { y: H * .06 });
  E.papel(L(181), fimL(182), (c, w, h, t) => { mapaW(c, w, h, t); const k = .5 + .5 * Math.sin(t * 6); c.strokeStyle = `rgba(214,40,57,${k})`; c.lineWidth = 6; c.beginPath(); c.arc(w * .86 + 55, h * .36 + 45, 85, 0, 7); c.stroke(); }, { w: 1000, h: 620 }); et(182, "Remendos", "vermelho", { y: H * .06 });
  E.papel(L(183), fimL(185), (c, w, h, t) => { mapaW(c, w, h, t, seg(t, P(183, "forte") - .4, P(183, "forte") + .2), 1); if (t > L(184)) { c.strokeStyle = "#d62839"; c.setLineDash([14, 10]); c.lineWidth = 6; c.beginPath(); c.moveTo(w * .66, h * .45); c.lineTo(w * .86 + 55, h * .36 + 45); c.stroke(); c.setLineDash([]); E.txt("~80 KM", w * .76, h * .52, 34, "#d62839", 900); } }, { w: 1000, h: 620 }); M.som(P(183, "forte") - .2, "tcharam", .7); et(183, "O símbolo de um forte", "vermelho", { y: H * .06 }); et(185, "80 km terra adentro", "amarelo", { y: H * .06 });
  E.tela(L(186), fimL(188), (c, t) => { E.txt("POR QUE ESCONDER?", W / 2, H * .25, 80, "#fff"); if (t > L(187)) E.txt("talvez para os espanhóis não acharem", W / 2, H * .5, 50, "#f2b632", 800); if (t > L(188)) E.txt("NINGUÉM SABE", W / 2, H * .7, 70, "#ee3148"); });
  arq.forEach((b, i) => ap(b, L(189), fimL(191), X.sitio - 1.5 + i * 2.2, .4 + i * .3, i ? -.4 : .4, "segura", "feliz"));
  cb(L(189), fimL(189), [X.sitio, 0, 0], ["aberto", "alto"], { esc: 1.3 }); E.rotulo(L(189) + .5, fimL(189), placaX, "Sítio X", { dy: .3, cor: "verde" });
  E.plano(L(190), [X.sitio, 1.3, .6], [X.sitio, 0, -1.3]); E.rotulo(L(190) + .3, fimL(190), cacos[2], "Cerâmica inglesa", { dy: .05 }); et(190, "Fim do século 16", "azul");
  arq.forEach(b => b.faz(L(191), "comemora", "rindo")); cb(L(191), fimL(191), [X.sitio, 0, .4], ["medio", "lado"]); et(191, "2020 · prova de sobreviventes?", "verde");
  arq[1].faz(L(192), "ombros", "neutro"); E.plano(L(192), [X.sitio + 1.2, 1.5, 3.2], [X.sitio + .7, 1.35, .7]); et(192, "Nem todo mundo concorda", "roxo");
  E.tela(L(193), fimL(193), (c, t) => { E.emoji("🏺", W / 2, H * .4, 180); E.txt("PODE TER CHEGADO DEPOIS", W / 2, H * .68, 64, "#fff"); });
  // ================== CAP. 15 — O QUE A GENTE SABE (194–204) ==================
  E.capitulo(L(194), fimL(194), 15, "O que a gente sabe");
  E.mapa(L(195), fimL(198), [{ x: .45, y: .4, nome: "ROANOKE", terra: terraCosta }, { x: .66, y: .72, nome: "CROATOAN", cor: "#22b35e", terra: ilhas, de: L(197) }, { x: .2, y: .25, nome: "FORTE ESCONDIDO", cor: "#d62839", de: L(198) }], [[0, 1, L(197) + .2, L(197) + 1.6], [0, 2, L(198) + .2, L(198) + 1.6]], { titulo: "A colônia pode ter se dividido" });
  colonos.forEach((b, i) => ap(b, L(199), fimL(202), X.croat - 4 + i * 1.2, .6 + (i % 2) * .9, (rnd(i + 3) - .5) * .8, "parado", "feliz")); indios.forEach((b, i) => ap(b, L(199), fimL(202), X.croat - 3.4 + i * 1.6, 2 + (i % 2) * .5, (rnd(i + 8) - .5) * .8, "parado", "feliz")); ap(crianca, L(200), fimL(202), X.croat + .6, 2.8, 0, "acena", "rindo");
  cb(L(199), fimL(202), [X.croat, 0, 1.4], ["aberto", "medio", "alto", "close", "lado"], { esc: 1.3 }); et(199, "Se misturando com os povos dali", "verde"); et(200, "Casando · filhos · outra língua", "amarelo"); et(201, "Não desapareceram", "verde"); et(202, "Pararam de ser ingleses", "roxo");
  E.tela(L(203), fimL(204), (c, t) => { E.txt("AINDA É UMA HIPÓTESE", W / 2, H * .22, 70, "#7a4df0"); [["⚰️", "TÚMULO", L(204)], ["💀", "ESQUELETO", P(204, "esqueleto")], ["🧬", "DNA", P(204, "DNA")]].forEach(([e, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W * (.28 + i * .22), H * .55); c.scale(q, q); E.emoji(e, 0, 0, 120); E.txt(s, 0, 120, 44, "#fff"); c.strokeStyle = "#ee3148"; c.lineWidth = 12; c.beginPath(); c.moveTo(-80, -80); c.lineTo(80, 80); c.stroke(); c.restore(); }); });
  // ================== AS RESPOSTAS (205–216) ==================
  E.tela(L(205), fimL(211), (c, t) => { E.txt("AS RESPOSTAS", W / 2, H * .12, 56, "#f2b632"); [["1", "UM ENDEREÇO: A ILHA DO POVO AMIGO", L(207)], ["2", "A CRUZ ERA O SINAL DE PERIGO", L(209)], ["3", "UM FORTE ESCONDIDO A 80 KM", L(211)]].forEach(([n, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.34 + i * .2)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -800, -60, 1600, 120, 24); c.fill(); c.fillStyle = "#22b35e"; c.beginPath(); c.arc(-720, 0, 40, 0, 7); c.fill(); E.txt(n, -720, 4, 52, "#fff"); E.txt(s, 40, 4, 50, "#fff"); c.restore(); }); });
  [L(207), L(209), L(211)].forEach(a => M.som(a, "etiqueta", .6));
  ap(crianca, L(212), fimL(214), X.vila - .4, 1.6, .2, "parado", "neutro"); tom(L(212), fimL(214), "rgba(255,140,60,.14)");
  E.plano(L(212), [X.vila - .2, 1, 3.4], [X.vila - .4, .9, 1.6]); et(212, "E a Virginia Dare?", "roxo");
  E.plano(L(213), [X.vila - 6, 4, 9], [X.vila - .4, .8, 1.6]); et(213, "Ninguém sabe", "vermelho");
  E.tela(L(214), fimL(214), (c, t) => { E.emoji("🎂", W * .3, H * .45, 160); E.txt("3 ANOS", W * .3, H * .7, 56, "#f2b632"); E.emoji("🏚️", W * .7, H * .45, 160); E.txt("VILA VAZIA", W * .7, H * .7, 56, "#fff"); E.txt("18 DE AGOSTO DE 1590", W / 2, H * .88, 44, "#c9ced6", 800); });
  ap(white, L(215), fimL(219), X.vila90 - 1, 2.2, .2, "triste", "triste"); tom(L(215), fimL(219), "rgba(255,140,60,.14)");
  cb(L(215), fimL(216), [X.vila90 - 1, 0, 2.2], ["aberto", "close", "lado"]); et(215, "Guerra · piratas · tempestades", "amarelo"); et(216, "E mesmo assim, atrasado", "vermelho");
  E.plano(L(217), [posteC.position.x + 3, 2, posteC.position.z + 5], [posteC.position.x, 1.6, posteC.position.z]); et(217, "A parte mais triste", "roxo");
  E.plano(L(218), [posteC.position.x + .1, 1.95, posteC.position.z + 2], [posteC.position.x, 1.9, posteC.position.z]); et(218, "Eles deixaram o endereço", "verde");
  E.plano(L(219), [X.vila90 - 4, 9, 13], [X.vila90 + 1, 0, -3]); et(219, "Ninguém conseguiu ir até lá", "azul");
  ap(white, L(220), M.dur, X.vila90 - 1, 2.2, .1, "acena", "neutro"); E.plano(L(220), [X.vila90 - .7, 1.5, 4.6], [X.vila90 - 1, 1.35, 2.2]); E.etq(L(220) + .2, M.dur, "Deixa o like e se inscreve", "vermelho"); E.etq(P(220, "comentarios"), M.dur, "Pra onde você acha que eles foram?", "azul", { y: H * .88, tam: 36 });
  // ================== CAPA (depois do fim) ==================
  const TC = M.dur + .5; ap(white, TC, TC + 9, posteC.position.x - 1.9, posteC.position.z + 1.8, .5, "aponta", "susto");
  passo(t => { if (t < TC) return; white.g.rotation.y = .75; M.cam.position.set(posteC.position.x - 2.2, 1.9, posteC.position.z + 6.2); M.cam.lookAt(posteC.position.x - .9, 1.55, posteC.position.z + .6); });
}
