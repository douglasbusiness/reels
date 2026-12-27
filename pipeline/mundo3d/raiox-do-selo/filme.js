// "Raio-x do criativo" — notícia: em vídeo de 22/12/2026, Adam Mosseri explicou o selo de IA do Instagram (BuzzInContent, 23/12):
// alguns apps guardam dentro do arquivo a informação de uso de IA; o Instagram lê e coloca o selo; dá para ver na hora de postar
// se o post vai ganhar o selo e, depois, de onde veio; o selo não pune; conteúdo realista de IA sem selo pode deixar de ser
// recomendado e quem repete pode perder a recomendação do perfil inteiro.
// Estilo Mundo 3D, cenário cidade, metáfora: máquina de raio-x de aeroporto montada peça por peça (esteira, túnel, tela, carimbo).
export const cenario = "cidade";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back, eo, lerp } = U;

  // ===== quadro =====
  const PEC = [["📁", "INFO DENTRO DO ARQUIVO", "#2f7df6", 5], ["🔍", "O INSTAGRAM LÊ", "#7a4df0", 7], ["👀", "PRÉVIA AO POSTAR", "#e0a800", 9], ["✅", "SELO NÃO PUNE", "#22b35e", 11]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#7a4df0", "#2f2a8a"], ["#5b6476", "#2b3040"], ["#5a1022", "#1f0710"], ["#1f6fd1", "#123f8a"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 4 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("SELO", w / 2, 100, 110); tx("DE IA?", w / 2, 220, 110, "#ffd21f"); emo("🤖", w / 2, 500, 230, ent(.15)); }
    if (e === 1) { tx("POSTOU…", w / 2, 110, 100); emo("📱", w / 2, 380, 220, ent(L(1) + .1)); const k = ent(P(1, "etiqueta") - .1); if (k > 0) { c.save(); c.translate(w / 2, 640); c.scale(k, k); c.fillStyle = "#ffffff"; M.rr(c, -230, -55, 460, 110, 55); c.fill(); c.fillStyle = "#14213d"; c.font = "900 44px Montserrat"; c.fillText("FEITO COM IA", 0, 4); c.restore(); } }
    if (e === 2) { tx("APAGOU!", w / 2, 110, 104, "#ff9aa8"); emo("🗑️", w / 2, 400, 220, ent(P(2, "apaga") - .1)); if (t > P(2, "perde")) emo("📉", w / 2 + 160, 640, 130, ent(P(2, "perde"))); }
    if (e === 3) { tx("DE ONDE", w / 2, 110, 104); tx("VEM O SELO?", w / 2, 220, 86, "#ffd21f"); emo("🎥", w / 2, 480, 220, ent(L(3) + .1)); }
    if (e === 4) { tx("RAIO-X DO CRIATIVO", w / 2, 80, 54); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 5) { emo("✅", w / 2, 190, 190, ent(L(14), .35)); if (!M.modoCapa) { tx("CONFERE", w / 2, 410, 120); tx("ANTES", w / 2, 530, 110, "#ffd21f"); } }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#7a4df0", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(1, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(0, { x: 5.9, z: -1.6, gira: -.8 }), f3 = M.figurante(3, { x: 5.4, z: -.4, gira: -.7 }), f4 = M.figurante(2, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = .9, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);
  const placaGrande = (s, cor, x, y, z, w = 1.3, h = .3, fundo = "#fff", tinta = "#14213d") => O.livre(g => { const p = M.placa(w, h, plaq(s, cor, fundo, tinta), 520); g.add(p); }, x, y, z);

  // ===== 0–3: o selo, apagou, a notícia =====
  const cel = O.livre(g => { M.add(M.caixa(.62, 1.1, .06, .06), "#14213d", 0, 0, 0, g); const p = M.placa(.56, 1.0, (c, w, h) => { const k = c.createLinearGradient(0, 0, 0, h); k.addColorStop(0, "#ff7a1a"); k.addColorStop(1, "#ee4b86"); c.fillStyle = k; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .22}px "Noto Color Emoji"`; c.fillText("🎬", w / 2, h * .42); c.fillStyle = "#fff"; M.rr(c, 14, h * .78, w - 28, h * .12, 20); c.fill(); c.fillStyle = "#14213d"; c.font = `900 ${h * .05}px Montserrat`; c.fillText("🤖 FEITO COM IA", w / 2, h * .845); }, 320); p.position.z = .035; g.add(p); }, XA, 1.25, ZA);
  M.pop(cel, P(1, "edita") - .1); M.some(cel, L(3));
  const lixo = O.livre(g => { M.add(M.cil(.28, .22, .6, 12), "#6b7280", 0, .3, 0, g); M.add(M.cil(.31, .31, .06, 12), "#4b5568", 0, .62, 0, g); }, XA + .75, 0, ZA + .1);
  M.pop(lixo, P(2, "apaga") - .2, { de: "cai" }); M.some(lixo, L(3) + .1);
  M.passo(t => { const k = eo(seg(t, P(2, "apaga"), P(2, "apaga") + .5)); if (t > P(2, "apaga") && t < L(3)) { cel.position.x = lerp(XA, XA + .75, k); cel.position.y = lerp(1.25, .5, k); cel.rotation.z = -k * 1.2; cel.scale.setScalar(1 - k * .6); } else if (t < P(2, "apaga")) { cel.position.set(XA, 1.25, ZA); cel.rotation.z = 0; cel.scale.setScalar(1); } });
  M.som(P(2, "apaga") + .45, "tum", .6);

  M.camera(0, [-1.0, 2.5, 9.4], [-.9, 2.05, .2]); M.selo(.03, P(0, "sem") - .05, "SELO DE IA", 215);
  eu.faz(0, "apontaE", "susto").faz(P(0, "sem"), "ombros", "neutro"); M.etiqueta(P(0, "sem") - .05, L(1) - .05, "SEM USAR IA", "roxo"); M.emote(P(0, "selo"), L(1), eu, "🤖"); M.destaca(0, "selo", "IA");
  M.camera(L(1), [-2.4, 1.9, 6.2], [-1.6, 1.25, ZA], { d: .45 }); eu.gira(L(1), -.9).faz(L(1), "mostra", "feliz").faz(P(1, "etiqueta"), "susto", "susto");
  M.etiqueta(P(1, "edita") - .1, P(1, "etiqueta") - .05, "EDITOU NUM APP", "azul"); M.etiqueta(P(1, "etiqueta"), L(2) - .05, "“FEITO COM IA”", "roxo"); M.emote(P(1, "etiqueta"), L(2), eu, "😳");
  M.camera(L(2), [-1.2, 2.0, 6.0], [-1.1, 1.0, ZA - .1], { d: .45, tremor: .04 }); eu.faz(L(2), "triste", "triste").faz(P(2, "apaga") - .1, "apontaE", "bravo").faz(P(2, "perde"), "triste", "triste");
  M.etiqueta(P(2, "castigado") - .2, P(2, "apaga") - .05, "“FUI CASTIGADO”", "cinza"); M.etiqueta(P(2, "apaga"), P(2, "perde") - .05, "APAGOU O POST", "vermelho"); M.etiqueta(P(2, "perde"), L(3) - .05, "PERDEU AS VISUALIZAÇÕES", "vermelho"); M.emote(P(2, "perde"), L(3), eu, "💸"); M.som(P(2, "perde"), "erro", .6);
  M.clarao(L(3)); M.camera(L(3), [-.6, 1.9, 6.0], [-.6, 1.8, -1.2], { d: .45 }); eu.gira(L(3), -.1).faz(L(3), "susto", "susto").faz(P(3, "Mosseri"), "mostra", "feliz");
  const jornal = placaGrande("📰 VÍDEO DE 22/12", "#7a4df0", -.6, 2.55, 1.1, 1.5, .34); M.pop(jornal, P(3, "dois") - .1); M.some(jornal, L(4));
  M.selo(P(3, "Mosseri") - .1, L(4) - .05, "CHEFE DO INSTAGRAM", 300); M.etiqueta(P(3, "explicou") - .1, L(4) - .05, "DE ONDE VEM O SELO", "roxo"); M.destaca(3, "vinte", "dois");

  // ===== a máquina de raio-x =====
  const X = 3.0, Z = .2;
  const piso = O.livre(g => { M.add(M.caixa(2.6, .08, 1.3, .03), "#8d98a6", 0, .04, 0, g); }, X, 0, Z); M.pop(piso, P(4, "raio-x") - .1, { de: "cai" });
  // 1 esteira
  const esteira = O.livre(g => { M.add(M.caixa(2.4, .38, .8, .04), "#4b5568", 0, .27, 0, g); M.add(M.caixa(2.44, .06, .72, .02), "#1f2430", 0, .49, 0, g); for (let i = 0; i < 9; i++) M.add(M.cil(.05, .05, .74, 8), "#c9d1dc", -1.1 + i * .275, .46, 0, g).rotation.x = 1.57; const p = M.placa(1.5, .24, plaq("📁 INFO DENTRO DO ARQUIVO", "#2f7df6"), 520); p.position.set(0, .27, .42); g.add(p); }, X, .08, Z);
  // 2 túnel
  const tunel = O.livre(g => { const cor = "#e9edf5"; M.add(M.caixa(1.1, .9, .12, .04), cor, 0, .45, -.42, g); M.add(M.caixa(.14, .9, .9, .04), cor, -.55, .45, 0, g); M.add(M.caixa(.14, .9, .9, .04), cor, .55, .45, 0, g); M.add(M.caixa(1.24, .16, .96, .04), "#7a4df0", 0, .95, 0, g); for (let i = 0; i < 6; i++) M.add(M.caixa(.12, .5, .02, .01), "#2b3040", -.33 + i * .13, .55, .44, g); const p = M.placa(1.3, .24, plaq("🔍 O INSTAGRAM LÊ", "#7a4df0"), 520); p.position.set(0, .7, .5); g.add(p); }, X, .5, Z);
  // 3 tela
  const tela = O.livre(g => { M.add(M.cil(.04, .04, .35, 6), "#2b3040", 0, .17, 0, g); M.add(M.caixa(1.0, .62, .07, .04), "#14213d", 0, .62, 0, g); const p = M.placa(.92, .54, (c, w, h) => { c.fillStyle = "#0b1730"; c.fillRect(0, 0, w, h); c.strokeStyle = "#3aa0ff"; c.lineWidth = 4; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, h * i / 8); c.lineTo(w, h * i / 8); c.stroke(); } c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .42}px "Noto Color Emoji"`; c.fillText("🎬", w * .3, h * .5); c.fillStyle = "#ffd21f"; c.font = `900 ${h * .16}px Montserrat`; c.fillText("SELO?", w * .7, h * .5); }, 400); p.position.set(0, .62, .04); g.add(p); const q = M.placa(1.1, .22, plaq("👀 PRÉVIA AO POSTAR", "#e0a800"), 520); q.position.set(0, 1.08, .05); g.add(q); }, X, 1.45, Z);
  // 4 carimbo
  const carimbo = O.livre(g => { const h = M.grupo(0, 0, 0, g); M.add(M.cil(.09, .09, .5, 8), "#8b5a2b", 0, .45, 0, h); M.add(M.bola(.14, 1), "#8b5a2b", 0, .72, 0, h); M.add(M.caixa(.6, .16, .4, .03), "#22b35e", 0, .12, 0, h); g.h = h; const p = M.placa(1.1, .22, plaq("✅ SELO NÃO PUNE", "#22b35e"), 520); p.position.set(0, 1.05, .1); g.add(p); }, X + .05, 2.75, Z);
  M.passo(t => { if (carimbo.h) { const u = (t * 1.4) % 1; carimbo.h.position.y = t > L(13) ? -Math.max(0, Math.sin(u * 6.28)) * .18 : 0; } });
  const PECAS = [[esteira, 5, 6, .5], [tunel, 7, 8, 1.4], [tela, 9, 10, 2.1], [carimbo, 11, 13, 3.0]];
  PECAS.forEach(([g, li, lf, y]) => { const t = L(li) + .12; M.pop(g, t, { de: "cai" }); M.poeira(t + .2, X, y, Z + .6, "#ffffff", 12); M.brilha(g, L(lf) + .05, .75); });
  M.som(L(13) + .1, "tcharam", .5);
  // mala/vídeo que passa na esteira no fim
  const mala = cartao("#ff7a1a", "🎬", "SEU CRIATIVO", X - 1.0, .9, Z); M.pop(mala, L(14) - .3);
  M.passo(t => { const u = seg(t, L(14), L(15)); if (t > L(14) - .3) mala.position.x = X - 1.0 + u * 2.0; });

  // ===== apoio =====
  const app = cartao("#2f7df6", "📲", "APP DE EDIÇÃO", XA - .3, 1.0); M.pop(app, P(5, "aplicativos") - .1); M.some(app, L(7));
  const arq = cartao("#7a4df0", "📁", "ARQUIVO", XA + .3, 1.0); M.pop(arq, P(5, "arquivo", 1) - .1); M.some(arq, L(7));
  const ia = cartao("#ee4b86", "🤖", "USOU IA", XA + .3, 1.65); M.pop(ia, P(5, "usaram") - .1); M.some(ia, L(7));
  const lupa = cartao("#7a4df0", "🔍", "LÊ O ARQUIVO", XA - .3, 1.0); M.pop(lupa, P(7, "lê") - .1); M.some(lupa, L(9));
  const selo = cartao("#ee4b86", "🏷️", "COLOCA O SELO", XA + .3, 1.0); M.pop(selo, P(7, "coloca") - .1); M.some(selo, L(9));
  const prev = cartao("#e0a800", "👀", "ANTES DE POSTAR", XA - .3, 1.0); M.pop(prev, P(9, "postar") - .2); M.some(prev, L(11));
  const orig = cartao("#2f7df6", "🧭", "DE ONDE VEIO", XA + .3, 1.0); M.pop(orig, P(9, "veio") - .3); M.some(orig, L(11));
  const nao = cartao("#22b35e", "🙅", "NÃO PUNE", XA - .3, 1.0); M.pop(nao, P(11, "punir") - .15); M.some(nao, L(13));
  const semRec = cartao("#ee3148", "📉", "SEM RECOMENDAÇÃO", XA + .3, 1.0); M.pop(semRec, P(11, "recomendado") - .2); M.some(semRec, L(13));
  const perfil = cartao("#ee3148", "👤", "PERFIL INTEIRO", XA, 1.65); M.pop(perfil, P(12, "perfil") - .15); M.some(perfil, L(13));

  // ===== 4: vamos montar =====
  M.camera(L(4), [1.6, 2.3, 8.8], [2.1, 2.0, -.5], { d: .5 }); eu.vai(L(4), 1.25, 1.7, .9).gira(L(4), 1.2).gira(L(4) + .9, .55).faz(L(4) + .85, "aponta", "rindo");
  M.etiqueta(P(4, "raio-x") - .1, P(4, "quatro") - .05, "RAIO-X DO CRIATIVO", "roxo"); M.etiqueta(P(4, "quatro"), L(5) - .05, "4 PEÇAS", "amarelo"); M.emote(P(4, "raio-x"), L(5), eu, "🔍");
  const plano = t => M.camera(t, [2.4, 2.4, 9.6], [2.5, 1.9, .3], { d: .5 });
  const perto = (y, t) => M.camera(t, [X + .2, y + .1, 5.3], [X, y - .35, Z], { d: .45 });
  const apoio = (t, y = .9, dz = 5.4) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { d: .45 });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), .4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 esteira
  perto(.5, L(5)); eu.faz(L(5), "aponta", "neutro"); apoio(P(5, "aplicativos") - .2, 1.2, 5.0);
  M.etiqueta(P(5, "aplicativos") - .1, P(5, "informação") - .05, "APPS DE EDIÇÃO", "azul"); M.etiqueta(P(5, "informação") - .05, P(5, "às") - .05, "GUARDAM QUE USARAM IA", "roxo"); M.etiqueta(P(5, "às"), L(6) - .05, "ÀS VEZES SEM VOCÊ SABER", "cinza"); M.emote(P(5, "saber") - .2, L(6), eu, "🤷");
  fecha(6, 0, "A ESTEIRA", "esteira");
  // 2 túnel
  perto(1.3, L(7)); eu.faz(L(7), "pensa", "neutro"); apoio(P(7, "lê") - .1, 1.1, 5.0);
  M.etiqueta(P(7, "lê") - .1, P(7, "coloca") - .05, "O INSTAGRAM LÊ O ARQUIVO", "roxo"); M.etiqueta(P(7, "coloca"), L(8) - .05, "E COLOCA O SELO", "rosa"); M.emote(P(7, "coloca"), L(8), eu, "🏷️");
  fecha(8, 1, "O TÚNEL", "túnel");
  // 3 tela
  perto(2.1, L(9)); eu.faz(L(9), "mostra", "neutro"); apoio(P(9, "postar") - .3, 1.0, 5.0);
  M.etiqueta(P(9, "agora") - .1, P(9, "depois") - .05, "VÊ NA HORA DE POSTAR", "amarelo"); M.etiqueta(P(9, "depois"), L(10) - .05, "E DE ONDE O SELO VEIO", "azul"); M.emote(P(9, "postar"), L(10), eu, "👀");
  fecha(10, 0, "A TELA", "tela");
  // 4 carimbo
  perto(3.0, L(11)); eu.faz(L(11), "cruza", "neutro").faz(P(11, "contrário"), "susto", "susto"); apoio(P(11, "punir") - .3, 1.1, 5.0);
  M.etiqueta(P(11, "selo") - .1, P(11, "problema") - .05, "O SELO NÃO PUNE", "verde"); M.etiqueta(P(11, "problema"), P(11, "recomendado") - .1, "IA REALISTA SEM SELO", "vermelho"); M.etiqueta(P(11, "recomendado") - .1, L(12) - .05, "PODE PERDER RECOMENDAÇÃO", "vermelho"); M.emote(P(11, "contrário"), L(12), eu, "⚠️"); M.destaca(11, "sem");
  M.camera(L(12), [XA + .2, 1.9, ZA + 4.6], [XA, 1.4, ZA], { d: .45, tremor: .03 }); eu.faz(L(12), "apontaE", "bravo"); M.etiqueta(P(12, "repete") - .1, L(13) - .05, "PERFIL INTEIRO SEM RECOMENDAÇÃO", "vermelho"); M.som(P(12, "perfil"), "erro", .6); M.destaca(12, "perfil", "inteiro");
  fecha(13, 1, "O CARIMBO", "carimbo");
  // ===== 14: parabéns =====
  M.camera(L(14), [2.0, 2.6, 11.0], [2.2, 2.0, -.4], { d: .5 }); M.estouro(L(14) + .05, P(14, "raio-x") + .1, "LIBERADO!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 4.2, .6, 90); M.confete(L(14) + .3, .3, 2.6, .8, 70);
  M.selo(P(14, "mostra"), L(15) - .05, "RAIO-X MONTADO", 452); M.destaca(14, "Parabéns", "selo");
  f3.vai(L(14) - .3, 4.8, 1.4, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); PECAS.forEach(([g], i) => M.brilha(g, L(14) + .2 + i * .08, .5));
  // ===== 15: amigo =====
  M.camera(L(15), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(15) - .4, -.5, 1.4, .6).gira(L(15), .9).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM ANUNCIA", "verde"); M.emote(P(15, "olhar"), L(16), eu, "😅"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.gira(L(16), .1).faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva");  M.assinatura(P(16, "perder"));
}
