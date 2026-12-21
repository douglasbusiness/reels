// "Seu criativo fala muito e não mostra nada" (criativo demonstrativo: mecanismo como protagonista) — estilo Mundo 3D, cenário noite,
// metáfora: Douglas grava falando "incrível", a plateia rola a tela e vai embora; objeto montado: palco do criativo (holofote do gancho, mesa do material, telão da demonstração, botão da chamada)
export const cenario = "noite";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo } = U;
  const VERM = "#ee3148", VERD = "#22b35e", AMAR = "#ffd21f";
  const tSome = L(2), tMonta = L(6), tFim = L(16);
  const X = 2.45, Z = -.25, H0 = .32;   // palco

  // ===== quadro =====
  const est = t => t < tSome ? 0 : t < tMonta ? 1 : t < tFim ? 2 : 3;
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#ff7a1a", "#b8400a"], ["#5a1022", "#1f0710"], ["#fffdf6", "#eef0fa"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 2 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("SEU CRIATIVO", w / 2, 100, 64); emo("🎤", w / 2, 290, 170, ent(.05)); ["BLÁ", "BLÁ", "BLÁ"].forEach((s, i) => { const k = ent(.2 + i * .25); if (k > 0) { c.save(); c.translate(w / 2 + (i - 1) * 165, 520 + (i % 2) * 70); c.rotate((i - 1) * .12); c.scale(k, k); tx(s, 0, 0, 74, AMAR); c.restore(); } }); if (t > P(1, "incrível")) tx("“INCRÍVEL!”", w / 2, 760, 66, "#fff"); }
    if (e === 1) { tx("NÃO", w / 2, 100, 92, "#ffb3bf"); tx("ENTENDEU", w / 2, 190, 80, "#fff"); emo("❓", w / 2, 420, 190, ent(tSome + .05)); if (t > L(3)) { const k = ent(P(3, "clica")); if (k > 0) { c.save(); c.translate(w / 2, 680); c.scale(k, k); c.fillStyle = AMAR; M.rr(c, -(w - 90) / 2, -60, w - 90, 120, 22); c.fill(); c.restore(); tx("0 CLIQUES", w / 2, 684, 60, "#14213d", w - 130); } } }
    if (e === 2) {
      tx("PALCO DO", w / 2, 80, 66); tx("CRIATIVO", w / 2, 155, 66, "#ff7a1a"); c.strokeStyle = "#c9cfdb"; c.setLineDash([14, 10]); c.lineWidth = 4; c.beginPath(); c.moveTo(40, 205); c.lineTo(w - 40, 205); c.stroke(); c.setLineDash([]);
      [["🔦", "GANCHO DE DOR", 7], ["📄", "MATERIAL DE VERDADE", 9], ["▶️", "DEMONSTRAÇÃO", 11], ["👆", "CHAMADA SEM PREÇO", 13]].forEach(([ic, s, li], i) => { const y = 290 + i * 140, k = ent(L(li) + .1); c.fillStyle = "rgba(20,33,61,.07)"; M.rr(c, 30, y - 56, w - 60, 112, 18); c.fill(); if (k <= 0) { tx(String(i + 1), w / 2, y, 56, "#c9cfdb"); return; } emo(ic, 88, y + 4, 60, k); tx(s, 150, y + 3, 44, "#14213d", w - 180, "left"); });
    }
    if (e === 3) { if (!M.modoCapa) { tx("CLICARAM!", w / 2, 160, 100); } for (let i = 0; i < 6; i++) { const q = back(seg(t, tFim + .15 + i * .08, tFim + .5 + i * .08)), a = (90 + i * 75) * q; c.fillStyle = i > 3 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 55 + i * 100, h - 50 - a, 72, Math.max(4, a), 8); c.fill(); } }
  };
  const quadro = O.quadro({ x: -1.75, z: -2.3, w: 2.0, h: 3.1, base: 1.3, cor: "#ff7a1a", desenha });

  // ===== câmera de filmar no tripé =====
  const camF = O.livre(g => { [0, 1, 2].forEach(i => { const p = M.add(M.cil(.025, .025, 1.25, 6), "#2b3040", Math.cos(i * 2.1) * .18, .6, Math.sin(i * 2.1) * .18, g); p.rotation.z = Math.cos(i * 2.1) * .2; p.rotation.x = -Math.sin(i * 2.1) * .2; }); M.add(M.caixa(.42, .3, .55, .06), "#1b1f2b", 0, 1.32, 0, g); const l = M.add(M.cil(.11, .13, .2, 12), "#3a4255", 0, 1.32, .35, g); l.rotation.x = 1.57; M.add(M.bola(.04, 1), new THREE.MeshBasicMaterial({ color: VERM }), .14, 1.5, .15, g); }, 1.0, 0, 1.6);
  camF.rotation.y = 3.14 + .7;

  // ===== elenco =====
  const eu = M.protagonista({ x: -.2, z: .2, gira: .55 });
  const plateia = [M.figurante(0, { x: 2.3, z: .4, gira: -.9 }), M.figurante(1, { x: 3.0, z: -.4, gira: -1.0 }), M.figurante(2, { x: 3.4, z: .9, gira: -1.1 })];
  const f4 = M.figurante(4, { x: -4.4, z: 1.8, gira: .9 });
  plateia.forEach(f => f.faz(0, "segura", "neutro")); f4.faz(0, "parado", "neutro");

  // ===== 0: gancho =====
  M.pop(quadro, .02, { som: null }); M.pop(camF, .02, { som: "pop" });
  M.camera(0, [-.9, 1.9, 5.6], [.35, 1.45, .1]); eu.faz(0, "mostra", "rindo").faz(P(0, "mostra"), "ombros", "neutro");
  M.camada((c, t, { texto, cabe, vida, W }) => { if (t > L(1) - .05) return; const k = vida(t, 0, L(1)); c.save(); c.textAlign = "center"; c.textBaseline = "middle"; [["SEU CRIATIVO FALA MUITO", 330, "#fff", 84], ["E NÃO MOSTRA NADA", 450, "#ffcf1a", 112]].forEach(([s, y, cor, m]) => { c.save(); c.translate(W / 2, y); c.rotate(-.03); c.scale(k, k); const f = cabe(s, m, 980, 900); texto(s, 0, 7, f, "#101018", "#101018", f * .3, 900); texto(s, 0, 0, f, cor, "#101018", f * .2, 900); c.restore(); }); c.restore(); });
  M.fala(.15, P(0, "mostra"), eu, "Blá blá blá…", 1); M.emote(P(0, "nada"), L(1), eu, "🙊"); M.destaca(0, "mostra", "nada");
  // ===== 1: grava dizendo que é incrível =====
  M.camera(L(1), [1.6, 1.85, 3.4], [-.1, 1.55, .2], { d: .45 }); eu.gira(L(1), .9).faz(L(1), "mostra", "rindo").faz(P(1, "completo"), "comemora", "rindo").faz(P(1, "fácil"), "mostraD", "rindo");
  M.fala(P(1, "incrível"), P(1, "completo") - .02, eu, "Incrível!", -1); M.fala(P(1, "completo"), P(1, "fácil") - .02, eu, "Completo!", -1); M.fala(P(1, "fácil"), L(2) - .03, eu, "Fácil!", -1);
  M.etiqueta(P(1, "grava"), L(2) - .03, "GRAVANDO O CRIATIVO", "laranja", 1480);
  // ===== 2: rola a tela, não entende =====
  M.camera(L(2), [1.2, 2.0, 5.8], [2.8, 1.55, .2], { d: .5 }); plateia.forEach((f, i) => { M.emote(L(2) + i * .1, L(3), f, "📱", { tam: 72 }); f.faz(P(2, "entende") + i * .08, "pensa", "neutro"); M.emote(P(2, "entende") + i * .1, L(4), f, "❓"); });
  M.etiqueta(P(2, "rola"), P(2, "entende") - .03, "ROLA A TELA", "azul", 560); M.etiqueta(P(2, "entende"), L(3) - .03, "NÃO ENTENDE O QUE RECEBE", "vermelho", 560); M.destaca(2, "entende");
  // ===== 3: não clica, passa para o próximo =====
  M.camera(L(3), [-2.4, 2.1, 4.6], [-1.6, 2.5, -2.2], { d: .5 }); M.som(P(3, "clica"), "erro", .7);
  plateia.forEach((f, i) => f.gira(P(3, "Passa") + i * .08, -2.6).vai(P(3, "Passa") + .2 + i * .1, 5.4 + i * .6, -1.2 + i * .9, 1.0).faz(P(3, "Passa"), "parado", "neutro"));
  M.etiqueta(P(3, "clica"), P(3, "Passa") - .03, "NÃO CLICA", "vermelho", 1480); M.etiqueta(P(3, "Passa"), L(4) - .03, "PRÓXIMO VÍDEO…", "cinza", 1480); M.destaca(3, "clica");
  // ===== 4: só apresenta =====
  const nuv = O.nuvem({ x: -.2, y: 2.62, z: .2, e: .9 }); M.pop(nuv, L(4), { som: "trovao" }); M.some(nuv, L(5) + .05, { som: "pop" });
  M.camera(L(4), [-.6, 1.65, 4.4], [-.15, 1.6, .2], { d: .35 }); eu.gira(L(4), .1).faz(L(4), "triste", "triste"); M.som(L(4) + .1, "tristeza", .7); M.etiqueta(P(4, "apresenta"), L(5) - .03, "SÓ APRESENTA O PRODUTO", "cinza", 560);
  // ===== 5: precisa mostrar =====
  M.camera(L(5), [-.9, 1.85, 4.9], [.0, 1.5, .2], { d: .35 }); M.clarao(L(5)); eu.faz(L(5), "pensa", "neutro").faz(P(5, "mostrar"), "aponta", "feliz"); M.emote(P(5, "mostrar"), L(6), eu, "💡");
  M.etiqueta(P(5, "mostrar"), P(5, "atenção") - .03, "MOSTRAR NA TELA", "verde", 560); M.etiqueta(P(5, "atenção"), L(6) - .03, "POR QUE MERECE ATENÇÃO", "amarelo", 560); M.destaca(5, "mostrar");
  // ===== 6: vamos montar o palco =====
  M.some(camF, tMonta + .05);
  const palco = O.livre(g => { M.add(M.caixa(3.2, H0, 1.9, .05), "#8a5a34", 0, H0 / 2, 0, g); for (let i = 0; i < 8; i++) M.add(M.caixa(.02, .012, 1.88, .005), "#6b4223", -1.4 + i * .4, H0 + .006, 0, g); M.add(M.caixa(3.3, .1, .08, .03), AMAR, 0, H0 - .03, .97, g); M.add(M.caixa(3.2, 2.6, .08, .03), "#7a1f2b", 0, H0 + 1.3, -.95, g); }, X, 0, Z);
  M.pop(palco, P(6, "montar"), { de: "cai" }); M.poeira(P(6, "montar") + .2, X, .1, Z + 1.1);
  eu.vai(tMonta, .55, 1.4, .8).gira(tMonta, 1.0).gira(tMonta + .8, .6).faz(tMonta + .75, "aponta", "rindo"); M.camera(tMonta, [1.7, 2.6, 10.4], [2.15, 1.35, .2], { corta: true });
  M.etiqueta(P(6, "palco"), P(6, "quatro") - .03, "PALCO DO CRIATIVO", "laranja"); M.etiqueta(P(6, "quatro"), L(7) - .05, "4 PARTES", "roxo"); M.emote(P(6, "quatro"), L(7), eu, "🎬");
  // ===== peças =====
  const plaq = (s, cor, w = .9, h = .3) => M.placa(w, h, (c, a, b) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, a - 6, b - 6, 14); c.fill(); c.lineWidth = 7; c.strokeStyle = cor; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; let f = b * .46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > a * .88) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, a / 2, b * .55); }, 420);
  const holofote = O.livre(g => { M.add(M.cil(.04, .05, 1.6, 8), "#2b3040", 0, .8, 0, g); const cab = M.grupo(0, 1.65, 0, g); const k = M.add(M.cil(.12, .2, .32, 12), "#1b1f2b", 0, 0, 0, cab); k.rotation.x = 1.0; const luz = M.add(new THREE.ConeGeometry(.75, 1.8, 20, 1, true), new THREE.MeshBasicMaterial({ color: "#fff2a8", transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide }), 0, -.55, .62, cab); luz.rotation.x = -.55; luz.castShadow = false; const p = plaq("DOR + PERGUNTA", "#ff7a1a", .85, .28); p.position.set(0, .55, .06); g.add(p); }, X - 1.15, H0, Z + .45);
  const mesa = O.livre(g => { M.add(M.caixa(.9, .06, .6, .02), "#c9a36b", 0, .62, 0, g); [-1, 1].forEach(a => [-1, 1].forEach(b => M.add(M.cil(.03, .03, .6, 6), "#6b4223", a * .38, .3, b * .24, g))); for (let i = 0; i < 5; i++) { const f = M.add(M.caixa(.32, .012, .42, .003), "#ffffff", -.18 + i * .012, .66 + i * .014, 0, g); f.rotation.y = (i - 2) * .12; } M.add(M.caixa(.26, .32, .2, .03), "#2f7df6", .25, .82, 0, g); const p = plaq("PÁGINAS · FICHAS", "#2f7df6", .9, .28); p.position.set(0, .4, .32); g.add(p); }, X - .35, H0, Z + .25);
  const telao = O.livre(g => { [-1, 1].forEach(s => M.add(M.cil(.04, .04, 1.4, 8), "#2b3040", s * .62, .7, 0, g)); M.add(M.caixa(1.45, .95, .08, .04), "#14213d", 0, 1.75, 0, g); const p = M.placa(1.32, .82, (c, w, h) => { }, 300); p.position.set(0, 1.75, .045); g.add(p); g.tela = p; const q = plaq("DEMONSTRAÇÃO", VERD, .9, .28); q.position.set(0, 1.12, .06); g.add(q); }, X + .4, H0, Z - .5);
  M.passo(t => { if (!telao.visible) return; telao.tela.redesenha((c, w, h) => { c.fillStyle = "#0d1b3d"; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .32}px "Noto Color Emoji"`; const u = (t * .9) % 1; c.fillText("📄", w * .28, h * .45); c.fillText("✍️", w * .28 + Math.sin(t * 6) * 18, h * .45 - 20 + Math.cos(t * 6) * 8); for (let i = 0; i < 3; i++) { const on = t > L(11) + .4 + i * .35; c.fillStyle = on ? "#3ddc84" : "rgba(255,255,255,.2)"; M.rr(c, w * .52, h * (.2 + i * .22), w * .38, h * .14, 10); c.fill(); if (on) { c.fillStyle = "#fff"; c.font = `900 ${h * .1}px Montserrat`; c.fillText("✓", w * .58, h * (.27 + i * .22)); } } c.fillStyle = "#ffd21f"; c.font = `900 ${h * .11}px Montserrat`; c.fillText("FÁCIL DE USAR", w / 2, h * .88); }); });
  const botao = O.livre(g => { M.add(M.cil(.36, .42, .22, 20), "#2b3040", 0, .11, 0, g); const b = M.add(M.cil(.3, .3, .16, 20), "#22b35e", 0, .28, 0, g); g.topo = b; const p = M.placa(.8, .3, (c, w, h) => { c.fillStyle = AMAR; M.rr(c, 3, 3, w - 6, h - 6, 14); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .46}px Montserrat`; c.fillText("CLIQUE", w / 2, h * .56); }, 420); p.position.set(0, .75, 0); g.add(p); M.add(M.cil(.02, .02, .4, 6), "#2b3040", 0, .45, -.02, g); const q = plaq("SEM PREÇO", VERM, .7, .26); q.position.set(0, .2, .44); q.rotation.x = -.3; g.add(q); }, X + 1.2, H0, Z + .45);
  const PEC = [[holofote, 7], [mesa, 9], [telao, 11], [botao, 13]];
  PEC.forEach(([o, li]) => { const t = L(li) + .12; M.pop(o, t, { de: "cai" }); M.poeira(t + .2, o.position.x, H0 + .1, o.position.z + .3, "#e7d9b8", 12); M.brilha(o, L(li + 1) + .05, .75); });
  M.passo(t => { const a = P(13, "clicar"); const k = seg(t, a, a + .15) - seg(t, a + .2, a + .4); botao.topo.position.y = .28 - .08 * Math.max(0, k); });
  const perto = (o, li, y = 1.5, ay = 1.0, lado = -1) => { const x = o.position.x; eu.vai(L(li) - .5, x + lado * 1.0, 1.45, .6); M.camera(L(li), [x + lado * .3, y, Z + 7.6], [x + lado * .35, ay, Z + .3], { d: .5 }); };
  const plano = li => M.camera(L(li), [1.8, 2.6, 10.6], [2.2, 1.4, .1], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li); M.selo(L(li) + .2, F(li) + .24, s, 265); M.destaca(li, ...pal); eu.gira(L(li), .3).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta", ry = .7) => eu.gira(L(li), ry).faz(L(li), pose, "feliz");
  // 1 gancho
  perto(holofote, 7, 1.7, 1.3); olha(7); M.etiqueta(P(7, "dor"), P(7, "pergunta") - .04, "ABRA COM A DOR", "laranja"); M.etiqueta(P(7, "pergunta"), L(8) - .04, "PERGUNTA QUE RESPONDE “SIM”", "azul"); M.emote(P(7, "sim"), L(8), eu, "🙋");
  fecha(8, 0, "GANCHO", "gancho");
  // 2 material
  perto(mesa, 9, 1.6, 1.1); olha(9, "mostra"); M.etiqueta(P(9, "material"), P(9, "páginas") - .04, "O MATERIAL DE VERDADE", "azul"); M.etiqueta(P(9, "páginas"), L(10) - .04, "PÁGINAS · FICHAS · O QUE RECEBE", "roxo"); M.emote(P(9, "páginas"), L(10), eu, "📄");
  fecha(10, 1, "MATERIAL", "material");
  // 3 demonstração
  perto(telao, 11, 2.1, 1.75); olha(11); M.etiqueta(P(11, "mecanismo"), P(11, "fácil") - .04, "O MECANISMO SENDO USADO", "verde"); M.etiqueta(P(11, "fácil"), L(12) - .04, "FÁCIL DE APLICAR", "amarelo"); M.destaca(11, "mecanismo");
  fecha(12, 0, "DEMONSTRAÇÃO", "demonstração");
  // 4 chamada
  perto(botao, 13, 1.6, 1.0, 1); olha(13, "pensa", -.7); M.etiqueta(P(13, "frase"), P(13, "clicar") - .04, "FRASE DE CONCEPÇÃO", "roxo"); M.etiqueta(P(13, "clicar"), P(13, "preço") - .04, "CHAME PARA O CLIQUE", "verde"); M.etiqueta(P(13, "preço"), L(14) - .04, "SEM FALAR O PREÇO", "vermelho"); M.som(P(13, "clicar") + .1, "pop", .9);
  fecha(14, 1, "CHAMADA", "chamada");
  // ===== 15: troque só o gancho =====
  perto(holofote, 15, 1.8, 1.3); eu.gira(L(15), .7).faz(L(15), "aponta", "feliz").faz(P(15, "resto"), "mostra", "rindo");
  M.passo(t => { const a = P(15, "gancho"); holofote.rotation.y = 6.283 * eo(seg(t, a, a + .7)); }); M.som(P(15, "gancho"), "vento", .8); M.brilha(holofote, P(15, "gancho"), .8);
  M.etiqueta(P(15, "funcionar"), P(15, "gancho") - .04, "CRIATIVO FUNCIONOU?", "verde"); M.etiqueta(P(15, "gancho"), P(15, "resto") - .04, "TROQUE SÓ O GANCHO", "laranja"); M.etiqueta(P(15, "resto"), L(16) - .04, "O RESTO FICA IGUAL", "azul"); M.destaca(15, "gancho");
  // ===== 16: parabéns, a plateia volta =====
  plateia.forEach((f, i) => f.gira(tFim - .6, 2.2).vai(tFim - .5 + i * .12, 1.6 + i * .5, 2.0 + (i % 2) * .4, .9).gira(tFim + .6, -.4).faz(tFim + .7 + i * .08, "comemora", "rindo"));
  eu.vai(tFim - .3, .5, 1.6, .5); M.camera(tFim, [1.4, 2.8, 11.6], [2.0, 1.5, .4], { d: .5 }); M.estouro(tFim + .05, P(16, "clique"), "CLICARAM!", 330); M.som(tFim, "vitoria"); M.confete(tFim + .05, X, 2.8, Z + .4, 90); M.confete(tFim + .3, .6, 2.6, 1.8, 70); M.selo(P(16, "clique") + .1, L(17) - .05, "PALCO DO CRIATIVO", 265); M.destaca(16, "Parabéns", "mostra");
  eu.gira(tFim, .3).faz(tFim, "comemora", "rindo"); PEC.forEach(([o], i) => M.brilha(o, tFim + .1 + i * .08, .5)); M.brilha(quadro, tFim, .4);
  // ===== 17: manda para o amigo =====
  f4.vai(L(17) - .6, -.4, 2.7, .8).gira(L(17), .9); M.camera(L(17), [-.2, 1.9, 7.9], [.45, 1.4, 2.1], { d: .5 }); eu.gira(L(17), -.9).faz(L(17), "mostra", "rindo"); f4.faz(P(17, "amigo"), "susto", "susto").faz(P(17, "incrível"), "acena", "rindo"); M.fala(P(17, "dizendo"), L(18), f4, "Sou eu!", -1); M.etiqueta(P(17, "Manda"), L(18) - .04, "MANDA PARA AQUELE AMIGO", "laranja", 520); M.emote(P(17, "amigo"), L(18), f4, "😅");
  // ===== 18: CTA =====
  f4.vai(L(18), -2.6, 2.4, .8); M.camera(L(18), [.1, 1.9, 6.8], [.5, 1.45, 1.6]); eu.gira(L(18), .2).faz(L(18), "acena", "rindo"); M.etiqueta(P(18, "perfil") - .1, P(18, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(18, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(18, "salva"), M.dur, eu, "🔖"); M.destaca(18, "Segue", "salva"); M.assinatura(P(18, "perder"));
}
