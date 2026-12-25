// "Roda gigante da escala" — fases da escala no método Seleta (skill otimizacao-meta-ads-seleta):
// teste (3 campanhas 1-1-3, 9 criativos diferentes, início à meia-noite) → 48h sem mexer + isolamento anúncio por anúncio →
// volume (no mínimo 10 campanhas mantendo o CPA) → escala diária (sobe aos poucos, sempre menos do que faturou) →
// meta de custo/limite de lance com criativo validado + lateralização (outras contas) para saturar mais devagar.
// Estilo Mundo 3D, cenário parque, metáfora: roda gigante montada cabine por cabine.
export const cenario = "parque";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp, io } = U;

  // ===== quadro =====
  const CAB = [["🧪", "TESTE", "#2f7df6", 4, 5], ["✂️", "ISOLAMENTO", "#ee3148", 6, 7], ["📦", "VOLUME", "#ff7a1a", 8, 9], ["📈", "ESCALA DIÁRIA", "#22b35e", 10, 11], ["🔀", "LATERALIZAÇÃO", "#7a4df0", 12, 13]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(15)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1f6fd1", "#123f8a"], ["#5a1022", "#1f0710"], ["#7a4df0", "#3a1f95"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 3 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { if (k <= 0) return; c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("QUER", w / 2, 90, 80); tx("ESCALAR?", w / 2, 190, 100, "#ffd21f"); const k = ent(P(0, "dez")); cx(70, 300, w - 140, 260, "#fff", null, k); if (k > .4) { tx("CAMPANHAS VENDENDO", w / 2, 360, 40, "#14213d", w - 180); tx("1 / 10", w / 2, 470, 120, "#ee3148"); } emo("😅", w / 2, 720, 160, ent(P(0, "vendendo"))); }
    if (e === 1) { tx("VERBA ⬆", w / 2, 110, 90); emo("💸", w / 2, 310, 150, ent(P(1, "verba"))); const k = ent(P(1, "explode")); cx(40, 450, w - 80, 170, "#ee3148", "#fff", k); if (k > .4) { tx("CUSTO POR VENDA", w / 2, 505, 48, "#fff", w - 120); tx("💥 EXPLODIU", w / 2, 575, 56, "#ffd21f"); } emo("🪦", w / 2, 760, 130, ent(P(1, "morreu"))); }
    if (e === 2) { tx("VOCÊ PULOU", w / 2, 110, 80); tx("ETAPAS", w / 2, 220, 120, "#ffd21f"); emo("🦘", w / 2, 520, 220, ent(P(2, "pulou"))); }
    if (e === 3) { tx("RODA DA ESCALA", w / 2, 80, 60); CAB.forEach(([em, s, cor, li], i) => { const y = 145 + i * 132, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 112, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(92, y + 56); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 32, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-14, 1); c.lineTo(-4, 12); c.lineTo(15, -11); c.stroke(); c.restore(); tx(em + " " + s, 142, y + 59, 46, "#14213d", w - 200, "left"); } else tx(i + 1 + "", 92, y + 59, 48, "#b9c5d8"); }); }
    if (e === 4) { emo("🎡", w / 2, 290, 250, ent(L(15), .35)); if (!M.modoCapa) { tx("ESCALA", w / 2, 570, 130); tx("EM ORDEM", w / 2, 700, 110, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#ff7a1a", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(2, { x: -4.4, z: -1.0, gira: .9 }), f2 = M.figurante(4, { x: 5.9, z: -1.6, gira: -.8 }), f3 = M.figurante(1, { x: 5.4, z: -.4, gira: -.7 }), f4 = M.figurante(0, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  // ===== 0–1: uma campanha só, verba subindo, custo explode =====
  const XV = -1.9, ZV = .6;
  const rotCx = s => (c, w, h) => { c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .36; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - 30) c.font = `900 ${--f}px Montserrat`; c.fillText(s, w / 2, h * .55); };
  const so = O.caixote({ x: XV, z: ZV, w: 1.0, h: .6, d: .7, faixa: "#2f7df6", desenho: rotCx("CAMPANHA") });
  M.pop(so, P(0, "campanhas") - .1, { de: "cai" }); M.some(so, P(1, "explode") + .05, { som: "estoura" }); M.poeira(P(1, "explode"), XV, .4, ZV + .3, "#9aa3b2", 22);
  const moedas = [0, 1, 2, 3, 4].map(i => O.moeda({ x: XV, y: 2.2, z: ZV, r: .14 }));
  moedas.forEach((m, i) => { const t0 = P(1, "verba") + i * .18; M.pop(m, t0, { som: "moeda", vol: .6 }); M.some(m, t0 + .45); M.passo(t => { const u = seg(t, t0, t0 + .45); m.position.y = 2.2 - u * u * 1.6; m.rotation.y = t * 6; }); });
  const nuvem = O.nuvem({ x: -.6, y: 3.0, z: .4, e: .8 }); M.pop(nuvem, P(1, "morreu") - .1); M.some(nuvem, L(2) - .1);

  M.camera(0, [-1.4, 2.0, 6.6], [-1.1, 1.55, .2]); M.selo(.03, P(0, "dez") - .05, "QUER ESCALAR?", 452);
  eu.faz(0, "comemora", "rindo").faz(P(0, "mas"), "ombros", "neutro"); M.etiqueta(P(0, "dez") - .1, L(1) - .05, "SÓ 1 DE 10 CAMPANHAS", "vermelho"); M.emote(P(0, "vendendo"), L(1), eu, "😅"); M.destaca(0, "dez");
  M.camera(L(1), [-1.7, 1.7, 5.2], [-1.6, 1.1, .5], { d: .5 }); eu.gira(L(1), -.9).faz(L(1), "apontaE", "feliz").faz(P(1, "explode"), "susto", "susto");
  M.etiqueta(P(1, "verba") - .1, P(1, "custo") - .05, "VERBA LÁ EM CIMA", "amarelo"); M.etiqueta(P(1, "custo"), P(1, "oferta") - .05, "CUSTO POR VENDA EXPLODE", "vermelho"); M.etiqueta(P(1, "oferta"), L(2) - .05, "A OFERTA MORREU?", "cinza");
  M.camera(P(1, "explode") - .05, [-1.6, 1.9, 5.8], [-1.4, 1.3, .5], { d: .2, tremor: .12 }); M.estouro(P(1, "explode"), P(1, "oferta") - .05, "BUM!", 640); M.som(P(1, "morreu"), "tristeza", .6);
  eu.faz(P(1, "morreu"), "triste", "triste"); M.emote(P(1, "morreu"), L(2), eu, "😭");
  // ===== 2: pulou etapas =====
  M.rebobina(L(2) - .1, .55); M.camera(L(2), [-.6, 2.4, 3.6], [-.5, 2.9, -3.0], { d: .45 }); eu.gira(L(2), .2).faz(L(2), "pensa", "neutro");
  M.destaca(2, "pulou", "etapas");

  // ===== a roda gigante =====
  const X = 3.0, Z = 0, HY = 2.3, RAIO = 1.35;
  const est1 = O.livre(g => { [-1, 1].forEach(s => { [-1, 1].forEach(z => { const p = M.add(M.cil(.06, .07, 2.6, 8), "#e9edf5", s * .66, 1.15, z * .45, g); p.rotation.z = -s * .3; p.rotation.x = z * .19; }); }); M.add(M.caixa(1.7, .12, 1.2, .04), "#3b3f52", 0, .06, 0, g); M.add(M.cil(.12, .12, 1.1, 12), "#2b3040", 0, HY, 0, g).rotation.x = 1.57; }, X, 0, Z);
  const roda = O.livre(g => { M.add(new M.THREE.TorusGeometry(RAIO, .045, 8, 48), "#ff5a7a", 0, 0, .28, g); M.add(new M.THREE.TorusGeometry(RAIO, .045, 8, 48), "#ff5a7a", 0, 0, -.28, g); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; [-.28, .28].forEach(z => { const r = M.add(M.cil(.022, .022, RAIO, 5), "#ffd21f", Math.cos(a) * RAIO / 2, Math.sin(a) * RAIO / 2, z, g); r.rotation.z = a - 1.57; }); M.add(M.bola(.05, 1), "#ffffff", Math.cos(a) * RAIO, Math.sin(a) * RAIO, .3, g); } M.add(M.cil(.22, .22, .7, 14), "#ffd21f", 0, 0, 0, g).rotation.x = 1.57; }, X, HY, Z);
  M.pop(est1, P(3, "roda") - .15, { de: "cai" }); M.pop(roda, P(3, "gigante")); M.poeira(P(3, "roda") + .1, X, .2, Z + .8, "#d9f0c0", 14);
  const tGira = L(15); let ang = t => t < P(14, "travar") ? 0 : t < tGira ? Math.sin((t - P(14, "travar")) * 40) * .03 * Math.exp(-(t - P(14, "travar")) * 4) : -(t - tGira) * .45;
  M.passo(t => { roda.rotation.z = ang(t); });
  const rot = (em, s, cor) => (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 16); c.fill(); c.strokeStyle = cor; c.lineWidth = 8; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .6}px "Noto Color Emoji"`; c.fillText(em, h * .55, h * .55); let f = h * .46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - h * 1.3) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, w / 2 + h * .3, h * .56); };
  const A0 = [-1.57, -.31, .94, 2.2, 3.46];   // cabine 1 embaixo, depois sobe pela direita e desce pela esquerda
  const cabines = CAB.map(([em, s, cor, li, lf], i) => { const g = O.livre(g => { M.add(M.cil(.02, .02, .3, 4), "#2b3040", 0, -.15, 0, g); M.add(M.caixa(.62, .48, .5, .07), cor, 0, -.52, 0, g); M.add(M.caixa(.7, .08, .58, .03), "#ffffff", 0, -.25, 0, g); M.add(M.caixa(.7, .08, .58, .03), "#ffffff", 0, -.79, 0, g);
      const p = M.placa(.6, .3, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 12); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .42}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .3); let f = h * .28; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - 14) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, w / 2, h * .76); }, 520); p.position.set(0, -.52, .26); g.add(p); }, X, HY, Z + .02);
    M.passo(t => { const a = A0[i] + ang(t); g.position.set(X + Math.cos(a) * RAIO, HY + Math.sin(a) * RAIO, Z + .02); g.rotation.z = Math.sin(t * 2 + i) * .04; });
    const t0 = L(li) + .12; M.pop(g, t0); M.som(t0 + .05, "tum", .6); M.brilha(g, L(lf) + .05, .75); return g; });

  // ===== 3: vamos montar =====
  M.camera(L(3), [1.7, 2.3, 8.6], [2.2, 2.0, -.5], { d: .5 }); eu.vai(L(3), .35, 1.2, .9).gira(L(3), 1.2).gira(L(3) + .9, .55).faz(L(3) + .85, "aponta", "rindo");
  M.etiqueta(P(3, "ordem") - .2, P(3, "roda") - .05, "ESCALA TEM ORDEM", "azul"); M.etiqueta(P(3, "roda"), P(3, "cinco") - .05, "A RODA GIGANTE DA ESCALA", "rosa"); M.etiqueta(P(3, "cinco"), L(4) - .05, "5 CABINES", "amarelo"); M.emote(P(3, "roda"), L(4), eu, "🎡");
  const plano = t => M.camera(t, [2.6, 2.3, 8.8], [2.8, 1.75, 0], { d: .5 });
  const perto = (i, t) => { const a = A0[i]; const cx = X + Math.cos(a) * RAIO, cy = HY + Math.sin(a) * RAIO - .52; M.camera(t, [cx + .2, cy + .35, 3.6], [cx, cy - .05, Z], { d: .45 }); };
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // apoio (à esquerda da roda, na frente)
  const XA = -1.6, ZA = 1.3;
  const mini = (cor, s, x, y = 0, z = ZA, e = 1) => { const g = O.caixote({ x, y, z, w: .62 * e, h: .4 * e, d: .45 * e, faixa: cor, desenho: rotCx(s) }); return g; };
  // 1 teste: 3 campanhas + relógio da meia-noite
  const testes = [0, 1, 2].map(i => mini("#2f7df6", "3 CRIATIVOS", XA - .66 + i * .66));
  testes.forEach((g, i) => { M.pop(g, P(4, "campanhas") - .05 + i * .12, { de: "cai" }); M.some(g, L(6)); });
  const relogio = O.livre(g => { M.add(M.cil(.3, .3, .06, 24), "#ffffff", 0, 0, 0, g).rotation.x = 1.57; M.add(new M.THREE.TorusGeometry(.3, .04, 6, 24), "#2b3040", 0, 0, .0, g); const p = M.placa(.5, .2, (c, w, h) => { c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .7}px Montserrat`; c.fillText("00:00", w / 2, h * .55); }, 300); p.position.z = .04; g.add(p); }, XA, 1.05, ZA);
  M.pop(relogio, P(4, "começando") - .05); M.some(relogio, L(6));
  // 2 isolamento: ampulheta + anúncios desligados um por um
  const amp = O.livre(g => { M.add(M.cone(.2, .35, 10), M.mat("#bfe6ff", { alfa: .7 }), 0, .2, 0, g).rotation.x = 3.14; M.add(M.cone(.2, .35, 10), M.mat("#bfe6ff", { alfa: .7 }), 0, -.15, 0, g); M.add(M.caixa(.5, .05, .5, .02), "#8a5a34", 0, .4, 0, g); M.add(M.caixa(.5, .05, .5, .02), "#8a5a34", 0, -.35, 0, g); const p = M.placa(.5, .22, (c, w, h) => { c.fillStyle = "#ffd21f"; M.rr(c, 2, 2, w - 4, h - 4, 10); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .6}px Montserrat`; c.fillText("48H", w / 2, h * .56); }, 300); p.position.set(0, .03, .25); g.add(p); }, XA - .7, .4, ZA);
  M.pop(amp, P(6, "quarenta") - .05, { de: "cai" }); M.some(amp, L(8)); M.passo(t => { amp.rotation.z = Math.sin(t * 1.5) * .05; });
  const cartao = (i) => O.livre(g => { M.add(M.caixa(.32, .44, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.28, .4, (c, w, h) => { c.fillStyle = i === 1 ? "#22b35e" : "#9aa3b2"; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText("🎬", w / 2, h * .45); c.fillStyle = "#fff"; c.font = `900 ${h * .12}px Montserrat`; c.fillText("ANÚNCIO", w / 2, h * .84); }, 240); p.position.z = .025; g.add(p); }, XA + .05 + i * .42, .55, ZA);
  const cards = [0, 1, 2].map(cartao); cards.forEach((g, i) => { M.pop(g, P(6, "isolamento") + i * .1); M.some(g, L(8)); });
  M.passo(t => { [0, 2].forEach((i, n) => { const t0 = P(6, "desligando") + n * .35, k = seg(t, t0, t0 + .3); cards[i].rotation.x = -k * 1.5; cards[i].position.y = .55 - k * .3; }); });
  M.som(P(6, "desligando"), "erro", .4);
  // 3 volume: 10 campanhas
  const vol = [...Array(10)].map((_, i) => mini("#ff7a1a", "", XA - .68 + (i % 5) * .34, i < 5 ? 0 : .27, ZA - .1, .5));
  vol.forEach((g, i) => { M.pop(g, P(8, "dez") - .1 + i * .07, { som: i % 2 ? null : "pop" }); M.some(g, L(10)); });
  // 4 escala diária: coluna de moedas crescendo + teto do faturado
  const pilha = [...Array(6)].map((_, i) => O.moeda({ x: XA - .3, y: .1 + i * .07, z: ZA, r: .2 })); pilha.forEach(m => { m.rotation.x = 1.57; });
  pilha.forEach((m, i) => { M.pop(m, P(10, "sobe") + i * .17, { som: "moeda", vol: .5 }); M.some(m, L(12)); });
  const teto = O.livre(g => { M.add(M.caixa(1.0, .04, .5, .02), "#22b35e", 0, 0, 0, g); const p = M.placa(.9, .2, (c, w, h) => { c.fillStyle = "#22b35e"; M.rr(c, 2, 2, w - 4, h - 4, 10); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .5}px Montserrat`; c.fillText("FATURADO", w / 2, h * .56); }, 360); p.position.set(0, .14, .26); g.add(p); }, XA - .3, .65, ZA);
  M.pop(teto, P(10, "menos") - .05); M.some(teto, L(12));
  // 5 lateralização: 3 contas
  const contas = [["#2f7df6", "PADRÃO"], ["#e0a800", "META DE CUSTO"], ["#7a4df0", "LANCE"]].map(([cor, s], i) => mini(cor, s, XA - .68 + i * .68, 0, ZA, .95));
  contas.forEach((g, i) => { M.pop(g, (i === 0 ? P(12, "meta") : i === 1 ? P(12, "lance") : P(12, "contas")) - .05, { de: "cai" }); M.some(g, L(14)); });
  const setas = O.livre(g => { const p = M.placa(1.6, .3, (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .8}px "Noto Color Emoji"`; c.fillText("➡️  🎬  ➡️", w / 2, h / 2); }, 300); g.add(p); }, XA, .85, ZA);
  M.pop(setas, P(12, "levando")); M.some(setas, L(14));

  // ===== 4: teste =====
  perto(0, L(4)); eu.faz(L(4), "aponta", "neutro"); M.camera(P(4, "campanhas") - .1, [XA, 1.6, ZA + 5.8], [XA, .55, ZA], { d: .45 });
  M.etiqueta(P(4, "Três") - .1, P(4, "criativos") - .05, "3 CAMPANHAS", "azul"); M.etiqueta(P(4, "criativos"), P(4, "começando") - .05, "3 CRIATIVOS DIFERENTES EM CADA", "roxo"); M.etiqueta(P(4, "começando"), L(5) - .05, "COMEÇA À MEIA-NOITE", "amarelo"); M.emote(P(4, "começando"), L(5), eu, "🕛");
  fecha(5, 0, "A CABINE DO TESTE", "teste");
  // ===== 6: isolamento =====
  perto(1, L(6)); eu.faz(L(6), "cruza", "neutro"); M.camera(P(6, "quarenta") + .1, [XA, 1.6, ZA + 5.8], [XA, .55, ZA], { d: .45 });
  M.etiqueta(P(6, "quarenta") - .1, P(6, "isolamento") - .05, "48H SEM MEXER", "amarelo"); M.etiqueta(P(6, "isolamento"), P(6, "nunca") - .05, "ANÚNCIO POR ANÚNCIO", "vermelho"); M.etiqueta(P(6, "nunca"), L(7) - .05, "NUNCA A CAMPANHA INTEIRA", "cinza"); M.emote(P(6, "desligando"), L(7), eu, "✂️");
  fecha(7, 1, "A CABINE DO ISOLAMENTO", "isolamento");
  // ===== 8: volume =====
  perto(2, L(8)); eu.faz(L(8), "mostra", "neutro"); M.camera(P(8, "mínimo") - .1, [XA, 1.6, ZA + 5.6], [XA, .3, ZA], { d: .45 });
  M.etiqueta(P(8, "dez") - .1, P(8, "antes") - .05, "NO MÍNIMO 10 CAMPANHAS", "laranja"); M.etiqueta(P(8, "antes"), L(9) - .05, "MANTENDO O CUSTO POR VENDA", "verde"); M.emote(P(8, "dez"), L(9), eu, "📦");
  fecha(9, 0, "A CABINE DO VOLUME", "volume");
  // ===== 10: escala diária =====
  perto(3, L(10)); eu.faz(L(10), "aponta", "neutro"); M.camera(P(10, "sobe") - .1, [XA - .3, 1.3, ZA + 4.0], [XA - .3, .45, ZA], { d: .45 });
  M.etiqueta(P(10, "sobe") - .1, P(10, "menos") - .05, "SOBE AOS POUCOS NAS QUE VENDEM", "verde"); M.etiqueta(P(10, "menos"), L(11) - .05, "SEMPRE MENOS QUE O FATURADO", "amarelo"); M.emote(P(10, "faturou"), L(11), eu, "📈");
  fecha(11, 1, "A CABINE DA ESCALA DIÁRIA", "escala", "diária");
  // ===== 12: lateralização =====
  perto(4, L(12)); eu.faz(L(12), "pensa", "neutro"); M.camera(P(12, "meta") - .1, [XA, 1.6, ZA + 6.2], [XA, .45, ZA], { d: .45 });
  M.etiqueta(P(12, "meta") - .1, P(12, "lateralização") - .05, "SÓ COM CRIATIVO VALIDADO", "roxo"); M.etiqueta(P(12, "lateralização"), P(12, "saturar") - .05, "LATERALIZAÇÃO: OUTRAS CONTAS", "azul"); M.etiqueta(P(12, "saturar"), L(13) - .05, "SATURA MAIS DEVAGAR", "verde"); M.emote(P(12, "lateralização"), L(13), eu, "🔀");
  fecha(13, 0, "A CABINE DA LATERALIZAÇÃO", "lateralização");
  // ===== 14: pular trava =====
  M.camera(L(14), [2.4, 2.1, 7.2], [2.8, 2.0, 0], { d: .45 }); M.camera(P(14, "travar"), [2.4, 2.1, 7.0], [2.8, 2.0, 0], { d: .2, tremor: .1 }); eu.faz(L(14), "cruza", "bravo");
  M.etiqueta(P(14, "Pular") - .1, L(15) - .05, "PULOU UMA, TRAVOU", "vermelho"); M.som(P(14, "travar"), "erro", .6); M.emote(P(14, "travar"), L(15), eu, "⛔"); M.destaca(14, "travar");
  // ===== 15: parabéns =====
  M.camera(L(15), [2.0, 2.4, 10.6], [2.2, 1.8, -.4], { d: .5 }); M.estouro(L(15) + .05, P(15, "roda") + .2, "ESCALA EM ORDEM!", 330); M.som(L(15), "vitoria"); M.confete(L(15) + .05, X, 3.6, .6, 90); M.confete(L(15) + .3, .3, 2.6, .8, 70);
  M.selo(P(15, "roda") + .25, L(16) - .05, "RODA COMPLETA", 452); M.destaca(15, "Parabéns", "roda");
  f3.vai(L(15) - .3, 4.8, 1.4, .9).gira(L(15) + .6, -1.2); f4.vai(L(15) - .2, -1.6, .6, 1.0).gira(L(15) + .8, .5);
  eu.gira(L(15), .2).faz(L(15), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(15) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(15), .4); cabines.forEach((g, i) => M.brilha(g, L(15) + .2 + i * .08, .5));
  // ===== 16: amigo =====
  M.camera(L(16), [.0, 1.75, 5.6], [.6, 1.5, .8], { d: .45 }); eu.vai(L(16) - .3, .5, 1.6, .5).gira(L(16), .9).faz(L(16) + .1, "aponta", "rindo"); M.etiqueta(P(16, "amigo") - .1, L(17) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(16, "primeiro"), L(17), eu, "😅"); M.destaca(16, "amigo");
  // ===== 17: CTA =====
  M.camera(L(17), [.8, 1.85, 7.0], [1.2, 1.6, .8]); eu.gira(L(17), .1).faz(L(17), "acena", "rindo"); M.etiqueta(P(17, "perfil") - .1, P(17, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(17, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(17, "salva"), M.dur, eu, "🔖"); M.destaca(17, "Segue", "salva"); M.assinatura(P(17, "perder"));
}
