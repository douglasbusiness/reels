// Canal Emily Castro — VÍDEO LONGO horizontal: "Kabosu, a cachorra do meme Doge" — categoria 4: meme/viral que virou uma grande história.
// Estilo "Longo" (ver GUIA-LONGOS.md). Fontes: Wikipedia (Kabosu e Dogecoin), Know Your Meme (entrevista com Atsuko Sato), Dogecoin Foundation,
// SoraNews24, Atlas Obscura, NPR, CNBC, NBC News, Fortune. NUNCA usa a foto, o vídeo ou o áudio originais do meme: a cachorra é um modelo 3D próprio
// e todas as "fotos" na tela são desenhos feitos aqui. Morte só em tela de texto, com respeito.
import { longo } from "/longo.js";
export const cenario = "parque"; export const marca = "Emily Castro"; export const suave = true; export const formato = "horizontal";
export function montar(M) {
  const { L, F, P, U, THREE, add, caixa, cil, bola, cone, grupo, mat, passo, placa } = M, { seg, eo, io, back, lerp, rnd, clamp } = U, W = 1920, H = 1080; const E = longo(M);
  const fimL = i => i + 1 < M.tempos.linhas.length ? L(i + 1) : M.dur;
  // ===== mundo largo (sem a cerca do parque), morros ao fundo, sol que acompanha a câmera =====
  M.scene.children.filter(o => Math.abs(o.position.z + 6.92) < .06 || Math.abs(o.position.z + 6.95) < .06).forEach(o => o.visible = false);
  const chao = M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 120); chao.scale.x = 3;
  M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 2.6).visible = false;
  const sol = M.scene.children.find(o => o.isDirectionalLight); passo(() => { sol.position.x = M.cam.position.x - 7; sol.position.z = M.cam.position.z + 4; sol.target.position.set(M.cam.position.x + 2, 0, M.cam.position.z - 9); });
  for (let i = 0; i < 46; i++) { const m = add(new THREE.SphereGeometry(7 + rnd(i) * 4, 14, 8), ["#4f9a55", "#3f8a4e", "#5aa65a"][i % 3], -225 + i * 10.5, -3.5, -26 - (i % 2) * 6); m.scale.y = .75; m.castShadow = false; }
  for (let i = 0; i < 30; i++) { const g = grupo(-215 + i * 15, 9 + rnd(i) * 3, -32); [[0, 0, 1.3], [1.3, -.2, 1], [-1.3, -.25, .9]].forEach(([x, y, r]) => { const m = add(bola(r, 1), new THREE.MeshLambertMaterial({ color: "#fff", emissive: "#8fa8bb", flatShading: true }), x, y, 0, g); m.castShadow = false; }); }
  const piso = (x, z, w, d, cor) => { const m = add(new THREE.PlaneGeometry(w, d), cor, x, .015, z); m.rotation.x = -Math.PI / 2; m.castShadow = false; return m; };

  // ===== desenho próprio da cachorra (para telas, moeda, quadro, carro, bueiro) — nunca a foto original =====
  const cara = (c, cx, cy, r, { lado = 1, fundo = null } = {}) => { c.save(); c.translate(cx, cy);
    if (fundo) { c.fillStyle = fundo; c.beginPath(); c.arc(0, 0, r * 1.35, 0, 7); c.fill(); }
    c.fillStyle = "#d9893a"; [[-1], [1]].forEach(([s]) => { c.beginPath(); c.moveTo(s * r * .85, -r * .35); c.lineTo(s * r * .62, -r * 1.25); c.lineTo(s * r * .15, -r * .78); c.fill(); });
    c.fillStyle = "#f6d8b0"; [[-1], [1]].forEach(([s]) => { c.beginPath(); c.moveTo(s * r * .7, -r * .5); c.lineTo(s * r * .6, -r * 1.02); c.lineTo(s * r * .3, -r * .75); c.fill(); });
    c.fillStyle = "#d9893a"; c.beginPath(); c.ellipse(0, 0, r, r * .92, 0, 0, 7); c.fill();
    c.fillStyle = "#fbead2"; c.beginPath(); c.ellipse(0, r * .38, r * .72, r * .52, 0, 0, 7); c.fill(); [-1, 1].forEach(s => { c.beginPath(); c.ellipse(s * r * .55, r * .22, r * .36, r * .3, 0, 0, 7); c.fill(); });
    c.fillStyle = "#fbead2"; [-1, 1].forEach(s => { c.beginPath(); c.ellipse(s * r * .34, -r * .42 - (s === lado ? r * .07 : 0), r * .13, r * .08, 0, 0, 7); c.fill(); });
    [-1, 1].forEach(s => { c.fillStyle = "#fff"; c.beginPath(); c.ellipse(s * r * .34, -r * .2, r * .16, r * .12, 0, 0, 7); c.fill(); c.fillStyle = "#1a1410"; c.beginPath(); c.arc(s * r * .34 + lado * r * .08, -r * .2, r * .085, 0, 7); c.fill(); });
    c.fillStyle = "#1a1410"; c.beginPath(); c.ellipse(0, r * .2, r * .13, r * .09, 0, 0, 7); c.fill(); c.strokeStyle = "#1a1410"; c.lineWidth = r * .05; c.beginPath(); c.moveTo(0, r * .28); c.quadraticCurveTo(r * .15, r * .5, r * .3, r * .42); c.stroke(); c.restore(); };
  const tela = (w, h, desenha, px = 200) => placa(w, h, desenha, px);
  const fotoSofa = (c, w, h, { lado = 1, fundo = "#c9e4f2" } = {}) => { c.fillStyle = fundo; c.fillRect(0, 0, w, h); c.fillStyle = "#2f7a8a"; M.rr(c, w * .05, h * .5, w * .9, h * .45, 30); c.fill(); c.fillStyle = "#3a8f9f"; M.rr(c, w * .05, h * .3, w * .9, h * .3, 30); c.fill(); c.fillStyle = "#d9893a"; c.beginPath(); c.ellipse(w * .58, h * .68, w * .3, h * .14, 0, 0, 7); c.fill(); cara(c, w * .36, h * .5, Math.min(w, h) * .2, { lado }); };
  const palavras = (c, w, h, lista, t = 0) => lista.forEach(([s, x, y, cor, rot], i) => { c.save(); c.translate(x * w, y * h); c.rotate(rot + Math.sin(t * 2 + i) * .03); c.font = `800 ${h * .09}px Montserrat`; c.textAlign = "center"; c.lineWidth = h * .02; c.strokeStyle = "#fff"; c.strokeText(s, 0, 0); c.fillStyle = cor; c.fillText(s, 0, 0); c.restore(); });
  const UAU = [["MUITO UAU", .24, .2, "#ff2bd6", -.15], ["TÃO FOTO", .78, .26, "#22b35e", .12], ["MUITA CARA", .2, .82, "#2f7df6", .1], ["UAU", .8, .8, "#f29a1f", -.1]];

  // ===== SHIBA 3D (pelo laranja, rosto e peito creme, orelhas em pé, rabo enrolado) =====
  const shiba = ({ cor = "#d9893a", creme = "#fbead2", s = 1 } = {}) => { const g = grupo(0, -40, 0); g.scale.setScalar(s); const m = mat(cor), mc = mat(creme);
    const corpo = grupo(0, 0, 0, g); const b = add(M.capsula(.2, .42), m, 0, .45, -.08, corpo); b.rotation.x = Math.PI / 2; add(M.capsula(.15, .3), mc, 0, .36, .02, corpo).rotation.x = Math.PI / 2;
    const rabo = add(new THREE.TorusGeometry(.12, .055, 8, 16), m, 0, .72, -.38, corpo); rabo.rotation.y = Math.PI / 2; add(bola(.06, 1), mc, 0, .82, -.32, corpo);
    const pernas = [[-.11, .18], [.11, .18], [-.11, -.32], [.11, -.32]].map(([x, z]) => { const p = grupo(x, .38, z, corpo); add(cil(.055, .05, .34, 7), m, 0, -.17, 0, p); add(bola(.06, 1), mc, 0, -.34, .02, p); return p; });
    const pg = grupo(0, .55, .26, corpo); const cab = grupo(0, .1, .05, pg);
    const cr = add(bola(.22, 2), m, 0, 0, 0, cab); cr.scale.set(1.08, .95, .95); add(bola(.16, 2), mc, 0, -.07, .1, cab).scale.set(1.2, .8, .9);
    [-1, 1].forEach(s2 => add(bola(.1, 1), mc, s2 * .12, -.05, .1, cab)); const foc = add(bola(.08, 1), mc, 0, -.05, .2, cab); foc.scale.set(1, .8, 1.3); add(bola(.035, 1), "#1a1410", 0, -.02, .3, cab);
    [-1, 1].forEach(s2 => { const o = add(cone(.085, .19, 4), m, s2 * .13, .2, -.02, cab); o.rotation.z = -s2 * .25; const i2 = add(cone(.05, .12, 4), mc, s2 * .125, .19, .02, cab); i2.rotation.z = -s2 * .25; });
    const preto = new THREE.MeshBasicMaterial({ color: "#1a1410" }), branco = new THREE.MeshBasicMaterial({ color: "#ffffff" });
    const olhos = [-1, 1].map(s2 => { const q = grupo(s2 * .085, .03, .19, cab); const a = add(bola(.04, 2), branco, 0, 0, 0, q); a.scale.z = .5; const p = add(bola(.026, 2), preto, 0, 0, .014, q); p.scale.z = .5; a.castShadow = p.castShadow = false; return { q, p }; });
    const sob = [-1, 1].map(s2 => { const m2 = add(bola(.026, 1), mc, s2 * .085, .09, .19, cab); m2.scale.set(1.4, .8, .6); m2.castShadow = false; return m2; });
    const lingua = add(bola(.035, 1), "#e86a7a", 0, -.13, .25, cab); lingua.scale.set(1, .5, 1);
    return { g, corpo, pg, cab, pernas, olhos, sob, rabo, lingua }; };
  // poses: senta, deita, anda, corre, lado (deitada olhando de lado, sobrancelha levantada), dorme, feliz (senta + rabo abanando + língua)
  const animaCao = (d, t, modo, f = 0) => { const [a, b, c2, e] = d.pernas; d.cab.rotation.set(0, 0, 0); d.corpo.rotation.set(0, 0, 0); d.corpo.position.y = 0; d.pernas.forEach(p => { p.rotation.set(0, 0, 0); p.visible = true; });
    let olhoX = 0, olhoY = 0, sobY = 0, fecha = 1, lingua = false;
    if (modo === "anda" || modo === "corre") { const k = t * (modo === "corre" ? 16 : 9) + f, amp = modo === "corre" ? .9 : .5; a.rotation.x = Math.sin(k) * amp; b.rotation.x = -Math.sin(k) * amp; c2.rotation.x = -Math.sin(k) * amp; e.rotation.x = Math.sin(k) * amp; d.corpo.position.y = Math.abs(Math.sin(k)) * .03; lingua = modo === "corre"; }
    else if (modo === "senta" || modo === "feliz" || modo === "triste") { d.corpo.rotation.x = -.5; d.corpo.position.y = -.08; c2.rotation.x = -1.2; e.rotation.x = -1.2; a.rotation.x = b.rotation.x = .5; d.cab.rotation.x = .45; if (modo === "feliz") { lingua = true; d.cab.rotation.z = Math.sin(t * 3 + f) * .08; } if (modo === "triste") { d.cab.rotation.x = .8; sobY = -.01; } }
    else if (modo === "deita" || modo === "lado" || modo === "dorme") { d.corpo.position.y = -.27; a.rotation.x = b.rotation.x = -1.45; c2.rotation.x = e.rotation.x = -1.35; d.pernas.forEach(p => p.position.y = .38); if (modo === "lado") { d.cab.rotation.y = .5; olhoX = .014; sobY = .025; } if (modo === "dorme") { d.cab.rotation.x = .35; d.cab.rotation.z = .2; fecha = .12; } }
    if (modo !== "dorme" && ((t + f) % 3.7) < .1) fecha = .15;
    d.olhos.forEach(({ q, p }) => { q.scale.y = fecha; p.position.x = olhoX; p.position.y = olhoY; }); d.sob.forEach(m2 => m2.position.y = .09 + sobY); d.lingua.visible = lingua;
    const ab = (modo === "feliz" || modo === "anda" || modo === "corre") ? Math.sin(t * 14 + f) * .35 : Math.sin(t * 1.5 + f) * .05; d.rabo.rotation.z = ab; };
  // agenda: cao(d, de, até, fn(t) -> [x, z, giro, modo]) — cada cachorro só aparece nas janelas dele
  const agenda = new Map(); const cao = (d, de, ate, fn) => { if (!agenda.has(d)) agenda.set(d, []); agenda.get(d).push([de, ate, fn]); };
  const fixo = (x, z, ry, modo, y = 0) => () => [x, z, ry, modo, y];
  passo(t => agenda.forEach((js, d) => { let j = null; for (let k = js.length - 1; k >= 0; k--) if (t >= js[k][0] && t < js[k][1]) { j = js[k]; break; } d.g.visible = !!j; if (!j) return; const [x, z, ry, modo, y = 0] = j[2](t); d.g.position.set(x, y, z); d.g.rotation.y = ry; animaCao(d, t, modo, x); }));
  const kabo = shiba({ s: 1.25 }), filhote = shiba({ s: .8 }), bronzeK = shiba({ cor: "#9a6a3a", creme: "#b98a52", s: 1.25 });
  const outros = Array.from({ length: 20 }, (_, i) => shiba({ cor: ["#d9893a", "#c97a30", "#e0a050", "#b86f2e"][i % 4], s: i < 6 ? .75 : 1 }));
  // gatos (Tsutsuji, Ginnan, Onigiri)
  const gato = (cor, cor2 = "#fff") => { const g = grupo(0, -40, 0); const m = mat(cor); add(M.capsula(.1, .2), m, 0, .14, 0, g).rotation.x = Math.PI / 2; const c2 = grupo(0, .26, .16, g); add(bola(.1, 2), m, 0, 0, 0, c2); add(bola(.05, 1), cor2, 0, -.03, .07, c2); [-1, 1].forEach(s => { const o = add(cone(.04, .08, 4), m, s * .06, .1, 0, c2); o.rotation.z = -s * .2; add(bola(.016, 1), "#1a1410", s * .04, .02, .09, c2); }); const r = add(M.capsula(.022, .22), m, 0, .25, -.2, g); r.rotation.x = -.5; passo(t => { r.rotation.z = Math.sin(t * 2 + g.id) * .3; c2.rotation.y = Math.sin(t * .8 + g.id) * .4; }); return g; };
  const gatos = [gato("#f2f0ea", "#ffd6c9"), gato("#a8a39a"), gato("#e09a4a")];

  // ===== lugares ao longo do eixo x =====
  const X = { canil: -195, centro: -165, abrigo: -135, casa: -105, rua: -80, internet: -55, moeda: -25, gelo: 5, quenia: 35, corrida: 65, bolsa: 95, leilao: 125, rede: 155, vet: 185, sakura: 212 };
  const placaTexto = (txt, w, h, fundo = "#14213d", cor = "#fff") => placa(w, h, (c, a, b) => { c.fillStyle = fundo; M.rr(c, 0, 0, a, b, 30); c.fill(); c.fillStyle = cor; c.textAlign = "center"; c.textBaseline = "middle"; let f = b * .55; c.font = `900 ${f}px Montserrat`; while (c.measureText(txt).width > a * .9) { f--; c.font = `900 ${f}px Montserrat`; } c.fillText(txt, a / 2, b / 2 + 4); });
  const poe = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; M.scene.add(o); return o; };
  const arvore = (x, z, s = 1, cor = "#3fa34d") => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(cil(.13, .2, 1.6, 7), "#7a5232", 0, .8, 0, g); add(bola(1, 1), cor, 0, 2.1, 0, g); add(bola(.65, 1), cor, .6, 1.8, .2, g); return g; };
  const cerejeira = (x, z, s = 1) => arvore(x, z, s, "#f5a9c4");
  const sala = (x, z, w, d, parede = "#eef0f3", chaoCor = "#c9ccd2", alt = 2.6) => { const g = grupo(x, 0, z); piso(x, z, w, d, chaoCor); add(caixa(w, alt, .15, .03), parede, 0, alt / 2, -d / 2, g); add(caixa(.15, alt, d, .03), parede, -w / 2, alt / 2, 0, g); return g; };
  const jaula = (x, z, s = 1) => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(caixa(1.3, .06, 1, .02), "#8a8f99", 0, .03, 0, g); add(caixa(1.3, .06, 1, .02), "#8a8f99", 0, 1.1, 0, g); add(caixa(1.3, 1.1, .05, .02), "#9aa0aa", 0, .55, -.5, g); for (let k = -6; k <= 6; k++) add(cil(.012, .012, 1.05, 4), "#6b7280", k * .1, .56, .5, g); [-1, 1].forEach(s2 => add(caixa(.04, 1.1, 1, .01), "#9aa0aa", s2 * .65, .55, 0, g)); return g; };
  // CANIL (criação de filhotes)
  sala(X.canil, -2.5, 14, 6, "#e3dccd", "#bdb3a0"); for (let k = 0; k < 5; k++) jaula(X.canil - 5 + k * 2.4, -4.3, 1);
  const canilPlaca = poe(placaTexto("CANIL · FILHOTES À VENDA", 4.2, .55, "#7a5a3a"), X.canil, 2.2, -5.4);
  const fechado = poe(placaTexto("FECHADO", 2.4, .7, "#b3242b"), X.canil + 2, 1.5, -5.35); fechado.rotation.z = -.12; M.pop(fechado, L(17)); M.some(fechado, fimL(18) + .5);
  // CENTRO DE ANIMAIS (cinza e frio)
  sala(X.centro, -2.5, 14, 6, "#c4c7cc", "#9aa0a8"); for (let k = 0; k < 5; k++) { jaula(X.centro - 5 + k * 2.4, -4.3, 1); jaula(X.centro - 5 + k * 2.4, -4.3 + 0, 1).position.y = 1.15; }
  poe(placaTexto("CENTRO DE ANIMAIS", 3.4, .5, "#4b5563"), X.centro, 2.45, -5.4);
  // ABRIGO (claro, com computador e o site de adoção)
  sala(X.abrigo, -2.5, 12, 6, "#fff3d9", "#e6cf9e"); poe(placaTexto("ABRIGO · ADOTE UM AMIGO", 4, .55, "#22b35e"), X.abrigo, 2.3, -5.4);
  const mesaA = grupo(X.abrigo + 2, 0, -2.5); add(caixa(2, .08, 1, .02), "#a0704a", 0, .8, 0, mesaA); [[-.9, -.4], [.9, -.4], [-.9, .4], [.9, .4]].forEach(([a, b]) => add(cil(.035, .035, .8, 5), "#7a5232", a, .4, b, mesaA));
  const site = tela(2.4, 1.5, (c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.fillStyle = "#22b35e"; c.fillRect(0, 0, w, h * .16); c.fillStyle = "#fff"; c.font = `900 ${h * .1}px Montserrat`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("PROCURA-SE FAMÍLIA", w / 2, h * .08); c.fillStyle = "#e9f6ee"; c.fillRect(w * .06, h * .24, w * .4, h * .66); cara(c, w * .26, h * .6, h * .2, { lado: 0 }); c.fillStyle = "#14161c"; c.textAlign = "left"; c.font = `900 ${h * .1}px Montserrat`; c.fillText("SHIBA", w * .52, h * .36); c.font = `800 ${h * .075}px Montserrat`; c.fillText("FÊMEA · 2 ANOS", w * .52, h * .52); c.fillText("RESGATADA", w * .52, h * .66); c.fillStyle = "#ee3148"; M.rr(c, w * .52, h * .74, w * .34, h * .14, 12); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.fillText("ADOTAR", w * .69, h * .815); });
  { const mon = grupo(X.abrigo + 2, .84, -2.7); add(caixa(1.3, .85, .08, .02), "#1b1f2b", 0, .5, 0, mon); add(cil(.04, .04, .1, 6), "#1b1f2b", 0, .04, 0, mon); const s2 = site.clone(); s2.scale.setScalar(.5); s2.position.set(0, .5, .05); mon.add(s2); }
  const fruta = add(bola(.32, 2), "#7cc23a", X.abrigo + 1.5, 1.1, -2.3); M.pop(fruta, L(36)); M.some(fruta, fimL(41)); add(bola(.05, 1), "#5a8a2a", 0, .32, 0, fruta);
  // CASA DA ATSUKO (maquete em corte: sala com sofá, janela, notebook, cama da cachorra, porta)
  sala(X.casa, -2.2, 11, 6.4, "#f7efe2", "#c79a6a"); const tapete = piso(X.casa - .5, -1.6, 4, 2.4, "#e6b8a2");
  const janela = add(caixa(2, 1.2, .05, .02), "#a9d4f2", X.casa - 2.8, 1.6, -5.3); add(caixa(2.2, .1, .12, .02), "#ffffff", X.casa - 2.8, 1, -5.25);
  const sofa = grupo(X.casa, 0, -3.6); { const k = "#3a8f9f"; add(caixa(2.8, .45, 1.1, .12), k, 0, .3, 0, sofa); add(caixa(2.8, .8, .3, .12), k, 0, .75, -.45, sofa); [-1, 1].forEach(s => add(caixa(.3, .65, 1.1, .12), "#2f7a8a", s * 1.5, .42, 0, sofa)); [-.7, .7].forEach(a => add(caixa(1.3, .14, .9, .07), "#4aa3b3", a, .58, .05, sofa)); }
  const mesaC = grupo(X.casa + 3.2, 0, -2.6); add(caixa(1.6, .08, .9, .02), "#8a5a34", 0, .75, 0, mesaC); [[-.7, -.35], [.7, -.35], [-.7, .35], [.7, .35]].forEach(([a, b]) => add(cil(.035, .035, .75, 5), "#6b4423", a, .37, b, mesaC));
  const note = grupo(X.casa + 3.2, .79, -2.65); add(caixa(.8, .04, .5, .01), "#9aa0aa", 0, .02, 0, note); const tampa = grupo(0, .04, -.24, note); add(caixa(.8, .52, .03, .01), "#9aa0aa", 0, .26, 0, tampa); tampa.rotation.x = -.25;
  const blog = tela(1.6, 1, (c, w, h) => { c.fillStyle = "#fff8ee"; c.fillRect(0, 0, w, h); c.fillStyle = "#f29a1f"; c.fillRect(0, 0, w, h * .2); c.fillStyle = "#fff"; c.font = `900 ${h * .12}px Montserrat`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("PASSEANDO COM A KABOSU", w / 2, h * .1); for (let i = 0; i < 3; i++) { c.save(); c.translate(w * (.06 + i * .31), h * .3); const ww = w * .27, hh = h * .55; c.fillStyle = "#c9e4f2"; c.fillRect(0, 0, ww, hh); cara(c, ww / 2, hh * .55, hh * .26, { lado: i - 1 }); c.restore(); } });
  { const s2 = blog.clone(); s2.scale.setScalar(.45); s2.position.set(0, .26, .02); tampa.add(s2); }
  const caminha = grupo(X.casa - 3.4, 0, -2.4); add(new THREE.TorusGeometry(.5, .16, 8, 18), "#b85a5a", 0, .14, 0, caminha).rotation.x = Math.PI / 2; add(cil(.48, .48, .08, 18), "#e8c8c0", 0, .06, 0, caminha);
  const tigela = grupo(X.casa + 1.6, 0, -1.2); add(cil(.2, .14, .12, 14), "#ee3148", 0, .06, 0, tigela); add(cil(.17, .17, .02, 14), "#a0703a", 0, .11, 0, tigela);
  const porta = grupo(X.casa + 5.4, 0, -1.2); add(caixa(.08, 2.1, 1.1, .02), "#7a4a2a", 0, 1.05, .55, porta); passo(t => porta.rotation.y = (t > L(32) && t < fimL(32) + 1) || (t > L(239) && t < M.dur) ? -1.2 * io(seg(t, t > L(239) ? L(239) : L(32), (t > L(239) ? L(239) : L(32)) + .8)) : 0);
  const flores = grupo(X.casa - 3.4, 0, -4.4); [0, 1, 2, 3, 4].forEach(i => { add(cil(.01, .01, .5, 4), "#3c8f3c", (i - 2) * .12, .25, 0, flores); add(bola(.07, 1), ["#ffffff", "#f5a9c4", "#ffd23f"][i % 3], (i - 2) * .12, .52, 0, flores); }); M.pop(flores, L(208));
  // RUA (passeio)
  piso(X.rua, 0, 16, 2.4, "#cfc6b4"); [-6, -2, 3, 7].forEach((x, i) => (i % 2 ? arvore : cerejeira)(X.rua + x, -3.5, 1.1)); for (let k = 0; k < 4; k++) { const g = grupo(X.rua - 7 + k * 4.6, 0, -6.5); add(caixa(3.2, 2.2 + (k % 2) * .6, 2.4, .05), ["#f2e6d0", "#e8d4c0", "#f7efe2", "#e0d8cc"][k], 0, 1.2, 0, g); const t2 = add(cone(2.5, .9, 4), "#5a6a8a", 0, 2.75 + (k % 2) * .6, 0, g); t2.rotation.y = Math.PI / 4; t2.scale.z = .8; }
  // INTERNET (praça de telas)
  piso(X.internet, -1, 22, 10, "#3b3f52"); const telasNet = [];
  [[-6, 2.2, -4.5, .3], [-2, 3.2, -5.5, 0], [2.5, 2.4, -4.8, -.15], [6.5, 3, -4, -.35], [-4, 1.4, -2.5, .4], [4.5, 1.3, -2.2, -.4]].forEach(([x, y, z, ry], i) => { const t2 = tela(1.8, 1.25, (c, w, h) => { c.fillStyle = "#14161c"; c.fillRect(0, 0, w, h); c.save(); c.translate(w * .05, h * .07); fotoSofa(c, w * .9, h * .86, { lado: 1, fundo: ["#c9e4f2", "#f2d9c9", "#d9f2c9"][i % 3] }); c.restore(); palavras(c, w, h, UAU.slice(0, 2 + (i % 3))); }); poe(t2, X.internet + x, y, z, ry); add(cil(.03, .03, y, 5), "#6b7280", X.internet + x, y / 2 - .3, z - .05); telasNet.push(t2); });
  const globo = add(bola(1.3, 3), "#2f7df6", X.internet, 2.2, -8); [[0, .5, 1.1], [.7, -.3, 1], [-.8, -.1, 1]].forEach(([a, b, c2]) => { const m = add(bola(.5, 1), "#22b35e", a, b, c2 * .9, globo); m.scale.set(1, .7, .5); }); passo(t => globo.rotation.y = t * .3);
  const net = grupo(X.internet, 0, 0); const flut = UAU.map(([s, x, y, cor, rot], i) => { const p = placa(2.6, .6, (c, w, h) => { c.font = `800 ${h * .62}px Montserrat`; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = h * .1; c.strokeStyle = "#fff"; c.strokeText(s, w / 2, h / 2); c.fillStyle = cor; c.fillText(s, w / 2, h / 2); }); poe(p, X.internet - 3 + i * 2, 2.6 + (i % 2) * .6, -1, 0); p.rotation.z = rot; M.pop(p, L(70) + i * .3); return p; }); passo(t => flut.forEach((p, i) => p.position.y = 2.6 + (i % 2) * .6 + Math.sin(t * 1.5 + i) * .1));
  // MOEDA (duas mesas: Portland e Sydney + a moeda gigante)
  const mesaDev = (x, z, txt) => { const g = grupo(x, 0, z); add(caixa(1.6, .08, .9, .02), "#e8e2d4", 0, .75, 0, g); [[-.7, -.35], [.7, -.35], [-.7, .35], [.7, .35]].forEach(([a, b]) => add(cil(.03, .03, .75, 5), "#6b7280", a, .37, b, g)); add(caixa(.9, .6, .05, .02), "#1b1f2b", 0, 1.15, -.25, g); const s2 = tela(.84, .54, (c, w, h) => { c.fillStyle = "#0d1b2a"; c.fillRect(0, 0, w, h); c.fillStyle = "#3ddc6f"; c.font = `700 ${h * .09}px monospace`; for (let i = 0; i < 8; i++) c.fillText("> " + ["moeda.criar()", "piada = true", "rosto = shiba", "rodando...", "ok", "nó 1", "bloco 0", "uau"][i], w * .05, h * (.14 + i * .11)); }); s2.position.set(0, 1.15, -.22); g.add(s2); const p = placaTexto(txt, 2.2, .4, "#2f4f8a"); p.position.set(0, 2.1, -.3); g.add(p); return g; };
  mesaDev(X.moeda - 5, -2.5, "PORTLAND · EUA"); mesaDev(X.moeda + 5, -2.5, "SYDNEY · AUSTRÁLIA");
  const faceMoeda = tela(1.6, 1.6, (c, w, h) => { c.fillStyle = "#f2b632"; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill(); c.strokeStyle = "#c98a12"; c.lineWidth = w * .05; c.beginPath(); c.arc(w / 2, h / 2, w * .44, 0, 7); c.stroke(); cara(c, w / 2, h * .55, w * .22, { lado: 1 }); c.fillStyle = "#8a5a0a"; c.font = `900 ${h * .12}px Montserrat`; c.textAlign = "center"; c.fillText("Ð", w / 2, h * .2); });
  const moeda = grupo(X.moeda, 1.6, -2); { const c2 = add(cil(.8, .8, .14, 40), "#f2b632", 0, 0, 0, moeda); c2.rotation.x = Math.PI / 2; [1, -1].forEach(s => { const f = faceMoeda.clone(); f.position.z = s * .075; f.rotation.y = s > 0 ? 0 : Math.PI; moeda.add(f); }); }
  passo(t => { moeda.visible = t < fimL(1) + .1 || t >= L(105) - .05; moeda.scale.setScalar(t >= L(105) ? back(seg(t, L(105), L(105) + .4)) : 1); moeda.rotation.y = Math.sin(t * .8) * .5; moeda.position.y = 1.6 + Math.sin(t * 1.2) * .06; });
  const chuvaMoedas = Array.from({ length: 24 }, (_, i) => { const m = add(cil(.18, .18, .04, 16), "#f2b632", 0, -9, 0); return m; }); passo(t => chuvaMoedas.forEach((m, i) => { const on = t >= L(111) && t < fimL(111); m.visible = on; if (!on) return; const u = (t - L(111) - rnd(i) * 1.2); m.position.set(X.moeda - 4 + rnd(i + 3) * 8, Math.max(.05, 4.5 - Math.max(0, u) * 4), -1 + rnd(i + 7) * 2.5); m.rotation.set(t * 3 + i, 0, t * 2); }));
  // GELO (pista de bobsled)
  piso(X.gelo, -1, 22, 12, "#eef5fb"); const pista = grupo(X.gelo, 0, -2); add(caixa(20, .1, 1.6, .03), "#dbeaf5", 0, .05, 0, pista); [-1, 1].forEach(s => add(caixa(20, .5, .15, .05), "#c2d8ea", 0, .25, s * .85, pista)); for (let i = 0; i < 6; i++) { const g = grupo(X.gelo - 8 + i * 3.4, 0, -6); [0, 1, 2].forEach(k => add(cone(.9 - k * .22, 1, 8), k === 2 ? "#f5fbff" : "#2f8a63", 0, 1.2 + k * .6, 0, g)); add(cil(.1, .15, 1, 6), "#8a5a34", 0, .5, 0, g); }
  poe(placaTexto("OLIMPÍADAS DE INVERNO · 2014", 4.6, .55, "#2f4f8a"), X.gelo, 2.2, -4.3);
  const treno = grupo(X.gelo - 8, .15, -2); { const k = add(M.capsula(.3, 1.6), "#1f9e4a", 0, .3, 0, treno); k.rotation.z = Math.PI / 2; add(caixa(1.9, .1, .62, .03), "#ffd21f", 0, .45, 0, treno); add(caixa(1.4, .08, .5, .02), "#111", .1, .55, 0, treno); for (let i = 0; i < 4; i++) { add(bola(.14, 1), "#6d4128", -.6 + i * .42, .72, 0, treno); add(M.capsula(.13, .1), "#1f9e4a", -.6 + i * .42, .52, 0, treno); add(bola(.145, 1), "#ffd21f", -.6 + i * .42, .79, 0, treno).scale.y = .6; } }
  passo(t => { const a = L(118), b = fimL(122); const u = t < L(122) ? 0 : io(seg(t, L(122), b)); treno.position.x = X.gelo - 8 + u * 15; });
  // QUÊNIA (poço de água limpa)
  piso(X.quenia, -1, 20, 12, "#d9b26a"); const poco = grupo(X.quenia, 0, -2.5); add(cil(.8, .85, .8, 16), "#a0a8b0", 0, .4, 0, poco); add(cil(.65, .65, .05, 16), "#3d8fc9", 0, .78, 0, poco); [-1, 1].forEach(s => add(cil(.05, .05, 1.6, 5), "#7a5232", s * .75, 1.3, 0, poco)); const tel = add(cone(1.1, .6, 4), "#b85a2a", 0, 2.3, 0, poco); tel.rotation.y = Math.PI / 4; add(cil(.18, .14, .3, 10), "#2f7df6", .3, 1.4, 0, poco);
  [[-6, -4], [6, -5], [-8, 1], [8, 0]].forEach(([x, z]) => { const g = grupo(X.quenia + x, 0, z); add(cil(.12, .18, 1.6, 6), "#7a5232", 0, .8, 0, g); const c2 = add(bola(1.3, 1), "#7d9a3a", 0, 1.9, 0, g); c2.scale.y = .35; });
  poe(placaTexto("QUÊNIA · ÁGUA LIMPA", 3, .5, "#2f7df6"), X.quenia + 3, 1.6, -3.6);
  // CORRIDA (carro com a cara da Kabosu)
  piso(X.corrida, -.5, 24, 4, "#4a4d55"); for (let k = 0; k < 10; k++) piso(X.corrida - 11 + k * 2.5, -.5, 1.2, .12, "#ffffff");
  const arquib = grupo(X.corrida, 0, -5.5); for (let r = 0; r < 4; r++) add(caixa(20, .4, .8, .05), "#9aa0aa", 0, .2 + r * .4, -r * .7, arquib); for (let i = 0; i < 30; i++) add(bola(.16, 1), ["#ee3148", "#2f7df6", "#f2b632", "#22b35e"][i % 4], -9 + (i % 15) * 1.25, .7 + Math.floor(i / 15) * .8, -(Math.floor(i / 15)) * 1.4 - .1, arquib);
  const carro = grupo(X.corrida - 9, 0, -.5); { const k = add(caixa(2.4, .4, 1, .15), "#f2f2f2", 0, .4, 0, carro); add(caixa(.9, .35, .8, .12), "#1b1f2b", -.2, .75, 0, carro); add(caixa(.15, .3, 1.1, .03), "#ee3148", -1.25, .75, 0, carro); [[.8, 1], [-.8, 1], [.8, -1], [-.8, -1]].forEach(([a, s]) => { const r = add(cil(.22, .22, .16, 14), "#111", a, .22, s * .52, carro); r.rotation.x = Math.PI / 2; }); const capo = tela(.9, .9, (c, w, h) => cara(c, w / 2, h * .55, w * .3, { lado: 1, fundo: "#ffd21f" })); capo.rotation.x = -Math.PI / 2; capo.position.set(.7, .61, 0); carro.add(capo); [1, -1].forEach(s => { const l = tela(.6, .5, (c, w, h) => { c.fillStyle = "#ee3148"; c.font = `900 ${h * .8}px Montserrat`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("98", w / 2, h / 2); }); l.position.set(0, .42, s * .505); l.rotation.y = s > 0 ? 0 : Math.PI; carro.add(l); }); }
  passo(t => { const on = t >= L(124) && t < fimL(125); carro.position.x = t >= L(124) && t < L(125) ? X.corrida - 8 + 8 * io(seg(t, L(124), L(125))) : X.corrida; });
  // BOLSA (celular gigante, gráfico de barras, palco de TV)
  const cel = grupo(X.bolsa - 4, 0, -3); add(caixa(1.8, 3.4, .2, .2), "#1b1f2b", 0, 1.9, 0, cel); const telaCel = tela(1.6, 3, (c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); }); telaCel.position.set(0, 1.9, .11); cel.add(telaCel);
  const post = txt => telaCel.redesenha((c, w, h) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.fillStyle = "#e9ecf1"; c.fillRect(0, 0, w, h * .1); c.fillStyle = "#6b7280"; c.beginPath(); c.arc(w * .14, h * .2, w * .08, 0, 7); c.fill(); c.fillStyle = "#14161c"; c.font = `900 ${w * .07}px Montserrat`; c.textAlign = "left"; c.fillText("POST", w * .26, h * .21); c.font = `900 ${w * .11}px Montserrat`; c.textAlign = "center"; txt.split("|").forEach((s, i) => c.fillText(s, w / 2, h * (.4 + i * .1))); c.fillStyle = "#ee3148"; c.font = `${w * .1}px "Noto Color Emoji"`; c.fillText("❤️ 🔁 💬", w / 2, h * .8); });
  post("UMA PALAVRA:|DOGE"); passo(t => { if (t >= L(133) && !post.b) { post("A CRIPTO|DO POVO"); post.b = 1; } });
  const barras = Array.from({ length: 7 }, (_, i) => add(caixa(.5, 1, .5, .04), "#22b35e", X.bolsa - .6 + i * .7, .5, -3)); passo(t => barras.forEach((b, i) => { let h = .3 + i * .1; if (t > L(132)) h = .3 + i * .1 + io(seg(t, L(132) + i * .15, L(132) + i * .15 + .6)) * (i * .35); if (t > L(136)) h += io(seg(t, L(136), L(137))) * i * .25; if (t > L(141) && i > 4) { h *= 1 - .3 * io(seg(t, L(141), L(141) + 1)); b.material.color.set("#ee3148"); } else b.material.color.set("#22b35e"); b.scale.y = Math.max(.05, h); b.position.y = h / 2; }));
  const palco = grupo(X.bolsa + 6, 0, -3); add(caixa(5, .3, 3, .05), "#2b2b3a", 0, .15, 0, palco); add(caixa(5, 3, .2, .05), "#3a2a5a", 0, 1.6, -1.5, palco); { const p = placaTexto("AO VIVO", 1.6, .45, "#ee3148"); p.position.set(0, 2.6, -1.38); palco.add(p); } [-2, 2].forEach(s => add(cone(.25, .5, 10), "#ffd21f", s, 2.9, .5, palco).rotation.x = .6);
  // LEILÃO (quadro no cavalete, púlpito, colecionadores)
  sala(X.leilao, -2.5, 12, 6, "#2b2f45", "#6b4a3a"); const cav = grupo(X.leilao + 2, 0, -3.6); [[-.5, .2], [.5, .2], [0, -.4]].forEach(([a, b]) => { const p = add(cil(.03, .03, 2.4, 5), "#7a5232", a, 1.1, b, cav); p.rotation.x = b * .3; }); add(caixa(2.3, 1.75, .1, .03), "#c9a84a", 0, 1.6, .25, cav);
  const quadro = tela(2.1, 1.55, (c, w, h) => fotoSofa(c, w, h, { lado: 1 })); quadro.position.set(0, 1.6, .31); cav.add(quadro);
  const pulpito = grupo(X.leilao - 3.2, 0, -3); add(caixa(1, 1.1, .7, .05), "#6b4423", 0, .55, 0, pulpito);
  const telao = tela(3.2, 1.2, (c, w, h) => { c.fillStyle = "#0d1b2a"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffd21f"; c.font = `900 ${h * .26}px Montserrat`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("LANCE", w / 2, h * .28); c.fillStyle = "#fff"; c.font = `900 ${h * .36}px Montserrat`; c.fillText("1.696,9 ETH", w / 2, h * .66); }); poe(telao, X.leilao - 1, 2.1, -5.3);
  // REDE SOCIAL (prédio com o símbolo no topo: passarinho azul → cara da Kabosu)
  const predio = grupo(X.rede, 0, -6); add(caixa(6, 5, 3, .1), "#e8eef7", 0, 2.5, 0, predio); for (let a = 0; a < 4; a++) for (let b = -2; b <= 2; b++) add(caixa(.7, .7, .05, .02), "#a9d4f2", b * 1.1, .9 + a * 1.05, 1.52, predio);
  const passaro = grupo(X.rede, 6.4, -5.5); { const az = mat("#2f9bf0"); add(bola(.9, 2), az, 0, 0, 0, passaro).scale.set(1.1, .85, .8); add(bola(.5, 2), az, .8, .55, 0, passaro); const bi = add(cone(.16, .4, 8), "#f2b632", 1.35, .5, 0, passaro); bi.rotation.z = -Math.PI / 2; const asa = add(bola(.6, 1), mat("#1f86d8"), -.2, .1, .55, passaro); asa.scale.set(1.2, .5, .3); add(bola(.07, 1), "#111", .95, .7, .38, passaro); }
  const cabecao = grupo(X.rede, 6.6, -5.5); { const d = shiba({ s: 4.5 }); d.g.position.set(0, -2.6, 0); cabecao.add(d.g); d.corpo.children.forEach(o => { if (o !== d.pg) o.visible = false; }); d.pernas.forEach(p => p.visible = false); cabecao.d = d; passo(t => { d.cab.rotation.y = .45; d.olhos.forEach(({ q, p }) => { p.position.x = .014; q.scale.y = 1; }); d.sob.forEach(m => m.position.y = .115); d.lingua.visible = false; }); }
  passo(t => { const troca = t >= P(166, "sumido") && t < fimL(173) + .1; passaro.visible = !troca && t >= L(165) - 1 ? true : !troca; passaro.scale.setScalar(troca ? .001 : 1); cabecao.visible = t >= L(167) - .05 && t < fimL(173); cabecao.scale.setScalar(back(seg(t, L(167), L(167) + .4))); });
  // VETERINÁRIO
  sala(X.vet, -2.5, 11, 6, "#e6f4f1", "#cfe3df"); const maca = grupo(X.vet, 0, -3); add(caixa(2, .1, 1, .03), "#dfe5ea", 0, .9, 0, maca); [[-.9, -.4], [.9, -.4], [-.9, .4], [.9, .4]].forEach(([a, b]) => add(cil(.04, .04, .9, 5), "#9aa0aa", a, .45, b, maca)); poe(placaTexto("CLÍNICA VETERINÁRIA", 3.6, .5, "#22b35e"), X.vet, 2.3, -5.4); add(caixa(.6, .9, .06, .02), "#ffffff", X.vet + 3, 1.6, -5.4);
  // SAKURA (parque: moinho holandês, estátua de bronze, bueiro)
  piso(X.sakura, -1, 26, 12, "#7cc653"); [-10, -7, 8, 11].forEach((x, i) => cerejeira(X.sakura + x, -4 - (i % 2) * 2, 1.2)); [[-4, 2.5], [5, 3]].forEach(([x, z]) => { const g = grupo(X.sakura + x, 0, z); [0, 1, 2, 3, 4].forEach(i => add(bola(.12, 1), ["#ff6f91", "#ffd23f", "#fff"][i % 3], (i - 2) * .25, .12, (i % 2) * .2, g)); });
  const moinho = grupo(X.sakura + 6, 0, -8); add(cone(1.8, 6, 8), "#f2ede4", 0, 3, 0, moinho); add(cil(1.9, 1.9, 1, 8), "#8a5a34", 0, .5, 0, moinho); add(cone(1.1, 1.4, 8), "#6b4423", 0, 6.4, 0, moinho); const pas = grupo(0, 5.4, 1.4, moinho); for (let k = 0; k < 4; k++) { const b = grupo(0, 0, 0, pas); b.rotation.z = k * Math.PI / 2; add(caixa(.5, 3.2, .05, .02), "#e8e2d4", .2, 1.7, 0, b); add(caixa(.08, 3.4, .08, .02), "#6b4423", 0, 1.7, .03, b); } passo(t => pas.rotation.z = t * .6);
  const estatua = grupo(X.sakura, 0, -2.5); { const bz = "#8a5a2a"; add(caixa(3.4, .35, 1.6, .05), "#9aa0aa", 0, .17, 0, estatua); add(caixa(2.8, .45, 1.1, .12), bz, 0, .58, 0, estatua); add(caixa(2.8, .8, .3, .12), bz, 0, 1.0, -.45, estatua); [-1, 1].forEach(s => add(caixa(.3, .65, 1.1, .12), "#7a4a22", s * 1.5, .7, 0, estatua)); }
  const bronzeGatos = [0, 1, 2].map(i => { const g = gato(["#8a5a2a", "#7a4a22", "#9a6a3a"][i], "#a8784a"); g.position.set(-1.1 + i * .3, .82, .1); g.rotation.y = .4; return g; }); bronzeGatos.forEach((g, i) => { g.position.set([-.9, 1.05, 1.35][i] + X.sakura, [.82, .82, .36][i], [-.1, .05, .7][i] - 2.5); g.rotation.y = [.5, -.4, -.2][i]; });
  passo(t => { const on = t >= L(194) - .05 || (t >= L(6) - .05 && t < fimL(6)); estatua.visible = on; bronzeGatos.forEach(g => g.visible = on); estatua.scale.setScalar(t >= L(194) ? back(seg(t, L(194), L(194) + .5)) : 1); });
  const bueiro = tela(1.6, 1.6, (c, w, h) => { c.fillStyle = "#5a5f69"; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill(); c.fillStyle = "#8a8f99"; c.beginPath(); c.arc(w / 2, h / 2, w * .44, 0, 7); c.fill(); cara(c, w / 2, h * .55, w * .2, { lado: 1, fundo: "#f5a9c4" }); c.fillStyle = "#14161c"; c.font = `900 ${h * .08}px Montserrat`; c.textAlign = "center"; c.fillText("SAKURA", w / 2, h * .12); });
  bueiro.rotation.x = -Math.PI / 2; poe(bueiro, X.sakura - 4, .03, 1.5); bueiro.rotation.x = -Math.PI / 2; passo(t => bueiro.visible = t >= L(218) - .1);
  const buque = grupo(X.sakura, 0, -1.4); for (let i = 0; i < 12; i++) { add(bola(.11, 1), ["#ffffff", "#f5a9c4", "#ffd23f", "#ff6f91"][i % 4], -1.4 + i * .25, .12, (i % 3) * .12, buque); } passo(t => buque.visible = t >= L(216) - .05 && t < L(222) || t >= L(241));

  // ===== elenco =====
  const jan = new Map();
  const ator = o => { const b = M.boneco(o); jan.set(b, []); b.ajuste = t => { b.g.visible = jan.get(b).some(([a, z]) => t >= a && t < z); }; return b; };
  const ap = (b, t0, t1, x, z, gira = 0, pose = "parado", cara2 = "neutro") => { jan.get(b).push([t0, t1]); b.vai(t0 - .02, x, z, .02); b.gira(t0 - .4, gira); b.faz(t0, pose, cara2); return b; };
  const atsuko = ator({ pele: "#f2cfae", cabelo: "#1c120d", roupa: "#f08aa8", calca: "#3b3f52", tenis: "#ffffff", penteado: "longo" });
  const volunt = ator({ pele: "#f0c6a0", cabelo: "#2b1a12", roupa: "#22b35e", calca: "#3b3f52", penteado: "coque" });
  const amiga = ator({ pele: "#e8b48c", cabelo: "#5a3a22", roupa: "#7a5cd6", calca: "#22345f", penteado: "coque", oculos: true });
  const billy = ator({ pele: "#f2cfae", cabelo: "#5a3a22", roupa: "#3f7fe0", calca: "#3b3f52", oculos: true });
  const jackson = ator({ pele: "#efcaa4", cabelo: "#2a1a10", roupa: "#e84a5f", calca: "#22345f", barba: true });
  const vet = ator({ pele: "#e3b98f", cabelo: "#2a1a10", roupa: "#ffffff", calca: "#7aa6c9", oculos: true });
  const apres = ator({ pele: "#efcaa4", cabelo: "#3a2418", roupa: "#1b1f2b", calca: "#1b1f2b", tenis: "#111" });
  const leiloeiro = ator({ pele: "#f0c9a4", cabelo: "#888888", roupa: "#5a2a3a", calca: "#1b1f2b", tenis: "#111", barba: true });
  const povo = Array.from({ length: 8 }, (_, i) => ator({ pele: ["#8a5534", "#f0c6a0", "#6d4128", "#d99f74", "#f2cfae"][i % 5], cabelo: ["#1c120d", "#a4522a", "#140d0a", "#3a2418", "#d8a545"][i % 5], roupa: ["#e84a5f", "#2bb3a3", "#f2b632", "#7a5cd6", "#3f7fe0", "#ff7a1a", "#22b35e", "#ee3148"][i], penteado: ["topete", "longo", "cachos", "coque", "curto"][i % 5], calca: ["#22345f", "#3b3f52", "#5a3d2b"][i % 3] }));
  const grupoPovo = (t0, t1, cx, cz, n, pose = "parado", cara2 = "feliz", larg = 1.3, giro = 0) => povo.slice(0, n).forEach((b, i) => ap(b, t0, t1, cx - (n - 1) * larg / 2 + i * larg, cz + (i % 2) * .5, giro + (rnd(i + cx) - .5) * .5, typeof pose === "function" ? pose(i) : pose, cara2));

  // ===== utilidades de cena =====
  const tom = (t0, t1, cor) => M.camada((c, t) => { if (t >= t0 && t < t1) { c.fillStyle = cor; c.fillRect(0, 0, W, H); } });
  const lista = (t0, t1, titulo, itens, { y0 = .33, dy = .17, larg = 760 } = {}) => { E.tela(t0, t1, (c, t) => { E.txt(titulo, W / 2, H * .15, 54, "#f2b632"); itens.forEach(([s, a, cor = "#fff"], i) => { const q = back(seg(t, a - .1, a + .2)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (y0 + i * dy)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -larg, -56, larg * 2, 112, 24); c.fill(); E.txt(s, 0, 4, M.aux.cabe(s, 60, larg * 1.9, 900), cor); c.restore(); }); }); itens.slice(1).forEach(([, a]) => M.som(a, "etiqueta", .5)); };
  const grande = (t0, t1, s, sub = "", cor = "#fff") => E.tela(t0, t1, (c, t, k) => { const q = back(seg(t, t0, t0 + .35)); c.save(); c.translate(W / 2, H * .46); c.scale(q, q); E.txt(s, 0, 0, M.aux.cabe(s, 170, W * .85, 900), cor); c.restore(); if (sub) { c.globalAlpha = eo(seg(t, t0 + .3, t0 + .7)); E.txt(sub, W / 2, H * .64, M.aux.cabe(sub, 52, W * .85, 800), "#c9ced6", 800); c.globalAlpha = 1; } });
  const citacao = (t0, t1, s1, s2, quem) => E.papel(t0, t1, (c, w, h, t) => { E.txt("\u201c", 70, 90, 150, "#c9a84a"); E.txt(s1, w / 2, h * .38, M.aux.cabe(s1, 52, w * .86, 900), "#14161c"); E.txt(s2, w / 2, h * .54, M.aux.cabe(s2, 52, w * .86, 900), "#b3242b"); E.txt(quem, w / 2, h * .8, 30, "#5a5f69", 800); }, { w: 1000, h: 460 });
  const data = (t0, t1, a, b, cor = "#f2b632") => E.tela(t0, t1, () => { E.txt(a, W / 2, H * .42, M.aux.cabe(a, 140, W * .86, 900), "#fff"); E.txt(b, W / 2, H * .6, M.aux.cabe(b, 64, W * .86, 800), cor, 800); });
  const pc = (t, alvo, tipo = "frente", zoom = .07) => { const [x, y, z] = alvo; const T = { frente: [[.5, .7, 3.4], [0, .45, 0]], close: [[.45, .62, 2.3], [.1, .5, 0]], lado: [[2.6, .7, 1.8], [0, .45, 0]], alto: [[1.2, 2.8, 2.6], [0, .3, 0]], aberto: [[-2.6, 1.5, 5.2], [0, .6, 0]], baixo: [[-1, .3, 2.8], [0, .6, 0]], olho: [[.35, .6, 1.75], [.12, .52, 0]] }[tipo]; E.plano(t, [x + T[0][0], y + T[0][1], z + T[0][2]], [x + T[1][0], y + T[1][1], z + T[1][2]], { zoom }); };
  const cbC = (t0, t1, alvo, ordem = ["frente", "lado", "close", "alto", "aberto"], passoS = 3) => { let t = t0, i = 0; while (t < t1 - 1.2) { pc(t, alvo, ordem[i % ordem.length]); i++; t += passoS + (rnd(i * 3 + t0) - .5) * .8; } };
  const cb = E.cobre, eq = E.etq;
  const Cs = X.casa, sofaK = [Cs - .45, .58, -3.45];   // Kabosu deitada no sofá (y = altura do assento)
  const noSofa = (de, ate, modo = "deita", ry = .25) => cao(kabo, de, ate, fixo(sofaK[0], sofaK[2], ry, modo, sofaK[1] - .05));
  const gatosEm = (de, ate) => { [[Cs + .8, -3.4, .65], [Cs + 1.3, -1.4, 0], [Cs - 2.4, -1.2, 0]].forEach(([x, z, y], i) => passo(t => { const on = (gatosEm.j = gatosEm.j || []).some(([a, b]) => t >= a && t < b); if (gatos[i].dono !== "sakura") { gatos[i].visible = on; if (on) { gatos[i].position.set(x, y, z); gatos[i].rotation.y = [-.5, .6, .3][i]; } } })); };
  gatosEm.j = []; gatosEm(); const comGatos = (a, b) => gatosEm.j.push([a, b]);

  // ================== ABERTURA (0–12) ==================
  E.plano(L(0), [X.moeda + .4, 1.9, 4.2], [X.moeda, 1.6, -2], { zoom: .05 }); eq(L(0) + .3, fimL(0), "Mais de 80 bilhões de dólares", "amarelo");
  E.plano(L(1), [X.moeda + .1, 1.65, .4], [X.moeda, 1.6, -2], { zoom: .1 }); eq(L(1) + .1, fimL(1), "Uma cachorra na moeda", "laranja");
  noSofa(L(2), fimL(3), "senta", .2); pc(L(2), sofaK, "frente"); eq(L(2) + .1, fimL(2), "Não é desenho", "roxo");
  ap(atsuko, L(3), fimL(3), Cs + 1.4, -2.2, -.5, "mostra", "feliz"); E.plano(L(3), [Cs + .5, 1.8, 3.6], [Cs + .4, 1, -2.8]); eq(L(3) + .1, fimL(3), "Cachorra de verdade · Japão", "verde");
  E.plano(L(4), [X.leilao + 2, 1.7, 1.2], [X.leilao + 2, 1.6, -3.4], { zoom: .08 }); eq(L(4) + .1, P(4, "vendida"), "Uma foto num sofá", "azul"); eq(P(4, "vendida"), fimL(4), "4 milhões de dólares", "amarelo");
  E.plano(L(5), [X.rede - 2, 4, 9], [X.rede, 4.8, -5.5]); eq(L(5) + .1, fimL(5), "No lugar do passarinho azul", "azul");
  E.plano(L(6), [X.sakura + 2.5, 1.6, 2.5], [X.sakura, .8, -2.5]); eq(L(6) + .1, fimL(6), "Estátua de bronze", "amarelo");
  E.tela(L(7), fimL(7), (c, t, k) => { c.globalAlpha = k; E.txt("SÓ QUE…", W / 2, H * .5, 140, "#fff"); c.globalAlpha = 1; });
  tom(L(8), fimL(8), "rgba(40,50,70,.25)"); cao(kabo, L(8), fimL(8), fixo(X.centro - 2.6, -4.2, .2, "triste")); E.plano(L(8), [X.centro - 2.4, .8, -1.6], [X.centro - 2.6, .55, -4.3]); eq(L(8) + .1, fimL(8), "Esperando pra ser sacrificada", "cinza");
  lista(L(9), fimL(11), "AS PERGUNTAS", [["1. COMO VIROU O ROSTO DA INTERNET?", L(9)], ["2. POR QUE O NOME É ESCRITO ERRADO?", L(10)], ["3. O QUE A DONA FEZ COM OS 4 MILHÕES?", L(11)]], { y0: .36, dy: .19 });
  noSofa(L(12), fimL(12), "lado"); pc(L(12), sofaK, "close", .1); eq(L(12) + .1, fimL(12), "A história da Kabosu", "laranja");
  // ================== CAP. 1 — O CANIL QUE FECHOU (13–27) ==================
  const Cn = X.canil, Ce = X.centro, Ab = X.abrigo;
  E.capitulo(L(13), fimL(13), 1, "O canil que fechou");
  cao(filhote, L(14), fimL(16), fixo(Cn - .2, -4.3, .1, "senta")); outros.slice(0, 6).forEach((d, i) => cao(d, L(14), fimL(18), fixo(Cn - 5 + (i % 5) * 2.4 + (i > 4 ? 2.6 : 0), -4.3 + (i > 4 ? .2 : 0), (rnd(i) - .5) * .6, i % 2 ? "deita" : "senta")));
  E.plano(L(14), [Cn - .1, .9, -1.6], [Cn - .2, .5, -4.3]); eq(L(14) + .1, fimL(14), "Nasceu por volta de 2/11/2005", "azul");
  E.plano(L(15), [Cn - .1, .75, -2.6], [Cn - .2, .55, -4.3], { zoom: .1 }); eq(L(15) + .1, fimL(15), "Shiba inu · raça japonesa", "laranja");
  E.plano(L(16), [Cn, 2.6, 5], [Cn, 1, -3.5]); eq(L(16) + .1, fimL(16), "Um canil que vendia filhotes", "cinza");
  E.plano(L(17), [Cn + 2, 1.7, -1], [Cn + 2, 1.5, -5.3], { zoom: .1 }); eq(L(17) + .1, fimL(17), "2008 · o canil fechou", "vermelho"); M.som(L(17) + .1, "selo", .7);
  E.plano(L(18), [Cn - 3, 1.1, -.5], [Cn - 2, .5, -4.3]); eq(L(18) + .1, fimL(18), "Sem ter pra onde ir", "cinza");
  tom(L(19), fimL(21), "rgba(40,50,70,.22)"); outros.forEach((d, i) => cao(d, L(19), fimL(20), fixo(Ce - 5 + (i % 5) * 2.4 + (Math.floor(i / 5) % 2) * .3 - .2, -4.3, (rnd(i + 9) - .5) * .5, i % 3 ? "deita" : "senta", Math.floor(i / 5) % 2 ? 1.2 : .03)));
  cao(kabo, L(19), fimL(20), fixo(Ce + .2, -4.2, .1, "triste"));
  E.plano(L(19), [Ce, 2, 4.5], [Ce, 1.1, -4]); eq(L(19) + .1, P(19, "junto"), "Segundo a dona contou anos depois…", "cinza"); eq(P(19, "junto"), fimL(19), "Com outros 19 shibas", "laranja");
  E.plano(L(20), [Ce + .3, .85, -1.9], [Ce + .2, .6, -4.2], { zoom: .08 }); eq(L(20) + .1, fimL(20), "O destino: ser sacrificado", "cinza");
  E.tela(L(21), fimL(21), (c, t, k) => { c.globalAlpha = k; E.txt("MUITOS NÃO TIVERAM", W / 2, H * .44, 100, "#fff"); E.txt("OUTRA CHANCE", W / 2, H * .58, 100, "#c9ced6"); c.globalAlpha = 1; }, { som: null });
  ap(volunt, L(22), fimL(22), Ce + 3.2, -2.5, Math.PI / 2, "parado", "feliz"); volunt.vai(L(22) + .4, Ce + 6, -1.5, 3); cao(kabo, L(22), fimL(22), t => [Ce + 2.2 + io(seg(t, L(22) + .3, L(22) + 3.3)) * 2.8, -2.2 + io(seg(t, L(22) + .3, L(22) + 3.3)) * .7, Math.PI / 2, t > L(22) + .3 && t < L(22) + 3.3 ? "anda" : "senta"]);
  E.plano(L(22), [Ce + 4.5, 1.4, 3.5], [Ce + 4, .8, -2]); eq(L(22) + .1, fimL(22), "Resgatada por um grupo de proteção animal", "verde");
  ap(volunt, L(23), fimL(24), Ab - 1, -1.6, .3, "mostra", "feliz"); cao(kabo, L(23), fimL(24), fixo(Ab - 2.5, -2.6, .3, "senta"));
  E.plano(L(23), [Ab, 1.8, 4.2], [Ab, 1, -2.4]); eq(L(23) + .1, fimL(23), "Foto num site de adoção", "verde");
  E.plano(L(24), [Ab + 2, 1.35, -1.4], [Ab + 2, 1.34, -2.7], { zoom: .05 }); eq(L(24) + .1, fimL(24), "Shiba · 2 anos · sem ninguém", "cinza", { y: H * .9 });
  E.papel(L(25), fimL(25), (c, w, h) => { c.save(); c.translate(20, 20); const s2 = w - 40, s3 = h - 40; c.fillStyle = "#fff"; c.fillRect(0, 0, s2, s3); c.fillStyle = "#e9f6ee"; c.fillRect(s2 * .05, s3 * .1, s2 * .9, s3 * .62); cara(c, s2 / 2, s3 * .45, s3 * .2, { lado: 0 }); E.txt("SERÁ QUE EU LEVO?", s2 / 2, s3 * .86, 56, "#14161c"); c.restore(); }, { w: 820, h: 560 });
  ap(atsuko, L(26), fimL(27), Cs + 3.2, -1.8, Math.PI, "pensa", "neutro"); E.plano(L(26), [Cs + 4.6, 1.7, -.4], [Cs + 3.2, 1.2, -2.4]); eq(L(26) + .1, fimL(26), "Alguém pensou", "roxo");
  atsuko.gira(L(27) - .2, -.3); atsuko.faz(L(27), "comemora", "rindo"); E.plano(L(27), [Cs + 3.4, 1.6, 1.4], [Cs + 3.2, 1.4, -1.8]); eq(L(27) + .1, fimL(27), "E aceitou", "verde"); M.som(L(27), "vitoria", .4);
  // ================== CAP. 2 — A PROFESSORA (28–46) ==================
  E.capitulo(L(28), fimL(28), 2, "A professora");
  ap(atsuko, L(29), fimL(30), Cs + 3.2, -1.8, -.3, "parado", "feliz"); cb(L(29), fimL(29), [Cs + 3.2, 0, -1.8], ["aberto", "medio"]); eq(L(29) + .1, fimL(29), "2008 · professora de jardim de infância", "azul");
  E.plano(L(30), [Cs + 3.5, 1.6, .2], [Cs + 3.2, 1.5, -1.8]); E.anel(L(30) + .1, fimL(30), atsuko); eq(L(30) + .1, fimL(30), "Atsuko Sato", "laranja");
  const JP = [[.5, .1], [.58, .16], [.6, .3], [.66, .42], [.7, .55], [.64, .62], [.56, .66], [.46, .72], [.36, .8], [.3, .78], [.36, .68], [.44, .6], [.5, .5], [.52, .36], [.48, .22]];
  E.mapa(L(31), fimL(31), [{ x: .5, y: .5, nome: "JAPÃO", terra: JP, so: [0, 0] }, { x: .62, y: .56, nome: "TÓQUIO", cor: "#7a4df0", de: P(31, "Tóquio") - .3 }, { x: .69, y: .6, nome: "SAKURA", cor: "#f2b632", de: P(31, "Sakura") - .1 }], [], { titulo: "Sakura · província de Chiba" });
  ap(atsuko, L(32), fimL(32), Cs + 4.6, -1, Math.PI / 2, "acena", "feliz"); cao(kabo, L(32), fimL(33), t => [Cs + 6.4 - io(seg(t, L(32) + .8, L(32) + 3)) * 1.4, -.6, -Math.PI / 2, t > L(32) + .8 && t < L(32) + 3 ? "anda" : "senta"]);
  E.plano(L(32), [Cs + 4, 1.4, 3.4], [Cs + 5.2, .9, -1]); eq(L(32) + .1, fimL(32), "Hora de abrir a porta de novo", "verde");
  data(L(33), fimL(33), "16 DIAS", "NO ABRIGO ATÉ IR PRA CASA NOVA");
  ap(volunt, L(34), fimL(37), Ab + .4, -1.6, .2, "mostra", "feliz"); E.plano(L(34), [Ab + .8, 1.6, 1.6], [Ab + .4, 1.4, -1.6]); eq(L(34) + .1, fimL(34), "O nome veio do abrigo", "azul");
  E.plano(L(35), [Ab + .5, 1.6, .6], [Ab + .4, 1.5, -1.6], { zoom: .1 }); eq(L(35) + .1, fimL(35), "Nomes de comida", "laranja"); 
  E.plano(L(36), [Ab + 1.4, 1.4, .6], [Ab + 1.5, 1.1, -2.3]); eq(L(36) + .1, fimL(36), "O nome de uma fruta", "verde");
  E.plano(L(37), [Ab + 1.7, 1.3, .2], [Ab + 1.5, 1.1, -2.3], { zoom: .08 }); E.rotulo(L(37) + .2, fimL(37), fruta, "Kabosu (fruta)", { dy: .35, cor: "verde" }); eq(P(37, "verdinha"), fimL(37), "Cítrica · verde · redonda", "verde");
  cao(kabo, L(38), fimL(41), fixo(Ab + .7, -2.3, .1, "senta", .1)); E.plano(L(38), [Ab + 1.1, 1.2, .6], [Ab + 1.1, 1, -2.3]); eq(L(38) + .1, fimL(38), "Por quê?", "roxo");
  E.plano(L(39), [Ab + 1.1, 1.15, -.4], [Ab + 1.1, 1.05, -2.3], { zoom: .08 }); E.rotulo(L(39) + .2, fimL(39), fruta, "fruta", { dy: .35, cor: "verde" }); E.rotulo(L(39) + .5, fimL(39), kabo.cab, "cara", { dy: .25, lado: -1, cor: "laranja" }); eq(L(39) + .1, fimL(39), "Cara redondinha", "laranja");
  E.plano(L(40), [Ab + .75, .98, -1.2], [Ab + .7, .93, -2.3], { zoom: .1 }); eq(L(40), fimL(40), "Guarda esse nome: Kabosu", "roxo", { tam: 50 }); M.som(L(40), "tum", .8);
  E.plano(L(41), [Ab + 1.2, 1.3, -.2], [Ab + 1.1, 1, -2.3]); eq(L(41) + .1, fimL(41), "Ele vai voltar no fim", "roxo");
  ap(atsuko, L(42), fimL(43), Cs - .3, -2.3, .2, "segura", "rindo"); cao(kabo, L(42), fimL(43), fixo(Cs - .3, -1.7, Math.PI + .2, "feliz")); cb(L(42), fimL(42), [Cs - .3, 0, -2], ["medio", "close", "lado"]); eq(L(42) + .1, fimL(42), "Kabo-chan", "laranja");
  E.plano(L(43), [Cs + 1.5, 1.4, 2.5], [Cs, .8, -2]); eq(L(43) + .1, fimL(43), "Não era a única moradora", "roxo");
  comGatos(L(44), fimL(46)); noSofa(L(44), fimL(46), "deita", .25); E.plano(L(44), [Cs + .4, 1.3, 1.4], [Cs + .2, .7, -3]); eq(L(44) + .1, fimL(44), "Gatos!", "amarelo"); M.som(L(44), "pop", .6);
  E.plano(L(45), [Cs, 1.6, 2.6], [Cs, .7, -3]); eq(L(45) + .1, fimL(45), "Dividindo o sofá", "verde");
  pc(L(46), sofaK, "frente", .1); eq(L(46) + .1, fimL(46), "Nesse sofá…", "roxo");
  // ================== CAP. 3 — A FOTO DO SOFÁ (47–60) ==================
  E.capitulo(L(47), fimL(47), 3, "A foto do sofá");
  ap(atsuko, L(48), fimL(49), Cs + 3.2, -1.8, Math.PI, "parado", "feliz"); E.plano(L(48), [Cs + 3.25, 1.35, -1.75], [Cs + 3.2, 1.05, -2.8], { zoom: .05 }); eq(L(48) + .1, fimL(48), "2009 · um blog", "azul");
  E.papel(L(49), fimL(49), (c, w, h) => { c.fillStyle = "#f29a1f"; c.fillRect(0, 0, w, 90); E.txt("PASSEANDO COM A KABOSU", w / 2, 46, 44, "#fff"); ["PASSEIO", "DORMINDO", "OS GATOS"].forEach((s, i) => { c.save(); c.translate(40 + i * 300, 130); c.fillStyle = "#c9e4f2"; c.fillRect(0, 0, 270, 260); if (i < 2) cara(c, 135, 140, 60, { lado: i ? 0 : 1 }); else { c.fillStyle = "#a8a39a"; c.beginPath(); c.arc(135, 150, 60, 0, 7); c.fill(); } E.txt(s, 135, 310, 32, "#14161c", 800); c.restore(); }); }, { w: 960, h: 520, cor: "#fff8ee" });
  ap(atsuko, L(50), fimL(51), Cs + 1.9, -1.7, -2.3, "segura", "feliz"); noSofa(L(50), fimL(57), "deita", .25); comGatos(L(50), fimL(51));
  E.plano(L(50), [Cs - .6, 1.7, 2.4], [Cs + .5, 1, -2.6]); eq(L(50) + .1, fimL(50), "2010 · fotos pro blog", "azul");
  pc(L(51), sofaK, "frente"); eq(L(51) + .1, fimL(51), "Deitada · patinhas cruzadas", "laranja");
  cao(kabo, P(52, "olhou") - .1, fimL(57), fixo(sofaK[0], sofaK[2], .25, "lado", sofaK[1] - .05)); pc(L(52), sofaK, "close", .06); eq(P(52, "olhou"), fimL(52), "Olhou de lado", "vermelho"); M.som(P(52, "olhou"), "susto", .4);
  pc(L(53), sofaK, "olho", .08); eq(L(53), fimL(53), "Sobrancelha levantada", "amarelo");
  pc(L(54), sofaK, "close", .1); eq(L(54), fimL(54), "Olhar desconfiado", "roxo");
  pc(L(55), sofaK, "baixo", .06); eq(L(55) + .1, fimL(55), "Julgando você em silêncio", "cinza");
  E.papel(L(56), fimL(56), (c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.save(); c.translate(30, 30); fotoSofa(c, w - 60, h - 130, { lado: 1 }); c.restore(); E.txt("VOCÊ CONHECE ESSA CARA", w / 2, h - 50, 40, "#14161c"); }, { w: 760, h: 600, rot: .03 });
  ap(amiga, L(57), fimL(57), Cs + 1.5, -2.6, -.9, "mostra", "rindo"); E.plano(L(57), [Cs - .2, 1.3, 1.8], [Cs + .2, .9, -3]); eq(L(57) + .1, fimL(57), "Quando alguém mente na sua frente", "laranja");
  ap(atsuko, L(58), fimL(59), Cs + 3.2, -1.8, Math.PI, "parado", "feliz"); E.plano(L(58), [Cs + 3.25, 1.35, -1.75], [Cs + 3.2, 1.05, -2.8], { zoom: .05 }); eq(L(58) + .1, fimL(58), "Publicada no blog", "azul");
  E.plano(L(59), [Cs + 4.5, 1.7, .5], [Cs + 3.2, 1.2, -2]); eq(L(59) + .1, fimL(59), "Ia sair do blog…", "roxo");
  E.plano(L(60), [X.internet, 2.6, 2], [X.internet, 2.2, -8], { zoom: .08 }); eq(L(60) + .1, fimL(60), "E dar a volta no mundo", "verde");
  // ================== CAP. 4 — A PALAVRA ERRADA (61–80) ==================
  const In = X.internet; E.capitulo(L(61), fimL(61), 4, "A palavra errada");
  grupoPovo(L(62), fimL(63), In, 1.5, 5, i => i % 2 ? "segura" : "aponta", "rindo", 1.6, Math.PI);
  cb(L(62), fimL(62), [In, 0, -2], ["aberto", "alto", "lado"], { esc: 1.6 }); eq(L(62) + .1, fimL(62), "Fóruns da internet", "azul");
  E.plano(L(63), [In - 2, 3.1, -2.6], [In - 2, 3.2, -5.5], { zoom: .06 }); eq(P(63, "doge"), fimL(63), "“Doge”", "laranja", { tam: 56 });
  E.tela(L(64), fimL(65), (c, t) => { E.txt("DOG", W * .3, H * .42, 170, "#fff"); E.txt("= CACHORRO", W * .3, H * .6, 52, "#c9ced6", 800); const q = back(seg(t, L(65), L(65) + .3)); if (q > 0) { c.save(); c.translate(W * .7, H * .42); c.scale(q, q); E.txt("DOGE", 0, 0, 170, "#ffd21f"); c.restore(); E.txt("ERRADO DE PROPÓSITO", W * .7, H * .6, 52, "#ffd21f", 800); } });
  E.tela(L(66), fimL(67), (c, t) => { E.txt("2005", W * .3, H * .42, 170, "#fff"); E.txt("NASCE A PALAVRA", W * .3, H * .6, 48, "#c9ced6", 800); const q = back(seg(t, L(67), L(67) + .3)); if (q > 0) { c.save(); c.translate(W * .7, H * .42); c.scale(q, q); E.txt("2005", 0, 0, 170, "#ffd21f"); c.restore(); E.txt("NASCE A KABOSU", W * .7, H * .6, 48, "#ffd21f", 800); } E.txt("segundo os registros da internet", W / 2, H * .85, 40, "#8a8f99", 800); });
  E.plano(L(68), [In + 1, 2, 4], [In, 2, -3]); eq(L(68) + .1, fimL(68), "O toque final", "roxo");
  E.plano(L(69), [In - 1, 2.8, 4.5], [In - .2, 2.7, -1], { zoom: .06 }); eq(L(69) + .1, fimL(69), "Frases em volta da cara", "laranja");
  E.plano(L(70), [In + 2, 2.4, 3.5], [In, 2.8, -1]); eq(P(70, "Comic") - .2, fimL(70), "Fonte Comic Sans", "roxo");
  E.plano(L(71), [In + 2.5, 2.6, -2.2], [In + 2.5, 2.4, -4.8], { zoom: .06 }); eq(L(71) + .1, fimL(71), "Tudo num inglês quebrado", "cinza");
  E.tela(L(72), fimL(73), (c, t) => { const q = back(seg(t, L(72), L(72) + .3)); c.save(); c.translate(W / 2, H * .45); c.rotate(-.06); c.scale(q, q); c.font = "800 200px Montserrat"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 16; c.strokeStyle = "#fff"; c.strokeText("MUITO UAU", 0, 0); c.fillStyle = "#ff2bd6"; c.fillText("MUITO UAU", 0, 0); c.restore(); E.txt("TRADUÇÃO LIVRE", W / 2, H * .72, 46, "#c9ced6", 800); }, { som: "estoura" });
  E.plano(L(74), [In - 4, 1.9, -1], [In - 4, 1.4, -2.5], { zoom: .06 }); eq(L(74) + .1, fimL(74), "Ninguém sabia quem era", "cinza");
  E.plano(L(75), [In + 4.4, 1.6, -.9], [In + 4.5, 1.3, -2.2], { zoom: .06 }); eq(L(75) + .1, fimL(75), "Só “a doge”", "laranja");
  data(L(76), fimL(76), "2013", "O MEME EXPLODIU", "#ff2bd6");
  grupoPovo(L(77), fimL(79), In, 1.5, 8, "comemora", "rindo", 1.3, Math.PI); [77, 78, 79].forEach((i, k) => { E.plano(L(i), [[In - 6, 3, 6], [In + 5, 1.6, 4], [In, 9, 8]][k], [In, 1.5, -2]); eq(L(i), fimL(i), ["Muito famosa", "Muito meme", "Muito uau"][k], ["laranja", "verde", "roxo"][k], { tam: 52 }); });
  ap(atsuko, L(80), fimL(80), X.rua - 6, .2, Math.PI / 2, "parado", "feliz"); atsuko.vai(L(80) + .1, X.rua + 4, .2, 7); cao(kabo, L(80), fimL(80), t => [X.rua - 5 + Math.min(1, (t - L(80) - .1) / 7) * 10, -.1, Math.PI / 2, "anda"]);
  E.plano(L(80), [X.rua - 1, 1.5, 5], [X.rua - 2, .8, 0]); E.plano(L(80) + 3, [X.rua + 5, .9, 2.4], [X.rua + 1, .7, 0]); eq(L(80) + .1, fimL(80), "Enquanto isso, no Japão…", "azul");
  // ================== CAP. 5 — A DONA DESCOBRE (81–95) ==================
  E.capitulo(L(81), fimL(81), 5, "A dona descobre");
  ap(amiga, L(82), fimL(85), Cs + 1.8, -.6, -.3, "segura", "neutro"); amiga.faz(L(83), "susto", "susto"); amiga.faz(L(85), "mostra", "feliz");
  E.plano(L(82), [Cs + 2.2, 1.6, 2.6], [Cs + 1.8, 1.3, -.6]); eq(L(82) + .1, fimL(82), "Uma amiga viu num site de notícias", "azul");
  E.plano(L(83), [Cs + 1.95, 1.6, 1.1], [Cs + 1.8, 1.5, -.6], { zoom: .1 }); eq(L(83) + .1, fimL(84), "Era a Kabosu!", "vermelho");
  E.plano(L(84), [Cs + 2.1, 1.65, .5], [Cs + 1.8, 1.5, -.6], { zoom: .12 });
  ap(atsuko, L(85), fimL(88), Cs + 3.2, -1.8, -.7, "parado", "neutro"); E.plano(L(85), [Cs + 2.6, 1.6, 3], [Cs + 2.5, 1.2, -1.2]); eq(L(85) + .1, fimL(85), "A amiga avisou", "verde");
  atsuko.gira(L(86) - .3, Math.PI); E.plano(L(86), [Cs + 3.25, 1.35, -1.75], [Cs + 3.2, 1.05, -2.8], { zoom: .05 }); eq(L(86) + .1, fimL(86), "Foi ver com os próprios olhos", "roxo");
  E.papel(L(87), fimL(87), (c, w, h, t) => { [0, 1, 2, 3].forEach(i => { const q = back(seg(t, L(87) + i * .4, L(87) + .3 + i * .4)); if (q <= 0) return; c.save(); c.translate(w * (.27 + (i % 2) * .46), h * (.28 + Math.floor(i / 2) * .46)); c.rotate((i - 1.5) * .05); c.scale(q, q); c.fillStyle = "#fff"; c.fillRect(-200, -110, 400, 220); c.save(); c.translate(-190, -100); fotoSofa(c, 380, 200, { fundo: ["#c9e4f2", "#f2d9c9", "#d9f2c9", "#e9d9f2"][i] }); palavras(c, 380, 200, UAU.slice(i % 2, 2 + (i % 2))); c.restore(); c.restore(); }); }, { w: 1000, h: 560, cor: "#2b2f45" });
  atsuko.gira(L(88) - .3, -.2); atsuko.faz(L(88), "susto", "susto"); E.plano(L(88), [Cs + 3.3, 1.65, .2], [Cs + 3.2, 1.5, -1.8], { zoom: .1 }); eq(L(88) + .1, fimL(88), "Ficou assustada", "vermelho");
  E.tela(L(89), fimL(89), (c, t, k) => { c.globalAlpha = k; E.txt("A FOTO DA SUA SALA", W / 2, H * .42, 90, "#fff"); E.txt("PIADA NO PLANETA INTEIRO", W / 2, H * .58, 70, "#ffd21f"); c.globalAlpha = 1; });
  povo.slice(0, 3).forEach((b, i) => ap(b, L(90), fimL(90), X.rua - 2 + i * 1.6, 0, (1 - i) * .3, "cruza", "bravo")); E.plano(L(90), [X.rua, 1.7, 4.4], [X.rua, 1.3, 0]); eq(L(90) + .1, fimL(90), "Muita gente ia ficar brava", "vermelho");
  ap(atsuko, L(91), fimL(93), Cs - .2, -1.4, .2, "pensa", "neutro"); noSofa(L(91), fimL(93), "senta", .3); atsuko.faz(L(92), "comemora", "rindo"); atsuko.faz(L(93), "segura", "feliz");
  E.plano(L(91), [Cs + .2, 1.6, 1.6], [Cs - .2, 1.4, -1.4]); eq(L(91) + .1, fimL(91), "Ela escolheu outro caminho", "roxo");
  E.plano(L(92), [Cs - .1, 1.6, 2.6], [Cs - .2, 1.3, -1.4]); eq(L(92) + .1, fimL(92), "Ela aceitou", "verde"); M.som(L(92), "brilho", .6);
  E.plano(L(93), [Cs + 1.2, 1.2, 1], [Cs - .4, .9, -2.8]); eq(L(93) + .1, fimL(93), "Orgulho da Kabosu", "verde");
  E.plano(L(94), [X.moeda, 1.7, 5], [X.moeda, 1.5, -2]); eq(L(94) + .1, fimL(94), "A parte mais absurda…", "roxo");
  const MUNDO = [{ x: .84, y: .4, nome: "JAPÃO", cor: "#f2b632" }, { x: .16, y: .38, nome: "EUA", cor: "#2f7df6", de: L(95) + .8 }, { x: .86, y: .78, nome: "AUSTRÁLIA", cor: "#22b35e", de: L(95) + 1.4 }];
  E.mapa(L(95), fimL(95), MUNDO, [[0, 1, L(95) + .3, L(95) + 1.6], [0, 2, L(95) + 1, L(95) + 2]], { titulo: "Do outro lado do mundo" });
  // ================== CAP. 6 — A MOEDA DE BRINCADEIRA (96–114) ==================
  const Mo = X.moeda; E.capitulo(L(96), fimL(96), 6, "A moeda de brincadeira");
  E.tela(L(97), fimL(98), (c, t) => { E.txt("2013 · MOEDAS DIGITAIS", W / 2, H * .16, 56, "#f2b632"); const q = io(seg(t, L(97) + .2, fimL(98) - .3)); c.strokeStyle = "#3ddc6f"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); for (let s = 0; s <= q; s += .02) { const x = W * .18 + s * W * .64, y = H * .8 - s * s * H * .5 + Math.sin(s * 20) * 18; s ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); const n = Math.floor(seg(t, L(98), fimL(98)) * 6); for (let i = 0; i < n; i++) E.txt("NOVA!", W * (.25 + (i % 3) * .25), H * (.35 + Math.floor(i / 3) * .2), 44, "#ffd21f"); });
  ap(billy, L(99), fimL(103), Mo - 5, -1.6, Math.PI, "parado", "neutro"); ap(jackson, L(99), fimL(103), Mo + 5, -1.6, Math.PI, "parado", "neutro");
  E.plano(L(99), [Mo, 3.4, 9], [Mo, 1, -2]); eq(L(99) + .1, fimL(99), "Dois personagens", "roxo");
  billy.gira(L(100) - .3, -.3); billy.faz(L(100), "acena", "feliz"); E.plano(L(100), [Mo - 4.6, 1.6, .8], [Mo - 5, 1.5, -1.6]); E.anel(L(100) + .1, fimL(100), billy); eq(L(100) + .1, fimL(100), "Billy Markus · engenheiro na IBM · EUA", "azul");
  jackson.gira(L(101) - .3, .3); jackson.faz(L(101), "acena", "feliz"); E.plano(L(101), [Mo + 4.6, 1.6, .8], [Mo + 5, 1.5, -1.6]); E.anel(L(101) + .1, fimL(101), jackson); eq(L(101) + .1, fimL(101), "Jackson Palmer · Adobe · Sydney", "verde");
  billy.faz(L(102), "pensa", "rindo"); jackson.faz(L(102), "aponta", "rindo"); E.plano(L(102), [Mo, 2, 6], [Mo, 1.2, -1.6]); eq(L(102) + .1, fimL(102), "Uma moeda de piada", "amarelo");
  billy.faz(L(103), "comemora", "rindo"); jackson.faz(L(103), "comemora", "rindo"); E.plano(L(103), [Mo + 1, 1.9, 5.5], [Mo, 1.2, -1.8]); eq(L(103) + .1, fimL(103), "Zoando a febre das criptomoedas", "laranja");
  E.plano(L(104), [Mo, 2.6, 7], [Mo, 1.6, -2]); eq(L(104) + .1, fimL(104), "A cara mais engraçada?", "roxo");
  E.plano(L(105), [Mo + .2, 1.7, 1.2], [Mo, 1.6, -2], { zoom: .1 }); eq(L(105) + .1, fimL(105), "A da Kabosu", "laranja"); M.som(L(105), "moeda", .8);
  data(L(106), fimL(106), "6 DE DEZEMBRO DE 2013", "NASCE O DOGECOIN");
  E.plano(L(107), [Mo + 1.5, 1.8, 1.5], [Mo, 1.6, -2]); E.rotulo(L(107) + .2, fimL(107), moeda, "Dogecoin", { dy: .9, cor: "amarelo" }); eq(L(107) + .1, fimL(107), "Com a cara desconfiada", "laranja");
  E.plano(L(108), [Mo - 2, 1.4, 3], [Mo, 1.6, -2]); eq(L(108) + .1, fimL(108), "Era pra durar uma semana", "cinza");
  E.plano(L(109), [Mo + .1, 1.5, .8], [Mo, 1.6, -2], { zoom: .12 }); eq(L(109) + .1, fimL(109), "Não durou só isso", "vermelho");
  data(L(110), fimL(110), "2 SEMANAS", "MAIS TRANSAÇÕES POR DIA QUE O BITCOIN (SITE OFICIAL)");
  E.plano(L(111), [Mo, 2.4, 6], [Mo, 1.3, -1.5]); eq(L(111) + .1, fimL(111), "Vida própria", "amarelo"); M.som(L(111) + .3, "moeda", .6);
  noSofa(L(112), fimL(112), "senta", .2); pc(L(112), sofaK, "frente"); eq(L(112) + .1, fimL(112), "Nunca ganhou um centavo", "cinza");
  cao(kabo, L(113), fimL(114), fixo(X.casa + 1.6, -2.1, 0, "feliz")); E.plano(L(113), [Cs + 2.1, 1.1, 1.6], [Cs + 1.6, .5, -1.6]); eq(L(113) + .1, fimL(113), "Ração e carinho", "verde");
  ap(atsuko, L(114), fimL(114), Cs + 2.6, -2.3, -.6, "segura", "rindo"); E.plano(L(114), [Cs + 1.5, 1.3, 2.4], [Cs + 2, .8, -1.9]); eq(L(114) + .1, fimL(114), "O melhor salário do mundo", "amarelo");
  // ================== CAP. 7 — A INTERNET DO BEM (115–129) ==================
  E.capitulo(L(115), fimL(115), 7, "A internet do bem");
  grupoPovo(L(116), fimL(117), In, 1.5, 6, i => i % 2 ? "acena" : "comemora", "feliz", 1.5, Math.PI); cb(L(116), fimL(117), [In, 0, 0], ["aberto", "medio", "lado"], { esc: 1.4 }); eq(L(116) + .1, fimL(116), "Uma comunidade diferente", "azul"); eq(L(117) + .1, fimL(117), "Coisas absurdas e boas", "verde");
  const G = X.gelo; E.plano(L(118), [G - 8, 1.5, 2.5], [G - 8, .7, -2]); eq(L(118) + .1, fimL(118), "2014 · bobsled da Jamaica", "verde");
  E.plano(L(119), [G, 5, 9], [G, .5, -2]); eq(L(119) + .1, fimL(119), "País tropical · prova de gelo", "azul");
  E.plano(L(120), [G - 7, 1, .2], [G - 8, .7, -2], { zoom: .08 }); eq(L(120) + .1, fimL(120), "Sem dinheiro pra viagem", "vermelho");
  grande(L(121), fimL(121), "≈ 30 MIL DÓLARES", "EM POUCOS DIAS", "#3ddc6f"); M.som(L(121) + .2, "moeda", .7);
  E.plano(L(122), [G - 4, 1.4, 3.6], [G - 4, .6, -2]); E.plano(L(122) + 1.6, [G + 9, 1, 1.5], [G + 4, .6, -2]); eq(L(122) + .1, fimL(122), "E a Jamaica foi!", "verde"); M.som(L(122) + .2, "vento", .6);
  const Q = X.quenia; grupoPovo(L(123), fimL(123), Q, -.6, 4, i => i % 2 ? "comemora" : "acena", "rindo", 1.4, 0); E.plano(L(123), [Q + 1, 2, 5.4], [Q, 1, -2]); eq(L(123) + .1, fimL(123), "Poços de água limpa · Quênia", "azul");
  E.plano(L(124), [X.corrida - 1, 3, 9], [X.corrida - 2, .5, -.5]); eq(L(124) + .1, P(124, "patrocinar"), "Segundo relatos: ~50 mil dólares", "cinza"); eq(P(124, "patrocinar"), fimL(124), "Patrocínio de um carro de corrida", "laranja");
  E.plano(L(125), [X.corrida + 2.2, 2, 2.2], [X.corrida + .6, .5, -.5]); eq(L(125) + .1, fimL(125), "Com a cara da Kabosu", "laranja");
  E.plano(L(126), [Q - 1.8, 1.3, 1], [Q, 1, -2.5]); eq(L(126) + .1, fimL(126), "Pensa nisso", "roxo");
  grupoPovo(L(127), fimL(127), Q, -.4, 3, "comemora", "rindo", 1.5, -.2); E.plano(L(127), [Q - .5, 1.5, 3.6], [Q, 1, -1.5]); eq(L(127) + .1, fimL(127), "Água pra quem não tinha", "verde");
  E.plano(L(128), [In, 6, 10], [In, 1, -3]); eq(L(128) + .1, fimL(128), "Ainda era pequeno", "cinza");
  E.plano(L(129), [X.bolsa - 4, 2.2, 3.5], [X.bolsa - 4, 1.9, -3]); eq(L(129) + .1, fimL(129), "Um dos homens mais ricos do mundo", "roxo");
  // ================== CAP. 8 — O HOMEM MAIS RICO (130–145) ==================
  const B = X.bolsa; E.capitulo(L(130), fimL(130), 8, "O homem mais rico");
  E.plano(L(131), [B - 4, 2, 2.2], [B - 4, 1.9, -3], { zoom: .05 }); eq(L(131) + .1, P(131, "palavra"), "Dezembro de 2020 · Elon Musk", "azul"); eq(P(131, "palavra"), fimL(131), "“Uma palavra: doge”", "laranja");
  E.plano(L(132), [B + 1.5, 1.6, 3], [B + 1.5, 1, -3]); eq(L(132) + .1, fimL(132), "Subiu na hora", "verde"); M.som(L(132), "brilho", .5);
  E.plano(L(133), [B - 3.8, 2.1, 1.8], [B - 4, 2, -3], { zoom: .05 }); eq(L(133) + .1, fimL(133), "“A cripto do povo”", "laranja");
  E.plano(L(134), [B - 1, 2.5, 5], [B + 1.5, 1.2, -3]); eq(L(134) + .1, fimL(134), "A cada post, disparava", "verde");
  grupoPovo(L(135), fimL(135), B + 1.5, 1, 5, "comemora", "rindo", 1.3, 0); E.plano(L(135), [B + 1.5, 1.8, 6.5], [B + 1.5, 1.2, 0]); eq(L(135) + .1, fimL(135), "Comprou de brincadeira… ficou rico", "amarelo");
  data(L(136), fimL(136), "MAIO DE 2021", "O AUGE DO DOGECOIN");
  grande(L(137), fimL(137), "+ DE 80 BILHÕES", "DE DÓLARES · TODAS AS MOEDAS JUNTAS", "#ffd21f"); M.som(L(137), "moeda", .8);
  E.plano(L(138), [B + 1.5, 3.4, 4.5], [B + 1.5, 1.3, -3]); eq(L(138) + .1, fimL(138), "Mais que muitas empresas de verdade", "amarelo");
  ap(apres, L(139), fimL(142), B + 6, -2.6, 0, "acena", "rindo"); grupoPovo(L(139), fimL(142), B + 6, 1.4, 6, "comemora", "rindo", 1, Math.PI); apres.faz(L(141), "ombros", "susto");
  E.plano(L(139), [B + 6, 2.4, 6], [B + 6, 1.4, -2.6]); eq(L(139) + .1, fimL(139), "Programa de humor · TV americana", "azul");
  E.plano(L(140), [B + 6.3, 1.6, -.6], [B + 6, 1.5, -2.6], { zoom: .1 }); eq(L(140) + .1, fimL(140), "Resultado?", "roxo");
  E.tela(L(141), fimL(141), (c, t) => { E.txt("DURANTE O PROGRAMA", W / 2, H * .16, 56, "#f2b632"); const q = io(seg(t, L(141) + .2, fimL(141) - .2)); c.strokeStyle = "#ee3148"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); for (let s = 0; s <= q; s += .02) { const x = W * .2 + s * W * .6, y = H * .3 + s * H * .4 + Math.sin(s * 18) * 18; s ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); if (q > .8) E.txt("≈ -30%", W * .78, H * .82, 110, "#ee3148"); }, { som: "erro" });
  E.plano(L(142), [B + 5, 1.5, 2.5], [B + 6, 1.3, -2.6]); eq(L(142) + .1, fimL(142), "Caiu num programa de piada", "amarelo");
  E.plano(L(143), [Cs, 1.6, 3.2], [Cs, .7, -3]); noSofa(L(143), fimL(144), "dorme", .25); eq(L(143) + .1, fimL(143), "E a Kabosu?", "roxo");
  pc(L(144), sofaK, "frente", .06); eq(L(144) + .1, fimL(144), "Sem ideia do que é bitcoin", "cinza");
  ap(atsuko, L(145), fimL(145), Cs + 2, -1, -.4, "segura", "susto"); E.plano(L(145), [Cs + 2.3, 1.6, 1.4], [Cs + 2, 1.4, -1]); eq(L(145) + .1, fimL(145), "Uma proposta inesperada", "laranja");
  // ================== CAP. 9 — A FOTO DE QUATRO MILHÕES (146–163) ==================
  const Le = X.leilao; E.capitulo(L(146), fimL(146), 9, "A foto de quatro milhões");
  E.plano(L(147), [Le, 2.4, 5.5], [Le, 1.2, -3]); eq(L(147) + .1, fimL(147), "2021 · a moda dos NFTs", "roxo");
  E.papel(L(148), fimL(148), (c, w, h) => { c.strokeStyle = "#c9a84a"; c.lineWidth = 12; c.strokeRect(24, 24, w - 48, h - 48); E.txt("CERTIFICADO DIGITAL", w / 2, 110, 56, "#14161c"); E.txt("ESTA É A IMAGEM ORIGINAL", w / 2, 210, 38, "#5a5f69", 800); E.txt("E ESTE É O DONO", w / 2, 270, 38, "#5a5f69", 800); E.emoji("🔐", w / 2, 380, 90); }, { w: 900, h: 480 });
  E.plano(L(149), [Le + 2, 1.7, 1], [Le + 2, 1.6, -3.4], { zoom: .08 }); eq(L(149) + .1, fimL(149), "E a foto original?", "roxo");
  ap(atsuko, L(150), fimL(150), Le + .2, -2.4, .3, "comemora", "rindo"); E.plano(L(150), [Le + .5, 1.6, 1.6], [Le + .2, 1.4, -2.4]); eq(L(150) + .1, fimL(150), "Ela topou", "verde");
  ap(leiloeiro, L(151), fimL(157), Le - 3.2, -2.3, .3, "aponta", "feliz"); grupoPovo(L(151), fimL(157), Le, .6, 6, i => i === 2 ? "comemora" : "parado", "feliz", 1.1, Math.PI + .2);
  povo[1].faz(L(152), "comemora", "rindo"); povo[4].faz(L(152), "comemora", "rindo");
  cb(L(151), fimL(151), [Le - 1, 0, -1], ["aberto", "costas", "alto"], { esc: 1.3 }); eq(L(151) + .1, fimL(151), "Junho de 2021 · leilão", "azul");
  E.plano(L(152), [Le - 1, 1.8, -3.4], [Le - 1, 1.3, 1]); eq(L(152) + .1, fimL(152), "Lance vencedor: PleasrDAO", "laranja"); M.som(L(152) + .5, "selo", .6);
  E.plano(L(153), [Le - 1, 2.1, -2.2], [Le - 1, 2.1, -5.3], { zoom: .05 }); eq(L(153) + .1, fimL(153), "1.696 Ethereum", "amarelo", { y: H * .9 });
  grande(L(154), fimL(154), "≈ 4 MILHÕES", "DE DÓLARES", "#ffd21f"); M.som(L(154), "moeda", .8);
  grande(L(155), fimL(155), "+ DE 20 MILHÕES", "DE REAIS (NA COTAÇÃO DA ÉPOCA)", "#3ddc6f");
  E.plano(L(156), [Le + 2, 1.62, -1.6], [Le + 2, 1.6, -3.4], { zoom: .08 }); eq(L(156) + .1, fimL(156), "Uma cachorra olhando de lado", "laranja");
  E.plano(L(157), [Le + 4, 2.4, 3], [Le + 1, 1.3, -2.5]); eq(L(157) + .1, fimL(157), "O meme mais caro em NFT", "amarelo");
  lista(L(158), fimL(159), "LEMBRA DA PERGUNTA?", [["3. O QUE A DONA FEZ COM O DINHEIRO?", L(158) + .5, "#ffd21f"]], { y0: .5 });
  ap(atsuko, L(160), fimL(160), Ab + 1, -1, .2, "mostra", "feliz"); cao(kabo, L(160), fimL(160), fixo(Ab - .2, -1.2, .4, "feliz")); E.plano(L(160), [Ab + .6, 1.5, 3], [Ab + .5, 1, -1]); eq(L(160) + .1, fimL(160), "Uma parte para a caridade", "verde");
  lista(L(161), fimL(161), "PARTE DO DINHEIRO FOI PARA", [["CRUZ VERMELHA DO JAPÃO", L(161) + .3, "#ee3148"], ["PROGRAMA MUNDIAL DE ALIMENTOS", P(161, "Programa") - .1, "#3ddc6f"]], { y0: .42, dy: .2 });
  grupoPovo(L(162), fimL(162), Q, -.4, 4, "comemora", "rindo", 1.4, 0); E.plano(L(162), [Q + .5, 1.6, 4.4], [Q, 1, -1.5]); eq(L(162) + .1, fimL(162), "Ajudar quem precisa", "verde");
  E.plano(L(163), [X.rede, 3, 10], [X.rede, 4, -5]); eq(L(163) + .1, fimL(163), "Um lugar ainda mais improvável", "roxo");
  // ================== CAP. 10 — O PASSARINHO AZUL (164–174) ==================
  const R = X.rede; E.capitulo(L(164), fimL(164), 10, "O passarinho azul");
  grupoPovo(L(165), fimL(170), R, 1.5, 6, "parado", "neutro", 1.5, Math.PI); povo.slice(0, 6).forEach(b => b.faz(L(167), "susto", "susto")); povo.slice(0, 6).forEach(b => b.faz(L(170), "comemora", "rindo"));
  E.plano(L(165), [R - 3, 2.2, 7.5], [R, 3, -5]); eq(L(165) + .1, fimL(165), "Abril de 2023", "azul");
  E.plano(L(166), [R + 1, 5.8, 2], [R, 6.4, -5.5], { zoom: .05 }); eq(L(166) + .1, fimL(166), "O passarinho azul… sumiu", "azul"); M.som(P(166, "sumido"), "estoura", .6);
  E.plano(L(167), [R + .6, 6.2, 1.5], [R, 6.4, -5.5], { zoom: .08 }); eq(L(167) + .1, fimL(167), "A cara da Kabosu", "laranja"); M.som(L(167), "tcharam", .6);
  E.plano(L(168), [R - 4, 3, 5], [R, 5, -5.5]); eq(L(168) + .1, fimL(168), "O dono da rede trocou o símbolo", "roxo");
  E.plano(L(169), [R + 3, 1.5, 4], [R, 5.5, -5.5]); eq(L(169) + .1, fimL(169), "Por alguns dias", "cinza");
  E.tela(L(170), fimL(170), (c, t) => { E.txt("A MOEDA", W / 2, H * .3, 70, "#f2b632"); const q = back(seg(t, L(170) + .3, L(170) + .6)); c.save(); c.translate(W / 2, H * .55); c.scale(q, q); E.txt("+ DE 20%", 0, 0, 180, "#3ddc6f"); c.restore(); });
  E.plano(L(171), [R, 1.2, 9], [R, 5, -5]); eq(L(171) + .1, fimL(171), "Pensa no tamanho disso", "roxo");
  E.plano(L(172), [R + 2, 7.5, 3], [R, 6.3, -5.5]); eq(L(172) + .1, fimL(172), "Milhões de pessoas · uma cachorra de Sakura", "laranja");
  noSofa(L(173), fimL(173), "lado"); pc(L(173), sofaK, "frente", .08); eq(L(173) + .1, fimL(173), "Uma foto num sofá", "azul");
  ap(atsuko, L(174), fimL(174), Cs + 3, -1.6, -.3, "triste", "triste"); E.plano(L(174), [Cs + 3.2, 1.6, .8], [Cs + 3, 1.4, -1.6]); eq(L(174) + .1, fimL(174), "Um momento difícil", "cinza");
  // ================== CAP. 11 — A NOTÍCIA DIFÍCIL (175–188) ==================
  const V = X.vet; E.capitulo(L(175), fimL(175), 11, "A notícia difícil");
  cao(kabo, L(176), fimL(180), fixo(V, -3, .3, "deita", .95)); ap(atsuko, L(176), fimL(180), V - 1.6, -2.4, .5, "triste", "triste"); ap(vet, L(177), fimL(180), V + 1.5, -2.4, -.5, "mostra", "neutro");
  E.plano(L(176), [V - .2, 1.6, 1.2], [V, 1.1, -3]); eq(L(176) + .1, fimL(176), "17 anos", "azul");
  E.plano(L(177), [V + 2.5, 2, 3.5], [V, 1.1, -3]); eq(L(177) + .1, fimL(177), "Pra um cachorro, é muito", "cinza");
  E.plano(L(178), [V - 1.3, 1.6, -.6], [V - 1.6, 1.5, -2.4]); eq(L(178) + .1, fimL(178), "28 de dezembro de 2022", "azul");
  E.plano(L(179), [V + .5, 1.7, -.2], [V, 1.15, -3], { zoom: .06 }); eq(L(179) + .1, fimL(179), "Leucemia", "vermelho");
  E.plano(L(180), [V + 1.6, 1.6, -.6], [V + 1.5, 1.5, -2.4]); eq(L(180) + .1, fimL(180), "E um problema no fígado", "vermelho");
  grupoPovo(L(181), fimL(181), In, 1.5, 6, "triste", "triste", 1.5, Math.PI); E.plano(L(181), [In, 2.2, 6], [In, 1.4, 0]); eq(L(181) + .1, fimL(181), "A internet ficou preocupada", "cinza");
  E.tela(L(182), fimL(182), (c, t, k) => { c.globalAlpha = k; E.txt("E AÍ…", W / 2, H * .5, 140, "#fff"); c.globalAlpha = 1; });
  cao(kabo, L(183), fimL(184), fixo(V, -3, .2, "feliz", .95)); ap(atsuko, L(183), fimL(184), V - 1.6, -2.4, .5, "comemora", "rindo"); ap(vet, L(183), fimL(184), V + 1.5, -2.4, -.5, "comemora", "feliz");
  E.plano(L(183), [V, 1.6, 1.8], [V, 1.2, -3]); eq(L(183) + .1, fimL(183), "Ela melhorou!", "verde"); M.som(L(183), "vitoria", .5);
  E.plano(L(184), [V + 2.4, 1.4, 1], [V, 1.1, -3]); eq(L(184) + .1, fimL(184), "Recuperação surpreendente", "verde");
  ap(atsuko, L(185), fimL(185), X.rua - 4, .2, Math.PI / 2, "parado", "feliz"); atsuko.vai(L(185) + .1, X.rua + 3, .2, 6); cao(kabo, L(185), fimL(185), t => [X.rua - 3 + Math.min(1, (t - L(185) - .1) / 6) * 7, -.1, Math.PI / 2, "anda"]);
  E.plano(L(185), [X.rua + 2, 1, 3.4], [X.rua - 1, .7, 0]); eq(L(185) + .1, fimL(185), "Voltou a passear", "verde");
  noSofa(L(186), fimL(187), "lado"); pc(L(186), sofaK, "close", .1); eq(L(186) + .1, fimL(186), "E a cara desconfiada", "laranja");
  pc(L(187), sofaK, "lado"); eq(L(187) + .1, fimL(187), "Ela não aceitava as regras", "roxo");
  E.plano(L(188), [X.sakura, 2, 7], [X.sakura, 1, -2.5]); eq(L(188) + .1, fimL(188), "Os fãs decidiram…", "amarelo");
  // ================== CAP. 12 — A ESTÁTUA (189–206) ==================
  const S = X.sakura; E.capitulo(L(189), fimL(189), 12, "A estátua");
  data(L(190), fimL(190), "2 DE NOVEMBRO DE 2022", "ANIVERSÁRIO DE 17 ANOS · COMEÇA A VAQUINHA");
  E.plano(L(191), [S + 1, 2.2, 6], [S + 3, 2.6, -8]); eq(L(191) + .1, fimL(191), "Uma estátua de bronze na cidade dela", "amarelo");
  E.tela(L(192), fimL(192), (c, t) => { E.txt("META BATIDA EM", W / 2, H * .25, 60, "#f2b632"); E.dial(W / 2, H * .55, 230, io(seg(t, L(192) + .2, fimL(192) - .4)), { cor: "#3ddc6f" }); E.txt("12 H", W / 2, H * .56, 120, "#fff"); E.txt("segundo um site de lugares curiosos", W / 2, H * .9, 38, "#8a8f99", 800); });
  grande(L(193), fimL(193), "≈ 100 MIL", "DÓLARES DOS FÃS", "#3ddc6f");
  E.plano(L(194), [S + 2, 2, 4.5], [S, .8, -2.5]); eq(L(194) + .1, fimL(194), "2 de novembro de 2023 · inaugurada", "azul"); M.som(L(194), "tcharam", .6); M.confete(L(194) + .2, S, 2.5, -2, 60);
  E.plano(L(195), [S - 5, 3, 9], [S + 2, 2.5, -5]); eq(L(195) + .1, fimL(195), "Sakura · ao lado de um moinho holandês", "laranja");
  const SK = [S - .45, .78, -2.45]; cao(bronzeK, L(194) + .1, M.dur + 9, fixo(SK[0], SK[2], .25, "lado", SK[1])); cao(bronzeK, L(6) - .05, fimL(6), fixo(SK[0], SK[2], .25, "lado", SK[1]));
  E.plano(L(196), [S + .6, 1.7, 1.8], [S, .9, -2.5]); eq(L(196) + .1, fimL(196), "Do jeito que tinha que ser", "roxo");
  pc(L(197), SK, "frente", .06); eq(L(197) + .1, fimL(197), "Deitada num sofá", "laranja");
  pc(L(198), SK, "close", .08); eq(L(198) + .1, fimL(198), "Igualzinho à foto", "amarelo");
  E.plano(L(199), [S + 1, 1.5, 1.4], [S + .6, .7, -2.4]); eq(L(199) + .1, fimL(199), "Gatos de bronze", "laranja");
  E.plano(L(200), [S + .5, 1.6, 1.8], [S + .5, .7, -2.4]); eq(L(200) + .1, fimL(200), "Os nomes?", "roxo");
  E.plano(L(201), [S + .4, 1.7, 2.4], [S + .4, .7, -2.4]); ["Tsutsuji", "Ginnan", "Onigiri"].forEach((n, i) => E.rotulo(P(201, n) - .2, fimL(201), bronzeGatos[i], n, { dy: .3, lado: i === 0 ? -1 : 1, cor: ["azul", "verde", "laranja"][i] }));
  E.plano(L(202), [S + 1.4, 1.2, 1], [S + .8, .7, -2.4]); eq(L(202) + .1, fimL(202), "Famosos de carona", "amarelo");
  ap(atsuko, L(203), fimL(206), S - 2.4, -.8, .5, "mostra", "feliz"); cao(kabo, L(203), fimL(206), fixo(S - 1.5, -.6, .3, "senta"));
  E.plano(L(203), [S - 1.4, 1.6, 3.6], [S - 1.4, .9, -1.4]); eq(L(203) + .1, fimL(203), "Ela estava viva pra isso", "verde");
  E.plano(L(204), [S - 1, .8, 1.4], [S - 1.2, .6, -1.6]); eq(L(204) + .1, fimL(204), "Visitou a própria estátua", "verde");
  E.plano(L(205), [S + 3, 1.6, 4], [S - .5, .8, -2]); eq(L(205) + .1, fimL(205), "Uma estátua em vida?", "roxo");
  E.plano(L(206), [S - 1.4, .9, .9], [S - 1.5, .7, -.6], { zoom: .1 }); eq(L(206) + .1, fimL(206), "Ela ganhou", "verde");
  // ================== CAP. 13 — A DESPEDIDA (207–221) ==================
  E.capitulo(L(207), fimL(207), 13, "A despedida");
  tom(L(208), fimL(215), "rgba(255,170,90,.12)"); ap(atsuko, L(208), fimL(208), Cs + 3, -1.6, Math.PI, "parado", "triste"); E.plano(L(208), [Cs + 1, 1.6, 2.4], [Cs + 2, 1, -2.4]); eq(L(208) + .1, fimL(208), "24 de maio de 2024", "cinza");
  E.tela(L(209), fimL(209), (c, t, k) => { c.globalAlpha = k; E.txt("A KABOSU PARTIU", W / 2, H * .44, 110, "#fff"); E.txt("AOS 18 ANOS", W / 2, H * .6, 70, "#f2b632"); c.globalAlpha = 1; }, { som: null });
  cao(kabo, L(210), fimL(211), fixo(Cs - 3.4, -2.4, .4, "dorme", .1)); ap(atsuko, L(210), fimL(211), Cs - 2.7, -1.6, -.9, "segura", "triste");
  E.plano(L(210), [Cs - 4.7, 1.1, .3], [Cs - 3.3, .4, -2.4]); eq(L(210) + .1, fimL(210), "Num sono profundo", "cinza");
  E.plano(L(211), [Cs - 3.6, 2.4, 1.2], [Cs - 3.2, .4, -2.4]);
  citacao(L(212), fimL(212), "ELA PARTIU EM PAZ,", "ENQUANTO EU FAZIA CARINHO NELA", "— Atsuko Sato");
  E.plano(L(213), [Cn, 2, 4], [Cn, 1, -3.5]); eq(L(213) + .1, fimL(213), "Começou num canil que fechou", "cinza");
  E.plano(L(214), [Ce, 2, 4], [Ce, 1, -3.5]); eq(L(214) + .1, fimL(214), "Quase acabou ali", "cinza");
  ap(atsuko, L(215), fimL(215), Cs - .2, -2.6, .2, "segura", "feliz"); cao(kabo, L(215), fimL(215), fixo(Cs + .6, -2.1, -.2, "feliz")); E.plano(L(215), [Cs + .2, 1.5, 1.8], [Cs - .2, 1.3, -2.6]); eq(L(215) + .1, fimL(215), "No colo de quem escolheu ela", "verde");
  grupoPovo(L(216), fimL(217), S, .9, 8, "triste", "triste", 1.2, Math.PI); E.plano(L(216), [S - 2, 2, 5.5], [S, .8, -2]); eq(L(216) + .1, fimL(216), "Flores e fãs na despedida", "cinza");
  E.plano(L(217), [S + 4, 3, 7], [S, 1.5, -3]); eq(L(217) + .1, fimL(217), "Sakura não esqueceu", "laranja");
  E.plano(L(218), [S - 4, 2.2, 3.2], [S - 4, 0, 1.5]); eq(L(218) + .1, fimL(218), "Uma tampa de bueiro", "azul"); M.som(L(218), "tum", .6);
  E.plano(L(219), [S - 4, 1.3, 2.3], [S - 4, 0, 1.5], { zoom: .08 }); eq(L(219) + .1, fimL(219), "Sim, de bueiro", "amarelo");
  E.papel(L(220), fimL(220), (c, w, h) => { E.txt("TAMPAS DE BUEIRO NO JAPÃO", w / 2, 60, 38, "#14161c"); [["#2f7df6", "🌸"], ["#22b35e", "🏯"], ["#f2b632", "🐟"]].forEach(([cor, e], i) => { c.fillStyle = "#6b7280"; c.beginPath(); c.arc(170 + i * 280, 250, 115, 0, 7); c.fill(); c.fillStyle = cor; c.beginPath(); c.arc(170 + i * 280, 250, 92, 0, 7); c.fill(); E.emoji(e, 170 + i * 280, 252, 90); }); E.txt("CADA CIDADE COM O SEU SÍMBOLO", w / 2, 430, 34, "#5a5f69", 800); }, { w: 900, h: 480 });
  E.plano(L(221), [S - 3.6, 3.4, 4], [S - 4, 0, 1.5]); eq(L(221) + .1, fimL(221), "Símbolo do chão da cidade", "laranja");
  // ================== CAP. 14 — O QUE FICA (222–241) ==================
  E.capitulo(L(222), fimL(222), 14, "O que fica");
  lista(L(223), fimL(224), "LEMBRA DAS PERGUNTAS?", [["1. COMO VIROU O ROSTO DA INTERNET?", L(224) + .1, "#ffd21f"]], { y0: .5 });
  E.plano(L(225), [Ab + 2, 1.35, -1.4], [Ab + 2, 1.34, -2.7], { zoom: .05 }); eq(L(225) + .1, fimL(225), "Não teve plano", "cinza", { y: H * .9 });
  ap(atsuko, L(226), fimL(226), Cs + 3.2, -1.8, -.2, "mostra", "feliz"); E.plano(L(226), [Cs + 3.4, 1.6, .6], [Cs + 3.2, 1.4, -1.8]); eq(L(226) + .1, fimL(226), "Teve uma professora", "verde");
  E.plano(L(227), [In - 2, 3.1, -2.6], [In - 2, 3.2, -5.5], { zoom: .06 }); eq(L(227) + .1, fimL(227), "2. Por que escrito errado?", "roxo");
  E.plano(L(228), [In + 2, 2.4, 3.5], [In, 2.8, -1]); eq(L(228) + .1, fimL(228), "A internet gosta de brincar", "laranja");
  E.plano(L(229), [Le + 2, 1.7, 1], [Le + 2, 1.6, -3.4], { zoom: .06 }); eq(L(229) + .1, fimL(229), "3. E os 4 milhões?", "roxo");
  grupoPovo(L(230), fimL(230), Q, -.4, 4, "comemora", "rindo", 1.4, 0); E.plano(L(230), [Q + .5, 1.6, 4.4], [Q, 1, -1.5]); eq(L(230) + .1, fimL(230), "Viraram ajuda", "verde");
  M.pop(fruta, L(231)); M.some(fruta, fimL(233)); cao(kabo, L(231), fimL(233), fixo(Ab + .7, -2.3, .1, "feliz", .1));
  E.plano(L(231), [Ab + 1.1, 1.2, .6], [Ab + 1.1, 1, -2.3]); eq(L(231) + .1, fimL(231), "Lembra do nome?", "roxo");
  E.plano(L(232), [Ab + 1.1, 1.15, -.4], [Ab + 1.1, 1.05, -2.3], { zoom: .08 }); eq(L(232) + .1, fimL(232), "Kabosu, a fruta redonda", "verde", { tam: 50 }); E.rotulo(L(232) + .3, fimL(232), fruta, "fruta", { dy: .35, cor: "verde" });
  ap(volunt, L(233), fimL(233), Ab + 2.2, -1.6, -.4, "mostra", "feliz"); E.plano(L(233), [Ab + 1.6, 1.4, 1.6], [Ab + 1.4, 1, -2]); eq(L(233) + .1, fimL(233), "Só por causa da carinha", "laranja");
  { const t0 = L(234), d = (fimL(234) - t0) / 5; E.plano(t0, [Mo + .2, 1.7, 1.2], [Mo, 1.6, -2], { zoom: .08 }); eq(t0 + .1, t0 + d, "Moeda", "amarelo"); E.plano(t0 + d, [X.corrida + 2.2, 2, 2.2], [X.corrida + .6, .5, -.5]); eq(t0 + d, t0 + 2 * d, "Carro de corrida", "laranja");
    
    E.plano(t0 + 2 * d, [R + .6, 6.2, 1.5], [R, 6.4, -5.5]); passo(t => { if (t >= t0 + 2 * d && t < t0 + 3 * d) { cabecao.visible = true; cabecao.scale.setScalar(1); passaro.scale.setScalar(.001); } }); eq(t0 + 2 * d, t0 + 3 * d, "Rede social", "azul");
    E.plano(t0 + 3 * d, [S + .6, 1.7, 1.8], [S, .9, -2.5]); eq(t0 + 3 * d, fimL(234), "Estátua de bronze", "amarelo"); }
  noSofa(L(235), fimL(236), "deita"); pc(L(235), sofaK, "aberto"); eq(L(235) + .1, fimL(235), "Tem gente que tenta a vida toda…", "cinza");
  cao(kabo, P(236, "olhou") - .1, fimL(236), fixo(sofaK[0], sofaK[2], .25, "lado", sofaK[1] - .05)); pc(L(236), sofaK, "close", .1); eq(P(236, "olhou"), fimL(236), "Ela só olhou de lado", "laranja", { tam: 50 });
  E.plano(L(237), [Cs + 2, 1.8, 3], [Cs, .8, -2.5]); eq(L(237) + .1, fimL(237), "Talvez a lição seja essa", "roxo");
  ap(atsuko, L(238), fimL(240), Cs + 4.6, -1, Math.PI / 2, "acena", "feliz"); cao(kabo, L(238), fimL(240), t => [Cs + 6.4 - io(seg(t, L(239), L(239) + 2.4)) * 1.4, -.6, -Math.PI / 2, t > L(239) && t < L(239) + 2.4 ? "anda" : "senta"]);
  E.plano(L(238), [Cs + 4, 1.4, 3.4], [Cs + 5.2, .9, -1]); eq(L(238) + .1, fimL(238), "Começa com um gesto pequeno", "verde");
  E.plano(L(239), [Cs + 3.2, 1.2, 1.6], [Cs + 5.4, 1, -1]); eq(L(239) + .1, fimL(239), "Uma porta que se abre", "amarelo");
  atsuko.faz(L(240), "segura", "rindo"); E.plano(L(240), [Cs + 4.4, 1.1, 1.2], [Cs + 4.8, .8, -.8], { zoom: .1 }); eq(L(240) + .1, fimL(240), "Um carinho", "verde");
  ap(atsuko, L(241), M.dur, S - 2.4, -.6, .4, "acena", "feliz"); cao(kabo, L(241), M.dur, fixo(S - 1.5, -.4, .2, "feliz"));
  E.plano(L(241), [S - 1, 1.6, 4.4], [S - 1, .9, -1.6]); eq(L(241) + .2, M.dur, "Deixa o like e se inscreve", "vermelho"); eq(P(241, "comentários:"), M.dur, "Você sabia que ela era de verdade?", "azul", { y: H * .88 });
  // ================== CAPA (depois do fim, só para capa-longo.mjs: segundo = duração + 1) ==================
  const TC = M.dur + .5; cao(kabo, TC, TC + 9, fixo(sofaK[0], sofaK[2], .25, "lado", sofaK[1] - .05)); comGatos(TC, TC + 9);
  E.plano(TC, [Cs - 1.1, 1.3, -.4], [Cs - 1.05, .95, -3.45], { zoom: 0 });
}
