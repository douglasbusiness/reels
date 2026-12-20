// ESTILO "CURIOSO" — camadas extras do motor Mundo 3D para os Shorts do canal Emily Castro.
// Copia a TÉCNICA de edição do vídeo de referência "O que fazer se alguém te seguir à noite" (canal O cria curioso),
// analisado quadro a quadro em 20/12/2026 (ver GUIA-YOUTUBE.md). Não copia personagem, marca nem roteiro.
// Uso no filme.js:  import { curioso } from "/curioso.js";   const C = curioso(M);   (logo no começo de montar)
export function curioso(M) {
  const c = M.ctx, { texto, rr, cabe, vida, topo, W, H } = M.aux, { seg, back, eo, clamp, rnd } = M.U;
  const limpa = w => w.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
  const C = {};

  // ---------- 1. LEGENDA em blocos de 2–4 palavras, no MEIO da tela (50%) ----------
  // As palavras do bloco vão aparecendo; a palavra falada agora fica branca e as anteriores, cinza-claro.
  // Fonte média (sem contorno grosso), sombra leve. Bloco quebra em pontuação ou a cada 4 palavras.
  const blocos = []; M.tempos.linhas.forEach((l, i) => { let b = []; l.palavras.forEach((p, j) => { b.push(p); if (b.length >= 4 || /[.,;:!?]$/.test(p.w) || j === l.palavras.length - 1) { blocos.push({ i, ps: b }); b = []; } }); });
  let yLeg = H * .5; C.alturaLegenda = y => yLeg = y;
  const dest = new Set(); C.destaca = (linha, ...ps) => ps.forEach(p => dest.add(linha + ":" + limpa(p)));
  const tags = [];
  M.legendaFn = t => { tags.forEach(f => { c.save(); f(t); c.restore(); });
    let b = null; for (const q of blocos) if (t >= q.ps[0].s - .03) b = q; if (!b || t > M.tempos.linhas.at(-1).fim + .4) return;
    if (t > b.ps.at(-1).e + .7) return;
    const vis = b.ps.filter(p => t >= p.s - .03); const ws = vis.map(p => p.w.replace(/^["“]/, "").replace(/["”]$/, ""));
    let f = 62; c.font = `800 ${f}px Montserrat`; const tot = () => c.measureText(ws.join(" ")).width; while (tot() > W * .84 && f > 40) { f -= 2; c.font = `800 ${f}px Montserrat`; }
    let x = W / 2 - tot() / 2; c.textBaseline = "middle"; c.textAlign = "left";
    vis.forEach((p, k) => { const s = ws[k] + (k < ws.length - 1 ? " " : ""), atual = k === vis.length - 1 && t < p.e + .15; const pop = atual ? .92 + .08 * eo(seg(t, p.s - .03, p.s + .08)) : 1;
      c.save(); c.translate(x, yLeg); c.scale(pop, pop); c.shadowColor = "rgba(0,0,0,.75)"; c.shadowBlur = 12; c.shadowOffsetY = 3;
      texto(s, 0, 0, f, dest.has(p.i + ":" + limpa(p.w)) ? "#ffd21f" : atual ? "#ffffff" : "rgba(235,235,240,.78)", "rgba(0,0,0,.55)", f * .08); c.restore(); x += c.measureText(s).width; });
  };

  // ---------- 2. TAG (pílula) no topo, a 20% da altura ----------
  // tipo: "erro" (vermelho, termina com ✗), "certo" (verde, ✓), "fato" (amarelo, números/dados), "info" (branco).
  // Fundo escuro translúcido, borda e texto da mesma cor, CAIXA ALTA. Entra crescendo de 60% com mola. Pode durar vários cortes.
  const TIP = { erro: ["#ff4d5e", " ✗"], certo: ["#3ddc6f", " ✓"], fato: ["#ffd21f", ""], info: ["#ffffff", ""] };
  C.tag = (t0, t1, s, tipo = "fato", { y = H * .2, tam = 46, sub = false } = {}) => { M.som(t0, "etiqueta", .5); const [cor, fim] = TIP[tipo]; const txt = s.toUpperCase() + fim;
    tags.push(t => { if (t < t0 || t > t1) return; const k = .6 + .4 * back(seg(t, t0, t0 + .25), 2.2), a = seg(t, t0, t0 + .08) * (1 - seg(t, t1 - .1, t1)); if (a <= 0) return;
      const ff = cabe(txt, sub ? tam * .72 : tam, W * .88, 800); c.font = `800 ${ff}px Montserrat`; const w = c.measureText(txt).width + ff * 1.0, h = ff * 1.55;
      c.save(); c.globalAlpha = a; c.translate(W / 2, y); c.scale(k, k); c.fillStyle = tipo === "info" ? "rgba(20,20,24,.9)" : "rgba(18,10,12,.82)"; rr(c, -w / 2, -h / 2, w, h, 14); c.fill(); c.lineWidth = 4; c.strokeStyle = cor; c.stroke();
      c.textAlign = "center"; c.textBaseline = "middle"; texto(txt, 0, 2, ff, cor); c.restore(); }); };

  // ---------- 3. FOCO (profundidade de campo falsa): desfoca o 3D atrás das camadas ----------
  const focos = []; C.foco = (t0, t1, px = 10) => focos.push([t0, t1, px]);
  M.filtro = t => { for (const [a, b, px] of focos) if (t >= a && t < b) return `blur(${px * Math.min(1, (t - a) / .2, (b - t) / .2)}px)`; return ""; };

  // ---------- 4. VAZIO: corte para fundo preto com infográfico (número, contador, objetos girando) ----------
  // desenha(c, t, k) — k = 0..1 de entrada. Dica: C.dial para o anel de traços que vai enchendo.
  C.vazio = (t0, t1, desenha) => { M.som(t0, "vento", .5); M.camada((cx, t) => { if (t < t0 || t > t1) return; c.fillStyle = "#050507"; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(W / 2, H * .45, 50, W / 2, H * .45, H * .6); g.addColorStop(0, "rgba(60,50,20,.25)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); desenha(c, t, eo(seg(t, t0, t0 + .35))); }); };
  C.dial = (cx, cy, r, frac, { n = 60, cor = "#ffd21f", apagado = "#3a3a40" } = {}) => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i / n * Math.PI * 2, on = i / n < frac; c.save(); c.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.rotate(a); c.fillStyle = on ? cor : apagado; if (on) { c.shadowColor = cor; c.shadowBlur = 18; } rr(c, -r * .09, -r * .022, r * .18, r * .044, r * .02); c.fill(); c.restore(); } };

  // ---------- 5. TV / RECONSTITUIÇÃO: tela verde com linhas de varredura, aro vermelho e boneco palito ----------
  // desenha(c, t) desenha por cima do fundo de TV; C.palito ajuda a desenhar o boneco andando.
  C.tv = (t0, t1, desenha, { rotulo = "RECONSTITUIÇÃO" } = {}) => { M.som(t0, "rebobina", .4);
    M.camada((cx, t) => { if (t < t0 || t > t1) return; c.fillStyle = "#1f4a40"; c.fillRect(0, 0, W, H); desenha(c, t);
      c.fillStyle = "rgba(0,0,0,.22)"; for (let y = (t * 60) % 8; y < H; y += 8) c.fillRect(0, y, W, 3);
      c.fillStyle = `rgba(255,255,255,${.03 + rnd(Math.floor(t * 24)) * .04})`; c.fillRect(0, 0, W, H);
      const g = c.createRadialGradient(W / 2, H / 2, W * .48, W / 2, H / 2, W * .8); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(.25, "rgba(230,60,50,.9)"); g.addColorStop(.55, "rgba(150,20,20,.95)"); g.addColorStop(1, "rgba(20,0,0,1)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = "#fff"; c.beginPath(); c.moveTo(24, H * .14); c.lineTo(70, H * .155); c.lineTo(24, H * .17); c.fill(); });
    C.tag(t0, t1, rotulo, "info", { y: H * .14, sub: true }); };
  C.palito = (x, y, e, fase, cor = "#e9ecef") => { c.save(); c.translate(x, y); c.scale(e, e); c.strokeStyle = cor; c.fillStyle = cor; c.lineCap = "round"; c.lineWidth = 34; const s = Math.sin(fase), q = Math.cos(fase);
    c.beginPath(); c.arc(0, -330, 70, 0, 7); c.fill(); c.beginPath(); c.moveTo(0, -250); c.lineTo(0, 0); c.moveTo(0, -200); c.lineTo(-60 * s, -60); c.moveTo(0, -200); c.lineTo(60 * s, -60); c.moveTo(0, 0); c.lineTo(-80 * s, 230); c.moveTo(0, 0); c.lineTo(80 * s, 230 - 20 * Math.abs(q)); c.stroke(); c.restore(); };

  // ---------- 6. CELULAR em primeiro plano, com dedo tocando, sobre o 3D desfocado ----------
  // tela(c, w, h, t) desenha o conteúdo da tela (app, ligação, mapa...). O celular entra subindo e balança de leve.
  C.celular = (t0, t1, tela, { toque = null, x = W / 2, y = H * .74, e = 1 } = {}) => { C.foco(t0, t1, 14); M.som(t0, "pop", .6); if (toque) M.som(toque, "etiqueta", .7);
    M.camada((cx, t) => { if (t < t0 || t > t1) return; const k = eo(seg(t, t0, t0 + .35)); const w = 430 * e, h = 880 * e; c.save(); c.translate(x, y + (1 - k) * 700 + Math.sin(t * 1.3) * 6); c.rotate(Math.sin(t * .9) * .015);
      c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 50; c.fillStyle = "#15161a"; rr(c, -w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 64); c.fill(); c.shadowColor = "transparent";
      c.save(); rr(c, -w / 2, -h / 2, w, h, 52); c.clip(); c.translate(-w / 2, -h / 2); tela(c, w, h, t); c.restore();
      c.fillStyle = "#000"; rr(c, -60, -h / 2 + 18, 120, 34, 17); c.fill(); c.font = "700 24px Montserrat"; c.textAlign = "left"; c.fillStyle = "rgba(255,255,255,.85)"; c.fillText("10:41", -w / 2 + 40, -h / 2 + 42);
      if (toque !== null) { const d = eo(seg(t, toque - .4, toque)) * (1 - eo(seg(t, toque + .15, toque + .45))); c.fillStyle = "#e9b58c"; c.save(); c.translate(w * .18, h * .52 - d * 170); c.rotate(-.35); rr(c, -55, -60, 110, 320, 55); c.fill(); c.fillStyle = "rgba(255,255,255,.45)"; rr(c, -30, -45, 60, 46, 22); c.fill(); c.restore(); }
      c.restore(); }); };

  // ---------- 7. ANEL dourado em volta da cabeça (destaca quem é o assunto) ----------
  C.anel = (t0, t1, b, r = 230) => { M.som(t0, "brilho", .6); M.camada((cx, t) => { if (t < t0 || t > t1) return; const k = back(seg(t, t0, t0 + .3)) * (1 - seg(t, t1 - .12, t1)), [x, y] = topo(b, 0, .28); c.save(); c.translate(x, y); c.scale(k, k); c.lineWidth = 16; c.strokeStyle = "#f2c766"; c.shadowColor = "#ffd77a"; c.shadowBlur = 24; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }); };
  // notas/ícones que voam em volta (música, ❗, 💤...)
  C.voam = (t0, t1, b, s = "🎵", n = 6) => M.emote(t0, t1, b, s, { n, tam: 110 });

  // ---------- 8. CORTE SECO: troca de plano sem viagem (o estilo corta a cada ~2,3 s) + empurrão lento ----------
  // C.plano(t, pos, alvo, perto) — corte seco e depois a câmera vai chegando 6% mais perto até o próximo corte.
  C.plano = (t, pos, alvo, { zoom = .06, tremor = 0 } = {}) => M.camera(t, pos, alvo, { corta: true, zoom, tremor });
  // ---------- 9. RUA À NOITE (use com cenario = "ruanoite" e suave = true) ----------
  // Calçada, muros com portão, postes com luz quente de verdade (PointLight), faixa de pedestre. Tudo ao longo do eixo x.
  C.rua = ({ de = -14, ate = 14, z = -1.6, postes = [-6, 0, 6], faixa = null } = {}) => { const { THREE, add, caixa, cil, bola } = M;
    const cal = add(new THREE.BoxGeometry(ate - de, .12, 2.2), "#6a6c74", (de + ate) / 2, .06, z + .3); cal.castShadow = false;
    const cores = ["#c9a46a", "#b7c3b0", "#d9c9a8", "#9fb3c8", "#c98f6a"];
    for (let x = de, i = 0; x < ate; x += 3.4, i++) { add(caixa(3.3, 1.9, .18, .02), cores[i % 5], x + 1.7, .95, z - .8); if (i % 2) { const p = add(caixa(1.1, 1.6, .06, .01), "#2f5d3a", x + 1.7, .85, z - .69); p.castShadow = false; } add(caixa(3.4, 2.6, 2.4, .05), ["#e8dcc4", "#cfd7de", "#e2c9a6"][i % 3], x + 1.7, 1.3, z - 2.2); }
    postes.forEach(x => { add(cil(.06, .08, 4.2, 8), "#3a3a40", x, 2.1, z + 1.2); add(caixa(.9, .06, .06, .01), "#3a3a40", x + .4, 4.15, z + 1.2); const l = add(bola(.12, 1), new THREE.MeshBasicMaterial({ color: "#fff2c4" }), x + .8, 4.05, z + 1.2); l.castShadow = false; const L = new THREE.PointLight("#ffc46b", 9, 9, 1.6); L.position.set(x + .8, 3.9, z + 1.2); M.scene.add(L); });
    if (faixa !== null) for (let i = 0; i < 7; i++) { const f = add(new THREE.PlaneGeometry(.35, 2.4), "#e9e9ee", faixa + i * .6, .015, z + 3); f.rotation.x = -Math.PI / 2; f.castShadow = false; } };
  return C;
}
