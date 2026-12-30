// "Canteiro do teste" — estratégia da Seleta (Reel de teste, tarde de 30/12/2026): nunca desligar/mexer no que dá ROI para testar;
// todo teste é em campanha paralela (duplica a estrutura e troca os criativos por novos); criativos todos diferentes entre si;
// nunca duplicar campanha com o mesmo criativo; nunca adicionar ou trocar criativo em campanha rodando; campanha nova começa à
// meia-noite; a campanha de teste vira a de escala (nunca tirar o vencedor para campanha nova isolada: perde a otimização).
// Estilo Mundo 3D, cenário parque, metáfora: a campanha que vende é uma árvore com moedas; o teste é um canteiro novo ao lado,
// montado peça por peça (canteiro, sementes, relógio, cerca em volta da árvore).
export const cenario = "parque";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, lerp } = U;

  // ===== quadro =====
  const PEC = [["✨", "TESTE EM CAMPANHA NOVA", "#7a4df0", 5], ["🌱", "CRIATIVOS DIFERENTES", "#22b35e", 7], ["🕛", "COMEÇA À MEIA-NOITE", "#2f7df6", 9], ["🚧", "NÃO MEXA NA QUE VENDE", "#ff7a1a", 11]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#5a1022", "#1f0710"], ["#0f9a5e", "#0d5f7d"], ["#5a1022", "#1f0710"], ["#5b6476", "#2b3040"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 4 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("NÃO MEXA", w / 2, h * .1, 110); tx("NA QUE VENDE", w / 2, h * .56, 90, "#ffd21f"); emo("✋", w / 2, h * .82, 150, ent(.2)); }
    if (e === 1) { tx("DANDO", w / 2, h * .1, 110); tx("LUCRO", w / 2, h * .56, 130, "#ffd21f"); emo("💰", w / 2, h * .82, 150, ent(L(1) + .1)); }
    if (e === 2) { tx("MEXEU", w / 2, h * .1, 120, "#ff9aa8"); tx("NELA", w / 2, h * .56, 130, "#ff9aa8"); emo("🔧", w / 2, h * .82, 150, ent(L(2) + .1)); }
    if (e === 3) { tx("PAROU DE VENDER", w / 2, h * .1, 80, "#ffd21f"); emo("📉", w / 2, h * .56, 190, ent(L(3) + .1)); }
    if (e === 4) { tx("CANTEIRO DO TESTE", w / 2, 80, 56); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 5) { if (!M.modoCapa) { tx("TESTA SEM", w / 2, 110, 100); tx("MATAR", w / 2, 225, 110, "#ffd21f"); emo("🌳", w / 2, h * .6, 170, 1); } else emo("🌱", w / 2, 190, 170, 1); }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#ff7a1a", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(1, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(3, { x: 6.6, z: -1.6, gira: -.8 }), f3 = M.figurante(2, { x: 6.2, z: -.2, gira: -.7 }), f4 = M.figurante(4, { x: -4.2, z: -2.4, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = 1.0, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);

  // ===== a árvore que vende (campanha com lucro) =====
  const TX = -2.7, TZ = -.5; let copa; const moedas = [];
  const arv = O.livre(g => { M.add(M.cil(.14, .22, 1.5, 8), "#8a5a34", 0, .75, 0, g); copa = M.add(M.bola(.8, 1), M.mat("#3fa34d"), 0, 1.95, 0, g);
    [[-.45, 1.75, .55], [.4, 2.1, .58], [.05, 2.45, .5], [.55, 1.6, .45], [-.3, 2.3, .6]].forEach(([x, y, z]) => { const m = M.add(M.cil(.12, .12, .04, 14), M.mat("#ffcf1a", { liso: true }), x, y, z, g); m.rotation.x = 1.57; m.material.emissive.set("#ffb800"); m.material.emissiveIntensity = .35; moedas.push(m); });
    const q = M.placa(1.2, .26, plaq("💰 CAMPANHA QUE VENDE", "#22b35e"), 460); q.position.set(0, .45, .3); g.add(q); }, TX, 0, TZ);
  M.pop(arv, P(1, "campanha") - .1, { de: "cai" }); M.som(P(1, "lucro"), "moeda", .7);
  const yM = moedas.map(m => m.position.y), murcha = P(3, "parar"), volta = L(4) + .1;
  M.passo(t => { const k = t < volta ? seg(t, murcha, murcha + .8) : 0; copa.material.color.set("#3fa34d").lerp(new M.THREE.Color("#8a7a4a"), k); moedas.forEach((m, i) => { m.position.y = lerp(yM[i], .05, Math.min(1, k * 1.4)); m.rotation.z = t * 2 + i; }); });
  M.som(murcha + .1, "tristeza", .6); M.rebobina(L(4) - .3, .5);

  // ===== 0–3: o erro =====
  const nv = cartao("#2f7df6", "🎨", "CRIATIVO NOVO", XA - .3, 1.0), vd = cartao("#22b35e", "💰", "CAMPANHA QUE VENDE", XA + .3, 1.0);
  M.pop(nv, P(0, "criativo") - .1); M.pop(vd, P(0, "vende") - .2); [nv, vd].forEach(g => M.some(g, L(1) + .05)); M.som(P(0, "vende"), "erro", .5);
  const ad = cartao("#ee3148", "➕", "ADICIONA CRIATIVO", XA - .3, 1.0), tr = cartao("#ee3148", "🔁", "TROCA ANÚNCIO", XA + .3, 1.0);
  M.pop(ad, P(2, "adiciona") - .1); M.pop(tr, P(2, "troca") - .1); [ad, tr].forEach(g => M.some(g, P(2, "configuração") - .1));
  const cfg = cartao("#ee3148", "⚙️", "MEXE NA CONFIGURAÇÃO", XA, 1.0); M.pop(cfg, P(2, "configuração") - .1); M.some(cfg, L(3) + .05);
  const nuv = O.nuvem({ x: TX, y: 3.4, z: TZ, e: .8 }); M.pop(nuv, murcha - .3, { som: "trovao" }); M.some(nuv, L(4) - .2, { som: "pop" });

  M.camera(0, [-1.0, 2.4, 9.2], [-.9, 2.05, .2]); M.selo(.03, P(0, "vende") + .2, "NÃO MEXA NA QUE VENDE", 215);
  eu.faz(0, "aponta", "bravo").faz(P(0, "campanha"), "cruza", "neutro"); M.etiqueta(P(0, "coloque") - .05, P(0, "campanha") - .05, "CRIATIVO NOVO?", "azul"); M.etiqueta(P(0, "campanha"), L(1) - .05, "NÃO NA CAMPANHA QUE VENDE", "vermelho"); M.emote(P(0, "vende"), L(1), eu, "🚫"); M.destaca(0, "Nunca", "vende");
  M.camera(L(1), [-1.7, 2.9, 9.2], [-1.6, 2.1, -1.0], { d: .5 }); eu.gira(L(1), -.8).faz(L(1), "mostra", "rindo"); M.etiqueta(P(1, "lucro") - .2, P(1, "testar") - .1, "CAMPANHA DANDO LUCRO", "verde"); M.etiqueta(P(1, "testar") - .1, L(2) - .05, "QUER TESTAR UM CRIATIVO NOVO", "azul"); M.emote(P(1, "lucro"), L(2), eu, "🤑"); M.destaca(1, "lucro");
  M.camera(L(2), [-1.3, 2.3, 8.0], [-1.0, 1.9, ZA - .6], { d: .45 }); eu.gira(L(2), -.3).faz(L(2), "apontaE", "feliz").faz(P(2, "troca"), "segura", "feliz").faz(P(2, "configuração"), "pensa", "neutro");
  M.etiqueta(P(2, "entra") - .1, P(2, "troca") - .1, "ENTRA NA CAMPANHA QUE VENDE...", "vermelho"); M.etiqueta(P(2, "troca") - .1, L(3) - .05, "...E MEXE EM TUDO", "vermelho"); M.emote(P(2, "adiciona"), L(3), eu, "🔧"); M.destaca(2, "adiciona", "troca", "configuração");
  M.camera(L(3), [-2.0, 2.6, 6.8], [-2.1, 1.8, -.3], { d: .45, tremor: .04 }); eu.gira(L(3), -.8).faz(L(3), "susto", "susto").faz(murcha + .3, "triste", "triste"); eu.bolsoVazio(murcha + .3, L(4));
  M.etiqueta(P(3, "vendia") - .2, L(4) - .05, "E PODE PARAR DE VENDER", "vermelho"); M.emote(murcha, L(4), eu, "😭"); M.destaca(3, "parar");

  // ===== o canteiro =====
  const X = 2.7, Z = .4, PX = -1.32;
  const piso = O.livre(g => { const a = M.add(M.caixa(3.4, .06, 2.0, .02), "#e9d6a4", 0, .03, 0, g); a.castShadow = false; }, X - .5, 0, Z); M.pop(piso, P(4, "canteiro") - .1);
  const cant = M.grupo(X, 0, Z);
  const peca = (f, pai = cant) => { const g = M.grupo(0, 0, 0, pai); f(g); return g; };
  const etq = (g, s, cor, y) => { const q = M.placa(1.05, .26, plaq(s, cor), 460); q.position.set(PX, y, .1); g.add(q); };
  // 1 canteiro (caixa de madeira com terra) + placa + coluna
  const caixa = peca(g => { M.add(M.caixa(1.9, .4, 1.1, .04), "#a8703c", .1, .2, 0, g); M.add(M.caixa(1.75, .06, .95, .02), "#5a3a22", .1, .4, 0, g);
    M.add(M.caixa(.05, 1.0, .05, .02), "#6b4a2b", -.7, .9, .55, g); const q = M.placa(.9, .3, plaq("✨ CAMPANHA NOVA", "#7a4df0"), 440); q.position.set(-.7, 1.35, .6); g.add(q);
    const q2 = M.placa(.9, .22, plaq("📋 MESMA ESTRUTURA", "#5b6476"), 440); q2.position.set(-.7, 1.08, .6); g.add(q2);
    M.add(M.caixa(.08, 2.9, .08, .02), "#6b7280", PX - .58, 1.45, .05, g); etq(g, "✨ TESTE EM CAMPANHA NOVA", "#7a4df0", 2.75); });
  // 2 sementes: 3 brotos diferentes
  const brotos = []; const sem = peca(g => {
    const b1 = M.grupo(-.2, .43, 0, g); M.add(M.cil(.02, .02, .4, 5), "#3c8f3c", 0, .2, 0, b1); M.add(M.cone(.14, .32, 6), "#56b848", 0, .48, 0, b1);
    const b2 = M.grupo(.3, .43, 0, g); M.add(M.cil(.02, .02, .4, 5), "#3c8f3c", 0, .2, 0, b2); M.add(M.bola(.12, 1), "#ff6f91", 0, .46, 0, b2); M.add(M.bola(.07, 0), "#ffd23f", 0, .46, .08, b2);
    const b3 = M.grupo(.8, .43, 0, g); M.add(M.cil(.02, .02, .4, 5), "#3c8f3c", 0, .2, 0, b3); [-1, 1].forEach(s => { const f = M.add(M.capsula(.06, .16), "#3fa34d", s * .1, .38, 0, b3); f.rotation.z = s * .9; });
    [["A", "#2f7df6", -.2], ["B", "#ee4b86", .3], ["C", "#22b35e", .8]].forEach(([s, cor, x]) => { const q = M.placa(.2, .2, (c, w, h) => { c.fillStyle = cor; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 2, 0, 7); c.fill(); c.fillStyle = "#fff"; c.font = `900 ${h * .6}px Montserrat`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, w / 2, h * .55); }, 160); q.position.set(x, .26, .57); g.add(q); });
    brotos.push(b1, b2, b3); etq(g, "🌱 CRIATIVOS DIFERENTES", "#22b35e", 2.4); });
  const tB = P(13, "vencedor");
  M.passo(t => brotos.forEach((b, i) => { const k = seg(t, L(7) + .3 + i * .15, L(7) + 1.2 + i * .15); let s = .4 + .6 * k; if (i === 1) s += 1.0 * back(seg(t, tB, tB + .6)); b.scale.setScalar(Math.max(.001, s)); b.rotation.z = Math.sin(t * 2 + i) * .05; }));
  // 3 relógio da meia-noite
  let pont; const rel = peca(g => { M.add(M.cil(.04, .04, 1.9, 6), "#5b6476", 1.25, .95, -.35, g); M.add(M.cil(.36, .36, .08, 24), "#ffffff", 1.25, 2.05, -.3, g).rotation.x = 1.57;
    const q = M.placa(.66, .66, (c, w, h) => { c.fillStyle = "#14213d"; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 4, 0, 7); c.fill(); c.strokeStyle = "#2f7df6"; c.lineWidth = 10; c.stroke(); c.fillStyle = "#fff"; c.font = `900 ${h * .2}px Montserrat`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("00:00", w / 2, h * .68); c.font = `${h * .2}px "Noto Color Emoji"`; c.fillText("🌙", w / 2, h * .3); }, 300);
    q.position.set(1.25, 2.05, -.25); g.add(q); pont = M.add(M.caixa(.03, .26, .02, .01), "#ffd21f", 1.25, 2.05, -.2, g); etq(g, "🕛 COMEÇA À MEIA-NOITE", "#2f7df6", 2.05); });
  M.passo(t => { if (pont) { const a = -Math.min(1, seg(t, L(9) + .3, P(9, "meia-noite") + .3)) * Math.PI * 2; pont.rotation.z = a; pont.position.x = 1.25 - Math.sin(-a) * .1; pont.position.y = 2.05 + Math.cos(a) * .1; } });
  // 4 cerca em volta da árvore que vende (fica junto da árvore) + placa na coluna
  const cerca = peca(g => { for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; M.add(M.caixa(.09, .7, .09, .02), "#fbf6ea", Math.cos(a) * 1.15, .35, Math.sin(a) * 1.15, g); }
    for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * Math.PI * 2, r = M.add(M.caixa(.62, .07, .05, .02), "#fbf6ea", Math.cos(a) * 1.12, .5, Math.sin(a) * 1.12, g); r.rotation.y = -a + Math.PI / 2; }
    const q = M.placa(1.1, .3, plaq("🚫 NÃO MEXA", "#ff7a1a"), 440); q.position.set(0, .82, 1.2); g.add(q); }, M.grupo(TX, 0, TZ));
  const etc = peca(g => etq(g, "🚧 NÃO MEXA NA QUE VENDE", "#ff7a1a", 1.7));
  M.pop(caixa, L(5) + .12, { de: "cai" }); M.poeira(L(5) + .32, X, .2, Z + .6, "#e7d9b8", 14); M.brilha(caixa, L(6) + .05, .75);
  M.pop(sem, L(7) + .12); M.som(L(7) + .12, "pop", .6); M.brilha(sem, L(8) + .05, .75);
  M.pop(rel, L(9) + .12, { de: "cai" }); M.som(P(9, "meia-noite") + .3, "brilho", .6); M.brilha(rel, L(10) + .05, .75);
  M.pop(cerca, L(11) + .12, { de: "cai" }); M.pop(etc, L(11) + .12); M.poeira(L(11) + .32, TX, .2, TZ + .9, "#e7d9b8", 14); M.brilha(cerca, L(12) + .05, .75);
  M.som(L(12) + .1, "tcharam", .5);
  const PECAS = [caixa, sem, rel, cerca];

  // ===== apoio =====
  const lad = cartao("#7a4df0", "↔️", "CAMPANHA AO LADO", XA - .3, 1.0), dup = cartao("#2f7df6", "📋", "DUPLICA A ESTRUTURA", XA + .3, 1.0);
  M.pop(lad, P(5, "nova") - .1); M.pop(dup, P(5, "duplica") - .1); [lad, dup].forEach(g => M.some(g, L(7)));
  const dif = cartao("#22b35e", "🎨", "TODOS DIFERENTES", XA - .3, 1.0), mes = cartao("#ee3148", "🚫", "NUNCA O MESMO", XA + .3, 1.0);
  M.pop(dif, P(7, "diferentes") - .1); M.pop(mes, P(7, "mesmo") - .2); [dif, mes].forEach(g => M.some(g, L(9)));
  const mn = cartao("#2f7df6", "🕛", "00:00", XA, 1.0); M.pop(mn, P(9, "meia-noite") - .2); M.some(mn, L(11));
  const c1 = cartao("#ee3148", "🔁", "NÃO TROCA CRIATIVO", TX - 1.0, 1.3, TZ + 1.6), c2 = cartao("#ee3148", "⚙️", "NÃO MUDA CONFIGURAÇÃO", TX + 1.0, 1.3, TZ + 1.6);
  M.pop(c1, P(11, "troca") - .1); M.pop(c2, P(11, "configuração") - .2); [c1, c2].forEach(g => M.some(g, L(13)));

  // ===== 4: vamos montar =====
  M.camera(L(4), [3.0, 2.4, 9.4], [3.0, 1.3, .6], { d: .5 }); eu.vai(L(4), 4.1, 1.9, .9).gira(L(4), 1.2).gira(L(4) + .9, -.5).faz(L(4) + .85, "apontaE", "rindo");
  M.etiqueta(P(4, "canteiro") - .1, P(4, "quatro") - .05, "O CANTEIRO DO TESTE", "verde"); M.etiqueta(P(4, "quatro"), L(5) - .05, "4 PEÇAS", "amarelo"); M.emote(P(4, "canteiro"), L(5), eu, "🌱");
  const plano = t => M.camera(t, [2.7, 2.6, 9.6], [2.5, 1.5, .3], { d: .5 });
  let lado = 1; const perto = (t, y, dx = .3) => { lado = -lado; M.camera(t, [X + dx + lado * .4, y + .6, Z + 5.8], [X + dx, y, Z], { d: .45 }); };
  const apoio = (t, y = 1.0, dz = 3.4) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { corta: true });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), -.4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 canteiro
  perto(L(5), .8, .1); eu.faz(L(5), "apontaE", "neutro"); apoio(P(5, "nova") - .2);
  M.etiqueta(P(5, "canteiro") - .1, P(5, "duplica") - .1, "TODO TESTE NUMA CAMPANHA NOVA", "roxo", 200); M.etiqueta(P(5, "duplica") - .1, L(6) - .05, "DUPLICA E TROCA OS CRIATIVOS", "roxo", 200); M.emote(P(5, "duplica"), L(6), eu, "📋"); M.destaca(5, "nova", "lado");
  fecha(6, 0, "O CANTEIRO", "canteiro");
  // 2 sementes
  perto(L(7), .8, .3); eu.faz(L(7), "apontaE", "neutro"); apoio(P(7, "diferentes") - .3);
  M.etiqueta(P(7, "sementes") - .1, P(7, "nunca") - .1, "CRIATIVOS NOVOS E DIFERENTES", "verde", 200); M.etiqueta(P(7, "nunca") - .1, L(8) - .05, "NUNCA DUPLIQUE COM O MESMO CRIATIVO", "vermelho", 200); M.emote(P(7, "diferentes"), L(8), eu, "🎨"); M.destaca(7, "diferentes", "mesmo");
  fecha(8, 1, "AS SEMENTES", "sementes");
  // 3 relógio
  perto(L(9), 1.4, .8); eu.faz(L(9), "mostra", "neutro"); apoio(P(9, "meia-noite") - .3);
  M.etiqueta(P(9, "relógio") - .1, P(9, "meia-noite") - .2, "PROGRAME A CAMPANHA NOVA", "azul", 200); M.etiqueta(P(9, "meia-noite") - .2, L(10) - .05, "COMEÇA À MEIA-NOITE", "azul", 200); M.emote(P(9, "meia-noite"), L(10), eu, "🌙"); M.destaca(9, "meia-noite");
  fecha(10, 0, "O RELÓGIO", "relógio");
  // 4 cerca (câmera vai até a árvore)
  M.camera(L(11), [TX + .4, 2.3, TZ + 6.6], [TX, 1.4, TZ], { d: .5 }); eu.vai(L(11) - .2, -1.1, .3, .9).gira(L(11) + .7, -.6).faz(L(11) + .6, "cruza", "neutro");
  M.etiqueta(P(11, "cerca") - .1, P(11, "troca") - .1, "NA CAMPANHA QUE VENDE...", "laranja", 200); M.etiqueta(P(11, "troca") - .1, L(12) - .05, "NÃO TROCA, NÃO ADICIONA, NÃO MUDA", "vermelho", 200); M.emote(P(11, "vende"), L(12), eu, "🚧"); M.destaca(11, "não");
  M.camera(L(12), [TX + 2.4, 2.8, TZ + 9.4], [TX + 2.2, 1.6, TZ], { d: .5 }); M.selo(L(12) + .2, F(12) + .24, "A CERCA", 452); M.destaca(12, "cerca"); eu.faz(L(12) + .05, "comemora", "rindo");
  // 13: o vencedor fica onde nasceu
  perto(L(13), .9, .3); eu.vai(L(13) - .3, 4.1, 1.9, .6).gira(L(13) + .4, -.5).faz(L(13) + .3, "pensa", "neutro").faz(tB, "aponta", "feliz"); M.som(tB, "brilho", .7); M.confete(tB + .1, X + .3, 1.6, Z, 30);
  M.etiqueta(P(13, "vencedor") - .1, P(13, "tirar") - .1, "O VENCEDOR FICA ONDE NASCEU", "verde"); M.etiqueta(P(13, "tirar") - .1, L(14) - .05, "TIRAR DE LÁ PERDE A OTIMIZAÇÃO", "vermelho"); M.emote(tB, L(14), eu, "🏆"); M.destaca(13, "vencedor", "nasceu");
  // ===== 14: parabéns =====
  M.camera(L(14), [.4, 3.2, 12.6], [.3, 1.9, -.2], { d: .5 }); M.estouro(L(14) + .05, P(14, "canteiro") + .1, "PRONTO!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 3.2, .6, 90); M.confete(L(14) + .3, TX, 3.0, TZ, 70);
  M.selo(P(14, "canteiro") - .2, L(15) - .05, "TESTE SEM MEXER NO LUCRO", 452); M.destaca(14, "Parabéns", "vende");
  f3.vai(L(14) - .3, 5.4, 1.6, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.vai(L(14) - .3, .7, 1.6, .7).gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); PECAS.forEach((g, i) => M.brilha(g, L(14) + .2 + i * .08, .5)); M.brilha(arv, L(14) + .5, .5);
  // ===== 15: amigo =====
  M.camera(L(15), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(15) - .4, -.5, 1.4, .6).gira(L(15), .1).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM MEXE NA QUE VENDE", "verde"); M.emote(P(15, "mexe") - .2, L(16), eu, "😅"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva"); M.assinatura(P(16, "perder"));
}
