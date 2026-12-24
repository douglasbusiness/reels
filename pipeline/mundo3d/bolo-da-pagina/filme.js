// "Bolo da página de vendas" — modelo de página do case de quase R$ 100 mil (Heitor Nogueira, skill mecanismo-unico-oferta):
// headline = frase de concepção (quantidade + formato + mecanismo + resultado) → mockup tangível (produto em caixa, capas dos
// bônus, páginas ao fundo) → "veja na prática" com páginas reais em carrossel → seção do mecanismo + "ideal para você" →
// resumo da entrega + 4 a 6 bônus → preço. Imagens sempre comprimidas. "Ninguém compra a oferta que não entende."
// Estilo Mundo 3D, cenário noite, metáfora: bolo de 5 andares com a cereja no topo.
export const cenario = "noite";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp } = U;

  // ===== quadro =====
  const AND = [["📰", "HEADLINE", "#ee4b86", 5, 6], ["📦", "MOCKUP", "#8a5a2b", 7, 8], ["👀", "VEJA NA PRÁTICA", "#e0a800", 9, 10], ["⚙️", "MECANISMO", "#2f7df6", 11, 12], ["🎁", "OFERTA", "#7a4df0", 13, 14]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(16)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#4b4f5c", "#22252e"], ["#5a1022", "#1f0710"], ["#e08a00", "#9a4b00"], ["#7a4df0", "#3a1f95"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 4 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { if (k <= 0) return; c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("PÁGINA", w / 2, 100, 90); tx("SÓ DE TEXTO", w / 2, 200, 80, "#ffd21f"); const k = ent(P(0, "texto")); for (let i = 0; i < 8; i++) { c.fillStyle = "rgba(255,255,255,.55)"; if (k > 0) { M.rr(c, 70, 300 + i * 52, (w - 140) * (i % 3 === 2 ? .6 : 1) * Math.min(1, k), 22, 10); c.fill(); } } const q = ent(P(0, "entende")); cx(110, 730, w - 220, 0.1, "#fff", null, 0); emo("😵", w / 2, 790, 0, 0); if (q > 0) { cx(90, 610, w - 180, 140, "#ee3148", "#fff", q); if (q > .4) tx("NÃO ENTENDE", w / 2, 682, 62, "#fff"); } }
    if (e === 1) { tx("O CLIQUE", w / 2, 100, 90); tx("CHEGOU…", w / 2, 200, 80, "#9ff7c1"); emo("🖱️", w / 2, 380, 150, ent(L(1) + .1)); const q = ent(P(1, "embora")); emo("👋", w / 2, 560, 150, q); if (q > .4) tx("E FOI EMBORA", w / 2, 720, 62, "#ff9aa8"); }
    if (e === 2) { tx("A CULPA É", w / 2, 100, 84); tx("DE QUEM?", w / 2, 200, 84, "#fff4b0"); const a = ent(P(2, "criativo")), b = ent(P(2, "algoritmo")); cx(50, 300, w - 100, 150, "#fff", null, a); if (a > .4) tx("🎬 CRIATIVO?", w / 2, 378, 64, "#9a4b00"); cx(50, 500, w - 100, 150, "#fff", null, b); if (b > .4) tx("🤖 ALGORITMO?", w / 2, 578, 64, "#9a4b00"); }
    if (e === 3) { tx("NINGUÉM COMPRA", w / 2, 110, 66); tx("O QUE NÃO", w / 2, 210, 84, "#ffd21f"); tx("ENTENDE", w / 2, 310, 100, "#ffd21f"); emo("🤷", w / 2, 560, 220, ent(P(3, "entende"))); }
    if (e === 4) { tx("BOLO DA PÁGINA", w / 2, 80, 56); AND.forEach(([em, s, cor, li], i) => { const y = 140 + i * 128, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 108, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(92, y + 54); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 32, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-14, 1); c.lineTo(-4, 12); c.lineTo(15, -11); c.stroke(); c.restore(); tx(s, 142, y + 57, 46, "#14213d", w - 200, "left"); } else tx(i + 1 + "", 92, y + 57, 48, "#b9c5d8"); });
      const k = back(seg(t, L(15) + .1, L(15) + .4)); if (k > 0) { emo("🍒", w / 2 - 150, 820, 70, k); tx("IMAGENS LEVES", w / 2 + 40, 822, 44, "#d42f3c", w - 260); } }
    if (e === 5) { emo("🎂", w / 2, 280, 250, ent(L(16), .35)); if (!M.modoCapa) { tx("MOSTRA", w / 2, 560, 120); tx("E VENDE", w / 2, 680, 110, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: 1.6, z: -2.5, w: 2.1, h: 2.95, base: 1.45, cor: "#7a4df0", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.35, z: .2, gira: -.3 });
  const f1 = M.figurante(0, { x: -4.6, z: 1.3, gira: 1.57 }), f2 = M.figurante(1, { x: 5.4, z: -1.3, gira: -.8 }), f3 = M.figurante(2, { x: 5.0, z: -.2, gira: -.7 }), f4 = M.figurante(4, { x: -3.6, z: -1.7, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  // ===== a página só de texto =====
  const XV = -1.55, ZV = .4;
  const pag = O.livre(g => { [-1, 1].forEach(s => M.add(M.cil(.03, .03, .5, 6), "#4b5568", s * .4, .25, 0, g)); M.add(M.caixa(1.2, 1.75, .06, .03), "#f6f8fc", 0, 1.35, 0, g);
    const p = M.placa(1.1, 1.65, () => { }, 300); p.position.set(0, 1.35, .035); g.add(p); M.passo(t => { if (!g.visible) return; const sc = seg(t, P(1, "rola"), P(1, "embora")) * 300; p.redesenha((c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const y = 30 + i * 34 - sc; if (y < 10 || y > h - 20) continue; c.fillStyle = "#b9c0cc"; M.rr(c, 26, y, (w - 52) * (i % 4 === 3 ? .55 : 1), 14, 6); c.fill(); } c.fillStyle = "#14213d"; c.font = "900 44px Montserrat"; c.textAlign = "center"; if (sc < 30) c.fillText("BLÁ BLÁ BLÁ", w / 2, 20 + 26); }); }); }, XV, 0, ZV);
  M.pop(pag, .02); M.some(pag, L(4) + .2);
  const cur = O.cursor({ x: XV + .9, y: 2.6, z: ZV + .2, e: .5 }); M.pop(cur, L(1)); M.some(cur, P(1, "embora") + .3);
  M.passo(t => { const u = eo(seg(t, L(1), P(1, "chega") + .3)); cur.position.set(lerp(XV + 1.4, XV + .2, u), lerp(2.9, 1.7, u), ZV + .2); });

  // ===== 0: só texto =====
  M.camera(0, [-1.2, 2.05, 6.9], [-1.0, 1.6, .2]); M.selo(.03, P(0, "entende") - .05, "PÁGINA SÓ DE TEXTO", 452);
  eu.faz(0, "apontaE", "neutro").faz(P(0, "entende"), "ombros", "neutro"); M.etiqueta(P(0, "entende") - .1, L(1) - .05, "NÃO ENTENDE O QUE RECEBE", "vermelho"); M.emote(P(0, "texto"), L(1), eu, "😵"); M.destaca(0, "texto");
  // ===== 1: clique chega e vai embora =====
  M.camera(L(1), [-1.3, 2.0, 7.4], [-1.2, 1.45, .4], { d: .5 }); eu.vai(L(1), -.25, 1.1, .5).gira(L(1) + .5, -.8);
  f1.vai(L(1), -.85, 1.6, .9).gira(L(1) + .9, 3.14).faz(P(1, "rola"), "pensa", "neutro"); M.emote(P(1, "rola"), P(1, "embora"), f1, "🥱"); f1.gira(P(1, "embora") - .1, -1.57).vai(P(1, "embora"), -5.5, 1.4, 1.4);
  M.etiqueta(P(1, "clique") - .1, P(1, "rola") - .05, "O CLIQUE CHEGOU", "verde"); M.etiqueta(P(1, "rola"), P(1, "embora") - .05, "ROLOU A PÁGINA…", "cinza"); M.etiqueta(P(1, "embora"), L(2) - .05, "FOI EMBORA", "vermelho"); M.som(P(1, "embora"), "tristeza", .6);
  // ===== 2: culpa o criativo ou o algoritmo =====
  M.camera(L(2), [-.2, 2.2, 6.3], [1.3, 2.5, -1.9], { d: .45 }); eu.gira(L(2), .7).faz(L(2), "cruza", "bravo"); M.fala(P(2, "algoritmo"), L(3) - .05, eu, "É o algoritmo!", 1); M.emote(P(2, "culpa"), P(2, "algoritmo"), eu, "😤");
  M.etiqueta(P(2, "culpa") - .1, L(3) - .05, "CULPA DO CRIATIVO?", "laranja");
  // ===== 3: ninguém compra o que não entende =====
  M.rebobina(L(3) - .1, .55); M.camera(L(3), [.4, 2.4, 5.6], [1.5, 2.6, -2.2], { d: .45 }); eu.faz(L(3), "pensa", "neutro").faz(P(3, "entende"), "aponta", "feliz");
  M.selo(P(3, "ninguém"), L(4) - .05, "NÃO ENTENDE, NÃO COMPRA", 1150); M.destaca(3, "entende");

  // ===== o bolo =====
  const X = 2.75, Z = .35, HA = .4;
  const prato = O.livre(g => { M.add(M.cil(1.05, 1.0, .06, 28), "#e9edf5", 0, .03, 0, g); M.add(M.cil(.12, .2, .0, 8), "#e9edf5", 0, 0, 0, g); }, X, 0, Z);
  M.pop(prato, P(4, "bolo") - .1, { de: "cai" });
  const rot = (em, s, cor) => (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 16); c.fill(); c.strokeStyle = cor; c.lineWidth = 8; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .6}px "Noto Color Emoji"`; c.fillText(em, h * .55, h * .55); let f = h * .46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - h * 1.3) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, w / 2 + h * .3, h * .56); };
  const CORB = ["#ff8fb1", "#8a5a2b", "#ffd36b", "#7fc4ff", "#b79cff"];
  const andares = AND.map(([em, s, cor, li, lf], i) => { const r = .92 - i * .12, y0 = .06 + i * HA; const g = O.livre(g => { M.add(M.cil(r, r, HA - .04, 28), CORB[i], 0, (HA - .04) / 2, 0, g); M.add(M.cil(r + .03, r + .03, .07, 28), "#fffaf0", 0, HA - .05, 0, g); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; M.add(M.bola(.06, 1), "#fffaf0", Math.cos(a) * (r + .01), HA - .1, Math.sin(a) * (r + .01), g); }
      const p = M.placa(Math.min(1.25, r * 1.75), .24, rot(em, s, cor), 520); p.position.set(0, HA * .45, r + .02); g.add(p); }, X, y0, Z);
    const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, y0 + .1, Z + .6, "#ffe3ef", 10); M.brilha(g, L(lf) + .05, .75); return g; });
  const cereja = O.livre(g => { M.add(M.bola(.16, 2), "#d42f3c", 0, .16, 0, g); const s = M.add(M.cil(.015, .015, .22, 5), "#3c8f3c", .04, .38, 0, g); s.rotation.z = -.3; }, X, .06 + 5 * HA, Z);
  M.pop(cereja, P(15, "cereja") - .05, { de: "cai" }); M.brilha(cereja, P(15, "comprima"), .8);

  // objetos de apoio (do lado direito do bolo)
  const XA = X + 1.25, ZA = .9;
  const caixaP = O.livre(g => { M.add(M.caixa(.5, .5, .5, .04), "#ff7a1a", 0, .25, 0, g); M.add(M.caixa(.08, .52, .52, .01), "#ffd21f", 0, .25, 0, g); const p = M.placa(.42, .2, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 2, 2, w - 4, h - 4, 10); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .45}px Montserrat`; c.fillText("PRODUTO", w / 2, h * .55); }, 300); p.position.set(0, .32, .26); g.add(p); }, XA, 0, ZA);
  const capa = (cor, em, dx) => O.livre(g => { M.add(M.caixa(.34, .46, .05, .02), cor, 0, .23, 0, g); const p = M.placa(.3, .42, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .4}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; c.font = `900 ${h * .14}px Montserrat`; c.fillText("BÔNUS", w / 2, h * .82); }, 260); p.position.set(0, .23, .03); g.add(p); }, XA + dx, .5, ZA - .1);
  const c1 = capa("#2f7df6", "📘", -.2), c2 = capa("#22b35e", "📗", .2);
  M.pop(caixaP, P(7, "caixa") - .1, { de: "cai" }); M.pop(c1, P(7, "capas")); M.pop(c2, P(7, "bônus")); [caixaP, c1, c2].forEach(g => M.some(g, L(9) + .1));
  // carrossel de páginas reais
  const folhas = [0, 1, 2].map(i => O.livre(g => { M.add(M.caixa(.36, .5, .01, .004), "#ffffff", 0, 0, 0, g); const p = M.placa(.32, .46, (c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.fillStyle = ["#ee4b86", "#2f7df6", "#22b35e"][i]; c.fillRect(10, 10, w - 20, h * .3); c.font = `${h * .2}px "Noto Color Emoji"`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(["✏️", "🧩", "✂️"][i], w / 2, h * .25); c.fillStyle = "#b9c0cc"; for (let k = 0; k < 5; k++) c.fillRect(14, h * .48 + k * h * .09, (w - 28) * (k % 2 ? .7 : 1), h * .04); }, 240); p.position.z = .02; g.add(p); }, XA, 1.1, ZA));
  folhas.forEach((g, i) => { M.pop(g, P(9, "páginas") - .4 + i * .12); M.some(g, L(11)); M.passo(t => { const a = t * 1.6 + i * 2.094; g.position.set(XA - .1 + Math.sin(a) * .45, 1.15 + Math.sin(a * 2) * .05, ZA + Math.cos(a) * .3); g.rotation.y = 0; }); });
  // engrenagem do mecanismo
  const eng = O.livre(g => { M.add(M.cil(.32, .32, .1, 18), "#2f7df6", 0, 0, 0, g).rotation.x = 1.57; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283, d = M.add(M.caixa(.12, .12, .1, .02), "#2f7df6", Math.cos(a) * .36, Math.sin(a) * .36, 0, g); d.rotation.z = a; } M.add(M.cil(.1, .1, .12, 12), "#fff", 0, 0, 0, g).rotation.x = 1.57; }, X + .8, 1.7, Z + .55);
  M.pop(eng, P(11, "mecanismo") - .1); M.some(eng, L(13)); M.passo(t => { eng.rotation.z = -t * 2; });
  // etiqueta de preço
  const preco = O.livre(g => { M.add(M.caixa(.6, .34, .04, .03), "#ffd21f", 0, 0, 0, g); const p = M.placa(.56, .3, (c, w, h) => { c.fillStyle = "#ffd21f"; c.fillRect(0, 0, w, h); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .5}px Montserrat`; c.fillText("PREÇO", w / 2, h * .55); }, 300); p.position.z = .025; g.add(p); }, X + .75, 2.15, Z + .6);
  M.pop(preco, P(13, "preço") - .05); M.some(preco, L(15)); M.passo(t => { preco.rotation.z = Math.sin(t * 3) * .12; });

  // ===== 4: vamos montar =====
  M.camera(L(4), [1.2, 2.1, 7.6], [1.6, 2.0, -.6], { d: .5 }); eu.vai(L(4), 1.45, 1.1, .9).gira(L(4), 1.2).gira(L(4) + .9, .55).faz(L(4) + .85, "aponta", "rindo");
  M.etiqueta(P(4, "bolo") - .1, P(4, "cinco") - .05, "O BOLO DA PÁGINA DE VENDAS", "rosa"); M.etiqueta(P(4, "cinco"), P(4, "case") - .05, "5 ANDARES", "amarelo"); M.etiqueta(P(4, "case") - .05, L(5) - .05, "CASE DE QUASE R$ 100 MIL", "verde"); M.emote(P(4, "bolo"), L(5), eu, "🎂");
  const plano = t => M.camera(t, [2.6, 1.9, 8.2], [2.75, .6, .2], { d: .5 });
  const perto = (i, t) => M.camera(t, [X + .3, 1.15 + i * .4, 6.6], [X + .2, i * .4 - .2, Z], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 headline
  perto(0, L(5)); eu.faz(L(5), "aponta", "neutro"); M.etiqueta(P(5, "frase") - .1, P(5, "quantidade") - .05, "FRASE DE CONCEPÇÃO", "rosa"); M.etiqueta(P(5, "quantidade"), P(5, "mecanismo") - .05, "QUANTIDADE + FORMATO", "azul"); M.etiqueta(P(5, "mecanismo"), L(6) - .05, "+ MECANISMO + RESULTADO", "verde"); M.emote(P(5, "headline"), P(5, "frase"), eu, "📰");
  fecha(6, 0, "O ANDAR DA HEADLINE", "headline");
  // 2 mockup
  perto(1, L(7)); eu.faz(L(7), "mostra", "neutro"); M.camera(P(7, "caixa") - .1, [XA + .1, 1.2, 4.6], [XA - .1, .55, ZA], { d: .45 });
  M.etiqueta(P(7, "pegar") - .3, P(7, "caixa") - .05, "DÁ PARA PEGAR", "laranja"); M.etiqueta(P(7, "caixa"), P(7, "páginas") - .05, "PRODUTO EM CAIXA + BÔNUS", "laranja"); M.etiqueta(P(7, "páginas"), L(8) - .05, "PÁGINAS AO FUNDO", "cinza");
  fecha(8, 1, "O ANDAR DO MOCKUP", "mockup");
  // 3 veja na prática
  perto(2, L(9)); eu.faz(L(9), "aponta", "neutro"); M.camera(P(9, "páginas") - .2, [XA, 1.6, 4.9], [XA - .1, 1.05, ZA], { d: .45 });
  M.etiqueta(P(9, "prática") - .1, P(9, "páginas") - .05, "O QUE A PESSOA RECEBE", "amarelo"); M.etiqueta(P(9, "páginas"), L(10) - .05, "PÁGINAS DE VERDADE", "verde"); M.emote(P(9, "carrossel"), L(10), eu, "👀");
  fecha(10, 0, "O ANDAR DO VEJA NA PRÁTICA", "prática");
  // 4 mecanismo
  perto(3, L(11)); eu.faz(L(11), "pensa", "neutro"); M.etiqueta(P(11, "mecanismo") - .1, P(11, "para") - .05, "COMO FUNCIONA", "azul"); M.etiqueta(P(11, "para"), L(12) - .05, "PARA QUEM É IDEAL", "roxo"); M.emote(P(11, "mecanismo"), L(12), eu, "⚙️");
  fecha(12, 1, "O ANDAR DO MECANISMO", "mecanismo");
  // 5 oferta
  perto(4, L(13)); eu.faz(L(13), "mostra", "neutro"); M.etiqueta(P(13, "resumo") - .1, P(13, "bônus") - .05, "RESUMO DA ENTREGA", "roxo"); M.etiqueta(P(13, "bônus"), P(13, "só") - .05, "4 A 6 BÔNUS", "verde"); M.etiqueta(P(13, "só"), L(14) - .05, "SÓ ENTÃO O PREÇO", "amarelo"); M.emote(P(13, "bônus"), L(14), eu, "🎁");
  fecha(14, 0, "O ANDAR DA OFERTA", "oferta");
  // ===== 15: cereja =====
  M.camera(L(15), [X + .2, 2.7, 5.6], [X, 2.1, Z], { d: .45 }); eu.faz(L(15), "aponta", "rindo"); M.selo(P(15, "cereja") + .1, P(15, "comprima") - .05, "A CEREJA DO BOLO", 452);
  M.etiqueta(P(15, "comprima") - .1, P(15, "página") - .05, "COMPRIMA AS IMAGENS", "vermelho"); M.etiqueta(P(15, "página"), L(16) - .05, "PÁGINA RÁPIDA", "verde"); M.emote(P(15, "lenta"), L(16), eu, "⚡"); M.destaca(15, "cereja");
  // ===== 16: parabéns =====
  M.camera(L(16), [2.4, 2.3, 10.0], [2.5, 1.6, -.4], { d: .5 }); M.estouro(L(16) + .05, P(16, "página") + .1, "MOSTRA E VENDE!", 330); M.som(L(16), "vitoria"); M.confete(L(16) + .05, X, 2.8, .6, 90); M.confete(L(16) + .3, .9, 2.6, .6, 70);
  M.selo(P(16, "página") + .12, L(17) - .05, "PÁGINA QUE MOSTRA", 452); M.destaca(16, "Parabéns", "mostra");
  f3.vai(L(16) - .3, 4.2, 1.2, .9).gira(L(16) + .6, -1.2); f4.vai(L(16) - .2, .2, -.6, 1.0).gira(L(16) + .8, .5);
  eu.gira(L(16), .2).faz(L(16), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(16) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(16), .4); andares.forEach((g, i) => M.brilha(g, L(16) + .2 + i * .08, .5)); M.brilha(cereja, L(16) + .6, .5);
  // ===== 17: amigo =====
  M.camera(L(17), [.3, 1.75, 5.6], [1.0, 1.5, .6], { d: .45 }); eu.vai(L(17) - .3, .8, 1.3, .5).gira(L(17), .9).faz(L(17) + .1, "aponta", "rindo"); M.etiqueta(P(17, "amigo") - .1, L(18) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(17, "texto"), L(18), eu, "😅"); M.destaca(17, "amigo");
  // ===== 18: CTA =====
  M.camera(L(18), [1.0, 1.85, 7.0], [1.4, 1.6, .6]); eu.gira(L(18), .1).faz(L(18), "acena", "rindo"); M.etiqueta(P(18, "perfil") - .1, P(18, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(18, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(18, "salva"), M.dur, eu, "🔖"); M.destaca(18, "Segue", "salva"); M.assinatura(P(18, "perder"));
}
