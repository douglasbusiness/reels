// "Vender em dólar: campanha em espanhol" — estilo Mundo 3D, cenário deserto, metáfora: globo com alfinetes + porquinho (verba), objeto montado: pilha de 4 malas de viagem
export const cenario = "deserto";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo, lerp } = U;
  const tFim = L(14);

  // ===== outdoor: conta a história =====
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
    const xis = (x, y, r, k) => { if (k <= 0) return; c.strokeStyle = VERM; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(x - r * k, y - r * k); c.lineTo(x + r * k, y + r * k); c.moveTo(x + r * k, y - r * k); c.lineTo(x - r * k, y + r * k); c.stroke(); };
    if (e === 0) { tx("VENDER", w / 2, 110, 84); tx("EM DÓLAR", w / 2, 205, 92, "#ffd21f"); emo("💵", w / 2, 470, 260, ent(.1)); tx("US$", w / 2, 760, 110, "#fff"); }
    if (e === 1) { tx("CAMPANHA", w / 2, 90, 70); tx("EM ESPANHOL", w / 2, 170, 62, "#c2410c"); const k = ent(P(1, "campanha")); emo("🌎", w / 2, 400, 200, ent(L(1) + .1)); if (k > 0) { cx(50, 590, w - 100, 150, "#fff", VERM, k); emo("🇧🇷", 140, 668, 90, k); tx("MARCADO", w / 2 + 50, 668, 70, VERM, w - 250); } }
    if (e === 2) { tx("AMÉRICA LATINA", w / 2, 95, 64); tx("INTEIRA", w / 2, 175, 74, "#ffd21f"); for (let i = 0; i < 12; i++) { const k = ent(P(2, "América") + i * .06), x = 110 + (i % 4) * 140, y = 330 + Math.floor(i / 4) * 150; if (k <= 0) continue; cx(x - 55, y - 55, 110, 110, "#fff", null, k); emo("✅", x, y + 4, 70, k); } }
    if (e === 3) { tx("VERBA", w / 2, 100, 92); tx("ACABOU", w / 2, 200, 92, "#ff9aa8"); emo("🐷", w / 2, 420, 200, ent(L(3) + .05)); if (t > P(3, "nenhuma") - .05) { cx(50, 610, w - 100, 160, "#fff", null, ent(P(3, "nenhuma") - .05)); tx("0 VENDAS", w / 2, 692, 96, VERM, w - 140); } }
    if (e === 4) { tx("O ERRO ERA", w / 2, 100, 70); emo("⚙️", w / 2, 360, 230, ent(L(4) + .1)); if (t > P(4, "configuração") - .05) { cx(30, 600, w - 60, 150, "#ffd21f", null, ent(P(4, "configuração") - .05)); tx("CONFIGURAÇÃO", w / 2, 678, 70, "#14213d", w - 100); } }
    if (e === 5) { tx("4 MALAS", w / 2, 85, 80); [["🗺️", "MAPA", 6], ["🗣️", "IDIOMA", 8], ["🧱", "ESTRUTURA", 10], ["💵", "VERBA", 12]].forEach(([ic, s, li], i) => { const k = ent(L(li) + .1), y = 170 + i * 175; c.fillStyle = "#c9d6ea"; M.rr(c, 24, y, w - 48, 150, 20); c.fill(); if (k <= 0) { tx(String(i + 1), w / 2, y + 78, 70, "#ffffff"); return; } cx(24, y, w - 48, 150, "#fff", ["#2f7df6", "#ee4b86", "#ff7a1a", VERD][i], k); emo(ic, 100, y + 80, 80, k); tx(s, w / 2 + 10, y + 80, 62, "#14213d", w - 300); if (t > L(li + 1)) emo("✅", w - 80, y + 80, 60); }); }
    if (e === 6) { if (!M.modoCapa) { tx("US$!", w / 2, 170, 140); } for (let i = 0; i < 7; i++) { const q = back(seg(t, tFim + .15 + i * .08, tFim + .5 + i * .08)), a = (90 + i * 70) * q; c.fillStyle = i > 4 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 30 + i * 84, h - 50 - a, 62, Math.max(4, a), 8); c.fill(); } }
    void xis;
  };
  const quadro = O.quadro({ x: 1.6, z: -2.3, w: 2.1, h: 2.95, base: 1.35, cor: "#ff7a1a", desenha });

  // ===== globo com alfinetes (os países) =====
  const GX = -1.25, GZ = .45, GY = 1.25;
  const globo = O.livre(g => {
    M.add(M.cil(.32, .42, .1, 12), "#8b5a2b", 0, .05, 0, g); M.add(M.cil(.045, .045, .75, 8), "#8b5a2b", 0, .45, 0, g);
    const arco = M.add(new THREE.TorusGeometry(.66, .03, 6, 24, Math.PI * 1.3), "#ffd21f", 0, GY, 0, g); arco.rotation.z = -.9;
    M.add(M.bola(.6, 2), "#3aa0ff", 0, GY, 0, g);
    [[.2, .25, .3], [-.25, .1, .3], [.05, -.25, .3], [.35, -.05, .2], [-.15, .4, .2]].forEach(([x, y, r]) => { const m = M.add(M.bola(r, 1), "#3fbf6a", x * .9, GY + y * .9, .42, g); m.scale.z = .5; });
  }, GX, 0, GZ); globo.rotation.y = .3;
  const pino = (dx, dy, cor) => O.livre(g => { M.add(M.cil(.012, .012, .22, 6), "#d0d4dc", 0, .11, 0, g); M.add(M.bola(.06, 1), cor, 0, .23, 0, g); }, GX + dx, GY + dy - .05, GZ + .62);
  const pinoBR = pino(.05, -.22, "#22b35e");
  const pinosLA = [[-.12, -.05], [.18, -.1], [-.05, -.38], [.15, -.35], [-.2, -.25], [.28, -.24], [0, .02], [-.28, -.12]].map(([x, y], i) => pino(x, y, ["#ee3148", "#ffd21f", "#7a4df0", "#ff7a1a"][i % 4]));
  // porquinho da verba
  const porco = O.porquinho({ x: -.25, y: 0, z: 1.25, e: .85 }); porco.rotation.y = .4;

  // ===== elenco =====
  const eu = M.protagonista({ x: .35, z: .2, gira: -.5 });
  const f1 = M.figurante(0, { x: 4.7, z: -.9, gira: -.75 }), f2 = M.figurante(1, { x: 5.4, z: -1.7, gira: -.8 }), f3 = M.figurante(2, { x: -2.7, z: -.9, gira: .6 }), f4 = M.figurante(4, { x: 6.0, z: -.8, gira: -.8 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  M.pop(globo, -1, { som: null }); M.pop(porco, -1, { som: null });
  M.pop(pinoBR, P(1, "esquece"), { som: "erro" });
  pinosLA.forEach((p, i) => M.pop(p, P(2, "América") + i * .08, { som: i % 3 ? null : "pop" }));
  // globo gira devagar
  // moedas saem do porquinho e somem (verba acabando)
  for (let i = 0; i < 8; i++) { const m = O.moeda({ r: .09 }), t0 = P(3, "verba") + i * .14; M.passo(t => { const u = seg(t, t0, t0 + .7); m.visible = u > 0 && u < 1; m.position.set(-.25 + Math.sin(i * 1.7) * u * 1.3, .9 + Math.sin(u * 3.14) * 1.1, 1.25 + Math.cos(i * 1.7) * u * .8); m.rotation.y = t * 11; }); M.som(t0 + .05, "moeda", .45); }
  M.some(porco, P(3, "nenhuma") + .2, { som: "estoura" });

  // ===== 0: gancho =====
  M.camada((c, t, h) => { const b = L(1) - .05; if (t > b) return; const k = t < .25 ? 1 + .08 * (1 - eo(seg(t, 0, .25))) : 1 - eo(seg(t, b - .14, b)); c.translate(h.W / 2, 330); c.rotate(-.04); c.scale(k, k); c.textAlign = "center"; c.textBaseline = "middle"; [["VENDER EM DÓLAR", -75, 110, "#fff"], ["ESTÁ MAIS PERTO", 55, 120, "#ffcf1a"]].forEach(([s, y, f0, cor]) => { const f = h.cabe(s, f0, 960, 900); h.texto(s, 0, y + 7, f, "#101018", "#101018", f * .3, 900); h.texto(s, 0, y, f, cor, "#101018", f * .22, 900); }); });
  M.camera(0, [-.5, 1.9, 8.2], [-.42, 1.6, 0]); eu.faz(-1, "parado", "feliz").faz(.25, "comemora", "rindo"); M.emote(P(0, "dólar"), L(1), eu, "💵", { n: 3 }); M.destaca(0, "dólar", "perto");
  M.camera(P(0, "perto"), [.6, 2.3, 7.6], [1.2, 2.4, -1], { d: .45 });
  // ===== 1: traduz e esquece o Brasil marcado =====
  M.camera(L(1), [-.8, 1.8, 5.6], [-1.1, 1.2, .4]); eu.gira(L(1), -.9).faz(L(1), "mostra", "feliz"); M.etiqueta(P(1, "espanhol") - .05, P(1, "sobe") - .04, "OFERTA EM ESPANHOL", "azul", 330);
  M.camera(P(1, "sobe"), [.2, 1.95, 5.6], [-.1, 1.4, 0], { d: .4 }); eu.faz(P(1, "sobe"), "aponta", "rindo");
  M.camera(P(1, "esquece"), [-1.0, 1.65, 4.8], [-1.2, 1.05, .4], { d: .35, tremor: .03 }); M.etiqueta(P(1, "esquece"), L(2) - .04, "BRASIL MARCADO", "vermelho", 330); M.brilha(pinoBR, P(1, "Brasil"), .4); M.destaca(1, "espanhol", "Brasil");
  // ===== 2: América Latina inteira =====
  M.camera(L(2), [-.6, 2.0, 6.4], [-.9, 1.3, .2], { d: .4 }); eu.faz(L(2), "susto", "susto"); M.etiqueta(P(2, "América"), P(2, "sem") - .04, "AMÉRICA LATINA INTEIRA", "laranja", 330); M.emote(P(2, "Pior"), L(3), eu, "😬");
  M.camera(P(2, "sem"), [.95, 2.45, 6.6], [1.45, 2.6, -1.4], { d: .45 }); M.etiqueta(P(2, "sem"), L(3) - .04, "NENHUM PAÍS TIRADO", "vermelho", 215); M.destaca(2, "inteira", "nenhum");
  // ===== 3: verba acabou =====
  M.clarao(L(3)); M.camera(L(3), [.4, 1.6, 4.9], [-.2, .9, .8], { d: .4 }); eu.gira(L(3), -.4).faz(L(3), "triste", "triste"); M.etiqueta(L(3) + .02, P(3, "verba") - .04, "2 DIAS DEPOIS", "cinza", 330); M.etiqueta(P(3, "verba"), P(3, "nenhuma") - .04, "A VERBA ACABOU", "vermelho", 330);
  M.camera(P(3, "nenhuma"), [.95, 2.45, 6.6], [1.45, 2.6, -1.4], { d: .4, tremor: .04 }); M.etiqueta(P(3, "nenhuma"), L(4) - .04, "NENHUMA VENDA", "vermelho", 215); M.som(P(3, "nenhuma"), "erro", .8); M.destaca(3, "verba", "nenhuma");
  const nuv = O.nuvem({ x: .35, y: 2.62, z: .2, e: .95 }); M.pop(nuv, P(3, "nenhuma") + .1, { som: "trovao" }); M.some(nuv, L(5) + .05, { som: null });
  // ===== 4: o problema era a configuração =====
  M.rebobina(L(4) - .1, .55); M.camera(L(4) + .05, [-.1, 2.0, 7.4], [0, 1.6, -.4], { d: .45 }); eu.gira(L(4), .1).faz(L(4), "pensa", "neutro"); M.etiqueta(P(4, "oferta") - .05, P(4, "Era") - .04, "NÃO ERA A OFERTA", "azul", 330);
  M.camera(P(4, "Era"), [.95, 2.45, 6.6], [1.45, 2.6, -1.4], { d: .4 }); eu.gira(P(4, "Era"), .9).faz(P(4, "Era"), "aponta", "feliz"); M.etiqueta(P(4, "configuração") - .05, L(5) - .04, "ERA A CONFIGURAÇÃO", "roxo", 215); M.destaca(4, "oferta", "configuração");

  // ===== 5..13: pilha de 4 malas =====
  const X = 3.35, Z = .25;
  const base = O.livre(g => { M.add(M.caixa(1.6, .14, 1.0, .05), "#8b5a2b", 0, .07, 0, g); }, X, 0, Z);
  M.pop(base, P(5, "empilhar"), { de: "cai" }); M.poeira(P(5, "empilhar") + .2, X, .1, Z + .6);
  eu.vai(L(5), .72, .35, .8).gira(L(5), 1.2).gira(L(5) + .8, .75).faz(L(5) + .75, "aponta", "rindo"); M.camera(L(5), [2.1, 2.2, 9.6], [2.6, 1.9, -.2], { d: .7 }); M.etiqueta(P(5, "quatro"), P(5, "campanha") - .04, "4 MALAS", "amarelo", 215); M.etiqueta(P(5, "campanha"), L(6) - .04, "CAMPANHA EM ESPANHOL", "roxo", 215); M.emote(P(5, "empilhar"), L(6), eu, "🧳"); M.destaca(5, "quatro", "malas");
  const MALAS = [["#2f7df6", "MAPA", "🗺️", 1.5, .6], ["#ee4b86", "IDIOMA", "🗣️", 1.4, .55], ["#ff7a1a", "ESTRUTURA", "🧱", 1.3, .55], ["#22b35e", "VERBA", "💵", 1.2, .5]];
  let yAc = .14;
  const malas = MALAS.map(([cor, rot, ico, lw, hh], i) => {
    const y = yAc; yAc += hh;
    const g = O.livre(gg => {
      M.add(M.caixa(lw, hh - .03, .7, .07), cor, 0, (hh - .03) / 2, 0, gg);
      M.add(M.caixa(lw + .02, .06, .72, .02), "#5b3a1e", 0, hh * .5, 0, gg);
      [-1, 1].forEach(s => M.add(M.caixa(.06, hh - .02, .72, .02), "#5b3a1e", s * lw * .32, (hh - .03) / 2, 0, gg));
      const al = M.add(new THREE.TorusGeometry(.1, .025, 6, 12, Math.PI), "#3a2414", 0, hh - .03, 0, gg); al.rotation.y = 1.57;
      const p = M.placa(lw * .62, hh * .62, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 4, 4, w - 8, h - 8, 18); c.fill(); c.textBaseline = "middle"; c.textAlign = "center"; c.font = `${h * .55}px "Noto Color Emoji"`; c.fillText(ico, h * .42, h * .55); let f = h * .44; c.font = `900 ${f}px Montserrat`; while (c.measureText(rot).width > w - h * .95) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(rot, (w + h * .8) / 2, h * .56); }, 420);
      p.position.set(0, (hh - .03) / 2, .36); gg.add(p);
    }, X, y, Z);
    g.rotation.y = (i % 2 ? .06 : -.06); return { g, y: y + hh / 2 };
  });
  malas.forEach(({ g, y }, i) => { const t = L(6 + i * 2) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, y, Z + .45, "#e7d9b8", 10); M.brilha(g, L(7 + i * 2) + .05, .75); });
  const perto = (i, li, lado) => M.camera(L(li), [X - .7 * lado, malas[i].y + .7, 6.4], [X - .05, malas[i].y + .1, 0]);
  const fecha = (li, i, s, ...pal) => { M.camera(L(li), [2.3, 2.0, 9.8], [2.75, 1.7, 0], { d: .45 }); M.selo(L(li) + .15, F(li) + .24, s, 200); M.destaca(li, ...pal); eu.gira(L(li), .25).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta", cara = "feliz") => eu.gira(L(li), .95).faz(L(li), pose, cara);
  const telao = (t, o = {}) => M.camera(t, [.95, 2.45, 6.6], [1.45, 2.6, -1.4], { d: .45, ...o });
  const globo1 = (t, o = {}) => M.camera(t, [-.9, 1.75, 5.3], [-1.15, 1.15, .4], { d: .45, ...o });
  // 1 mapa
  perto(0, 6, 1); olha(6); globo1(P(6, "mundo")); M.etiqueta(P(6, "mundo"), P(6, "tirando") - .04, "MUNDO TODO", "azul", 330);
  M.etiqueta(P(6, "tirando"), L(7) - .04, "MENOS BRASIL, VENEZUELA, BOLÍVIA", "vermelho", 330);
  M.some(pinoBR, P(6, "Brasil"), { som: "estoura" }); [0, 2, 4, 6].forEach((k, j) => M.some(pinosLA[k], P(6, "Venezuela") + j * .12, { som: j ? null : "estoura" }));
  telao(P(6, "Guianas")); M.etiqueta(P(6, "Guianas"), L(7) - .04, "GUIANAS E ÁFRICA FORA", "vermelho", 215); eu.faz(P(6, "Guianas"), "apontaE", "bravo");
  fecha(7, 0, "MALA DO MAPA", "mapa");
  // 2 idioma
  perto(1, 8, -1); olha(8, "mostraD", "feliz"); M.etiqueta(P(8, "idioma"), P(8, "campanha") - .04, "ESPANHOL (TODOS)", "rosa", 330); M.fala(P(8, "espanhol"), P(8, "campanha") - .04, eu, "¡Hola!", 1);
  telao(P(8, "campanha")); eu.faz(P(8, "meia-noite"), "aponta", "rindo"); M.etiqueta(P(8, "campanha"), L(9) - .04, "COMEÇA À MEIA-NOITE", "roxo", 215); M.emote(P(8, "meia-noite"), L(9), eu, "🕛");
  fecha(9, 1, "MALA DO IDIOMA", "idioma");
  // 3 estrutura
  perto(2, 10, 1); olha(10, "pensa", "neutro"); M.etiqueta(P(10, "uma"), P(10, "criativos") - .04, "1 CAMPANHA · 3 CONJUNTOS", "laranja", 330); M.etiqueta(P(10, "criativos"), P(10, "Nove") - .04, "3 CRIATIVOS EM CADA", "laranja", 330);
  telao(P(10, "Nove")); eu.faz(P(10, "Nove"), "mostraD", "rindo"); M.etiqueta(P(10, "Nove"), L(11) - .04, "9 CRIATIVOS DIFERENTES", "azul", 215);
  fecha(11, 2, "MALA DA ESTRUTURA", "estrutura");
  // 4 verba
  perto(3, 12, -1); olha(12); M.etiqueta(P(12, "verba"), P(12, "deixa") - .04, "1,5× O PREÇO DO PRODUTO", "verde", 330);
  for (let i = 0; i < 5; i++) { const m = O.moeda({ r: .1 }), t0 = P(12, "uma") + i * .17; M.passo(t => { const u = seg(t, t0, t0 + .5); m.visible = u > 0 && u < 1; m.position.set(X + Math.sin(i * 2) * .3, malas[3].y + 1.4 - u * 1.0, Z + .3); m.rotation.y = t * 11; }); M.som(t0 + .4, "moeda", .55); }
  telao(P(12, "deixa")); eu.gira(P(12, "deixa"), .5).faz(P(12, "deixa"), "cruza", "neutro"); M.etiqueta(P(12, "deixa"), L(13) - .04, "3 A 4 DIAS SEM MEXER", "amarelo", 215); M.emote(P(12, "mexer"), L(13), eu, "⏳");
  fecha(13, 3, "MALA DA VERBA", "verba");
  // ===== 14: pronto =====
  M.camera(L(14), [2.0, 2.4, 11.2], [2.6, 2.1, -.4], { d: .5 }); M.clarao(tFim + .05, .35); M.estouro(L(14) + .05, P(14, "montou") - .02, "EM DÓLAR!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 2.6, .6, 80); M.confete(L(14) + .3, .4, 2.6, .6, 60); M.selo(P(14, "montou") + .05, L(15) - .05, "CAMPANHA EM ESPANHOL", 220); M.destaca(14, "Parabéns", "dólar");
  malas.forEach(({ g }, i) => M.brilha(g, P(14, "montou") + i * .12, .35));
  eu.gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + i * .07, "comemora", "rindo"));
  // ===== 15: manda para o amigo =====
  M.camera(L(15), [.3, 2.1, 8.0], [.6, 2.0, 0]); f3.vai(L(15) - .1, -.15, .55, .7).gira(L(15) + .6, .5).faz(L(15) + .6, "parado", "neutro"); eu.gira(L(15), -.6).faz(L(15) + .1, "apontaE", "feliz"); M.etiqueta(P(15, "Manda"), P(15, "vender") - .04, "MANDA PARA UM AMIGO", "rosa", 215); M.emote(P(15, "fora"), L(16), f3, "🤩"); f3.faz(P(15, "fora"), "comemora", "rindo"); M.fala(P(15, "vender"), L(16), eu, "¡Vamos!", 1); M.destaca(15, "amigo", "fora");
  // ===== 16: CTA =====
  M.camera(L(16), [1.9, 2.3, 10.8], [2.5, 2.0, 0]); eu.gira(L(16), .05).faz(L(16), "acena", "rindo"); f3.faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul", 215); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo", 215); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva");
  M.assinatura(P(16, "perder"));
  void quadro;
}
