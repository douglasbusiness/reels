// "Meta de custo tem hora certa" (Seleta: meta de custo só com criativo validado) — estilo Mundo 3D,
// cenário neve, metáfora: boneco de neve montado parte por parte (base, corpo, cabeça e chapéu).
export const cenario = "neve";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo, lerp } = U;
  const tFim = L(17);

  // ===== quadro do gerenciador =====
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(5), tFim].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1b6fe0", "#123c8f"], ["#7a4df0", "#3a1f95"], ["#f6f8fc", "#dde6f4"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = [2, 4, 5].includes(e) ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { if (k <= 0) return; c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("QUANTO VOCÊ", w / 2, 95, 70); tx("ACEITA PAGAR?", w / 2, 175, 70); cx(60, 260, w - 120, 300, "#fff"); tx("R$ ?", w / 2, 410, 170, "#1b6fe0"); tx("POR VENDA", w / 2, 640, 64, "#ffd21f");
      const k = .5 + .4 * Math.sin(t * 2.2); c.fillStyle = "rgba(255,255,255,.35)"; M.rr(c, 70, 740, w - 140, 26, 13); c.fill(); c.fillStyle = "#ffd21f"; c.beginPath(); c.arc(70 + (w - 140) * k, 753, 34, 0, 7); c.fill(); }
    if (e === 1) { emo("🎯", w / 2, 190, 200, ent(L(1))); tx("META", w / 2, 380, 110); tx("DE CUSTO", w / 2, 490, 96); const k = ent(P(1, "hora")); cx(60, 590, w - 120, 150, "#ffd21f", null, k); if (k > .4) tx("⏰ HORA CERTA", w / 2, 668, 60, "#14213d", w - 160); }
    if (e === 2) { cx(26, 26, w - 52, 84, "#14213d"); tx("CAMPANHA NOVA", w / 2, 70, 46, "#fff"); emo("🆕", w / 2, 230, 170, ent(L(2))); tx("CRIATIVO NOVO", w / 2, 400, 70); const k = ent(P(2, "liga")); cx(40, 470, w - 80, 130, "#7a4df0", null, k); if (k > .4) tx("+ META DE CUSTO", w / 2, 537, 56, "#fff", w - 120); emo("🙏", w / 2, 730, 150, ent(P(2, "milagre"))); }
    if (e === 3) { const sv = t > P(3, "Ela"); if (!sv) { emo("🔍", w / 2, 210, 200); c.strokeStyle = "#ff3347"; c.lineWidth = 22; c.lineCap = "round"; const k = eo(seg(t, P(3, "não"), P(3, "não") + .3)); if (k > 0) { c.beginPath(); c.moveTo(w / 2 - 130, 90); c.lineTo(w / 2 - 130 + 260 * k, 90 + 240 * k); c.stroke(); } tx("NÃO DESCOBRE", w / 2, 430, 76, "#ff9aa8"); tx("CRIATIVO BOM", w / 2, 520, 76, "#ff9aa8"); }
      else { emo("📈", w / 2, 230, 220, ent(P(3, "Ela"))); tx("ESCALA", w / 2, 450, 120, "#7dffb0"); tx("O QUE JÁ VENDE", w / 2, 560, 70); } }
    if (e === 4) { tx("FASES DA ESCALA", w / 2, 85, 62); [["TESTE", "teste", "#ee4b86"], ["OTIMIZAÇÃO", "otimização", "#2f7df6"], ["VOLUME", "volume", "#ff7a1a"], ["META DE CUSTO", null, "#22b35e"]].forEach(([s, p, cor], i) => { const t0 = p ? P(4, p) : P(4, "volume") + .45, k = ent(t0), y = 150 + i * 165; cx(40, y, w - 80, 135, i === 3 ? cor : "#fff", cor, k); if (k > .3) { tx(i + 1 + "", 100, y + 70, 64, i === 3 ? "#fff" : cor); tx(s, 160, y + 70, 56, i === 3 ? "#fff" : "#14213d", w - 230, "left"); } }); }
    if (e === 5) { tx("BONECO DA META", w / 2, 95, 64); [["BASE", "#ee4b86", 7], ["CORPO", "#2f7df6", 9], ["CABEÇA", "#ff7a1a", 12], ["CHAPÉU", "#7a4df0", 15]].forEach(([s, cor, li], i) => { const y = 185 + i * 155, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 125, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(100, y + 63); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-16, 1); c.lineTo(-4, 14); c.lineTo(17, -12); c.stroke(); c.restore(); tx(s, 160, y + 66, 58, "#14213d", w - 230, "left"); } else tx(i + 1 + "", 100, y + 66, 56, "#b9c5d8"); }); }
    if (e === 6) { emo("⛄", w / 2, 300, 300, ent(tFim, .35)); if (!M.modoCapa) { tx("ESCALA", w / 2, 580, 120); tx("NO PONTO CERTO", w / 2, 690, 70); } }
  };
  const quadro = O.quadro({ x: 1.75, z: -2.4, w: 2.1, h: 2.95, base: 1.35, cor: "#2f7df6", desenha });

  // ===== criativo novo (cartaz) =====
  const cartaz = O.livre(g => { [-1, 1].forEach(s => M.add(M.cil(.03, .03, 1.2, 6), "#8a5a34", s * .3, .6, -.05, g)); const p = M.placa(.8, .62, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 6, 6, w - 12, h - 12, 26); c.fill(); c.lineWidth = 14; c.strokeStyle = "#7a4df0"; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .38}px "Noto Color Emoji"`; c.fillText("🎬", w / 2, h * .36); c.font = `900 ${h * .16}px Montserrat`; c.fillStyle = "#14213d"; c.fillText("CRIATIVO NOVO", w / 2, h * .78); }, 420); p.position.set(0, 1.25, 0); g.add(p); }, -1.15, 0, .55);
  cartaz.rotation.y = .35; M.pop(cartaz, L(2) + .1, { de: "cai" }); M.poeira(L(2) + .32, -1.15, .1, .8, "#ffffff"); M.some(cartaz, L(4) + .1, { som: "pop" });
  const nuv = O.nuvem({ x: .02, y: 2.62, z: .12, e: .95 }); M.pop(nuv, P(3, "não") - .05, { som: "trovao" }); M.some(nuv, P(3, "Ela"), { som: "pop" });

  // ===== escada das fases =====
  const DEG = [["TESTE", "#ee4b86", "teste"], ["OTIMIZAÇÃO", "#2f7df6", "otimização"], ["VOLUME", "#ff7a1a", "volume"], ["META", "#22b35e", null]];
  const degraus = DEG.map(([s, cor, p], i) => { const hh = .32 * (i + 1), g = O.livre(g => { M.add(M.caixa(.6, hh, .7, .05), "#8fa3c4", 0, hh / 2, 0, g); M.add(M.caixa(.64, .07, .74, .03), cor, 0, hh - .02, 0, g); const pl = M.placa(.56, .2, (c, w, h) => { c.fillStyle = cor; M.rr(c, 2, 2, w - 4, h - 4, 14); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .56; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w * .9) c.font = `900 ${--f}px Montserrat`; c.fillText(s, w / 2, h * .55); }, 420); pl.position.set(0, hh - .16, .356); g.add(pl); }, -2.55 + i * .62, 0, .35); const t0 = p ? P(4, p) : P(4, "volume") + .45; M.pop(g, t0, { de: "cai" }); M.poeira(t0 + .2, -2.55 + i * .62, .1, .7, "#ffffff", 10); M.some(g, L(6)); return g; });
  M.brilha(degraus[3], P(4, "volume") + .75, .7);

  // ===== o boneco de neve =====
  const X = 2.55, Z = .3, neve = M.mat("#f7fbff");
  const etq = (em, s, cor, w = .74, h = .36) => M.placa(w, h, (c, a, b) => { c.fillStyle = "#fff"; M.rr(c, 5, 5, a - 10, b - 10, 22); c.fill(); c.lineWidth = 11; c.strokeStyle = cor; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${b * .5}px "Noto Color Emoji"`; c.fillText(em, b * .5, b * .54); let f = b * .3; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > a - b * .95 - 18) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.textAlign = "left"; c.fillText(s, b * .92, b * .55); }, 420);
  const base = O.livre(g => { M.add(M.bola(.62, 2), neve, 0, .58, 0, g); const p = etq("✅", "CRIATIVO VALIDADO", "#ee4b86", 1.15, .44); p.position.set(0, .55, .66); g.add(p); }, X, 0, Z);
  const corpo = O.livre(g => { M.add(M.bola(.46, 2), neve, 0, 0, 0, g); [0, 1].forEach(i => M.add(M.bola(.045, 1), "#20232e", 0, .26 - i * .2, .44 - i * .02, g)); const p = etq("🛒", "1-1-1 COMPRAS", "#2f7df6", .98, .4); p.position.set(0, -.06, .5); g.add(p); }, X, 1.55, Z);
  const cabeca = O.livre(g => { M.add(M.bola(.34, 2), neve, 0, 0, 0, g); [-1, 1].forEach(s => M.add(M.bola(.045, 1), "#20232e", s * .12, .08, .3, g)); const n = M.add(M.cone(.06, .3, 8), "#ff7a1a", 0, -.02, .43, g); n.rotation.x = 1.57; for (let i = 0; i < 5; i++) M.add(M.bola(.025, 0), "#20232e", (i - 2) * .06, -.14 - Math.abs(i - 2) * -.015, .3, g); const cach = M.add(M.cil(.3, .32, .1, 14), "#ee3148", 0, -.3, 0, g); }, X, 2.3, Z);
  const meta = O.livre(g => { const p = etq("🎯", "META = CPA MÉDIO", "#ff7a1a", 1.1, .4); g.add(p); }, X + .02, 2.85, Z + .55);
  const chapeu = O.livre(g => { M.add(M.cil(.4, .4, .05, 18), "#1a1d29", 0, 0, 0, g); M.add(M.cil(.25, .26, .42, 16), "#1a1d29", 0, .22, 0, g); M.add(M.cil(.262, .262, .08, 16), "#7a4df0", 0, .07, 0, g); const p = M.placa(.36, .14, (c, w, h) => { c.fillStyle = "#ffd21f"; M.rr(c, 2, 2, w - 4, h - 4, 10); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .62}px Montserrat`; c.fillText("R$ 100", w / 2, h * .56); }, 500); p.position.set(0, .26, .265); g.add(p); }, X, 2.62, Z);
  chapeu.rotation.z = -.08;
  const PEC = [[base, 6], [corpo, 8], [cabeca, 10], [chapeu, 13]];
  PEC.forEach(([g, li], i) => { const t = L(li) + .15; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, .15 + i * .6, Z + .6, "#ffffff", 14); });
  M.pop(meta, P(10, "valor") + .05); M.some(meta, L(13) + .1);
  [[base, 7], [corpo, 9], [cabeca, 12], [chapeu, 15]].forEach(([g, li]) => M.brilha(g, L(li) + .05, .75));
  // ±3 reais
  const plus = [["−R$ 3", "#2f7df6", -.72, "baixo"], ["+R$ 3", "#ee3148", .72, "cima"]].map(([s, cor, dx, p]) => { const g = O.livre(g => { const pl = M.placa(.56, .3, (c, w, h) => { c.fillStyle = cor; M.rr(c, 4, 4, w - 8, h - 8, 20); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .5}px Montserrat`; c.fillText(s, w / 2, h * .56); }, 420); g.add(pl); }, X + dx, 2.3, Z + .5); M.pop(g, P(11, p)); M.some(g, L(12) + .1); return g; });
  M.passo(t => plus.forEach((g, i) => { g.position.y = 2.3 + Math.sin(t * 3 + i * 3) * .08; }));
  // máquina de verba que gasta rápido
  const maq = O.cofreMaquina({ x: -1.35, z: .15, rotulo: "VERBA" }); maq.rotation.y = .35; M.pop(maq, P(13, "verba") - .05, { de: "cai" }); M.poeira(P(13, "verba") + .17, -1.35, .1, .5, "#ffffff"); M.some(maq, L(16) + .2);
  M.passo(t => { maq.botao.rotation.z = -2.2 * eo(seg(t, P(13, "verba"), P(13, "verba") + .6)); });
  for (let i = 0; i < 12; i++) { const m = O.moeda({}), t0 = P(14, "gasta") - .3 + i * .1; M.passo(t => { const u = seg(t, t0, t0 + .5); m.visible = u > 0 && u < 1; m.position.set(-1.35 + u * 1.1 + (i % 3) * .1, 1.4 + Math.sin(u * 3.14) * 1.2, .65 + (i % 2) * .2); m.rotation.y = t * 14; }); M.som(t0 + .45, "moeda", .45); }

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: 0, gira: .9 });
  const f1 = M.figurante(0, { x: 4.4, z: -.4, gira: -.75 }), f2 = M.figurante(1, { x: 5.1, z: -1.4, gira: -.8 }), f3 = M.figurante(2, { x: -.3, z: -1.7, gira: .45 }), f4 = M.figurante(3, { x: -2.9, z: -1.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  // ===== 0: quanto aceita pagar =====
  M.camera(0, [-2.4, 1.9, 6.2], [.9, 2.05, -.9]); M.camera(P(0, "quanto") - .1, [-.2, 2.2, 5.6], [1.45, 2.35, -1.9], { d: .45 });
  M.pop(quadro, .02); eu.faz(0, "apontaE", "feliz").faz(P(0, "aceita"), "pensa", "neutro"); M.etiqueta(.05, P(0, "quanto") - .05, "EXISTE UM JEITO", "azul"); M.etiqueta(P(0, "quanto"), L(1) - .05, "VOCÊ DIZ QUANTO PAGA", "amarelo"); M.emote(P(0, "venda") - .2, L(1), eu, "💰");
  // ===== 1: meta de custo, hora certa =====
  M.camera(L(1), [-.7, 1.7, 4.6], [.0, 1.5, 0], { d: .4 }); M.camera(P(1, "hora") - .1, [-.4, 2.1, 6.0], [1.3, 2.2, -1.6], { d: .45 }); eu.gira(L(1), .2).faz(L(1), "mostra", "rindo").faz(P(1, "hora"), "aponta", "neutro"); M.selo(L(1) + .1, P(1, "Mas"), "META DE CUSTO", 452); M.etiqueta(P(1, "hora") - .1, L(2) - .05, "TEM HORA CERTA", "laranja"); M.emote(P(1, "hora"), L(2), eu, "⏰");
  // ===== 2: criativo novo + milagre =====
  M.camera(L(2), [-1.7, 1.7, 5.1], [-.75, 1.3, .3], { d: .5 }); eu.gira(L(2), -.6).faz(L(2) + .1, "apontaE", "feliz").faz(P(2, "espera"), "segura", "rindo"); M.etiqueta(P(2, "criativo") - .1, P(2, "liga") - .05, "CRIATIVO NOVO", "roxo"); M.etiqueta(P(2, "liga"), P(2, "espera") - .05, "+ META DE CUSTO", "azul"); M.emote(P(2, "milagre") - .1, L(3), eu, "🙏"); M.fala(P(2, "espera"), L(3) - .05, eu, "Vai, milagre!", 1); M.confete(P(2, "milagre"), -1.1, 1.7, .7, 30, ["#ffd21f", "#ffffff"], 1.2);
  // ===== 3: não descobre =====
  M.camera(L(3), [.3, 1.6, 5.4], [.1, 1.7, 0], { d: .4, tremor: .04 }); eu.gira(L(3), .1).faz(L(3), "triste", "triste"); M.som(P(3, "não"), "erro", .8); M.etiqueta(P(3, "não"), P(3, "Ela") - .05, "NÃO DESCOBRE CRIATIVO", "vermelho");
  M.camera(P(3, "Ela"), [-.5, 2.2, 6.4], [1.35, 2.3, -1.7], { d: .45 }); eu.faz(P(3, "Ela"), "aponta", "feliz"); M.clarao(P(3, "Ela")); M.etiqueta(P(3, "escalar") - .05, L(4) - .05, "ESCALA O QUE JÁ VENDE", "verde");
  // ===== 4: fases =====
  M.camera(L(4), [-1.75, 1.25, 6.0], [-1.85, .45, .3], { d: .5 }); eu.gira(L(4), -1.1).faz(L(4), "apontaE", "neutro").faz(P(4, "volume") + .45, "comemora", "rindo"); M.etiqueta(P(4, "depois") - .1, P(4, "volume") + .4, "DEPOIS DO TESTE", "rosa"); M.etiqueta(P(4, "volume") + .45, L(5) - .05, "AÍ SIM: META DE CUSTO", "verde"); M.emote(P(4, "volume") + .5, L(5), eu, "⭐");
  // ===== 5: vamos montar =====
  M.rebobina(L(5) - .1, .5); eu.vai(L(5), 1.05, 1.0, .8).gira(L(5), 1.2).gira(L(5) + .8, .55).faz(L(5) + .75, "aponta", "rindo");
  M.camera(L(5), [1.95, 1.9, 8.6], [2.15, 1.55, .1], { d: .7 }); M.etiqueta(P(5, "boneco") - .1, L(6) - .05, "BONECO DE NEVE: 4 PARTES", "azul"); M.emote(P(5, "neve"), L(6), eu, "⛄");
  const perto = (y, li, lado = 1, t) => M.camera(t ?? L(li), [X - .7 * lado, y + .4, 5.3], [X - .1, y + .1, Z], { d: .45 });
  const plano = li => M.camera(L(li), [1.95, 1.9, 8.6], [2.15, 1.55, .1], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta") => eu.gira(L(li), .95).faz(L(li), pose, "feliz");
  // 1 base
  perto(.6, 6, -1); olha(6); M.etiqueta(P(6, "criativo") - .1, P(6, "vende") - .05, "SÓ CRIATIVO VALIDADO", "rosa"); M.etiqueta(P(6, "vende"), L(7) - .05, "MANTENDO O CUSTO POR VENDA", "verde");
  fecha(7, 0, "A BASE", "base");
  // 2 corpo
  perto(1.5, 8, 1); olha(8, "pensa"); M.etiqueta(P(8, "campanha") - .1, P(8, "objetivo") - .05, "CAMPANHA 1-1-1", "azul"); M.etiqueta(P(8, "objetivo"), L(9) - .05, "OBJETIVO: COMPRAS", "verde"); M.emote(P(8, "compras"), L(9), eu, "🛒");
  fecha(9, 1, "O CORPO", "corpo");
  // 3 cabeça
  perto(2.3, 10, -1); olha(10); M.etiqueta(P(10, "conjunto") - .1, P(10, "valor") - .05, "META DE CUSTO POR RESULTADO", "laranja"); M.camera(P(10, "valor"), [X + .5, 2.75, 4.6], [X, 2.6, Z], { d: .45 }); M.etiqueta(P(10, "valor") + .05, L(11) - .05, "CPA MÉDIO DAS QUE DÃO LUCRO", "verde");
  M.camera(L(11), [X - .2, 2.5, 6.4], [X, 2.3, Z], { d: .45 }); eu.faz(L(11), "ombros", "neutro").faz(P(11, "equilíbrio"), "mostra", "rindo"); M.etiqueta(P(11, "alterne") - .05, P(11, "achar") - .05, "± R$ 3 ENTRE CAMPANHAS", "azul"); M.etiqueta(P(11, "achar"), L(12) - .05, "PONTO DE EQUILÍBRIO", "roxo"); M.emote(P(11, "equilíbrio"), L(12), eu, "⚖️");
  fecha(12, 2, "A CABEÇA", "cabeça");
  // 4 chapéu + verba
  M.camera(L(13), [-.7, 1.9, 6.4], [-.6, 1.4, .3], { d: .5 }); olha(13); eu.vai(L(13) - .2, -.05, .95, .6).vai(L(16), 1.05, 1.0, .7).gira(L(13), -.5).faz(L(13), "apontaE", "feliz"); M.etiqueta(P(13, "mais") - .1, P(13, "aula") - .05, "COMECE COM MAIS VERBA", "amarelo"); M.etiqueta(P(13, "aula"), P(13, "mantenha") - .05, "AULA: R$ 100", "verde"); M.etiqueta(P(13, "mantenha"), L(14) - .05, "E MANTENHA", "azul");
  M.camera(L(14), [-.75, 1.8, 5.6], [-.6, 1.35, .4], { d: .45, tremor: .04 }); eu.faz(L(14), "susto", "susto"); M.etiqueta(P(14, "sensível") - .1, L(15) - .05, "GASTA RÁPIDO", "vermelho"); M.emote(P(14, "gasta"), L(15), eu, "💸", { n: 3 });
  fecha(15, 3, "O CHAPÉU", "chapéu");
  // ===== 16: otimização igual =====
  M.camera(L(16), [.9, 2.0, 6.6], [1.5, 1.7, -.3], { d: .5 }); eu.gira(L(16), .6).faz(L(16), "pensa", "neutro").faz(P(16, "desliga"), "cruza", "bravo").faz(P(16, "Vendendo"), "comemora", "rindo");
  M.etiqueta(P(16, "otimização") - .1, P(16, "não") - .05, "OTIMIZAÇÃO IGUAL", "cinza"); M.etiqueta(P(16, "não"), P(16, "Vendendo") - .05, "SEM FINALIZAÇÃO? DESLIGA", "vermelho"); M.etiqueta(P(16, "Vendendo"), L(17) - .05, "VENDENDO? ESCALA DIÁRIA", "verde");
  M.camera(P(16, "Vendendo"), [X - .3, 2.4, 6.4], [X - .4, 1.9, Z], { d: .45 }); M.som(P(16, "desliga"), "erro", .6);
  // ===== 17: parabéns =====
  M.camera(L(17), [1.95, 2.2, 9.8], [2.1, 1.9, -.4], { d: .5 }); M.estouro(L(17) + .05, P(17, "meta") + .1, "PARABÉNS!", 330); M.som(L(17), "vitoria"); M.confete(L(17) + .05, X, 3.2, .6, 90); M.confete(L(17) + .3, .6, 2.6, .6, 70); M.selo(P(17, "meta") + .12, L(18) - .05, "META NA HORA CERTA", 452); M.destaca(17, "Parabéns");
  eu.gira(L(17), .2).faz(L(17), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(17) + i * .07, "comemora", "rindo")); M.brilha(quadro, L(17), .4); PEC.forEach(([g], i) => M.brilha(g, L(17) + .2 + i * .1, .5));
  // ===== 18: amigo =====
  M.camera(L(18), [.1, 1.75, 5.4], [1.0, 1.5, .4], { d: .45 }); f1.vai(L(18), 2.0, 1.4, .9).gira(L(18) + .9, -1.4).faz(L(18) + .9, "acena", "feliz"); eu.gira(L(18), .9).faz(L(18) + .1, "aponta", "rindo"); M.etiqueta(P(18, "amigo") - .1, L(19) - .05, "MANDA PARA QUEM QUER ESCALAR", "verde"); M.emote(P(18, "validou"), L(19), f1, "😅"); M.destaca(18, "amigo");
  // ===== 19: CTA =====
  M.camera(L(19), [.9, 1.85, 7.0], [1.4, 1.7, .3]); eu.gira(L(19), .1).faz(L(19), "acena", "rindo"); M.etiqueta(P(19, "perfil") - .1, P(19, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(19, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(19, "salva"), M.dur, eu, "🔖"); M.destaca(19, "Segue", "salva"); M.assinatura(P(19, "perder"));
}
