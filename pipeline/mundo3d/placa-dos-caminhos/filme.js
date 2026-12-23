// "Os 4 caminhos do mecanismo" (método Heitor Nogueira: trocar, especificar, adaptar de outro mercado, reposicionar a comunicação;
// nome novo não é mecanismo; case "+200 folhas de exercícios bilaterais para coordenação motora infantil", quase R$ 100 mil)
// estilo Mundo 3D, cenário deserto, metáfora: poste de placas de direção montado seta por seta.
export const cenario = "deserto";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp, io } = U;
  const tFim = L(15);

  // ===== quadro =====
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(5), L(14), tFim].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#5a1022", "#1f0710"], ["#6b7280", "#39415a"], ["#5a1022", "#1f0710"], ["#1b6fe0", "#123c8f"], ["#7a4df0", "#3a1f95"], ["#f6f8fc", "#dde6f4"], ["#e08a00", "#9a4b00"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 5 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { if (k <= 0) return; c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("IGUAL A", w / 2, 95, 80); tx("TODAS", w / 2, 195, 100, "#ffd21f"); for (let i = 0; i < 6; i++) { const k = ent(.05 + i * .08), x = 70 + (i % 3) * 165, y = 280 + Math.floor(i / 3) * 170; cx(x, y, 140, 140, "#6b7280", "#fff", k); emo("📦", x + 70, y + 72, 70, k); } const q = ent(P(0, "clique")); cx(60, 640, w - 120, 150, "#ee3148", "#fff", q); if (q > .4) tx("💸 CLIQUE CARO", w / 2, 718, 72, "#fff"); }
    if (e === 1) { tx("NOME NOVO", w / 2, 150, 100, "#ffd21f"); emo("🏷️", w / 2, 360, 170, ent(P(1, "nome"))); const k = ent(P(1, "nada")); if (k > 0) { c.save(); c.translate(w / 2, 620); c.scale(k, k); tx("NADA MUDA 😐", 0, 0, 80); c.restore(); } }
    if (e === 2) { tx("NOME NOVO", w / 2, 160, 100); tx("≠", w / 2, 340, 180, "#ff9aa8"); const k = ent(P(2, "mecanismo")); if (k > 0) { c.save(); c.translate(w / 2, 540); c.scale(k, k); tx("MECANISMO", 0, 0, 120, "#ffd21f"); c.restore(); } }
    if (e === 3) { tx("MECANISMO", w / 2, 110, 110, "#ffd21f"); tx("=", w / 2, 230, 100); emo("⚙️", w / 2, 390, 150, ent(P(3, "como"))); const k = ent(P(3, "entrega")); cx(50, 520, w - 100, 240, "#fff", null, k); if (k > .4) { tx("COMO ENTREGA", w / 2, 590, 72, "#123c8f"); tx("O RESULTADO", w / 2, 690, 72, "#123c8f"); } }
    if (e === 4) { const a = ent(P(4, "desejo")); cx(50, 90, w - 100, 300, "#ffffff22", "#fff", a); if (a > .4) { tx("DESEJO", w / 2, 170, 80); tx("O MESMO", w / 2, 290, 90, "#c9b8ff"); } const b = ent(P(4, "muda")); cx(50, 450, w - 100, 300, "#ffd21f", null, b); if (b > .4) { tx("CAMINHO", w / 2, 530, 80, "#3a1f95"); tx("DIFERENTE", w / 2, 650, 90, "#3a1f95"); } }
    if (e === 5) { tx("PLACA DOS CAMINHOS", w / 2, 95, 58); [["TROCA", "#ee4b86", 6], ["RECORTE", "#2f7df6", 8], ["ADAPTAÇÃO", "#ff7a1a", 10], ["PALAVRA", "#7a4df0", 12]].forEach(([s, cor, li], i) => { const y = 185 + i * 155, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 125, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(100, y + 63); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-16, 1); c.lineTo(-4, 14); c.lineTo(17, -12); c.stroke(); c.restore(); tx(s, 160, y + 66, 58, "#14213d", w - 230, "left"); } else tx(i + 1 + "", 100, y + 66, 56, "#b9c5d8"); }); }
    if (e === 6) { tx("CASO REAL", w / 2, 90, 70); const k = ent(P(14, "duzentas")); cx(50, 170, w - 100, 330, "#fff", null, k); if (k > .4) { tx("+200 FOLHAS", w / 2, 240, 76, "#9a4b00"); tx("DE EXERCÍCIOS", w / 2, 330, 60, "#14213d"); tx("BILATERAIS", w / 2, 420, 76, "#ee4b86"); } const q = ent(P(14, "cem")); if (q > 0) { c.save(); c.translate(w / 2, 640); c.scale(q, q); tx("QUASE R$ 100 MIL", 0, 0, 90, "#fff"); c.restore(); } }
    if (e === 7) { emo("🧭", w / 2, 300, 290, ent(tFim, .35)); if (!M.modoCapa) { tx("CAMINHO", w / 2, 580, 130); tx("SÓ SEU", w / 2, 700, 110, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: 1.75, z: -2.4, w: 2.1, h: 2.95, base: 1.35, cor: "#ff7a1a", desenha });

  // ===== ofertas iguais =====
  const oferta = (i, cor, s) => O.livre(g => { M.add(M.caixa(.4, .5, .06, .03), "#f6f8fc", 0, .5, 0, g); M.add(M.cil(.02, .02, .3, 6), "#39415a", 0, .15, -.02, g); const p = M.placa(.34, .42, (c, w, h) => { c.fillStyle = cor; M.rr(c, 4, 4, w - 8, h - 8, 12); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .42}px "Noto Color Emoji"`; c.fillText("📦", w / 2, h * .4); c.fillStyle = "#fff"; c.font = `900 ${h * .13}px Montserrat`; c.fillText(s, w / 2, h * .82); }, 320); p.position.set(0, .5, .035); g.add(p); }, -2.7 + (i % 4) * .52, 0, .3 + Math.floor(i / 4) * .6);
  const ofs = []; for (let i = 0; i < 8; i++) { const g = oferta(i, "#6b7280", "OFERTA"); ofs.push(g); M.pop(g, .05 + i * .06, { vol: .35 }); M.some(g, L(2) + i * .02); }
  // a "nossa" com nome novo (troca de placa)
  const nova = oferta(9, "#ffd21f", "NOME NOVO"); nova.position.set(-1.15, 0, 1.25); M.pop(nova, P(1, "nome") - .05, { som: "brilho" }); M.some(nova, L(2) + .2);
  for (let i = 0; i < 7; i++) { const m = O.moeda({}), t0 = P(0, "clique") + i * .12; M.passo(t => { const u = seg(t, t0, t0 + .6); m.visible = u > 0 && u < 1; m.position.set(lerp(-1.2, -3.6, u), 1.4 + Math.sin(u * 3.14) * .9, .8); m.rotation.y = t * 12; }); }
  M.som(P(0, "caro"), "moeda", .5);

  // ===== engrenagem (mecanismo) =====
  const eng = O.livre(g => { M.add(M.cil(.45, .45, .16, 18), "#59616e", 0, 0, 0, g).rotation.x = 1.57; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832, d = M.add(M.caixa(.16, .16, .16, .03), "#59616e", Math.cos(a) * .5, Math.sin(a) * .5, 0, g); d.rotation.z = a; } M.add(M.cil(.15, .15, .2, 12), "#ffd21f", 0, 0, 0, g).rotation.x = 1.57; }, -1.3, 2.0, .7);
  M.pop(eng, P(3, "como") - .1); M.some(eng, L(5)); M.passo(t => { eng.rotation.z = t * 1.6; });

  // ===== o poste de placas =====
  const X = 2.55, Z = .3;
  const poste = O.livre(g => { M.add(M.cil(.09, .11, 2.9, 10), "#8a5a34", 0, 1.45, 0, g); M.add(M.cil(.4, .5, .18, 14), "#a97a4c", 0, .09, 0, g); M.add(M.cone(.14, .2, 8), "#ffd21f", 0, 3.0, 0, g); }, X, 0, Z);
  const SET = [["🔄", "TROCA", "#ee4b86", 6, 1], ["🎯", "RECORTE", "#2f7df6", 8, -1], ["🧩", "ADAPTAÇÃO", "#ff7a1a", 10, 1], ["🗣️", "PALAVRA", "#7a4df0", 12, -1]];
  const setas = SET.map(([em, s, cor, li, lado], i) => { const g = O.livre(g => { const p = M.placa(1.15, .3, (c, w, h) => { c.fillStyle = cor; c.beginPath(); if (lado > 0) { c.moveTo(6, 6); c.lineTo(w - h * .55, 6); c.lineTo(w - 4, h / 2); c.lineTo(w - h * .55, h - 6); c.lineTo(6, h - 6); } else { c.moveTo(w - 6, 6); c.lineTo(h * .55, 6); c.lineTo(4, h / 2); c.lineTo(h * .55, h - 6); c.lineTo(w - 6, h - 6); } c.closePath(); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 8; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; const ox = lado > 0 ? -h * .25 : h * .25; c.font = `${h * .55}px "Noto Color Emoji"`; c.fillText(em, w / 2 + ox - w * .3, h * .55); let f = h * .46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w * .55) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#fff"; c.fillText(s, w / 2 + ox + w * .08, h * .56); }, 520); p.position.z = .07; g.add(p); M.add(M.caixa(1.08, .26, .08, .03), "#5d3b20", -lado * .02, 0, 0, g); }, X + lado * .44, 2.55 - i * .42, Z + .08);
    g.rotation.y = lado * .12; const t = L(li) + .15; M.pop(g, t, { de: "cai" }); M.brilha(g, L(li + 1) + .05, .75); return g; });
  const tB = P(5, "placa"); M.pop(poste, tB - .1, { de: "cai" }); M.poeira(tB + .1, X, .1, Z + .5);
  M.som(L(7) + .45, "tum", .6);
  M.passo(t => setas.forEach((g, i) => { g.rotation.z = Math.sin(t * 2 + i) * .015; }));

  // ===== caso real: pilha de folhas =====
  const folhas = O.livre(g => { for (let i = 0; i < 14; i++) { const f = M.add(M.caixa(.6, .02, .8, .005), i % 2 ? "#ffffff" : "#f2f4f8", (U.rnd(i) - .5) * .05, .02 + i * .025, (U.rnd(i + 3) - .5) * .05, g); f.rotation.y = (U.rnd(i + 7) - .5) * .2; } const p = M.placa(.9, .26, (c, w, h) => { c.fillStyle = "#ee4b86"; M.rr(c, 3, 3, w - 6, h - 6, 14); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .4}px Montserrat`; c.fillText("+200 FOLHAS", w / 2, h * .56); }, 420); p.position.set(0, .78, .1); g.add(p); }, -.95, 0, 1.15);
  M.pop(folhas, P(14, "duzentas") - .1, { de: "cai" }); M.some(folhas, L(16));

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: 0, gira: -.3 });
  const f1 = M.figurante(0, { x: 4.4, z: -.4, gira: -.75 }), f2 = M.figurante(1, { x: 5.1, z: -1.4, gira: -.8 }), f3 = M.figurante(2, { x: -.3, z: -1.7, gira: .45 }), f4 = M.figurante(3, { x: -3.2, z: -1.3, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  // ===== 0: oferta igual, clique caro =====
  M.camera(0, [-1.2, 1.8, 5.4], [-.5, 1.3, .2]); M.camera(P(0, "clique") - .1, [-.4, 2.1, 6.3], [1.35, 2.3, -1.7], { d: .45 });
  M.pop(quadro, .02); M.selo(.03, P(0, "clique") - .05, "OFERTA IGUAL", 452); eu.faz(0, "apontaE", "neutro").faz(P(0, "clique"), "susto", "susto");
  M.etiqueta(.05, P(0, "clique") - .05, "IGUAL À BIBLIOTECA DE ANÚNCIOS", "cinza", 330); M.etiqueta(P(0, "clique"), L(1) - .05, "CLIQUE CARO", "vermelho"); M.emote(P(0, "clique"), L(1), eu, "💸");
  // ===== 1: troca o nome =====
  M.camera(L(1), [-1.4, 1.75, 5.2], [-1.0, 1.1, .8], { d: .45 }); eu.gira(L(1), -.6).faz(L(1), "mostra", "rindo").faz(P(1, "nada"), "ombros", "neutro"); M.etiqueta(P(1, "troca") - .1, P(1, "nada") - .05, "TROCOU O NOME", "amarelo"); M.etiqueta(P(1, "nada"), L(2) - .05, "NADA MUDOU", "cinza"); M.emote(P(1, "nada"), L(2), eu, "😐");
  // ===== 2: nome não é mecanismo =====
  M.camera(L(2), [-.3, 2.1, 6.3], [1.35, 2.35, -1.7], { d: .5 }); eu.gira(L(2), .7).faz(L(2), "cruza", "bravo"); M.estouro(P(2, "mecanismo"), L(3) - .05, "NÃO É MECANISMO!", 640); M.som(P(2, "nome"), "erro", .6);
  // ===== 3: mecanismo = como =====
  M.camera(L(3), [-1.6, 2.2, 5.8], [-1.0, 1.8, .5], { d: .45 }); eu.gira(L(3), -.5).faz(L(3), "aponta", "feliz"); M.selo(P(3, "como"), L(4) - .05, "MECANISMO", 452); M.etiqueta(P(3, "como"), L(4) - .05, "COMO ENTREGA O RESULTADO", "azul"); M.destaca(3, "como");
  // ===== 4: desejo igual, caminho diferente =====
  M.camera(L(4), [.3, 2.3, 5.6], [1.6, 2.4, -2.1], { d: .4 }); eu.gira(L(4), .7).faz(L(4), "pensa", "neutro").faz(P(4, "muda"), "comemora", "rindo"); M.etiqueta(P(4, "desejo") - .1, P(4, "muda") - .05, "O DESEJO É O MESMO", "roxo", 1150); M.etiqueta(P(4, "muda"), L(5) - .05, "O CAMINHO MUDA", "amarelo", 1150); M.emote(P(4, "caminho"), L(5), eu, "💡"); M.destaca(4, "caminho");
  // ===== 5: vamos montar a placa =====
  eu.vai(L(5), 1.0, 1.05, .8).gira(L(5), 1.2).gira(L(5) + .8, .55).faz(L(5) + .75, "aponta", "rindo");
  const plano = t => M.camera(t, [2.2, 2.1, 8.6], [2.4, 1.75, .2], { d: .5 });
  plano(L(5)); M.etiqueta(P(5, "placa") - .1, P(5, "quatro") - .05, "PLACA DOS CAMINHOS", "laranja"); M.etiqueta(P(5, "quatro"), L(6) - .05, "4 CAMINHOS", "amarelo"); M.emote(P(5, "quatro") + .2, L(6), eu, "🪧");
  const perto = (i, t) => M.camera(t, [X, 2.55 - i * .42 + .3, Z + 6.3], [X, 2.35 - i * .42, Z], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 troca
  perto(0, L(6)); eu.faz(L(6), "aponta", "neutro"); M.etiqueta(P(6, "troque") - .1, P(6, "Outro") - .05, "TROQUE A TÉCNICA", "rosa"); M.etiqueta(P(6, "Outro"), L(7) - .05, "MESMO RESULTADO", "verde"); M.emote(P(6, "Outro"), L(7), eu, "🔄");
  fecha(7, 0, "CAMINHO DA TROCA", "troca");
  // 2 recorte
  perto(1, L(8)); eu.faz(L(8), "pensa", "neutro"); M.etiqueta(P(8, "especifique") - .1, P(8, "coordenação", 1) - .05, "AMPLO: COORDENAÇÃO MOTORA", "cinza"); M.etiqueta(P(8, "coordenação", 1), L(9) - .05, "RECORTE: COORDENAÇÃO BILATERAL", "azul"); M.emote(P(8, "bilateral"), L(9), eu, "🎯");
  fecha(9, 1, "CAMINHO DO RECORTE", "recorte");
  // 3 adaptação
  perto(2, L(10)); eu.faz(L(10), "mostra", "neutro"); M.etiqueta(P(10, "traga") - .1, P(10, "fichas") - .05, "TRAGA DE OUTRO MERCADO", "laranja"); M.etiqueta(P(10, "fichas"), L(11) - .05, "REABILITAÇÃO → CRIANÇAS", "verde"); M.emote(P(10, "crianças"), L(11), eu, "🧩");
  fecha(11, 2, "CAMINHO DA ADAPTAÇÃO", "adaptação");
  // 4 palavra
  perto(3, L(12)); eu.faz(L(12), "aponta", "neutro"); M.etiqueta(P(12, "palavra") - .1, P(12, "atividades") - .05, "PALAVRA MAIS CONCRETA", "roxo"); M.etiqueta(P(12, "atividades"), P(12, "só") - .05, "ATIVIDADES → FOLHAS DE EXERCÍCIO", "azul"); M.etiqueta(P(12, "só"), L(13) - .05, "SÓ VALE SE A ENTREGA MUDAR", "vermelho"); M.camera(P(12, "só"), [X - .6, 2.0, 5.4], [X - 1.2, 1.5, Z + .4], { d: .45 }); eu.faz(P(12, "só"), "cruza", "neutro"); M.emote(P(12, "diferente"), L(13), eu, "⚠️");
  fecha(13, 3, "CAMINHO DA PALAVRA", "palavra");
  // ===== 14: caso real =====
  M.camera(L(14), [-.3, 2.1, 6.3], [1.35, 2.35, -1.7], { d: .5 }); eu.vai(L(14), .1, .3, .7).gira(L(14) + .1, .7).faz(L(14) + .7, "aponta", "feliz"); M.etiqueta(P(14, "caso") - .1, P(14, "duzentas") - .05, "CASO REAL", "laranja", 1150);
  M.camera(P(14, "duzentas"), [-.8, 1.5, 4.3], [-.95, .8, 1.1], { d: .45 }); eu.gira(P(14, "duzentas"), -.5).faz(P(14, "duzentas"), "mostra", "rindo"); M.etiqueta(P(14, "duzentas"), P(14, "cem") - .05, "+200 FOLHAS BILATERAIS", "rosa");
  M.camera(P(14, "cem"), [.3, 2.3, 5.6], [1.6, 2.4, -2.1], { d: .4, tremor: .05 }); eu.gira(P(14, "cem"), .7).faz(P(14, "cem"), "comemora", "rindo"); M.estouro(P(14, "cem") + .1, tFim - .05, "QUASE R$ 100 MIL!", 1060); M.som(P(14, "vendas"), "moeda");
  for (let i = 0; i < 14; i++) { const m = O.moeda({ r: .14 }), t0 = P(14, "cem") + i * .1; M.passo(t => { const u = seg(t, t0, t0 + .7); m.visible = u > 0 && u < 1; m.position.set(-.6 + (i % 7) * .32, 4.2 - u * u * 3.6, .6 + (i % 2) * .3); m.rotation.y = t * 11; }); }
  // ===== 15: parabéns =====
  M.camera(L(15), [2.1, 2.3, 10.0], [2.3, 1.9, -.4], { d: .5 }); M.estouro(L(15) + .05, P(15, "caminho") + .1, "SÓ SEU!", 330); M.som(L(15), "vitoria"); M.confete(L(15) + .05, X + .9, 2.6, .6, 90); M.confete(L(15) + .3, .6, 2.6, .6, 70); M.selo(P(15, "caminho") + .12, L(16) - .05, "PLACA COMPLETA", 452); M.destaca(15, "Parabéns");
  eu.gira(L(15), .2).faz(L(15), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(15) + i * .07, "comemora", "rindo")); M.brilha(quadro, L(15), .4); setas.forEach((g, i) => M.brilha(g, L(15) + .2 + i * .1, .5));
  // ===== 16: amigo =====
  M.camera(L(16), [.1, 1.75, 5.4], [1.0, 1.5, .4], { d: .45 }); f2.vai(L(16), 2.0, 1.5, .9).gira(L(16) + .9, -1.4).faz(L(16) + .9, "acena", "feliz"); eu.vai(L(16) - .3, .35, 1.1, .5).gira(L(16), .9).faz(L(16) + .1, "aponta", "rindo"); M.etiqueta(P(16, "amigo") - .1, L(17) - .05, "MANDA PARA QUEM VENDE ONLINE", "verde"); M.emote(P(16, "bonito"), L(17), f2, "😅"); M.destaca(16, "amigo");
  // ===== 17: CTA =====
  M.camera(L(17), [.9, 1.85, 7.0], [1.4, 1.7, .3]); eu.gira(L(17), .1).faz(L(17), "acena", "rindo"); M.etiqueta(P(17, "perfil") - .1, P(17, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(17, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(17, "salva"), M.dur, eu, "🔖"); M.destaca(17, "Segue", "salva"); M.assinatura(P(17, "perder"));
}
