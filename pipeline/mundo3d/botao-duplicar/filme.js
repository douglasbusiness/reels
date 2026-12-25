// "Botão novo no Gerenciador" — notícia de 18 a 21/12/2026 (JXT Group, citando The PPC Times e Jon Loomer):
// opção "duplicar e trocar mídia" vista no menu de ações do anúncio (a Meta não anunciou nem documentou o que copia);
// posicionamento "anúncios no Reels do Facebook" renomeado para "Facebook Reel Overlay" (banner sobre o Reels; barato, rende pouco por impressão).
// Conselho das fontes: testar em 1 anúncio e conferir configurações, rastreamento e aprimoramentos; olhar o detalhamento por posicionamento.
// + Seleta: criativo novo nunca na campanha que vende (testar em campanha nova).
// Estilo Mundo 3D, cenário deserto, metáfora: farol montado peça por peça (base, torre, luz, telhado).
export const cenario = "deserto";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp } = U;

  // ===== quadro =====
  const PEC = [["🧪", "1 ANÚNCIO SÓ", "#2f7df6", 7], ["🔍", "CONFERIR A CÓPIA", "#ff7a1a", 9], ["📊", "VER O POSICIONAMENTO", "#e0a800", 11], ["✂️", "TIRAR SE NÃO VENDE", "#ee3148", 13]];
  const est = t => { let e = 0; [L(1), L(3), L(4), L(5), L(6), L(16)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1f6fd1", "#123f8a"], ["#f6f8fc", "#dde6f4"], ["#5a1022", "#1f0710"], ["#7a4df0", "#3a1f95"], ["#e08a00", "#9a4b00"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 1 || e === 5 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { if (k <= 0) return; c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("BOTÃO NOVO", w / 2, 100, 84); tx("NO GERENCIADOR", w / 2, 195, 62, "#ffd21f"); const k = ent(P(0, "botão")); cx(130, 330, w - 260, 150, "#ffd21f", "#fff", k); if (k > .4) tx("👆 NOVO", w / 2, 408, 70, "#14213d"); const q = ent(P(0, "bagunçar")); emo("😬", w / 2, 690, 170, q); }
    if (e === 1) { tx("MENU DE AÇÕES", w / 2, 90, 60); ["DUPLICAR", "DUPLICAR E TROCAR MÍDIA", "COPIAR"].forEach((s, i) => { const y = 200 + i * 150, k = ent(L(1) + .15 + i * .12), hl = i === 1 && t > P(1, "duplicar"); cx(40, y, w - 80, 120, hl ? "#ffd21f" : "#fff", hl ? "#e08a00" : "#b9c5d8", k); if (k > .4) tx(s, w / 2, y + 62, 46, "#14213d", w - 130); }); if (t > P(1, "menu")) emo("👀", w / 2, 760, 120, ent(P(1, "menu"))); }
    if (e === 2) { tx("O QUE ELE", w / 2, 100, 84); tx("COPIA?", w / 2, 200, 100, "#ffd21f"); emo("❓", w / 2 - 140, 420, 170, ent(P(3, "explicou"))); emo("❓", w / 2 + 140, 470, 140, ent(P(3, "copia"))); const k = ent(P(3, "anunciou")); cx(70, 620, w - 140, 130, "#ee3148", "#fff", k); if (k > .4) tx("SEM EXPLICAÇÃO", w / 2, 688, 56, "#fff"); }
    if (e === 3) { tx("NOME NOVO", w / 2, 100, 90); const a = ent(L(4) + .2); cx(50, 230, w - 100, 120, "#fff", null, a); if (a > .4) { tx("ANÚNCIOS NO REELS", w / 2, 292, 50, "#7a7f8c", w - 140); c.strokeStyle = "#ee3148"; c.lineWidth = 10; c.beginPath(); c.moveTo(80, 292); c.lineTo(80 + (w - 160) * seg(t, P(4, "mudou"), P(4, "mudou") + .4), 292); c.stroke(); } emo("⬇️", w / 2, 430, 90, ent(P(4, "chama"))); const b = ent(P(4, "chama") + .2); cx(40, 510, w - 80, 230, "#ffd21f", "#fff", b); if (b > .4) { tx("FACEBOOK", w / 2, 580, 70, "#14213d"); tx("REEL OVERLAY", w / 2, 670, 74, "#14213d"); } }
    if (e === 4) { tx("BANNER EM CIMA", w / 2, 90, 64); tx("DO REELS", w / 2, 175, 64, "#fff4b0"); cx(w / 2 - 170, 240, 340, 520, "#1b1f2b", "#fff", ent(L(5) + .1)); if (t > L(5) + .3) { emo("🎬", w / 2, 440, 120); const k = ent(P(5, "banner")); cx(w / 2 - 150, 640, 300, 90, "#ffd21f", null, k); if (k > .4) tx("ANÚNCIO", w / 2, 686, 40, "#14213d"); } const p = ent(P(5, "barato")); if (p > 0) { cx(30, 790, 360, 110, "#22b35e", "#fff", p); if (p > .4) tx("💲 BARATO", 210, 846, 44, "#fff", 330); } const q = ent(P(5, "pouco")); if (q > 0) { cx(w - 390, 790, 360, 110, "#ee3148", "#fff", q); if (q > .4) tx("📉 RENDE POUCO", w - 210, 846, 40, "#fff", 330); } }
    if (e === 5) { tx("FAROL DA CONFERÊNCIA", w / 2, 80, 50); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); });
      const k = back(seg(t, L(15) + .1, L(15) + .4)); if (k > 0) { cx(36, 800, w - 72, 90, "#14213d", null, k); if (k > .4) tx("🔒 CAMPANHA QUE VENDE", w / 2, 846, 40, "#ffd21f", w - 110); } }
    if (e === 6) { emo("🗼", w / 2, 300, 240, ent(L(16), .35)); if (!M.modoCapa) { tx("VERBA", w / 2, 560, 130); tx("PROTEGIDA", w / 2, 690, 104, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: 1.6, z: -2.5, w: 2.1, h: 2.95, base: 1.45, cor: "#2f7df6", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.35, z: .2, gira: -.3 });
  const f1 = M.figurante(1, { x: -4.4, z: -1.2, gira: .9 }), f2 = M.figurante(0, { x: 5.4, z: -1.3, gira: -.8 }), f3 = M.figurante(3, { x: 5.0, z: -.2, gira: -.7 }), f4 = M.figurante(2, { x: -3.6, z: -1.9, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  // ===== o botão gigante =====
  const XB = -1.6, ZB = .5;
  const botao = O.livre(g => { M.add(M.caixa(1.15, .5, .9, .08), "#3b3f52", 0, .25, 0, g); M.add(M.cil(.38, .4, .22, 22), "#ee3148", 0, .6, .05, g);
    const p = M.placa(1.0, .26, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 14); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .42; c.font = `900 ${f}px Montserrat`; const s = "DUPLICAR E TROCAR MÍDIA"; while (c.measureText(s).width > w - 20) c.font = `900 ${--f}px Montserrat`; c.fillText(s, w / 2, h * .54); }, 520); p.position.set(0, .26, .46); g.add(p); }, XB, 0, ZB);
  M.pop(botao, P(0, "botão") - .05, { de: "cai" }); M.poeira(P(0, "botão") + .2, XB, .1, ZB + .4, "#f3cf96", 12); M.some(botao, L(4) + .1);
  const tampa = botao.children[1]; M.passo(t => { const a = [P(1, "duplicar"), P(2, "perfeita")]; let d = 0; a.forEach(x => { d = Math.max(d, Math.sin(Math.PI * seg(t, x, x + .3)) * .1); }); tampa.position.y = .6 - d; });
  const cur = O.cursor({ x: XB + .7, y: 1.6, z: ZB + .4, e: .45 }); M.pop(cur, L(1) + .2); M.some(cur, L(3));
  M.passo(t => { const u = eo(seg(t, L(1) + .2, P(1, "duplicar"))); cur.position.set(lerp(XB + 1.1, XB + .15, u), lerp(2.0, 1.05, u), ZB + .4); });
  // pontos de interrogação
  const interr = [0, 1, 2].map(i => O.livre(g => { const p = M.placa(.5, .5, (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .85}px "Noto Color Emoji"`; c.fillText("❓", w / 2, h / 2); }, 200); g.add(p); }, XB - .5 + i * .5, 1.5 + (i % 2) * .3, ZB));
  interr.forEach((g, i) => { M.pop(g, P(3, "explicou") + i * .15); M.some(g, L(4)); M.passo(t => { g.position.y = 1.5 + (i % 2) * .3 + Math.sin(t * 3 + i) * .06; }); });
  // celular com Reels e banner por cima
  const cel = O.livre(g => { M.add(M.caixa(.78, 1.45, .08, .08), "#1b1f2b", 0, 0, 0, g); const p = M.placa(.68, 1.32, () => { }, 300); p.position.z = .045; g.add(p);
    M.passo(t => { if (!g.visible) return; p.redesenha((c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#ff8a3d"); gr.addColorStop(1, "#7a4df0"); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${w * .4}px "Noto Color Emoji"`; c.fillText("🕺", w / 2, h * .42 + Math.sin(t * 6) * 6); c.fillStyle = "rgba(255,255,255,.8)"; c.fillRect(20, h - 30, (w - 40) * ((t * .2) % 1), 8);
      const k = back(seg(t, P(5, "banner"), P(5, "banner") + .3)); if (k > 0) { c.save(); c.translate(w / 2, h * .76); c.scale(k, k); c.fillStyle = "#ffd21f"; M.rr(c, -w * .44, -48, w * .88, 96, 14); c.fill(); c.fillStyle = "#14213d"; c.font = `900 ${w * .09}px Montserrat`; c.fillText("SEU ANÚNCIO", 0, 4); c.restore(); } }); }); }, XB, 1.3, ZB);
  M.pop(cel, L(4) + .1); M.some(cel, L(6) + .1); M.passo(t => { cel.rotation.y = .3 + Math.sin(t * 1.2) * .08; });
  const moedas = [0, 1, 2].map(i => O.moeda({ x: XB + .65, y: .9 - i * .25, z: ZB + .2, r: .12 }));
  moedas.forEach((m, i) => { M.pop(m, P(5, "barato") + i * .12, { som: "moeda" }); M.some(m, L(6)); });

  // ===== 0: botão novo =====
  M.camera(0, [-1.0, 2.0, 6.8], [-.9, 1.4, .2]); M.selo(.03, P(0, "bagunçar") - .05, "BOTÃO NOVO NO GERENCIADOR", 452);
  eu.faz(0, "apontaE", "neutro").faz(P(0, "bagunçar"), "susto", "susto"); M.etiqueta(P(0, "bagunçar") - .05, L(1) - .05, "PODE BAGUNÇAR A CAMPANHA", "vermelho"); M.emote(P(0, "bagunçar"), L(1), eu, "😬"); M.destaca(0, "bagunçar");
  // ===== 1: duplicar e trocar mídia =====
  M.camera(L(1), [-1.4, 1.35, 4.9], [-1.5, .25, .4], { d: .5 }); eu.faz(L(1), "mostra", "neutro");
  M.etiqueta(P(1, "dezoito") - .05, P(1, "duplicar") - .05, "VISTO EM 18/12", "azul"); M.etiqueta(P(1, "duplicar"), P(1, "menu") - .05, "DUPLICAR E TROCAR MÍDIA", "amarelo"); M.etiqueta(P(1, "menu"), L(2) - .05, "MENU DE AÇÕES DO ANÚNCIO", "cinza"); M.destaca(1, "duplicar", "trocar", "mídia");
  // ===== 2: parece perfeita =====
  M.camera(L(2), [-.6, 1.9, 5.4], [-.6, 1.5, .2], { d: .45 }); eu.gira(L(2), -.6).faz(L(2), "comemora", "rindo"); M.fala(P(2, "perfeita"), L(3) - .05, eu, "Que prático!", 1); M.emote(P(2, "criativo"), L(3), eu, "🤩");
  // ===== 3: a Meta não explicou =====
  M.rebobina(L(3) - .1, .5); M.camera(L(3), [.2, 2.3, 5.8], [1.3, 2.6, -2.0], { d: .45 }); eu.gira(L(3), .5).faz(L(3), "ombros", "neutro").faz(P(3, "copia"), "pensa", "neutro");
  M.etiqueta(P(3, "anunciou") - .1, P(3, "copia") - .05, "A META NÃO ANUNCIOU", "vermelho"); M.etiqueta(P(3, "copia"), L(4) - .05, "O QUE ELE COPIA?", "roxo"); M.emote(P(3, "explicou"), L(4), eu, "🤔"); M.destaca(3, "copia");
  // ===== 4: novo nome =====
  M.camera(L(4), [-1.2, 1.7, 4.8], [-1.4, 1.3, .4], { d: .45 }); eu.gira(L(4), -.4).faz(L(4), "apontaE", "neutro"); M.camera(P(4, "chama") - .05, [.4, 2.2, 5.9], [1.5, 2.7, -2.2], { d: .45 });
  M.etiqueta(P(4, "posicionamento") - .1, P(4, "chama") - .05, "POSICIONAMENTO MUDOU DE NOME", "roxo"); M.selo(P(4, "chama") + .1, L(5) - .05, "FACEBOOK REEL OVERLAY", 452); M.destaca(4, "Overlay");
  // ===== 5: banner barato que rende pouco =====
  M.camera(L(5), [-1.3, 1.3, 4.6], [-1.5, .85, .4], { d: .45 }); eu.faz(L(5), "mostra", "neutro");
  M.etiqueta(P(5, "banner") - .05, P(5, "barato") - .05, "BANNER EM CIMA DO REELS", "laranja"); M.etiqueta(P(5, "barato"), P(5, "rende") - .05, "COSTUMA SER BARATO", "verde"); M.etiqueta(P(5, "rende"), L(6) - .05, "RENDE POUCO POR IMPRESSÃO", "vermelho"); M.emote(P(5, "pouco"), L(6), eu, "📉"); M.destaca(5, "barato", "pouco"); M.som(P(5, "pouco"), "erro", .5);

  // ===== o farol =====
  const X = 2.75, Z = .35;
  const plataforma = O.livre(g => { M.add(M.cil(1.15, 1.25, .1, 24), "#c98f52", 0, .05, 0, g); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283; M.add(M.bola(.12 + (k % 3) * .03, 0), "#a5734a", Math.cos(a) * 1.15, .1, Math.sin(a) * 1.15, g); } }, X, 0, Z);
  M.pop(plataforma, P(6, "farol") - .1, { de: "cai" });
  const rot = (em, s, cor) => (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 16); c.fill(); c.strokeStyle = cor; c.lineWidth = 8; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .6}px "Noto Color Emoji"`; c.fillText(em, h * .55, h * .55); let f = h * .46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - h * 1.3) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, w / 2 + h * .3, h * .56); };
  const rotulo = (g, em, s, cor, y, r, lw = 1.25) => { const p = M.placa(lw, .24, rot(em, s, cor), 520); p.position.set(0, y, r + .03); g.add(p); };
  // 1 base de pedra
  const base = O.livre(g => { M.add(M.cil(.78, .88, .55, 10), "#8d93a0", 0, .275, 0, g); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; M.add(M.caixa(.3, .16, .1, .03), "#6f7584", Math.cos(a) * .84, .14 + (k % 2) * .24, Math.sin(a) * .84, g).rotation.y = -a + 1.57; } M.add(M.caixa(.34, .42, .08, .04), "#5a3d2b", 0, .21, .86, g); rotulo(g, "🧪", "1 ANÚNCIO SÓ", "#2f7df6", .45, .7, 1.2); }, X, .1, Z);
  // 2 torre listrada
  const torre = O.livre(g => { [0, 1, 2, 3].forEach(k => M.add(M.cil(.56 - (k + 1) * .035, .56 - k * .035, .4, 18), k % 2 ? "#ffffff" : "#e8433a", 0, .2 + k * .4, 0, g)); M.add(M.caixa(.2, .3, .06, .03), "#1b6fd1", 0, 1.0, .5, g); rotulo(g, "🔍", "CONFERIR A CÓPIA", "#ff7a1a", .55, .52, 1.25); }, X, .65, Z);
  // 3 luz
  const luz = O.livre(g => { M.add(M.cil(.5, .5, .08, 18), "#2b3040", 0, .04, 0, g); M.add(M.cil(.38, .38, .5, 14), M.mat("#ffe27a", { alfa: .85 }), 0, .33, 0, g); M.add(M.bola(.2, 2), new M.THREE.MeshBasicMaterial({ color: "#fff3a8" }), 0, .33, 0, g); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; M.add(M.cil(.02, .02, .5, 4), "#2b3040", Math.cos(a) * .38, .33, Math.sin(a) * .38, g); }
    const feixe = M.add(M.cone(.5, 2.6, 16), new M.THREE.MeshBasicMaterial({ color: "#fff6b0", transparent: true, opacity: .22, depthWrite: false }), 0, .33, 0, g); feixe.rotation.z = 1.57; feixe.geometry.translate(0, -1.3, 0); feixe.castShadow = false; g.feixe = feixe;
    rotulo(g, "📊", "VER O POSICIONAMENTO", "#e0a800", -.16, .55, 1.45); }, X, 2.25, Z);
  M.passo(t => { luz.feixe.rotation.y = t * 1.4; luz.feixe.visible = t > L(12); });
  // 4 telhado
  const telhado = O.livre(g => { M.add(M.cone(.55, .5, 16), "#e8433a", 0, .25, 0, g); M.add(M.bola(.08, 1), "#ffd21f", 0, .55, 0, g); const p = M.placa(1.25, .24, rot("✂️", "TIRAR SE NÃO VENDE", "#ee3148"), 520); p.position.set(0, .85, .1); g.add(p); }, X, 2.83, Z);
  const PECAS = [[base, 7, 8, .3], [torre, 9, 10, 1.2], [luz, 11, 12, 2.4], [telhado, 13, 14, 3.0]];
  PECAS.forEach(([g, li, lf, y]) => { const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, y, Z + .6, "#f3cf96", 10); M.brilha(g, L(lf) + .05, .75); });

  // objetos de apoio (direita do farol)
  const XA = X + 1.3, ZA = 1.0;
  const cartao = (cor, dx, em) => O.livre(g => { M.add(M.caixa(.36, .48, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.32, .44, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .38}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .45); c.fillStyle = "#fff"; c.font = `900 ${h * .13}px Montserrat`; c.fillText("ANÚNCIO", w / 2, h * .85); }, 240); p.position.z = .025; g.add(p); }, XA + dx, 1.0, ZA);
  const cards = [cartao("#9aa3b2", -.42, "🎬"), cartao("#2f7df6", 0, "🧪"), cartao("#9aa3b2", .42, "🎬")];
  cards.forEach((g, i) => { M.pop(g, P(7, "teste") + i * .1); M.some(g, L(9)); }); M.brilha(cards[1], P(7, "só"), .6);
  M.passo(t => { const k = seg(t, P(7, "nunca"), P(7, "nunca") + .3); [0, 2].forEach(i => { cards[i].position.y = 1.0 - k * .1; cards[i].rotation.z = (i ? 1 : -1) * k * .25; }); cards[1].position.y = 1.0 + Math.sin(t * 3) * .03; });
  const lupa = O.livre(g => { M.add(new M.THREE.TorusGeometry(.26, .05, 8, 22), "#2b3040", 0, 0, 0, g); M.add(M.cil(.24, .24, .02, 20), M.mat("#bfe6ff", { alfa: .55 }), 0, 0, 0, g).rotation.x = 1.57; const c = M.add(M.cil(.045, .05, .45, 8), "#8a5a34", .3, -.3, 0, g); c.rotation.z = .8; }, XA, 2.0, ZA);
  M.pop(lupa, P(9, "cópia") - .1); M.some(lupa, L(11)); M.passo(t => { lupa.position.x = XA + Math.sin(t * 2.2) * .35; lupa.position.y = 2.0 + Math.cos(t * 2.2) * .12; });
  const checks = ["CONFIGURAÇÕES", "RASTREAMENTO", "APRIMORAMENTOS"].map((s, i) => O.livre(g => { const p = M.placa(1.2, .22, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 14); c.fill(); c.strokeStyle = "#22b35e"; c.lineWidth = 6; c.stroke(); c.fillStyle = "#22b35e"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .55}px Montserrat`; c.fillText("✓", h * .5, h * .55); c.fillStyle = "#14213d"; let f = h * .42; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - h * 1.3) c.font = `900 ${--f}px Montserrat`; c.fillText(s, w / 2 + h * .25, h * .56); }, 420); g.add(p); }, XA + .15, 1.6 - i * .25, ZA + .15));
  checks.forEach((g, i) => { M.pop(g, P(9, ["configurações", "rastreamento", "aprimoramentos"][i]) - .05); M.some(g, L(11)); });
  // barras por posicionamento
  const barras = O.livre(g => { [[.9, "#9aa3b2"], [.55, "#9aa3b2"], [1.3, "#e0a800"]].forEach(([hh, cor], i) => { const b = M.add(M.caixa(.24, 1, .24, .03), cor, -.35 + i * .35, 0, 0, g); b.userData.h = hh; }); }, XA, 0, ZA - .1);
  M.pop(barras, P(11, "detalhamento") - .1); M.some(barras, L(15)); M.passo(t => barras.children.forEach((b, i) => { const k = eo(seg(t, P(11, "detalhamento") + i * .15, P(11, "detalhamento") + .6 + i * .15)); const hh = b.userData.h * (i === 2 && t > P(13, "tire") ? 1 - eo(seg(t, P(13, "tire"), P(13, "tire") + .4)) * .97 : 1) * Math.max(k, .01); b.scale.y = hh; b.position.y = hh / 2; }));
  const tesoura = O.livre(g => { const p = M.placa(.6, .6, (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .85}px "Noto Color Emoji"`; c.fillText("✂️", w / 2, h / 2); }, 220); g.add(p); }, XA + .35, 1.7, ZA + .1);
  M.pop(tesoura, P(13, "vende")); M.some(tesoura, L(15)); M.passo(t => { tesoura.rotation.z = Math.sin(t * 9) * .25; });
  M.som(P(13, "tire"), "estoura", .7);
  // cadeado da campanha que vende + caixa da campanha nova
  const camp = (cor, s, dx) => O.caixote({ x: XA + dx, z: ZA - .2, w: .8, h: .5, d: .6, cor: "#d9a066", faixa: cor, desenho: (c, w, h) => { c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .36; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - 30) c.font = `900 ${--f}px Montserrat`; c.fillText(s, w / 2, h * .55); } });
  const cVende = camp("#22b35e", "VENDE", -.45), cNova = camp("#2f7df6", "NOVA", .45);
  M.pop(cVende, L(15) + .1, { de: "cai" }); M.pop(cNova, P(15, "nova") - .1, { de: "cai" }); [cVende, cNova].forEach(g => M.some(g, L(16) + .2));
  const cad = O.livre(g => { const p = M.placa(.45, .45, (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .85}px "Noto Color Emoji"`; c.fillText("🔒", w / 2, h / 2); }, 200); g.add(p); }, XA - .45, .85, ZA + .15);
  M.pop(cad, P(15, "vende")); M.some(cad, L(16) + .2);

  // ===== 6: vamos montar =====
  M.camera(L(6), [1.2, 2.1, 7.8], [1.6, 2.0, -.6], { d: .5 }); eu.vai(L(6), 1.45, 1.1, .9).gira(L(6), 1.2).gira(L(6) + .9, .55).faz(L(6) + .85, "aponta", "rindo");
  M.etiqueta(P(6, "farol") - .1, P(6, "quatro") - .05, "O FAROL DA CONFERÊNCIA", "azul"); M.etiqueta(P(6, "quatro"), L(7) - .05, "4 PEÇAS", "amarelo"); M.emote(P(6, "farol"), L(7), eu, "🗼");
  const plano = t => M.camera(t, [2.6, 2.0, 8.6], [2.75, 1.5, .2], { d: .5 });
  const perto = (y, t) => M.camera(t, [X + .5, y + .6, 6.4], [X + .5, y, Z], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 base: um anúncio só
  perto(.5, L(7)); eu.faz(L(7), "aponta", "neutro"); M.camera(P(7, "teste") + .2, [XA, 1.3, 4.4], [XA, 1.0, ZA], { d: .45 });
  M.etiqueta(P(7, "teste") - .05, P(7, "nunca") - .05, "TESTE EM 1 ANÚNCIO SÓ", "azul"); M.etiqueta(P(7, "nunca"), L(8) - .05, "NUNCA EM TODOS DE UMA VEZ", "vermelho"); M.emote(P(7, "só"), L(8), eu, "🧪");
  fecha(8, 0, "A BASE DO FAROL", "base");
  // 2 torre: conferir a cópia
  perto(1.2, L(9)); eu.faz(L(9), "pensa", "neutro"); M.camera(P(9, "confira") - .1, [XA + .15, 1.45, 5.3], [XA + .15, 1.0, ZA], { d: .45 });
  M.etiqueta(P(9, "cópia") - .1, P(9, "configurações") - .05, "ABRA A CÓPIA", "laranja"); M.etiqueta(P(9, "ligar") - .3, L(10) - .05, "SÓ DEPOIS LIGA", "verde"); M.emote(P(9, "cópia"), L(10), eu, "🔍");
  fecha(10, 1, "A TORRE", "torre");
  // 3 luz: detalhamento
  perto(2.4, L(11)); eu.faz(L(11), "aponta", "neutro"); M.camera(P(11, "detalhamento") + .1, [XA, 1.2, 4.6], [XA, .7, ZA], { d: .45 });
  M.etiqueta(P(11, "detalhamento") - .1, P(11, "verba") - .05, "DETALHAMENTO POR POSICIONAMENTO", "amarelo"); M.etiqueta(P(11, "verba"), L(12) - .05, "QUANTO FOI PARA O OVERLAY?", "roxo"); M.emote(P(11, "verba"), L(12), eu, "📊");
  fecha(12, 0, "A LUZ", "luz");
  // 4 telhado: tirar
  perto(2.9, L(13)); eu.faz(L(13), "cruza", "bravo"); M.camera(P(13, "vende") - .2, [XA, 1.3, 4.6], [XA + .1, .9, ZA], { d: .45 });
  M.etiqueta(P(13, "verba") - .1, P(13, "tire") - .05, "MUITA VERBA, POUCA VENDA", "vermelho"); M.etiqueta(P(13, "tire"), L(14) - .05, "TIRE O POSICIONAMENTO", "verde"); M.emote(P(13, "tire"), L(14), eu, "✂️");
  fecha(14, 1, "O TELHADO", "telhado");
  // ===== 15: campanha que vende =====
  M.camera(L(15), [XA, 1.2, 5.7], [XA, .05, ZA], { d: .45 }); eu.faz(L(15), "cruza", "neutro").faz(P(15, "Teste"), "aponta", "rindo");
  M.etiqueta(P(15, "nunca") - .1, P(15, "Teste") - .05, "NÃO MEXA NA QUE VENDE", "vermelho"); M.etiqueta(P(15, "Teste"), L(16) - .05, "TESTE EM CAMPANHA NOVA", "azul"); M.destaca(15, "nunca", "nova");
  // ===== 16: parabéns =====
  M.camera(L(16), [2.3, 2.4, 10.2], [2.5, 1.7, -.4], { d: .5 }); M.estouro(L(16) + .05, P(16, "protege") + .1, "VERBA PROTEGIDA!", 330); M.som(L(16), "vitoria"); M.confete(L(16) + .05, X, 3.2, .6, 90); M.confete(L(16) + .3, .9, 2.6, .6, 70);
  M.selo(P(16, "protege") + .12, L(17) - .05, "FAROL MONTADO", 452); M.destaca(16, "Parabéns", "protege");
  f3.vai(L(16) - .3, 4.3, 1.4, .9).gira(L(16) + .6, -1.2); f4.vai(L(16) - .2, .2, -.6, 1.0).gira(L(16) + .8, .5);
  eu.gira(L(16), .2).faz(L(16), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(16) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(16), .4); PECAS.forEach(([g], i) => M.brilha(g, L(16) + .2 + i * .08, .5));
  // ===== 17: amigo =====
  M.camera(L(17), [.3, 1.75, 5.6], [1.0, 1.5, .6], { d: .45 }); eu.vai(L(17) - .3, .8, 1.3, .5).gira(L(17), .9).faz(L(17) + .1, "aponta", "rindo"); M.etiqueta(P(17, "amigo") - .1, L(18) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(17, "olhar"), L(18), eu, "😅"); M.destaca(17, "amigo");
  // ===== 18: CTA =====
  M.camera(L(18), [1.0, 1.85, 7.0], [1.4, 1.6, .6]); eu.gira(L(18), .1).faz(L(18), "acena", "rindo"); M.etiqueta(P(18, "perfil") - .1, P(18, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(18, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(18, "salva"), M.dur, eu, "🔖"); M.destaca(18, "Segue", "salva"); M.assinatura(P(18, "perder"));
}
