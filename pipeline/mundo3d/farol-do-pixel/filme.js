// "Farol do Pixel" — notícia de 22/12/2026 (Social Media Today): alguns anunciantes veem no Gerenciador de Eventos a opção
// "match more events to your customers": quem deixou nome, e-mail e telefone e volta em até 90 dias pode ser reconhecido
// de novo, se for o mesmo navegador com os dados do 1º acesso ainda guardados. A Meta ainda não publicou página sobre isso.
// Estilo Mundo 3D, cenário neve, metáfora: farol montado peça por peça (base, torre, lanterna, luz).
export const cenario = "neve";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp } = U;

  // ===== quadro =====
  const PEC = [["⚙️", "GERENCIADOR DE EVENTOS", "#2f7df6", 6], ["🔁", "VOLTA EM ATÉ 90 DIAS", "#ee3148", 8], ["🌐", "MESMO NAVEGADOR", "#e0a800", 10], ["📊", "COMPARE COM AS VENDAS", "#22b35e", 12]];
  const est = t => { let e = 0; [L(1), L(3), L(4), L(15)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1f6fd1", "#123f8a"], ["#5b6476", "#2b3040"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 3 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("ATÉ", w / 2, 90, 80); tx("90 DIAS", w / 2, 200, 120, "#ffd21f"); emo("⏳", w / 2, 470, 220, ent(.15)); if (t > P(0, "lembrar")) emo("👀", w / 2 + 170, 620, 120, ent(P(0, "lembrar"))); }
    if (e === 1) { tx("VOLTOU…", w / 2, 110, 100); tx("SEM DONO", w / 2, 220, 96, "#ffd21f"); emo("👤", w / 2, 480, 220, ent(L(1) + .1)); if (t > P(2, "dono") - .2) emo("❓", w / 2 + 150, 380, 140, ent(P(2, "dono") - .2)); }
    if (e === 2) { tx("DESLIGOU!", w / 2, 110, 100, "#ff9aa8"); emo("😬", w / 2, 360, 200, ent(L(3) + .1)); const k = ent(P(3, "desliga")); if (k > 0) { c.save(); c.translate(w / 2, 650); c.scale(k, k); c.fillStyle = "#ee3148"; M.rr(c, -200, -70, 400, 140, 70); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(-130, 0, 52, 0, 7); c.fill(); c.font = "900 54px Montserrat"; c.fillText("OFF", 50, 4); c.restore(); } }
    if (e === 3) { tx("FAROL DO PIXEL", w / 2, 80, 58); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 4) { emo("💡", w / 2, 290, 240, ent(L(15), .35)); if (!M.modoCapa) { tx("ENXERGA", w / 2, 570, 120); tx("QUEM VOLTA", w / 2, 700, 100, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#2f7df6", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(0, { x: -4.6, z: 1.2, gira: 1.2 }), f2 = M.figurante(1, { x: 5.9, z: -1.6, gira: -.8 }), f3 = M.figurante(4, { x: 5.4, z: -.4, gira: -.7 }), f4 = M.figurante(2, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = .9, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);
  const placaGrande = (s, cor, x, y, z, w = 1.3, h = .3, fundo = "#fff", tinta = "#14213d") => O.livre(g => { const p = M.placa(w, h, plaq(s, cor, fundo, tinta), 520); g.add(p); }, x, y, z);

  // ===== 0–3: visita, volta sem dono, desliga =====
  const cal90 = O.livre(g => { M.add(M.caixa(1.0, .8, .06, .04), "#ffffff", 0, 0, 0, g); const p = M.placa(.94, .74, (c, w, h) => { c.fillStyle = "#2f7df6"; c.fillRect(0, 0, w, h * .26); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .16}px Montserrat`; c.fillText("CALENDÁRIO", w / 2, h * .14); c.fillStyle = "#14213d"; c.font = `900 ${h * .42}px Montserrat`; c.fillText("90", w / 2, h * .58); c.font = `900 ${h * .13}px Montserrat`; c.fillText("DIAS", w / 2, h * .86); }, 400); p.position.z = .035; g.add(p); }, XA, 1.15, ZA);
  M.pop(cal90, P(0, "noventa") - .1); M.some(cal90, L(1) + .1);
  const loja = O.caixote({ x: XA - .2, z: ZA - .3, w: .9, h: .6, d: .6, faixa: "#22b35e", desenho: (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .55}px "Noto Color Emoji"`; c.fillText("🛒", w * .25, h * .55); c.fillStyle = "#14213d"; let f = h * .3; c.font = `900 ${f}px Montserrat`; c.fillText("PÁGINA", w * .64, h * .55); } });
  M.pop(loja, L(1) + .05, { de: "cai" }); M.some(loja, L(4));
  const semDono = cartao("#6b7280", "❓", "SEM DONO", XA + .65, 1.0); M.pop(semDono, P(2, "dono") - .15); M.some(semDono, L(4));
  const chave = O.livre(g => { M.add(M.caixa(.6, .8, .2, .06), "#e9edf5", 0, .4, 0, g); const a = M.add(M.caixa(.12, .34, .12, .04), "#ee3148", 0, .5, .14, g); g.alav = a; M.add(M.cil(.03, .03, .6, 5), "#4b5568", 0, -.05, 0, g); }, XA - .55, .55, ZA + .1);
  M.pop(chave, L(3) + .05); M.some(chave, L(4) + .3); M.passo(t => { const k = eo(seg(t, P(3, "desliga"), P(3, "desliga") + .15)); chave.alav.rotation.x = lerp(-.5, .5, k); chave.alav.position.y = lerp(.6, .4, k); });
  M.som(P(3, "desliga"), "erro", .6);
  // cliente vai embora e volta
  f1.faz(L(1), "acena", "feliz").vai(P(1, "embora"), -6.5, 2.0, .7).vai(P(1, "volta"), -3.1, .5, .8).faz(P(1, "volta") + .8, "parado", "neutro").faz(P(2, "dono") - .1, "ombros", "neutro").vai(L(4), -4.8, -1.0, .9).faz(L(4) + .9, "parado", "neutro");
  M.emote(P(1, "compra") - .05, P(1, "embora"), f1, "🛍️"); M.emote(P(2, "dono") - .1, L(3), f1, "❓");

  M.camera(0, [-1.0, 2.5, 9.4], [-.9, 2.05, .2]); M.selo(.03, P(0, "lembrar") - .05, "NOVIDADE NO PIXEL", 215);
  eu.faz(0, "apontaE", "feliz").faz(P(0, "lembrar"), "mostra", "rindo"); M.etiqueta(P(0, "lembrar") - .05, L(1) - .05, "LEMBRA ATÉ 90 DIAS", "azul"); M.emote(P(0, "noventa"), L(1), eu, "👀"); M.destaca(0, "noventa", "dias");
  M.camera(L(1), [-2.6, 1.8, 6.4], [-2.0, 1.1, ZA], { d: .45 }); eu.gira(L(1), -.9).faz(L(1), "aponta", "neutro");
  M.etiqueta(P(1, "compra") - .1, P(1, "volta") - .05, "COMPROU E FOI EMBORA", "verde"); M.etiqueta(P(1, "volta"), L(2) - .05, "VOLTOU SEM PREENCHER", "cinza");
  M.camera(L(2), [-1.3, 1.9, 5.8], [-1.1, 1.3, ZA - .2], { d: .4 }); eu.faz(L(2), "pensa", "neutro"); M.etiqueta(L(2) + .05, L(3) - .05, "PARA O PAINEL: SEM DONO", "laranja"); M.destaca(2, "dono");
  M.camera(L(3), [-1.85, 2.0, 6.6], [-1.5, 1.3, ZA - .3], { d: .45, tremor: .04 }); eu.faz(L(3), "triste", "triste").faz(P(3, "desliga") - .1, "apontaE", "bravo");
  M.etiqueta(P(3, "acha") - .1, P(3, "desliga") - .05, "“ESSA CAMPANHA NÃO PRESTA”", "cinza"); M.etiqueta(P(3, "desliga"), L(4) - .05, "DESLIGOU", "vermelho"); M.emote(P(3, "desliga"), L(4), eu, "😬");
  // 4: a notícia
  M.clarao(L(4)); M.camera(L(4), [-.6, 1.9, 6.0], [-.6, 1.8, -1.2], { d: .45 }); eu.gira(L(4), -.1).faz(L(4), "susto", "susto").faz(P(4, "notícia"), "mostra", "feliz");
  const jornal = placaGrande("📰 NOTÍCIA DE 22/12", "#2f7df6", -.6, 2.55, 1.1, 1.5, .34); M.pop(jornal, P(4, "dois") - .1); M.some(jornal, L(5));
  M.selo(P(4, "notícia") - .1, L(5) - .05, "OPÇÃO NOVA", 300); M.etiqueta(P(4, "Gerenciador") - .1, L(5) - .05, "GERENCIADOR DE EVENTOS", "azul"); M.destaca(4, "vinte", "dois");

  // ===== o farol =====
  const X = 3.0, Z = .2;
  const rocha = O.livre(g => { M.add(M.cil(1.1, 1.25, .16, 9), "#8f9bb0", 0, .08, 0, g); }, X, 0, Z); M.pop(rocha, P(5, "farol") - .1, { de: "cai" });
  // 1 base: plataforma de pedra
  const base = O.livre(g => { M.add(M.cil(.75, .82, .5, 16), "#5b6476", 0, .25, 0, g); M.add(M.cil(.82, .82, .06, 16), "#2b3040", 0, .53, 0, g); const p = M.placa(1.3, .24, plaq("⚙️ GERENCIADOR DE EVENTOS", "#2f7df6"), 520); p.position.set(0, .26, .84); g.add(p); }, X, .16, Z);
  // 2 torre listrada
  const torre = O.livre(g => { for (let i = 0; i < 4; i++) M.add(M.cil(.5 - i * .05 - .025, .5 - i * .05, .45, 18), i % 2 ? "#ffffff" : "#ee3148", 0, .225 + i * .45, 0, g); const p = M.placa(1.3, .24, plaq("🔁 VOLTA EM ATÉ 90 DIAS", "#ee3148"), 520); p.position.set(0, .7, .58); g.add(p); }, X, .72, Z);
  // 3 lanterna: casinha de vidro + teto
  const lant = O.livre(g => { M.add(M.cil(.42, .42, .06, 16), "#2b3040", 0, 0, 0, g); M.add(M.cil(.3, .3, .5, 12), M.mat("#bfe6ff", { alfa: .55 }), 0, .28, 0, g); const lamp = M.add(M.bola(.15, 1), M.mat("#ffd21f", { emissivo: "#ffb000" }), 0, .28, 0, g); g.lamp = lamp; M.add(M.cone(.4, .35, 12), "#2b3040", 0, .7, 0, g); M.add(M.bola(.06, 1), "#e0a800", 0, .92, 0, g); const p = M.placa(1.1, .24, plaq("🌐 MESMO NAVEGADOR", "#e0a800"), 520); p.position.set(0, 1.15, .1); g.add(p); }, X, 2.52, Z);
  // 4 luz: feixe que gira
  const luz = O.livre(g => { const fe = M.grupo(0, 0, 0, g); [-1, 1].forEach(s => { const c = M.add(M.cone(.22, 1.7, 14), M.mat("#fff3a0", { alfa: .38, emissivo: "#ffe066" }), s * .85, 0, 0, fe); c.rotation.z = s * 1.57; c.castShadow = false; }); g.fe = fe; const p = M.placa(1.3, .24, plaq("📊 COMPARE COM AS VENDAS", "#22b35e"), 520); p.position.set(0, -.55, .45); g.add(p); }, X, 2.8, Z);
  M.passo(t => { if (luz.fe) luz.fe.rotation.y = t * 1.3; });
  const PECAS = [[base, 6, 7, .4], [torre, 8, 9, 1.6], [lant, 10, 11, 2.8], [luz, 13, 14, 3.0]];
  PECAS.forEach(([g, li, lf, y]) => { const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, y, Z + .6, "#ffffff", 12); M.brilha(g, L(lf) + .05, .75); });
  M.som(L(14) + .1, "tcharam", .5);

  // ===== apoio =====
  // 6: engrenagem do Gerenciador de Eventos
  const eng = cartao("#2f7df6", "⚙️", "EVENTOS", XA, 1.0); M.pop(eng, P(6, "Gerenciador") - .1); M.some(eng, L(8));
  const lig = cartao("#22b35e", "🔗", "COMBINAR", XA + .55, 1.0); M.pop(lig, P(6, "combinar") - .05); M.some(lig, L(8));
  // 8: dados do 1º acesso + volta em 90 dias
  const dados = [["👤", "NOME"], ["📧", "E-MAIL"], ["📱", "TELEFONE"]].map(([em, s], i) => cartao("#7a4df0", em, s, XA - .55 + i * .5, .95));
  dados.forEach((g, i) => { M.pop(g, P(8, "nome") + i * .18); M.some(g, L(10)); });
  const volta = placaGrande("🔁 ATÉ 90 DIAS", "#ee3148", XA, 1.6, ZA, .9, .26, "#ee3148", "#fff"); M.pop(volta, P(8, "noventa") - .1); M.some(volta, L(10));
  // 10: navegador + dados guardados
  const nav = O.livre(g => { M.add(M.caixa(1.1, .75, .05, .03), "#2b3040", 0, 0, 0, g); const p = M.placa(1.04, .69, (c, w, h) => { c.fillStyle = "#f6f8fc"; c.fillRect(0, 0, w, h); c.fillStyle = "#dde6f4"; c.fillRect(0, 0, w, h * .2); ["#ee3148", "#e0a800", "#22b35e"].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.arc(22 + i * 26, h * .1, 8, 0, 7); c.fill(); }); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .38}px "Noto Color Emoji"`; c.fillText("🌐", w * .3, h * .6); c.fillStyle = "#14213d"; c.font = `900 ${h * .14}px Montserrat`; c.fillText("MESMO", w * .68, h * .5); c.fillText("NAVEGADOR", w * .68, h * .7); }, 400); p.position.z = .03; g.add(p); }, XA, 1.1, ZA);
  M.pop(nav, P(10, "mesmo") - .1); M.some(nav, L(12));
  const cofre = cartao("#e0a800", "🗂️", "DADOS GUARDADOS", XA + .75, .8, ZA + .15); M.pop(cofre, P(10, "guardados") - .15); M.some(cofre, L(12));
  // 12–13: cuidado + comparar
  const aviso = cartao("#ee3148", "⚠️", "SEM PÁGINA DA META", XA, 1.0); M.pop(aviso, P(12, "cuidado")); M.some(aviso, L(13));
  const nota = cartao("#2f7df6", "📝", "ANOTE O DIA", XA - .55, .95); M.pop(nota, P(13, "anote") - .05); M.some(nota, L(15));
  const real = cartao("#22b35e", "💰", "VENDAS REAIS", XA, .95), pain = cartao("#7a4df0", "📊", "PAINEL", XA + .55, .95);
  M.pop(real, P(13, "compare") - .05); M.pop(pain, P(13, "compare") + .15); [real, pain].forEach(g => M.some(g, L(15)));
  M.passo(t => { const k = seg(t, P(13, "antes"), L(14)); real.rotation.z = Math.sin(k * 12) * .08 * (1 - k); pain.rotation.z = -Math.sin(k * 12) * .08 * (1 - k); });

  // ===== 5: vamos montar =====
  M.camera(L(5), [1.6, 2.3, 8.8], [2.1, 2.0, -.5], { d: .5 }); eu.vai(L(5), .35, 1.2, .9).gira(L(5), 1.2).gira(L(5) + .9, .55).faz(L(5) + .85, "aponta", "rindo");
  M.etiqueta(P(5, "farol") - .1, P(5, "quatro") - .05, "O FAROL DO PIXEL", "azul"); M.etiqueta(P(5, "quatro"), L(6) - .05, "4 PEÇAS", "amarelo"); M.emote(P(5, "farol"), L(6), eu, "💡");
  const plano = t => M.camera(t, [2.6, 2.4, 9.4], [2.8, 2.1, 0], { d: .5 });
  const perto = (y, t) => M.camera(t, [X + .2, y + .4, 5.3], [X, y, Z], { d: .45 });
  const apoio = (t, y = .9, dz = 5.4) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 base
  perto(.6, L(6)); eu.faz(L(6), "aponta", "neutro"); apoio(P(6, "Gerenciador") - .2, .9, 4.6);
  M.etiqueta(P(6, "alguns") - .1, P(6, "Gerenciador") - .05, "SÓ ALGUNS JÁ VEEM", "cinza"); M.etiqueta(P(6, "Gerenciador"), P(6, "combinar") - .05, "GERENCIADOR DE EVENTOS", "azul"); M.etiqueta(P(6, "combinar"), L(7) - .05, "COMBINAR MAIS EVENTOS", "verde"); M.emote(P(6, "combinar"), L(7), eu, "🔗");
  fecha(7, 0, "A BASE DO FAROL", "base");
  // 2 torre
  perto(1.6, L(8)); eu.faz(L(8), "pensa", "neutro"); apoio(P(8, "nome") - .1, 1.1, 5.6);
  M.etiqueta(P(8, "nome") - .1, P(8, "noventa") - .05, "DEIXOU OS DADOS", "roxo"); M.etiqueta(P(8, "noventa") - .05, P(8, "reconhecido") - .05, "VOLTOU EM ATÉ 90 DIAS", "vermelho"); M.etiqueta(P(8, "reconhecido"), L(9) - .05, "RECONHECIDO DE NOVO", "verde"); M.emote(P(8, "reconhecido"), L(9), eu, "🙌");
  fecha(9, 1, "A TORRE", "torre");
  // 3 lanterna
  perto(2.8, L(10)); eu.faz(L(10), "mostra", "neutro"); apoio(P(10, "mesmo") - .1, 1.0, 5.2);
  M.etiqueta(P(10, "condição") - .1, P(10, "mesmo") - .05, "TEM UMA CONDIÇÃO", "amarelo"); M.etiqueta(P(10, "mesmo"), P(10, "dados") - .05, "MESMO NAVEGADOR", "azul"); M.etiqueta(P(10, "dados"), L(11) - .05, "DADOS AINDA GUARDADOS", "roxo"); M.emote(P(10, "mesmo"), L(11), eu, "🌐");
  fecha(11, 0, "A LANTERNA", "lanterna");
  // 4 luz
  apoio(L(12), 1.0, 4.8); eu.faz(L(12), "cruza", "neutro"); M.etiqueta(P(12, "cuidado") - .1, L(13) - .05, "A META AINDA NÃO EXPLICOU", "vermelho"); M.emote(P(12, "cuidado"), L(13), eu, "⚠️"); M.destaca(12, "cuidado");
  M.camera(L(13), [X + .4, 2.6, 6.6], [X, 2.4, Z], { d: .45 }); eu.faz(L(13), "aponta", "neutro"); apoio(P(13, "compare") - .2, .95, 5.2);
  M.etiqueta(P(13, "anote") - .1, P(13, "compare") - .05, "ANOTE O DIA QUE LIGOU", "azul"); M.etiqueta(P(13, "compare"), P(13, "antes") - .05, "VENDAS REAIS × PAINEL", "verde"); M.etiqueta(P(13, "antes"), L(14) - .05, "SÓ DEPOIS MEXA NA CAMPANHA", "laranja"); M.emote(P(13, "compare"), L(14), eu, "📊");
  fecha(14, 1, "A LUZ", "luz");
  // ===== 15: parabéns =====
  M.camera(L(15), [2.0, 2.6, 11.0], [2.2, 2.0, -.4], { d: .5 }); M.estouro(L(15) + .05, P(15, "enxerga") - .1, "FAROL ACESO!", 330); M.som(L(15), "vitoria"); M.confete(L(15) + .05, X, 4.2, .6, 90); M.confete(L(15) + .3, .3, 2.6, .8, 70);
  M.selo(P(15, "enxerga"), L(16) - .05, "FAROL MONTADO", 452); M.destaca(15, "Parabéns", "farol");
  f3.vai(L(15) - .3, 4.8, 1.4, .9).gira(L(15) + .6, -1.2); f4.vai(L(15) - .2, -1.6, .6, 1.0).gira(L(15) + .8, .5);
  eu.gira(L(15), .2).faz(L(15), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(15) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(15), .4); PECAS.forEach(([g], i) => M.brilha(g, L(15) + .2 + i * .08, .5));
  // ===== 16: amigo =====
  M.camera(L(16), [.0, 1.75, 5.6], [.6, 1.5, .8], { d: .45 }); eu.vai(L(16) - .3, .5, 1.6, .5).gira(L(16), .9).faz(L(16) + .1, "aponta", "rindo"); M.etiqueta(P(16, "amigo") - .1, L(17) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(16, "Pixel"), L(17), eu, "😅"); M.destaca(16, "amigo");
  // ===== 17: CTA =====
  M.camera(L(17), [.8, 1.85, 7.0], [1.2, 1.6, .8]); eu.gira(L(17), .1).faz(L(17), "acena", "rindo"); M.etiqueta(P(17, "perfil") - .1, P(17, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(17, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(17, "salva"), M.dur, eu, "🔖"); M.destaca(17, "Segue", "salva"); M.assinatura(P(17, "perder"));
}
