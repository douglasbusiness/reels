// "Vitrine da oferta" — explicação didática (mecanismo único / frase de concepção, skill mecanismo-unico-oferta, case de quase
// R$ 100 mil do Heitor Nogueira): a concepção é 90% do resultado; a pessoa precisa entender o que recebe, como funciona e para que
// serve; fórmula quantidade + formato + mecanismo + resultado: "+200 folhas de exercícios bilaterais para coordenação motora
// infantil"; a frase vai na headline da página.
// Estilo Mundo 3D, cenário cidade, metáfora: vitrine de loja montada peça por peça (balcão, vitrine, toldo, letreiro).
export const cenario = "cidade";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back } = U;

  // ===== quadro =====
  const PEC = [["📦", "QUANTIDADE: +200", "#ff7a1a", 5], ["📄", "FORMATO: FOLHAS", "#2f7df6", 7], ["🔁", "MECANISMO: BILATERAIS", "#7a4df0", 9], ["🎯", "RESULTADO DESEJADO", "#22b35e", 11]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(13), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#2f7df6", "#173f8a"], ["#5b6476", "#2b3040"], ["#5a1022", "#1f0710"], ["#2f7df6", "#173f8a"], ["#f6f8fc", "#dde6f4"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 4 || e === 5 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("NÃO ENTENDEU?", w / 2, 100, 90); const k = ent(P(0, "dedo") - .1); if (k > 0) { c.save(); c.translate(w / 2, 220); c.scale(k, k); tx("PASSA O DEDO", 0, 0, 90, "#ffd21f"); c.restore(); } emo("👆", w / 2, 520, 190, ent(.2)); }
    if (e === 1) { tx("NOME BONITO", w / 2, 110, 96); tx("E AÍ?", w / 2, 230, 110, "#ffd21f"); emo("🎀", w / 2, 500, 210, ent(L(1) + .1)); }
    if (e === 2) { tx("NÃO", w / 2, 110, 120, "#ff9aa8"); tx("VENDE", w / 2, 230, 120, "#ff9aa8"); emo("📉", w / 2, 500, 210, ent(L(2) + .1)); }
    if (e === 3) { tx("CONCEPÇÃO", w / 2, 110, 100); tx("90%", w / 2, 250, 150, "#ffd21f"); emo("💡", w / 2, 540, 200, ent(L(3) + .1)); }
    if (e === 4) { tx("VITRINE DA OFERTA", w / 2, 80, 56); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 5) { tx("A FRASE", w / 2, 70, 60); [["+200", "#ff7a1a"], ["FOLHAS DE EXERCÍCIOS", "#2f7df6"], ["BILATERAIS", "#7a4df0"], ["COORDENAÇÃO MOTORA", "#22b35e"], ["INFANTIL", "#22b35e"]].forEach(([s, cor], i) => { const k = back(seg(t, L(13) + .2 + i * .35, L(13) + .5 + i * .35)); if (k <= 0) return; c.save(); c.translate(w / 2, 175 + i * 110); c.scale(k, k); tx(s, 0, 0, 76, cor); c.restore(); }); }
    if (e === 6) { if (!M.modoCapa) { tx("✅ OFERTA QUE", w / 2, 110, 84); tx("SE ENTENDE", w / 2, 225, 100, "#ffd21f"); } else emo("🏪", w / 2, 190, 170, 1); }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#7a4df0", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(3, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(1, { x: 6.2, z: -1.6, gira: -.8 }), f3 = M.figurante(2, { x: 5.8, z: -.2, gira: -.7 }), f4 = M.figurante(0, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = .9, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);

  // ===== 0–3: o erro =====
  const ctt = cartao("#5b6476", "⏱️", "POUCOS SEGUNDOS", XA - .3, 1.0), ded = cartao("#ee3148", "👆", "PASSOU O DEDO", XA + .3, 1.0);
  M.pop(ctt, P(0, "segundos") - .1); M.pop(ded, P(0, "dedo") - .1); [ctt, ded].forEach(g => M.some(g, L(1) + .05)); M.som(P(0, "dedo"), "estoura", .6);
  const nb = cartao("#ee4b86", "🎀", "NOME BONITO", XA - .3, 1.0), rc = cartao("#5b6476", "❓", "O QUE RECEBE?", XA + .3, 1.0);
  M.pop(nb, P(1, "nome") - .1); M.pop(rc, P(1, "receber") - .1); [nb, rc].forEach(g => M.some(g, L(2) + .05));
  const nv = cartao("#ee3148", "📉", "NÃO VENDE", XA, 1.0); M.pop(nv, P(2, "vende") - .1); M.some(nv, L(3) + .05); M.som(P(2, "vende"), "erro", .5);
  const nuv = O.nuvem({ x: -.6, y: 2.45, z: .5, e: .7 }); M.pop(nuv, L(2), { som: "trovao" }); M.some(nuv, L(3) + .1, { som: "pop" });
  const cc = cartao("#2f7df6", "💡", "CONCEPÇÃO = 90%", XA, 1.0); M.pop(cc, P(3, "noventa") - .1); M.some(cc, L(4) + .05);

  M.camera(0, [-1.0, 2.4, 9.2], [-.9, 2.05, .2]); M.selo(.03, P(0, "dedo") - .05, "NINGUÉM ENTENDEU?", 215);
  eu.faz(0, "apontaE", "neutro").faz(P(0, "dedo"), "susto", "susto"); M.etiqueta(P(0, "entende") - .05, L(1) - .05, "NÃO ENTENDEU: NÃO COMPRA", "vermelho"); M.emote(P(0, "dedo"), L(1), eu, "😱"); M.destaca(0, "dedo");
  M.camera(L(1), [-1.3, 2.0, 6.6], [-1.2, 1.4, ZA - .4], { d: .45 }); eu.faz(L(1), "mostra", "feliz").faz(P(1, "ninguém") - .1, "ombros", "neutro");
  M.etiqueta(L(1) + .05, P(1, "ninguém") - .05, "UM NOME BONITO", "rosa"); M.etiqueta(P(1, "ninguém"), L(2) - .05, "E NINGUÉM SABE O QUE RECEBE", "vermelho"); M.emote(P(1, "ninguém"), L(2), eu, "🤷");
  M.camera(L(2), [-.4, 1.8, 5.4], [-.5, 1.7, .2], { d: .4, tremor: .04 }); eu.faz(L(2), "triste", "triste"); M.som(L(2) + .3, "tristeza", .5);
  M.etiqueta(L(2) + .05, P(2, "acha") - .05, "O ANÚNCIO NÃO VENDE", "vermelho"); M.etiqueta(P(2, "acha"), L(3) - .05, "E A CULPA VAI PRO CRIATIVO", "laranja");
  M.camera(L(3), [-1.3, 2.0, 6.6], [-1.2, 1.4, ZA - .4], { d: .45 }); eu.faz(L(3), "aponta", "feliz"); M.etiqueta(L(3) + .05, L(4) - .05, "A IDEIA DO PRODUTO = 90%", "azul"); M.emote(P(3, "noventa"), L(4), eu, "💡"); M.destaca(3, "noventa", "cento");

  // ===== a loja =====
  const X = 2.7, Z = .2;
  const calc = O.livre(g => { const a = M.add(M.caixa(3.0, .08, 2.0, .03), "#d9dde4", 0, .04, 0, g); a.castShadow = false; }, X, 0, Z); M.pop(calc, P(4, "vitrine") - .1, { de: "cai" });
  // 1 balcão
  const balcao = O.livre(g => { M.add(M.caixa(2.2, .9, .8, .06), "#ff7a1a", 0, .5, 0, g); M.add(M.caixa(2.3, .1, .9, .04), "#f6f8fc", 0, .98, 0, g); const p = M.placa(1.45, .3, plaq("📦 +200", "#ff7a1a"), 520); p.position.set(0, .52, .41); g.add(p); }, X, 0, Z);
  // 2 vitrine (caixa de vidro com folhas)
  const vitr = O.livre(g => { const v = M.add(M.caixa(1.9, .75, .62, .03), M.mat("#bfe6ff", { alfa: .35, liso: true }), 0, .38, 0, g); v.castShadow = false; for (let i = 0; i < 4; i++) { const f = M.add(M.caixa(.42, .05, .55, .01), i % 2 ? "#ffffff" : "#fff6d8", -.55 + i * .37, .06 + (i % 2) * .03, 0, g); f.rotation.y = (i - 1.5) * .12; for (let j = 1; j < 4; j++) M.add(M.caixa(.42, .03, .55, .01), "#ffffff", -.55 + i * .37, .06 + j * .045, 0, g).rotation.y = (i - 1.5) * .12 + j * .05; }
    const p = M.placa(1.6, .26, plaq("📄 FOLHAS DE EXERCÍCIOS", "#2f7df6"), 520); p.position.set(0, .45, .33); g.add(p); }, X, 1.03, Z);
  // 3 toldo listrado
  const toldo = O.livre(g => { [-1, 1].forEach(s => M.add(M.cil(.05, .05, 2.6, 8), "#5b6476", s * 1.05, 1.3, -.3, g)); const tg = M.grupo(0, 2.55, .15, g); tg.rotation.x = .45; for (let i = 0; i < 8; i++) M.add(M.caixa(.29, .06, 1.1, .02), i % 2 ? "#ffffff" : "#7a4df0", -1.02 + i * .29, 0, 0, tg);
    const p = M.placa(1.4, .26, plaq("🔁 BILATERAIS", "#7a4df0"), 520); p.position.set(0, 2.2, .78); g.add(p); }, X, 0, Z);
  // 4 letreiro
  const letr = O.livre(g => { M.add(M.caixa(2.35, .62, .14, .05), "#14213d", 0, 0, 0, g); const p = M.placa(2.2, .5, (c, w, h) => { c.fillStyle = "#22b35e"; M.rr(c, 4, 4, w - 8, h - 8, 18); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .36; c.font = `900 ${f}px Montserrat`; const s = "🎯 COORDENAÇÃO MOTORA INFANTIL"; while (c.measureText(s).width > w - 30) c.font = `900 ${--f}px Montserrat`; c.fillText(s, w / 2, h * .54); }, 520); p.position.z = .075; g.add(p); }, X, 3.25, Z - .25);
  M.pop(balcao, L(5) + .12, { de: "cai" }); M.poeira(L(5) + .32, X, .2, Z + .6, "#ffffff", 12); M.brilha(balcao, L(6) + .05, .75);
  M.pop(vitr, L(7) + .12, { de: "cai" }); M.brilha(vitr, L(8) + .05, .75);
  M.pop(toldo, L(9) + .12, { de: "cai" }); M.brilha(toldo, L(10) + .05, .75);
  M.pop(letr, L(11) + .12, { de: "cai" }); M.brilha(letr, L(12) + .05, .75);
  M.som(L(12) + .1, "tcharam", .5);
  const PECAS = [balcao, vitr, toldo, letr];

  // ===== apoio =====
  const cs = cartao("#ff7a1a", "🏆", "CASE ~R$ 100 MIL", XA, 1.0); M.pop(cs, P(4, "case") - .1); M.some(cs, L(5));
  const qd = cartao("#ff7a1a", "🔢", "QUANTO RECEBE", XA, 1.0); M.pop(qd, P(5, "quantidade") - .1); M.some(qd, L(7));
  const mao = cartao("#2f7df6", "✋", "O QUE RECEBE", XA, 1.0); M.pop(mao, P(7, "mão") - .1); M.some(mao, L(9));
  const cm = cartao("#7a4df0", "⚙️", "COMO FUNCIONA", XA, 1.0); M.pop(cm, P(9, "entrega") - .1); M.some(cm, L(11));
  const ds = cartao("#22b35e", "🎯", "PARA QUE SERVE", XA, 1.0); M.pop(ds, P(11, "deseja") - .1); M.some(ds, L(13));

  // ===== 4: vamos montar =====
  M.camera(L(4), [1.6, 2.6, 9.6], [2.3, 2.0, -.2], { d: .5 }); eu.vai(L(4), .7, 1.9, .9).gira(L(4), 1.2).gira(L(4) + .9, .55).faz(L(4) + .85, "aponta", "rindo");
  M.etiqueta(P(4, "vitrine") - .1, P(4, "case") - .1, "A VITRINE DA OFERTA: 4 PEÇAS", "roxo"); M.etiqueta(P(4, "case") - .05, L(5) - .05, "CASE DE QUASE R$ 100 MIL", "amarelo"); M.emote(P(4, "vitrine"), L(5), eu, "🏪");
  const plano = t => M.camera(t, [2.3, 2.6, 10.2], [2.5, 2.0, .3], { d: .5 });
  const apoio = (t, y = 1.0, dz = 4.8) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { corta: true });
  apoio(P(4, "case") - .25);
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 balcão
  M.camera(L(5), [X + .6, 1.6, Z + 5.2], [X, .7, Z], { d: .45 }); eu.faz(L(5), "aponta", "neutro"); apoio(P(5, "quantidade") - .2);
  M.etiqueta(P(5, "balcão") - .1, P(5, "duzentas") - .1, "QUANTIDADE", "laranja"); M.etiqueta(P(5, "duzentas") - .1, L(6) - .05, "MAIS DE 200", "laranja"); M.emote(P(5, "duzentas"), L(6), eu, "📦");
  fecha(6, 0, "O TAMANHO", "tamanho");
  // 2 vitrine
  M.camera(L(7), [X - .6, 1.9, Z + 5.0], [X, 1.3, Z], { d: .45 }); eu.faz(L(7), "mostra", "neutro"); apoio(P(7, "mão") - .2);
  M.etiqueta(P(7, "vitrine") - .1, P(7, "mão") - .1, "FORMATO", "azul"); M.etiqueta(P(7, "mão") - .1, L(8) - .05, "FOLHAS DE EXERCÍCIOS", "azul"); M.emote(P(7, "Folhas"), L(8), eu, "📄");
  fecha(8, 1, "O FORMATO", "formato");
  // 3 toldo
  M.camera(L(9), [X + .7, 2.8, Z + 5.8], [X, 2.2, Z], { d: .45 }); eu.faz(L(9), "pensa", "neutro"); apoio(P(9, "entrega") - .2);
  M.etiqueta(P(9, "toldo") - .1, P(9, "entrega") - .1, "MECANISMO", "roxo"); M.etiqueta(P(9, "entrega") - .1, P(9, "bilaterais") - .3, "COMO ENTREGA O RESULTADO", "roxo"); M.etiqueta(P(9, "bilaterais") - .3, L(10) - .05, "EXERCÍCIOS BILATERAIS", "amarelo"); M.emote(P(9, "bilaterais"), L(10), eu, "🔁");
  fecha(10, 0, "O MECANISMO", "mecanismo");
  // 4 letreiro
  M.camera(L(11), [X - .6, 3.6, Z + 6.0], [X, 3.0, Z], { d: .45 }); eu.faz(L(11), "aponta", "neutro"); apoio(P(11, "deseja") - .2);
  M.etiqueta(P(11, "letreiro") - .1, P(11, "deseja") - .1, "RESULTADO", "verde"); M.etiqueta(P(11, "deseja") - .1, L(12) - .05, "O QUE A PESSOA JÁ DESEJA", "verde"); M.emote(P(11, "infantil"), L(12), eu, "🎯");
  fecha(12, 1, "O RESULTADO", "resultado");
  // 13: junta tudo (quadro)
  M.camera(L(13), [-.5, 2.9, 7.4], [-.5, 2.8, -2.4], { d: .5 }); eu.vai(L(13), -.2, 1.6, .7).gira(L(13) + .7, -.4).faz(L(13) + .7, "apontaE", "feliz");
  M.etiqueta(P(13, "headline") - .6, L(14) - .05, "VAI NA HEADLINE DA PÁGINA", "azul"); M.destaca(13, "duzentas", "bilaterais", "headline");
  // ===== 14: parabéns =====
  M.camera(L(14), [2.0, 2.8, 11.2], [2.3, 2.0, -.2], { d: .5 }); M.estouro(L(14) + .05, P(14, "vitrine") + .1, "ENTENDI!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 3.8, .6, 90); M.confete(L(14) + .3, .3, 2.6, .8, 70);
  M.selo(P(14, "entende") - .3, L(15) - .05, "VITRINE MONTADA", 452); M.destaca(14, "Parabéns", "entende");
  f3.vai(L(14) - .3, 5.0, 1.6, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.vai(L(14) - .2, .7, 1.9, .6).gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); PECAS.forEach((g, i) => M.brilha(g, L(14) + .2 + i * .08, .5));
  // ===== 15: amigo =====
  M.camera(L(15), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(15) - .4, -.5, 1.4, .6).gira(L(15), .1).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(15, "ninguém"), L(16), eu, "😅"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva"); M.assinatura(P(16, "perder"));
}
