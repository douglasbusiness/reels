// Canal Emily Castro — VÍDEO LONGO horizontal: "O soldado que lutou 29 anos numa guerra que já tinha acabado" (Hiroo Onoda).
// Estilo "Longo" (ver GUIA-LONGOS.md). Fontes: Wikipedia (Hiroo Onoda), History Hit, Nippon.com, The Week, Campo Grande News/Correio do Estado (Terenos-MS).
// Tom respeitoso: as mortes na ilha aparecem só em telas de texto, sem cena de tiro.
import { longo } from "/longo.js";
export const cenario = "parque"; export const marca = "Emily Castro"; export const suave = true; export const formato = "horizontal";
export function montar(M) {
  const { L, F, P, U, THREE, add, caixa, cil, bola, cone, grupo, mat, passo, placa } = M, { seg, eo, io, back, lerp, rnd, clamp } = U, W = 1920, H = 1080; const E = longo(M);
  const fimL = i => i + 1 < M.tempos.linhas.length ? L(i + 1) : M.dur;
  // ===== mundo largo: chão maior, sem a cerca do parque, morros ao longo de tudo, sol que acompanha a câmera =====
  M.scene.children.filter(o => Math.abs(o.position.z + 6.92) < .06).forEach(o => o.visible = false);
  const chao = M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 120); chao.scale.x = 2.8; chao.material.color.set("#5fae4a");
  M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 2.6).visible = false;
  const sol = M.scene.children.find(o => o.isDirectionalLight); passo(() => { sol.position.x = M.cam.position.x - 7; sol.position.z = M.cam.position.z + 4; sol.target.position.set(M.cam.position.x + 2, 0, M.cam.position.z - 9); });
  for (let i = 0; i < 40; i++) { const m = add(new THREE.SphereGeometry(7 + rnd(i) * 4, 14, 8), ["#4f9a55", "#3f8a4e", "#5aa65a"][i % 3], -200 + i * 10.5, -3.5, -24 - (i % 2) * 6); m.scale.y = .8; m.castShadow = false; }
  for (let i = 0; i < 26; i++) { const g = grupo(-190 + i * 15, 9 + rnd(i) * 3, -30); [[0, 0, 1.3], [1.3, -.2, 1], [-1.3, -.25, .9]].forEach(([x, y, r]) => { const m = add(bola(r, 1), new THREE.MeshLambertMaterial({ color: "#fff", emissive: "#8fa8bb", flatShading: true }), x, y, 0, g); m.castShadow = false; }); }

  // ===== peças =====
  const palmeira = (x, z, s = 1, i = 0) => { const g = grupo(x, 0, z); g.scale.setScalar(s); g.rotation.y = i; for (let k = 0; k < 6; k++) add(cil(.13 - k * .01, .15 - k * .01, .7, 7), "#8a6a44", Math.sin(k * .35) * .25 * k / 3, .35 + k * .62, 0, g); for (let k = 0; k < 7; k++) { const f = add(cone(.28, 2.1, 4), ["#2f8a3a", "#3fa34d"][k % 2], 0, 3.9, 0, g); f.scale.z = .25; f.rotation.set(0, k * .9, 1.85); f.position.x = Math.cos(k * .9) * .2; } return g; };
  const moita = (x, z, s = 1, cor = "#3d9446") => { const g = grupo(x, 0, z); g.scale.setScalar(s); [[0, .4, 0, .55], [.45, .3, .1, .42], [-.42, .32, -.05, .4]].forEach(([a, b, d, r]) => add(bola(r, 1), cor, a, b, d, g)); return g; };
  const arvore = (x, z, s = 1, cor = "#3fa34d") => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(cil(.15, .22, 1.8, 7), "#7a5232", 0, .9, 0, g); add(bola(1.1, 1), cor, 0, 2.5, 0, g); add(bola(.75, 1), cor, .7, 2.2, .2, g); add(bola(.7, 1), cor, -.66, 2.25, -.1, g); return g; };
  const casaPalha = (x, z, s = 1, gira = 0) => { const g = grupo(x, 0, z); g.scale.setScalar(s); g.rotation.y = gira; [[-.8, -.6], [.8, -.6], [-.8, .6], [.8, .6]].forEach(([a, b]) => add(cil(.06, .06, .8, 6), "#6b4a2a", a, .4, b, g)); add(caixa(1.9, 1.1, 1.5, .03), "#c9a46a", 0, 1.35, 0, g); const t = add(cone(1.55, 1.1, 4), "#a8863e", 0, 2.45, 0, g); t.rotation.y = Math.PI / 4; t.scale.z = .85; add(caixa(.45, .7, .05, .02), "#5a3a1a", 0, 1.2, .76, g); return g; };
  const casaJp = (x, z, s = 1) => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(caixa(3, 1.6, 2.2, .04), "#efe6d2", 0, .8, 0, g); [-1, 0, 1].forEach(a => add(caixa(.08, 1.6, 2.24, .02), "#5a3a22", a, .8, 0, g)); add(caixa(2.4, .9, .06, .02), "#d8c9a8", 0, .9, 1.11, g); const t = add(cone(2.6, 1.2, 4), "#2f3440", 0, 2.2, 0, g); t.rotation.y = Math.PI / 4; t.scale.set(1.25, 1, .95); return g; };
  const placaTexto = (txt, w, h, fundo = "#14213d", cor = "#fff") => placa(w, h, (c, a, b) => { c.fillStyle = fundo; M.rr(c, 0, 0, a, b, 30); c.fill(); c.fillStyle = cor; c.textAlign = "center"; c.textBaseline = "middle"; let f = b * .55; c.font = `900 ${f}px Montserrat`; while (c.measureText(txt).width > a * .9) { f--; c.font = `900 ${f}px Montserrat`; } c.fillText(txt, a / 2, b / 2 + 4); });
  const vaca = (x, z, gira = 0, cor = "#f4f1e8") => { const g = grupo(x, 0, z); g.rotation.y = gira; add(caixa(1.3, .7, .6, .2), cor, 0, .85, 0, g); add(caixa(.35, .25, .3, .05), "#2b2b2b", .2, .95, .29, g); add(caixa(.45, .42, .38, .12), cor, .8, 1.05, 0, g); add(caixa(.18, .14, .3, .05), "#e8a0a0", 1.04, .95, 0, g); [[-.45, -.2], [-.45, .2], [.45, -.2], [.45, .2]].forEach(([a, b]) => add(cil(.07, .06, .55, 6), cor, a, .3, b, g)); [-1, 1].forEach(s => add(cone(.05, .2, 5), "#e8dcc0", .82, 1.32, s * .14, g)); return g; };
  const fogueira = (x, z) => { const g = grupo(x, 0, z); for (let i = 0; i < 5; i++) { const m = add(cil(.05, .05, .6, 5), "#5a3a1a", 0, .08, 0, g); m.rotation.set(Math.PI / 2, i * 1.2, 0); } const fs = [0, 1, 2].map(i => { const m = add(cone(.18 - i * .04, .5 - i * .1, 6), new THREE.MeshBasicMaterial({ color: ["#ff7a1a", "#ffb02e", "#ffe27a"][i] }), 0, .3, 0, g); m.castShadow = false; return m; }); const luz = new THREE.PointLight("#ffa040", 4, 6, 1.6); luz.position.set(0, .8, 0); g.add(luz); passo(t => fs.forEach((m, i) => { m.scale.set(1 + Math.sin(t * 13 + i) * .12, 1 + Math.sin(t * 9 + i * 2) * .22, 1); })); return g; };
  const aviao = (cor = "#c9ced6") => { const g = grupo(0, -50, 0); const m = mat(cor); add(M.capsula(.35, 3), m, 0, 0, 0, g).rotation.z = Math.PI / 2; add(caixa(1.2, .08, 5, .03), m, 0, 0, 0, g); add(caixa(.6, .06, 1.8, .02), m, -1.7, .1, 0, g); add(caixa(.6, .9, .06, .02), m, -1.75, .5, 0, g); return g; };
  const chuvaDePapel = (t0, x, z, n = 40, cor = "#fbf7ea", dur = 7) => { const ps = []; for (let i = 0; i < n; i++) { const m = add(new THREE.PlaneGeometry(.32, .22), new THREE.MeshLambertMaterial({ color: cor, side: THREE.DoubleSide }), 0, -9, 0); m.castShadow = false; ps.push([m, x + (rnd(i) - .5) * 9, z + (rnd(i + 3) - .5) * 5, rnd(i + 7) * dur * .6, .9 + rnd(i + 11) * .6]); } passo(t => ps.forEach(([m, px, pz, d, v], i) => { const u = t - t0 - d; const on = u > 0 && t < t0 + dur + 3; m.visible = on; if (!on) return; const y = Math.max(.03, 8 - u * v * 1.6); m.position.set(px + Math.sin(u * 2 + i) * .5, y, pz + Math.cos(u * 1.7 + i) * .3); if (y > .05) m.rotation.set(u * 2 + i, u * 1.3, u); else m.rotation.set(-Math.PI / 2, 0, i); })); };

  // ===== lugares (todos ao longo do eixo x) =====
  const X = { selva: 0, praia: 34, pista: -34, vila: 64, japao: -64, nakano: -94, toquio: -124, livraria: -152, palacio: 94, fazenda: 124, escola: 154, festa: -178 };
  // SELVA (acampamento)
  [[-6, -2.5, 1.1], [-4.2, -3.8, 1.3], [5.5, -2.8, 1.2], [3.4, -4.2, 1.4], [-7.5, .5, 1.2], [7.6, 1, 1.1], [-1.5, -5, 1.5], [1.8, -6.2, 1.2], [8.5, -5, 1.3], [-9, -4.5, 1.4]].forEach(([x, z, s], i) => palmeira(x, z, s, i));
  [[-3, -1.6], [2.6, -1.5], [-5, 1.6], [5, 2], [0, -3.1], [-2, -3.4], [6.5, -1]].forEach(([x, z], i) => moita(x, z, .9 + rnd(i) * .5));
  const abrigo = grupo(-1.2, 0, -1.2); [[-.9, 0], [.9, 0]].forEach(([a]) => add(cil(.05, .05, 1.4, 5), "#6b4a2a", a, .7, .5, abrigo)); const tl = add(caixa(2.2, .06, 1.6, .02), "#4f8a3a", 0, 1.3, 0, abrigo); tl.rotation.x = .45;
  fogueira(.9, .6);
  // PRAIA / PÍER
  const areia = add(new THREE.PlaneGeometry(26, 30), "#e9d29a", X.praia, .01, -2); areia.rotation.x = -Math.PI / 2; areia.castShadow = false;
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(40, 30, 40, 20), new THREE.MeshPhongMaterial({ color: "#1f7fbf", specular: "#9fd0f0", shininess: 60, flatShading: true })); mar.rotation.x = -Math.PI / 2; mar.position.set(X.praia, .04, -19); M.scene.add(mar); passo(t => { const p = mar.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * .8 + t * 1.5) * .06 + Math.sin(p.getY(i) * 1.1 - t) * .05); p.needsUpdate = true; });
  const pier = grupo(X.praia + 4, 0, -5); add(caixa(1.6, .12, 9, .02), "#8a6a44", 0, .45, -4, pier); for (let k = 0; k < 5; k++) [-1, 1].forEach(s => add(cil(.07, .07, .9, 6), "#5a3a1a", s * .7, .2, -k * 2, pier));
  const navios = [0, 1, 2].map(i => { const g = grupo(X.praia - 8 + i * 7, 0, -26); add(caixa(5, 1, 1.5, .1), "#6b7280", 0, .4, 0, g); add(caixa(1.4, 1.2, 1, .05), "#8d96a5", .5, 1.4, 0, g); add(cil(.12, .12, 1.4, 6), "#4a4f5a", .5, 2.6, 0, g); return g; });
  passo(t => navios.forEach((g, i) => { const k = eo(seg(t, L(27) - .2, L(27) + 3)); g.position.z = lerp(-28, -15 - i, k); g.visible = t > L(27) - .3 && t < fimL(28); }));
  palmeira(X.praia - 9, 1, 1.2); palmeira(X.praia + 9, 2, 1.3, 2); palmeira(X.praia - 11, -3, 1.1, 1);
  // PISTA DE POUSO
  const pista = add(new THREE.PlaneGeometry(30, 3.2), "#6f7480", X.pista, .02, -3); pista.rotation.x = -Math.PI / 2; pista.castShadow = false; for (let k = 0; k < 12; k++) { const f = add(new THREE.PlaneGeometry(1.2, .14), "#f4f1e8", X.pista - 13 + k * 2.4, .03, -3); f.rotation.x = -Math.PI / 2; f.castShadow = false; }
  const aviaoPista = aviao("#9aa3ae"); aviaoPista.position.set(X.pista + 4, 1, -3); aviaoPista.rotation.y = .2;
  moita(X.pista - 6, 1.5, 1.2); palmeira(X.pista + 9, 1.5, 1.2); palmeira(X.pista - 10, -7, 1.3);
  // VILA FILIPINA
  [[-3, -3, .3], [2.5, -3.5, -.2], [6, -1.5, -.6], [-6.5, -1, .5]].forEach(([x, z, r]) => casaPalha(X.vila + x, z, 1.2, r));
  const arrozes = [[-1, 1.2], [.4, 1.5], [1.6, 1]].map(([x, z]) => add(cone(.7, 1.1, 10), "#d9b44a", X.vila + x, .55, z));
  vaca(X.vila + 4.5, 2, -.6, "#8a5a34"); palmeira(X.vila - 9, 1, 1.2); palmeira(X.vila + 9.5, 0, 1.2, 2); moita(X.vila + 7, 3, 1);
  const fogoVila = grupo(X.vila, 0, 1.3); const chamas = []; for (let i = 0; i < 16; i++) { const m = add(cone(.22, .8, 6), new THREE.MeshBasicMaterial({ color: ["#ff6a1a", "#ffb02e", "#ffd23f"][i % 3] }), (rnd(i) - .5) * 3.2, .4, (rnd(i + 4) - .5) * 1.2, fogoVila); m.castShadow = false; chamas.push(m); }
  const fumaca = []; for (let i = 0; i < 22; i++) { const m = add(bola(.5 + rnd(i) * .5, 1), new THREE.MeshLambertMaterial({ color: "#6b6b6b", transparent: true, opacity: .7 }), 0, 0, 0, fogoVila); m.castShadow = false; fumaca.push(m); }
  const luzFogo = new THREE.PointLight("#ff8a30", 0, 12, 1.4); luzFogo.position.set(0, 2, 1); fogoVila.add(luzFogo);
  passo(t => { const on = t > L(80) + .8 && t < fimL(81); fogoVila.visible = on; luzFogo.intensity = on ? 9 + Math.sin(t * 17) * 2 : 0; arrozes.forEach(a => a.material.color.set(on ? "#3a2a1a" : "#d9b44a")); if (!on) return; chamas.forEach((m, i) => m.scale.set(1, 1 + Math.sin(t * 11 + i) * .35, 1)); fumaca.forEach((m, i) => { const u = ((t * .25 + i / 22) % 1); m.position.set((rnd(i) - .5) * 2 + u * 1.5, .8 + u * 9, (rnd(i + 2) - .5)); m.scale.setScalar(.6 + u * 1.6); }); });
  // JAPÃO 1922 (vila com casa, cerejeira e portal)
  casaJp(X.japao - 2.5, -3); casaJp(X.japao + 4, -4.5, .9);
  const cerej = grupo(X.japao + 2.2, 0, -1.2); add(cil(.14, .2, 1.6, 7), "#5a3a2a", 0, .8, 0, cerej); [[0, 2.2, 0, .95], [.7, 2, .2, .65], [-.7, 2, -.1, .7]].forEach(([a, b, d, r]) => add(bola(r, 1), "#f6b3c8", a, b, d, cerej));
  const torii = grupo(X.japao - 7, 0, -1.5); [-1, 1].forEach(s => add(cil(.12, .14, 2.6, 8), "#d6332b", s * 1.1, 1.3, 0, torii)); add(caixa(3.2, .18, .3, .04), "#d6332b", 0, 2.55, 0, torii); add(caixa(3.6, .16, .34, .04), "#222", 0, 2.78, 0, torii); add(caixa(2.4, .12, .2, .03), "#d6332b", 0, 2.1, 0, torii);
  // ESCOLA NAKANO (prédio, alvos, moitas)
  { const g = grupo(X.nakano, 0, -4.5); add(caixa(7, 2.6, 2.5, .05), "#b9b1a0", 0, 1.3, 0, g); for (let k = -3; k <= 3; k++) add(caixa(.5, .6, .06, .02), "#4a5d8a", k * .95, 1.5, 1.26, g); const p = placaTexto("ESCOLA NAKANO", 3.6, .6); p.position.set(0, 2.25, 1.28); g.add(p); }
  [-3, 0, 3].forEach((x, i) => { const g = grupo(X.nakano + x, 0, -1.2); add(cil(.04, .04, 1, 5), "#5a3a1a", 0, .5, 0, g); [0, 1, 2].forEach(k => { const d = add(cil(.45 - k * .15, .45 - k * .15, .04 + k * .01, 20), k % 2 ? "#fff" : "#d62839", 0, 1.2, k * .012, g); d.rotation.x = Math.PI / 2; }); });
  moita(X.nakano - 1.6, 1, 1.1, "#2f7f3a"); moita(X.nakano + 2, 1.8, .9, "#2f7f3a");
  // TÓQUIO (prédios, carros, multidão)
  const cinza = add(new THREE.PlaneGeometry(30, 16), "#8a909a", X.toquio, .015, -1); cinza.rotation.x = -Math.PI / 2; cinza.castShadow = false;
  for (let i = 0; i < 9; i++) { const h = 4 + rnd(i + 30) * 7, g = grupo(X.toquio - 12 + i * 3, 0, -8 - (i % 2) * 1.5); add(new THREE.BoxGeometry(2.6, h, 2), ["#6f86b8", "#8a9fca", "#c9ced6"][i % 3], 0, h / 2, 0, g); for (let a = .8; a < h - .6; a += .9) for (let b = -1; b < 2; b++) add(new THREE.BoxGeometry(.45, .5, .05), rnd(i * 7 + a + b) > .4 ? "#ffe9a3" : "#4a5d8a", b * .75, a, 1.01, g); }
  const torre = grupo(X.toquio + 9, 0, -12); for (let k = 0; k < 4; k++) { const m = add(cil(.05, .05, 9, 4), "#e8502e", Math.cos(k * 1.57) * .9, 4.5, Math.sin(k * 1.57) * .9, torre); m.rotation.set(Math.sin(k * 1.57) * .09, 0, -Math.cos(k * 1.57) * .09); } [2, 4.5, 7].forEach((y, k) => add(caixa(1.6 - k * .4, .3, 1.6 - k * .4, .03), k % 2 ? "#ffffff" : "#e8502e", 0, y, 0, torre));
  const carros = [0, 1, 2, 3].map(i => { const g = grupo(0, 0, 1.6 + (i % 2) * 1.4); add(caixa(1.6, .5, .8, .15), ["#d62839", "#2f7df6", "#f2b632", "#ffffff"][i], 0, .45, 0, g); add(caixa(.9, .35, .7, .12), "#a9d4f2", -.1, .85, 0, g); return g; });
  passo(t => carros.forEach((g, i) => { g.position.x = X.toquio - 14 + ((t * 3.2 + i * 7) % 28); g.rotation.y = i % 2 ? Math.PI : 0; if (i % 2) g.position.x = X.toquio + 14 - ((t * 3.2 + i * 7) % 28); }));
  const tvJp = grupo(X.toquio - 3, 0, -2.5); add(caixa(1.2, .9, .6, .08), "#5a3a22", 0, .95, 0, tvJp); const telaTv = add(new THREE.PlaneGeometry(.85, .6), new THREE.MeshBasicMaterial({ color: "#bfe3ff" }), 0, 1, .31, tvJp); telaTv.castShadow = false; add(cil(.04, .04, .5, 6), "#333", 0, .25, 0, tvJp);
  // LIVRARIA
  { const g = grupo(X.livraria, 0, -3.5); add(caixa(5, 3, 2, .05), "#c98f6a", 0, 1.5, 0, g); add(caixa(2.2, 1.4, .06, .02), "#a9d4f2", -.9, 1.3, 1.01, g); add(caixa(.9, 1.9, .06, .02), "#5a3a1a", 1.5, .95, 1.01, g); const p = placaTexto("LIVRARIA", 3, .55, "#2f5d3a"); p.position.set(0, 2.6, 1.03); g.add(p); for (let k = 0; k < 10; k++) add(caixa(.16, .45, .3, .02), ["#d62839", "#2f7df6", "#f2b632", "#22b35e"][k % 4], -1.9 + k * .2, 1, 1.15, g); }
  // PALÁCIO (Manila)
  { const g = grupo(X.palacio, 0, -5); add(caixa(9, 3.6, 2.5, .05), "#f4f1e8", 0, 1.8, 0, g); for (let k = -3; k <= 3; k++) add(cil(.18, .2, 3.4, 10), "#ffffff", k * 1.2, 1.7, 1.4, g); add(caixa(9.6, .4, 3, .05), "#d9d2c0", 0, 3.8, .1, g); const tap = add(new THREE.PlaneGeometry(1.8, 6), "#b3242b", 0, .02, 3.5, g); tap.rotation.x = -Math.PI / 2; tap.castShadow = false; }
  // FAZENDA (Terenos, MS)
  { const g = grupo(X.fazenda - 3, 0, -5); add(caixa(5, 2, 3, .05), "#f4efe2", 0, 1, 0, g); const t = add(cone(3.6, 1.3, 4), "#b5432b", 0, 2.65, 0, g); t.rotation.y = Math.PI / 4; t.scale.z = .7; add(caixa(.8, 1.4, .06, .02), "#6b3b22", 0, .7, 1.51, g); [-1.6, 1.6].forEach(x => add(caixa(.8, .7, .06, .02), "#a9d4f2", x, 1.2, 1.51, g)); }
  for (let k = 0; k < 14; k++) { add(cil(.06, .07, 1.1, 6), "#7a5232", X.fazenda - 12 + k * 1.8, .55, 3.6); add(caixa(1.8, .07, .05, .02), "#7a5232", X.fazenda - 11.1 + k * 1.8, .8, 3.6); }
  [[3, -1, .4], [6, .5, -.8], [8.5, -2.5, 2.4], [-5.5, 2.2, 1.2]].forEach(([x, z, r], i) => vaca(X.fazenda + x, z, r, i % 2 ? "#e9e2d0" : "#c9a06a"));
  { const g = grupo(X.fazenda - 9, 0, -1); add(cil(.15, .22, 2, 7), "#5a3a2a", 0, 1, 0, g); [[0, 2.6, 0, 1.1], [.8, 2.3, .2, .7], [-.8, 2.4, -.1, .75]].forEach(([a, b, d, r]) => add(bola(r, 1), "#f2c418", a, b, d, g)); }
  { const p = placaTexto("TERENOS · MS", 2.4, .55, "#22543d"); p.position.set(X.fazenda + 10, 1.6, 2); M.scene.add(p); add(cil(.05, .05, 1.4, 6), "#5a3a1a", X.fazenda + 9.2, .7, 1.95); add(cil(.05, .05, 1.4, 6), "#5a3a1a", X.fazenda + 10.8, .7, 1.95); }
  // ESCOLA NA NATUREZA
  [[-3, -2.5, "#2f7df6"], [0, -3.5, "#f2b632"], [3.4, -2.6, "#22b35e"]].forEach(([x, z, c]) => { const t = add(cone(1.3, 1.6, 4), c, X.escola + x, .8, z); t.rotation.y = Math.PI / 4; add(caixa(.5, .8, .03, .01), "#14161c", X.escola + x, .4, z + .65); });
  fogueira(X.escola, 0); arvore(X.escola - 7, -2, 1.3); arvore(X.escola + 7.5, -1.5, 1.2, "#56b848");
  // FESTA (piada do amigo)
  { const g = grupo(X.festa, 0, -3); add(caixa(5, 2.8, 2, .05), "#9fb3c8", 0, 1.4, 0, g); add(caixa(.9, 1.8, .06, .02), "#6b3b22", 0, .9, 1.01, g); }
  [[-1.4, "#ff5a7a"], [1.5, "#ffd21f"], [2.2, "#3aa0ff"]].forEach(([x, cor]) => M.obj.balao({ x: X.festa + x, y: 2.4, z: -1.6, cor }));

  // ===== elenco (cada boneco aparece só nas janelas dele) =====
  const UNI = { pele: "#e8c39a", cabelo: "#15100c", roupa: "#7d7a4a", calca: "#5f5c38", tenis: "#3a2a1a", bone: "#6b6a3a" };
  const fuzil = b => { const g = grupo(0, -.3, .05, b.mao[1]); const m = add(caixa(.07, .1, 1.1, .03), "#4a3020", 0, 0, .25, g); add(cil(.02, .02, .5, 6), "#2b2e35", 0, .02, .95, g).rotation.x = Math.PI / 2; g.rotation.x = -.2; return g; };
  const jan = new Map();
  const ator = o => { const b = M.boneco(o); jan.set(b, []); b.ajuste = t => { b.g.visible = jan.get(b).some(([a, z]) => t >= a && t < z); }; return b; };
  // aparece(b, de, até, x, z, gira, pose, cara)
  const ap = (b, t0, t1, x, z, gira = 0, pose = "parado", cara = "neutro") => { jan.get(b).push([t0, t1]); b.vai(t0 - .02, x, z, .02); b.gira(t0 - .4, gira); b.faz(t0, pose, cara); return b; };
  const onoda = ator({ ...UNI }); fuzil(onoda);
  const onodaC = ator({ pele: "#e8c39a", cabelo: "#2a2a2a", roupa: "#e9e2d0", calca: "#5a4a32", tenis: "#5a3a22", bone: "#d9c27a" });   // Onoda civil (Brasil)
  const akatsu = ator({ ...UNI, pele: "#e3b98f" }), shimada = ator({ ...UNI, pele: "#dcae84", barba: true }), kozuka = ator({ ...UNI, pele: "#efcaa4", oculos: false }); [akatsu, shimada, kozuka].forEach(fuzil);
  const tani44 = ator({ pele: "#e3b98f", cabelo: "#15100c", roupa: "#55603a", calca: "#454d30", tenis: "#2a1a10", bone: "#454d30", oculos: true });
  const tani74 = ator({ pele: "#e3b98f", cabelo: "#9a9a9a", roupa: "#5b6472", calca: "#2f3540", tenis: "#2a1a10", oculos: true });
  const suzuki = ator({ pele: "#efcaa4", cabelo: "#15100c", roupa: "#d62839", calca: "#2f4f8a", tenis: "#ffffff", penteado: "cachos" }); add(caixa(.42, .55, .22, .06), "#f2b632", 0, .3, -.32, suzuki.corpo);
  const marcos = ator({ pele: "#c99a6e", cabelo: "#15100c", roupa: "#1b1f2b", calca: "#1b1f2b", tenis: "#111" });
  const machie = ator({ pele: "#efcaa4", cabelo: "#15100c", roupa: "#e07a9a", calca: "#3a3f5c", penteado: "coque" });
  const ofic = [ator({ ...UNI, roupa: "#55603a", bone: "#454d30" }), ator({ ...UNI, roupa: "#55603a", bone: "#454d30", oculos: true })];
  const morador = [0, 1, 2, 3].map(i => ator({ pele: ["#b98458", "#a8764e", "#c48d5f", "#9c6b43"][i], cabelo: "#15100c", roupa: ["#f4f1e8", "#2bb3a3", "#e84a5f", "#f2b632"][i], calca: "#3b3226", tenis: "#5a3a22", bone: i % 2 ? "#d9c27a" : null, penteado: i === 2 ? "longo" : "curto" }));
  const amigo = ator({ pele: "#8a5534", cabelo: "#1c120d", roupa: "#7a5cd6", calca: "#22345f", penteado: "topete" }); const chap = add(cone(.18, .45, 10), "#ff5a7a", 0, .78, 0, amigo.cab);
  const chapO = add(cone(.18, .45, 10), "#3aa0ff", 0, .8, 0, onoda.cab); passo(t => chapO.visible = t >= L(51) && t < fimL(51));
  const multidao = Array.from({ length: 12 }, (_, i) => ator({ pele: ["#e8c39a", "#efcaa4", "#dcae84"][i % 3], cabelo: i % 4 ? "#15100c" : "#888", roupa: ["#2f7df6", "#e84a5f", "#f2b632", "#f4f1e8", "#2bb3a3", "#7a5cd6"][i % 6], calca: "#2a3350", penteado: ["curto", "longo", "coque", "cachos"][i % 4], altura: .9 + rnd(i) * .15 }));
  const criancas = [0, 1, 2, 3].map(i => ator({ pele: ["#e8c39a", "#efcaa4"][i % 2], cabelo: "#15100c", roupa: ["#ff7a1a", "#3aa0ff", "#22b35e", "#ee4b86"][i], calca: "#2a3350", penteado: ["curto", "coque", "topete", "longo"][i], altura: .66 }));

  // ===== camadas de clima =====
  const janelasChuva = [[L(33), fimL(33)], [L(84), fimL(85)]], janelasNoite = [[L(35), fimL(35)], [L(65), fimL(65)]];
  M.camada((c, t) => { if (janelasNoite.some(([a, b]) => t >= a && t < b)) { c.fillStyle = "rgba(8,14,50,.55)"; c.fillRect(0, 0, W, H); } if (janelasChuva.some(([a, b]) => t >= a && t < b)) { c.strokeStyle = "rgba(200,220,255,.35)"; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 110; i++) { const v = 1400 + rnd(i) * 900, y = (rnd(i + 200) * 1300 + t * v) % 1300 - 150, x = rnd(i + 90) * (W + 200) - 100 - y * .08; c.moveTo(x, y); c.lineTo(x - 6, y + 50 + rnd(i) * 30); } c.stroke(); } });
  const tom = (t0, t1, cor) => M.camada((c, t) => { if (t >= t0 && t < t1) { c.fillStyle = cor; c.fillRect(0, 0, W, H); } });

  const S = X.selva, cb = E.cobre;
  const PEQ = ["close", "medio", "lado", "aberto", "baixo"], ABR = ["aberto", "medio", "alto", "lado", "close"];
  // ================== ABERTURA (0–8) ==================
  ap(onoda, 0, fimL(2), S - 1, -3.5, 0, "segura", "neutro"); onoda.vai(.3, S, .2, 4);
  cb(0, L(2), t => [onoda.g.position.x, 0, onoda.g.position.z], ["baixo", "close", "medio", "costas", "lado"]); E.etq(.3, L(1), "1974 · Filipinas", "azul"); E.etq(P(0, "quinhentas") - .1, L(1), "Fuzil funcionando · 500 balas", "amarelo", { y: H * .19, tam: 30 });
  E.etq(L(1), L(2), "Ainda lutando a 2ª Guerra Mundial", "vermelho");
  E.anos(L(2), L(3), 1945, 1974); E.etq(L(2) + .3, L(3), "29 anos depois", "amarelo", { y: H * .88 });
  ap(onoda, L(3), fimL(6), S, .2, .2, "parado", "neutro"); cb(L(3), L(5), [S, 0, .2], ["medio", "close", "lado"]); E.etq(L(4), L(5), "Avisaram várias vezes", "vermelho");
  E.papel(L(5), L(6), (c, w, h, t) => { const it = [["📝", "BILHETE", L(5)], ["✈️", "PANFLETO", P(5, "panfleto")], ["👪", "FOTO DA FAMÍLIA", P(5, "foto")]]; c.fillStyle = "#14161c"; E.txt("OS AVISOS", w / 2, 70, 44, "#14161c"); it.forEach(([e, s, a], i) => { const k = back(seg(t, a, a + .3)); if (k <= 0) return; c.save(); c.translate(130 + i * 250, 260); c.scale(k, k); E.emoji(e, 0, 0, 110); E.txt(s, 0, 110, 24, "#14161c", 800); c.restore(); }); }, { w: 820, h: 460 });
  ["panfleto", "foto"].forEach(p => M.som(P(5, p), "pop", .5));
  E.plano(L(6), [S + .5, 1.4, 2.4], [S, 1.4, .2]); onoda.faz(L(6), "cruza", "bravo"); E.etq(L(6) + .2, fimL(6), "Não acreditou em nenhum", "vermelho");
  const PT = { japao: { x: .78, y: .28, nome: "JAPÃO" }, lubang: { x: .62, y: .62, nome: "LUBANG" }, brasil: { x: .2, y: .66, nome: "BRASIL", cor: "#22b35e" } };
  E.mapa(L(7), fimL(7), [PT.japao, PT.lubang, { ...PT.brasil, de: P(7, "Brasil") }], [[0, 1, L(7) + .3, L(7) + 1.5], [1, 2, P(7, "Brasil") - .2, P(7, "fazenda")]], { titulo: "Mato Grosso do Sul" });
  ap(onoda, L(8), fimL(8), S + 2, -1, -.4, "segura", "neutro"); cb(L(8), fimL(8), [S + 2, 0, -1], ["alto", "costas", "medio", "aberto"], { esc: 1.2 });
  // ================== CAP. 1 — O ESPIÃO (9–14) ==================
  E.capitulo(L(9) - .05, L(9) + 1.6, 1, "O espião");
  ap(onoda, L(9) + 1.6, fimL(11), X.japao, 0, 0, "parado", "feliz"); E.plano(L(9) + 1.6, [X.japao + .5, 1.45, 2.6], [X.japao, 1.35, 0]); E.anel(L(9) + 1.7, fimL(9), onoda); E.etq(L(9) + 1.7, fimL(9), "Hiroo Onoda", "laranja");
  cb(L(10), fimL(10), [X.japao, 0, 0], ["aberto", "alto", "medio"], { esc: 1.3 }); E.etq(L(10) + .2, fimL(10), "1922 · Wakayama, Japão", "azul");
  E.plano(L(11), [X.japao - 2.5, 1.2, 4], [X.japao, 1.2, 0]); onoda.faz(L(11), "segura", "neutro"); E.etq(L(11) + .2, fimL(11), "Convocado pro exército", "verde");
  ap(onoda, L(12), fimL(14), X.nakano, .8, .3, "parado", "neutro"); cb(L(12), fimL(12), [X.nakano, 0, .8], ["close", "medio"]); E.etq(L(12) + .2, fimL(12), "Não era um soldado comum", "roxo");
  cb(L(13), fimL(13), [X.nakano, 0, .8], ["aberto", "lado", "alto"], { esc: 1.3 }); E.etq(P(13, "Nakano,") - .3, fimL(13), "Escola Nakano · espiões e guerrilheiros", "vermelho");
  onoda.faz(L(14), "segura", "bravo"); onoda.vai(L(14) + .5, X.nakano - 1.2, 1.4, 1.2); cb(L(14), fimL(14), t => [onoda.g.position.x, 0, onoda.g.position.z], ["baixo", "medio", "close"]); E.etq(P(14, "esconder,"), P(14, "principalmente,"), "Esconder · sobreviver · sabotar", "amarelo"); E.etq(P(14, "principalmente,"), fimL(14), "Nunca desistir", "verde");
  // ================== chegada a Lubang (15–17) ==================
  E.mapa(L(15), fimL(15), [PT.japao, { ...PT.lubang, de: L(15) + 1.6 }], [[0, 1, L(15) + .3, L(15) + 1.8]], { titulo: "Dezembro de 1944" });
  ap(onoda, L(16), fimL(17), X.praia, 1, -.5, "parado", "neutro"); E.plano(L(16), [X.praia - 4, 9, 14], [X.praia, 0, -4]); E.plano(L(16) + 2.2, [X.praia + 6, 1.4, 6], [X.praia, 1.2, 0]); E.etq(L(16) + .2, fimL(16), "Ilha de Lubang · perto de Manila", "azul");
  E.plano(L(17), [X.pista - 6, 3, 8], [X.pista, .5, -3]); E.rotulo(L(17) + .4, P(17, "píer") - .2, pista, "Pista de pouso", { dy: .1 }); E.plano(P(17, "píer") - .1, [X.praia + 9, 2.5, 4], [X.praia + 4, .4, -7]); E.rotulo(P(17, "píer"), fimL(17), pier, "Píer do porto", { dy: .6, cor: "azul" });
  // ================== CAP. 2 — AS ORDENS (18–24) ==================
  E.capitulo(L(18), L(18) + 1.7, 2, "As ordens");
  ap(onoda, L(18) + 1.7, fimL(24), X.praia - 4, 1.2, .5, "parado", "neutro"); ap(tani44, L(18) + 1.7, fimL(24), X.praia - 2.4, 1.2, -.5, "aponta", "bravo");
  cb(L(18) + 1.7, fimL(18), [X.praia - 3.2, 0, 1.2], ["medio"]);
  E.plano(L(19), [X.praia - 3.6, 1.5, 4.4], [X.praia - 4, 1.35, 1.2]); E.etq(L(19) + .1, fimL(19), "Ordem 1: nunca se render", "vermelho");
  E.plano(L(20), [X.praia - 2.8, 1.5, 4.4], [X.praia - 2.4, 1.35, 1.2]); E.etq(L(20) + .1, fimL(20), "Ordem 2: não tirar a própria vida", "vermelho");
  E.plano(L(21), [X.praia - 6.5, 2, 5], [X.praia - 3.2, 1, 1.2]); E.etq(L(21) + .1, fimL(21), "Ordem 3: resistir", "amarelo");
  tani44.faz(L(22), "mostra", "neutro"); E.plano(L(22), [X.praia - 2, 1.45, 3.4], [X.praia - 2.4, 1.35, 1.2]); E.anel(P(22, "major") - .1, fimL(22), tani44); E.etq(P(22, "major") - .1, fimL(22), "Major Yoshimi Taniguchi", "laranja");
  E.papel(L(23), fimL(23), (c, w, h, t) => { c.fillStyle = "#3a2a1a"; const ls = ["\u201cPode levar três anos,", "pode levar cinco, mas", "aconteça o que acontecer,", "a gente volta pra", "te buscar.\u201d"]; const n = Math.ceil(seg(t, L(23), fimL(23) - .6) * ls.length); ls.slice(0, n).forEach((s, i) => E.txt(s, w / 2, 90 + i * 78, 46, "#3a2a1a", 800)); }, { w: 820, h: 520, cor: "#f3e7c9" });
  E.plano(L(24), [X.praia - 2.6, 1.45, 3.9], [X.praia - 2.4, 1.4, 1.2]); E.etq(L(24) + .1, fimL(24), "Guarda esse nome: Taniguchi", "roxo"); tani44.faz(L(24), "parado", "neutro");
  // ================== a missão dá errado (25–28) ==================
  ap(onoda, L(25), fimL(26), X.pista - 2, 0, .6, "parado", "triste"); ap(ofic[0], L(25), fimL(26), X.pista + .2, .3, -.7, "cruza", "bravo"); ap(ofic[1], L(25), fimL(26), X.pista + 1.2, -.6, -.9, "cruza", "neutro");
  cb(L(25), fimL(26), [X.pista - .6, 0, 0], ["aberto", "close", "medio", "lado"]); E.etq(L(25) + .1, fimL(25), "A missão deu errado", "vermelho"); E.etq(L(26) + .1, fimL(26), "Proibido destruir pista e porto", "vermelho");
  E.plano(L(27), [X.praia, 6, 10], [X.praia, 0, -16], { tremor: .15 }); E.plano(P(27, "americanos"), [X.praia - 10, 2, 4], [X.praia, 1, -16]); E.etq(L(27) + .2, fimL(27), "Fevereiro de 1945", "azul"); M.som(L(27) + .3, "trovao", .8);
  E.tela(L(28), fimL(28), (c, t, k) => { c.globalAlpha = k; E.txt("A MAIORIA DOS JAPONESES DA ILHA", W / 2, H * .42, 64, "#fff"); E.txt("MORREU OU SE RENDEU", W / 2, H * .55, 64, "#ee3148"); c.globalAlpha = 1; });
  // ================== CAP. 3 — A SELVA (29–36) ==================
  const quatro = [onoda, akatsu, shimada, kozuka];
  quatro.forEach((b, i) => { ap(b, L(29), fimL(31), S - 8 + i * 1.3, 2.6 - i * .9, 2.1, "segura", "neutro"); b.vai(L(29) + .3 + i * .2, S - 2 + i * .9, -1.4 + i * .4, 5); });
  cb(L(29), fimL(30), [S - 4, 0, .6], ["aberto", "costas", "lado", "alto"], { esc: 1.2 });
  E.plano(L(31), [S + 1, 1.5, 6], [S - .2, 1.1, -.4]); E.rotulo(P(31, "Akatsu,") - .1, fimL(31), akatsu.cab, "Akatsu", { dy: .7, lado: -1 }); E.rotulo(P(31, "Shimada") - .1, fimL(31), shimada.cab, "Shimada", { dy: .7, cor: "azul" }); E.rotulo(P(31, "Kozuka.") - .1, fimL(31), kozuka.cab, "Kozuka", { dy: .7, cor: "verde", lado: 1 });
  E.capitulo(L(32), fimL(32), 3, "A selva");
  [[onoda, 0, .4, .3], [akatsu, -1.6, 1.2, 1], [shimada, 1.4, 1.6, -.8], [kozuka, 2.2, -.2, -1.6]].forEach(([b, x, z, g]) => ap(b, L(33), fimL(36), S + x, z, g, "segura", "neutro"));
  cb(L(33), fimL(33), [S, 0, .6], ["aberto", "close", "medio"]); E.etq(L(33) + .1, fimL(33), "Calor · chuva · mosquito", "amarelo"); quatro.forEach(b => b.faz(L(33), "segura", "triste"));
  E.tela(L(34), fimL(34), (c, t) => { [["🍌", "BANANA", L(34)], ["🥥", "COCO", P(34, "coco,")], ["🍚", "ARROZ", P(34, "arroz")], ["🐄", "GADO", P(34, "gado")]].forEach(([e, s, a], i) => { const k = back(seg(t, a, a + .3)); if (k <= 0) return; c.save(); c.translate(W * (.2 + i * .2), H * .48); c.scale(k, k); E.emoji(e, 0, 0, 150, Math.sin(t * 2 + i) * .15); E.txt(s, 0, 150, 40, "#fff", 800); c.restore(); }); E.txt("O CARDÁPIO DA SELVA", W / 2, H * .16, 54, "#f2b632"); });
  cb(L(35), fimL(35), [S, 0, .6], ["alto", "costas", "lado"], { esc: 1.2 }); E.etq(L(35) + .1, fimL(35), "Cada noite num lugar", "roxo");
  onoda.faz(L(36), "segura", "bravo"); E.plano(L(36), [S + .55, 1.1, 1.9], [S + .05, 1, .4]); E.plano(P(36, "porque") - .05, [S - 3, 1.3, 5], [S, 1, .4]); E.etq(P(36, "porque"), fimL(36), "Pra eles, a guerra continuava", "vermelho");
  // ================== CAP. 4 — OS AVISOS (37–46) ==================
  E.capitulo(L(37), L(37) + 1.8, 4, "Os avisos"); E.etq(L(37) + 1.8, fimL(37), "Outubro de 1945", "azul");
  ap(morador[0], L(37) + 1.8, fimL(38), X.vila - 1, 2.6, .3, "mostra", "feliz"); ap(morador[1], L(37) + 1.8, fimL(38), X.vila + .6, 2.4, -.3, "parado", "neutro"); cb(L(37) + 1.8, fimL(38), [X.vila, 0, 2.5], ["aberto", "medio", "lado"]); E.etq(L(38) + .1, fimL(38), "Um bilhete dos moradores", "verde");
  E.papel(L(39), fimL(39), (c, w, h, t) => { E.txt("A GUERRA ACABOU", w / 2, 150, 66, "#14161c"); E.txt("DIA 15 DE AGOSTO.", w / 2, 235, 56, "#14161c"); c.fillStyle = "#d62839"; E.txt("DESÇAM DAS MONTANHAS!", w / 2, 360, 54, "#d62839"); }, { w: 900, h: 480, cor: "#fbf7ea" });
  quatro.forEach((b, i) => ap(b, L(40), fimL(46), S + Math.cos(i * 1.57 + .5) * 1.3 + .9, .6 + Math.sin(i * 1.57 + .5) * 1.3, Math.atan2(-(Math.cos(i * 1.57 + .5)), -(Math.sin(i * 1.57 + .5))), "pensa", "neutro"));
  E.plano(L(40), [S - 2.5, 1.8, 5.5], [S + .9, .9, .6]); E.etq(L(40) + .1, fimL(40), "Fim da história?", "verde");
  E.plano(L(41) - .05, [S + .9 + Math.cos(.5) * 1.3 + .3, 1.45, .6 + Math.sin(.5) * 1.3 + 2.2], [S + .9 + Math.cos(.5) * 1.3, 1.35, .6 + Math.sin(.5) * 1.3]); onoda.faz(L(41), "cruza", "bravo"); E.etq(L(41), fimL(41) + .4, "Não.", "vermelho");
  cb(L(42), fimL(44), [S + .9, 0, .6], ["alto", "medio", "close", "lado", "aberto"], { esc: 1.1 }); E.etq(P(43, "ninguém"), fimL(43), "\u201cNinguém estaria atirando na gente\u201d", "amarelo"); E.etq(L(44) + .1, fimL(44), "Só podia ser armadilha", "vermelho");
  chuvaDePapel(L(45), S + 1, .4, 60); E.plano(L(45), [S - 1, .8, 6], [S + 1, 4.5, -1]); E.plano(L(45) + 2.4, [S + 4, 2.2, 6], [S + 1, .8, .5]); E.etq(L(45) + .3, fimL(45), "Panfletos caindo do céu", "azul");
  E.papel(L(46), fimL(46), (c, w, h, t) => { E.txt("ORDEM DE RENDIÇÃO", w / 2, 90, 48, "#14161c"); c.fillStyle = "#b9b1a0"; for (let i = 0; i < 6; i++) c.fillRect(70, 150 + i * 40, w - 140 - (i % 3) * 90, 14); const k = seg(t, P(46, "decidiram:") - .3, P(46, "decidiram:")); c.strokeStyle = "#14161c"; c.lineWidth = 10; c.beginPath(); c.arc(lerp(200, 520, seg(t, L(46), P(46, "decidiram:"))), 230, 70, 0, 7); c.stroke(); if (t > P(46, "decidiram:")) { const a = back(seg(t, P(46, "decidiram:"), P(46, "decidiram:") + .3)); c.save(); c.translate(w / 2, 330); c.rotate(-.18); c.scale(a, a); c.strokeStyle = "#d62839"; c.lineWidth = 10; M.rr(c, -190, -60, 380, 120, 16); c.stroke(); E.txt("FALSO", 0, 4, 90, "#d62839"); c.restore(); } }, { w: 820, h: 460 }); M.som(P(46, "decidiram:") + .05, "tum", .9);
  // ================== a desconfiança (47–51) ==================
  ap(onoda, L(47), fimL(49), S, .4, .2, "pensa", "neutro"); cb(L(47), fimL(48), [S, 0, .4], ["aberto", "close", "baixo"]); E.etq(L(48) + .1, fimL(48), "Treinado pra desconfiar de tudo", "roxo");
  E.tela(L(49), fimL(49), (c, t, k) => { const a = seg(t, L(49), fimL(49) - .3); [["INSISTÊNCIA DO INIMIGO", "#ee3148", .25], ["CERTEZA DO ONODA", "#22b35e", .75]].forEach(([s, cor, x], i) => { const h = 80 + a * 420; c.fillStyle = cor; M.rr(c, W * x - 120, H * .8 - h, 240, h, 18); c.fill(); E.txt(s, W * x, H * .88, 38, "#fff", 800); E.txt("↑", W * x, H * .8 - h - 60, 90, cor); }); });
  ap(amigo, L(50), fimL(50), X.festa, -.6, .2, "cruza", "rindo"); cb(L(50), fimL(50), [X.festa, 0, -.6], ["medio", "close"]); E.etq(L(50) + .2, fimL(50), "Aquele amigo da festa surpresa", "roxo"); E.anel(L(50) + .3, fimL(50), amigo);
  ap(onoda, L(51), fimL(51), S, .4, .2, "segura", "bravo"); E.plano(L(51), [S + .5, 1.45, 2.5], [S, 1.35, .4]); E.etq(L(51) + .05, fimL(51) + .3, "Só que com fuzil", "vermelho");
  // ================== Akatsu (52–55) ==================
  E.anos(L(52), fimL(52), 1945, 1949);
  [[onoda, 0, .4, .3], [shimada, 1.4, 1.6, -.8], [kozuka, 2.2, -.2, -1.6]].forEach(([b, x, z, g]) => ap(b, L(53), fimL(55), S + x, z, g, "segura", "neutro")); ap(akatsu, L(53), fimL(54), S - 1.2, 1.2, -1.6, "segura", "triste"); akatsu.vai(L(53) + 1.2, S - 9, 2, 5);
  cb(L(53), fimL(54), t => [S - 1.5, 0, .9], ["medio", "costas", "aberto", "lado"], { esc: 1.3 }); E.etq(L(53) + .2, P(54, "mil"), "1949 · Akatsu vai embora", "azul"); E.etq(P(54, "mil"), fimL(54), "1950 · se entregou", "amarelo");
  onoda.faz(L(55), "cruza", "bravo"); E.plano(L(55), [S + .5, 1.45, 2.5], [S, 1.35, .4]); E.etq(L(55) + .1, P(55, "perigo,"), "Traição", "vermelho"); E.plano(P(55, "perigo,") - .05, [S - 4, 4, 7], [S, .6, .4]); E.etq(P(55, "perigo,"), fimL(55), "O inimigo sabia onde estavam", "vermelho");
  // ================== CAP. 5 — AS CARTAS (56–60) ==================
  E.capitulo(L(56), fimL(56), 5, "As cartas");
  const av1 = aviao(); passo(t => { const on = t >= L(57) && t < fimL(57); av1.visible = on; if (on) av1.position.set(S - 18 + (t - L(57)) * 6, 8, -2); });
  chuvaDePapel(L(57) + 1.2, S + 1, .4, 30, "#f3e7c9", 5);
  [[onoda, 0, .4, .3], [shimada, 1.4, 1.6, -.8], [kozuka, 2.2, -.2, -1.6]].forEach(([b, x, z, g]) => ap(b, L(57), fimL(60), S + x, z, g, "parado", "neutro"));
  E.plano(L(57), [S - 3, .7, 7], [S, 5.5, -2]); E.plano(L(57) + 2.6, [S + 3.5, 2.4, 6], [S + .8, .8, .5]); E.etq(L(57) + .2, fimL(57), "1952 · cartas e fotos das famílias", "azul");
  E.papel(L(58), fimL(58), (c, w, h, t) => { c.fillStyle = "#d9c49a"; c.fillRect(40, 40, w - 80, h - 140); const g = c.createRadialGradient(w / 2, h * .42, 20, w / 2, h * .42, 300); g.addColorStop(0, "#efe0bd"); g.addColorStop(1, "#b89e70"); c.fillStyle = g; c.fillRect(40, 40, w - 80, h - 140); c.fillStyle = "#5a4630"; c.beginPath(); c.arc(w / 2, 150, 46, 0, 7); c.fill(); c.beginPath(); c.arc(w / 2, 250, 95, 0, 7); c.fill(); c.fillStyle = "#c9a57a"; c.beginPath(); c.arc(w / 2, 245, 78, 0, 7); c.fill(); c.fillStyle = "#4a3a28"; c.fillRect(w / 2 - 160, 340, 320, 80); E.txt("MÃE", w / 2, h - 50, 34, "#5a4630", 800); }, { w: 520, h: 560, rot: .04, cor: "#fbf7ea" });
  cb(L(59), fimL(60), [S + .6, 0, .7], ["close", "medio", "alto", "lado"]); onoda.faz(L(59), "cruza", "triste"); E.etq(L(59) + .1, fimL(60), "\u201cÉ um truque\u201d", "vermelho");
  // ================== CAP. 6 — O LADO SOMBRIO (61–65) ==================
  E.capitulo(L(61), fimL(61), 6, "O lado sombrio");
  E.tela(L(62), fimL(63), (c, t, k) => { if (t < L(63)) { c.globalAlpha = k; E.txt("TIROTEIOS COM MORADORES", W / 2, H * .44, 70, "#fff"); E.txt("E COM A POLÍCIA DA ILHA", W / 2, H * .56, 70, "#fff"); c.globalAlpha = 1; return; } const f = seg(t, L(63), P(63, "morreram") ); E.dial(W / 2, H * .46, 280, f * .5, { cor: "#e9ecef" }); E.txt("ATÉ 30", W / 2, H * .46, 110, "#fff"); E.txt("mortes, segundo relatos das Filipinas", W / 2, H * .86, 38, "#c9ced6", 800); });
  morador.forEach((b, i) => ap(b, L(64), fimL(65), X.vila - 2.5 + i * 1.6, 2.2 + (i % 2) * .5, -.1 + i * .05, "parado", "triste"));
  cb(L(64), fimL(65), [X.vila - .2, 0, 2.4], ["aberto", "medio", "close", "lado"]); E.etq(L(64) + .1, fimL(64), "Agricultores e pescadores", "laranja"); E.etq(L(65) + .1, fimL(65), "Um medo de verdade", "vermelho");
  // ================== Shimada (66–71) ==================
  [[onoda, 0, .4, .3], [shimada, 1.4, 1.6, -.8], [kozuka, 2.2, -.2, -1.6]].forEach(([b, x, z, g]) => ap(b, L(66), fimL(67), S + x, z, g, "segura", "triste"));
  cb(L(66), fimL(67), [S + 1, 0, .6], ["aberto", "lado", "close"]); E.etq(L(67) + .1, fimL(67), "1953 · Shimada ferido", "vermelho");
  E.tela(L(68), fimL(68), (c, t, k) => { c.globalAlpha = k; E.txt("MAIO DE 1954", W / 2, H * .4, 60, "#f2b632"); E.txt("SHIMADA MORRE", W / 2, H * .54, 90, "#fff"); c.globalAlpha = 1; E.emoji("🕯️", W / 2, H * .76, 90); });
  [[onoda, 0, .4, .4], [kozuka, 1.2, .2, -.6]].forEach(([b, x, z, g]) => ap(b, L(69), fimL(69), S + x, z, g, "segura", "neutro")); cb(L(69), fimL(69), [S + .6, 0, .3], ["medio", "close"]); E.etq(L(69) + .1, fimL(69), "Agora eram só dois", "laranja");
  E.anos(L(70), fimL(71), 1954, 1972); E.etq(P(70, "dezoito"), fimL(71), "+18 anos", "amarelo", { y: H * .9 });
  // ================== CAP. 7 — O MUNDO LÁ FORA (72–79) ==================
  E.capitulo(L(72), fimL(72), 7, "O mundo lá fora");
  cb(L(73), fimL(73), [X.toquio, 0, 0], ["aberto", "alto", "lado"], { esc: 1.6 }); E.etq(L(73) + .1, fimL(73), "Japão: reconstrução · Olimpíada de Tóquio, 1964", "azul");
  E.tela(L(74), fimL(74), (c, t, k) => { const a = eo(seg(t, L(74), fimL(74))); E.emoji("🌕", W * .7, H * .4, 260); E.emoji("🚀", lerp(W * .2, W * .6, a), lerp(H * .8, H * .45, a), 130, -.6); E.txt("1969 · O HOMEM NA LUA", W * .35, H * .2, 56, "#fff"); });
  [[onoda, 0, .4, .9], [kozuka, -1.5, .6, .9]].forEach(([b, x, z, g]) => { ap(b, L(75), fimL(79), S + x - 3, z, g, "segura", "neutro"); b.vai(L(75) + .2, S + x + 1, z, 4.5); });
  cb(L(75), fimL(75), t => [onoda.g.position.x - .7, 0, .5], ["aberto", "costas", "lado"], { esc: 1.2 }); E.etq(L(75) + .2, fimL(75), "Ainda patrulhando", "laranja");
  const jato = aviao("#e9ecef"); passo(t => { const on = t >= L(76) && t < fimL(76); jato.visible = on; if (on) { jato.position.set(S - 25 + (t - L(76)) * 16, 9, -6); } }); E.plano(L(76), [S + 1, .6, 5], [S, 6, -4]); onoda.faz(L(76), "susto", "susto"); E.etq(L(76) + .2, fimL(76), "Aviões a jato", "azul");
  E.papel(L(77), fimL(77), (c, w, h, t) => { E.txt("JORNAL", w / 2, 70, 64, "#14161c"); c.fillStyle = "#14161c"; c.fillRect(40, 110, w - 80, 6); c.fillStyle = "#9aa3ae"; c.fillRect(50, 140, 300, 200); c.fillStyle = "#c9ced6"; for (let i = 0; i < 8; i++) c.fillRect(380, 140 + i * 26, w - 430, 12); for (let i = 0; i < 4; i++) c.fillRect(50, 360 + i * 26, w - 100, 12); }, { w: 800, h: 500, cor: "#f2efe6" });
  E.tela(L(78), fimL(78), (c, t, k) => { E.emoji("📻", W / 2, H * .45, 230, Math.sin(t * 3) * .05); E.txt("ELE TINHA UM RÁDIO?", W / 2, H * .2, 62, "#f2b632"); E.txt("tem historiador que duvida da versão dele", W / 2, H * .82, 38, "#c9ced6", 800); });
  E.plano(L(79), [S + 1.5, 1.45, 2.8], [S + 1, 1.35, .4]); onoda.faz(L(79), "cruza", "bravo"); E.etq(L(79) + .2, fimL(79), "\u201cÉ tudo propaganda\u201d", "vermelho");
  // ================== Kozuka (80–85) ==================
  [[onoda, -2.5, 3, 1.2], [kozuka, -1.2, 3.4, 1.4]].forEach(([b, x, z, g]) => ap(b, L(80), fimL(81), X.vila + x, z, g, "segura", "neutro"));
  E.plano(L(80), [X.vila - 6, 2, 8], [X.vila, 1, 1.5]); E.etq(L(80) + .2, fimL(80), "Outubro de 1972", "azul"); E.plano(L(80) + 2.4, [X.vila + 3, 1.6, 7], [X.vila, 1, 1.3]);
  E.plano(L(81), [X.vila - 2, .5, 9], [X.vila, 5, -1]); E.etq(L(81) + .2, fimL(81), "Um sinal de fumaça", "laranja");
  E.tela(L(82), fimL(83), (c, t, k) => { c.globalAlpha = k; E.txt("A POLÍCIA CHEGOU", W / 2, H * .42, 80, "#fff"); if (t > L(83)) { E.txt("KOZUKA É MORTO", W / 2, H * .58, 80, "#ee3148"); } c.globalAlpha = 1; });
  ap(onoda, L(84), fimL(85), S, .4, .3, "segura", "triste"); E.plano(L(84), [S - 5, 3, 8], [S, .8, .4]); E.plano(L(84) + 2.2, [S + .5, 1.45, 2.5], [S, 1.35, .4]); E.etq(L(84) + .2, fimL(85), "Sozinho", "vermelho"); E.etq(L(85), fimL(85), "28 anos depois", "amarelo", { y: H * .9 });
  // ================== CAP. 8 — O MOCHILEIRO (86–97) ==================
  E.capitulo(L(86), fimL(86), 8, "O mochileiro");
  ap(suzuki, L(87), fimL(88), X.praia + 2, 1.5, 0, "acena", "feliz"); E.plano(L(87), [X.praia + 2.5, 1.45, 4], [X.praia + 2, 1.35, 1.5]); E.anel(L(87) + .2, fimL(87), suzuki); E.etq(L(87) + .2, fimL(87), "Norio Suzuki", "laranja"); suzuki.faz(L(88), "parado", "feliz"); suzuki.vai(L(88), X.praia + 7, 1.5, 3); cb(L(88), fimL(88), t => [suzuki.g.position.x, 0, 1.5], ["lado", "costas"]);
  E.tela(L(89), fimL(90), (c, t, k) => { E.txt("A LISTA DO SUZUKI", W / 2, H * .15, 56, "#f2b632"); [["1.", "O TENENTE ONODA", "🪖", P(90, "tenente")], ["2.", "UM PANDA", "🐼", P(90, "panda")], ["3.", "O ABOMINÁVEL HOMEM DAS NEVES", "❄️", P(90, "abominável")]].forEach(([n, s, e, a], i) => { const q = back(seg(t, a - .1, a + .2)); if (q <= 0) return; c.save(); c.translate(W * .2, H * (.36 + i * .2)); c.scale(q, q); E.emoji(e, 0, 0, 90); E.txt(n + " " + s, 90, 0, 54, "#fff", 900, "left"); c.restore(); }); });
  ["tenente", "panda", "abominável"].forEach(p => M.som(P(90, p), "etiqueta", .7));
  const barraca = add(cone(1.1, 1.4, 4), "#f2b632", S + 3.5, .7, 1.6); barraca.rotation.y = Math.PI / 4; passo(t => barraca.visible = t >= L(91) && t < fimL(97));
  ap(suzuki, L(91), fimL(97), S + 2.2, 1.4, -.4, "pensa", "feliz"); cb(L(91), fimL(91), [S + 2.6, 0, 1.4], ["aberto", "medio", "alto"]); E.etq(P(91, "Mas"), fimL(91), "Uma barraca na mata… e esperar", "azul");
  ap(onoda, L(92), fimL(97), S - 3.5, -1, 1.2, "segura", "neutro"); onoda.vai(L(92) + .5, S + .4, .9, 2.5); E.plano(L(92), [S - 1, 1.2, 6], [S - 1.5, 1, 0]); E.etq(L(92) + .2, fimL(92), "4 dias depois", "amarelo"); suzuki.faz(L(92) + 1.5, "susto", "susto");
  E.plano(L(93), [S + 1.3, 1.6, 5.2], [S + 1.3, 1.1, 1.1]); E.etq(L(93) + .2, fimL(93), "Fevereiro de 1974", "azul"); onoda.gira(L(93), 1.2); suzuki.gira(L(93), -1.4); suzuki.faz(L(93), "parado", "neutro");
  E.plano(L(94), [S + 3.6, 1.5, 2.6], [S + 2.2, 1.35, 1.4]); suzuki.faz(L(94), "ombros", "neutro"); E.etq(P(94, "por"), fimL(94), "\u201cPor que você não volta pra casa?\u201d", "azul");
  E.plano(L(95), [S - .9, 1.45, 2.6], [S + .4, 1.35, .9]); onoda.faz(L(95), "cruza", "bravo"); E.etq(L(96), fimL(96), "\u201cSó com ordem do meu comandante\u201d", "vermelho"); E.plano(L(96) + 1.6, [S + 1.4, 3, 6.5], [S + 1.3, 1, 1]);
  E.papel(L(97), fimL(97), (c, w, h, t) => { c.fillStyle = "#cdbb93"; c.fillRect(30, 30, w - 60, h - 120); c.fillStyle = "#4a3a28"; c.beginPath(); c.arc(w / 2, 160, 70, 0, 7); c.fill(); c.fillRect(w / 2 - 120, 240, 240, 140); c.fillStyle = "#14161c"; c.lineWidth = 6; [-1, 1].forEach(s => { c.strokeStyle = "#14161c"; c.beginPath(); c.arc(w / 2 + s * 28, 160, 18, 0, 7); c.stroke(); }); E.txt("MAJOR TANIGUCHI", w / 2, h - 50, 32, "#4a3a28", 800); }, { w: 460, h: 520, rot: -.05, cor: "#fbf7ea" }); E.etq(P(97, "Lembra"), fimL(97), "Lembra dele?", "roxo");
  // ================== CAP. 9 — A ORDEM (98–108) ==================
  ap(suzuki, L(98), fimL(98), X.toquio - 2, 1, .2, "mostra", "feliz"); multidao.slice(0, 6).forEach((b, i) => ap(b, L(98), fimL(98), X.toquio - 5 + i * 1.3, 3 + (i % 2) * .7, Math.PI + (rnd(i) - .5) * .5, "susto", "susto"));
  cb(L(98), fimL(98), [X.toquio - 2, 0, 1.6], ["medio", "aberto", "close"]); E.etq(P(98, "país"), fimL(98), "O Japão inteiro em choque", "vermelho");
  E.capitulo(L(99), L(99) + 1.6, 9, "A ordem");
  ap(tani74, L(99) + 1.6, fimL(100), X.livraria, -1.6, 0, "parado", "neutro"); cb(L(99) + 1.6, fimL(100), [X.livraria, 0, -1.6], ["aberto", "close", "medio", "lado"]); E.etq(P(100, "Era"), fimL(100), "Taniguchi: agora, livreiro", "verde");
  E.mapa(L(101), fimL(101), [PT.japao, { ...PT.lubang, de: L(101) + 1.5 }], [[0, 1, L(101) + .3, L(101) + 1.8]], { titulo: "9 de março de 1974" });
  ap(onoda, L(102), fimL(105), S, .4, .6, "parado", "neutro"); ap(tani74, L(102), fimL(104), S + 1.6, .9, -1.2, "segura", "neutro");
  cb(L(102), fimL(102), [S + .8, 0, .6], ["aberto", "medio", "close"]);
  E.papel(L(103), fimL(103), (c, w, h, t) => { E.txt("ORDEM OFICIAL", w / 2, 80, 50, "#14161c"); c.fillStyle = "#b9b1a0"; for (let i = 0; i < 4; i++) c.fillRect(70, 140 + i * 38, w - 140, 14); E.txt("COMBATE ENCERRADO", w / 2, 340, 52, "#14161c"); if (t > P(103, "missão")) { const a = back(seg(t, P(103, "missão"), P(103, "missão") + .3)); c.save(); c.translate(w / 2, 430); c.scale(a, a); c.rotate(-.06); c.strokeStyle = "#22b35e"; c.lineWidth = 9; M.rr(c, -240, -48, 480, 96, 14); c.stroke(); E.txt("MISSÃO ENCERRADA", 0, 4, 52, "#22b35e"); c.restore(); } }, { w: 820, h: 520 }); M.som(P(103, "missão") + .05, "tum", .8);
  E.plano(L(104), [S - 2.5, 1.6, 4.5], [S + .8, 1.1, .6]); E.etq(L(104) + .2, fimL(104), "A promessa foi cumprida", "verde"); E.plano(P(104, "Alguém") - .05, [S + 2.4, 1.45, 2.8], [S + 1.6, 1.35, .9]);
  onoda.faz(L(105), "triste", "triste"); E.plano(L(105), [S + .45, 1.45, 2.2], [S, 1.35, .4]); E.foco(L(105) + .3, fimL(105), 3);
  E.tela(L(106), fimL(106), (c, t) => { E.txt("O QUE ELE ENTREGOU", W / 2, H * .15, 56, "#f2b632"); [["FUZIL", L(106) + .3], ["500 BALAS", P(106, "quinhentas")], ["GRANADAS", P(106, "granadas,")], ["A FACA DA MÃE", P(106, "faca")]].forEach(([s, a], i) => { const q = back(seg(t, a - .1, a + .2)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.33 + i * .15)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -330, -48, 660, 96, 20); c.fill(); E.txt(s, 0, 4, 56, "#fff"); c.restore(); }); });
  ap(onoda, L(107), fimL(108), X.palacio - 1, -.5, .9, "segura", "neutro"); ap(marcos, L(107), fimL(108), X.palacio + .6, -.5, -.9, "parado", "neutro"); const espada = add(caixa(1.1, .06, .1, .02), "#c9ced6", 0, 0, 0); passo(t => { const on = t >= P(107, "espada") - .3 && t < fimL(107); espada.visible = on; espada.position.set(X.palacio - .2, 1.15, -.1); });
  E.plano(L(107), [X.palacio - .2, 1.8, 5], [X.palacio - .2, 1.2, -.5]); E.rotulo(P(107, "Ferdinand") - .2, fimL(107), marcos.cab, "Ferdinand Marcos", { dy: .7 }); E.plano(P(107, "presidente") - .05, [X.palacio + 1.4, 1.4, 2.2], [X.palacio, 1.2, -.4]);
  cb(L(108), fimL(108), [X.palacio - .2, 0, -.5], ["aberto", "alto", "lado"], { esc: 1.2 }); E.etq(L(108) + .2, P(108, "decisão"), "Perdão oficial", "verde"); E.etq(P(108, "decisão"), fimL(108), "Até hoje divide opiniões", "amarelo");
  // ================== volta ao Japão (109–113) ==================
  ap(onoda, L(109), fimL(113), X.toquio, 0, 0, "parado", "neutro"); multidao.forEach((b, i) => ap(b, L(109), fimL(110), X.toquio - 5 + (i % 6) * 2, 3 + Math.floor(i / 6) * 1.3 + (i % 2) * .4, Math.PI + (rnd(i + 3) - .5) * .6, "comemora", "feliz"));
  E.plano(L(109), [X.toquio + .5, 1.6, -5], [X.toquio, 1.2, 3]); E.etq(L(109) + .2, fimL(109), "12 de março de 1974", "azul"); cb(L(110), fimL(110), [X.toquio, 0, 1.5], ["aberto", "alto"], { esc: 1.3 }); E.etq(L(110) + .2, fimL(110), "Recebido como herói", "verde");
  onoda.faz(L(111), "pensa", "susto"); cb(L(111), fimL(113), [X.toquio, 0, 0], ["close", "aberto", "lado", "baixo", "medio"]); E.etq(L(112), fimL(112), "Prédios · TV · carros", "azul"); E.etq(L(113) + .1, fimL(113), "Não se encaixava mais", "vermelho"); onoda.faz(L(113), "triste", "triste");
  // ================== CAP. 10 — BRASIL (114–119) ==================
  E.capitulo(L(114), fimL(114), 10, "Brasil");
  E.mapa(L(115), fimL(116), [PT.japao, { ...PT.brasil, de: L(115) + 1.4 }, { x: .23, y: .7, nome: "TERENOS · MS", cor: "#f2b632", de: L(116) + .2 }], [[0, 1, L(115) + .2, L(115) + 1.6]], { titulo: "1975 · Mato Grosso do Sul" });
  ap(onodaC, L(117), fimL(119), X.fazenda + 1, 1, .4, "parado", "feliz"); cb(L(117), fimL(117), [X.fazenda + 1, 0, 1], ["aberto", "medio", "lado"], { esc: 1.2 }); E.etq(L(117) + .1, fimL(117), "Fazendeiro, criando gado", "verde");
  ap(machie, L(118), fimL(119), X.fazenda + 2.3, 1.2, -.6, "parado", "feliz"); onodaC.gira(L(118), .9); E.plano(L(118), [X.fazenda + 1.7, 1.5, 4.5], [X.fazenda + 1.6, 1.2, 1.1]); E.rotulo(P(118, "Machie.") - .3, fimL(118), machie.cab, "Machie", { dy: .7, cor: "roxo" }); E.etq(L(118) + .1, fimL(118), "1976 · casamento", "roxo");
  tom(L(119), fimL(119), "rgba(255,140,60,.18)"); E.plano(L(119), [X.fazenda - 8, 3, 12], [X.fazenda + 2, 1, 0]); E.plano(L(119) + 3, [X.fazenda + 4, 1.5, 6], [X.fazenda + 1.6, 1.1, 1]); E.etq(L(119) + .3, fimL(119), "Paz no pasto brasileiro", "verde");
  // ================== a última virada (120–124) ==================
  ap(onodaC, L(120), fimL(121), X.fazenda + 1, 1, .4, "pensa", "neutro"); cb(L(120), fimL(120), [X.fazenda + 1, 0, 1], ["close", "medio"]); E.etq(L(120) + .1, fimL(120), "A última virada", "roxo");
  E.papel(L(121), fimL(121), (c, w, h, t) => { E.txt("JORNAL · 1984", w / 2, 70, 56, "#14161c"); c.fillStyle = "#14161c"; c.fillRect(40, 110, w - 80, 6); E.txt("ADOLESCENTE JAPONÊS", w / 2, 190, 46, "#14161c"); E.txt("COMETE CRIME GRAVE", w / 2, 250, 46, "#d62839"); c.fillStyle = "#c9ced6"; for (let i = 0; i < 5; i++) c.fillRect(60, 310 + i * 26, w - 120, 12); }, { w: 800, h: 480, cor: "#f2efe6" });
  ap(onodaC, L(122), fimL(124), X.escola - 1.5, 1.2, .5, "mostra", "feliz"); criancas.forEach((b, i) => ap(b, L(122), fimL(124), X.escola + (i - 1) * 1.1, 2.2 + (i % 2) * .5, Math.PI * .85 + i * .1, "parado", "feliz"));
  cb(L(122), fimL(124), [X.escola - .5, 0, 1.6], ["aberto", "medio", "close", "lado", "alto"], { esc: 1.1 }); E.etq(L(122) + .1, fimL(122), "Jovens longe da natureza", "laranja"); E.etq(L(123) + .1, fimL(123), "Escola de sobrevivência pra crianças", "verde");
  E.etq(L(124) + .1, fimL(124), "\u201cConcreto e limpeza demais deixam as crianças fracas\u201d", "amarelo", { tam: 34 });
  // ================== FIM (125–134) ==================
  E.tela(L(125), fimL(125), (c, t, k) => { E.dial(W / 2, H * .47, 300, seg(t, L(125), fimL(125) - .2) * .91, { cor: "#e9ecef" }); E.txt("1922 – 2014", W / 2, H * .44, 90, "#fff"); E.txt("91 anos", W / 2, H * .56, 50, "#c9ced6", 800); });
  E.tela(L(126), fimL(126), (c, t) => { E.emoji("📖", W * .35, H * .5, 200, Math.sin(t * 2) * .08); E.emoji("🎬", W * .65, H * .5, 200, -Math.sin(t * 2) * .08); E.txt("LIVRO E FILME", W / 2, H * .18, 60, "#f2b632"); });
  ap(onoda, L(127), fimL(129), S, .4, .2, "segura", "neutro"); cb(L(127), fimL(129), [S, 0, .4], ["aberto", "close", "lado", "baixo"]); E.etq(L(127) + .1, fimL(127), "Divide opiniões", "amarelo"); E.etq(L(128) + .1, fimL(128), "Lealdade", "verde"); E.etq(L(129) + .1, fimL(129), "Vidas inocentes", "vermelho");
  E.tela(L(130), fimL(132), (c, t) => { E.txt("COMO ELE FOI AVISADO", W / 2, H * .14, 56, "#f2b632"); [["BILHETE", P(131, "bilhete,")], ["PANFLETO", P(131, "panfleto,")], ["CARTA DA FAMÍLIA", P(131, "carta")], ["JORNAL", P(131, "jornal.")], ["O COMANDANTE", P(132, "pessoa")]].forEach(([s, a], i) => { const q = back(seg(t, a - .1, a + .2)); if (q <= 0) return; const ok = i === 4; c.save(); c.translate(W / 2, H * (.3 + i * .13)); c.scale(q, q); c.fillStyle = ok ? "rgba(34,179,94,.25)" : "rgba(238,49,72,.18)"; M.rr(c, -380, -44, 760, 88, 20); c.fill(); E.txt(s, -40, 4, 48, "#fff"); E.txt(ok ? "✓" : "✗", 320, 4, 60, ok ? "#3ddc6f" : "#ff4d5e"); c.restore(); }); });
  ["bilhete,", "panfleto,", "carta", "jornal."].forEach(p => M.som(P(131, p), "erro", .35)); M.som(P(132, "pessoa"), "brilho", .8);
  ap(onoda, L(133), M.dur, S, .4, .2, "parado", "neutro"); tom(L(133), M.dur, "rgba(255,140,60,.16)"); E.plano(L(133), [S - 7, 3.5, 11], [S, 1, 0]); E.plano(L(133) + 3, [S + 2.5, 1.5, 5], [S, 1.1, .4]);
  onoda.faz(L(134), "acena", "feliz"); E.plano(L(134), [S + .5, 1.45, 2.6], [S, 1.35, .4]); E.etq(L(134) + .2, M.dur, "Deixa o like e se inscreve", "vermelho"); E.etq(P(134, "comentários:"), M.dur, "Você teria acreditado no bilhete?", "azul", { y: H * .88 });
  // ================== CAPA (depois do fim, só para capa-longo.mjs: segundo = duração + 1) ==================
  const TC = M.dur + .5; ap(onoda, TC, TC + 9, S, .4, -.35, "segura", "bravo"); E.plano(TC, [S - .67, 1.35, 3.6], [S - .67, 1.25, .4], { zoom: 0 });
}
