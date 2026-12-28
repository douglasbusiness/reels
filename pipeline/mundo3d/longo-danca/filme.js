// Canal Emily Castro — VÍDEO LONGO horizontal: "A Epidemia da Dança de 1518" (Estrasburgo).
// Estilo "Longo" (ver GUIA-LONGOS.md). Categoria 3 (história do passado).
// Fontes: National Geographic, History.com, The Public Domain Review (Ned Pennant-Rea, com Brant, Specklin, crônica Imlin e Paracelso), The Psychologist/BPS (John Waller).
// Tom respeitoso: mortes só em tela de texto.
import { longo } from "/longo.js";
export const cenario = "parque"; export const marca = "Emily Castro"; export const suave = true; export const formato = "horizontal";
export function montar(M) {
  const { L, F, P, U, THREE, add, caixa, cil, bola, cone, grupo, mat, passo, placa } = M, { seg, eo, io, back, lerp, rnd, clamp } = U, W = 1920, H = 1080; const E = longo(M);
  const N = M.tempos.linhas.length; const fimL = i => i + 1 < N ? L(i + 1) : M.dur;
  // ===== mundo largo =====
  M.scene.children.filter(o => Math.abs(o.position.z + 6.92) < .06 || Math.abs(o.position.z + 6.95) < .06).forEach(o => o.visible = false);
  const chao = M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 120); if (chao) { chao.scale.x = 2.8; chao.material.color.set("#6aa04e"); }
  const faixa = M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 2.6); if (faixa) faixa.visible = false;
  const sol = M.scene.children.find(o => o.isDirectionalLight); passo(() => { sol.position.x = M.cam.position.x - 7; sol.position.z = M.cam.position.z + 4; sol.target.position.set(M.cam.position.x + 2, 0, M.cam.position.z - 9); });
  for (let i = 0; i < 40; i++) { const m = add(new THREE.SphereGeometry(7 + rnd(i) * 4, 14, 8), ["#5f9a52", "#6fa85a", "#4f8a4a"][i % 3], -200 + i * 10.5, -3.5, -34 - (i % 2) * 6); m.scale.y = .8; m.castShadow = false; }
  for (let i = 0; i < 26; i++) { const g = grupo(-190 + i * 15, 11 + rnd(i) * 3, -40); [[0, 0, 1.3], [1.3, -.2, 1], [-1.3, -.25, .9]].forEach(([x, y, r]) => { const m = add(bola(r, 1), new THREE.MeshLambertMaterial({ color: "#fff", emissive: "#8fa8bb", flatShading: true }), x, y, 0, g); m.castShadow = false; }); }

  // ===== peças =====
  const plano = (x, z, w, d, cor, y = .015) => { const m = add(new THREE.PlaneGeometry(w, d), cor, x, y, z); m.rotation.x = -Math.PI / 2; m.castShadow = false; m.receiveShadow = true; return m; };
  const pedras = (x, z, w, d, n = 160, seed = 0) => { plano(x, z, w, d, "#a59d8e"); for (let i = 0; i < n; i++) { const m = add(caixa(.32 + rnd(i + seed) * .2, .03, .28, .02), ["#968e80", "#b3ab9c", "#8a8274"][i % 3], x + (rnd(i * 3 + seed) - .5) * w, .03, z + (rnd(i * 7 + seed) - .5) * d); m.rotation.y = rnd(i + 9) * .5; m.castShadow = false; } };
  const arvore = (x, z, s = 1, cor = "#3a8a44") => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(cil(.15, .24, 2.4, 7), "#6a4a2e", 0, 1.2, 0, g); add(bola(1.15, 1), cor, 0, 3, 0, g); add(bola(.8, 1), cor, .8, 2.7, .2, g); add(bola(.75, 1), cor, -.75, 2.75, -.1, g); return g; };
  const pinheiro = (x, z, s = 1) => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(cil(.12, .18, 1.2, 7), "#6a4a2e", 0, .6, 0, g); [0, 1, 2].forEach(k => add(cone(1.1 - k * .28, 1.3, 8), ["#2f6e3e", "#357a44", "#3d8a4a"][k], 0, 1.4 + k * .75, 0, g)); return g; };
  const placaTexto = (txt, w, h, fundo = "#14213d", cor = "#fff") => placa(w, h, (c, a, b) => { c.fillStyle = fundo; M.rr(c, 0, 0, a, b, 30); c.fill(); c.fillStyle = cor; c.textAlign = "center"; c.textBaseline = "middle"; let f = b * .55; c.font = `900 ${f}px Montserrat`; while (c.measureText(txt).width > a * .9) { f--; c.font = `900 ${f}px Montserrat`; } c.fillText(txt, a / 2, b / 2 + 4); });
  // casa de enxaimel (paredes claras com vigas escuras e telhado pontudo), de frente para +z
  const casaEnx = (x, z, s = 1, gira = 0, parede = "#f1e6cf", telhado = "#a8432e") => { const g = grupo(x, 0, z); g.scale.setScalar(s); g.rotation.y = gira; const v = "#4a2f1d";
    add(caixa(2.6, 2.4, 2, .02), parede, 0, 1.2, 0, g); add(caixa(2.8, 1.6, 2.2, .02), parede, 0, 3.2, .1, g);
    [-1.25, -.42, .42, 1.25].forEach(a => { add(caixa(.1, 2.4, .04, .01), v, a, 1.2, 1.01, g); add(caixa(.1, 1.6, .04, .01), v, a * 1.08, 3.2, 1.22, g); });
    [0, 2.4].forEach(y => add(caixa(2.62, .12, .04, .01), v, 0, y + .06, 1.02, g)); add(caixa(2.82, .12, .04, .01), v, 0, 3.95, 1.23, g); add(caixa(2.82, .12, .04, .01), v, 0, 2.46, 1.23, g);
    [[-.84, 1], [.84, -1]].forEach(([a, sg]) => { const d = add(caixa(.08, 1.5, .03, .01), v, a, 3.2, 1.235, g); d.rotation.z = sg * .5; });
    add(caixa(.6, 1.2, .05, .02), "#5a3a1f", .3, .6, 1.02, g); [[-.85, 1.5], [-.85, 3.2], [.85, 3.2]].forEach(([a, y]) => add(caixa(.42, .48, .05, .01), "#8fb4c9", a, y, y > 2 ? 1.24 : 1.03, g));
    const t = add(cone(2.25, 2.4, 4), telhado, 0, 5.2, .1, g); t.rotation.y = Math.PI / 4; t.scale.set(1, 1, .85); return g; };
  const catedral = (x, z, s = 1) => { const g = grupo(x, 0, z); g.scale.setScalar(s); const p = "#c48a7a"; add(caixa(6, 7, 5, .05), p, 0, 3.5, 0, g); add(caixa(2.4, 12, 2.4, .05), p, -1.5, 6, .5, g); add(cone(1.4, 6, 8), "#b07868", -1.5, 15, .5, g); add(cil(1.1, 1.1, .1, 20), "#7a4a5a", 0, 4.6, 2.52, g).rotation.x = Math.PI / 2; for (let k = -2; k <= 2; k++) add(caixa(.4, 1.8, .05, .02), "#5a4a6a", k * 1.1, 2, 2.52, g); add(caixa(1.4, 2.4, .05, .02), "#4a2f1d", 0, 1.2, 2.53, g); return g; };
  const palco = (x, z, w = 6, d = 3.4) => { const g = grupo(x, 0, z); add(caixa(w, .6, d, .03), "#a07a4a", 0, .3, 0, g); for (let k = 0; k < w / .5; k++) add(caixa(.04, .02, d, .005), "#7a5a34", -w / 2 + k * .5, .61, 0, g); add(caixa(1.4, .3, .6, .02), "#8a6a40", 0, .15, d / 2 + .3, g);
    [-w / 2 + .2, w / 2 - .2].forEach(a => { add(cil(.08, .08, 3, 6), "#6a4a2a", a, 1.5, -d / 2 + .2, g); }); const bn = placa(w - .4, .5, (c, a, b) => { const cs = ["#d62839", "#f2b632", "#2f7df6", "#22b35e"]; for (let i = 0; i < 12; i++) { c.fillStyle = cs[i % 4]; c.beginPath(); c.moveTo(i * a / 12, 0); c.lineTo((i + 1) * a / 12, 0); c.lineTo((i + .5) * a / 12, b); c.fill(); } }); bn.position.set(0, 2.8, -d / 2 + .2); g.add(bn); return g; };
  const tambor = (x, z, y = .7) => { const g = grupo(x, 0, z); add(cil(.28, .28, .4, 14), "#b8462e", 0, y, 0, g); add(cil(.29, .29, .03, 14), "#f1e6cf", 0, y + .21, 0, g); [-1, 1].forEach(s => add(cil(.02, .02, .4, 4), "#3a2a1a", s * .12, y + .3, .1, g).rotation.z = s * .5); return g; };
  const violino = (x, y, z, rot = 0) => { const g = grupo(x, y, z); g.rotation.z = rot; add(caixa(.18, .34, .06, .04), "#9a4a1a", 0, 0, 0, g); add(caixa(.04, .26, .04, .01), "#2a1a10", 0, .28, 0, g); return g; };
  const mesa = (x, z, w = 4, d = 1.2) => { const g = grupo(x, 0, z); add(caixa(w, .1, d, .02), "#6a4a2a", 0, .85, 0, g); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => add(caixa(.1, .85, .1, .01), "#4a2f1d", a * (w / 2 - .15), .42, b * (d / 2 - .15), g)); return g; };
  const livro = (x, y, z, cor = "#7a1f2a", aberto = false) => { const g = grupo(x, y, z); if (aberto) { [-1, 1].forEach(s => { const p = add(caixa(.3, .02, .4, .005), "#f6efdc", s * .16, 0, 0, g); p.rotation.z = -s * .1; }); add(caixa(.66, .015, .42, .005), cor, 0, -.02, 0, g); } else add(caixa(.3, .08, .4, .01), cor, 0, 0, 0, g); return g; };
  const vela = (x, y, z) => { const g = grupo(x, y, z); add(cil(.04, .04, .3, 8), "#f4efe0", 0, .15, 0, g); const f = add(cone(.035, .1, 6), new THREE.MeshBasicMaterial({ color: "#ffc24a" }), 0, .35, 0, g); f.castShadow = false; passo(t => f.scale.y = 1 + Math.sin(t * 17 + x) * .2); return g; };
  const carroca = (x, z, gira = 0) => { const g = grupo(x, 0, z); g.rotation.y = gira; add(caixa(2.4, .5, 1.4, .03), "#8a6236", 0, .85, 0, g); [[-.8, .75], [.8, .75], [-.8, -.75], [.8, -.75]].forEach(([a, b]) => { const r = add(new THREE.TorusGeometry(.4, .06, 6, 14), "#4a2f1d", a, .45, b, g); add(cil(.04, .04, .1, 6), "#4a2f1d", a, .45, b, g).rotation.x = Math.PI / 2; });
    const cav = grupo(2.3, 0, 0, g); add(caixa(1.2, .55, .45, .15), "#7a4a2a", 0, 1.05, 0, cav); [[-.4, -.15], [.4, -.15], [-.4, .15], [.4, .15]].forEach(([a, b]) => add(cil(.06, .05, .85, 6), "#6a3a1f", a, .45, b, cav)); const cab = add(caixa(.5, .3, .26, .1), "#7a4a2a", .75, 1.45, 0, cav); cab.rotation.z = .6; add(caixa(.3, .25, .06, .03), "#2a1a10", .45, 1.5, 0, cav); g.cav = cav; return g; };
  const cruzinha = (x, y, z, s = 1) => { const g = grupo(x, y, z); g.scale.setScalar(s); add(caixa(.05, .3, .04, .01), "#d9b44a", 0, 0, 0, g); add(caixa(.18, .05, .04, .01), "#d9b44a", 0, .06, 0, g); return g; };
  const sapatos = (x, y, z, s = 1) => { const g = grupo(x, y, z); g.scale.setScalar(s); [-1, 1].forEach(k => { add(caixa(.22, .14, .4, .07), "#d62839", k * .16, .07, 0, g); add(caixa(.2, .05, .2, .02), "#a81c2c", k * .16, .15, -.1, g); }); return g; };
  const espiga = (x, z, s = 1, preta = false) => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(cil(.015, .02, 1.1, 4), "#c9a85a", 0, .55, 0, g); add(new THREE.CapsuleGeometry(.04, .2, 3, 6), "#e3c56a", 0, 1.2, 0, g); if (preta) [0, 1].forEach(k => add(new THREE.CapsuleGeometry(.018, .08, 2, 5), "#1a1414", .03 - k * .06, 1.22 + k * .05, .03, g)); return g; };
  const agua = (x, z, w, d, cor = "#2f74b0") => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d, Math.max(8, w / 1.5 | 0), Math.max(4, d / 1.5 | 0)), new THREE.MeshPhongMaterial({ color: cor, specular: "#bfe6f0", shininess: 50, flatShading: true })); m.rotation.x = -Math.PI / 2; m.position.set(x, .05, z); M.scene.add(m); passo(t => { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * .9 + t * 1.6) * .06 + Math.sin(p.getY(i) * 1.1 - t * 1.2) * .05); p.needsUpdate = true; }); return m; };

  // ===== lugares (ao longo do eixo x) =====
  const X = { portao: -160, rua: -120, praca: -80, sala: -40, estrada: 0, santuario: 40, escrita: 80, centeio: 120, reno: 160 };
  // PORTÃO da cidade (muralha, camponeses chegando)
  plano(X.portao, 3, 30, 10, "#b9a77a");
  { const g = grupo(X.portao, 0, -4); [-1, 1].forEach(s => { add(caixa(10, 4, 1.4, .05), "#a8a090", s * 7.5, 2, 0, g); for (let k = 0; k < 8; k++) add(caixa(.6, .6, 1.4, .05), "#a8a090", s * (3.2 + k * 1.2), 4.3, 0, g); }); [-1, 1].forEach(s => { add(caixa(2, 7, 2, .05), "#9a9282", s * 2.2, 3.5, 0, g); add(cone(1.6, 2.4, 4), "#7a3a2a", s * 2.2, 8.2, 0, g).rotation.y = Math.PI / 4; }); add(caixa(2.4, 5.8, .6, .05), "#9a9282", 0, 5.5, 0, g); add(caixa(2.4, 3, .3, .02), "#3a2a1a", 0, 1.5, .1, g); }
  [[-10, -1], [10, -1.5], [-13, 2], [12.5, 2.5]].forEach(([a, b]) => arvore(X.portao + a, b, 1, "#7a8a4a"));
  // RUA da senhora Troffea (casas de enxaimel, catedral ao fundo)
  pedras(X.rua, 1, 28, 9, 200, 1); plano(X.rua, -5, 28, 3, "#9a9282");
  const casasRua = [[-9.5, -6, "#efe0c0", "#9a3a28"], [-6.3, -6.2, "#f4ead6", "#7a4a3a"], [-3.1, -5.8, "#e9d7b4", "#a8432e"], [0, -5.6, "#f6ecd8", "#8a3a2a"], [3.2, -5.9, "#efe0c0", "#6a4a3a"], [6.4, -6.1, "#f1e6cf", "#a8432e"], [9.6, -6, "#e6d4b0", "#8a3a2a"]].map(([a, b, p, t]) => casaEnx(X.rua + a, b, 1.05, 0, p, t));
  catedral(X.rua + 4, -16, 1.4);
  const casaT = casasRua[3];
  // PRAÇA do mercado (palcos, músicos)
  pedras(X.praca, 0, 32, 12, 240, 50);
  [[-12, -7], [-8.5, -7.3], [8.5, -7.2], [12, -7]].forEach(([a, b], i) => casaEnx(X.praca + a, b, 1.05, 0, ["#efe0c0", "#f4ead6", "#e9d7b4", "#f6ecd8"][i], ["#9a3a28", "#7a4a3a", "#a8432e", "#8a3a2a"][i]));
  catedral(X.praca, -15, 1.3);
  const pal1 = palco(X.praca - 1, -2.2); const pal2 = palco(X.praca + 7.5, -1, 4, 3);
  const tambores = [tambor(X.praca - 3.4, -2.8, .6 + .1), tambor(X.praca - 2.8, -3, .7)];
  [pal1, pal2, ...tambores].forEach(o => o.visible = false);
  passo(t => { const on = t >= L(8) && t < fimL(8) || t >= L(75) && t < fimL(87) || t >= L(146) && t < fimL(146) || t >= L(164) && t < fimL(164) || t >= L(176) && t < fimL(177); pal1.visible = pal2.visible = on; tambores.forEach(o => o.visible = on); });
  [[-15, 3], [15, 3]].forEach(([a, b]) => arvore(X.praca + a, b, 1, "#4a8a44"));
  const salaoP = placaTexto("SALÃO DOS CARPINTEIROS", 3.6, .55, "#4a2f1d", "#f2d48a"); salaoP.position.set(X.praca + 10.2, 3, -5.9); M.scene.add(salaoP);
  // SALA do conselho (piso de tábuas, parede com janelas góticas, mesa longa)
  plano(X.sala, -1, 20, 10, "#8a6a44"); add(caixa(20, 6, .4, .05), "#d9ccb0", X.sala, 3, -5.5); for (let k = -3; k <= 3; k++) { add(caixa(1, 2.6, .05, .02), "#7a9ab0", X.sala + k * 2.6, 3.4, -5.27); add(cone(.5, .6, 4), "#7a9ab0", X.sala + k * 2.6, 5, -5.27).rotation.y = Math.PI / 4; }
  [-1, 1].forEach(s => add(caixa(.4, 6, 10, .05), "#cfc2a6", X.sala + s * 10, 3, -.5));
  const mesaC = mesa(X.sala, -2.2, 6, 1.4); const livC = livro(X.sala - 1, .94, -2.2, "#7a1f2a", true); vela(X.sala + 1.2, .9, -2.4); vela(X.sala - 2.4, .9, -2.3);
  const brasao = placa(1.6, 2, (c, a, b) => { c.fillStyle = "#c0303a"; c.beginPath(); c.moveTo(0, 0); c.lineTo(a, 0); c.lineTo(a, b * .6); c.lineTo(a / 2, b); c.lineTo(0, b * .6); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = a * .12; c.beginPath(); c.moveTo(0, 0); c.lineTo(a, b * .75); c.stroke(); }); brasao.position.set(X.sala, 4.3, -5.25); M.scene.add(brasao);
  // ESTRADA até Saverne (colinas, carroças)
  plano(X.estrada, 0, 32, 4, "#b99a6a"); for (let i = 0; i < 8; i++) { const m = add(new THREE.SphereGeometry(4 + rnd(i) * 2, 12, 8), ["#7ab05e", "#6aa04e"][i % 2], X.estrada - 16 + i * 4.5, -2.4, -10 - rnd(i + 2) * 3); m.scale.y = .6; m.castShadow = false; }
  [[-12, -4], [-5, -5], [6, -4.5], [13, -5]].forEach(([a, b], i) => (i % 2 ? pinheiro : arvore)(X.estrada + a, b, 1.1));
  const carr1 = carroca(X.estrada - 3, .2), carr2 = carroca(X.estrada - 9, .4);
  passo(t => { [carr1, carr2].forEach((g, i) => { const t0 = L(115), k = t >= t0 && t < fimL(115) + 4 ? (t - t0) * .9 : 0; g.position.x = X.estrada - 3 - i * 6 + k; g.cav.position.y = Math.abs(Math.sin(t * 5 + i)) * .04; }); });
  // SANTUÁRIO de São Vito (capela de pedra aberta na frente)
  plano(X.santuario, 2, 28, 10, "#8fb06a"); plano(X.santuario, -2.5, 10, 6, "#b8b0a0", .02);
  add(caixa(9, 6, .4, .05), "#c9c0ae", X.santuario, 3, -5.4); [-1, 1].forEach(s => add(caixa(.4, 6, 6, .05), "#bdb4a2", X.santuario + s * 4.5, 3, -2.6)); { const tt = add(cone(6.6, 2.8, 4), "#6a4a4a", X.santuario, 7.4, -2.6); tt.rotation.y = Math.PI / 4; tt.scale.set(1, 1, .7); }
  add(caixa(.15, 1.4, .15, .02), "#d9b44a", X.santuario, 9.4, -2.6); add(caixa(.7, .15, .15, .02), "#d9b44a", X.santuario, 9.7, -2.6);
  add(caixa(2.4, 1, 1, .03), "#e9e2cf", X.santuario, .5, -4.4); add(caixa(2.5, .05, 1.05, .01), "#c0303a", X.santuario, 1.02, -4.4); vela(X.santuario - .9, 1, -4.5); vela(X.santuario + .9, 1, -4.5);
  add(caixa(1.4, .6, 1.4, .03), "#9a9282", X.santuario, .3, -4.95 + .2);
  const sapAltar = sapatos(X.santuario + .3, 1.03, -4.2, .9);
  const vitralV = placa(1.3, 2, (c, a, b) => { const cs = ["#d62839", "#2f7df6", "#f2b632", "#22b35e"]; for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { c.fillStyle = cs[(i + j) % 4]; c.fillRect(i * a / 4, j * b / 6, a / 4 - 3, b / 6 - 3); } }); vitralV.position.set(X.santuario - 2.8, 3.6, -5.18); M.scene.add(vitralV);
  [[-10, -1], [-12, 3], [10, -1.5], [12, 2.5]].forEach(([a, b], i) => (i % 2 ? pinheiro : arvore)(X.santuario + a, b, 1.1));
  // ESCRITA (mesa do cronista)
  plano(X.escrita, -1, 16, 10, "#7a5a3a"); add(caixa(16, 6, .4, .05), "#d9ccb0", X.escrita, 3, -5.5); for (let k = 0; k < 5; k++) add(caixa(3, .08, .6, .02), "#5a3a1f", X.escrita + 4, 1 + k * .8, -5.1); for (let k = 0; k < 5; k++) for (let j = 0; j < 7; j++) add(caixa(.14, .5, .4, .02), ["#7a1f2a", "#2f4f7a", "#3a6a4a", "#8a6a2a"][(k + j) % 4], X.escrita + 2.8 + j * .32, 1.3 + k * .8, -5.1);
  const mesaE = mesa(X.escrita - 1, -1.8, 2.6, 1.2); const livE = livro(X.escrita - 1.2, .94, -1.8, "#4a2f1d", true); vela(X.escrita - .1, .9, -2); const pena = add(caixa(.02, .35, .02, .005), "#f4f1e8", X.escrita - .8, 1.05, -1.7); pena.rotation.z = .5;
  // CAMPO de centeio
  plano(X.centeio, 0, 30, 14, "#b9a35a"); for (let i = 0; i < 160; i++) espiga(X.centeio - 7 + (i % 20) * .7 + rnd(i) * .3, -4 + Math.floor(i / 20) * .7 + rnd(i + 5) * .3, 1 + rnd(i + 9) * .2, i === 133 || i === 128);
  const moinho = grupo(X.centeio + 9, 0, -6); add(cil(1, 1.3, 4, 10), "#e9dcc0", 0, 2, 0, moinho); add(cone(1.2, 1.4, 10), "#8a3a2a", 0, 4.7, 0, moinho); const pas = grupo(0, 3.6, 1.2, moinho); for (let k = 0; k < 4; k++) { const p = add(caixa(.4, 2.6, .05, .02), "#f4efe0", 0, 1.3, 0, grupo(0, 0, 0, pas)); p.parent.rotation.z = k * Math.PI / 2; } passo(t => pas.rotation.z = t * .6);
  const espigaG = espiga(X.centeio - 1, 2.2, 2.2, true);
  // RIO RENO (cidadezinhas nas margens)
  agua(X.reno, -4, 40, 6, "#3a86b8"); plano(X.reno, 2.5, 40, 7, "#7ab05e"); plano(X.reno, -10, 40, 8, "#7ab05e");
  [[-12, -9.5], [-9, -10], [4, -9.5], [7, -10.2], [14, -9.8]].forEach(([a, b], i) => casaEnx(X.reno + a, b, .7, 0, "#f1e6cf", ["#9a3a28", "#7a4a3a", "#a8432e"][i % 3]));
  [[-6, 1.5], [9, 1]].forEach(([a, b]) => arvore(X.reno + a, b, 1));

  // ===== elenco =====
  const jan = new Map(); const dancas = new Map();
  const ator = o => { const b = M.boneco(o); jan.set(b, []); dancas.set(b, []); b.ajuste = t => { b.g.visible = jan.get(b).some(([a, z]) => t >= a && t < z); b.corpo.rotation.z = 0; const d = dancas.get(b).find(([a, z]) => t >= a && t < z); if (d) { const f = d[2], k = d[3]; b.g.rotation.y += Math.sin(t * 3.1 + f) * .9 * k; b.g.position.y += Math.abs(Math.sin(t * 5.5 + f)) * .16 * k; b.corpo.rotation.z = Math.sin(t * 4.2 + f) * .16 * k; } }; return b; };
  const ap = (b, t0, t1, x, z, gira = 0, pose = "parado", cara = "neutro") => { jan.get(b).push([t0, t1]); b.vai(t0 - .02, x, z, .02); b.gira(t0 - .4, gira); b.faz(t0, pose, cara); return b; };
  const PD = ["comemora", "mostra", "acena", "mostraD", "ombros", "comemora", "susto"];
  const danca = (b, t0, t1, { k = 1, cara = "neutro" } = {}) => { const f = rnd(t0 * 3 + jan.size) * 6; dancas.get(b).push([t0, t1, f, k]); let i = Math.floor(f * 3); for (let t = t0; t < t1; t += .42 + rnd(t + f) * .2) b.faz(t, PD[i++ % PD.length], cara); };
  const apD = (b, t0, t1, x, z, gira = 0, o) => { ap(b, t0, t1, x, z, gira, "comemora", o?.cara || "neutro"); danca(b, t0, t1, o); return b; };
  const troffea = ator({ pele: "#f2cfae", cabelo: "#7a4a22", roupa: "#b5523a", calca: "#b5523a", tenis: "#5a3a22", penteado: "coque" });
  const troffeaV = ator({ pele: "#f2cfae", cabelo: "#7a4a22", roupa: "#b5523a", calca: "#b5523a", tenis: "#d62839", penteado: "coque" });   // com sapatos vermelhos
  const marido = ator({ pele: "#efc8a4", cabelo: "#4a3020", roupa: "#5a6a8a", calca: "#3a2a1a", tenis: "#3a2a1a", barba: true });
  const povo = Array.from({ length: 12 }, (_, i) => ator({ pele: ["#efc8a4", "#f2cfae", "#e8c39a", "#d9a874"][i % 4], cabelo: ["#2b1a12", "#7a4a22", "#c9a86a", "#3a2418", "#9a9a9a"][i % 5], roupa: ["#8a6a44", "#5a6a8a", "#a85a3a", "#6a7a4a", "#8a4a5a", "#3a5a7a", "#b08a3a"][i % 7], calca: ["#3a2a1a", "#4a3a2a", "#5a4a3a"][i % 3], tenis: "#3a2a1a", penteado: ["curto", "longo", "coque", "curto", "longo", "topete", "coque", "curto", "longo", "cachos", "curto", "coque"][i], barba: i % 4 === 3 }));
  const povoV = Array.from({ length: 5 }, (_, i) => ator({ pele: ["#efc8a4", "#e8c39a", "#f2cfae"][i % 3], cabelo: ["#2b1a12", "#c9a86a", "#3a2418"][i % 3], roupa: ["#6a7a4a", "#8a4a5a", "#3a5a7a", "#8a6a44", "#a85a3a"][i], calca: "#3a2a1a", tenis: "#d62839", penteado: ["curto", "longo", "coque", "topete", "longo"][i] }));
  const medicos = [0, 1, 2].map(i => ator({ pele: ["#efc8a4", "#e8c39a", "#f0cfae"][i], cabelo: ["#9a9a9a", "#d8d8d8", "#5a4030"][i], roupa: "#1d1f2b", calca: "#1d1f2b", tenis: "#14161c", bone: "#1d1f2b", barba: i !== 2, oculos: i === 1 }));
  const conselho = [0, 1].map(i => ator({ pele: ["#f0cfae", "#e8c39a"][i], cabelo: ["#7a5a3a", "#cfcfcf"][i], roupa: "#8a1f2a", calca: "#3a2a1a", tenis: "#14161c", barba: i === 1 }));
  const musicos = [0, 1, 2].map(i => ator({ pele: ["#e8c39a", "#c48d5f", "#f2cfae"][i], cabelo: ["#2b1a12", "#15100c", "#c9a86a"][i], roupa: ["#d9a62a", "#3a6a4a", "#7a3a6a"][i], calca: ["#7a1f2a", "#f4f1e8", "#2f4f7a"][i], tenis: "#3a2a1a", bone: ["#2f7df6", null, "#d62839"][i] }));
  const fortes = [0, 1].map(i => ator({ pele: ["#e8c39a", "#d9a874"][i], cabelo: "#3a2418", roupa: "#c9b07a", calca: "#5a4a32", tenis: "#3a2a1a", barba: true, altura: 1.1 }));
  const padres = [0, 1].map(i => ator({ pele: ["#efc8a4", "#e8c39a"][i], cabelo: ["#9a9a9a", "#4a3020"][i], roupa: "#f4f1e8", calca: "#f4f1e8", tenis: "#3a2a1a", penteado: "curto" }));
  const vito = ator({ pele: "#a8743e", cabelo: "#8a5a2e", roupa: "#9a6a36", calca: "#8a5a2e", tenis: "#7a4a22", penteado: "cachos" });   // estátua de madeira
  const brant = ator({ pele: "#f0cfae", cabelo: "#5a4030", roupa: "#2f3a5a", calca: "#2f3a5a", tenis: "#14161c", bone: "#14161c" });
  const speck = ator({ pele: "#efc8a4", cabelo: "#a4522a", roupa: "#6a4a2a", calca: "#3a2a1a", tenis: "#3a2a1a", barba: true });
  const paracelso = ator({ pele: "#efc8a4", cabelo: "#3a2418", roupa: "#4a3a5a", calca: "#2a2a3a", tenis: "#14161c", bone: "#2a2a3a" });
  const waller = ator({ pele: "#f0cfae", cabelo: "#c9a86a", roupa: "#2f7df6", calca: "#3b3f52", tenis: "#ffffff", oculos: true });
  const campon = [0, 1, 2, 3].map(i => ator({ pele: ["#d9a874", "#e8c39a", "#c48d5f", "#efc8a4"][i], cabelo: ["#3a2418", "#7a4a22", "#15100c", "#9a9a9a"][i], roupa: ["#8a7a5a", "#7a6a4a", "#9a8a6a", "#6a5a4a"][i], calca: "#5a4a32", tenis: "#5a3a22", barba: i % 2 === 1, altura: i === 2 ? .66 : 1 }));
  const vSto = () => { vito.faz(0, "mostra", "neutro"); };
  vSto(); passo(t => { vito.g.rotation.y = 0; vito.g.position.y = .6; });

  // ===== clima / tons =====
  const tom = (t0, t1, cor) => M.camada((c, t) => { if (t >= t0 && t < t1) { c.fillStyle = cor; c.fillRect(0, 0, W, H); } });
  const lista = (t0, t1, titulo, itens, { y0 = .32, dy = .16, tam = 54 } = {}) => E.tela(t0, t1, (c, t) => { E.txt(titulo, W / 2, H * .14, 56, "#f2b632"); itens.forEach(([e, s, a], i) => { const q = back(seg(t, a - .1, a + .2)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (y0 + i * dy)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -680, -56, 1360, 112, 22); c.fill(); c.fillStyle = "#fff"; E.emoji(e, -600, 2, 76); E.txt(s, 40, 4, cabe(s, tam, 1150), "#fff"); c.restore(); }); });
  const frase = (t0, t1, l1, l2, { cor2 = "#c9ced6", emoji = null } = {}) => E.tela(t0, t1, (c, t, k) => { c.globalAlpha = k; if (emoji) E.emoji(emoji, W / 2, H * .28, 120); E.txt(l1, W / 2, H * (emoji ? .52 : .45), cabe(l1, 80), "#fff"); if (l2) E.txt(l2, W / 2, H * (emoji ? .66 : .6), cabe(l2, 50, W * .86, 800), cor2, 800); c.globalAlpha = 1; });
  const c0 = M.ctx; function cabe(s, f, max = W * .86, peso = 900) { c0.font = `${peso} ${f}px Montserrat`; while (c0.measureText(s).width > max && f > 20) { f -= 2; c0.font = `${peso} ${f}px Montserrat`; } return f; }
  const et = (i, s, cor = "laranja", o) => E.etq(L(i) + .1, fimL(i), s, cor, o);
  const cb = E.cobre;
  const perguntas = (t0, t1, titulo, itens, corN = "#ee3148") => E.tela(t0, t1, (c, t) => { E.txt(titulo, W / 2, H * .14, 50, "#f2b632"); itens.forEach(([n, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.34 + i * .2)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -800, -60, 1600, 120, 24); c.fill(); c.fillStyle = corN; c.beginPath(); c.arc(-720, 0, 40, 0, 7); c.fill(); E.txt(n, -720, 4, 52, "#fff"); E.txt(s, 40, 4, cabe(s, 48, 1380), "#fff"); c.restore(); }); });
  const noite = (t0, t1) => tom(t0, t1, "rgba(8,14,50,.5)");
  const calor = (t0, t1) => tom(t0, t1, "rgba(255,150,40,.12)");
  // pessoas da rua
  const RX = X.rua, PX = X.praca, tz = 1.4;   // Troffea dança em frente de casa (x = RX, z = 1.4)
  const pergaminho = (titulo, linhas = 9, selo = false) => (c, w, h) => { c.fillStyle = "#3a2410"; c.textAlign = "center"; c.font = "900 46px Georgia"; c.fillText(titulo, w / 2, 80); c.strokeStyle = "rgba(58,36,16,.55)"; c.lineWidth = 5; for (let i = 0; i < linhas; i++) { c.beginPath(); let x = 60; c.moveTo(x, 140 + i * 38); while (x < w - 60) { x += 18 + rnd(i * 30 + x) * 30; c.lineTo(x, 140 + i * 38 + Math.sin(x) * 3); c.moveTo(x + 10, 140 + i * 38); x += 10; } c.stroke(); } if (selo) { c.fillStyle = "#b0202a"; c.beginPath(); c.arc(w - 110, h - 90, 46, 0, 7); c.fill(); } };

  // ================== ABERTURA (0–15) ==================
  calor(0, fimL(15));
  apD(troffea, 0, fimL(4), RX, tz, 0); E.plano(0, [RX - 6, 6, 13], [RX, 1, -1]); et(0, "Julho · uma mulher na rua", "laranja");
  E.plano(L(1), [RX + .4, 1.5, tz + 2.8], [RX, 1.3, tz]); et(1, "Sem música · sem festa", "azul");
  E.plano(L(2), [RX + 3.5, 1, tz + 2.5], [RX, 1.2, tz]); et(2, "E ela não parou", "vermelho");
  noite(L(3), fimL(3)); E.plano(L(3), [RX - 2.5, 2.2, tz + 4.5], [RX, 1, tz]); et(3, "O dia inteiro", "roxo"); troffea.faz(fimL(3) - .9, "triste", "triste");
  E.plano(L(4), [RX - .5, .5, tz + 2.6], [RX, .4, tz]); et(4, "Pés inchados · de novo", "vermelho");
  povo.slice(0, 8).forEach((b, i) => apD(b, L(5), fimL(5), RX - 7 + i * 2 + (i > 3 ? 1 : 0), 1 + (i % 2) * 1.6, (rnd(i) - .5) * .8)); apD(troffea, L(5), fimL(5), RX, tz);
  cb(L(5), fimL(5), [RX, 0, 1.6], ["aberto", "medio"], { esc: 1.5 }); et(5, "Em uma semana: mais de 30", "laranja");
  E.tela(L(6), fimL(6), (c, t) => { const n = Math.floor(io(seg(t, L(6) + .2, fimL(6) - .3)) * 400); E.txt(String(n), W / 2, H * .45, 260, "#f2b632"); E.txt("PESSOAS EM UM MÊS", W / 2, H * .68, 64, "#fff"); E.txt("segundo as crônicas da época", W / 2, H * .8, 40, "#c9ced6", 800); for (let i = 0; i < 24; i++) E.emoji("💃", W * (.06 + i * .039), H * .93, 40 + Math.sin(t * 6 + i) * 4); });
  ap(conselho[0], L(7), fimL(7), X.sala - .8, -.4, .2, "pensa", "neutro"); ap(conselho[1], L(7), fimL(7), X.sala + .9, -.5, -.2, "cruza", "neutro");
  cb(L(7), fimL(7), [X.sala, 0, -.4], ["medio", "close"]); et(7, "A solução das autoridades", "roxo");
  musicos.forEach((b, i) => ap(b, L(8), fimL(8), PX - 3.2 + i * 1.3, -2.6, .2, i === 0 ? "acena" : "segura", "feliz")); povo.slice(0, 6).forEach((b, i) => apD(b, L(8), fimL(8), PX - 4 + i * 1.6, 1.2 + (i % 2) * .8, (rnd(i) - .5)));
  cb(L(8), fimL(8), [PX - 1, 0, -.5], ["aberto", "alto"], { esc: 1.6 }); et(8, "Músicos e palcos", "amarelo"); E.etq(P(8, "mais"), fimL(8), "Pra dançar ainda mais", "vermelho", { y: H * .88 });
  E.tela(L(9), fimL(10), (c, t, k) => { c.globalAlpha = k; E.txt("ESTRASBURGO · 1518", W / 2, H * .3, 60, "#c9ced6", 800); E.txt("A EPIDEMIA", W / 2, H * .47, 120, "#fff"); E.txt("DA DANÇA", W / 2, H * .62, 120, "#f2b632"); if (t > L(10)) { const q = back(seg(t, L(10), L(10) + .3)); c.save(); c.translate(W / 2, H * .8); c.scale(q, q); E.txt("HISTÓRIA REAL", 0, 0, 46, "#22b35e"); c.restore(); } c.globalAlpha = 1; }, { som: "misterio" });
  perguntas(L(11), fimL(14), "ATÉ O FINAL, VOCÊ VAI DESCOBRIR:", [["1", "POR QUE OS MÉDICOS RECEITARAM MAIS DANÇA?", L(12)], ["2", "O QUE OS SAPATOS VERMELHOS TÊM A VER COM O FIM?", L(13)], ["3", "O QUE FEZ CENTENAS DE PESSOAS NÃO PARAREM?", L(14)]]);
  [L(12), L(13), L(14)].forEach(a => M.som(a, "etiqueta", .6));
  E.plano(L(15), [RX - 8, 7, 15], [RX, 2, -6]); et(15, "Alguns anos antes", "azul");
  // ================== CAP. 1 — A CIDADE COM FOME (16–33) ==================
  E.capitulo(L(16), fimL(16), 1, "A cidade com fome");
  E.plano(L(17), [RX - 9, 4, 12], [RX, 2.5, -6]); E.etq(L(17) + .1, P(17, "igrejas"), "Estrasburgo", "laranja"); E.plano(P(17, "igrejas"), [RX + 2, 1.6, 4], [RX + 4, 6, -14]); E.etq(P(17, "igrejas") + .05, fimL(17), "Igrejas e casas de madeira", "verde");
  E.mapa(L(18), fimL(18), [{ x: .58, y: .38, nome: "ESTRASBURGO", terra: [[.4, .1], [.8, .08], [.85, .45], [.7, .7], [.5, .75], [.38, .5]] }, { x: .62, y: .62, nome: "HOJE: FRANÇA", cor: "#2f7df6", de: L(18) + .6 }], [], { titulo: "Naquela época: Sacro Império Romano Germânico" });
  E.mapa(L(19), fimL(19), [{ x: .78, y: .28, nome: "ESTRASBURGO", terra: [[.62, .05], [.95, .05], [.95, .5], [.74, .55], [.66, .35]] }, { x: .68, y: .45, nome: "PORTUGAL", cor: "#22b35e", de: L(19) + .3 }, { x: .3, y: .7, nome: "BRASIL · 1500", cor: "#f2b632", terra: [[.15, .5], [.4, .48], [.45, .7], [.3, .95], [.18, .85]], de: L(19) + 1.6 }], [[1, 2, L(19) + .4, L(19) + 1.8]], { titulo: "Só 18 anos depois" });
  E.anos(L(20), fimL(20), 1508, 1518);
  lista(L(21), fimL(23), "A DÉCADA ANTES DE 1518", [["🥶", "INVERNOS DE FRIO CRUEL", L(21)], ["🌾", "COLHEITAS RUINS, UMA ATRÁS DA OUTRA", L(22)], ["🍞", "PÃO MAIS CARO EM UMA GERAÇÃO", L(23)]], { y0: .34, dy: .18 });
  campon.forEach((b, i) => ap(b, L(24), fimL(24), X.portao - 2 + i * 1.3, 2.2 + (i % 2) * .5, Math.PI + (rnd(i) - .5) * .4, "triste", "triste"));
  E.plano(L(24), [X.portao + 4, 2.5, 9], [X.portao, 2, -2]); E.etq(L(24) + .1, fimL(24), "Milhares nos portões", "amarelo"); E.plano(L(24) + 2.6, [X.portao - .5, 1.4, -.6], [X.portao + .5, 1.2, 3]);
  lista(L(25), fimL(26), "E HAVIA DOENÇA", [["⚫", "A PESTE", P(26, "peste")], ["⚪", "A LEPRA", P(26, "lepra")], ["🆕", "E UMA NOVA: A SÍFILIS", P(26, "sifilis")]], { y0: .34, dy: .18 });
  ap(povo[1], L(27), fimL(28), RX - 2, 1.5, .3, "pensa", "triste"); ap(povo[4], L(27), fimL(28), RX + 1.5, 2, -.3, "triste", "triste");
  E.plano(L(27), [RX - 1.6, 1.5, 4.2], [RX - 2, 1.35, 1.5]); et(27, "Imagina viver ali", "roxo"); E.plano(L(28), [RX + 1.9, 1.5, 4.6], [RX + 1.5, 1.35, 2]); E.etq(L(28) + .1, P(28, "domingo"), "Sem saber se tem pão amanhã", "amarelo"); E.etq(P(28, "domingo") + .05, fimL(28), "Os santos podem castigar", "vermelho");
  ap(vito, L(29), fimL(32), X.santuario, -4.75, 0, "mostra", "neutro"); padres.forEach((b, i) => ap(b, L(30), fimL(31), X.santuario + (i ? 1.6 : -1.6), -2.6, i ? -.5 : .5, "segura", "neutro"));
  E.plano(L(29), [X.santuario, 3, 7], [X.santuario, 2, -4]); et(29, "Uma crença muito forte", "roxo");
  E.plano(L(30), [X.santuario + .3, 2.6, -1.8], [X.santuario, 2.2, -4.75]); E.anel(L(30) + .1, fimL(30), vito); et(30, "São Vito", "amarelo");
  E.tela(L(31), fimL(31), (c, t) => { E.emoji("😇", W * .3, H * .45, 170); E.txt("→", W / 2, H * .45, 160, "#f2b632"); E.emoji("💃", W * .7, H * .45 + Math.sin(t * 8) * 12, 170); E.txt("A MALDIÇÃO: DANÇAR SEM PARAR", W / 2, H * .78, 62, "#fff"); }, { som: "misterio" });
  E.plano(L(32), [X.santuario - .2, 2.2, -2.2], [X.santuario, 2.1, -4.75]); E.etq(L(32) + .1, fimL(32), "Guarda esse nome", "roxo"); E.etq(L(32) + .4, fimL(32), "São Vito", "amarelo", { y: H * .88 });
  ap(troffea, L(33), fimL(33), RX + .3, -.6, 0, "parado", "neutro"); troffea.vai(L(33) + .1, RX, tz, 2.4); calor(L(33), fimL(33));
  E.plano(L(33), [RX - 3, 3, 9], [RX, 1.2, -1]); et(33, "14 de julho de 1518", "laranja");
  // ================== CAP. 2 — A PRIMEIRA DANÇARINA (34–50) ==================
  E.capitulo(L(34), fimL(34), 2, "A primeira dançarina"); calor(L(35), fimL(50));
  ap(troffea, L(35), fimL(36), RX, tz, 0, "parado", "neutro"); E.plano(L(35), [RX + .4, 1.5, tz + 2.6], [RX, 1.35, tz]); E.anel(L(35) + .1, fimL(35), troffea); et(35, "Frau Troffea", "laranja");
  E.plano(L(36), [RX + 5, 2.5, 7], [RX, 2, -4]); E.rotulo(L(36) + .3, fimL(36), casaT, "A casa dela", { dy: 2.5 }); et(36, "Rua estreita de pedra", "azul");
  apD(troffea, L(37), fimL(39), RX, tz, 0); cb(L(37), fimL(39), [RX, 0, tz], ["aberto", "close", "baixo", "lado", "medio", "alto"]); et(37, "Do nada, sozinha", "laranja");
  E.tela(L(38), fimL(38), (c, t) => { E.emoji("🎵", W / 2, H * .42, 220); c.strokeStyle = "#ee3148"; c.lineWidth = 20; c.beginPath(); c.moveTo(W / 2 - 160, H * .24); c.lineTo(W / 2 + 160, H * .6); c.stroke(); E.txt("NENHUMA MÚSICA TOCANDO", W / 2, H * .8, 60, "#fff"); }, { som: "erro" });
  et(39, "Uma música que só ela ouvia", "roxo");
  apD(troffea, L(40), fimL(41), RX, tz, 0); ap(marido, L(40), fimL(41), RX + 1.8, tz + .4, -1.2, "mostra", "susto"); marido.vai(L(40) + .2, RX + 1.2, tz + .2, 1);
  E.plano(L(40), [RX + 3.6, 1.6, tz + 3.4], [RX + .6, 1.3, tz]); E.rotulo(L(40) + .3, fimL(40), marido.cab, "O marido", { dy: .7 }); et(40, "Por favor, para!", "azul");
  E.plano(L(41), [RX - .3, 1.5, tz + 2.6], [RX, 1.4, tz]); et(41, "Ela não parou", "vermelho");
  [0, 1, 2, 5].forEach((j, i) => ap(povo[j], L(42), fimL(42), RX - 6 + i * 4, -3.2, (rnd(i) - .5) * .4, i % 2 ? "pensa" : "susto", "susto")); apD(troffea, L(42), fimL(43), RX, tz, 0);
  cb(L(42), fimL(42), [RX, 0, 0], ["aberto", "alto"], { esc: 1.6 }); et(42, "Os vizinhos olhando", "amarelo");
  noite(L(43), fimL(43)); E.plano(L(43), [RX + 2.5, 2, tz + 4], [RX, 1, tz]); et(43, "Até desmaiar", "roxo"); troffea.faz(fimL(43) - 1.2, "triste", "triste");
  E.tela(L(44), fimL(44), (c, t) => { E.emoji("😨", W / 2, H * .42, 200); E.txt("E AÍ VEIO O MAIS ASSUSTADOR", W / 2, H * .75, 60, "#fff"); }, { som: "misterio" });
  apD(troffea, L(45), fimL(47), RX, tz, 0, { cara: "triste" }); E.plano(L(45), [RX + .2, .45, tz + 2.2], [RX, .3, tz]); et(45, "Pés machucados e inchados", "vermelho"); E.plano(P(45, "voltou"), [RX - 4, 2.2, tz + 5], [RX, 1, tz]);
  E.plano(L(46), [RX + 3, 1.2, tz + 3], [RX, 1.3, tz]); et(46, "E no outro dia de novo", "laranja");
  E.tela(L(47), fimL(47), (c, t) => { const d = Math.min(6, 1 + Math.floor(seg(t, L(47) + .2, fimL(47) - .5) * 6)); for (let i = 0; i < 6; i++) { c.globalAlpha = i < d ? 1 : .2; E.emoji(i < 4 ? "📅" : "❔", W * (.17 + i * .133), H * .42, 120); } c.globalAlpha = 1; E.txt("DE 4 A 6 DIAS SEGUIDOS", W / 2, H * .7, 76, "#f2b632"); E.txt("segundo os relatos", W / 2, H * .82, 40, "#c9ced6", 800); });
  [0, 1, 2, 3].forEach((j, i) => ap(povo[j + 4], L(48), fimL(50), RX - 3.5 + i * 2.3, 3.6 + (i % 2) * .5, Math.PI + (rnd(i) - .5) * .6, "pensa", "neutro")); apD(troffea, L(48), fimL(50), RX, tz, 0);
  cb(L(48), fimL(48), [RX, 0, 2.6], ["costas", "medio"]); et(48, "Cochichos", "amarelo");
  E.tela(L(49), fimL(49), (c, t) => { [["🤒", "DOENÇA?", L(49)], ["⚡", "CASTIGO?", P(49, "castigo")], ["😈", "DEMÔNIO?", P(49, "demonio")]].forEach(([e, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W * (.22 + i * .28), H * .5); c.scale(q, q); E.emoji(e, 0, -60, 150); E.txt(s, 0, 120, 64, "#fff"); c.restore(); }); });
  E.plano(L(50), [RX - 6, 3.5, 10], [RX, 1, 0]); et(50, "Ninguém esperava o que veio", "vermelho");
  // ================== CAP. 3 — O CONTÁGIO (51–62) ==================
  E.capitulo(L(51), fimL(51), 3, "O contágio"); calor(L(52), fimL(60));
  apD(troffea, L(52), fimL(53), RX, tz, 0); ap(povo[6], L(52), fimL(53), RX - 2.2, 1.8, .4, "pensa", "neutro"); danca(povo[6], P(52, "dancar"), fimL(53)); ap(povo[7], L(52), fimL(53), RX + 2.4, 1.2, -.4, "parado", "neutro"); danca(povo[7], P(52, "dancar") + .8, fimL(53));
  cb(L(52), fimL(53), [RX, 0, 1.5], ["medio", "close", "lado", "aberto"]); et(52, "Por volta do terceiro dia", "laranja"); et(53, "Ninguém tinha combinado", "roxo");
  lista(L(54), fimL(54), "TINHA DE TUDO", [["🧺", "VENDEDORES", P(54, "vendedores")], ["📦", "CARREGADORES", P(54, "carregadores")], ["🥣", "MENDIGOS", P(54, "mendigos")], ["🚶", "PEREGRINOS", P(54, "peregrinos")]], { y0: .3, dy: .16 });
  ap(povo[8], L(55), fimL(55), RX - .8, 1.6, .4, "parado", "neutro"); danca(povo[8], P(55, "repente"), fimL(55)); apD(povo[9], L(55), fimL(55), RX + 1.2, 1.2, -.6);
  E.plano(L(55), [RX + .2, 1.5, 4.6], [RX - .3, 1.3, 1.4]); et(55, "Uma olhava a outra", "amarelo"); E.plano(P(55, "repente"), [RX - 1.4, 1.5, 3.8], [RX - .8, 1.35, 1.6]);
  povo.forEach((b, i) => apD(b, L(56), fimL(60), RX - 9 + (i % 6) * 3.4 + (i > 5 ? 1.6 : 0), (i > 5 ? 3.4 : .8) + rnd(i) * .5, (rnd(i + 3) - .5) * .9)); apD(troffea, L(56), fimL(60), RX + .2, 2.2, 0);
  cb(L(56), fimL(56), [RX, 0, 2], ["aberto", "alto"], { esc: 2.2 }); et(56, "Mais de 30 pelas ruas", "laranja");
  cb(L(57), fimL(57), [RX - 2, 0, 1.6], ["lado", "baixo"]); et(57, "Sol forte · sem descanso", "amarelo");
  E.plano(L(58), [RX + .5, 1.5, 4.8], [RX + .2, 1.35, 2.2]); et(58, "Ninguém dançava de alegria", "vermelho"); povo.forEach(b => b.faz(L(58), "comemora", "triste")); troffea.faz(L(58), "comemora", "triste");
  E.plano(L(59), [RX - 4, 1.4, 5], [RX - 2, 1.3, 1.2]); et(59, "Presos no próprio corpo", "roxo");
  ap(povo[3], L(60), fimL(60), RX + 3, 4.8, Math.PI, "susto", "susto"); E.plano(L(60), [RX + 4.2, 1.7, 7.4], [RX + 1, 1.2, 1.4]); E.etq(L(60) + .1, P(60, "girando"), "Imagina o seu vizinho", "azul"); E.etq(P(60, "girando") + .05, fimL(60), "De olhos fechados", "roxo");
  E.plano(L(61), [RX - 6, 7, 14], [RX, 1, 0]); et(61, "A cidade precisava agir", "vermelho"); [troffea, ...povo].forEach(b => jan.get(b).push([L(61), fimL(61)]));
  medicos.forEach((b, i) => ap(b, L(62), fimL(62), X.sala - 1.6 + i * 1.6, .2, (i - 1) * -.3, "parado", "neutro")); E.plano(L(62), [X.sala + 1, 1.3, 5.6], [X.sala, 1.4, .2]); et(62, "Os homens mais estudados", "azul");
  // ================== CAP. 4 — OS DOUTORES (63–74) ==================
  E.capitulo(L(63), fimL(63), 4, "Os doutores");
  conselho.forEach((b, i) => ap(b, L(64), fimL(74), X.sala - 2.6 + i * 5.2, -1.2, i ? -.7 : .7, "parado", "neutro")); medicos.forEach((b, i) => ap(b, L(64), fimL(74), X.sala - 1.3 + i * 1.3, -1.1, 0, "parado", "neutro"));
  cb(L(64), fimL(64), [X.sala, 0, -1.2], ["aberto", "medio"], { esc: 1.3 }); et(64, "O conselho chama os médicos", "roxo");
  medicos.forEach((b, i) => b.faz(L(65), "pensa", "neutro")); E.plano(L(65), [X.sala - 1.8, 1.5, 2.4], [X.sala - .6, 1.35, -1.1]); et(65, "Uma conclusão", "azul");
  frase(L(66), fimL(66), "NÃO ERA MALDIÇÃO", "nem coisa do demônio", { emoji: "🩺" });
  medicos[1].faz(L(67), "aponta", "neutro"); E.plano(L(67), [X.sala + .4, 1.5, 1.6], [X.sala, 1.35, -1.1]); E.anel(L(67) + .1, fimL(67), medicos[1]); et(67, "Sangue superaquecido", "vermelho");
  E.tela(L(68), fimL(69), (c, t) => { E.txt("A MEDICINA DA ÉPOCA", W / 2, H * .14, 54, "#f2b632"); const k = io(seg(t, L(69), L(69) + 1)); const cs = [["#d62839", "SANGUE"], ["#f2b632", "BILE AMARELA"], ["#5a5a6a", "BILE NEGRA"], ["#7ab8e0", "FLEUMA"]]; cs.forEach(([cor, s], i) => { const x = W * (.2 + i * .2), h = 260 + (i === 0 ? k * 200 : 0); c.fillStyle = "rgba(255,255,255,.12)"; M.rr(c, x - 70, H * .72 - 460, 140, 460, 20); c.fill(); c.fillStyle = cor; M.rr(c, x - 60, H * .72 - h, 120, h, 16); c.fill(); E.txt(s, x, H * .82, 32, "#fff", 800); }); if (k > .5) E.txt("PASSOU DO PONTO → ADOECE", W / 2, H * .93, 44, "#ee3148"); });
  E.tela(L(70), fimL(70), (c, t) => { E.emoji("🩸", W / 2, H * .4, 200); E.txt("O NORMAL: SANGRIA", W / 2, H * .7, 72, "#fff"); E.txt("tirar sangue da pessoa", W / 2, H * .8, 42, "#c9ced6", 800); });
  medicos.forEach(b => b.faz(L(71), "mostra", "feliz")); cb(L(71), fimL(72), [X.sala, 0, -1.1], ["close", "lado", "medio"]); et(71, "Mas dessa vez...", "amarelo"); et(72, "Deixar dançar até o calor sair", "laranja");
  E.tela(L(73), fimL(73), (c, t, k) => { c.save(); c.translate(W / 2, H * .5); c.rotate(-.03); c.fillStyle = "#f6f0e1"; M.rr(c, -520, -300, 1040, 600, 24); c.fill(); E.txt("RECEITA", 0, -200, 60, "#7a1f2a"); E.txt("MAIS DANÇA", 0, 0, 130, "#14161c"); E.emoji("💃", -380, 170, 90); E.emoji("🥁", 0, 170, 90); E.emoji("🎻", 380, 170, 90); c.restore(); }, { som: "selo" });
  conselho.forEach(b => b.faz(L(74), "mostra", "feliz")); E.plano(L(74), [X.sala + 2.8, 1.5, 1.6], [X.sala + 2.6, 1.35, -1.2]); et(74, "Levaram muito a sério", "roxo");
  // ================== CAP. 5 — A FESTA QUE DEU ERRADO (75–88) ==================
  E.capitulo(L(75), fimL(75), 5, "A festa que deu errado"); calor(L(76), fimL(87));
  povo.slice(0, 6).forEach((b, i) => apD(b, L(76), fimL(76), PX + 7 + (i % 3) * 1.6, -3.2 + Math.floor(i / 3) * 1.4, (rnd(i) - .5) * .6));
  E.plano(L(76), [PX + 8.5, 2.2, 3.4], [PX + 9, 1.6, -4]); E.etq(L(76) + .1, fimL(76), "Salões viraram pistas", "laranja");
  E.plano(L(77), [PX - 9, 6, 12], [PX, 1, -2]); et(77, "Palcos nos mercados", "amarelo"); E.rotulo(L(77) + .8, fimL(77), pal1, "Palco de madeira", { dy: .8 });
  musicos.forEach((b, i) => ap(b, L(78), fimL(87), PX - 2.6 + i * 1.3, -2.6, .1, i === 0 ? "acena" : "segura", "feliz"));
  const viol = violino(PX - 1.3 + .25, 1.75, -2.3, .6); const flauta = add(cil(.025, .025, .55, 6), "#d9b44a", PX + .02, 1.95, -2.2); flauta.rotation.z = 1.2; passo(t => { viol.visible = flauta.visible = t >= L(78) && t < fimL(87); });
  cb(L(78), fimL(78), [PX - 1.3, .6, -2.6], ["medio", "close", "baixo"]); et(78, "Tambores · violinos · flautas", "amarelo");
  fortes.forEach((b, i) => ap(b, L(79), fimL(87), PX - 3 + i * 4, 1.2, i ? -.4 : .4, "segura", "feliz")); povo.slice(0, 9).forEach((b, i) => apD(b, L(79), fimL(87), PX - 7 + (i % 5) * 3 + rnd(i) * .5, .6 + Math.floor(i / 5) * 2.2 + rnd(i + 2) * .4, (rnd(i + 5) - .5) * .9)); apD(troffea, L(79), fimL(87), PX, 1.8, 0);
  cb(L(79), fimL(79), [PX - 1, 0, 1.2], ["aberto", "medio", "close"]); et(79, "Gente forte pra segurar", "verde");
  E.plano(L(80), [PX + 6, 7, 12], [PX, 1, -1]); et(80, "Pensa bem nisso", "roxo");
  lista(L(81), fimL(81), "A CIDADE ESTAVA COM", [["🍞", "FOME", L(81)], ["🤒", "DOENÇA", P(81, "doenca")], ["😨", "MEDO", P(81, "medo")], ["🎉", "E O GOVERNO DEU UMA FESTA", P(81, "governo")]], { y0: .3, dy: .16 });
  cb(L(82), fimL(82), [PX - 1.3, .6, -2.6], ["close", "lado"]); E.etq(L(82) + .1, fimL(82), "Receita médica com banda", "amarelo");
  E.tela(L(83), fimL(83), (c, t) => { E.emoji("📉", W / 2, H * .42, 220); E.txt("O PLANO DEU MUITO ERRADO", W / 2, H * .75, 66, "#fff"); }, { som: "erro" });
  [10, 11].forEach((j, i) => ap(povo[j], L(84), fimL(86), PX - 4 + i * 8, 5 + i * .4, Math.PI + (i ? .4 : -.4), "susto", "susto")); povo[10].faz(L(86), "comemora", "susto"); danca(povo[10], L(86) + .4, fimL(86));
  cb(L(84), fimL(84), [PX, 0, 4.8], ["costas", "alto"], { esc: 1.4 }); et(84, "Quem passava, via", "azul");
  E.plano(L(85), [PX - 3, 1.6, 7.4], [PX - 4, 1.4, 5]); et(85, "A maldição era real?", "vermelho");
  E.plano(L(86), [PX - 6, 3, 12], [PX - 2, 1, 2]); et(86, "Mais gente entrava", "laranja");
  E.papel(L(87), fimL(87), pergaminho("CRÔNICA · 1518"), { w: 820, h: 540 }); E.etq(L(87) + .4, fimL(87), "Cerca de 400 em um mês", "vermelho", { y: H * .9 });
  E.plano(L(88), [PX + 2, 1.5, 5], [PX + 2, .6, 0]); ap(troffea, L(88), fimL(88), PX + 2, 1.2, 0, "triste", "triste"); et(88, "A parte mais triste", "roxo"); tom(L(88), fimL(99), "rgba(60,60,90,.25)");
  // ================== CAP. 6 — O PREÇO (89–99) ==================
  E.capitulo(L(89), fimL(89), 6, "O preço");
  E.tela(L(90), fimL(90), (c, t) => { [["🌡️", "CALOR", L(90) + .2], ["🍽️", "SEM COMER", P(90, "comer")], ["🛌", "SEM DORMIR", P(90, "dormir")]].forEach(([e, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W * (.22 + i * .28), H * .48); c.scale(q, q); E.emoji(e, 0, -60, 150); E.txt(s, 0, 120, 58, "#fff"); c.restore(); }); E.txt("DIAS E DIAS", W / 2, H * .15, 56, "#f2b632"); });
  povo.slice(0, 5).forEach((b, i) => ap(b, L(91), fimL(91), RX - 4 + i * 2, 1.4 + (i % 2), (rnd(i) - .5) * .5, "triste", "triste")); E.plano(L(91), [RX - 1, 2, 6.5], [RX, 1, 1.4]); et(91, "Desmaios de exaustão", "roxo");
  frase(L(92), fimL(92), "ALGUNS NÃO SE LEVANTARAM MAIS", null, { emoji: "🕯️" });
  E.tela(L(93), fimL(95), (c, t) => { E.txt("AS FONTES NÃO CONCORDAM", W / 2, H * .15, 56, "#f2b632"); const q1 = back(seg(t, L(94), L(94) + .3)), q2 = back(seg(t, L(95), L(95) + .3)); if (q1 > 0) { c.save(); c.translate(W * .3, H * .52); c.scale(q1, q1); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -380, -220, 760, 440, 30); c.fill(); E.txt("ATÉ 15 POR DIA", 0, -40, 66, "#fff"); E.txt("no auge, segundo alguns relatos", 0, 60, 34, "#c9ced6", 800); c.restore(); } if (q2 > 0) { c.save(); c.translate(W * .7, H * .52); c.scale(q2, q2); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -380, -220, 760, 440, 30); c.fill(); E.txt("DEZENAS NO TOTAL", 0, -40, 62, "#fff"); E.txt("historiador John Waller", 0, 60, 34, "#c9ced6", 800); c.restore(); } });
  E.tela(L(96), fimL(96), (c, t) => { E.txt("?", W / 2, H * .45, 300, "#f2b632"); E.txt("NINGUÉM SABE O NÚMERO EXATO", W / 2, H * .78, 60, "#fff"); });
  conselho.forEach((b, i) => ap(b, L(97), fimL(99), X.sala - 1 + i * 2, -.6, (i ? -.3 : .3), "pensa", "triste"));
  cb(L(97), fimL(97), [X.sala, 0, -.6], ["medio", "close"]); E.plano(L(98), [X.sala + 1.4, 1.5, 2], [X.sala + 1, 1.35, -.6]); et(98, "A festa estava matando gente", "vermelho"); conselho[1].faz(L(99), "aponta", "bravo"); E.plano(L(99), [X.sala - 3, 2, 4], [X.sala, 1.2, -.6]); et(99, "Mudar de ideia, rápido", "laranja");
  // ================== CAP. 7 — A VIRADA (100–111) ==================
  E.capitulo(L(100), fimL(100), 7, "A virada");
  fortes.forEach((b, i) => ap(b, L(101), fimL(102), PX - 3 + i * 4, .8, i ? -.4 : .4, "segura", "neutro")); passo(t => { if (t >= L(101) && t < fimL(101)) { pal1.visible = pal2.visible = true; const k = seg(t, L(101) + .6, fimL(101) - .3); pal1.position.y = -k * .9; pal1.rotation.z = k * .2; pal2.position.y = -k * .9; } else { pal1.position.y = 0; pal1.rotation.z = 0; pal2.position.y = 0; } });
  E.plano(L(101), [PX - 6, 5, 10], [PX, .6, -2]); et(101, "Desmontem os palcos", "vermelho");
  musicos.forEach((b, i) => ap(b, L(102), fimL(102), PX - 1 + i * 1.2, 1, Math.PI + .3, "triste", "triste")); musicos.forEach((b, i) => b.vai(L(102) + .3, PX - 12 + i * 1.2, 2, 3)); E.plano(L(102), [PX - 4, 1.6, 7], [PX - 4, 1.2, 1]); et(102, "Músicos pra casa", "azul");
  E.tela(L(103), fimL(103), (c, t) => { c.save(); c.translate(W / 2, H * .45); c.rotate(-.02); c.fillStyle = "#f6f0e1"; M.rr(c, -560, -300, 1120, 560, 24); c.fill(); E.txt("ORDEM DO CONSELHO", 0, -210, 54, "#7a1f2a"); E.emoji("🎶", -240, -30, 140); E.emoji("💃", 240, -30, 140); c.strokeStyle = "#ee3148"; c.lineWidth = 18; c.beginPath(); c.arc(-240, -30, 100, 0, 7); c.moveTo(-310, -100); c.lineTo(-170, 40); c.stroke(); c.beginPath(); c.arc(240, -30, 100, 0, 7); c.moveTo(170, -100); c.lineTo(310, 40); c.stroke(); E.txt("PROIBIDO ATÉ SETEMBRO", 0, 170, 62, "#14161c"); c.restore(); }, { som: "selo" });
  E.tela(L(104), fimL(106), (c, t) => { E.txt("A EXCEÇÃO: CASAMENTOS", W / 2, H * .15, 58, "#f2b632"); const q1 = back(seg(t, L(105), L(105) + .3)), q2 = back(seg(t, L(106), L(106) + .3)); if (q1 > 0) { c.save(); c.translate(W * .32, H * .5); c.scale(q1, q1); E.emoji("🎻", 0, -40, 200); E.txt("CORDAS: PODE", 0, 150, 56, "#22b35e"); c.restore(); } if (q2 > 0) { c.save(); c.translate(W * .68, H * .5); c.scale(q2, q2); E.emoji("🥁", 0, -40, 200); c.strokeStyle = "#ee3148"; c.lineWidth = 18; c.beginPath(); c.moveTo(-120, -160); c.lineTo(120, 80); c.stroke(); E.txt("TAMBOR: NÃO", 0, 150, 56, "#ee3148"); c.restore(); } });
  [povo[2], povo[3]].forEach((b, i) => ap(b, L(107), fimL(107), X.sala - .5 + i * 1.1, .6, i ? -.4 : .4, "parado", "feliz")); ap(musicos[1], L(107), fimL(107), X.sala - 2.4, .2, .7, "segura", "feliz"); const viol2 = violino(X.sala - 2.1, 1.65, .5, .6); passo(t => viol2.visible = t >= L(107) && t < fimL(107));
  E.plano(L(107), [X.sala - .8, 1.5, 4.6], [X.sala - .7, 1.3, .4]); et(107, "Violino sim · bateria não", "amarelo"); E.plano(P(107, "violino"), [X.sala - 2, 1.5, 2.4], [X.sala - 2.4, 1.4, .2]);
  povo.slice(0, 6).forEach((b, i) => apD(b, L(108), fimL(109), RX - 5 + i * 2, 1.4 + (i % 2), (rnd(i) - .5) * .6, { cara: "triste" })); cb(L(108), fimL(109), [RX, 0, 1.6], ["aberto", "medio", "lado"], { esc: 1.4 }); et(108, "Sem música, e dançando", "vermelho"); et(109, "Não era sobre a música", "roxo");
  E.plano(L(110), [X.sala - 3, 2, 4], [X.sala, 1.2, -.6]); conselho.forEach((b, i) => ap(b, L(110), fimL(111), X.sala - 1 + i * 2, -.6, (i ? -.3 : .3), "pensa", "neutro")); et(110, "O outro lado da história", "azul");
  conselho[0].faz(L(111), "mostra", "feliz"); E.plano(L(111), [X.sala - .6, 1.5, 2], [X.sala - 1, 1.35, -.6]); E.etq(L(111) + .1, fimL(111), "A cura viria de São Vito?", "amarelo");
  // ================== CAP. 8 — OS SAPATOS VERMELHOS (112–127) ==================
  E.capitulo(L(112), fimL(112), 8, "Os sapatos vermelhos");
  ap(vito, L(113), fimL(127), X.santuario, -4.75, 0, "mostra", "neutro");
  E.plano(L(113), [X.santuario + .2, 2.5, -1.6], [X.santuario, 2.2, -4.75]); E.anel(L(113) + .1, fimL(113), vito); et(113, "Lembra dele?", "roxo");
  E.mapa(L(114), fimL(114), [{ x: .66, y: .55, nome: "ESTRASBURGO", terra: [[.15, .1], [.9, .1], [.9, .9], [.15, .9]] }, { x: .32, y: .42, nome: "SAVERNE", cor: "#f2b632", de: L(114) + 1.4 }], [[0, 1, L(114) + .3, L(114) + 1.6]], { titulo: "Quase 50 km · o santuário de São Vito" });
  [povo[0], povo[5], troffea].forEach((b, i) => ap(b, L(115), fimL(115), X.estrada - 3.4 + i * .7, .2, Math.PI / 2, "triste", "triste")); passo(t => { if (t >= L(115) && t < fimL(115)) [povo[0], povo[5], troffea].forEach((b, i) => { b.g.position.x = carr1.position.x - .7 + i * .7; b.g.position.y = .6; }); });
  cb(L(115), fimL(115), t => [carr1.position.x, 0, .2], ["aberto", "lado", "alto"], { esc: 1.5 }); et(115, "Levados em carroças", "azul");
  E.plano(L(116), [X.santuario - 6, 4, 9], [X.santuario, 2, -3]); et(116, "Um ritual detalhado", "roxo"); padres.forEach((b, i) => ap(b, L(116), fimL(121), X.santuario + (i ? 1.8 : -1.8), -2.6, i ? -.7 : .7, "segura", "neutro"));
  ap(troffea, L(117), fimL(118), X.santuario - .5, -3.2, .1, "triste", "triste"); ap(povo[0], L(117), fimL(118), X.santuario + .6, -3.3, -.1, "triste", "triste");
  E.plano(L(117), [X.santuario + .5, 2.2, 1.6], [X.santuario, 1.8, -4]); et(117, "Embaixo da estátua de madeira", "laranja");
  const cruzes = [cruzinha(0, 0, 0), cruzinha(0, 0, 0)]; passo(t => { const on = t >= L(118) && t < fimL(121); cruzes.forEach((g, i) => { g.visible = on; if (on) { const b = [troffea, troffeaV][t < L(119) ? 0 : 1]; const mao = b.mao[i]; const v = new THREE.Vector3(0, -.3, .05); mao.localToWorld(v); g.position.copy(v); } }); });
  troffea.faz(L(118), "segura", "triste"); E.plano(L(118), [X.santuario - .3, 1.4, -1.2], [X.santuario - .5, 1.1, -3.2]); et(118, "Pequenas cruzes nas mãos", "amarelo");
  ap(troffeaV, L(119), fimL(121), X.santuario - .5, -3.2, .1, "segura", "neutro"); ap(povoV[0], L(119), fimL(121), X.santuario + .6, -3.3, -.1, "segura", "neutro");
  E.plano(L(119), [X.santuario - .2, .5, -1.4], [X.santuario - .3, .2, -3.2]); et(119, "Sapatos vermelhos", "vermelho"); M.som(L(119), "brilho", .7);
  E.papel(L(120), fimL(120), (c, w, h) => { c.fillStyle = "#3a2410"; c.textAlign = "center"; c.font = "900 44px Montserrat"; c.fillText("O RITUAL", w / 2, 70); [["💧", "ÁGUA BENTA NOS SAPATOS"], ["✝️", "CRUZES DE ÓLEO NA SOLA"], ["✝️", "E EM CIMA DOS SAPATOS"]].forEach(([e, s], i) => { c.font = '64px "Noto Color Emoji"'; c.fillText(e, 100, 170 + i * 110); c.font = "800 38px Montserrat"; c.textAlign = "left"; c.fillText(s, 160, 170 + i * 110); c.textAlign = "center"; }); }, { w: 860, h: 480 });
  E.plano(L(121), [X.santuario + 3, 2.5, 2], [X.santuario, 1.6, -3.5]); et(121, "Incenso e rezas em latim", "roxo");
  const fumo = []; for (let i = 0; i < 10; i++) { const m = add(bola(.2, 1), new THREE.MeshLambertMaterial({ color: "#e8e8f0", transparent: true, opacity: .6 }), X.santuario, -20, -4.4); m.castShadow = false; fumo.push(m); } passo(t => { const on = t >= L(116) && t < fimL(127); fumo.forEach((m, i) => { m.visible = on; if (!on) return; const u = (t * .2 + i / 10) % 1; m.position.set(X.santuario + 1.1 + Math.sin(i + t) * .2, 1.2 + u * 3, -4.4); m.scale.setScalar(.6 + u * 2); m.material.opacity = .5 * (1 - u); }); });
  E.tela(L(122), fimL(122), (c, t) => { E.emoji("😮", W / 2, H * .42, 200); E.txt("A PARTE MAIS IMPRESSIONANTE", W / 2, H * .75, 60, "#fff"); }, { som: "misterio" });
  ap(troffeaV, L(123), fimL(124), X.santuario - .5, -2.4, .2, "parado", "feliz"); ap(povoV[0], L(123), fimL(124), X.santuario + .8, -2.5, -.2, "parado", "feliz");
  E.plano(L(123), [X.santuario - .2, 1.5, .1], [X.santuario - .5, 1.35, -2.4]); E.etq(L(123) + .1, fimL(123), "Funcionou", "verde"); M.som(L(123), "tcharam", .7);
  cb(L(124), fimL(124), [X.santuario, 0, -2.4], ["medio", "aberto"]); et(124, "Foram se acalmando", "verde");
  E.tela(L(125), fimL(125), (c, t) => { E.txt("CHEGANDO AO SANTUÁRIO", W / 2, H * .15, 54, "#f2b632"); const k = io(seg(t, L(125) + .3, fimL(125) - .4)); for (let i = 0; i < 7; i++) { const h = (1 - i / 7 * k * 1.1) * 520; c.fillStyle = "#22b35e"; M.rr(c, W * .14 + i * 220, H * .82 - Math.max(20, h), 150, Math.max(20, h), 14); c.fill(); } E.txt("ATÉ VIRAR QUASE NADA", W / 2, H * .92, 46, "#fff"); });
  E.tela(L(126), fimL(126), (c, t, k) => { c.globalAlpha = k; E.emoji("🗓️", W / 2, H * .36, 170); E.txt("SETEMBRO DE 1518", W / 2, H * .62, 90, "#fff"); E.txt("A EPIDEMIA TINHA ACABADO", W / 2, H * .76, 56, "#22b35e"); c.globalAlpha = 1; });
  ap(troffeaV, L(127), fimL(127), RX, tz, 0, "parado", "feliz"); E.plano(L(127), [RX - 3, 1.2, tz + 4], [RX, 1, tz]); et(127, "Uns 2 meses depois", "azul");
  // ================== CAP. 9 — QUEM CONTOU ESSA HISTÓRIA (128–142) ==================
  E.anos(L(128), fimL(128), 1518, 2026);
  E.capitulo(L(129), fimL(129), 9, "Quem contou essa história");
  E.papel(L(130), fimL(130), pergaminho("CRÔNICAS DE 1518", 8), { w: 820, h: 520 }); E.etq(L(130) + .3, fimL(130), "Pelo menos 6 crônicas", "amarelo", { y: H * .9 });
  ap(brant, L(131), fimL(133), X.escrita - 1.2, -.6, .2, "segura", "neutro"); cb(L(131), fimL(131), [X.escrita - 1.2, 0, -.9], ["aberto", "medio"]); E.rotulo(L(131) + .5, fimL(131), brant.cab, "Sebastian Brant", { dy: .7 });
  E.tela(L(132), fimL(132), (c, t) => { c.save(); c.translate(W / 2, H * .47); c.rotate(.03); c.fillStyle = "#6a2a1a"; M.rr(c, -300, -380, 600, 700, 18); c.fill(); c.strokeStyle = "#d9b44a"; c.lineWidth = 10; M.rr(c, -260, -340, 520, 620, 12); c.stroke(); E.emoji("⛵", 0, -90, 180); E.txt("A NAU DOS", 0, 110, 58, "#f2d48a"); E.txt("INSENSATOS", 0, 180, 58, "#f2d48a"); E.txt("1494", 0, 250, 40, "#f2d48a", 800); c.restore(); E.txt("UMA SÁTIRA SOBRE A LOUCURA HUMANA", W / 2, H * .95, 40, "#fff", 800); });
  brant.faz(L(133), "ombros", "neutro"); E.plano(L(133), [X.escrita - .9, 1.5, 1.8], [X.escrita - 1.2, 1.35, -.6]); E.etq(L(133) + .1, fimL(133), "No meio da maior loucura", "roxo");
  ap(speck, L(134), fimL(134), X.escrita - 1, -.7, .2, "segura", "neutro"); E.plano(L(134), [X.escrita + 1, 1.6, 2.8], [X.escrita - 1, 1.2, -1]); E.rotulo(L(134) + .4, fimL(134), speck.cab, "Daniel Specklin", { dy: .7 }); et(134, "Anotou palcos e músicos", "azul");
  E.papel(L(135), fimL(135), pergaminho("ORDEM DO CONSELHO", 8, true), { w: 820, h: 520, rot: .03 }); E.etq(L(135) + .3, fimL(135), "Sobreviveram até hoje", "verde", { y: H * .9 });
  ap(paracelso, L(136), fimL(139), RX + 2.5, 2.4, -.4, "pensa", "neutro"); E.plano(L(136), [RX + 3, 1.5, 5.2], [RX + 2.5, 1.35, 2.4]); E.anel(L(136) + .2, fimL(136), paracelso); et(136, "Paracelso", "laranja");
  E.plano(L(137), [RX + 5, 2, 6], [RX + 2, 1.2, 1.5]); et(137, "Uma explicação curiosa", "amarelo"); paracelso.faz(L(137), "aponta", "neutro");
  apD(troffea, L(138), fimL(138), RX, tz, 0, { cara: "feliz" }); ap(marido, L(138), fimL(138), RX + 1.4, tz + .2, -1, "cruza", "bravo"); sepiaTom(L(138), fimL(139));
  E.plano(L(138), [RX + .8, 1.5, tz + 3.4], [RX + .7, 1.3, tz]); E.etq(L(138) + .1, fimL(138), "Pra irritar o marido?!", "vermelho");
  [povo[1], povo[4]].forEach((b, i) => apD(b, L(139), fimL(139), RX - 2 + i * 4, tz + .4, 0, { cara: "feliz" })); apD(troffea, L(139), fimL(139), RX, tz, 0, { cara: "feliz" }); E.plano(L(139), [RX, 2, 7], [RX, 1.2, tz]); et(139, "Copiando pelo mesmo motivo", "roxo");
  E.tela(L(140), fimL(141), (c, t) => { E.emoji("🙅", W / 2, H * .38, 200); E.txt("NÃO LEVAM A SÉRIO", W / 2, H * .66, 70, "#fff"); if (t > L(141)) E.txt("muitos homens dançavam também", W / 2, H * .8, 46, "#f2b632", 800); });
  E.plano(L(142), [RX - 5, 3, 9], [RX, 1, 0]); apD(troffea, L(142), fimL(142), RX, tz, 0); et(142, "Então, o que era?", "roxo");
  function sepiaTom(a, b) { tom(a, b, "rgba(150,110,50,.16)"); }
  // ================== CAP. 10 — FATO OU TEORIA (143–167) ==================
  E.capitulo(L(143), fimL(143), 10, "Fato ou teoria");
  E.tela(L(144), fimL(147), (c, t) => { E.txt("FATOS", W / 2, H * .12, 60, "#22b35e"); [["💃", "CENTENAS DANÇARAM SEM PARAR · 1518", L(145)], ["🥁", "MÚSICOS, PALCOS... E DEPOIS A PROIBIÇÃO", L(146)], ["⛪", "LEVADOS AO SANTUÁRIO DE SÃO VITO", L(147)]].forEach(([e, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.33 + i * .2)); c.scale(q, q); c.fillStyle = "rgba(34,179,94,.18)"; M.rr(c, -820, -62, 1640, 124, 24); c.fill(); c.fillStyle = "#fff"; E.emoji(e, -730, 2, 72); E.txt(s, 40, 4, cabe(s, 46, 1400), "#fff"); E.txt("✔", 760, 4, 60, "#22b35e"); c.restore(); }); });
  [L(145), L(146), L(147)].forEach(a => M.som(a, "etiqueta", .6));
  E.tela(L(148), fimL(148), (c, t) => { E.txt("A CAUSA?", W / 2, H * .4, 140, "#7a4df0"); E.txt("AINDA É DISCUTIDA", W / 2, H * .62, 64, "#fff"); }, { som: "misterio" });
  E.plano(L(149), [X.centeio - 8, 4, 10], [X.centeio, 1, -2]); E.etq(L(149) + .1, fimL(149), "Teoria 1: envenenamento", "roxo");
  E.plano(L(150), [X.centeio - .6, 2.9, 3.6], [X.centeio - 1, 2.6, 2.2]); E.rotulo(L(150) + .4, fimL(150), espigaG, "Cravagem", { dy: 1.25, cor: "vermelho" }); et(150, "Um fungo no centeio", "amarelo");
  E.tela(L(151), fimL(151), (c, t) => { E.emoji("🍞", W / 2, H * .42, 220); E.txt("O PÃO ESTAVA CONTAMINADO?", W / 2, H * .75, 62, "#fff"); });
  ap(waller, L(152), fimL(155), X.escrita + 1, -.4, -.2, "mostra", "neutro"); E.plano(L(152), [X.escrita + 1.4, 1.5, 2.2], [X.escrita + 1, 1.35, -.4]); E.rotulo(L(152) + .3, fimL(152), waller.cab, "John Waller · historiador", { dy: .7, lado: -1 }); et(152, "Mas tem um problema", "vermelho");
  E.tela(L(153), fimL(154), (c, t) => { E.emoji("🩸", W * .3, H * .42, 170); E.txt("→", W / 2, H * .42, 140, "#f2b632"); E.emoji("🦶", W * .7, H * .42, 170); E.txt("SEM CIRCULAÇÃO NAS MÃOS E NOS PÉS", W / 2, H * .72, 54, "#fff"); if (t > L(154)) E.txt("NÃO DARIA PRA DANÇAR POR DIAS", W / 2, H * .85, 54, "#ee3148"); });
  E.tela(L(155), fimL(155), (c, t) => { E.emoji("✋", W / 2, H * .4, 200); E.txt("NENHUM RELATO DE DEDOS ESCURECIDOS", W / 2, H * .72, 56, "#fff"); E.txt("TEORIA 1: IMPROVÁVEL", W / 2, H * .86, 50, "#ee3148"); });
  ap(vito, L(156), fimL(157), X.santuario, -4.75, 0, "mostra", "neutro"); padres.forEach((b, i) => ap(b, L(156), fimL(157), X.santuario + (i ? 1.8 : -1.8), -2.6, i ? -.7 : .7, "segura", "neutro"));
  E.plano(L(156), [X.santuario + 3, 3, 5], [X.santuario, 2, -4]); E.etq(L(156) + .1, fimL(156), "Teoria 2: maldição", "roxo"); E.plano(L(157), [X.santuario + .3, 2.6, -1.8], [X.santuario, 2.2, -4.75]); et(157, "São Vito castigando", "amarelo");
  ap(waller, L(158), fimL(158), X.escrita + 1, -.4, -.2, "parado", "feliz"); E.plano(L(158), [X.escrita - 1.5, 2, 4], [X.escrita + .5, 1.2, -1]); E.etq(L(158) + .1, fimL(158), "Teoria 3: a preferida hoje", "roxo");
  E.tela(L(159), fimL(159), (c, t, k) => { c.globalAlpha = k; E.emoji("🧠", W / 2, H * .3, 160); E.txt("DOENÇA PSICOGÊNICA", W / 2, H * .56, 96, "#fff"); E.txt("EM MASSA", W / 2, H * .7, 96, "#f2b632"); c.globalAlpha = 1; }, { som: "misterio" });
  E.tela(L(160), fimL(163), (c, t) => { E.txt("COMO FUNCIONA", W / 2, H * .12, 54, "#f2b632"); [["😰", "ESTRESSE ENORME: FOME, DOENÇA, MEDO", L(161)], ["😵‍💫", "A MENTE ENTRA EM TRANSE", P(161, "transe")], ["😇", "A CRENÇA DÁ A FORMA: DANÇAR", L(162)], ["👀", "UM VÊ O OUTRO, E O CORPO OBEDECE", L(163)]].forEach(([e, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.28 + i * .17)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -800, -60, 1600, 116, 24); c.fill(); c.fillStyle = "#fff"; E.emoji(e, -710, 2, 70); E.txt(s, 40, 4, cabe(s, 46, 1380), "#fff"); c.restore(); }); });
  musicos.forEach((b, i) => ap(b, L(164), fimL(164), PX - 2.6 + i * 1.3, -2.6, .1, "segura", "feliz")); povo.slice(0, 7).forEach((b, i) => apD(b, L(164), fimL(164), PX - 6 + i * 2, 1 + (i % 2) * 1.2, (rnd(i) - .5) * .8, { cara: "triste" }));
  E.plano(L(164), [PX - 7, 4, 10], [PX, 1, 0]); et(164, "Por isso a festa piorou", "vermelho");
  ap(vito, L(165), fimL(166), X.santuario, -4.75, 0, "mostra", "neutro"); ap(troffeaV, L(165), fimL(166), X.santuario - .5, -2.6, .1, "parado", "feliz"); povoV.slice(0, 3).forEach((b, i) => ap(b, L(165), fimL(166), X.santuario + .6 + i * .9, -2.4 + i * .3, -.2, "parado", "feliz"));
  E.plano(L(165), [X.santuario + .5, 1.8, 2.2], [X.santuario, 1.4, -3]); et(165, "E o ritual funcionou", "verde"); E.plano(L(166), [X.santuario - .2, 1.5, .3], [X.santuario - .5, 1.35, -2.6]); E.etq(L(166) + .1, fimL(166), "Acreditou na maldição... e na cura", "verde");
  E.plano(L(167), [X.reno - 10, 6, 10], [X.reno, 0, -4]); et(167, "Um detalhe que reforça", "azul");
  // ================== CAP. 11 — ESTRASBURGO NÃO FOI A ÚNICA (168–174) ==================
  E.capitulo(L(168), fimL(168), 11, "Estrasburgo não foi a única");
  povo.slice(0, 6).forEach((b, i) => apD(b, L(169), fimL(170), X.reno - 8 + i * 3, 2 + (i % 2) * 1.4, (rnd(i) - .5) * .8));
  cb(L(169), fimL(170), [X.reno, 0, 2], ["aberto", "alto", "medio", "lado"], { esc: 1.8 }); E.etq(L(169) + .1, fimL(169), "1374 · rio Reno", "azul"); et(170, "Durou meses", "laranja");
  E.tela(L(171), fimL(172), (c, t) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0d3b66"); g.addColorStop(1, "#07223d"); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = "#3f8f5a"; c.fillRect(W * .1, H * .08, W * .8, H * .8); c.strokeStyle = "#5aa8e0"; c.lineWidth = 22; c.beginPath(); for (let y = 0; y <= 1; y += .02) { const x = W * (.48 + Math.sin(y * 7) * .05 + y * .06); y ? c.lineTo(x, H * (.08 + y * .8)) : c.moveTo(x, H * .08); } c.stroke(); const pts = [[.42, .2], [.56, .26], [.45, .36], [.6, .42], [.5, .52], [.58, .66], [.47, .74]]; pts.forEach(([x, y], i) => { const q = back(seg(t, L(171) + .4 + i * .35, L(171) + .7 + i * .35)); if (q <= 0) return; c.save(); c.translate(x * W, y * H); c.scale(q, q); c.fillStyle = "#ee3148"; c.beginPath(); c.arc(0, 0, 16, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 5; c.stroke(); c.restore(); }); c.save(); c.translate(W * .56, H * .56); c.fillStyle = "#fff"; M.rr(c, 20, -30, 330, 60, 30); c.fill(); E.txt("ESTRASBURGO", 185, 2, 36, "#14161c", 800); c.restore(); E.txt("1374 A 1518: TODAS PERTO DE ESTRASBURGO", W / 2, H * .95, 44, "#fff"); if (t > L(172)) { c.save(); c.translate(W * .25, H * .2); c.fillStyle = "#f2b632"; M.rr(c, -230, -40, 460, 80, 20); c.fill(); E.txt("TERRA DE SÃO VITO", 0, 3, 38, "#14161c"); c.restore(); } }, { som: "vento" });
  E.papel(L(173), fimL(173), (c, w, h) => { c.fillStyle = "#3a2410"; c.textAlign = "center"; c.font = "900 40px Georgia"; c.fillText("DESENHO DE 1564", w / 2, 60); c.strokeStyle = "#3a2410"; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const x = 110 + i * 120, y = 330; c.beginPath(); c.arc(x, y - 120, 22, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x, y - 98); c.lineTo(x + Math.sin(i) * 20, y - 20); c.moveTo(x, y - 80); c.lineTo(x - 40, y - 120 + (i % 2) * 40); c.moveTo(x, y - 80); c.lineTo(x + 45, y - 60 - (i % 2) * 50); c.moveTo(x + Math.sin(i) * 20, y - 20); c.lineTo(x - 30, y + 40); c.moveTo(x + Math.sin(i) * 20, y - 20); c.lineTo(x + 30, y + 30 - (i % 2) * 30); c.stroke(); } c.font = "800 30px Montserrat"; c.fillText("(ilustração)", w / 2, h - 40); }, { w: 860, h: 480 }); E.etq(L(173) + .3, fimL(173), "Pieter Bruegel", "laranja", { y: H * .9 });
  E.anos(L(174), fimL(174), 1518, 1800); E.etq(L(174) + .3, fimL(174), "Foram sumindo", "azul", { y: H * .88 });
  // ================== AS RESPOSTAS (175–188) ==================
  E.capitulo(L(175), fimL(175), 12, "As respostas");
  E.tela(L(176), fimL(181), (c, t) => { E.txt("AS RESPOSTAS", W / 2, H * .12, 56, "#f2b632"); [["1", "ACHAVAM QUE ERA SANGUE SUPERAQUECIDO", L(177)], ["2", "OS SAPATOS ERAM DO RITUAL DE SÃO VITO", L(179)], ["3", "FOME + DOENÇA + MEDO + CRENÇA = TRANSE", L(181)]].forEach(([n, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.34 + i * .2)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -800, -60, 1600, 120, 24); c.fill(); c.fillStyle = "#22b35e"; c.beginPath(); c.arc(-720, 0, 40, 0, 7); c.fill(); E.txt(n, -720, 4, 52, "#fff"); E.txt(s, 40, 4, cabe(s, 48, 1380), "#fff"); c.restore(); }); const qs = [[L(176), "POR QUE MAIS DANÇA?"], [L(178), "E OS SAPATOS VERMELHOS?"], [L(180), "O QUE FEZ ELES NÃO PARAREM?"]].filter(([a]) => t >= a).pop(); if (qs) E.txt(qs[1], W / 2, H * .93, 42, "#c9ced6", 800); });
  [L(177), L(179), L(181)].forEach(a => M.som(a, "etiqueta", .6));
  E.tela(L(182), fimL(182), (c, t) => { E.txt("?", W / 2, H * .42, 260, "#7a4df0"); E.txt("SEM CERTEZA ABSOLUTA", W / 2, H * .75, 64, "#fff"); });
  apD(troffea, L(183), fimL(184), RX, tz, 0); E.plano(L(183), [RX - 6, 3, 10], [RX, 1, 0]); et(183, "O que mais impressiona", "roxo"); E.plano(L(184), [RX + .5, 1.4, tz + 2.8], [RX, 1.3, tz]); et(184, "Não é a dança", "azul");
  E.tela(L(185), fimL(185), (c, t, k) => { c.globalAlpha = k; E.emoji("😨", W * .3, H * .4, 170); E.txt("=", W / 2, H * .4, 140, "#f2b632"); E.emoji("💚", W * .7, H * .4, 170); E.txt("O MESMO MEDO QUE ADOECEU", W / 2, H * .66, 60, "#fff"); E.txt("AJUDOU A CURAR", W / 2, H * .78, 60, "#22b35e"); c.globalAlpha = 1; });
  calor(L(186), M.dur); ap(troffea, L(186), fimL(187), RX + .3, -.6, 0, "parado", "neutro"); troffea.vai(L(186) + .2, RX, tz, 2.4); danca(troffea, fimL(186) - .6, fimL(187));
  E.plano(L(186), [RX - 3, 2.2, 8], [RX, 1.2, 0]); et(186, "Um passo", "laranja"); E.plano(L(187), [RX - 7, 6, 14], [RX, 1.5, -2]); et(187, "Uma das histórias mais estranhas", "roxo");
  apD(troffea, L(188), M.dur, RX, tz, 0, { cara: "feliz" }); E.plano(L(188), [RX + .3, 1.5, tz + 3.2], [RX, 1.35, tz]); E.etq(L(188) + .2, M.dur, "Deixa o like e se inscreve", "vermelho"); E.etq(P(188, "comentarios"), M.dur, "Poderia acontecer hoje?", "azul", { y: H * .88, tam: 36 });
  // ================== CAPA (depois do fim) ==================
  const TC = M.dur + .5; apD(troffea, TC, TC + 9, RX + 1.6, 1.4, -.3, { cara: "triste" }); povo.slice(0, 6).forEach((b, i) => apD(b, TC, TC + 9, RX - 1 + (i % 3) * 1.6 + 1.5, -1.2 - Math.floor(i / 3) * 1.4, (rnd(i) - .5) * .5));
  passo(t => { if (t < TC) return; M.cam.position.set(RX - .6, 1.75, 5.6); M.cam.lookAt(RX + .9, 1.25, .4); });
}
