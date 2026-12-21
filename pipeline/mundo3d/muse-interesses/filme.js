// "A IA da Meta vai usar suas conversas para escolher anúncios" (conector Interesses do Muse) — estilo Mundo 3D, cenário cidade,
// metáfora: robô Muse escuta a conversa e manda um bilhete-resumo para o celular (Instagram + Facebook); objeto montado: trilha com 4 placas (calma, novo sinal, palavra do cliente, controle)
export const cenario = "cidade";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo } = U;
  const VERM = "#ee3148", VERD = "#22b35e", ROXO = "#7a4df0";
  const tLanca = L(1), tMonta = L(7), tFim = L(17);

  // ===== quadro =====
  const est = t => t < tLanca ? 0 : t < tMonta ? 1 : t < tFim ? 2 : 3;
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#7a4df0", "#2a1f6b"], ["#14213d", "#0b1226"], ["#fffdf6", "#eef0fa"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 2 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    const linha = (y, ic, s, cor, k) => { if (k <= 0) return; c.save(); c.translate(w / 2, y); c.scale(k, k); c.fillStyle = "#fff"; c.strokeStyle = cor; c.lineWidth = 7; M.rr(c, -(w - 70) / 2, -60, w - 70, 120, 22); c.fill(); c.stroke(); c.restore(); emo(ic, 88, y + 4, 54, k); tx(s, 140, y + 3, 40, "#14213d", w - 175, "left"); };
    if (e === 0) { tx("IA DA META", w / 2, 100, 74); emo("🤖", w / 2, 300, 190, ent(.05)); tx("CONVERSAS", w / 2, 500, 60, "#ffd21f"); emo("⬇️", w / 2, 590, 70, ent(.4)); tx("ANÚNCIOS", w / 2, 690, 68, "#fff"); }
    if (e === 1) {
      tx("CONECTOR", w / 2, 95, 70, "#b9a8ff"); tx("INTERESSES", w / 2, 175, 70, "#fff");
      linha(300, "📅", "LANÇOU EM 18/12", VERD, ent(P(1, "dezoito")));
      linha(445, "📝", "SÓ O RESUMO", "#2f7df6", ent(P(4, "resumo")));
      linha(590, "🔛", "NOVOS: JÁ LIGADO", "#ff7a1a", ent(P(5, "ligado")));
      linha(735, "📢", "ANÚNCIOS: 31/03/2027", VERM, ent(P(6, "março")));
    }
    if (e === 2) {
      tx("TRILHA DO", w / 2, 80, 64); tx("QUE FAZER", w / 2, 155, 64, ROXO); c.strokeStyle = "#c9cfdb"; c.setLineDash([14, 10]); c.lineWidth = 4; c.beginPath(); c.moveTo(40, 205); c.lineTo(w - 40, 205); c.stroke(); c.setLineDash([]);
      [["🧘", "CALMA", 8], ["📡", "NOVO SINAL", 10], ["🗣️", "PALAVRA DO CLIENTE", 12], ["🎛️", "CONTROLE", 14]].forEach(([ic, s, li], i) => { const y = 290 + i * 140, k = ent(L(li) + .1); c.fillStyle = "rgba(20,33,61,.07)"; M.rr(c, 30, y - 56, w - 60, 112, 18); c.fill(); if (k <= 0) { tx(String(i + 1), w / 2, y, 56, "#c9cfdb"); return; } emo(ic, 88, y + 4, 60, k); tx(s, 150, y + 3, 46, "#14213d", w - 180, "left"); });
    }
    if (e === 3) { if (!M.modoCapa) { tx("SEM", w / 2, 130, 110); tx("SUSTO!", w / 2, 240, 110, "#ffd21f"); } for (let i = 0; i < 6; i++) { const q = back(seg(t, tFim + .15 + i * .08, tFim + .5 + i * .08)), a = (90 + i * 75) * q; c.fillStyle = i > 3 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 55 + i * 100, h - 50 - a, 72, Math.max(4, a), 8); c.fill(); } }
  };
  const quadro = O.quadro({ x: -1.75, z: -2.3, w: 2.0, h: 3.1, base: 1.3, cor: ROXO, desenha });

  // ===== robô Muse =====
  let cabeca, antena;
  const robo = O.livre(g => {
    const corpo = M.grupo(0, 0, 0, g);
    M.add(M.caixa(.62, .66, .46, .14), ROXO, 0, .75, 0, corpo); M.add(M.cil(.24, .3, .2, 14), "#5a3cc0", 0, .32, 0, corpo); M.add(M.cil(.3, .2, .08, 14), "#b9a8ff", 0, .18, 0, corpo);
    const tela = M.placa(.4, .26, (c, w, h) => { c.fillStyle = "#14213d"; M.rr(c, 2, 2, w - 4, h - 4, 18); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .5}px Montserrat`; c.fillText("MUSE", w / 2, h * .55); }, 400); tela.position.set(0, .78, .235); corpo.add(tela);
    [-1, 1].forEach(s => { const b = M.add(M.capsula(.07, .26), "#5a3cc0", s * .4, .78, 0, corpo); b.rotation.z = s * .35; });
    cabeca = M.grupo(0, 1.3, 0, corpo); const cr = M.add(M.bola(.3, 2), "#ece7ff", 0, 0, 0, cabeca); cr.scale.set(1.1, .92, 1);
    M.add(M.caixa(.42, .18, .1, .06), "#14213d", 0, .0, .25, cabeca);
    const olho = new THREE.MeshBasicMaterial({ color: "#5ff2ff" }); [-1, 1].forEach(s => { const o = M.add(M.bola(.045, 1), olho, s * .1, .0, .31, cabeca); o.castShadow = false; });
    M.add(M.cil(.015, .015, .25, 6), "#2b3040", 0, .38, 0, cabeca); antena = M.add(M.bola(.06, 1), new THREE.MeshLambertMaterial({ color: "#ffd21f", emissive: "#ffb000", emissiveIntensity: .6 }), 0, .53, 0, cabeca);
    g.corpo = corpo;
  }, 1.35, 0, -.55);
  robo.rotation.y = -.5;
  M.passo(t => { robo.corpo.position.y = .06 + Math.sin(t * 2.4) * .05; });
  const muse = { cab: cabeca };

  // ===== celular (Instagram + Facebook) =====
  const cel = O.livre(g => {
    M.add(M.caixa(.95, 1.75, .12, .1), "#1b1f2b", 0, 1.0, 0, g); M.add(M.cil(.05, .05, .3, 8), "#2b3040", 0, .08, 0, g); M.add(M.caixa(.6, .08, .4, .03), "#2b3040", 0, .04, 0, g);
    const p = M.placa(.84, 1.58, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#ff7a1a"); gr.addColorStop(.5, "#ee4b86"); gr.addColorStop(1, ROXO); c.fillStyle = gr; M.rr(c, 0, 0, w, h, 30); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#fff"; c.font = `900 ${w * .12}px Montserrat`; c.fillText("MESMA CONTA", w / 2, h * .12); c.font = `${w * .3}px "Noto Color Emoji"`; c.fillText("📸", w / 2, h * .36); c.fillText("👍", w / 2, h * .62); c.fillStyle = "#fff"; c.font = `900 ${w * .1}px Montserrat`; c.fillText("INSTAGRAM", w / 2, h * .48); c.fillText("FACEBOOK", w / 2, h * .76); c.fillStyle = "rgba(255,255,255,.85)"; M.rr(c, w * .3, h * .9, w * .4, h * .03, 8); c.fill(); }, 380);
    p.position.set(0, 1.0, .065); g.add(p);
  }, 3.35, 0, -.9);
  cel.rotation.y = -.45;

  // bilhete-resumo que voa do robô para o celular
  const bilhete = M.placa(.62, .42, (c, w, h) => { c.fillStyle = "#fffbe6"; M.rr(c, 3, 3, w - 6, h - 6, 16); c.fill(); c.lineWidth = 6; c.strokeStyle = "#e0a800"; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#14213d"; c.font = `900 ${h * .2}px Montserrat`; c.fillText("RESUMO", w / 2, h * .24); c.font = `${h * .32}px "Noto Color Emoji"`; c.fillText("👟 ☕ 🎮", w / 2, h * .64); }, 400);
  M.scene.add(bilhete); bilhete.visible = false;
  const tB0 = P(2, "resumo"), tB1 = P(3, "Instagram");
  M.passo(t => { const on = t > tB0 && t < L(5); bilhete.visible = on; if (!on) return; const u = io(seg(t, tB1 - .2, tB1 + .7)); const k = back(seg(t, tB0, tB0 + .3)); bilhete.scale.setScalar(Math.max(.001, k * (1 - .45 * u))); bilhete.position.set(1.55 + (3.3 - 1.55) * u, 2.25 + Math.sin(u * Math.PI) * .7 - .3 * u, -.25 - .55 * u); bilhete.rotation.set(0, -.4, Math.sin(t * 3) * .06); });
  function io(k) { return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: .3, gira: .6 });
  const f1 = M.figurante(1, { x: 4.8, z: 1.2, gira: -.9 }), f4 = M.figurante(4, { x: -4.2, z: 1.6, gira: .9 });
  [f1, f4].forEach(f => f.faz(0, "parado", "neutro"));

  // ===== 0: gancho =====
  M.pop(quadro, .02, { som: null }); M.pop(robo, .02, { som: "pop" });
  M.camera(0, [-.1, 1.9, 6.6], [.75, 1.45, -.2]);
  M.camada((c, t, { texto, cabe, vida, W }) => { if (t > L(1) - .05) return; const k = vida(t, .0, L(1)); c.save(); c.textAlign = "center"; c.textBaseline = "middle"; [["A IA DA META VAI LER", 330, "#fff", 92], ["SUAS CONVERSAS", 450, "#ffcf1a", 120]].forEach(([s, y, cor, m]) => { c.save(); c.translate(W / 2, y); c.rotate(-.03); c.scale(k, k); const f = cabe(s, m, 980, 900); texto(s, 0, 7, f, "#101018", "#101018", f * .3, 900); texto(s, 0, 0, f, cor, "#101018", f * .2, 900); c.restore(); }); c.restore(); }); eu.faz(0, "susto", "susto").faz(P(0, "conversas"), "aponta", "neutro");
  M.etiqueta(.02, P(0, "escolher") - .03, "IA DA META + SUAS CONVERSAS", "roxo", 1180); M.etiqueta(P(0, "escolher"), L(1) - .03, "= ANÚNCIOS", "vermelho", 1180); M.emote(P(0, "escolher"), L(1), eu, "😳"); M.destaca(0, "conversas", "anúncios");
  // ===== 1: lançamento =====
  M.camera(L(1), [-2.6, 2.1, 4.6], [-1.7, 2.6, -2.2], { d: .5 }); eu.gira(L(1), -.5).faz(L(1) + .1, "apontaE", "neutro"); M.som(P(1, "lançou"), "brilho", .6);
  M.etiqueta(P(1, "dezoito"), P(1, "conector") - .03, "18 DE DEZEMBRO", "azul", 1480); M.etiqueta(P(1, "conector"), L(2) - .03, "CONECTOR INTERESSES", "roxo", 1480); M.destaca(1, "Interesses");
  // ===== 2: conversa → resumo =====
  M.camera(L(2), [-.6, 1.9, 6.0], [.75, 1.55, -.2], { d: .45 }); eu.gira(L(2), 1.0).faz(L(2), "mostra", "feliz"); M.fala(P(2, "conversa"), P(2, "resumo") - .05, eu, "Quero um tênis!", -1);
  M.emote(P(2, "monta"), L(3), muse, "📝"); M.etiqueta(P(2, "resumo"), L(3) - .03, "RESUMO DOS SEUS GOSTOS", "amarelo", 520); M.destaca(2, "resumo");
  // ===== 3: vai para o Instagram e Facebook =====
  M.pop(cel, P(3, "resumo") - .1, { de: "cai" }); M.poeira(P(3, "resumo") + .1, 3.35, .1, -.4);
  M.camera(L(3), [.9, 2.1, 6.6], [2.5, 1.5, -.7], { d: .5 }); eu.gira(L(3), 1.3).faz(P(3, "Instagram"), "aponta", "neutro"); M.som(tB1 + .65, "pop", .8);
  M.etiqueta(P(3, "Instagram"), L(4) - .03, "INSTAGRAM + FACEBOOK", "rosa", 520); M.destaca(3, "Instagram", "Facebook");
  // ===== 4: não é a conversa inteira =====
  M.camera(L(4), [2.4, 1.9, 3.6], [3.25, 1.5, -.8], { d: .4 }); M.brilha(cel, P(4, "resumo"), .6);
  M.etiqueta(L(4) + .02, P(4, "É") - .03, "CONVERSA INTEIRA ✗", "vermelho", 520); M.etiqueta(P(4, "É"), L(5) - .03, "SÓ O RESUMO ✓", "verde", 520); M.destaca(4, "resumo");
  // ===== 5: já vem ligado =====
  const chave = O.livre(g => { const p = M.placa(.7, .34, (c, w, h) => { c.fillStyle = VERD; M.rr(c, 4, 4, w - 8, h - 8, h / 2); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(w - h / 2, h / 2, h * .36, 0, 7); c.fill(); c.font = `900 ${h * .36}px Montserrat`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ON", w * .38, h * .54); }, 400); g.add(p); }, 1.62, 2.45, -.4);
  chave.rotation.y = -.5; M.pop(chave, P(5, "ligado") - .1); M.some(chave, L(7));
  M.camera(L(5), [-.4, 2.0, 5.8], [.9, 1.6, -.4], { d: .45 }); eu.gira(L(5), 1.0).faz(L(5), "pensa", "neutro");
  M.etiqueta(P(5, "começa"), L(6) - .03, "NOVO NO MUSE: JÁ VEM LIGADO", "laranja", 520); M.destaca(5, "ligado");
  // ===== 6: quando chega nos anúncios =====
  const cal = O.livre(g => { M.add(M.caixa(1.0, 1.0, .12, .06), "#fff", 0, 1.1, 0, g); M.add(M.caixa(1.02, .26, .14, .06), VERM, 0, 1.55, 0, g); [-1, 1].forEach(s => M.add(M.cil(.03, .03, .2, 6), "#2b3040", s * .3, 1.72, 0, g)); M.add(M.cil(.04, .05, .6, 8), "#2b3040", 0, .3, -.05, g); const p = M.placa(.9, .72, (c, w, h) => { c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#14213d"; c.font = `900 ${h * .44}px Montserrat`; c.fillText("31", w / 2, h * .36); c.font = `900 ${h * .18}px Montserrat`; c.fillText("MARÇO", w / 2, h * .66); c.fillStyle = VERM; c.fillText("2027", w / 2, h * .88); }, 400); p.position.set(0, 1.0, .07); g.add(p); }, -.95, 0, -.5);
  M.pop(cal, P(6, "março") - .15, { de: "cai" }); M.poeira(P(6, "março") + .1, -.95, .1, -.2); M.some(cal, tMonta + .2);
  M.camera(L(6), [.6, 1.9, 6.2], [-.2, 1.45, -.2], { d: .45 }); M.camera(P(6, "março"), [.2, 1.7, 4.6], [-.6, 1.3, -.4], { d: .4 }); eu.gira(L(6), -.6).faz(L(6), "parado", "neutro").faz(P(6, "mas"), "ombros", "feliz");
  M.etiqueta(P(6, "anúncios"), P(6, "mas") - .03, "VAI CHEGAR NOS ANÚNCIOS", "vermelho", 560); M.etiqueta(P(6, "mas"), L(7) - .03, "NÃO ANTES DE 31/03/2027", "verde", 560); M.destaca(6, "março");
  // ===== 7: vamos montar a trilha =====
  M.some(cel, tMonta + .1); M.move(robo, [{ t: 0, x: 1.35, z: -.55, ry: -.5 }, { t: tMonta, x: -.55, z: -1.35, ry: .35, d: .8 }]);
  const X0 = 1.2, DX = .78, ZT = .55;
  const chao = O.livre(g => { for (let i = 0; i < 10; i++) { const m = M.add(M.cil(.22 + (i % 3) * .03, .24, .06, 9), "#d8d2c4", (i * .37) + Math.sin(i * 3) * .05, .03, Math.cos(i * 2) * .15, g); m.castShadow = false; } }, X0 - .45, 0, ZT + .55);
  M.pop(chao, P(7, "montar"), { de: "cai" }); M.poeira(P(7, "montar") + .2, X0 + 1.2, .1, ZT + .8);
  eu.vai(tMonta, .5, 1.6, .8).gira(tMonta, 1.0).gira(tMonta + .8, .6).faz(tMonta + .75, "aponta", "rindo"); M.camera(tMonta, [1.4, 2.6, 10.3], [1.95, 1.2, .8], { corta: true }); M.etiqueta(P(7, "quatro"), L(8) - .05, "4 PLACAS", "roxo"); M.emote(P(7, "fazer"), L(8), eu, "💡");
  // ===== as 4 placas =====
  const PL = [["🧘", "CALMA", "#22b35e", 8], ["📡", "NOVO SINAL", "#2f7df6", 10], ["🗣️", "PALAVRA DO CLIENTE", "#ff7a1a", 12], ["🎛️", "CONTROLE", "#ee4b86", 14]];
  const placas = PL.map(([ic, s, cor, li], i) => { const x = X0 + DX * i; const g = O.livre(q => { M.add(M.cil(.045, .05, 1.25, 8), "#6b4a2b", 0, .62, 0, q); M.add(M.caixa(.74, .62, .08, .05), cor, 0, 1.45, 0, q); const p = M.placa(.66, .54, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 16); c.fill(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .42}px "Noto Color Emoji"`; c.fillText(ic, w / 2, h * .36); let f = h * .19; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w * .9) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, w / 2, h * .77); }, 380); p.position.set(0, 1.45, .045); q.add(p); }, x, 0, ZT); g.rotation.y = -.12; const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, x, .1, ZT + .3, "#e7e1d3", 12); M.brilha(g, L(li + 1) + .05, .75); return g; });
  const perto = (i, li) => { const x = X0 + DX * i; eu.vai(L(li) - .5, x - .72, 1.05, .6); M.camera(L(li), [x - .3, 1.85, ZT + 5.7], [x - .3, 1.3, ZT + .3], { d: .5 }); };
  const plano = li => M.camera(L(li), [1.5, 2.6, 10.3], [2.0, 1.2, .8], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li); M.selo(L(li) + .2, F(li) + .24, s, 265); M.destaca(li, ...pal); eu.gira(L(li), .3).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta") => eu.gira(L(li), .7).faz(L(li), pose, "feliz");
  // 1 calma
  perto(0, 8); olha(8, "pensa"); M.etiqueta(P(8, "nada"), P(8, "mexa") - .04, "HOJE NADA MUDA", "verde"); M.etiqueta(P(8, "mexa"), L(9) - .04, "NÃO MEXA NA CAMPANHA", "azul"); M.emote(P(8, "mexa"), L(9), eu, "🧘");
  fecha(9, 0, "CALMA", "calma");
  // 2 novo sinal
  perto(1, 10); olha(10); M.brilha(robo, P(10, "inteligência"), .9); M.emote(P(10, "inteligência"), L(11), muse, "📡");
  const ondas = [0, 1, 2].map(i => { const m = M.add(new THREE.TorusGeometry(.3, .025, 6, 28), new THREE.MeshBasicMaterial({ color: "#5ff2ff", transparent: true }), 0, 0, 0); m.castShadow = false; return m; });
  M.passo(t => ondas.forEach((m, i) => { const t0 = P(10, "contam") + i * .35, u = seg(t, t0, t0 + 1.1); m.visible = u > 0 && u < 1 && t < L(12); const a = new THREE.Vector3(); antena.getWorldPosition(a); m.position.copy(a); m.rotation.x = Math.PI / 2; m.scale.setScalar(.4 + u * 4); m.material.opacity = 1 - u; }));
  M.etiqueta(P(10, "contam"), P(10, "sinal") - .04, "O QUE CONTAM PARA A IA", "roxo"); M.etiqueta(P(10, "sinal"), L(11) - .04, "+1 SINAL PARA OS ANÚNCIOS", "azul");
  fecha(11, 1, "NOVO SINAL", "novo", "sinal");
  // 3 palavra do cliente
  perto(2, 12); olha(12); f1.vai(L(12) - .3, 3.2, 1.4, .9).gira(L(12) + .6, -.9).faz(P(12, "palavras"), "mostra", "triste"); M.fala(P(12, "palavras"), L(13) - .05, f1, "Meu pé dói!", 1);
  M.etiqueta(P(12, "criativo"), P(12, "palavras") - .04, "NO CRIATIVO…", "laranja"); M.etiqueta(P(12, "palavras"), L(13) - .04, "AS PALAVRAS DO SEU CLIENTE", "verde"); M.destaca(12, "palavras");
  fecha(13, 0, "PALAVRA DO CLIENTE", "palavra", "cliente");
  // 4 controle
  f1.vai(L(14), 4.8, 1.2, .8);
  perto(3, 14); olha(14, "pensa"); M.etiqueta(P(14, "Configurações"), P(14, "ver") - .04, "MUSE › CONFIGURAÇÕES › INTERESSES", "rosa"); M.etiqueta(P(14, "ver"), L(15) - .04, "VER · APAGAR · DESLIGAR", "azul");
  M.camera(L(15), [X0 + DX * 3 - .55, 1.75, ZT + 4.3], [X0 + DX * 3 - .5, 1.4, ZT + .4], { d: .4, tremor: .04 }); eu.faz(L(15), "susto", "susto"); M.som(P(15, "garante"), "erro", .7);
  M.etiqueta(P(15, "desligar"), L(16) - .04, "DESLIGAR NÃO APAGA O QUE JÁ FOI", "vermelho"); M.emote(P(15, "garante"), L(16), eu, "❗"); M.destaca(15, "garante");
  fecha(16, 1, "CONTROLE", "controle");
  // ===== 17: parabéns =====
  eu.vai(tFim - .3, 1.3, 1.6, .6); M.camera(tFim, [1.2, 2.8, 10.8], [1.9, 1.4, .4], { d: .5 }); M.estouro(tFim + .05, P(17, "quando"), "SEM SUSTO!", 330); M.som(tFim, "vitoria"); M.confete(tFim + .05, X0 + 1.2, 2.8, ZT, 90); M.confete(tFim + .3, .2, 2.6, 1.6, 70); M.selo(P(17, "sabe") + .1, L(18) - .05, "TRILHA DA NOTÍCIA", 265); M.destaca(17, "Parabéns", "quando");
  eu.gira(tFim, .3).faz(tFim, "comemora", "rindo"); f1.faz(tFim, "comemora", "rindo"); placas.forEach((o, i) => M.brilha(o, tFim + .1 + i * .08, .5)); M.brilha(quadro, tFim, .4);
  // ===== 18: manda para o amigo =====
  f4.vai(L(18) - .6, .25, 2.5, .8).gira(L(18), .9); M.camera(L(18), [-.1, 1.9, 7.8], [.8, 1.4, 2.0], { d: .5 }); eu.gira(L(18), -.9).faz(L(18), "mostra", "rindo"); f4.faz(P(18, "amigo"), "susto", "susto").faz(P(18, "novidade"), "acena", "rindo"); M.fala(P(18, "desespera"), L(19), f4, "Sou eu!", -1); M.etiqueta(P(18, "Manda"), L(19) - .04, "MANDA PARA AQUELE AMIGO", "laranja", 520); M.emote(P(18, "amigo"), L(19), f4, "😅");
  // ===== 19: CTA =====
  f4.vai(L(19), -2.6, 2.2, .8); M.camera(L(19), [.7, 1.9, 6.7], [1.2, 1.45, 1.6]); eu.gira(L(19), .2).faz(L(19), "acena", "rindo"); M.etiqueta(P(19, "perfil") - .1, P(19, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(19, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(19, "salva"), M.dur, eu, "🔖"); M.destaca(19, "Segue", "salva"); M.assinatura(P(19, "perder"));
}
