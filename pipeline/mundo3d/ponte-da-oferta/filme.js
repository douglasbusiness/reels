// "Começa a comprar e não termina" — estilo Mundo 3D, cenário parque, metáfora: clientes param na beira do rio entre o checkout e a venda (oferta fraca); objeto montado: ponte até a venda com 4 tábuas (bônus, ancoragem, prova social, quebra de objeções)
export const cenario = "parque";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo } = U;
  const VERM = "#ee3148", VERD = "#22b35e";
  const tPainel = L(1), tMonta = L(8), tFim = L(17);
  const X = 2.55, ZP = .35;     // centro do rio e da ponte

  // ===== quadro =====
  const est = t => t < tPainel ? 0 : t < tMonta ? 1 : t < tFim ? 2 : 3;
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#2f7df6", "#1c3fa0"], ["#5a1022", "#1f0710"], ["#fffdf6", "#e9f3ea"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 2 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    const linha = (y, s, ok, k) => { if (k <= 0) return; c.save(); c.translate(w / 2, y); c.scale(k, k); c.fillStyle = "#fff"; c.strokeStyle = ok ? VERD : VERM; c.lineWidth = 7; M.rr(c, -(w - 70) / 2, -62, w - 70, 124, 22); c.fill(); c.stroke(); c.restore(); emo(ok ? "✅" : "❌", 85, y + 4, 54, k); tx(s, 135, y + 3, 40, "#14213d", w - 170, "left"); };
    if (e === 0) { tx("COMEÇA", w / 2, 95, 72); tx("A COMPRAR…", w / 2, 175, 66, "#ffd21f"); for (let i = 0; i < 8; i++) emo("🛒", 95 + (i % 4) * 135, 320 + Math.floor(i / 4) * 130, 84, ent(.1 + i * .06)); tx("…E NÃO TERMINA", w / 2, 640, 50, "#fff"); emo("💳", w / 2, 760, 96, ent(P(0, "ninguém"))); }
    if (e === 1) {
      tx("PAINEL", w / 2, 100, 82, "#ffb3bf");
      linha(260, "FINALIZAÇÃO BARATA", true, ent(P(1, "barata")));
      linha(420, "CUSTO POR VENDA ALTO", false, ent(P(1, "alto")));
      if (t > L(5)) linha(580, "CHECKOUT OK", true, ent(P(5, "checkout")));
      if (t > L(6)) { const k = ent(P(6, "oferta")); if (k > 0) { c.save(); c.translate(w / 2, 760); c.scale(k, k); c.fillStyle = "#ffd21f"; M.rr(c, -(w - 70) / 2, -60, w - 70, 120, 22); c.fill(); c.restore(); tx("= OFERTA FRACA", w / 2, 764, 54, "#14213d", w - 120); } }
    }
    if (e === 2) {
      tx("PONTE ATÉ", w / 2, 80, 64); tx("A VENDA", w / 2, 155, 64, VERD); c.strokeStyle = "#c9d8cc"; c.setLineDash([14, 10]); c.lineWidth = 4; c.beginPath(); c.moveTo(40, 205); c.lineTo(w - 40, 205); c.stroke(); c.setLineDash([]);
      [["🎁", "BÔNUS", 9], ["🏷️", "ANCORAGEM", 11], ["⭐", "PROVA SOCIAL", 13], ["💬", "QUEBRA DE OBJEÇÕES", 15]].forEach(([ic, s, li], i) => { const y = 290 + i * 140, k = ent(L(li) + .1); c.fillStyle = "rgba(20,33,61,.07)"; M.rr(c, 30, y - 56, w - 60, 112, 18); c.fill(); if (k <= 0) { tx(String(i + 1), w / 2, y, 56, "#c9d8cc"); return; } emo(ic, 88, y + 4, 60, k); tx(s, 150, y + 3, 46, "#14213d", w - 180, "left"); });
    }
    if (e === 3) { if (!M.modoCapa) { tx("VENDEU!", w / 2, 160, 116); } for (let i = 0; i < 6; i++) { const q = back(seg(t, tFim + .15 + i * .08, tFim + .5 + i * .08)), a = (90 + i * 75) * q; c.fillStyle = i > 3 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 55 + i * 100, h - 50 - a, 72, Math.max(4, a), 8); c.fill(); } }
  };
  const quadro = O.quadro({ x: -1.75, z: -2.3, w: 2.0, h: 3.1, base: 1.3, cor: "#22b35e", desenha });

  // ===== rio, checkout e caixa da venda =====
  const agua = new THREE.MeshLambertMaterial({ color: "#3aa0ff" });
  const rio = M.add(new THREE.PlaneGeometry(1.9, 14), agua, X, .02, -3); rio.rotation.x = -Math.PI / 2; rio.castShadow = false;
  [-1, 1].forEach(s => { const m = M.add(new THREE.BoxGeometry(.12, .1, 14), "#d9c08a", X + s * 1.0, .05, -3); m.castShadow = false; });
  const ondas = []; for (let i = 0; i < 14; i++) { const m = M.add(new THREE.BoxGeometry(.3, .012, .05), new THREE.MeshBasicMaterial({ color: "#d5ecff" }), X, .035, 0); m.castShadow = false; ondas.push(m); }
  M.passo(t => ondas.forEach((m, i) => { m.position.set(X - .7 + (i % 5) * .35, .035, 3.5 - ((t * .6 + i * .55) % 10)); }));
  const arco = O.livre(g => { [-1, 1].forEach(s => M.add(M.cil(.07, .07, 2.0, 8), "#2b3040", 0, 1.0, s * .65, g)); M.add(M.caixa(.16, .4, 1.6, .05), "#2f7df6", 0, 2.1, 0, g); const p = M.placa(1.4, .32, (c, w, h) => { c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .56}px Montserrat`; c.fillText("CHECKOUT", w / 2, h * .56); }, 380); p.position.set(-.09, 2.1, 0); p.rotation.y = -Math.PI / 2; g.add(p); const q = M.placa(1.4, .32, (c, w, h) => { c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .56}px Montserrat`; c.fillText("CHECKOUT", w / 2, h * .56); }, 380); q.position.set(.09, 2.1, 0); q.rotation.y = Math.PI / 2; g.add(q); }, X - 1.35, 0, ZP);
  arco.rotation.y = -.55;
  const caixa = O.livre(g => { M.add(M.caixa(.9, .9, .7, .08), VERD, 0, .45, 0, g); M.add(M.caixa(.7, .35, .5, .05), "#14703d", 0, 1.07, -.05, g); const p = M.placa(.66, .3, (c, w, h) => { c.fillStyle = "#ffd21f"; M.rr(c, 3, 3, w - 6, h - 6, 14); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .52}px Montserrat`; c.fillText("VENDA", w / 2, h * .56); }, 380); p.position.set(0, .5, .36); g.add(p); }, X + 1.75, 0, ZP - .2);
  caixa.rotation.y = -.5;

  // ===== elenco =====
  const eu = M.protagonista({ x: -.2, z: 1.2, gira: .4 });
  const cli = [M.figurante(0, { x: .9, z: -.2, gira: 1.4 }), M.figurante(1, { x: .5, z: .7, gira: 1.4 }), M.figurante(2, { x: .2, z: -.9, gira: 1.4 })], f4 = M.figurante(4, { x: -3.6, z: .6, gira: .7 });
  cli.forEach(f => f.faz(0, "parado", "neutro")); f4.faz(0, "parado", "neutro");

  // ===== 0: começa a comprar e não termina =====
  M.pop(quadro, .02, { som: null }); M.pop(arco, .02, { som: "pop" }); M.pop(caixa, .05, { som: null });
  M.camera(0, [-.5, 2.3, 7.0], [1.15, 1.25, .1]); eu.faz(0, "apontaE", "neutro");
  cli.forEach((f, i) => { f.vai(.05 + i * .12, 1.35 - i * .15, .25 + (i - 1) * .6, .9).faz(.1, "parado", "feliz").faz(P(0, "ninguém") + i * .08, "ombros", "triste").gira(P(0, "termina") + i * .08, -1.6); M.emote(.1 + i * .1, P(0, "ninguém"), f, "🛒", { tam: 70 }); });
  M.etiqueta(.02, P(0, "quase") - .03, "COMEÇA A COMPRAR…", "azul", 1180); M.etiqueta(P(0, "quase"), L(1) - .03, "…E QUASE NINGUÉM TERMINA", "vermelho", 1180); M.destaca(0, "ninguém");
  // ===== 1: painel =====
  cli.forEach((f, i) => f.vai(L(1) - .2, [.7, 1.2, .2][i], [-1.6, -1.1, -2.1][i], .9));
  M.camera(L(1), [-2.4, 2.0, 4.9], [-1.65, 2.55, -2.2], { d: .5 }); eu.gira(L(1), -.5).faz(L(1) + .1, "apontaE", "neutro").faz(P(1, "alto"), "susto", "susto"); M.som(P(1, "alto"), "erro", .7);
  M.etiqueta(P(1, "finalização"), P(1, "custo") - .03, "FINALIZAÇÃO BARATA", "verde", 1480); M.etiqueta(P(1, "custo"), L(2) - .03, "CUSTO POR VENDA ALTO", "vermelho", 1480); M.destaca(1, "barata", "alto");
  // ===== 2: troca tudo =====
  const criativo = O.caixote({ x: .85, y: 0, z: .95, w: .9, h: .6, d: .6, faixa: "#ee4b86", desenho: (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .55}px "Noto Color Emoji"`; c.fillText("🎬", w * .25, h * .55); c.font = `900 ${h * .26}px Montserrat`; c.fillStyle = "#14213d"; c.fillText("CRIATIVO", w * .64, h * .55); } });
  criativo.rotation.y = -.3; M.pop(criativo, P(2, "troca"), { de: "cai" }); M.passo(t => { if (t > P(2, "troca") && t < L(3)) criativo.rotation.y = -.3 + Math.sin((t - P(2, "troca")) * 9) * .25 * (1 - seg(t, P(2, "troca"), L(3))); });
  M.camera(L(2), [-.9, 1.9, 5.8], [.35, 1.15, .9], { d: .45 }); eu.gira(L(2), .6).faz(P(2, "troca"), "segura", "neutro").faz(P(2, "mexe"), "aponta", "neutro").faz(P(2, "muda"), "apontaE", "neutro");
  M.etiqueta(P(2, "troca"), P(2, "mexe") - .03, "TROCA O CRIATIVO", "rosa", 560); M.etiqueta(P(2, "mexe"), P(2, "muda") - .03, "MEXE NA CAMPANHA", "laranja", 560); M.etiqueta(P(2, "muda"), L(3) - .03, "MUDA O PÚBLICO", "roxo", 560);
  // ===== 3: nada melhora =====
  const nuv = O.nuvem({ x: -.2, y: 2.62, z: 1.2, e: .9 }); M.pop(nuv, L(3), { som: "trovao" }); M.some(nuv, L(4) + .1, { som: "pop" });
  M.camera(L(3), [-.4, 1.65, 4.4], [-.15, 1.6, 1.2], { d: .35 }); eu.gira(L(3), .1).faz(L(3), "triste", "triste"); M.som(L(3) + .1, "tristeza", .7); M.etiqueta(L(3) + .02, L(4) - .03, "NADA MELHORA", "cinza", 560);
  // ===== 4: rebobina → o criativo já levou até o checkout =====
  M.some(criativo, L(4) + .1); M.rebobina(L(4) - .08, .55);
  cli.forEach((f, i) => f.vai(L(4) + .1 + i * .1, .75, [.35, -.35, 1.05][i], .9).gira(L(4) + .1, 1.4).faz(L(4) + .2, "parado", "feliz"));
  M.camera(L(4) + .05, [-1.6, 2.4, 6.0], [1.0, 1.15, .3], { d: .5 }); eu.gira(L(4), .9).faz(P(4, "levou"), "aponta", "feliz");
  M.etiqueta(P(4, "criativo"), P(4, "levou") - .03, "O CRIATIVO FEZ A PARTE DELE", "verde"); M.etiqueta(P(4, "levou"), L(5) - .03, "LEVOU ATÉ O CHECKOUT", "azul"); M.destaca(4, "checkout");
  // ===== 5: checkout quase nunca é o problema =====
  M.camera(L(5), [X + .7, 2.0, 3.8], [X - 1.3, 1.5, ZP], { d: .45 }); M.brilha(arco, P(5, "checkout"), .7); M.etiqueta(P(5, "quase"), L(6) - .03, "QUASE NUNCA É O PROBLEMA", "verde"); M.emote(P(5, "quase"), L(6), cli[0], "👍");
  // ===== 6: oferta fraca: a tábua fraca quebra =====
  const fraca = O.livre(g => { const a = M.add(M.caixa(1.0, .08, .5, .02), "#b08a5a", -.5, 0, 0, g); const b = M.add(M.caixa(1.0, .08, .5, .02), "#b08a5a", .5, 0, 0, g); g.partes = [a, b]; }, X, .3, ZP);
  M.pop(fraca, L(6) + .05); const tq = P(6, "fraca");
  M.passo(t => { const k = seg(t, tq, tq + .6); fraca.partes[0].rotation.z = -k * 1.1; fraca.partes[1].rotation.z = k * 1.1; fraca.partes[0].position.y = fraca.partes[1].position.y = -k * k * .45; }); M.some(fraca, tq + .75); M.som(tq, "estoura", .8); M.poeira(tq + .5, X, .1, ZP, "#d5ecff", 16);
  M.camera(L(6), [X - 1.7, 2.2, 4.7], [X - .4, .7, ZP], { d: .45 }); cli[0].faz(tq, "susto", "susto"); M.etiqueta(P(6, "finalização"), P(6, "oferta") - .03, "FINALIZAÇÃO BARATA + VENDA CARA", "laranja"); M.etiqueta(P(6, "oferta"), L(7) - .03, "OFERTA FRACA", "vermelho"); M.destaca(6, "oferta", "fraca");
  // ===== 7: estrutura não salva oferta ruim =====
  M.camera(L(7), [-.6, 1.8, 4.8], [.4, 1.5, .6], { d: .45 }); eu.gira(L(7), .6).faz(L(7), "cruza", "triste"); M.etiqueta(P(7, "estrutura"), L(8) - .03, "ESTRUTURA NÃO SALVA OFERTA RUIM", "vermelho", 560); M.emote(P(7, "estrutura"), L(8), eu, "🙅");
  // ===== 8: vamos montar a ponte =====
  cli.forEach((f, i) => f.vai(tMonta, [.35, -.05, -.4][i], [-.7, -.15, -1.2][i], .8));
  const vigas = O.livre(g => { [-1, 1].forEach(s => M.add(M.caixa(2.5, .14, .1, .03), "#6b4a2b", 0, .24, s * .52, g)); [-1, 1].forEach(a => [-1, 1].forEach(s => M.add(M.cil(.06, .06, 1.0, 8), "#6b4a2b", a * 1.15, .5, s * .52, g))); [-1, 1].forEach(s => M.add(M.caixa(2.4, .05, .05, .02), "#8a6238", 0, .95, s * .52, g)); }, X, 0, ZP);
  M.pop(vigas, P(8, "montar"), { de: "cai" }); M.poeira(P(8, "montar") + .2, X, .1, ZP + .7, "#d5ecff");
  eu.vai(tMonta, .45, 2.4, .8).gira(tMonta, 1.0).gira(tMonta + .8, .55).faz(tMonta + .75, "aponta", "rindo"); M.camera(tMonta, [-.5, 2.5, 8.8], [1.8, 1.25, .4], { corta: true }); M.etiqueta(P(8, "quatro"), L(9) - .05, "4 TÁBUAS", "roxo"); M.emote(P(8, "venda"), L(9), eu, "💡");
  // tábuas + plaquinhas
  const TAB = [["🎁", "BÔNUS", "#ff7a1a", 9], ["🏷️", "ANCORAGEM", "#2f7df6", 11], ["⭐", "PROVA SOCIAL", "#f2b632", 13], ["💬", "OBJEÇÕES", "#ee4b86", 15]];
  const tabuas = TAB.map(([ic, s, cor, li], i) => { const x = X - .9 + .6 * i; const g = O.livre(q => { M.add(M.caixa(.56, .14, 1.15, .03), cor, 0, 0, 0, q); M.add(M.caixa(.58, .03, 1.17, .01), "#fbf6ea", 0, .075, 0, q); const p = M.placa(.56, .5, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 16); c.fill(); c.lineWidth = 7; c.strokeStyle = cor; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .42}px "Noto Color Emoji"`; c.fillText(ic, w / 2, h * .36); let f = h * .2; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w * .88) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, w / 2, h * .76); }, 380); p.position.set(0, .5, .68); q.add(p); M.add(M.cil(.025, .025, .45, 6), "#2b3040", 0, .2, .66, q); }, x, .34, ZP); const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.brilha(g, L(li + 1) + .05, .75); return g; });
  const perto = (i, li) => { const x = X - .9 + .6 * i; M.camera(L(li), [x - .4, 1.5, ZP + 3.4], [x, .75, ZP], { d: .5 }); };
  const plano = li => M.camera(L(li), [-.6, 2.5, 9.0], [1.75, 1.25, .4], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li); M.selo(L(li) + .2, F(li) + .24, s, 265); M.destaca(li, ...pal); eu.gira(L(li), .3).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta") => eu.gira(L(li), 1.2).faz(L(li), pose, "feliz");
  // 1 bônus
  perto(0, 9); olha(9); M.etiqueta(P(9, "bônus"), L(10) - .04, "BÔNUS QUE FAZEM SENTIDO", "laranja"); M.emote(P(9, "sentido"), L(10), eu, "🎁");
  fecha(10, 0, "BÔNUS", "bônus");
  // 2 ancoragem
  perto(1, 11); olha(11, "pensa"); M.etiqueta(P(11, "quanto"), P(11, "antes") - .04, "QUANTO AQUILO VALERIA", "azul"); M.etiqueta(P(11, "antes"), L(12) - .04, "ANTES DE MOSTRAR O PREÇO", "roxo");
  fecha(12, 1, "ANCORAGEM", "ancoragem");
  // 3 prova social
  perto(2, 13); olha(13); M.etiqueta(P(13, "gente"), P(13, "comprou") - .04, "GENTE DE VERDADE", "amarelo"); M.etiqueta(P(13, "comprou"), L(14) - .04, "QUE JÁ COMPROU E TEVE RESULTADO", "verde"); cli.forEach((f, i) => f.faz(P(13, "resultado") + i * .07, "acena", "rindo"));
  fecha(14, 0, "PROVA SOCIAL", "prova", "social");
  // 4 quebra de objeções
  perto(3, 15); olha(15, "pensa"); M.etiqueta(P(15, "dúvidas"), P(15, "como") - .04, "RESPONDA AS DÚVIDAS", "rosa"); M.etiqueta(P(15, "como"), L(16) - .04, "PRAZO · GARANTIA · ACESSO", "azul"); M.emote(P(15, "dúvidas"), L(16), cli[0], "❓");
  fecha(16, 1, "QUEBRA DE OBJEÇÕES", "objeções");
  // ===== 17: parabéns: os clientes atravessam =====
  cli.forEach((f, i) => { const t0 = tFim + .05 + i * .35; f.gira(t0 - .1, 1.57).vai(t0, X - 1.3, ZP + (i - 1) * .25, .5).vai(t0 + .5, X + 1.25, ZP + (i - 1) * .25, 1.3).faz(t0 + 1.8, "comemora", "rindo"); M.passo(t => { if (t > t0 + .5 && t < t0 + 1.8) f.g.position.y += .34 * Math.sin(Math.PI * seg(t, t0 + .4, t0 + 1.9)); }); });
  for (let i = 0; i < 9; i++) { const m = O.moeda({ r: .13 }), t0 = tFim + 1.2 + i * .15; M.passo(t => { const u = seg(t, t0, t0 + .45); m.visible = u > 0 && u < 1; m.position.set(X + 1.75 + Math.sin(i * 2) * .25, 3.0 - u * 1.8, ZP - .2); m.rotation.y = t * 11; }); M.som(t0 + .4, "moeda", .5); }
  M.camera(tFim, [-.4, 2.8, 10.4], [1.9, 1.35, .2], { d: .5 }); M.estouro(tFim + .05, P(17, "comprar"), "ATRAVESSOU!", 330); M.som(tFim, "vitoria"); M.confete(tFim + .05, X + 1.75, 2.6, ZP, 90); M.confete(tFim + .3, .9, 2.6, 1.6, 70); M.selo(P(17, "comprar") + .1, L(18) - .05, "PONTE ATÉ A VENDA", 265); M.destaca(17, "Parabéns", "lado");
  eu.gira(tFim, .3).faz(tFim, "comemora", "rindo"); f4.faz(tFim, "comemora", "rindo"); tabuas.forEach(o => M.brilha(o, tFim + .1, .5)); M.brilha(caixa, tFim + 1.4, .6); M.brilha(quadro, tFim, .4);
  // ===== 18: manda para o amigo =====
  f4.vai(L(18) - .6, -.4, 2.4, .8).gira(L(18), .9); M.camera(L(18), [-.6, 1.9, 7.2], [.3, 1.4, 1.9], { d: .5 }); eu.gira(L(18), -.9).faz(L(18), "mostra", "rindo"); f4.faz(P(18, "amigo"), "acena", "rindo"); M.fala(P(18, "culpa"), L(19), f4, "Sou eu!", -1); M.etiqueta(P(18, "Manda"), L(19) - .04, "MANDA PARA AQUELE AMIGO", "laranja", 520); M.emote(P(18, "amigo"), L(19), f4, "😅");
  // ===== 19: CTA =====
  f4.vai(L(19), -2.4, 1.6, .8); M.camera(L(19), [.0, 1.9, 6.8], [.9, 1.45, 1.4]); eu.gira(L(19), .2).faz(L(19), "acena", "rindo"); M.etiqueta(P(19, "perfil") - .1, P(19, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(19, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(19, "salva"), M.dur, eu, "🔖"); M.destaca(19, "Segue", "salva"); M.assinatura(P(19, "perder"));
}
