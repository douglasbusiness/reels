// "Nada ganha do volume" — estilo Mundo 3D, cenário noite, metáfora: tudo numa campanha só (um vagão sozinho) × trem do volume; objeto montado: trem (locomotiva das 10 campanhas, vagão do dia do volume, vagão do isolamento, trilho protegido)
export const cenario = "noite";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo } = U;
  const VERM = "#ee3148", VERD = "#22b35e";
  const tCansa = L(1), tMonta = L(6), tFim = L(16);

  // ===== quadro =====
  const est = t => t < tCansa ? 0 : t < tMonta ? 1 : t < tFim ? 2 : 3;
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1fa35a", "#0d5f7d"], ["#5a1022", "#1f0710"], ["#fffdf6", "#e9eef7"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 2 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("1 CAMPANHA", w / 2, 100, 70); tx("TODA A VERBA", w / 2, 180, 60, "#ffd21f"); c.fillStyle = "rgba(255,255,255,.18)"; M.rr(c, 60, 260, w - 120, 380, 26); c.fill(); emo("📦", w / 2, 420, 170, ent(.1)); for (let i = 0; i < 6; i++) emo("💰", 110 + i * 82, 590, 56, ent(P(0, "verba") + i * .06)); }
    if (e === 1) {
      tx("VENDAS", w / 2, 100, 86, "#ffb3bf"); tx("SUMIRAM", w / 2, 190, 86, "#fff");
      for (let i = 0; i < 6; i++) { const a = (300 - i * 48) * Math.max(.04, 1 - seg(t, tCansa + i * .08, tCansa + .6 + i * .08)); c.fillStyle = "#ff6b7d"; M.rr(c, 70 + i * 92, h - 80 - a, 66, Math.max(6, a), 8); c.fill(); }
      if (t > L(3)) { const k = ent(P(3, "duplicar")); if (k > 0) { c.save(); c.translate(w / 2, 330); c.scale(k, k); c.fillStyle = "#fff"; M.rr(c, -270, -55, 540, 110, 22); c.fill(); c.restore(); tx("MESMO CRIATIVO ✗", w / 2, 334, 46, VERM, 480); } }
      if (t > L(4)) { const k = ent(P(4, "só")); if (k > 0) { c.save(); c.translate(w / 2, 470); c.scale(k, k); c.fillStyle = "#ffd21f"; M.rr(c, -270, -55, 540, 110, 22); c.fill(); c.restore(); tx("ERA TER UMA SÓ", w / 2, 474, 50, "#14213d", 480); } }
    }
    if (e === 2) {
      tx("TREM DO", w / 2, 80, 66); tx("VOLUME", w / 2, 155, 66, "#7a4df0"); c.strokeStyle = "#c9cfdb"; c.setLineDash([14, 10]); c.lineWidth = 4; c.beginPath(); c.moveTo(40, 205); c.lineTo(w - 40, 205); c.stroke(); c.setLineDash([]);
      [["🚂", "10 CAMPANHAS NO CPA", 7], ["🕛", "1 DIA DE VOLUME", 9], ["✂️", "SEG E TER: ISOLA", 11], ["🛡️", "NÃO MEXA NA QUE VENDE", 13]].forEach(([ic, s, li], i) => { const y = 285 + i * 125, k = ent(L(li) + .1); c.fillStyle = "rgba(20,33,61,.07)"; M.rr(c, 30, y - 52, w - 60, 104, 18); c.fill(); if (k <= 0) { tx(String(i + 1), w / 2, y, 54, "#c9cfdb"); return; } emo(ic, 85, y + 4, 56, k); tx(s, 140, y + 3, 40, "#14213d", w - 170, "left"); });
      if (t > L(7)) for (let i = 0; i < 10; i++) { const k = ent(P(7, "dez") + .1 + i * .07, .25); if (k <= 0) continue; c.save(); c.translate(70 + i * 58, 815); c.scale(k, k); c.fillStyle = VERD; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill(); c.restore(); }
    }
    if (e === 3) { if (!M.modoCapa) { tx("VENDAS", w / 2, 130, 106); tx("ESTÁVEIS!", w / 2, 235, 92, "#ffd21f"); } for (let i = 0; i < 6; i++) { const q = back(seg(t, tFim + .15 + i * .08, tFim + .5 + i * .08)), a = (90 + i * 75) * q; c.fillStyle = i > 3 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 55 + i * 100, h - 50 - a, 72, Math.max(4, a), 8); c.fill(); } }
  };
  const quadro = O.quadro({ x: -1.75, z: -2.3, w: 2.0, h: 3.1, base: 1.3, cor: "#7a4df0", desenha });

  // ===== peças de trem =====
  const placaLado = (g, w, h, desenho, x, y, z, ry = -Math.PI / 2) => { const p = M.placa(w, h, (c, a, b) => { c.fillStyle = "#fff"; M.rr(c, 4, 4, a - 8, b - 8, 18); c.fill(); desenho(c, a, b); }, 380); p.position.set(x, y, z); p.rotation.y = ry; g.add(p); return p; };
  const txt = (s, cor = "#14213d", ic = null) => (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; let x = w / 2; if (ic) { c.font = `${h * .58}px "Noto Color Emoji"`; c.fillText(ic, w * .2, h * .55); x = w * .6; } let f = h * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > (ic ? w * .62 : w * .88)) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, h * .55); };
  const rodas = (g, n = 2, comp = 1.1) => { const rs = []; for (let i = 0; i < n; i++) [-1, 1].forEach(s => { const r = M.add(M.cil(.2, .2, .1, 14), "#2b3040", s * .47, .2, (i / (n - 1) - .5) * comp * .7, g); r.rotation.z = 1.5708; rs.push(r); }); return rs; };
  const vagao = (cor, desenho, x, z) => O.livre(g => { M.add(M.caixa(.9, .7, 1.1, .06), cor, 0, .62, 0, g); M.add(M.caixa(.96, .08, 1.16, .03), "#14213d", 0, .98, 0, g); rodas(g); placaLado(g, .9, .46, desenho, -.465, .62, 0); placaLado(g, .9, .46, desenho, .465, .62, 0, Math.PI / 2); M.add(M.caixa(.12, .12, .2, .03), "#2b3040", 0, .32, .62, g); }, x, 0, z);
  const tRodas = []; const roda = (t0) => tRodas.push(t0);

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: .5, gira: .5 });
  const f1 = M.figurante(0, { x: -3.2, z: .6, gira: .7 }), f2 = M.figurante(3, { x: 5.6, z: -2.6, gira: -1.0 }), f3 = M.figurante(1, { x: -.3, z: -3.0, gira: .2 });
  [f1, f2, f3].forEach(f => f.faz(0, "parado", "neutro"));

  // ===== 0: uma campanha, toda a verba =====
  const camp1 = vagao("#2f7df6", txt("CAMPANHA 1", "#2f7df6"), 1.2, .6); camp1.rotation.y = 1.1;
  M.pop(camp1, .02, { som: "pop" }); M.pop(quadro, .02, { som: null });
  M.camera(0, [-.3, 1.65, 5.2], [.65, 1.25, .5]); eu.faz(0, "mostraD", "rindo"); M.etiqueta(.02, P(0, "coloca") - .03, "1 CAMPANHA QUE VENDE", "azul", 1180); M.etiqueta(P(0, "coloca"), L(1) - .03, "TODA A VERBA NELA", "amarelo", 1180); M.emote(P(0, "vende"), P(0, "verba"), eu, "😎");
  for (let i = 0; i < 8; i++) { const m = O.moeda({ r: .12 }), t0 = P(0, "coloca") + i * .14; M.passo(t => { const u = seg(t, t0, t0 + .42); m.visible = u > 0 && u < 1; m.position.set(1.2 + Math.sin(i * 2) * .2, 3.0 - u * 1.9, .6); m.rotation.y = t * 11; }); M.som(t0 + .4, "moeda", .5); }
  // ===== 1: ela cansa =====
  M.camera(L(1), [-.5, 1.6, 4.4], [.9, 1.0, .5], { d: .45 }); M.emote(P(1, "cansa") - .05, L(2), eu, "😟"); eu.faz(P(1, "vendas"), "susto", "susto");
  M.passo(t => { const k = eo(seg(t, P(1, "cansa"), P(1, "cansa") + .6)) * (1 - seg(t, L(2), L(2) + .3)); camp1.rotation.z = -k * .12; });
  M.etiqueta(P(1, "cansa") - .1, P(1, "vendas") - .03, "ELA CANSA", "cinza", 560); M.etiqueta(P(1, "vendas"), L(2) - .03, "VENDAS SOMEM JUNTO", "vermelho", 560); M.som(P(1, "somem"), "tristeza", .7); M.destaca(1, "cansa");
  // ===== 2: campanha nova com o mesmo criativo =====
  const camp2 = vagao("#2f7df6", txt("MESMO CRIATIVO", "#ee3148"), 1.6, -.9); camp2.rotation.y = 1.1;
  M.pop(camp2, P(2, "nova"), { de: "cai" }); M.poeira(P(2, "nova") + .2, 1.6, .1, -.5, "#9bb08f");
  eu.vai(L(2), .3, .2, .5).faz(L(2), "apontaE", "neutro"); M.camera(L(2), [-1.2, 2.0, 5.2], [1.2, 1.0, -.2], { d: .45 }); M.etiqueta(P(2, "corre"), P(2, "mesmo") - .03, "SOBE CAMPANHA NOVA", "laranja", 560); M.etiqueta(P(2, "mesmo"), L(3) - .03, "COM O MESMO CRIATIVO", "vermelho", 560);
  // ===== 3: piora =====
  M.camera(L(3), [-.4, 1.8, 4.4], [.5, 1.4, .1], { d: .4, tremor: .05 }); eu.faz(L(3), "triste", "triste"); M.som(L(3), "erro", .8); eu.bolsoVazio(P(3, "piora"), L(4) + .2); M.emote(P(3, "piora"), L(4), eu, "💸", { n: 3 }); M.etiqueta(P(3, "duplicar"), L(4) - .03, "DUPLICAR NÃO SALVA", "vermelho"); M.destaca(3, "piora");
  // ===== 4: rebobina → era ter uma só =====
  M.rebobina(L(4) - .08, .55); M.camera(L(4) + .05, [-2.4, 2.0, 4.8], [-1.65, 2.55, -2.2], { d: .5 }); eu.gira(L(4), -.4).faz(L(4), "pensa", "neutro").faz(P(4, "só"), "apontaE", "susto"); M.etiqueta(P(4, "Era"), L(5) - .03, "O ERRO: TER UMA SÓ", "vermelho", 1480); M.destaca(4, "só");
  // ===== 5: dia ruim para tudo =====
  M.some(camp2, L(5) + .05); M.camera(L(5), [-.4, 1.7, 4.6], [.9, 1.0, .4], { d: .45 }); M.passo(t => { const k = eo(seg(t, P(5, "ruim"), P(5, "ruim") + .5)); if (t > L(5) && t < tMonta) camp1.rotation.z = -k * .5; }); M.som(P(5, "ruim") + .2, "tum"); M.poeira(P(5, "ruim") + .3, 1.5, .1, .7, "#9bb08f");
  const nuv = O.nuvem({ x: 1.2, y: 2.6, z: .6, e: .8 }); M.pop(nuv, P(5, "ruim"), { som: "trovao" }); M.some(nuv, tMonta - .05);
  eu.gira(L(5), .6).faz(P(5, "ruim"), "ombros", "triste"); M.etiqueta(P(5, "qualquer"), tMonta - .03, "1 DIA RUIM PARA TUDO", "vermelho", 560);
  // ===== 6: vamos montar o trem =====
  M.some(camp1, tMonta - .05);
  const X = 2.35;
  const trilho = O.livre(g => { [-1, 1].forEach(s => M.add(M.caixa(.07, .07, 4.6, .02), "#b9c2cc", s * .38, .1, 0, g)); for (let i = 0; i < 11; i++) M.add(M.caixa(1.05, .06, .16, .02), "#7a5236", 0, .04, -2.2 + i * .44, g); }, X, 0, -.2);
  M.pop(trilho, P(6, "montar"), { de: "cai" }); M.poeira(P(6, "montar") + .2, X, .1, .6, "#9bb08f");
  eu.vai(tMonta, .9, 1.4, .8).gira(tMonta, 1.2).gira(tMonta + .8, .6).faz(tMonta + .75, "aponta", "rindo"); M.camera(tMonta, [-.3, 2.4, 7.9], [2.0, 1.1, -.2], { corta: true }); M.etiqueta(P(6, "trem"), L(7) - .05, "4 PEÇAS", "roxo"); M.emote(P(6, "volume"), L(7), eu, "💡");
  // peças
  const loco = O.livre(g => { M.add(M.caixa(.9, .75, 1.25, .08), "#ff7a1a", 0, .6, .05, g); M.add(M.caixa(.92, .62, .55, .06), VERM, 0, 1.25, -.3, g); M.add(M.caixa(1.0, .08, .65, .03), "#14213d", 0, 1.6, -.3, g); M.add(M.cil(.13, .17, .45, 10), "#2b3040", 0, 1.15, .4, g); M.add(M.cil(.2, .2, .08, 10), "#2b3040", 0, 1.38, .4, g); const f = M.add(M.cil(.16, .16, .06, 12), new THREE.MeshBasicMaterial({ color: "#ffe9a3" }), 0, .72, .7, g); f.rotation.x = 1.5708; rodas(g, 2, 1.25); placaLado(g, .62, .4, txt("10", "#22b35e", "🚂"), -.465, .62, .05); placaLado(g, .62, .4, txt("10", "#22b35e", "🚂"), .465, .62, .05, Math.PI / 2); placaLado(g, .66, .3, txt("10 NO CPA", "#22b35e"), 0, .42, .69, 0); }, X, 0, 1.45);
  const v1 = vagao("#2f7df6", txt("SEGUNDA 00h", "#2f7df6", "🕛"), X, .0);
  const v2 = vagao("#ee4b86", txt("SEG E TER", "#d42f6c", "✂️"), X, -1.4);
  const cerca = O.livre(g => { [-1, 1].forEach(s => { for (let i = 0; i < 6; i++) M.add(M.cil(.035, .035, .55, 6), "#ffd21f", s * .78, .28, -2.1 + i * .84, g); M.add(M.caixa(.06, .08, 4.3, .02), "#ffd21f", s * .78, .5, 0, g); M.add(M.caixa(.06, .06, 4.3, .02), "#14213d", s * .78, .32, 0, g); }); const p = M.placa(.75, .42, (c, w, h) => { c.fillStyle = "#14213d"; M.rr(c, 3, 3, w - 6, h - 6, 16); c.fill(); txt("PROTEGIDO", "#ffd21f", "🛡️")(c, w, h); }, 380); p.position.set(-.82, .95, 1.85); p.rotation.y = -.9; g.add(p); M.add(M.cil(.03, .03, .5, 6), "#2b3040", -.82, .55, 1.85, g); }, X, 0, -.2);
  M.pop(loco, L(7) + .12, { de: "cai" }); M.brilha(loco, L(8) + .05, .75);
  M.pop(v1, L(9) + .12, { de: "cai" }); M.brilha(v1, L(10) + .05, .75);
  M.pop(v2, L(11) + .12, { de: "cai" }); M.brilha(v2, L(12) + .05, .75);
  M.pop(cerca, L(13) + .12, { de: "pop" }); M.brilha(cerca, L(14) + .05, .75); M.brilha(trilho, L(14) + .05, .75);
  const perto = (z, li, y = .9) => M.camera(L(li), [X + 2.3, y + .8, z + 2.5], [X, y, z], { d: .5 });
  const plano = li => M.camera(L(li), [-.5, 2.5, 8.2], [1.9, 1.2, -.3], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li); M.selo(L(li) + .2, F(li) + .24, s, 265); M.destaca(li, ...pal); eu.gira(L(li), .3).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta") => eu.gira(L(li), 1.1).faz(L(li), pose, "feliz");
  // 1 locomotiva: 10 campanhas
  perto(1.45, 7, 1.0); olha(7); M.etiqueta(P(7, "mínimo") - .1, P(7, "antes") - .04, "MÍNIMO 10 CAMPANHAS NO CPA", "verde"); M.etiqueta(P(7, "antes"), L(8) - .04, "SÓ AÍ ESTÁ ESCALANDO", "azul"); M.camera(P(7, "mantendo"), [-2.4, 2.0, 4.8], [-1.65, 2.1, -2.2], { d: .45 });
  fecha(8, 0, "LOCOMOTIVA", "locomotiva");
  // 2 dia do volume
  perto(0, 9); olha(9, "pensa"); M.etiqueta(P(9, "dia"), P(9, "subir") - .04, "1 DIA POR SEMANA", "azul"); M.etiqueta(P(9, "subir"), L(10) - .04, "VOLUME NOVO À MEIA-NOITE", "roxo"); M.emote(P(9, "meianoite"), L(10), eu, "🕛");
  fecha(10, 1, "DIA DO VOLUME", "dia", "volume");
  // 3 isolamento
  perto(-1.4, 11); olha(11); M.etiqueta(P(11, "segunda"), P(11, "desliga") - .04, "SEGUNDA E TERÇA: SÓ ISOLA", "rosa"); M.etiqueta(P(11, "desliga"), L(12) - .04, "ANÚNCIO POR ANÚNCIO", "laranja"); M.emote(P(11, "desliga"), L(12), eu, "✂️");
  fecha(12, 0, "VAGÃO DO ISOLAMENTO", "isolamento");
  // 4 trilho protegido
  M.camera(L(13), [X - 2.2, 1.6, 4.4], [X - .4, .8, 1.2], { d: .5 }); olha(13, "pensa"); M.etiqueta(P(13, "teste"), P(13, "nunca") - .04, "TESTE EM CAMPANHAS NOVAS", "azul"); M.etiqueta(P(13, "nunca"), L(14) - .04, "NUNCA MEXA NA QUE VENDE", "vermelho"); M.emote(P(13, "nunca"), L(14), eu, "🛡️");
  fecha(14, 1, "TRILHO PROTEGIDO", "trilho", "protegido");
  // 15: zero a zero é normal
  M.camera(L(15), [.0, 1.8, 4.6], [.9, 1.5, 1.4], { d: .5 }); eu.gira(L(15), .2).faz(L(15), "parado", "feliz").faz(P(15, "zero"), "ombros", "rindo"); M.etiqueta(P(15, "zero"), P(15, "normal") - .04, "ZERO A ZERO NO COMEÇO", "cinza", 560); M.etiqueta(P(15, "normal"), tFim - .03, "É NORMAL", "verde", 560); M.emote(P(15, "zero"), tFim, eu, "⚖️"); M.destaca(15, "normal");
  // ===== 16: parabéns: o trem anda =====
  const fumaca = []; for (let i = 0; i < 6; i++) { const b = M.add(M.bola(.16, 1), "#e9eef7", X, 1.5, 1.85); fumaca.push(b); } M.passo(t => fumaca.forEach((b, i) => { const u = ((t - tFim) * .7 + i / 6) % 1; b.visible = t > tFim; b.position.set(X - u * .3, 1.5 + u * 1.6, 1.85 - u * .9); b.scale.setScalar(.4 + u * 1.3); }));
  M.camera(tFim, [-.8, 2.7, 9.6], [1.6, 1.6, -.4], { d: .5 }); M.estouro(tFim + .05, P(16, "dia"), "TREM ANDANDO!", 330); M.som(tFim, "vitoria"); M.confete(tFim + .05, X, 3, .4, 90); M.confete(tFim + .3, 0, 2.6, 1.0, 70); M.selo(P(16, "dia") + .1, L(17) - .05, "VENDAS ESTÁVEIS", 265); M.destaca(16, "Parabéns", "derruba");
  eu.gira(tFim, .3).faz(tFim, "comemora", "rindo"); [f1, f2, f3].forEach((f, i) => f.faz(tFim + i * .07, "comemora", "rindo")); [loco, v1, v2].forEach(o => M.brilha(o, tFim + .1, .5)); M.brilha(quadro, tFim, .4);
  // ===== 17: manda para o amigo =====
  f1.vai(L(17) - .5, -.35, .7, .7).gira(L(17), .9); M.camera(L(17), [-.1, 1.9, 7.2], [.3, 1.4, .8], { d: .5 }); eu.gira(L(17), -1.0).faz(L(17), "mostra", "rindo"); f1.faz(P(17, "amigo"), "acena", "rindo"); M.fala(P(17, "vive"), L(18), f1, "Sou eu!", 1); M.etiqueta(P(17, "Manda"), L(18) - .04, "MANDA PARA AQUELE AMIGO", "laranja", 520); M.emote(P(17, "amigo"), L(18), f1, "😅");
  // ===== 18: CTA =====
  f1.vai(L(18), -2.6, 1.0, .8); M.camera(L(18), [-.3, 1.9, 6.6], [.9, 1.4, 1.2]); eu.gira(L(18), .3).faz(L(18), "acena", "rindo"); M.etiqueta(P(18, "perfil") - .1, P(18, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(18, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(18, "salva"), M.dur, eu, "🔖"); M.destaca(18, "Segue", "salva"); M.assinatura(P(18, "perder"));
}
