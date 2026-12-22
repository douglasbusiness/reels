// "A contagem regressiva do Gerenciador de Eventos" (eventos automáticos com 7 dias para revisar) — estilo Mundo 3D,
// cenário parque, metáfora: cerca de proteção em volta do Pixel, montada estaca por estaca.
export const cenario = "parque";
export function montar(M) {
  const { L, F, P, U, obj: O, THREE } = M, { seg, back, eo, lerp, io } = U;
  const tZera = P(0, "zera"), tCerca = L(9), tFim = L(18);

  // ===== quadro do Gerenciador de Eventos (conta a história) =====
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), tCerca, tFim].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#1b6fe0", "#123c8f"], ["#f6f8fc", "#dde6f4"], ["#f6f8fc", "#dde6f4"], ["#7a4df0", "#3a1f95"], ["#5a1022", "#1f0710"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = [1, 2, 5].includes(e) ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const cx = (x, y, a, b, cor, borda, k = 1) => { if (k <= 0) return; c.save(); c.translate(x + a / 2, y + b / 2); c.scale(k, k); c.fillStyle = cor; M.rr(c, -a / 2, -b / 2, a, b, 20); c.fill(); if (borda) { c.strokeStyle = borda; c.lineWidth = 7; c.stroke(); } c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("EVENTOS", w / 2, 90, 80); const n = Math.max(0, 7 - Math.floor(7 * seg(t, .25, tZera))), zero = n === 0, u = (t * 7 / Math.max(.1, tZera - .25)) % 1;
      cx(70, 170, w - 140, 520, "#fff"); c.fillStyle = zero ? "#ee3148" : "#2f7df6"; M.rr(c, 70, 170, w - 140, 120, 20); c.fill(); tx(zero ? "ZEROU!" : "FALTAM", w / 2, 232, 70, "#fff");
      c.save(); c.translate(w / 2, 470); const k = zero ? 1 + .12 * Math.sin(t * 14) : 1 + .15 * (1 - eo(u)); c.scale(k, k); tx("" + n, 0, 0, 300, zero ? "#ee3148" : "#14213d"); c.restore(); tx("DIAS", w / 2, 640, 64, "#14213d"); emo("⏳", w / 2, 790, 120); }
    if (e === 1) { cx(26, 26, w - 52, 84, "#14213d"); tx("GERENCIADOR DE EVENTOS", w / 2, 70, 40, "#fff", w - 90); emo("⚠️", w / 2, 210, 140, ent(L(1))); tx("ADICIONAR", w / 2, 340, 72); tx("EVENTOS?", w / 2, 420, 72);
      [["🛒", "COMPRA", "aviso"], ["📝", "CADASTRO", "adicionar"], ["🔍", "PESQUISA", "faltando"]].forEach(([em, s, p], i) => { const k = ent(P(1, p)), y = 490 + i * 125; cx(40, y, w - 80, 108, "#fff", "#c3cddd", k); if (k > .3) { emo(em, 110, y + 58, 66); tx(s, 175, y + 58, 52, "#14213d", w - 260, "left"); } }); }
    if (e === 2) { cx(26, 26, w - 52, 84, "#c9d6ea"); ["#ee3148", "#ffc928", "#22b35e"].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.arc(72 + i * 46, 68, 15, 0, 7); c.fill(); }); tx("SEU SITE", w * .66, 70, 50);
      [["COMPRAR", "#22b35e"], ["CADASTRAR", "#2f7df6"], ["PESQUISAR", "#ff7a1a"]].forEach(([s, cor], i) => { const y = 170 + i * 170, on = t > P(2, "cria") + i * .25; cx(60, y, w - 120, 130, cor, on ? "#ffd21f" : null); tx(s, w / 2, y + 68, 64, "#fff"); if (on) emo("✨", w - 95, y + 20, 60); });
      if (t < P(2, "cria")) emo("🔎", w / 2 + Math.sin(t * 2.6) * 170, 380 + Math.cos(t * 3.4) * 170, 170); else { tx("+ EVENTOS", w / 2, 720, 80, "#7a4df0"); tx("SOZINHA", w / 2, 805, 66, "#7a4df0"); } }
    if (e === 3) { const en = t > P(3, "entra") - .05; if (!en) { tx("PARA REVISAR", w / 2, 95, 66); tx("7 DIAS", w / 2, 230, 150, "#ffd21f"); for (let i = 0; i < 7; i++) { const on = t > P(3, "sete") + i * .12, x = 50 + (i % 4) * 135 + (i > 3 ? 67 : 0), y = 360 + (i > 3 ? 140 : 0); cx(x, y, 118, 120, on ? "#fff" : "rgba(255,255,255,.25)"); tx("" + (i + 1), x + 59, y + 64, 60, on ? "#7a4df0" : "#fff"); } emo("⏳", w / 2, 760, 130); }
      else { emo("🤖", w / 2, 300, 300, ent(P(3, "entra") - .05)); tx("ENTROU!", w / 2, 590, 130); tx("NO SEU PIXEL", w / 2, 700, 64); } }
    if (e === 4) { const s5 = L(5), s6 = L(6), s8 = L(8);
      if (t < s5) { emo("⚠️", w / 2, 280, 280, ent(L(4))); tx("RISCO", w / 2, 560, 140, "#ff9aa8"); }
      else if (t < s6) { tx("RECOMENDADOS", w / 2, 95, 62, "#ff9aa8"); const k = ent(P(5, "treze")); c.save(); c.translate(w / 2, 380); c.scale(k, k); tx("13", 0, 0, 330, "#fff"); c.restore(); tx("EVENTOS", w / 2, 620, 96); }
      else if (t < s8) { tx("REPETIDOS", w / 2, 95, 80, "#ff9aa8"); [["📝", "CADASTRO", "alguns"], ["📝", "CADASTRO", "mandava"], ["🔍", "PESQUISA", "disparados"], ["🔍", "PESQUISA", "jeito"]].forEach(([em, s, p], i) => { const k = ent(P(6, p)), y = 160 + i * 132; cx(36, y, w - 72, 112, "rgba(255,255,255,.95)", i % 2 ? "#ee3148" : null, k); if (k > .3) { emo(em, 100, y + 60, 62); tx(s, 160, y + 60, 50, "#14213d", w - 330, "left"); if (i % 2) tx("2×", w - 100, y + 60, 62, "#ee3148"); } }); if (t > L(7)) { tx("MESMA AÇÃO", w / 2, 720, 70, "#ffd21f"); tx("DUAS VEZES", w / 2, 800, 70, "#ffd21f"); } }
      else { emo("🧾", w / 2, 165, 180); tx("COMPRA", w / 2, 330, 96); [["VALOR", "valor"], ["MOEDA", "moeda"]].forEach(([s, p], i) => { const y = 410 + i * 175, k = ent(P(8, p)); cx(36, y, w - 72, 150, "#fff", "#ee3148"); tx(s + ":", 70, y + 78, 58, "#14213d", 300, "left"); if (k > 0) { c.save(); c.translate(w - 170, y + 78); c.scale(k, k); tx("???", 0, 0, 80, "#ee3148"); c.restore(); } }); } }
    if (e === 5) { tx("CERCA DO PIXEL", w / 2, 95, 70); [["CONTAGEM", "#ee4b86", 11], ["REPETIDO", "#2f7df6", 13], ["BLOQUEIO", "#ee3148", 15], ["DECISÃO", "#22b35e", 17]].forEach(([s, cor, li], i) => { const y = 185 + i * 155, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 125, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(100, y + 63); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-16, 1); c.lineTo(-4, 14); c.lineTo(17, -12); c.stroke(); c.restore(); tx(s, 160, y + 66, 56, "#14213d", w - 230, "left"); } else tx(i + 1 + "", 100, y + 66, 56, "#b9c5d8"); }); }
    if (e === 6) { emo("🛡️", w / 2, 300, 300, ent(tFim, .35)); if (!M.modoCapa) { tx("PIXEL", w / 2, 580, 120); tx("PROTEGIDO", w / 2, 690, 96); } }
  };
  const quadro = O.quadro({ x: 1.75, z: -2.4, w: 2.1, h: 2.95, base: 1.35, cor: "#2f7df6", desenha });

  // ===== robô da IA da Meta =====
  const RX = -1.75, RZ = .35;
  const rb = O.livre(() => { }, RX, 0, RZ), cab = M.grupo(0, 1.2, 0, rb);
  const me = M.mat("#e9eef7"), az = M.mat("#2f7df6"), es = M.mat("#39415a"), luz = new THREE.MeshBasicMaterial({ color: "#5ff0ff" });
  M.add(M.caixa(.74, .7, .54, .12), me, 0, .78, 0, rb); M.add(M.caixa(.78, .12, .58, .05), az, 0, .45, 0, rb); M.add(M.cil(.12, .12, .14, 10), es, 0, 1.17, 0, rb);
  [-1, 1].forEach(s => { const r = M.add(M.cil(.2, .2, .18, 16), es, s * .28, .2, 0, rb); r.rotation.z = 1.57; });
  M.add(M.caixa(.72, .52, .52, .13), me, 0, .28, 0, cab); M.add(M.caixa(.58, .34, .04, .05), "#182038", 0, .28, .26, cab);
  const olhos = [-1, 1].map(s => { const o = M.add(M.bola(.065, 2), luz, s * .14, .31, .285, cab); o.scale.z = .4; o.castShadow = false; return o; });
  M.add(M.cil(.02, .02, .2, 6), es, 0, .63, 0, cab); const ant = M.add(M.bola(.065, 1), new THREE.MeshBasicMaterial({ color: "#ff5a7a" }), 0, .76, 0, cab);
  const pr = M.placa(.56, .22, (c, w, h) => { c.fillStyle = "#2f7df6"; M.rr(c, 2, 2, w - 4, h - 4, 18); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .5}px Montserrat`; c.fillText("IA", w / 2, h * .55); }, 420); pr.position.set(0, .82, .275); rb.add(pr);
  const bra = [-1, 1].map(s => { const o = M.grupo(s * .44, .98, 0, rb); M.add(M.bola(.1, 1), az, 0, 0, 0, o); M.add(M.cil(.05, .05, .42, 8), es, 0, -.22, 0, o); M.add(M.bola(.1, 1), me, 0, -.46, 0, o); return o; });
  const rk = [{ t: -1, x: RX, z: RZ, ry: .45 }]; const rvai = (t, x, z, ry, d = .7) => rk.push({ t, x, z, ry, d });
  const tBateu = P(14, "impedir");
  M.passo(t => { let a = rk[0]; for (let i = 1; i < rk.length; i++) if (t >= rk[i].t) { const k = io(seg(t, rk[i].t, rk[i].t + rk[i].d)); a = { x: lerp(a.x, rk[i].x, k), z: lerp(a.z, rk[i].z, k), ry: lerp(a.ry, rk[i].ry, k) }; }
    const tranco = t > tBateu && t < tBateu + .6 ? Math.sin(seg(t, tBateu, tBateu + .6) * 3.14) * .35 : 0;
    rb.position.x = a.x - tranco; rb.position.z = a.z; rb.rotation.y = a.ry; cab.rotation.y = Math.sin(t * 1.7) * .25; cab.rotation.z = tranco * .4;
    const mexe = t > L(2) && t < L(4) ? Math.abs(Math.sin(t * 6)) : 0; bra[1].rotation.set(-.6 - mexe * 1.1, 0, .15); bra[0].rotation.set(-.2 + Math.sin(t * 2.1) * .12, 0, -.15); ant.scale.setScalar(1 + .25 * Math.sin(t * 9)); const pk = (t % 2.7) < .1 ? .15 : 1; olhos.forEach(o => o.scale.y = pk); });
  M.pop(rb, L(2) + .05, { de: "cai" }); M.some(rb, L(4) + .4, { som: "vento" }); M.poeira(L(2) + .27, RX, .1, RZ + .4);
  // cartões de evento que saem do robô
  const cartao = (s, cor) => M.placa(.72, .3, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 5, 5, w - 10, h - 10, 24); c.fill(); c.lineWidth = 11; c.strokeStyle = cor; c.stroke(); c.fillStyle = cor; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * .46; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w * .84) c.font = `900 ${--f}px Montserrat`; c.fillText(s, w / 2, h * .54); }, 340);
  [["COMPRA", "#22b35e"], ["CADASTRO", "#2f7df6"], ["PESQUISA", "#ff7a1a"], ["EVENTO", "#7a4df0"]].forEach(([s, cor], i) => { const m = cartao(s, cor), t0 = P(2, "cria") + i * .38; M.scene.add(m); M.passo(t => { const u = seg(t, t0, t0 + 1.1); m.visible = u > 0 && u < 1; m.position.set(RX + .2 + (i % 2 ? .55 : -.25) * u, 1.3 + 1.6 * eo(u), RZ + .45); m.rotation.z = (i % 2 ? -.2 : .2) * u; m.scale.setScalar(Math.max(.01, back(seg(u, 0, .25)) * (1 - seg(u, .82, 1)))); }); M.som(t0, "pop", .6); });

  // ===== ampulheta dos 7 dias =====
  const amp = O.livre(g => { const ma = M.mat("#cfe9ff", { alfa: .55, liso: true }), ar = M.mat("#e7b45a"); M.add(M.cil(.36, .36, .07, 16), "#8a5a34", 0, .04, 0, g); M.add(M.cil(.36, .36, .07, 16), "#8a5a34", 0, 1.06, 0, g); [-1, 1].forEach(s => [-1, 1].forEach(q => M.add(M.cil(.025, .025, 1, 6), "#8a5a34", s * .27, .55, q * .27, g)));
    M.add(M.cone(.28, .46, 14), ma, 0, .32, 0, g).rotation.x = Math.PI; M.add(M.cone(.28, .46, 14), ma, 0, .78, 0, g); g.areia = [M.add(M.cone(.2, .2, 14), ar, 0, .17, 0, g), M.add(M.cone(.17, .2, 14), ar, 0, .72, 0, g)]; g.areia[1].rotation.x = Math.PI; }, -.75, 0, 1.05);
  M.pop(amp, L(3) + .1, { de: "cai" }); M.poeira(L(3) + .32, -.75, .1, 1.3); M.some(amp, L(5));
  M.passo(t => { const k = seg(t, L(3) + .3, P(3, "entra")); amp.areia[0].scale.set(.4 + k * .6, .3 + k * .7, .4 + k * .6); amp.areia[1].scale.set(1 - k * .7, 1 - k * .8, 1 - k * .7); amp.rotation.y = t * .4; });

  // ===== presente "ajuda?" =====
  const pres = O.livre(g => { M.add(M.caixa(.62, .5, .62, .05), "#ee4b86", 0, .25, 0, g); M.add(M.caixa(.68, .1, .68, .03), "#c9306b", 0, .52, 0, g); M.add(M.caixa(.12, .54, .66, .02), "#ffd21f", 0, .27, 0, g); M.add(M.caixa(.66, .54, .12, .02), "#ffd21f", 0, .27, 0, g); [-1, 1].forEach(s => { const l = M.add(new THREE.TorusGeometry(.11, .035, 6, 12), "#ffd21f", s * .1, .64, 0, g); l.rotation.y = s * .6; }); }, .95, 0, .95);
  M.pop(pres, L(4) + .05); M.some(pres, L(5) + .1, { som: "pop" });
  M.passo(t => { const r = t > P(4, "risco") ? Math.sin(t * 40) * .06 : 0; pres.rotation.z = r; });

  // ===== 13 blocos de eventos que caem =====
  const blocos = []; for (let i = 0; i < 13; i++) { const cor = ["#22b35e", "#2f7df6", "#ff7a1a", "#7a4df0", "#ee4b86"][i % 5], b = O.livre(g => { M.add(M.caixa(.3, .3, .3, .05), cor, 0, .15, 0, g); }, -1.15 + (i % 4) * .34 - (i > 7 ? .17 : 0), 0, 1.0 + Math.floor(i / 4) * .02); b.position.y = Math.floor(i / 4) * .3; b.rotation.y = U.rnd(i) * .6; blocos.push(b); M.pop(b, P(5, "treze") + i * .07, { de: "cai", vol: .35 }); M.some(b, L(7) + .05); }

  // ===== balões repetidos =====
  const bal = [["CADASTRO", "#2f7df6", -.55, 2.25], ["CADASTRO", "#2f7df6", .22, 2.25], ["PESQUISA", "#ff7a1a", -.55, 3.1], ["PESQUISA", "#ff7a1a", .22, 3.1]].map(([s, cor, x, y]) => O.balao({ x, y, z: -.3, cor, texto: s }));
  const tbl = [P(6, "alguns"), P(6, "mandava"), P(6, "disparados"), P(6, "jeito")]; bal.forEach((b, i) => { M.pop(b, tbl[i]); const te = L(8) + .05 + i * .12; M.some(b, te); M.som(te, "estoura", .9); M.confete(te, b.position.x, b.position.y, b.position.z, 18, i < 2 ? ["#2f7df6"] : ["#ff7a1a"], .8); });

  // ===== carteira sem valor =====
  const cart = O.carteira({ x: .55, y: 1.35, z: .75, e: .9 }); M.pop(cart, P(8, "compra")); M.some(cart, L(9) + .2);
  M.passo(t => { cart.rotation.y = Math.sin(t * 2) * .3; cart.position.y = 1.35 + Math.sin(t * 3) * .04; });

  // ===== a cerca: base, Pixel e 4 estacas =====
  const XS = [1.45, 2.05, 2.65, 3.25], ZC = .55;
  const pixel = O.livre(g => { M.add(M.caixa(.72, .72, .72, .1), M.mat("#2f7df6"), 0, .36, 0, g); const p = M.placa(.6, .3, (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 3, 3, w - 6, h - 6, 16); c.fill(); c.fillStyle = "#2f7df6"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${h * .5}px Montserrat`; c.fillText("PIXEL", w / 2, h * .55); }, 420); p.position.set(0, .4, .365); g.add(p); }, 2.55, 0, -.55);
  M.pop(pixel, P(9, "Pixel") - .05, { de: "cai" }); M.poeira(P(9, "Pixel") + .17, 2.55, .1, -.2);
  const base = O.livre(g => { M.add(M.caixa(2.4, .08, .3, .03), "#9a6a3d", 0, .04, 0, g); }, 2.52, 0, ZC); M.pop(base, P(9, "levantar"), { de: "cai" }); M.poeira(P(9, "levantar") + .2, 2.52, .1, ZC + .3);
  const placaEst = (em, s, cor) => (c, w, h) => { c.fillStyle = "#fff"; M.rr(c, 5, 5, w - 10, h - 10, 22); c.fill(); c.lineWidth = 12; c.strokeStyle = cor; c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .38}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .33); let f = h * .2; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > w * .86) c.font = `900 ${--f}px Montserrat`; c.fillStyle = "#14213d"; c.fillText(s, w / 2, h * .76); };
  const EST = [["⏳", "CONTAGEM", "#ee4b86", 10], ["🔁", "REPETIDO", "#2f7df6", 12], ["🚫", "BLOQUEIO", "#ee3148", 14], ["✅", "DECISÃO", "#22b35e", 16]];
  const estacas = EST.map(([em, s, cor, li], i) => { const g = O.livre(g => { M.add(M.cil(.075, .085, 1.55, 8), "#b98352", 0, .78, 0, g); M.add(M.cone(.09, .2, 8), "#b98352", 0, 1.65, 0, g); M.add(M.cil(.09, .09, .06, 8), cor, 0, 1.5, 0, g); const p = M.placa(.56, .5, placaEst(em, s, cor), 420); p.position.set(0, 1.12, .095); g.add(p); }, XS[i], 0, ZC); const t = L(li) + .15; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, XS[i], .1, ZC + .3, "#e7d9b8", 12); M.brilha(g, L(li + 1) + .05, .75); return g; });
  // trilhos entre as estacas (entram com a estaca da direita)
  for (let i = 1; i < 4; i++) [.38, .78].forEach((y, j) => { const r = O.livre(g => { M.add(M.caixa(.6, .07, .06, .02), "#9a6a3d", 0, 0, 0, g); }, (XS[i - 1] + XS[i]) / 2, y, ZC); M.pop(r, L(EST[i][3]) + .45 + j * .08, { vol: .4 }); });

  // ===== elenco =====
  const eu = M.protagonista({ x: 0, z: 0, gira: .9 });
  const f1 = M.figurante(0, { x: 4.4, z: -.4, gira: -.75 }), f2 = M.figurante(1, { x: 5.1, z: -1.4, gira: -.8 }), esp = M.figurante(4, { x: -2.6, z: -1.6, gira: .5 }), f3 = M.figurante(2, { x: -.3, z: -1.7, gira: .45 });
  [f1, f2, esp, f3].forEach(f => f.faz(-1, "parado", "neutro"));

  // ===== 0: contagem regressiva =====
  M.camera(0, [-2.6, 1.9, 6.2], [.9, 1.95, -.8]); M.camera(1.6, [-.2, 2.3, 4.6], [1.55, 2.6, -2.2], { d: .45 }); M.camera(P(0, "Meta") - .2, [-1.3, 2.0, 5.4], [.55, 2.0, -.9], { d: .35, tremor: .05 });
  M.pop(quadro, .02); eu.faz(0, "apontaE", "neutro").faz(tZera, "susto", "susto"); M.etiqueta(.05, tZera - .05, "CONTAGEM REGRESSIVA", "azul", 560); M.emote(tZera, L(1), eu, "😱"); M.som(tZera, "erro", .8); M.etiqueta(tZera + .05, L(1) - .05, "A META MEXE NO PIXEL", "vermelho", 560);
  // ===== 1: aviso =====
  M.camera(L(1), [-1.0, 2.0, 5.9], [1.35, 2.35, -1.6]); M.camera(P(1, "adicionar"), [.2, 2.2, 6.0], [1.6, 2.1, -2.3], { d: .5 }); eu.gira(L(1), .7).faz(L(1), "aponta", "neutro").faz(P(1, "faltando"), "pensa", "neutro"); M.emote(P(1, "aviso"), P(1, "faltando"), eu, "❓");
  M.etiqueta(P(1, "aviso"), L(2) - .05, "AVISO NO GERENCIADOR", "amarelo");
  // ===== 2: o robô da IA =====
  M.camera(L(2), [-2.3, 1.7, 5.1], [-1.5, 1.35, .3], { d: .5 }); M.camera(P(2, "cria"), [-1.3, 2.1, 5.6], [-1.2, 2.1, .3], { d: .5 }); eu.gira(L(2), -.9).faz(L(2) + .2, "susto", "susto").faz(P(2, "botões"), "apontaE", "neutro");
  M.etiqueta(P(2, "olha") - .1, P(2, "cria") - .05, "OLHA OS BOTÕES DO SITE", "roxo"); M.etiqueta(P(2, "cria"), L(3) - .05, "CRIA EVENTOS SOZINHA", "azul"); M.emote(P(2, "sozinha"), L(3), rb.children.length ? { cab } : eu, "🤖");
  // ===== 3: sete dias =====
  M.camera(L(3), [-.9, 1.5, 4.2], [-.6, .9, .9], { d: .45 }); M.camera(P(3, "Depois"), [-.6, 2.1, 6.4], [1.2, 2.3, -1.6], { d: .5 }); eu.gira(L(3), .2).faz(L(3), "mostra", "neutro").faz(P(3, "entra"), "ombros", "susto");
  M.etiqueta(P(3, "sete"), P(3, "Depois") - .05, "7 DIAS PARA REVISAR", "amarelo"); M.etiqueta(P(3, "Depois"), L(4) - .05, "DEPOIS, ENTRA", "vermelho"); M.som(P(3, "entra"), "tum", .8);
  // ===== 4: parece ajuda =====
  M.camera(L(4), [.25, 1.55, 4.3], [.55, 1.05, .5], { d: .4 }); eu.gira(L(4), .4).faz(L(4), "mostraD", "feliz").faz(P(4, "risco"), "susto", "susto"); M.fala(L(4) + .05, P(4, "mas"), eu, "Que ajuda!", 1);
  M.estouro(P(4, "risco") - .05, L(5) - .02, "RISCO!", 640);
  // ===== 5: especialista, 13 eventos =====
  esp.vai(L(5) - .3, -1.85, -.2, .9).gira(L(5) + .6, .7).faz(L(5) + .6, "acena", "feliz").faz(P(5, "treze"), "mostra", "rindo");
  M.camera(L(5), [-2.4, 1.85, 4.6], [-1.75, 1.3, -.2], { d: .5 }); M.camera(P(5, "treze"), [-1.1, 1.9, 5.7], [-.8, 1.0, .6], { d: .4 }); M.etiqueta(P(5, "especialista") - .1, P(5, "treze") - .05, "ESPECIALISTA EM ANÚNCIOS", "cinza"); M.etiqueta(P(5, "treze"), L(6) - .05, "13 EVENTOS RECOMENDADOS", "roxo"); M.emote(P(5, "treze"), L(6), esp, "🧐");
  // ===== 6–7: repetidos =====
  M.camera(L(6), [.1, 2.3, 7.6], [.6, 2.45, -.8], { d: .5 }); eu.gira(L(6), .5).faz(L(6), "aponta", "neutro").faz(P(6, "disparados"), "pensa", "neutro"); M.etiqueta(P(6, "repetiam"), L(7) - .05, "EVENTOS REPETIDOS", "vermelho"); esp.faz(L(6), "pensa", "neutro");
  M.camera(L(7), [-.2, 1.95, 6.0], [.35, 1.95, -.4], { d: .4 }); M.camera(P(7, "duas"), [.3, 2.4, 6.8], [.7, 2.5, -1.0], { d: .45 }); eu.gira(L(7), .1).faz(L(7), "ombros", "neutro").faz(P(7, "duas"), "susto", "susto"); M.etiqueta(P(7, "mesma"), L(8) - .05, "A MESMA AÇÃO 2 VEZES", "laranja"); M.emote(P(7, "duas"), L(8), eu, "😵");
  // ===== 8: compra sem valor =====
  M.camera(L(8), [-.6, 1.9, 5.2], [.7, 1.95, -.7], { d: .45 }); eu.gira(L(8), .45).faz(L(8), "segura", "neutro").faz(P(8, "valor"), "triste", "triste"); M.fala(P(8, "valor"), L(9) - .05, eu, "Quanto foi?", -1); M.etiqueta(P(8, "sem"), L(9) - .05, "SEM VALOR E SEM MOEDA", "vermelho"); M.som(P(8, "sem"), "tristeza", .6);
  // ===== 9: vamos levantar a cerca =====
  M.rebobina(L(9) - .1, .5); M.clarao(L(9)); [rb].forEach(o => M.some(o, L(9) + .05)); rvai(L(9), RX, RZ, .45);
  eu.vai(L(9), .9, 1.25, .8).gira(L(9), 1.2).gira(L(9) + .8, .6).faz(L(9) + .8, "aponta", "rindo");
  M.camera(L(9), [2.1, 1.55, 9.0], [2.15, 1.05, .2], { d: .7 }); M.etiqueta(P(9, "cerca"), L(10) - .05, "4 ESTACAS", "verde"); M.emote(P(9, "estacas"), L(10), eu, "💡");
  // as 4 estacas: perto → plano
  const perto = (i, t) => M.camera(t, [XS[i] - .55, 1.45, 4.5], [XS[i] - .05, 1.05, ZC], { d: .45 });
  const plano = li => M.camera(L(li), [2.1, 1.55, 9.0], [2.15, 1.05, .2], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(li); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .35).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 contagem
  perto(0, L(10)); eu.faz(L(10), "aponta", "feliz"); M.etiqueta(P(10, "abra") - .05, P(10, "procure") - .05, "GERENCIADOR DE EVENTOS", "azul"); M.etiqueta(P(10, "procure"), L(11) - .05, "AVISO COM OS DIAS", "rosa"); M.camera(P(10, "procure") + .1, [1.0, 2.6, 6.4], [1.6, 2.9, -1.6], { d: .5 });
  fecha(11, 0, "A CONTAGEM", "contagem");
  // 2 filtro do repetido
  perto(1, L(12)); eu.faz(L(12), "pensa", "neutro"); M.etiqueta(P(12, "compare"), P(12, "Se") - .05, "COMPARE COM OS SEUS", "azul"); M.etiqueta(P(12, "Se"), L(13) - .05, "JÁ EXISTE? NÃO ADICIONE", "vermelho"); M.camera(P(12, "Se"), [2.6, 1.3, 4.0], [2.25, 1.15, ZC], { d: .4 }); M.emote(P(12, "Se"), L(13), eu, "✋");
  fecha(13, 1, "FILTRO DO REPETIDO", "filtro", "repetido");
  // 3 bloqueio: o robô tenta passar e bate na cerca
  rvai(L(14) - .4, 5.2, -.2, -1.57, .05); M.pop(rb, L(14) - .3, { som: "vento" }); rvai(P(14, "controles"), 3.95, -.05, -1.57, .8); rvai(L(16) - .2, 5.6, -.8, -.6, .8); M.some(rb, L(16) + .7);
  perto(2, L(14)); eu.faz(L(14), "aponta", "bravo"); M.etiqueta(P(14, "entrou") - .1, P(14, "controles") - .05, "ENTROU ERRADO? EXCLUA", "vermelho"); M.camera(P(14, "controles"), [3.2, 1.8, 6.4], [3.45, 1.15, .1], { d: .45 }); M.etiqueta(P(14, "controles"), L(15) - .05, "CONTROLES DE EVENTOS", "roxo");
  M.som(tBateu + .15, "tum", .9); M.emote(tBateu + .1, L(15) + .5, { cab }, "🚫"); M.poeira(tBateu + .15, 3.6, .5, .1, "#ffffff", 8);
  fecha(15, 2, "O BLOQUEIO", "bloqueio");
  // 4 decisão
  perto(3, L(16)); eu.faz(L(16), "pensa", "neutro").faz(P(16, "Se", 1), "mostra", "feliz"); M.etiqueta(P(16, "código") - .1, P(16, "Se", 1) - .05, "SEM CÓDIGO? PODE AJUDAR", "verde"); M.camera(P(16, "Se", 1), [3.9, 1.7, 5.0], [3.4, 1.2, ZC], { d: .45 }); M.etiqueta(P(16, "configurou"), L(17) - .05, "JÁ CONFIGUROU? DESLIGUE", "laranja"); M.emote(P(16, "desligar") - .1, L(17), eu, "🤔");
  fecha(17, 3, "A DECISÃO", "decisão");
  // ===== 18: parabéns =====
  M.camera(L(18), [2.0, 2.3, 10.2], [2.25, 1.75, -.4], { d: .5 }); M.estouro(L(18) + .05, P(18, "contagem") + .1, "PROTEGIDO!", 330); M.som(L(18), "vitoria"); M.confete(L(18) + .05, 2.5, 2.2, .8, 90); M.confete(L(18) + .3, .8, 2.4, .8, 70); M.brilha(pixel, L(18) + .1, .9); M.selo(P(18, "contagem") + .1, L(19) - .05, "CERCA DO PIXEL", 452); M.destaca(18, "Parabéns");
  eu.gira(L(18), .25).faz(L(18), "comemora", "rindo"); [f1, f2, esp, f3].forEach((f, i) => f.faz(L(18) + i * .07, "comemora", "rindo")); M.brilha(quadro, L(18), .4); estacas.forEach((g, i) => M.brilha(g, L(18) + .2 + i * .1, .5));
  // ===== 19: manda para o amigo =====
  M.camera(L(19), [.0, 1.75, 5.4], [.9, 1.5, .4], { d: .45 }); f1.vai(L(19), 1.9, 1.3, .9).gira(L(19) + .9, -1.4).faz(L(19) + .9, "acena", "feliz"); eu.gira(L(19), .9).faz(L(19) + .1, "aponta", "rindo"); M.etiqueta(P(19, "amigo") - .1, L(20) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(19, "nunca"), L(20), f1, "😅"); M.destaca(19, "amigo");
  // ===== 20: CTA =====
  M.camera(L(20), [.9, 1.85, 7.0], [1.4, 1.7, .3]); eu.gira(L(20), .1).faz(L(20), "acena", "rindo"); M.etiqueta(P(20, "perfil") - .1, P(20, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(20, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(20, "salva"), M.dur, eu, "🔖"); M.destaca(20, "Segue", "salva"); M.assinatura(P(20, "perder"));
}
