// "Só o lanche ou o combo?" — estilo Mundo 3D, cenário neve, metáfora: lanche sozinho × combo do concorrente; objeto montado: bandeja do ticket médio no balcão (lanche, 3 order bumps, upsell) com a nota do pedido
export const cenario = "neve";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo } = U;
  const VERM = "#ee3148", VERD = "#22b35e";
  const tErro = L(3), tMonta = L(5), tFim = L(15);

  // ===== comidas (low poly) =====
  const lanche = (g, e = 1) => { const q = M.grupo(0, 0, 0, g); q.scale.setScalar(e); M.add(M.cil(.26, .24, .09, 16), "#e2a04e", 0, .05, 0, q); M.add(M.cil(.27, .27, .07, 16), "#6b3a1f", 0, .13, 0, q); const qj = M.add(M.caixa(.5, .025, .5, .01), "#ffc928", 0, .18, 0, q); qj.rotation.y = .6; M.add(M.cil(.28, .28, .03, 16), "#4fae4a", 0, .2, 0, q); const t = M.add(new THREE.SphereGeometry(.27, 16, 8, 0, 6.2832, 0, 1.57), "#e9a54f", 0, .21, 0, q); t.scale.y = .75; return q; };
  const batata = (g, e = 1) => { const q = M.grupo(0, 0, 0, g); q.scale.setScalar(e); M.add(M.caixa(.26, .3, .16, .03), VERM, 0, .15, 0, q); for (let i = 0; i < 7; i++) M.add(M.caixa(.035, .22, .035, .01), "#ffd23f", -.09 + i * .03, .38 + (i % 3) * .02, (i % 2 - .5) * .05, q).rotation.z = (i - 3) * .06; return q; };
  const refri = (g, e = 1) => { const q = M.grupo(0, 0, 0, g); q.scale.setScalar(e); M.add(M.cil(.15, .11, .42, 14), "#2f7df6", 0, .21, 0, q); M.add(M.cil(.16, .16, .04, 14), "#f3f5f8", 0, .44, 0, q); const c = M.add(M.cil(.015, .015, .3, 6), "#ff5a7a", .04, .58, 0, q); c.rotation.z = -.25; return q; };
  const sobremesa = (g, e = 1) => { const q = M.grupo(0, 0, 0, g); q.scale.setScalar(e); const cp = M.add(M.cone(.16, .26, 12), "#f3f5f8", 0, .13, 0, q); cp.rotation.x = Math.PI; M.add(M.bola(.15, 1), "#ff9fb8", 0, .32, 0, q); M.add(M.bola(.11, 1), "#fbf6ea", 0, .44, 0, q); M.add(M.bola(.04, 1), VERM, 0, .55, 0, q); return q; };
  const mesinha = (x, z) => O.livre(g => { M.add(M.cil(.4, .4, .06, 16), "#f3f5f8", 0, .9, 0, g); M.add(M.cil(.05, .07, .9, 8), "#2b3040", 0, .45, 0, g); }, x, 0, z);

  // ===== quadro =====
  const est = t => t < tErro ? 0 : t < tMonta ? 1 : t < tFim ? 2 : 3;
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#2f7df6", "#1c3fa0"], ["#5a1022", "#1f0710"], ["#fffdf6", "#f2e8d5"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 2 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("SÓ O LANCHE", w / 2, 100, 70); tx("OU O COMBO?", w / 2, 185, 74, "#ffd21f"); c.fillStyle = "rgba(255,255,255,.15)"; M.rr(c, 30, 260, w / 2 - 45, 430, 24); c.fill(); M.rr(c, w / 2 + 15, 260, w / 2 - 45, 430, 24); c.fill(); c.fillStyle = "#fff"; emo("🍔", w / 4 + 7, 440, 130, ent(.05)); ["🍔", "🍟", "🥤", "🍨"].forEach((s, i) => emo(s, w * .75 - 7 + (i % 2 - .5) * 120, 380 + Math.floor(i / 2) * 140, 100, ent(.15 + i * .08))); tx("VOCÊ", w / 4 + 7, 640, 46, "#fff"); tx("ELE", w * .75 - 7, 640, 46, "#fff"); if (t > L(1)) { const k = ent(L(1)); c.save(); c.translate(w / 2, 800); c.scale(k, k); c.fillStyle = "#ffd21f"; M.rr(c, -260, -55, 520, 110, 24); c.fill(); c.restore(); tx("PAGA MAIS 💰", w / 2, 804, 54, "#14213d", 480); } }
    if (e === 1) { tx("PEDIDO", w / 2, 110, 84, "#ff9aa8"); tx("PEQUENO", w / 2, 200, 84, "#fff"); emo("🍔", w / 2, 450, 220, ent(tErro + .1)); if (t > L(4)) { const k = ent(L(4)); c.save(); c.translate(w / 2, 760); c.scale(k, k); c.fillStyle = "#fff"; M.rr(c, -260, -60, 520, 120, 24); c.fill(); c.restore(); tx("POUCO NA MESA", w / 2, 764, 56, VERM, 470); } }
    if (e === 2) {
      tx("NOTA DO PEDIDO", w / 2, 85, 56); c.strokeStyle = "#c9b99a"; c.setLineDash([14, 10]); c.lineWidth = 4; c.beginPath(); c.moveTo(40, 135); c.lineTo(w - 40, 135); c.stroke(); c.setLineDash([]);
      [["🍔", "PRODUTO DA FRENTE", 6], ["🍟🥤🍨", "3 ORDER BUMPS", 8], ["⭐", "1 OU 2 UPSELLS", 10]].forEach(([ic, s, li], i) => { const y = 195 + i * 95, k = ent(L(li) + .1); if (k <= 0) { tx("· · ·", w / 2, y, 50, "#c9b99a"); return; } emo(ic, 100, y + 4, ic.length > 2 ? 34 : 58, k); tx(s, 175, y + 3, 44, "#14213d", w - 215, "left"); });
      if (t > L(12)) { const k = ent(P(12, "ticket")); c.fillStyle = "#14213d"; c.fillRect(40, 450, w - 80, 5); if (k > 0) { c.save(); c.translate(w / 2, 515); c.scale(k, k); c.fillStyle = "#ffd21f"; M.rr(c, -(w - 80) / 2, -55, w - 80, 110, 20); c.fill(); c.restore(); tx("= TICKET MÉDIO", w / 2, 519, 56, "#14213d", w - 120); } }
      if (t > L(13)) { const k = ent(P(13, "régua")); if (k > 0) { c.save(); c.translate(w / 2, 630); c.scale(k, k); c.fillStyle = "#fff"; c.strokeStyle = "#2f7df6"; c.lineWidth = 6; M.rr(c, -(w - 80) / 2, -50, w - 80, 100, 20); c.fill(); c.stroke(); c.restore(); tx("🛒 ATÉ 10% DO TICKET MÉDIO", w / 2, 634, 38, "#14213d", w - 130); } }
      if (t > L(14)) { const k = ent(L(14) + .1); if (k > 0) { c.save(); c.translate(w / 2, 745); c.scale(k, k); c.fillStyle = "#fff"; c.strokeStyle = VERD; c.lineWidth = 6; M.rr(c, -(w - 80) / 2, -50, w - 80, 100, 20); c.fill(); c.stroke(); c.restore(); tx("🏷️ CPA ABAIXO DO TICKET MÉDIO", w / 2, 749, 38, "#14213d", w - 130); } }
    }
    if (e === 3) { if (!M.modoCapa) { tx("CLIENTE", w / 2, 130, 100); tx("VALE MAIS!", w / 2, 235, 96, "#ffd21f"); } for (let i = 0; i < 6; i++) { const q = back(seg(t, tFim + .15 + i * .08, tFim + .5 + i * .08)), a = (90 + i * 75) * q; c.fillStyle = i > 3 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 55 + i * 100, h - 50 - a, 72, Math.max(4, a), 8); c.fill(); } }
  };
  const quadro = O.quadro({ x: -1.75, z: -2.3, w: 2.0, h: 3.1, base: 1.3, cor: "#ff7a1a", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: .3, gira: -.3 });
  const rival = M.figurante(3, { x: -1.35, z: .25, gira: .3 }), f2 = M.figurante(0, { x: 4.6, z: 1.3, gira: -1.1 }), f3 = M.figurante(2, { x: 1.1, z: -2.0, gira: .3 });
  [rival, f2, f3].forEach(f => f.faz(0, "parado", "neutro"));

  // ===== 0: só o lanche × combo =====
  const m1 = mesinha(.3, 1.05), m2 = mesinha(-1.65, 1.05);
  const meuLanche = O.livre(g => lanche(g, .8), .3, .93, 1.05);
  const combo = O.livre(g => { M.add(M.caixa(.75, .04, .5, .02), "#ff7a1a", 0, .02, 0, g); const a = M.grupo(-.17, .04, -.05, g); lanche(a, .6); const b = M.grupo(.2, .04, -.08, g); batata(b, .7); const r = M.grupo(.05, .04, .15, g); refri(r, .55); const s = M.grupo(-.25, .04, .15, g); sobremesa(s, .5); }, -1.65, .93, 1.05);
  [m1, m2].forEach(m => M.pop(m, .02, { som: null })); M.pop(meuLanche, .05); M.pop(combo, .2);
  M.camera(0, [-2.4, 2.0, 4.9], [-1.65, 2.55, -2.2]); M.camera(P(0, "concorrente"), [-.65, 1.6, 6.9], [-.65, 1.2, .7], { d: .4 }); eu.faz(0, "mostraD", "neutro"); rival.faz(.1, "mostra", "rindo");
  M.etiqueta(.02, P(0, "combo") + .1, "SÓ O LANCHE × COMBO", "azul", 1180); M.emote(P(0, "combo"), L(1), rival, "😎");
  // ===== 1: ele paga mais por cliente =====
  for (let i = 0; i < 7; i++) { const m = O.moeda({ r: .13 }), t0 = P(1, "pagar") + i * .17; M.passo(t => { const u = seg(t, t0, t0 + .45); m.visible = u > 0 && u < 1; m.position.set(-1.65 + Math.sin(i * 2) * .2, 3.4 - u * 2.3, 1.05); m.rotation.y = t * 11; }); M.som(t0 + .4, "moeda", .55); }
  M.camera(L(1), [-2.1, 1.9, 4.6], [-1.6, 1.5, .6], { d: .5 }); rival.faz(P(1, "pagar"), "comemora", "rindo"); M.etiqueta(P(1, "pagar"), P(1, "Você") - .03, "PAGA MAIS POR CLIENTE", "verde", 560);
  M.camera(P(1, "Você"), [.4, 1.75, 4.2], [.25, 1.5, .5], { d: .4 }); eu.faz(P(1, "Você"), "ombros", "triste"); M.fala(P(1, "Você") + .05, L(2), eu, "E eu?", 1);
  // ===== 2: ele escala, você no prejuízo =====
  M.camera(L(2), [-.7, 2.0, 7.0], [-.6, 1.4, .5], { d: .5 }); rival.faz(L(2), "comemora", "rindo"); M.emote(P(2, "escala"), P(2, "achando"), rival, "🚀"); eu.faz(P(2, "prejuízo") - .1, "triste", "triste"); M.som(P(2, "prejuízo"), "tristeza", .7); eu.bolsoVazio(P(2, "prejuízo"), L(3) + .3);
  M.etiqueta(P(2, "escala"), P(2, "achando") - .03, "ELE ESCALA, VOCÊ NO PREJUÍZO", "vermelho", 560); M.etiqueta(P(2, "achando"), L(3) - .03, "“É O CRIATIVO?”", "cinza", 560); M.emote(P(2, "criativo"), L(3), eu, "🤔");
  // ===== 3: rebobina → tamanho do pedido =====
  M.rebobina(tErro - .08, .55); M.camera(tErro + .05, [-2.4, 2.0, 4.8], [-1.65, 2.65, -2.2], { d: .5 }); eu.gira(tErro, -.6).faz(tErro, "apontaE", "susto"); M.som(P(3, "tamanho"), "erro", .8); M.etiqueta(P(3, "tamanho"), L(4) - .03, "TAMANHO DO PEDIDO", "vermelho", 1180); M.destaca(3, "pedido");
  // ===== 4: pouco dinheiro na mesa =====
  const moedinha = O.moeda({ x: .45, y: .97, z: 1.2, r: .1 }); moedinha.rotation.x = -1.57; M.pop(moedinha, P(4, "dinheiro"), { som: "moeda" });
  M.camera(L(4), [.75, 1.5, 3.0], [.3, 1.05, 1.05], { d: .5 }); M.etiqueta(P(4, "só"), P(4, "deixa") - .03, "SÓ O PRODUTO PRINCIPAL", "laranja", 560); M.etiqueta(P(4, "deixa"), L(5) - .03, "POUCO DINHEIRO NA MESA", "vermelho", 560);
  // ===== 5: vamos montar: balcão e bandeja =====
  [m1, m2, meuLanche, combo, moedinha].forEach(o => M.some(o, tMonta - .05)); M.som(tMonta - .05, "pop");
  const X = 2.45, Z = .25, TY = 1.12;
  const balcao = O.livre(g => { M.add(M.caixa(2.3, 1.0, .9, .06), "#ff7a1a", 0, .5, 0, g); M.add(M.caixa(2.4, .08, 1.0, .03), "#f3f5f8", 0, 1.04, 0, g);
    for (let i = 0; i < 6; i++) M.add(M.caixa(.36, .12, .5, .03), i % 2 ? "#fbf6ea" : VERM, -1.0 + i * .4, 2.75, .25, g);
    [-1, 1].forEach(s => M.add(M.cil(.05, .05, 1.7, 8), "#2b3040", s * 1.1, 1.9, .35, g));
    const p = M.placa(1.4, .32, (c, w, h) => { c.fillStyle = "#14213d"; M.rr(c, 2, 2, w - 4, h - 4, 14); c.fill(); c.fillStyle = "#ffd21f"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .55}px Montserrat`; c.fillText("TICKET MÉDIO", w / 2, h * .56); }, 380); p.position.set(0, .55, .46); g.add(p); }, X, 0, Z);
  const bandeja = O.livre(g => { M.add(M.caixa(1.7, .05, .7, .02), "#3aa0ff", 0, .025, 0, g); M.add(M.caixa(1.75, .08, .04, .02), "#1d5fbf", 0, .05, .35, g); }, X, TY - .04, Z + .05);
  M.pop(balcao, P(5, "montar"), { de: "cai" }); M.poeira(P(5, "montar") + .2, X, .1, Z + .7, "#ffffff"); M.pop(bandeja, P(5, "bandeja"));
  eu.vai(tMonta, 1.0, 1.15, .8).gira(tMonta, 1.2).gira(tMonta + .8, .7).faz(tMonta + .75, "aponta", "rindo"); M.camera(tMonta, [1.2, 2.1, 7.6], [2.0, 1.7, 0], { corta: true }); M.etiqueta(P(5, "três"), L(6) - .05, "3 PARTES", "roxo"); M.emote(P(5, "ticket"), L(6), eu, "💡");
  // peças
  const peca = (x, z, f) => O.livre(g => f(g), X + x, TY, Z + z);
  const pLanche = peca(-.05, .05, g => lanche(g, 1.15));
  const bumps = [peca(-.62, -.05, g => batata(g, 1.0)), peca(.42, -.08, g => refri(g, .95)), peca(.72, .12, g => sobremesa(g, .9))];
  const upsell = O.livre(g => { M.add(M.caixa(.5, .4, .5, .04), "#ffd21f", 0, .2, 0, g); M.add(M.caixa(.54, .08, .14, .02), VERM, 0, .42, 0, g); M.add(M.caixa(.14, .41, .52, .02), VERM, 0, .2, 0, g); M.add(new THREE.TorusGeometry(.09, .03, 6, 12), VERM, -.08, .5, 0, g).rotation.y = .6; M.add(new THREE.TorusGeometry(.09, .03, 6, 12), VERM, .08, .5, 0, g).rotation.y = -.6; }, X - .05, TY + .52, Z - .15);
  M.pop(pLanche, L(6) + .12, { de: "cai" }); M.brilha(pLanche, L(7) + .05, .75);
  const tb = [P(8, "batata"), P(8, "refri"), P(8, "sobremesa")]; bumps.forEach((b, i) => { M.pop(b, tb[i] - .05, { de: "cai" }); M.brilha(b, L(9) + .05 + i * .08, .7); });
  M.passo(t => { upsell.rotation.y = t > L(10) ? (t - L(10)) * 1.2 : 0; }); M.pop(upsell, P(10, "oferece"), { de: "cai" }); M.brilha(upsell, L(11) + .05, .75);
  const perto = (x, li, y = 1.35) => M.camera(L(li), [X + x - .6, y + .55, 4.6], [X + x, y, 0], { d: .5 });
  const plano = li => M.camera(L(li), [1.1, 2.2, 8.2], [1.9, 1.75, 0], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li); M.selo(L(li) + .2, F(li) + .24, s, 265); M.destaca(li, ...pal); eu.gira(L(li), .25).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta") => eu.gira(L(li), .95).faz(L(li), pose, "feliz");
  // 1 produto da frente
  perto(0, 6); olha(6); M.etiqueta(P(6, "produto"), P(6, "aquele") - .04, "PRODUTO PRINCIPAL", "laranja"); M.etiqueta(P(6, "aquele"), L(7) - .04, "O QUE O ANÚNCIO VENDE", "azul");
  fecha(7, 0, "PRODUTO DA FRENTE", "frente");
  // 2 order bumps
  perto(-.3, 8); olha(8, "mostra"); M.camera(P(8, "sobremesa"), [X + .3, 1.95, 4.5], [X + .35, 1.3, 0], { d: .45 });
  M.etiqueta(P(8, "pelo"), P(8, "que") - .04, "3 ORDER BUMPS NO CHECKOUT", "rosa"); M.etiqueta(P(8, "que"), L(9) - .04, "COMPLETAM, NÃO ATRAPALHAM", "verde");
  M.camera(P(8, "que"), [.2, 1.9, 7.2], [1.3, 1.5, .4], { d: .45 }); eu.faz(P(8, "que"), "pensa", "feliz");
  fecha(9, 1, "ORDER BUMPS", "order", "bumps");
  // 3 upsell
  perto(0, 10, 1.7); olha(10, "pensa"); M.etiqueta(P(10, "pagou"), P(10, "oferece") - .04, "DEPOIS QUE PAGOU", "roxo"); M.etiqueta(P(10, "oferece"), L(11) - .04, "+ 1 OU 2 PRODUTOS", "amarelo"); M.confete(P(10, "produtos"), X, TY + 1.0, Z, 30, ["#ffd21f", "#ffffff"], 1.2);
  fecha(11, 0, "UPSELL", "upsell");
  // ===== 12: soma → ticket médio (nota que sobe) =====
  const nota = O.livre(g => { const p = M.placa(.75, 1.05, (c, w, h) => { c.fillStyle = "#fffdf6"; c.fillRect(0, 0, w, h); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .085}px Montserrat`; c.fillText("PEDIDO", w / 2, h * .1); c.font = `${h * .11}px "Noto Color Emoji"`; ["🍔", "🍟🥤🍨", "⭐"].forEach((s, i) => c.fillText(s, w / 2, h * (.27 + i * .17))); c.fillStyle = "#ffd21f"; c.fillRect(w * .06, h * .78, w * .88, h * .17); c.fillStyle = "#14213d"; c.font = `900 ${h * .075}px Montserrat`; c.fillText("TICKET MÉDIO", w / 2, h * .865); }, 360); p.material.side = THREE.DoubleSide; g.add(p); }, X + .95, TY + 1.1, Z + .2);
  nota.rotation.y = -.3; M.pop(nota, P(12, "soma")); M.passo(t => { if (t > P(12, "soma")) nota.position.y = TY + 1.1 + Math.sin(t * 2) * .04; });
  M.camera(L(12), [X + .1, 2.1, 4.8], [X + .5, 1.75, 0], { d: .5 }); eu.gira(L(12), .9).faz(L(12), "aponta", "rindo");
  for (let i = 0; i < 8; i++) { const m = O.moeda({ r: .12 }), t0 = P(12, "junto") + i * .14; M.passo(t => { const u = seg(t, t0, t0 + .45); m.visible = u > 0 && u < 1; m.position.set(X + Math.sin(i * 2.1) * .6, 3.5 - u * 2.1, Z + .1); m.rotation.y = t * 11; }); M.som(t0 + .4, "moeda", .5); }
  M.etiqueta(P(12, "soma"), P(12, "Esse") - .04, "SOMA O QUE SAI JUNTO", "laranja"); M.selo(P(12, "Esse"), F(12) + .25, "TICKET MÉDIO", 265); M.destaca(12, "ticket", "médio"); M.brilha(nota, P(12, "Esse"), .7);
  // ===== 13–14: régua e custo por venda no quadro =====
  rival.vai(L(12), -3.3, 1.0, .8); M.camera(L(13), [-2.4, 2.0, 4.9], [-1.65, 2.35, -2.2], { d: .5 }); eu.gira(L(13), -.4).faz(L(13) + .3, "apontaE", "feliz"); M.etiqueta(P(13, "finalização"), L(14) - .04, "FINALIZAÇÃO: ATÉ 10%", "azul", 1480); M.destaca(13, "dez");
  M.camera(L(14), [-1.2, 2.0, 5.6], [-1.3, 2.3, -2.1], { d: .5 }); M.etiqueta(P(14, "subir"), P(14, "sempre") - .04, "CUSTO POR VENDA PODE SUBIR", "verde", 1480); M.etiqueta(P(14, "sempre"), L(15) - .04, "SEMPRE COM LUCRO", "amarelo", 1480);
  // ===== 15: parabéns =====
  M.camera(tFim, [1.1, 2.3, 9.6], [1.4, 2.0, -.4], { d: .5 }); M.estouro(tFim + .05, P(15, "cliente"), "COMBO!", 330); M.som(tFim, "vitoria"); M.confete(tFim + .05, X, 3, .6, 90); M.confete(tFim + .3, 0, 2.6, 1.0, 70); M.selo(P(15, "cliente") + .1, L(16) - .05, "CLIENTE VALE MAIS", 265); M.destaca(15, "Parabéns", "mais");
  eu.gira(tFim, .2).faz(tFim, "comemora", "rindo"); [rival, f2, f3].forEach((f, i) => f.faz(tFim + i * .07, "comemora", "rindo")); [pLanche, ...bumps, upsell].forEach(o => M.brilha(o, tFim + .1, .5)); M.brilha(quadro, tFim, .4);
  // ===== 16: manda para o amigo =====
  f2.vai(L(16) - .4, 2.4, 2.0, .7).gira(L(16), -1.0); M.camera(L(16), [2.6, 1.8, 6.7], [1.8, 1.5, 1.3], { d: .5 }); eu.gira(L(16), 1.3).faz(L(16), "mostraD", "rindo"); f2.faz(P(16, "amigo"), "acena", "rindo"); M.fala(P(16, "vende"), L(17), f2, "Sou eu!", -1); M.etiqueta(P(16, "Manda"), L(17) - .04, "MANDA PARA AQUELE AMIGO", "laranja", 520); M.emote(P(16, "amigo"), L(17), f2, "😅");
  // ===== 17: CTA =====
  f2.vai(L(17), 3.5, 1.2, .8); M.camera(L(17), [.6, 1.85, 7.2], [1.3, 1.75, 0]); eu.gira(L(17), .1).faz(L(17), "acena", "rindo"); M.etiqueta(P(17, "perfil") - .1, P(17, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(17, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(17, "salva"), M.dur, eu, "🔖"); M.destaca(17, "Segue", "salva"); M.assinatura(P(17, "perder"));
}
