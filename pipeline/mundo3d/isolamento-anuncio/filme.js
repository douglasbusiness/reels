// "Isolamento: anúncio por anúncio" — estilo Mundo 3D, cenário neve, metáfora: trenó de presentes (anúncios), objeto montado: placa com 4 setas
export const cenario = "neve";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo, lerp } = U;
  const tFim = L(16);

  // ===== outdoor: conta a história =====
  const marcos = [L(1), L(2), L(3), L(4), L(5), L(6), L(15), tFim];
  const est = t => { let e = 0; marcos.forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const VERM = "#ee3148", VERD = "#22b35e";
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1b6fe0", "#123c8f"], ["#f6f8fc", "#dde6f4"], ["#7a4df0", "#3a1f95"], ["#5a1022", "#1f0710"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#f6f8fc", "#dde6f4"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = [1, 5, 6, 7].includes(e) ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    const xis = (x, y, r, k) => { if (k <= 0) return; c.strokeStyle = VERM; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(x - r * k, y - r * k); c.lineTo(x + r * k, y + r * k); c.moveTo(x + r * k, y - r * k); c.lineTo(x - r * k, y + r * k); c.stroke(); };
    const grade = (t0, cores, fx) => { for (let i = 0; i < 9; i++) { const x = 70 + (i % 3) * 170, y = 190 + Math.floor(i / 3) * 170, k = ent(t0 + i * .07); if (k <= 0) continue; cx(x, y, 150, 150, cores(i), null, k); emo("🎁", x + 75, y + 80, 80, k); fx && fx(i, x + 75, y + 75); } };
    if (e === 0) { tx("ANÚNCIO QUE", w / 2, 110, 70); tx("DÁ LUCRO", w / 2, 200, 84, "#ffd21f"); emo("💰", w / 2, 450, 250, ent(.1)); const k = eo(seg(t, P(0, "desligando"), P(0, "desligando") + .3)); c.fillStyle = k > .5 ? "#b9c5d8" : VERD; M.rr(c, w / 2 - 120, 650, 240, 110, 55); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(w / 2 + lerp(60, -60, k), 705, 44, 0, 7); c.fill(); tx(k > .5 ? "DESLIGADO" : "LIGADO", w / 2, 820, 50); }
    if (e === 1) { tx("9 CRIATIVOS", w / 2, 95, 78); const ta = P(1, "apagar"); grade(L(1) + .1, i => ["#2f7df6", "#ff7a1a", "#7a4df0", "#ee4b86", "#ffc928", "#2bb3a3", "#22b35e", "#5b8def", "#e84a5f"][i], (i, x, y) => { if (i % 2 === 0 && i < 9) xis(x, y, 55, eo(seg(t, ta + i * .06, ta + i * .06 + .2))); }); if (t > ta) tx("APAGAR METADE?", w / 2, 760, 56, VERM); }
    if (e === 2) { tx("OFERTA NOVA", w / 2, 95, 70); emo("⏳", w / 2, 300, 210, ent(L(2) + .1)); const k = ent(P(2, "quarenta") - .1); if (k > 0) { c.save(); c.translate(w / 2, 540); c.scale(k, k); tx("48H", 0, 0, 220, "#ffd21f"); c.restore(); } if (t > P(2, "sem")) { cx(50, 680, w - 100, 120, "#fff"); tx("SEM MEXER", w / 2, 742, 70, "#3a1f95", w - 140); } }
    if (e === 3) { tx("48H DEPOIS", w / 2, 95, 66, "#ff9aa8"); tx("PREJUÍZO", w / 2, 210, 96); for (let i = 0; i < 6; i++) { const q = back(seg(t, P(3, "campanha") + i * .07, P(3, "campanha") + .3 + i * .07)), a = (420 - i * 62) * q; c.fillStyle = "#ff3347"; M.rr(c, 50 + i * 90, h - 60 - a, 68, Math.max(4, a), 8); c.fill(); } }
    if (e === 4) { tx("DESLIGOU", w / 2, 95, 84); tx("TUDO", w / 2, 190, 84); const td = P(4, "desliga"); grade(-5, () => "#6b6f85", (i, x, y) => xis(x, y, 55, eo(seg(t, td + i * .05, td + i * .05 + .2)))); if (t > P(4, "vendia")) { cx(50, 360, w - 100, 210, "#fff", "#ffd21f", ent(P(4, "vendia"))); emo("💰", 140, 468, 110); tx("VENDIA!", w / 2 + 50, 470, 86, VERM, w - 250); } }
    if (e === 5) { tx("ANÚNCIO", w / 2, 90, 76); tx("POR ANÚNCIO", w / 2, 165, 64); grade(L(5), i => "#c9d6ea"); const u = seg(t, P(5, "olhar"), P(5, "isolamento")); const j = Math.min(8, Math.floor(u * 9)); emo("🔎", 145 + (j % 3) * 170, 265 + Math.floor(j / 3) * 170, 120); if (t > P(5, "isolamento") - .05) { cx(40, 720, w - 80, 120, "#7a4df0", null, ent(P(5, "isolamento") - .05)); tx("ISOLAMENTO", w / 2, 782, 68, "#fff", w - 120); } }
    if (e === 6) { tx("ISOLAMENTO", w / 2, 85, 76); [["GASTOU SEM", "FINALIZAÇÃO", "DESLIGA", VERM, 7], ["FINALIZAÇÃO", "ACIMA DE 10%", "DESLIGA", VERM, 9], ["VENDE NO", "CUSTO", "FICA", VERD, 11], ["AINDA NÃO", "GASTOU", "FICA", VERD, 13]].forEach(([a, b, s, cor, li], i) => { const k = ent(L(li) + .1), y = 150 + i * 175; if (k <= 0) return; cx(24, y, w - 48, 155, "#fff", cor, k); tx(a, 50, y + 52, 44, "#14213d", w - 290, "left"); tx(b, 50, y + 108, 44, "#14213d", w - 290, "left"); cx(w - 230, y + 40, 186, 76, cor, null, k); tx(s, w - 137, y + 80, 40, "#fff", 170); }); }
    if (e === 7) { tx("NÃO TIRE", w / 2, 85, 74); tx("O VENCEDOR", w / 2, 165, 74); cx(40, 250, w - 80, 170, "#fff", "#ffd21f", ent(L(15) + .1)); emo("🏆", 130, 340, 110, ent(L(15) + .1)); tx("CAMPANHA", w / 2 + 60, 310, 56, "#14213d", w - 260); tx("DE TESTE", w / 2 + 60, 372, 56, "#14213d", w - 260); const k = ent(P(15, "teste")); emo("⬇️", w / 2, 500, 110, k); cx(40, 580, w - 80, 170, VERD, null, k); if (k > .3) tx("VIRA ESCALA", w / 2, 668, 70, "#fff", w - 130); }
    if (e === 8) { if (!M.modoCapa) { tx("LUCRO!", w / 2, 170, 130); } for (let i = 0; i < 7; i++) { const q = back(seg(t, tFim + .15 + i * .08, tFim + .5 + i * .08)), a = (90 + i * 70) * q; c.fillStyle = i > 4 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 30 + i * 84, h - 50 - a, 62, Math.max(4, a), 8); c.fill(); } }
  };
  const quadro = O.quadro({ x: 1.6, z: -2.3, w: 2.1, h: 2.95, base: 1.35, cor: "#2f7df6", desenha });

  // ===== trenó com 9 presentes (os anúncios) =====
  const SX = -1.25, SZ = .55, SR = .3;
  const treno = O.livre(g => {
    M.add(M.caixa(1.55, .32, .95, .08), "#d6283c", 0, .42, 0, g); M.add(M.caixa(1.6, .06, 1.0, .03), "#ffd21f", 0, .6, 0, g);
    [-1, 1].forEach(s => { M.add(M.caixa(1.9, .06, .07, .03), "#c9ced8", .05, .08, s * .4, g); [-.55, .55].forEach(x => M.add(M.caixa(.06, .24, .06, .02), "#c9ced8", x, .2, s * .4, g)); const cv = M.add(new THREE.TorusGeometry(.14, .035, 6, 12, Math.PI), "#c9ced8", 1.0, .22, s * .4, g); cv.rotation.z = -1.57; });
  }, SX, 0, SZ); treno.rotation.y = SR;
  const COR = ["#8a90a3", "#ff7a1a", "#2f7df6", "#ee4b86", "#ffc928", "#2bb3a3", "#7a4df0", "#5ec8ff", "#e84a5f"];
  const pres = COR.map((cor, i) => {
    const gx = (i % 3 - 1) * .46, gz = (Math.floor(i / 3) - 1) * .29, s = i === 7 ? .2 : i === 4 ? .3 : .25;
    const out = M.grupo(gx, .63, gz, treno), inn = M.grupo(0, 0, 0, out);
    M.add(M.caixa(s, s, s, .03), i === 4 ? M.mat("#ffcf1a") : cor, 0, s / 2, 0, inn); M.add(M.caixa(s + .01, s + .01, .05, .01), i === 4 ? "#e84a5f" : "#fff6d6", 0, s / 2, 0, inn); M.add(M.caixa(.05, s + .01, s + .01, .01), i === 4 ? "#e84a5f" : "#fff6d6", 0, s / 2, 0, inn); M.add(M.bola(.055, 1), i === 4 ? "#e84a5f" : "#fff6d6", 0, s + .04, 0, inn);
    return { out, inn, i };
  });
  const coroa = O.livre(g => { M.add(M.cil(.13, .13, .08, 10), "#ffd21f", 0, 0, 0, g); for (let k = 0; k < 5; k++) M.add(M.cone(.04, .12, 4), "#ffd21f", Math.cos(k * 1.256) * .1, .09, Math.sin(k * 1.256) * .1, g); }, 0, .45, 0); pres[4].inn.add(coroa);

  // ===== elenco =====
  const eu = M.protagonista({ x: .35, z: .2, gira: -.5 });
  const f1 = M.figurante(0, { x: 4.7, z: -.9, gira: -.75 }), f2 = M.figurante(1, { x: 5.4, z: -1.7, gira: -.8 }), f3 = M.figurante(2, { x: -2.7, z: -.9, gira: .6 }), f4 = M.figurante(4, { x: 6.0, z: -.8, gira: -.8 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  // presentes: entram, somem quando desliga tudo, voltam no isolamento
  const tN = P(1, "nove"), tD = P(4, "desliga"), tJ = P(4, "joga");
  pres.forEach(({ out, i }) => { M.pop(out, -1, { som: null }); });
  pres.forEach(({ out, i }) => { if (i !== 4) M.some(out, tD + i * .05, { som: i % 3 ? null : "pop" }); M.pop(out, L(5) + .1 + i * .06, { som: i % 3 ? null : "pop" }); });
  M.some(pres[4].out, P(4, "vendia") + .5);
  // o presente dourado (o que vendia) é jogado fora
  M.passo(t => { const u = t > L(5) ? 0 : seg(t, tJ, tJ + .9), r = pres[4].inn; r.position.set(-u * 1.6, Math.sin(u * 3.14) * 1.4 - u * .3, u * .9); r.rotation.set(u * 5, u * 3, 0); });
  M.som(tJ, "vento", .8); M.som(tJ + .85, "tum", .7);
  M.pop(coroa, P(15, "vencedor"), { som: "tcharam", vol: .6 });

  // ===== 0: gancho =====
  M.camada((c, t, h) => { const b = L(1) - .05; if (t > b) return; const k = t < .25 ? 1 + .08 * (1 - eo(seg(t, 0, .25))) : 1 - eo(seg(t, b - .14, b)); c.translate(h.W / 2, 330); c.rotate(-.04); c.scale(k, k); c.textAlign = "center"; c.textBaseline = "middle"; [["VOCÊ DESLIGA O ANÚNCIO", -75, 92, "#fff"], ["QUE DÁ LUCRO?", 55, 136, "#ffcf1a"]].forEach(([s, y, f0, cor]) => { const f = h.cabe(s, f0, 960, 900); h.texto(s, 0, y + 7, f, "#101018", "#101018", f * .3, 900); h.texto(s, 0, y, f, cor, "#101018", f * .22, 900); }); });
  M.camera(0, [-.5, 1.9, 8.2], [-.42, 1.6, 0]); eu.faz(-1, "parado", "neutro").faz(.25, "susto", "susto"); M.emote(P(0, "lucro"), L(1), eu, "💸", { n: 3 }); M.destaca(0, "desligando", "lucro");
  M.camera(P(0, "anúncio"), [.6, 2.3, 7.6], [1.2, 2.4, -1], { d: .45 });
  // ===== 1: nove criativos, quer apagar metade =====
  M.camera(L(1), [-1.0, 1.55, 4.4], [-1.15, .8, .4]); M.etiqueta(tN, P(1, "dia") - .04, "9 CRIATIVOS", "azul", 330); pres.forEach(({ out }, i) => M.brilha(out, tN + .1 + i * .05, .35));
  M.camera(P(1, "dia"), [.2, 1.95, 5.6], [-.1, 1.4, 0], { d: .4 }); eu.gira(P(1, "dia"), -.9).faz(P(1, "dia"), "apontaE", "bravo"); M.etiqueta(P(1, "apagar") - .05, L(2) - .04, "QUER APAGAR METADE", "vermelho", 330); M.emote(P(1, "apagar"), L(2), eu, "✂️"); M.destaca(1, "nove", "metade");
  // ===== 2: 48 horas =====
  M.camera(L(2), [.95, 2.45, 6.6], [1.45, 2.6, -1.4], { d: .45 }); eu.gira(L(2), .9).faz(L(2), "pensa", "neutro"); M.etiqueta(P(2, "oferta"), P(2, "regra") - .04, "OFERTA NOVA", "roxo", 215); M.etiqueta(P(2, "quarenta"), L(3) - .04, "48 HORAS SEM MEXER", "amarelo", 215);
  f3.vai(L(2) - .3, -.45, -.5, .8).gira(L(2) + .5, .5).vai(L(3) + .2, -2.7, -.9, .9).gira(L(3) + .2, -1.6).gira(L(3) + 1.2, .6); M.camera(P(2, "esperar"), [-.1, 2.0, 7.4], [0, 1.6, -.4], { d: .45 }); f3.faz(P(2, "esperar"), "aponta", "feliz"); M.fala(P(2, "esperar"), L(3) - .04, f3, "Calma!", 1); eu.gira(P(2, "esperar"), -.2).faz(P(2, "quarenta"), "cruza", "neutro"); M.emote(P(2, "horas"), L(3), eu, "⏳"); M.destaca(2, "quarenta", "oito", "horas");
  // ===== 3: prejuízo =====
  M.clarao(L(3)); M.camera(L(3), [.9, 2.4, 6.9], [1.4, 2.5, -1.2], { d: .4 }); eu.gira(L(3), .9).faz(L(3), "parado", "neutro").faz(P(3, "prejuízo"), "susto", "susto"); M.etiqueta(L(3) + .02, P(3, "campanha") - .04, "48 HORAS DEPOIS", "cinza", 215); M.etiqueta(P(3, "prejuízo"), L(4) - .04, "PREJUÍZO", "vermelho", 215); M.som(P(3, "prejuízo"), "erro", .8); M.destaca(3, "prejuízo");
  const nuv = O.nuvem({ x: .35, y: 2.62, z: .2, e: .95 }); M.pop(nuv, P(3, "prejuízo") + .1, { som: "trovao" }); M.some(nuv, L(5) + .05, { som: null });
  // ===== 4: desliga tudo =====
  M.camera(L(4), [-.6, 2.0, 7.0], [-.55, 1.15, .2], { d: .4 }); eu.gira(L(4), -.8).faz(L(4), "triste", "triste").faz(tD, "apontaE", "bravo"); M.etiqueta(tD, P(4, "joga") - .04, "DESLIGOU TUDO", "vermelho", 330); M.som(tD, "erro", .6);
  M.camera(tJ, [-1.6, 2.2, 7.4], [-1.9, 1.4, .4], { d: .35, tremor: .05 }); M.etiqueta(P(4, "anúncio"), L(5) - .04, "ERA O QUE VENDIA!", "amarelo", 330); M.fala(P(4, "vendia"), L(5) - .04, eu, "Ops!", 1); eu.faz(P(4, "vendia"), "susto", "susto"); M.destaca(4, "tudo", "vendia");
  // ===== 5: anúncio por anúncio =====
  M.rebobina(L(5) - .1, .55); M.camera(L(5) + .05, [-1.0, 1.55, 4.4], [-1.15, .8, .4], { d: .45 }); eu.gira(L(5), -.9).faz(L(5), "pensa", "neutro"); M.etiqueta(P(5, "olhar"), P(5, "Isso") - .04, "ANÚNCIO POR ANÚNCIO", "azul", 330);
  M.camera(P(5, "Isso"), [.4, 2.3, 7.4], [1.1, 2.3, -1], { d: .4 }); eu.gira(P(5, "Isso"), .9).faz(P(5, "Isso"), "aponta", "feliz"); M.etiqueta(P(5, "isolamento") - .05, L(6) - .04, "ISSO É ISOLAMENTO", "roxo", 215); M.destaca(5, "anúncio", "isolamento");

  // ===== 6: placa do isolamento =====
  const X = 3.35, Z = .25, Y0 = 1.35, DY = .6;
  const poste = O.livre(g => {
    M.add(M.bola(.6, 1), "#f5fbff", 0, -.15, 0, g).scale.y = .5; M.add(M.cil(.09, .1, 4.15, 10), "#8b5a2b", 0, 2.05, 0, g);
    M.add(M.caixa(1.7, .5, .12, .06), "#14213d", 0, 3.95, 0, g); M.add(M.caixa(1.8, .08, .2, .03), "#f5fbff", 0, 4.24, 0, g);
    const p = M.placa(1.6, .42, (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .6; c.font = `900 ${f}px Montserrat`; while (c.measureText("ISOLAMENTO").width > w * .88) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#ffd21f"; c.fillText("ISOLAMENTO", w / 2, h * .55); }, 420); p.position.set(0, 3.95, .07); g.add(p);
  }, X, 0, Z);
  M.pop(poste, P(6, "montar"), { de: "cai" }); M.poeira(P(6, "montar") + .2, X, .1, Z + .7, "#ffffff");
  eu.vai(L(6), .72, .35, .8).gira(L(6), 1.2).gira(L(6) + .8, .75).faz(L(6) + .75, "aponta", "rindo"); M.camera(L(6), [1.6, 2.4, 10.2], [2.25, 2.4, -.2], { d: .7 }); M.etiqueta(P(6, "placa"), P(6, "com") - .04, "A PLACA DO ISOLAMENTO", "amarelo", 215); M.etiqueta(P(6, "quatro") - .06, L(7) - .04, "4 SETAS", "roxo", 215); M.emote(P(6, "placa"), P(6, "quatro"), eu, "💡"); M.destaca(6, "placa", "quatro");
  // setas
  const seta = (i, dir, cor, rot, ico) => {
    const sh = new THREE.Shape([[-.62, -.2], [.5, -.2], [.5, -.29], [.82, 0], [.5, .29], [.5, .2], [-.62, .2]].map(([x, y]) => new THREE.Vector2(x * dir, y)));
    const g = O.livre(gg => {
      const m = M.add(new THREE.ExtrudeGeometry(sh, { depth: .08, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 1 }), cor, 0, 0, -.05, gg);
      const p = M.placa(1.08, .34, (c, w, h) => { c.textBaseline = "middle"; c.textAlign = "center"; c.font = `${h * .7}px "Noto Color Emoji"`; c.fillText(ico, h * .45, h * .55); let f = h * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(rot).width > w - h * 1.0) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#fff"; c.strokeStyle = "#14213d"; c.lineWidth = 8; c.lineJoin = "round"; c.strokeText(rot, (w + h * .85) / 2, h * .56); c.fillText(rot, (w + h * .85) / 2, h * .56); }, 420);
      p.position.set(dir * .02, 0, .07); gg.add(p);
    }, X + dir * .12, Y0 + DY * i, Z + .12);
    g.rotation.y = -.05 * dir; return g;
  };
  const setas = [seta(0, -1, "#ee3148", "GASTO VAZIO", "❌"), seta(1, -1, "#ee3148", "FINALIZ. CARA", "❌"), seta(2, 1, "#22b35e", "VENDEDOR", "✅"), seta(3, 1, "#22b35e", "PACIÊNCIA", "⏳")];
  setas.forEach((g, i) => { const t = L(7 + i * 2) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, Y0 + DY * i, Z + .4, "#ffffff", 10); M.brilha(g, L(8 + i * 2) + .05, .75); });
  const perto = (i, li, lado) => M.camera(L(li), [X - .75 * lado, Y0 + DY * i + .05, 5.6], [X - .1, Y0 + DY * i - .55, 0]);
  const fecha = (li, i, s, ...pal) => { M.camera(L(li), [1.7, 2.0, 10.8], [2.3, 2.0, 0], { d: .45 }); M.selo(L(li) + .15, F(li) + .24, s, 200); M.destaca(li, ...pal); eu.gira(L(li), .25).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta", cara = "feliz") => eu.gira(L(li), .95).faz(L(li), pose, cara);
  const telao = (t, o = {}) => M.camera(t, [.95, 2.45, 6.6], [1.45, 2.6, -1.4], { d: .45, ...o });
  const treno1 = (t, o = {}) => M.camera(t, [-1.0, 1.55, 4.3], [-1.15, .8, .4], { d: .45, ...o });
  M.scene.updateMatrixWorld(true); const tira = (i, t) => { M.some(pres[i].out, t, { som: "estoura" }); const p = pres[i].out.getWorldPosition(new THREE.Vector3()); M.poeira(t, p.x, p.y + .15, p.z, "#ffffff", 14); };
  // 1 gasto vazio
  perto(0, 7, 1); olha(7); treno1(P(7, "gastou")); M.etiqueta(P(7, "gastou"), P(7, "finalização") - .04, "GASTOU", "laranja", 330); M.brilha(pres[0].out, P(7, "gastou"), .4);
  telao(P(7, "finalização")); M.etiqueta(P(7, "nenhuma"), P(7, "Esse") - .04, "SEM FINALIZAÇÃO DE COMPRA", "vermelho", 215);
  treno1(P(7, "Esse"), { tremor: .03 }); eu.faz(P(7, "Esse"), "apontaE", "bravo"); M.etiqueta(P(7, "desliga"), L(8) - .04, "DESLIGA", "vermelho", 330); tira(0, P(7, "desliga")); fecha(8, 0, "GASTO VAZIO", "gasto", "vazio");
  // 2 finalização cara
  perto(1, 9, -1); olha(9, "pensa", "neutro"); telao(P(9, "acima")); M.etiqueta(P(9, "acima"), P(9, "nenhuma") - .04, "FINALIZAÇÃO ACIMA DE 10%", "laranja", 215);
  treno1(P(9, "nenhuma")); M.etiqueta(P(9, "nenhuma"), P(9, "Também") - .04, "NENHUMA VENDA", "vermelho", 330); M.brilha(pres[1].out, P(9, "nenhuma"), .4); eu.faz(P(9, "Também"), "apontaE", "bravo"); tira(1, P(9, "desliga")); M.etiqueta(P(9, "desliga"), L(10) - .04, "TAMBÉM DESLIGA", "vermelho", 330); fecha(10, 1, "FINALIZAÇÃO CARA", "finalização", "cara");
  // 3 vendedor
  perto(2, 11, 1); olha(11); treno1(P(11, "vende")); M.etiqueta(P(11, "vende"), P(11, "Esse") - .04, "VENDE NO CUSTO", "verde", 330);
  for (let i = 0; i < 6; i++) { const m = O.moeda({ r: .1 }), t0 = P(11, "vende") + i * .17; M.passo(t => { const u = seg(t, t0, t0 + .5); m.visible = u > 0 && u < 1; const p = pres[4].out.getWorldPosition(new THREE.Vector3()); m.position.set(p.x + Math.sin(i * 2) * .2, p.y + .4 + u * .9, p.z + .1); m.rotation.y = t * 11; }); M.som(t0 + .1, "moeda", .55); }
  M.brilha(pres[4].out, P(11, "fica"), .6); M.etiqueta(P(11, "fica") - .05, P(11, "mesmo") - .04, "ESSE FICA", "verde", 330);
  telao(P(11, "mesmo")); eu.faz(P(11, "mesmo"), "mostraD", "rindo"); M.etiqueta(P(11, "mesmo"), L(12) - .04, "MESMO COM CTR BAIXO", "azul", 215); fecha(12, 2, "VENDEDOR", "vendedor");
  // 4 paciência
  perto(3, 13, -1); olha(13, "pensa", "neutro"); treno1(P(13, "gastou")); M.etiqueta(P(13, "ainda"), P(13, "Ele") - .04, "AINDA NÃO GASTOU", "azul", 330); M.brilha(pres[7].out, P(13, "gastou"), .5);
  telao(P(13, "Ele")); M.etiqueta(P(13, "Ele"), P(13, "Deixa") - .04, "NEM FOI TESTADO", "laranja", 215); eu.faz(P(13, "Deixa"), "mostraD", "feliz"); M.etiqueta(P(13, "Deixa"), L(14) - .04, "DEIXA RODAR", "verde", 215); fecha(14, 3, "PACIÊNCIA", "paciência");
  // ===== 15: não tire o vencedor =====
  M.camera(L(15), [-.1, 2.0, 7.8], [-.15, 1.1, .3], { d: .45 }); eu.gira(L(15), -.95).faz(P(15, "nunca"), "cruza", "bravo"); M.etiqueta(P(15, "nunca"), P(15, "teste") - .04, "NÃO TIRE O VENCEDOR", "vermelho", 330); M.fala(P(15, "vencedor") + .1, P(15, "teste") - .04, eu, "Fica aqui!", -1); M.brilha(pres[4].out, P(15, "vencedor"), .6);
  telao(P(15, "teste")); eu.gira(P(15, "teste"), .9).faz(P(15, "teste"), "aponta", "rindo"); M.etiqueta(P(15, "teste"), L(16) - .04, "TESTE VIRA ESCALA", "verde", 215); M.destaca(15, "vencedor", "escala");
  // ===== 16: pronto =====
  M.camera(L(16), [1.6, 2.6, 11.6], [2.2, 2.4, -.4], { d: .5 }); M.clarao(tFim + .05, .35); M.estouro(L(16) + .05, P(16, "placa") - .02, "LUCRO!", 330); M.som(L(16), "vitoria"); M.confete(L(16) + .05, X, 4.0, .6, 80); M.confete(L(16) + .3, .4, 2.6, .6, 60); M.selo(P(16, "placa") + .05, L(17) - .05, "PLACA DO ISOLAMENTO", 220); M.destaca(16, "Parabéns", "lucro");
  setas.forEach((g, i) => M.brilha(g, P(16, "placa") + i * .12, .35)); M.brilha(poste, P(16, "separa"), .5);
  eu.gira(L(16), .2).faz(L(16), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(16) + i * .07, "comemora", "rindo"));
  // ===== 17: manda para o amigo =====
  M.camera(L(17), [.3, 2.1, 8.0], [.6, 2.0, 0]); f3.vai(L(17) - .1, -.15, .55, .7).gira(L(17) + .6, .5).faz(L(17) + .6, "parado", "neutro"); eu.gira(L(17), -.6).faz(L(17) + .1, "apontaE", "feliz"); M.etiqueta(P(17, "Manda"), P(17, "desliga") - .04, "MANDA PARA UM AMIGO", "rosa", 215); M.emote(P(17, "desliga"), L(18), f3, "😳"); f3.faz(P(17, "desliga"), "susto", "susto"); M.fala(P(17, "primeiro"), L(18), eu, "Espera 48h!", 1); M.destaca(17, "amigo");
  // ===== 18: CTA =====
  M.camera(L(18), [1.5, 2.3, 10.8], [2.2, 2.3, 0]); eu.gira(L(18), .05).faz(L(18), "acena", "rindo"); f3.faz(L(18), "acena", "rindo"); M.etiqueta(P(18, "perfil") - .1, P(18, "salva") - .06, "SEGUE O PERFIL", "azul", 215); M.etiqueta(P(18, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo", 215); M.emote(P(18, "salva"), M.dur, eu, "🔖"); M.destaca(18, "Segue", "salva"); M.assinatura(P(18, "perder"));
}
