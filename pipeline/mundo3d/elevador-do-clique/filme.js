// "Elevador do clique" — explicação didática (diagnóstico do funil, passo 2 da Seleta): CTR ok (> 2%) e custo por visualização
// da página alto → criativo chama atenção mas não leva ao clique, ou página lenta (testar carregamento). Sempre pela média de
// ≥ 3 campanhas. Referência das aulas: abaixo de R$ 2 para produto de R$ 97; em produto de ~R$ 20, R$ 1,50 já é caro.
// Imagens comprimidas (case da página). Teste sempre em campanha nova.
// Estilo Mundo 3D, cenário noite, metáfora: elevador montado peça por peça (poço, botão, cabine, motor).
export const cenario = "noite";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back } = U;

  // ===== quadro =====
  const PEC = [["🏗️", "MÉDIA DE 3 CAMPANHAS", "#7a4df0", 5], ["🔘", "CTR ACIMA DE 2%", "#2f7df6", 7], ["🛗", "VISUALIZAÇÃO X TICKET", "#22b35e", 9], ["⚙️", "PÁGINA RÁPIDA", "#ff7a1a", 11]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#5a1022", "#1f0710"], ["#2f7df6", "#173f8a"], ["#5a1022", "#1f0710"], ["#5b6476", "#2b3040"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 4 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("CLIQUE SEM", w / 2, 100, 100); tx("PÁGINA?", w / 2, 220, 110, "#ffd21f"); emo("👻", w / 2, 520, 200, ent(.2)); }
    if (e === 1) { tx("CTR", w / 2, 110, 120); tx("ÓTIMO?", w / 2, 230, 110, "#ffd21f"); emo("🤩", w / 2, 510, 210, ent(L(1) + .1)); }
    if (e === 2) { tx("VISUALIZAÇÃO", w / 2, 110, 90, "#ff9aa8"); tx("CARA", w / 2, 230, 120, "#ff9aa8"); emo("💸", w / 2, 500, 210, ent(L(2) + .1)); }
    if (e === 3) { tx("PRESO NO", w / 2, 110, 100); tx("MEIO", w / 2, 230, 120, "#ffd21f"); emo("🚧", w / 2, 500, 210, ent(L(3) + .1)); }
    if (e === 4) { tx("ELEVADOR DO CLIQUE", w / 2, 80, 56); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 5) { if (!M.modoCapa) { tx("🛗 CHEGOU NA", w / 2, 110, 90); tx("PÁGINA", w / 2, 225, 120, "#ffd21f"); } else emo("🛗", w / 2, 190, 170, 1); }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#7a4df0", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(0, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(4, { x: 6.6, z: -1.6, gira: -.8 }), f3 = M.figurante(3, { x: 6.2, z: -.2, gira: -.7 }), f4 = M.figurante(1, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = 1.0, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);

  // ===== 0–3: o erro =====
  const clq = cartao("#2f7df6", "👆", "CLICOU", XA - .3, 1.0), sum = cartao("#5b6476", "👻", "SUMIU", XA + .3, 1.0);
  M.pop(clq, P(0, "clique") - .1); M.pop(sum, P(0, "some") - .1); [clq, sum].forEach(g => M.some(g, L(1) + .05));
  const ctr = cartao("#22b35e", "📈", "CTR ACIMA DE 2%", XA, 1.0); M.pop(ctr, P(1, "dois") - .1); M.some(ctr, L(2) + .05);
  const vis = cartao("#ee3148", "💸", "VISUALIZAÇÃO CARA", XA - .3, 1.0), sv = cartao("#5b6476", "🚫", "SEM VENDA", XA + .3, 1.0);
  M.pop(vis, P(2, "cara") - .2); M.pop(sv, P(2, "venda") - .1); [vis, sv].forEach(g => M.some(g, L(3) + .05)); M.som(P(2, "venda"), "erro", .6);
  const nuv = O.nuvem({ x: -.6, y: 2.45, z: .5, e: .7 }); M.pop(nuv, L(3), { som: "trovao" }); M.some(nuv, L(4) + .2, { som: "pop" });

  M.camera(0, [-1.0, 2.4, 9.2], [-.9, 2.05, .2]); M.selo(.03, P(0, "pagando") - .05, "CLIQUE FANTASMA", 215);
  eu.faz(0, "apontaE", "neutro").faz(P(0, "some"), "susto", "susto").faz(P(0, "pagando"), "ombros", "neutro"); M.etiqueta(P(0, "clique") - .05, P(0, "você") - .05, "CLICOU E SUMIU", "vermelho"); M.etiqueta(P(0, "você"), L(1) - .05, "PAGANDO POR QUEM NÃO CHEGOU", "vermelho"); M.emote(P(0, "some"), L(1), eu, "👻"); M.destaca(0, "nunca", "chegou");
  M.camera(L(1), [-1.3, 2.0, 6.6], [-1.2, 1.4, ZA - .4], { d: .45 }); eu.faz(L(1), "comemora", "rindo"); M.etiqueta(P(1, "dois") - .2, L(2) - .05, "CTR ACIMA DE 2%: ÓTIMO?", "azul"); M.emote(P(1, "ótimo") - .2, L(2), eu, "😎"); M.destaca(1, "ótimo");
  M.camera(L(2), [-.6, 2.3, 6.6], [-.6, 2.1, 0], { d: .45 }); eu.faz(L(2), "susto", "susto").faz(P(2, "venda"), "ombros", "triste");
  M.etiqueta(L(2) + .05, P(2, "venda") - .2, "VISUALIZAÇÃO DA PÁGINA CARA", "vermelho"); M.etiqueta(P(2, "venda") - .2, L(3) - .05, "E A VENDA NÃO VEM", "vermelho"); M.destaca(2, "cara");
  M.camera(L(3), [-.4, 1.8, 5.4], [-.5, 1.7, .2], { d: .4, tremor: .04 }); eu.faz(L(3), "triste", "triste"); eu.bolsoVazio(L(3) + .2, L(4)); M.som(L(3), "tristeza", .6); M.etiqueta(P(3, "preso") - .2, L(4) - .05, "PRESO ENTRE O CLIQUE E A PÁGINA", "vermelho"); M.destaca(3, "preso");

  // ===== o elevador =====
  const X = 2.7, Z = .4, PX = -1.32;
  const piso = O.livre(g => { const a = M.add(M.caixa(3.4, .06, 2.0, .02), "#5d606b", 0, .03, 0, g); a.castShadow = false; }, X - .5, 0, Z); M.pop(piso, P(4, "elevador") - .1);
  const ele = M.grupo(X, 0, Z);
  const peca = f => { const g = M.grupo(0, 0, 0, ele); f(g); return g; };
  const etq = (g, s, cor, y) => { const q = M.placa(1.05, .26, plaq(s, cor), 460); q.position.set(PX, y, .1); g.add(q); };
  // 1 poço: estrutura com 2 andares (ANÚNCIO embaixo, PÁGINA em cima) + coluna de placas
  const poco = peca(g => { [[-.6, -.45], [.6, -.45], [-.6, .45], [.6, .45]].forEach(([x, z]) => M.add(M.caixa(.08, 3.6, .08, .02), "#c9d3e3", x, 1.8, z, g));
    [0.05, 1.95, 3.6].forEach(y => M.add(M.caixa(1.3, .08, 1.0, .02), "#9aa3ae", 0, y, 0, g));
    const vidro = M.add(M.caixa(1.16, 3.5, .02, .01), M.mat("#9fd4ff", { alfa: .18 }), 0, 1.8, -.44, g); vidro.castShadow = false;
    const a1 = M.placa(1.0, .22, plaq("📣 ANÚNCIO", "#2f7df6"), 420); a1.position.set(0, .3, .5); g.add(a1); const a2 = M.placa(1.0, .22, plaq("🛒 PÁGINA", "#22b35e"), 420); a2.position.set(0, 2.2, .5); g.add(a2);
    M.add(M.caixa(.08, 2.9, .08, .02), "#6b7280", PX - .58, 1.45, .05, g); etq(g, "🏗️ MÉDIA DE 3 CAMPANHAS", "#7a4df0", 2.75); });
  // 2 botão
  const botao = peca(g => { M.add(M.caixa(.24, .44, .06, .03), "#2b3040", .82, 1.1, .3, g); const b = M.add(M.cil(.07, .07, .05, 16), M.mat("#2f7df6", { liso: true }), .82, 1.14, .35, g); b.rotation.x = 1.57; b.material.emissive.set("#2f7df6"); b.material.emissiveIntensity = .6;
    etq(g, "🔘 CTR ACIMA DE 2%", "#2f7df6", 2.4); });
  // 3 cabine (sobe no motor)
  const cab = M.grupo(0, 0, 0, ele);
  const cabine = peca(g => { g.parent.remove(g); cab.add(g); M.add(M.caixa(1.0, 1.5, .8, .06), "#22b35e", 0, .9, 0, g); M.add(M.caixa(.8, 1.2, .02, .02), "#bff2d4", 0, .9, .41, g); const q = M.placa(.8, .2, plaq("🛒 VISITA", "#22b35e"), 400); q.position.set(0, 1.5, .43); g.add(q); });
  const etc = peca(g => etq(g, "🛗 VISUALIZAÇÃO X TICKET", "#22b35e", 2.05));
  // 4 motor
  const eng = []; const motor = peca(g => { M.add(M.caixa(1.1, .4, .8, .06), "#ff7a1a", 0, 3.85, 0, g); [-.25, .25].forEach(x => { const e = M.add(M.cil(.15, .15, .08, 10), "#2b3040", x, 3.85, .44, g); e.rotation.x = 1.57; eng.push(e); });
    M.add(M.cil(.012, .012, 1.9, 4), "#2b3040", 0, 2.75, 0, g); etq(g, "⚙️ PÁGINA RÁPIDA", "#ff7a1a", 1.7); });
  M.passo(t => eng.forEach((e, i) => e.rotation.y = t * (i ? 3 : -3) * (t > L(11) ? 1 : 0)));
  const sobe = P(11, "comprima") + .2; M.move(cab, [{ t: 0, y: 0 }, { t: sobe, y: 1.9, d: 1.4 }]); M.som(sobe, "vento", .6); M.som(sobe + 1.4, "brilho", .6);
  M.pop(poco, L(5) + .12, { de: "cai" }); M.poeira(L(5) + .32, X, .2, Z + .6, "#ffffff", 14); M.brilha(poco, L(6) + .05, .75);
  M.pop(botao, L(7) + .12); M.som(L(7) + .12, "pop", .6); M.brilha(botao, L(8) + .05, .75);
  M.pop(cabine, L(9) + .12, { de: "cai" }); M.pop(etc, L(9) + .12); M.brilha(cabine, L(10) + .05, .75);
  M.pop(motor, L(11) + .12, { de: "cai" }); M.brilha(motor, L(12) + .05, .75);
  M.som(L(12) + .1, "tcharam", .5);
  const PECAS = [poco, botao, cabine, motor];

  // ===== apoio =====
  const tres = cartao("#7a4df0", "3️⃣", "3 CAMPANHAS", XA - .3, 1.0), uma = cartao("#ee3148", "🚫", "NUNCA UMA SÓ", XA + .3, 1.0);
  M.pop(tres, P(5, "três") - .1); M.pop(uma, P(5, "só") - .2); [tres, uma].forEach(g => M.some(g, L(7)));
  const at = cartao("#2f7df6", "👀", "CHAMA ATENÇÃO", XA, 1.0); M.pop(at, P(7, "atenção") - .3); M.some(at, L(9));
  const n97 = cartao("#22b35e", "💰", "R$ 97: ABAIXO DE R$ 2", XA - .3, 1.0), n20 = cartao("#ee3148", "⚠️", "R$ 20: R$ 1,50 É CARO", XA + .3, 1.0);
  M.pop(n97, P(9, "noventa") - .1); M.pop(n20, P(9, "vinte") - .1); [n97, n20].forEach(g => M.some(g, L(11)));
  const cel = cartao("#ff7a1a", "📱", "ABRE NO CELULAR", XA - .3, 1.0), img = cartao("#7a4df0", "🗜️", "COMPRIME IMAGEM", XA + .3, 1.0);
  M.pop(cel, P(11, "celular") - .1); M.pop(img, P(11, "comprima") - .1); [cel, img].forEach(g => M.some(g, L(13)));
  const novo = cartao("#2f7df6", "🆕", "CRIATIVO NOVO", XA - .3, 1.0), cn = cartao("#22b35e", "📂", "CAMPANHA NOVA", XA + .3, 1.0);
  M.pop(novo, P(13, "teste") - .1); M.pop(cn, P(13, "nova") - .3); [novo, cn].forEach(g => M.some(g, L(14)));

  // ===== 4: vamos montar =====
  M.camera(L(4), [3.0, 2.4, 9.4], [3.0, 1.3, .6], { d: .5 }); eu.vai(L(4), 4.1, 1.9, .9).gira(L(4), 1.2).gira(L(4) + .9, -.5).faz(L(4) + .85, "apontaE", "rindo");
  M.etiqueta(P(4, "elevador") - .1, P(4, "quatro") - .05, "O ELEVADOR DO CLIQUE", "roxo"); M.etiqueta(P(4, "quatro"), L(5) - .05, "4 PEÇAS", "amarelo"); M.emote(P(4, "elevador"), L(5), eu, "🛗");
  const plano = t => M.camera(t, [2.9, 2.8, 11.6], [2.9, 2.0, .3], { d: .5 });
  let lado = 1; const perto = (t, y) => { lado = -lado; M.camera(t, [X - .62 + lado * .5, y + .5, Z + 9.8], [X - .62, y, Z], { d: .45 }); };
  const apoio = (t, y = 1.0, dz = 4.8) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { corta: true });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), -.4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 poço
  perto(L(5), 2.0); eu.faz(L(5), "apontaE", "neutro"); apoio(P(5, "três") - .2);
  M.etiqueta(P(5, "poço") - .1, P(5, "média") - .1, "O POÇO", "roxo", 200); M.etiqueta(P(5, "média") - .1, L(6) - .05, "MÉDIA DE 3 CAMPANHAS, NUNCA 1", "roxo", 200); M.emote(P(5, "três"), L(6), eu, "3️⃣"); M.destaca(5, "média");
  fecha(6, 0, "A BASE", "base");
  // 2 botão
  perto(L(7), 1.8); eu.faz(L(7), "apontaE", "neutro"); apoio(P(7, "atenção") - .4);
  M.etiqueta(P(7, "botão") - .1, P(7, "mostra") - .1, "O BOTÃO: CTR ACIMA DE 2%", "azul", 200); M.etiqueta(P(7, "mostra") - .1, L(8) - .05, "O CRIATIVO CHAMA ATENÇÃO", "azul", 200); M.emote(P(7, "atenção") - .2, L(8), eu, "👀"); M.destaca(7, "atenção");
  fecha(8, 1, "O CLIQUE", "clique");
  // 3 cabine
  perto(L(9), 1.8); eu.faz(L(9), "pensa", "neutro"); apoio(P(9, "noventa") - .2);
  M.etiqueta(P(9, "cabine") - .1, P(9, "noventa") - .1, "CUSTO POR VISUALIZAÇÃO X TICKET", "verde", 200); M.etiqueta(P(9, "noventa") - .1, P(9, "vinte") - .1, "R$ 97: ABAIXO DE R$ 2", "verde", 200); M.etiqueta(P(9, "vinte") - .1, L(10) - .05, "R$ 20: R$ 1,50 JÁ É CARO", "vermelho", 200); M.emote(P(9, "caro") - .2, L(10), eu, "🧮"); M.destaca(9, "caro");
  fecha(10, 0, "A MEDIDA", "medida");
  // 4 motor
  perto(L(11), 2.4); eu.faz(L(11), "mostra", "neutro"); apoio(P(11, "celular") - .2); M.camera(sobe - .3, [X - .3, 2.6, Z + 8.6], [X - .3, 2.0, Z], { d: .5 });
  M.etiqueta(P(11, "motor") - .1, P(11, "celular") - .1, "O MOTOR: PÁGINA RÁPIDA", "laranja", 200); M.etiqueta(P(11, "celular") - .1, P(11, "imagem") - .1, "ABRA A PÁGINA NO CELULAR", "laranja", 200); M.etiqueta(P(11, "imagem") - .1, L(12) - .05, "COMPRIMA AS IMAGENS", "roxo", 200); M.emote(P(11, "comprima"), L(12), eu, "🗜️"); M.destaca(11, "comprima");
  fecha(12, 1, "O MOTOR", "motor");
  // 13: criativo
  M.camera(L(13), [-1.3, 2.0, 6.6], [-1.2, 1.4, ZA - .4], { d: .45 }); eu.vai(L(13) - .3, -.6, 1.0, .8).gira(L(13) + .5, -.3).faz(L(13) + .3, "pensa", "neutro").faz(P(13, "teste"), "aponta", "feliz");
  M.etiqueta(P(13, "rápida") - .1, P(13, "teste") - .1, "PÁGINA RÁPIDA? É O CRIATIVO", "azul"); M.etiqueta(P(13, "teste") - .1, L(14) - .05, "CRIATIVO NOVO EM CAMPANHA NOVA", "verde"); M.emote(P(13, "teste"), L(14), eu, "💡"); M.destaca(13, "criativo", "nova");
  // ===== 14: parabéns =====
  M.camera(L(14), [2.2, 3.0, 11.8], [2.3, 2.2, -.2], { d: .5 }); M.estouro(L(14) + .05, P(14, "elevador") + .1, "CHEGOU!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 4.2, .6, 90); M.confete(L(14) + .3, .3, 2.6, .8, 70);
  M.selo(P(14, "clique") - .2, L(15) - .05, "ELEVADOR MONTADO", 452); M.destaca(14, "Parabéns", "página");
  f3.vai(L(14) - .3, 5.4, 1.6, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.vai(L(14) - .3, .7, 1.6, .7).gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); PECAS.forEach((g, i) => M.brilha(g, L(14) + .2 + i * .08, .5));
  // ===== 15: amigo =====
  M.camera(L(15), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(15) - .4, -.5, 1.4, .6).gira(L(15), .1).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(15, "chega") - .2, L(16), eu, "😅"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva"); M.assinatura(P(16, "perder"));
}
