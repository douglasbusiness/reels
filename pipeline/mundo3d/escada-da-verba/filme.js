// "Escada da verba" — Seleta: verba não mata a inteligência da campanha (só aumenta ou diminui a distribuição);
// escala por horário (no horário que mais vende, quem está vendendo recebe mais verba); escala diária (subir sempre menos
// do que faturou: verba R$ 35, 2 vendas de R$ 45 = R$ 90 → R$ 45; nunca saltos como R$ 35 → R$ 500); depois das 22h não sobe,
// à meia-noite todas voltam para a verba-base; escala progressiva (mantém ROI todo dia → base sobe aos poucos: 35 → 45 → 60).
// Estilo Mundo 3D, cenário neve, metáfora: escada de 4 degraus que o Douglas sobe no final.
export const cenario = "neve";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp, io } = U;

  // ===== quadro =====
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(6), L(16)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1b6fe0", "#123c8f"], ["#4b4f5c", "#22252e"], ["#e08a00", "#9a4b00"], ["#5a1022", "#1f0710"], ["#7a4df0", "#3a1f95"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 5 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { if (k <= 0) return; c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("MEXER NA VERBA", w / 2, 100, 72); tx("MATA A CAMPANHA?", w / 2, 190, 60, "#ffd21f"); emo("😨", w / 2, 420, 200, ent(P(0, "medo"))); const q = ent(P(0, "matar")); cx(90, 600, w - 180, 140, "#ee3148", "#fff", q); if (q > .4) tx("MEDO", w / 2, 672, 80, "#fff"); }
    if (e === 1) { tx("R$ 35", w / 2, 150, 150); tx("PARA SEMPRE", w / 2, 290, 70, "#c7cbd6"); emo("🐢", w / 2, 500, 190, ent(P(1, "sempre"))); if (t > P(1, "vendas")) tx("VENDAS PASSANDO", w / 2, 720, 52, "#ffd21f"); }
    if (e === 2) { tx("R$ 35", w / 2, 120, 110); const k = ent(P(2, "pula"), .4); emo("⬇️", w / 2, 270, 110, k); if (t > P(2, "quinhentos") - .1) { c.save(); c.translate(w / 2, 450); const s = back(seg(t, P(2, "quinhentos") - .1, P(2, "quinhentos") + .3)); c.scale(s, s); tx("R$ 500", 0, 0, 160, "#fff4b0"); c.restore(); } emo("🚀", w / 2, 680, 150, ent(P(2, "pula"))); }
    if (e === 3) { tx("OS DOIS", w / 2, 110, 100); tx("ERRADOS", w / 2, 230, 100, "#ff9aa8"); [["🐢", 170], ["🚀", w - 170]].forEach(([s, x], i) => { const k = ent(L(3) + .15 + i * .2); emo(s, x, 470, 150, k); if (k > .5) { c.strokeStyle = "#ee3148"; c.lineWidth = 20; c.lineCap = "round"; c.beginPath(); c.moveTo(x - 90, 380); c.lineTo(x + 90, 560); c.moveTo(x + 90, 380); c.lineTo(x - 90, 560); c.stroke(); } }); }
    if (e === 4) { tx("NA SELETA", w / 2, 85, 60, "#ffd21f"); tx("VERBA NÃO MATA", w / 2, 175, 66); emo("🧠", w / 2, 380, 190, ent(P(4, "inteligência"))); const q = ent(L(5)); cx(50, 560, w - 100, 210, "#fff", null, q); if (q > .4) { tx("⬆ AUMENTA  ⬇ DIMINUI", w / 2, 625, 48, "#3a1f95"); tx("A DISTRIBUIÇÃO", w / 2, 705, 58, "#0f9a5e"); } }
    if (e === 5) { tx("ESCADA DA VERBA", w / 2, 85, 60); [["HORÁRIO", "#2f7df6", 7], ["FATURADO", "#22b35e", 10], ["MEIA-NOITE", "#7a4df0", 12], ["PROGRESSIVA", "#ff7a1a", 14]].forEach(([s, cor, li], i) => { const y = 160 + i * 150, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 125, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(96, y + 62); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -11); c.stroke(); c.restore(); tx(s, 150, y + 65, 52, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 96, y + 65, 52, "#b9c5d8"); }); }
    if (e === 6) { emo("🪜", w / 2, 280, 240, ent(L(16), .35)); if (!M.modoCapa) { tx("DEGRAU", w / 2, 540, 110); tx("POR DEGRAU", w / 2, 660, 90, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: 2.05, z: -2.7, w: 2.1, h: 2.95, base: 1.5, cor: "#2f7df6", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: 0, gira: .3 });
  const f1 = M.figurante(0, { x: -4.8, z: 1.5, gira: 1.57 }), f2 = M.figurante(3, { x: 5.6, z: -1.4, gira: -.8 }), f3 = M.figurante(2, { x: 5.2, z: -.3, gira: -.7 }), f4 = M.figurante(4, { x: -3.4, z: -1.7, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  // ===== 0: medo de mexer =====
  M.camera(0, [-.8, 1.85, 5.6], [.6, 1.8, -.7]); M.pop(quadro, .02);
  M.selo(.03, P(0, "matar") - .05, "MEXER NA VERBA?", 452);
  eu.faz(0, "pensa", "neutro").faz(P(0, "matar"), "susto", "susto"); M.emote(P(0, "medo"), L(1), eu, "😨");
  M.etiqueta(P(0, "matar"), L(1) - .05, "MEDO DE MATAR A CAMPANHA", "vermelho"); M.destaca(0, "verba");
  // ===== 1: 35 para sempre, vendas passando =====
  M.camera(L(1), [-.3, 2.2, 6.4], [1.45, 2.55, -2.0], { d: .5 }); eu.gira(L(1), .7).faz(L(1), "cruza", "neutro");
  M.etiqueta(P(1, "trinta") - .1, P(1, "vê") - .05, "R$ 35 PARA SEMPRE", "cinza", 1150); M.etiqueta(P(1, "vendas") - .1, L(2) - .05, "AS VENDAS PASSANDO", "laranja");
  f1.vai(P(1, "vê") - .5, 6.5, 1.6, 3.4).faz(P(1, "vê"), "acena", "feliz"); M.emote(P(1, "vendas"), L(2), f1, "🛒");
  for (let i = 0; i < 6; i++) { const m = O.moeda({}), t0 = P(1, "vendas") - .3 + i * .22; M.passo(t => { const u = seg(t, t0, t0 + 1.0); m.visible = u > 0 && u < 1; m.position.set(-3.2 + u * 6.4, 1.6 + Math.sin(u * 9) * .15, 1.2); m.rotation.y = t * 10; }); }
  M.emote(P(1, "passarem") - .2, L(2), eu, "😑");
  // ===== 2: pula de 35 para 500 =====
  const maq = O.cofreMaquina({ x: -1.65, z: .2, rotulo: "VERBA" }); maq.rotation.y = .3; M.pop(maq, L(2) + .1, { de: "cai" }); M.poeira(L(2) + .32, -1.65, .1, .7, "#ffffff"); M.some(maq, L(4) + .1);
  M.camera(L(2), [-1.2, 2.0, 7.0], [-.9, 1.4, .2], { d: .5 }); eu.gira(L(2), -.9).faz(P(2, "vende"), "comemora", "rindo").faz(P(2, "pula"), "apontaE", "feliz");
  M.etiqueta(P(2, "vende") - .1, P(2, "pula") - .05, "VENDEU UM POUCO", "verde"); M.etiqueta(P(2, "pula"), L(3) - .05, "R$ 35 → R$ 500", "vermelho");
  M.camera(P(2, "quinhentos"), [-1.0, 1.9, 6.0], [-1.3, 1.5, .2], { d: .3, tremor: .07 }); M.emote(P(2, "quinhentos"), L(3), eu, "🚀"); M.som(P(2, "quinhentos"), "estoura", .8);
  for (let i = 0; i < 14; i++) { const m = O.moeda({ r: .13 }), t0 = P(2, "quinhentos") + i * .04, a = i * 2.39; M.passo(t => { const u = seg(t, t0, t0 + .9); m.visible = u > 0 && u < 1; m.position.set(-1.65 + Math.cos(a) * u * 1.6, 1.5 + u * 2.4 - u * u * 2.2, .2 + Math.sin(a) * u * .8); m.rotation.y = t * 12; }); if (i % 3 === 0) M.som(t0 + .5, "moeda", .5); }
  // ===== 3: os dois errados =====
  M.camera(L(3), [-.2, 2.2, 6.4], [1.45, 2.6, -2.0], { d: .45 }); eu.gira(L(3), .7).faz(L(3), "cruza", "bravo"); M.som(L(3) + .1, "erro", .7);
  M.estouro(P(3, "errados") - .1, L(4) - .05, "ERRADO!", 640); M.destaca(3, "errados");
  // ===== 4–5: verba não mata a inteligência =====
  M.rebobina(L(4) - .1, .55); M.camera(L(4), [.6, 2.4, 5.8], [1.8, 2.75, -2.4], { d: .5 }); eu.faz(L(4), "aponta", "feliz").faz(P(4, "inteligência"), "mostra", "rindo");
  M.etiqueta(L(4) + .05, P(4, "verba") - .05, "AULA DA SELETA", "roxo"); M.selo(P(4, "verba"), L(5) - .05, "VERBA NÃO MATA A CAMPANHA", 452); M.destaca(4, "não", "mata");
  M.camera(L(5), [-.4, 1.8, 5.0], [.1, 1.55, 0], { d: .4 }); eu.gira(L(5), .2).faz(L(5), "mostra", "neutro").faz(P(5, "diminui"), "mostraD", "neutro");
  M.etiqueta(P(5, "aumenta") - .1, L(6) - .05, "SÓ MUDA A DISTRIBUIÇÃO", "azul"); M.destaca(5, "distribuição");

  // ===== a escada =====
  const X0 = 1.3, DX = .78, Z = .2, HY = .5;
  const rot = (em, s, cor) => (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 8; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .58}px "Noto Color Emoji"`; c.fillText(em, h * .5, h * .55); let f = h * .44; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - h * 1.15) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, w / 2 + h * .25, h * .56); };
  const DG = [["🕗", "HORÁRIO", "#2f7df6", 7, 9], ["💰", "FATURADO", "#22b35e", 10, 11], ["🕛", "MEIA-NOITE", "#7a4df0", 12, 13], ["📈", "PROGRESSIVA", "#ff7a1a", 14, 15]];
  const degraus = DG.map(([em, s, cor, li, lf], i) => { const hh = HY * (i + 1), x = X0 + i * DX; const g = O.livre(g => { M.add(M.caixa(DX - .02, hh, 1.1, .04), "#c98a4b", 0, hh / 2, 0, g); M.add(M.caixa(DX + .02, .07, 1.14, .02), cor, 0, hh - .02, 0, g); const p = M.placa(DX - .06, .2, rot(em, s, cor), 420); p.position.set(0, hh - .17, .556); g.add(p); }, x, 0, Z);
    const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, x, .1, Z + .6, "#ffffff", 12); M.brilha(g, L(lf) + .05, .75); return g; });
  // objetos em cima de cada degrau
  const relogio = O.livre(g => { M.add(M.cil(.2, .2, .08, 20), "#2f7df6", 0, .25, 0, g).rotation.x = 1.57; const p = M.placa(.34, .34, (c, w, h) => { c.fillStyle = "#fff"; c.beginPath(); c.arc(w / 2, h / 2, w * .48, 0, 7); c.fill(); c.strokeStyle = "#14213d"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2, h * .18); c.moveTo(w / 2, h / 2); c.lineTo(w * .74, h * .6); c.stroke(); }, 200); p.position.set(0, .25, .045); g.add(p); }, X0, HY, Z);
  const pilha = O.livre(g => { for (let i = 0; i < 5; i++) M.add(M.cil(.15, .15, .05, 16), "#ffc928", (i % 2) * .02, .03 + i * .055, 0, g); }, X0 + DX, HY * 2, Z);
  const lua = O.livre(g => { M.add(M.bola(.17, 2), "#ffe27a", 0, .3, 0, g); M.add(M.bola(.15, 2), "#eef5fb", .09, .34, .05, g); }, X0 + DX * 2, HY * 3, Z);
  const seta = O.livre(g => { M.add(M.cil(.06, .06, .3, 8), "#22b35e", 0, .2, 0, g); M.add(M.cone(.15, .22, 10), "#22b35e", 0, .45, 0, g); }, X0 + DX * 3, HY * 4, Z);
  [[relogio, 8], [pilha, 10], [lua, 12], [seta, 14]].forEach(([g, li], i) => M.pop(g, i ? P(li, ["faturou", "meianoite", "maior"][i - 1]) : L(li)));
  M.passo(t => { relogio.rotation.y = Math.sin(t * 2) * .2; seta.position.y = HY * 4 + Math.abs(Math.sin(t * 3)) * .08; });

  // ===== 6: vamos montar =====
  M.camera(L(6), [1.3, 2.1, 7.6], [1.75, 2.0, -.6], { d: .5 }); eu.vai(L(6), .62, 1.15, .9).gira(L(6), 1.2).gira(L(6) + .9, .6).faz(L(6) + .85, "aponta", "rindo");
  M.etiqueta(P(6, "escada") - .1, P(6, "quatro") - .05, "A ESCADA DA VERBA", "azul"); M.etiqueta(P(6, "quatro"), L(7) - .05, "4 DEGRAUS", "amarelo"); M.emote(P(6, "escada"), L(7), eu, "🪜");
  const plano = t => M.camera(t, [2.35, 1.75, 9.6], [2.38, .6, .2], { d: .5 });
  const perto = (i, t) => M.camera(t, [X0 + i * DX + .15, 1.0 + i * .45, 6.0], [X0 + i * DX, i * HY - .2, Z], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 horário
  perto(0, L(7)); eu.faz(L(7), "pensa", "neutro"); M.etiqueta(P(7, "horário") - .1, L(8) - .05, "O HORÁRIO QUE MAIS VENDE", "azul"); M.emote(P(7, "horário"), L(8), eu, "🕗");
  M.camera(L(8), [.95, 1.6, 6.2], [1.15, .45, .3], { d: .45 }); eu.faz(L(8), "aponta", "feliz"); M.etiqueta(P(8, "vendendo") - .1, L(9) - .05, "QUEM VENDE RECEBE MAIS", "verde");
  for (let i = 0; i < 4; i++) { const m = O.moeda({ r: .12 }), t0 = P(8, "recebem") + i * .15; M.passo(t => { const u = seg(t, t0, t0 + .45); m.visible = u > 0 && u < 1; m.position.set(X0, 2.6 - u * 2.0, Z + .1); m.rotation.y = t * 11; }); M.som(t0 + .42, "moeda", .55); }
  fecha(9, 0, "O DEGRAU DO HORÁRIO", "horário");
  // 2 faturado
  perto(1, L(10)); eu.faz(L(10), "mostra", "neutro").faz(P(10, "duas"), "aponta", "neutro");
  M.etiqueta(P(10, "menos") - .1, P(10, "verba") - .05, "MENOS DO QUE FATUROU", "verde"); M.etiqueta(P(10, "verba"), P(10, "duas") - .05, "VERBA DE R$ 35", "cinza"); M.etiqueta(P(10, "duas"), P(10, "vai") - .05, "2 VENDAS DE R$ 45 = R$ 90", "laranja"); M.etiqueta(P(10, "vai"), L(11) - .05, "VERBA VAI PARA R$ 45", "verde", 1150);
  M.emote(P(10, "duas"), L(11), eu, "💰");
  fecha(11, 1, "O DEGRAU DO FATURADO", "faturado");
  // 3 meia-noite
  perto(2, L(12)); eu.faz(L(12), "cruza", "neutro").faz(P(12, "meianoite"), "aponta", "feliz");
  M.etiqueta(P(12, "dez") - .1, P(12, "meianoite") - .05, "DEPOIS DAS 22H: NÃO SOBE", "roxo"); M.etiqueta(P(12, "meianoite"), L(13) - .05, "MEIA-NOITE: VOLTA PARA A BASE", "azul"); M.emote(P(12, "meianoite"), L(13), eu, "🌙");
  fecha(13, 0, "O DEGRAU DA MEIA-NOITE", "meianoite");
  // 4 progressiva
  perto(3, L(14)); eu.faz(L(14), "aponta", "neutro"); M.etiqueta(P(14, "lucro") - .1, P(14, "trinta") - .05, "LUCRO TODO DIA = BASE MAIOR", "laranja"); M.etiqueta(P(14, "trinta"), L(15) - .05, "R$ 35 → R$ 45 → R$ 60", "verde"); M.emote(P(14, "poucos"), L(15), eu, "📈");
  fecha(15, 1, "ESCALA PROGRESSIVA", "progressiva");
  // ===== 16: parabéns, sobe a escada =====
  M.camera(L(16), [2.4, 2.3, 10.4], [2.4, 1.5, -.3], { d: .5 }); M.estouro(L(16) + .05, P(16, "degrau") + .1, "SEM PULAR!", 330); M.som(L(16), "vitoria"); M.confete(L(16) + .05, 3.4, 2.8, .4, 90); M.confete(L(16) + .3, .8, 2.6, .6, 70);
  M.selo(P(16, "degrau") + .12, L(17) - .05, "DEGRAU POR DEGRAU", 452); M.destaca(16, "Parabéns", "degrau");
  const tS = L(16) + .1, passos = 4;
  eu.vai(tS, X0 - .55, Z, .45).gira(tS, 1.57); for (let i = 0; i < passos; i++) eu.vai(tS + .5 + i * .45, X0 + i * DX, Z, .4);
  eu.ajuste = t => { if (t < tS + .4) return; let y = 0; for (let i = 0; i < passos; i++) y = Math.max(y, HY * (i + 1) * io(seg(t, tS + .5 + i * .45, tS + .75 + i * .45))); eu.g.position.y += y; };
  eu.gira(tS + 2.4, .2).faz(tS + 2.4, "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(16) + i * .07, "comemora", "rindo")); M.brilha(quadro, L(16), .4); degraus.forEach((g, i) => M.brilha(g, L(16) + .2 + i * .1, .5));
  // ===== 17: amigo =====
  M.camera(L(17), [3.0, 3.1, 7.2], [3.45, 2.7, .2], { d: .45 }); eu.gira(L(17), -.4).faz(L(17), "aponta", "rindo");
  M.etiqueta(P(17, "amigo") - .1, L(18) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(17, "pulou"), L(18), eu, "😅"); M.destaca(17, "amigo");
  // ===== 18: CTA =====
  M.camera(L(18), [3.2, 2.9, 8.0], [3.5, 2.5, .2]); eu.gira(L(18), .1).faz(L(18), "acena", "rindo"); M.etiqueta(P(18, "perfil") - .1, P(18, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(18, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(18, "salva"), M.dur, eu, "🔖"); M.destaca(18, "Segue", "salva"); M.assinatura(P(18, "perder"));
}
