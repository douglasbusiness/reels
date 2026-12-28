// "Balão do link" — notícia: Threads mudou o ranking do feed (anúncio de 18/12/2026; explicação de Mustafa Lokhandwala;
// reportagens de 20 a 22/12): a chance de alguém abrir o link conta logo no começo da escolha dos posts; filtro de links de golpe
// e páginas enganosas melhorou; Threads não disse quanto de alcance a mais. Dicas: motivo para clicar, parte do valor no post,
// link direto, comparar cliques nos insights por 4 semanas.
// Estilo Mundo 3D, cenário parque, metáfora: balão de ar quente montado peça por peça (cesto, balão, fogo, bandeira).
export const cenario = "parque";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back } = U;

  // ===== quadro =====
  const PEC = [["🧺", "MOTIVO PARA CLICAR", "#ff7a1a", 6], ["🎈", "PARTE DO VALOR NO POST", "#ee4b86", 8], ["🔥", "LINK DIRETO", "#e0a800", 10], ["🚩", "MEDIR 4 SEMANAS", "#22b35e", 12]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(5), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#2f7df6", "#173f8a"], ["#2f7df6", "#173f8a"], ["#0f9a5e", "#0d5f7d"], ["#0f9a5e", "#0d5f7d"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 5 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("LINK NO", w / 2, 100, 100); tx("THREADS", w / 2, 220, 110, "#ffd21f"); const k = ent(P(0, "alcance") - .1); if (k > 0) { c.save(); c.translate(w / 2, 400); c.scale(k, k); tx("+ ALCANCE", 0, 0, 100, "#9ff7c1"); c.restore(); } emo("🔗", w / 2, 680, 170, ent(.2)); }
    if (e === 1) { tx("18/12", w / 2, 120, 130, "#ffd21f"); tx("FEED MUDOU", w / 2, 260, 90); emo("📢", w / 2, 540, 200, ent(L(1) + .1)); }
    if (e === 2) { tx("ABRIU O LINK?", w / 2, 110, 84); tx("CONTA NO", w / 2, 230, 90, "#ffd21f"); tx("COMEÇO", w / 2, 340, 100, "#ffd21f"); emo("👆", w / 2, 600, 200, ent(L(2) + .1)); }
    if (e === 3) { tx("FILTRO DE", w / 2, 110, 100); tx("GOLPE", w / 2, 230, 120, "#ffd21f"); emo("🛡️", w / 2, 520, 220, ent(L(3) + .1)); }
    if (e === 4) { tx("QUANTO", w / 2, 110, 110, "#ff9aa8"); tx("A MAIS?", w / 2, 230, 110, "#ff9aa8"); emo("❓", w / 2, 620, 200, ent(L(4) + .1)); }
    if (e === 5) { tx("BALÃO DO LINK", w / 2, 80, 62); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 6) { if (!M.modoCapa) { tx("🎈 DIRETO PARA", w / 2, 110, 84); tx("A OFERTA", w / 2, 225, 110, "#ffd21f"); } else emo("🎈", w / 2, 190, 170, 1); }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#2f7df6", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(1, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(3, { x: 5.9, z: -1.6, gira: -.8 }), f3 = M.figurante(0, { x: 5.4, z: -.4, gira: -.7 }), f4 = M.figurante(4, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = .9, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);

  // ===== 0–4: a notícia =====
  const lk = cartao("#2f7df6", "🔗", "POST COM LINK", XA - .3, 1.0), up = cartao("#22b35e", "📈", "MAIS ALCANCE?", XA + .3, 1.0);
  M.pop(lk, P(0, "link") - .1); M.pop(up, P(0, "alcance") - .1); [lk, up].forEach(g => M.some(g, L(1) + .05));
  const cal = cartao("#7a4df0", "📢", "18 DE DEZEMBRO", XA, 1.0); M.pop(cal, P(1, "dezoito") - .1); M.some(cal, L(2) + .05);
  const ab = cartao("#22b35e", "👆", "CHANCE DE ABRIR", XA - .3, 1.0), co = cartao("#ff7a1a", "🏁", "CONTA NO COMEÇO", XA + .3, 1.0);
  M.pop(ab, P(2, "abrir") - .1); M.pop(co, P(2, "começo") - .1); [ab, co].forEach(g => M.some(g, L(3) + .05));
  const fil = cartao("#2f7df6", "🛡️", "FILTRO DE GOLPE", XA - .3, 1.0), con = cartao("#22b35e", "✅", "MAIS LINKS", XA + .3, 1.0);
  M.pop(fil, P(3, "filtro") - .1); M.pop(con, P(3, "confiança") - .1); [fil, con].forEach(g => M.some(g, L(4) + .05));
  const qt = cartao("#ee3148", "❓", "QUANTO A MAIS?", XA, 1.0); M.pop(qt, P(4, "quanto") - .1); M.some(qt, L(5));
  const nuv = O.nuvem({ x: -.6, y: 2.45, z: .5, e: .7 }); M.pop(nuv, L(4), { som: "trovao" }); M.some(nuv, L(5) + .2, { som: "pop" });

  M.camera(0, [-1.0, 2.4, 9.2], [-.9, 2.05, .2]); M.selo(.03, P(0, "alcance") - .05, "LINK NO THREADS", 215);
  eu.faz(0, "apontaE", "feliz").faz(P(0, "alcance"), "comemora", "rindo"); M.etiqueta(P(0, "alcance") - .05, L(1) - .05, "MAIS ALCANCE, NÃO MENOS", "verde"); M.emote(P(0, "menos"), L(1), eu, "😮"); M.destaca(0, "alcance");
  M.camera(L(1), [-1.3, 2.0, 6.6], [-1.2, 1.4, ZA - .4], { d: .45 }); eu.faz(L(1), "mostra", "neutro");
  M.etiqueta(L(1) + .05, L(2) - .05, "O FEED DO THREADS MUDOU", "azul"); M.destaca(1, "dezoito", "dezembro");
  M.camera(L(2), [-.6, 2.3, 6.6], [-.6, 2.1, 0], { d: .45 }); eu.faz(L(2), "aponta", "feliz").faz(P(2, "começo"), "mostraD", "rindo");
  M.etiqueta(L(2) + .05, P(2, "começo") - .05, "VÃO ABRIR SEU LINK?", "verde"); M.etiqueta(P(2, "começo"), L(3) - .05, "ISSO CONTA LOGO NO COMEÇO", "laranja"); M.emote(P(2, "começo"), L(3), eu, "👆"); M.destaca(2, "começo");
  M.camera(L(3), [-1.3, 2.0, 6.4], [-1.2, 1.4, ZA - .4], { d: .45 }); eu.faz(L(3), "cruza", "feliz");
  M.etiqueta(L(3) + .05, P(3, "confiança") - .05, "MENOS LINK DE GOLPE", "azul"); M.etiqueta(P(3, "confiança"), L(4) - .05, "MAIS CONFIANÇA PARA MOSTRAR LINKS", "verde"); M.destaca(3, "golpe");
  M.camera(L(4), [-.4, 1.8, 5.4], [-.5, 1.7, .2], { d: .4, tremor: .04 }); eu.faz(L(4), "ombros", "neutro"); M.som(P(4, "quanto"), "erro", .5); M.etiqueta(P(4, "atenção") - .05, L(5) - .05, "SEM NÚMERO DE QUANTO A MAIS", "vermelho"); M.emote(P(4, "quanto"), L(5), eu, "🤷"); M.destaca(4, "atenção");

  // ===== o balão (num grupo que sobe no final) =====
  const X = 2.7, Z = .4;
  const nave = M.grupo(X, 0, Z);
  const peca = (f, y = 0) => { const g = M.grupo(0, y, 0, nave); f(g); return g; };
  const base = O.livre(g => { M.add(M.cil(.75, .8, .12, 18), "#c9d1dc", 0, .06, 0, g); }, X, 0, Z); M.pop(base, P(5, "balão") - .1, { de: "cai" });
  // 1 cesto
  const cesto = peca(g => { M.add(M.caixa(1.0, .7, 1.0, .08), "#b9783e", 0, .5, 0, g); M.add(M.caixa(1.08, .12, 1.08, .05), "#8a5530", 0, .87, 0, g); for (let i = 0; i < 3; i++) M.add(M.caixa(1.02, .04, 1.02, .02), "#d89a5b", 0, .3 + i * .18, 0, g); const p = M.placa(1.25, .24, plaq("🧺 MOTIVO PARA CLICAR", "#ff7a1a"), 520); p.position.set(0, .55, .56); g.add(p); });
  // 2 balão + cordas
  const balao = peca(g => { const b = M.add(M.bola(1.05, 3), M.mat("#ee4b86", { liso: true }), 0, 0, 0, g); b.scale.y = 1.12; [0, 1, 2, 3, 4, 5].forEach(i => { const f = M.add(M.bola(1.06, 3), M.mat(i % 2 ? "#ffd21f" : "#ffffff", { liso: true }), 0, 0, 0, g); f.scale.set(.18, 1.13, 1.0); f.rotation.y = i * Math.PI / 6; f.visible = i % 2 === 0; });
    M.add(M.cil(.32, .22, .3, 12), "#d13a72", 0, -1.2, 0, g); [[-.45, -.45], [.45, -.45], [-.45, .45], [.45, .45]].forEach(([a, b2]) => { const r = M.add(M.cil(.012, .012, 1.4, 4), "#5b3a22", a * .7, -1.85, b2 * .7, g); r.rotation.z = a * .12; r.rotation.x = -b2 * .12; });
    const p = M.placa(1.35, .24, plaq("🎈 PARTE DO VALOR NO POST", "#ee4b86"), 520); p.position.set(0, -.05, 1.12); g.add(p); }, 3.5);
  // 3 fogo
  const fogo = peca(g => { M.add(M.cil(.12, .14, .25, 10), "#59616e", 0, 0, 0, g); const a = M.add(M.cone(.17, .5, 10), new M.THREE.MeshBasicMaterial({ color: "#ff8a1a" }), 0, .38, 0, g); const b = M.add(M.cone(.09, .32, 10), new M.THREE.MeshBasicMaterial({ color: "#ffe14a" }), 0, .3, 0, g); a.castShadow = b.castShadow = false; M.passo(t => { const k = 1 + Math.sin(t * 23) * .12; a.scale.set(1, k, 1); b.scale.set(1, 2 - k, 1); }); const p = M.placa(.9, .22, plaq("🔥 LINK DIRETO", "#e0a800"), 520); p.position.set(0, -.22, .62); g.add(p); }, 1.45);
  // 4 bandeira
  const band = peca(g => { M.add(M.cil(.025, .025, .9, 6), "#2b3040", 0, .45, 0, g); const p = M.placa(.62, .38, (c, w, h) => { c.fillStyle = "#22b35e"; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, h * .5); c.lineTo(0, h); c.closePath(); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .45}px "Noto Color Emoji"`; c.fillText("📊", w * .36, h * .5); }, 300); p.position.set(.31, .7, 0); g.add(p); const q = M.placa(1.2, .22, plaq("🚩 MEDIR 4 SEMANAS", "#22b35e"), 520); q.position.set(0, .2, .7); g.add(q); }, 4.65);
  M.pop(cesto, L(6) + .12, { de: "cai" }); M.poeira(L(6) + .32, X, .2, Z + .6, "#ffffff", 12); M.brilha(cesto, L(7) + .05, .75);
  M.pop(balao, L(8) + .12, { de: "cai" }); M.brilha(balao, L(9) + .05, .75);
  M.pop(fogo, L(10) + .12, { de: "cai" }); M.brilha(fogo, L(11) + .05, .75);
  M.pop(band, L(12) + .12, { de: "cai" }); M.brilha(band, L(13) + .05, .75);
  M.som(L(13) + .1, "tcharam", .5);
  M.move(nave, [{ t: 0, y: 0 }, { t: L(14) + .2, y: .9, d: 2.2 }]);
  const PECAS = [cesto, balao, fogo, band];

  // ===== apoio =====
  const fr = cartao("#ff7a1a", "💬", "1 FRASE", XA - .3, 1.0), cl = cartao("#22b35e", "👉", "POR QUE CLICAR", XA + .3, 1.0);
  M.pop(fr, P(6, "frase") - .1); M.pop(cl, P(6, "clicar") - .1); [fr, cl].forEach(g => M.some(g, L(8)));
  const nu = cartao("#2f7df6", "🔢", "UM NÚMERO", XA - .3, 1.0), di = cartao("#ee4b86", "💡", "UMA DICA", XA + .3, 1.0);
  M.pop(nu, P(8, "número") - .1); M.pop(di, P(8, "dica") - .1); [nu, di].forEach(g => M.some(g, L(10)));
  const enc = cartao("#ee3148", "⛔", "SEM ENCURTADOR", XA - .3, 1.0), red = cartao("#ee3148", "🔀", "SEM REDIRECIONAR", XA + .3, 1.0);
  M.pop(enc, P(10, "encurtador") - .1); M.pop(red, P(10, "redirecionamento") - .1); [enc, red].forEach(g => M.some(g, L(12)));
  const ins = cartao("#7a4df0", "📊", "CLIQUES NOS INSIGHTS", XA - .3, 1.0), cmp = cartao("#22b35e", "⚖️", "COM X SEM LINK", XA + .3, 1.0);
  M.pop(ins, P(12, "cliques") - .1); M.pop(cmp, P(12, "compare") - .1); [ins, cmp].forEach(g => M.some(g, L(14)));

  // ===== 5: vamos montar =====
  M.camera(L(5), [1.6, 2.7, 9.8], [2.2, 2.5, -.2], { d: .5 }); eu.vai(L(5), 1.0, 1.8, .9).gira(L(5), 1.2).gira(L(5) + .9, .55).faz(L(5) + .85, "aponta", "rindo");
  M.etiqueta(P(5, "balão") - .1, P(5, "quatro") - .05, "O BALÃO DO LINK", "rosa"); M.etiqueta(P(5, "quatro"), L(6) - .05, "4 PEÇAS", "amarelo"); M.emote(P(5, "balão"), L(6), eu, "🎈");
  const plano = t => M.camera(t, [2.3, 2.9, 10.6], [2.5, 2.6, .3], { d: .5 });
  const perto = (y, t, lado = 1, dz = 4.6) => M.camera(t, [X + .7 * lado, y + .3, Z + dz], [X, y - .2, Z], { d: .45 });
  const apoio = (t, y = 1.0, dz = 4.8) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { corta: true });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 cesto
  perto(.8, L(6), 1); eu.faz(L(6), "aponta", "neutro"); apoio(P(6, "frase") - .2);
  M.etiqueta(P(6, "cesto") - .1, P(6, "frase") - .1, "O CESTO", "laranja"); M.etiqueta(P(6, "frase") - .1, L(7) - .05, "POR QUE VALE CLICAR?", "laranja"); M.emote(P(6, "clicar") - .2, L(7), eu, "👉");
  fecha(7, 0, "O MOTIVO", "motivo");
  // 2 balão
  perto(3.3, L(8), -1, 8.2); eu.faz(L(8), "mostra", "neutro"); apoio(P(8, "número") - .25);
  M.etiqueta(P(8, "balão") - .1, P(8, "número") - .1, "O BALÃO", "rosa"); M.etiqueta(P(8, "número") - .1, L(9) - .05, "ENTREGUE UM POUCO NO POST", "rosa"); M.emote(P(8, "dica"), L(9), eu, "💡");
  fecha(9, 1, "O GOSTINHO", "gostinho");
  // 3 fogo
  perto(1.8, L(10), 1, 5.4); eu.faz(L(10), "pensa", "neutro"); apoio(P(10, "encurtador") - .25);
  M.etiqueta(P(10, "fogo") - .1, P(10, "encurtador") - .1, "O FOGO: LINK DIRETO", "amarelo"); M.etiqueta(P(10, "encurtador") - .1, L(11) - .05, "SEM DESVIO NO CAMINHO", "vermelho"); M.emote(P(10, "direto"), L(11), eu, "🔥");
  fecha(11, 0, "O CAMINHO", "caminho");
  // 4 bandeira
  M.camera(L(12), [X - .7, 5.7, Z + 7.2], [X, 4.7, Z], { d: .45 }); eu.faz(L(12), "aponta", "neutro"); apoio(P(12, "compare") - .25);
  M.etiqueta(P(12, "bandeira") - .1, P(12, "compare") - .1, "A BANDEIRA", "verde"); M.etiqueta(P(12, "compare") - .1, L(13) - .05, "4 SEMANAS: COM LINK X SEM LINK", "verde"); M.emote(P(12, "quatro"), L(13), eu, "📊"); M.destaca(12, "cliques");
  fecha(13, 1, "A MEDIDA", "medida");
  // ===== 14: parabéns =====
  M.camera(L(14), [2.0, 3.2, 12.0], [2.3, 2.9, -.2], { d: .5 }); M.estouro(L(14) + .05, P(14, "balão") + .1, "SUBIU!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 5.2, .6, 90); M.confete(L(14) + .3, .3, 2.6, .8, 70);
  M.selo(P(14, "oferta") - .5, L(15) - .05, "BALÃO MONTADO", 452); M.destaca(14, "Parabéns", "oferta");
  f3.vai(L(14) - .3, 4.8, 1.6, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); PECAS.forEach((g, i) => M.brilha(g, L(14) + .2 + i * .08, .5));
  // ===== 15: amigo =====
  M.camera(L(15), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(15) - .4, -.5, 1.4, .6).gira(L(15), .1).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(15, "medo"), L(16), eu, "😅"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva"); M.assinatura(P(16, "perder"));
}
