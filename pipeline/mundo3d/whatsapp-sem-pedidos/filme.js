// "WhatsApp sem a aba de pedidos" — notícia (manhã de 30/12/2026).
// Fontes: Aspa Chat (23/11/2026, citando a Central de Ajuda do WhatsApp) e Power Ads (27/12/2026): desde 15/11/2026 o WhatsApp
// tira do app WhatsApp Business a aba Pedidos, criar pedidos, aceitar/recusar carrinho, status/rastreio pelos botões e cobranças
// diretas; quem tinha pedido aceito e ativo em 15/11 podia usar só até 28/12/2026 para concluir. Ficam catálogo, coleções e perfil;
// o cliente ainda manda carrinho e a confirmação vai no chat. O aviso não muda os anúncios que abrem o WhatsApp.
// Estilo Mundo 3D, cenário cidade, metáfora: balcão de pedidos montado peça por peça (caderno, celular, prateleira de respostas, placa).
export const cenario = "cidade";
export function montar(M) {
  const { L, F, P, U, obj: O } = M, { seg, back } = U;

  // ===== quadro =====
  const PEC = [["📒", "UM LUGAR PARA ANOTAR", "#7a4df0", 5], ["✅", "CONFIRMA NO CHAT", "#2f7df6", 7], ["💬", "RESPOSTAS PRONTAS", "#22b35e", 9], ["📣", "DE QUAL ANÚNCIO VEIO", "#ff7a1a", 11]];
  const est = t => { let e = 0; [L(1), L(2), L(3), L(4), L(14)].forEach((x, i) => { if (t >= x) e = i + 1; }); return e; };
  const desenha = (c, w, h, t) => {
    const e = est(t), cs = [["#5a1022", "#1f0710"], ["#0f7b5e", "#0b4a3c"], ["#5a1022", "#1f0710"], ["#5b6476", "#2b3040"], ["#f6f8fc", "#dde6f4"], ["#0f9a5e", "#0d5f7d"]][e];
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle";
    const tinta = e === 4 ? "#14213d" : "#fff";
    const tx = (s, x, y, f, cor = tinta, max = w - 60, al = "center") => { c.textAlign = al; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > max) c.font = `900 ${--f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); c.textAlign = "center"; };
    const emo = (s, x, y, f, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
    const ent = (x, d = .3) => back(seg(t, x, x + d));
    if (e === 0) { tx("ABA DE PEDIDOS", w / 2, h * .1, 80); emo("📦", w / 2, h * .82, 150, ent(.2)); tx("ACABOU", w / 2, h * .56, 120, "#ffd21f"); }
    if (e === 1) { tx("DESDE", w / 2, h * .1, 100); emo("🧰", w / 2, h * .82, 150, ent(L(1) + .1)); tx("15/11", w / 2, h * .56, 130, "#ffd21f"); }
    if (e === 2) { tx("28/12", w / 2, h * .1, 120, "#ff9aa8"); emo("⏰", w / 2, h * .82, 150, ent(L(2) + .1)); tx("FIM DO PRAZO", w / 2, h * .56, 84, "#ff9aa8"); }
    if (e === 3) { tx("SEM CONTROLE", w / 2, h * .1, 100, "#ffd21f"); emo("🌀", w / 2, h * .56, 190, ent(L(3) + .1)); }
    if (e === 4) { tx("BALCÃO DE PEDIDOS", w / 2, 80, 56); PEC.forEach(([em, s, cor, li], i) => { const y = 150 + i * 160, k = back(seg(t, L(li) + .1, L(li) + .4)); c.fillStyle = "#fff"; c.strokeStyle = k > 0 ? cor : "#b9c5d8"; c.lineWidth = 7; M.rr(c, 36, y, w - 72, 130, 18); c.fill(); c.stroke();
      if (k > 0) { c.save(); c.translate(98, y + 65); c.scale(k, k); c.fillStyle = cor; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-15, 1); c.lineTo(-4, 13); c.lineTo(16, -12); c.stroke(); c.restore(); tx(em + " " + s, 152, y + 68, 44, "#14213d", w - 210, "left"); } else tx(i + 1 + "", 98, y + 68, 50, "#b9c5d8"); }); }
    if (e === 5) { if (!M.modoCapa) { tx("🧾 NENHUM", w / 2, 110, 100); tx("PEDIDO PERDIDO", w / 2, 225, 84, "#ffd21f"); } else emo("🧾", w / 2, 190, 170, 1); }
  };
  const quadro = O.quadro({ x: -.5, z: -3.0, w: 2.1, h: 2.95, base: 1.45, cor: "#22b35e", desenha });

  // ===== elenco =====
  const eu = M.protagonista({ x: -.6, z: .4, gira: -.3 });
  const f1 = M.figurante(2, { x: -4.6, z: 1.0, gira: 1.2 }), f2 = M.figurante(4, { x: 6.6, z: -1.6, gira: -.8 }), f3 = M.figurante(0, { x: 6.2, z: -.2, gira: -.7 }), f4 = M.figurante(3, { x: -3.4, z: -2.2, gira: .6 });
  [f1, f2, f3, f4].forEach(f => f.faz(-1, "parado", "neutro"));

  const XA = -1.6, ZA = 1.3;
  const plaq = (s, cor, fundo = "#fff", tinta = "#14213d") => (c, W, H) => { c.fillStyle = fundo; M.rr(c, 3, 3, W - 6, H - 6, 14); c.fill(); c.strokeStyle = cor; c.lineWidth = 7; c.stroke(); c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; let f = H * .5; c.font = `900 ${f}px Montserrat`; while (c.measureText(s).width > W - 24) c.font = `900 ${--f}px Montserrat`; c.fillText(s, W / 2, H * .55); };
  const cartao = (cor, em, rotulo, x, y = 1.0, z = ZA) => O.livre(g => { M.add(M.caixa(.4, .54, .04, .03), "#fff", 0, 0, 0, g); const p = M.placa(.36, .5, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${h * .36}px "Noto Color Emoji"`; c.fillText(em, w / 2, h * .42); c.fillStyle = "#fff"; let f = h * .12; c.font = `900 ${f}px Montserrat`; while (c.measureText(rotulo).width > w - 12) c.font = `900 ${--f}px Montserrat`; c.fillText(rotulo, w / 2, h * .84); }, 260); p.position.z = .025; g.add(p); }, x, y, z);

  // ===== 0–3: a notícia =====
  const wpp = cartao("#22b35e", "💬", "WHATSAPP", XA - .3, 1.0), sem = cartao("#ee3148", "🚫", "SEM PEDIDOS", XA + .3, 1.0);
  M.pop(wpp, P(0, "whatsapp") - .1); M.pop(sem, P(0, "acabou") - .1); [wpp, sem].forEach(g => M.some(g, L(1) + .05)); M.som(P(0, "acabou"), "erro", .5);
  const d15 = cartao("#2f7df6", "⏳", "DESDE 15/11", XA, 1.0); M.pop(d15, P(1, "quinze") - .1); M.some(d15, L(2) + .05);
  const d28 = cartao("#ee3148", "⏰", "28/12: FIM DO PRAZO", XA - .3, 1.0), abe = cartao("#5b6476", "📦", "PEDIDOS ABERTOS", XA + .3, 1.0);
  M.pop(d28, P(2, "vinte") - .1); M.pop(abe, P(2, "pedidos") - .1); [d28, abe].forEach(g => M.some(g, L(3) + .05));
  const nuv = O.nuvem({ x: -.6, y: 2.45, z: .5, e: .7 }); M.pop(nuv, L(3), { som: "trovao" }); M.some(nuv, L(4) + .2, { som: "pop" });

  M.camera(0, [-1.0, 2.4, 9.2], [-.9, 2.05, .2]); M.selo(.03, P(0, "acabou") + .2, "ABA DE PEDIDOS ACABOU", 215);
  eu.faz(0, "apontaE", "neutro").faz(P(0, "acabou"), "susto", "susto").faz(P(0, "sumir"), "ombros", "triste");
  M.etiqueta(P(0, "vende") - .05, P(0, "aba") - .05, "VENDE PELO WHATSAPP?", "verde"); M.etiqueta(P(0, "aba"), L(1) - .05, "A VENDA PODE SUMIR DO CONTROLE", "vermelho"); M.emote(P(0, "acabou"), L(1), eu, "😱"); M.destaca(0, "acabou", "controle");
  M.camera(L(1), [-1.3, 2.3, 8.0], [-1.0, 1.9, ZA - .6], { d: .45 }); eu.faz(L(1), "pensa", "neutro"); M.etiqueta(P(1, "quinze") - .2, L(2) - .05, "WHATSAPP TIRANDO AS FERRAMENTAS", "azul"); M.emote(P(1, "tirando") - .2, L(2), eu, "🧰"); M.destaca(1, "quinze", "novembro");
  M.camera(L(2), [-.6, 2.3, 6.6], [-.6, 2.1, 0], { d: .45 }); eu.faz(L(2), "susto", "susto").faz(P(2, "prazo"), "ombros", "triste");
  M.etiqueta(L(2) + .05, P(2, "prazo") - .2, "28 DE DEZEMBRO", "vermelho"); M.etiqueta(P(2, "prazo") - .2, L(3) - .05, "ACABOU O PRAZO DOS PEDIDOS ABERTOS", "vermelho"); M.destaca(2, "vinte", "oito", "dezembro");
  M.camera(L(3), [-.4, 1.8, 5.4], [-.5, 1.7, .2], { d: .4, tremor: .04 }); eu.faz(L(3), "triste", "triste"); M.som(L(3), "tristeza", .6);
  M.etiqueta(P(3, "pedido") - .2, P(3, "você") - .05, "PEDIDO PERDIDO NA CONVERSA", "vermelho"); M.etiqueta(P(3, "você"), L(4) - .05, "QUAL ANÚNCIO VENDEU?", "vermelho"); M.emote(P(3, "qual") - .2, L(4), eu, "❓"); M.destaca(3, "some", "anúncio");

  // ===== o balcão =====
  const X = 2.7, Z = .4, PX = -1.32;
  const piso = O.livre(g => { const a = M.add(M.caixa(3.4, .06, 2.0, .02), "#8d98a6", 0, .03, 0, g); a.castShadow = false; }, X - .5, 0, Z); M.pop(piso, P(4, "balcão") - .1);
  const bal = M.grupo(X, 0, Z);
  const peca = f => { const g = M.grupo(0, 0, 0, bal); f(g); return g; };
  const etq = (g, s, cor, y) => { const q = M.placa(1.05, .26, plaq(s, cor), 460); q.position.set(PX, y, .1); g.add(q); };
  // 0 balcão (corpo) + coluna das placas
  const corpo = peca(g => { M.add(M.caixa(2.0, 1.0, .8, .05), "#b5773f", 0, .5, 0, g); M.add(M.caixa(2.12, .08, .92, .03), "#e8c79a", 0, 1.04, 0, g);
    [-.6, 0, .6].forEach(x => M.add(M.caixa(.5, .7, .02, .02), "#9a6232", x, .5, .41, g));
    const q = M.placa(1.2, .24, plaq("🏪 PEDIDOS", "#22b35e"), 440); q.position.set(0, .62, .43); g.add(q);
    M.add(M.caixa(.08, 2.9, .08, .02), "#6b7280", PX - .58, 1.45, .05, g); });
  M.pop(corpo, P(4, "balcão") + .05, { de: "cai" }); M.poeira(P(4, "balcão") + .25, X, .2, Z + .6, "#ffffff", 14);
  // 1 caderno (planilha) em pé no balcão
  const caderno = peca(g => { const pr = M.add(M.caixa(.7, .56, .05, .03), "#7a4df0", -.45, 1.38, .05, g); pr.rotation.x = -.18;
    const p = M.placa(.62, .48, (c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.fillStyle = "#7a4df0"; c.fillRect(0, 0, w, h * .2); c.fillStyle = "#fff"; c.font = `900 ${h * .12}px Montserrat`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("PEDIDOS", w / 2, h * .1);
      c.strokeStyle = "#c9d3e3"; c.lineWidth = 3; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(0, h * (.2 + i * .16)); c.lineTo(w, h * (.2 + i * .16)); c.stroke(); } [.35, .7].forEach(x => { c.beginPath(); c.moveTo(w * x, h * .2); c.lineTo(w * x, h); c.stroke(); });
      c.font = `${h * .1}px "Noto Color Emoji"`; ["✅", "💰", "📦", "✅"].forEach((s, i) => c.fillText(s, w * .85, h * (.28 + i * .16))); }, 300);
    p.position.set(-.45, 1.385, .085); p.rotation.x = -.18; g.add(p); etq(g, "📒 UM LUGAR PARA ANOTAR", "#7a4df0", 2.75); });
  // 2 celular com o carrinho confirmado
  const cel = peca(g => { M.add(M.caixa(.42, .8, .06, .05), "#1f2430", .45, 1.48, .1, g);
    const p = M.placa(.36, .7, (c, w, h) => { c.fillStyle = "#e9f7ee"; c.fillRect(0, 0, w, h); c.fillStyle = "#0f7b5e"; c.fillRect(0, 0, w, h * .12); const b = (s, y, cor, dx) => { c.fillStyle = cor; M.rr(c, w * (.08 + dx), h * y, w * .76, h * .14, 12); c.fill(); c.fillStyle = "#14213d"; let f = h * .05; c.font = `900 ${f}px Montserrat`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, w * (.46 + dx), h * (y + .075)); };
      b("🛒 CARRINHO", .2, "#ffffff", 0); b("ITENS + PREÇO", .4, "#d8f5c8", .08); b("✅ CONFIRMO", .62, "#ffffff", 0); }, 300);
    p.position.set(.45, 1.48, .135); g.add(p); etq(g, "✅ CONFIRMA NO CHAT", "#2f7df6", 2.4); });
  // 3 prateleira com as respostas prontas
  const prat = peca(g => { [-.95, .95].forEach(x => M.add(M.caixa(.07, 2.3, .07, .02), "#6b4a2b", x, 2.2, -.3, g)); M.add(M.caixa(2.0, .07, .3, .02), "#9a6232", 0, 2.25, -.25, g);
    [["✅", "#22b35e"], ["💰", "#e0a800"], ["📦", "#2f7df6"], ["❌", "#ee3148"]].forEach(([em, cor], i) => { const q = M.placa(.4, .34, (c, w, h) => { c.fillStyle = cor; M.rr(c, 2, 2, w - 4, h - 4, 12); c.fill(); c.font = `${h * .55}px "Noto Color Emoji"`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(em, w / 2, h * .54); }, 220); q.position.set(-.72 + i * .48, 2.47, -.12); g.add(q); });
    etq(g, "💬 RESPOSTAS PRONTAS", "#22b35e", 2.05); });
  // 4 placa da origem (pendurada no alto)
  let pend; const placaO = peca(g => { [-.95, .95].forEach(x => M.add(M.caixa(.07, .9, .07, .02), "#6b4a2b", x, 3.75, -.3, g)); M.add(M.caixa(2.05, .07, .07, .02), "#6b4a2b", 0, 4.2, -.3, g);
    pend = M.grupo(0, 4.2, -.25, g); [-.5, .5].forEach(x => M.add(M.cil(.012, .012, .35, 4), "#2b3040", x, -.17, 0, pend)); M.add(M.caixa(1.5, .42, .05, .04), "#ff7a1a", 0, -.55, 0, pend);
    const q = M.placa(1.4, .34, plaq("📣 VEIO DO ANÚNCIO", "#ff7a1a"), 460); q.position.set(0, -.55, .03); pend.add(q); etq(g, "📣 DE QUAL ANÚNCIO VEIO", "#ff7a1a", 1.7); });
  M.passo(t => { if (pend) pend.rotation.z = Math.sin(t * 2.2) * .05; });
  M.pop(caderno, L(5) + .12, { de: "cai" }); M.som(L(5) + .12, "tum", .6); M.brilha(caderno, L(6) + .05, .75);
  M.pop(cel, L(7) + .12); M.som(L(7) + .12, "pop", .6); M.brilha(cel, L(8) + .05, .75);
  M.pop(prat, L(9) + .12, { de: "cai" }); M.brilha(prat, L(10) + .05, .75);
  M.pop(placaO, L(11) + .12, { de: "cai" }); M.som(L(11) + .5, "moeda", .5); M.brilha(placaO, L(12) + .05, .75);
  M.som(L(12) + .1, "tcharam", .5);
  const PECAS = [corpo, caderno, cel, prat, placaO];

  // ===== apoio =====
  const um = cartao("#7a4df0", "📒", "1 LUGAR SÓ", XA - .3, 1.0), pl = cartao("#22b35e", "📊", "PLANILHA", XA + .3, 1.0);
  M.pop(um, P(5, "lugar") - .1); M.pop(pl, P(5, "planilha") - .2); [um, pl].forEach(g => M.some(g, L(7)));
  const car = cartao("#2f7df6", "🛒", "CARRINHO", XA - .3, 1.0), cf = cartao("#22b35e", "✅", "CONFIRMA NO CHAT", XA + .3, 1.0);
  M.pop(car, P(7, "carrinho") - .1); M.pop(cf, P(7, "confirma") - .1); [car, cf].forEach(g => M.some(g, L(9)));
  const r1 = cartao("#22b35e", "✅", "CONFIRMADO", XA - .3, 1.0), r2 = cartao("#e0a800", "💰", "RECEBIDO", XA + .3, 1.0);
  M.pop(r1, P(9, "confirmado") - .1); M.pop(r2, P(9, "recebido") - .1); [r1, r2].forEach(g => M.some(g, P(9, "enviado") - .1));
  const r3 = cartao("#2f7df6", "📦", "ENVIADO", XA - .3, 1.0), r4 = cartao("#ee3148", "❌", "CANCELADO", XA + .3, 1.0);
  M.pop(r3, P(9, "enviado") - .05); M.pop(r4, P(9, "cancelado") - .1); [r3, r4].forEach(g => M.some(g, L(11)));
  const qa = cartao("#ff7a1a", "📣", "QUAL ANÚNCIO?", XA - .3, 1.0), cv = cartao("#5b6476", "💬", "CONVERSA NÃO É VENDA", XA + .3, 1.0);
  M.pop(qa, P(11, "anúncio") - .1); M.pop(cv, P(11, "conversa") - .1); [qa, cv].forEach(g => M.some(g, L(13)));
  const cat = cartao("#22b35e", "🛍️", "CATÁLOGO FICA", XA - .3, 1.0), an = cartao("#2f7df6", "📣", "ANÚNCIO SEGUE IGUAL", XA + .3, 1.0);
  M.pop(cat, P(13, "catálogo") - .1); M.pop(an, P(13, "anúncios") - .1); [cat, an].forEach(g => M.some(g, L(14)));

  // ===== 4: vamos montar =====
  M.camera(L(4), [3.0, 2.4, 9.4], [3.0, 1.3, .6], { d: .5 }); eu.vai(L(4), 4.1, 1.9, .9).gira(L(4), 1.2).gira(L(4) + .9, -.5).faz(L(4) + .85, "apontaE", "rindo");
  M.etiqueta(P(4, "balcão") - .1, P(4, "quatro") - .05, "O BALCÃO DE PEDIDOS", "verde"); M.etiqueta(P(4, "quatro"), L(5) - .05, "4 PEÇAS", "amarelo"); M.emote(P(4, "balcão"), L(5), eu, "🏪");
  const plano = t => M.camera(t, [2.9, 2.8, 11.6], [2.9, 2.0, .3], { d: .5 });
  let lado = 1; const perto = (t, y) => { lado = -lado; M.camera(t, [X - .62 + lado * .5, y + .5, Z + 9.8], [X - .62, y, Z], { d: .45 }); };
  const apoio = (t, y = 1.0, dz = 3.4) => M.camera(t, [XA, y + .55, ZA + dz], [XA, y, ZA], { corta: true });
  const fecha = (li, i, s, ...pal) => { plano(L(li)); M.selo(L(li) + .2, F(li) + .24, s, 452); M.destaca(li, ...pal); eu.gira(L(li), -.4).faz(L(li) + .05, i % 2 ? "comemora" : "mostra", "rindo"); };
  // 1 caderno
  perto(L(5), 1.9); eu.faz(L(5), "apontaE", "neutro"); apoio(P(5, "lugar") - .2);
  M.etiqueta(P(5, "caderno") - .1, P(5, "lugar") - .1, "O CADERNO", "roxo", 200); M.etiqueta(P(5, "lugar") - .1, L(6) - .05, "UM LUGAR SÓ PARA CADA PEDIDO", "roxo", 200); M.emote(P(5, "planilha") - .2, L(6), eu, "📊"); M.destaca(5, "lugar", "planilha");
  fecha(6, 0, "O REGISTRO", "registro");
  // 2 confirmação
  perto(L(7), 1.7); eu.faz(L(7), "apontaE", "neutro"); apoio(P(7, "carrinho") - .3);
  M.etiqueta(P(7, "cliente") - .1, P(7, "confirma") - .1, "O CLIENTE AINDA MANDA O CARRINHO", "azul", 200); M.etiqueta(P(7, "confirma") - .1, L(8) - .05, "ITENS, PREÇO, ENTREGA E PAGAMENTO", "azul", 200); M.emote(P(7, "confirma") - .2, L(8), eu, "✅"); M.destaca(7, "confirma", "chat");
  fecha(8, 1, "A CONFIRMAÇÃO", "confirmação");
  // 3 respostas prontas
  perto(L(9), 2.3); eu.faz(L(9), "mostra", "neutro"); apoio(P(9, "confirmado") - .3);
  M.etiqueta(P(9, "respostas") - .1, P(9, "confirmado") - .1, "SALVE AS RESPOSTAS PRONTAS", "verde", 200); M.etiqueta(P(9, "confirmado") - .1, L(10) - .05, "CONFIRMADO, PAGO, ENVIADO, CANCELADO", "verde", 200); M.emote(P(9, "cancelado") - .2, L(10), eu, "💬"); M.destaca(9, "prontas");
  fecha(10, 0, "O STATUS", "status");
  // 4 origem
  perto(L(11), 2.9); eu.faz(L(11), "pensa", "neutro"); apoio(P(11, "anúncio") - .2);
  M.etiqueta(P(11, "etiqueta") - .1, P(11, "porque") - .1, "ANOTE DE QUAL ANÚNCIO VEIO", "laranja", 200); M.etiqueta(P(11, "porque") - .1, L(12) - .05, "O GERENCIADOR MOSTRA A CONVERSA", "vermelho", 200); M.emote(P(11, "conversa") - .2, L(12), eu, "🕵️"); M.destaca(11, "anúncio", "venda");
  fecha(12, 1, "A ORIGEM", "origem");
  // 13: o que continua
  M.camera(L(13), [-1.3, 2.0, 6.6], [-1.2, 1.4, ZA - .4], { d: .45 }); eu.vai(L(13) - .3, -.6, 1.0, .8).gira(L(13) + .5, -.3).faz(L(13) + .3, "mostra", "feliz").faz(P(13, "aviso"), "aponta", "feliz");
  M.etiqueta(P(13, "catálogo") - .1, P(13, "aviso") - .1, "CATÁLOGO E PERFIL CONTINUAM", "verde"); M.etiqueta(P(13, "aviso") - .1, L(14) - .05, "ANÚNCIO QUE ABRE O WHATSAPP: SEM MUDANÇA", "azul"); M.emote(P(13, "aviso"), L(14), eu, "👍"); M.destaca(13, "continuam");
  // ===== 14: parabéns =====
  M.camera(L(14), [2.2, 3.0, 11.8], [2.3, 2.2, -.2], { d: .5 }); M.estouro(L(14) + .05, P(14, "balcão") + .1, "PRONTO!", 330); M.som(L(14), "vitoria"); M.confete(L(14) + .05, X, 4.2, .6, 90); M.confete(L(14) + .3, .3, 2.6, .8, 70);
  M.selo(P(14, "balcão") - .2, L(15) - .05, "BALCÃO MONTADO", 452); M.destaca(14, "Parabéns", "pedido");
  f3.vai(L(14) - .3, 5.4, 1.6, .9).gira(L(14) + .6, -1.2); f4.vai(L(14) - .2, -1.6, .6, 1.0).gira(L(14) + .8, .5);
  eu.vai(L(14) - .3, .7, 1.6, .7).gira(L(14), .2).faz(L(14), "comemora", "rindo"); [f1, f2, f3, f4].forEach((f, i) => f.faz(L(14) + .8 + i * .07, "comemora", "rindo")); M.brilha(quadro, L(14), .4); PECAS.forEach((g, i) => M.brilha(g, L(14) + .2 + i * .08, .5));
  // ===== 15: amigo =====
  M.camera(L(15), [-.5, 1.85, 6.4], [-.5, 1.8, .8], { d: .45 }); eu.vai(L(15) - .4, -.5, 1.4, .6).gira(L(15), .1).faz(L(15) + .1, "aponta", "rindo"); M.etiqueta(P(15, "amigo") - .1, L(16) - .05, "MANDA PARA QUEM VENDE NO WHATSAPP", "verde"); M.emote(P(15, "vende") - .2, L(16), eu, "📲"); M.destaca(15, "amigo");
  // ===== 16: CTA =====
  M.camera(L(16), [-.1, 2.0, 7.4], [-.3, 1.9, .8]); eu.faz(L(16), "acena", "rindo"); M.etiqueta(P(16, "perfil") - .1, P(16, "salva") - .06, "SEGUE O PERFIL", "azul"); M.etiqueta(P(16, "salva"), M.dur, "SALVA ESSE VÍDEO", "amarelo"); M.emote(P(16, "salva"), M.dur, eu, "🔖"); M.destaca(16, "Segue", "salva"); M.assinatura(P(16, "perder"));
}
