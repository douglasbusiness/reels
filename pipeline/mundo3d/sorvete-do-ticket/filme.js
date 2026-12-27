// "Sorvete do ticket médio" — explicação didática (order bump e upsell), pela skill da Seleta: produto de R$ 47 → custo por venda
// máximo de uns R$ 30 a 35; ideal = produto da frente + pelo menos 3 order bumps que completem (não atrapalhem) + 1 ou 2 upsells;
// ticket médio = produto + order bumps e upsells que costumam sair; quanto maior o ticket médio, maior o custo por venda que a
// operação aguenta; finalização de compra até 10% do ticket médio.
// Estilo Mundo 3D, cenário noite, metáfora: sorvete montado peça por peça (casquinha, bolas, cobertura, cereja).
export const cenario = "noite";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp } = U;

  // ===== quadro =====
  const PEC = [["🍦", "PRODUTO DA FRENTE", "#ff7a1a", 5], ["🍨", "3 ORDER BUMPS", "#ee4b86", 7], ["🍫", "1 OU 2 UPSELLS", "#7a4df0", 9], ["🍒", "TICKET MÉDIO", "#ee3148", 11]];
  const est = t => { let e = 0; [L(1), L(2), L(4), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#2f7df6", "#173f8a"], ["#5a1022", "#1f0710"], ["#5b6476", "#2b3040"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 3 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("PRODUTO", w / 2, 100, 90); tx("R$ 47", w / 2, 220, 130, "#ffd21f"); const k = ent(P(0, "aguenta") - .1); if (k > 0) { c.save(); c.translate(w / 2, 420); c.scale(k, k); tx("VENDA ATÉ", 0, 0, 70); tx("~R$ 35", 0, 110, 110, "#9ff7c1"); c.restore(); } emo("🍦", w / 2, 720, 150, ent(.2)); }
    if (e === 1) { tx("SEM", w / 2, 110, 110, "#ff9aa8"); tx("LUCRO", w / 2, 230, 110, "#ff9aa8"); emo("😩", w / 2, 480, 220, ent(L(1) + .1)); }
    if (e === 2) { tx("VENDE", w / 2, 110, 104); tx("1 COISA SÓ", w / 2, 225, 96, "#ffd21f"); emo("1️⃣", w / 2, 480, 220, ent(P(2, "coisa") - .1)); }
    if (e === 3) { tx("SORVETE DO TICKET", w / 2, 80, 56); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 46, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 4) { emo("💰", w / 2, 190, 170, ent(L(14), .35)); if (!M.modoCapa) { tx("SOBRA", w / 2, 380, 110); tx("LUCRO", w / 2, 500, 120, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#ee4b86", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(4, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(2, { x: 5.9, z: -1.6, gira: -.8 }), f3 = M.figurante(1, { x: 5.4, z: -.4, gira: -.7 }), f4 = M.figurante(0, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = .9, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);
  const placaGrande = (s, cor, x, y, z, w = 1.3, h = .3, fundo = "#fff", tinta = "#14213d") => O.livre(g => { const p = M.placa(w, h, plaq(s, cor, fundo, tinta), 520); g.add(p); }, x, y, z);

  // ===== 0–3: produto sozinho =====
  const p47 = cartao("#ff7a1a", "🏷️", "PRODUTO R$ 47", XA - .3, 1.0), teto = cartao("#22b35e", "🎯", "VENDA ATÉ ~R$ 35", XA + .3, 1.0);
  M.pop(p47, P(0, "quarenta") - .1); M.pop(teto, P(0, "aguenta") - .1); [p47, teto].forEach(g => M.some(g, L(1) + .05));
  const imp = cartao("#6b7280", "🧾", "IMPOSTOS", XA - .3, 1.0), off = cartao("#ee3148", "⛔", "DESLIGOU", XA + .3, 1.0);
  M.pop(imp, P(1, "impostos") - .15); M.pop(off, P(1, "desliga") - .1); [imp, off].forEach(g => M.some(g, L(2) + .05)); M.som(P(1, "desliga"), "erro", .6);
  const so1 = cartao("#5b6476", "1️⃣", "UMA COISA SÓ", XA, 1.0); M.pop(so1, P(2, "coisa") - .1); M.some(so1, L(4));
  const nuv = O.nuvem({ x: -.6, y: 2.45, z: .5, e: .7 }); M.pop(nuv, L(3), { som: "trovao" }); M.some(nuv, L(4) + .2, { som: "pop" });

  M.camera(0, [-1.0, 2.4, 9.2], [-.9, 2.05, .2]); M.selo(.03, P(0, "aguenta") - .05, "R$ 47 NÃO DÁ LUCRO?", 215);
  eu.faz(0, "apontaE", "neutro").faz(P(0, "aguenta"), "mostra", "neutro"); M.etiqueta(P(0, "aguenta") - .05, L(1) - .05, "CUSTO POR VENDA ATÉ ~R$ 35", "verde"); M.emote(P(0, "trinta"), L(1), eu, "🤔"); M.destaca(0, "quarenta", "sete");
  M.camera(L(1), [-1.3, 2.0, 6.6], [-1.2, 1.4, ZA - .4], { d: .45 }); eu.faz(L(1), "pensa", "neutro").faz(P(1, "desliga") - .1, "apontaE", "bravo");
  M.etiqueta(L(1) + .05, P(1, "desliga") - .05, "PASSOU DISSO: SEM LUCRO", "vermelho"); M.etiqueta(P(1, "desliga"), L(2) - .05, "DESLIGOU A CAMPANHA", "vermelho"); M.emote(P(1, "desliga"), L(2), eu, "😤");
  M.camera(L(2), [-.6, 2.3, 6.6], [-.6, 2.1, 0], { d: .45 }); eu.faz(L(2), "susto", "susto").faz(P(2, "oferta"), "ombros", "neutro");
  M.etiqueta(L(2) + .05, P(2, "oferta") - .05, "NÃO É O ANÚNCIO", "verde"); M.etiqueta(P(2, "oferta"), L(3) - .05, "A OFERTA VENDE 1 COISA SÓ", "laranja"); M.destaca(2, "coisa", "só");
  M.camera(L(3), [-.4, 1.8, 5.4], [-.5, 1.7, .2], { d: .4, tremor: .04 }); eu.faz(L(3), "triste", "triste"); M.som(L(3), "tristeza", .6); M.etiqueta(P(3, "cara") - .2, L(4) - .05, "QUALQUER ALTA VIRA PREJUÍZO", "vermelho"); M.destaca(3, "prejuízo");

  // ===== o sorvete =====
  const X = 2.7, Z = .4;
  const mesa = O.livre(g => { M.add(M.cil(.55, .55, .08, 18), "#f6f8fc", 0, .9, 0, g); M.add(M.cil(.08, .08, .9, 8), "#c9d1dc", 0, .45, 0, g); M.add(M.cil(.4, .45, .06, 14), "#c9d1dc", 0, .03, 0, g); }, X, 0, Z); M.pop(mesa, P(4, "sorvete") - .1, { de: "cai" });
  // 1 casquinha
  const casq = O.livre(g => { const c = M.add(M.cone(.42, 1.1, 14), "#e0a24a", 0, 1.5, 0, g); c.rotation.x = 3.1416; for (let i = 0; i < 3; i++) M.add(M.cil(.4 - i * .12, .4 - i * .12, .03, 14), "#c4822c", 0, 1.85 - i * .3, 0, g); const p = M.placa(1.25, .24, plaq("🍦 PRODUTO DA FRENTE", "#ff7a1a"), 520); p.position.set(0, 1.35, .62); g.add(p); }, X, 0, Z);
  // 2 bolas (3 order bumps)
  const bolas = [["#ff8fb1", 2.32, .44], ["#ffe07a", 2.9, .4], ["#8fd6ff", 3.42, .36]].map(([cor, y, r]) => O.livre(g => { M.add(M.bola(r, 2), cor, 0, 0, 0, g); }, X, y, Z));
  const plB = placaGrande("🍨 3 ORDER BUMPS", "#ee4b86", X, 2.75, Z + .62, 1.25, .24);
  // 3 cobertura (upsell)
  const cob = O.livre(g => { const b = M.add(M.bola(.38, 2), "#6b3a1f", 0, 0, 0, g); b.scale.y = .45; for (let i = 0; i < 6; i++) { const a = i * 1.05; M.add(M.capsula(.05, .14), "#6b3a1f", Math.cos(a) * .33, -.12, Math.sin(a) * .33, g); } const p = M.placa(1.15, .22, plaq("🍫 1 OU 2 UPSELLS", "#7a4df0"), 520); p.position.set(0, .15, .62); g.add(p); }, X, 3.7, Z);
  // 4 cereja (ticket médio)
  const cer = O.livre(g => { M.add(M.bola(.13, 2), "#ee3148", 0, 0, 0, g); const h = M.add(M.cil(.012, .012, .22, 4), "#3c8f3c", .04, .17, 0, g); h.rotation.z = -.4; const p = M.placa(1.1, .22, plaq("🍒 TICKET MÉDIO", "#ee3148"), 520); p.position.set(0, .42, .2); g.add(p); }, X, 3.95, Z);
  M.pop(casq, L(5) + .12, { de: "cai" }); M.poeira(L(5) + .32, X, 1.0, Z + .6, "#ffffff", 12); M.brilha(casq, L(6) + .05, .75);
  const tb = [L(7) + .12, P(7, "pelo") - .05, P(7, "três") - .05];
  bolas.forEach((g, i) => { M.pop(g, tb[i], { de: "cai" }); M.brilha(g, L(8) + .05 + i * .06, .75); }); M.pop(plB, L(8) - .05); M.brilha(plB, L(8) + .05, .6);
  M.pop(cob, L(9) + .12, { de: "cai" }); M.brilha(cob, L(10) + .05, .75);
  M.pop(cer, L(11) + .12, { de: "cai" }); M.brilha(cer, L(12) + .05, .75);
  M.som(L(12) + .1, "tcharam", .5);
  const PECAS = [casq, ...bolas, cob, cer];

  // ===== apoio =====
  const chk = cartao("#ee4b86", "☑️", "MARCA NO CHECKOUT", XA - .3, 1.0), comp = cartao("#22b35e", "🧩", "COMPLETA O PRODUTO", XA + .3, 1.0);
  M.pop(chk, P(7, "marca") - .1); M.pop(comp, P(7, "completar") - .1); [chk, comp].forEach(g => M.some(g, L(9)));
  const dep = cartao("#7a4df0", "➕", "DEPOIS DA COMPRA", XA, 1.0); M.pop(dep, P(9, "depois") - .1); M.some(dep, L(11));
  const soma = cartao("#2f7df6", "🧮", "TICKET MÉDIO", XA - .3, 1.0), agu = cartao("#22b35e", "📈", "AGUENTA MAIS", XA + .3, 1.0);
  M.pop(soma, P(11, "ticket") - .1); M.pop(agu, P(11, "aguenta") - .1); [soma, agu].forEach(g => M.some(g, L(12)));
  const dez = placaGrande("🛒 FINALIZAÇÃO ATÉ 10% DO TICKET MÉDIO", "#2f7df6", X + .25, 1.1, Z + 1.0, 1.45, .24); M.pop(dez, L(13) + .3); M.some(dez, L(15));

  // ===== 4: vamos montar =====
  M.camera(L(4), [1.6, 2.6, 8.8], [2.2, 2.2, -.2], { d: .5 }); eu.vai(L(4), 1.25, 1.7, .9).gira(L(4), 1.2).gira(L(4) + .9, .55).faz(L(4) + .85, "aponta", "rindo");
  M.etiqueta(P(4, "sorvete") - .1, P(4, "quatro") - .05, "O SORVETE DO TICKET MÉDIO", "rosa"); M.etiqueta(P(4, "quatro"), L(5) - .05, "4 PEÇAS", "amarelo"); M.emote(P(4, "sorvete"), L(5), eu, "🍦");
  const plano = t => M.camera(t, [2.3, 2.7, 9.4], [2.4, 2.2, .3], { d: .5 });
  const perto = (y, t, lado = 1) => M.camera(t, [X + .6 * lado, y + .2, Z + 4.4], [X, y - .3, Z], { d: .45 });
  const apoio = (t, y = 1.0, dz = 4.8) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { corta: true });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 casquinha
  perto(1.5, L(5), 1); eu.faz(L(5), "aponta", "neutro"); M.etiqueta(P(5, "casquinha") - .1, P(5, "produto") - .05, "A CASQUINHA", "laranja"); M.etiqueta(P(5, "produto"), L(6) - .05, "O PRODUTO DO ANÚNCIO", "laranja"); M.emote(P(5, "anúncio") - .2, L(6), eu, "🍦");
  fecha(6, 0, "A BASE", "base");
  // 2 bolas
  perto(2.8, L(7), -1); eu.faz(L(7), "mostra", "neutro"); apoio(P(7, "marca") - .2);
  M.etiqueta(P(7, "order") - .1, P(7, "marca") - .1, "ORDER BUMP", "rosa"); M.etiqueta(P(7, "marca") - .1, P(7, "ideal") - .05, "EXTRA NO CHECKOUT, ANTES DE PAGAR", "rosa"); M.camera(P(7, "ideal") - .1, [X - .5, 3.0, Z + 4.6], [X, 2.6, Z], { d: .45 });
  M.etiqueta(P(7, "ideal") - .05, P(7, "completar") - .1, "PELO MENOS 3", "amarelo"); apoio(P(7, "completar") - .3); M.etiqueta(P(7, "completar") - .1, L(8) - .05, "COMPLETA, NÃO ATRAPALHA", "verde"); M.emote(P(7, "três"), P(7, "completar"), eu, "3️⃣");
  fecha(8, 1, "AS BOLAS", "bolas");
  // 3 cobertura
  perto(3.7, L(9), 1); eu.faz(L(9), "pensa", "neutro"); apoio(P(9, "depois") - .2);
  M.etiqueta(P(9, "upsell") - .1, P(9, "depois") - .05, "UPSELL", "roxo"); M.etiqueta(P(9, "depois") - .05, P(9, "Um") - .05, "OFERTA DEPOIS DA COMPRA", "roxo"); M.etiqueta(P(9, "Um") - .05, L(10) - .05, "1 OU 2 JÁ BASTAM", "amarelo"); M.emote(P(9, "Um"), L(10), eu, "✌️");
  fecha(10, 0, "A COBERTURA", "cobertura");
  // 4 cereja
  perto(4.0, L(11), -1); eu.faz(L(11), "aponta", "neutro"); apoio(P(11, "ticket") - .3);
  M.etiqueta(P(11, "conta") - .1, P(11, "ticket") - .05, "PRODUTO + BUMPS + UPSELLS", "azul"); M.etiqueta(P(11, "ticket") - .05, P(11, "maior") - .05, "= TICKET MÉDIO", "azul"); M.camera(P(11, "maior") - .1, [X + .3, 2.8, Z + 6.0], [X, 2.4, Z], { d: .45 });
  M.etiqueta(P(11, "maior") - .05, L(12) - .05, "AGUENTA UM CUSTO POR VENDA MAIOR", "verde"); M.emote(P(11, "aguenta"), L(12), eu, "📈"); M.destaca(11, "ticket", "médio");
  fecha(12, 1, "A CEREJA", "cereja");
  // 13: finalização 10%
  M.camera(L(13), [X + .25, 2.0, Z + 6.2], [X + .2, 1.5, Z + .6], { d: .45 }); eu.faz(L(13), "mostra", "feliz"); M.etiqueta(P(13, "finalização") - .1, L(14) - .05, "ATÉ 10% DO TICKET MÉDIO", "azul"); M.emote(P(13, "dez"), L(14), eu, "🛒"); M.destaca(13, "dez", "cento");
  // ===== 14: parabéns =====
  M.camera(L(14), [2.0, 2.9, 11.0], [2.2, 2.2, -.2], { d: .5 }); M.estouro(L(14) + .05, P(14, "sorvete") + .1, "QUE DELÍCIA!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 4.4, .6, 90); M.confete(L(14) + .3, .3, 2.6, .8, 70);
  M.selo(P(14, "lucro") - .3, L(15) - .05, "SORVETE MONTADO", 452); M.destaca(14, "Parabéns", "lucro");
  f3.vai(L(14) - .3, 4.8, 1.4, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); PECAS.forEach((g, i) => M.brilha(g, L(14) + .2 + i * .08, .5));
  // ===== 15: amigo =====
  M.camera(L(15), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(15) - .4, -.5, 1.4, .6).gira(L(15), .1).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(15, "prejuízo") - .2, L(16), eu, "😅"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva"); M.assinatura(P(16, "perder"));
}
