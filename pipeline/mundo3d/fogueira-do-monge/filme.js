// "Fogueira do modo monge" — estratégia da Seleta (Regra nº 1 + ecossistema + modo monge): campanha que já vendeu não se desliga
// pelo dia; decide pelo período máximo (dentro do CPA = fica ligada); até 7 dias sem vender não é motivo (verba baixa, ela volta);
// ROAS menor que o das outras não mata (ponto de contato do ecossistema); CPM, CPC, alcance, frequência e "aprendizado" não são
// motivo para mexer; só desliga quando no máximo saiu do ROI, e sempre anúncio por anúncio antes.
// Estilo Mundo 3D, cenário neve, metáfora: fogueira montada peça por peça (pedras, lenha, fogo, chaleira).
export const cenario = "neve";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back } = U;

  // ===== quadro =====
  const PEC = [["🪨", "DECIDE PELO MÁXIMO", "#6b7280", 5], ["🪵", "7 DIAS NÃO É MOTIVO", "#a8693a", 7], ["🔥", "ROAS MENOR NÃO MATA", "#ff7a1a", 9], ["🫖", "CPM E CPC NÃO MANDAM", "#2f7df6", 11]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#5a1022", "#1f0710"], ["#5a1022", "#1f0710"], ["#5b6476", "#2b3040"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 4 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("3 DIAS SEM", w / 2, 100, 100); tx("VENDA", w / 2, 215, 110); const k = ent(P(0, "desligou") - .1); if (k > 0) { c.save(); c.translate(w / 2, 400); c.scale(k, k); tx("DESLIGOU?", 0, 0, 100, "#ffd21f"); c.restore(); } emo("🧯", w / 2, 640, 170, ent(.2)); }
    if (e === 1) { tx("ZERO", w / 2, 110, 120, "#ff9aa8"); tx("HOJE", w / 2, 230, 110, "#ff9aa8"); emo("😱", w / 2, 500, 210, ent(L(1) + .1)); }
    if (e === 2) { tx("DO ZERO", w / 2, 110, 110); tx("DE NOVO", w / 2, 230, 110, "#ffd21f"); emo("🔁", w / 2, 500, 210, ent(L(2) + .1)); }
    if (e === 3) { tx("CONTA MAIS", w / 2, 110, 100, "#ff9aa8"); tx("CARA", w / 2, 230, 120, "#ff9aa8"); emo("📉", w / 2, 500, 210, ent(L(3) + .1)); }
    if (e === 4) { tx("MODO MONGE", w / 2, 80, 60); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 5) { if (!M.modoCapa) { tx("🔥 CAMPANHA", w / 2, 110, 90); tx("ACESA", w / 2, 225, 120, "#ffd21f"); } else emo("🔥", w / 2, 190, 170, 1); }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#ff7a1a", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(4, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(2, { x: 6.2, z: -1.6, gira: -.8 }), f3 = M.figurante(1, { x: 5.8, z: -.2, gira: -.7 }), f4 = M.figurante(3, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = 1.0, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);

  // ===== 0–3: o erro =====
  const tres = cartao("#5b6476", "📅", "3 DIAS SEM VENDA", XA - .3, 1.0), off = cartao("#ee3148", "🔌", "DESLIGOU", XA + .3, 1.0);
  M.pop(tres, P(0, "três") - .1); M.pop(off, P(0, "desligou") - .1); [tres, off].forEach(g => M.some(g, L(1) + .05)); M.som(P(0, "desligou"), "erro", .6);
  const zero = cartao("#ee3148", "0️⃣", "ZERO HOJE", XA, 1.0); M.pop(zero, P(1, "zero") - .1); M.some(zero, L(2) + .05);
  const nova = cartao("#5b6476", "🆕", "SOBE DO ZERO", XA - .3, 1.0), lixo = cartao("#7a4df0", "🗑️", "OTIMIZAÇÃO FORA", XA + .3, 1.0);
  M.pop(nova, P(2, "sobe") - .1); M.pop(lixo, P(2, "otimização") - .1); [nova, lixo].forEach(g => M.some(g, L(3) + .05));
  const nuv = O.nuvem({ x: -.6, y: 2.45, z: .5, e: .7 }); M.pop(nuv, L(3), { som: "trovao" }); M.some(nuv, L(4) + .2, { som: "pop" });

  M.camera(0, [-1.0, 2.4, 9.2], [-.9, 2.05, .2]); M.selo(.03, P(0, "desligou") - .05, "DESLIGOU?", 215);
  eu.faz(0, "apontaE", "neutro").faz(P(0, "desligou"), "susto", "susto").faz(P(0, "apagado"), "ombros", "neutro");
  M.etiqueta(P(0, "três") - .05, P(0, "talvez") - .05, "3 DIAS SEM VENDER", "vermelho"); M.etiqueta(P(0, "talvez"), L(1) - .05, "ERA UMA CAMPANHA LUCRATIVA", "vermelho"); M.emote(P(0, "apagado"), L(1), eu, "😬"); M.destaca(0, "lucrativa");
  M.camera(L(1), [-1.3, 2.0, 6.6], [-1.2, 1.4, ZA - .4], { d: .45 }); eu.faz(L(1), "susto", "susto");
  M.etiqueta(P(1, "hoje") - .1, L(2) - .05, "SÓ O DIA DE HOJE: PÂNICO", "vermelho"); M.emote(P(1, "pânico") - .2, L(2), eu, "😱"); M.destaca(1, "pânico");
  M.camera(L(2), [-.6, 2.3, 6.6], [-.6, 2.1, 0], { d: .45 }); eu.faz(L(2), "apontaE", "bravo").faz(P(2, "otimização"), "ombros", "neutro");
  M.etiqueta(L(2) + .05, P(2, "otimização") - .1, "DESLIGA E SOBE OUTRA", "laranja"); M.etiqueta(P(2, "otimização") - .1, L(3) - .05, "A OTIMIZAÇÃO VAI FORA", "vermelho"); M.destaca(2, "otimização");
  M.camera(L(3), [-.4, 1.8, 5.4], [-.5, 1.7, .2], { d: .4, tremor: .04 }); eu.faz(L(3), "triste", "triste"); eu.bolsoVazio(L(3) + .2, L(4)); M.som(L(3), "tristeza", .6); M.etiqueta(L(3) + .1, L(4) - .05, "A CONTA FICA MAIS CARA", "vermelho"); M.destaca(3, "cara");

  // ===== a fogueira =====
  const X = 2.7, Z = .4, PX = 1.55;
  const roda = O.livre(g => { const a = M.add(M.cil(1.5, 1.5, .03, 28), "#d7e6f2", 0, .015, 0, g); a.castShadow = false; }, X, 0, Z); M.pop(roda, P(4, "fogueira") - .1);
  const fog = M.grupo(X, 0, Z);
  const peca = f => { const g = M.grupo(0, 0, 0, fog); f(g); return g; };
  const etq = (g, s, cor, y) => { const q = M.placa(1.45, .28, plaq(s, cor), 500); q.position.set(0, y, -.42); g.add(q); };
  // 1 pedras + poste das placas
  const pedras = peca(g => { for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, p = M.add(M.bola(.14, 0), i % 2 ? "#8a93a3" : "#6b7280", Math.cos(a) * .62, .1, Math.sin(a) * .62, g); p.scale.set(1.2, .8, 1); }
    [-.8, .8].forEach(x => M.add(M.caixa(.1, 3.25, .1, .02), "#7a4526", x, 1.62, -.48, g)); M.add(M.caixa(1.75, .1, .12, .02), "#7a4526", 0, 3.25, -.48, g); etq(g, "🪨 DECIDE PELO MÁXIMO", "#6b7280", 3.0); });
  // 2 lenha
  const lenha = peca(g => { [0, 1.05, 2.1].forEach((r, i) => { const t = M.add(M.cil(.07, .08, 1.0, 8), "#8b5a2b", 0, .2 + i * .02, 0, g); t.rotation.z = 1.57; t.rotation.y = r; });
    etq(g, "🪵 7 DIAS NÃO É MOTIVO", "#a8693a", 2.63); });
  // 3 fogo (pisca)
  const chamas = [];
  const fogo = peca(g => { [[0, 0, .3, .9, "#ff7a1a"], [.14, .05, .2, .65, "#ffb020"], [-.13, -.04, .2, .6, "#ffb020"], [0, .02, .13, .45, "#ffe066"]].forEach(([x, z, r, h, cor]) => { const m = M.add(M.cone(r, h, 8), M.mat(cor, { liso: true }), x, .25 + h / 2, z, g); m.material.emissive.set(cor); m.material.emissiveIntensity = .7; m.castShadow = false; chamas.push([m, h]); });
    etq(g, "🔥 ROAS MENOR NÃO MATA", "#ff7a1a", 2.26); });
  M.passo(t => chamas.forEach(([m, h], i) => { const k = 1 + Math.sin(t * 9 + i * 1.7) * .12; m.scale.set(1, k, 1); m.position.y = .25 + h * k / 2; }));
  // 4 chaleira no tripé
  const chal = peca(g => { [0, 2.09, 4.19].forEach(a => { const p = M.add(M.cil(.025, .025, 1.7, 6), "#3a2a1e", Math.cos(a) * .38, .8, Math.sin(a) * .38, g); p.rotation.z = Math.cos(a) * .22; p.rotation.x = -Math.sin(a) * .22; });
    const b = M.add(M.bola(.24, 2), M.mat("#2f7df6", { liso: true }), 0, 1.15, 0, g); b.scale.set(1.15, .85, 1.15); M.add(M.cil(.1, .12, .06, 12), "#1d4fb0", 0, 1.36, 0, g); const bico = M.add(M.cil(.03, .05, .28, 8), "#2f7df6", .3, 1.18, 0, g); bico.rotation.z = -1.0;
    etq(g, "🫖 CPM E CPC NÃO MANDAM", "#2f7df6", 1.89); });
  M.pop(pedras, L(5) + .12, { de: "cai" }); M.poeira(L(5) + .32, X, .2, Z + .6, "#ffffff", 14); M.brilha(pedras, L(6) + .05, .75);
  M.pop(lenha, L(7) + .12, { de: "cai" }); M.som(L(7) + .3, "tum", .6); M.brilha(lenha, L(8) + .05, .75);
  M.pop(fogo, L(9) + .12); M.som(L(9) + .12, "vento", .6); M.brilha(fogo, L(10) + .05, .75);
  M.pop(chal, L(11) + .12, { de: "cai" }); M.brilha(chal, L(12) + .05, .75);
  M.som(L(12) + .1, "tcharam", .5);
  const PECAS = [pedras, lenha, fogo, chal];

  // ===== apoio =====
  const max = cartao("#6b7280", "📆", "PERÍODO MÁXIMO", XA - .3, 1.0), cpa = cartao("#22b35e", "✅", "NO CUSTO = LIGADA", XA + .3, 1.0);
  M.pop(max, P(5, "período") - .1); M.pop(cpa, P(5, "custo") - .1); [max, cpa].forEach(g => M.some(g, L(7)));
  const sete = cartao("#a8693a", "7️⃣", "ATÉ 7 DIAS", XA - .3, 1.0), baixa = cartao("#2f7df6", "🔉", "VERBA BAIXA", XA + .3, 1.0);
  M.pop(sete, P(7, "sete") - .1); M.pop(baixa, P(7, "verba") - .1); [sete, baixa].forEach(g => M.some(g, L(9)));
  const ponto = cartao("#ff7a1a", "🤝", "PONTO DE CONTATO", XA, 1.0); M.pop(ponto, P(9, "contato") - .2); M.some(ponto, L(11));
  const nao = cartao("#5b6476", "🙉", "NÃO É MOTIVO", XA - .3, 1.0), cpv = cartao("#22b35e", "👑", "CUSTO POR VENDA", XA + .3, 1.0);
  M.pop(nao, P(11, "motivo") - .1); M.pop(cpv, P(11, "manda") - .1); [nao, cpv].forEach(g => M.some(g, L(13)));
  const lup = cartao("#ee3148", "🔍", "ANÚNCIO POR ANÚNCIO", XA, 1.0); M.pop(lup, P(13, "anúncio") - .1); M.some(lup, L(14));

  // ===== 4: vamos montar =====
  M.camera(L(4), [1.8, 2.4, 9.4], [2.6, 1.3, -.2], { d: .5 }); eu.vai(L(4), 1.2, 1.9, .9).gira(L(4), 1.2).gira(L(4) + .9, .55).faz(L(4) + .85, "aponta", "rindo");
  M.etiqueta(P(4, "fogueira") - .1, P(4, "quatro") - .05, "A FOGUEIRA DO MODO MONGE", "laranja"); M.etiqueta(P(4, "quatro"), L(5) - .05, "4 PEÇAS", "amarelo"); M.emote(P(4, "fogueira"), L(5), eu, "🔥");
  const plano = t => M.camera(t, [2.2, 2.6, 11.0], [2.1, 1.6, .3], { d: .5 });
  let lado = 1; const perto = (t, y) => { lado = -lado; M.camera(t, [X + lado * .9, y + .5, Z + 7.6], [X, y, Z], { d: .45 }); };
  const apoio = (t, y = 1.0, dz = 4.8) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { corta: true });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 pedras
  perto(L(5), 2.1); eu.faz(L(5), "aponta", "neutro"); apoio(P(5, "período") - .2);
  M.etiqueta(P(5, "pedras") - .1, P(5, "período") - .1, "AS PEDRAS", "cinza", 200); M.etiqueta(P(5, "período") - .1, P(5, "se") - .1, "DECIDA PELO PERÍODO MÁXIMO", "cinza", 200); M.etiqueta(P(5, "se") - .1, L(6) - .05, "NO CUSTO POR VENDA: FICA LIGADA", "verde", 200); M.emote(P(5, "ligada") - .2, L(6), eu, "✅"); M.destaca(5, "máximo");
  fecha(6, 0, "A BASE", "base");
  // 2 lenha
  perto(L(7), 2.1); eu.faz(L(7), "mostra", "neutro"); apoio(P(7, "sete") - .2);
  M.etiqueta(P(7, "lenha") - .1, P(7, "sete") - .1, "A LENHA", "laranja", 200); M.etiqueta(P(7, "sete") - .1, P(7, "deixa") - .1, "ATÉ 7 DIAS SEM VENDER", "laranja", 200); M.etiqueta(P(7, "deixa") - .1, L(8) - .05, "VERBA BAIXA E ELA VOLTA", "azul", 200); M.emote(P(7, "volta") - .2, L(8), eu, "⏳"); M.destaca(7, "volta");
  fecha(8, 1, "A PACIÊNCIA", "paciência");
  // 3 fogo
  perto(L(9), 2.1); eu.faz(L(9), "pensa", "neutro"); apoio(P(9, "contato") - .4);
  M.etiqueta(P(9, "fogo") - .1, P(9, "contato") - .4, "ROAS MENOR NÃO É MOTIVO", "laranja", 200); M.etiqueta(P(9, "contato") - .4, L(10) - .05, "PONTO DE CONTATO AJUDA AS OUTRAS", "verde", 200); M.emote(P(9, "contato"), L(10), eu, "🤝"); M.destaca(9, "contato");
  fecha(10, 0, "O ECOSSISTEMA", "ecossistema");
  // 4 chaleira
  perto(L(11), 2.1); eu.faz(L(11), "ombros", "neutro"); apoio(P(11, "motivo") - .2);
  M.etiqueta(P(11, "chaleira") - .1, P(11, "frequência") - .1, "CPM, CPC E ALCANCE", "azul", 200); M.etiqueta(P(11, "frequência") - .1, P(11, "manda") - .2, "FREQUÊNCIA E APRENDIZADO: IGNORA", "azul", 200); M.etiqueta(P(11, "manda") - .2, L(12) - .05, "QUEM MANDA É O CUSTO POR VENDA", "verde", 200); M.emote(P(11, "manda"), L(12), eu, "🧘"); M.destaca(11, "custo", "venda");
  fecha(12, 1, "O MODO MONGE", "monge");
  // 13: quando desligar
  M.camera(L(13), [-.2, 2.1, 6.6], [-.1, 1.6, .9], { d: .45 }); eu.vai(L(13) - .2, .2, 1.2, .8).gira(L(13) + .6, -.2).faz(L(13) + .3, "apontaE", "neutro"); apoio(P(13, "anúncio") - .2);
  M.etiqueta(P(13, "desliga") - .1, P(13, "sempre") - .1, "SÓ QUANDO SAIU DO LUCRO NO MÁXIMO", "vermelho"); M.etiqueta(P(13, "sempre") - .1, L(14) - .05, "ANÚNCIO POR ANÚNCIO PRIMEIRO", "roxo"); M.destaca(13, "lucro");
  // ===== 14: parabéns =====
  M.camera(L(14), [2.2, 2.9, 11.2], [2.4, 1.8, -.2], { d: .5 }); M.estouro(L(14) + .05, P(14, "fogueira") + .1, "ACESA!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 2.8, .6, 90); M.confete(L(14) + .3, .3, 2.6, .8, 70);
  M.selo(P(14, "apaga") - .3, L(15) - .05, "FOGUEIRA MONTADA", 452); M.destaca(14, "Parabéns", "dinheiro");
  f3.vai(L(14) - .3, 5.0, 1.6, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.vai(L(14) - .3, .8, 1.6, .7).gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); PECAS.forEach((g, i) => M.brilha(g, L(14) + .2 + i * .08, .5));
  // ===== 15: amigo =====
  M.camera(L(15), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(15) - .4, -.5, 1.4, .6).gira(L(15), .1).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(15, "ruim") - .2, L(16), eu, "😅"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva"); M.assinatura(P(16, "perder"));
}
