// "CPM subiu 36% e a venda ficou mais barata" (notícia: dados da Meta da Cyber 5 2026, 26–30/11 × 1–28/10)
// estilo Mundo 3D, cenário noite, metáfora: árvore de fim de ano montada andar por andar, um enfeite por conferência.
export const cenario = "noite";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp, io } = U;
  const tFim = L(17);

  // ===== quadro =====
  const est = t => { let e = 0; [L(1), L(2), L(5), L(6), L(7), tFim].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#5a1022", "#1f0710"], ["#1b6fe0", "#123c8f"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = [2, 5].includes(e) ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { if (k <= 0) return; c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("CPM", w / 2, 120, 120); const k = ent(P(0, "subiu")); if (k > 0) { c.save(); c.translate(w / 2, 320); c.scale(k, k); tx("+36%", 0, 0, 190, "#ff9aa8"); c.restore(); } emo("📈", w / 2, 520, 150, ent(P(0, "seis"))); const q = ent(P(0, "cortou")); cx(60, 640, w - 120, 150, "#ee3148", "#fff", q); if (q > .4) { emo("✂️", 140, 717, 80); tx("VERBA", w / 2 + 40, 720, 80, "#fff"); } }
    if (e === 1) { tx("DADOS DA META", w / 2, 100, 60); tx("CYBER 5", w / 2, 260, 150, "#ffd21f"); emo("🛒", w / 2, 470, 170, ent(P(1, "Cyber"))); const k = ent(P(1, "vinte")); cx(70, 620, w - 140, 150, "#fff", null, k); if (k > .4) tx("26 A 30/11", w / 2, 698, 84, "#123c8f"); }
    if (e === 2) { tx("CONTRA OUTUBRO", w / 2, 90, 64); [["CPM", "+36%", "#ee3148", P(2, "subiu")], ["CONVERSÃO", "+49%", "#22b35e", P(3, "subiu")], ["CUSTO/COMPRA", "−13%", "#22b35e", P(4, "treze")]].forEach(([s, v, cor, t1], i) => { const y = 180 + i * 200, k = ent(t1); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 165, 18); c.fill(); c.stroke(); if (k > 0) { tx(s, 70, y + 55, 50, "#14213d", w - 140, "left"); c.save(); c.translate(w / 2, y + 120); c.scale(k, k); tx(v, 0, 0, 74, cor); c.restore(); } else tx(i + 1 + "", w / 2, y + 85, 70, "#b9c5d8"); }); }
    if (e === 3) { tx("ANÚNCIO", w / 2, 100, 80); tx("MAIS CARO", w / 2, 200, 80, "#ffb3bd"); emo("📈", w / 2, 340, 110, ent(L(5))); const k = ent(P(5, "venda")); if (k > 0) { cx(50, 450, w - 100, 330, "#fff", null, k); if (k > .4) { tx("VENDA", w / 2, 530, 86, "#14213d"); tx("MAIS BARATA", w / 2, 630, 70, "#0f9a5e"); emo("🎉", w / 2, 725, 70); } } }
    if (e === 4) { tx("CORTOU", w / 2, 170, 130, "#ff9aa8"); tx("NA HORA", w / 2, 330, 100); tx("ERRADA", w / 2, 450, 100); emo("✂️😱", w / 2, 660, 150, ent(P(6, "cortou"))); }
    if (e === 5) { tx("ÁRVORE DO FIM DE ANO", w / 2, 95, 56); [["LEITURA COMPLETA", "#2f7df6", 8], ["O CAMPEÃO", "#e0a800", 10], ["TESTE PEQUENO", "#ee4b86", 12], ["META + DATA", "#7a4df0", 14]].forEach(([s, cor, li], i) => { const y = 185 + i * 155, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 125, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(100, y + 63); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-16, 1); c.lineTo(-4, 14); c.lineTo(17, -12); c.stroke(); c.restore(); tx(s, 160, y + 66, 54, "#14213d", w - 230, "left"); } else tx(i + 1 + "", 100, y + 66, 56, "#b9c5d8"); }); }
    if (e === 6) { emo("🎄", w / 2, 300, 290, ent(tFim, .35)); if (!M.modoCapa) { tx("VENDA", w / 2, 580, 130); tx("NO FIM DO ANO", w / 2, 690, 76); } }
  };
  const quadro = O.quadro({ x: 1.75, z: -2.4, w: 2.1, h: 2.95, base: 1.35, cor: "#ee3148", desenha });

  // ===== máquina da verba (o corte) =====
  const maq = O.cofreMaquina({ x: -1.55, z: .4, cor: "#1fa35a", rotulo: "VERBA" }); maq.rotation.y = .35; M.pop(maq, P(0, "muita") - .1, { de: "cai" }); M.poeira(P(0, "muita") + .1, -1.55, .1, .8);
  const tes = O.livre(g => { [-1, 1].forEach(s => { const b = M.add(M.caixa(.08, .7, .03, .02), "#c9d1de", 0, .35, 0, g); b.rotation.z = s * .35; b.position.x = s * .1; const a = M.add(M.cil(.12, .12, .05, 14), "#ee3148", s * .22, -.05, 0, g); a.rotation.x = 1.57; }); }, -1.55, 1.9, .9);
  M.pop(tes, P(0, "cortou") - .1); M.some(tes, L(1) + .1);
  M.passo(t => { const k = Math.abs(Math.sin((t - P(0, "cortou")) * 14)) * (t > P(0, "cortou") && t < L(1) ? 1 : 0); tes.children.forEach((m, i) => { if (i % 2 === 0) m.rotation.z = (i ? 1 : -1) * (.1 + .3 * k); }); const enc = 1 - .35 * eo(seg(t, P(0, "verba"), P(0, "verba") + .4)) + .35 * eo(seg(t, L(5), L(5) + .4)); maq.scale.set(1, Math.max(.5, enc), 1); });
  M.som(P(0, "cortou") + .1, "erro", .6); M.some(maq, L(7) - .1);

  // ===== carrinho + etiquetas de preço (Cyber 5) =====
  const carrinho = O.livre(g => { M.add(M.caixa(.9, .5, .55, .05), "#2f7df6", 0, .55, 0, g); M.add(M.caixa(.06, .6, .06, .02), "#39415a", -.5, .85, 0, g).rotation.z = .3; [-.3, .3].forEach(x => [-.22, .22].forEach(z => { const r = M.add(M.cil(.09, .09, .05, 12), "#14213d", x, .12, z, g); r.rotation.x = 1.57; })); M.add(M.caixa(.86, .06, .5, .02), "#1b55b8", 0, .3, 0, g); }, -1.6, 0, 1.3);
  M.pop(carrinho, P(1, "Cyber") - .1, { de: "cai" }); M.some(carrinho, L(2) + .2);
  const presentes = [0, 1, 2].map(i => { const p = O.livre(g => { M.add(M.caixa(.26, .22, .26, .03), ["#ee3148", "#22b35e", "#ffd21f"][i], 0, .11, 0, g); M.add(M.caixa(.27, .05, .05, .01), "#fff", 0, .23, 0, g); M.add(M.caixa(.05, .05, .27, .01), "#fff", 0, .23, 0, g); }, -1.85 + i * .27, .82, 1.3); M.pop(p, P(1, "vinte") + i * .12, { de: "cai" }); M.some(p, L(2) + .2); return p; });

  // ===== a árvore =====
  const X = 2.55, Z = .3;
  const tronco = O.livre(g => { M.add(M.cil(.16, .2, .5, 10), "#7a4526", 0, .25, 0, g); M.add(M.cil(.5, .55, .2, 16), "#b5506c", 0, .1, 0, g); }, X, 0, Z);
  const AND = [[1.0, .9, .9], [.82, .8, 1.5], [.64, .72, 2.05], [.46, .62, 2.55]];
  const ENF = [["🔍", "LEITURA COMPLETA", "#2f7df6", 8], ["🏆", "O CAMPEÃO", "#e0a800", 10], ["🧪", "TESTE PEQUENO", "#ee4b86", 12], ["📏", "META + DATA", "#7a4df0", 14]];
  const andares = AND.map(([r, h, y], i) => O.livre(g => { M.add(M.cone(r, h, 10), i % 2 ? "#2f9a63" : "#278a57", 0, 0, 0, g); [0, 1, 2, 3, 4].forEach(k => { const a = k * 1.25 + i; M.add(M.bola(.045, 1), ["#ffd21f", "#ee3148", "#fff", "#3aa0ff"][(k + i) % 4], Math.sin(a) * r * .8, -h * .38, Math.cos(a) * r * .8, g); }); }, X, y, Z));
  const enfeite = ([em, s, cor], i) => O.livre(g => { const y = AND[i][2] - AND[i][1] * .15, b = M.add(M.bola(.15, 2), cor, 0, 0, 0, g); M.add(M.cil(.04, .04, .06, 8), "#ffd21f", 0, .16, 0, g); const p = M.placa(1.0, .24, (c, a, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, a - 6, h - 6, 16); c.fill(); c.strokeStyle = cor; c.lineWidth = 8; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .6}px "Noto Color Emoji"`; c.fillText(em, h * .55, h * .55); let f = h * .46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > a - h * 1.2) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, a / 2 + h * .3, h * .56); }, 520); const gz = Z + AND[i][0] * .62 + .05; p.position.set(0, -.25, Z + 1.12 - gz); g.add(p); g.position.set(X + .05, y, gz); });
  const enfeites = ENF.map((e, i) => { const g = enfeite(e, i); const t = L(e[3]) + .15; M.pop(andares[i], t - .1, { de: "cai" }); M.pop(g, t + .25); M.brilha(g, L(e[3] + 1) + .05, .75); return g; });
  const estrela2 = O.livre(g => { const pts = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? .12 : .28, a = i / 10 * 6.2832 + 1.57; pts.push(new M.THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r)); } const m = M.add(new M.THREE.ExtrudeGeometry(new M.THREE.Shape(pts), { depth: .08, bevelSize: .02, bevelThickness: .02 }), M.mat("#ffd21f", { liso: true }), 0, 0, -.04, g); }, X, 3.02, Z);
  M.pop(tronco, P(7, "árvore") - .1, { de: "cai" }); M.poeira(P(7, "árvore") + .1, X, .1, Z + .5);
  M.passo(t => { estrela2.rotation.y = Math.sin(t * 1.5) * .4; });
  M.pop(estrela2, tFim + .05, { som: "brilho" });

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: 0, gira: -.3 });
  const f1 = M.figurante(0, { x: 4.4, z: -.4, gira: -.75 }), f2 = M.figurante(1, { x: 5.1, z: -1.4, gira: -.8 }), f3 = M.figurante(2, { x: -.3, z: -1.7, gira: .45 }), f4 = M.figurante(3, { x: -3.2, z: -1.3, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  // ===== 0: CPM subiu, cortou =====
  M.camera(0, [-1.9, 1.75, 5.2], [-.5, 1.4, .1]); M.camera(P(0, "cortou") - .1, [-1.6, 2.1, 6.2], [-1.2, 1.3, .4], { d: .45 });
  M.pop(quadro, .02); eu.faz(0, "apontaE", "susto").faz(P(0, "muita"), "mostra", "neutro").faz(P(0, "cortou"), "susto", "susto");
  M.selo(.03, P(0, "muita") - .05, "CPM +36%", 452); M.etiqueta(.05, P(0, "muita") - .05, "O ANÚNCIO FICOU MAIS CARO", "vermelho", 330); M.etiqueta(P(0, "muita"), L(1) - .05, "CORTOU A VERBA", "laranja"); M.emote(P(0, "cortou"), L(1), eu, "✂️");
  // ===== 1: Meta divulgou =====
  M.camera(L(1), [-.6, 2.0, 6.0], [1.3, 2.2, -1.6], { d: .5 }); M.camera(P(1, "vinte") - .1, [-1.3, 1.8, 5.8], [-1.5, 1.0, 1.0], { d: .45 });
  eu.gira(L(1), .7).faz(L(1), "aponta", "feliz").gira(P(1, "vinte") - .1, -.6).faz(P(1, "vinte"), "mostra", "rindo"); M.etiqueta(P(1, "Meta") - .05, P(1, "vinte") - .05, "NÚMEROS DA META", "azul"); M.etiqueta(P(1, "vinte"), L(2) - .05, "26 A 30 DE NOVEMBRO", "roxo"); M.emote(P(1, "Cyber"), P(1, "vinte"), eu, "🛒");
  // ===== 2–4: a comparação =====
  M.camera(L(2), [-.3, 2.1, 6.3], [1.35, 2.35, -1.7], { d: .5 }); eu.gira(L(2), .7).faz(L(2), "pensa", "neutro").faz(P(2, "subiu"), "susto", "susto");
  M.etiqueta(P(2, "outubro") - .1, P(2, "subiu") - .05, "CONTRA OUTUBRO", "azul"); M.etiqueta(P(2, "subiu"), L(3) - .05, "CPM +36%", "vermelho"); M.emote(P(2, "subiu"), L(3), eu, "😬");
  M.camera(L(3), [.3, 2.3, 5.6], [1.6, 2.4, -2.1], { d: .4 }); eu.faz(L(3), "apontaE", "neutro").faz(P(3, "subiu"), "comemora", "rindo"); M.etiqueta(P(3, "conversão") - .1, L(4) - .05, "CONVERSÃO +49%", "verde"); M.som(P(3, "quarenta"), "moeda", .7); M.destaca(3, "conversão");
  M.camera(L(4), [-.2, 1.65, 4.0], [.05, 1.5, 0], { d: .4 }); eu.gira(L(4), .1).faz(L(4), "mostra", "rindo"); M.etiqueta(P(4, "custo") - .1, L(5) - .05, "CUSTO POR COMPRA −13%", "verde"); M.fala(P(4, "treze"), L(5) - .05, eu, "Mais barata!", 1); M.destaca(4, "menor");
  // ===== 5: anúncio caro, venda barata =====
  M.camera(L(5), [-1.9, 1.9, 6.4], [-.9, 1.4, .3], { d: .5 }); eu.gira(L(5), -.4).faz(L(5), "ombros", "neutro").faz(P(5, "venda"), "comemora", "rindo"); M.etiqueta(L(5) + .05, P(5, "venda") - .05, "ANÚNCIO MAIS CARO", "laranja"); M.etiqueta(P(5, "venda"), L(6) - .05, "VENDA MAIS BARATA", "verde");
  for (let i = 0; i < 12; i++) { const m = O.moeda({ r: .14 }), t0 = P(5, "barata") + i * .09; M.passo(t => { const u = seg(t, t0, t0 + .7); m.visible = u > 0 && u < 1; m.position.set(-2.2 + (i % 6) * .3, 4.0 - u * u * 3.4, .9 + (i % 2) * .3); m.rotation.y = t * 11; }); }
  M.som(P(5, "barata"), "moeda");
  // ===== 6: rebobina → cortou no melhor momento =====
  M.rebobina(L(6) - .1, .55); M.camera(L(6), [-.6, 2.0, 6.0], [1.3, 2.2, -1.6], { d: .5 }); eu.gira(L(6), .7).faz(L(6), "triste", "triste"); M.etiqueta(P(6, "olhou") - .1, P(6, "cortou") - .05, "SÓ OLHOU O CPM", "vermelho"); M.estouro(P(6, "melhor"), L(7) - .05, "NA HORA ERRADA!", 640);
  f3.faz(P(6, "cortou"), "susto", "susto"); f4.faz(P(6, "cortou"), "triste", "triste");
  for (let i = 0; i < 6; i++) { const m = O.moeda({}), t0 = P(6, "cortou") + i * .12; M.passo(t => { const u = seg(t, t0, t0 + .6); m.visible = u > 0 && u < 1; m.position.set(lerp(-1.5, -3.4, u), 1.4 + Math.sin(u * 3.14) * .8, .6); m.rotation.y = t * 12; }); }
  // ===== 7: vamos montar a árvore =====
  f3.faz(L(7), "parado", "neutro"); f4.faz(L(7), "parado", "neutro");
  eu.vai(L(7), 1.0, 1.05, .8).gira(L(7), 1.2).gira(L(7) + .8, .55).faz(L(7) + .75, "aponta", "rindo");
  const plano = t => M.camera(t, [2.2, 2.0, 8.6], [2.4, 1.65, .2], { d: .5 });
  plano(L(7)); M.etiqueta(P(7, "árvore") - .1, P(7, "quatro") - .05, "ÁRVORE DO FIM DE ANO", "verde"); M.etiqueta(P(7, "quatro"), L(8) - .05, "4 ENFEITES", "amarelo"); M.emote(P(7, "quatro") + .2, L(8), eu, "🎄");
  const perto = (i, t) => M.camera(t, [X + .35, 1.15 + i * .5, 5.3], [X, .8 + i * .5, Z + .6], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 leitura completa
  perto(0, L(8)); eu.faz(L(8), "aponta", "neutro"); M.etiqueta(P(8, "nunca") - .1, P(8, "Olhe") - .05, "CPM SOZINHO NÃO DECIDE", "vermelho"); M.etiqueta(P(8, "Olhe"), P(8, "custo") - .05, "+ CONVERSÃO", "verde"); M.etiqueta(P(8, "custo"), P(8, "ROAS") - .05, "+ CUSTO POR COMPRA", "azul"); M.etiqueta(P(8, "ROAS"), L(9) - .05, "+ ROAS", "roxo");
  fecha(9, 0, "LEITURA COMPLETA", "leitura", "completa");
  // 2 campeão
  perto(1, L(10)); eu.faz(L(10), "pensa", "neutro"); M.etiqueta(P(10, "descubra") - .1, P(10, "criativo") - .05, "QUAL OFERTA VENDEU?", "amarelo"); M.etiqueta(P(10, "criativo"), L(11) - .05, "QUAL CRIATIVO PUXOU?", "laranja"); M.emote(P(10, "vendas"), L(11), eu, "🏆");
  fecha(11, 1, "O CAMPEÃO", "campeão");
  // 3 teste
  perto(2, L(12)); eu.faz(L(12), "mostra", "neutro"); M.etiqueta(P(12, "janeiro") - .1, P(12, "teste") - .05, "JANEIRO: COMECE PEQUENO", "rosa"); M.etiqueta(P(12, "teste"), L(13) - .05, "1 TESTE, VERBA LIMITADA", "azul"); M.camera(P(12, "teste"), [X + .9, 2.4, 5.4], [X + .3, 1.9, Z], { d: .45 });
  fecha(13, 2, "O TESTE", "teste");
  // 4 régua
  perto(3, L(14)); eu.faz(L(14), "aponta", "neutro"); M.etiqueta(P(14, "meta") - .1, P(14, "data") - .05, "META DE CUSTO POR COMPRA", "roxo"); M.etiqueta(P(14, "data"), P(14, "escala") - .05, "DATA PARA REVISAR", "azul"); M.etiqueta(P(14, "escala"), L(15) - .05, "BATEU? AÍ ESCALA", "verde"); M.emote(P(14, "bater"), L(15), eu, "📏");
  fecha(15, 3, "A RÉGUA", "régua");
  // ===== 16: aviso da Meta =====
  M.camera(L(16), [.1, 1.75, 5.0], [.6, 1.5, .3], { d: .45 }); eu.gira(L(16), .3).faz(L(16), "aponta", "neutro").faz(P(16, "barato"), "cruza", "neutro"); M.etiqueta(P(16, "Meta") - .1, P(16, "não") - .05, "A META AVISA", "azul"); M.etiqueta(P(16, "não"), L(17) - .05, "JANEIRO PODE NÃO SER MAIS BARATO", "laranja"); M.emote(P(16, "avisa"), L(17), eu, "⚠️");
  // ===== 17: parabéns =====
  M.camera(L(17), [2.1, 2.3, 10.0], [2.3, 1.9, -.4], { d: .5 }); M.estouro(L(17) + .05, P(17, "CPM") + .1, "VENDENDO!", 330); M.som(L(17), "vitoria"); M.confete(L(17) + .05, X + .9, 2.6, .6, 90); M.confete(L(17) + .3, .6, 2.6, .6, 70); M.selo(P(17, "CPM") + .12, L(18) - .05, "ÁRVORE COMPLETA", 452); M.destaca(17, "Parabéns");
  eu.gira(L(17), .2).faz(L(17), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(17) + i * .07, "comemora", "rindo")); M.brilha(quadro, L(17), .4); enfeites.forEach((g, i) => M.brilha(g, L(17) + .2 + i * .1, .5));
  // ===== 18: amigo =====
  M.camera(L(18), [.1, 1.75, 5.4], [1.0, 1.5, .4], { d: .45 }); f2.vai(L(18), 2.0, 1.5, .9).gira(L(18) + .9, -1.4).faz(L(18) + .9, "acena", "feliz"); eu.vai(L(18) - .3, .35, 1.1, .5).gira(L(18), .9).faz(L(18) + .1, "aponta", "rindo"); M.etiqueta(P(18, "amigo") - .1, L(19) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(18, "corta"), L(19), f2, "😅"); M.destaca(18, "amigo");
  // ===== 19: CTA =====
  M.camera(L(19), [.9, 1.85, 7.0], [1.4, 1.7, .3]); eu.gira(L(19), .1).faz(L(19), "acena", "rindo"); M.etiqueta(P(19, "perfil") - .1, P(19, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(19, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(19, "salva"), M.dur, eu, "🔖"); M.destaca(19, "Segue", "salva"); M.assinatura(P(19, "perder"));
}
