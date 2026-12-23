// "Métricas base: a média certa para cortar anúncio" (Seleta: médias de CTR, IC e CPA só das campanhas que dão ROI;
// oferta validada corta no 1º dia: IC médio R$ 8,11 e gastou R$ 12 sem IC; CTR 0,30% com média 2,45%; não validada: 48h)
// estilo Mundo 3D, cenário parque, metáfora: banquinho de três pernas que só fica de pé com as três médias certas.
export const cenario = "parque";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp, io } = U;
  const tFim = L(17);

  // ===== quadro =====
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(6), L(13), L(16), tFim].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1b6fe0", "#123c8f"], ["#5a1022", "#1f0710"], ["#5a1022", "#1f0710"], ["#5a1022", "#1f0710"], ["#7a4df0", "#3a1f95"], ["#f6f8fc", "#dde6f4"], ["#1b6fe0", "#123c8f"], ["#e08a00", "#9a4b00"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 5 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { if (k <= 0) return; c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("MÉDIA DA", w / 2, 110, 90); tx("CONTA INTEIRA", w / 2, 220, 90, "#ffd21f"); emo("🧮", w / 2, 420, 170, ent(P(0, "média"))); const q = ent(P(0, "desliga")); cx(60, 600, w - 120, 160, "#ee3148", "#fff", q); if (q > .4) tx("DESLIGOU O ERRADO", w / 2, 682, 62, "#fff"); }
    if (e === 1) { tx("NA MÉDIA ENTRA", w / 2, 100, 66); for (let i = 0; i < 6; i++) { const k = ent(L(1) + .1 + i * .1), x = 70 + (i % 3) * 165, y = 190 + Math.floor(i / 3) * 210, ruim = i % 2 === 1; cx(x, y, 140, 170, ruim ? "#ee3148" : "#22b35e", "#fff", k); emo(ruim ? "📉" : "📈", x + 70, y + 88, 80, k); } const q = ent(P(1, "prejuízo")); if (q > 0) { c.save(); c.translate(w / 2, 690); c.scale(q, q); tx("O PREJUÍZO", 0, 0, 90, "#ff9aa8"); c.restore(); } }
    if (e === 2) { c.save(); c.translate(w / 2, 260); c.rotate(-.12 * ent(P(2, "torta"))); tx("MÉDIA", 0, -60, 130); tx("TORTA", 0, 90, 150, "#ff9aa8"); c.restore(); emo("📐", w / 2, 560, 190, ent(P(2, "régua"))); }
    if (e === 3) { cx(50, 120, w - 100, 250, "#ee3148", "#fff", ent(P(3, "corta"))); if (t > P(3, "corta") + .15) { tx("✂ CORTOU", w / 2, 190, 64, "#fff"); tx("QUEM IA VENDER", w / 2, 290, 60, "#fff"); } cx(50, 450, w - 100, 250, "#22b35e", "#fff", ent(P(3, "mantém"))); if (t > P(3, "mantém") + .15) { tx("MANTEVE", w / 2, 520, 64, "#fff"); tx("QUEM SÓ GASTA", w / 2, 620, 60, "#fff"); } }
    if (e === 4) { tx("NA SELETA", w / 2, 100, 70); tx("MÉTRICAS", w / 2, 250, 120, "#ffd21f"); tx("BASE", w / 2, 380, 130, "#ffd21f"); const k = ent(L(5)); cx(50, 520, w - 100, 230, "#fff", null, k); if (k > .4) { tx("SÓ AS CAMPANHAS", w / 2, 590, 56, "#3a1f95"); tx("QUE DÃO LUCRO", w / 2, 680, 62, "#0f9a5e"); } }
    if (e === 5) { tx("BANQUINHO DAS MÉDIAS", w / 2, 95, 56); [["CTR MÉDIO", "#ee4b86", 7], ["FINALIZAÇÃO MÉDIA", "#2f7df6", 9], ["CPA MÉDIO", "#7a4df0", 11]].forEach(([s, cor, li], i) => { const y = 200 + i * 190, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 150, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(100, y + 75); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 38, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-16, 1); c.lineTo(-4, 14); c.lineTo(17, -12); c.stroke(); c.restore(); tx(s, 160, y + 78, 54, "#14213d", w - 230, "left"); } else tx(i + 1 + "", 100, y + 78, 56, "#b9c5d8"); }); }
    if (e === 6) { const b = t >= L(15); tx("OFERTA VALIDADA", w / 2, 85, 60, "#ffd21f"); tx(b ? "CTR MÉDIO" : "FINALIZAÇÃO MÉDIA", w / 2, 190, 64); tx(b ? "2,45%" : "R$ 8,11", w / 2, 300, 110, "#9ff7c1");
      const k = ent(b ? P(15, "anúncio") : P(14, "anúncio")); cx(50, 400, w - 100, 190, "#fff", null, k); if (k > .4) { tx("ANÚNCIO", w / 2, 450, 48, "#123c8f"); tx(b ? "CTR 0,30%" : "GASTOU R$ 12 · 0 FINALIZAÇÃO", w / 2, 530, 62, "#ee3148", w - 140); }
      const q = ent(b ? P(15, "sai") : P(14, "sai")); cx(150, 640, w - 300, 130, "#ee3148", "#fff", q); if (q > .4) tx("SAI", w / 2, 708, 84, "#fff"); }
    if (e === 7) { tx("OFERTA NÃO", w / 2, 120, 84); tx("VALIDADA?", w / 2, 230, 84); emo("⏳", w / 2, 420, 170, ent(P(16, "quarenta"))); const k = ent(P(16, "horas")); cx(50, 570, w - 100, 180, "#fff", null, k); if (k > .4) tx("48H SEM MEXER", w / 2, 662, 76, "#9a4b00"); }
    if (e === 8) { emo("🪑", w / 2, 300, 290, ent(tFim, .35)); if (!M.modoCapa) { tx("RÉGUA", w / 2, 580, 130); tx("CERTA", w / 2, 700, 110, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: 1.75, z: -2.4, w: 2.1, h: 2.95, base: 1.35, cor: "#2f7df6", desenha });

  // ===== mini campanhas (média da conta) =====
  const mini = (i, ruim) => O.livre(g => { M.add(M.caixa(.36, .46, .06, .03), "#f6f8fc", 0, .45, 0, g); M.add(M.cil(.02, .02, .3, 6), "#39415a", 0, .15, -.02, g); const p = M.placa(.3, .38, (c, w, h) => { c.fillStyle = ruim ? "#ee3148" : "#22b35e"; M.rr(c, 4, 4, w - 8, h - 8, 12); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .5}px "Noto Color Emoji"`; c.fillText(ruim ? "📉" : "📈", w / 2, h * .54); }, 300); p.position.set(0, .45, .035); g.add(p); }, -2.6 + (i % 4) * .5, 0, .35 + Math.floor(i / 4) * .6);
  const minis = []; for (let i = 0; i < 8; i++) { const ruim = i % 2 === 1, g = mini(i, ruim); minis.push(g); M.pop(g, (ruim ? P(1, "prejuízo") - .1 : L(1) + .1) + i * .05, { vol: .4 }); M.some(g, L(4) + i * .02); }

  // ===== régua torta =====
  const regua = O.livre(g => { const p = M.placa(1.6, .22, (c, w, h) => { c.fillStyle = "#ffd21f"; M.rr(c, 2, 2, w - 4, h - 4, 10); c.fill(); c.fillStyle = "#14213d"; for (let i = 1; i < 16; i++) c.fillRect(i * w / 16, 4, 4, i % 2 ? h * .3 : h * .5); }, 320); g.add(p); M.add(M.caixa(1.62, .24, .05, .02), "#e0a800", 0, 0, -.03, g); }, -1.9, 2.85, .5);
  M.pop(regua, P(2, "média") - .1); M.some(regua, L(3) + .3);
  M.passo(t => { const k = eo(seg(t, P(2, "torta"), P(2, "torta") + .4)); regua.rotation.z = -.5 * k + Math.sin(t * 6) * .04 * k; });

  // ===== cartões de anúncio + lixeira =====
  const cartao = (s, cor, em) => O.livre(g => { M.add(M.caixa(.72, .5, .06, .03), "#f6f8fc", 0, 0, 0, g); const p = M.placa(.66, .44, (c, w, h) => { c.fillStyle = cor; M.rr(c, 4, 4, w - 8, h - 8, 14); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .4}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .34); c.fillStyle = "#fff"; let f = h * .2; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w * .9) c.font = `900 ${--f}px Montserrat`; c.fillText(s, w / 2, h * .76); }, 420); p.position.z = .035; g.add(p); }, 0, 0, 0);
  const lixo = O.livre(g => { M.add(M.cil(.32, .26, .7, 14), "#6b7a94", 0, .35, 0, g); M.add(M.cil(.35, .35, .06, 14), "#4b5568", 0, .72, 0, g); }, -2.1, 0, .9);
  const voa = (g, t0, t1, de, para) => M.passo(t => { if (t < t0 || t > t1 + .6) { g.visible = false; return; } g.visible = true; const u = eo(seg(t, t1, t1 + .55)); g.position.set(lerp(de[0], para[0], u), lerp(de[1], para[1], u) + Math.sin(u * 3.14) * .7, lerp(de[2], para[2], u)); g.rotation.z = u * 4; g.scale.setScalar(1.6 * Math.min(1, back(seg(t, t0, t0 + .25))) * (1 - u * .7)); });
  const cA = cartao("IA VENDER", "#22b35e", "📈"), cB = cartao("SÓ GASTA", "#ee3148", "💸");
  voa(cA, P(3, "corta") - .1, P(3, "vender"), [-1.4, 1.6, 1.0], [-2.1, .8, .9]); M.passo(t => { if (t > P(3, "mantém")) cB.visible = t < L(4); }); cB.position.set(-.8, 1.9, 1.0); cB.visible = false; M.passo(t => { cB.visible = t > P(3, "mantém") - .1 && t < L(4); cB.scale.setScalar(back(seg(t, P(3, "mantém") - .1, P(3, "mantém") + .15)) || .001); cB.rotation.y = Math.sin(t * 3) * .15; });
  M.pop(lixo, P(3, "corta") - .3); M.some(lixo, L(4) + .1);
  const cC = cartao("R$ 12 · 0 FINALIZAÇÃO", "#ee3148", "🛒"), cD = cartao("CTR 0,30%", "#ee3148", "👀");
  const lixo2 = O.livre(g => { M.add(M.cil(.32, .26, .7, 14), "#6b7a94", 0, .35, 0, g); M.add(M.cil(.35, .35, .06, 14), "#4b5568", 0, .72, 0, g); }, -1.6, 0, 1.2);
  M.pop(lixo2, P(14, "anúncio") - .2); M.some(lixo2, L(16));
  voa(cC, P(14, "anúncio") - .1, P(14, "sai"), [-1.0, 2.1, 1.3], [-1.6, .8, 1.2]); voa(cD, P(15, "anúncio") - .1, P(15, "sai"), [-1.0, 2.1, 1.3], [-1.6, .8, 1.2]);
  M.som(P(3, "vender"), "erro", .6); M.som(P(14, "sai") + .3, "tum", .5); M.som(P(15, "sai") + .3, "tum", .5);

  // ===== o banquinho =====
  const X = 2.55, Z = .3, SY = 1.22;
  const assento = O.livre(g => { M.add(M.cil(.72, .68, .16, 22), "#c98a4b", 0, 0, 0, g); M.add(M.cil(.62, .62, .02, 22), "#e0a865", 0, .085, 0, g); const p = M.placa(1.0, .2, (c, w, h) => { c.fillStyle = "#14213d"; M.rr(c, 3, 3, w - 6, h - 6, 14); c.fill(); c.fillStyle = "#ffd21f"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .5}px Montserrat`; c.fillText("MÉTRICAS BASE", w / 2, h * .56); }, 520); p.position.set(0, .2, .55); g.add(p); }, X, .08, Z);
  const PER = [["📊", "CTR MÉDIO", "#ee4b86", 7, [-.42, .25]], ["🛒", "FINALIZAÇÃO MÉDIA", "#2f7df6", 9, [.42, .25]], ["💰", "CPA MÉDIO", "#7a4df0", 11, [0, -.45]]];
  const pernas = PER.map(([em, s, cor, li, [dx, dz]], i) => { const g = O.livre(g => { M.add(M.cil(.07, .09, SY - .06, 10), cor, 0, (SY - .06) / 2, 0, g); M.add(M.cil(.1, .1, .05, 10), "#39415a", 0, .025, 0, g); }, X + dx, 0, Z + dz);
    const et = O.livre(g => { const p = M.placa(1.05, .22, (c, a, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, a - 6, h - 6, 16); c.fill(); c.strokeStyle = cor; c.lineWidth = 8; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .6}px "Noto Color Emoji"`; c.fillText(em, h * .55, h * .55); let f = h * .46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > a - h * 1.2) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, a / 2 + h * .3, h * .56); }, 520); g.add(p); }, X, .82 - i * .27, Z + .95);
    const t = L(li) + .15; M.pop(g, t, { de: "cai" }); M.pop(et, t + .3); M.brilha(et, L(li + 1) + .05, .75); return et; });
  const nP = t => PER.reduce((n, [, , , li]) => n + io(seg(t, L(li) + .3, L(li) + .9)), 0);
  M.passo(t => { const n = nP(t); const y = n < 1 ? lerp(.08, SY, n) : SY, tilt = n < 1 ? .0 : n < 2 ? lerp(.32, .14, n - 1) : lerp(.14, 0, n - 2); assento.position.y = y + .08 * (n >= 1 ? 1 : n); assento.rotation.z = (n >= .5 ? tilt : 0) + (n > .3 && n < 2.9 ? Math.sin(t * 7) * .03 : 0); });
  const tB = P(6, "banquinho"); M.pop(assento, tB - .1, { de: "cai" }); M.poeira(tB + .1, X, .1, Z + .5);
  M.som(L(8) + .45, "tum", .6);

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: 0, gira: -.3 });
  const f1 = M.figurante(0, { x: 4.4, z: -.4, gira: -.75 }), f2 = M.figurante(1, { x: 5.1, z: -1.4, gira: -.8 }), f3 = M.figurante(2, { x: -.3, z: -1.7, gira: .45 }), f4 = M.figurante(4, { x: -3.2, z: -1.3, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  // ===== 0: compara com a conta inteira =====
  M.camera(0, [-1.0, 1.9, 5.8], [.5, 1.7, -.6]); M.camera(P(0, "desliga") - .1, [-.4, 2.1, 6.3], [1.35, 2.3, -1.7], { d: .45 });
  M.pop(quadro, .02); M.selo(.03, P(0, "desliga") - .05, "MÉDIA ERRADA", 452); eu.faz(0, "pensa", "neutro").faz(P(0, "média"), "aponta", "neutro").faz(P(0, "desliga"), "susto", "susto");
  M.etiqueta(.05, P(0, "desliga") - .05, "COMPARA COM A CONTA INTEIRA", "azul", 330); M.etiqueta(P(0, "desliga"), L(1) - .05, "DESLIGOU O CRIATIVO ERRADO", "vermelho"); M.emote(P(0, "desliga"), L(1), eu, "😱");
  // ===== 1: entram as de prejuízo =====
  M.camera(L(1), [-1.9, 1.6, 5.4], [-1.8, .6, .4], { d: .5 }); eu.gira(L(1), -.7).faz(L(1), "apontaE", "neutro").faz(P(1, "prejuízo"), "susto", "susto"); M.etiqueta(L(1) + .05, P(1, "prejuízo") - .05, "NA MÉDIA DA CONTA...", "azul"); M.etiqueta(P(1, "prejuízo"), L(2) - .05, "ENTRA O PREJUÍZO", "vermelho"); M.som(P(1, "prejuízo"), "erro", .5);
  // ===== 2: média torta =====
  M.camera(L(2), [-1.1, 2.3, 5.6], [-.7, 1.9, .4], { d: .45 }); eu.faz(L(2), "ombros", "neutro").faz(P(2, "torta"), "cruza", "bravo"); M.etiqueta(P(2, "média") - .1, P(2, "régua") - .05, "MÉDIA TORTA", "laranja"); M.etiqueta(P(2, "régua"), L(3) - .05, "RÉGUA TORTA", "vermelho"); M.emote(P(2, "torta"), L(3), eu, "😵"); M.destaca(2, "torta");
  // ===== 3: corta quem ia vender =====
  M.camera(L(3), [-1.6, 1.9, 6.4], [-1.4, 1.3, .6], { d: .5 }); eu.faz(L(3), "mostra", "triste").faz(P(3, "mantém"), "triste", "triste"); M.etiqueta(P(3, "corta") - .05, P(3, "mantém") - .05, "CORTOU QUEM IA VENDER", "vermelho"); M.etiqueta(P(3, "mantém"), L(4) - .05, "MANTEVE QUEM SÓ GASTA", "laranja"); M.fala(P(3, "gasta"), L(4) - .05, eu, "Ué?!", 1);
  // ===== 4–5: métricas base =====
  M.rebobina(L(4) - .1, .55); M.camera(L(4), [-.3, 2.1, 6.3], [1.35, 2.35, -1.7], { d: .5 }); eu.gira(L(4), .7).faz(L(4), "aponta", "feliz"); M.selo(P(4, "métricas"), L(5) - .05, "MÉTRICAS BASE", 452); M.etiqueta(P(4, "Seleta") - .1, P(4, "métricas") - .05, "AULA DA SELETA", "roxo");
  M.camera(L(5), [.3, 2.3, 5.6], [1.6, 2.4, -2.1], { d: .4 }); eu.faz(L(5), "comemora", "rindo"); M.etiqueta(P(5, "médias") - .1, L(6) - .05, "SÓ CAMPANHAS COM LUCRO", "verde"); M.emote(P(5, "lucro"), L(6), eu, "💡"); M.destaca(5, "lucro");
  // ===== 6: vamos montar o banquinho =====
  eu.vai(L(6), 1.0, 1.05, .8).gira(L(6), 1.2).gira(L(6) + .8, .55).faz(L(6) + .75, "aponta", "rindo");
  const plano = t => M.camera(t, [2.2, 2.0, 8.6], [2.4, 1.3, .2], { d: .5 });
  plano(L(6)); M.etiqueta(P(6, "banquinho") - .1, P(6, "três") - .05, "BANQUINHO DAS MÉTRICAS", "azul"); M.etiqueta(P(6, "três"), L(7) - .05, "3 PERNAS", "amarelo"); M.emote(P(6, "três") + .2, L(7), eu, "🪑");
  const perto = (i, t) => M.camera(t, [X + .3, 1.25, 5.0], [X, .75 - i * .12, Z + .7], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 CTR
  perto(0, L(7)); eu.faz(L(7), "aponta", "neutro"); M.etiqueta(P(7, "filtre") - .1, P(7, "média") - .05, "FILTRE: SÓ QUEM DÁ RETORNO", "verde"); M.etiqueta(P(7, "média"), L(8) - .05, "MÉDIA DO CTR", "rosa");
  fecha(8, 0, "A PERNA DO CTR", "perna");
  // 2 finalização
  perto(1, L(9)); eu.faz(L(9), "pensa", "neutro"); M.etiqueta(P(9, "custo") - .1, L(10) - .05, "MÉDIA DO CUSTO POR FINALIZAÇÃO", "azul"); M.emote(P(9, "finalização"), L(10), eu, "🛒");
  fecha(10, 1, "A PERNA DA FINALIZAÇÃO", "finalização");
  // 3 CPA
  perto(2, L(11)); eu.faz(L(11), "aponta", "neutro"); M.etiqueta(P(11, "custo") - .1, L(12) - .05, "MÉDIA DO CUSTO POR VENDA", "roxo"); M.emote(P(11, "venda"), L(12), eu, "💰");
  fecha(12, 2, "A PERNA DO CPA", "CPA");
  // ===== 13: usa no primeiro dia =====
  M.camera(L(13), [2.0, 2.2, 7.6], [2.0, 1.4, .2], { d: .5 }); eu.faz(L(13), "mostra", "rindo"); M.etiqueta(P(13, "oferta") - .1, P(13, "banquinho") - .05, "OFERTA VALIDADA", "verde"); M.etiqueta(P(13, "banquinho"), L(14) - .05, "JÁ NO 1º DIA", "amarelo"); M.emote(P(13, "primeiro"), L(14), eu, "⚡");
  // ===== 14: exemplo finalização =====
  M.camera(L(14), [-.3, 2.1, 6.3], [1.35, 2.35, -1.7], { d: .5 }); eu.vai(L(14), .1, .2, .7).gira(L(14) + .1, .7).faz(L(14) + .7, "aponta", "neutro"); M.etiqueta(P(14, "oito") - .1, P(14, "anúncio") - .05, "FINALIZAÇÃO MÉDIA R$ 8,11", "azul", 1150);
  M.camera(P(14, "anúncio"), [-1.1, 2.0, 6.0], [-.6, 1.5, .8], { d: .45 }); eu.gira(P(14, "anúncio"), -.6).faz(P(14, "gastou"), "cruza", "bravo"); M.etiqueta(P(14, "anúncio"), P(14, "sai") - .05, "GASTOU R$ 12 SEM FINALIZAÇÃO", "vermelho"); M.estouro(P(14, "sai"), L(15) - .05, "SAI!", 640);
  // ===== 15: exemplo CTR =====
  M.camera(L(15), [.3, 2.3, 5.6], [1.6, 2.4, -2.1], { d: .45 }); eu.gira(L(15), .7).faz(L(15), "aponta", "neutro"); M.etiqueta(P(15, "CTR") - .1, P(15, "anúncio") - .05, "CTR MÉDIO 2,45%", "rosa", 1150);
  M.camera(P(15, "anúncio"), [-1.1, 2.0, 6.0], [-.6, 1.5, .8], { d: .45 }); eu.gira(P(15, "anúncio"), -.6).faz(P(15, "zero"), "cruza", "bravo"); M.etiqueta(P(15, "anúncio"), P(15, "sai") - .05, "ANÚNCIO COM CTR 0,30%", "vermelho"); M.estouro(P(15, "sai"), L(16) - .05, "SAI TAMBÉM!", 640);
  // ===== 16: não validada, 48h =====
  M.camera(L(16), [-.2, 1.65, 4.2], [.05, 1.5, 0], { d: .4 }); eu.gira(L(16), .1).faz(L(16), "parado", "neutro").faz(P(16, "quarenta"), "cruza", "neutro"); M.etiqueta(P(16, "atenção") - .1, P(16, "quarenta") - .05, "OFERTA NÃO VALIDADA?", "laranja"); M.etiqueta(P(16, "quarenta"), L(17) - .05, "48 HORAS SEM MEXER", "amarelo"); M.emote(P(16, "atenção"), L(17), eu, "⏳");
  // ===== 17: parabéns =====
  M.camera(L(17), [2.1, 2.3, 10.0], [2.3, 1.7, -.4], { d: .5 }); M.estouro(L(17) + .05, P(17, "régua") + .1, "DE PÉ!", 330); M.som(L(17), "vitoria"); M.confete(L(17) + .05, X + .9, 2.4, .6, 90); M.confete(L(17) + .3, .6, 2.6, .6, 70); M.selo(P(17, "régua") + .12, L(18) - .05, "RÉGUA CERTA", 452); M.destaca(17, "Parabéns");
  eu.gira(L(17), .2).faz(L(17), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(17) + i * .07, "comemora", "rindo")); M.brilha(quadro, L(17), .4); pernas.forEach((g, i) => M.brilha(g, L(17) + .2 + i * .1, .5)); M.brilha(assento, L(17) + .1, .5);
  // ===== 18: amigo =====
  M.camera(L(18), [.1, 1.75, 5.4], [1.0, 1.5, .4], { d: .45 }); f2.vai(L(18), 2.0, 1.5, .9).gira(L(18) + .9, -1.4).faz(L(18) + .9, "acena", "feliz"); eu.vai(L(18) - .3, .35, 1.1, .5).gira(L(18), .9).faz(L(18) + .1, "aponta", "rindo"); M.etiqueta(P(18, "amigo") - .1, L(19) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(18, "achismo"), L(19), f2, "😅"); M.destaca(18, "amigo");
  // ===== 19: CTA =====
  M.camera(L(19), [.9, 1.85, 7.0], [1.4, 1.7, .3]); eu.gira(L(19), .1).faz(L(19), "acena", "rindo"); M.etiqueta(P(19, "perfil") - .1, P(19, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(19, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(19, "salva"), M.dur, eu, "🔖"); M.destaca(19, "Segue", "salva"); M.assinatura(P(19, "perder"));
}
