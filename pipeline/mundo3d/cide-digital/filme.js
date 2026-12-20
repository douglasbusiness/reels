// "Imposto de 5% nos anúncios? (Cide Digital)" — estilo Mundo 3D, cenário deserto, metáfora: o sol do imposto esquentando a margem; objeto montado: guarda-sol da margem (base da conta, mastro do ticket, lona do olho na fatura)
export const cenario = "deserto";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo } = U;
  const VERM = "#ee3148", VERD = "#22b35e";
  const tLei = L(1), tMonta = L(8), tFim = L(15);

  // ===== quadro =====
  const est = t => t < tLei ? 0 : t < tMonta ? 1 : t < tFim ? 2 : 3;
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#ff8a3d", "#c2410c"], ["#5a1022", "#1f0710"], ["#fffdf6", "#f2e8d5"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 2 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    const faixa = (y, s, cor, k, fundo = "#fff", tc = "#14213d") => { if (k <= 0) return; c.save(); c.translate(w / 2, y); c.scale(k, k); c.fillStyle = fundo; c.strokeStyle = cor; c.lineWidth = 6; M.rr(c, -(w - 70) / 2, -52, w - 70, 104, 22); c.fill(); c.stroke(); c.restore(); tx(s, w / 2, y + 3, 44, tc, w - 120); };
    if (e === 0) { tx("IMPOSTO NOVO", w / 2, 100, 66); const k = ent(.1, .4); c.save(); c.translate(w / 2, 330); c.scale(k, k); tx("5%", 0, 0, 260, "#ffe14d"); c.restore(); emo("📈", w / 2, 560, 140, ent(.4)); faixa(780, "NOS ANÚNCIOS?", "#ffd21f", ent(P(0, "anúncio")), "#ffd21f"); }
    if (e === 1) {
      tx("DIÁRIO OFICIAL", w / 2, 90, 58, "#ffb3bf"); tx("16 DE DEZEMBRO", w / 2, 165, 52, "#fff");
      faixa(285, "LEI DA CIDE DIGITAL", "#ffd21f", ent(P(1, "lei")), "#ffd21f");
      faixa(405, "5% DAS GRANDES DIGITAIS", "#fff", ent(L(2) + .2));
      faixa(525, "ANÚNCIO ON-LINE NA CONTA", "#fff", ent(P(3, "anúncio")));
      if (t > L(5)) faixa(645, "R$ 100 → R$ 105 (SE REPASSAR)", "#fff", ent(P(5, "cem")));
      if (t > L(7)) faixa(765, "COBRANÇA: ABRIL DE 2027", VERD, ent(P(7, "abril")), VERD, "#fff");
    }
    if (e === 2) {
      tx("GUARDA-SOL", w / 2, 90, 64); tx("DA MARGEM", w / 2, 165, 64, "#ff7a1a"); c.strokeStyle = "#c9b99a"; c.setLineDash([14, 10]); c.lineWidth = 4; c.beginPath(); c.moveTo(40, 220); c.lineTo(w - 40, 220); c.stroke(); c.setLineDash([]);
      [["🧮", "TESTE DA MARGEM", 9], ["🎟️", "REFORÇO DO TICKET", 11], ["👁️", "OLHO NA FATURA", 13]].forEach(([ic, s, li], i) => { const y = 320 + i * 150, k = ent(L(li) + .1); c.fillStyle = "rgba(20,33,61,.07)"; M.rr(c, 36, y - 60, w - 72, 120, 20); c.fill(); if (k <= 0) { tx(String(i + 1), w / 2, y, 60, "#c9b99a"); return; } emo(ic, 100, y + 4, 66, k); tx(s, 165, y + 3, 46, "#14213d", w - 200, "left"); });
    }
    if (e === 3) { if (!M.modoCapa) { tx("LUCRO", w / 2, 130, 110); tx("PROTEGIDO!", w / 2, 235, 86, "#ffd21f"); } for (let i = 0; i < 6; i++) { const q = back(seg(t, tFim + .15 + i * .08, tFim + .5 + i * .08)), a = (90 + i * 75) * q; c.fillStyle = i > 3 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 55 + i * 100, h - 50 - a, 72, Math.max(4, a), 8); c.fill(); } }
  };
  const quadro = O.quadro({ x: -1.75, z: -2.3, w: 2.0, h: 3.1, base: 1.3, cor: "#ff7a1a", desenha });

  // ===== sol do imposto =====
  const sol = O.livre(g => {
    M.add(M.bola(.75, 2), new THREE.MeshBasicMaterial({ color: "#ffcf2e" }), 0, 0, 0, g);
    for (let i = 0; i < 12; i++) { const r = M.add(M.cone(.12, .45, 6), new THREE.MeshBasicMaterial({ color: "#ffb020" }), Math.cos(i * .5236) * 1.0, Math.sin(i * .5236) * 1.0, 0, g); r.rotation.z = i * .5236 - Math.PI / 2; }
    const p = M.placa(1.1, .62, (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .78}px Montserrat`; c.lineJoin = "round"; c.lineWidth = 16; c.strokeStyle = "#b4400c"; c.strokeText("5%", w / 2, h * .54); c.fillStyle = "#fff"; c.fillText("5%", w / 2, h * .54); }, 420); p.position.z = .78; g.add(p);
  }, 1.3, 4.3, -1.6);
  M.passo(t => { sol.rotation.z = Math.sin(t * 1.3) * .08; const s = 1 + Math.sin(t * 3) * .03; sol.children.forEach((m, i) => { if (i > 0 && i < 13) m.scale.setScalar(s); }); });

  M.move(sol, [{ t: 0, x: 1.3, y: 4.3, z: -1.6 }, { t: tMonta, x: 5.2, y: 4.6, z: -4.5, d: .8 }]);
  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: .3, gira: -.2 });
  const f1 = M.figurante(1, { x: 4.4, z: 1.2, gira: -1.1 }), f2 = M.figurante(2, { x: -3.4, z: .4, gira: .6 }), f3 = M.figurante(4, { x: .9, z: -2.1, gira: .2 });
  [f1, f2, f3].forEach(f => f.faz(0, "parado", "neutro"));

  // ===== 0: imposto novo de 5% =====
  M.pop(sol, .02, { som: "tum" }); M.pop(quadro, .02, { som: null });
  M.camera(0, [-.4, 1.5, 5.6], [.5, 2.55, -.6]); M.camera(P(0, "deixar"), [.2, 1.7, 4.3], [.05, 1.6, .3], { d: .4 });
  eu.faz(0, "susto", "susto").faz(P(0, "deixar"), "apontaE", "neutro"); M.etiqueta(.02, P(0, "deixar") - .03, "IMPOSTO NOVO DE 5%", "laranja", 1180); M.emote(P(0, "deixar"), L(1), eu, "🥵"); M.etiqueta(P(0, "anúncio") - .1, L(1) - .03, "ANÚNCIO MAIS CARO?", "vermelho", 560); M.destaca(0, "cinco", "caro");
  // ===== 1: Diário Oficial =====
  const jornal = O.livre(g => { const p = M.placa(1.1, .75, (c, w, h) => { c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, w, h); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .13}px Montserrat`; c.fillText("DIÁRIO OFICIAL", w / 2, h * .14); c.fillRect(w * .06, h * .24, w * .88, 5); c.fillStyle = VERM; c.font = `900 ${h * .17}px Montserrat`; c.fillText("CIDE DIGITAL", w / 2, h * .42); c.fillStyle = "#9aa3b2"; for (let i = 0; i < 4; i++) c.fillRect(w * .1, h * (.6 + i * .09), w * (.8 - (i % 2) * .2), h * .04); }, 360); p.material.side = THREE.DoubleSide; g.add(p); }, .75, 1.7, .9);
  jornal.rotation.y = -.35; M.pop(jornal, P(1, "saiu"), { som: "pop" }); M.passo(t => { jornal.rotation.z = Math.sin(t * 2.2) * .05; jornal.position.y = 1.7 + Math.sin(t * 1.7) * .04; });
  M.camera(L(1), [-.6, 1.85, 4.7], [.3, 1.7, .5], { d: .45 }); eu.gira(L(1), .5).faz(L(1), "mostraD", "neutro"); M.etiqueta(P(1, "dezesseis"), P(1, "lei") - .03, "16 DE DEZEMBRO", "azul"); M.etiqueta(P(1, "lei"), L(2) - .03, "LEI DA CIDE DIGITAL", "vermelho"); M.destaca(1, "Cide", "Digital");
  // ===== 2: 5% do faturamento das grandes =====
  M.some(jornal, L(2) + .1); M.camera(L(2), [-2.4, 2.0, 4.9], [-1.65, 2.6, -2.2], { d: .5 }); eu.gira(L(2), -.5).faz(L(2) + .1, "apontaE", "neutro");
  const predios = [[-3.6, -1.5, 2.2, "#2f7df6"], [-4.6, -2.4, 2.9, "#7a4df0"], [-5.4, -1.2, 1.8, "#ee4b86"]].map(([x, z, h, cor], i) => { const g = O.livre(q => { M.add(M.caixa(.9, h, .9, .06), cor, 0, h / 2, 0, q); for (let a = .4; a < h - .2; a += .45) [-.2, .2].forEach(b => M.add(new THREE.BoxGeometry(.18, .22, .02), "#ffe9a3", b, a, .46, q)); }, x, 0, z); M.pop(g, P(2, "grandes") + i * .1, { de: "cai" }); return g; });
  M.etiqueta(P(2, "faturamento") - .1, L(3) - .03, "5% DO FATURAMENTO DAS GRANDES", "roxo", 1480); M.destaca(2, "grandes");
  // ===== 3: anúncio entra na conta =====
  const cartaz = O.livre(g => { M.add(M.cil(.04, .04, 1.2, 8), "#2b3040", 0, .6, 0, g); const p = M.placa(.9, .5, (c, w, h) => { c.fillStyle = "#2f7df6"; M.rr(c, 4, 4, w - 8, h - 8, 20); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .3}px Montserrat`; c.fillText("ANÚNCIO", w / 2, h * .36); c.fillStyle = "#ffd21f"; c.fillText("ON-LINE", w / 2, h * .7); }, 380); p.position.set(0, 1.45, .03); g.add(p); }, .95, 0, .9);
  cartaz.rotation.y = -.3; M.pop(cartaz, P(3, "anúncio"), { de: "cai" }); M.poeira(P(3, "anúncio") + .2, .95, .1, 1.2, "#e9c48c");
  M.camera(L(3), [.4, 1.55, 4.6], [.55, 1.25, .6], { d: .45 }); eu.gira(L(3), .6).faz(P(3, "anúncio"), "mostraD", "susto"); M.etiqueta(P(3, "maioria"), P(3, "anúncio") - .03, "SEGUNDO AS REPORTAGENS", "cinza"); M.etiqueta(P(3, "anúncio"), L(4) - .03, "ANÚNCIO ENTRA NA CONTA", "vermelho"); M.destaca(3, "anúncio");
  // ===== 4: não obriga repassar =====
  M.camera(L(4), [-.5, 1.75, 4.4], [0, 1.6, .3], { d: .45 }); eu.gira(L(4), .1).faz(L(4), "ombros", "neutro"); M.etiqueta(P(4, "obriga"), L(5) - .03, "NÃO OBRIGA A REPASSAR", "verde"); M.emote(P(4, "repassar"), L(5), eu, "🤔");
  // ===== 5: 100 → 105 =====
  const pilha = (n, x) => { const ms = []; for (let i = 0; i < n; i++) { const m = O.moeda({ x, y: .95 + i * .06, z: 1.0, r: .16 }); m.rotation.x = -1.57; ms.push(m); } return ms; };
  const p100 = pilha(5, -.25), p5 = pilha(1, .45); p5.forEach(m => { m.position.y = .95; m.children.forEach(k => { k.material = k.material.clone(); k.material.color.set(VERM); }); });
  const mesa = O.livre(g => { M.add(M.caixa(1.5, .05, .7, .02), "#f3f5f8", 0, .9, 0, g); M.add(M.cil(.05, .07, .9, 8), "#2b3040", 0, .45, 0, g); }, .1, 0, 1.0);
  M.pop(mesa, L(5), { som: null }); p100.forEach((m, i) => M.pop(m, P(5, "cem") + i * .06, { som: "moeda", vol: .5 })); M.pop(p5[0], P(5, "cinco", 0), { de: "cai" });
  M.camera(L(5), [.35, 1.75, 4.9], [.1, 1.3, .7], { d: .45 }); eu.gira(L(5), .2).faz(P(5, "cinco"), "susto", "susto"); M.etiqueta(P(5, "repassar"), P(5, "cada") - .03, "SE REPASSAR…", "amarelo", 560); M.etiqueta(P(5, "cada"), L(6) - .03, "R$ 100 → R$ 105", "vermelho", 560); M.destaca(5, "cento", "cinco");
  // ===== 6: no limite → prejuízo =====
  [mesa, cartaz, ...p100, ...p5].forEach(o => M.some(o, L(6) + .05)); M.som(L(6) + .05, "pop");
  M.camera(L(6), [-.25, 1.75, 5.0], [0, 1.35, .3], { d: .45 }); M.camera(P(6, "prejuízo"), [.1, 1.9, 4.3], [.05, 1.3, .3], { d: .4, tremor: .05 }); eu.faz(L(6), "pensa", "neutro").faz(P(6, "prejuízo"), "triste", "triste"); eu.bolsoVazio(P(6, "prejuízo"), L(7) + .2); M.som(P(6, "prejuízo"), "tristeza", .7);
  M.etiqueta(P(6, "limite") - .1, P(6, "passa") - .03, "VENDE NO LIMITE DO CPA", "laranja", 560); M.etiqueta(P(6, "passa"), L(7) - .03, "PREJUÍZO SEM PERCEBER", "vermelho", 560); M.emote(P(6, "prejuízo"), L(7), eu, "💸", { n: 3 }); M.destaca(6, "prejuízo");
  // ===== 7: calma, abril de 2027 =====
  M.clarao(L(7)); M.camera(L(7), [-2.2, 1.9, 4.6], [-1.6, 2.4, -2.2], { d: .45 }); eu.gira(L(7), -.5).faz(L(7), "parado", "feliz").faz(P(7, "abril"), "apontaE", "rindo"); M.fala(L(7) + .02, P(7, "cobrança"), eu, "Calma!", 1); M.etiqueta(P(7, "abril"), L(8) - .03, "SÓ EM ABRIL DE 2027", "verde", 1480); M.destaca(7, "abril");
  // ===== 8: vamos montar o guarda-sol =====
  predios.forEach(p => M.some(p, tMonta - .05));
  const X = 2.45, Z = .25;
  const chao = O.livre(g => { M.add(M.cil(1.3, 1.4, .08, 24), "#d79c55", 0, .04, 0, g); }, X, 0, Z); M.pop(chao, P(8, "montar"), { de: "cai" }); M.poeira(P(8, "montar") + .2, X, .1, Z + .6, "#e9c48c");
  eu.vai(tMonta, 1.05, 1.0, .8).gira(tMonta, 1.2).gira(tMonta + .8, .7).faz(tMonta + .75, "aponta", "rindo"); M.camera(tMonta, [1.2, 2.2, 8.0], [2.0, 1.8, 0], { corta: true }); M.etiqueta(P(8, "guardasol"), L(9) - .05, "3 PEÇAS", "roxo"); M.emote(P(8, "margem"), L(9), eu, "💡");
  // peças
  const base = O.livre(g => { M.add(M.cil(.5, .58, .42, 16), "#5b6475", 0, .21, 0, g); M.add(M.cil(.52, .52, .06, 16), "#ff7a1a", 0, .42, 0, g); const p = M.placa(.62, .3, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 14); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .62}px "Noto Color Emoji"`; c.fillText("🧮", w * .27, h * .55); c.font = `900 ${h * .48}px Montserrat`; c.fillStyle = "#14213d"; c.fillText("+5%", w * .68, h * .55); }, 380); p.position.set(0, .22, .56); g.add(p); }, X, .08, Z);
  const mastro = O.livre(g => { M.add(M.cil(.07, .07, 2.5, 10), "#f3f5f8", 0, 1.25, 0, g); const p = M.placa(.6, .3, (c, w, h) => { c.fillStyle = "#ffd21f"; M.rr(c, 3, 3, w - 6, h - 6, 14); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .44}px Montserrat`; c.fillStyle = "#14213d"; c.fillText("TICKET ↑", w / 2, h * .56); }, 380); p.position.set(0, 1.25, .12); g.add(p); }, X, .5, Z);
  const lona = O.livre(g => { const a = M.add(M.cone(1.55, .7, 10), VERM, 0, 0, 0, g); const b = M.add(M.cone(.9, .42, 10), "#fbf6ea", 0, .16, 0, g); M.add(M.bola(.09, 1), "#ffd21f", 0, .4, 0, g); const p = M.placa(.7, .36, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 16); c.fill(); c.lineWidth = 6; c.strokeStyle = "#2f7df6"; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .58}px "Noto Color Emoji"`; c.fillText("👁️", w * .23, h * .55); c.font = `900 ${h * .3}px Montserrat`; c.fillStyle = "#14213d"; c.fillText("FATURA", w * .63, h * .55); }, 380); p.position.set(0, -.55, 1.2); p.rotation.x = -.15; g.add(p); [-1, 1].forEach(s => M.add(M.cil(.008, .008, .3, 4), "#2b3040", s * .25, -.3, 1.2, g)); }, X, 3.25, Z);
  M.pop(base, L(9) + .12, { de: "cai" }); M.brilha(base, L(10) + .05, .75);
  M.pop(mastro, L(11) + .12, { de: "cai" }); M.brilha(mastro, L(12) + .05, .75);
  M.pop(lona, L(13) + .12, { de: "cai" }); M.brilha(lona, L(14) + .05, .75);
  M.passo(t => { if (t > L(13)) lona.rotation.y = Math.sin((t - L(13)) * 1.3) * .12; });
  const perto = (y, li, dx = -.6) => M.camera(L(li), [X + dx, y + .5, 4.5], [X, y, 0], { d: .5 });
  const plano = li => M.camera(L(li), [1.0, 2.3, 8.6], [1.95, 1.9, 0], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li); M.selo(L(li) + .2, F(li) + .24, s, 265); M.destaca(li, ...pal); eu.gira(L(li), .25).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta") => eu.gira(L(li), .95).faz(L(li), pose, "feliz");
  // 1 teste da margem
  perto(.6, 9); olha(9, "pensa"); M.etiqueta(P(9, "refaça"), P(9, "como") - .04, "REFAÇA A CONTA COM +5%", "laranja"); M.etiqueta(P(9, "como"), L(10) - .04, "COMO SE JÁ VALESSE HOJE", "azul");
  fecha(10, 0, "TESTE DA MARGEM", "margem");
  // 2 reforço do ticket
  perto(1.6, 11, -.3); olha(11); M.etiqueta(P(11, "apertada"), P(11, "aumente") - .04, "CONTA APERTADA?", "vermelho"); M.etiqueta(P(11, "aumente"), L(12) - .04, "ORDER BUMPS + UPSELL", "verde");
  for (let i = 0; i < 6; i++) { const m = O.moeda({ r: .12 }), t0 = P(11, "bumps") + i * .15; M.passo(t => { const u = seg(t, t0, t0 + .45); m.visible = u > 0 && u < 1; m.position.set(X + Math.sin(i * 2.1) * .5, 3.4 - u * 2.6, Z + .45); m.rotation.y = t * 11; }); M.som(t0 + .4, "moeda", .5); }
  fecha(12, 1, "REFORÇO DO TICKET", "reforço", "ticket");
  // 3 olho na fatura
  M.camera(L(13), [X - .5, 2.6, 5.0], [X, 2.6, 0], { d: .5 }); olha(13, "pensa"); M.etiqueta(P(13, "mês") - .05, P(13, "veja") - .04, "TODO MÊS: CONFIRA A FATURA", "azul"); M.etiqueta(P(13, "veja"), L(14) - .04, "APARECEU COBRANÇA NOVA?", "amarelo"); M.emote(P(13, "cobrança"), L(14), eu, "🔍");
  fecha(14, 0, "OLHO NA FATURA", "olho", "fatura");
  // sombra: o boneco entra embaixo do guarda-sol
  eu.vai(L(14) + .3, 2.0, 1.0, .7);
  // ===== 15: parabéns =====
  M.camera(tFim, [1.0, 2.4, 9.8], [1.2, 2.2, -.4], { d: .5 }); M.estouro(tFim + .05, P(15, "imposto"), "LUCRO SALVO!", 330); M.som(tFim, "vitoria"); M.confete(tFim + .05, X, 3.4, .6, 90); M.confete(tFim + .3, 0, 2.6, 1.0, 70); M.selo(P(15, "imposto") + .1, L(16) - .05, "MARGEM PROTEGIDA", 265); M.destaca(15, "Parabéns", "lucro");
  eu.gira(tFim, .2).faz(tFim, "comemora", "rindo"); [f1, f2, f3].forEach((f, i) => f.faz(tFim + i * .07, "comemora", "rindo")); [base, mastro, lona].forEach(o => M.brilha(o, tFim + .1, .5)); M.brilha(quadro, tFim, .4);
  // ===== 16: manda para o amigo =====
  f1.vai(L(16) - .4, 3.4, 1.9, .7).gira(L(16), -1.0); M.camera(L(16), [3.0, 1.8, 6.6], [2.6, 1.5, 1.3], { d: .5 }); eu.gira(L(16), 1.3).faz(L(16), "mostraD", "rindo"); f1.faz(P(16, "amigo"), "acena", "rindo"); M.fala(P(16, "anuncia"), L(17), f1, "Sou eu!", -1); M.etiqueta(P(16, "Manda"), L(17) - .04, "MANDA PARA AQUELE AMIGO", "laranja", 520); M.emote(P(16, "amigo"), L(17), f1, "😅");
  // ===== 17: CTA =====
  f1.vai(L(17), 4.4, 1.2, .8); M.camera(L(17), [.9, 1.85, 7.2], [1.7, 1.75, 0]); eu.gira(L(17), .1).faz(L(17), "acena", "rindo"); M.etiqueta(P(17, "perfil") - .1, P(17, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(17, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(17, "salva"), M.dur, eu, "🔖"); M.destaca(17, "Segue", "salva"); M.assinatura(P(17, "perder"));
}
