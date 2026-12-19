// "Seu carrossel está rodando no Reels" — estilo Mundo 3D, cenário parque, metáfora: carrossel de parque (o anúncio) que gira sozinho até o palco do Reels; objeto montado: painel de ferramentas com 3 ferramentas (chave, lupa, bússola)
export const cenario = "parque";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo } = U;
  const VERM = "#ee3148", VERD = "#22b35e";
  const tMonta = L(8), tFim = L(16);

  // ===== celular gigante (quadro): conta a história =====
  const est = t => t < L(2) ? 0 : t < tMonta ? 1 : t < tFim ? 2 : 3;
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#2f7df6", "#1c3fa0"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 2 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60) => { c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    // barrinha de status do celular
    c.fillStyle = e === 2 ? "#14213d" : "rgba(255,255,255,.85)"; M.rr(c, w / 2 - 70, 22, 140, 16, 8); c.fill();
    if (e === 0) { tx("SEU", w / 2, 110, 70); tx("CARROSSEL", w / 2, 190, 80, "#ffd21f"); const cor = ["#ff5a7a", "#ffd21f", "#3ddc84"]; for (let i = 0; i < 3; i++) { const k = ent(.05 + i * .1); if (k <= 0) continue; c.save(); c.translate(130 + i * 170, 400); c.scale(k, k); c.fillStyle = "#fff"; M.rr(c, -72, -72, 144, 144, 16); c.fill(); c.fillStyle = cor[i]; M.rr(c, -58, -58, 116, 116, 12); c.fill(); c.fillStyle = "#14213d"; c.font = "900 64px Montserrat"; c.fillText(String(i + 1), 0, 4); c.restore(); } tx("NO REELS?", w / 2, 600, 86, "#fff"); emo("😱", w / 2, 760, 130, ent(P(0, "Reels"))); }
    if (e === 1) {
      tx("NO REELS", w / 2, 100, 84, "#ff9aa8"); tx("SEM AVISO", w / 2, 185, 70, "#fff");
      // tela cheia com o carrossel quadrado perdido no meio
      c.strokeStyle = "#fff"; c.lineWidth = 8; M.rr(c, w / 2 - 150, 250, 300, 520, 26); c.stroke(); c.fillStyle = "#000"; M.rr(c, w / 2 - 146, 254, 292, 512, 24); c.fill();
      const k = ent(L(2) + .2); c.save(); c.translate(w / 2, 510); c.scale(k, k); c.fillStyle = "#ffd21f"; M.rr(c, -120, -120, 240, 240, 14); c.fill(); c.fillStyle = "#14213d"; c.font = "900 90px Montserrat"; c.fillText("2", 0, 6); c.restore();
      if (t > P(5, "tela")) { const q = ent(P(5, "tela")); c.save(); c.translate(w / 2, 510); c.scale(q, q); c.strokeStyle = VERM; c.lineWidth = 16; c.lineCap = "round"; c.beginPath(); c.moveTo(-110, -110); c.lineTo(110, 110); c.moveTo(110, -110); c.lineTo(-110, 110); c.stroke(); c.restore(); }
      if (t > P(4, "paga")) { const q = ent(P(4, "paga")); c.save(); c.translate(w / 2, 830); c.scale(q, q); c.fillStyle = "#fff"; M.rr(c, -230, -50, 460, 100, 22); c.fill(); c.restore(); tx("VOCÊ PAGA 💸", w / 2, 834, 50, VERM, 420); }
    }
    if (e === 2) {
      tx("3 CONFERÊNCIAS", w / 2, 110, 64);
      [["🔑", "COLEÇÃO", 9, "#ff7a1a"], ["🔍", "PRÉVIA", 11, "#2f7df6"], ["🧭", "DESTINO", 13, "#7a4df0"]].forEach(([ic, s, li, cor], i) => {
        const y = 270 + i * 190, k = ent(L(li) + .1), ok = ent(L(li + 1) + .05);
        c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 30, y - 75, w - 60, 150, 22); c.fill(); c.stroke();
        if (k <= 0) { tx(String(i + 1), w / 2, y + 4, 70, "#b9c5d8"); return; }
        emo(ic, 100, y + 6, 74, k); c.textAlign = "left"; let f = 54; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w - 290) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, 165, y + 4); c.textAlign = "center";
        if (ok > 0) { c.save(); c.translate(w - 85, y + 2); c.scale(ok, ok); c.fillStyle = VERD; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-16, 1); c.lineTo(-4, 13); c.lineTo(17, -12); c.stroke(); c.restore(); }
      });
      if (t > L(15)) { const q = ent(L(15)); c.save(); c.translate(w / 2, 855); c.scale(q, q); c.fillStyle = "#14213d"; M.rr(c, -250, -48, 500, 96, 20); c.fill(); c.restore(); tx("📅 ANTES × DEPOIS", w / 2, 858, 44, "#fff", 470); }
    }
    if (e === 3) { if (!M.modoCapa) { tx("NO", w / 2, 120, 90); tx("CONTROLE!", w / 2, 220, 100, "#ffd21f"); } for (let i = 0; i < 6; i++) { const q = back(seg(t, tFim + .15 + i * .08, tFim + .5 + i * .08)), a = (90 + i * 75) * q; c.fillStyle = i > 3 ? "#3cff8f" : "#9ff7c1"; M.rr(c, 55 + i * 92, h - 50 - a, 66, Math.max(4, a), 8); c.fill(); } }
  };
  const tel = O.quadro({ x: -1.75, z: -2.3, w: 1.8, h: 3.1, base: 1.3, cor: "#1d2b53", desenha });

  // ===== o carrossel do parque (o anúncio) =====
  const X = 2.45, Z = .15;
  let giro = null;
  const carr = O.livre(g => {
    M.add(M.cil(1.05, 1.1, .2, 24), "#e84a5f", 0, .1, 0, g); M.add(M.cil(1.0, 1.0, .06, 24), "#fbf6ea", 0, .23, 0, g);
    M.add(M.cil(.07, .07, 2.3, 10), "#ffd21f", 0, 1.3, 0, g);
    const teto = M.add(M.cone(1.25, .62, 12), "#ff7a1a", 0, 2.72, 0, g); teto.material = M.mat("#ff7a1a");
    M.add(M.cil(1.22, 1.22, .12, 12), "#fbf6ea", 0, 2.38, 0, g); M.add(M.bola(.12, 1), "#ffd21f", 0, 3.1, 0, g);
    giro = M.grupo(0, 0, 0, g);
    const cores = ["#ff5a7a", "#ffd21f", "#3ddc84", "#3aa0ff"];
    cores.forEach((cor, i) => { const a = i / 4 * Math.PI * 2, p = M.grupo(Math.sin(a) * .78, 0, Math.cos(a) * .78, giro); p.rotation.y = a;
      M.add(M.cil(.025, .025, 2.1, 6), "#d0d4dc", 0, 1.3, 0, p);
      M.add(M.caixa(.56, .56, .06, .04), "#ffffff", 0, 1.15, 0, p);
      const pl = M.placa(.48, .48, (c, w, h) => { c.fillStyle = cor; M.rr(c, 0, 0, w, h, 14); c.fill(); c.fillStyle = "#14213d"; c.font = `900 ${h * .55}px Montserrat`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(i + 1), w / 2, h * .55); }, 300);
      pl.material.side = THREE.DoubleSide; pl.position.set(0, 1.15, .035); p.add(pl); });
  }, X, 0, Z);
  M.passo(t => { if (giro) giro.rotation.y = t * (t > L(2) && t < tMonta ? 1.4 : .7); });
  M.pop(carr, .02, { som: null });

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: .3, gira: .9 });
  const f1 = M.figurante(0, { x: 4.7, z: 1.4, gira: -1.2 }), f2 = M.figurante(1, { x: -3.3, z: -.4, gira: .9 }), f3 = M.figurante(3, { x: 1.2, z: -1.9, gira: .2 });
  [f1, f2, f3].forEach(f => f.faz(0, "parado", "neutro"));

  // ===== 0: gancho =====
  M.camera(0, [-2.5, 2.0, 4.6], [-1.6, 2.6, -2.1]);
  eu.faz(0, "aponta", "susto").faz(P(0, "rodando"), "susto", "susto"); M.etiqueta(.02, L(1) - .03, "RODANDO SEM VOCÊ SABER", "vermelho", 1180); M.emote(P(0, "Reels"), L(1), eu, "❗");
  // ===== 1: desde 11 de dezembro =====
  M.camera(L(1), [-1.2, 2.1, 5.4], [-1.0, 2.3, -1.4], { d: .55 }); eu.gira(L(1), -.5).faz(L(1), "apontaE", "neutro");
  const cal = O.livre(g => { M.add(M.caixa(.9, .95, .08, .05), "#ffffff", 0, 0, 0, g); M.add(M.caixa(.9, .22, .1, .05), VERM, 0, .38, 0, g); const p = M.placa(.8, .62, (c, w, h) => { c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .6}px Montserrat`; c.fillText("11", w / 2, h * .42); c.font = `900 ${h * .2}px Montserrat`; c.fillText("DEZEMBRO", w / 2, h * .86); }, 300); p.position.set(0, -.09, .05); g.add(p); }, -.75, 2.45, -.8);
  M.pop(cal, P(1, "onze")); M.some(cal, L(2) + .2); M.etiqueta(P(1, "segundo"), L(2) - .03, "INFORMATIVO PARA AGÊNCIAS", "azul", 1180);
  // ===== 2: coleção passou a aparecer no Reels =====
  M.camera(L(2), [1.4, 2.0, 7.6], [2.9, 1.5, -.2], { d: .5 }); eu.gira(L(2), 1.1).faz(L(2), "aponta", "susto");
  const palco = O.livre(g => { M.add(M.caixa(1.0, 1.75, .12, .08), "#14161f", 0, 0, 0, g); const p = M.placa(.86, 1.6, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#ff4fa0"); gr.addColorStop(1, "#ff9a3c"); c.fillStyle = gr; M.rr(c, 0, 0, w, h, 30); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${w * .2}px Montserrat`; c.fillText("REELS", w / 2, h * .14); c.font = `${w * .55}px "Noto Color Emoji"`; c.fillText("▶️", w / 2, h * .55); }, 300); p.position.z = .07; g.add(p); }, X + 1.35, 1.0, Z - .7);
  M.pop(palco, P(2, "Reels"), { de: "cai" }); M.etiqueta(P(2, "coleção"), P(2, "passou") - .03, "FORMATO COLEÇÃO LIGADO", "laranja"); M.etiqueta(P(2, "passou"), L(3) - .03, "FOI PARA O REELS", "rosa"); M.destaca(2, "Reels");
  M.camera(P(2, "Facebook"), [3.2, 1.6, 4.4], [3.75, 1.2, -.5], { d: .5 });
  // ===== 3: já vem ligado =====
  M.camera(L(3), [.3, 1.75, 4.6], [.2, 1.5, .3], { d: .45 }); eu.gira(L(3), .1).faz(L(3), "cruza", "bravo"); M.etiqueta(P(3, "ligado"), P(3, "Só") - .03, "JÁ VEM LIGADO", "vermelho"); M.etiqueta(P(3, "Só"), L(4) - .03, "SÓ SAI SE VOCÊ DESLIGAR", "amarelo"); M.fala(P(3, "ligado"), P(3, "Só"), eu, "Sério?!", 1); M.destaca(3, "ligado");
  // ===== 4: você paga =====
  M.camera(L(4), [-1.8, 1.9, 6.2], [.9, 1.5, 0], { d: .5 }); eu.gira(L(4), 1.0).faz(L(4), "segura", "triste"); eu.bolsoVazio(P(4, "paga") + .3, L(5) + .5);
  for (let i = 0; i < 6; i++) { const m = O.moeda({}), t0 = P(4, "paga") + i * .16; M.passo(t => { const u = seg(t, t0, t0 + .5); m.visible = u > 0 && u < 1; m.position.set(.3 + u * 1.9, 1.3 + Math.sin(u * 3.14) * 1.2, .5 - u * .3); m.rotation.y = t * 12; }); M.som(t0 + .45, "moeda", .6); }
  M.etiqueta(P(4, "lugar"), L(5) - .03, "LUGAR QUE NEM ESCOLHEU", "vermelho"); M.emote(P(4, "escolheu") - .1, L(5), eu, "💸", { n: 3 });
  // ===== 5: não fica bom na tela cheia =====
  M.camera(L(5), [-2.2, 2.2, 3.9], [-1.75, 2.75, -2.3], { d: .5 }); eu.gira(L(5), -.4).faz(L(5), "apontaE", "triste"); M.etiqueta(P(5, "feed"), L(6) - .03, "FEITO PARA O FEED", "cinza", 1180); M.som(P(5, "tela"), "erro", .8);
  // ===== 6: sem anúncio público =====
  f3.vai(L(6) - .5, -.9, 1.7, .6).gira(L(6) - .5, .3).vai(L(7) + .05, 1.2, -1.9, .8); M.camera(L(6), [-1.6, 1.9, 6.9], [-.6, 1.5, 1.2], { d: .5 }); f3.faz(L(6), "ombros", "neutro").faz(P(6, "ninguém"), "pensa", "neutro");
  M.emote(L(6) + .1, P(6, "Por"), f3, "🤫"); M.etiqueta(P(6, "anúncio"), P(6, "Por") - .03, "SEM ANÚNCIO PÚBLICO", "roxo"); M.etiqueta(P(6, "quase"), L(7) - .03, "QUASE NINGUÉM VIU", "cinza"); M.emote(P(6, "ninguém"), L(7), f3, "❓");
  // ===== 7: página inicial → outras páginas (placa com setas) =====
  M.rebobina(L(7) - .08, .5);
  const SX = -.9, SZ = 1.5;
  const placa = O.livre(g => { M.add(M.cil(.05, .06, 2.0, 8), "#8a5a34", 0, 1.0, 0, g);
    [["SITE", "#22b35e", 1.75, .35], ["BLOG", "#3aa0ff", 1.38, -.4], ["?", "#ff5a7a", 1.0, .2]].forEach(([s, cor, y, r]) => { const a = M.grupo(0, y, 0, g); a.rotation.y = r; M.add(M.caixa(.95, .26, .06, .03), cor, .38, 0, 0, a); M.add(M.cone(.16, .22, 3), cor, .92, 0, 0, a).rotation.z = -1.57; const p = M.placa(.8, .22, (c, w, h) => { c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .7}px Montserrat`; c.fillText(s, w / 2, h * .55); }, 300); p.position.set(.38, 0, .035); a.add(p); }); }, SX, 0, SZ);
  M.pop(placa, P(7, "página"), { de: "cai" }); M.poeira(P(7, "página") + .2, SX, .1, SZ + .3);
  M.camera(L(7), [-1.6, 1.8, 5.3], [-.6, 1.4, 1.0], { d: .5 }); eu.gira(L(7), -.3).faz(L(7) + .1, "pensa", "neutro").faz(P(7, "outras"), "susto", "susto");
  M.etiqueta(P(7, "página"), P(7, "mandar") - .03, "LINK DA PÁGINA INICIAL", "azul", 520); M.etiqueta(P(7, "outras"), L(8) - .03, "VAI PARA OUTRAS PÁGINAS", "vermelho", 520); M.emote(P(7, "outras"), L(8), eu, "😵");
  // ===== 8: vamos montar: o painel de ferramentas =====
  M.some(carr, tMonta - .05, { som: "pop" }); M.some(palco, tMonta - .05); M.some(placa, tMonta + .1);
  const painel = O.livre(g => { M.add(M.caixa(2.2, 1.9, .1, .05), "#c9a36b", 0, 2.05, -.05, g); for (let i = 0; i < 7; i++) for (let j = 0; j < 6; j++) M.add(M.cil(.03, .03, .02, 6), "#8d6a3b", -.9 + i * .3, 1.28 + j * .3, .01, g).rotation.x = 1.57; [-1, 1].forEach(s => M.add(M.cil(.06, .07, 1.2, 8), "#2b3040", s * .95, .6, -.08, g)); }, X, 0, Z - .25);
  const caixa = O.livre(g => { M.add(M.caixa(1.7, .55, .75, .06), VERM, 0, .28, 0, g); M.add(M.caixa(1.76, .08, .8, .03), "#b3192f", 0, .56, 0, g); M.add(new THREE.TorusGeometry(.22, .04, 6, 14, Math.PI), "#2b3040", 0, .6, 0, g); const p = M.placa(1.1, .3, (c, w, h) => { c.fillStyle = "#ffd21f"; M.rr(c, 2, 2, w - 4, h - 4, 14); c.fill(); c.fillStyle = "#14213d"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .5}px Montserrat`; c.fillText("FERRAMENTAS", w / 2, h * .55); }, 380); p.position.set(0, .3, .385); g.add(p); }, X, 0, Z + .55);
  M.pop(painel, P(8, "montar"), { de: "cai" }); M.pop(caixa, P(8, "caixa"), { de: "cai" }); M.poeira(P(8, "caixa") + .2, X, .1, Z + 1);
  eu.vai(L(8), 1.05, .7, .8).gira(L(8), 1.1).gira(L(8) + .8, .7).faz(L(8) + .75, "aponta", "rindo"); M.camera(L(8), [1.2, 2.0, 7.6], [2.0, 1.6, -.1], { d: .6 }); M.etiqueta(P(8, "três"), L(9) - .05, "3 CONFERÊNCIAS", "roxo"); M.emote(P(8, "ferramentas"), L(9), eu, "💡");
  // ===== as 3 ferramentas =====
  const chave = O.livre(g => { M.add(M.caixa(.12, .78, .07, .04), "#9aa3b2", 0, 0, 0, g); const c1 = M.add(new THREE.TorusGeometry(.16, .06, 6, 14, Math.PI * 1.5), "#9aa3b2", 0, .44, 0, g); c1.rotation.z = -.8; M.add(M.caixa(.16, .25, .09, .05), "#ff7a1a", 0, -.3, .01, g); }, X - .65, 2.15, Z - .14);
  const lupa = O.livre(g => { M.add(new THREE.TorusGeometry(.24, .055, 8, 20), "#1d2b53", 0, .2, 0, g); const v = M.add(M.cil(.21, .21, .02, 20), M.mat("#bfe6ff", { alfa: .6 }), 0, .2, 0, g); v.rotation.x = 1.57; M.add(M.caixa(.1, .42, .08, .04), "#2f7df6", 0, -.25, 0, g); }, X, 2.15, Z - .12);
  const bus = O.livre(g => { const d = M.add(M.cil(.3, .3, .08, 22), "#7a4df0", 0, 0, 0, g); d.rotation.x = 1.57; const f = M.add(M.cil(.25, .25, .09, 22), "#fbf6ea", 0, 0, .005, g); f.rotation.x = 1.57; const ag = M.grupo(0, 0, .06, g); M.add(M.cone(.05, .22, 4), VERM, 0, .1, 0, ag); const b = M.add(M.cone(.05, .22, 4), "#14213d", 0, -.1, 0, ag); b.rotation.z = Math.PI; M.add(M.bola(.04, 1), "#ffd21f", 0, 0, .02, ag); M.passo(t => ag.rotation.z = Math.sin(t * 2.2) * .5); }, X + .65, 2.15, Z - .12);
  const pecas = [[chave, 9, 10], [lupa, 11, 12], [bus, 13, 14]];
  pecas.forEach(([o, li, lf]) => { M.pop(o, L(li) + .12, { de: "cai" }); M.brilha(o, L(lf) + .05, .75); });
  const perto = (i, li) => M.camera(L(li), [X - .9 + i * .65, 2.3, 5.4], [X - .65 + i * .65, 2.0, 0], { d: .5 });
  const plano = li => M.camera(L(li), [1.1, 2.1, 8.0], [1.9, 1.75, 0], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li); M.selo(L(li) + .2, F(li) + .24, s, 265); M.destaca(li, ...pal); eu.gira(L(li), .25).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  const olha = (li, pose = "aponta") => eu.gira(L(li), .95).faz(L(li), pose, "feliz");
  // 1 chave da coleção
  perto(0, 9); olha(9); M.etiqueta(P(9, "maiores"), P(9, "nas") - .04, "COLEÇÃO ESTÁ LIGADA?", "laranja"); M.etiqueta(P(9, "nas"), L(10) - .04, "OPÇÕES DE EXIBIÇÃO", "azul");
  M.camera(P(9, "nas"), [.6, 1.75, 5.0], [1.0, 1.5, .5], { d: .5 }); eu.faz(P(9, "nas"), "pensa", "neutro");
  fecha(10, 0, "CHAVE DA COLEÇÃO", "chave", "coleção");
  // 2 lupa da prévia
  perto(1, 11); olha(11, "pensa"); M.etiqueta(P(11, "prévia"), P(11, "Se") - .04, "PRÉVIA NO REELS", "rosa"); M.etiqueta(P(11, "estranho"), L(12) - .04, "DESLIGA OU FAZ VERTICAL", "verde");
  M.camera(P(11, "Se"), [.3, 1.8, 5.2], [1.1, 1.6, .3], { d: .5 }); eu.faz(P(11, "desligue"), "cruza", "feliz"); f2.vai(P(11, "Se"), -2.7, .9, .8).gira(P(11, "Se"), .9).faz(P(11, "vertical"), "acena", "rindo");
  fecha(12, 1, "LUPA DA PRÉVIA", "lupa", "prévia");
  // 3 bússola do destino
  perto(2, 13); olha(13); M.etiqueta(P(13, "destino"), P(13, "personalizados") + .3, "OLHE O DESTINO", "roxo"); M.etiqueta(P(13, "personalizados") + .32, P(13, "desligue") - .04, "SÓ A PÁGINA DE VENDAS", "verde");
  M.camera(P(13, "personalizados"), [.4, 1.8, 5.1], [1.0, 1.55, .4], { d: .5 }); eu.faz(P(13, "personalizados"), "pensa", "neutro").faz(P(13, "desligue"), "cruza", "rindo"); M.emote(P(13, "vendas"), L(14), eu, "🎯");
  fecha(14, 2, "BÚSSOLA DO DESTINO", "bússola", "destino");
  // ===== 15: compare antes e depois =====
  M.camera(L(15), [-2.4, 2.0, 4.4], [-1.75, 2.6, -2.3], { d: .5 }); eu.gira(L(15), -.6).faz(L(15), "apontaE", "neutro"); M.etiqueta(P(15, "hoje"), P(15, "compare") - .03, "NÃO DECIDA POR UM DIA", "vermelho", 1180); M.etiqueta(P(15, "compare"), L(16) - .03, "CUSTO POR VENDA", "verde", 1180); M.destaca(15, "custo", "venda");
  // ===== 16: parabéns =====
  M.camera(L(16), [1.0, 2.3, 9.6], [1.4, 2.0, -.4], { d: .5 }); M.estouro(L(16) + .05, P(16, "dinheiro"), "NO CONTROLE!", 330); M.som(L(16), "vitoria"); M.confete(L(16) + .05, X, 3, .6, 90); M.confete(L(16) + .3, 0, 2.6, .8, 70); M.selo(P(16, "dinheiro") + .1, L(17) - .05, "SÓ ONDE VOCÊ ESCOLHEU", 265); M.destaca(16, "Parabéns", "escolheu");
  eu.gira(L(16), .2).faz(L(16), "comemora", "rindo"); [f1, f2, f3].forEach((f, i) => f.faz(L(16) + i * .07, "comemora", "rindo")); pecas.forEach(([o]) => M.brilha(o, L(16) + .1, .5)); M.brilha(tel, L(16), .4);
  // ===== 17: manda para o amigo =====
  f1.vai(L(17) - .3, 2.4, 1.9, .7).gira(L(17), -1.0); M.camera(L(17), [2.6, 1.8, 6.6], [1.8, 1.5, 1.2], { d: .5 }); eu.gira(L(17), 1.3).faz(L(17), "mostraD", "rindo"); f1.faz(P(17, "amigo"), "acena", "rindo"); M.fala(P(17, "anuncia"), L(18), f1, "Valeu!", -1); M.etiqueta(P(17, "Manda"), L(18) - .04, "MANDA PARA AQUELE AMIGO", "laranja", 520); M.emote(P(17, "amigo"), L(18), f1, "📲");
  // ===== 18: CTA =====
  f1.vai(L(18), 3.4, 1.0, .8); M.camera(L(18), [.6, 1.85, 7.2], [1.4, 1.75, 0]); eu.gira(L(18), .1).faz(L(18), "acena", "rindo"); M.etiqueta(P(18, "perfil") - .1, P(18, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(18, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(18, "salva"), M.dur, eu, "🔖"); M.destaca(18, "Segue", "salva"); M.assinatura(P(18, "perder"));
}
