// Canal Emily Castro (YouTube Shorts) — "A onda de melaço de Boston (1919)". Estilo "Curioso" (ver GUIA-YOUTUBE.md).
// Fontes: boston.gov (100 anos, 2019), NPR (15/01/2019), History.com (2 artigos), Catraca Livre. Tom respeitoso nas vítimas.
import { curioso } from "/curioso.js";
export const cenario = "cidade"; export const marca = "Emily Castro"; export const suave = true;
export function montar(M) {
  const { L, P, U, THREE, add, caixa, cil, bola, grupo, mat, passo } = M, { seg, eo, io, back, lerp, rnd, clamp } = U, H = 1920, W = 1080; const C = curioso(M);
  C.rua({ postes: [-9, -3, 3, 9] });

  // ===== tanque (cinza, pintado de marrom na linha 6, abre na linha 7) =====
  const TX = 7.5, TZ = -9, TR = 3.4, TH = 8.5;
  const mT = new THREE.MeshLambertMaterial({ color: "#8d939c" });
  const tanque = grupo(TX, 0, TZ); const metades = [0, 1].map(i => { const p = grupo(0, 0, 0, tanque); const m = add(new THREE.CylinderGeometry(TR, TR, TH, 28, 1, true, i * Math.PI, Math.PI), mT, 0, TH / 2, 0, p); m.material.side = THREE.DoubleSide; const tp = add(new THREE.CylinderGeometry(TR, TR, .2, 28, 1, false, i * Math.PI, Math.PI), mT, 0, TH, 0, p); for (let k = 1; k < 5; k++) add(new THREE.TorusGeometry(TR + .02, .05, 6, 28, Math.PI), "#6b6f76", 0, k * TH / 5, 0, p).rotation.set(Math.PI / 2, 0, i * Math.PI); return p; });
  const melInt = add(cil(TR - .05, TR - .05, TH - .3, 28), "#3b1d0c", 0, (TH - .3) / 2, 0, tanque); melInt.castShadow = false;
  const pingos = []; for (let i = 0; i < 9; i++) { const a = .9 + i * .14, h = 1.2 + rnd(i) * 2.2; const m = add(new THREE.BoxGeometry(.18, h, .05), "#3b1d0c", Math.sin(a) * (TR + .03), 1.6 + rnd(i + 4) * 4, Math.cos(a) * (TR + .03), tanque); m.rotation.y = a; m.castShadow = false; pingos.push(m); }
  const tPinta = P(6, "marrom,"), tAbre = P(7, "abre.");
  passo(t => { mT.color.set(t < tPinta ? "#8d939c" : t < tPinta + .4 ? "#8d939c" : "#5a3418").lerp(new THREE.Color("#5a3418"), seg(t, tPinta, tPinta + .4)); const k = eo(seg(t, tAbre - .1, tAbre + .5)); metades[0].rotation.set(0, 0, k * .35); metades[0].position.x = -k * 1.2; metades[1].rotation.set(0, 0, -k * .35); metades[1].position.x = k * 1.2; melInt.scale.y = 1 - .9 * eo(seg(t, tAbre, tAbre + 2.5)); });

  // ===== a onda: desce a rua de +x para -x =====
  const T0 = P(8, "onda") - .2, T1 = L(11), X0 = 9, X1 = -15;
  const xf = t => lerp(X0, X1, seg(t, T0, T1)), passa = x => T0 + (X0 - x) / (X0 - X1) * (T1 - T0), alt = t => lerp(3.1, .62, eo(seg(t, T0, T1 + 2)));
  const mMel = new THREE.MeshPhongMaterial({ color: "#3b1d0c", specular: "#b8763a", shininess: 70 });
  const onda = grupo(0, 0, 0); const corpo = add(new THREE.BoxGeometry(1, 1, 5.8), mMel, .5, .5, .55, onda), frente = add(new THREE.CylinderGeometry(1, 1, 5.8, 24), mMel, 0, 0, .55, onda); frente.rotation.x = Math.PI / 2;
  const tLimpo = L(16);
  passo(t => { const on = t >= T0 && t < tLimpo; onda.visible = on; if (!on) return; const x = xf(t), h = alt(t), len = 18 - x; corpo.scale.set(len, h, 1); corpo.position.set(x + len / 2, h / 2, .55); const r = h * (t < T1 ? 1 : .5); frente.scale.set(r, 1, r); frente.position.set(x, r * .7 + Math.sin(t * 9) * .05, .55);
    mMel.color.set(t > L(14) ? "#4a2a12" : "#3b1d0c"); });

  // ===== trem elevado (colunas entortam quando a onda passa) =====
  const trilho = add(caixa(34, .35, 1.1, .05), "#4a4f5a", 0, 3.7, 1.3); add(caixa(34, .12, .2, .03), "#2b2e35", 0, 3.95, 1.0); add(caixa(34, .12, .2, .03), "#2b2e35", 0, 3.95, 1.6);
  const colunas = [-11.5, -5, 5.5].map(x => { const p = grupo(x, 0, 1.3); add(caixa(.25, 3.6, .25, .04), "#4a4f5a", 0, 1.8, 0, p); return [p, x]; });
  passo(t => colunas.forEach(([p, x]) => p.rotation.z = .55 * eo(seg(t, passa(x), passa(x) + .5))));
  // galpão de madeira arrastado
  const galpao = grupo(-5, 0, 3.1); add(caixa(1.8, 1.5, 1.3, .04), "#9a6a3e", 0, .75, 0, galpao); const tel = add(new THREE.ConeGeometry(1.4, .8, 4), "#6b3b22", 0, 1.9, 0, galpao); tel.rotation.y = Math.PI / 4; add(caixa(.5, .9, .05, .02), "#4a2c18", 0, .45, .66, galpao);
  passo(t => { const k = eo(seg(t, passa(-5), passa(-5) + 2.2)); galpao.position.set(-5 - k * 4.5, -k * .35, 3.1); galpao.rotation.set(0, k * .5, k * .25); });
  // carroça e cavalo
  const carroca = grupo(-1.5, 0, 2.2); add(caixa(1.6, .45, 1, .04), "#8a5a34", 0, .75, 0, carroca); [-.55, .55].forEach(x => [-1, 1].forEach(s => { const r = add(cil(.3, .3, .08, 14), "#3a2a1a", x, .32, s * .55, carroca); r.rotation.x = Math.PI / 2; }));
  const cav = grupo(-1.6, 0, 0, carroca); const mc = mat("#7a4a2a"); add(M.capsula(.26, .7), mc, 0, 1.05, 0, cav).rotation.z = Math.PI / 2; [-.35, .35].forEach(x => [-.15, .15].forEach(z => add(cil(.07, .06, .8, 8), mc, x, .45, z, cav))); const pesc = add(M.capsula(.14, .45), mc, -.55, 1.45, 0, cav); pesc.rotation.z = .6; add(caixa(.45, .22, .22, .08), mc, -.8, 1.72, 0, cav); add(caixa(.3, .12, .05, .02), "#2a1a10", -.4, 1.4, 0, cav);
  passo(t => { const k = eo(seg(t, passa(-1.5), passa(-1.5) + 1.6)); carroca.position.set(-1.5 - k * 2.5, -k * .55, 2.2); carroca.rotation.z = k * .15; });

  // ===== elenco =====
  const eu = M.boneco({ x: 1, z: -.6, gira: 0, pele: "#e9c29a", cabelo: "#3a2012", roupa: "#2f8fd6", calca: "#3b3226", tenis: "#5a3a22", bone: "#c9a46a", penteado: "curto" });
  const bomb = M.boneco({ x: -12.5, z: 1.4, gira: 1.2, pele: "#d9a57a", cabelo: "#1c120d", roupa: "#d62839", calca: "#1b1f2b", bone: "#14161c" });
  const amigo = M.boneco({ x: -1, z: -.5, gira: -.2, pele: "#8a5534", cabelo: "#1c120d", roupa: "#f2b632", calca: "#22345f", penteado: "topete" });
  const dono = M.boneco({ x: 3, z: -.5, gira: -.25, pele: "#f0c6a0", cabelo: "#777", roupa: "#3d4456", calca: "#222a38", oculos: true, barba: true });
  [bomb, amigo, dono].forEach(b => M.some(b.g, 0)); M.pop(bomb.g, L(14), { som: null }); M.some(bomb.g, L(15)); M.pop(amigo.g, L(16)); M.some(amigo.g, L(17)); M.pop(dono.g, L(17)); M.some(dono.g, L(18));
  const tPreso = passa(-8);
  eu.ajuste = t => { if (t >= tPreso && t < L(15)) eu.g.position.y = -.45 * eo(seg(t, tPreso, tPreso + .8)) + (t > L(14) ? .45 * seg(t, P(14, "água"), L(15)) : 0); eu.g.visible = !(t >= L(15) && t < L(22)); };
  // água salgada da mangueira
  const jato = []; for (let i = 0; i < 60; i++) { const m = add(bola(.06, 1), new THREE.MeshBasicMaterial({ color: i % 3 ? "#9fd8ff" : "#ffffff" }), 0, 0, 0); m.castShadow = false; jato.push(m); }
  passo(t => { const on = t >= P(14, "bombeiros") && t < L(15); jato.forEach((m, i) => { m.visible = on; if (!on) return; const u = ((t * 1.3 + i / 60) % 1); m.position.set(lerp(-12.1, -8.4, u), 1.2 + u * 1.4 - u * u * 2, lerp(1.6, -.4, u)); }); });

  // atalhos de câmera
  const rosto = (t, x = eu.g.position.x, o) => C.plano(t, [x + .3, 1.5, 2.9], [x, 1.3, -.6], o);
  const aberto = t => C.plano(t, [-6, 2.2, 9], [3, 2.6, -5]);
  const tanqueBaixo = t => C.plano(t, [0, .7, 5], [TX, 4.2, TZ]);

  // 0 — gancho
  C.plano(0, [-5.5, 2.4, 10], [3.5, 2.8, -5]); C.tag(.1, P(0, "não"), "Boston, 1919", "fato");
  eu.faz(0, "parado", "neutro"); rosto(P(0, "não")); C.tag(P(0, "não"), P(0, "melaço."), "Não era uma arma", "erro");
  tanqueBaixo(P(0, "melaço.") - .1); C.tag(P(0, "melaço."), L(1) + .3, "Era melaço", "fato"); C.destaca(0, "melaço.");
  // 1 — o que é melaço (celular)
  C.plano(L(1), [3.2, 1.7, 4], [1, 1.2, -.6]); eu.faz(L(1), "pensa", "neutro");
  C.celular(L(1) + .2, L(2), (c, w, h, t) => { c.textBaseline = "alphabetic"; c.fillStyle = "#fbf3e4"; c.fillRect(0, 0, w, h); c.fillStyle = "#5a3418"; c.fillRect(0, 0, w, 170); c.textAlign = "center"; c.fillStyle = "#fff"; c.font = "900 44px Montserrat"; c.fillText("MELAÇO", w / 2, 125); c.font = '170px "Noto Color Emoji"'; c.fillText("🍯", w / 2, 420); c.fillStyle = "#5a3418"; c.font = "800 34px Montserrat"; c.fillText("calda doce e grossa", w / 2, 540); c.fillText("feita da cana", w / 2, 590); c.fillText("de açúcar", w / 2, 640); const k = seg(t, L(1), L(2)); c.fillStyle = "#3b1d0c"; M.rr(c, w / 2 - 20, 690, 40, 40 + k * 120, 20); c.fill(); }, { toque: P(1, "cana") });
  // 2 — agora é você
  eu.faz(L(2), "parado", "feliz").gira(L(2), 1.57).vai(L(2), 2.6, -.6, 2.4); C.plano(L(2), [-2.5, 1.5, -.1], [1.5, 1.3, -.6]); C.tag(L(2), P(2, "Quinze"), "Agora é você", "info");
  C.vazio(P(2, "Quinze"), P(2, "um", 0), (c, t, k) => { C.dial(540, 700, 300 * (.7 + .3 * k), seg(t, P(2, "Quinze"), P(2, "um", 0)) * .52); c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = "#ffd21f"; c.font = "900 150px Montserrat"; c.fillText("15/01", 540, 740); c.fillStyle = "#fff"; c.font = "800 54px Montserrat"; c.fillText("hora do almoço", 540, 830); c.font = '120px "Noto Color Emoji"'; [["☀️", 230], ["🍽️", 850]].forEach(([e, x], i) => { c.save(); c.translate(x, 1300 + Math.sin(t * 2 + i) * 20); c.rotate(Math.sin(t * 2 + i * 2) * .25); c.fillText(e, 0, 0); c.restore(); }); });
  C.tag(P(2, "Quinze"), P(2, "um", 0), "1919", "fato", { y: H * .2, sub: true });
  C.plano(P(2, "um", 0), [4.5, 1.2, 4.2], [2.6, 1.4, -.6]); C.tag(P(2, "inverno"), L(3) + .2, "Inverno, mas quente", "fato"); eu.gira(P(2, "um", 0), .4);
  // 3 — o tanque
  rosto(L(3), 2.6); eu.faz(L(3), "parado", "neutro"); C.foco(L(3), P(3, "tanque"), 6);
  tanqueBaixo(P(3, "tanque")); C.tag(P(3, "quinze"), L(4), "15 metros de altura", "fato"); eu.gira(P(3, "tanque"), -2.3).faz(P(3, "tanque"), "susto", "susto");
  // 4 — 8 milhões de litros
  C.vazio(L(4), L(5), (c, t, k) => { const f = seg(t, L(4), P(4, "melaço.")); C.dial(540, 680, 300 * (.7 + .3 * k), f, { cor: "#c98a3a" }); c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = "#ffd21f"; c.font = "900 240px Montserrat"; c.fillText("+" + Math.max(1, Math.round(f * 8)), 540, 750); c.fillStyle = "#fff"; c.font = "800 50px Montserrat"; c.fillText("milhões de litros", 540, 840); for (let i = 0; i < 3; i++) { c.save(); c.translate([200, 540, 880][i], 1330 + Math.sin(t * 2 + i) * 20); c.rotate(Math.sin(t * 2 + i * 2) * .25); c.font = '130px "Noto Color Emoji"'; c.fillText(["🛢️", "🍯", "🛢️"][i], 0, 0); c.restore(); } });
  // 5 — vazava
  C.plano(L(5), [TX - 5, 5.5, 4], [TX - 1, 4.6, TZ]); C.tag(P(5, "vazava"), L(6), "Vazava desde o 1º dia", "erro");
  // 6 — pinta de marrom
  C.plano(L(6), [TX - 12, 7, 12], [TX, 4.2, TZ]); C.tag(P(6, "Pintar"), P(6, "Genial."), "Pintar de marrom", "erro"); M.som(tPinta, "brilho", .8);
  C.plano(P(6, "ninguém") - .1, [TX - 3, 4.6, 3], [TX - 1, 4.4, TZ]);
  rosto(P(6, "Genial."), 2.6); eu.gira(P(6, "Genial.") - .1, .2).faz(P(6, "Genial."), "ombros", "neutro"); C.tag(P(6, "Genial."), L(7), "Genial", "info");
  // 7 — estrondo
  aberto(L(7)); M.camera(P(7, "estrondo."), [-6, 2.2, 9], [3, 2.6, -5], { corta: true, tremor: .25 }); M.som(P(7, "estrondo."), "trovao", 1); M.clarao(P(7, "estrondo."), .3);
  tanqueBaixo(P(7, "tanque")); C.tag(P(7, "tanque"), L(8), "O tanque se abre", "erro"); M.som(tAbre, "estoura", 1);
  // 8 — a onda e 56 km/h
  eu.faz(L(8), "susto", "susto").gira(L(8), 1.3); C.plano(L(8), [-3, 1.6, 7], [6, 1.8, -2], { tremor: .1 }); M.som(T0, "vento", .8);
  C.vazio(P(8, "cinquenta"), L(9), (c, t, k) => { const f = seg(t, P(8, "cinquenta"), L(9) - .2); C.dial(540, 680, 300 * (.7 + .3 * k), f * .56, { cor: "#ff4d5e" }); c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = "#ffd21f"; c.font = "900 230px Montserrat"; c.fillText(String(Math.round(f * 56)), 540, 760); c.fillStyle = "#fff"; c.font = "800 56px Montserrat"; c.fillText("km/h", 540, 850); c.font = '130px "Noto Color Emoji"'; c.fillText("🌊", 540, 1330 + Math.sin(t * 3) * 20); });
  // 9 — mais rápido que você
  eu.gira(L(9), -1.57).faz(L(9), "susto", "susto").vai(L(9), -8, -.6, 2.6); C.plano(L(9), [-10.5, 1.4, 2.6], [-4, 1.2, -.6]); C.tag(P(9, "rápido"), L(10), "Mais rápido que você", "erro");
  C.plano(P(9, "Muito"), [-4, 2.5, 6.5], [1, 1.2, -.4]);
  // 10 — arrasta tudo
  C.plano(L(10), [-9.5, 1.6, 8.5], [-5.5, 1, 2.8]); C.tag(P(10, "arrasta"), P(10, "entorta"), "Arrasta casas", "erro");
  C.plano(P(10, "entorta"), [-1, 1.2, 7.5], [-5, 3, 1.3]); C.tag(P(10, "colunas"), P(10, "engole"), "Trem elevado", "fato");
  C.plano(P(10, "engole") - .1, [-2, 1.8, 6.5], [-3.6, .8, 2.2]); C.tag(P(10, "carroças"), L(11), "Carroças e cavalos", "erro");
  // 11 — preso
  eu.gira(tPreso, .3).faz(tPreso, "segura", "susto"); C.plano(L(11), [-7.6, 1.15, 2.6], [-8, .7, -.6]); C.tag(P(11, "quase"), L(12), "Quase não dá pra sair", "erro");
  // 12 — à noite, vira cola
  M.camada((c, t) => { if (t < L(12) || t > L(13)) return; c.fillStyle = "rgba(8,14,50,.5)"; c.fillRect(0, 0, W, H); c.fillStyle = "rgba(255,255,255,.8)"; for (let i = 0; i < 40; i++) c.fillRect(rnd(i) * W, rnd(i + 9) * H * .35, 4, 4); });
  C.plano(L(12), [-5.5, 1.1, 3.2], [-8, .5, -.3]); eu.faz(L(12), "segura", "triste"); C.tag(P(12, "frio,"), L(13), "No frio, quase uma cola", "erro"); C.plano(P(12, "grosso,"), [-7.5, 1.0, 2.3], [-8, .65, -.6]);
  // 13 — as vítimas (respeitoso)
  C.vazio(L(13), L(14), (c, t, k) => { C.dial(540, 680, 300 * (.7 + .3 * k), seg(t, L(13), P(13, "morreram,")) * 21 / 60, { cor: "#e9ecef" }); c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = "#fff"; c.font = "900 240px Montserrat"; c.fillText("21", 540, 760); c.font = "800 54px Montserrat"; c.fillText("vidas perdidas", 540, 850); if (t > P(13, "cento")) { c.fillStyle = "#ffd21f"; c.font = "800 60px Montserrat"; c.fillText("~150 feridos", 540, 1180); } c.font = '110px "Noto Color Emoji"'; c.fillText("🕯️", 540, 1420); });
  // 14 — água salgada
  bomb.faz(L(14), "segura", "neutro"); C.plano(L(14), [-14.5, 1.7, 5], [-10, 1.2, .4]); C.tag(P(14, "bombeiros"), P(14, "água"), "Bombeiros", "info");
  C.plano(P(14, "água"), [-11, 2.3, 5.5], [-9, .8, -.3]); C.tag(P(14, "água"), L(15), "Água salgada", "certo"); eu.faz(P(14, "água"), "comemora", "feliz");
  // 15 — porto marrom até o verão
  C.plano(L(15), [-2, 7.5, 12], [-3, 0, -1]); C.tag(P(15, "marrom"), L(16), "Marrom até o verão", "fato");
  // 16 — o amigo
  amigo.faz(L(16), "parado", "rindo"); C.plano(L(16), [-.6, 1.6, 2.2], [-1, 1.4, -.5]); C.anel(P(16, "amigo"), P(16, "doce"), amigo, 200); C.voam(P(16, "doce"), L(17), amigo, "🍬", 5); C.tag(P(16, "doce"), L(17), "Doce nunca fez mal?", "info");
  C.plano(P(16, "doce"), [1.8, 1.4, 3.4], [-1, 1.2, -.5]);
  // 17 — a empresa culpa uma bomba
  dono.faz(L(17), "ombros", "neutro"); C.plano(L(17), [3.3, 1.5, 3], [3, 1.3, -.5]); M.emote(P(17, "sabotagem,"), L(18), dono, "💣"); C.tag(P(17, "sabotagem,"), L(18), "\u201cFoi sabotagem\u201d", "erro");
  // 18–19 — reconstituição: o julgamento
  C.tv(L(18), L(20), (c, t) => { c.textAlign = "center"; c.textBaseline = "alphabetic";
    if (t < L(19)) { const k = eo(seg(t, P(18, "cento"), P(18, "processos,"))); c.fillStyle = "#ffd21f"; c.font = "900 200px Montserrat"; c.fillText(String(Math.round(k * 119)), 540, 560); c.fillStyle = "#e9ecef"; c.font = "800 54px Montserrat"; c.fillText("processos", 540, 650); if (t > P(18, "mil") - .2) { c.fillStyle = "#ffd21f"; c.font = "900 72px Montserrat"; c.fillText("~1.000 testemunhas", 540, 790); } for (let i = 0; i < 5; i++) C.palito(220 + i * 160, 1260, .42, t * 2 + i); }
    else { c.fillStyle = "#e9ecef"; c.fillRect(300, 1050, 480, 40); c.fillRect(380, 1090, 320, 200); c.fillStyle = "#ffd21f"; c.font = "900 150px Montserrat"; c.fillText("1925", 540, 560); if (t > P(19, "culpa") - .1) { c.fillStyle = "#ff4d5e"; c.font = "900 66px Montserrat"; c.fillText("CULPA DA EMPRESA", 540, 700); } const b = Math.max(0, Math.sin(seg(t, P(19, "decisão:"), P(19, "decisão:") + .5) * Math.PI)); c.save(); c.translate(660, 930 + b * 60); c.rotate(-.5); c.fillStyle = "#c98a3a"; M.rr(c, -110, -40, 220, 80, 16); c.fill(); c.fillRect(-14, 30, 28, 150); c.restore(); C.palito(240, 1270, .45, 0); } });
  ["cento", "mil"].forEach(p => M.som(P(18, p), "etiqueta", .6)); M.som(P(19, "decisão:") + .25, "tum", 1);
  // 20 — tanque fraco, sem teste
  C.plano(L(20), [TX - 12, 7, 12], [TX, 3.5, TZ]); C.tag(P(20, "fraco,"), P(20, "ninguém"), "Tanque fraco", "erro"); C.plano(P(20, "ninguém"), [TX - 4, 3.2, 10], [TX, 2.2, TZ]); C.tag(P(20, "ninguém"), L(21), "Sem teste antes de encher", "erro");
  // 21 — indenização (celular)
  eu.vai(L(21), 2.6, -.6, .05);
  C.plano(L(21), [6, 1.5, 3.2], [3, 1.3, -.6]);
  C.celular(L(21), L(22), (c, w, h, t) => { c.textBaseline = "alphabetic"; c.fillStyle = "#f4f1e8"; c.fillRect(0, 0, w, h); c.fillStyle = "#14213d"; c.fillRect(0, 0, w, 170); c.textAlign = "center"; c.fillStyle = "#fff"; c.font = "900 38px Montserrat"; c.fillText("INDENIZAÇÃO", w / 2, 125); c.fillStyle = "#14213d"; c.font = "800 32px Montserrat"; c.fillText("valor pago pela empresa", w / 2, 250); const k = eo(seg(t, P(21, "seiscentos"), P(21, "dólares."))); c.fillStyle = "#1f9d55"; c.font = "900 64px Montserrat"; c.fillText("US$ " + Math.round(k * 628) + " mil", w / 2, 380); c.font = '150px "Noto Color Emoji"'; c.fillText("⚖️", w / 2, 600); }, { toque: P(21, "pagou") });
  C.tag(P(21, "seiscentos"), L(22), "628 mil dólares", "fato");
  // 22 — o cheiro
  eu.faz(L(22), "pensa", "feliz").gira(L(22), .3); rosto(L(22), 2.6); C.voam(P(22, "cheiro"), L(23), eu, "🍯", 5); C.tag(P(22, "cheiro"), L(23), "Cheiro por décadas", "fato");
  C.plano(P(22, "bairro"), [-1.5, 2, 6], [2.6, 1.6, -1.5]);
  // 23 — laço
  C.plano(L(23), [-2.5, 2.2, 8], [3.5, 2.4, -4]); C.tag(P(23, "perigosa"), P(23, "lembra"), "Não era uma arma", "erro"); tanqueBaixo(P(23, "arma,")); rosto(P(23, "lembra"), 2.6); eu.faz(P(23, "lembra"), "aponta", "feliz"); C.tag(P(23, "lembra"), L(24), "Era melaço", "fato"); C.destaca(23, "Boston.");
  // 24 — compartilhar
  eu.faz(L(24), "acena", "feliz"); C.plano(L(24), [3.4, 1.7, 3.6], [2.6, 1.4, -.6]); C.tag(L(24) + .1, M.dur, "Manda pra um amigo", "certo");
}
