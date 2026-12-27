// "Kart da verba" — estratégia da Seleta (redução de verba no dia): live de 16/11, aluno baixou de R$ 500 para R$ 30 e a campanha
// morreu; reduzir só quem gastou acima do custo médio por finalização sem gerar finalização; a verba desce para perto do que já
// gastou, nunca abaixo (exemplo da aula: média R$ 5, gastou R$ 12 sem finalização → verba R$ 12); finalização barata não é
// reduzida só por não ter vendido; antes da meia-noite todas voltam para a verba base; a verba vai para as que performam.
// Estilo Mundo 3D, cenário parque, metáfora: kart montado peça por peça (chassi, rodas, volante, motor).
export const cenario = "parque";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp } = U;

  // ===== quadro =====
  const PEC = [["🛑", "QUEM FREIA", "#ee3148", 6], ["📉", "ATÉ ONDE", "#2f7df6", 8], ["🛒", "QUEM NÃO FREIA", "#22b35e", 10], ["🕛", "A VOLTA", "#7a4df0", 12]];
  const est = t => { let e = 0; [L(1), L(2), L(5), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#ff7a1a", "#b8430a"], ["#22b35e", "#0f6e5a"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 3 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("VERBA", w / 2, 100, 100); tx("R$ 500", w / 2, 240, 120, "#fff3a0"); const k = ent(P(0, "trinta") - .1); if (k > 0) { tx("↓", w / 2, 380, 120); c.save(); c.translate(w / 2, 520); c.scale(k, k); tx("R$ 30", 0, 0, 140, "#ffd21f"); c.restore(); } emo("✂️", w / 2, 720, 150, ent(P(0, "corta") - .1)); }
    if (e === 1) { tx("SALVOU", w / 2, 110, 104); tx("O DIA?", w / 2, 230, 104, "#ffd21f"); emo("😎", w / 2, 520, 230, ent(L(1) + .1)); }
    if (e === 2) { if (t < L(4)) { tx("MORREU", w / 2, 120, 110, "#ff9aa8"); emo("💀", w / 2, 420, 230, ent(P(2, "morreu") - .1)); } else { tx("FREOU", w / 2, 110, 110); tx("ERRADO", w / 2, 230, 110, "#ffd21f"); } }
    if (e === 3) { tx("KART DA VERBA", w / 2, 80, 62); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 46, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 4) { emo("🏁", w / 2, 190, 170, ent(L(14), .35)); if (!M.modoCapa) { tx("FREIA SEM", w / 2, 380, 100); tx("MATAR", w / 2, 500, 120, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#ff7a1a", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(2, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(3, { x: 5.9, z: -1.6, gira: -.8 }), f3 = M.figurante(0, { x: 5.4, z: -.4, gira: -.7 }), f4 = M.figurante(4, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = .9, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);
  const placaGrande = (s, cor, x, y, z, w = 1.3, h = .3, fundo = "#fff", tinta = "#14213d") => O.livre(g => { const p = M.placa(w, h, plaq(s, cor, fundo, tinta), 520); g.add(p); }, x, y, z);

  // ===== 0–4: corte brusco =====
  const v500 = placaGrande("💰 R$ 500", "#22b35e", XA, 1.5, ZA, .9, .3); M.pop(v500, P(0, "verba") - .1); M.some(v500, P(0, "trinta") + .1, { som: "estoura" });
  const v30 = placaGrande("😬 R$ 30", "#ee3148", XA, 1.5, ZA, .9, .3, "#ee3148", "#fff"); M.pop(v30, P(0, "trinta") + .05); M.some(v30, L(2));
  const tesoura = cartao("#ff7a1a", "✂️", "CORTOU", XA + .7, 1.0); M.pop(tesoura, P(0, "corta") - .1); M.some(tesoura, L(2));
  const morta = cartao("#5b6476", "💀", "CAMPANHA MORREU", XA, 1.0); M.pop(morta, P(2, "morreu") - .1); M.some(morta, L(5));
  const live = cartao("#ee4b86", "🎥", "LIVE DA SELETA", XA - .55, 1.0); M.pop(live, P(2, "live") - .1); M.some(live, L(5));
  const nuv = O.nuvem({ x: -.6, y: 2.45, z: .5, e: .7 }); M.pop(nuv, P(2, "morreu") - .05, { som: "trovao" }); M.some(nuv, L(4) + .3, { som: "pop" });

  M.camera(0, [-1.0, 2.4, 9.2], [-.9, 2.05, .2]); M.selo(.03, P(0, "corta") - .05, "CORTE NO SUSTO", 215);
  eu.faz(0, "apontaE", "bravo").faz(P(0, "trinta"), "mostra", "feliz"); M.etiqueta(P(0, "corta") - .05, L(1) - .05, "DE R$ 500 PARA R$ 30", "laranja"); M.emote(P(0, "trinta"), L(1), eu, "✂️"); M.destaca(0, "quinhentos", "trinta");
  M.camera(L(1), [-1.2, 2.1, 6.6], [-.9, 1.8, .3], { d: .45 }); eu.faz(L(1), "comemora", "rindo"); M.etiqueta(L(1) + .1, L(2) - .05, "“SALVEI O DIA”", "verde"); M.emote(L(1) + .2, L(2), eu, "😎");
  M.camera(L(2), [-1.9, 1.9, 6.0], [-1.7, 1.2, ZA - .2], { d: .45, tremor: .04 }); eu.faz(L(2), "pensa", "neutro").faz(P(2, "morreu") - .1, "susto", "susto");
  M.etiqueta(P(2, "live") - .1, P(2, "morreu") - .05, "ALUNO NA LIVE", "rosa"); M.etiqueta(P(2, "morreu") - .05, L(3) - .05, "A CAMPANHA MORREU", "vermelho"); M.som(P(2, "morreu"), "erro", .6); M.emote(P(2, "morreu"), L(3), eu, "😱"); M.destaca(2, "morreu");
  M.camera(L(3), [-.5, 2.4, 6.6], [-.5, 2.2, 0], { d: .4 }); eu.faz(L(3), "triste", "triste"); M.som(L(3), "tristeza", .6);
  M.etiqueta(P(3, "brusco") - .2, P(3, "perder") - .05, "CORTE BRUSCO", "vermelho"); M.etiqueta(P(3, "perder") - .05, L(4) - .05, "PERDE QUEM VENDE", "vermelho"); M.destaca(3, "brusco");
  M.clarao(L(4)); M.camera(L(4), [-.6, 1.9, 6.2], [-.6, 1.8, -1.2], { d: .45 }); eu.faz(L(4), "cruza", "neutro").faz(P(4, "frear"), "aponta", "feliz");
  M.etiqueta(L(4) + .05, P(4, "frear") - .1, "REDUZIR NÃO É O PROBLEMA", "verde"); M.selo(P(4, "frear") - .1, L(5) - .05, "FREAR DO JEITO ERRADO", 300); M.destaca(4, "frear");

  // ===== o kart =====
  const X = 2.6, Z = .5;
  const pista = O.livre(g => { M.add(M.caixa(3.0, .04, 1.8, .02), "#3b3f4a", 0, .02, 0, g); for (let i = 0; i < 6; i++) M.add(M.caixa(.3, .045, .08, .01), i % 2 ? "#ffffff" : "#ee3148", -1.25 + i * .5, .03, .86, g); }, X, 0, Z); M.pop(pista, P(5, "kart") - .1, { de: "cai" });
  // 1 chassi
  const chassi = O.livre(g => { M.add(M.caixa(1.9, .12, .9, .05), "#ee3148", 0, .32, 0, g); M.add(M.caixa(.5, .35, .55, .06), "#1f2430", -.15, .55, 0, g); M.add(M.caixa(.35, .14, .95, .04), "#ee3148", .95, .3, 0, g); }, X, 0, Z);
  // 2 rodas
  const rodas = O.livre(g => { [[-.7, -.5], [-.7, .5], [.7, -.5], [.7, .5]].forEach(([x, z]) => { const r = M.add(M.cil(.24, .24, .18, 14), "#1f2430", x, .24, z, g); r.rotation.x = 1.57; const a = M.add(M.cil(.1, .1, .2, 8), "#c9d1dc", x, .24, z, g); a.rotation.x = 1.57; }); }, X, 0, Z);
  // 3 volante
  const volante = O.livre(g => { const c = M.add(M.cil(.03, .03, .45, 6), "#4b5568", .35, .55, 0, g); c.rotation.z = .7; const v = M.add(M.cil(.18, .18, .05, 14), "#22b35e", .2, .75, 0, g); v.rotation.z = -.9; g.v = v; }, X, 0, Z);
  // 4 motor
  const motor = O.livre(g => { M.add(M.caixa(.45, .35, .6, .05), "#7a4df0", -.85, .55, 0, g); const e = M.add(M.cil(.06, .06, .4, 8), "#9aa3b2", -1.1, .6, .22, g); e.rotation.z = 1.57; M.add(M.caixa(.1, .1, .5, .02), "#ffd21f", -.85, .78, 0, g); }, X, 0, Z);
  // placas empilhadas atrás do kart (uma por peça)
  const pl = [["🛑 GASTOU SEM FINALIZAÇÃO", "#ee3148"], ["📉 ATÉ O QUE JÁ GASTOU", "#2f7df6"], ["🛒 FINALIZAÇÃO BARATA FICA", "#22b35e"], ["🕛 VOLTA PARA A BASE", "#7a4df0"]].map(([s, cor], i) => placaGrande(s, cor, X, 1.25 + i * .34, Z - .55, 1.6, .28));
  const PECAS = [[chassi, 6, 7], [rodas, 8, 9], [volante, 10, 11], [motor, 12, 13]];
  PECAS.forEach(([g, li, lf], i) => { const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, .3, Z + .7, "#f1e4c6", 12); M.brilha(g, L(lf) + .05, .75); M.pop(pl[i], L(lf) - .05); M.brilha(pl[i], L(lf) + .05, .6); });
  M.som(L(13) + .1, "tcharam", .5);
  // fumaça do motor e kart andando no parabéns
  M.passo(t => { const u = seg(t, L(14) + .2, L(15)); const dx = Math.sin(u * 3.14) * .35; [chassi, rodas, volante, motor].forEach(g => { g.position.x = X + dx; }); if (volante.v) volante.v.rotation.y = Math.sin(t * 3) * .3 * (t > L(14) ? 1 : 0); });

  // ===== apoio =====
  const media = cartao("#2f7df6", "🧾", "CUSTO MÉDIO", XA - .3, 1.0); M.pop(media, P(6, "médio") - .1); M.some(media, L(8));
  const zero = cartao("#ee3148", "🚫", "0 FINALIZAÇÃO", XA + .3, 1.0); M.pop(zero, P(6, "nenhuma") - .1); M.some(zero, L(8));
  const c5 = cartao("#2f7df6", "💵", "MÉDIA R$ 5", XA - .5, 1.0), c12 = cartao("#ee3148", "💸", "GASTOU R$ 12", XA, 1.0), v12 = cartao("#22b35e", "🎯", "VERBA R$ 12", XA + .5, 1.0);
  M.pop(c5, P(8, "cinco") - .1); M.pop(c12, P(8, "doze") - .1); M.pop(v12, P(8, "doze", 1) - .1); [c5, c12, v12].forEach(g => M.some(g, L(10)));
  const nunca = placaGrande("🚫 NUNCA ABAIXO", "#ee3148", XA, 1.65, ZA, .95, .26); M.pop(nunca, P(8, "nunca") - .1); M.some(nunca, P(8, "Se") - .05);
  const barata = cartao("#22b35e", "🛒", "FINALIZAÇÃO BARATA", XA - .3, 1.0); M.pop(barata, P(10, "barata") - .1); M.some(barata, L(12));
  const espera = cartao("#e0a800", "⏳", "AINDA SEM VENDA", XA + .3, 1.0); M.pop(espera, P(10, "vendeu") - .3); M.some(espera, L(12));
  const relo = cartao("#7a4df0", "🕛", "MEIA-NOITE", XA - .5, 1.0), base = cartao("#2f7df6", "🔁", "VERBA BASE", XA, 1.0), foguete = cartao("#22b35e", "🚀", "QUEM PERFORMA", XA + .5, 1.0);
  M.pop(relo, P(12, "antes") - .1); M.pop(base, P(12, "base") - .2); M.pop(foguete, P(12, "performando") - .3); [relo, base, foguete].forEach(g => M.some(g, L(14)));

  // ===== 5: vamos montar =====
  M.camera(L(5), [1.5, 2.2, 8.4], [2.0, 1.4, 0], { d: .5 }); eu.vai(L(5), .9, 1.9, .9).gira(L(5), 1.2).gira(L(5) + .9, .55).faz(L(5) + .85, "aponta", "rindo");
  M.etiqueta(P(5, "kart") - .1, P(5, "quatro") - .05, "O KART DA VERBA", "laranja"); M.etiqueta(P(5, "quatro"), L(6) - .05, "4 PEÇAS", "amarelo"); M.emote(P(5, "kart"), L(6), eu, "🏎️");
  const plano = t => M.camera(t, [2.4, 2.0, 7.6], [2.5, 1.35, .3], { d: .5 });
  const perto = (t, lado = 1) => M.camera(t, [X + .9 * lado, 1.7, Z + 5.4], [X, .75, Z], { d: .45 });
  const apoio = (t, y = .9, dz = 5.0) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 chassi
  perto(L(6), 1); eu.faz(L(6), "aponta", "neutro"); apoio(P(6, "médio") - .3, 1.0, 4.6);
  M.etiqueta(P(6, "freia") - .1, P(6, "médio") - .1, "QUEM FREIA HOJE", "vermelho"); M.etiqueta(P(6, "médio") - .1, P(6, "sem") - .05, "GASTOU MAIS QUE A MÉDIA", "azul"); M.etiqueta(P(6, "sem"), L(7) - .05, "SEM NENHUMA FINALIZAÇÃO", "vermelho"); M.emote(P(6, "nenhuma"), L(7), eu, "🛑");
  fecha(7, 0, "O CHASSI", "chassi");
  // 2 rodas
  perto(L(8), -1); eu.faz(L(8), "pensa", "neutro"); M.etiqueta(P(8, "perto") - .1, P(8, "nunca") - .05, "PERTO DO QUE JÁ GASTOU", "azul"); M.etiqueta(P(8, "nunca") - .05, P(8, "Se") - .05, "NUNCA ABAIXO", "vermelho");
  apoio(P(8, "Se") - .1, 1.0, 4.8); M.etiqueta(P(8, "cinco") - .1, P(8, "doze", 1) - .1, "MÉDIA R$ 5 · GASTOU R$ 12", "laranja"); M.etiqueta(P(8, "doze", 1) - .1, L(9) - .05, "VERBA VAI PARA R$ 12", "verde"); M.emote(P(8, "doze", 1), L(9), eu, "🎯"); M.destaca(8, "nunca", "abaixo");
  fecha(9, 1, "AS RODAS", "rodas");
  // 3 volante
  perto(L(10), 1); eu.faz(L(10), "mostra", "neutro"); apoio(P(10, "barata") - .3, 1.0, 4.6);
  M.etiqueta(P(10, "freia") - .1, P(10, "barata") - .05, "QUEM NÃO FREIA", "verde"); M.etiqueta(P(10, "barata") - .05, P(10, "só") - .05, "FINALIZAÇÃO BARATA HOJE", "verde"); M.etiqueta(P(10, "só"), L(11) - .05, "AINDA NÃO VENDEU? CALMA", "amarelo"); M.emote(P(10, "vendeu"), L(11), eu, "😌");
  fecha(11, 0, "O VOLANTE", "volante");
  // 4 motor
  perto(L(12), -1); eu.faz(L(12), "aponta", "neutro"); apoio(P(12, "todas") - .2, 1.0, 4.8);
  M.etiqueta(P(12, "antes") - .1, P(12, "deixou") - .05, "ANTES DA MEIA-NOITE: VERBA BASE", "roxo"); M.etiqueta(P(12, "deixou") - .05, L(13) - .05, "SOBROU? VAI PARA QUEM PERFORMA", "verde"); M.emote(P(12, "performando") - .2, L(13), eu, "🚀");
  fecha(13, 1, "O MOTOR", "motor");
  // ===== 14: parabéns =====
  M.camera(L(14), [2.0, 2.5, 10.4], [2.1, 1.6, -.2], { d: .5 }); M.estouro(L(14) + .05, P(14, "kart") + .1, "VRUUUM!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 3.2, .6, 90); M.confete(L(14) + .3, .3, 2.6, .8, 70);
  M.selo(P(14, "freia"), L(15) - .05, "KART MONTADO", 452); M.destaca(14, "Parabéns", "kart");
  f3.vai(L(14) - .3, 4.8, 1.4, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); pl.forEach((g, i) => M.brilha(g, L(14) + .2 + i * .08, .5));
  // ===== 15: amigo =====
  M.camera(L(15), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(15) - .4, -.5, 1.4, .6).gira(L(15), .1).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(15, "susto") - .1, L(16), eu, "😅"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva"); M.assinatura(P(16, "perder"));
}
