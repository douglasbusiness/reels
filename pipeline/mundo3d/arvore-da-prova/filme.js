// "Você está jogando fora as curtidas dos seus anúncios" (Reels + usar publicação existente + campanha de seguidores, Seleta) — estilo Mundo 3D, cenário neve,
// metáfora: curtidas presas num cadeado dentro do Gerenciador e perfil vazio; objeto montado: árvore da prova (semente, tronco, galhos, frutos)
export const cenario = "neve";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo } = U;
  const VERM = "#ee3148", VERD = "#22b35e", ROSA = "#ee4b86";
  const tPerfil = L(4), tMonta = L(6), tFim = L(17);
  const X = 2.35, Z = .1;   // árvore

  // ===== quadro: o anúncio e o perfil da oferta =====
  const est = t => t < tPerfil ? 0 : t < tMonta ? 1 : t < tFim ? 2 : 3;
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#2f7df6", "#1c3fa0"], ["#5a1022", "#1f0710"], ["#fffdf6", "#eef3fa"], ["#ee4b86", "#7a4df0"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 2 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    const grade = (cheio, t0) => { for (let i = 0; i < 9; i++) { const x = 60 + (i % 3) * 168, y = 300 + Math.floor(i / 3) * 168, k = cheio ? ent(t0 + i * .06) : 1; c.fillStyle = cheio ? "rgba(255,255,255,.9)" : "rgba(255,255,255,.13)"; M.rr(c, x, y, 150, 150, 14); c.fill(); if (cheio) emo(["🎬", "⭐", "❤️"][i % 3], x + 75, y + 80, 74, k); } };
    if (e === 0) { tx("SEU ANÚNCIO", w / 2, 100, 66); emo("🎬", w / 2, 290, 170, ent(.05)); [["❤️", "CURTIDAS", "curtidas"], ["💬", "COMENTÁRIOS", "comentários"], ["👁️", "VISUALIZAÇÕES", "visualizações"]].forEach(([ic, s, p], i) => { const k = ent(P(2, p)); if (k <= 0) return; const y = 480 + i * 120; c.save(); c.translate(w / 2, y); c.scale(k, k); c.fillStyle = "rgba(255,255,255,.95)"; M.rr(c, -(w - 80) / 2, -50, w - 80, 100, 20); c.fill(); c.restore(); emo(ic, 95, y + 4, 52, k); tx(s, 145, y + 3, 40, "#14213d", w - 190, "left"); }); if (t > P(3, "preso")) { emo("🔒", w / 2, 290, 130, ent(P(3, "preso"))); } }
    if (e === 1) { tx("PERFIL DA", w / 2, 100, 66, "#ffb3bf"); tx("OFERTA", w / 2, 180, 72, "#fff"); grade(false); tx("VAZIO", w / 2, 552, 100, "#ffb3bf"); }
    if (e === 2) {
      tx("ÁRVORE", w / 2, 80, 66); tx("DA PROVA", w / 2, 155, 66, VERD); c.strokeStyle = "#c9cfdb"; c.setLineDash([14, 10]); c.lineWidth = 4; c.beginPath(); c.moveTo(40, 205); c.lineTo(w - 40, 205); c.stroke(); c.setLineDash([]);
      [["🌱", "REELS NO PERFIL", 7], ["🪵", "PUBLICAÇÃO EXISTENTE", 9], ["🌿", "VENDAS + SEGUIDORES", 12], ["🍎", "PERFIL DE LOJA", 15]].forEach(([ic, s, li], i) => { const y = 290 + i * 140, k = ent(L(li) + .1); c.fillStyle = "rgba(20,33,61,.07)"; M.rr(c, 30, y - 56, w - 60, 112, 18); c.fill(); if (k <= 0) { tx(String(i + 1), w / 2, y, 56, "#c9cfdb"); return; } emo(ic, 88, y + 4, 60, k); tx(s, 150, y + 3, 44, "#14213d", w - 180, "left"); });
    }
    if (e === 3) { tx("PERFIL COM", w / 2, 100, 66); tx("PROVA!", w / 2, 185, 84, "#ffd21f"); grade(true, tFim + .1); }
  };
  const quadro = O.quadro({ x: -1.75, z: -2.3, w: 2.0, h: 3.1, base: 1.3, cor: ROSA, desenha });

  // ===== Gerenciador, criativo, balões e cadeado =====
  const maq = O.cofreMaquina({ x: 1.55, z: -.3, cor: "#2f7df6", rotulo: "GERENCIADOR" }); maq.rotation.y = -.35; { const p = M.placa(.86, .24, (c, w, h) => { c.fillStyle = "#ffd21f"; M.rr(c, 2, 2, w - 4, h - 4, 16); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText("GERENCIADOR").width > w * .9) c.font = `900 ${--f}px Montserrat`; c.fillText("GERENCIADOR", w / 2, h * .54); }, 400); p.position.set(0, 1.08, .462); maq.add(p); }
  const criativo = O.caixote({ x: .75, y: 0, z: .9, w: .8, h: .55, d: .55, faixa: ROSA, desenho: (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .55}px "Noto Color Emoji"`; c.fillText("🎬", w * .25, h * .55); c.font = `900 ${h * .25}px Montserrat`; c.fillStyle = "#14213d"; c.fillText("CRIATIVO", w * .64, h * .55); } });
  const tSobe = P(1, "Gerenciador");
  M.move(criativo, [{ t: 0, x: .75, y: 0, z: .9, ry: -.3 }, { t: tSobe, x: 1.55, y: 1.75, z: -.3, ry: .4, d: .45 }]); M.some(criativo, tSobe + .5, { som: "pop" });
  const BAL = [["CURTIDAS", "#ff5a7a", 1.0, 2.55, "curtidas"], ["COMENTÁRIOS", "#3aa0ff", 1.75, 3.05, "comentários"], ["VIEWS", "#ffb020", 2.35, 2.45, "visualizações"]].map(([s, cor, x, y, p]) => { const b = O.balao({ x, y, z: -.1, cor, texto: s }); M.pop(b, P(2, p) - .05); return b; });
  const cadeado = O.livre(g => { M.add(M.caixa(.7, .55, .25, .08), "#ffc928", 0, 0, 0, g); const a = M.add(new THREE.TorusGeometry(.24, .06, 8, 18, Math.PI), "#9aa3b2", 0, .27, 0, g); M.add(M.cil(.06, .06, .27, 8), "#14213d", 0, -.02, .13, g).rotation.x = 1.57; }, 1.7, 2.6, .25);
  M.pop(cadeado, P(3, "preso") - .05, { de: "cai" }); M.som(P(3, "preso") + .2, "erro", .6);
  [maq, cadeado, ...BAL].forEach(o => M.some(o, tMonta + .05));

  // ===== elenco =====
  const eu = M.protagonista({ x: -.1, z: .4, gira: .7 });
  const cli = M.figurante(1, { x: -4.2, z: .6, gira: 1.2 }), f2 = M.figurante(0, { x: 5.2, z: 1.0, gira: -1.2 }), f4 = M.figurante(4, { x: -4.6, z: 2.0, gira: .9 });
  [cli, f2, f4].forEach(f => f.faz(0, "parado", "neutro"));

  // ===== 0: gancho =====
  M.pop(quadro, .02, { som: null }); M.pop(maq, .02, { som: "pop" }); M.pop(criativo, .04, { som: null });
  M.camera(0, [-.3, 1.95, 6.4], [.75, 1.45, -.1]); eu.faz(0, "aponta", "bravo").faz(P(0, "fora"), "ombros", "susto");
  M.camada((c, t, { texto, cabe, vida, W }) => { if (t > L(1) - .05) return; const k = vida(t, 0, L(1)); c.save(); c.textAlign = "center"; c.textBaseline = "middle"; [["VOCÊ ESTÁ JOGANDO FORA", 330, "#fff", 84], ["SUAS CURTIDAS", 450, "#ffcf1a", 124]].forEach(([s, y, cor, m]) => { c.save(); c.translate(W / 2, y); c.rotate(-.03); c.scale(k, k); const f = cabe(s, m, 980, 900); texto(s, 0, 7, f, "#101018", "#101018", f * .3, 900); texto(s, 0, 0, f, cor, "#101018", f * .2, 900); c.restore(); }); c.restore(); });
  M.etiqueta(P(0, "curtidas"), L(1) - .03, "CURTIDAS DOS ANÚNCIOS", "rosa", 1180); M.emote(P(0, "fora"), L(1), eu, "🗑️"); M.destaca(0, "curtidas");
  // ===== 1: sobe direto no Gerenciador =====
  M.camera(L(1), [-.5, 2.0, 6.6], [.65, 1.35, .1], { d: .45 }); eu.gira(L(1), 1.0).faz(L(1), "segura", "neutro").faz(tSobe, "aponta", "feliz");
  M.etiqueta(P(1, "criativo"), P(1, "rodar") - .03, "DIRETO NO GERENCIADOR", "azul", 560); M.etiqueta(P(1, "rodar"), L(2) - .03, "COMEÇA A RODAR", "verde", 560);
  M.passo(t => { maq.botao.rotation.z = -2.2 * eo(seg(t, P(1, "rodar"), P(1, "rodar") + .6)); });
  // ===== 2: curtidas, comentários, visualizações =====
  M.camera(L(2), [1.0, 2.3, 6.6], [1.7, 2.2, -.2], { d: .5 }); eu.faz(L(2), "comemora", "rindo"); M.emote(P(2, "curtidas"), L(3), eu, "❤️", { n: 3 });
  M.etiqueta(P(2, "Aparecem"), L(3) - .03, "ENGAJAMENTO!", "verde", 560);
  // ===== 3: preso no anúncio =====
  M.camera(L(3), [.6, 2.2, 5.0], [1.5, 2.1, -.1], { d: .4, tremor: .05 }); eu.faz(P(3, "preso"), "susto", "susto");
  M.etiqueta(P(3, "preso"), P(3, "ninguém") - .03, "PRESO NO ANÚNCIO", "vermelho", 560); M.etiqueta(P(3, "ninguém"), L(4) - .03, "NINGUÉM VÊ NO PERFIL", "cinza", 560); M.destaca(3, "preso");
  // ===== 4: perfil vazio =====
  cli.vai(L(4) - .6, -1.1, -.9, 1.0).gira(L(4) + .4, -.2).faz(P(4, "vazio"), "ombros", "neutro"); M.emote(P(4, "vazio"), L(6), cli, "🤨");
  M.camera(L(4), [-2.9, 2.1, 4.4], [-1.6, 2.2, -1.9], { d: .5 }); eu.gira(L(4), -.6).faz(L(4), "parado", "neutro");
  M.etiqueta(P(4, "Instagram"), P(4, "vazio") - .03, "ENTRA NO INSTAGRAM DA OFERTA", "roxo", 1480); M.etiqueta(P(4, "vazio"), L(5) - .03, "PERFIL VAZIO", "vermelho", 1480); M.destaca(4, "vazio");
  // ===== 5: não passa confiança =====
  const nuv = O.nuvem({ x: -1.1, y: 2.65, z: -.9, e: .85 }); M.pop(nuv, L(5) + .05, { som: "trovao" }); M.some(nuv, L(6) + .1, { som: "pop" });
  cli.gira(L(5), 1.2).faz(L(5), "cruza", "bravo"); M.fala(P(5, "confiança"), L(6), cli, "Será golpe?", 1);
  M.camera(L(5), [-1.9, 1.8, 3.6], [-.9, 1.6, -.6], { d: .4 }); eu.faz(L(5) + .1, "triste", "triste"); M.som(L(5) + .2, "tristeza", .7);
  M.etiqueta(P(5, "não"), L(6) - .03, "SEM CONFIANÇA", "cinza", 560);
  // ===== 6: vamos plantar =====
  M.rebobina(tMonta - .08, .5); cli.vai(tMonta, -2.0, 1.2, .8);
  const terra = O.livre(g => { const m = M.add(M.cil(.75, .95, .28, 16), "#7a5232", 0, .14, 0, g); M.add(M.cil(.66, .7, .06, 16), "#5b3a22", 0, .3, 0, g); }, X, 0, Z);
  M.pop(terra, P(6, "plantar"), { de: "cai" }); M.poeira(P(6, "plantar") + .2, X, .1, Z + .7, "#f3f7fb");
  eu.vai(tMonta, 1.05, .75, .8).gira(tMonta, 1.0).gira(tMonta + .8, .7).faz(tMonta + .75, "aponta", "rindo"); M.camera(tMonta, [1.4, 2.6, 9.8], [2.0, 1.6, .3], { corta: true });
  M.etiqueta(P(6, "árvore"), P(6, "quatro") - .03, "ÁRVORE DA PROVA", "verde"); M.etiqueta(P(6, "quatro"), L(7) - .05, "4 PARTES", "roxo"); M.emote(P(6, "quatro"), L(7), eu, "🌳");
  // ===== peças da árvore =====
  const plaq = (s, cor, w = .9, h = .3) => M.placa(w, h, (c, a, b) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, a - 6, b - 6, 14); c.fill(); c.lineWidth = 7; c.strokeStyle = cor; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; let f = b * .46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > a * .88) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, a / 2, b * .55); }, 420);
  const semente = O.livre(g => { M.add(M.cil(.03, .04, .45, 6), "#3f9b5a", 0, .52, 0, g); const a = M.add(M.bola(.12, 1), "#56b848", -.1, .74, 0, g); a.scale.set(1.4, .6, .8); const b = M.add(M.bola(.12, 1), "#56b848", .1, .7, 0, g); b.scale.set(1.4, .6, .8); const p = plaq("REELS NO PERFIL", VERD, .95, .3); p.position.set(0, .3, .99); p.rotation.x = -.35; g.add(p); }, X, 0, Z);
  const tronco = O.livre(g => { M.add(M.cil(.17, .26, 2.0, 9), "#8a5a34", 0, 1.3, 0, g); const p = plaq("PUBLICAÇÃO EXISTENTE", "#ff7a1a", .95, .3); p.position.set(0, 1.05, .3); g.add(p); }, X, 0, Z);
  const galhos = O.livre(g => { [-1, 1].forEach(s => { const r = M.add(M.cil(.07, .11, 1.05, 7), "#8a5a34", s * .42, 2.05, 0, g); r.rotation.z = -s * .95; }); const a = plaq("VENDAS", "#2f7df6", .75, .28); a.position.set(-.85, 2.5, .2); g.add(a); const b = plaq("SEGUIDORES", ROSA, .85, .28); b.position.set(.86, 2.5, .2); g.add(b); }, X, 0, Z);
  const copa = O.livre(g => { [[0, 3.05, 0, .85], [-.7, 2.75, -.1, .6], [.72, 2.78, -.1, .62], [0, 2.6, -.35, .7]].forEach(([x, y, z, r]) => M.add(M.bola(r, 1), "#3fa34d", x, y, z, g)); const p = plaq("PERFIL DE LOJA", "#e0a800", .95, .3); p.position.set(0, 3.35, .82); g.add(p); }, X, 0, Z - .25);
  const frutos = [[-.55, 2.95, .45], [.4, 3.1, .62], [-.1, 2.6, .6], [.75, 2.55, .45], [-.8, 2.5, .3], [.15, 3.6, .45]].map(([x, y, z], i) => { const f = O.livre(g => { M.add(M.bola(.11, 1), i % 3 === 1 ? "#ffd21f" : "#e8323f", 0, 0, 0, g); M.add(M.cil(.012, .012, .08, 4), "#5b3a22", 0, .12, 0, g); }, X + x, y, Z + z); return f; });
  const PEC = [[semente, 7], [tronco, 9], [galhos, 12], [copa, 15]];
  PEC.forEach(([o, li]) => { const t = L(li) + .12; M.pop(o, t, { de: "cai" }); M.poeira(t + .2, X, .1, Z + .6, "#f3f7fb", 12); M.brilha(o, L(li + (li === 12 ? 2 : 1)) + .05, .75); });
  frutos.forEach((f, i) => M.pop(f, [P(15, "logo"), P(15, "destaque"), P(15, "feedbacks"), P(15, "clientes"), P(15, "stories"), P(15, "dia")][i]));
  const perto = (li, y, alvoY) => M.camera(L(li), [X - .5, y, Z + 8.6], [X - .3, alvoY, Z + .2], { d: .5 });
  const plano = li => M.camera(L(li), [1.3, 2.6, 10.6], [2.0, 1.75, .3], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li); M.selo(L(li) + .2, F(li) + .24, s, 265); M.destaca(li, ...pal); eu.gira(L(li), .3).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta") => eu.gira(L(li), 1.0).faz(L(li), pose, "feliz");
  // 1 semente
  perto(7, 1.5, .9); olha(7); M.etiqueta(P(7, "criativo"), P(7, "perfil") - .04, "CADA CRIATIVO VIRA UM REELS", "verde"); M.etiqueta(P(7, "perfil"), L(8) - .04, "NO PERFIL DA OFERTA", "rosa"); M.emote(P(7, "Reels"), L(8), eu, "🎬");
  fecha(8, 0, "SEMENTE", "semente");
  // 2 tronco
  perto(9, 1.9, 1.4); olha(9, "pensa"); M.etiqueta(P(9, "anúncio"), P(9, "publicação") - .04, "NA HORA DE CRIAR O ANÚNCIO", "azul"); M.etiqueta(P(9, "publicação"), L(10) - .04, "USAR PUBLICAÇÃO EXISTENTE", "laranja"); M.destaca(9, "publicação", "existente");
  M.camera(L(10), [X - 1.3, 2.3, Z + 7.8], [X - .5, 1.6, Z + .2], { d: .45 }); eu.faz(L(10), "mostra", "rindo"); M.etiqueta(P(10, "curtidas"), P(10, "isso") - .04, "CURTIDAS FICAM NO POST", "rosa"); M.etiqueta(P(10, "isso"), L(11) - .04, "AJUDA A BAIXAR O CPM", "verde"); M.emote(P(10, "curtidas"), P(10, "isso"), eu, "❤️", { n: 3 });
  fecha(11, 1, "TRONCO", "tronco");
  // 3 galhos
  perto(12, 2.6, 2.3); olha(12); M.etiqueta(P(12, "mesmo"), P(12, "vendas") - .04, "MESMO POST, MESMA CONTA", "roxo"); M.etiqueta(P(12, "vendas"), L(13) - .04, "VENDAS + SEGUIDORES", "azul"); M.destaca(12, "vendas", "seguidores");
  M.camera(L(13), [X + .3, 2.8, Z + 8.0], [X + .1, 2.2, Z + .2], { d: .45 }); eu.faz(L(13), "pensa", "feliz"); M.etiqueta(P(13, "dez"), P(13, "criativo") - .04, "COMEÇA COM R$ 10 POR DIA", "verde"); M.etiqueta(P(13, "criativo"), L(14) - .04, "CRIATIVO NOVO ENTRA NELA", "rosa"); M.destaca(13, "dez");
  const mo = O.moeda({ r: .15 }), tm = P(13, "dez"); M.passo(t => { const u = seg(t, tm, tm + .55); mo.visible = u > 0 && u < 1.0 && t < L(14); mo.position.set(X + .86, 3.6 - u * .75, Z + .35); mo.rotation.y = t * 10; }); M.som(tm + .5, "moeda", .7);
  fecha(14, 0, "GALHOS", "galhos");
  // 4 frutos
  f2.vai(L(15), 3.9, 1.2, .9); perto(15, 3.0, 2.8); M.camera(P(15, "feedbacks"), [X - .1, 2.6, Z + 9.2], [X - .1, 2.1, Z + .3], { d: .45 }); olha(15); M.etiqueta(P(15, "loja"), P(15, "logo") - .04, "PERFIL COM CARA DE LOJA", "amarelo"); M.etiqueta(P(15, "logo"), P(15, "stories") - .04, "LOGO + DESTAQUE DE FEEDBACKS", "laranja"); M.etiqueta(P(15, "stories"), L(16) - .04, "STORIES TODO DIA", "rosa"); f2.faz(P(15, "feedbacks"), "acena", "rindo"); M.emote(P(15, "feedbacks"), L(16), f2, "⭐");
  fecha(16, 1, "FRUTOS", "frutos");
  // ===== 17: parabéns =====
  cli.vai(tFim - .3, 1.3, 1.9, .9); M.camera(tFim, [1.0, 2.9, 11.6], [1.6, 1.8, .2], { d: .5 }); M.estouro(tFim + .05, P(17, "prova"), "DEU FRUTO!", 330); M.som(tFim, "vitoria"); M.confete(tFim + .05, X, 3.4, Z + .6, 90); M.confete(tFim + .3, .4, 2.6, 1.6, 70); M.selo(P(17, "prova") + .1, L(18) - .05, "ÁRVORE DA PROVA", 265); M.destaca(17, "Parabéns", "prova");
  eu.gira(tFim, .3).faz(tFim, "comemora", "rindo"); [cli, f2].forEach((f, i) => f.faz(tFim + i * .1, "comemora", "rindo")); PEC.forEach(([o]) => M.brilha(o, tFim + .1, .5)); M.brilha(quadro, tFim, .4);
  // ===== 18: manda para o amigo =====
  f4.vai(L(18) - .6, -.3, 2.7, .8).gira(L(18), .9); M.camera(L(18), [-.1, 1.9, 8.0], [.6, 1.4, 2.1], { d: .5 }); eu.gira(L(18), -.9).faz(L(18), "mostra", "rindo"); f4.faz(P(18, "amigo"), "susto", "susto").faz(P(18, "abandonado"), "acena", "rindo"); M.fala(P(18, "abandonado"), L(19), f4, "Sou eu!", -1); M.etiqueta(P(18, "Manda"), L(19) - .04, "MANDA PARA AQUELE AMIGO", "laranja", 520); M.emote(P(18, "amigo"), L(19), f4, "😅");
  // ===== 19: CTA =====
  f4.vai(L(19), -2.6, 2.4, .8); M.camera(L(19), [.4, 1.9, 6.7], [.8, 1.45, 1.6]); eu.gira(L(19), .2).faz(L(19), "acena", "rindo"); M.etiqueta(P(19, "perfil") - .1, P(19, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(19, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(19, "salva"), M.dur, eu, "🔖"); M.destaca(19, "Segue", "salva"); M.assinatura(P(19, "perder"));
}
