// "Cano do funil" — diagnóstico do funil (skill otimizacao-meta-ads-seleta), de cima para baixo, pela média de ≥ 3 campanhas:
// CTR < 2% → criativo; CTR ok com visualização cara → criativo não leva ao clique ou página lenta; visualização barata e IC caro
// em todas → página/oferta (caro só em uma → o criativo dela); IC barato e CPA alto → oferta fraca (bônus, ancoragem, prova
// social, quebra de objeções); checkout quase nunca é o problema.
// Estilo Mundo 3D, cenário parque, metáfora: cano vertical montado peça por peça (3 canos + torneira), cada um tapando um vazamento.
export const cenario = "parque";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp } = U;

  // ===== quadro =====
  const PEC = [["🎬", "CTR < 2% → CRIATIVO", "#ee4b86", 5], ["🐢", "VISUALIZAÇÃO CARA", "#2f7df6", 7], ["📄", "FINALIZAÇÃO CARA", "#ff7a1a", 9], ["🎁", "CPA ALTO → OFERTA", "#22b35e", 11]];
  const est = t => { let e = 0; [L(1), L(3), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#7a4df0", "#3a1f95"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 2 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("NÃO VENDE?", w / 2, 90, 84); tx("TROCOU TUDO", w / 2, 200, 96, "#ffd21f"); ["🎬", "📄", "🎁"].forEach((s, i) => emo(s, 130 + i * 160, 450, 120, ent(P(0, "criativo") + i * .25))); emo("🔄", w / 2, 680, 150, ent(P(0, "troca"))); }
    if (e === 1) { tx("O QUE", w / 2, 110, 100); tx("FUNCIONOU?", w / 2, 220, 90, "#ff9aa8"); emo("🤷", w / 2, 480, 220, ent(L(1) + .1)); if (t > L(2)) emo("💸", w / 2 + 160, 680, 120, ent(L(2))); }
    if (e === 2) { tx("CANO DO FUNIL", w / 2, 80, 60); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); });
      const k = back(seg(t, L(13) + .1, L(13) + .4)); if (k > 0) { c.save(); c.translate(w / 2, 845); c.scale(k, k); c.fillStyle = "#14213d"; M.rr(c, -(w - 72) / 2, -45, w - 72, 90, 18); c.fill(); c.restore(); if (k > .4) tx("💳 CHECKOUT? QUASE NUNCA", w / 2, 846, 40, "#ffd21f", w - 110); } }
    if (e === 3) { emo("🔧", w / 2, 290, 240, ent(L(14), .35)); if (!M.modoCapa) { tx("ACHOU", w / 2, 570, 130); tx("O FURO", w / 2, 700, 120, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#7a4df0", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(3, { x: -4.4, z: -1.0, gira: .9 }), f2 = M.figurante(1, { x: 5.9, z: -1.6, gira: -.8 }), f3 = M.figurante(4, { x: 5.4, z: -.4, gira: -.7 }), f4 = M.figurante(2, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = .9, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);
  const placaG = (s, cor, x, y, z, w = 1.3, h = .3, fundo = "#fff", tinta = "#14213d") => O.livre(g => { g.add(M.placa(w, h, plaq(s, cor, fundo, tinta), 520)); }, x, y, z);

  // ===== 0–2: troca tudo de uma vez =====
  const tres = [["#ee4b86", "🎬", "CRIATIVO"], ["#2f7df6", "📄", "PÁGINA"], ["#22b35e", "🎁", "OFERTA"]].map(([cor, em, s], i) => cartao(cor, em, s, XA - .55 + i * .55, 1.0));
  tres.forEach((g, i) => { M.pop(g, P(0, ["criativo", "página", "oferta"][i]) - .05); M.some(g, L(3)); });
  M.passo(t => { const k = seg(t, P(0, "troca"), P(0, "troca") + .7); tres.forEach((g, i) => { g.rotation.y = t < L(3) ? k * 6.283 * (i % 2 ? -1 : 1) : 0; }); }); M.som(P(0, "troca"), "vento", .6);
  const interr = cartao("#6b7280", "❓", "O QUE FOI?", XA, 1.75, ZA + .1); M.pop(interr, P(1, "sabe") - .1); M.some(interr, L(3));
  const nuv = O.nuvem({ x: -.55, y: 2.75, z: .5, e: .8 }); M.pop(nuv, P(2, "piorar") - .05, { som: "trovao" }); M.some(nuv, L(3) + .1, { som: "pop" });

  M.camera(0, [-1.0, 2.5, 9.4], [-.9, 2.05, .2]); M.selo(.03, P(0, "troca") - .05, "ANÚNCIO NÃO VENDE?", 215);
  eu.faz(0, "triste", "triste").faz(P(0, "troca"), "susto", "bravo"); M.etiqueta(P(0, "troca") - .05, L(1) - .05, "TROCOU TUDO DE UMA VEZ", "vermelho"); M.emote(P(0, "troca"), L(1), eu, "😤"); M.destaca(0, "tudo");
  M.camera(L(1), [-1.6, 1.9, 6.2], [-1.4, 1.35, ZA], { d: .45 }); eu.gira(L(1), -.8).faz(L(1), "pensa", "neutro").faz(P(1, "sabe"), "ombros", "neutro");
  M.etiqueta(P(1, "melhorar") - .1, P(1, "sabe") - .05, "SE MELHORAR…", "verde"); M.etiqueta(P(1, "sabe"), L(2) - .05, "NEM SABE O QUE FUNCIONOU", "cinza"); M.emote(P(1, "sabe"), L(2), eu, "🤷");
  M.camera(L(2), [-.4, 1.7, 5.4], [-.5, 1.6, .4], { d: .4, tremor: .04 }); eu.gira(L(2), 0).faz(L(2), "triste", "triste"); M.etiqueta(P(2, "piorar") - .05, L(3) - .05, "PERDEU DINHEIRO E TEMPO", "vermelho"); M.emote(P(2, "dinheiro"), L(3), eu, "💸", { n: 3 }); M.som(P(2, "dinheiro"), "tristeza", .6);
  // 3: virada
  M.clarao(L(3)); M.camera(L(3), [-.6, 1.9, 6.2], [-.6, 1.8, -1.2], { d: .45 }); eu.faz(L(3), "parado", "neutro").faz(P(3, "cano"), "mostra", "rindo").faz(P(3, "conserta"), "aponta", "feliz");
  M.selo(P(3, "cano") - .1, P(3, "conserta") - .05, "O FUNIL É UM CANO", 300); M.etiqueta(P(3, "conserta") - .05, L(4) - .05, "CONSERTA DE CIMA PARA BAIXO", "azul"); M.emote(P(3, "furo"), L(4), eu, "💧"); M.destaca(3, "cano", "furo");

  // ===== o cano (de cima para baixo) =====
  const X = 3.0, Z = .2;
  const torre = O.livre(g => { [-1, 1].forEach(s => M.add(M.caixa(.1, 4.2, .1, .02), "#8a5a34", s * .62, 2.1, -.25, g)); [1.0, 1.8, 2.6, 3.4].forEach(y => M.add(M.caixa(1.34, .07, .1, .02), "#8a5a34", 0, y - .3, -.25, g)); M.add(M.caixa(1.6, .1, .9, .03), "#a07040", 0, .05, 0, g); }, X, 0, Z);
  M.pop(torre, P(4, "cano") - .1, { de: "cai" }); M.poeira(P(4, "cano") + .1, X, .1, Z + .6);
  const funil = O.livre(g => { M.add(M.cone(.55, .55, 16), "#9aa3b2", 0, 0, 0, g).rotation.x = 3.14; }, X, 4.15, Z); M.pop(funil, P(4, "funil") - .1, { de: "cai" });
  const cano = (cor, s, y) => O.livre(g => { M.add(M.cil(.2, .2, .8, 14), cor, 0, 0, 0, g); [-1, 1].forEach(k => M.add(M.cil(.25, .25, .1, 14), "#2b3040", 0, k * .38, 0, g)); const p = M.placa(1.3, .24, plaq(s, cor), 520); p.position.set(0, 0, .28); g.add(p); }, X, y, Z);
  const c1 = cano("#ee4b86", "🎬 CTR ACIMA DE 2%", 3.4), c2 = cano("#2f7df6", "🐢 VISUALIZAÇÃO BARATA", 2.6), c3 = cano("#ff7a1a", "📄 FINALIZAÇÃO ATÉ 10%", 1.8);
  const torn = O.livre(g => { M.add(M.cil(.2, .2, .45, 14), "#22b35e", 0, .1, 0, g); const b = M.add(M.cil(.09, .09, .45, 10), "#22b35e", .2, -.15, 0, g); b.rotation.z = 1.57; M.add(M.cil(.09, .07, .2, 10), "#22b35e", .42, -.25, 0, g); M.add(M.caixa(.3, .06, .06, .02), "#ffd21f", 0, .4, 0, g); const p = M.placa(1.3, .24, plaq("🎁 OFERTA FORTE", "#22b35e"), 520); p.position.set(0, -.1, .3); g.add(p); }, X, 1.0, Z);
  const porco = O.porquinho({ x: X + .45, y: .1, z: Z + .25, e: .6 }); porco.rotation.y = -.6; M.pop(porco, L(11) + .3, { de: "cai" });
  const PECAS = [[c1, 5, 6, 3.4], [c2, 7, 8, 2.6], [c3, 9, 10, 1.8], [torn, 11, 12, 1.0]];
  PECAS.forEach(([g, li, lf, y]) => { const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, y, Z + .6, "#bfe6ff", 10); M.brilha(g, L(lf) + .05, .75); M.som(L(lf) + .1, "brilho", .5); });
  // vazamentos: espirram enquanto o bloco explica, param no "Esse é"
  PECAS.forEach(([g, li, lf, y], k) => { for (let i = 0; i < 6; i++) { const d = O.livre(gg => { M.add(M.bola(.05, 1), "#3aa0ff", 0, 0, 0, gg); }, X, y, Z); d.visible = false; M.passo(t => { const t0 = L(li) + .5, t1 = L(lf); if (t < t0 || t > t1) { d.visible = false; return; } const u = ((t - t0) * 1.6 + i / 6) % 1, lado = k % 2 ? -1 : 1; d.visible = true; d.position.set(X + lado * (.25 + u * .7), y - u * u * 1.0, Z + .1 + (i % 3) * .05); }); } });
  // depois de montado: água/moedas descendo da torneira até o porquinho
  for (let i = 0; i < 10; i++) { const m = O.moeda({ r: .09 }), t0 = L(14) + i * .2; M.passo(t => { const u = seg(t, t0, t0 + .4); m.visible = u > 0 && u < 1; m.position.set(X + .42, .7 - u * .45, Z + .25); m.rotation.y = t * 11; }); M.som(t0 + .38, "moeda", .45); }

  // ===== apoio =====
  const media = [0, 1, 2].map(i => O.caixote({ x: XA - .62 + i * .62, z: ZA - .1, w: .55, h: .38, d: .45, faixa: "#7a4df0", desenho: (c, w, h) => { c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .4}px Montserrat`; c.fillText("C" + (i + 1), w / 2, h * .55); } }));
  media.forEach((g, i) => { M.pop(g, P(4, "média") + i * .12, { de: "cai" }); M.some(g, L(15)); });
  const ctr = cartao("#ee4b86", "👀", "CTR < 2%", XA - .3, 1.05), cri = cartao("#ee4b86", "🎬", "CRIATIVO", XA + .3, 1.05);
  M.pop(ctr, P(5, "Abaixo") - .05); M.pop(cri, P(5, "criativo") - .1); [ctr, cri].forEach(g => M.some(g, L(7)));
  const clq = cartao("#2f7df6", "🖱️", "SEM CLIQUE", XA - .3, 1.05), lenta = cartao("#2f7df6", "🐢", "PÁGINA LENTA", XA + .3, 1.05);
  M.pop(clq, P(7, "chama") - .05); M.pop(lenta, P(7, "lenta") - .2); [clq, lenta].forEach(g => M.some(g, L(9)));
  const todas = cartao("#ff7a1a", "📄", "TODAS: PÁGINA/OFERTA", XA - .3, 1.05), uma = cartao("#ee4b86", "🎬", "SÓ UMA: CRIATIVO", XA + .3, 1.05);
  M.pop(todas, P(9, "todas") - .05); M.pop(uma, P(9, "uma") - .1); [todas, uma].forEach(g => M.some(g, L(11)));
  const bon = [["#22b35e", "🎁", "BÔNUS", "bônus"], ["#e0a800", "⚓", "ANCORAGEM", "ancoragem"], ["#2f7df6", "⭐", "PROVA SOCIAL", "prova"], ["#7a4df0", "🛡️", "OBJEÇÕES", "objeções"]].map(([cor, em, s, w], i) => { const g = cartao(cor, em, s, XA - .75 + i * .5, 1.05); M.pop(g, P(11, w) - .1); M.some(g, L(13)); return g; });
  const chk = cartao("#22b35e", "💳", "CHECKOUT OK", XA, 1.1); M.pop(chk, P(13, "checkout") - .05); M.some(chk, L(14));

  // ===== 4: vamos montar =====
  M.camera(L(4), [1.2, 2.4, 9.6], [1.8, 2.2, -.5], { d: .5 }); eu.vai(L(4), .35, 1.2, .9).gira(L(4), 1.2).gira(L(4) + .9, .55).faz(L(4) + .85, "aponta", "rindo");
  M.etiqueta(P(4, "cano") - .1, P(4, "média") - .05, "O CANO DO FUNIL", "roxo"); M.etiqueta(P(4, "média") - .05, L(5) - .05, "MÉDIA DE 3 CAMPANHAS", "azul"); M.emote(P(4, "cano"), P(4, "média"), eu, "🔧");
  M.camera(P(4, "média"), [XA, 1.2, ZA + 5.0], [XA, .6, ZA], { d: .45 });
  const plano = t => M.camera(t, [2.6, 2.6, 10.2], [2.8, 2.25, 0], { d: .5 });
  const perto = (y, t) => M.camera(t, [X + .2, y + .2, 6.6], [X, y - .2, Z], { d: .45 });
  const apoio = (t, y = .9, dz = 5.2) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 CTR
  perto(3.4, L(5)); eu.faz(L(5), "aponta", "neutro"); apoio(P(5, "Abaixo") - .1, .75);
  M.etiqueta(P(5, "CTR") - .1, P(5, "Abaixo") - .05, "1º: O CTR", "rosa"); M.etiqueta(P(5, "Abaixo"), L(6) - .05, "ABAIXO DE 2% = CRIATIVO", "vermelho"); M.emote(P(5, "criativo"), L(6), eu, "🎬");
  fecha(6, 0, "O PRIMEIRO CANO", "primeiro");
  // 2 visualização
  perto(2.6, L(7)); eu.faz(L(7), "pensa", "neutro"); apoio(P(7, "CTR") - .1, .75);
  M.etiqueta(L(7) + .05, P(7, "CTR") - .05, "CUSTO POR VISUALIZAÇÃO", "azul"); M.etiqueta(P(7, "CTR"), P(7, "chama") - .05, "CTR BOM, VISUALIZAÇÃO CARA", "laranja"); M.etiqueta(P(7, "chama"), P(7, "lenta") - .3, "NÃO LEVA AO CLIQUE", "cinza"); M.etiqueta(P(7, "lenta") - .3, L(8) - .05, "OU PÁGINA LENTA", "vermelho"); M.emote(P(7, "lenta"), L(8), eu, "🐢");
  fecha(8, 1, "O SEGUNDO CANO", "segundo");
  // 3 finalização
  perto(1.8, L(9)); eu.faz(L(9), "mostra", "neutro"); apoio(P(9, "todas") - .2, .75);
  M.etiqueta(L(9) + .05, P(9, "Visualização") - .05, "FINALIZAÇÃO DE COMPRA", "laranja"); M.etiqueta(P(9, "Visualização"), P(9, "todas") - .05, "VISUALIZAÇÃO BARATA, FINALIZAÇÃO CARA", "laranja"); M.etiqueta(P(9, "todas"), P(9, "Cara", 1) - .05, "EM TODAS = PÁGINA OU OFERTA", "vermelho"); M.etiqueta(P(9, "Cara", 1), L(10) - .05, "SÓ EM UMA = O CRIATIVO DELA", "rosa"); M.emote(P(9, "todas"), L(10), eu, "📄");
  fecha(10, 0, "O TERCEIRO CANO", "terceiro");
  // 4 torneira
  perto(1.0, L(11)); eu.faz(L(11), "cruza", "neutro"); apoio(P(11, "Coloque") - .2, .75, 5.6);
  M.etiqueta(L(11) + .05, P(11, "oferta") - .05, "FINALIZAÇÃO BARATA, CPA ALTO", "verde"); M.etiqueta(P(11, "oferta"), P(11, "Coloque") - .05, "OFERTA FRACA", "vermelho"); M.etiqueta(P(11, "Coloque"), L(12) - .05, "REFORCE A OFERTA", "verde"); M.emote(P(11, "Coloque"), L(12), eu, "🎁");
  fecha(12, 1, "A TORNEIRA", "torneira");
  // ===== 13: checkout =====
  apoio(L(13), .9, 4.6); eu.faz(L(13), "ombros", "neutro"); M.etiqueta(P(13, "checkout") - .1, L(14) - .05, "CHECKOUT QUASE NUNCA É O PROBLEMA", "azul"); M.destaca(13, "nunca"); M.emote(P(13, "nunca"), L(14), eu, "💳");
  // ===== 14: parabéns =====
  M.camera(L(14), [2.0, 2.7, 11.4], [2.2, 2.1, -.4], { d: .5 }); M.estouro(L(14) + .05, P(14, "mostra") - .1, "SEM VAZAMENTO!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 4.3, .6, 90); M.confete(L(14) + .3, .3, 2.6, .8, 70);
  M.selo(P(14, "mostra"), L(15) - .05, "CANO MONTADO", 452); M.destaca(14, "Parabéns", "cano");
  f3.vai(L(14) - .3, 4.8, 1.4, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); PECAS.forEach(([g], i) => M.brilha(g, L(14) + .2 + i * .08, .5));
  // ===== 15: amigo =====
  M.camera(L(15), [.0, 1.75, 5.6], [.6, 1.5, .8], { d: .45 }); eu.vai(L(15) - .3, .5, 1.6, .5).gira(L(15), .9).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(15, "vende"), L(16), eu, "😅"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [.8, 1.85, 7.0], [1.2, 1.6, .8]); eu.gira(L(16), .1).faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva"); M.assinatura(P(16, "perder"));
}
