// "Barco do teste" — estratégia da Seleta (estruturas de teste): orçamento na campanha (CBO), 1 conjunto aberto, criativos todos
// diferentes (narrativas); 1-1-3 ×3 (9 criativos, favorita); 1-1-10 ×3 (30 criativos, mais barata por criativo, verba pulverizada
// é normal); 1-1-1 ×10 (mais rápida e cara; com verba ou variações de criativos validados); R$ 35–45 por campanha para produto de
// R$ 19–97; início à meia-noite. Nunca testar oferta com uma campanha só nem com só 3 criativos.
// Estilo Mundo 3D, cenário deserto (oásis), metáfora: barco montado peça por peça (casco, vela azul, vela verde, bandeira).
export const cenario = "deserto";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back } = U;

  // ===== quadro =====
  const PEC = [["⛵", "CBO + 1 CONJUNTO ABERTO", "#ff7a1a", 5], ["🔵", "1-1-3 × 3 = 9 CRIATIVOS", "#2f7df6", 7], ["🟢", "1-1-10 × 3 = 30 CRIATIVOS", "#22b35e", 9], ["🚩", "1-1-1 × 10 = RÁPIDA", "#ee3148", 11]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#2f7df6", "#173f8a"], ["#5a1022", "#1f0710"], ["#5b6476", "#2b3040"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 4 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("1 CAMPANHA", w / 2, 100, 100); const k = ent(P(0, "criativos") - .1); if (k > 0) { c.save(); c.translate(w / 2, 220); c.scale(k, k); tx("3 CRIATIVOS?", 0, 0, 100, "#ffd21f"); c.restore(); } emo("⚠️", w / 2, 520, 190, ent(.2)); }
    if (e === 1) { tx("OFERTA", w / 2, 110, 110, "#ff9aa8"); tx("NO LIXO", w / 2, 230, 110, "#ff9aa8"); emo("🗑️", w / 2, 500, 210, ent(L(1) + .1)); }
    if (e === 2) { tx("TESTE", w / 2, 110, 110); tx("PEQUENO", w / 2, 230, 110, "#ffd21f"); emo("🔍", w / 2, 500, 210, ent(L(2) + .1)); }
    if (e === 3) { tx("PULANDO DE", w / 2, 110, 96, "#ff9aa8"); tx("OFERTA", w / 2, 230, 110, "#ff9aa8"); emo("📉", w / 2, 500, 210, ent(L(3) + .1)); }
    if (e === 4) { tx("BARCO DO TESTE", w / 2, 80, 60); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 5) { if (!M.modoCapa) { tx("⛵ TESTE DE", w / 2, 110, 90); tx("VERDADE", w / 2, 225, 110, "#ffd21f"); } else emo("⛵", w / 2, 190, 170, 1); }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#ff7a1a", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(2, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(0, { x: 6.2, z: -1.6, gira: -.8 }), f3 = M.figurante(4, { x: 5.8, z: -.2, gira: -.7 }), f4 = M.figurante(1, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = .9, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);

  // ===== 0–3: o erro =====
  const c1 = cartao("#2f7df6", "1️⃣", "1 CAMPANHA", XA - .3, 1.0), c3 = cartao("#ff7a1a", "3️⃣", "3 CRIATIVOS", XA + .3, 1.0);
  M.pop(c1, P(0, "campanha") - .1); M.pop(c3, P(0, "criativos") - .1); [c1, c3].forEach(g => M.some(g, L(1) + .05));
  const sv = cartao("#ee3148", "🚫", "NÃO VENDEU", XA - .3, 1.0), lx = cartao("#5b6476", "🗑️", "OFERTA FORA", XA + .3, 1.0);
  M.pop(sv, P(1, "vende") - .1); M.pop(lx, P(1, "fora") - .1); [sv, lx].forEach(g => M.some(g, L(2) + .05)); M.som(P(1, "fora"), "erro", .6);
  const pq = cartao("#7a4df0", "🔍", "TESTE PEQUENO", XA, 1.0); M.pop(pq, P(2, "pequeno") - .1); M.some(pq, L(3) + .05);
  const nuv = O.nuvem({ x: -.6, y: 2.45, z: .5, e: .7 }); M.pop(nuv, L(3), { som: "trovao" }); M.some(nuv, L(4) + .2, { som: "pop" });

  M.camera(0, [-1.0, 2.4, 9.2], [-.9, 2.05, .2]); M.selo(.03, P(0, "nunca") - .05, "OFERTA RUIM?", 215);
  eu.faz(0, "apontaE", "neutro").faz(P(0, "nunca"), "ombros", "neutro"); M.etiqueta(P(0, "campanha") - .05, P(0, "nunca") - .05, "1 CAMPANHA E 3 CRIATIVOS", "vermelho"); M.etiqueta(P(0, "nunca"), L(1) - .05, "VOCÊ NUNCA VAI SABER", "vermelho"); M.emote(P(0, "nunca"), L(1), eu, "🤔"); M.destaca(0, "nunca");
  M.camera(L(1), [-1.3, 2.0, 6.6], [-1.2, 1.4, ZA - .4], { d: .45 }); eu.faz(L(1), "pensa", "neutro").faz(P(1, "fora") - .1, "apontaE", "bravo");
  M.etiqueta(L(1) + .05, L(2) - .05, "NÃO VENDEU: JOGOU FORA", "vermelho"); M.emote(P(1, "fora"), L(2), eu, "😤");
  M.camera(L(2), [-.6, 2.3, 6.6], [-.6, 2.1, 0], { d: .45 }); eu.faz(L(2), "susto", "susto").faz(P(2, "pequeno"), "mostra", "neutro");
  M.etiqueta(L(2) + .05, L(3) - .05, "O TESTE ERA PEQUENO DEMAIS", "laranja"); M.destaca(2, "pequeno", "demais");
  M.camera(L(3), [-.4, 1.8, 5.4], [-.5, 1.7, .2], { d: .4, tremor: .04 }); eu.faz(L(3), "triste", "triste"); M.som(L(3), "tristeza", .6); M.etiqueta(P(3, "pulando") - .1, L(4) - .05, "DE OFERTA EM OFERTA NO PREJUÍZO", "vermelho"); M.destaca(3, "prejuízo");

  // ===== o barco (no oásis) =====
  const X = 2.7, Z = .4;
  const lago = O.livre(g => { const a = M.add(M.cil(2.0, 2.0, .04, 28), M.mat("#3aa0e8", { liso: true }), 0, .02, 0, g); a.castShadow = false; const b = M.add(M.cil(2.15, 2.15, .03, 28), "#e2c98f", 0, .01, 0, g); b.castShadow = false; }, X, 0, Z); M.pop(lago, P(4, "barco") - .1);
  const nave = M.grupo(X, 0, Z); M.passo(t => { nave.rotation.z = Math.sin(t * 1.6) * .025; nave.position.y = Math.sin(t * 1.3) * .03; });
  const peca = (f, x = 0, y = 0) => { const g = M.grupo(x, y, 0, nave); f(g); return g; };
  // 1 casco
  const casco = peca(g => { M.add(M.caixa(2.2, .55, 1.0, .12), "#a8693a", 0, .3, 0, g); M.add(M.caixa(2.3, .1, 1.08, .04), "#ff7a1a", 0, .6, 0, g); const p = M.add(M.cone(.5, .7, 4), "#a8693a", 1.38, .32, 0, g); p.rotation.z = -1.57; p.rotation.x = .785; p.scale.set(1, 1, .72);
    const q = M.placa(1.6, .26, plaq("⛵ CBO + 1 CONJUNTO ABERTO", "#ff7a1a"), 520); q.position.set(0, .3, .52); g.add(q); });
  const vela = (cor, l1, l2, alt, largura) => (c, w, h) => { c.fillStyle = cor; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.stroke(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; let f = w * .2; c.font = `900 ${f}px Montserrat`; while (c.measureText(l1).width > w * .6) c.font = `900 ${--f}px Montserrat`; c.fillText(l1, w * .32, h * .72); f = w * .11; c.font = `900 ${f}px Montserrat`; while (c.measureText(l2).width > w * .62) c.font = `900 ${--f}px Montserrat`; c.fillText(l2, w * .32, h * .88); };
  // 2 vela azul (mastro grande)
  const velaA = peca(g => { M.add(M.cil(.05, .05, 2.6, 8), "#5b3a22", 0, 1.3, 0, g); const p = M.placa(1.3, 2.0, vela("#2f7df6", "1-1-3", "× 3 = 9"), 300); p.position.set(.68, 1.45, .06); g.add(p); }, -.55, .6);
  // 3 vela verde (mastro menor)
  const velaV = peca(g => { M.add(M.cil(.045, .045, 2.0, 8), "#5b3a22", 0, 1.0, 0, g); const p = M.placa(1.0, 1.5, vela("#22b35e", "1-1-10", "× 3 = 30"), 300); p.position.set(.52, 1.1, .06); g.add(p); }, .55, .6);
  // 4 bandeira (topo do mastro grande)
  const band = peca(g => { M.add(M.cil(.02, .02, .5, 6), "#2b3040", 0, .25, 0, g); const p = M.placa(.9, .5, (c, w, h) => { c.fillStyle = "#ee3148"; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, h * .5); c.lineTo(0, h); c.closePath(); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .3; c.font = `900 ${f}px Montserrat`; c.fillText("1-1-1", w * .34, h * .38); c.font = `900 ${h * .2}px Montserrat`; c.fillText("× 10", w * .34, h * .66); }, 300); p.position.set(.45, .3, 0); g.add(p); }, -.55, 3.2);
  M.pop(casco, L(5) + .12, { de: "cai" }); M.poeira(L(5) + .32, X, .2, Z + .7, "#ffffff", 14); M.brilha(casco, L(6) + .05, .75);
  M.pop(velaA, L(7) + .12, { de: "cai" }); M.brilha(velaA, L(8) + .05, .75);
  M.pop(velaV, L(9) + .12, { de: "cai" }); M.brilha(velaV, L(10) + .05, .75);
  M.pop(band, L(11) + .12, { de: "cai" }); M.brilha(band, L(12) + .05, .75);
  M.som(L(12) + .1, "tcharam", .5);
  const PECAS = [casco, velaA, velaV, band];

  // ===== apoio =====
  const cbo = cartao("#ff7a1a", "💰", "VERBA NA CAMPANHA", XA - .3, 1.0), ab = cartao("#2f7df6", "🌍", "PÚBLICO ABERTO", XA + .3, 1.0);
  M.pop(cbo, P(5, "orçamento") - .1); M.pop(ab, P(5, "aberto") - .1); [cbo, ab].forEach(g => M.some(g, P(5, "diferentes") - .2));
  const nar = cartao("#ee4b86", "🎭", "1 NARRATIVA CADA", XA, 1.0); M.pop(nar, P(5, "diferentes") - .1); M.some(nar, L(7));
  const nove = cartao("#2f7df6", "9️⃣", "9 CRIATIVOS", XA, 1.0); M.pop(nove, P(7, "nove") - .1); M.some(nove, L(9));
  const trinta = cartao("#22b35e", "🧮", "30 CRIATIVOS", XA - .3, 1.0), esp = cartao("#e0a800", "🌬️", "VERBA ESPALHADA", XA + .3, 1.0);
  M.pop(trinta, P(9, "trinta") - .1); M.pop(esp, P(9, "espalhada") - .1); [trinta, esp].forEach(g => M.some(g, L(11)));
  const rap = cartao("#ee3148", "⚡", "MAIS RÁPIDA", XA - .3, 1.0), car = cartao("#7a4df0", "💸", "MAIS CARA", XA + .3, 1.0);
  M.pop(rap, P(11, "rápida") - .1); M.pop(car, P(11, "cara") - .1); [rap, car].forEach(g => M.some(g, L(13)));
  const verba = O.livre(g => { const p = M.placa(1.6, .26, plaq("💰 R$ 35 A 45 POR CAMPANHA", "#22b35e"), 520); g.add(p); }, X, 1.9, Z + 1.3);
  const meia = O.livre(g => { const p = M.placa(1.3, .24, plaq("🕛 COMEÇA À MEIA-NOITE", "#2f7df6"), 520); g.add(p); }, X, 1.55, Z + 1.3);
  M.pop(verba, P(13, "trinta") - .1); M.pop(meia, P(13, "meia-noite") - .1); [verba, meia].forEach(g => M.some(g, L(14)));

  // ===== 4: vamos montar =====
  M.camera(L(4), [1.6, 2.6, 9.8], [2.3, 2.1, -.2], { d: .5 }); eu.vai(L(4), .55, 1.9, .9).gira(L(4), 1.2).gira(L(4) + .9, .55).faz(L(4) + .85, "aponta", "rindo");
  M.etiqueta(P(4, "barco") - .1, P(4, "quatro") - .05, "O BARCO DO TESTE", "azul"); M.etiqueta(P(4, "quatro"), L(5) - .05, "4 PEÇAS", "amarelo"); M.emote(P(4, "barco"), L(5), eu, "⛵");
  const plano = t => M.camera(t, [2.3, 2.9, 10.4], [2.5, 2.3, .3], { d: .5 });
  const apoio = (t, y = 1.0, dz = 4.8) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { corta: true });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 casco
  M.camera(L(5), [X + .6, 2.1, Z + 6.0], [X, .7, Z], { d: .45 }); eu.faz(L(5), "aponta", "neutro"); apoio(P(5, "orçamento") - .2); M.camera(P(5, "diferentes") - .3, [XA + .2, 1.6, ZA + 4.6], [XA, 1.0, ZA], { d: .4 });
  M.etiqueta(P(5, "casco") - .1, P(5, "orçamento") - .1, "O CASCO", "laranja"); M.etiqueta(P(5, "orçamento") - .1, P(5, "diferentes") - .1, "CBO + 1 CONJUNTO ABERTO", "laranja"); M.etiqueta(P(5, "diferentes") - .1, L(6) - .05, "CRIATIVOS TODOS DIFERENTES", "rosa"); M.emote(P(5, "narrativa") - .3, L(6), eu, "🎭");
  fecha(6, 0, "A BASE", "base");
  // 2 vela azul
  M.camera(L(7), [X - .9, 2.4, Z + 6.6], [X - .1, 2.1, Z], { d: .45 }); eu.faz(L(7), "mostra", "neutro"); apoio(P(7, "nove") - .2);
  M.etiqueta(P(7, "vela") - .1, P(7, "nove") - .1, "3 CAMPANHAS 1-1-3", "azul"); M.etiqueta(P(7, "nove") - .1, P(7, "favorita") - .1, "9 CRIATIVOS NO TESTE", "azul"); M.etiqueta(P(7, "favorita") - .1, L(8) - .05, "A FAVORITA PARA TESTAR OFERTA", "amarelo"); M.emote(P(7, "favorita"), L(8), eu, "⭐"); M.destaca(7, "favorita");
  fecha(8, 1, "A FAVORITA", "favorita");
  // 3 vela verde
  M.camera(L(9), [X + .9, 2.0, Z + 6.0], [X + .4, 1.8, Z], { d: .45 }); eu.faz(L(9), "pensa", "neutro"); apoio(P(9, "trinta") - .2);
  M.etiqueta(P(9, "verde") - .1, P(9, "trinta") - .1, "3 CAMPANHAS 1-1-10", "verde"); M.etiqueta(P(9, "trinta") - .1, P(9, "verba") - .1, "30 CRIATIVOS, MAIS BARATA", "verde"); M.etiqueta(P(9, "verba") - .1, L(10) - .05, "VERBA ESPALHADA É NORMAL", "amarelo"); M.emote(P(9, "normal") - .2, L(10), eu, "👌");
  fecha(10, 0, "A ECONÔMICA", "econômica");
  // 4 bandeira
  M.camera(L(11), [X - .8, 4.4, Z + 6.0], [X - .3, 3.4, Z], { d: .45 }); eu.faz(L(11), "aponta", "neutro"); apoio(P(11, "rápida") - .2);
  M.etiqueta(P(11, "bandeira") - .1, P(11, "rápida") - .1, "10 CAMPANHAS 1-1-1", "vermelho"); M.etiqueta(P(11, "rápida") - .1, P(11, "ideal") - .1, "MAIS RÁPIDA E MAIS CARA", "vermelho"); M.etiqueta(P(11, "ideal") - .1, L(12) - .05, "COM VERBA OU CRIATIVO VALIDADO", "roxo"); M.emote(P(11, "rápida"), L(12), eu, "⚡");
  fecha(12, 1, "A RÁPIDA", "rápida");
  // 13: verba e meia-noite
  M.camera(L(13), [X + .2, 2.2, Z + 7.6], [X, 1.6, Z + 1.3], { d: .45 }); eu.faz(L(13), "mostra", "feliz"); M.etiqueta(P(13, "trinta") - .1, P(13, "dezenove") - .1, "R$ 35 A 45 POR CAMPANHA", "verde"); M.etiqueta(P(13, "dezenove") - .1, L(14) - .05, "PRODUTO DE R$ 19 A 97", "azul"); M.emote(P(13, "meia-noite"), L(14), eu, "🕛"); M.destaca(13, "meia-noite");
  // ===== 14: parabéns =====
  M.camera(L(14), [2.0, 3.0, 11.4], [2.3, 2.3, -.2], { d: .5 }); M.estouro(L(14) + .05, P(14, "barco") + .1, "ZARPOU!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 4.2, .6, 90); M.confete(L(14) + .3, .3, 2.6, .8, 70);
  M.selo(P(14, "oferta") - .3, L(15) - .05, "BARCO MONTADO", 452); M.destaca(14, "Parabéns", "verdade");
  f3.vai(L(14) - .3, 5.0, 1.6, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); PECAS.forEach((g, i) => M.brilha(g, L(14) + .2 + i * .08, .5));
  // ===== 15: amigo =====
  M.camera(L(15), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(15) - .4, -.5, 1.4, .6).gira(L(15), .1).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(15, "primeiro"), L(16), eu, "😅"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva"); M.assinatura(P(16, "perder"));
}
