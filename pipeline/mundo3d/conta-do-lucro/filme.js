// "A conta do custo por venda" — estilo Mundo 3D, cenário noite, metáfora: etiqueta de preço + porquinho (o lucro) que esvazia; objeto montado: torre de 3 blocos (ticket, teto, alarme)
export const cenario = "noite";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo } = U;
  const tFim = L(12);

  // ===== quadro: conta a história =====
  const marcos = [L(1), L(2), L(3), L(4), L(5), tFim];
  const est = t => { let e = 0; marcos.forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const VERM = "#ee3148", VERD = "#22b35e";
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#0f9a5e", "#0d5f7d"], ["#f6f8fc", "#dde6f4"], ["#ff8a1a", "#c2410c"], ["#5a1022", "#1f0710"], ["#7a4df0", "#3a1f95"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = [1, 5].includes(e) ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("PRODUTO DE", w / 2, 110, 74); tx("R$ 47", w / 2, 215, 120, "#ffd21f"); emo("🤑", w / 2, 480, 240, ent(.1)); tx("NO LUCRO?", w / 2, 760, 96, "#fff"); }
    if (e === 1) { tx("CADA VENDA", w / 2, 95, 74); tx("CUSTA", w / 2, 180, 64, "#c2410c"); emo("📣", w / 2, 400, 200, ent(L(1) + .1)); const k = ent(P(1, "quarenta") - .05); if (k > 0) { cx(50, 590, w - 100, 160, "#fff", VERM, k); tx("R$ 45", w / 2, 672, 110, VERM, w - 160); } }
    if (e === 2) { tx("SOBRA", w / 2, 100, 84); tx("R$ 2", w / 2, 230, 150, "#ffd21f"); const k = ent(P(2, "imposto") - .05); if (k > 0) { cx(50, 520, w - 100, 160, "#fff", null, k); tx("− IMPOSTO", w / 2, 602, 92, VERM, w - 140); emo("😬", w / 2, 800, 120, k); } }
    if (e === 3) { tx("A CONTA", w / 2, 100, 92); tx("NÃO FECHA", w / 2, 200, 92, "#ff9aa8"); emo("🐷", w / 2, 430, 200, ent(L(3) + .05)); if (t > P(3, "sabe") - .05) { cx(50, 610, w - 100, 160, "#fff", null, ent(P(3, "sabe") - .05)); tx("POR QUÊ?", w / 2, 692, 96, VERM, w - 140); } }
    if (e === 4) { tx("O ERRO ERA", w / 2, 100, 70); emo("🧮", w / 2, 360, 230, ent(L(4) + .1)); if (t > P(4, "conta") - .05) { cx(30, 600, w - 60, 150, "#ffd21f", null, ent(P(4, "conta") - .05)); tx("A CONTA", w / 2, 678, 80, "#14213d", w - 100); } }
    if (e === 5) { tx("3 BLOCOS", w / 2, 95, 84); [["🎟️", "TICKET MÉDIO", 6], ["🧮", "TETO", 8], ["🚨", "ALARME", 10]].forEach(([ic, s, li], i) => { const k = ent(L(li) + .1), y = 200 + i * 220; c.fillStyle = "#c9d6ea"; M.rr(c, 24, y, w - 48, 180, 20); c.fill(); if (k <= 0) { tx(String(i + 1), w / 2, y + 92, 80, "#ffffff"); return; } cx(24, y, w - 48, 180, "#fff", ["#2f7df6", "#ee4b86", "#ff7a1a"][i], k); emo(ic, 100, y + 95, 90, k); tx(s, w / 2 + 20, y + 95, 62, "#14213d", w - 300); if (t > L(li + 1)) emo("✅", w - 80, y + 95, 60); }); }
    if (e === 6) { if (!M.modoCapa) { tx("LUCRO!", w / 2, 170, 130); } for (let i = 0; i < 7; i++) { const q = back(seg(t, tFim + .15 + i * .08, tFim + .5 + i * .08)), a = (90 + i * 70) * q; c.fillStyle = i > 4 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 30 + i * 84, h - 50 - a, 62, Math.max(4, a), 8); c.fill(); } }
  };
  const quadro = O.quadro({ x: 1.6, z: -2.3, w: 2.1, h: 2.95, base: 1.35, cor: "#7a4df0", desenha });

  // ===== etiqueta de preço gigante (R$ 47) num pedestal =====
  const GX = -1.25, GZ = .45;
  const tag = O.livre(g => {
    M.add(M.cil(.32, .42, .1, 12), "#5b3a1e", 0, .05, 0, g); M.add(M.cil(.045, .045, .8, 8), "#5b3a1e", 0, .45, 0, g);
    const p = M.placa(1.05, .62, (c, w, h) => { c.fillStyle = "#ffd21f"; M.rr(c, 4, 4, w - 8, h - 8, 30); c.fill(); c.fillStyle = "#14213d"; c.beginPath(); c.arc(70, h / 2, 26, 0, 7); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 170px Montserrat"; c.fillText("R$ 47", w / 2 + 40, h / 2 + 8); }, 520);
    p.position.set(0, 1.18, 0); g.add(p);
  }, GX, 0, GZ); tag.rotation.y = .3;
  const porco = O.porquinho({ x: -.25, y: 0, z: 1.25, e: .85 }); porco.rotation.y = .4;

  // ===== elenco =====
  const eu = M.protagonista({ x: .35, z: .2, gira: -.5 });
  const f1 = M.figurante(0, { x: 4.7, z: -.9, gira: -.75 }), f2 = M.figurante(1, { x: 5.4, z: -1.7, gira: -.8 }), f3 = M.figurante(2, { x: -2.7, z: -.9, gira: .6 }), f4 = M.figurante(4, { x: 6.0, z: -.8, gira: -.8 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));
  M.pop(tag, -1, { som: null }); M.pop(porco, -1, { som: null });

  // moedas saem do porquinho (cada venda custa 45)
  for (let i = 0; i < 9; i++) { const m = O.moeda({ r: .09 }), t0 = P(1, "quarenta") + i * .14; M.passo(t => { const u = seg(t, t0, t0 + .7); m.visible = u > 0 && u < 1; m.position.set(-.25 + Math.sin(i * 1.7) * u * 1.3, .9 + Math.sin(u * 3.14) * 1.1, 1.25 + Math.cos(i * 1.7) * u * .8); m.rotation.y = t * 11; }); M.som(t0 + .05, "moeda", .45); }

  // ===== 0: gancho =====
  M.camada((c, t, h) => { const b = L(1) - .05; if (t > b) return; const k = t < .25 ? 1 + .08 * (1 - eo(seg(t, 0, .25))) : 1 - eo(seg(t, b - .14, b)); c.translate(h.W / 2, 330); c.rotate(-.04); c.scale(k, k); c.textAlign = "center"; c.textBaseline = "middle"; [["SEU ANÚNCIO", -75, 110, "#fff"], ["DÁ LUCRO MESMO?", 55, 120, "#ffcf1a"]].forEach(([s, y, f0, cor]) => { const f = h.cabe(s, f0, 960, 900); h.texto(s, 0, y + 7, f, "#101018", "#101018", f * .3, 900); h.texto(s, 0, y, f, cor, "#101018", f * .22, 900); }); });
  M.camera(0, [-.5, 1.9, 8.2], [-.42, 1.6, 0]); eu.faz(-1, "parado", "feliz").faz(.25, "comemora", "rindo"); M.emote(P(0, "lucro"), L(1), eu, "🤑", { n: 3 }); M.destaca(0, "quarenta", "lucro");
  M.camera(P(0, "acha"), [-.9, 1.75, 5.3], [-1.15, 1.15, .4], { d: .45 });
  // ===== 1: cada venda custa 45 =====
  M.camera(L(1), [.4, 1.6, 4.9], [-.2, .9, .8], { d: .4 }); eu.gira(L(1), -.6).faz(L(1), "susto", "susto"); M.etiqueta(P(1, "venda") - .05, L(2) - .04, "R$ 45 POR VENDA", "vermelho", 330); M.destaca(1, "quarenta", "anúncio");
  M.camera(P(1, "anuncio"), [.95, 2.45, 6.6], [1.45, 2.6, -1.4], { d: .45 });
  // ===== 2: sobram 2 reais =====
  M.camera(L(2), [-.6, 2.0, 6.4], [-.9, 1.3, .2], { d: .4 }); eu.faz(L(2), "ombros", "neutro"); M.etiqueta(P(2, "Sobram"), P(2, "imposto") - .04, "SOBRAM R$ 2", "laranja", 330); M.emote(P(2, "imposto"), L(3), eu, "😬");
  M.camera(P(2, "imposto"), [.95, 2.45, 6.6], [1.45, 2.6, -1.4], { d: .45, tremor: .03 }); M.etiqueta(P(2, "imposto"), L(3) - .04, "E AINDA TEM IMPOSTO", "vermelho", 215); M.destaca(2, "dois", "imposto");
  // ===== 3: a conta não fecha =====
  M.clarao(L(3)); M.camera(L(3), [.4, 1.6, 4.9], [-.2, .9, .8], { d: .4 }); eu.gira(L(3), -.4).faz(L(3), "triste", "triste"); M.etiqueta(L(3) + .02, P(3, "conta") - .04, "FIM DO MÊS", "cinza", 330); M.etiqueta(P(3, "conta"), P(3, "sabe") - .04, "A CONTA NÃO FECHA", "vermelho", 330);
  M.camera(P(3, "sabe"), [.95, 2.45, 6.6], [1.45, 2.6, -1.4], { d: .4, tremor: .04 }); M.som(P(3, "sabe"), "erro", .8); M.destaca(3, "conta", "fecha");
  M.some(porco, P(3, "conta") + .1, { som: "estoura" });
  const nuv = O.nuvem({ x: .35, y: 2.62, z: .2, e: .95 }); M.pop(nuv, P(3, "fecha") + .1, { som: "trovao" }); M.some(nuv, L(5) + .05, { som: null });
  // ===== 4: o problema era a conta =====
  M.rebobina(L(4) - .1, .55); M.camera(L(4) + .05, [-.1, 2.0, 7.4], [0, 1.6, -.4], { d: .45 }); eu.gira(L(4), .1).faz(L(4), "pensa", "neutro"); M.etiqueta(P(4, "problema") - .05, P(4, "Era", 1) - .04, "NÃO ERA O ANÚNCIO", "azul", 330);
  M.camera(P(4, "Era", 1), [.95, 2.45, 6.6], [1.45, 2.6, -1.4], { d: .4 }); eu.gira(P(4, "Era", 1), .9).faz(P(4, "Era", 1), "aponta", "feliz"); M.etiqueta(P(4, "conta") - .05, L(5) - .04, "ERA A CONTA DO CUSTO POR VENDA", "roxo", 215); M.destaca(4, "anúncio", "conta");

  // ===== 5..11: torre de 3 blocos =====
  const X = 3.35, Z = .25;
  const base = O.livre(g => { M.add(M.caixa(1.6, .14, 1.0, .05), "#5b3a1e", 0, .07, 0, g); }, X, 0, Z);
  M.pop(base, P(5, "montar"), { de: "cai" }); M.poeira(P(5, "montar") + .2, X, .1, Z + .6);
  eu.vai(L(5), .72, .35, .8).gira(L(5), 1.2).gira(L(5) + .8, .75).faz(L(5) + .75, "aponta", "rindo"); M.camera(L(5), [2.1, 2.2, 9.6], [2.6, 1.9, -.2], { d: .7 }); M.etiqueta(P(5, "tres"), P(5, "conta") - .04, "3 BLOCOS", "amarelo", 215); M.etiqueta(P(5, "conta"), L(6) - .04, "A CONTA DO LUCRO", "verde", 215); M.emote(P(5, "montar"), L(6), eu, "🧱"); M.destaca(5, "três", "blocos");
  const BLOCOS = [["#2f7df6", "TICKET", "🎟️", 1.5, .72], ["#ee4b86", "TETO", "🧮", 1.35, .68], ["#ff7a1a", "ALARME", "🚨", 1.2, .64]];
  let yAc = .14;
  const blocos = BLOCOS.map(([cor, rot, ico, lw, hh], i) => {
    const y = yAc; yAc += hh;
    const g = O.livre(gg => {
      M.add(M.caixa(lw, hh - .03, .8, .07), cor, 0, (hh - .03) / 2, 0, gg);
      M.add(M.caixa(lw + .02, .05, .82, .02), "#ffffff", 0, hh - .06, 0, gg);
      const p = M.placa(lw * .7, hh * .6, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 4, 4, w - 8, h - 8, 18); c.fill(); c.textBaseline = "middle"; c.textAlign = "center"; c.font = `${h * .55}px "Noto Color Emoji"`; c.fillText(ico, h * .42, h * .55); let f = h * .44; c.font = `900 ${f}px Montserrat`; while (c.measureText(rot).width > w - h * .95) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(rot, (w + h * .8) / 2, h * .56); }, 420);
      p.position.set(0, (hh - .03) / 2, .41); gg.add(p);
    }, X, y, Z);
    g.rotation.y = (i % 2 ? .06 : -.06); return { g, y: y + hh / 2 };
  });
  blocos.forEach(({ g, y }, i) => { const t = L(6 + i * 2) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, y, Z + .45, "#c9c3e8", 10); M.brilha(g, L(7 + i * 2) + .05, .75); });
  const perto = (i, li, lado) => M.camera(L(li), [X - .7 * lado, blocos[i].y + .7, 6.4], [X - .05, blocos[i].y + .1, 0]);
  const fecha = (li, i, s, ...pal) => { M.camera(L(li), [2.3, 2.0, 9.8], [2.75, 1.7, 0], { d: .45 }); M.selo(L(li) + .15, F(li) + .24, s, 200); M.destaca(li, ...pal); eu.gira(L(li), .25).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta", cara = "feliz") => eu.gira(L(li), .95).faz(L(li), pose, cara);
  const telao = (t, o = {}) => M.camera(t, [.95, 2.45, 6.6], [1.45, 2.6, -1.4], { d: .45, ...o });
  // 1 ticket médio
  perto(0, 6, 1); olha(6); M.etiqueta(P(6, "ticket"), P(6, "order") - .04, "PREÇO DO PRODUTO", "azul", 330);
  telao(P(6, "order")); eu.faz(P(6, "order"), "mostraD", "rindo"); M.etiqueta(P(6, "order"), L(7) - .04, "+ ORDER BUMPS + UPSELLS", "rosa", 215); M.emote(P(6, "upsells"), L(7), eu, "➕");
  fecha(7, 0, "BLOCO DO TICKET", "ticket");
  // 2 teto
  perto(1, 8, -1); olha(8, "mostraD", "feliz"); M.etiqueta(P(8, "teto"), P(8, "deixa") - .04, "CUSTO POR VENDA < TICKET MÉDIO", "rosa", 330); M.etiqueta(P(8, "deixa"), P(8, "Na") - .04, "LUCRO DEPOIS DO IMPOSTO", "verde", 330);
  telao(P(8, "Na")); eu.faz(P(8, "Na"), "aponta", "rindo"); M.etiqueta(P(8, "Na"), P(8, "trinta") - .04, "PRODUTO DE R$ 47", "roxo", 215); M.etiqueta(P(8, "trinta"), L(9) - .04, "R$ 30 A 35 POR VENDA", "amarelo", 215); M.emote(P(8, "trinta"), L(9), eu, "🎯");
  fecha(9, 1, "BLOCO DO TETO", "teto");
  // 3 alarme
  perto(2, 10, 1); olha(10, "pensa", "neutro"); M.etiqueta(P(10, "finalizacao"), P(10, "Passou") - .04, "FINALIZAÇÃO ATÉ 10% DO TICKET", "laranja", 330);
  telao(P(10, "Passou")); eu.faz(P(10, "Passou"), "apontaE", "bravo"); M.etiqueta(P(10, "Passou"), P(10, "queimando") - .04, "PASSOU E NÃO VENDEU?", "vermelho", 215); M.etiqueta(P(10, "queimando"), L(11) - .04, "QUEIMANDO VERBA", "vermelho", 215); M.emote(P(10, "queimando"), L(11), eu, "🔥"); M.som(P(10, "queimando"), "susto", .6);
  fecha(11, 2, "BLOCO DO ALARME", "alarme");
  // ===== 12: pronto =====
  M.camera(L(12), [2.0, 2.4, 11.2], [2.6, 2.1, -.4], { d: .5 }); M.clarao(tFim + .05, .35); M.estouro(L(12) + .05, P(12, "sabe") - .02, "LUCRO!", 330); M.som(L(12), "vitoria"); M.confete(L(12) + .05, X, 2.6, .6, 80); M.confete(L(12) + .3, .4, 2.6, .6, 60); M.selo(P(12, "sabe") + .05, L(13) - .05, "CONTA DO LUCRO", 220); M.destaca(12, "Parabéns", "venda");
  blocos.forEach(({ g }, i) => M.brilha(g, P(12, "sabe") + i * .12, .35));
  eu.gira(L(12), .2).faz(L(12), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(12) + i * .07, "comemora", "rindo"));
  // ===== 13: manda para o amigo =====
  M.camera(L(13), [.3, 2.1, 8.0], [.6, 2.0, 0]); f3.vai(L(13) - .1, -.15, .55, .7).gira(L(13) + .6, .5).faz(L(13) + .6, "parado", "neutro"); eu.gira(L(13), -.6).faz(L(13) + .1, "apontaE", "feliz"); M.etiqueta(P(13, "Manda"), P(13, "conta") - .04, "MANDA PARA UM AMIGO", "rosa", 215); M.emote(P(13, "conta"), L(14), f3, "😳"); f3.faz(P(13, "conta"), "susto", "susto"); M.fala(P(13, "anuncia"), L(14), eu, "Faz a conta!", 1); M.destaca(13, "amigo", "conta");
  // ===== 14: CTA =====
  M.camera(L(14), [1.9, 2.3, 10.8], [2.5, 2.0, 0]); eu.gira(L(14), .05).faz(L(14), "acena", "rindo"); f3.faz(L(14), "acena", "rindo"); M.etiqueta(P(14, "perfil") - .1, P(14, "salva") - .06, "SEGUE O PERFIL", "azul", 215); M.etiqueta(P(14, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo", 215); M.emote(P(14, "salva"), M.dur, eu, "🔖"); M.destaca(14, "Segue", "salva");
  M.assinatura(P(14, "perder"));
  void quadro;
}
