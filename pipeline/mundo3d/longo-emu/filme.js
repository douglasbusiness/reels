// Canal Emily Castro — VÍDEO LONGO horizontal: "A Guerra do Emu" (Austrália, 1932) — categoria 3: história do passado.
// Estilo "Longo" (ver GUIA-LONGOS.md). Fontes: Wikipedia (Emu War e Emu), National Geographic, History Hit, Australian Geographic, Merriam-Webster (etimologia).
// Sem violência: nenhuma ave ferida em cena; os números aparecem só em telas de texto.
import { longo } from "/longo.js";
export const cenario = "parque"; export const marca = "Emily Castro"; export const suave = true; export const formato = "horizontal";
export function montar(M) {
  const { L, F, P, U, THREE, add, caixa, cil, bola, cone, grupo, mat, passo, placa } = M, { seg, eo, io, back, lerp, rnd, clamp } = U, W = 1920, H = 1080; const E = longo(M);
  const fimL = i => i + 1 < M.tempos.linhas.length ? L(i + 1) : M.dur;
  // ===== mundo largo: chão seco do Cinturão do Trigo, sem a cerca do parque, morros ao longo de tudo, sol que acompanha a câmera =====
  M.scene.children.filter(o => Math.abs(o.position.z + 6.92) < .06 || Math.abs(o.position.z + 6.95) < .06).forEach(o => o.visible = false);
  const chao = M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 120); chao.scale.x = 2.8; chao.material.color.set("#b8b062");
  M.scene.children.find(o => o.geometry?.parameters?.width === 160 && o.geometry.parameters.height === 2.6).visible = false;
  const sol = M.scene.children.find(o => o.isDirectionalLight); passo(() => { sol.position.x = M.cam.position.x - 7; sol.position.z = M.cam.position.z + 4; sol.target.position.set(M.cam.position.x + 2, 0, M.cam.position.z - 9); });
  for (let i = 0; i < 44; i++) { const m = add(new THREE.SphereGeometry(7 + rnd(i) * 4, 14, 8), ["#a8a35a", "#9c9450", "#b3a866"][i % 3], -215 + i * 10.5, -3.5, -26 - (i % 2) * 6); m.scale.y = .7; m.castShadow = false; }
  for (let i = 0; i < 28; i++) { const g = grupo(-205 + i * 15, 9 + rnd(i) * 3, -32); [[0, 0, 1.3], [1.3, -.2, 1], [-1.3, -.25, .9]].forEach(([x, y, r]) => { const m = add(bola(r, 1), new THREE.MeshLambertMaterial({ color: "#fff", emissive: "#8fa8bb", flatShading: true }), x, y, 0, g); m.castShadow = false; }); }

  // ===== peças =====
  const placaTexto = (txt, w, h, fundo = "#14213d", cor = "#fff") => placa(w, h, (c, a, b) => { c.fillStyle = fundo; M.rr(c, 0, 0, a, b, 30); c.fill(); c.fillStyle = cor; c.textAlign = "center"; c.textBaseline = "middle"; let f = b * .55; c.font = `900 ${f}px Montserrat`; while (c.measureText(txt).width > a * .9) { f--; c.font = `900 ${f}px Montserrat`; } c.fillText(txt, a / 2, b / 2 + 4); });
  const eucalipto = (x, z, s = 1, i = 0) => { const g = grupo(x, 0, z); g.scale.setScalar(s); g.rotation.y = i; add(cil(.12, .2, 2.4, 7), "#d9d2c3", 0, 1.2, 0, g); const r = add(cil(.06, .08, 1, 5), "#d9d2c3", .3, 2.2, 0, g); r.rotation.z = -.5; [[0, 3, 0, .9], [.7, 2.7, .2, .7], [-.6, 2.8, -.1, .75], [.2, 3.5, -.2, .6]].forEach(([a, b, d, rr]) => add(bola(rr, 1), "#6f8f4f", a, b, d, g)); return g; };
  const moita = (x, z, s = 1, cor = "#7a9050") => { const g = grupo(x, 0, z); g.scale.setScalar(s); [[0, .4, 0, .55], [.45, .3, .1, .42], [-.42, .32, -.05, .4]].forEach(([a, b, d, r]) => add(bola(r, 1), cor, a, b, d, g)); return g; };
  const trigo = (x, z, w, d, cor = "#e3c25a") => { const g = grupo(x, 0, z); const base = add(new THREE.PlaneGeometry(w, d), "#c9a84a", 0, .012, 0, g); base.rotation.x = -Math.PI / 2; base.castShadow = false; const n = Math.max(2, Math.round(d / .55)); for (let k = 0; k < n; k++) { const m = add(caixa(w * .96, .42, .26, .06), cor, 0, .21, -d / 2 + (k + .5) * d / n, g); m.castShadow = false; } return g; };
  const cerca = (x0, x1, z, alt = 1, falhas = []) => { const g = grupo(0, 0, 0); const segs = []; for (let x = x0, k = 0; x < x1; x += 1.6, k++) { add(cil(.05, .06, alt, 5), "#7a5a3a", x, alt / 2, z, g); const s = grupo(x + .8, 0, z, g); [.35, .7].forEach(y => add(caixa(1.6, .04, .03, .01), "#8a6a44", 0, y * alt, 0, s)); segs.push(s); } passo(t => falhas.forEach(([k, a, b]) => { if (segs[k]) segs[k].visible = !(t >= a && t < b); })); return { g, segs }; };
  const casaFaz = (x, z, s = 1) => { const g = grupo(x, 0, z); g.scale.setScalar(s); add(caixa(3.4, 1.8, 2.4, .04), "#d8c7a0", 0, .9, 0, g); const t = add(cone(2.7, 1, 4), "#9aa3ae", 0, 2.3, 0, g); t.rotation.y = Math.PI / 4; t.scale.z = .8; add(caixa(3.8, .08, 1, .02), "#9aa3ae", 0, 1.6, 1.6, g).rotation.x = .25; [-1.6, 1.6].forEach(a => add(cil(.05, .05, 1.6, 5), "#7a5a3a", a, .8, 2, g)); add(caixa(.7, 1.2, .05, .02), "#6b3b22", 0, .6, 1.21, g); [-1.1, 1.1].forEach(a => add(caixa(.6, .5, .05, .02), "#a9d4f2", a, 1.1, 1.21, g)); return g; };
  const cataVento = (x, z) => { const g = grupo(x, 0, z); [[-.4, -.4], [.4, -.4], [-.4, .4], [.4, .4]].forEach(([a, b]) => { const m = add(cil(.03, .03, 4.2, 4), "#8a8f99", a * .55, 2.1, b * .55, g); m.rotation.set(-b * .1, 0, a * .1); }); const roda = grupo(0, 4.3, .35, g); for (let k = 0; k < 12; k++) { const p = add(caixa(.12, .9, .02, .01), "#c9ced6", 0, .5, 0, grupo(0, 0, 0, roda)); p.parent.rotation.z = k * Math.PI / 6; } add(caixa(.08, .4, 1.2, .02), "#c9ced6", 0, 4.3, -.5, g); passo(t => roda.rotation.z = t * 1.6); return g; };
  const bebedouro = (x, z) => { const g = grupo(x, 0, z); add(caixa(2.4, .5, .7, .05), "#8a8f99", 0, .25, 0, g); add(caixa(2.2, .04, .55, .01), "#4aa3df", 0, .48, 0, g); return g; };
  const lewis = (x, y, z, ry = 0, parent) => { const g = grupo(x, y, z, parent); g.rotation.y = ry; const k = mat("#2b2e35"); const b = add(cil(.075, .075, 1.05, 10), k, 0, .55, .25, g); b.rotation.x = Math.PI / 2; const c2 = add(cil(.025, .025, .4, 6), k, 0, .55, .95, g); c2.rotation.x = Math.PI / 2; add(cil(.21, .21, .06, 16), k, 0, .65, .05, g); add(caixa(.08, .14, .45, .02), "#6b4a2a", 0, .5, -.4, g); [-1, 1].forEach(s => { const p = add(cil(.015, .015, .62, 4), k, s * .13, .28, .55, g); p.rotation.z = s * .35; }); return g; };
  const caixote = (x, z, txt = "MUNIÇÃO", ry = 0) => { const g = grupo(x, 0, z); g.rotation.y = ry; add(caixa(.9, .5, .55, .04), "#6b6a3a", 0, .25, 0, g); const p = placaTexto(txt, .8, .2, "#4a4a2a", "#f2e6b0"); p.position.set(0, .3, .28); g.add(p); return g; };
  const camCine = (x, z, ry = 0) => { const g = grupo(x, 0, z); g.rotation.y = ry; [0, 2.09, 4.19].forEach(a => { const p = add(cil(.02, .02, 1.4, 4), "#5a3a1a", Math.sin(a) * .25, .65, Math.cos(a) * .25, g); p.rotation.set(Math.cos(a) * .18, 0, -Math.sin(a) * .18); }); add(caixa(.32, .34, .5, .03), "#1b1b1f", 0, 1.45, 0, g); [-.12, .14].forEach(zz => { const r = add(cil(.17, .17, .05, 14), "#2b2b30", 0, 1.78, zz, g); r.rotation.z = Math.PI / 2; }); const l = add(cil(.07, .07, .18, 10), "#333", 0, 1.45, .32, g); l.rotation.x = Math.PI / 2; return g; };
  const tenda = (x, z, s = 1) => { const g = grupo(x, 0, z); g.scale.setScalar(s); const t = add(cone(1.5, 1.6, 4), "#8a8458", 0, .8, 0, g); t.rotation.y = Math.PI / 4; t.scale.z = 1.4; add(caixa(.5, .8, .03, .01), "#3a3826", 0, .4, 1.05, g); return g; };
  const coelho = () => { const g = grupo(0, -40, 0); const m = mat("#a89a88"); add(bola(.14, 1), m, 0, .14, 0, g).scale.z = 1.3; add(bola(.09, 1), m, 0, .25, .16, g); [-1, 1].forEach(s => { const o = add(M.capsula(.025, .14), m, s * .04, .4, .14, g); o.rotation.z = s * .2; }); add(bola(.04, 1), "#fff", 0, .16, -.19, g); return g; };

  // ===== EMU (pescoço azulado, corpo de penas marrons, pernas longas) =====
  const emu = (cor = "#5b4a38", pescoco = "#5f7088") => { const g = grupo(0, -40, 0); const m = mat(cor); const corpo = grupo(0, 0, 0, g);
    const b = add(bola(.45, 1), m, 0, 1.05, -.05, corpo); b.scale.set(.85, .85, 1.25); const cd = add(bola(.24, 1), m, 0, 1.02, -.58, corpo); cd.castShadow = false;
    const pg = grupo(0, 1.22, .36, corpo); add(cil(.065, .09, .62, 6), mat(pescoco), 0, .3, 0, pg); const cab = grupo(0, .64, 0, pg); add(bola(.13, 1), mat(pescoco), 0, 0, 0, cab);
    const bico = add(cone(.05, .17, 6), "#3a3028", 0, -.02, .17, cab); bico.rotation.x = Math.PI / 2;
    [-1, 1].forEach(s => { add(bola(.038, 1), "#ffffff", s * .085, .035, .075, cab); add(bola(.02, 1), "#111111", s * .1, .04, .095, cab); });
    const pernas = [-1, 1].map(s => { const p = grupo(s * .14, .8, 0, corpo); add(cil(.035, .05, .8, 5), "#7d6c5a", 0, -.4, 0, p); const pe = add(caixa(.13, .03, .2, .01), "#7d6c5a", 0, -.79, .06, p); pe.castShadow = false; return p; });
    return { g, corpo, pg, cab, pernas }; };
  const anima = (e, t, modo, f) => { const [a, b] = e.pernas; e.cab.rotation.y = 0; if (modo === "corre") { const k = t * 15 + f; a.rotation.x = Math.sin(k) * .85; b.rotation.x = -Math.sin(k) * .85; e.corpo.position.y = Math.abs(Math.sin(k)) * .09; e.pg.rotation.x = .55; e.corpo.rotation.x = .12; }
    else { a.rotation.x = b.rotation.x = 0; e.corpo.position.y = 0; e.corpo.rotation.x = 0; if (modo === "bica") { const q = Math.max(0, Math.sin(t * 1.4 + f)); e.pg.rotation.x = .2 + q * q * q * 1.9; } else if (modo === "alerta") { e.pg.rotation.x = -.12; e.cab.rotation.y = Math.sin(t * 1.6 + f) * .7; } else if (modo === "anda") { const k = t * 6 + f; a.rotation.x = Math.sin(k) * .45; b.rotation.x = -Math.sin(k) * .45; e.corpo.position.y = Math.abs(Math.sin(k)) * .04; e.pg.rotation.x = .3 + Math.sin(k * 2) * .08; } else { e.pg.rotation.x = .12 + Math.sin(t * 1.1 + f) * .05; e.cab.rotation.y = Math.sin(t * .7 + f) * .3; } } };
  // bando: um "pool" de emus reaproveitado por todas as cenas de bando. voo(de, até, n, fn(t,i) -> [x, z, giro, modo, escala])
  const POOL = Array.from({ length: 64 }, (_, i) => emu(["#5b4a38", "#64513c", "#52432f", "#6a5641"][i % 4])), voos = [];
  const voo = (de, ate, n, fn) => voos.push({ de, ate, n, fn });
  passo(t => { let k = 0; for (const v of voos) if (t >= v.de && t < v.ate) for (let i = 0; i < v.n && k < POOL.length; i++, k++) { const [x, z, ry, modo, s = 1] = v.fn(t, i); const e = POOL[k]; e.g.position.set(x, 0, z); e.g.rotation.y = ry; e.g.scale.setScalar(s); anima(e, t, modo, i * 1.7); e.g.visible = true; } for (; k < POOL.length; k++) POOL[k].g.visible = false; });
  const base = (cx, cz, rx, rz, sd = 0) => i => [cx + (rnd(i * 3 + sd) - .5) * rx * 2, cz + (rnd(i * 5 + sd + 1) - .5) * rz * 2];
  const pasta = (de, ate, n, cx, cz, rx, rz, sd = 0, modo = "bica") => { const b = base(cx, cz, rx, rz, sd); voo(de, ate, n, (t, i) => { const [x, z] = b(i); return [x + Math.sin(t * .3 + i) * .25, z, (rnd(i + sd) - .5) * 5, i % 5 === 0 ? "alerta" : modo]; }); };
  const foge = (de, ate, n, cx, cz, rx, rz, dx, dz, v = 6, sd = 0) => { const b = base(cx, cz, rx, rz, sd), ry = Math.atan2(dx, dz), d = Math.hypot(dx, dz); voo(de, ate, n, (t, i) => { const [x, z] = b(i), u = Math.max(0, t - de - rnd(i + 9) * .5) * v * (.85 + rnd(i + 4) * .3); return [x + dx / d * u + Math.sin(u * .6 + i) * .3, z + dz / d * u, ry, u > 0 ? "corre" : "alerta"]; }); };
  // emus solistas (closes): solo(e, de, até, fn) com fn(t) -> [x, z, giro, modo]
  const solos = []; const solo = (e, de, ate, fn) => solos.push([e, de, ate, fn]);
  const emuH = emu(), lider = emu("#26211c", "#3d4a5a"), ema = emu("#9a968c", "#b9b4a8"), emuB = emu("#5b4a38"); lider.g.scale.setScalar(1.12);
  passo(t => [emuH, lider, ema, emuB].forEach(e => { const s = solos.find(([q, a, b]) => q === e && t >= a && t < b); e.g.visible = !!s; if (!s) return; const [x, z, ry, modo] = s[3](t); e.g.position.set(x, 0, z); e.g.rotation.y = ry; anima(e, t, modo, 0); }));
  const fixo = (x, z, ry, modo) => () => [x, z, ry, modo];

  // ===== lugares (todos ao longo do eixo x) =====
  const X = { guerra: -150, fazenda: -120, ministerio: -90, quartel: -60, campion: -30, represa: 0, estrada: 34, parlamento: 70, cerca: 100, brasil: 130, brasao: 160 };
  // GUERRA (1918): sacos de areia, arame, barracas
  for (let k = 0; k < 10; k++) for (let j = 0; j < 2; j++) add(caixa(.7, .3, .45, .12), "#b9a77a", X.guerra - 4 + k * .75 + j * .35, .15 + j * .3, -2.5);
  for (let k = 0; k < 6; k++) { add(cil(.04, .04, 1, 4), "#5a4a3a", X.guerra - 6 + k * 2.2, .5, -4.2); add(caixa(2.2, .02, .02, .01), "#555", X.guerra - 4.9 + k * 2.2, .7, -4.2); }
  tenda(X.guerra + 6, -4, 1.2); tenda(X.guerra + 9, -2.5); tenda(X.guerra - 8, -3, 1.1);
  { const p = placaTexto("1918 · FIM DA GUERRA", 3, .5, "#4a4a2a", "#f2e6b0"); p.position.set(X.guerra + 2, 1.5, -2.2); M.scene.add(p); }
  // FAZENDA (casa, cata-vento, bebedouro, trigo, cerca com buracos)
  casaFaz(X.fazenda - 4, -5); cataVento(X.fazenda + 4.5, -4.5); bebedouro(X.fazenda + 3, -2.6);
  trigo(X.fazenda - 6, 3.5, 8, 4); trigo(X.fazenda + 6.5, 2.5, 7, 5, "#d9b84e"); trigo(X.fazenda, -11, 22, 8);
  const cercaF = cerca(X.fazenda - 11, X.fazenda + 12, -7.6, 1, [[5, L(37), fimL(39)], [9, L(37), fimL(39)], [12, L(37), fimL(39)]]);
  eucalipto(X.fazenda - 10, -3, 1.2); eucalipto(X.fazenda + 10, -2, 1.1, 2);
  const coelhos = Array.from({ length: 6 }, coelho); passo(t => coelhos.forEach((g, i) => { const on = t >= L(38) && t < fimL(38); g.visible = on; if (!on) return; const u = (t - L(38)) * (1.4 + rnd(i) * .6); g.position.set(X.fazenda - 3 + i * 1.3 + Math.sin(i) * .4, Math.abs(Math.sin(u * 6 + i)) * .18, -8.2 + u); }));
  // MINISTÉRIO DA DEFESA
  { const g = grupo(X.ministerio, 0, -5); add(caixa(10, 3.8, 2.6, .05), "#e8e2d4", 0, 1.9, 0, g); for (let k = -3; k <= 3; k++) add(cil(.18, .2, 3.6, 10), "#ffffff", k * 1.3, 1.8, 1.5, g); add(caixa(10.6, .4, 3.2, .05), "#d0c8b6", 0, 4, .1, g); const p = placaTexto("MINISTÉRIO DA DEFESA", 5.4, .55, "#22344f"); p.position.set(0, 3.35, 1.62); g.add(p); }
  const mesa = grupo(X.ministerio + .6, 0, -.6); add(caixa(2, .1, 1, .03), "#6b4a2a", 0, .8, 0, mesa); [[-.9, -.4], [.9, -.4], [-.9, .4], [.9, .4]].forEach(([a, b]) => add(cil(.04, .04, .8, 5), "#5a3a1a", a, .4, b, mesa)); add(caixa(.4, .02, .3, .01), "#f4ecd8", -.3, .86, .1, mesa);
  // QUARTEL / ACAMPAMENTO DA TROPA
  tenda(X.quartel - 5, -4, 1.2); tenda(X.quartel + 5.5, -4.5, 1.3);
  const caixotes = [caixote(X.quartel + 2.2, .6, "MUNIÇÃO", .2), caixote(X.quartel + 3.2, .9, "MUNIÇÃO", -.3), caixote(X.quartel + 2.7, .1, "MUNIÇÃO", 0)]; caixotes[2].position.y = .5;
  const gun1 = lewis(X.quartel - 1.6, 0, 1.2, .3), gun2 = lewis(X.quartel - .4, 0, 1.6, -.2);
  const cine = camCine(X.quartel + 5, 1, -.7);
  eucalipto(X.quartel - 10, -1, 1.2); eucalipto(X.quartel + 10, -2, 1.3, 1);
  // CAMINHÃO (fica no quartel; corre na estrada nas cenas da perseguição)
  const caminhao = grupo(X.quartel - 7, 0, 1.5); { const k = caminhao; add(caixa(1.3, 1.1, 1.5, .1), "#5d6a4a", 1.4, .95, 0, k); add(caixa(.05, .45, 1.2, .02), "#a9c9df", 2.06, 1.15, 0, k); add(caixa(2.6, .2, 1.6, .03), "#4f5a3e", -.6, .55, 0, k); [-1, 1].forEach(s => add(caixa(2.6, .45, .06, .02), "#4f5a3e", -.6, .85, s * .78, k)); add(caixa(.06, .45, 1.6, .02), "#4f5a3e", -1.88, .85, 0, k); [[1.4, 1], [-1.2, 1], [1.4, -1], [-1.2, -1]].forEach(([a, s]) => { const r = add(cil(.32, .32, .2, 14), "#1b1b1f", a, .32, s * .8, k); r.rotation.x = Math.PI / 2; }); lewis(-.9, .6, 0, Math.PI / 2, k); }
  // CAMPION (planície com trigo, eucaliptos, placa)
  trigo(X.campion - 6, -4, 10, 5); trigo(X.campion + 7, -5, 9, 6, "#d9b84e"); trigo(X.campion, -13, 26, 8);
  eucalipto(X.campion - 12, 1, 1.3); eucalipto(X.campion + 13, 0, 1.2, 2); eucalipto(X.campion + 4, -9, 1.4, 1); moita(X.campion - 4, 3, 1); moita(X.campion + 9, 2.5, 1.2);
  { const g = grupo(X.campion + 5, 0, 1.5); add(cil(.05, .05, 1.5, 5), "#5a3a1a", 0, .75, 0, g); const p = placaTexto("CAMPION", 1.6, .4, "#22543d"); p.position.set(0, 1.45, .04); g.add(p); }
  cerca(X.campion - 13, X.campion + 13, -7.5, 1);
  // REPRESA
  const agua = add(new THREE.CircleGeometry(4.2, 28), new THREE.MeshPhongMaterial({ color: "#3d8fc9", specular: "#bfe3ff", shininess: 50 }), X.represa, .03, -4.5); agua.rotation.x = -Math.PI / 2; agua.castShadow = false;
  const borda = add(new THREE.TorusGeometry(4.4, .35, 6, 28), "#a0804e", X.represa, .05, -4.5); borda.rotation.x = Math.PI / 2; borda.scale.z = .5; borda.castShadow = false;
  [[-3.5, 2.6, 1.3], [-1.2, 3, 1.1], [1.6, 2.8, 1.3], [4, 2.4, 1.2]].forEach(([x, z, s]) => moita(X.represa + x, z, s, "#6f8a4a"));
  eucalipto(X.represa - 9, -3, 1.3); eucalipto(X.represa + 9, -4, 1.2, 1); eucalipto(X.represa + 7, 1, 1.1, 2);
  const gunR = lewis(X.represa - .4, 0, 3.6, Math.PI, undefined);
  // ESTRADA DE TERRA
  const estrada = add(new THREE.PlaneGeometry(70, 3), "#a3784a", X.estrada, .02, 0); estrada.rotation.x = -Math.PI / 2; estrada.castShadow = false;
  for (let k = 0; k < 24; k++) { const b = add(new THREE.CircleGeometry(.25 + rnd(k) * .25, 8), "#8a6238", X.estrada - 30 + k * 2.6, .03, (rnd(k + 5) - .5) * 2.2); b.rotation.x = -Math.PI / 2; b.castShadow = false; }
  for (let k = 0; k < 8; k++) eucalipto(X.estrada - 30 + k * 8.5, -5 - (k % 2) * 3, 1.1 + rnd(k) * .3, k); trigo(X.estrada, -12, 60, 6);
  // PARLAMENTO (maquete em corte: chão verde, bancadas, cadeira do presidente)
  { const g = grupo(X.parlamento, 0, -1.5); add(caixa(12, .2, 7, .05), "#2f6b4a", 0, .1, 0, g); [-1, 1].forEach(s => [0, 1].forEach(r => add(caixa(7, .5 + r * .25, .6, .06), "#1f5a3a", 0, .45 + r * .12, s * (1.4 + r * .8), g))); add(caixa(1, 1.6, .8, .08), "#6b4a2a", -5, 1, 0, g); add(caixa(1.4, .7, .9, .05), "#8a6a44", -3.6, .55, 0, g); add(caixa(12, 3.5, .2, .05), "#e8e2d4", 0, 1.75, -3.6, g); const p = placaTexto("PARLAMENTO · 1932", 4, .55, "#2f6b4a"); p.position.set(0, 1.7, -3.48); g.add(p); }
  // CERCA LONGA (a solução)
  { const g = grupo(X.cerca, 0, -1.5); for (let k = -8; k <= 8; k++) add(cil(.06, .07, 1.9, 6), "#6b4a2a", k * 1.5, .95, 0, g); for (let y = .2; y < 1.8; y += .22) add(caixa(25, .025, .025, .01), "#9aa3ae", 0, y, 0, g); }
  trigo(X.cerca - 4, 3, 9, 3.5); trigo(X.cerca + 6, 3.2, 8, 3, "#d9b84e"); eucalipto(X.cerca - 12, -6, 1.2); eucalipto(X.cerca + 12, -7, 1.3, 1);
  { const p = placaTexto("RECOMPENSA POR EMU", 2.6, .45, "#7a2a2a"); p.position.set(X.cerca + 11, 1.4, .3); M.scene.add(p); add(cil(.05, .05, 1.3, 5), "#5a3a1a", X.cerca + 11, .65, .27); }
  // BRASIL (cerrado: árvore torta, cupinzeiro, placa)
  const arvCerrado = (x, z, s = 1, i = 0) => { const g = grupo(x, 0, z); g.scale.setScalar(s); g.rotation.y = i; const a = add(cil(.1, .16, 1.4, 6), "#5a3a22", .15, .7, 0, g); a.rotation.z = -.25; const b2 = add(cil(.07, .1, 1, 6), "#5a3a22", -.1, 1.6, 0, g); b2.rotation.z = .45; const c2 = add(bola(1, 1), "#7d9a3a", -.2, 2.3, 0, g); c2.scale.y = .55; return g; };
  [[-7, -3, 1.3], [6, -4, 1.4], [-3, -6, 1.1], [9, -1, 1.2], [-10, 0, 1.2]].forEach(([x, z, s], i) => arvCerrado(X.brasil + x, z, s, i));
  [[3, -2], [-5, 1.5]].forEach(([x, z]) => add(cone(.55, 1.4, 7), "#b5683a", X.brasil + x, .7, z));
  { const g = grupo(X.brasil + 4.5, 0, 2); add(cil(.05, .05, 1.5, 5), "#5a3a1a", 0, .75, 0, g); const p = placaTexto("CERRADO · BRASIL", 2, .4, "#22543d"); p.position.set(0, 1.45, .04); g.add(p); }
  const chaoBr = add(new THREE.PlaneGeometry(30, 18), "#a89a4a", X.brasil, .01, -2); chaoBr.rotation.x = -Math.PI / 2; chaoBr.castShadow = false;
  // BRASÃO (escudo com canguru e emu)
  const escudo = grupo(X.brasao, 0, -1.5); add(caixa(1.9, 2.2, .18, .2), "#f2b632", 0, 1.6, 0, escudo); add(caixa(1.6, 1.9, .05, .15), "#2f4f8a", 0, 1.6, .11, escudo); { const p = placaTexto("AUSTRÁLIA", 1.4, .3, "#2f4f8a", "#ffd21f"); p.position.set(0, 1.6, .14); escudo.add(p); } add(bola(.25, 1), "#f2b632", 0, 2.95, 0, escudo);
  const canguru = grupo(X.brasao - 1.6, 0, -1.3); { const m = mat("#b8794a"); const c2 = add(M.capsula(.35, .6), m, 0, 1.1, 0, canguru); c2.rotation.x = -.25; add(bola(.2, 1), m, 0, 1.85, .15, canguru); [-1, 1].forEach(s => add(M.capsula(.05, .2), m, s * .08, 2.1, .1, canguru)); add(caixa(.07, .07, .07, .02), "#222", 0, 1.86, .37, canguru); [-1, 1].forEach(s => add(M.capsula(.12, .5), m, s * .2, .4, .1, canguru)); const rabo = add(M.capsula(.1, 1), m, 0, .3, -.6, canguru); rabo.rotation.x = 1.2; canguru.rotation.y = .5; }
  [-4, 4].forEach(x => eucalipto(X.brasao + x * 2, -4, 1.3, x));

  // ===== elenco (cada boneco aparece só nas janelas dele) =====
  const jan = new Map();
  const ator = o => { const b = M.boneco(o); jan.set(b, []); b.ajuste = t => { b.g.visible = jan.get(b).some(([a, z]) => t >= a && t < z); }; return b; };
  const ap = (b, t0, t1, x, z, gira = 0, pose = "parado", cara = "neutro") => { jan.get(b).push([t0, t1]); b.vai(t0 - .02, x, z, .02); b.gira(t0 - .4, gira); b.faz(t0, pose, cara); return b; };
  const KH = { roupa: "#8a7a4a", calca: "#6b5d38", tenis: "#3a2a1a", bone: "#6b5d38" };
  const faz = [0, 1, 2, 3].map(i => ator({ pele: ["#e8c39a", "#efcaa4", "#dcae84", "#e3b98f"][i], cabelo: ["#5a3a22", "#2a1a10", "#8a5a34", "#3a2418"][i], roupa: ["#c9d6e6", "#e9e2d0", "#a8c3a0", "#d8b8a0"][i], calca: ["#4a5d7a", "#5a4a32", "#3b3f52", "#4a3a2a"][i], tenis: "#5a3a22", bone: ["#a0804e", "#7a5a3a", "#b89a6a", null][i], barba: i === 1 }));
  const sold18 = [0, 1, 2, 3].map(i => ator({ ...KH, pele: ["#e8c39a", "#efcaa4", "#dcae84", "#e3b98f"][i], cabelo: "#2a1a10" }));
  sold18.forEach(b => add(caixa(.42, .55, .24, .06), "#6b6a3a", 0, .3, -.32, b.corpo));
  const pearce = ator({ pele: "#efcaa4", cabelo: "#b9b9b9", roupa: "#1b1f2b", calca: "#1b1f2b", tenis: "#111", barba: true, oculos: true });
  const meredith = ator({ ...KH, pele: "#efcaa4", cabelo: "#3a2418", barba: true, bone: "#5a4f30" });
  const mcm = ator({ ...KH, pele: "#e3b98f", cabelo: "#2a1a10" }), ohal = ator({ ...KH, pele: "#f0c9a4", cabelo: "#8a3a1a" });
  const cinegr = ator({ pele: "#efcaa4", cabelo: "#2a1a10", roupa: "#e9e2d0", calca: "#4a4a4a", tenis: "#222", bone: "#3a3a3a" });
  const servo = ator({ pele: "#efcaa4", cabelo: "#2a1a10", roupa: "#2f7a5a", calca: "#3b3f52", oculos: true });
  const deps = Array.from({ length: 6 }, (_, i) => ator({ pele: ["#efcaa4", "#e8c39a", "#dcae84"][i % 3], cabelo: ["#888", "#2a1a10", "#5a3a22"][i % 3], roupa: ["#1b1f2b", "#3a3f52", "#2b2b2b"][i % 3], calca: "#1b1f2b", tenis: "#111", oculos: i % 2 === 0, barba: i === 3 }));
  const TROPA = [meredith, mcm, ohal];

  // ===== clima =====
  const chuva = [[L(71), fimL(74)]], calor = [[L(136), fimL(137)]];
  M.camada((c, t) => { if (chuva.some(([a, b]) => t >= a && t < b)) { c.fillStyle = "rgba(40,50,70,.35)"; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(200,220,255,.4)"; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 120; i++) { const v = 1400 + rnd(i) * 900, y = (rnd(i + 200) * 1300 + t * v) % 1300 - 150, x = rnd(i + 90) * (W + 200) - 100 - y * .08; c.moveTo(x, y); c.lineTo(x - 6, y + 50 + rnd(i) * 30); } c.stroke(); } if (calor.some(([a, b]) => t >= a && t < b)) { c.fillStyle = "rgba(255,140,40,.16)"; c.fillRect(0, 0, W, H); } });
  const tom = (t0, t1, cor) => M.camada((c, t) => { if (t >= t0 && t < t1) { c.fillStyle = cor; c.fillRect(0, 0, W, H); } });
  // quadros de tela reaproveitáveis
  const lista = (t0, t1, titulo, itens, { y0 = .33, dy = .17, larg = 760 } = {}) => { E.tela(t0, t1, (c, t) => { E.txt(titulo, W / 2, H * .15, 54, "#f2b632"); itens.forEach(([s, a, cor = "#fff"], i) => { const q = back(seg(t, a - .1, a + .2)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (y0 + i * dy)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -larg, -56, larg * 2, 112, 24); c.fill(); E.txt(s, 0, 4, M.aux.cabe(s, 60, larg * 1.9, 900), cor); c.restore(); }); }); itens.slice(1).forEach(([, a]) => M.som(a, "etiqueta", .5)); };
  const grande = (t0, t1, s, sub = "", cor = "#fff") => E.tela(t0, t1, (c, t, k) => { const q = back(seg(t, t0, t0 + .35)); c.save(); c.translate(W / 2, H * .46); c.scale(q, q); E.txt(s, 0, 0, M.aux.cabe(s, 170, W * .85, 900), cor); c.restore(); if (sub) { c.globalAlpha = eo(seg(t, t0 + .3, t0 + .7)); E.txt(sub, W / 2, H * .64, M.aux.cabe(sub, 52, W * .85, 800), "#c9ced6", 800); c.globalAlpha = 1; } });
  const citacao = (t0, t1, s1, s2, quem) => E.papel(t0, t1, (c, w, h, t) => { E.txt("\u201c", 70, 90, 150, "#c9a84a"); E.txt(s1, w / 2, h * .38, M.aux.cabe(s1, 52, w * .86, 900), "#14161c"); E.txt(s2, w / 2, h * .54, M.aux.cabe(s2, 52, w * .86, 900), "#b3242b"); E.txt(quem, w / 2, h * .8, 30, "#5a5f69", 800); }, { w: 980, h: 460 });

  const cb = E.cobre, Q = X.quartel, Cp = X.campion, R = X.represa, Fz = X.fazenda;
  const dia = (i, j = i) => [L(i), fimL(j)];
  // ================== ABERTURA (0–11) ==================
  TROPA.forEach((b, i) => ap(b, L(0), fimL(0), Q - 2 + i * 1.6, 2.4 + (i % 2) * .4, (1 - i) * .25, i ? "parado" : "cruza", "neutro"));
  E.plano(L(0), [Q - 1, 2.2, 9], [Q, 1, 1]); E.etq(L(0) + .3, fimL(0), "1932 · Austrália", "azul"); E.plano(P(0, "metralhadoras") - .1, [Q - 1.2, .9, 3.6], [Q - 1, .6, 1.4], { zoom: .1 }); E.rotulo(P(0, "metralhadoras"), fimL(0), gun1, "2 metralhadoras", { dy: .7, cor: "vermelho" });
  solo(emuH, L(1), fimL(3), fixo(Cp, .6, .25, "parado")); E.plano(L(1), [Cp + .3, .6, 4.5], [Cp, 1.3, .6]); E.etq(L(1) + .2, P(1, "corria"), "Quase 2 metros de altura", "laranja"); E.plano(P(1, "corria") - .05, [Cp + 3.5, 1.4, 2.5], [Cp, 1.2, .6]); E.etq(P(1, "corria"), fimL(1), "~50 km/h · não voa", "amarelo");
  E.plano(L(2), [Cp + .2, 1.7, 2.6], [Cp, 1.65, .6], { zoom: .12 }); E.etq(L(2) + .1, fimL(2), "Era um pássaro", "verde");
  E.plano(L(3), [Cp + .1, 1.85, 1.6], [Cp, 1.8, .6], { zoom: .1 }); E.anel(L(3), fimL(3), emuH, 120); E.etq(L(3), fimL(3), "O emu", "laranja");
  pasta(L(4), fimL(5), 40, Cp, -5, 9, 4, 1); cb(L(4), fimL(4), [Cp, 0, -3], ["alto", "aberto", "lado"], { esc: 1.6 }); E.etq(L(4) + .2, fimL(4), "Um exército contra pássaros", "vermelho");
  grande(L(5), fimL(5), "QUEM GANHOU?", "", "#ffd21f");
  citacao(L(6), fimL(6), "ENFRENTAVAM METRALHADORAS", "COMO TANQUES DE GUERRA", "— o comandante da operação");
  E.papel(L(7), fimL(7), (c, w, h, t) => { E.emoji("🏅", w / 2, h * .42, 170, Math.sin(t * 3) * .1); E.txt("MEDALHA PROS EMUS?", w / 2, h * .82, 52, "#14161c"); }, { w: 760, h: 460 });
  lista(L(8), fimL(10), "AS PERGUNTAS", [["1. COMO UMA AVE QUE NEM VOA VENCEU?", L(8)], ["2. POR QUE TINHA UM CINEGRAFISTA?", L(9)], ["3. E O QUE O PORTUGUÊS TEM A VER?", L(10)]], { y0: .36, dy: .19 });
  E.anos(L(11), fimL(11), 1932, 1918); E.etq(L(11) + .3, fimL(11), "O fim de outra guerra", "amarelo", { y: H * .88 });
  // ================== CAP. 1 — OS SOLDADOS FAZENDEIROS (12–26) ==================
  E.capitulo(L(12), fimL(12), 1, "Os soldados fazendeiros");
  sold18.forEach((b, i) => { ap(b, L(13), fimL(13), X.guerra - 3 + i * 1.6, 1, Math.PI / 2, "parado", "feliz"); b.vai(L(13) + .3, X.guerra + 3 + i * 1.6, 1.4, 5); });
  cb(L(13), fimL(13), [X.guerra + 2.5, 0, 1.2], ["aberto", "lado", "medio"], { esc: 1.4 }); E.etq(L(13) + .2, fimL(13), "1918 · os soldados voltam pra casa", "azul");
  ap(sold18[0], L(14), fimL(14), Fz - 1, 1, .2, "mostra", "feliz"); ap(sold18[1], L(14), fimL(14), Fz + 1, 1.3, -.3, "comemora", "rindo"); cb(L(14), fimL(14), [Fz, 0, 1], ["aberto", "medio"]); E.etq(L(14) + .2, fimL(14), "Terra para os ex-soldados", "verde");
  const AUS = [[.28, .44], [.34, .33], [.42, .3], [.47, .22], [.52, .3], [.57, .26], [.62, .2], [.66, .32], [.72, .4], [.76, .52], [.74, .64], [.68, .74], [.6, .8], [.55, .74], [.5, .69], [.44, .67], [.36, .72], [.3, .69], [.26, .6]];
  E.mapa(L(15), fimL(15), [{ x: .34, y: .55, nome: "OESTE DA AUSTRÁLIA", terra: AUS, de: L(15) + .3 }], [], { titulo: "Mais de 5 mil ex-soldados viraram fazendeiros" });
  faz.forEach((b, i) => ap(b, L(16), fimL(18), Fz - 3 + i * 2, 1 + (i % 2) * .6, (rnd(i) - .5) * .8, i % 2 ? "pensa" : "parado", "neutro"));
  cb(L(16), fimL(16), [Fz, 0, 0], ["alto", "aberto"], { esc: 1.6 }); E.etq(L(16) + .2, fimL(16), "Terras ruins pra plantar", "vermelho"); tom(L(17), fimL(17), "rgba(255,150,60,.12)");
  cb(L(17), fimL(17), [Fz, 0, 1], ["lado", "baixo"]); E.etq(P(17, "Pouca"), fimL(17), "Pouca chuva · solo fraco · longe", "laranja");
  cb(L(18), fimL(18), [Fz - 5, 0, 2.5], ["aberto", "alto"], { esc: 1.3 }); E.etq(L(18) + .2, fimL(18), "Trigo. Muito trigo.", "amarelo");
  E.tela(L(19), fimL(19), (c, t, k) => { E.txt("1929", W / 2, H * .36, 170, "#fff"); E.txt("A GRANDE DEPRESSÃO", W / 2, H * .6, 70, "#ee3148"); });
  ap(faz[0], L(20), fimL(23), Fz - .5, 1.2, .2, "parado", "neutro"); ap(faz[1], L(20), fimL(21), Fz + 1.2, 1.4, -.3, "parado", "neutro");
  cb(L(20), fimL(20), [Fz, 0, 1.2], ["medio", "close", "lado"]); E.etq(L(20) + .2, P(20, "prometeu"), "Plantem mais!", "azul"); E.etq(P(20, "prometeu"), fimL(20), "Promessa: ajuda em dinheiro", "verde");
  faz[0].faz(L(21), "triste", "triste"); faz[1].faz(L(21), "ombros", "triste"); E.plano(L(21), [Fz + .4, 1.5, 3.8], [Fz + .3, 1.3, 1.2]); E.etq(L(21) + .1, fimL(21), "A ajuda não veio", "vermelho");
  E.tela(L(22), fimL(22), (c, t) => { E.txt("PREÇO DO TRIGO", W / 2, H * .16, 60, "#f2b632"); const q = io(seg(t, L(22) + .2, fimL(22) - .2)); c.strokeStyle = "#ee3148"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); for (let s = 0; s <= q; s += .02) { const x = W * .2 + s * W * .6, y = H * .3 + s * H * .45 + Math.sin(s * 18) * 22; s ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); E.emoji("📉", W * .82, H * .78, 120); });
  E.plano(L(23), [Fz - .1, 1.55, 2.9], [Fz - .5, 1.45, 1.2], { zoom: .1 }); faz[0].faz(L(23), "pensa", "triste"); E.etq(L(23) + .2, fimL(23), "Sobreviveu a uma guerra mundial…", "cinza");
  ap(faz[2], L(24), fimL(26), Fz + 1, 1.5, Math.PI, "parado", "neutro"); E.plano(L(24), [Fz + 1.5, 1.6, 4.5], [Fz + 1, 1.3, 1.5]); E.etq(L(24) + .1, fimL(24), "Não tinha como piorar…", "cinza");
  E.plano(L(25), [Fz + 1.3, 1.7, 3.2], [Fz + 1, 1.6, 1.5], { zoom: .14 }); E.etq(L(25), fimL(25), "Tinha", "vermelho");
  voo(L(26), fimL(26), 30, (t, i) => { const [x, z] = base(Fz, -14, 10, 2.5, 3)(i); const u = (t - L(26)) * .9; return [x, z + u, 0, "anda"]; }); E.plano(L(26), [Fz + 1, 1.5, 4], [Fz + .5, 1, -10]); E.etq(L(26) + .2, fimL(26), "Os visitantes", "laranja");
  // ================== CAP. 2 — OS VINTE MIL VISITANTES (27–43) ==================
  E.capitulo(L(27), fimL(27), 2, "Os vinte mil visitantes");
  solo(emuH, L(28), fimL(29), fixo(Cp, .6, .3, "alerta")); ap(faz[3], L(29), fimL(29), Cp - 1.1, .8, .5, "susto", "susto");
  cb(L(28), fimL(28), [Cp, 0, .6], ["baixo", "lado", "close"]); E.etq(L(28) + .2, fimL(28), "Uma das maiores aves do mundo", "laranja");
  E.plano(L(29), [Cp - .3, 1.3, 4.3], [Cp - .5, 1.1, .6]); E.rotulo(L(29) + .3, fimL(29), emuH.cab, "1,9 m", { dy: .2, cor: "laranja" });
  solo(emuH, L(30), fimL(30), t => [Cp - 7 + (t - L(30)) * 3.6, 1.2, Math.PI / 2, "corre"]); E.plano(L(30), [Cp, 1.3, 9], [Cp, 1, 1.2], { zoom: .03 }); E.etq(L(30) + .2, fimL(30), "~50 km/h · não voa", "amarelo");
  voo(L(31), fimL(31), 50, (t, i) => { const [x, z] = base(Cp, -4, 10, 4, 7)(i); return [x + (t - L(31)) * .9, z, Math.PI / 2, "anda"]; }); cb(L(31), fimL(31), t => [Cp + (t - L(31)) * .9, 0, -4], ["alto", "aberto", "lado"], { esc: 1.7 }); E.etq(L(31) + .2, fimL(31), "Bandos atrás de comida e água", "azul");
  ap(faz[0], L(32), fimL(33), Fz + 1, 0, -.2, "mostra", "feliz"); cb(L(32), fimL(32), [Fz, 0, 0], ["aberto", "medio"]); E.etq(L(32) + .2, fimL(32), "O que os fazendeiros fizeram", "verde");
  E.plano(L(33), [Fz - 2, 3, 9], [Fz, .5, 0]); 
  E.etq(P(33, "Limparam"), fimL(33), "Terra limpa · trigo · água", "verde");
  pasta(L(34), fimL(34), 30, Fz - 5, 3.5, 3.5, 1.6, 11); E.plano(L(34), [Fz - 5, 2.5, 10], [Fz - 5, .7, 3]); E.etq(L(34) + .2, fimL(34), "Restaurante grátis · 24 horas", "amarelo"); E.plano(L(34) + 2.6, [Fz - 3.5, 1, 6.5], [Fz - 5, .8, 3.5]);
  E.mapa(L(35), fimL(35), [{ x: .18, y: .68, nome: "PERTH" }, { x: .5, y: .52, nome: "CAMPION", cor: "#f2b632", de: P(35, "Campion") - .2 }, { x: .82, y: .44, nome: "KALGOORLIE", cor: "#7a4df0", de: P(35, "Kalgoorlie") - .2 }], [[0, 1, P(35, "Campion") - .6, P(35, "Campion") + .3], [1, 2, P(35, "Kalgoorlie") - .5, P(35, "Kalgoorlie") + .3]], { titulo: "Fim de 1932 · Cinturão do Trigo" });
  grande(L(36), fimL(36), "≈ 20.000", "EMUS", "#ffd21f");
  pasta(L(37), fimL(37), 60, Fz, -6, 11, 3.5, 13); faz.slice(0, 2).forEach((b, i) => ap(b, L(37), fimL(39), Fz - 1 + i * 2.2, 2.2, Math.PI + (i - .5) * .4, "susto", "susto"));
  cb(L(37), fimL(37), [Fz, 0, -5], ["alto", "aberto", "lado"], { esc: 1.5 }); E.etq(L(37) + .2, fimL(37), "Comem · pisoteiam · derrubam cercas", "vermelho");
  E.plano(L(38), [Fz - 1, 1.2, -2], [Fz - .5, .2, -7.5]); E.etq(L(38) + .2, fimL(38), "Pelos buracos: coelhos", "laranja");
  faz.forEach((b, i) => ap(b, L(39), fimL(43), Fz - 2.4 + i * 1.6, 1.4 + (i % 2) * .4, (1.5 - i) * .2, "triste", "triste")); cb(L(39), fimL(39), [Fz, 0, 1.5], ["medio", "close"]); E.etq(L(39) + .2, fimL(39), "Desesperados", "vermelho");
  faz.forEach((b, i) => b.faz(L(40), "parado", "neutro")); E.plano(L(40), [Fz + .3, 1.6, 5], [Fz, 1.3, 1.5]); E.etq(L(40) + .1, fimL(40), "Um detalhe…", "cinza");
  sold18.forEach((b, i) => ap(b, L(41), fimL(41), X.guerra - 2.4 + i * 1.6, 1.2, (1.5 - i) * .2, "parado", "neutro")); E.plano(L(41), [X.guerra, 1.8, 6], [X.guerra, 1.2, 1]); E.etq(L(41) + .1, fimL(41), "Eram ex-soldados", "azul");
  faz.forEach(b => b.faz(L(42), "cruza", "bravo")); cb(L(42), fimL(42), [Fz, 0, 1.5], ["baixo", "close", "lado"]); E.etq(L(42) + .2, fimL(42), "Uma solução bem específica", "laranja");
  E.plano(L(43), [Q - 1.6, .8, 3.2], [Q - 1.6, .55, 1.2], { zoom: .14 }); E.etq(L(43), fimL(43), "Metralhadoras", "vermelho"); M.som(L(43), "tum", .9);
  // ================== CAP. 3 — O PEDIDO (44–60) ==================
  E.capitulo(L(44), fimL(44), 3, "O pedido");
  const MI = X.ministerio; faz.slice(0, 3).forEach((b, i) => ap(b, L(45), fimL(45), MI - 2 + i * 1.3, 2, Math.PI * .85, "parado", "neutro")); ap(pearce, L(45), fimL(47), MI + .6, -1.3, 0, "parado", "neutro");
  cb(L(45), fimL(45), [MI, 0, .5], ["aberto", "alto", "costas"], { esc: 1.3 }); E.etq(L(45) + .2, fimL(45), "Ministério da Defesa", "azul");
  E.plano(L(46), [MI + .9, 1.6, 1.6], [MI + .6, 1.5, -1.3]); E.anel(L(46) + .1, fimL(46), pearce); E.etq(L(46) + .1, fimL(46), "George Pearce · Ministro da Defesa", "laranja");
  E.plano(L(47), [MI + .7, 1.6, 1.2], [MI + .6, 1.55, -1.3], { zoom: .1 }); E.etq(L(47) + .1, fimL(47), "Guarda esse nome: Pearce", "roxo"); E.foco(L(47) + .3, fimL(47), 4);
  ap(faz[0], L(48), fimL(49), MI - .6, 1.2, -.4, "mostra", "bravo"); ap(pearce, L(48), fimL(55), MI + .6, -1.3, .3, "pensa", "neutro"); E.plano(L(48), [MI - .2, 1.5, 3.6], [MI - .6, 1.3, 1.2]); E.etq(L(48) + .2, fimL(48), "Eles viram na guerra o que ela fazia", "cinza");
  cb(L(49), fimL(49), [MI, 0, 0], ["costas", "medio"]); E.etq(L(49) + .2, fimL(49), "Pedido: metralhadoras pro Campion", "laranja");
  pearce.faz(L(50), "aponta", "feliz"); E.plano(L(50), [MI + .9, 1.6, 1.6], [MI + .6, 1.5, -1.3]); E.etq(L(50) + .1, fimL(50), "O ministro topou", "verde");
  E.papel(L(51), fimL(54), (c, w, h, t) => { E.txt("AS CONDIÇÕES", w / 2, 70, 48, "#14161c"); [["🪖", "ARMAS SÓ COM MILITARES", L(52)], ["🚂", "ESTADO PAGA O TRANSPORTE", L(53)], ["🍞", "FAZENDEIROS: COMIDA, CAMA E MUNIÇÃO", L(54)]].forEach(([e, s, a], i) => { const q = back(seg(t, a, a + .3)); if (q <= 0) return; c.save(); c.translate(90, 175 + i * 105); c.scale(q, q); E.emoji(e, 0, 0, 64); E.txt(s, 60, 2, 34, "#14161c", 800, "left"); c.restore(); }); }, { w: 920, h: 520 });
  [L(52), L(53), L(54)].forEach(t => M.som(t, "pop", .6));
  E.plano(L(55), [MI + .8, 1.55, 2], [MI + .6, 1.45, -1.3]); E.etq(L(55) + .1, fimL(55), "Por que aceitar?", "roxo");
  TROPA.forEach((b, i) => ap(b, L(56), fimL(56), Q - 1.6 + i * 1.3, 2.4, Math.PI * .1, "parado", "neutro")); E.plano(L(56), [Q - .5, 2, 6], [Q - 1, .8, 1.2]); E.etq(L(56) + .2, fimL(56), "Treino de tiro", "azul");
  ap(pearce, L(57), fimL(57), MI + .6, -.4, 0, "acena", "rindo"); E.plano(L(57), [MI + .3, 1.6, 4], [MI + .6, 1.3, -.4]); E.etq(L(57) + .2, fimL(57), "Propaganda", "laranja");
  ap(cinegr, L(58), fimL(59), Q + 4.3, 1.5, -.5, "segura", "feliz"); E.plano(L(58), [Q + 3.2, 1.6, 4.4], [Q + 4.6, 1.3, 1.2]); E.anel(L(58) + .3, fimL(58), cinegr); E.etq(L(58) + .2, fimL(58), "Cinegrafista · Fox Movietone", "amarelo");
  E.plano(L(59), [Q + 5.6, 1.6, 2.4], [Q + 5, 1.45, 1]); E.etq(L(59) + .1, fimL(59), "Ia virar filme", "amarelo");
  solo(emuH, L(60), fimL(60), fixo(Cp, .6, -.15, "alerta")); E.plano(L(60), [Cp - .1, 1.8, 2.3], [Cp, 1.75, .6], { zoom: .1 }); E.etq(L(60) + .1, fimL(60), "Só faltava combinar com os emus", "verde");
  // ================== CAP. 4 — O MAJOR (61–76) ==================
  E.capitulo(L(61), fimL(61), 4, "O major");
  ap(meredith, L(62), fimL(66), Q - .8, 1.8, .2, "parado", "neutro"); ap(meredith, L(69), fimL(69), Q - .8, 1.8, .2, "parado", "neutro"); cb(L(62), fimL(62), [Q, 0, 0], ["aberto", "alto", "lado"], { esc: 1.4 }); E.etq(L(62) + .2, fimL(62), "Artilharia Real Australiana", "azul");
  E.plano(L(63), [Q - .4, 1.6, 4.2], [Q - .8, 1.5, 1.8]); E.anel(L(63), fimL(63), meredith); E.etq(L(63) + .1, fimL(63), "Major Meredith", "laranja");
  E.papel(L(64), fimL(64), (c, w, h, t) => { E.txt("NOME COMPLETO", w / 2, 70, 40, "#5a5f69", 800); ["GWYNYDD", "PURVES", "WYNNE-AUBREY", "MEREDITH"].forEach((s, i) => { const q = back(seg(t, L(64) + .3 + i * .5, L(64) + .6 + i * .5)); if (q <= 0) return; c.save(); c.translate(w / 2, 150 + i * 80); c.scale(q, q); E.txt(s, 0, 0, 62, i === 3 ? "#b3242b" : "#14161c"); c.restore(); }); }, { w: 820, h: 480 });
  meredith.faz(L(65), "ombros", "rindo"); E.plano(L(65), [Q - .5, 1.55, 3.4], [Q - .8, 1.5, 1.8], { zoom: .12 }); E.etq(L(65) + .1, fimL(65), "Sim, o nome inteiro", "amarelo");
  [[L(66), fimL(66)], [L(69), fimL(69)]].forEach(([a, b]) => { ap(mcm, a, b, Q + .6, 2.1, -.2, "parado", "neutro"); ap(ohal, a, b, Q + 1.9, 1.8, -.4, "parado", "neutro"); }); meredith.faz(L(66), "parado", "neutro"); E.plano(L(66), [Q + .6, 1.7, 6.5], [Q + .6, 1.2, 1.8]); E.rotulo(P(66, "McMurray") - .2, fimL(66), mcm.cab, "Sargento McMurray", { dy: .7, lado: -1, cor: "verde" }); E.rotulo(P(66, "OHalloran") - .3, fimL(66), ohal.cab, "Soldado O'Halloran", { dy: .7, cor: "azul" });
  E.plano(L(67), [Q + 1.5, 1.6, 6.5], [Q + .6, .5, 1]); E.rotulo(L(67) + .3, fimL(67), gun2, "2 metralhadoras Lewis", { dy: .7, lado: -1, cor: "vermelho" }); E.rotulo(P(67, "dez") - .1, fimL(67), caixotes[2], "10.000 balas", { dy: .4, cor: "amarelo" });
  E.tela(L(68), fimL(68), (c, t) => { const a = back(seg(t, L(68) + .1, L(68) + .4)), b = back(seg(t, P(68, "contra") - .1, P(68, "contra") + .2)); c.save(); c.translate(W * .27, H * .5); c.scale(a, a); E.txt("3 HOMENS", 0, -50, 80, "#fff"); E.txt("2 METRALHADORAS", 0, 50, 60, "#c9ced6"); c.restore(); E.txt("×", W / 2, H * .5, 120, "#f2b632"); if (b > 0) { c.save(); c.translate(W * .74, H * .5); c.scale(b, b); E.txt("20.000", 0, -50, 110, "#ffd21f"); E.txt("AVES", 0, 50, 60, "#c9ced6"); c.restore(); } });
  meredith.faz(L(69), "comemora", "rindo"); mcm.faz(L(69), "comemora", "feliz"); cb(L(69), fimL(69), [Q + .5, 0, 1.9], ["medio", "baixo"]); E.etq(L(69) + .1, fimL(69), "Não tinha como dar errado", "verde");
  E.tela(L(70), fimL(70), (c, t) => { E.txt("OUTUBRO", W / 2, H * .4, 140, "#fff"); E.txt("1932", W / 2, H * .6, 80, "#f2b632"); });
  TROPA.forEach((b, i) => ap(b, L(71), fimL(74), Q - 1.6 + i * 1.3, 2.2, (1 - i) * .3, "triste", "triste")); cb(L(71), fimL(71), [Q, 0, 2], ["aberto", "medio"]); E.etq(L(71) + .1, fimL(71), "Mas choveu", "azul"); M.som(L(71), "trovao", .7);
  pasta(L(72), fimL(72), 60, Cp, -4, 13, 6, 21); E.plano(L(72), [Cp, 13, 14], [Cp, 0, -4]); E.etq(L(72) + .2, fimL(72), "Emus espalhados", "laranja");
  E.plano(L(73), [Q - .2, 1.6, 5.5], [Q - .3, 1.2, 2.2]); E.etq(L(73) + .1, fimL(73), "Guerra adiada", "vermelho");
  meredith.faz(L(74), "ombros", "neutro"); E.plano(L(74), [Q - 1.3, 1.6, 4], [Q - 1.6, 1.5, 2.2], { zoom: .1 }); E.etq(L(74) + .1, fimL(74), "Pela chuva", "amarelo");
  ap(meredith, L(75), fimL(76), Cp + 2, 2, -.4, "parado", "neutro"); ap(mcm, L(75), fimL(76), Cp + 3.2, 2.3, -.5, "parado", "neutro"); ap(ohal, L(75), fimL(76), Cp + 4.3, 1.9, -.7, "parado", "neutro");
  const TRK = [[L(75), fimL(76), t => [Cp + 6 - Math.max(0, 1 - (t - L(75)) / 3) * 12, 0, 1]]];
  E.plano(L(75), [Cp - 4, 3, 10], [Cp + 2, 1, 1]); E.etq(L(75) + .2, fimL(75), "2 de novembro de 1932 · Campion", "azul"); cb(L(76), fimL(76), [Cp + 3, 0, 2], ["medio", "lado"]); E.etq(L(76) + .2, fimL(76), "Não ia ser fácil", "vermelho");
  // ================== CAP. 5 — PRIMEIRO CONTATO (77–92) ==================
  E.capitulo(L(77), fimL(77), 5, "Primeiro contato");
  TROPA.forEach((b, i) => ap(b, L(78), fimL(83), Cp - 1 + i * 1.4, 4, Math.PI + (i - 1) * .2, "parado", "neutro")); meredith.faz(L(78), "aponta", "neutro");
  pasta(L(78), fimL(79), 25, Cp, -9, 4, 1.5, 31); E.plano(L(78), [Cp + .5, 1.8, 7.5], [Cp, .8, -8]); E.etq(L(78) + .2, fimL(78), "Um bando de ~50 emus", "laranja");
  E.plano(L(79), [Cp - 3, 1.2, 5], [Cp, .9, -8]); E.etq(L(79) + .1, fimL(79), "Fora do alcance", "vermelho");
  faz.slice(0, 2).forEach((b, i) => { ap(b, L(80), fimL(80), Cp - 4 + i * 8, -12, 0, "acena", "bravo"); b.vai(L(80) + .2, Cp - 2 + i * 4, -9, 4); });
  voo(L(80), fimL(81), 25, (t, i) => { const [x, z] = base(Cp, -9, 4, 1.5, 31)(i); const u = (t - L(80)) * .7; return [x, z + u, 0, "anda"]; }); E.plano(L(80), [Cp + 7, 4, 2], [Cp, .5, -8]); E.etq(L(80) + .2, fimL(80), "Empurrando o bando pra tropa", "verde");
  E.plano(L(81), [Cp, 1.4, 1], [Cp, 1, -6]); E.etq(L(81) + .1, fimL(81), "E aí…", "roxo");
  [[1, 0], [.7, .7], [-.7, .7], [-1, 0], [.5, -1], [-.5, -1], [0, -1], [1, -.5]].forEach(([dx, dz], g) => foge(L(82), fimL(83), 3, Cp + dx * .8, -6 + dz * .8, .6, .6, dx, dz, 5, g * 7)); E.plano(L(82), [Cp, 16, 4], [Cp, 0, -6]); E.etq(L(82) + .2, fimL(82), "Grupos pequenos · cada um pra um lado", "laranja");
  E.plano(L(83), [Cp - 1, 1.6, 6.5], [Cp, 1, -3]); E.etq(L(83) + .1, fimL(83), "1 bando vira 10", "amarelo");
  ap(servo, L(84), fimL(84), Q + 4, 1, .2, "mostra", "feliz"); E.plano(L(84), [Q + 4.4, 1.6, 4], [Q + 4, 1.4, 1]); E.etq(L(84) + .2, P(84, "escreveu"), "Dominic Serventy · ornitólogo", "verde");
  citacao(P(84, "escreveu"), fimL(84), "O COMANDO DOS EMUS ORDENOU", "TÁTICAS DE GUERRILHA", "— Dominic Serventy, ornitólogo");
  solo(emuH, L(85), fimL(86), fixo(Cp, .6, 0, "parado")); E.plano(L(85), [Cp + .3, 1.6, 3], [Cp, 1.5, .6]); E.etq(L(85) + .1, fimL(85), "Era piada, claro", "cinza");
  E.plano(L(86), [Cp + .05, 1.85, 1.7], [Cp, 1.82, .6], { zoom: .16 }); E.etq(L(86), fimL(86), "Ou tem?", "roxo"); M.som(L(86), "susto", .5);
  TROPA.forEach((b, i) => ap(b, L(87), fimL(88), Cp - 1 + i * 1.4, 4, Math.PI, "pensa", "neutro")); E.plano(L(87), [Cp + .6, 1.6, 1.4], [Cp, 1.3, 4]); E.etq(L(87) + .1, fimL(87), "Uma coisa estranha", "roxo");
  pasta(L(88), L(90) + .6, 20, Cp + 1, -5, 4, 2, 41); foge(L(90) + .6, fimL(91), 20, Cp + 1, -5, 4, 2, 1, -1, 6, 41); solo(lider, L(88), fimL(91), t => [Cp - 1, -2.5, .3, t > L(90) ? "alerta" : "alerta"]);
  E.plano(L(88), [Cp + 2, 2, 5], [Cp, 1.2, -3]); E.etq(L(88) + .2, fimL(88), "Cada bando tinha um líder", "laranja");
  E.plano(L(89), [Cp - .3, 1.3, 1.5], [Cp - 1, 1.6, -2.5]); E.rotulo(L(89) + .3, fimL(89), lider.cab, "Sentinela · ~1,8 m", { dy: .2, cor: "vermelho" });
  E.plano(L(90), [Cp - 1.2, 1.9, .2], [Cp - 1, 1.9, -2.5], { zoom: .1 }); E.etq(L(90) + .1, fimL(90), "Alarme!", "vermelho"); M.som(L(90) + .4, "susto", .6);
  E.plano(L(91), [Cp + 4, 3, 6], [Cp, .8, -4]); E.etq(L(91) + .1, fimL(91), "Os emus tinham sentinela", "amarelo");
  ap(meredith, L(92), fimL(92), Q - .8, 1.8, .2, "pensa", "neutro"); E.plano(L(92), [Q - .4, 1.6, 4], [Q - .8, 1.5, 1.8]); E.etq(L(92) + .1, fimL(92), "Precisava de uma emboscada", "laranja");
  // ================== CAP. 6 — A REPRESA (93–108) ==================
  E.capitulo(L(93), fimL(93), 6, "A represa");
  TROPA.forEach((b, i) => ap(b, L(94), fimL(106), R - 1.6 + i * 1.3, 4.2, Math.PI, "parado", "neutro")); 
  cb(L(94), fimL(94), [R, 0, 0], ["alto", "aberto", "lado"], { esc: 1.5 }); E.etq(L(94) + .2, fimL(94), "4 de novembro · represa", "azul");
  E.plano(L(95), [R - .3, 1.55, 6.5], [R - .3, 1.4, 4.2]); TROPA.forEach(b => b.gira(L(95), Math.PI - .2)); E.etq(L(95) + .1, fimL(95), "Esperaram", "cinza");
  E.plano(L(96), [R + 1.4, 1.5, 5.6], [R + 1, 1.4, 4.2], { zoom: .1 }); E.etq(L(96), fimL(96), "Quietos", "cinza");
  voo(L(97), fimL(100), 64, (t, i) => { const [x, z] = base(R, -5, 9, 3.5, 51)(i); const u = Math.min(1, (t - L(97)) / 3); return [x, z - (1 - u) * 14, 0, u < 1 ? "anda" : (i % 3 ? "bica" : "alerta")]; });
  E.plano(L(97), [R + .5, 1.7, 7], [R, 1, -6]); E.etq(L(97) + .2, fimL(97), "Até que veio o bando", "laranja");
  E.plano(L(98), [R, 14, 12], [R, 0, -5]); E.etq(P(98, "Eram", 1), fimL(98), "Mais de mil emus", "vermelho");
  E.plano(L(99), [R - 5, 1.2, 1], [R, .9, -4.5]); E.etq(L(99) + .1, fimL(99), "Bem de perto", "amarelo");
  meredith.faz(L(100), "comemora", "rindo"); E.plano(L(100), [R - 1.3, 1.6, 6.4], [R - 1.6, 1.5, 4.2]); E.etq(L(100) + .1, fimL(100), "O plano perfeito", "verde");
  const flash = add(bola(.12, 1), new THREE.MeshBasicMaterial({ color: "#ffd27a" }), R - .4, .55, 2.5); passo(t => flash.visible = t >= L(101) && t < fimL(102) && Math.sin(t * 60) > .3);
  mcm.faz(L(101), "segura", "bravo"); meredith.faz(L(101), "aponta", "bravo"); E.plano(L(101), [R + .8, 2.6, -1.2], [R - .4, 1, 4]); E.etq(L(101) + .1, fimL(101), "Fogo!", "vermelho");
  E.plano(L(102), [R + 2, 1.6, 6], [R - .3, .8, 3]); E.etq(L(102) + .1, fimL(102), "Umas 12 aves depois…", "cinza");
  mcm.faz(L(103), "susto", "susto"); meredith.faz(L(103), "susto", "susto"); E.plano(L(103), [R - 1.2, 2.4, -.6], [R - .4, .9, 4], { zoom: .1, tremor: .02 }); E.rotulo(L(103) + .2, fimL(103), gunR, "Travou", { dy: .65, cor: "vermelho" }); E.etq(L(103), fimL(103), "A metralhadora travou", "vermelho"); M.som(L(103) + .1, "erro", .8);
  foge(L(104), fimL(106), 64, R, -5, 9, 3.5, 0, -1, 7, 51); E.plano(L(104), [R + 7, 2.6, 5], [R, 1, -4]); E.etq(L(104) + .2, fimL(104), "O que um emu faz de melhor…", "laranja");
  E.plano(L(105), [R + 3, 4, 2], [R, .5, -14], { zoom: .12 }); E.etq(L(105), fimL(105), "Correu", "amarelo");
  TROPA.forEach(b => b.faz(L(106), "ombros", "triste")); E.plano(L(106), [R - .4, 1.4, 8], [R - .4, 1, 3]); E.etq(L(106) + .2, fimL(106), "Quase mil emus sumindo no horizonte", "cinza");
  ap(meredith, L(107), fimL(108), Q - .8, 1.8, .2, "cruza", "bravo"); E.plano(L(107), [Q - .4, 1.6, 4], [Q - .8, 1.5, 1.8]); E.etq(L(107) + .1, fimL(107), "O major não desistiu", "laranja");
  meredith.faz(L(108), "aponta", "rindo"); E.plano(L(108), [Q - .6, 1.6, 3.2], [Q - .8, 1.55, 1.8], { zoom: .12 }); E.etq(L(108) + .1, fimL(108), "Uma ideia genial", "amarelo");
  // ================== CAP. 7 — O CAMINHÃO (109–119) ==================
  E.capitulo(L(109), fimL(109), 7, "O caminhão");
  E.plano(L(110), [Q - 5, 1.8, 5.5], [Q - 7, 1, 1.5]); E.etq(L(110) + .2, fimL(110), "Atrás deles de caminhão", "laranja"); ap(meredith, L(110), fimL(110), Q - 4.6, 2.2, -.6, "aponta", "feliz");
  E.plano(L(111), [Q - 8, 2.6, 4], [Q - 7.5, 1, 1.5]); E.rotulo(L(111) + .3, fimL(111), caminhao.children[caminhao.children.length - 1], "Metralhadora no caminhão", { dy: .7, cor: "vermelho" });
  const T0 = L(112), T1 = fimL(118), ES = X.estrada, xC = t => ES - 24 + (t - T0) * 1.9;
  TRK.push([L(110), fimL(111), () => [Q - 7, 0, 1.5]], [T0, T1, t => [xC(t), Math.abs(Math.sin(t * 9)) * .08, 0]]);
  passo(t => { const j = TRK.find(([a, b]) => t >= a && t < b); if (j) { const [x, y, z] = j[2](t); caminhao.position.set(x, y, z); caminhao.rotation.z = j === TRK[TRK.length - 1] ? Math.sin(t * 7) * .04 : 0; caminhao.rotation.y = 0; } else { caminhao.position.set(Q - 7, 0, 1.5); caminhao.rotation.z = 0; } });
  ap(mcm, T0, T1, xC(T0) - .9, 0, Math.PI / 2, "segura", "bravo"); mcm.vai(T0 + .02, xC(T1) - .9, 0, T1 - T0 - .04); const mcmY = passo(t => { if (t >= T0 && t < T1) { mcm.g.position.x = xC(t) - .9; mcm.g.position.y = .55 + Math.abs(Math.sin(t * 9)) * .08; } });
  voo(T0, T1, 14, (t, i) => { const v = 2.05, x0 = xC(T0) + 4.5 + rnd(i + 61) * 3.5, u = (t - T0); return [x0 + u * v + Math.sin(u * 2 + i) * .4, Math.sin(u * 1.6 + i * 1.3) * 1.6, Math.PI / 2 - Math.cos(u * 1.6 + i * 1.3) * .5, "corre"]; });
  const segue = t => [xC(t) + 4.5, 0, 0];
  E.plano(L(112), [ES - 30, 6, 12], [ES - 20, .5, 0]); E.etq(L(112) + .2, fimL(112), "Imagina a cena", "roxo");
  cb(L(113), fimL(114), segue, ["lado", "aberto", "baixo", "medio", "alto"], { passo: 2.6, esc: 1.4 }); E.etq(L(113) + .1, fimL(113), "Estrada de terra, cheia de buraco", "laranja"); E.etq(P(114, "zigue-zague") - .2, fimL(114), "Emus em zigue-zague", "amarelo");
  E.plano(L(115), [xC(L(115)) + 1, 2.5, 6], [xC(L(115)) + 4, .8, 0]); E.etq(L(115) + .1, fimL(115), "Resultado?", "roxo");
  cb(L(116), fimL(117), segue, ["aberto", "lado", "baixo"], { passo: 2.8, esc: 1.5 }); E.etq(L(116) + .2, fimL(116), "Não conseguiu alcançar", "vermelho"); E.etq(L(117) + .2, fimL(117), "Mirar: praticamente impossível", "vermelho");
  E.plano(L(118), [xC(L(118)) + 14, 1, 3], [xC(L(118)) + 6, 1, 0]); E.etq(L(118) + .1, fimL(118), "Perdeu a corrida pra um pássaro", "amarelo");
  E.papel(L(119), fimL(119), (c, w, h, t) => { E.txt("JORNAIS · NOVEMBRO DE 1932", w / 2, 60, 34, "#5a5f69", 800); c.fillStyle = "#14161c"; c.fillRect(40, 95, w - 80, 6); E.txt("A GUERRA DOS EMUS", w / 2, 175, 64, "#14161c"); E.txt("ESTÁ PERDENDO PRAS AVES?", w / 2, 250, 46, "#b3242b"); c.fillStyle = "#c9ced6"; for (let i = 0; i < 5; i++) c.fillRect(60, 300 + i * 26, w - 120, 12); }, { w: 860, h: 470, cor: "#f2efe6" });
  // ================== CAP. 8 — A PRIMEIRA RETIRADA (120–134) ==================
  E.capitulo(L(120), fimL(120), 8, "A primeira retirada");
  E.papel(L(121), fimL(122), (c, w, h, t) => { ["NOTÍCIA", "NOTÍCIA", "NOTÍCIA"].forEach((s, i) => { const q = back(seg(t, L(121) + i * .5, L(121) + .3 + i * .5)); if (q <= 0) return; c.save(); c.translate(w * (.22 + i * .28), h * .5 + (i % 2) * 30); c.rotate((i - 1) * .08); c.scale(q, q); c.fillStyle = "#fff"; c.fillRect(-120, -160, 240, 320); c.fillStyle = "#14161c"; c.fillRect(-100, -140, 200, 30); E.txt("🐦", 0, -40, 80); c.fillStyle = "#c9ced6"; for (let k = 0; k < 4; k++) c.fillRect(-100, 40 + k * 26, 200, 12); c.restore(); }); E.txt("O GOVERNO NÃO GOSTOU", w / 2, h - 50, 40, "#b3242b"); }, { w: 900, h: 520, cor: "#e9e4d6" });
  grande(L(123), fimL(123), "≈ 2.500 BALAS", "disparadas até ali", "#ffd21f");
  E.tela(L(124), fimL(125), (c, t) => { E.txt("EMUS ABATIDOS", W / 2, H * .25, 60, "#f2b632"); const q = back(seg(t, P(125, "cinquenta") - .2, P(125, "cinquenta") + .1)); if (q > 0) { c.save(); c.translate(W / 2, H * .52); c.scale(q, q); E.txt("DE 50 A ALGUMAS CENTENAS", 0, 0, 84, "#fff"); c.restore(); E.txt("depende de quem contava", W / 2, H * .68, 44, "#c9ced6", 800); } else E.txt("?", W / 2, H * .52, 160, "#fff"); });
  const PL = X.parlamento; deps.forEach((b, i) => ap(b, L(126), fimL(129), PL - 2.5 + (i % 3) * 2.2, i < 3 ? .1 : -3.3, i < 3 ? Math.PI : 0, "comemora", "rindo"));
  cb(L(126), fimL(126), [PL, 0, -1.5], ["alto", "aberto", "lado"], { esc: 1.6 }); E.etq(L(126) + .2, fimL(126), "No parlamento: piada", "laranja");
  deps[1].faz(L(127), "aponta", "rindo"); E.plano(L(127), [PL - .3, 1.8, 3.6], [PL - .3, 1.4, .1]); E.etq(L(127) + .2, P(127, "eram"), "Segundo relatos…", "cinza");
  E.papel(P(127, "eram"), fimL(127), (c, w, h, t) => { E.emoji("🏅", w / 2, h * .38, 150, Math.sin(t * 3) * .1); E.txt("“A MEDALHA É DOS EMUS:", w / 2, h * .7, 40, "#14161c"); E.txt("VENCERAM TODOS OS ROUNDS”", w / 2, h * .84, 40, "#b3242b"); }, { w: 820, h: 480 });
  ap(pearce, L(128), fimL(129), PL - 3.6, -.5, .15, "parado", "triste"); E.plano(L(128), [PL - 3.2, 1.65, 2.8], [PL - 3.6, 1.5, -.5]); E.anel(L(128) + .2, fimL(128), pearce); E.etq(L(128) + .2, fimL(128), "Lembra dele? George Pearce", "roxo");
  E.plano(L(129), [PL - 3.45, 1.6, 1.5], [PL - 3.6, 1.55, -.5], { zoom: .12 }); E.etq(L(129), fimL(129) + .6, "Ministro da Guerra do Emu", "vermelho", { tam: 56 }); M.som(L(129), "tum", .9);
  TROPA.forEach((b, i) => ap(b, L(130), fimL(132), Q - 1.6 + i * 1.3, 2.4, (1 - i) * .2, "triste", "triste"));
  E.plano(L(130), [Q - 4, 2.4, 9], [Q - 2, 1, 1.5]); E.etq(L(130) + .2, fimL(130), "8 de novembro · tropa mandada de volta", "azul");
  cb(L(131), fimL(131), [Q, 0, 2.4], ["medio", "lado"]); E.etq(L(131) + .1, fimL(131), "Nenhum ferido", "verde");
  E.plano(L(132), [Q - .3, 1.55, 3.6], [Q - .3, 1.45, 2.4], { zoom: .12 }); E.etq(L(132) + .1, fimL(132), "A não ser o orgulho", "amarelo");
  E.tela(L(133), fimL(133), (c, t, k) => { c.globalAlpha = k; E.txt("FIM DA GUERRA?", W / 2, H * .5, 120, "#fff"); c.globalAlpha = 1; });
  pasta(L(134), fimL(134), 50, Fz, -5, 11, 4, 71); E.plano(L(134), [Fz, 9, 12], [Fz, 0, -4]); E.etq(L(134), fimL(134), "Errado", "vermelho"); M.som(L(134), "erro", .6);
  // ================== CAP. 9 — A VOLTA (135–149) ==================
  E.capitulo(L(135), fimL(135), 9, "A volta");
  pasta(L(136), fimL(137), 55, Fz, -3, 11, 4, 81); cb(L(136), fimL(137), [Fz, 0, -2], ["alto", "lado", "aberto", "medio"], { esc: 1.5 }); E.etq(L(136) + .2, fimL(136), "Os emus continuaram comendo", "laranja"); E.etq(L(137) + .2, fimL(137), "Verão: só piorando", "vermelho");
  faz.slice(0, 3).forEach((b, i) => ap(b, L(138), fimL(139), MI - 2 + i * 1.3, 2, Math.PI * .85, "mostra", "bravo")); ap(pearce, L(138), fimL(140), MI + .6, -1.3, 0, "pensa", "neutro");
  cb(L(138), fimL(139), [MI, 0, .5], ["costas", "aberto", "medio"], { esc: 1.2 }); E.etq(L(138) + .2, fimL(138), "Pediram de novo", "laranja"); E.etq(L(139) + .2, fimL(139), "O estado apoiou", "azul");
  pearce.faz(L(140), "ombros", "neutro"); E.plano(L(140), [MI + .9, 1.6, 1.8], [MI + .6, 1.5, -1.3]); E.etq(L(140) + .1, fimL(140), "12 de novembro · aprovado", "verde");
  ap(meredith, L(141), fimL(144), Cp + 1, 2, -.3, "cruza", "feliz"); cb(L(141), fimL(141), [Cp + 1, 0, 2], ["aberto", "medio"]); E.etq(L(141) + .2, fimL(141), "13 de novembro · o major voltou", "azul");
  E.plano(L(142), [Cp + 1.4, 1.6, 4.3], [Cp + 1, 1.5, 2]); E.etq(L(142) + .1, fimL(142), "Aprendeu a lição", "verde");
  ap(meredith, L(143), fimL(144), R - .5, 4.2, Math.PI, "pensa", "neutro"); ap(ohal, L(143), fimL(144), R + .8, 4.4, Math.PI, "parado", "neutro"); pasta(L(143), fimL(144), 20, R, -5, 4, 2, 91);
  cb(L(143), fimL(143), [R, 0, 1], ["lado", "alto", "aberto"], { esc: 1.3 }); E.etq(L(143) + .2, fimL(143), "Esperar onde os emus comem e bebem", "laranja");
  E.plano(L(144), [R + .4, 1.5, 6.6], [R, 1.3, 4]); E.etq(L(144) + .1, fimL(144), "Funcionou melhor", "verde");
  grande(L(145), fimL(145), "≈ 100", "EMUS POR SEMANA · COMEÇO DE DEZEMBRO", "#fff");
  E.tela(L(146), fimL(148), (c, t) => { E.txt("A CONTA", W / 2, H * .15, 56, "#f2b632"); [["20.000 EMUS", L(147)], ["÷ 100 POR SEMANA", L(147) + 1], ["= 200 SEMANAS", L(148)], ["≈ 4 ANOS", P(148, "quatro") - .1, "#ffd21f"]].forEach(([s, a, cor = "#fff"], i) => { const q = back(seg(t, a - .1, a + .2)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.32 + i * .16)); c.scale(q, q); E.txt(s, 0, 0, i === 3 ? 96 : 70, cor); c.restore(); }); if (t < L(147)) E.txt("PARECE MUITO?", W / 2, H * .5, 90, "#fff"); });
  ap(meredith, L(149), fimL(149), Q + .2, 1, .3, "segura", "neutro"); E.plano(L(149), [Q + .6, 1.6, 3.6], [Q + .2, 1.3, 1]); E.etq(L(149) + .2, fimL(149), "As frases que viraram lenda", "amarelo");
  // ================== CAP. 10 — AS FRASES DO MAJOR (150–162) ==================
  E.capitulo(L(150), fimL(150), 10, "As frases do major");
  ap(meredith, L(151), fimL(152), Cp - .5, 1.6, .3, "susto", "susto"); pasta(L(151), fimL(152), 20, Cp, -5, 6, 2, 101);
  E.plano(L(151), [Cp - .2, 1.6, 4], [Cp - .5, 1.5, 1.6]); E.etq(L(151) + .1, fimL(151), "Impressionado com o inimigo", "laranja");
  meredith.faz(L(152), "mostra", "feliz"); E.plano(L(152), [Cp + 3, 1.4, 4], [Cp - .5, 1.3, 1.6]); E.etq(L(152) + .1, fimL(152), "E não escondeu", "verde");
  citacao(L(153), fimL(153), "ENFRENTAM METRALHADORAS COM A", "INVULNERABILIDADE DE TANQUES", "— major Meredith");
  citacao(L(154), fimL(154), "SÃO COMO OS ZULUS:", "NEM AS BALAS CONSEGUEM PARAR", "— major Meredith");
  citacao(L(155), fimL(156), "COM A RESISTÊNCIA DESSES PÁSSAROS,", "ENFRENTARIA QUALQUER EXÉRCITO", "— major Meredith, segundo relatos");
  ap(meredith, L(157), fimL(159), Q + .2, 1, .3, "segura", "neutro"); solo(emuB, L(159), fimL(159), fixo(Q + 1.6, 1.2, -.6, "alerta"));
  E.plano(L(157), [Q + 1, 1.7, 4.5], [Q + .2, 1.2, 1]); E.etq(L(157) + .1, fimL(157), "Pensa bem nisso", "roxo");
  E.plano(L(158), [Q - 1, 1.5, 3.5], [Q + .2, 1.3, 1]); E.etq(L(158) + .2, fimL(158), "Relatório oficial elogiando o adversário", "cinza");
  E.plano(L(159), [Q + .9, 1.6, 4.6], [Q + .9, 1.3, 1]); E.etq(L(159) + .1, fimL(159), "E o adversário era um pássaro", "amarelo");
  E.tela(L(160), fimL(160), (c, t) => { E.txt("10 DE DEZEMBRO", W / 2, H * .42, 120, "#fff"); E.txt("1932 · O MAJOR É CHAMADO DE VOLTA", W / 2, H * .6, 52, "#f2b632", 800); });
  TROPA.forEach((b, i) => ap(b, L(161), fimL(162), Q - 1.6 + i * 1.3, 2.4, .2, "parado", "neutro")); E.plano(L(161), [Q - 5, 3, 10], [Q - 2, 1, 1]); E.etq(L(161) + .2, fimL(161), "Fim da Guerra do Emu", "vermelho");
  E.plano(L(162), [Q, 2, 6], [Q, 1.2, 2.4]); E.etq(L(162) + .1, fimL(162), "Hora do placar", "amarelo");
  // ================== CAP. 11 — O PLACAR (163–173) ==================
  E.capitulo(L(163), fimL(163), 11, "O placar");
  E.tela(L(164), fimL(168), (c, t) => { E.txt("RELATÓRIO DO MAJOR", W / 2, H * .13, 52, "#f2b632"); [["986 EMUS ABATIDOS", L(164) + .4, "#fff"], ["9.860 BALAS", L(165) + .2, "#fff"], ["= 10 BALAS POR AVE", L(166) + .1, "#ffd21f"], ["+ 2.500 FERIDOS? (NÚMERO DUVIDOSO)", L(167) + .3, "#c9ced6"]].forEach(([s, a, cor], i) => { const q = back(seg(t, a - .1, a + .2)); if (q <= 0) return; c.save(); c.translate(W / 2, H * (.3 + i * .16)); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.07)"; M.rr(c, -700, -54, 1400, 108, 22); c.fill(); E.txt(s, 0, 4, M.aux.cabe(s, 70, 1320, 900), cor); c.restore(); }); if (t > L(168)) { const q = back(seg(t, L(168), L(168) + .3)); c.save(); c.translate(W * .78, H * .78); c.rotate(-.12); c.scale(q, q); c.strokeStyle = "#ee3148"; c.lineWidth = 9; M.rr(c, -220, -50, 440, 100, 14); c.stroke(); E.txt("INFLADO?", 0, 4, 60, "#ee3148"); c.restore(); } });
  [L(165), L(166), L(167)].forEach(t => M.som(t + .2, "etiqueta", .5)); M.som(L(168) + .05, "selo", .7);
  grande(L(169), fimL(170), "≈ 20.000", "DO OUTRO LADO DO PLACAR", "#ffd21f");
  pasta(L(171), fimL(172), 64, Cp, -5, 12, 5, 111); cb(L(171), fimL(172), [Cp, 0, -4], ["alto", "aberto", "baixo"], { esc: 1.6 }); E.etq(L(171) + .2, fimL(171), "Quase todos continuaram lá", "laranja"); E.etq(L(172) + .1, fimL(172), "Comendo trigo", "amarelo");
  solo(emuH, L(173), fimL(173), fixo(Cp, .6, .1, "bica")); E.plano(L(173), [Cp + .6, 1.4, 3.6], [Cp, 1, .6]); E.etq(L(173) + .1, fimL(173), "Então o que resolveu?", "roxo");
  // ================== CAP. 12 — O QUE RESOLVEU DE VERDADE (174–188) ==================
  E.capitulo(L(174), fimL(174), 12, "O que resolveu de verdade");
  E.tela(L(175), fimL(178), (c, t) => { E.txt("NOVOS PEDIDOS DE EXÉRCITO", W / 2, H * .14, 54, "#f2b632"); [["1934", L(175) + .5], ["1943", L(176) + .4], ["1948", L(177) + .4]].forEach(([s, a], i) => { const q = back(seg(t, a - .1, a + .2)); if (q <= 0) return; const x = W * (.25 + i * .25); c.save(); c.translate(x, H * .48); c.scale(q, q); c.fillStyle = "rgba(255,255,255,.08)"; M.rr(c, -170, -110, 340, 220, 26); c.fill(); E.txt(s, 0, 4, 100, "#fff"); c.restore(); if (t > L(178) + i * .25) { const z = back(seg(t, L(178) + i * .25, L(178) + i * .25 + .3)); c.save(); c.translate(x, H * .74); c.rotate(-.1); c.scale(z, z); c.strokeStyle = "#ee3148"; c.lineWidth = 8; M.rr(c, -140, -40, 280, 80, 12); c.stroke(); E.txt("NEGADO", 0, 4, 50, "#ee3148"); c.restore(); } }); });
  [0, 1, 2].forEach(i => M.som(L(178) + i * .25, "selo", .5));
  ap(faz[0], L(179), fimL(181), X.cerca + 7, 2, -.3, "pensa", "neutro"); ap(faz[1], L(180), fimL(181), X.cerca + 9, 2.2, -.5, "segura", "feliz");
  E.plano(L(179), [X.cerca + 7.5, 1.6, 5], [X.cerca + 7, 1.3, 2]); E.etq(L(179) + .2, fimL(179), "Menos cinematográfica", "cinza");
  E.plano(L(180), [X.cerca + 6, 1.8, 5.5], [X.cerca + 8, 1.2, 1.5]); E.etq(L(180) + .1, fimL(180), "1. Recompensa", "verde");
  faz[0].faz(L(181), "mostra", "feliz"); E.plano(L(181), [X.cerca + 8.5, 1.6, 4.4], [X.cerca + 8.3, 1.3, 1.5]); E.etq(L(181) + .2, fimL(181), "Um valor por emu", "verde"); M.som(P(181, "valor"), "moeda", .7);
  grande(L(182), fimL(182), "57.034", "RECOMPENSAS EM 6 MESES DE 1934", "#3ddc6f");
  E.tela(L(183), fimL(183), (c, t) => { E.txt("COMPARANDO", W / 2, H * .14, 54, "#f2b632"); const q = io(seg(t, L(183) + .2, L(183) + 1.6)); const bars = [["EXÉRCITO", 986, "#c9ced6"], ["RECOMPENSAS", 57034, "#3ddc6f"]]; bars.forEach(([s, v, cor], i) => { const y = H * (.38 + i * .24), w = (W * .55) * (v / 57034) * q + 8; E.txt(s, W * .2, y, 46, "#fff", 900, "right"); c.fillStyle = cor; M.rr(c, W * .23, y - 40, w, 80, 14); c.fill(); E.txt(v.toLocaleString("pt-BR"), W * .23 + w + 20, y, 46, cor, 900, "left"); }); });
  pasta(L(184), fimL(187), 40, X.cerca, -6, 11, 3, 121); faz.slice(0, 2).forEach((b, i) => ap(b, L(184), fimL(187), X.cerca - 2 + i * 3, 1.5, (i - .5) * .5, "parado", "feliz"));
  cb(L(184), fimL(185), [X.cerca, 0, -1], ["aberto", "alto", "lado", "baixo"], { esc: 1.5 }); E.etq(L(184) + .2, fimL(184), "2. As cercas", "verde"); E.etq(L(185) + .2, fimL(185), "Cercas reforçadas", "azul");
  E.plano(L(186), [X.cerca + 4.5, 1.2, .6], [X.cerca + 2, 1, -4]); E.etq(L(186) + .1, fimL(186), "Não foi a metralhadora", "cinza");
  faz.slice(0, 2).forEach(b => b.faz(L(187), "comemora", "rindo")); E.plano(L(187), [X.cerca - .5, 1.6, 6], [X.cerca, 1, -1]); E.etq(L(187), fimL(187) + .4, "Foi a cerca", "verde"); M.som(L(187), "vitoria", .5);
  E.tela(L(188), fimL(188), (c, t, k) => { c.globalAlpha = k; E.txt("MAIS UMA COISA…", W / 2, H * .5, 100, "#fff"); c.globalAlpha = 1; });
  // ================== CAP. 13 — A PALAVRA EM PORTUGUÊS (189–197) ==================
  E.capitulo(L(189), fimL(189), 13, "A palavra em português");
  lista(L(190), fimL(191), "LEMBRA DA PERGUNTA 3?", [["O QUE O PORTUGUÊS TEM A VER?", L(190) + .4, "#ffd21f"]], { y0: .5 });
  E.papel(L(192), fimL(193), (c, w, h, t) => { E.txt("DICIONÁRIO", w / 2, 60, 34, "#5a5f69", 800); E.txt("emu", w / 2, 160, 110, "#14161c"); const q = back(seg(t, P(193, "ema") - .2, P(193, "ema") + .1)); E.txt("origem: português", w / 2, 270, 42, "#14161c", 800); if (q > 0) { c.save(); c.translate(w / 2, 380); c.scale(q, q); E.txt("← EMA", 0, 0, 90, "#22b35e"); c.restore(); } }, { w: 760, h: 480 });
  E.mapa(L(194), fimL(194), [{ x: .32, y: .26, nome: "PORTUGAL", cor: "#22b35e" }, { x: .8, y: .58, nome: "NOVA GUINÉ", cor: "#7a4df0", de: P(194, "casuar") - .3 }, { x: .76, y: .78, nome: "AUSTRÁLIA", cor: "#f2b632", de: P(194, "Austrália") - .2 }], [[0, 1, L(194) + .5, P(194, "casuar")]], { titulo: "Navegadores portugueses: “ema” = ave grande" });
  solo(ema, L(195), fimL(195), fixo(X.brasil, 1, .3, "alerta")); solo(ema, L(196), fimL(197), fixo(X.brasil + .9, 1, -.5, "parado")); solo(emuB, L(196), fimL(197), fixo(X.brasil - .9, 1, .5, "parado"));
  cb(L(195), fimL(195), [X.brasil, 0, 1], ["aberto", "lado", "close", "baixo"], { esc: 1.1 }); E.etq(L(195) + .2, P(195, "vive") , "Aqui, ema é um primo do emu", "verde"); E.etq(P(195, "vive"), fimL(195), "Cerrado e pampas", "amarelo");
  E.plano(L(196), [X.brasil, 1.7, 5.6], [X.brasil, 1.45, 1]); E.rotulo(L(196) + .3, fimL(196), emuB.cab, "Emu", { dy: .2, lado: -1, cor: "laranja" }); E.rotulo(L(196) + .5, fimL(196), ema.cab, "Ema", { dy: .2, cor: "verde" }); E.etq(L(196) + .2, fimL(196), "Um pedacinho de português", "verde");
  E.plano(L(197), [X.brasil - .4, 1.2, 3.4], [X.brasil, 1.4, 1], { zoom: .1 }); E.etq(L(197) + .2, fimL(197), "Nome que veio da nossa língua", "amarelo");
  // ================== CAP. 14 — QUEM GANHOU? (198–213) ==================
  E.capitulo(L(198), fimL(198), 14, "Quem ganhou?");
  pasta(L(199), fimL(199), 40, Cp, -5, 10, 4, 131); E.plano(L(199), [Cp - 6, 4, 10], [Cp, .8, -3]); E.etq(L(199) + .2, fimL(199), "Até hoje a discussão continua", "roxo");
  TROPA.forEach((b, i) => ap(b, L(200), fimL(201), Q - 1.6 + i * 1.3, 2.2, (1 - i) * .25, "parado", "neutro")); E.plano(L(200), [Q - .5, 2, 6], [Q - .5, 1, 1.5]); E.etq(L(200) + .2, fimL(200), "Quase mil aves", "cinza");
  TROPA.forEach(b => b.faz(L(201), "triste", "triste")); E.plano(L(201), [Q + 2, 1.5, 5], [Q - .5, 1.2, 2]); E.etq(L(201) + .1, fimL(201), "Missão não cumprida", "vermelho");
  deps.forEach((b, i) => ap(b, L(202), fimL(202), PL - 2.5 + (i % 3) * 2.2, i < 3 ? .1 : -3.3, i < 3 ? Math.PI : 0, "comemora", "rindo")); E.plano(L(202), [PL + 6, 5, 6], [PL, .8, -1.5]); E.etq(L(202) + .1, fimL(202), "Piada no parlamento", "laranja");
  ap(meredith, L(203), fimL(203), Cp - .5, 1.6, .2, "mostra", "feliz"); solo(emuH, L(203), fimL(203), fixo(Cp + 1, .6, -.5, "parado")); E.plano(L(203), [Cp + .2, 1.6, 5], [Cp + .2, 1.3, 1]); E.etq(L(203) + .1, fimL(203), "Elogiando o inimigo", "amarelo");
  pasta(L(204), fimL(205), 64, Cp, -4, 13, 5, 141); cb(L(204), fimL(205), [Cp, 0, -3], ["alto", "baixo", "aberto"], { esc: 1.6 }); E.etq(L(204) + .1, fimL(204), "Os emus continuaram lá", "verde"); E.etq(L(205) + .1, fimL(205), "Até hoje", "verde");
  solo(emuB, L(206), fimL(207), fixo(X.brasao + 1.6, -1.2, -.5, "alerta")); cb(L(206), fimL(207), [X.brasao, 0, -1], ["aberto", "medio", "baixo"], { esc: 1.2 }); E.etq(L(206) + .2, fimL(206), "No brasão da Austrália", "azul"); E.etq(L(207) + .2, fimL(207), "O símbolo que fez o exército recuar", "laranja");
  ap(faz[0], L(208), fimL(212), X.cerca + .5, 1.6, .1, "pensa", "neutro"); pasta(L(208), fimL(212), 30, X.cerca, -6, 10, 3, 151);
  E.plano(L(208), [X.cerca + 1, 1.6, 5], [X.cerca + .5, 1.3, 1.6]); E.etq(L(208) + .1, fimL(208), "Uma lição escondida", "roxo");
  E.plano(L(209), [X.cerca + 3, 1.2, 4], [X.cerca, 1.2, 0]); E.etq(L(209) + .1, fimL(209), "Não a mais barulhenta…", "cinza");
  faz[0].faz(L(210), "mostra", "feliz"); E.plano(L(210), [X.cerca + .8, 1.6, 3.8], [X.cerca + .5, 1.5, 1.6]); E.etq(L(210) + .1, fimL(210), "…a mais simples", "verde");
  E.plano(L(211), [Q - 1.2, .9, 3.4], [Q - 1, .6, 1.4], { zoom: .1 }); E.etq(L(211) + .1, fimL(211), "10.000 balas não resolveram", "vermelho");
  E.plano(L(212), [X.cerca - 2, 1.2, 3], [X.cerca + 1, 1, -1.5]); E.etq(L(212) + .1, fimL(212), "Uma cerca resolveu", "verde");
  solo(emuH, L(213), M.dur, fixo(Cp + 1, .8, -.35, "parado")); ap(meredith, L(213), M.dur, Cp - .7, 1, .35, "acena", "feliz");
  E.plano(L(213), [Cp + .2, 1.6, 4.6], [Cp + .2, 1.35, .9]); E.etq(L(213) + .2, M.dur, "Deixa o like e se inscreve", "vermelho"); E.etq(P(213, "comentários:"), M.dur, "Quem ganhou: o exército ou os emus?", "azul", { y: H * .88 });
  // ================== CAPA (depois do fim, só para capa-longo.mjs: segundo = duração + 1) ==================
  const TC = M.dur + .5; ap(meredith, TC, TC + 9, Cp + 1.2, 1, -.5, "susto", "susto"); solo(emuH, TC, TC + 9, fixo(Cp + .3, .7, .35, "alerta")); pasta(TC, TC + 9, 30, Cp, -6, 9, 3, 161);
  E.plano(TC, [Cp - .5, 1.4, 6], [Cp - .5, 1.25, .6], { zoom: 0 });
}
