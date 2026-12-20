// Canal Emily Castro (YouTube Shorts) — "O homem que sobreviveu a duas bombas atômicas" (Tsutomu Yamaguchi)
// Estilo Mundo 3D, cenário cidade. Tom respeitoso: sem humor, explosões só como clarão + nuvem estilizada ao longe.
export const cenario = "cidade";
export const marca = "Emily Castro";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo } = U;
  const tHiro = L(2), tNaga = L(6), tPaz = L(13);

  // ===== quadro: conta a história (data e lugar) =====
  const est = t => t < tHiro ? 0 : t < tNaga ? 1 : t < tPaz ? 2 : 3;
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#22305e", "#101833"], ["#7a2a12", "#2a0c06"], ["#5a1022", "#1f0710"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.textAlign = "center"; c.textBaseline = "middle";
    const tx = (s, y, f, cor = "#fff") => { c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - 60) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, w / 2, y); };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = x => back(seg(t, x, x + .3));
    if (e === 0) { tx("1 HOMEM", 140, 96); tx("2 BOMBAS", 250, 96, "#ffd21f"); emo("💣", w / 2 - 110, 520, 150, ent(P(0, "duas"))); emo("💣", w / 2 + 110, 520, 150, ent(P(0, "duas") + .15)); if (t > L(1)) { tx("TSUTOMU", 730, 70, "#9fc3ff"); tx("YAMAGUCHI", 810, 70, "#9fc3ff"); } }
    if (e === 1) { tx("HIROXIMA", 120, 92, "#ffb37a"); tx("AGOSTO 1945", 210, 60); if (t > L(3)) { tx("06/08", 360, 120, "#fff"); tx("8H15", 480, 110, "#ffd21f"); } if (t > L(4)) { const k = ent(P(4, "três")); c.save(); c.translate(w / 2, 680); c.scale(k, k); c.fillStyle = "#ffd21f"; M.rr(c, -230, -65, 460, 130, 26); c.fill(); c.restore(); if (k > .6) tx("A 3 KM", 684, 80, "#2a0c06"); } }
    if (e === 2) { tx("NAGASAKI", 120, 92, "#ffb3bf"); if (t > L(8)) tx("09/08/1945", 230, 70); if (t > L(11)) { const k = ent(P(11, "três")); c.save(); c.translate(w / 2, 420); c.scale(k, k); c.fillStyle = "#ffd21f"; M.rr(c, -230, -65, 460, 130, 26); c.fill(); c.restore(); if (k > .6) tx("DE NOVO 3 KM", 424, 62, "#1f0710"); } if (t > L(12)) { emo("💪", w / 2, 640, 170, ent(L(12) + .1)); } }
    if (e === 3) { if (!M.modoCapa) { tx("93 ANOS", 150, 110); tx("PELA PAZ", 270, 90, "#ffd21f"); } emo("🕊️", w / 2, 560, 220, ent(tPaz + .2)); if (t > L(14)) tx("ÚNICO RECONHECIDO", 820, 52, "#fff"); }
  };
  const quadro = O.quadro({ x: -1.8, z: -2.3, w: 2.0, h: 3.1, base: 1.3, cor: "#ee3148", desenha });

  // ===== elenco =====
  const eu = M.boneco({ x: 0, z: 0, gira: .35, pele: "#e9c29a", cabelo: "#15100c", roupa: "#f1ede2", calca: "#3b3f52", tenis: "#2b2b2b", penteado: "curto" });
  const chefe = M.boneco({ x: 2.3, z: -.6, gira: -.9, pele: "#e3b98f", cabelo: "#4a4a4a", roupa: "#5b6475", calca: "#2b3040", tenis: "#1b1b1b", penteado: "curto", oculos: true });
  M.some(chefe.g, 0);

  // nuvem estilizada ao longe (sem detalhes, só forma)
  const cogumelo = (x, z) => O.livre(g => { M.add(M.cil(.5, .8, 3.2, 10), "#b9a99a", 0, 1.6, 0, g); [[0, 3.6, 1.6], [1.1, 3.4, 1.1], [-1.1, 3.4, 1.1], [0, 4.4, 1.2]].forEach(([a, b, r]) => M.add(M.bola(r, 1), "#d8c6b4", a, b, 0, g)); }, x, 0, z);
  const c1 = cogumelo(4.5, -7), c2 = cogumelo(-4.5, -7); 

  // ===== 0: gancho =====
  M.camera(0, [-.6, 1.7, 4.6], [0, 1.45, 0]); M.pop(quadro, .02);
  eu.faz(0, "parado", "neutro").faz(P(0, "duas"), "mostraD", "susto");
  M.etiqueta(.05, F(0), "HISTÓRIA REAL", "vermelho", 360); M.emote(P(0, "bombas"), L(1), eu, "😨");
  M.camera(P(0, "duas"), [-1.4, 2.2, 6.9], [-1.75, 2.75, -2.3], { d: .4 });
  // ===== 1: quem era =====
  M.camera(L(1), [.4, 1.7, 3.9], [.05, 1.5, 0]); eu.faz(L(1), "acena", "feliz");
  M.etiqueta(P(1, "engenheiro"), L(2) - .05, "ENGENHEIRO · 29 ANOS", "azul");
  const prancheta = O.livre(g => { M.add(M.caixa(.5, .65, .04, .02), "#c9a36b", 0, 0, 0, g); const p = M.placa(.42, .5, (c, w, h) => { c.fillStyle = "#e8f1ff"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2f7df6"; c.lineWidth = 6; c.beginPath(); c.moveTo(20, h * .7); c.lineTo(w * .3, h * .4); c.lineTo(w * .7, h * .4); c.lineTo(w - 20, h * .7); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(w * .5, h * .4); c.lineTo(w * .5, h * .15); c.stroke(); }, 300); p.position.z = .03; g.add(p); }, .75, 1.35, .6);
  M.pop(prancheta, P(1, "engenheiro")); M.some(prancheta, L(2) + .4);
  // ===== 2: viagem para Hiroxima =====
  M.camera(L(2), [-1.4, 2.2, 6.9], [-1.75, 2.75, -2.3], { d: .5 }); eu.gira(L(2), -.4).faz(L(2), "apontaE", "neutro");
  M.camera(P(2, "viagem"), [.9, 1.8, 4.9], [0, 1.45, 0], { d: .4 }); M.etiqueta(P(2, "Hiroxima"), L(3) - .05, "VIAGEM DE TRABALHO", "laranja"); M.emote(P(2, "viagem"), L(3), eu, "💼");
  // ===== 3: o clarão =====
  M.camera(L(3), [.2, 1.6, 4.2], [0, 1.6, 0]); eu.gira(L(3), .2).faz(L(3), "parado", "neutro");
  const tC1 = P(3, "clarão"); M.clarao(tC1, .5); M.som(tC1, "trovao", 1); M.pop(c1, tC1); M.some(c1, L(6));
  eu.faz(tC1, "susto", "susto"); M.camera(tC1, [-1.4, 1.7, 4.4], [2.6, 2.8, -7], { d: .3, tremor: .12 });
  // ===== 4: a 3 km =====
  M.camera(P(4, "três") - .25, [-1.4, 2.2, 6.9], [-1.75, 2.75, -2.3], { d: .4 }); M.etiqueta(P(4, "três"), L(5) - .05, "SÓ 3 KM", "vermelho"); M.som(P(4, "três"), "erro", .6);
  // ===== 5: ferido, mas vivo =====
  M.camera(L(5), [.3, 1.6, 4.0], [0, 1.4, 0]); eu.faz(L(5), "triste", "triste"); M.emote(P(5, "queimaduras"), P(5, "mas"), eu, "🩹", { n: 2 });
  M.etiqueta(P(5, "queimaduras"), P(5, "mas") - .05, "QUEIMADURAS GRAVES", "cinza");
  eu.faz(P(5, "sobreviveu"), "parado", "neutro"); M.selo(P(5, "sobreviveu"), L(6) - .02, "SOBREVIVEU", 452); M.destaca(5, "sobreviveu");
  // ===== 6: trem para Nagasaki =====
  const trem = O.livre(g => { M.add(M.caixa(2.4, .9, .9, .08), "#2f7df6", 0, .75, 0, g); M.add(M.caixa(2.5, .14, 1, .04), "#1d2b53", 0, 1.25, 0, g); for (let i = 0; i < 3; i++) M.add(M.caixa(.45, .35, .02, .02), "#cfe7ff", -.8 + i * .8, .9, .46, g); [-.8, .8].forEach(x => M.add(M.cil(.2, .2, 1, 12), "#2b3040", x, .25, 0, g).rotation.x = 1.57); }, 3.2, 0, .3);
  M.pop(trem, L(6) + .05, { de: "cai" }); M.move(trem, [{ t: 0, x: 3.2 }, { t: L(7) - .5, x: 3.2 }, { t: L(7), x: 9, d: .5 }]); M.some(trem, L(7) + .5);
  M.camera(L(6), [1.4, 1.8, 6.2], [1.8, 1.1, 0], { d: .5 }); eu.gira(L(6), 1.2).faz(L(6), "aponta", "neutro");
  M.etiqueta(P(6, "Nagasaki"), L(7) - .05, "DE VOLTA A NAGASAKI", "azul"); M.som(L(6) + .3, "vento", .8);
  // ===== 7: parte inacreditável =====
  M.camera(L(7), [-.3, 1.7, 3.6], [0, 1.6, 0], { d: .3 }); eu.gira(L(7), .2).faz(L(7), "parado", "neutro");
  M.estouro(P(7, "inacreditável"), L(8) - .05, "INACREDITÁVEL", 640); M.som(P(7, "inacreditável"), "susto", .8);
  // ===== 8–9: escritório, o chefe =====
  M.pop(chefe.g, L(8)); chefe.faz(L(8), "cruza", "neutro"); eu.gira(L(8), .9).faz(L(8), "mostraD", "neutro");
  M.camera(L(8), [1.0, 1.9, 5.6], [1.15, 1.4, -.3], { d: .5 }); M.etiqueta(P(8, "escritório"), L(9) - .05, "NO ESCRITÓRIO", "roxo");
  M.camera(L(9), [2.6, 1.7, 3.4], [2.3, 1.55, -.6], { d: .35 }); chefe.faz(L(9), "ombros", "bravo"); M.fala(P(9, "disse"), L(10) - .05, chefe, "Você está louco!", -1);
  // ===== 10–11: segundo clarão =====
  const tC2 = P(10, "clarão"); M.camera(L(10), [.9, 1.8, 5.0], [1.1, 1.5, -.3], { d: .3 }); M.clarao(tC2, .5); M.som(tC2, "trovao", 1); M.pop(c2, tC2); M.some(c2, tPaz);
  eu.faz(tC2, "susto", "susto"); chefe.faz(tC2, "susto", "susto"); M.camera(tC2, [1.6, 1.7, 4.4], [-2.6, 2.8, -7], { d: .3, tremor: .12 });
  M.camera(P(11, "Nagasaki"), [-1.4, 2.2, 6.9], [-1.75, 2.75, -2.3], { d: .4 }); M.etiqueta(P(11, "três"), L(12) - .05, "DE NOVO 3 KM", "vermelho");
  // ===== 12: sobreviveu de novo =====
  M.some(chefe.g, L(12)); M.camera(L(12), [.2, 1.6, 3.8], [0, 1.45, 0], { d: .3 }); eu.gira(L(12), .2).faz(P(12, "sobreviveu"), "segura", "neutro");
  M.selo(P(12, "sobreviveu"), L(13) - .02, "SOBREVIVEU DE NOVO", 452); M.destaca(12, "sobreviveu"); M.brilha(eu.g, P(12, "sobreviveu"), .6);
  // ===== 13: velhice pela paz =====
  M.camera(L(13), [-1.4, 2.2, 6.9], [-1.75, 2.75, -2.3], { d: .5 }); eu.gira(L(13), -.3).faz(L(13), "mostra", "feliz");
  M.camera(P(13, "passou"), [.5, 1.7, 4.3], [0, 1.5, 0], { d: .4 }); M.etiqueta(P(13, "noventa"), P(13, "passou") - .05, "VIVEU ATÉ OS 93", "verde"); M.etiqueta(P(13, "pedindo"), L(14) - .05, "PELO FIM DAS ARMAS ATÔMICAS", "verde"); M.emote(P(13, "pedindo"), L(14), eu, "🕊️");
  // ===== 14: único reconhecido =====
  M.camera(L(14), [.4, 1.7, 4.2], [0, 1.6, 0], { d: .4 }); eu.gira(L(14), .2).faz(L(14), "parado", "neutro");
  M.selo(P(14, "único"), L(15) - .02, "ÚNICO RECONHECIDO", 452); M.destaca(14, "único");
  // ===== 15: inscreva-se =====
  M.camera(L(15), [-.3, 1.8, 4.6], [0, 1.5, 0], { d: .4 }); eu.faz(L(15), "acena", "feliz");
  M.etiqueta(L(15) + .05, M.dur, "🔔 SE INSCREVE", "vermelho", 360); M.som(L(15) + .1, "tcharam", .8); M.assinatura(L(15) + .1);
}
