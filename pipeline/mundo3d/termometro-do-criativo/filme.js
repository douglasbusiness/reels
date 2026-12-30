// "Termômetro do criativo" — explicação didática (criativos que convertem: quando um criativo cansou de verdade), pelas regras da Seleta:
// decisão pelo período máximo e pela média das campanhas que dão ROI, nunca pelo dia de hoje (oscilar é normal, modo monge);
// sinais: CTR muito abaixo da média (problema de criativo); finalização que era barata passou de 10% do ticket sem venda depois
// das 48h (mata esse criativo, a campanha segue com os outros); estourou o CPA no período máximo. CPM, frequência e ROAS menor
// não são motivo. Desliga anúncio por anúncio, nunca a campanha primeiro.
// Estilo Mundo 3D, cenário neve, metáfora: termômetro gigante montado peça por peça (base, 3 tubos que enchem).
export const cenario = "neve";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, lerp, io } = U;

  // ===== quadro =====
  const PEC = [["⏳", "PERÍODO MÁXIMO + MÉDIA", "#7a4df0", 5], ["👆", "CTR MUITO ABAIXO", "#2f7df6", 7], ["🛒", "FINALIZAÇÃO > 10% SEM VENDA", "#ff7a1a", 9], ["💸", "ESTOUROU O CUSTO POR VENDA", "#ee3148", 11]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1c4fa0", "#0f2a5e"], ["#5a1022", "#1f0710"], ["#0f9a5e", "#0d5f7d"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 4 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("CANSOU?", w / 2, h * .1, 120); tx("OU DIA RUIM", w / 2, h * .56, 90, "#ffd21f"); emo("🥵", w / 2, h * .82, 150, ent(.2)); }
    if (e === 1) { tx("CUSTO", w / 2, h * .1, 120, "#ff9aa8"); tx("SUBINDO", w / 2, h * .56, 110, "#ff9aa8"); emo("📈", w / 2, h * .82, 150, ent(L(1) + .1)); }
    if (e === 2) { tx("OSCILAR", w / 2, h * .1, 110); tx("É NORMAL", w / 2, h * .56, 110, "#ffd21f"); emo("🎢", w / 2, h * .82, 150, ent(L(2) + .1)); }
    if (e === 3) { tx("NO SUSTO", w / 2, h * .16, 110, "#ffd21f"); emo("😱", w / 2, h * .56, 190, ent(L(3) + .1)); }
    if (e === 4) { tx("TERMÔMETRO DO CRIATIVO", w / 2, 80, 52); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 5) { if (!M.modoCapa) { tx("CANSADO OU", w / 2, 110, 100); tx("DIA RUIM?", w / 2, 225, 110, "#ffd21f"); emo("🌡️", w / 2, h * .6, 170, 1); } else emo("🌡️", w / 2, 190, 170, 1); }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#2f7df6", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(3, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(0, { x: 6.6, z: -1.6, gira: -.8 }), f3 = M.figurante(1, { x: 6.2, z: -.2, gira: -.7 }), f4 = M.figurante(2, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = 1.0, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);

  // ===== 0–3: o susto =====
  const cs = cartao("#ff7a1a", "🥵", "CANSOU?", XA - .3, 1.0), dr = cartao("#5b6476", "🌧️", "DIA RUIM?", XA + .3, 1.0);
  M.pop(cs, P(0, "cansou") - .1); M.pop(dr, P(0, "ruim") - .2); [cs, dr].forEach(g => M.some(g, L(1) + .05));
  const hj = cartao("#2f7df6", "⏳", "SÓ HOJE", XA - .3, 1.0), sb = cartao("#ee3148", "📈", "CUSTO SUBIU", XA + .3, 1.0);
  M.pop(hj, P(1, "hoje") - .1); M.pop(sb, P(1, "subir") - .1); [hj, sb].forEach(g => M.some(g, P(1, "desligar") - .05)); M.som(P(1, "subir"), "erro", .5);
  const dl = cartao("#ee3148", "🔌", "DESLIGAR?", XA, 1.0); M.pop(dl, P(1, "desligar") - .05); M.some(dl, L(2) + .05);
  const os = cartao("#22b35e", "🎢", "OSCILAR É NORMAL", XA, 1.0); M.pop(os, P(2, "oscilar") - .2); M.some(os, L(3) + .05);
  const nuv = O.nuvem({ x: -.6, y: 2.45, z: .5, e: .7 }); M.pop(nuv, P(3, "susto"), { som: "trovao" }); M.some(nuv, L(4) + .2, { som: "pop" });

  M.camera(0, [-1.0, 2.4, 9.2], [-.9, 2.05, .2]); M.selo(.03, P(0, "ruim") + .2, "CRIATIVO CANSADO?", 215);
  eu.faz(0, "pensa", "neutro").faz(P(0, "ruim"), "ombros", "neutro"); M.etiqueta(P(0, "criativo") - .05, P(0, "ou") - .05, "SEU CRIATIVO CANSOU...", "laranja"); M.etiqueta(P(0, "ou"), L(1) - .05, "...OU FOI SÓ UM DIA RUIM?", "azul"); M.emote(P(0, "cansou"), L(1), eu, "🤔"); M.destaca(0, "cansou", "ruim");
  M.camera(L(1), [-1.3, 2.3, 8.0], [-1.0, 1.9, ZA - .6], { d: .45 }); eu.faz(L(1), "susto", "susto").faz(P(1, "desligar"), "aponta", "bravo");
  M.etiqueta(P(1, "hoje") - .2, P(1, "desligar") - .1, "OLHOU SÓ O DIA DE HOJE", "vermelho"); M.etiqueta(P(1, "desligar") - .1, L(2) - .05, "E JÁ QUER DESLIGAR", "vermelho"); M.emote(P(1, "subir") - .2, L(2), eu, "😤"); M.destaca(1, "hoje", "desligar");
  M.camera(L(2), [-.6, 2.3, 6.6], [-.6, 2.1, 0], { d: .45 }); eu.faz(L(2), "mostra", "feliz");
  M.etiqueta(L(2) + .05, L(3) - .05, "UM DIA RUIM É NORMAL", "verde"); M.emote(P(2, "oscilar") - .2, L(3), eu, "😌"); M.destaca(2, "normal", "Oscilar");
  M.camera(L(3), [-.4, 1.8, 5.4], [-.5, 1.7, .2], { d: .4, tremor: .04 }); eu.faz(L(3), "triste", "triste"); eu.bolsoVazio(L(3) + .2, L(4)); M.som(L(3) + .3, "tristeza", .6);
  M.etiqueta(P(3, "susto") - .2, L(4) - .05, "MATA O ANÚNCIO QUE AINDA DÁ LUCRO", "vermelho"); M.destaca(3, "susto", "lucro");

  // ===== o termômetro =====
  const X = 2.7, Z = .4, PX = -1.32;
  const piso = O.livre(g => { const a = M.add(M.caixa(3.4, .06, 2.0, .02), "#cfe1ef", 0, .03, 0, g); a.castShadow = false; }, X - .5, 0, Z); M.pop(piso, P(4, "termômetro") - .1);
  const ter = M.grupo(X, 0, Z);
  const peca = f => { const g = M.grupo(0, 0, 0, ter); f(g); return g; };
  const etq = (g, s, cor, y) => { const q = M.placa(1.05, .26, plaq(s, cor), 460); q.position.set(PX, y, .1); g.add(q); };
  const tag = (g, s, cor, y) => { const q = M.placa(1.0, .26, plaq(s, cor), 440); q.position.set(.78, y, .05); g.add(q); M.add(M.caixa(.3, .04, .04, .01), cor, .22, y, 0, g); };
  const vidro = () => M.mat("#d9f0ff", { alfa: .35 });
  // 1 base + bulbo + coluna
  const base = peca(g => { M.add(M.caixa(1.3, .4, 1.0, .06), "#5b6476", 0, .2, 0, g); const b = M.add(M.bola(.36, 2), M.mat("#ee3148", { liso: true }), 0, .74, 0, g); b.material.emissive.set("#ee3148"); b.material.emissiveIntensity = .25;
    const q = M.placa(1.1, .26, plaq("⏳ MÁXIMO + MÉDIA", "#7a4df0"), 440); q.position.set(0, .22, .51); g.add(q);
    M.add(M.caixa(.08, 2.9, .08, .02), "#6b7280", PX - .58, 1.45, .05, g); etq(g, "⏳ PERÍODO MÁXIMO", "#7a4df0", 2.75); });
  const tubo = (y0, cor, s, rot, yE) => peca(g => { const v = M.add(M.cil(.17, .17, 1.0, 18), vidro(), 0, y0 + .5, 0, g); v.castShadow = false; M.add(M.cil(.2, .2, .06, 18), cor, 0, y0 + .03, 0, g);
    for (let k = 1; k < 5; k++) M.add(M.caixa(.12, .025, .02, .005), "#14213d", -.2, y0 + k * .2, .12, g); tag(g, s, cor, y0 + .5); etq(g, rot, cor, yE); });
  const t1 = tubo(1.05, "#2f7df6", "👆 CTR", "👆 CTR MUITO ABAIXO", 2.4);
  const t2 = tubo(2.05, "#ff7a1a", "🛒 FINALIZAÇÃO", "🛒 FINALIZAÇÃO > 10%", 2.05);
  const t3 = peca(g => { const v = M.add(M.cil(.17, .17, 1.0, 18), vidro(), 0, 3.55, 0, g); v.castShadow = false; M.add(M.cil(.2, .2, .06, 18), "#ee3148", 0, 3.08, 0, g); M.add(M.bola(.18, 1), "#ee3148", 0, 4.08, 0, g);
    for (let k = 1; k < 5; k++) M.add(M.caixa(.12, .025, .02, .005), "#14213d", -.2, 3.05 + k * .2, .12, g); tag(g, "💸 CUSTO", "#ee3148", 3.55); etq(g, "💸 ESTOUROU O CUSTO", "#ee3148", 1.7); });
  // líquido que sobe a cada sinal
  const liq = M.add(M.cil(.1, .1, 1, 12), M.mat("#ee3148", { liso: true }), 0, 0, 0, ter); liq.material.emissive.set("#ee3148"); liq.material.emissiveIntensity = .3; liq.castShadow = false;
  const nivel = [[L(5) + .4, 1.0], [P(7, "abaixo"), 2.05], [P(9, "quarenta"), 3.05], [P(11, "estourou"), 4.0]];
  M.passo(t => { let top = .8; nivel.forEach(([a, y], i) => { const prev = i ? nivel[i - 1][1] : .8; top = t >= a ? lerp(prev, y, io(seg(t, a, a + .7))) : top; }); liq.visible = t > L(5) + .2; liq.scale.y = Math.max(.01, top - .74); liq.position.y = .74 + (top - .74) / 2; });
  nivel.slice(1).forEach(([a]) => M.som(a, "vento", .5));
  M.pop(base, L(5) + .12, { de: "cai" }); M.poeira(L(5) + .32, X, .2, Z + .6, "#ffffff", 14); M.brilha(base, L(6) + .05, .75);
  M.pop(t1, L(7) + .12, { de: "cai" }); M.som(L(7) + .12, "pop", .6); M.brilha(t1, L(8) + .05, .75);
  M.pop(t2, L(9) + .12, { de: "cai" }); M.brilha(t2, L(10) + .05, .75);
  M.pop(t3, L(11) + .12, { de: "cai" }); M.som(P(11, "estourou") + .7, "estoura", .7); M.brilha(t3, L(12) + .05, .75);
  M.som(L(12) + .1, "tcharam", .5);
  const PECAS = [base, t1, t2, t3];

  // ===== apoio =====
  const mx = cartao("#7a4df0", "⏳", "PERÍODO MÁXIMO", XA - .3, 1.0), md = cartao("#22b35e", "📊", "MÉDIA QUE DÁ LUCRO", XA + .3, 1.0);
  M.pop(mx, P(5, "máximo") - .1); M.pop(md, P(5, "média") - .1); [mx, md].forEach(g => M.some(g, L(7)));
  const ct = cartao("#2f7df6", "👆", "CTR LÁ EMBAIXO", XA - .3, 1.0), mm = cartao("#5b6476", "📊", "MÉDIA DAS CAMPANHAS", XA + .3, 1.0);
  M.pop(ct, P(7, "CTR") - .1); M.pop(mm, P(7, "média") - .1); [ct, mm].forEach(g => M.some(g, L(9)));
  const dz = cartao("#ff7a1a", "🛒", "PASSOU DE 10%", XA - .3, 1.0), h48 = cartao("#5b6476", "⏱️", "DEPOIS DE 48H", XA + .3, 1.0);
  M.pop(dz, P(9, "dez") - .1); M.pop(h48, P(9, "quarenta") - .1); [dz, h48].forEach(g => M.some(g, L(11)));
  const es = cartao("#ee3148", "💥", "ESTOUROU O CUSTO", XA, 1.0); M.pop(es, P(11, "estourou") - .1); M.some(es, L(13));
  const n1 = cartao("#5b6476", "🙅", "CPM E FREQUÊNCIA", XA - .3, 1.0), n2 = cartao("#5b6476", "🙅", "ROAS MENOR", XA + .3, 1.0);
  M.pop(n1, P(13, "CPM") - .1); M.pop(n2, P(13, "ROAS") - .1); [n1, n2].forEach(g => M.some(g, P(13, "desligue") - .1));
  const so = cartao("#ee3148", "✂️", "SÓ O CRIATIVO", XA - .3, 1.0), cp = cartao("#22b35e", "📂", "CAMPANHA FICA", XA + .3, 1.0);
  M.pop(so, P(13, "desligue") - .05); M.pop(cp, P(13, "campanha") - .2); [so, cp].forEach(g => M.some(g, L(14)));

  // ===== 4: vamos montar =====
  M.camera(L(4), [3.0, 2.4, 9.4], [3.0, 1.3, .6], { d: .5 }); eu.vai(L(4), 4.1, 1.9, .9).gira(L(4), 1.2).gira(L(4) + .9, -.5).faz(L(4) + .85, "apontaE", "rindo");
  M.etiqueta(P(4, "termômetro") - .1, P(4, "quatro") - .05, "O TERMÔMETRO DO CRIATIVO", "azul"); M.etiqueta(P(4, "quatro"), L(5) - .05, "4 PEÇAS", "amarelo"); M.emote(P(4, "termômetro"), L(5), eu, "🌡️");
  const plano = t => M.camera(t, [2.9, 2.8, 11.6], [2.9, 2.0, .3], { d: .5 });
  let lado = 1; const perto = (t, y) => { lado = -lado; M.camera(t, [X - .3 + lado * .5, y + .5, Z + 8.4], [X - .3, y, Z], { d: .45 }); };
  const apoio = (t, y = 1.0, dz = 3.4) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { corta: true });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), -.4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 base
  perto(L(5), 1.2); eu.faz(L(5), "apontaE", "neutro"); apoio(P(5, "máximo") - .2);
  M.etiqueta(P(5, "base") - .1, P(5, "nunca") - .1, "PERÍODO MÁXIMO + MÉDIA QUE DÁ LUCRO", "roxo", 200); M.etiqueta(P(5, "nunca") - .1, L(6) - .05, "NUNCA SÓ O DIA DE HOJE", "vermelho", 200); M.emote(P(5, "média"), L(6), eu, "⏳"); M.destaca(5, "máximo", "média");
  fecha(6, 0, "A BASE", "base");
  // 2 CTR
  perto(L(7), 1.7); eu.faz(L(7), "apontaE", "neutro"); apoio(P(7, "CTR") - .3);
  M.etiqueta(P(7, "sinal") - .1, P(7, "abaixo") - .1, "1º SINAL: O CTR", "azul", 200); M.etiqueta(P(7, "abaixo") - .1, L(8) - .05, "MUITO ABAIXO DA MÉDIA", "azul", 200); M.emote(P(7, "abaixo"), L(8), eu, "👇"); M.destaca(7, "CTR", "abaixo");
  fecha(8, 1, "O CLIQUE", "clique");
  // 3 finalização
  perto(L(9), 2.5); eu.faz(L(9), "pensa", "neutro"); apoio(P(9, "dez") - .3);
  M.etiqueta(P(9, "finalização") - .1, P(9, "dez") - .1, "2º SINAL: A FINALIZAÇÃO ERA BARATA...", "laranja", 200); M.etiqueta(P(9, "dez") - .1, L(10) - .05, "...PASSOU DE 10% DO TICKET SEM VENDA", "vermelho", 200); M.emote(P(9, "quarenta"), L(10), eu, "⏱️"); M.destaca(9, "dez", "quarenta", "oito");
  fecha(10, 0, "A FINALIZAÇÃO", "finalização");
  // 4 custo
  perto(L(11), 3.2); eu.faz(L(11), "susto", "susto"); apoio(P(11, "estourou") - .3); M.camera(P(11, "estourou") + .4, [X - .1, 3.6, Z + 8.0], [X - .1, 3.0, Z], { d: .4, tremor: .05 });
  M.etiqueta(P(11, "terceiro") - .1, P(11, "estourou") - .1, "3º SINAL: NO PERÍODO MÁXIMO", "vermelho", 200); M.etiqueta(P(11, "estourou") - .1, L(12) - .05, "ESTOUROU O CUSTO POR VENDA", "vermelho", 200); M.emote(P(11, "estourou"), L(12), eu, "💥"); M.destaca(11, "estourou");
  fecha(12, 1, "O CUSTO", "custo");
  // 13: o que não é sinal + desligue só o criativo
  M.camera(L(13), [-1.3, 2.3, 8.0], [-1.0, 1.9, ZA - .6], { d: .45 }); eu.vai(L(13) - .3, -.6, 1.0, .8).gira(L(13) + .5, -.3).faz(L(13) + .3, "cruza", "neutro").faz(P(13, "desligue"), "aponta", "feliz");
  M.etiqueta(P(13, "CPM") - .1, P(13, "desligue") - .1, "CPM, FREQUÊNCIA, ROAS: NÃO É SINAL", "cinza"); M.etiqueta(P(13, "desligue") - .1, L(14) - .05, "DESLIGA SÓ O CRIATIVO, NÃO A CAMPANHA", "verde"); M.emote(P(13, "desligue"), L(14), eu, "✂️"); M.destaca(13, "só", "criativo");
  // ===== 14: parabéns =====
  M.camera(L(14), [2.2, 3.0, 11.8], [2.3, 2.2, -.2], { d: .5 }); M.estouro(L(14) + .05, P(14, "termômetro") + .1, "PRONTO!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 4.4, .6, 90); M.confete(L(14) + .3, .3, 2.6, .8, 70);
  M.selo(P(14, "termômetro") - .2, L(15) - .05, "TERMÔMETRO MONTADO", 452); M.destaca(14, "Parabéns", "ruim");
  f3.vai(L(14) - .3, 5.4, 1.6, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.vai(L(14) - .3, .7, 1.6, .7).gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); PECAS.forEach((g, i) => M.brilha(g, L(14) + .2 + i * .08, .5));
  // ===== 15: amigo =====
  M.camera(L(15), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(15) - .4, -.5, 1.4, .6).gira(L(15), .1).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM DESLIGA NO SUSTO", "verde"); M.emote(P(15, "susto") - .2, L(16), eu, "😅"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva"); M.assinatura(P(16, "perder"));
}
