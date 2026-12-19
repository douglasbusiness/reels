// "O teste que queima a oferta" — estilo Mundo 3D, cenário cidade, metáfora: carteira que solta a verba + foguete quebrado; objeto montado: foguete do teste em 4 peças (base 1-1-3, corpo com 9 criativos, combustível, contagem regressiva) que decola no fim
export const cenario = "cidade";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo } = U;
  const VERM = "#ee3148", VERD = "#22b35e";
  const tQuebra = L(2), tMonta = L(6), tFim = L(16);

  // ===== outdoor =====
  const est = t => t < tQuebra ? 0 : t < tMonta ? 1 : t < tFim ? 2 : 3;
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#ff8a1a", "#c2410c"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 2 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60) => { c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("OFERTA NOVA", w / 2, 110, 72); tx("EM 2 DIAS:", w / 2, 200, 66, "#ffe2b8"); emo("🔥", w / 2, 430, 220, ent(.05)); emo("💸", w / 2 - 150, 380, 110, ent(.25)); emo("💸", w / 2 + 150, 380, 110, ent(.35)); tx("VERBA SUMIU", w / 2, 690, 80, "#fff"); }
    if (e === 1) {
      tx("QUEM QUEBROU", w / 2, 100, 66, "#ff9aa8"); tx("FOI O TESTE", w / 2, 180, 74, "#fff");
      [["1 CAMPANHA SÓ", L(3)], ["3 CRIATIVOS IGUAIS", P(3, "criativos")], ["MEXEU NO DIA 2", L(4)]].forEach(([s, t0], i) => { const y = 340 + i * 150, k = ent(t0); if (k <= 0) return; c.save(); c.translate(w / 2, y); c.scale(k, k); c.fillStyle = "rgba(255,255,255,.14)"; M.rr(c, -w / 2 + 34, -58, w - 68, 116, 20); c.fill(); c.restore(); emo("❌", 92, y + 4, 60, k); c.textAlign = "left"; let f = 46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - 200) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#fff"; c.fillText(s, 140, y + 3); c.textAlign = "center"; });
      if (t > L(5)) { emo("❓", w / 2, 820, 110, ent(L(5))); }
    }
    if (e === 2) {
      tx("FOGUETE", w / 2, 95, 76); tx("DO TESTE", w / 2, 170, 62, "#c2410c");
      [["🧱", "BASE 1-1-3", 7, "#2f7df6"], ["🎨", "9 CRIATIVOS", 9, "#ee4b86"], ["⛽", "R$ 35 A 45", 11, "#ff7a1a"], ["⏱️", "00:00 + 48H", 13, "#7a4df0"]].forEach(([ic, s, li, cor], i) => {
        const y = 300 + i * 160, k = ent(L(li) + .1);
        c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 26, y - 64, w - 52, 128, 22); c.fill(); c.stroke();
        if (k <= 0) { tx(String(i + 1), w / 2, y + 4, 64, "#b9c5d8"); return; }
        emo(ic, 92, y + 6, 66, k); c.textAlign = "left"; let f = 52; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - 200) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, 150, y + 4); c.textAlign = "center";
      });
    }
    if (e === 3) { if (!M.modoCapa) { tx("DECOLOU!", w / 2, 170, 120); } emo("🚀", w / 2, 450, 200, ent(tFim + .1)); for (let i = 0; i < 6; i++) { const q = back(seg(t, tFim + .15 + i * .08, tFim + .5 + i * .08)), a = (60 + i * 55) * q; c.fillStyle = i > 3 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 55 + i * 100, h - 40 - a, 70, Math.max(4, a), 8); c.fill(); } }
  };
  const outdoor = O.quadro({ x: -1.75, z: -2.3, w: 2.0, h: 2.95, base: 1.35, cor: "#ff7a1a", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: .3, gira: .9 });
  const f1 = M.figurante(2, { x: 4.6, z: 1.2, gira: -1.1 }), f2 = M.figurante(4, { x: -3.4, z: -.2, gira: .8 }), f3 = M.figurante(1, { x: 1.0, z: -2.0, gira: .3 });
  [f1, f2, f3].forEach(f => f.faz(0, "parado", "neutro"));

  // ===== 0: a verba sumiu (carteira que solta moedas) =====
  const mesa = O.livre(g => { M.add(M.cil(.42, .42, .06, 16), "#f3f5f8", 0, .95, 0, g); M.add(M.cil(.05, .07, .95, 8), "#2b3040", 0, .47, 0, g); }, -1.3, 0, 1.2);
  const cart = O.carteira({ x: -1.3, y: 1.22, z: 1.2, e: 1.1 });
  M.pop(mesa, .02, { som: null }); M.pop(cart, .05);
  for (let i = 0; i < 10; i++) { const m = O.moeda({ r: .13 }), t0 = .25 + i * .26; M.passo(t => { const u = seg(t, t0, t0 + .9); m.visible = u > 0 && u < 1; m.position.set(-1.3 + Math.sin(i * 2.3) * u * .9, 1.35 + u * 2.6, 1.2 + Math.cos(i * 1.7) * u * .5); m.rotation.set(t * 9, t * 12, 0); m.scale.setScalar(1 - u * .6); }); if (i % 2 === 0) M.som(t0, "moeda", .5); }
  M.camera(0, [-2.4, 2.0, 4.9], [-1.65, 2.5, -2.2]); M.camera(P(0, "dias"), [-.9, 1.75, 4.6], [-.45, 1.65, .4], { d: .4 }); eu.gira(0, -.5).faz(0, "susto", "susto");
  M.etiqueta(P(0, "dias") + .05, L(1) - .03, "A VERBA SUMIU", "vermelho", 560); M.emote(P(0, "sumiu"), L(1), eu, "💸", { n: 3 });
  // ===== 1: oferta não presta =====
  M.some(cart, L(1) + .1); M.some(mesa, L(1) + .1);
  M.camera(L(1), [.1, 1.75, 4.3], [.05, 1.5, .3], { d: .45 }); eu.gira(L(1), .1).faz(L(1), "triste", "triste"); M.som(L(1), "tristeza", .7); M.fala(P(1, "conclui"), L(2) - .05, eu, "Oferta ruim!", 1); M.etiqueta(P(1, "não"), L(2) - .03, "“A OFERTA NÃO PRESTA”", "cinza", 1180);
  // ===== 2: rebobina → foguete quebrado =====
  M.rebobina(tQuebra - .08, .55);
  const torto = O.livre(g => { const r = M.grupo(0, .4, 0, g); r.rotation.z = 1.2; M.add(M.cil(.32, .32, 1.3, 14), "#e7ebf2", 0, 0, 0, r); M.add(M.cone(.32, .5, 14), "#9aa3b2", 0, .9, 0, r); [0, 1, 2].forEach(i => M.add(M.cil(.09, .09, .05, 10), "#9aa3b2", 0, -.3 + i * .3, .3, r).rotation.x = 1.57); }, 1.5, 0, .9);
  M.pop(torto, P(2, "quebrou"), { de: "cai" }); M.poeira(P(2, "quebrou") + .2, 1.5, .1, 1.2, "#c9ced6");
  M.camera(tQuebra + .05, [.6, 1.9, 7.2], [.9, 1.15, .5], { d: .5 }); eu.gira(tQuebra, 1.1).faz(tQuebra + .1, "aponta", "neutro"); M.etiqueta(P(2, "quebrou"), L(3) - .03, "QUEBROU O TESTE", "vermelho"); M.emote(P(2, "teste"), L(3), eu, "❗"); M.som(P(2, "teste"), "erro", .8); M.destaca(2, "teste");
  // ===== 3: uma campanha, três criativos parecidos =====
  M.camera(L(3), [-2.4, 2.0, 4.6], [-1.65, 2.6, -2.2], { d: .5 }); eu.gira(L(3), -.5).faz(L(3), "apontaE", "neutro"); M.etiqueta(P(3, "campanha"), P(3, "criativos") - .03, "UMA CAMPANHA SÓ", "vermelho", 1180); M.etiqueta(P(3, "criativos"), L(4) - .03, "CRIATIVOS PARECIDOS", "laranja", 1180);
  // ===== 4: mexeu em tudo =====
  const cur = O.cursor({ x: .55, y: 2.1, z: .7, e: .38 }); M.pop(cur, L(4)); M.some(cur, L(5));
  M.passo(t => { if (t > L(4) && t < L(5)) { const u = (t - L(4)) * 6; cur.position.set(.5 + Math.sin(u) * .35, 2.0 + Math.cos(u * 1.3) * .25, .7); } });
  for (let i = 0; i < 5; i++) M.som(L(4) + .2 + i * .35, "pop", .4);
  M.camera(L(4), [.5, 1.8, 4.2], [.2, 1.6, .3], { d: .4, tremor: .05 }); eu.gira(L(4), .3).faz(L(4), "susto", "bravo").faz(P(4, "tudo"), "segura", "susto"); M.etiqueta(P(4, "dia"), L(5) - .03, "MEXEU NO DIA SEGUINTE", "vermelho"); M.fala(P(4, "mexeu"), L(5), eu, "Muda tudo!", -1);
  // ===== 5: não mostrou nada =====
  M.camera(L(5), [.5, 2.0, 7.4], [.9, 1.3, .3], { d: .5 }); eu.gira(L(5), .9).faz(L(5), "ombros", "neutro"); f3.faz(L(5), "ombros", "neutro"); M.emote(L(5) + .05, L(6), eu, "❓", { n: 3 }); M.etiqueta(P(5, "não"), L(6) - .03, "TESTE NÃO MOSTROU NADA", "cinza");
  // ===== 6: vamos montar =====
  M.some(torto, tMonta - .05, { som: "pop" });
  const X = 2.45, Z = .25;
  const lanca = M.grupo(X, 0, Z);
  const plataforma = O.livre(g => { M.add(M.cil(1.2, 1.3, .18, 24), "#59616e", 0, .09, 0, g); M.add(M.cil(1.0, 1.0, .04, 24), "#ffd21f", 0, .2, 0, g); [0, 1, 2, 3, 4, 5].forEach(i => { const a = i / 6 * 6.28; M.add(M.caixa(.18, .05, .5, .02), "#14213d", Math.sin(a) * .85, .22, Math.cos(a) * .85).rotation.y = a; }); }, X, 0, Z);
  M.pop(plataforma, P(6, "montar"), { de: "cai" }); M.poeira(P(6, "montar") + .2, X, .1, Z + .8, "#c9ced6");
  eu.vai(tMonta, 1.0, .9, .8).gira(tMonta, 1.2).gira(tMonta + .8, .7).faz(tMonta + .75, "aponta", "rindo"); M.camera(tMonta, [1.0, 2.1, 7.8], [1.9, 1.7, 0], { d: .6 }); M.etiqueta(P(6, "quatro"), L(7) - .05, "4 PEÇAS", "roxo"); M.emote(P(6, "foguete"), L(7), eu, "🚀");
  // peça 1: base com 3 aletas (3 campanhas) e motor
  const peca = (y, f) => { const g = M.grupo(0, y, 0, lanca); f(g); return g; };
  const base = peca(.24, g => { M.add(M.cil(.38, .5, .5, 16), "#9aa3b2", 0, .25, 0, g); M.add(M.cil(.3, .4, .2, 14), "#2b3040", 0, -.02, 0, g);
    ["1", "2", "3"].forEach((s, i) => { const a = i / 3 * 6.28 + .5, ar = M.grupo(Math.sin(a) * .5, .3, Math.cos(a) * .5, g); ar.rotation.y = a; M.add(M.caixa(.06, .62, .5, .03), "#2f7df6", 0, 0, 0, ar); const p = M.placa(.36, .36, (c, w, h) => { c.fillStyle = "#fff"; c.beginPath(); c.arc(w / 2, h / 2, w * .45, 0, 7); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .6}px Montserrat`; c.fillText(s, w / 2, h * .56); }, 260); p.material.side = THREE.DoubleSide; p.position.set(.04, .02, 0); p.rotation.y = 1.57; ar.add(p); }); });
  // peça 2: corpo com 9 janelas de cores diferentes (9 criativos)
  const janelas = [];
  const corpo = peca(.74, g => { M.add(M.cil(.42, .42, 1.55, 20), "#f3f5f8", 0, .78, 0, g); M.add(M.cil(.43, .43, .06, 20), VERM, 0, 1.55, 0, g);
    const cores = ["#ff5a7a", "#ffd21f", "#3ddc84", "#3aa0ff", "#b388ff", "#ff9f43", "#22c1c3", "#ee4b86", "#7bd389"];
    cores.forEach((cor, i) => { const a = -.75 + (i % 3) * .75, y = .32 + Math.floor(i / 3) * .43; const m = M.add(M.caixa(.24, .3, .06, .03), M.mat(cor), Math.sin(a) * .42, y, Math.cos(a) * .42, g); m.rotation.y = a; janelas.push(m); }); });
  // peça 3: 2 tanques laterais de combustível
  const comb = peca(.75, g => { [-1, 1].forEach(s => { M.add(M.capsula(.17, .8), "#ff7a1a", s * .62, .62, -.05, g); M.add(M.cone(.17, .3, 10), "#c2410c", s * .62, 1.25, -.05, g); }); const p = M.placa(.9, .26, (c, w, h) => { c.fillStyle = "#ffd21f"; M.rr(c, 2, 2, w - 4, h - 4, 12); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .55}px Montserrat`; c.fillText("R$ 35 A 45", w / 2, h * .56); }, 380); p.position.set(0, .12, .48); g.add(p); });
  // peça 4: bico com relógio (meia-noite + 48h)
  const bico = peca(2.3, g => { M.add(M.cone(.43, .8, 20), VERM, 0, .4, 0, g); M.add(M.bola(.07, 1), "#ffd21f", 0, .83, 0, g); const p = M.placa(.5, .3, (c, w, h) => { c.fillStyle = "#14213d"; M.rr(c, 0, 0, w, h, 14); c.fill(); c.fillStyle = "#3cff8f"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .5}px Montserrat`; c.fillText("00:00", w / 2, h * .55); }, 300); p.position.set(0, .2, .34); p.rotation.x = -.3; g.add(p); });
  const pecas = [[base, 7, 8], [corpo, 9, 10], [comb, 11, 12], [bico, 13, 14]];
  pecas.forEach(([o, li, lf], i) => { const t = L(li) + .12; M.pop(o, t, { de: "cai" }); M.poeira(t + .2, X, .3 + i * .5, Z + .6, "#d8dde6", 12); M.brilha(o, L(lf) + .05, .75); });
  const perto = (y, li) => M.camera(L(li), [X - 1.1, y + .5, 5.0], [X - .1, y, 0], { d: .5 });
  const plano = li => M.camera(L(li), [1.0, 2.2, 8.4], [1.9, 1.9, 0], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li); M.selo(L(li) + .2, F(li) + .24, s, 265); M.destaca(li, ...pal); eu.gira(L(li), .25).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta") => eu.gira(L(li), .95).faz(L(li), pose, "feliz");
  // 1 base
  perto(.7, 7); olha(7); M.etiqueta(P(7, "nunca"), P(7, "Suba") - .04, "NUNCA UMA CAMPANHA SÓ", "vermelho"); M.etiqueta(P(7, "Suba"), L(8) - .04, "3 CAMPANHAS 1-1-3", "azul");
  M.camera(P(7, "Suba"), [-1.6, 2.0, 4.6], [-1.6, 2.6, -2.2], { d: .5 }); eu.faz(P(7, "Suba"), "apontaE", "feliz");
  fecha(8, 0, "BASE 1-1-3", "base");
  // 2 corpo
  perto(1.5, 9); olha(9, "pensa"); M.etiqueta(P(9, "nove"), P(9, "cada") - .04, "9 CRIATIVOS DIFERENTES", "rosa"); M.etiqueta(P(9, "cada"), L(10) - .04, "UMA NARRATIVA CADA", "verde");
  janelas.forEach((j, i) => M.brilha(j, P(9, "diferentes") + i * .07, .35));
  fecha(10, 1, "CORPO DO FOGUETE", "corpo", "foguete");
  // 3 combustível
  perto(1.0, 11); olha(11); M.etiqueta(P(11, "produto"), P(11, "trinta") - .04, "PRODUTO DE R$ 19 A 97", "azul"); M.etiqueta(P(11, "trinta"), L(12) - .04, "R$ 35 A 45 POR CAMPANHA", "laranja");
  for (let i = 0; i < 6; i++) { const m = O.moeda({ r: .12 }), t0 = P(11, "trinta") + i * .2; M.passo(t => { const u = seg(t, t0, t0 + .45); m.visible = u > 0 && u < 1; m.position.set(X + (i % 2 ? .62 : -.62), 2.9 - u * 1.2, Z - .05); m.rotation.y = t * 11; }); M.som(t0 + .4, "moeda", .55); }
  fecha(12, 0, "COMBUSTÍVEL", "combustível");
  // 4 contagem regressiva
  perto(2.5, 13); olha(13, "mostra"); M.etiqueta(P(13, "programe"), P(13, "não") - .04, "COMEÇA À MEIA-NOITE", "roxo"); M.etiqueta(P(13, "não"), L(14) - .04, "48 HORAS SEM MEXER", "vermelho");
  M.camera(P(13, "não"), [.2, 1.8, 6.4], [1.0, 1.5, .7], { d: .45 }); eu.faz(P(13, "não"), "cruza", "rindo"); M.emote(P(13, "horas"), L(14), eu, "⏳");
  fecha(14, 1, "CONTAGEM REGRESSIVA", "contagem", "regressiva");
  // ===== 15: depois, anúncio por anúncio (janelas que apagam) =====
  M.camera(L(15), [X - .9, 1.6, 4.6], [X - .05, 1.05, 0], { d: .5 }); olha(15, "aponta");
  const apaga = [1, 5, 7], cinza = new THREE.Color("#5b6170"); apaga.forEach((k, n) => { const t0 = P(15, "anúncio", n % 2) + n * .35; M.som(t0, "pop", .6); M.passo(t => { if (t >= t0 && t < tFim) janelas[k].material.color.copy(cinza); }); });
  const cores0 = janelas.map(j => j.material.color.clone()); M.passo(t => { if (t < L(15) || t >= tFim) janelas.forEach((j, i) => j.material.color.copy(cores0[i])); });
  M.etiqueta(P(15, "desliga"), P(15, "nunca") - .04, "ANÚNCIO POR ANÚNCIO", "azul"); M.etiqueta(P(15, "nunca"), L(16) - .04, "NUNCA A CAMPANHA INTEIRA", "vermelho"); M.destaca(15, "anúncio");
  // ===== 16: parabéns, decola! =====
  M.passo(t => { const u = Math.max(0, t - tFim - .4); lanca.position.y = Math.min(u * u * .55, 2.6); });
  for (let i = 0; i < 4; i++) M.poeira(tFim + .3 + i * .25, X, .25, Z + .3, "#f1f3f7", 22);
  M.camera(tFim, [1.0, 2.4, 9.8], [1.6, 2.4, -.3], { d: .5 }); M.camera(tFim + 1.0, [1.2, 2.4, 10.4], [1.9, 3.2, -.3], { d: 1.2 });
  M.estouro(tFim + .05, P(16, "teste"), "DECOLOU!", 330); M.som(tFim, "vitoria"); M.confete(tFim + .1, X, 2.5, .6, 90); M.confete(tFim + .35, 0, 2.6, 1.0, 70); M.selo(P(16, "teste") + .1, L(17) - .05, "TESTE DE VERDADE", 265); M.destaca(16, "Parabéns", "verdade");
  eu.gira(tFim, .2).faz(tFim, "comemora", "rindo"); [f1, f2, f3].forEach((f, i) => f.faz(tFim + i * .07, "comemora", "rindo")); M.brilha(outdoor, tFim, .4);
  // ===== 17: manda para o amigo =====
  f1.vai(L(17) - .4, 2.5, 1.9, .7).gira(L(17), -1.0); M.camera(L(17), [2.6, 1.8, 6.6], [1.8, 1.5, 1.2], { d: .5 }); eu.gira(L(17), 1.3).faz(L(17), "mostraD", "rindo"); f1.faz(P(17, "amigo"), "acena", "rindo"); M.fala(P(17, "desiste"), L(18), f1, "Era eu!", -1); M.etiqueta(P(17, "Manda"), L(18) - .04, "MANDA PARA AQUELE AMIGO", "laranja", 520); M.emote(P(17, "amigo"), L(18), f1, "😅");
  // ===== 18: CTA =====
  f1.vai(L(18), 3.4, 1.0, .8); M.camera(L(18), [.6, 1.85, 7.2], [1.2, 1.75, 0]); eu.gira(L(18), .1).faz(L(18), "acena", "rindo"); M.etiqueta(P(18, "perfil") - .1, P(18, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(18, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(18, "salva"), M.dur, eu, "🔖"); M.destaca(18, "Segue", "salva"); M.assinatura(P(18, "perder"));
}
