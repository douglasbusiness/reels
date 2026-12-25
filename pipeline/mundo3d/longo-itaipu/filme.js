// Canal Emily Castro — VÍDEO LONGO horizontal: "O que tem dentro de Itaipu" — categoria 5: o que tem por trás / por dentro.
// Estilo "Longo" (ver GUIA-LONGOS.md). Fontes: Wikipedia (Itaipu Dam e Guaíra Falls), Itaipu Binacional (Itaipu em Números; Mitos e Fatos),
// PBS Building Big, IEEE/ETHW Milestone, UAI, Gazeta do Povo, 360meridianos, Sesc SP, Melhores Destinos (visita especial), Tribuna PR e SciELO (Canal da Piracema).
// A tragédia da passarela de Sete Quedas aparece só em tela de texto, com respeito.
import { longo } from "/longo.js";
export const cenario = "parque"; export const marca = "Emily Castro"; export const suave = true; export const formato = "horizontal";
export function montar(M) {
  const { L, P, U, THREE, add, caixa, cil, bola, cone, grupo, mat, passo, placa } = M, { seg, eo, io, back, lerp, rnd, clamp } = U, W = 1920, H = 1080; const E = longo(M);
  const fimL = i => i + 1 < M.tempos.linhas.length ? L(i + 1) : M.dur;
  const entre = (t, a, b) => t >= a && t < b;
  // ===== mundo largo (igual ao modelo) =====
  M.scene.children.filter(o => Math.abs(o.position.z + 6.92) < .06).forEach(o => o.visible = false);
  const chao = M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 120); chao.scale.x = 2.8; chao.material.color.set("#5fae4a");
  M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 2.6).visible = false;
  const sol = M.scene.children.find(o => o.isDirectionalLight); passo(() => { sol.position.x = M.cam.position.x - 7; sol.position.z = M.cam.position.z + 4; sol.target.position.set(M.cam.position.x + 2, 0, M.cam.position.z - 9); });
  for (let i = 0; i < 42; i++) { const m = add(new THREE.SphereGeometry(7 + rnd(i) * 4, 14, 8), ["#4f9a55", "#3f8a4e", "#5aa65a"][i % 3], -215 + i * 10.5, -3.5, -30 - (i % 2) * 6); m.scale.y = .8; m.castShadow = false; }
  for (let i = 0; i < 28; i++) { const g = grupo(-205 + i * 15, 10 + rnd(i) * 3, -36); [[0, 0, 1.3], [1.3, -.2, 1], [-1.3, -.25, .9]].forEach(([x, y, r]) => { const m = add(bola(r, 1), new THREE.MeshLambertMaterial({ color: "#fff", emissive: "#8fa8bb", flatShading: true }), x, y, 0, g); m.castShadow = false; }); }

  // ===== peças =====
  const aguas = [];
  const agua = (w, d, x, y, z, cor = "#2f86c9", pai = M.scene) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d, Math.min(40, Math.ceil(w * 1.2)), Math.min(40, Math.ceil(d * 1.2))), new THREE.MeshPhongMaterial({ color: cor, specular: "#bfe3ff", shininess: 60, flatShading: true })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; pai.add(m); aguas.push(m); return m; };
  passo(t => aguas.forEach(m => { if (!m.visible || Math.abs(m.getWorldPosition(new THREE.Vector3()).x - M.cam.position.x) > 60) return; const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * .8 + t * 1.5) * .05 + Math.sin(p.getY(i) * 1.1 - t) * .04); p.needsUpdate = true; }));
  const plano = (w, d, cor, x, y, z) => { const m = add(new THREE.PlaneGeometry(w, d), cor, x, y, z); m.rotation.x = -Math.PI / 2; m.castShadow = false; return m; };
  const moita = (x, z, s = 1, cor = "#3d9446") => { const g = grupo(x, 0, z); g.scale.setScalar(s); [[0, .4, 0, .55], [.45, .3, .1, .42], [-.42, .32, -.05, .4]].forEach(([a, b, d, r]) => add(bola(r, 1), cor, a, b, d, g)); return g; };
  const arvore = (x, z, s = 1, cor = "#3fa34d") => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(cil(.15, .22, 1.8, 7), "#7a5232", 0, .9, 0, g); add(bola(1.1, 1), cor, 0, 2.5, 0, g); add(bola(.75, 1), cor, .7, 2.2, .2, g); add(bola(.7, 1), cor, -.66, 2.25, -.1, g); return g; };
  const pedra = (x, y, z, s = 1, cor = "#8a8478") => { const m = add(new THREE.DodecahedronGeometry(s, 0), cor, x, y, z); m.rotation.set(rnd(x) * 3, rnd(z) * 3, 0); m.scale.y = .6; return m; };
  const casa = (x, z, s = 1, cor = "#f4efe2", telhado = "#b5432b", pai = M.scene) => { const g = grupo(x, 0, z, pai); g.scale.setScalar(s); add(caixa(2, 1.3, 1.6, .04), cor, 0, .65, 0, g); const t = add(cone(1.6, .9, 4), telhado, 0, 1.75, 0, g); t.rotation.y = Math.PI / 4; t.scale.z = .8; add(caixa(.4, .7, .05, .02), "#6b3b22", 0, .35, .81, g); add(caixa(.4, .35, .05, .02), "#a9d4f2", .6, .8, .81, g); return g; };
  const predio = (x, z, h, cor, pai = M.scene) => { const g = grupo(x, 0, z, pai); add(new THREE.BoxGeometry(2.2, h, 1.8), cor, 0, h / 2, 0, g); for (let a = .7; a < h - .4; a += .8) for (let b = -1; b < 2; b++) add(new THREE.BoxGeometry(.4, .45, .05), rnd(x * 3 + a + b) > .4 ? "#ffe9a3" : "#4a5d8a", b * .65, a, .91, g); return g; };
  const placaTexto = (txt, w, h, fundo = "#14213d", cor = "#fff") => placa(w, h, (c, a, b) => { c.fillStyle = fundo; M.rr(c, 0, 0, a, b, 30); c.fill(); c.fillStyle = cor; c.textAlign = "center"; c.textBaseline = "middle"; let f = b * .55; c.font = `900 ${f}px Montserrat`; while (c.measureText(txt).width > a * .9) { f--; c.font = `900 ${f}px Montserrat`; } c.fillText(txt, a / 2, b / 2 + 4); });
  const letreiroChao = (txt, x, z, w = 3, cor = "#14161c") => { const p = placa(w, w * .25, (c, a, b) => { c.fillStyle = cor; c.textAlign = "center"; c.textBaseline = "middle"; let f = b * .8; c.font = `900 ${f}px Montserrat`; while (c.measureText(txt).width > a * .95) { f--; c.font = `900 ${f}px Montserrat`; } c.fillText(txt, a / 2, b / 2); }); p.rotation.x = -Math.PI / 2; p.position.set(x, .04, z); M.scene.add(p); return p; };
  const bandeiraBR = (w, h) => placa(w, h, (c, a, b) => { c.fillStyle = "#1f9e4a"; c.fillRect(0, 0, a, b); c.fillStyle = "#ffd21f"; c.beginPath(); c.moveTo(a * .08, b / 2); c.lineTo(a / 2, b * .1); c.lineTo(a * .92, b / 2); c.lineTo(a / 2, b * .9); c.fill(); c.fillStyle = "#1d3f9a"; c.beginPath(); c.arc(a / 2, b / 2, b * .24, 0, 7); c.fill(); });
  const bandeiraPY = (w, h) => placa(w, h, (c, a, b) => { ["#d52b1e", "#ffffff", "#0038a8"].forEach((k, i) => { c.fillStyle = k; c.fillRect(0, i * b / 3, a, b / 3 + 1); }); c.fillStyle = "#e8c547"; c.beginPath(); c.arc(a / 2, b / 2, b * .1, 0, 7); c.fill(); });
  const mastro = (x, z, pais) => { const g = grupo(x, 0, z); add(cil(.04, .05, 3, 8), "#d9dde3", 0, 1.5, 0, g); const f = pais === "BR" ? bandeiraBR(1.2, .8) : bandeiraPY(1.2, .8); f.position.set(.62, 2.55, 0); f.material.side = THREE.DoubleSide; g.add(f); passo(t => f.rotation.y = Math.sin(t * 2 + x) * .12); return g; };
  const capacete = (b, cor) => { const m = add(new THREE.SphereGeometry(.315, 14, 7, 0, 6.2832, 0, 1.4), cor, 0, .29, -.01, b.cab); add(cil(.34, .34, .03, 16), cor, 0, .33, .02, b.cab); return m; };
  const caminhao = (x, z, gira = 0, cor = "#f2b632") => { const g = grupo(x, 0, z); g.rotation.y = gira; add(caixa(1.1, .9, 1, .1), cor, .9, .75, 0, g); add(caixa(.4, .35, .9, .05), "#a9d4f2", 1.2, 1, 0, g); add(caixa(1.8, .7, 1.1, .05), "#8a6a44", -.5, .75, 0, g); [[-1, .55], [-1, -.55], [.9, .55], [.9, -.55]].forEach(([a, b]) => { const r = add(cil(.28, .28, .2, 12), "#222", a, .28, b, g); r.rotation.x = Math.PI / 2; }); return g; };
  const guindaste = (x, z, h = 7, gira = 0) => { const g = grupo(x, 0, z); add(caixa(.4, h, .4, .02), "#f2b632", 0, h / 2, 0, g); const br = grupo(0, h, 0, g); add(caixa(6, .3, .3, .02), "#f2b632", 1.5, 0, 0, br); add(caixa(1, .6, .6, .05), "#4a4f5a", -1.2, -.2, 0, br); const cabo = add(cil(.02, .02, 2.5, 4), "#333", 3.6, -1.25, 0, br); add(caixa(.8, .5, .8, .05), "#9aa3ae", 3.6, -2.6, 0, br); passo(t => br.rotation.y = gira + Math.sin(t * .3 + x) * .6); return g; };
  const poeira = (t0, x, y, z, n = 14, cor = "#c9b48a", dur = 2.2) => { const ps = []; for (let i = 0; i < n; i++) { const m = add(bola(.4, 1), new THREE.MeshLambertMaterial({ color: cor, transparent: true, opacity: .8 }), x, -9, z); m.castShadow = false; ps.push(m); } M.som(t0, "trovao", .7); passo(t => ps.forEach((m, i) => { const u = (t - t0) / dur; m.visible = u > 0 && u < 1; if (!m.visible) return; const a = i / n * 6.28; m.position.set(x + Math.cos(a) * u * 3, y + u * (2 + rnd(i) * 2), z + Math.sin(a) * u * 2); m.scale.setScalar(.6 + u * 2.4); m.material.opacity = .85 * (1 - u); })); };
  const peixe = (cor = "#ff8a1f") => { const g = grupo(0, -20, 0); const c = add(bola(.22, 1), cor, 0, 0, 0, g); c.scale.set(1.6, .8, .6); const r = add(cone(.16, .3, 4), cor, -.42, 0, 0, g); r.rotation.z = Math.PI / 2; [-1, 1].forEach(s => add(bola(.04, 1), "#111", .25, .06, s * .1, g)); return g; };
  const listraAgua = (w, h) => { const cv = document.createElement("canvas"); cv.width = 64; cv.height = 256; const x = cv.getContext("2d"); for (let i = 0; i < 64; i += 4) for (let j = 0; j < 256; j += 16) { x.fillStyle = rnd(i * 7 + j) > .5 ? "#ffffff" : "#bfe3ff"; x.fillRect(i, j, 4, 10 + rnd(i + j) * 10); } const tx = new THREE.CanvasTexture(cv); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(w, h / 2); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: .92 })); passo(t => tx.offset.y = t * 1.6); return m; };

  // ===== lugares (todos ao longo do eixo x) =====
  const X = { rio: 0, tratado: -34, obra: 34, foz: 68, canal: 102, maq: 136, topo: 170, vert: 200, quedas: -68, sala: -102, salao: -136, poco: -170, pira: -202 };
  // RIO PARANÁ + a ilhota de pedra (Itaipu)
  agua(12, 40, X.rio, .03, -6); [-1, 1].forEach(s => plano(3, 40, "#c9b98a", X.rio + s * 7.4, .02, -6));
  const ilhota = grupo(X.rio, 0, -3); [[0, .3, 0, 1.1], [.9, .2, .4, .7], [-.8, .15, -.3, .8], [.2, .55, -.2, .6]].forEach(([a, b, c, s]) => pedra(X.rio + a, b, -3 + c, s));
  mastro(X.rio - 9.5, 1, "BR"); mastro(X.rio + 9.5, 1, "PY"); arvore(X.rio - 11, -4, 1.2); arvore(X.rio + 11.5, -5, 1.3, "#56b848"); moita(X.rio - 10, 3); moita(X.rio + 10, 3.5);
  const ondaSom = []; for (let i = 0; i < 3; i++) { const m = add(new THREE.TorusGeometry(1, .04, 6, 32), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true }), X.rio, 1, -3); m.rotation.x = Math.PI / 2; m.castShadow = false; ondaSom.push(m); }
  passo(t => ondaSom.forEach((m, i) => { const on = entre(t, L(14), fimL(16)); m.visible = on; if (!on) return; const u = ((t * .6 + i / 3) % 1); m.scale.setScalar(1 + u * 5); m.material.opacity = 1 - u; }));
  // TRATADO (mesa, bandeiras, documento)
  { const g = grupo(X.tratado, 0, -1); add(caixa(3.4, .12, 1.4, .03), "#6b3b22", 0, 1, 0, g); [[-1.5, -.6], [1.5, -.6], [-1.5, .6], [1.5, .6]].forEach(([a, b]) => add(cil(.05, .05, 1, 6), "#4a2a14", a, .5, b, g)); add(caixa(.7, .02, .5, .01), "#fbf7ea", 0, 1.07, .1, g); add(cil(.02, .02, .35, 6), "#14161c", .4, 1.08, .2, g).rotation.z = 1.4; }
  mastro(X.tratado - 3.2, -2.5, "BR"); mastro(X.tratado + 3.2, -2.5, "PY");
  { const g = grupo(X.tratado, 0, -5); add(caixa(9, 3.4, .4, .05), "#e9e2d0", 0, 1.7, 0, g); for (let k = -3; k <= 3; k++) add(cil(.16, .18, 3.2, 10), "#ffffff", k * 1.3, 1.6, .4, g); }
  // OBRA (canteiro)
  const blocos = []; for (let i = 0; i < 6; i++) { const b = add(caixa(2, 1, 3, .03), "#cfd3d8", X.obra - 6 + i * 2.05, 0, -5); blocos.push([b, 1.5 + rnd(i) * 3.5]); }
  passo(t => blocos.forEach(([b, h], i) => { const k = clamp(.25 + .75 * seg(t, L(27) + i * .3, fimL(38))); b.scale.y = h * k; b.position.y = h * k / 2; }));
  guindaste(X.obra - 4, -8, 8, .4); guindaste(X.obra + 5, -8.5, 9, 2.4);
  const caminhoes = [caminhao(0, 0, 0), caminhao(0, 0, Math.PI, "#ff7a1a")]; passo(t => caminhoes.forEach((g, i) => { g.position.set(X.obra - 9 + ((t * 2.2 + i * 9) % 18), 0, 1 + i * 1.6); if (i) g.position.x = X.obra + 9 - ((t * 2.2 + i * 9) % 18); }));
  plano(26, 16, "#b9a27a", X.obra, .015, -2);
  // FOZ DO IGUAÇU (cresce)
  const fozCasas = []; for (let i = 0; i < 24; i++) { const x = X.foz - 11 + (i % 8) * 3.1, z = -6 + Math.floor(i / 8) * 3.4; const g = i % 5 === 3 ? predio(x, z - 1, 3 + rnd(i) * 4, ["#6f86b8", "#8a9fca", "#c9ced6"][i % 3]) : casa(x, z, .9 + rnd(i) * .2, ["#f4efe2", "#f6d7a7", "#cfe3f2", "#f2c5c5"][i % 4]); fozCasas.push([g, i < 5 ? 0 : (i - 5) / 19]); }
  passo(t => fozCasas.forEach(([g, d]) => { const k = d === 0 ? 1 : back(seg(t, lerp(L(34), fimL(37), d), lerp(L(34), fimL(37), d) + .4)); g.visible = k > .01 || t < L(34) - 5; g.scale.y = t < L(34) - 5 ? 1 : Math.max(.01, k); }));
  plano(28, 4, "#7a7f8a", X.foz, .02, 2.8); { const p = placaTexto("FOZ DO IGUAÇU", 3, .6, "#22543d"); p.position.set(X.foz + 9, 1.6, 3.6); M.scene.add(p); }
  // CANAL DE DESVIO (vista de cima)
  const C = X.canal; plano(30, 44, "#9c8a6a", C, .012, -8);
  const leito = plano(6, 44, "#7a6040", C - 3, .02, -8); const rioVelho = agua(6, 44, C - 3, .05, -8); const canalAgua = agua(3.4, 30, C + 5, .05, -8);
  [-6.2, .2].forEach(x => add(caixa(.6, .6, 44, .05), "#8a8478", C + x, .3, -8)); [3.1, 6.9].forEach(x => add(caixa(.5, .9, 30, .05), "#6f6a60", C + x, .45, -8));
  const ens = [-1, 1].map(s => add(caixa(6.2, .9, 1.2, .1), "#a08a64", C - 3, .45, -8 + s * 9));
  const maquinas = [0, 1, 2].map(i => caminhao(C + 5, -14 + i * 6, Math.PI / 2, ["#f2b632", "#ff7a1a", "#f2b632"][i]));
  passo(t => { const aberto = t >= L(51) + .6; canalAgua.visible = aberto; maquinas.forEach((g, i) => { g.visible = !aberto; g.position.z = -14 + i * 6 + Math.sin(t + i) * .8; }); ens.forEach(e => e.visible = t >= L(51)); const seco = t >= L(53); rioVelho.visible = !seco || t < L(44) - 1; rioVelho.position.y = seco ? -1 : .05; });
  const paredeNova = add(caixa(6, 1, 1.4, .04), "#cfd3d8", C - 3, 0, -8); passo(t => { const k = seg(t, L(55), fimL(56)); paredeNova.visible = k > 0; paredeNova.scale.y = Math.max(.01, k * 2.4); paredeNova.position.y = k * 1.2; });
  // MAQUETE EM CORTE da barragem (o coração do vídeo)
  const B = X.maq, maq = grupo(B, 0, -1.5);
  add(new THREE.BoxGeometry(26, .5, 4.4), "#8a6a44", 0, .25, 0, maq);   // leito de rocha
  const forma = new THREE.Shape(); [[-1.6, 0], [3.6, 0], [.2, 6.2], [-1.6, 6.2]].forEach(([x, y], i) => i ? forma.lineTo(x, y) : forma.moveTo(x, y));
  const furo = new THREE.Path(); [[-.9, .8], [2.2, .8], [.1, 4.9], [-.9, 4.9]].forEach(([x, y], i) => i ? furo.lineTo(x, y) : furo.moveTo(x, y)); forma.holes.push(furo);
  const corpoB = add(new THREE.ExtrudeGeometry(forma, { depth: 4, bevelEnabled: false }), "#cfd3d8", 0, .5, -2, maq);
  add(new THREE.BoxGeometry(3.4, 4.3, .1), "#7d848e", .5, 3.3, -1.9, maq);   // fundo do vão oco
  [1.6, 2.6, 3.6, 4.6].forEach((y, i) => add(new THREE.BoxGeometry(i < 2 ? 2.6 - i * .4 : 1.6 - (i - 2) * .5, .07, 3.6), "#a9b0b8", -.1 + (i < 2 ? .3 : -.2), y + .5, -.1, maq));
  for (let k = 0; k < 8; k++) add(new THREE.BoxGeometry(.3, .08, .5), "#f2b632", -.6 + k * .02, 1.4 + k * .4, 1.2 - k * .3, maq);
  const elev = add(caixa(.4, .55, .4, .03), "#ff7a1a", -.6, 1.6, .6, maq); passo(t => elev.position.y = 1.7 + (Math.sin(t * .7) * .5 + .5) * 3);
  const sensores = [[.9, 1.6], [.2, 3.1], [-.5, 4.4]].map(([x, y]) => add(bola(.09, 1), new THREE.MeshBasicMaterial({ color: "#3ddc6f" }), x, y, 1.6, maq)); passo(t => sensores.forEach((m, i) => m.visible = Math.sin(t * 4 + i * 2) > -.3));
  const lago = add(new THREE.BoxGeometry(11.4, 1, 4.2), new THREE.MeshPhongMaterial({ color: "#2f86c9", transparent: true, opacity: .85, shininess: 60 }), -7.3, 0, 0, maq);
  const nivelLago = t => t < L(92) ? .35 : lerp(.35, 5.4, io(seg(t, L(93), fimL(96))));
  passo(t => { const h = nivelLago(t); lago.scale.y = h; lago.position.y = .5 + h / 2; });
  const jusante = add(new THREE.BoxGeometry(7, .35, 4.2), new THREE.MeshPhongMaterial({ color: "#3a95d6", transparent: true, opacity: .85 }), 9.5, .68, 0, maq);
  const conduto = add(cil(.2, .2, 7, 14), "#3a4250", 1.65, 3.05, 2.2, maq); conduto.rotation.z = .96;
  const casaM = grupo(5, .5, 0, maq); add(new THREE.BoxGeometry(2.8, 2.6, .2), "#c3c8ce", 0, 1.3, -1.9, casaM); add(new THREE.BoxGeometry(2.8, .2, 4), "#b5bcc5", 0, 2.6, 0, casaM); add(new THREE.BoxGeometry(.2, 2.6, 4), "#c3c8ce", 1.4, 1.3, 0, casaM);
  const gerador = add(cil(.75, .75, .8, 20), "#d62839", 0, 1.8, .2, casaM); const eixo = add(cil(.1, .1, 1.4, 8), "#9aa3ae", 0, 1, .2, casaM);
  const rotor = grupo(0, .45, .2, casaM); add(cil(.35, .35, .3, 12), "#c9a227", 0, 0, 0, rotor); for (let k = 0; k < 9; k++) { const p = add(caixa(.75, .22, .06, .02), "#e0b83a", 0, 0, 0, rotor); p.position.set(Math.cos(k * .7) * .45, 0, Math.sin(k * .7) * .45); p.rotation.y = -k * .7; p.rotation.x = .5; }
  const marcaG = add(caixa(.3, .82, .1, .02), "#ffffff", .62, 1.8, .2, casaM);
  passo(t => { const v = t >= L(105) ? 6 : .0; rotor.rotation.y = t * v; gerador.rotation.y = t * v; marcaG.position.set(Math.cos(t * v) * .7, 1.8, .2 + Math.sin(t * v) * .7); });
  const raios = []; for (let i = 0; i < 5; i++) { const m = add(cone(.08, .5, 4), new THREE.MeshBasicMaterial({ color: "#ffe14d" }), 0, 0, 0, casaM); m.castShadow = false; raios.push(m); } passo(t => raios.forEach((m, i) => { const on = t >= L(110) && t < fimL(113); m.visible = on; if (!on) return; const u = (t * 1.2 + i / 5) % 1; m.position.set(.9 + u * 3, 3 + u * 2.2, .2); m.rotation.z = -1; }));
  const gotas = []; for (let i = 0; i < 18; i++) { const m = add(bola(.1, 1), new THREE.MeshBasicMaterial({ color: "#bfe3ff" }), 0, -20, 0, maq); m.castShadow = false; gotas.push(m); } passo(t => gotas.forEach((m, i) => { const on = t >= L(108) && t < fimL(110); m.visible = on; if (!on) return; const u = (t * .5 + i / 18) % 1; m.position.set(lerp(-1.2, 4.5, u), lerp(5.05, 1.05, u), 2.2 + Math.sin(i) * .1); }));
  { const p = placaTexto("ITAIPU · MAQUETE EM CORTE", 4, .5, "#14213d"); p.position.set(B - 8, .8, 1.1); M.scene.add(p); }
  // TOPO DA BARRAGEM
  const T = X.topo; { const g = grupo(T, 0, -2); add(new THREE.BoxGeometry(30, 4, 2.2), "#cfd3d8", 0, 2, 0, g); add(new THREE.BoxGeometry(30, .06, 1.6), "#3a3f48", 0, 4.03, 0, g); for (let k = 0; k < 14; k++) add(new THREE.BoxGeometry(.9, .07, .1), "#ffd21f", -13 + k * 2, 4.06, 0, g); [-1, 1].forEach(s => add(new THREE.BoxGeometry(30, .5, .12), "#e9ecef", 0, 4.3, s * 1.05, g)); for (let k = 0; k < 10; k++) add(cil(.05, .05, 1.4, 6), "#9aa3ae", -14 + k * 3.1, 4.7, -1.05, g); }
  plano(30, 30, "#2f86c9", T, 3.7, -18); agua(30, 30, T, 3.72, -18); agua(30, 6, T, .05, 5, "#3a95d6");
  // VERTEDOURO
  const V = X.vert; const rampas = [-4, 0, 4].map(dx => { const g = grupo(V + dx, 0, -2); const r = add(new THREE.BoxGeometry(2.6, .4, 8), "#cfd3d8", 0, 2.2, 0, g); r.rotation.x = -.45; add(new THREE.BoxGeometry(2.6, .6, 1), "#cfd3d8", 0, .5, 4, g).rotation.x = .5; [-1, 1].forEach(s => add(new THREE.BoxGeometry(.2, 1.2, 8), "#b5bcc5", s * 1.35, 2.6, 0, g).rotation.x = -.45); const comp = add(caixa(2.4, 1.2, .3, .05), "#d62839", 0, 4.6, -3.8, g); return [g, comp]; });
  add(new THREE.BoxGeometry(14, 5, 1.6), "#b5bcc5", V, 2.5, -6.5); plano(16, 10, "#2f86c9", V, 4.9, -12); agua(20, 8, V, .05, 7, "#3a95d6");
  const jatos = []; for (let i = 0; i < 70; i++) { const m = add(bola(.16 + rnd(i) * .12, 1), new THREE.MeshBasicMaterial({ color: rnd(i + 2) > .5 ? "#ffffff" : "#cfe8ff", transparent: true, opacity: .9 }), 0, -20, 0); m.castShadow = false; jatos.push(m); }
  passo(t => { const aberto = t >= L(142) + .6; rampas.forEach(([g, c]) => c.position.y = aberto ? 6 : 4.6); jatos.forEach((m, i) => { m.visible = aberto && Math.abs(M.cam.position.x - V) < 40; if (!m.visible) return; const u = (t * .45 + i / 70) % 1, lane = [-4, 0, 4][i % 3], z0 = -5.5; let x = V + lane + (rnd(i) - .5) * 2, y, z; if (u < .6) { const q = u / .6; z = lerp(z0, 2, q); y = lerp(4.3, 1.2, q); } else { const q = (u - .6) / .4; z = 2 + q * 7; y = 1.2 + Math.sin(q * Math.PI) * 3.2 - q * .6; } m.position.set(x, y, z); }); });
  // SETE QUEDAS
  const Q = X.quedas; add(new THREE.BoxGeometry(30, 3.2, 14), "#7d6f5a", Q, 1.6, -13); agua(30, 14, Q, 3.25, -13); const lagoQ = add(new THREE.BoxGeometry(30, 1, 5), new THREE.MeshPhongMaterial({ color: "#2f86c9", shininess: 60 }), Q, 0, -3.5);
  const quedas = []; for (let k = 0; k < 7; k++) { const m = listraAgua(2.2 + rnd(k) * .8, 3.3); m.position.set(Q - 12 + k * 4, 1.65, -5.95); M.scene.add(m); quedas.push(m); pedra(Q - 10 + k * 4, 2.6, -5.6, .9, "#6f6455"); }
  const nevoa = []; for (let i = 0; i < 26; i++) { const m = add(bola(.5, 1), new THREE.MeshLambertMaterial({ color: "#ffffff", transparent: true, opacity: .55 }), Q - 12 + (i % 7) * 4 + (rnd(i) - .5), .4, -5.2); m.castShadow = false; nevoa.push(m); }
  const nivelQ = t => t < L(100) ? .3 : lerp(.3, 3.6, io(seg(t, L(100), fimL(100) - .5)));
  passo(t => { const h = nivelQ(t); lagoQ.scale.y = h; lagoQ.position.y = h / 2; quedas.forEach(m => { m.scale.y = clamp(1 - (h - .3) / 3.2, .01, 1); m.position.y = 3.3 - 3.3 * m.scale.y / 2; m.visible = h < 3.4; }); nevoa.forEach((m, i) => { m.visible = h < 2; m.scale.setScalar(.8 + Math.sin(t * 2 + i) * .25); }); });
  const passarela = grupo(Q + 9, 0, -1); add(new THREE.BoxGeometry(8, .1, .9), "#8a6a44", 0, 1.3, 0, passarela); [-1, 1].forEach(s => add(cil(.02, .02, 8, 4), "#5a3a1a", 0, 1.9, s * .45, passarela).rotation.z = Math.PI / 2); [-4, 4].forEach(x => add(cil(.08, .08, 2.4, 6), "#5a3a1a", x, 1.2, 0, passarela)); passo(t => passarela.visible = t < L(84) + 1);
  const fazendaQ = casa(Q - 9, 6.5, 1.1); arvore(Q - 13, 5.5, 1.1); [Q - 14, Q + 14].forEach(x => arvore(x, 1, 1.2));
  const velas = []; for (let i = 0; i < 12; i++) { const g = grupo(Q - 5 + (i % 6) * 2, 0, 2.5 + Math.floor(i / 6) * 1.2); add(cil(.06, .06, .3, 6), "#fbf7ea", 0, .15, 0, g); const f = add(cone(.05, .14, 6), new THREE.MeshBasicMaterial({ color: "#ffb02e" }), 0, .38, 0, g); f.castShadow = false; velas.push([g, f]); } passo(t => velas.forEach(([g, f], i) => { g.visible = entre(t, L(87), fimL(89)); f.scale.y = 1 + Math.sin(t * 11 + i) * .25; }));
  // SALA DE CONTROLE (com a linha da fronteira no chão)
  const S = X.sala; plano(16, 12, "#e3e6ea", S, .02, -2); const linha = plano(.16, 12, "#ffd21f", S, .03, -2);
  letreiroChao("BRASIL", S - 2.6, -.8, 2.6, "#1f9e4a"); letreiroChao("PARAGUAI", S + 2.6, -.8, 2.6, "#d52b1e");
  add(new THREE.BoxGeometry(16, 4.2, .3), "#c9ced6", S, 2.1, -8);
  const painel = placa(10, 2.2, (c, a, b) => {}, 128); painel.position.set(S, 2.6, -7.8); M.scene.add(painel);
  const desenhaPainel = on => painel.redesenha((c, a, b) => { c.fillStyle = "#14213d"; c.fillRect(0, 0, a, b); for (let i = 0; i < 20; i++) { const x = 20 + i * (a - 40) / 20, br = i < 10; c.fillStyle = i < on ? (br ? "#22b35e" : "#2f7df6") : "#30323a"; M.rr(c, x + 4, b * .25, (a - 40) / 20 - 8, b * .4, 8); c.fill(); c.fillStyle = "#fff"; c.font = `800 ${b * .12}px Montserrat`; c.textAlign = "center"; c.fillText(br ? "60" : "50", x + (a - 40) / 40, b * .82); } c.fillStyle = "#fff"; c.font = `900 ${b * .13}px Montserrat`; c.textAlign = "left"; c.fillText("UNIDADES GERADORAS", 24, b * .15); });
  desenhaPainel(20); let ultOn = -1; passo(t => { const on = t < L(105) ? 20 : t < L(112) ? 1 : t < fimL(113) ? Math.min(20, 1 + Math.floor((t - L(112)) * 4)) : 20; if (on !== ultOn) { desenhaPainel(on); ultOn = on; } });
  [[-4.5, -4], [-1.8, -4.5], [1.8, -4.5], [4.5, -4]].forEach(([x, z], i) => { const g = grupo(S + x, 0, z); g.rotation.y = x < 0 ? .25 : -.25; add(caixa(2.2, .9, .9, .05), "#7d848e", 0, .45, 0, g); for (let k = 0; k < 2; k++) { const tl = add(new THREE.BoxGeometry(.8, .5, .05), new THREE.MeshBasicMaterial({ color: k ? "#7fd3ff" : "#3ddc6f" }), -.45 + k * .9, 1.25, -.25, g); tl.rotation.x = -.2; } });
  // SALÃO DAS MÁQUINAS (tampas vermelhas dos geradores)
  const SM = X.salao; plano(30, 10, "#d9dce1", SM, .02, -2); add(new THREE.BoxGeometry(30, 6, .3), "#e9ecef", SM, 3, -7.2); for (let k = 0; k < 6; k++) add(new THREE.BoxGeometry(1.2, 2, .1), "#a9d4f2", SM - 12.5 + k * 5, 4, -7);
  const tampas = []; for (let k = 0; k < 6; k++) { const g = grupo(SM - 12 + k * 4.8, 0, -2.5); add(cil(1.6, 1.6, .12, 32), "#d62839", 0, .06, 0, g); const b = grupo(0, .14, 0, g); add(new THREE.BoxGeometry(2.8, .03, .2), "#ffffff", 0, 0, 0, b); tampas.push(b); } passo(t => tampas.forEach((b, i) => b.rotation.y = t * 1.5 + i));
  const ponte = add(new THREE.BoxGeometry(1, .5, 10), "#f2b632", SM, 5.5, -2); passo(t => ponte.position.x = SM + Math.sin(t * .2) * 10);
  // POÇO DA TURBINA (no fundo)
  const PC = X.poco; plano(12, 10, "#5a6270", PC, .02, -2); add(new THREE.BoxGeometry(12, 6, .3), "#4a4f5a", PC, 3, -7);
  const turb = grupo(PC, 1.4, -3); add(cil(.9, .9, .9, 16), "#c9a227", 0, 0, 0, turb); for (let k = 0; k < 13; k++) { const p = add(caixa(2.2, .7, .12, .03), "#e0b83a", 0, 0, 0, turb); p.position.set(Math.cos(k * .483) * 1.5, 0, Math.sin(k * .483) * 1.5); p.rotation.y = -k * .483; p.rotation.x = .6; }
  add(cil(.3, .3, 5, 12), "#9aa3ae", PC, 4, -3); const luzP = new THREE.PointLight("#9fd0ff", 6, 14, 1.4); luzP.position.set(PC, 4, 1); M.scene.add(luzP);
  passo(t => turb.rotation.y = t * 5);
  // CANAL DA PIRACEMA (piscinas em degraus)
  const PI = X.pira; const degraus = []; for (let k = 0; k < 8; k++) { const x = PI - 12 + k * 3.2, z = (k % 2 ? -1 : 1) * 1.4 - 2, y = .3 + k * .45; add(new THREE.BoxGeometry(3, y, 2.6), "#9c8a6a", x, y / 2, z); agua(2.6, 2.2, x, y + .02, z); degraus.push([x, y + .1, z]); }
  add(new THREE.BoxGeometry(30, 6, 1.4), "#cfd3d8", PI, 3, -9); agua(30, 6, PI, 5.9, -13);
  const peixes = [0, 1, 2, 3, 4, 5].map(i => peixe(["#ff8a1f", "#9aa3ae", "#f2b632", "#ff8a1f", "#c9ced6", "#ff5a3a"][i]));
  passo(t => peixes.forEach((p, i) => { const on = entre(t, L(146), fimL(152)); p.visible = on; if (!on) return; const u = ((t * .18 + i / 6) % 1) * 7, k = Math.floor(u), f = u - k, a = degraus[k], b = degraus[k + 1]; p.position.set(lerp(a[0], b[0], f), lerp(a[1], b[1], f) + Math.sin(f * Math.PI) * .9, lerp(a[2], b[2], f) + Math.sin(i) * .3); p.rotation.z = Math.cos(f * Math.PI) * .7; p.rotation.y = -Math.atan2(b[2] - a[2], b[0] - a[0]); }));
  moita(PI - 14, 2, 1.2); arvore(PI + 14, 0, 1.2); arvore(PI - 15, -4, 1.1);

  // ===== elenco =====
  const jan = new Map();
  const ator = o => { const b = M.boneco(o); jan.set(b, []); b.ajuste = t => { b.g.visible = jan.get(b).some(([a, z]) => t >= a && t < z); }; return b; };
  const ap = (b, t0, t1, x, z, gira = 0, pose = "parado", cara = "neutro") => { jan.get(b).push([t0, t1]); b.vai(t0 - .02, x, z, .02); b.gira(t0 - .4, gira); b.faz(t0, pose, cara); return b; };
  const guia = ator({ pele: "#e8b48c", cabelo: "#5a3a22", roupa: "#2f7df6", calca: "#22345f", tenis: "#ffffff", penteado: "longo" }); capacete(guia, "#ffffff");
  const voce = ator({ pele: "#c99a6e", cabelo: "#15100c", roupa: "#ff7a1a", calca: "#2a3350", tenis: "#ffffff", penteado: "topete" });
  const domingos = ator({ pele: "#c48d5f", cabelo: "#15100c", roupa: "#2f5d8a", calca: "#2f5d8a", tenis: "#5a3a22", barba: true }); capacete(domingos, "#ff7a1a");
  const barr = [0, 1, 2, 3, 4].map(i => { const b = ator({ pele: ["#e8c39a", "#b98458", "#dcae84", "#8a5534", "#efcaa4"][i], cabelo: "#15100c", roupa: ["#2f5d8a", "#f2b632", "#2f5d8a", "#22b35e", "#7d7a4a"][i], calca: "#2a3350", tenis: "#5a3a22" }); capacete(b, ["#f2b632", "#ffffff", "#ff7a1a", "#f2b632", "#ffffff"][i]); return b; });
  const dipBR = ator({ pele: "#e8c39a", cabelo: "#5a5a5a", roupa: "#1b1f2b", calca: "#1b1f2b", tenis: "#111", oculos: true }), dipPY = ator({ pele: "#d9a878", cabelo: "#15100c", roupa: "#2a2f3d", calca: "#2a2f3d", tenis: "#111" });
  const turistas = Array.from({ length: 8 }, (_, i) => ator({ pele: ["#e8c39a", "#efcaa4", "#c48d5f", "#dcae84"][i % 4], cabelo: i % 3 ? "#15100c" : "#7a5232", roupa: ["#e84a5f", "#2f7df6", "#f2b632", "#2bb3a3", "#7a5cd6", "#f4f1e8"][i % 6], calca: "#2a3350", penteado: ["curto", "longo", "coque", "cachos"][i % 4], altura: .92 + rnd(i) * .12 }));
  const familia = [0, 1, 2].map(i => ator({ pele: "#c99a6e", cabelo: "#15100c", roupa: ["#a8763e", "#e07a9a", "#3aa0ff"][i], calca: "#3b3226", penteado: ["curto", "longo", "curto"][i], altura: [1, .95, .66][i], bone: i === 0 ? "#d9c27a" : null }));
  const opBR = ator({ pele: "#e8c39a", cabelo: "#15100c", roupa: "#1f9e4a", calca: "#2a3350" }), opPY = ator({ pele: "#d9a878", cabelo: "#15100c", roupa: "#d52b1e", calca: "#2a3350", penteado: "coque" });
  // o "você" anda em cima da barragem: sobe para a altura do topo nas janelas certas
  const alturaVoce = [[L(126), fimL(128), 4.06]]; passo(t => { const h = alturaVoce.find(([a, b]) => entre(t, a, b)); voce.g.position.y = h ? h[2] : 0; });

  // ===== camadas =====
  const tom = (t0, t1, cor) => M.camada((c, t) => { if (t >= t0 && t < t1) { c.fillStyle = cor; c.fillRect(0, 0, W, H); } });
  const tremer = (t0, t1) => M.camada((c, t) => { if (!entre(t, t0, t1)) return; c.fillStyle = `rgba(255,255,255,${.04 + Math.abs(Math.sin(t * 40)) * .05})`; c.fillRect(0, 0, W, H); });
  const grade = (c, t, a, b, n, cols, emoji, x0, y0, passoX, passoY, f) => { const q = Math.floor(n * seg(t, a, b)); for (let i = 0; i < q; i++) E.emoji(emoji, x0 + (i % cols) * passoX, y0 + Math.floor(i / cols) * passoY, f); };

  const cb = E.cobre, PESSOA = ["close", "medio", "lado", "aberto", "baixo"];
  const TOMQ = { aberto: [[1, 6, 30], [1, 3, -1.5]], medio: [[-14, 8, 22], [0, 3, -1.5]], lado: [[18, 6, 20], [3, 2.6, -1.5]], close: [[.4, 3.4, 12], [.3, 3, -1.5]], alto: [[1, 20, 20], [1, 2, -1.5]], baixo: [[-6, 1.5, 16], [0, 3.6, -1.5]] };
  const MQ = (t0, t1, ordem = ["aberto", "medio", "lado", "alto"]) => { let t = t0, i = 0; while (t < t1 - 1.2 || i === 0) { const [p, a] = TOMQ[ordem[i % ordem.length]]; E.plano(t, [B + p[0], p[1], p[2]], [B + a[0], a[1], a[2]]); i++; t += 3 + (rnd(i + t0) - .5) * .8; } };
  // ================== ABERTURA (0–9) ==================
  ap(opBR, 0, fimL(1), S - 2.2, -2.6, .5, "parado", "feliz"); ap(opPY, 0, fimL(1), S + 2.2, -2.6, -.5, "parado", "feliz"); ap(voce, L(1), fimL(1), S - .9, -.5, 1.4, "parado", "feliz"); voce.vai(L(1) + 1, S + 1.2, -.5, 2.2);
  E.plano(0, [S, 7, 7], [S, 0, -2]); E.etq(.3, L(1), "Uma linha no chão", "amarelo"); E.rotulo(.8, L(1) - .3, linha, "Fronteira", { dy: 0, cor: "amarelo" });
  E.plano(L(1), [S, 1.3, 5], [S, .9, -1]); E.etq(L(1) + .2, fimL(1), "Brasil ⟷ Paraguai", "verde"); E.plano(L(1) + 2.8, [S + 3, 1.4, 3], [S + .6, 1.1, -1]);
  E.tela(L(2), fimL(2), (c, t, k) => { const a = eo(seg(t, L(2), fimL(2) - .8)), hh = 640 * a; c.fillStyle = "#cfd3d8"; c.fillRect(W * .2, H * .9 - hh, 260, hh); c.fillStyle = "#8e959e"; for (let i = 0; i < Math.floor(65 * a); i++) c.fillRect(W * .2, H * .9 - i * 640 / 65, 260, 2); E.txt("196 METROS", W * .62, H * .42, 110, "#fff"); E.txt("≈ PRÉDIO DE 65 ANDARES", W * .62, H * .54, 46, "#f2b632", 800); });
  MQ(L(3), fimL(4), ["aberto", "medio"]); E.etq(L(3) + .3, fimL(3), "Por dentro: oca", "vermelho"); E.rotulo(L(3) + .8, fimL(4), corpoB, "Espaço vazio", { dy: 3.2, cor: "vermelho" });
  E.tela(L(5), fimL(8), (c, t) => { E.txt("3 PERGUNTAS", W / 2, H * .15, 60, "#f2b632"); [["1", "COMO SE TIRA UM RIO DO LUGAR?", L(6)], ["2", "CADÊ A MAIOR CACHOEIRA DO MUNDO?", L(7)], ["3", "POR QUE AS MÁQUINAS TÊM DOIS RITMOS?", L(8)]].forEach(([n, s, a], i) => { const q = back(seg(t, a - .1, a + .25)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.36 + i * .19)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -760, -60, 1520, 120, 24); c.fill(); E.txt(n, -680, 4, 70, "#f2b632"); E.txt(s, 40, 4, 50, "#fff", 900); c.restore(); }); });
  [6, 7, 8].forEach(i => M.som(L(i), "etiqueta", .7));
  E.plano(L(9), [B - 14, 9, 22], [B, 2, -1]); E.plano(L(9) + 1.4, [B + 4, 3, 13], [B, 2.4, -1]); E.etq(L(9) + .2, fimL(9), "Usina de Itaipu", "azul");
  // ================== CAP. 1 — A PEDRA QUE CANTA (10–24) ==================
  E.capitulo(L(10), fimL(10) + .3, 1, "A pedra que canta");
  E.mapa(fimL(10) + .3, fimL(12), [{ x: .36, y: .46, nome: "BRASIL", cor: "#22b35e" }, { x: .58, y: .66, nome: "PARAGUAI", cor: "#ee3148", de: L(12) }, { x: .5, y: .56, nome: "RIO PARANÁ", cor: "#2f7df6", de: L(11) + 1 }], [], { titulo: "América do Sul" });
  E.plano(L(13), [X.rio - 6, 5, 9], [X.rio, 0, -3]); E.plano(L(13) + 2.6, [X.rio + 2.5, 1.3, 2], [X.rio, .4, -3]); E.rotulo(L(13) + .5, fimL(13), ilhota, "Itaipu", { dy: 1 });
  E.plano(L(14), [X.rio, 2, 4], [X.rio, .6, -3]); E.etq(L(14) + .2, fimL(15), "Itaipu = a pedra que canta", "amarelo"); M.som(L(14) + .4, "vento", .6);
  E.plano(L(15) - .05, [X.rio - 3, .6, 1], [X.rio, .5, -3]); E.plano(L(16), [X.rio + 5, 3, 6], [X.rio, .5, -3]); E.etq(L(16) + .1, fimL(16), "Guarda essa ideia", "roxo");
  E.tela(L(17), fimL(18), (c, t) => { const a = eo(seg(t, L(17), fimL(17))); E.emoji("⚡", W / 2, H * .45, 260 + Math.sin(t * 6) * 10); E.txt("ENERGIA", W / 2, H * .78, 90 * a + 1, "#f2b632"); if (t > L(18)) E.txt("MUITA ENERGIA", W / 2, H * .9, 50, "#fff", 800); });
  E.plano(L(19), [X.rio, 8, 12], [X.rio, 0, -4]); E.etq(L(19) + .2, fimL(19), "O rio era dos dois", "laranja");
  ap(dipBR, L(20), fimL(20), X.tratado - .9, -1.9, .1, "segura", "neutro"); ap(dipPY, L(20), fimL(20), X.tratado + .9, -1.9, -.1, "segura", "neutro");
  E.plano(L(20), [X.tratado, 3, 6], [X.tratado, 1, -1.5]); E.etq(L(20) + .2, fimL(20), "26 de abril de 1973", "azul"); E.plano(L(20) + 3, [X.tratado + 1.5, 1.6, 2.5], [X.tratado, 1.2, -1.5]); dipBR.faz(L(20) + 3.5, "acena", "feliz"); dipPY.faz(L(20) + 3.5, "acena", "feliz");
  E.papel(P(20, "acordo") - .1, fimL(20), (c, w, h, t) => { E.txt("TRATADO DE ITAIPU", w / 2, 80, 52, "#14161c"); c.fillStyle = "#b9b1a0"; for (let i = 0; i < 5; i++) c.fillRect(70, 140 + i * 36, w - 140 - (i % 2) * 80, 14); E.txt("BRASIL", w * .28, 400, 34, "#1f9e4a", 800); E.txt("PARAGUAI", w * .72, 400, 34, "#d52b1e", 800); c.strokeStyle = "#14161c"; c.lineWidth = 4; [.28, .72].forEach(x => { c.beginPath(); for (let i = 0; i < 30; i++) c.lineTo(w * x - 110 + i * 7, 350 + Math.sin(i * .9) * 14); c.stroke(); }); }, { w: 760, h: 460 });
  E.tela(L(21), fimL(22), (c, t) => { const a = eo(seg(t, L(21), L(21) + 1)); c.fillStyle = "#1f9e4a"; c.fillRect(0, 0, W / 2 * a, H); c.fillStyle = "#d52b1e"; c.fillRect(W - W / 2 * a, 0, W / 2 * a, H); E.txt("50%", W * .25, H * .45, 180, "#fff"); E.txt("50%", W * .75, H * .45, 180, "#fff"); E.txt("BRASIL", W * .25, H * .62, 60, "#fff", 800); E.txt("PARAGUAI", W * .75, H * .62, 60, "#fff", 800); });
  ap(opBR, L(23), fimL(24), S - 1, -1.8, .4, "aponta", "feliz"); ap(opPY, L(23), fimL(24), S + 1, -1.8, -.4, "apontaE", "feliz"); E.plano(L(23), [S, 6, 6], [S, 0, -2]); E.plano(L(24), [S + .3, 1.3, 4.8], [S, .4, -2]); E.etq(L(23) + .1, fimL(24), "Até a sala de controle", "amarelo");
  // ================== CAP. 2 — OS BARRAGEIROS (25–38) ==================
  E.capitulo(L(25), fimL(25) + .2, 2, "Os barrageiros");
  cb(fimL(25) + .2, fimL(26), [X.obra, 0, -3], ["aberto", "alto"], { esc: 1.8 }); E.etq(L(26) + .1, fimL(26), "Uma loucura", "vermelho");
  barr.forEach((b, i) => ap(b, L(27), fimL(31), X.obra - 5 + i * 2.4, -1.5 + (i % 2) * 1.6, (rnd(i) - .5) * .8, i % 2 ? "segura" : "aponta", "neutro"));
  E.plano(L(27), [X.obra - 8, 5, 12], [X.obra, 1.5, -4]); E.etq(L(27) + .2, fimL(27), "1975 · começam as obras", "azul"); poeira(L(27) + 1, X.obra + 2, .5, -6);
  ap(domingos, L(28), fimL(33), X.obra + 6.5, 4.2, -.5, "parado", "feliz"); domingos.vai(L(28) + .2, X.obra + 2, 4.2, 3);
  cb(L(28), fimL(29), [X.obra + 4, 0, 4.2], ["costas", "lado", "aberto"]);
  E.tela(L(30), fimL(30), (c, t) => { const f = seg(t, L(30), fimL(30) - .6); E.dial(W / 2, H * .47, 300, f, { cor: "#f2b632" }); E.txt(Math.round(40000 * f).toLocaleString("pt-BR"), W / 2, H * .45, 130, "#fff"); E.txt("TRABALHADORES NO AUGE", W / 2, H * .58, 40, "#c9ced6", 800); E.txt("1977 – 1981", W / 2, H * .9, 50, "#f2b632"); });
  E.plano(L(31), [X.obra, 1.4, 6], [X.obra, 1.2, 0]); E.etq(L(31) + .1, fimL(31), "Os barrageiros", "laranja"); barr.forEach(b => b.faz(L(31) + .3, "comemora", "feliz"));
  domingos.faz(L(32), "acena", "feliz"); E.plano(L(32), [X.obra + 2.5, 1.5, 6.7], [X.obra + 2, 1.35, 4.2]); E.anel(L(32) + .1, fimL(32), domingos); E.etq(L(32) + .1, fimL(32), "Domingos Ramos Sobrinho", "laranja");
  cb(L(33), fimL(33), [X.obra + 2, 0, 4.2], ["medio", "lado", "close"]); E.etq(L(33) + .2, fimL(33), "Chegou em Foz em 1977", "azul"); domingos.faz(L(33), "segura", "neutro");
  ap(voce, L(34), fimL(38), X.foz - 1, 2.6, 0, "pensa", "neutro"); E.plano(L(34), [X.foz, 6, 14], [X.foz, 1, -3]); E.etq(L(34) + .2, fimL(35), "Foz do Iguaçu", "verde"); E.plano(L(35), [X.foz - 6, 3, 9], [X.foz - 1, 1, -1]);
  E.tela(L(36), fimL(36), (c, t) => { const a = eo(seg(t, L(36), fimL(36) - .5)); [["ANOS 70", 1, "#7d848e"], ["1980", 1 + 3 * a, "#22b35e"]].forEach(([s, v, cor], i) => { const x = W * (.32 + i * .36) - 130, h = 130 * v; c.fillStyle = cor; M.rr(c, x, H * .8 - h, 260, h, 18); c.fill(); E.txt(s, x + 130, H * .87, 44, "#fff", 800); }); E.txt("MAIS QUE TRIPLICOU", W / 2, H * .14, 70, "#f2b632"); });
  E.plano(L(37), [X.foz - 1.5, 1.5, 5], [X.foz - 1, 1.3, 2.6]); voce.faz(L(37), "ombros", "susto"); E.etq(L(37) + .1, fimL(37), "Falta casa · rua · tudo", "vermelho");
  E.plano(L(38), [X.obra - 9, 7, 14], [X.obra, 1.5, -4]); E.etq(L(38) + .1, fimL(38), "Mas sobrava obra", "verde");
  // ================== CAP. 3 — TIRAR UM RIO DO LUGAR (39–55) ==================
  E.capitulo(L(39), fimL(39), 3, "Tirar um rio do lugar");
  ap(guia, L(40), fimL(40), X.rio - 7.5, 3, .6, "mostraD", "neutro"); E.plano(L(40), [X.rio - 7, 1.5, 6.5], [X.rio - 6.5, 1.2, 2]); E.plano(P(40, "simples") - .1, [X.rio + 3, 6, 8], [X.rio, 0, -5]); E.etq(P(40, "simples"), fimL(40), "O rio não pode estar lá", "vermelho");
  E.plano(L(41), [X.rio + 1, .5, 6], [X.rio, .3, -8]); E.etq(L(41) + .1, fimL(42), "Água que não para nunca", "azul");
  E.plano(L(43), [C, 26, 8], [C, 0, -8]); E.etq(L(43) + .1, fimL(43), "Um caminho novo", "verde");
  E.plano(L(44), [C + 12, 9, 10], [C + 4, 0, -8]); E.rotulo(L(44) + .4, fimL(44), canalAgua, "Canal de desvio", { dy: .6 });
  E.tela(L(45), fimL(47), (c, t) => { E.txt("O CANAL", W / 2, H * .12, 56, "#f2b632"); [["2 KM", "de comprimento", L(45) + .2], ["150 M", "de largura", P(45, "largura") - .6], ["90 M", "de fundura", P(45, "profundidade") - .6]].forEach(([n, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W * (.22 + i * .28), H * .42); c.scale(q, q); E.txt(n, 0, 0, 110, "#fff"); E.txt(s, 0, 80, 36, "#c9ced6", 800); c.restore(); }); if (t > L(46)) { const a = eo(seg(t, L(46), L(46) + 1)); c.save(); c.translate(W / 2, H * .66); c.fillStyle = "#cfd3d8"; c.fillRect(-90, 0, 180, 300 * a); c.fillStyle = "#8e959e"; for (let i = 0; i < 30 * a; i++) c.fillRect(-90, i * 10, 180, 2); c.restore(); E.txt(t > L(47) ? "SÓ QUE PARA BAIXO ⬇" : "≈ 30 ANDARES", W * .78, H * .8, 46, "#f2b632"); } });
  [0, 1, 2].forEach(i => poeira(L(48) + i * 1.3, C + 5, .3, -14 + i * 6, 12)); E.plano(L(48), [C + 9, 3, 2], [C + 5, .5, -8], { tremor: .1 }); E.etq(L(48) + .1, fimL(48), "Quase 3 anos cavando e explodindo", "laranja");
  E.tela(L(49), fimL(49), (c, t) => { const a = seg(t, L(49), fimL(49) - .4); E.emoji("🪨", W / 2, H * .4, 220 + a * 60); E.txt("50 MILHÕES DE M³", W / 2, H * .72, 90, "#fff"); E.txt("de terra e pedra", W / 2, H * .82, 40, "#c9ced6", 800); });
  E.plano(L(50), [C - 10, 6, 14], [C, 0, -8]); E.etq(L(50) + .2, fimL(50), "Outubro de 1978", "azul");
  E.plano(L(51), [C, 22, 9], [C, 0, -8]); poeira(L(51) + .3, C - 3, .4, 1, 16); poeira(L(51) + .5, C - 3, .4, -17, 16); E.etq(L(51) + .4, fimL(51), "O rio mudou de caminho", "verde");
  E.plano(L(52), [C + 9, 3, 5], [C + 5, 0, -8]); E.plano(L(53), [C - 9, 4, 6], [C - 3, 0, -8]); E.etq(L(53) + .1, fimL(53), "O leito antigo secou", "amarelo");
  barr.slice(0, 3).forEach((b, i) => ap(b, L(54), fimL(55), C - 4 + i * 1.1, -3 - i * 1.5, Math.PI * .9, "parado", "susto"));
  ap(voce, L(54), fimL(55), C - 2.5, -1.5, .4, "susto", "susto"); E.plano(L(54), [C - 2, 1.4, 2.5], [C - 2.5, 1.3, -1.5]); E.etq(L(54) + .2, fimL(54), "Andar no fundo do rio", "azul");
  E.plano(L(55), [C - 9, 3, 4], [C - 3, .8, -8]); E.etq(L(55) + .2, fimL(55), "Aqui nasce a parede", "laranja");
  // ================== CAP. 4 — A PAREDE OCA (56–72) ==================
  E.capitulo(L(56), fimL(56) + .3, 4, "A parede oca");
  ap(guia, L(57), fimL(72), B - 3, 4, .5, "mostraD", "feliz");
  E.plano(L(57), [T - 12, 9, 12], [T, 2, -2]); E.etq(L(57) + .2, fimL(57), "Quase 8 km de comprimento", "azul"); E.plano(L(57) + 2.8, [T + 15, 2, 4], [T - 5, 3, -2]);
  MQ(L(58), fimL(58), ["medio", "aberto"]); E.rotulo(L(58) + .4, fimL(58), corpoB, "196 metros", { dy: 6, cor: "laranja" });
  E.tela(L(59), fimL(63), (c, t) => { if (t < L(61)) { E.txt("12,3 MILHÕES DE M³ DE CONCRETO", W / 2, H * .12, 52, "#f2b632"); grade(c, t, L(60) - .3, fimL(60) - .3, 210, 21, "🏟️", W * .12, H * .26, 75, 70, 50); if (t > L(60)) E.txt("= 210 MARACANÃS", W / 2, H * .92, 64, "#fff"); return; } E.txt("FERRO E AÇO", W / 2, H * .12, 52, "#f2b632"); if (t < L(63)) { grade(c, t, L(61), fimL(61) - .2, 380, 38, "🗼", W * .06, H * .24, 47, 62, 40); E.txt("= 380 TORRES EIFFEL", W / 2, H * .92, 64, "#fff"); } else { E.emoji("🗼", W / 2, H * .5, 300); E.txt("A FRANÇA: 1", W / 2, H * .88, 70, "#fff"); } });
  M.som(L(60), "moeda", .5); M.som(L(63), "tum", .7);
  E.plano(L(64), [B - 3.5, 1.5, 7], [B - 3, 1.35, 2.5]); guia.faz(L(64), "pensa", "neutro"); E.etq(L(64) + .1, fimL(64), "O segredo", "roxo");
  MQ(L(65), fimL(66), ["aberto", "close"]); guia.faz(L(65), "mostraD", "neutro"); E.etq(L(66), fimL(66), "Oca por dentro", "vermelho"); E.rotulo(L(66) + .2, fimL(66), corpoB, "Vão oco", { dy: 3.5, cor: "vermelho" });
  E.plano(L(67), [B + .4, 3.3, 9], [B + .4, 3, -1.5]); E.etq(L(67) + .1, fimL(67), "Gravidade aliviada", "laranja");
  E.tela(L(68), fimL(68), (c, t) => { E.txt("BLOCOS COM VÃO NO MEIO", W / 2, H * .14, 54, "#f2b632"); const n = Math.ceil(6 * seg(t, L(68), fimL(68) - .5)); for (let i = 0; i < n; i++) { const x = W * .16 + i * 240, y = H * .3; c.fillStyle = "#cfd3d8"; c.beginPath(); c.moveTo(x, y + 480); c.lineTo(x + 220, y + 480); c.lineTo(x + 70, y); c.lineTo(x, y); c.fill(); c.fillStyle = "#3a3f48"; c.beginPath(); c.moveTo(x + 30, y + 430); c.lineTo(x + 150, y + 430); c.lineTo(x + 60, y + 80); c.lineTo(x + 30, y + 80); c.fill(); } });
  E.tela(L(69), fimL(69), (c, t) => { const f = seg(t, L(69), fimL(69) - .5); c.fillStyle = "#cfd3d8"; c.beginPath(); c.moveTo(W / 2, H * .47); c.arc(W / 2, H * .47, 280, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - f / 3)); c.fill(); E.txt("≈ ⅓ A MENOS", W / 2, H * .88, 70, "#f2b632"); E.txt("de concreto", W / 2, H * .47, 60, "#14161c"); });
  MQ(L(70), fimL(70), ["lado", "medio"]); E.etq(L(70) + .1, fimL(70), "Segura a água com o próprio peso", "azul");
  E.plano(L(71), [B + .5, 3, 5.5], [B + .3, 3, -1.5]); E.rotulo(L(71) + .3, fimL(71), elev, "Elevador", { dy: .4, cor: "laranja" }); E.rotulo(L(71) + 1.6, fimL(71), sensores[1], "Sensores", { dy: 0, lado: -1, cor: "verde" });
  E.plano(L(72), [B - .5, 2, 4.5], [B + .4, 3.2, -1.5]); E.etq(L(72) + .1, fimL(72), "Um prédio escondido", "amarelo");
  // ================== CAP. 5 — SETE QUEDAS (73–89) ==================
  E.capitulo(L(73), fimL(73) + .2, 5, "Sete Quedas");
  E.plano(L(74), [X.rio, 2, 4], [X.rio, .6, -3]); E.etq(L(74) + .1, fimL(74), "Lembra?", "roxo");
  E.plano(L(75), [Q - 4, 2, 14], [Q, 2, -6]); M.som(L(75), "vento", .8); E.plano(L(76), [Q, 7, 16], [Q, 1.5, -6]); E.etq(L(76) + .2, fimL(76), "Salto de Sete Quedas · Guaíra (PR)", "azul");
  cb(L(77), fimL(77), [Q, 1, -4], ["aberto", "lado", "baixo"], { esc: 2.2 }); E.etq(L(77) + .2, fimL(77), "19 quedas em 7 grupos", "verde");
  E.tela(L(78), fimL(80), (c, t) => { const a = eo(seg(t, L(78), L(79))); [["SETE QUEDAS", 13000, "#2f7df6"], ["NIÁGARA", 6500, "#7d848e"]].forEach(([s, v, cor], i) => { if (i && t < L(79)) return; const h = v / 13000 * 560 * (i ? eo(seg(t, L(79), L(79) + .8)) : a), x = W * (.32 + i * .36) - 140; c.fillStyle = cor; M.rr(c, x, H * .82 - h, 280, h, 18); c.fill(); E.txt(s, x + 140, H * .89, 44, "#fff", 800); }); E.txt("≈ 13 MIL M³ DE ÁGUA POR SEGUNDO", W / 2, H * .1, 52, "#f2b632"); if (t > L(80)) E.txt("A MAIOR DO MUNDO EM VOLUME", W / 2, H * .18, 46, "#fff", 800); });
  E.tela(L(81), fimL(81), (c, t) => { for (let i = 0; i < 5; i++) { const u = (t * .5 + i / 5) % 1; c.strokeStyle = `rgba(242,182,50,${1 - u})`; c.lineWidth = 10; c.beginPath(); c.arc(W * .3, H * .5, 60 + u * 700, -.6, .6); c.stroke(); } E.emoji("🔊", W * .3, H * .5, 140); E.txt("+30 KM", W * .68, H * .46, 140, "#fff"); E.txt("de distância, segundo relatos", W * .68, H * .6, 38, "#c9ced6", 800); });
  E.plano(L(82), [Q + 6, 1.2, 8], [Q, 2.5, -6]); E.etq(L(82) + .2, fimL(82), "Ia desaparecer debaixo d'água", "vermelho");
  turistas.forEach((b, i) => ap(b, L(83), fimL(83), Q - 6 + i * 1.7, 1.8 + (i % 2) * .8, Math.PI + (rnd(i) - .5) * .6, i % 3 ? "parado" : "aponta", "feliz"));
  cb(L(83), fimL(83), [Q, 0, 1.5], ["costas", "aberto", "alto"], { esc: 1.6 }); E.etq(L(83) + .2, fimL(83), "Milhares foram se despedir", "laranja");
  E.tela(L(84), fimL(86), (c, t, k) => { c.globalAlpha = k; if (t < L(85)) { E.txt("A PARTE MAIS TRISTE", W / 2, H * .5, 80, "#fff"); c.globalAlpha = 1; return; } E.txt("17 DE JANEIRO DE 1982", W / 2, H * .3, 56, "#f2b632"); E.txt("A PONTE DOS TURISTAS DESABOU", W / 2, H * .45, 70, "#fff"); if (t > L(86)) E.txt("DEZENAS DE PESSOAS MORRERAM", W / 2, H * .6, 70, "#e9ecef"); c.globalAlpha = 1; E.emoji("🕯️", W / 2, H * .8, 90); }, { som: "tristeza" });
  turistas.slice(0, 6).forEach((b, i) => ap(b, L(87), fimL(87), Q - 5 + i * 2, 4.2, Math.PI + (i - 2.5) * .12, "triste", "triste")); tom(L(87), fimL(88), "rgba(255,140,60,.16)");
  E.plano(L(87), [Q + 2, 1.7, .2], [Q - 1, 1, 4.2]); E.plano(L(87) + 3.2, [Q - 7, 3, 12], [Q, 1, 2]); E.etq(L(87) + .2, fimL(87), "Um quarup: a despedida", "roxo");
  E.papel(L(88), fimL(88), (c, w, h, t) => { E.txt("JORNAL", w / 2, 70, 60, "#14161c"); c.fillStyle = "#14161c"; c.fillRect(40, 110, w - 80, 6); E.txt("UM POEMA DE ADEUS", w / 2, 180, 50, "#14161c"); E.txt("CARLOS DRUMMOND DE ANDRADE", w / 2, 240, 32, "#5a4630", 800); c.fillStyle = "#c9ced6"; for (let i = 0; i < 6; i++) c.fillRect(w / 2 - 160, 290 + i * 28, 320 - (i % 2) * 60, 10); }, { w: 800, h: 500, cor: "#f2efe6" });
  E.plano(L(89), [Q, 2.2, 7], [Q, 2, -6]); E.etq(L(89) + .1, fimL(89), "Guarda esse nome: Sete Quedas", "roxo");
  // ================== CAP. 6 — CATORZE DIAS (90–103) ==================
  E.capitulo(L(90), fimL(90), 6, "Catorze dias");
  ap(barr[0], L(91), fimL(92), C - 1.5, 2.5, 0, "aponta", "neutro"); ap(barr[1], L(91), fimL(92), C + .2, 2.7, -.2, "parado", "neutro"); E.plano(L(91), [C - .6, 1.8, 8], [C - .6, 1.1, 2.5]); E.etq(L(91) + .2, fimL(91), "13 de outubro de 1982", "azul");
  MQ(L(92), fimL(92), ["medio"]); E.etq(L(92) + .1, fimL(92), "Comportas fechadas", "vermelho"); M.som(L(92) + .6, "tum", .9);
  MQ(L(93), fimL(95), ["lado", "aberto", "baixo", "medio"]); E.etq(L(94) + .1, fimL(94), "A água começou a subir", "azul"); E.rotulo(L(95), fimL(95), lago, "≈ 100 metros a mais", { dy: .45, cor: "azul" });
  E.anos(L(96), fimL(96), 1, 14); E.etq(L(96) + .3, fimL(96), "Dias", "amarelo", { y: H * .88 });
  E.tela(L(97), fimL(97), (c, t) => { E.txt("O LAGO DE ITAIPU", W / 2, H * .14, 56, "#f2b632"); [["1.350 KM²", "de área", L(97) + .3], ["170 KM", "de comprimento", P(97, "setenta") - .2], ["29 BILHÕES DE M³", "de água", P(97, "vinte") - .2]].forEach(([n, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.34 + i * .2)); c.scale(q, q); E.txt(n, 0, 0, 84, "#fff"); E.txt(s, 0, 62, 34, "#c9ced6", 800); c.restore(); }); });
  MQ(L(98), fimL(98), ["alto"]); E.etq(L(98) + .1, fimL(98), "Em 14 dias", "amarelo");
  E.tela(L(99), fimL(99), (c, t) => { E.emoji("🛁", W * .3, H * .5, 220); E.emoji("🐢", W * .3 + 170, H * .62, 90); E.txt("PISCINA DE PLÁSTICO", W * .66, H * .44, 62, "#fff"); E.txt("> 14 DIAS?", W * .66, H * .58, 80, "#f2b632"); });
  E.plano(L(100), [Q, 6, 15], [Q, 1.5, -5]); E.etq(L(100) + .2, fimL(100), "As Sete Quedas sumiram", "vermelho"); M.som(L(100) + .5, "tristeza", .5);
  E.plano(L(101), [Q - 3, 4.5, 9], [Q, 3, -6]); E.etq(L(101) + .1, fimL(101), "Silêncio debaixo do lago", "roxo"); E.foco(L(101) + 1, fimL(101), 3);
  familia.forEach((b, i) => { ap(b, L(102), fimL(103), Q - 9 + i * .9, 8, .6, "segura", "triste"); b.vai(L(102) + .4, Q - 2 + i * .9, 9.5, 5); });
  cb(L(102), fimL(103), [Q - 5, 0, 9], ["aberto", "lado", "close", "costas"], { esc: 1.3 }); E.etq(L(102) + .2, fimL(102), "≈ 40 mil pessoas deixaram suas terras", "laranja"); E.etq(L(103) + .1, fimL(103), "O preço de Itaipu", "vermelho");
  // ================== CAP. 7 — A PRIMEIRA MÁQUINA (104–115) ==================
  E.capitulo(L(104), fimL(104), 7, "A primeira máquina");
  ap(opBR, L(105), fimL(105), S - 1.5, -3.2, .3, "comemora", "feliz"); ap(opPY, L(105), fimL(105), S + 1.5, -3.2, -.3, "comemora", "feliz"); E.plano(L(105), [S, 2.5, 5], [S, 2, -6]); E.etq(L(105) + .2, fimL(105), "5 de maio de 1984", "azul"); M.som(L(105) + 1, "vitoria", .6);
  MQ(L(106), fimL(107), ["aberto", "medio"]); E.plano(L(107), [B + 5.5, 2.6, 6], [B + 5, 2, -1.5]); E.etq(L(107) + .1, fimL(107), "Turbina + gerador", "laranja");
  E.plano(L(108), [B + 2.5, 3.6, 8], [B + 2, 3, -1.5]); E.rotulo(L(108) + .6, fimL(108), conduto, "Conduto forçado", { dy: 0, cor: "azul" });
  E.plano(L(109), [B + 5.7, 1.5, 1.3], [B + 5, 1, -1.3]); E.rotulo(L(109) + .3, fimL(109), rotor, "Turbina", { dy: .2, lado: -1 });
  E.plano(L(110), [B + 6.5, 2.8, 4.5], [B + 5, 2.2, -1.3]); E.rotulo(L(110) + .2, fimL(110), gerador, "Gerador", { dy: .4, cor: "vermelho" }); E.etq(P(110, "eletricidade") - .2, fimL(110), "Giro vira eletricidade", "amarelo");
  E.tela(L(111), fimL(113), (c, t) => { const n = t < L(112) ? 1 : Math.min(20, 1 + Math.floor((t - L(112)) * 8)); for (let i = 0; i < 20; i++) { const x = W * .14 + (i % 10) * 150, y = H * .3 + Math.floor(i / 10) * 170; c.fillStyle = i < n ? (i < 10 ? "#22b35e" : "#2f7df6") : "#30323a"; M.rr(c, x, y, 120, 130, 16); c.fill(); if (i < n) E.emoji("⚡", x + 60, y + 65, 60); } E.txt(t < L(112) ? "1 UNIDADE = 700 MW" : t < L(113) ? "20 UNIDADES" : "= 14.000 MW", W / 2, H * .82, 80, "#f2b632"); });
  E.tela(L(114), fimL(114), (c, t) => { E.emoji("⚙️", W * .25, H * .45, 150, t); E.emoji("⚙️", W * .38, H * .45, 150, -t); E.txt("=", W / 2, H * .45, 120, "#fff"); E.emoji("🌊", W * .7, H * .45, 220); E.txt("2 TURBINAS", W * .31, H * .68, 46, "#fff", 800); E.txt("CATARATAS DO IGUAÇU", W * .7, H * .68, 46, "#fff", 800); E.txt("(vazão média)", W * .7, H * .75, 34, "#c9ced6", 800); });
  E.plano(L(115), [SM - 14, 4, 10], [SM, 1, -3]); E.etq(L(115) + .2, fimL(115), "As últimas: 2006 e 2007", "azul");
  // ================== CAP. 8 — DOIS RITMOS (116–124) ==================
  E.capitulo(L(116), fimL(117), 8, "Dois ritmos");
  E.tela(L(118), fimL(121), (c, t) => { E.txt("A FREQUÊNCIA DA ENERGIA", W / 2, H * .1, 54, "#f2b632"); [[60, "#22b35e", "BRASIL · 60 VEZES POR SEGUNDO", L(119)], [50, "#ee3148", "PARAGUAI · 50 VEZES POR SEGUNDO", L(120)]].forEach(([hz, cor, s, a], i) => { if (t < a) return; const y = H * (.38 + i * .3); c.strokeStyle = cor; c.lineWidth = 8; c.beginPath(); for (let x = 0; x < W * .8; x += 6) { const yy = y + Math.sin(x / W * hz * .5 + t * hz * .2) * 70; x ? c.lineTo(W * .1 + x, yy) : c.moveTo(W * .1 + x, yy); } c.stroke(); E.txt(s, W / 2, y + 115, 40, "#fff", 800); }); if (t > L(121)) { c.fillStyle = "rgba(0,0,0,.6)"; c.fillRect(0, H * .86, W, H * .14); E.txt("10 MÁQUINAS NO RITMO DO BRASIL · 10 NO DO PARAGUAI", W / 2, H * .93, 42, "#f2b632"); } });
  E.tela(L(122), fimL(122), (c, t) => { E.emoji("💚", W * .35, H * .48, 200 * (1 + Math.max(0, Math.sin(t * 2 * Math.PI * 1.2)) * .15)); E.emoji("❤️", W * .65, H * .48, 200 * (1 + Math.max(0, Math.sin(t * 2 * Math.PI * 1.0)) * .15)); E.txt("UMA USINA, DOIS CORAÇÕES", W / 2, H * .82, 64, "#fff"); });
  E.mapa(L(123), fimL(124), [{ x: .45, y: .62, nome: "ITAIPU", cor: "#2f7df6" }, { x: .62, y: .45, nome: "SÃO PAULO", cor: "#22b35e", de: L(124) }], [[0, 1, L(124) + .2, L(124) + 2]], { titulo: "≈ 800 km de linhas especiais" });
  // ================== CAP. 9 — A VISITA (125–140) ==================
  E.capitulo(L(125), fimL(125), 9, "A visita");
  ap(voce, L(126), fimL(128), T - 8, -2, Math.PI / 2, "parado", "feliz"); voce.vai(L(126) + .3, T + 2, -2, 9);
  cb(L(126), fimL(126), [T - 4, 4.06, -2], ["aberto", "costas", "lado"], { esc: 1.2 }); E.etq(L(126) + .2, fimL(126), "No alto da barragem", "azul");
  E.plano(L(127), [T + 4, 5.5, 1.5], [T, 4.3, -14]); E.etq(L(127) + .1, fimL(127), "O lago", "azul"); E.plano(L(128), [T - 2, 5.6, -3.6], [T + 3, 0, 6]); E.etq(L(128) + .1, fimL(128), "A queda", "vermelho");
  ap(voce, L(129), fimL(130), B - 2, 3.5, .4, "parado", "neutro"); E.plano(L(129), [B + .4, 4, 6], [B + .3, 2.8, -1.5]); E.etq(L(129) + .1, fimL(130), "Descendo para dentro", "laranja");
  E.tela(L(130), fimL(130), (c, t) => { const u = Math.sin(t * 2) * .5 + .5; c.fillStyle = "#9aa3ae"; c.fillRect(W * .38, H * .2, 120, 500); c.fillStyle = "#c9ced6"; c.fillRect(W * .38 + 20, H * .2 + 100 + u * 200, 80, 300); c.fillStyle = "#d62839"; c.fillRect(W * .38 - 20, H * .2 + 60 + u * 200, 160, 40); E.txt("PISTÕES HIDRÁULICOS", W * .66, H * .42, 56, "#fff"); E.txt("sobre uma queda de mais de 100 m", W * .66, H * .54, 38, "#c9ced6", 800); });
  ap(opBR, L(131), fimL(135), S - 2.5, -3.6, .3, "parado", "feliz"); ap(opPY, L(131), fimL(135), S + 2.5, -3.6, -.3, "parado", "feliz"); ap(voce, L(131), fimL(135), S - 1.2, 0, .3, "parado", "feliz");
  E.plano(L(131), [S - 6, 3.5, 8], [S, 1.5, -3]); E.etq(L(131) + .2, fimL(131), "Sala de controle central", "azul"); E.plano(L(132), [S, 3, 4], [S, 2.6, -7.8]); E.etq(L(132) + .1, fimL(132), "20 máquinas", "verde");
  E.plano(L(133), [S, 8, 5], [S, 0, -1]); E.rotulo(L(133) + .5, fimL(133), linha, "Brasil | Paraguai", { dy: 0, cor: "amarelo" });
  voce.vai(L(134) + .6, S + 1.2, 0, 1.2); voce.faz(L(134) + 1.6, "comemora", "rindo"); E.plano(L(134), [S, .45, 3], [S, .2, -1]); E.plano(L(134) + 2.2, [S + .3, 1.5, 3.5], [S + 1.2, 1.2, 0]); E.etq(L(134) + .2, fimL(134), "Um passo, outro país", "verde");
  E.plano(L(135), [S + 1.5, 1.5, 3.2], [S + 1.2, 1.3, 0]); voce.faz(L(135), "ombros", "rindo"); E.etq(L(135) + .1, fimL(135), "Mais fácil que achar o cafezinho", "amarelo");
  ap(voce, L(136), fimL(137), SM - 2.6, .8, .5, "aponta", "feliz"); E.plano(L(136), [SM, 9, 6], [SM, 0, -2.5]); E.etq(L(136) + .1, fimL(137), "Tampas dos geradores", "vermelho"); E.plano(L(137), [SM - 5, 1.2, 3], [SM - 2, .3, -2.5]);
  ap(voce, L(138), fimL(140), PC - 3.5, 1.8, .7, "susto", "susto"); E.plano(L(138), [PC - 2, 1.6, 5.5], [PC - 1, 1.4, -1]); E.etq(L(138) + .1, fimL(138), "Elevador até perto da turbina", "laranja");
  E.plano(L(139), [PC + 2, 2.5, 4], [PC, 1.4, -3], { tremor: .25 }); tremer(L(139), fimL(139)); M.som(L(139) + .2, "trovao", .9); E.etq(L(139) + .1, fimL(139), "O barulho", "vermelho");
  E.plano(L(140), [PC - 3, 1.5, 4.5], [PC - 3.5, 1.4, 1.8]); voce.faz(L(140), "comemora", "rindo"); E.etq(L(140) + .1, fimL(140), "A pedra que canta", "amarelo");
  // ================== CAP. 10 — O VERTEDOURO (141–145) ==================
  E.capitulo(L(141), fimL(141), 10, "O vertedouro");
  E.plano(L(142), [V + 14, 8, 14], [V, 2, -3]); E.etq(L(142) + .2, fimL(142), "Abre quando o lago enche", "azul"); M.som(L(142) + .6, "vento", .9);
  E.tela(L(143), fimL(144), (c, t) => { const a = eo(seg(t, L(143), L(143) + 1.5)); const hb = 600 * a, hi = 15 * eo(seg(t, L(144), L(144) + .6)); c.fillStyle = "#2f7df6"; M.rr(c, W * .25, H * .82 - hb, 300, hb, 18); c.fill(); c.fillStyle = "#22b35e"; M.rr(c, W * .62, H * .82 - hi, 300, Math.max(hi, 1), 8); c.fill(); E.txt("VERTEDOURO", W * .25 + 150, H * .89, 40, "#fff", 800); E.txt("CATARATAS", W * .62 + 150, H * .89, 40, "#fff", 800); E.txt("62.200 M³/S", W / 2, H * .1, 70, "#f2b632"); if (t > L(144)) E.txt("40 VEZES", W * .62 + 150, H * .5, 90, "#fff"); });
  cb(L(145), fimL(145), [V, 2, 2], ["aberto", "lado", "baixo"], { esc: 2.6 }); E.etq(L(145) + .2, fimL(145), "Trampolim de esqui", "laranja");
  // ================== CAP. 11 — O CAMINHO DOS PEIXES (146–152) ==================
  E.capitulo(L(146), fimL(146) - .4, 11, "O caminho dos peixes");
  E.plano(fimL(146) - .4, [PI - 6, 2.5, 7], [PI - 6, 1, -1]);
  E.plano(L(147), [PI - 9, 1.4, 4.5], [PI - 7, .8, -1]); E.etq(L(147) + .1, fimL(147), "A piracema", "verde");
  E.plano(L(148), [PI, 2, 8], [PI, 3, -9]); E.etq(L(148) + .1, fimL(148), "196 metros no caminho", "vermelho");
  E.plano(L(149), [PI + 12, 7, 12], [PI, 1, -2]); E.etq(L(149) + .2, fimL(149), "Dezembro de 2002", "azul");
  cb(L(150), fimL(151), [PI - 2, 1.5, -1.6], ["aberto", "medio", "lado", "close", "alto"], { esc: 1.6 }); E.etq(L(150) + .3, fimL(150), "Canal da Piracema · quase 10 km", "verde"); E.etq(L(151) + .1, fimL(151), "Um rio feito à mão", "azul");
  E.plano(L(152), [PI + 4, 2.5, 6], [PI + 3, 2.4, -1]); E.etq(L(152) + .1, fimL(152), "Deu certo", "verde"); M.som(L(152) + .4, "brilho", .7);
  // ================== CAP. 12 — OS RECORDES (153–162) ==================
  E.capitulo(L(153), fimL(153), 12, "Os recordes");
  E.tela(L(154), fimL(154), (c, t) => { E.emoji("🏆", W / 2, H * .4, 220, Math.sin(t * 2) * .1); E.txt("1994 · UMA DAS 7 MARAVILHAS", W / 2, H * .7, 62, "#fff"); E.txt("DO MUNDO MODERNO", W / 2, H * .8, 62, "#f2b632"); });
  E.tela(L(155), fimL(157), (c, t) => { E.txt("ENERGIA GERADA EM UM ANO", W / 2, H * .1, 52, "#f2b632"); const a = eo(seg(t, L(155), L(155) + 1.2)); c.fillStyle = "#2f7df6"; M.rr(c, W * .25, H * .8 - 520 * a, 300, 520 * a, 18); c.fill(); E.txt("ITAIPU · 2016", W * .25 + 150, H * .87, 40, "#fff", 800); E.txt("≈ 103 MILHÕES MWh", W * .25 + 150, H * .8 - 520 * a - 40, 40, "#fff"); if (t > L(156)) E.txt("RECORDE MUNDIAL", W * .25 + 150, H * .45, 44, "#fff"); if (t > L(157)) { const b = eo(seg(t, L(157), L(157) + 1)); c.fillStyle = "#ee3148"; M.rr(c, W * .58, H * .8 - 565 * b, 300, 565 * b, 18); c.fill(); E.txt("TRÊS GARGANTAS · 2020", W * .58 + 150, H * .87, 40, "#fff", 800); } });
  MQ(L(158), fimL(158), ["aberto", "alto"]); E.etq(L(158) + .2, fimL(158), "Nº 1 somando todos os anos (segundo a Itaipu)", "amarelo", { tam: 34 });
  E.tela(L(159), fimL(161), (c, t) => { [["BRASIL", .07, "#22b35e", W * .3], ["PARAGUAI", .78, "#ee3148", W * .7]].forEach(([s, v, cor, x]) => { const f = v * eo(seg(t, L(159) + .5, L(159) + 2.5)); c.lineWidth = 60; c.strokeStyle = "#30323a"; c.beginPath(); c.arc(x, H * .45, 200, 0, 7); c.stroke(); c.strokeStyle = cor; c.beginPath(); c.arc(x, H * .45, 200, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); c.stroke(); E.txt(Math.round(f * 100) + "%", x, H * .45, 90, "#fff"); E.txt(s, x, H * .78, 50, "#fff", 800); }); if (t > L(161)) { c.fillStyle = "rgba(7,8,12,.92)"; c.fillRect(0, 0, W, H); for (let i = 0; i < 10; i++) { c.globalAlpha = i < 8 ? 1 : .25; E.emoji("💡", W * .1 + i * W * .089, H * .45, 120); } c.globalAlpha = 1; E.txt("QUASE 8 EM CADA 10 NO PARAGUAI", W / 2, H * .75, 60, "#f2b632"); } });
  E.plano(L(162), [T - 12, 9, 12], [T, 2, -2]); E.etq(L(162) + .2, fimL(162), "≈ US$ 20 bilhões", "verde"); M.som(L(162) + .3, "moeda", .7);
  // ================== CAP. 13 — AS RESPOSTAS (163–175) ==================
  E.capitulo(L(163), fimL(163), 13, "As respostas");
  E.tela(L(164), fimL(169), (c, t) => { E.txt("AS 3 PERGUNTAS", W / 2, H * .13, 56, "#f2b632"); [["1", "UM CANAL DE DESVIO", L(165)], ["2", "DEBAIXO DO LAGO, EM SILÊNCIO", L(167)], ["3", "UMA USINA DE DOIS PAÍSES", L(169)]].forEach(([n, s, a], i) => { const q = back(seg(t, a - .1, a + .25)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.34 + i * .2)); c.scale(q, q); c.fillStyle = "rgba(34,179,94,.2)"; M.rr(c, -760, -60, 1520, 120, 24); c.fill(); E.txt(n, -680, 4, 70, "#f2b632"); E.txt(s, 40, 4, 54, "#fff", 900); c.restore(); }); });
  [165, 167, 169].forEach(i => M.som(L(i), "brilho", .6));
  MQ(L(170), fimL(171), ["aberto", "medio", "lado"]); E.etq(L(171) + .1, fimL(171), "Uma parede oca", "azul");
  ap(opBR, L(172), fimL(172), S - 1, -1.5, .4, "acena", "feliz"); ap(opPY, L(172), fimL(172), S + 1, -1.5, -.4, "acena", "feliz"); E.plano(L(172), [S, 2.5, 5], [S, 1, -1.5]); E.etq(L(172) + .1, fimL(172), "Lado a lado", "verde");
  E.plano(L(173), [Q, 5, 14], [Q, 2, -5]); tom(L(173), fimL(173), "rgba(255,140,60,.14)"); E.plano(L(173) + 3.4, [X.rio, 2, 4], [X.rio, .6, -3]); E.etq(L(173) + .1, fimL(173), "Sete Quedas · a pedra que canta", "roxo");
  ap(voce, L(174), M.dur, B - 2.4, 4, .4, "parado", "feliz"); ap(guia, L(174), M.dur, B - 4, 4.2, .6, "mostraD", "feliz"); E.plano(L(174), [B - 3.2, 1.5, 7.8], [B - 3, 1.3, 4]); E.etq(L(174) + .1, fimL(174), "Acendeu a luz? Tem rio Paraná aí", "amarelo");
  voce.faz(L(175), "acena", "feliz"); guia.faz(L(175), "acena", "feliz"); E.plano(L(175), [B - 3.2, 1.8, 10], [B - 1, 2, 0]); E.etq(L(175) + .2, M.dur, "Deixa o like e se inscreve", "vermelho"); E.etq(L(175) + 4, M.dur, "Você daria o passo?", "azul", { y: H * .88 });
  // ================== CAPA (depois do fim: segundo = duração + 1) ==================
  const TC = M.dur + .5; ap(guia, TC, TC + 9, B + 3.4, 13.5, -.9, "aponta", "susto"); E.plano(TC, [B + .6, 2.3, 21], [B + .6, 2.6, 0], { zoom: 0 });
}
