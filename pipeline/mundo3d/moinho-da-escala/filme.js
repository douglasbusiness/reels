// "Moinho da escala" — lateralização (skill otimizacao-meta-ads-seleta): última fase da escala, depois do volume;
// só criativos validados; conta matriz com as campanhas padrão (escala diária), 2ª conta só meta de custo (CPA médio das
// lucrativas), 3ª conta só limite de lance (lance = CPA médio; demora a gastar, testar verba até achar o ponto);
// os mesmos criativos nas 3 contas, para saturar mais devagar.
// Estilo Mundo 3D, cenário deserto, metáfora: moinho de vento montado peça por peça (eixo + 3 pás).
export const cenario = "deserto";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp } = U;

  // ===== quadro =====
  const PEC = [["✅", "CRIATIVO VALIDADO", "#22b35e", 6], ["🏠", "CONTA MATRIZ", "#ff7a1a", 8], ["🎯", "CONTA 2: META DE CUSTO", "#2f7df6", 10], ["🔒", "CONTA 3: LIMITE DE LANCE", "#7a4df0", 12]];
  const est = t => { let e = 0; [L(2), L(4), L(15)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#ff7a1a", "#c2410c"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 2 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("TUDO NUMA", w / 2, 90, 80); tx("CONTA SÓ", w / 2, 200, 110, "#ffd21f"); emo("💰", w / 2, 470, 220, ent(.15)); if (t > L(1)) emo("🔁", w / 2 + 170, 640, 110, ent(L(1))); }
    if (e === 1) { tx("CANSOU!", w / 2, 110, 110, "#ff9aa8"); emo("😴", w / 2, 340, 180, ent(L(2) + .1)); c.strokeStyle = "#ff5a6e"; c.lineWidth = 18; c.lineCap = "round"; c.beginPath(); const k = seg(t, P(2, "custo") - .2, P(2, "custo") + .6); for (let i = 0; i <= 40 * k; i++) { const x = 70 + i * (w - 140) / 40, y = 760 - i * i * .17; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); if (k > .9) tx("CPA ↑", w / 2 + 120, 820, 60, "#ff9aa8"); }
    if (e === 2) { tx("MOINHO DA ESCALA", w / 2, 80, 56); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 3) { emo("🌬️", w / 2, 290, 240, ent(L(15), .35)); if (!M.modoCapa) { tx("ESCALA", w / 2, 570, 130); tx("SEM CANSAR", w / 2, 700, 100, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#ff7a1a", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(3, { x: -3.2, z: 1.0, gira: 1.0 }), f2 = M.figurante(1, { x: 5.9, z: -1.6, gira: -.8 }), f3 = M.figurante(4, { x: 5.4, z: -.4, gira: -.7 }), f4 = M.figurante(2, { x: -3.6, z: -.6, gira: .8 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = .9, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);
  const conta = (cor, s, x) => O.caixote({ x, z: ZA - .1, w: .58, h: .42, d: .5, faixa: cor, desenho: (c, w, h) => { c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .34; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, w / 2, h * .55); } });

  // ===== 0–3: tudo numa conta, cansa =====
  const criat = cartao("#22b35e", "🎬", "VENDE", XA - .45, 1.15); M.pop(criat, P(0, "criativo") - .05); M.some(criat, L(4));
  const unica = conta("#ff7a1a", "1 CONTA", XA + .3); M.pop(unica, P(0, "conta") - .3, { de: "cai" }); M.some(unica, L(4));
  for (let i = 0; i < 6; i++) { const m = O.moeda({ r: .12 }), t0 = P(0, "verba") + i * .16; M.passo(t => { const u = seg(t, t0, t0 + .42); m.visible = u > 0 && u < 1; m.position.set(XA + .3 + Math.sin(i * 2) * .12 * (1 - u), 2.0 - u * u * 1.4, ZA - .1); m.rotation.y = t * 11; }); M.som(t0 + .4, "moeda", .55); }
  const mesmos = [0, 1, 2].map(i => cartao("#22b35e", "🎬", "DE NOVO", XA - .5 + i * .5, 1.75, ZA - .05)); mesmos.forEach((g, i) => { M.pop(g, P(1, "mesmo") + i * .15); M.some(g, L(2) + .2); });
  M.passo(t => { const k = seg(t, P(2, "cansa"), P(2, "cansa") + .5); criat.rotation.x = t < L(4) ? -k * .9 : 0; criat.position.y = 1.15 - k * .25; });
  const cansou = cartao("#ee3148", "😴", "CANSOU", XA - .45, 1.75, ZA + .1); M.pop(cansou, P(2, "cansa") + .05); M.some(cansou, L(4));
  const seta = O.livre(g => { const p = M.placa(.8, .3, plaq("CPA ↑", "#ee3148", "#ee3148", "#fff"), 300); g.add(p); }, XA + .3, 1.6, ZA); M.pop(seta, P(2, "custo") - .05); M.some(seta, L(4));
  const vazio = O.nuvem({ x: -.55, y: 2.75, z: .5, e: .8 }); M.pop(vazio, L(3) + .05, { som: "trovao" }); M.some(vazio, L(4) + .1, { som: "pop" });
  f1.faz(P(1, "mesmo"), "ombros", "neutro"); f4.faz(P(1, "mesmas"), "cruza", "bravo"); M.emote(P(1, "mesmo"), L(2), f1, "😑"); M.emote(P(1, "mesmas"), L(2), f4, "🙄");

  M.camera(0, [-1.0, 2.5, 9.4], [-.9, 2.05, .2]); M.selo(.03, P(0, "verba") - .05, "ACHOU O CRIATIVO?", 215);
  eu.faz(0, "apontaE", "feliz").faz(P(0, "joga"), "comemora", "rindo"); M.etiqueta(P(0, "joga") - .05, L(1) - .05, "TODA A VERBA NUMA CONTA", "laranja"); M.emote(P(0, "verba"), L(1), eu, "🤑"); M.destaca(0, "conta", "só");
  M.camera(L(1), [-2.3, 2.0, 6.6], [-1.8, 1.4, ZA], { d: .45 }); eu.gira(L(1), -.9).faz(L(1), "mostra", "feliz").faz(P(1, "mesmo"), "pensa", "neutro");
  M.etiqueta(P(1, "sobe") - .1, P(1, "mesmo") - .05, "SOBE A VERBA", "verde"); M.etiqueta(P(1, "mesmo"), L(2) - .05, "O MESMO ANÚNCIO SEM PARAR", "cinza");
  M.camera(L(2), [-1.2, 1.9, 5.6], [-1.2, 1.4, ZA], { d: .4 }); eu.faz(L(2), "susto", "susto"); M.etiqueta(P(2, "cansa") - .05, P(2, "custo") - .05, "O CRIATIVO CANSOU", "vermelho"); M.etiqueta(P(2, "custo"), L(3) - .05, "CUSTO POR VENDA SUBINDO", "vermelho"); M.emote(P(2, "cansa"), L(3), eu, "😱"); M.som(P(2, "custo"), "erro", .7);
  M.camera(L(3), [-.4, 1.7, 5.4], [-.5, 1.6, .4], { d: .4, tremor: .04 }); eu.gira(L(3), 0).faz(L(3), "triste", "triste"); M.etiqueta(P(3, "nada") - .1, L(4) - .05, "SEM NADA PARA ESCALAR", "cinza"); M.som(L(3) + .1, "tristeza", .6);
  // 4: virada
  M.clarao(L(4)); M.camera(L(4), [-.6, 1.9, 6.2], [-.6, 1.8, -1.2], { d: .45 }); eu.faz(L(4), "parado", "neutro").faz(P(4, "volume"), "pensa", "neutro").faz(P(4, "lateralização"), "mostra", "rindo");
  M.etiqueta(P(4, "volume") - .2, P(4, "última") - .05, "DEPOIS DO VOLUME", "azul"); M.selo(P(4, "lateralização") - .1, L(5) - .05, "LATERALIZAÇÃO", 300); M.destaca(4, "lateralização"); M.emote(P(4, "última"), L(5), eu, "💡");

  // ===== o moinho =====
  const X = 3.0, Z = .2, HY = 3.05, HZ = Z + .62;
  const chao = O.livre(g => { M.add(M.cil(1.1, 1.2, .1, 10), "#c98d4f", 0, .05, 0, g); }, X, 0, Z); M.pop(chao, P(5, "moinho") - .1, { de: "cai" });
  // 1 eixo: torre + cubo
  const eixo = O.livre(g => { M.add(M.cil(.36, .62, 2.9, 8), "#f3e2c0", 0, 1.45, 0, g); M.add(M.cone(.5, .55, 8), "#b5482e", 0, 3.15, 0, g); M.add(M.caixa(.3, .5, .05, .02), "#8a5a34", 0, .3, .6, g); const cubo = M.add(M.cil(.14, .14, .22, 12), "#2b3040", 0, HY - .1, .48, g); cubo.rotation.x = 1.57; const p = M.placa(1.25, .24, plaq("✅ CRIATIVO VALIDADO", "#22b35e"), 520); p.position.set(0, .75, .58); g.add(p); }, X, .1, Z);
  const pa = (cor, em, ang, rot, yPl) => { const g = O.livre(gg => { const b = M.grupo(0, 0, 0, gg); M.add(M.caixa(.07, 1.35, .05, .01), "#8a5a34", 0, .72, 0, b); M.add(M.caixa(.34, .95, .04, .02), cor, .2, .85, .01, b); const p = M.placa(.3, .3, (c, w, h) => { c.fillStyle = "#fff"; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 2, 0, 7); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .58}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .55); }, 160); p.position.set(.2, 1.12, .045); b.add(p); b.scale.setScalar(.72); gg.b = b; }, X, HY, HZ); g.ang = ang; const pl = O.livre(gg => { gg.add(M.placa(1.25, .24, plaq(rot, cor), 520)); }, X, yPl, Z + .62); return [g, pl]; };
  const [pa1, pl1] = pa("#ff7a1a", "🏠", 0, "🏠 CONTA MATRIZ", 1.3), [pa2, pl2] = pa("#2f7df6", "🎯", 2.094, "🎯 META DE CUSTO", 1.6), [pa3, pl3] = pa("#7a4df0", "🔒", 4.189, "🔒 LIMITE DE LANCE", 1.9);
  M.passo(t => { const v = t < L(8) ? 0 : t < L(14) ? (t - L(8)) * .5 : (L(14) - L(8)) * .5 + (t - L(14)) * 3.2; [pa1, pa2, pa3].forEach(g => { if (g.b) g.b.rotation.z = g.ang + v; }); });
  const PECAS = [[eixo, 6, 7, 1.0], [pa1, 8, 9, 3.4], [pa2, 10, 11, 3.0], [pa3, 12, 13, 3.0]];
  PECAS.forEach(([g, li, lf, y]) => { const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, y, Z + .6, "#f1d9a8", 10); M.brilha(g, L(lf) + .05, .75); });
  [[pl1, 8], [pl2, 10], [pl3, 12]].forEach(([g, li]) => M.pop(g, L(li) + .3));
  M.som(L(14) + .1, "vento", .7); M.som(L(13) + .1, "tcharam", .5);

  // ===== apoio =====
  const valid = cartao("#22b35e", "✅", "CPA MANTIDO", XA, 1.0); M.pop(valid, P(6, "validado") - .05); M.some(valid, L(8));
  const c1 = conta("#ff7a1a", "MATRIZ", XA - .62), c2 = conta("#2f7df6", "META", XA), c3 = conta("#7a4df0", "LANCE", XA + .62);
  M.pop(c1, P(8, "matriz") - .1, { de: "cai" }); M.pop(c2, P(10, "segunda") - .05, { de: "cai" }); M.pop(c3, P(12, "terceira") - .05, { de: "cai" }); [c1, c2, c3].forEach(g => M.some(g, L(15)));
  const diaria = cartao("#ff7a1a", "📅", "ESCALA DIÁRIA", XA - .62, 1.05, ZA + .05); M.pop(diaria, P(8, "diária") - .1); M.some(diaria, L(10));
  const media = cartao("#2f7df6", "🎯", "CPA MÉDIO", XA, 1.05, ZA + .05); M.pop(media, P(10, "médio") - .05); M.some(media, L(12));
  const amp = cartao("#7a4df0", "⏳", "DEMORA A GASTAR", XA + .62, 1.05, ZA + .05); M.pop(amp, P(12, "demora") - .05); M.some(amp, L(14));
  const tubo = cartao("#e0a800", "🧪", "TESTE A VERBA", XA + .1, 1.1, ZA + .3); M.pop(tubo, P(12, "testando") - .05); M.some(tubo, L(14));
  const mesmosC = [0, 1, 2].map(i => cartao("#22b35e", "🎬", "MESMO CRIATIVO", XA - .62 + i * .62, 1.05, ZA + .05)); mesmosC.forEach((g, i) => { M.pop(g, P(14, "mesmos") + i * .18); M.some(g, L(15)); });

  // ===== 5: vamos montar =====
  M.camera(L(5), [1.2, 2.3, 9.2], [1.7, 2.0, -.5], { d: .5 }); eu.vai(L(5), .35, 1.2, .9).gira(L(5), 1.2).gira(L(5) + .9, .55).faz(L(5) + .85, "aponta", "rindo");
  M.etiqueta(P(5, "moinho") - .1, P(5, "quatro") - .05, "O MOINHO DA ESCALA", "laranja"); M.etiqueta(P(5, "quatro"), L(6) - .05, "4 PEÇAS", "amarelo"); M.emote(P(5, "moinho"), L(6), eu, "🌬️");
  const plano = t => M.camera(t, [2.6, 2.6, 10.0], [2.8, 2.25, 0], { d: .5 });
  const perto = (y, t) => M.camera(t, [X + .2, y + .2, 7.4], [X, y - .3, Z], { d: .45 });
  const apoio = (t, y = .9, dz = 5.4) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 eixo
  perto(1.0, L(6)); eu.faz(L(6), "aponta", "neutro"); apoio(P(6, "validado") - .2, .9, 4.6);
  M.etiqueta(P(6, "só") - .1, P(6, "aquele") - .05, "SÓ CRIATIVO VALIDADO", "verde"); M.etiqueta(P(6, "aquele"), L(7) - .05, "VENDE MANTENDO O CPA", "azul"); M.emote(P(6, "validado"), L(7), eu, "✅");
  fecha(7, 0, "O EIXO DO MOINHO", "eixo");
  // 2 pá 1
  perto(3.0, L(8)); eu.faz(L(8), "pensa", "neutro"); apoio(P(8, "matriz") + .1, .5, 5.0);
  M.etiqueta(P(8, "matriz") - .1, P(8, "padrão") - .05, "CONTA MATRIZ", "laranja"); M.etiqueta(P(8, "padrão"), L(9) - .05, "CAMPANHAS PADRÃO + ESCALA DIÁRIA", "laranja"); M.emote(P(8, "matriz"), L(9), eu, "🏠");
  fecha(9, 1, "A PRIMEIRA PÁ", "primeira");
  // 3 pá 2
  perto(3.0, L(10)); eu.faz(L(10), "mostra", "neutro"); apoio(P(10, "meta") - .1, .5, 5.0);
  M.etiqueta(P(10, "segunda") - .1, P(10, "meta") - .05, "2ª CONTA DE ANÚNCIOS", "azul"); M.etiqueta(P(10, "meta"), P(10, "médio") - .05, "SÓ META DE CUSTO", "azul"); M.etiqueta(P(10, "médio"), L(11) - .05, "CPA MÉDIO DAS LUCRATIVAS", "verde"); M.emote(P(10, "meta"), L(11), eu, "🎯");
  fecha(11, 0, "A SEGUNDA PÁ", "segunda");
  // 4 pá 3
  perto(3.0, L(12)); eu.faz(L(12), "cruza", "neutro"); apoio(P(12, "limite") - .1, .5, 5.0);
  M.etiqueta(P(12, "terceira") - .1, P(12, "médio") - .05, "3ª CONTA: LIMITE DE LANCE", "roxo"); M.etiqueta(P(12, "médio"), P(12, "demora") - .05, "LANCE = CPA MÉDIO", "roxo"); M.etiqueta(P(12, "demora"), P(12, "testando") - .05, "DEMORA A GASTAR", "cinza"); M.etiqueta(P(12, "testando"), L(13) - .05, "TESTE A VERBA ATÉ O PONTO", "amarelo"); M.emote(P(12, "demora"), L(13), eu, "⏳");
  fecha(13, 1, "A TERCEIRA PÁ", "terceira");
  // ===== 14: mesmos criativos, 3 contas =====
  apoio(L(14), .5, 5.2); eu.faz(L(14), "aponta", "neutro"); M.etiqueta(P(14, "mesmos") - .1, P(14, "jeitos") - .05, "OS MESMOS CRIATIVOS NAS 3", "verde"); M.camera(P(14, "saturam") - .3, [2.6, 2.5, 8.8], [2.8, 2.3, 0], { d: .5 }); M.etiqueta(P(14, "saturam") - .1, L(15) - .05, "SATURAM MAIS DEVAGAR", "azul"); M.destaca(14, "devagar"); M.emote(P(14, "saturam"), L(15), eu, "🐢");
  // ===== 15: parabéns =====
  M.camera(L(15), [2.0, 2.7, 11.4], [2.2, 2.1, -.4], { d: .5 }); M.estouro(L(15) + .05, P(15, "escala") - .1, "GIRANDO!", 330); M.som(L(15), "vitoria"); M.confete(L(15) + .05, X, 4.2, .6, 90); M.confete(L(15) + .3, .3, 2.6, .8, 70);
  M.selo(P(15, "escala"), L(16) - .05, "MOINHO MONTADO", 452); M.destaca(15, "Parabéns", "moinho");
  f3.vai(L(15) - .3, 4.8, 1.4, .9).gira(L(15) + .6, -1.2); f4.vai(L(15) - .2, -1.6, .6, 1.0).gira(L(15) + .8, .5);
  eu.gira(L(15), .2).faz(L(15), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(15) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(15), .4); PECAS.forEach(([g], i) => M.brilha(g, L(15) + .2 + i * .08, .5));
  // ===== 16: amigo =====
  M.camera(L(16), [.0, 1.75, 5.6], [.6, 1.5, .8], { d: .45 }); eu.vai(L(16) - .3, .5, 1.6, .5).gira(L(16), .9).faz(L(16) + .1, "aponta", "rindo"); M.etiqueta(P(16, "amigo") - .1, L(17) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(16, "campanha"), L(17), eu, "😅"); M.destaca(16, "amigo");
  // ===== 17: CTA =====
  M.camera(L(17), [.8, 1.85, 7.0], [1.2, 1.6, .8]); eu.gira(L(17), .1).faz(L(17), "acena", "rindo"); M.etiqueta(P(17, "perfil") - .1, P(17, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(17, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(17, "salva"), M.dur, eu, "🔖"); M.destaca(17, "Segue", "salva"); M.assinatura(P(17, "perder"));
}
