// "As 5 colunas que mostram o lucro" — estilo Mundo 3D
export const cenario = "parque";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp } = U;

  // ===== quadro do gerenciador (muda de estado junto com a história) =====
  const COL = [["CTR", 10, "#ee4b86"], ["VISUALIZAÇÃO", 12, "#2f7df6"], ["FINALIZAÇÃO", 14, "#ff7a1a"], ["CPA", 16, "#7a4df0"], ["GRANA NO BOLSO", 18, "#22b35e"]];
  const tErro = P(3, "números"), tPainel = L(8), tLucro = P(19, "Parabéns");
  const quadro = O.quadro({ x: 1.75, z: -2.3, w: 2.1, h: 3.1, base: 1.35, desenha: (c, w, h, t) => {
    const est = t < tErro ? 0 : t < tPainel ? 1 : t < tLucro ? 2 : 3; const g = c.createLinearGradient(0, 0, 0, h), cs = [["#0f7b8a", "#1c4fa0"], ["#4b1020", "#220a16"], ["#f7f9fc", "#dfe8f5"], ["#0f8a5a", "#0f5a8a"]][est]; g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = est === 2 ? "#14213d" : "#fff"; M.rr(c, 24, 24, 232, 50, 12); c.fill(); c.fillStyle = est === 2 ? "#fff" : "#14213d"; c.font = "900 25px Montserrat"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GERENCIADOR", 140, 51);
    const tit = (s, f, y, cor) => { c.font = `900 ${f}px Montserrat`; c.fillStyle = cor; c.fillText(s, w / 2, y); };
    if (est === 0) { tit("CPM LINDO!", 82, 155, "#fff"); const k = back(seg(t, .12, .5)); c.save(); c.translate(w / 2, 400); c.scale(k, k); c.font = "230px 'Noto Color Emoji'"; c.fillText("😍", 0, 0); c.restore(); for (let i = 0; i < 6; i++) { const q = back(seg(t, .2 + i * .07, .55 + i * .07)), a = (70 + i * 36) * q; c.fillStyle = i > 3 ? "#39e27d" : "#8cf2b2"; M.rr(c, 70 + i * 84, h - 60 - a, 62, a, 8); c.fill(); } }
    if (est === 1) { tit("NÚMEROS", 82, 160, "#ff9aa8"); tit("ERRADOS", 82, 245, "#ff9aa8"); ["CPM", "ALCANCE", "FREQUÊNCIA"].forEach((s, i) => { const y = 390 + i * 140, k = seg(t, tErro + .25 + i * .18, tErro + .42 + i * .18); c.fillStyle = "rgba(255,255,255,.14)"; M.rr(c, 50, y - 52, w - 100, 104, 18); c.fill(); c.textAlign = "left"; c.font = "900 50px Montserrat"; c.fillStyle = "#fff"; c.fillText(s, 80, y + 3); c.textAlign = "center"; c.strokeStyle = "#ff3347"; c.lineWidth = 15; c.lineCap = "round"; c.beginPath(); c.moveTo(62, y); c.lineTo(62 + (w - 124) * k, y); if (k > 0) c.stroke(); }); }
    if (est === 2) { tit("PAINEL CERTO", 68, 145, "#14213d"); COL.forEach(([s, li, cor], i) => { const y = 270 + i * 130, t1 = L(li) + .1, k = back(seg(t, t1, t1 + .3)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 6; M.rr(c, 36, y - 48, w - 72, 100, 18); c.fill(); c.stroke(); if (k > 0) { c.save(); c.translate(92, y + 2); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 31, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 9; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-14, 1); c.lineTo(-3, 12); c.lineTo(15, -11); c.stroke(); c.restore(); c.textAlign = "left"; let f = 46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - 200) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, 142, y + 4); c.textAlign = "center"; } else { c.fillStyle = "#b9c5d8"; c.font = "900 46px Montserrat"; c.fillText(i + 1 + "", 92, y + 4); } }); }
    if (est === 3) { if (!M.modoCapa) tit("LUCRO!", 128, 180, "#fff"); for (let i = 0; i < 7; i++) { const q = back(seg(t, tLucro + .15 + i * .08, tLucro + .5 + i * .08)), a = (90 + i * 72) * q; c.fillStyle = i > 4 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 44 + i * 78, h - 50 - a, 60, a, 8); c.fill(); } }
  } });

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: 0, gira: 1.0 });
  const f1 = M.figurante(0, { x: 3.95, z: -.4, gira: -.75 }), f2 = M.figurante(1, { x: 4.75, z: -1.45, gira: -.8 }), f3 = M.figurante(2, { x: -.15, z: -1.5, gira: .45 }), f4 = M.figurante(4, { x: -1.0, z: -2.0, gira: .5 });
  [f1, f2, f3, f4].forEach(f => f.faz(0, "parado", "neutro"));

  // ===== 0: CPM lindo =====
  M.camera(0, [-3.1, 1.75, 6.1], [.72, 1.75, -.4]); M.pop(quadro, .02);
  eu.faz(0, "parado", "feliz").faz(P(0, "CPM"), "apontaE", "rindo"); M.etiqueta(P(0, "gerenciador"), P(0, "lindo") + .1, "GERENCIADOR ABERTO", "azul", 800); M.emote(P(0, "lindo") - .1, L(1), eu, "😍");
  // ===== 1: aumenta o orçamento =====
  const maq = O.cofreMaquina({ x: -1.62, z: .1 }); maq.rotation.y = .25; M.pop(maq, L(1) + .15, { de: "cai" }); M.poeira(L(1) + .37, -1.62, .1, .5);
  eu.faz(P(1, "comemora"), "comemora", "rindo").gira(P(1, "aumenta") - .15, -1.0).faz(P(1, "aumenta"), "apontaE", "feliz");
  M.camera(P(1, "então") + .1, [-1.5, 2.0, 8.1], [-.78, 1.45, 0]); M.etiqueta(P(1, "aumenta"), L(2) - .02, "ORÇAMENTO ↑", "amarelo");
  M.passo(t => { maq.botao.rotation.z = -2.2 * eo(seg(t, P(1, "aumenta"), P(1, "aumenta") + .6)); });
  for (let i = 0; i < 5; i++) { const m = O.moeda({}), t0 = P(1, "aumenta") + i * .17; M.passo(t => { const u = seg(t, t0, t0 + .45); m.visible = u > 0 && u < 1; m.position.set(-.35 - u * 1.27, 1.35 + Math.sin(u * 3.14) * 1.1 + u * .3, .5 - u * .15); m.rotation.y = t * 12; }); M.som(t0 + .42, "moeda", .7); }
  // ===== 2: bolso vazio =====
  eu.bolsoVazio(P(2, "bolso") - .05, P(3, "números")); M.some(maq, L(5));
  eu.gira(L(2), .1).faz(L(2), "parado", "neutro").faz(P(2, "vazio") - .1, "ombros", "susto");
  M.camera(L(2), [-.25, 1.75, 5.2], [0, 1.3, 0]); M.camera(P(2, "bolso"), [.1, 1.9, 4.5], [.05, 1.3, .1], { d: .4, tremor: .05 });
  M.etiqueta(P(2, "mês"), P(2, "ele") - .05, "FIM DO MÊS", "cinza"); M.etiqueta(P(2, "ele"), L(3) - .05, "BOLSO VAZIO", "vermelho", 260); M.emote(P(2, "vazio"), L(3), eu, "💸", { n: 3 }); M.fala(P(2, "está"), L(3), eu, "Cadê?!", 1);
  // ===== 3: rebobina → números errados =====
  M.rebobina(L(3) - .1, .6); M.camera(L(3) + .05, [-1.1, 1.9, 5.9], [1.0, 2.05, -1], { d: .5 }); eu.gira(L(3) + .1, 1.0).faz(L(3) + .1, "parado", "neutro").faz(tErro, "susto", "susto");
  M.etiqueta(tErro, L(4) - .05, "NÚMEROS ERRADOS", "vermelho"); M.emote(tErro + .1, L(4), eu, "❗"); M.som(tErro, "erro", .8);
  // ===== 4–5: balões da vaidade que estouram =====
  const B = [["CPM", "#ff5a7a", .98, 2.1], ["ALCANCE", "#3aa0ff", 1.5, 3.02], ["FREQUÊNCIA", "#ffb020", 2.0, 2.1]].map(([s, cor, x, y]) => O.balao({ x, y, z: .5, cor, texto: s })); const tb = [P(4, "CPM"), P(4, "alcance"), P(4, "frequência")];
  B.forEach((b, i) => { M.pop(b, Math.max(L(4), tb[i] - .05)); const te = F(5) + .02 + i * .13; M.some(b, te, {}); M.som(te, "estoura", .9); M.confete(te, b.position.x, b.position.y, b.position.z, 22, [["#ff5a7a"], ["#3aa0ff"], ["#ffb020"]][i], .8); });
  M.camera(L(4), [1.2, 2.0, 7.4], [1.42, 2.15, .2]); eu.faz(L(4), "mostra", "neutro").gira(L(4), .8).faz(P(4, "não"), "ombros", "neutro"); M.etiqueta(P(4, "não"), L(5) - .04, "NÃO MOSTRAM LUCRO", "vermelho", 380);
  M.selo(P(5, "métricas"), F(5) + .12, "MÉTRICAS DE VAIDADE", 330); B.forEach(b => M.brilha(b, P(5, "métricas"), .5)); M.destaca(5, "vaidade");
  // ===== 6: triste, nuvem de chuva =====
  const nuv = O.nuvem({ x: .02, y: 2.62, z: .12, e: .95 }); M.pop(nuv, L(6) + .1, { som: "trovao" }); M.some(nuv, P(7, "Funciona") + .05, { som: "pop" });
  eu.gira(L(6) - .1, 0).faz(L(6), "triste", "triste"); M.camera(L(6), [.35, 1.6, 5.6], [.1, 1.62, 0]); M.etiqueta(P(6, "pensa"), L(7) - .02, "“ANÚNCIO NÃO FUNCIONA…”", "cinza"); M.som(P(6, "triste"), "tristeza", .7);
  // ===== 7: funciona, sim =====
  M.camera(L(7), [-.35, 1.75, 4.7], [.05, 1.5, 0], { d: .35 }); M.clarao(L(7)); M.etiqueta(L(7) + .02, P(7, "você") - .02, "FUNCIONA, SIM!", "verde"); eu.faz(L(7), "parado", "neutro").faz(P(7, "você"), "pensa", "neutro"); M.etiqueta(P(7, "você") + .02, L(8) - .05, "PAINEL ERRADO", "laranja"); M.emote(P(7, "errado") - .1, L(8), eu, "❓");
  // ===== 8: vamos montar =====
  const X = 2.62, Z = .25; const base = O.livre(g => { M.add(M.cil(1.35, 1.45, .1, 24), "#c9a36b", 0, .05, 0, g); }, X, 0, Z); M.pop(base, P(8, "montar"), { de: "cai" }); M.poeira(P(8, "montar") + .2, X, .1, Z + .6);
  eu.vai(L(8), 1.18, .5, .8).gira(L(8), 1.2).gira(L(8) + .8, .75).faz(L(8) + .75, "aponta", "rindo"); M.camera(L(8), [1.2, 1.9, 7.4], [1.85, 1.75, -.2], { d: .7 }); M.etiqueta(P(8, "painel"), L(9) - .05, "SÓ 5 COLUNAS", "roxo"); M.emote(P(8, "certo"), L(9), eu, "💡");
  // ===== as 5 peças =====
  const emo = s => (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .62}px "Noto Color Emoji"`; s.forEach((e, i) => c.fillText(e, w * (i + .5) / s.length, h * .55)); };
  const num = (e, s, cor) => (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .56}px "Noto Color Emoji"`; c.fillText(e, w * .24, h * .55); let f = h * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w * .5) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, w * .67, h * .54); };
  const pc = [[1.7, 9, "atenção", "#ee4b86", num("👀", "+2%", "#d42f6c")], [1.52, 11, "página", "#2f7df6", emo(["📄", "👤"])], [1.34, 13, "comprar", "#ff7a1a", num("🛒", "10%", "#d9550a")], [1.16, 15, "venda", "#7a4df0", num("🏷️", "CPA", "#6035d8")]];
  const cx = pc.map(([w, li, pal, cor, des], i) => { const g = O.caixote({ x: X, y: .1 + i * .5, z: Z, w, d: w * .72, h: .5, faixa: cor, desenho: des }); g.rotation.y = -.16; const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, .15 + i * .5, Z + .5, "#f1e4c6", 12); M.brilha(g, L(li + 1) + .05, .75); return g; });
  const porco = O.porquinho({ x: X, y: 2.1, z: Z, e: .95 }); porco.rotation.y = -.75; M.pop(porco, L(17) + .1, { de: "cai" }); M.brilha(porco, L(18) + .05, .8);
  // câmera alterna: peça por peça (perto) → plano do conceito (boneco + torre)
  const perto = (i, li, lado = 1) => M.camera(L(li), [X - .8 * lado, 1.35 + i * .4, 6.7], [X - .12, .62 + i * .5, 0]);
  const plano = (li, i) => M.camera(L(li), [1.35, 1.9, 8.3], [1.98, 1.98, 0], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li, i); M.selo(L(li) + .25, F(li) + .24, s, 265); M.destaca(li, ...pal); eu.gira(L(li), .25).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta") => eu.gira(L(li), .95).faz(L(li), pose, "feliz");
  // 1 CTR
  perto(0, 9, -1); olha(9); f1.faz(P(9, "chama"), "susto", "susto").faz(P(9, "referência"), "parado", "feliz"); f2.faz(P(9, "chama") + .1, "parado", "susto").faz(P(9, "referência"), "acena", "feliz"); M.emote(P(9, "chama"), P(9, "referência"), f1, "❗"); M.etiqueta(P(9, "criativo"), P(9, "referência") - .05, "CHAMA ATENÇÃO?", "rosa"); M.etiqueta(P(9, "acima") - .1, L(10) - .03, "ACIMA DE 2%", "verde");
  fecha(10, 0, "CTR", "CTR");
  // 2 visualização da página
  perto(1, 11, 1); olha(11, "pensa"); M.etiqueta(P(11, "quanto"), L(12) - .04, "CADA VISITA NA PÁGINA", "azul"); f3.vai(P(11, "pessoa"), .45, -1.0, .8).faz(P(11, "pessoa"), "parado", "feliz"); M.emote(P(11, "custa"), P(11, "página"), eu, "💰"); fecha(12, 1, "CUSTO POR VISUALIZAÇÃO", "visualização");
  // 3 finalização
  perto(2, 13, -1); olha(13); f1.vai(P(13, "quem"), 4.0, .15, .6).faz(P(13, "comprar"), "acena", "rindo"); M.etiqueta(P(13, "quem"), P(13, "régua") - .06, "COMEÇOU A COMPRAR", "laranja"); M.etiqueta(P(13, "régua"), L(14) - .04, "ATÉ 10% DO TICKET", "verde"); M.emote(P(13, "comprar"), P(13, "régua"), f1, "🛒"); fecha(14, 2, "FINALIZAÇÃO DE COMPRA", "finalização", "compra");
  // 4 CPA
  perto(3, 15, 1); olha(15, "pensa"); M.etiqueta(P(15, "quanto"), P(15, "tem") - .05, "QUANTO CUSTA A VENDA", "roxo"); M.etiqueta(P(15, "abaixo"), L(16) - .04, "ABAIXO DO TICKET MÉDIO", "verde"); f2.faz(P(15, "venda"), "comemora", "rindo").faz(L(16), "parado", "feliz"); fecha(16, 3, "CPA", "CPA");
  // 5 grana no bolso
  M.camera(L(17), [X - .7, 2.5, 6.4], [X - .05, 2.3, 0]); olha(17); M.etiqueta(P(17, "valor"), P(17, "menos") - .04, "ENTROU", "verde"); M.etiqueta(P(17, "menos"), L(18) - .04, "ENTROU − GASTOU", "amarelo");
  for (let i = 0; i < 9; i++) { const m = O.moeda({ r: .14 }), t0 = P(17, "valor") + i * .16 + (i > 4 ? .5 : 0); M.passo(t => { const u = seg(t, t0, t0 + .42); m.visible = u > 0 && u < 1; m.position.set(X + Math.sin(i * 2) * .3 * (1 - u), 4.4 - u * u * 1.35, Z + .05); m.rotation.y = t * 11; }); M.som(t0 + .4, "moeda", .6); }
  fecha(18, 4, "GRANA NO BOLSO", "grana", "bolso");
  // ===== 19: parabéns =====
  M.camera(L(19), [1.6, 2.2, 9.6], [1.85, 2.1, -.4], { d: .5 }); M.estouro(L(19) + .05, P(19, "painel") + .1, "LUCRO!", 330); M.som(L(19), "vitoria"); M.confete(L(19) + .05, X, 3, .6, 90); M.confete(L(19) + .3, .4, 2.6, .6, 70); M.selo(P(19, "painel") + .12, L(20) - .05, "PAINEL DO LUCRO", 265); M.destaca(19, "Parabéns", "lucro");
  eu.gira(L(19), .2).faz(L(19), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(19) + i * .07, "comemora", "rindo")); M.brilha(quadro, L(19), .4);
  // ===== 20: CTA =====
  M.camera(L(20), [.75, 1.85, 7.2], [1.6, 1.75, 0]); eu.gira(L(20), .05).faz(L(20), "acena", "rindo"); M.etiqueta(P(20, "perfil") - .1, P(20, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(20, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(20, "salva"), M.dur, eu, "🔖"); M.destaca(20, "Segue", "salva"); M.assinatura(P(20, "perder"));
}
