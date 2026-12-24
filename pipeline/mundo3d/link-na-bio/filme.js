// "Link na bio não derruba o alcance" — notícia de 18/12/2026 (Adam Mosseri, Threads; fonte: Power Ads, 23/12/2026)
// Fatos usados: não existe lista secreta de palavras que o Instagram segura (inclui "link na bio" e "promoção");
// escrita disfarçada não ajuda e deixa a mensagem difícil; o que derruba é o post tão promocional que ninguém tem motivo
// para ver ou interagir; promover de um jeito que as pessoas queiram assistir, interagir e mandar para amigos.
// Estilo Mundo 3D, cenário cidade, metáfora: carrinho de pipoca que atrai gente, montado peça por peça.
export const cenario = "cidade";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp } = U;

  // ===== quadro (conta a história) =====
  const est = t => { let e = 0; [L(1), L(2), L(4), L(6), L(9), L(18)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1b6fe0", "#123c8f"], ["#7a4df0", "#3a1f95"], ["#0f9a5e", "#0d5f7d"], ["#5a1022", "#1f0710"], ["#4b4f5c", "#22252e"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 5 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { if (k <= 0) return; c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("LINK NA BIO", w / 2, 110, 90, "#ffd21f"); tx("DERRUBA O ALCANCE?", w / 2, 210, 56); emo("📉", w / 2, 450, 200, ent(P(0, "derrubar"))); const q = ent(P(0, "alcance")); cx(90, 620, w - 180, 140, "#ee3148", "#fff", q); if (q > .4) tx("MEDO", w / 2, 693, 80, "#fff"); }
    if (e === 1) { tx("NOTÍCIA · 18/12", w / 2, 95, 58, "#ffd21f"); emo("🧵", w / 2, 290, 170, ent(L(1) + .1)); tx("ADAM MOSSERI", w / 2, 480, 72); tx("CHEFE DO INSTAGRAM", w / 2, 570, 50, "#d9ccff"); const q = ent(P(1, "Threads")); cx(110, 650, w - 220, 120, "#fff", null, q); if (q > .4) tx("NO THREADS", w / 2, 712, 60, "#3a1f95"); }
    if (e === 2) { tx("LISTA SECRETA", w / 2, 100, 74); tx("DE PALAVRAS?", w / 2, 190, 62); emo("📜", w / 2, 400, 200, ent(P(2, "lista"))); const q = ent(P(2, "não")); if (q > 0) { c.save(); c.translate(w / 2, 400); c.scale(q, q); c.strokeStyle = "#ee3148"; c.lineWidth = 26; c.lineCap = "round"; c.beginPath(); c.moveTo(-150, -150); c.lineTo(150, 150); c.moveTo(150, -150); c.lineTo(-150, 150); c.stroke(); c.restore(); } cx(70, 610, w - 140, 150, "#fff", null, q); if (q > .4) tx("NÃO EXISTE", w / 2, 688, 82, "#0f6a4a"); }
    if (e === 3) { tx("ESCRITA", w / 2, 100, 84); tx("DISFARÇADA", w / 2, 200, 84, "#ff9aa8"); const s = "L1NK N4 B1O", n = Math.floor(s.length * seg(t, P(4, "disfarçado"), P(4, "disfarçado") + .9)); cx(50, 300, w - 100, 160, "#fff", null, ent(P(4, "escreve"))); if (t > P(4, "escreve") + .1) tx(s.slice(0, n), w / 2, 383, 76, "#14213d"); emo("❓", w / 2, 610, 170, ent(L(5) + .2)); if (t > P(5, "difícil")) tx("DIFÍCIL DE ENTENDER", w / 2, 760, 50, "#ff9aa8"); }
    if (e === 4) { tx("O QUE DERRUBA", w / 2, 100, 70); tx("O ALCANCE", w / 2, 190, 70, "#ffd21f"); emo("💲", w / 2, 410, 190, ent(P(7, "promocional"))); const q = ent(P(7, "ninguém")); cx(60, 600, w - 120, 170, "#ee3148", "#fff", q); if (q > .4) { tx("NINGUÉM VÊ", w / 2, 660, 64, "#fff"); tx("NINGUÉM INTERAGE", w / 2, 730, 46, "#fff"); } }
    if (e === 5) { tx("CARRINHO QUE ATRAI", w / 2, 95, 52); [["ASSISTIR", "#ee4b86", 10], ["INTERAÇÃO", "#2f7df6", 12], ["COMPARTILHAR", "#ff7a1a", 14], ["CLAREZA", "#7a4df0", 16]].forEach(([s, cor, li], i) => { const y = 175 + i * 150, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 125, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(96, y + 62); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -11); c.stroke(); c.restore(); tx(s, 150, y + 65, 52, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 96, y + 65, 52, "#b9c5d8"); }); }
    if (e === 6) { emo("🍿", w / 2, 300, 260, ent(L(18), .35)); if (!M.modoCapa) { tx("ATRAI", w / 2, 580, 120); tx("GENTE", w / 2, 700, 110, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: 1.6, z: -2.5, w: 2.1, h: 2.95, base: 1.45, cor: "#ee4b86", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: 0, gira: .3 });
  const f1 = M.figurante(0, { x: -4.6, z: -.5, gira: 1.57 }), f2 = M.figurante(1, { x: 5.2, z: -1.2, gira: -.8 }), f3 = M.figurante(2, { x: 4.6, z: -.2, gira: -.7 }), f4 = M.figurante(3, { x: -3.6, z: -1.6, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  // ===== 0: medo do link na bio =====
  M.camera(0, [-.9, 1.85, 5.6], [.55, 1.75, -.6]); M.pop(quadro, .02);
  M.selo(.03, P(0, "derrubar") - .05, "LINK NA BIO?", 452);
  eu.faz(0, "pensa", "neutro").faz(P(0, "derrubar"), "susto", "susto"); M.emote(P(0, "escrever"), L(1), eu, "😰");
  M.etiqueta(P(0, "derrubar"), L(1) - .05, "MEDO DE PERDER ALCANCE", "vermelho"); M.destaca(0, "link", "bio");
  // ===== 1: notícia =====
  M.camera(L(1), [-.2, 2.2, 6.3], [1.25, 2.55, -1.8], { d: .5 }); M.clarao(L(1)); eu.gira(L(1), .8).faz(L(1), "apontaE", "feliz").faz(P(1, "Mosseri"), "aponta", "neutro");
  M.etiqueta(L(1) + .05, P(1, "chefe") - .05, "NOTÍCIA DE 18/12", "roxo"); M.etiqueta(P(1, "chefe"), L(2) - .05, "O CHEFE DO INSTAGRAM", "azul");
  // ===== 2: não existe lista secreta =====
  M.camera(L(2), [.4, 2.4, 5.6], [1.5, 2.6, -2.2], { d: .45 }); eu.faz(L(2), "mostra", "neutro").faz(P(2, "não"), "comemora", "rindo");
  M.selo(P(2, "lista"), L(3) - .05, "NÃO EXISTE LISTA SECRETA", 452); M.destaca(2, "não", "existe");
  // ===== 3: nem link na bio, nem promoção (balões libertados) =====
  const B = [["LINK NA BIO", "#3aa0ff", -1.05, 2.3, P(3, "link")], ["PROMOÇÃO", "#ffb020", -.15, 2.9, P(3, "promoção")]].map(([s, cor, x, y, t0]) => { const b = O.balao({ x, y, z: .7, cor, texto: s }); M.pop(b, t0 - .05); M.passo(t => { if (t > L(4) - .4) b.position.y = y + eo(seg(t, L(4) - .4, L(4) + .8)) * 3.5; }); M.some(b, L(4) + .8); return b; });
  M.camera(L(3), [-.9, 2.1, 6.4], [-.55, 2.1, .4], { d: .45 }); eu.gira(L(3), -.4).faz(L(3), "acena", "rindo"); M.etiqueta(L(3) + .05, L(4) - .05, "PODE FALAR", "verde"); M.emote(P(3, "promoção"), L(4), eu, "😄"); M.destaca(3, "promoção");
  // ===== 4–5: escrita disfarçada =====
  M.camera(L(4), [-.3, 2.1, 6.3], [1.25, 2.4, -1.8], { d: .5 }); eu.gira(L(4), .7).faz(L(4), "pensa", "neutro").faz(P(4, "número"), "apontaE", "neutro");
  M.etiqueta(P(4, "disfarçado") - .1, L(5) - .05, "NÚMERO NO LUGAR DA LETRA", "laranja"); M.emote(P(4, "disfarçado"), L(5), eu, "🤫");
  M.camera(L(5), [.2, 1.75, 4.6], [.05, 1.5, 0], { d: .4 }); eu.gira(L(5), .1).faz(L(5), "ombros", "neutro").faz(P(5, "difícil"), "cruza", "bravo");
  M.etiqueta(P(5, "ajuda"), P(5, "deixa") - .05, "NÃO AJUDA EM NADA", "vermelho"); M.etiqueta(P(5, "deixa"), L(6) - .05, "MENSAGEM DIFÍCIL", "cinza"); M.som(P(5, "ajuda"), "erro", .6); M.destaca(5, "nada");
  // ===== 6: rebobina =====
  M.rebobina(L(6) - .1, .55); M.camera(L(6), [-1.3, 1.9, 5.4], [-.7, 1.5, .2], { d: .45 }); eu.gira(L(6), -.6).faz(L(6), "pensa", "neutro"); M.etiqueta(L(6) + .05, L(7) - .05, "O VERDADEIRO VILÃO", "roxo"); M.emote(P(6, "outra"), L(7), eu, "🧐");
  // ===== 7–8: o carrinho só de preço que ninguém visita =====
  const XV = -1.55, ZV = .4;
  const velho = O.livre(g => { M.add(M.caixa(1.3, .8, .75, .05), "#8b93a5", 0, .6, 0, g); [-1, 1].forEach(s => { M.add(M.cil(.18, .18, .08, 14), "#2b3040", s * .45, .18, .4, g).rotation.x = 1.57; }); [-1, 1].forEach(s => M.add(M.cil(.03, .03, 1.1, 6), "#4b5568", s * .55, 1.5, 0, g));
    const p = M.placa(1.5, .75, (c, w, h) => { c.fillStyle = "#ee3148"; M.rr(c, 4, 4, w - 8, h - 8, 18); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#fff"; let f = h * .38; c.font = `900 ${f}px Montserrat`; while (c.measureText("PROMOÇÃO!").width > w * .86) c.font = `900 ${--f}px Montserrat`; c.fillText("PROMOÇÃO!", w / 2, h * .36); f = h * .22; c.font = `900 ${f}px Montserrat`; while (c.measureText("SÓ PREÇO · COMPRE JÁ").width > w * .86) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#ffd21f"; c.fillText("SÓ PREÇO · COMPRE JÁ", w / 2, h * .74); }, 500); p.position.set(0, 2.15, .06); g.add(p); }, XV, 0, ZV);
  M.pop(velho, L(7) + .05, { de: "cai" }); M.poeira(L(7) + .25, XV, .1, ZV + .5); M.some(velho, L(9) + .2);
  M.camera(L(7), [-1.3, 2.1, 7.9], [-1.25, 1.5, .4], { d: .5 }); eu.vai(L(7), -.35, 1.1, .6).gira(L(7) + .6, -.9).faz(L(7) + .6, "apontaE", "neutro");
  f1.vai(P(7, "ninguém") - 1.4, -.45, -.7, 2.0).faz(P(7, "ninguém"), "parado", "neutro"); M.emote(P(7, "ninguém"), L(9), f1, "😴");
  M.etiqueta(P(7, "promocional") - .1, P(7, "ninguém") - .05, "POST SÓ DE PREÇO", "laranja"); M.etiqueta(P(7, "ninguém"), L(8) - .05, "NINGUÉM PARA", "vermelho");
  const nuv = O.nuvem({ x: XV, y: 3.1, z: ZV, e: .9 }); M.pop(nuv, L(8), { som: "trovao" }); M.some(nuv, L(9) + .1, { som: "pop" });
  M.camera(L(8), [-1.3, 2.0, 7.2], [-1.35, 1.7, .3], { d: .4 }); eu.faz(L(8), "triste", "triste"); M.som(L(8) + .1, "tristeza", .7);
  M.selo(L(8) + .15, F(8) + .2, "O POST QUE NINGUÉM VÊ", 452); M.destaca(8, "ninguém", "vê"); M.brilha(velho, L(8) + .1, .6);

  // ===== o carrinho que atrai gente =====
  const X = 2.75, Z = .35;
  const rot = (em, s, cor) => (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 16); c.fill(); c.strokeStyle = cor; c.lineWidth = 8; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .6}px "Noto Color Emoji"`; c.fillText(em, h * .55, h * .55); let f = h * .46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - h * 1.3) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, w / 2 + h * .3, h * .56); };
  // 1. base com rodas (assistir)
  const p1 = O.livre(g => { M.add(M.caixa(1.45, .6, .8, .06), "#ee4b86", 0, .5, 0, g); M.add(M.caixa(1.52, .07, .86, .03), "#fff", 0, .82, 0, g); [-1, 1].forEach(s => { M.add(M.cil(.2, .2, .08, 16), "#2b3040", s * .5, .2, .42, g).rotation.x = 1.57; M.add(M.cil(.07, .07, .1, 10), "#d6dbe6", s * .5, .2, .46, g).rotation.x = 1.57; }); const p = M.placa(1.15, .3, rot("👀", "ASSISTIR", "#ee4b86"), 520); p.position.set(0, .52, .41); g.add(p); }, X, 0, Z);
  // 2. vitrine de pipoca (interação)
  const p2 = O.livre(g => { [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => M.add(M.cil(.03, .03, .75, 6), "#d6dbe6", a * .62, 1.22, b * .32, g)); M.add(M.caixa(1.3, .08, .7, .02), "#2f7df6", 0, .87, 0, g); for (let i = 0; i < 26; i++) M.add(M.bola(.07 + (i % 3) * .015, 1), i % 5 ? "#fff3c4" : "#ffd21f", -.5 + (i % 7) * .17, 1.22 + Math.floor(i / 7) * .08, -.2 + (i % 3) * .2, g); const p = M.placa(1.15, .3, rot("💬", "INTERAÇÃO", "#2f7df6"), 520); p.position.set(0, 1.04, .36); g.add(p); }, X, 0, Z);
  // 3. toldo listrado (compartilhar)
  const p3 = O.livre(g => { const t = M.add(M.caixa(1.7, .1, 1.0, .03), "#ff7a1a", 0, 1.62, 0, g); const p = M.placa(1.7, .34, (c, w, h) => { for (let i = 0; i < 10; i++) { c.fillStyle = i % 2 ? "#ff7a1a" : "#fff"; c.fillRect(i * w / 10, 0, w / 10 + 1, h * .55); c.beginPath(); c.arc(i * w / 10 + w / 20, h * .55, w / 20, 0, Math.PI); c.fill(); } rot("📤", "COMPARTILHAR", "#ff7a1a")(c, w, h * 0); c.fillStyle = "#fff"; M.rr(c, w * .14, h * .12, w * .72, h * .46, 12); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .28}px Montserrat`; c.fillStyle = "#14213d"; c.fillText("📤 COMPARTILHAR", w / 2, h * .36); }, 600); p.position.set(0, 1.42, .51); g.add(p); }, X, 0, Z);
  // 4. letreiro (clareza)
  const p4 = O.livre(g => { [-1, 1].forEach(s => M.add(M.cil(.025, .025, .3, 6), "#4b5568", s * .5, 1.78, 0, g)); M.add(M.caixa(1.5, .4, .08, .04), "#7a4df0", 0, 2.1, 0, g); const p = M.placa(1.4, .32, rot("🔗", "LINK NA BIO", "#7a4df0"), 560); p.position.set(0, 2.1, .05); g.add(p); }, X, 0, Z);
  const PC = [[p1, 10], [p2, 12], [p3, 14], [p4, 16]];
  PC.forEach(([g, li], i) => { const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, .15 + i * .4, Z + .5, "#f1e4c6", 10); M.brilha(g, L(li + 1) + .05, .75); });

  // ===== 9: vamos montar =====
  M.camera(L(9), [1.2, 2.1, 7.6], [1.6, 2.0, -.6], { d: .5 }); eu.vai(L(9), 1.5, 1.05, .9).gira(L(9), 1.2).gira(L(9) + .9, .55).faz(L(9) + .85, "aponta", "rindo");
  M.etiqueta(P(9, "carrinho") - .1, P(9, "quatro") - .05, "O CARRINHO QUE ATRAI GENTE", "verde"); M.etiqueta(P(9, "quatro"), L(10) - .05, "4 PEÇAS", "amarelo"); M.emote(P(9, "atrai"), L(10), eu, "🍿");
  const plano = t => M.camera(t, [2.45, 1.95, 7.5], [2.55, .95, .2], { d: .5 });
  const perto = (i, t) => M.camera(t, [X + .3, 1.25 + i * .3, 6.1], [X, .65 + i * .38, Z], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 assistir
  perto(0, L(10)); eu.faz(L(10), "aponta", "neutro"); M.etiqueta(P(10, "assistir") - .1, P(10, "não") - .05, "DÁ VONTADE DE ASSISTIR", "rosa"); M.etiqueta(P(10, "não"), L(11) - .05, "NÃO SÓ PREÇO", "vermelho"); M.emote(P(10, "assistir"), L(11), eu, "👀");
  fecha(11, 0, "A PEÇA DO ASSISTIR", "assistir");
  // 2 interação
  perto(1, L(12)); eu.faz(L(12), "pensa", "neutro"); M.etiqueta(P(12, "motivo") - .1, L(13) - .05, "UM MOTIVO PARA COMENTAR", "azul"); M.emote(P(12, "comentar"), L(13), eu, "💬");
  f3.vai(P(12, "comentar"), 3.9, .9, .8).gira(P(12, "comentar") + .8, -1.2).faz(P(12, "reagir"), "acena", "rindo");
  fecha(13, 1, "A PEÇA DA INTERAÇÃO", "interação");
  // 3 compartilhar
  perto(2, L(14)); eu.faz(L(14), "aponta", "neutro"); M.etiqueta(P(14, "mandar") - .1, L(15) - .05, "MANDAR PARA UM AMIGO", "laranja"); M.emote(P(14, "amigo"), L(15), eu, "📤");
  f2.vai(P(14, "mandar"), 4.3, 1.2, .9).gira(P(14, "mandar") + .9, -1.3).faz(P(14, "amigo"), "comemora", "rindo");
  fecha(15, 0, "A PEÇA DO COMPARTILHAR", "compartilhar");
  // 4 clareza
  perto(3, L(16)); eu.faz(L(16), "mostra", "neutro"); M.etiqueta(P(16, "claro") - .1, P(16, "diga") - .05, "ESCREVA CLARO", "roxo"); M.etiqueta(P(16, "diga"), L(17) - .05, "ONDE ESTÁ O LINK E O QUE TEM", "verde"); M.emote(P(16, "link"), L(17), eu, "🔗");
  fecha(17, 1, "A PEÇA DA CLAREZA", "clareza");
  // ===== 18: parabéns, o carrinho atrai gente =====
  M.camera(L(18), [2.2, 2.3, 10.0], [2.4, 1.7, -.4], { d: .5 }); M.estouro(L(18) + .05, P(18, "promove") + .1, "ATRAI GENTE!", 330); M.som(L(18), "vitoria"); M.confete(L(18) + .05, X, 2.6, .6, 90); M.confete(L(18) + .3, .8, 2.6, .6, 70);
  M.selo(P(18, "promove") + .12, L(19) - .05, "SEM PALAVRA PROIBIDA", 452); M.destaca(18, "Parabéns");
  f1.vai(L(18) - .2, 3.5, 1.6, 1.0).gira(L(18) + .8, -.9); f4.vai(L(18), 1.9, -.8, 1.0).gira(L(18) + 1, .4);
  eu.gira(L(18), .2).faz(L(18), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(18) + .9 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(18), .4); PC.forEach(([g], i) => M.brilha(g, L(18) + .2 + i * .1, .5));
  // ===== 19: amigo =====
  M.camera(L(19), [.1, 1.75, 5.4], [1.0, 1.5, .4], { d: .45 }); eu.vai(L(19) - .3, .35, 1.1, .5).gira(L(19), .9).faz(L(19) + .1, "aponta", "rindo"); M.etiqueta(P(19, "amigo") - .1, L(20) - .05, "MANDA PARA QUEM POSTA", "verde"); M.emote(P(19, "número"), L(20), eu, "😅"); M.destaca(19, "amigo");
  // ===== 20: CTA =====
  M.camera(L(20), [.9, 1.85, 7.0], [1.4, 1.7, .3]); eu.gira(L(20), .1).faz(L(20), "acena", "rindo"); M.etiqueta(P(20, "perfil") - .1, P(20, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(20, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(20, "salva"), M.dur, eu, "🔖"); M.destaca(20, "Segue", "salva"); M.assinatura(P(20, "perder"));
}
