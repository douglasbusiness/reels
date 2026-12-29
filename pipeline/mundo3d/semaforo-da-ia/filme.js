// "Semáforo da IA" — notícia: white paper da Meta Marketing Science "From Output to Outcome" (22/12/2026):
// confiar na resposta da IA sem checagem falha; tempo economizado não é valor de negócio; aprovação humana onde for preciso,
// limites definidos para ações automáticas e formas de achar e corrigir erros; medir incrementalidade (a métrica da plataforma
// pode não mostrar o crescimento real). Aplicação: conferir com as vendas da plataforma.
// Estilo Mundo 3D, cenário parque (cruzamento), metáfora: semáforo montado peça por peça (poste, luz vermelha, amarela e verde)
// que segura o robô da verba.
export const cenario = "parque";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back } = U;

  // ===== quadro =====
  const PEC = [["⏱️", "TEMPO GANHO ≠ LUCRO", "#2b3040", 7], ["🔴", "VOCÊ APROVA O QUE É GRANDE", "#ee3148", 9], ["🟡", "LIMITE NO AUTOMÁTICO", "#e0a800", 11], ["🟢", "CONFERE COM AS VENDAS", "#22b35e", 13]];
  const est = t => { let e = 0; [L(1), L(3), L(4), L(6), L(15)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#5a1022", "#1f0710"], ["#2f7df6", "#173f8a"], ["#5a1022", "#1f0710"], ["#5b6476", "#2b3040"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 4 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("IA DE OLHOS", w / 2, 100, 100); tx("FECHADOS?", w / 2, 220, 110, "#ffd21f"); emo("🙈", w / 2, 510, 200, ent(.2)); }
    if (e === 1) { tx("TUDO NO", w / 2, 110, 110); tx("AUTOMÁTICO", w / 2, 230, 110, "#ffd21f"); emo("🤖", w / 2, 510, 210, ent(L(1) + .1)); }
    if (e === 2) { tx("PAINEL ≠", w / 2, 110, 110, "#ff9aa8"); tx("BOLSO", w / 2, 230, 110, "#ff9aa8"); emo("📉", w / 2, 500, 210, ent(L(3) + .1)); }
    if (e === 3) { tx("ESTUDO DA META", w / 2, 100, 84); tx("22/12/2026", w / 2, 215, 100, "#ffd21f"); emo("📄", w / 2, 500, 210, ent(L(4) + .1)); }
    if (e === 4) { tx("SEMÁFORO DA IA", w / 2, 80, 60); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 5) { if (!M.modoCapa) { tx("🚦 VOCÊ NO", w / 2, 110, 96); tx("CONTROLE", w / 2, 225, 110, "#ffd21f"); } else emo("🚦", w / 2, 190, 170, 1); }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#2f7df6", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(1, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(3, { x: 6.2, z: -1.6, gira: -.8 }), f3 = M.figurante(0, { x: 5.8, z: -.2, gira: -.7 }), f4 = M.figurante(2, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = 1.0, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);

  // ===== robô da verba (a IA) =====
  const X = 2.7, Z = .4;
  const robo = O.livre(g => { M.add(M.caixa(.7, .55, .5, .1), "#c9d3e3", 0, .55, 0, g); M.add(M.caixa(.5, .38, .42, .1), "#e6ecf5", 0, 1.03, 0, g);
    [-.11, .11].forEach(x => M.add(M.bola(.055, 1), "#2f7df6", x, 1.06, .22, g)); M.add(M.cil(.015, .015, .25, 6), "#6b7280", 0, 1.32, 0, g); M.add(M.bola(.05, 1), "#ee3148", 0, 1.46, 0, g);
    [-.25, .25].forEach(x => { const r = M.add(M.cil(.13, .13, .08, 14), "#2b3040", x, .16, .2, g); r.rotation.z = 1.57; const r2 = M.add(M.cil(.13, .13, .08, 14), "#2b3040", x, .16, -.2, g); r2.rotation.z = 1.57; });
    const p = M.placa(.56, .2, plaq("🤖 IA DA VERBA", "#2f7df6"), 420); p.position.set(0, .58, .26); g.add(p); }, .9, 0, 1.9);
  M.pop(robo, P(1, "máquina") - .1);
  M.move(robo, [{ t: 0, x: .9, z: 1.9, ry: 0 }, { t: L(2), x: 3.0, z: 2.0, ry: 1.2, d: 1.0 }, { t: L(2) + 1.2, x: 1.2, z: 2.3, ry: -1.4, d: 1.0 }, { t: L(3), x: 1.6, z: 2.0, ry: -.3, d: .6 }, { t: L(6), x: 4.3, z: 2.3, ry: -.5, d: .9 }, { t: P(9, "mudança"), x: 4.0, z: 2.4, ry: -.6, d: .5 }, { t: L(15) - .2, x: 4.1, z: 2.3, ry: -.5, d: .6 }]);
  const moedas = [0, 1, 2, 3, 4].map(i => O.moeda({ x: 1.5 + i * .65, y: .1, z: 1.8 + (i % 2) * .2 }));
  moedas.forEach((m, i) => { M.pop(m, L(2) + .2 + i * .25); M.some(m, L(3) + .1); }); M.som(L(2) + .2, "moeda", .5);

  // ===== 0–5: o erro e a notícia =====
  const olho = cartao("#5b6476", "🙈", "SEM CONFERIR", XA, 1.0); M.pop(olho, P(0, "fechados") - .1); M.some(olho, L(1) + .05);
  M.camera(0, [-1.0, 2.4, 9.2], [-.9, 2.05, .2]); M.selo(.03, P(0, "errado") - .05, "A META AVISOU", 215);
  eu.faz(0, "apontaE", "susto").faz(P(0, "inteligência"), "ombros", "neutro"); M.etiqueta(P(0, "confiar") - .05, L(1) - .05, "IA DE OLHOS FECHADOS DÁ ERRADO", "vermelho"); M.emote(P(0, "fechados"), L(1), eu, "🙈"); M.destaca(0, "errado");
  M.camera(L(1), [.4, 2.2, 8.2], [.4, 1.2, 1.2], { d: .45 }); eu.faz(L(1), "mostra", "feliz"); M.etiqueta(L(1) + .05, L(2) - .05, "TUDO NO AUTOMÁTICO", "azul"); M.emote(P(1, "sozinha") - .2, L(2), eu, "😎"); M.destaca(1, "sozinha");
  M.camera(L(2), [2.0, 2.3, 9.0], [2.2, 1.0, 1.6], { d: .45 }); eu.gira(L(2), .6).faz(L(2), "pensa", "neutro").faz(P(2, "confere") - .1, "ombros", "neutro");
  M.etiqueta(P(2, "gasta") - .1, P(2, "painel") - .1, "GASTA RÁPIDO", "laranja"); M.etiqueta(P(2, "painel") - .1, L(3) - .05, "E VOCÊ NEM CONFERE", "vermelho"); M.destaca(2, "rápido");
  const bonito = cartao("#22b35e", "📈", "PAINEL BONITO", XA - .3, 1.0), bolso = cartao("#ee3148", "👖", "BOLSO VAZIO", XA + .3, 1.0);
  M.pop(bonito, P(3, "bolso") - .4); M.pop(bolso, P(3, "bater") - .1); [bonito, bolso].forEach(g => M.some(g, L(4) + .05));
  const nuv = O.nuvem({ x: -.6, y: 2.45, z: .5, e: .7 }); M.pop(nuv, L(3), { som: "trovao" }); M.some(nuv, L(4) + .2, { som: "pop" });
  M.camera(L(3), [-.4, 1.8, 5.4], [-.5, 1.7, .2], { d: .4, tremor: .04 }); eu.gira(L(3), -.3).faz(L(3), "triste", "triste"); eu.bolsoVazio(P(3, "bolso"), L(4)); M.som(L(3), "tristeza", .6);
  M.etiqueta(P(3, "dinheiro") - .1, L(4) - .05, "O BOLSO NÃO BATE COM O PAINEL", "vermelho"); M.destaca(3, "bolso", "painel");
  const doc = cartao("#2f7df6", "📄", "ESTUDO 22/12", XA, 1.0); M.pop(doc, P(4, "estudo") - .1); M.some(doc, L(5) + .05);
  M.camera(L(4), [-1.0, 2.3, 6.8], [-.8, 2.1, -.6], { d: .45 }); eu.faz(L(4), "aponta", "neutro"); M.rebobina(L(4) - .1);
  M.etiqueta(P(4, "vinte") - .1, P(4, "estudo") - .1, "22 DE DEZEMBRO", "azul"); M.etiqueta(P(4, "estudo") - .1, L(5) - .05, "ESTUDO DA META SOBRE IA", "azul"); M.emote(P(4, "estudo"), L(5), eu, "🧐"); M.destaca(4, "estudo");
  const lupa = cartao("#ee3148", "🔍", "SEM CHECAR", XA, 1.0); M.pop(lupa, P(5, "checar") - .1); M.some(lupa, L(6));
  M.camera(L(5), [-1.3, 2.0, 6.4], [-1.2, 1.4, ZA - .4], { d: .45 }); eu.faz(L(5), "apontaE", "bravo"); M.etiqueta(P(5, "recado") - .1, L(6) - .05, "SEM CHECAR = DÁ ERRADO", "vermelho"); M.emote(P(5, "checar"), L(6), eu, "⚠️"); M.destaca(5, "checar");

  // ===== o semáforo =====
  const calc = O.livre(g => { const a = M.add(M.cil(1.6, 1.6, .04, 28), "#9aa3ae", 0, .02, 0, g); a.castShadow = false; for (let i = -2; i <= 2; i++) { const f = M.add(M.caixa(.22, .02, 1.4, .01), "#ffffff", i * .45, .05, 0, g); f.castShadow = false; } }, X, 0, Z); M.pop(calc, P(6, "semáforo") - .1);
  const sem = M.grupo(X, 0, Z);
  const peca = (f, x = 0, y = 0, z = 0) => { const g = M.grupo(x, y, z, sem); f(g); return g; };
  const LY = [3.05, 2.6, 2.15];
  // 1 poste + caixa
  const poste = peca(g => { M.add(M.cil(.3, .36, .14, 14), "#2b3040", 0, .07, 0, g); M.add(M.cil(.07, .08, 2.0, 10), "#2b3040", 0, 1.0, 0, g); M.add(M.caixa(.62, 1.5, .4, .1), "#1d2230", 0, 2.6, 0, g); M.add(M.caixa(.7, .07, .46, .03), "#ffd21f", 0, 3.37, 0, g);
    LY.forEach(y => { const v = M.add(M.cil(.18, .18, .06, 18), "#3a3f4d", 0, y, .2, g); v.rotation.x = 1.57; });
    const q = M.placa(1.5, .26, plaq("⏱️ TEMPO GANHO ≠ LUCRO", "#2b3040"), 520); q.position.set(0, 1.05, .14); g.add(q); });
  const luz = (cor, y, txt, borda) => peca(g => { const v = M.add(M.cil(.17, .17, .08, 18), M.mat(cor, { liso: true }), 0, 0, 0, g); v.rotation.x = 1.57; v.material.emissive && v.material.emissive.set(cor); v.material.emissiveIntensity = .55;
    const q = M.placa(1.1, .24, plaq(txt, borda), 480); q.position.set(.95, 0, .02); g.add(q); }, 0, y, .25);
  const vermelha = luz("#ff3b3b", LY[0], "🔴 VOCÊ APROVA", "#ee3148"), amarela = luz("#ffd21f", LY[1], "🟡 LIMITE", "#e0a800"), verde = luz("#2ee86f", LY[2], "🟢 CONFERE AS VENDAS", "#22b35e");
  M.pop(poste, L(7) + .12, { de: "cai" }); M.poeira(L(7) + .32, X, .2, Z + .5, "#ffffff", 14); M.brilha(poste, L(8) + .05, .75);
  M.pop(vermelha, L(9) + .12); M.som(L(9) + .12, "tum", .6); M.brilha(vermelha, L(10) + .05, .75);
  M.pop(amarela, L(11) + .12); M.som(L(11) + .12, "tum", .6); M.brilha(amarela, L(12) + .05, .75);
  M.pop(verde, L(13) + .12); M.som(L(13) + .12, "tum", .6); M.brilha(verde, L(14) + .05, .75);
  M.som(L(14) + .1, "tcharam", .5);
  const PECAS = [poste, vermelha, amarela, verde];

  // ===== apoio =====
  const rel = cartao("#2b3040", "⏱️", "TEMPO GANHO", XA - .3, 1.0), luc = cartao("#22b35e", "💰", "LUCRO NO BOLSO", XA + .3, 1.0);
  M.pop(rel, P(7, "tempo") - .1); M.pop(luc, P(7, "bolso") - .2); [rel, luc].forEach(g => M.some(g, L(9)));
  const pessoa = cartao("#ee3148", "🙋", "UMA PESSOA APROVA", XA, 1.0); M.pop(pessoa, P(9, "pessoa") - .1); M.some(pessoa, L(11));
  const lim = cartao("#e0a800", "🚧", "ATÉ ONDE VAI", XA, 1.0); M.pop(lim, P(11, "decide") - .1); M.some(lim, L(13));
  const real = cartao("#22b35e", "📊", "CRESCIMENTO REAL", XA - .3, 1.0), cx = cartao("#2f7df6", "🧾", "SUAS VENDAS", XA + .3, 1.0);
  M.pop(real, P(13, "crescimento") - .1); M.pop(cx, P(13, "vendas") - .1); [real, cx].forEach(g => M.some(g, L(15)));

  // ===== 6: vamos montar =====
  M.camera(L(6), [1.6, 2.6, 9.8], [2.3, 2.1, -.2], { d: .5 }); eu.vai(L(6), 1.5, 1.9, .9).gira(L(6), 1.2).gira(L(6) + .9, .55).faz(L(6) + .85, "aponta", "rindo");
  M.etiqueta(P(6, "semáforo") - .1, P(6, "quatro") - .05, "O SEMÁFORO DA IA", "azul"); M.etiqueta(P(6, "quatro"), L(7) - .05, "4 PEÇAS", "amarelo"); M.emote(P(6, "semáforo"), L(7), eu, "🚦");
  const plano = t => M.camera(t, [2.8, 2.8, 12.2], [2.8, 2.0, .3], { d: .5 });
  const apoio = (t, y = 1.0, dz = 4.8) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { corta: true });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 poste
  M.camera(L(7), [X + .5, 1.9, Z + 5.6], [X, 1.0, Z], { d: .45 }); eu.faz(L(7), "aponta", "neutro"); apoio(P(7, "tempo") - .2);
  M.etiqueta(P(7, "poste") - .1, P(7, "tempo") - .1, "O POSTE", "cinza"); M.etiqueta(P(7, "tempo") - .1, P(7, "quem") - .1, "TEMPO GANHO NÃO É LUCRO", "cinza"); M.etiqueta(P(7, "quem") - .1, L(8) - .05, "QUEM MANDA É O SEU BOLSO", "verde"); M.emote(P(7, "lucro"), L(8), eu, "💰");
  fecha(8, 0, "A BASE", "base");
  // 2 vermelha
  M.camera(L(9), [X + .75, 3.1, Z + 7.6], [X + .75, 2.95, Z], { d: .45 }); eu.faz(L(9), "mostra", "neutro"); apoio(P(9, "pessoa") - .2);
  M.etiqueta(P(9, "vermelha") - .1, P(9, "pessoa") - .1, "A LUZ VERMELHA", "vermelho"); M.etiqueta(P(9, "pessoa") - .1, P(9, "mudança") - .1, "APROVAÇÃO DE UMA PESSOA", "vermelho"); M.etiqueta(P(9, "mudança") - .1, L(10) - .05, "MUDANÇA GRANDE PASSA POR VOCÊ", "vermelho"); M.emote(P(9, "você") - .2, L(10), eu, "✋"); M.destaca(9, "você");
  fecha(10, 1, "VOCÊ APROVA", "aprovação");
  // 3 amarela
  M.camera(L(11), [X + .75, 2.7, Z + 7.6], [X + .75, 2.5, Z], { d: .45 }); eu.faz(L(11), "pensa", "neutro"); apoio(P(11, "decide") - .2);
  M.etiqueta(P(11, "amarela") - .1, P(11, "limites") - .1, "A LUZ AMARELA", "amarelo"); M.etiqueta(P(11, "limites") - .1, P(11, "decide") - .3, "LIMITE NAS AÇÕES AUTOMÁTICAS", "amarelo"); M.etiqueta(P(11, "decide") - .3, L(12) - .05, "VOCÊ DECIDE ATÉ ONDE VAI", "laranja"); M.emote(P(11, "decide"), L(12), eu, "🚧"); M.destaca(11, "limites");
  fecha(12, 0, "O LIMITE", "limite");
  // 4 verde
  M.camera(L(13), [X + .75, 2.3, Z + 7.6], [X + .75, 2.15, Z], { d: .45 }); eu.faz(L(13), "aponta", "neutro"); apoio(P(13, "crescimento") - .2); M.camera(P(13, "compare") - .2, [X + .1, 2.2, Z + 7.0], [X, 1.6, Z], { d: .45 });
  M.etiqueta(P(13, "verde") - .1, P(13, "porque") - .1, "A LUZ VERDE: MEDIR DE VERDADE", "verde"); M.etiqueta(P(13, "porque") - .1, P(13, "compare") - .1, "O PAINEL PODE NÃO MOSTRAR TUDO", "laranja"); M.etiqueta(P(13, "compare") - .1, L(14) - .05, "COMPARE COM AS SUAS VENDAS", "verde"); M.emote(P(13, "compare"), L(14), eu, "🧾"); M.destaca(13, "vendas");
  fecha(14, 1, "A CONFERÊNCIA", "conferência");
  // ===== 15: parabéns =====
  M.camera(L(15), [2.4, 3.0, 11.8], [2.5, 2.2, -.2], { d: .5 }); M.estouro(L(15) + .05, P(15, "semáforo") + .1, "NO CONTROLE!", 330); M.som(L(15), "vitoria"); M.confete(L(15) + .05, X, 3.8, .6, 90); M.confete(L(15) + .3, .3, 2.6, .8, 70);
  M.selo(P(15, "máquina") - .3, L(16) - .05, "SEMÁFORO MONTADO", 452); M.destaca(15, "Parabéns", "verba");
  f3.vai(L(15) - .3, 5.0, 1.6, .9).gira(L(15) + .6, -1.2); f4.vai(L(15) - .2, -1.6, .6, 1.0).gira(L(15) + .8, .5);
  eu.gira(L(15), .2).faz(L(15), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(15) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(15), .4); PECAS.forEach((g, i) => M.brilha(g, L(15) + .2 + i * .08, .5));
  // ===== 16: amigo =====
  M.camera(L(16), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(16) - .4, -.5, 1.4, .6).gira(L(16), .1).faz(L(16) + .1, "aponta", "rindo"); M.etiqueta(P(16, "amigo") - .1, L(17) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(16, "automático") - .2, L(17), eu, "😅"); M.destaca(16, "amigo");
  // ===== 17: CTA =====
  M.camera(L(17), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.faz(L(17), "acena", "rindo"); M.etiqueta(P(17, "perfil") - .1, P(17, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(17, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(17, "salva"), M.dur, eu, "🔖"); M.destaca(17, "Segue", "salva");  M.assinatura(P(17, "perder"));
}
