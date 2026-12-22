// "ROAS baixo não é prejuízo" (Seleta: ROAS acima de 1,5 já é bom; com volume dá escala; ecossistema; quem manda é o CPA)
// estilo Mundo 3D, cenário cidade, metáfora: balança do ROAS que vira para o lado do lucro peso por peso.
export const cenario = "cidade";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo, lerp, io } = U;
  const tFim = L(16);

  // ===== quadro =====
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(5), L(7), tFim].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1b6fe0", "#123c8f"], ["#7a4df0", "#3a1f95"], ["#f6f8fc", "#dde6f4"], ["#f6f8fc", "#dde6f4"], ["#5a1022", "#1f0710"], ["#0f9a5e", "#0d5f7d"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = [2, 3, 6].includes(e) ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { if (k <= 0) return; c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("CAMPANHA", w / 2, 95, 80); tx("ROAS 1,5", w / 2, 250, 120, "#ffd21f"); const off = t > P(0, "desliga") + .1, k = eo(seg(t, P(0, "desliga"), P(0, "desliga") + .3)); c.fillStyle = off ? "#ee3148" : "#22b35e"; M.rr(c, w / 2 - 170, 380, 340, 170, 85); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(w / 2 + lerp(85, -85, k), 465, 68, 0, 7); c.fill(); tx(off ? "DESLIGADA" : "LIGADA", w / 2, 640, 74); if (t > P(0, "jogando")) emo("🗑️", w / 2, 790, 120, ent(P(0, "jogando"))); }
    if (e === 1) { tx("O QUE É", w / 2, 160, 90); tx("ROAS?", w / 2, 330, 180, "#ffd21f"); emo("🤔", w / 2, 590, 220, ent(L(1))); }
    if (e === 2) { tx("ROAS =", w / 2, 95, 90); const a = ent(P(2, "valor")), b = ent(P(2, "dividido")), d = ent(P(2, "gastou")); cx(50, 190, w - 100, 190, "#22b35e", null, a); if (a > .4) { emo("💰", 130, 285, 100); tx("VENDAS", 200, 288, 80, "#fff", w - 280, "left"); } if (b > 0) tx("÷", w / 2, 460, 130 * b, "#14213d"); cx(50, 540, w - 100, 190, "#ee3148", null, d); if (d > .4) { emo("📣", 130, 635, 100); tx("GASTO", 200, 638, 80, "#fff", w - 280, "left"); } }
    if (e === 3) { tx("EXEMPLO", w / 2, 90, 70); cx(50, 160, w - 100, 160, "#22b35e", null, ent(P(3, "entrou"))); if (t > P(3, "entrou") + .1) tx("R$ 150", w / 2, 243, 100, "#fff"); tx("÷", w / 2, 380, 100, "#14213d"); cx(50, 440, w - 100, 160, "#ee3148", null, ent(L(3))); if (t > L(3) + .1) tx("R$ 100", w / 2, 523, 100, "#fff"); const k = ent(P(3, "Seu")); if (k > 0) { c.save(); c.translate(w / 2, 740); c.scale(k, k); tx("= 1,5", 0, 0, 150, "#7a4df0"); c.restore(); } }
    if (e === 4) { tx("1,5?", w / 2, 220, 220, "#ff9aa8"); tx("“POUCO…”", w / 2, 450, 90); const k = ent(P(4, "desliga")); if (k > 0) { cx(60, 560, w - 120, 170, "#ee3148", "#fff", k); if (k > .4) tx("DESLIGOU", w / 2, 648, 84, "#fff"); } }
    if (e === 5) { const v = t > L(6); if (!v) { tx("ROAS 1,6", w / 2, 110, 110, "#ffd21f"); const k = ent(P(5, "trinta")); if (k > 0) { c.save(); c.translate(w / 2, 360); c.scale(k, k); tx("R$ 34 MIL", 0, 0, 150, "#fff"); c.restore(); } tx("DE LUCRO", w / 2, 520, 80); const q = ent(P(5, "dias")); cx(70, 600, w - 140, 150, "#ffd21f", null, q); if (q > .4) tx("EM 30 DIAS", w / 2, 678, 72, "#14213d"); }
      else { tx("COM VOLUME", w / 2, 110, 86); for (let i = 0; i < 10; i++) { const k = ent(L(6) + .1 + i * .06), x = 70 + (i % 5) * 110, y = 230 + Math.floor(i / 5) * 140; cx(x, y, 90, 110, "#fff", null, k); emo("📈", x + 45, y + 58, 60, k); } tx("ROAS BAIXO", w / 2, 570, 80); tx("= LUCRO", w / 2, 680, 100, "#ffd21f"); } }
    if (e === 6) { tx("BALANÇA DO ROAS", w / 2, 95, 64); [["A RÉGUA", "#ee4b86", 9], ["O VOLUME", "#2f7df6", 11], ["O ECOSSISTEMA", "#ff7a1a", 13], ["O CHEFE", "#7a4df0", 15]].forEach(([s, cor, li], i) => { const y = 185 + i * 155, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 125, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(100, y + 63); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-16, 1); c.lineTo(-4, 14); c.lineTo(17, -12); c.stroke(); c.restore(); tx(s, 160, y + 66, 54, "#14213d", w - 230, "left"); } else tx(i + 1 + "", 100, y + 66, 56, "#b9c5d8"); }); }
    if (e === 7) { emo("⚖️", w / 2, 300, 290, ent(tFim, .35)); if (!M.modoCapa) { tx("LUCRO", w / 2, 580, 130); tx("NO BOLSO", w / 2, 690, 90); } }
  };
  const quadro = O.quadro({ x: 1.75, z: -2.4, w: 2.1, h: 2.95, base: 1.35, cor: "#22b35e", desenha });

  // ===== interruptor da campanha + lixeira =====
  const chave = O.livre(g => { M.add(M.caixa(.7, .9, .2, .06), "#e9eef7", 0, 1.15, 0, g); M.add(M.cil(.04, .05, 1.0, 8), "#39415a", 0, .5, -.02, g); const p = M.placa(.6, .18, (c, w, h) => { c.fillStyle = "#14213d"; M.rr(c, 2, 2, w - 4, h - 4, 12); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .52}px Montserrat`; c.fillText("CAMPANHA", w / 2, h * .56); }, 420); p.position.set(0, 1.48, .105); g.add(p); g.alav = M.grupo(0, 1.08, .12, g); M.add(M.caixa(.12, .42, .12, .04), "#22b35e", 0, .16, 0, g.alav); }, -.95, 0, .55);
  chave.rotation.y = .35; M.pop(chave, -1, { som: null }); M.some(chave, L(1) + .2);
  M.passo(t => { const k = eo(seg(t, P(0, "desliga"), P(0, "desliga") + .25)); chave.alav.rotation.x = lerp(-.5, 2.6, k); chave.alav.children[0].material.color.set(k > .5 ? "#ee3148" : "#22b35e"); });
  const lixo = O.livre(g => { M.add(M.cil(.32, .26, .7, 14), "#6b7a94", 0, .35, 0, g); M.add(M.cil(.35, .35, .06, 14), "#4b5568", 0, .72, 0, g); }, -2.0, 0, .9);
  M.pop(lixo, P(0, "jogando") - .2); M.some(lixo, L(2));
  for (let i = 0; i < 7; i++) { const m = O.moeda({}), t0 = P(0, "jogando") + i * .14; M.passo(t => { const u = seg(t, t0, t0 + .55); m.visible = u > 0 && u < 1; m.position.set(lerp(-.1, -2.0, u), 1.3 + Math.sin(u * 3.14) * 1.0 - u * .5, lerp(.4, .9, u)); m.rotation.y = t * 12; }); M.som(t0 + .5, "moeda", .55); }

  // ===== pilhas de moedas: vendas e gasto =====
  const pilha = (n, x, s, cor) => O.livre(g => { for (let i = 0; i < n; i++) { const m = M.add(M.cil(.22, .22, .07, 18), M.mat(i % 2 ? "#ffc928" : "#ffd54a", { liso: true }), (U.rnd(i + x * 9) - .5) * .04, .04 + i * .075, 0, g); } const p = M.placa(.66, .26, (c, w, h) => { c.fillStyle = cor; M.rr(c, 3, 3, w - 6, h - 6, 16); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .52; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w * .9) c.font = `900 ${--f}px Montserrat`; c.fillText(s, w / 2, h * .56); }, 420); p.position.set(0, .3 + n * .075, .05); g.add(p); }, x, 0, .75);
  const pv = pilha(15, -1.55, "VENDAS R$ 150", "#22b35e"), pg = pilha(10, -.6, "GASTO R$ 100", "#ee3148");
  M.pop(pv, P(2, "valor"), { de: "cai" }); M.pop(pg, P(2, "gastou"), { de: "cai" }); M.some(pv, L(5)); M.some(pg, L(5));

  // ===== volume: mini campanhas =====
  const minis = []; for (let i = 0; i < 10; i++) { const g = O.livre(g => { M.add(M.caixa(.36, .46, .06, .03), "#f6f8fc", 0, .45, 0, g); M.add(M.cil(.02, .02, .3, 6), "#39415a", 0, .15, -.02, g); const p = M.placa(.3, .38, (c, w, h) => { c.fillStyle = "#22b35e"; M.rr(c, 4, 4, w - 8, h - 8, 12); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .5}px "Noto Color Emoji"`; c.fillText("📈", w / 2, h * .54); }, 300); p.position.set(0, .45, .035); g.add(p); }, -2.6 + (i % 5) * .5, 0, .2 + Math.floor(i / 5) * .6); minis.push(g); M.pop(g, P(6, "volume") - .1 + i * .07, { vol: .4 }); M.some(g, L(7) + .2 + i * .02); }

  // ===== a balança =====
  const X = 2.55, Z = .3, PY = 2.05, BR = .9;
  const balanca = O.livre(g => { M.add(M.cil(.5, .6, .14, 18), "#39415a", 0, .07, 0, g); M.add(M.cil(.07, .09, PY - .1, 10), "#59616e", 0, PY / 2, 0, g); M.add(M.bola(.12, 1), "#ffc928", 0, PY, 0, g); }, X, 0, Z);
  const trave = O.livre(g => { M.add(M.caixa(BR * 2 + .2, .09, .12, .03), "#ffc928", 0, 0, 0, g); [-1, 1].forEach(s => M.add(M.bola(.07, 1), "#ffc928", s * BR, 0, 0, g)); }, X, PY, Z + .1);
  const prato = (cor, txt) => { const g = M.grupo(0, 0, 0); M.add(M.cil(.48, .4, .07, 20), "#d9dde6", 0, 0, 0, g); [[-.3, 0], [.3, 0], [0, .3]].forEach(([a, b]) => { const f = M.add(M.cil(.008, .008, .78, 4), "#8d96a8", a * .6, .38, b * .6, g); f.rotation.z = -a * .5; f.rotation.x = b * .5; }); const p = M.placa(.62, .2, (c, w, h) => { c.fillStyle = cor; M.rr(c, 3, 3, w - 6, h - 6, 14); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .56}px Montserrat`; c.fillText(txt, w / 2, h * .56); }, 420); p.position.set(0, -.17, .42); g.add(p); return g; };
  const pE = prato("#ee3148", "MEDO"), pD = prato("#22b35e", "LUCRO");
  const PEC = [["✅", "ACIMA DE 1,5", "#ee4b86", 8], ["📈", "VOLUME", "#2f7df6", 10], ["🔗", "ECOSSISTEMA", "#ff7a1a", 12], ["👑", "CUSTO POR VENDA", "#7a4df0", 14]];
  const peso = (em, s, cor, w) => O.livre(g => { M.add(M.caixa(w, .24, .4, .05), cor, 0, .12, 0, g); const p = M.placa(w - .06, .2, (c, a, b) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, a - 6, b - 6, 14); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${b * .62}px "Noto Color Emoji"`; c.fillText(em, b * .55, b * .55); let f = b * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > a - b * 1.15) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, a / 2 + b * .3, b * .56); }, 520); p.position.set(0, .12, .205); g.add(p); }, 0, 0, 0);
  const medo = peso("😨", "DESLIGAR", "#ee3148", .62); pE.add(medo); medo.position.y = .04;
  const pesos = PEC.map(([em, s, cor, li], i) => { const g = peso(em, s, cor, .92 - i * .06); pD.add(g); g.position.y = .04 + i * .24; const t = L(li) + .15; M.pop(g, t, { de: "cai" }); M.brilha(g, L(li + 1) + .05, .75); return g; });
  const tilt = t => { let a = .3; PEC.forEach(([, , , li], i) => { a -= .14 * io(seg(t, L(li) + .4, L(li) + 1.0)); }); return a + Math.sin(t * 2) * .012; };
  M.passo(t => { const a = tilt(t); trave.rotation.z = a; [[pE, -1], [pD, 1]].forEach(([p, s]) => { p.position.set(X + s * BR * Math.cos(a), PY + s * BR * Math.sin(a) - .78, Z + .1); }); });
  const tB = P(7, "balança"); M.pop(balanca, tB - .1, { de: "cai" }); M.poeira(tB + .1, X, .1, Z + .5); M.pop(trave, tB + .15); M.pop(pE, P(7, "ROAS")); M.pop(pD, P(7, "ROAS") + .15); M.pop(medo, P(7, "quatro"), { de: "cai" });
  M.som(L(8) + .45, "tum", .6);

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: 0, gira: -.3 });
  const f1 = M.figurante(0, { x: 4.4, z: -.4, gira: -.75 }), f2 = M.figurante(1, { x: 5.1, z: -1.4, gira: -.8 }), f3 = M.figurante(2, { x: -.3, z: -1.7, gira: .45 }), f4 = M.figurante(3, { x: -3.2, z: -1.3, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  // ===== 0: desliga e joga lucro fora =====
  M.camera(0, [-1.9, 1.75, 5.2], [-.5, 1.4, .1]); M.camera(P(0, "jogando") - .1, [-1.4, 2.1, 6.4], [-1.0, 1.4, .3], { d: .45 });
  M.pop(quadro, .02); eu.faz(0, "apontaE", "neutro").faz(P(0, "desliga") - .1, "mostra", "neutro").faz(P(0, "jogando"), "susto", "susto"); M.etiqueta(.05, P(0, "porque") - .05, "DESLIGOU A CAMPANHA", "vermelho"); M.etiqueta(P(0, "porque"), P(0, "jogando") - .05, "ROAS PARECE BAIXO", "laranja"); M.etiqueta(P(0, "jogando"), L(1) - .05, "LUCRO NO LIXO?", "vermelho"); M.emote(P(0, "jogando"), L(1), eu, "😱");
  // ===== 1: o que é ROAS =====
  M.camera(L(1), [-.6, 2.0, 6.0], [1.3, 2.2, -1.6], { d: .5 }); eu.gira(L(1), .7).faz(L(1), "pensa", "neutro"); M.selo(L(1) + .1, L(2) - .05, "ROAS", 452); M.emote(L(1) + .2, L(2), eu, "❓");
  // ===== 2: definição =====
  M.camera(L(2), [-1.4, 1.75, 6.0], [-1.05, 1.0, .6], { d: .45 }); M.camera(P(2, "dividido"), [-.4, 2.0, 6.2], [.4, 1.8, -.6], { d: .5 }); eu.gira(L(2), -.7).faz(L(2), "apontaE", "feliz").faz(P(2, "gastou"), "mostra", "neutro"); M.etiqueta(P(2, "valor"), P(2, "dividido") - .05, "VALOR DAS VENDAS", "verde"); M.etiqueta(P(2, "dividido"), L(3) - .05, "÷ VALOR GASTO", "vermelho");
  // ===== 3: exemplo =====
  M.camera(L(3), [-.9, 1.7, 5.8], [-1.0, 1.0, .7], { d: .45 }); M.camera(P(3, "Seu"), [-.3, 2.1, 6.2], [1.2, 2.3, -1.6], { d: .5 }); eu.faz(L(3), "pensa", "neutro").faz(P(3, "Seu"), "aponta", "rindo"); M.etiqueta(P(3, "cem") - .1, P(3, "entrou") - .05, "GASTOU R$ 100", "vermelho"); M.etiqueta(P(3, "entrou"), P(3, "Seu") - .05, "ENTROU R$ 150", "verde"); M.selo(P(3, "Seu"), L(4) - .05, "ROAS 1,5", 452);
  // ===== 4: acha pouco e desliga =====
  M.camera(L(4), [-.2, 1.65, 4.0], [.05, 1.5, 0], { d: .4 }); eu.gira(L(4), .1).faz(L(4), "ombros", "neutro").faz(P(4, "desliga"), "cruza", "bravo"); M.fala(P(4, "acha"), L(5) - .05, eu, "É pouco!", 1); M.som(P(4, "desliga"), "erro", .7); M.etiqueta(P(4, "desliga") - .05, L(5) - .05, "DESLIGOU", "vermelho");
  // ===== 5: rebobina → 34 mil =====
  M.rebobina(L(5) - .1, .55); M.camera(L(5), [-.3, 2.1, 6.3], [1.35, 2.35, -1.7], { d: .5 }); M.camera(P(5, "trinta"), [.3, 2.4, 5.4], [1.6, 2.7, -2.1], { d: .4, tremor: .05 }); eu.gira(L(5), .7).faz(L(5), "parado", "neutro").faz(P(5, "trinta"), "susto", "susto").faz(P(5, "lucro"), "comemora", "rindo");
  M.etiqueta(P(5, "aula") - .1, P(5, "trinta") - .05, "AULA DA SELETA", "roxo"); M.estouro(P(5, "trinta") + .1, P(5, "dias"), "R$ 34 MIL!", 640); M.som(P(5, "lucro"), "moeda");
  for (let i = 0; i < 14; i++) { const m = O.moeda({ r: .14 }), t0 = P(5, "lucro") + i * .1; M.passo(t => { const u = seg(t, t0, t0 + .7); m.visible = u > 0 && u < 1; m.position.set(-.6 + (i % 7) * .32, 4.2 - u * u * 3.6, .6 + (i % 2) * .3); m.rotation.y = t * 11; }); }
  M.etiqueta(P(5, "dias") - .2, L(6) - .05, "ROAS 1,6 EM 30 DIAS", "verde");
  // ===== 6: com volume =====
  M.camera(L(6), [-1.6, 1.7, 5.6], [-1.6, .9, .4], { d: .5 }); eu.gira(L(6), -.8).faz(L(6), "mostra", "rindo"); M.etiqueta(P(6, "volume") - .05, L(7) - .05, "VOLUME = LUCRO", "verde"); M.emote(P(6, "lucro"), L(7), eu, "💡"); M.destaca(6, "volume");
  // ===== 7: vamos montar a balança =====
  eu.vai(L(7), 1.0, 1.05, .8).gira(L(7), 1.2).gira(L(7) + .8, .55).faz(L(7) + .75, "aponta", "rindo");
  const plano = (t) => M.camera(t, [2.2, 2.0, 8.6], [2.4, 1.55, .2], { d: .5 });
  plano(L(7)); M.etiqueta(P(7, "balança") - .1, P(7, "quatro") - .05, "BALANÇA DO ROAS", "azul"); M.etiqueta(P(7, "quatro"), L(8) - .05, "MEDO PESA DE UM LADO", "vermelho"); M.emote(P(7, "quatro") + .2, L(8), eu, "⚖️");
  const perto = (i, t) => M.camera(t, [X + 1.25, 1.35 + i * .2, 4.8], [X + .55, .95 + i * .2, Z], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 régua
  perto(0, L(8)); eu.faz(L(8), "aponta", "feliz"); M.etiqueta(P(8, "acima") - .1, L(9) - .05, "ACIMA DE 1,5 JÁ É BOM", "rosa");
  fecha(9, 0, "A RÉGUA", "régua");
  // 2 volume
  perto(1, L(10)); eu.faz(L(10), "pensa", "neutro"); M.etiqueta(P(10, "volume") - .1, P(10, "ainda") - .05, "MUITAS CAMPANHAS VENDENDO", "azul"); M.etiqueta(P(10, "ainda"), L(11) - .05, "AINDA DÁ ESCALA", "verde"); M.emote(P(10, "escala"), L(11), eu, "📈");
  fecha(11, 1, "O VOLUME", "volume");
  // 3 ecossistema
  perto(2, L(12)); eu.faz(L(12), "cruza", "neutro"); M.etiqueta(P(12, "desligue") - .1, P(12, "Ela") - .05, "ROAS MENOR QUE AS OUTRAS?", "laranja"); M.camera(P(12, "Ela"), [2.3, 1.9, 7.4], [2.75, 1.55, -.2], { d: .5 });
  f1.vai(P(12, "Ela"), 3.8, -.4, .8).gira(P(12, "Ela") + .8, -1.1).faz(P(12, "ajuda"), "acena", "feliz"); f3.faz(P(12, "ajuda"), "comemora", "rindo"); M.etiqueta(P(12, "Ela"), P(12, "ajuda") - .05, "É PONTO DE CONTATO", "roxo"); M.etiqueta(P(12, "ajuda"), L(13) - .05, "BAIXA O CUSTO DAS OUTRAS", "verde"); eu.faz(P(12, "Ela"), "mostra", "feliz");
  fecha(13, 2, "O ECOSSISTEMA", "ecossistema");
  // 4 chefe
  perto(3, L(14)); eu.faz(L(14), "aponta", "neutro"); M.etiqueta(P(14, "decide") - .1, P(14, "Ele") - .05, "QUEM MANDA: CUSTO POR VENDA", "roxo"); M.etiqueta(P(14, "Ele"), P(14, "deixar") - .05, "ABAIXO DO TICKET MÉDIO", "azul"); M.etiqueta(P(14, "deixar"), L(15) - .05, "LUCRO DEPOIS DOS IMPOSTOS", "verde"); M.camera(P(14, "Ele"), [X + .9, 2.3, 5.4], [X + .5, 1.7, Z], { d: .45 }); M.emote(P(14, "lucro"), L(15), eu, "👑");
  fecha(15, 3, "O CHEFE", "chefe");
  // ===== 16: parabéns =====
  M.camera(L(16), [2.1, 2.3, 10.0], [2.3, 1.9, -.4], { d: .5 }); M.estouro(L(16) + .05, P(16, "ROAS") + .1, "LUCRO!", 330); M.som(L(16), "vitoria"); M.confete(L(16) + .05, X + .9, 2.4, .6, 90); M.confete(L(16) + .3, .6, 2.6, .6, 70); M.selo(P(16, "ROAS") + .12, L(17) - .05, "BALANÇA DO ROAS", 452); M.destaca(16, "Parabéns");
  eu.gira(L(16), .2).faz(L(16), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(16) + i * .07, "comemora", "rindo")); M.brilha(quadro, L(16), .4); pesos.forEach((g, i) => M.brilha(g, L(16) + .2 + i * .1, .5)); M.some(medo, L(16) + .1, { som: "pop" });
  // ===== 17: amigo =====
  M.camera(L(17), [.1, 1.75, 5.4], [1.0, 1.5, .4], { d: .45 }); f2.vai(L(17), 2.0, 1.5, .9).gira(L(17) + .9, -1.4).faz(L(17) + .9, "acena", "feliz"); eu.vai(L(17) - .3, .35, 1.1, .5).gira(L(17), .9).faz(L(17) + .1, "aponta", "rindo"); M.etiqueta(P(17, "amigo") - .1, L(18) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(17, "desliga"), L(18), f2, "😅"); M.destaca(17, "amigo");
  // ===== 18: CTA =====
  M.camera(L(18), [.9, 1.85, 7.0], [1.4, 1.7, .3]); eu.gira(L(18), .1).faz(L(18), "acena", "rindo"); M.etiqueta(P(18, "perfil") - .1, P(18, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(18, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(18, "salva"), M.dur, eu, "🔖"); M.destaca(18, "Segue", "salva"); M.assinatura(P(18, "perder"));
}
