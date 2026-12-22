// ESTILO "LONGO" — vídeos horizontais (1920×1080) de 10 a 15 min do canal Emily Castro.
// Técnica inspirada no vídeo de referência do Douglas (canal Dino Desmonta): 3D limpo e colorido, planos que "desmontam" o lugar,
// etiqueta branca com bolinha colorida no topo, cortes a cada ~3 s, telas pretas com número, mapa e capítulos.
// Não copia personagem, marca nem roteiro. Uso no filme.js:  export const formato = "horizontal";  const E = longo(M);
export function longo(M) {
  const c = M.ctx, { texto, rr, cabe, topo, W, H } = M.aux, { seg, back, eo, io, clamp, rnd, lerp } = M.U;
  const E = {}; const fg = [];   // camadas da frente (por cima de tudo)
  M.legendaFn = t => fg.forEach(f => { c.save(); f(t); c.restore(); });   // sem legenda queimada (igual à referência); camadas de frente aqui
  const CORES = { laranja: "#ff8a1f", azul: "#2f7df6", verde: "#22b35e", vermelho: "#ee3148", amarelo: "#f2b632", roxo: "#7a4df0", cinza: "#6b7280" };

  // 1. ETIQUETA: pílula branca com bolinha colorida, CAIXA ALTA, no topo (como na referência)
  E.etq = (t0, t1, s, cor = "laranja", { y = H * .1, tam = 40 } = {}) => { M.som(t0, "etiqueta", .5); const txt = s.toUpperCase(), k0 = CORES[cor] || cor;
    fg.push(t => { if (t < t0 || t > t1) return; const k = .55 + .45 * back(seg(t, t0, t0 + .28), 2), a = seg(t, t0, t0 + .08) * (1 - seg(t, t1 - .12, t1)); if (a <= 0) return;
      const f = cabe(txt, tam, W * .7, 800); c.font = `800 ${f}px Montserrat`; const w = c.measureText(txt).width + f * 2.1, h = f * 1.65;
      c.save(); c.globalAlpha = a; c.translate(W / 2, y); c.scale(k, k); c.shadowColor = "rgba(0,0,0,.35)"; c.shadowBlur = 18; c.shadowOffsetY = 4; c.fillStyle = "#fff"; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.shadowColor = "transparent";
      c.lineWidth = 3; c.strokeStyle = k0; c.stroke(); c.fillStyle = k0; c.beginPath(); c.arc(-w / 2 + f * .85, 0, f * .26, 0, 7); c.fill();
      c.textAlign = "left"; c.textBaseline = "middle"; c.fillStyle = "#14161c"; c.fillText(txt, -w / 2 + f * 1.4, 2); c.restore(); }); };
  // 2. RÓTULO preso num objeto 3D (seta + nome), como as setas da referência
  E.rotulo = (t0, t1, obj, s, { dy = .6, lado = 1, cor = "laranja" } = {}) => { M.som(t0, "pop", .4); fg.push(t => { if (t < t0 || t > t1) return; const v = new M.THREE.Vector3(0, dy, 0); obj.localToWorld(v); const p = v.project(M.cam); if (p.z > 1) return; const x = (p.x + 1) / 2 * W, y = (1 - p.y) / 2 * H, k = back(seg(t, t0, t0 + .3)) * (1 - seg(t, t1 - .12, t1));
    const txt = s.toUpperCase(); c.font = "800 34px Montserrat"; const w = c.measureText(txt).width + 50, bx = x + lado * 140, by = y - 110; c.save(); c.globalAlpha = clamp(k); c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.lineTo(bx, by + 28); c.stroke(); c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill();
      c.translate(bx, by); c.scale(k, k); c.fillStyle = CORES[cor] || cor; rr(c, -w / 2, -28, w, 56, 12); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, 0, 2); c.restore(); }); };
  // 3. FOCO (desfoque do fundo)
  const focos = []; E.foco = (t0, t1, px = 8) => focos.push([t0, t1, px]); M.filtro = t => { for (const [a, b, px] of focos) if (t >= a && t < b) return `blur(${px * Math.min(1, (t - a) / .2, (b - t) / .2)}px)`; return ""; };
  // 4. CORTE SECO + empurrão lento
  E.plano = (t, pos, alvo, { zoom = .07, tremor = 0 } = {}) => M.camera(t, pos, alvo, { corta: true, zoom, tremor });
  // 5. TELA: fundo escuro com infográfico (número, contador, mapa). desenha(c, t, k)
  E.tela = (t0, t1, desenha, { som = "vento", fundo = "#07080c" } = {}) => { if (som) M.som(t0, som, .5); M.camada((cx, t) => { if (t < t0 || t > t1) return; c.fillStyle = fundo; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, W * .6); g.addColorStop(0, "rgba(70,60,30,.28)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); desenha(c, t, eo(seg(t, t0, t0 + .35))); }); };
  E.dial = (cx, cy, r, frac, { n = 60, cor = "#ffd21f", apagado = "#30323a" } = {}) => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i / n * Math.PI * 2, on = i / n < frac; c.save(); c.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.rotate(a); c.fillStyle = on ? cor : apagado; if (on) { c.shadowColor = cor; c.shadowBlur = 16; } rr(c, -r * .09, -r * .022, r * .18, r * .044, r * .02); c.fill(); c.restore(); } };
  E.txt = (s, x, y, f, cor = "#fff", peso = 900, al = "center") => { c.textAlign = al; c.textBaseline = "middle"; c.font = `${peso} ${f}px Montserrat`; c.fillStyle = cor; c.fillText(s, x, y); };
  E.emoji = (s, x, y, f, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${f}px "Noto Color Emoji"`; c.fillText(s, 0, 0); c.restore(); };
  // 6. CAPÍTULO: cartão grande com número e nome
  E.capitulo = (t0, t1, n, nome) => { M.som(t0, "tum", .8); E.tela(t0, t1, (cx, t, k) => { const a = eo(seg(t, t0 + .1, t0 + .6)); c.globalAlpha = a; E.txt("CAPÍTULO " + n, W / 2, H * .42, 46, "#f2b632", 800); c.fillStyle = "#f2b632"; c.fillRect(W / 2 - 120 * a, H * .47, 240 * a, 6); E.txt(nome.toUpperCase(), W / 2, H * .57, cabe(nome.toUpperCase(), 110, W * .85, 900), "#fff"); c.globalAlpha = 1; }, { som: null }); };
  // 7. MAPA estilizado: pontos {x,y,nome,cor} em fração da tela; rota [[i,j,t0,t1]] desenha seta tracejada que cresce
  E.mapa = (t0, t1, pontos, rotas = [], { titulo = "" } = {}) => { M.som(t0, "vento", .5); M.camada((cx, t) => { if (t < t0 || t > t1) return; const k = eo(seg(t, t0, t0 + .4));
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0d3b66"); g.addColorStop(1, "#07223d"); c.fillStyle = g; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(255,255,255,.05)"; c.lineWidth = 2; for (let x = 0; x < W; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    pontos.forEach(p => { if (!p.terra) return; c.fillStyle = "#3f8f5a"; c.beginPath(); p.terra.forEach(([a, b], i) => i ? c.lineTo(a * W, b * H) : c.moveTo(a * W, b * H)); c.closePath(); c.fill(); c.strokeStyle = "#6fc28a"; c.lineWidth = 4; c.stroke(); });
    rotas.forEach(([i, j, a, b]) => { const q = io(seg(t, a, b)); if (q <= 0) return; const p = pontos[i], r = pontos[j], mx = (p.x + r.x) / 2 * W, my = Math.min(p.y, r.y) * H - 160; c.setLineDash([18, 14]); c.lineWidth = 7; c.strokeStyle = "#ffd21f"; c.beginPath(); for (let s = 0; s <= q; s += .02) { const u = s, x = (1 - u) * (1 - u) * p.x * W + 2 * (1 - u) * u * mx + u * u * r.x * W, y = (1 - u) * (1 - u) * p.y * H + 2 * (1 - u) * u * my + u * u * r.y * H; s ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.setLineDash([]); });
    pontos.forEach((p, i) => { if (p.so && (t < p.so[0] || t > p.so[1])) return; const a = back(seg(t, p.de ?? t0, (p.de ?? t0) + .35)); if (a <= 0) return; c.save(); c.translate(p.x * W, p.y * H); c.scale(a, a); c.fillStyle = p.cor || "#ee3148"; c.beginPath(); c.arc(0, 0, 16 + Math.sin(t * 5) * 3, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 5; c.stroke(); if (p.nome) { c.font = "800 38px Montserrat"; const w = c.measureText(p.nome).width + 36; c.fillStyle = "#fff"; rr(c, -w / 2, -84, w, 54, 27); c.fill(); E.txt(p.nome, 0, -56, 38, "#14161c", 800); } c.restore(); });
    if (titulo) { c.globalAlpha = k; E.txt(titulo, W / 2, H * .9, 46, "#fff", 900); c.globalAlpha = 1; } }); };
  // 8. FOTO/PAPEL em primeiro plano, com o 3D desfocado atrás. desenha(c, w, h, t) dentro do papel
  E.papel = (t0, t1, desenha, { w = 760, h = 520, rot = -.03, cor = "#f6f0e1", y = H * .52 } = {}) => { E.foco(t0, t1, 12); M.som(t0, "pop", .6); fg.push(t => { if (t < t0 || t > t1) return; const k = eo(seg(t, t0, t0 + .35)); c.save(); c.translate(W / 2, y + (1 - k) * 700); c.rotate(rot + Math.sin(t * .8) * .01); c.shadowColor = "rgba(0,0,0,.5)"; c.shadowBlur = 40; c.fillStyle = cor; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = "transparent"; c.translate(-w / 2, -h / 2); desenha(c, w, h, t); c.restore(); }); };
  // 9. CLARÃO / passagem de tempo: véu com os anos correndo
  E.anos = (t0, t1, de, ate) => { M.som(t0, "rebobina", .5); E.tela(t0, t1, (cx, t, k) => { const f = io(seg(t, t0 + .2, t1 - .3)); E.dial(W / 2, H / 2, 330, f, { cor: "#f2b632" }); E.txt(String(Math.round(lerp(de, ate, f))), W / 2, H / 2 + 6, 170, "#fff"); }, { som: null }); };
  // 10. ANEL dourado na cabeça
  E.anel = (t0, t1, b, r = 150) => { M.som(t0, "brilho", .6); fg.push(t => { if (t < t0 || t > t1) return; const k = back(seg(t, t0, t0 + .3)) * (1 - seg(t, t1 - .12, t1)), [x, y] = topo(b, 0, .28); c.save(); c.translate(x, y); c.scale(k, k); c.lineWidth = 12; c.strokeStyle = "#f2c766"; c.shadowColor = "#ffd77a"; c.shadowBlur = 24; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore(); }); };
  // 11. SEQUÊNCIA AUTOMÁTICA de planos: corta a cada ~3 s (preso no começo de uma palavra) em volta de um alvo, sem repetir o tipo
  const palavras = M.tempos.linhas.flatMap(l => l.palavras.map(p => p.s));
  const perto = t => palavras.reduce((a, b) => Math.abs(b - t) < Math.abs(a - t) ? b : a, t);
  const TIPOS = { aberto: [[-5.5, 2.6, 8.5], [0, .9, 0]], medio: [[2.2, 1.5, 4.6], [0, 1.1, 0]], close: [[.5, 1.5, 2.5], [0, 1.4, 0]], lado: [[5, 1.1, 2.2], [0, 1, 0]], alto: [[1.5, 7.5, 7.5], [0, .3, 0]], baixo: [[-2.2, .45, 3.6], [0, 1.6, 0]], costas: [[-1.4, 1.7, -3.2], [.6, 1.2, 2]] };
  E.TIPOS = TIPOS;
  E.cobre = (t0, t1, alvo, ordem = ["aberto", "medio", "close", "lado", "baixo", "alto"], { passo = 3, esc = 1 } = {}) => { let t = t0, i = 0; while (t < t1 - 1.2) { const [p, a] = TIPOS[ordem[i % ordem.length]], [x, y, z] = typeof alvo === "function" ? alvo(t) : alvo; E.plano(i ? perto(t) : t, [x + p[0] * esc, y + p[1] * (esc > 1 ? 1 + (esc - 1) * .5 : 1), z + p[2] * esc], [x + a[0], y + a[1], z + a[2]]); i++; t += passo + (rnd(i * 3 + t0) - .5) * .8; } };
  return E;
}
