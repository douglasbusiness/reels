// "Relógio do criativo" — quando cortar um criativo (skill otimizacao-meta-ads-seleta):
// vendeu no 1º dia e parou → esperar até 72h; finalização que estava barata e, depois das 48h, passou de 10% do ticket sem venda
// → desliga só esse criativo; o que funciona não se mexe, faz variações trocando só o gancho; criativo novo nunca entra em campanha
// rodando (duplica a estrutura e troca os criativos numa campanha nova); campanha que vende: decide o CPA dos últimos 7 dias.
// Estilo Mundo 3D, cenário cidade, metáfora: relógio de praça montado peça por peça (base, mostrador, ponteiro, sino).
export const cenario = "cidade";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp } = U;

  // ===== quadro =====
  const PEC = [["⏳", "ESPERE ATÉ 72H", "#2f7df6", 4, 5], ["✂️", "DESLIGA SÓ ELE", "#ee3148", 6, 7], ["🎣", "TROCA SÓ O GANCHO", "#e0a800", 8, 9], ["🆕", "CAMPANHA NOVA", "#22b35e", 10, 11]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(13)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#0f9a5e", "#0d5f7d"], ["#5a1022", "#1f0710"], ["#7a4df0", "#3a1f95"], ["#f6f8fc", "#dde6f4"], ["#1f6fd1", "#123f8a"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 3 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    const barra = (x, a, cor, rot) => { c.fillStyle = cor; if (a > 2) { M.rr(c, x, 700 - a, 150, a, 12); c.fill(); } c.fillStyle = tinta; c.font = "900 40px Montserrat"; c.fillText(rot, x + 75, 750); };
    if (e === 0) { tx("VENDEU NO", w / 2, 90, 80); tx("1º DIA", w / 2, 190, 100, "#ffd21f"); barra(130, 360 * eo(seg(t, P(0, "vendeu"), P(0, "vendeu") + .5)), "#9ff7c1", "DIA 1"); barra(w - 280, 0, "#fff", "DIA 2"); if (t > P(0, "parou")) emo("❓", w - 205, 600, 110, ent(P(0, "parou"))); }
    if (e === 1) { tx("PÂNICO!", w / 2, 110, 110, "#ff9aa8"); emo("😱", w / 2, 360, 200, ent(L(1) + .1)); const k = ent(P(1, "desliga")); if (k > 0) { c.save(); c.translate(w / 2, 650); c.scale(k, k); c.fillStyle = "#ee3148"; M.rr(c, -200, -70, 400, 140, 70); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(-130, 0, 52, 0, 7); c.fill(); c.font = "900 54px Montserrat"; c.fillText("OFF", 50, 4); c.restore(); } }
    if (e === 2) { tx("SÓ ESTAVA", w / 2, 100, 84); tx("OSCILANDO", w / 2, 200, 96, "#ffd21f"); c.strokeStyle = "#9ff7c1"; c.lineWidth = 16; c.lineCap = "round"; c.beginPath(); const k = seg(t, P(2, "oscilando") - .3, P(2, "oscilando") + .6); for (let i = 0; i <= 60 * k; i++) { const x = 60 + i * (w - 120) / 60, y = 520 - i * 3 + Math.sin(i * .55) * 70; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
    if (e === 3) { tx("RELÓGIO DO CRIATIVO", w / 2, 80, 52); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); });
      const k = back(seg(t, L(12) + .1, L(12) + .4)); if (k > 0) { c.save(); c.translate(w / 2, 845); c.scale(k, k); c.fillStyle = "#14213d"; M.rr(c, -(w - 72) / 2, -45, w - 72, 90, 18); c.fill(); c.restore(); if (k > .4) tx("📅 CPA DOS ÚLTIMOS 7 DIAS", w / 2, 846, 40, "#ffd21f", w - 110); } }
    if (e === 4) { emo("🕰️", w / 2, 290, 240, ent(L(13), .35)); if (!M.modoCapa) { tx("NA HORA", w / 2, 570, 130); tx("CERTA", w / 2, 700, 120, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#22b35e", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(3, { x: -4.4, z: -1.0, gira: .9 }), f2 = M.figurante(1, { x: 5.9, z: -1.6, gira: -.8 }), f3 = M.figurante(4, { x: 5.4, z: -.4, gira: -.7 }), f4 = M.figurante(2, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, w = .9, h = .26, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = .9, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);

  // ===== 0–2: vendeu, parou, pânico =====
  const anuncio = cartao("#22b35e", "🎬", "CRIATIVO", XA, 1.05); M.pop(anuncio, P(0, "criativo") - .05); M.some(anuncio, L(3));
  const chave = O.livre(g => { M.add(M.caixa(.6, .8, .2, .06), "#e9edf5", 0, .4, 0, g); const a = M.add(M.caixa(.12, .34, .12, .04), "#ee3148", 0, .5, .14, g); g.alav = a; M.add(M.cil(.03, .03, .6, 5), "#4b5568", 0, -.05, 0, g); }, XA + .6, .55, ZA - .1);
  M.pop(chave, L(1) + .05); M.some(chave, L(3)); M.passo(t => { const k = eo(seg(t, P(1, "desliga"), P(1, "desliga") + .15)); chave.alav.rotation.x = lerp(-.5, .5, k); chave.alav.position.y = lerp(.6, .4, k); });
  M.som(P(1, "desliga"), "erro", .6); M.passo(t => { const k = seg(t, P(1, "desliga"), P(1, "desliga") + .3); anuncio.rotation.x = t < L(2) ? -k * 1.2 : 0; });
  const onda = O.livre(g => { const p = M.placa(1.3, .5, () => { }, 300); g.add(p); M.passo(t => { if (!g.visible) return; p.redesenha((c, w, h) => { c.strokeStyle = "#ffd21f"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); for (let i = 0; i <= 40; i++) { const x = 10 + i * (w - 20) / 40, y = h / 2 + Math.sin(i * .5 + t * 5) * h * .3; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }); }); }, XA, 1.8, ZA);
  M.pop(onda, P(2, "oscilando") - .1); M.some(onda, L(3));

  M.camera(0, [-1.0, 2.5, 9.4], [-.9, 2.05, .2]); M.selo(.03, P(0, "Calma") - .05, "VENDEU E PAROU?", 215);
  eu.faz(0, "apontaE", "feliz").faz(P(0, "parou"), "susto", "susto").faz(P(0, "Calma"), "parado", "neutro"); M.etiqueta(P(0, "Calma") - .05, L(1) - .05, "CALMA, NÃO DESLIGA AINDA", "amarelo"); M.emote(P(0, "parou"), P(0, "Calma"), eu, "❓"); M.destaca(0, "Calma");
  M.camera(L(1), [-1.3, 1.6, 4.9], [-1.4, 1.0, ZA], { d: .45 }); eu.gira(L(1), -.9).faz(L(1), "susto", "susto").faz(P(1, "desliga") - .1, "apontaE", "bravo");
  M.etiqueta(P(1, "dia") - .1, P(1, "pânico") - .05, "UM DIA SEM VENDA", "cinza"); M.etiqueta(P(1, "pânico"), L(2) - .05, "PÂNICO… DESLIGOU", "vermelho"); M.emote(P(1, "pânico"), L(2), eu, "😱");
  M.rebobina(L(2) - .1, .55); M.camera(L(2), [-1.2, 1.9, 5.2], [-1.4, 1.5, ZA], { d: .45 }); eu.faz(L(2), "pensa", "neutro"); M.selo(P(2, "oscilando") - .1, L(3) - .05, "SÓ ESTAVA OSCILANDO", 452); M.destaca(2, "oscilando");

  // ===== o relógio =====
  const X = 3.0, Z = .2;
  const praca = O.livre(g => { M.add(M.cil(1.1, 1.15, .08, 8), "#9aa3b2", 0, .04, 0, g); }, X, 0, Z); M.pop(praca, P(3, "relógio") - .1, { de: "cai" });
  // 1 base: pedestal + poste
  const base = O.livre(g => { M.add(M.caixa(.9, .5, .9, .06), "#4b5568", 0, .25, 0, g); M.add(M.cil(.12, .14, 1.5, 10), "#2b3040", 0, 1.25, 0, g); M.add(M.caixa(.6, .1, .6, .03), "#2b3040", 0, .55, 0, g); const p = M.placa(1.2, .24, plaq("⏳ ESPERE ATÉ 72H", "#2f7df6"), 520); p.position.set(0, .26, .47); g.add(p); }, X, .08, Z);
  // 2 mostrador
  const most = O.livre(g => { M.add(M.cil(.72, .72, .18, 32), "#2b3040", 0, 0, 0, g).rotation.x = 1.57; const p = M.placa(1.3, 1.3, (c, w, h) => { c.fillStyle = "#fffaf0"; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 4, 0, 7); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${w * .09}px Montserrat`; for (let i = 1; i <= 12; i++) { const a = i / 12 * 6.283 - 1.57; c.fillText(i + "", w / 2 + Math.cos(a) * w * .38, h / 2 + Math.sin(a) * h * .38); } c.fillStyle = "#ee3148"; M.rr(c, w * .22, h * .63, w * .56, h * .12, 12); c.fill(); c.fillStyle = "#fff"; c.font = `900 ${w * .055}px Montserrat`; c.fillText("DESLIGA SÓ ELE", w / 2, h * .695); }, 500); p.position.z = .1; g.add(p); }, X, 2.75, Z);
  // 3 ponteiros
  const pont = O.livre(g => { const a = M.add(M.caixa(.06, .48, .03, .01), "#14213d", 0, .2, 0, g); const b = M.add(M.caixa(.08, .34, .03, .01), "#e0a800", 0, .14, .02, g); g.h1 = a; g.h2 = b; M.add(M.cil(.06, .06, .05, 12), "#e0a800", 0, 0, .03, g).rotation.x = 1.57; const p = M.placa(1.2, .24, plaq("🎣 TROCA SÓ O GANCHO", "#e0a800"), 520); p.position.set(0, -.9, .05); g.add(p); }, X, 2.75, Z + .14);
  M.passo(t => { const v = t > L(13) ? 1 : 6; [pont.h1, pont.h2].forEach((h, i) => { const ang = -t * (i ? .12 : 1.4) * (v / 6 + .3); h.rotation.z = ang; h.position.set(Math.sin(-ang) * (i ? .14 : .2), Math.cos(ang) * (i ? .14 : .2), i ? .02 : 0); }); });
  // 4 sino
  const sino = O.livre(g => { M.add(M.caixa(.9, .08, .5, .03), "#2b3040", 0, 0, 0, g); [-1, 1].forEach(s => M.add(M.cil(.03, .03, .5, 6), "#2b3040", s * .38, .27, 0, g)); M.add(M.cone(.55, .3, 4), "#22b35e", 0, .66, 0, g).rotation.y = .785; const b = M.grupo(0, .5, 0, g); M.add(M.cil(.08, .2, .24, 12), "#ffc928", 0, -.15, 0, b); M.add(M.bola(.04, 1), "#8a5a34", 0, -.3, 0, b); g.b = b; const p = M.placa(1.1, .24, plaq("🆕 CAMPANHA NOVA", "#22b35e"), 520); p.position.set(0, 1.05, .1); g.add(p); }, X, 3.5, Z);
  M.passo(t => { const t0 = L(11); sino.b.rotation.z = t > t0 ? Math.sin((t - t0) * 9) * .5 * Math.exp(-(t - t0) * 1.2) : 0; });
  const PECAS = [[base, 4, 5, .3], [most, 6, 7, 2.2], [pont, 8, 9, 2.4], [sino, 10, 11, 3.2]];
  PECAS.forEach(([g, li, lf, y]) => { const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, y, Z + .6, "#d5dbe4", 10); M.brilha(g, L(lf) + .05, .75); });
  M.som(L(11) + .1, "tcharam", .5);

  // ===== apoio =====
  // 4: ampulheta 72h
  const amp = O.livre(g => { M.add(M.cone(.24, .4, 10), M.mat("#bfe6ff", { alfa: .7 }), 0, .22, 0, g).rotation.x = 3.14; M.add(M.cone(.24, .4, 10), M.mat("#bfe6ff", { alfa: .7 }), 0, -.18, 0, g); M.add(M.caixa(.6, .06, .6, .02), "#8a5a34", 0, .44, 0, g); M.add(M.caixa(.6, .06, .6, .02), "#8a5a34", 0, -.4, 0, g); const p = M.placa(.55, .24, plaq("72H", "#2f7df6", .55, .24, "#ffd21f"), 300); p.position.set(0, .03, .3); g.add(p); }, XA, .45, ZA);
  M.pop(amp, P(4, "espere") - .05, { de: "cai" }); M.some(amp, L(6)); M.passo(t => { amp.rotation.z = Math.sin(t * 1.5) * .05; });
  const vendeu = cartao("#22b35e", "🎬", "VENDEU NO 1º DIA", XA + .7, 1.0); M.pop(vendeu, P(4, "vendeu") - .05); M.some(vendeu, L(6));
  // 6: três criativos; a finalização de um passa de 10%
  const tres = [0, 1, 2].map(i => cartao(i === 1 ? "#ee3148" : "#22b35e", "🎬", i === 1 ? "IC > 10%" : "OK", XA - .55 + i * .5, .95));
  tres.forEach((g, i) => { M.pop(g, P(6, "finalização") + i * .1); M.some(g, L(8)); });
  const regua = O.livre(g => { M.add(M.caixa(.08, 1.0, .08, .02), "#e9edf5", 0, .5, 0, g); const lim = M.add(M.caixa(.5, .04, .1, .01), "#ee3148", .2, .55, 0, g); const bar = M.add(M.caixa(.24, 1, .2, .03), "#ffd21f", .25, 0, 0, g); g.bar = bar; const p = M.placa(.5, .18, plaq("10%", "#ee3148", .5, .18, "#ee3148", "#fff"), 300); p.position.set(-.35, .55, .06); g.add(p); }, XA + .78, 0, ZA + .1);
  M.pop(regua, P(6, "barata") - .1); M.some(regua, L(8)); M.passo(t => { const k = eo(seg(t, P(6, "barata"), P(6, "barata") + .3)) * .3 + eo(seg(t, P(6, "passou"), P(6, "passou") + .5)) * .5; regua.bar.scale.y = Math.max(.01, k); regua.bar.position.y = k / 2; });
  M.passo(t => { const k = seg(t, P(6, "desligue"), P(6, "desligue") + .3); tres[1].rotation.x = -k * 1.5; tres[1].position.y = .95 - k * .4; }); M.som(P(6, "desligue"), "estoura", .6);
  // 8: variações trocando o gancho
  const mae = cartao("#e0a800", "🎬", "FUNCIONA", XA, 1.25); M.pop(mae, P(8, "funciona") - .05); M.some(mae, L(10));
  const vars = ["🪝", "❓", "😱"].map((em, i) => cartao("#7a4df0", em, "GANCHO " + (i + 1), XA - .5 + i * .5, .6, ZA + .1));
  vars.forEach((g, i) => { M.pop(g, P(8, "variações") + i * .15); M.some(g, L(10)); });
  // 10: campanha rodando bloqueada + campanha nova
  const camp = (cor, s, dx) => O.caixote({ x: XA + dx, z: ZA - .1, w: .8, h: .5, d: .6, faixa: cor, desenho: (c, w, h) => { c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .34; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - 30) c.font = `900 ${--f}px Montserrat`; c.fillText(s, w / 2, h * .55); } });
  const cRod = camp("#ff7a1a", "RODANDO", -.45), cNova = camp("#22b35e", "NOVA", .45);
  M.pop(cRod, P(10, "rodando") - .3, { de: "cai" }); M.pop(cNova, P(10, "Duplique") - .05, { de: "cai" }); [cRod, cNova].forEach(g => M.some(g, L(12)));
  const proib = O.livre(g => { const p = M.placa(.5, .5, (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .85}px "Noto Color Emoji"`; c.fillText("🚫", w / 2, h / 2); }, 200); g.add(p); }, XA - .45, .95, ZA + .2);
  M.pop(proib, P(10, "nunca")); M.some(proib, L(12));
  const novo = cartao("#22b35e", "🎬", "NOVO", XA + .45, 1.05, ZA + .1); M.pop(novo, P(10, "troque")); M.some(novo, L(12));
  // 12: calendário de 7 dias
  const cal = O.livre(g => { M.add(M.caixa(1.3, .9, .06, .04), "#ffffff", 0, 0, 0, g); const p = M.placa(1.24, .84, (c, w, h) => { c.fillStyle = "#ee3148"; c.fillRect(0, 0, w, h * .22); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .14}px Montserrat`; c.fillText("ÚLTIMOS 7 DIAS", w / 2, h * .12); for (let i = 0; i < 7; i++) { const x = 20 + i * (w - 40) / 7; c.fillStyle = i === 3 ? "#ee3148" : "#22b35e"; M.rr(c, x + 4, h * .35, (w - 40) / 7 - 8, h * .5, 10); c.fill(); c.fillStyle = "#fff"; c.font = `900 ${h * .12}px Montserrat`; c.fillText(i + 1 + "", x + (w - 40) / 14, h * .6); } }, 400); p.position.z = .035; g.add(p); }, XA, 1.1, ZA);
  M.pop(cal, L(12) + .1); M.some(cal, L(13) + .2);

  // ===== 3: vamos montar =====
  M.camera(L(3), [1.6, 2.3, 8.8], [2.1, 2.0, -.5], { d: .5 }); eu.vai(L(3), .35, 1.2, .9).gira(L(3), 1.2).gira(L(3) + .9, .55).faz(L(3) + .85, "aponta", "rindo");
  M.etiqueta(P(3, "relógio") - .1, P(3, "quatro") - .05, "O RELÓGIO DO CRIATIVO", "azul"); M.etiqueta(P(3, "quatro"), L(4) - .05, "4 PEÇAS", "amarelo"); M.emote(P(3, "relógio"), L(4), eu, "🕰️");
  const plano = t => M.camera(t, [2.6, 2.4, 9.0], [2.8, 2.0, 0], { d: .5 });
  const perto = (y, t) => M.camera(t, [X + .2, y + .4, 5.3], [X, y, Z], { d: .45 });
  const apoio = (t, y = .9, dz = 5.4) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 base
  perto(.6, L(4)); eu.faz(L(4), "aponta", "neutro"); apoio(P(4, "espere") - .2, .8, 4.6);
  M.etiqueta(P(4, "vendeu") - .1, P(4, "espere") - .05, "VENDEU NO 1º DIA E PAROU", "verde"); M.etiqueta(P(4, "espere"), L(5) - .05, "ESPERE ATÉ 72 HORAS", "azul"); M.emote(P(4, "espere"), L(5), eu, "⏳");
  fecha(5, 0, "A BASE DO RELÓGIO", "base");
  // 2 mostrador
  perto(2.6, L(6)); eu.faz(L(6), "pensa", "neutro"); M.camera(P(6, "finalização") + .1, [XA + .15, 1.3, ZA + 5.7], [XA + .15, .7, ZA], { d: .45 });
  M.etiqueta(P(6, "finalização") - .1, P(6, "passou") - .05, "FINALIZAÇÃO ESTAVA BARATA", "verde"); M.etiqueta(P(6, "passou"), P(6, "desligue") - .05, "PASSOU DE 10% DO TICKET", "vermelho"); M.etiqueta(P(6, "desligue"), L(7) - .05, "DESLIGUE SÓ ESSE", "laranja"); M.emote(P(6, "desligue"), L(7), eu, "✂️");
  fecha(7, 1, "O MOSTRADOR", "mostrador");
  // 3 ponteiro
  perto(2.5, L(8)); eu.faz(L(8), "mostra", "neutro"); apoio(P(8, "funciona") + .1, .9, 5.6);
  M.etiqueta(P(8, "funciona") - .1, P(8, "variações") - .05, "O QUE FUNCIONA, NÃO MEXE", "amarelo"); M.etiqueta(P(8, "variações"), L(9) - .05, "VARIAÇÕES: SÓ O GANCHO", "roxo"); M.emote(P(8, "gancho"), L(9), eu, "🎣");
  fecha(9, 0, "O PONTEIRO", "ponteiro");
  // 4 sino
  perto(3.9, L(10)); eu.faz(L(10), "cruza", "neutro"); apoio(P(10, "rodando") - .3, .55, 4.9);
  M.etiqueta(P(10, "nunca") - .1, P(10, "Duplique") - .05, "NUNCA NA CAMPANHA RODANDO", "vermelho"); M.etiqueta(P(10, "Duplique"), L(11) - .05, "DUPLICA E TROCA NUMA NOVA", "verde"); M.emote(P(10, "nova"), L(11), eu, "🆕");
  fecha(11, 1, "O SINO", "sino");
  // ===== 12: últimos 7 dias =====
  apoio(L(12), 1.1, 4.4); eu.faz(L(12), "aponta", "neutro"); M.etiqueta(P(12, "decide") - .1, P(12, "ruim") - .05, "CPA DOS ÚLTIMOS 7 DIAS", "azul"); M.etiqueta(P(12, "ruim"), L(13) - .05, "NÃO UM DIA RUIM", "vermelho"); M.destaca(12, "sete");
  // ===== 13: parabéns =====
  M.camera(L(13), [2.0, 2.5, 10.8], [2.2, 1.9, -.4], { d: .5 }); M.estouro(L(13) + .05, P(13, "errada") - .2, "NA HORA CERTA!", 330); M.som(L(13), "vitoria"); M.confete(L(13) + .05, X, 4.0, .6, 90); M.confete(L(13) + .3, .3, 2.6, .8, 70);
  M.selo(P(13, "errada") - .1, L(14) - .05, "RELÓGIO MONTADO", 452); M.destaca(13, "Parabéns", "relógio");
  f3.vai(L(13) - .3, 4.6, 1.4, .9).gira(L(13) + .6, -1.2); f4.vai(L(13) - .2, -1.6, .6, 1.0).gira(L(13) + .8, .5);
  eu.gira(L(13), .2).faz(L(13), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(13) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(13), .4); PECAS.forEach(([g], i) => M.brilha(g, L(13) + .2 + i * .08, .5));
  // ===== 14: amigo =====
  M.camera(L(14), [.0, 1.75, 5.6], [.6, 1.5, .8], { d: .45 }); eu.vai(L(14) - .3, .5, 1.6, .5).gira(L(14), .9).faz(L(14) + .1, "aponta", "rindo"); M.etiqueta(P(14, "amigo") - .1, L(15) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(14, "segundo"), L(15), eu, "😅"); M.destaca(14, "amigo");
  // ===== 15: CTA =====
  M.camera(L(15), [.8, 1.85, 7.0], [1.2, 1.6, .8]); eu.gira(L(15), .1).faz(L(15), "acena", "rindo"); M.etiqueta(P(15, "perfil") - .1, P(15, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(15, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(15, "salva"), M.dur, eu, "🔖"); M.destaca(15, "Segue", "salva"); M.assinatura(P(15, "perder"));
}
