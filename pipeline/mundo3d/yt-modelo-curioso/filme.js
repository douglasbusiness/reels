// MODELO do estilo "Curioso" (Shorts Emily Castro) — ver GUIA-YOUTUBE.md. Usa a narração do Short de 20/12 só como exemplo.
// Mostra cada recurso: corte seco a cada ~2 s, tags ✗/✓/fato, legenda no meio, foco, quebra para o preto, reconstituição, celular, anel.
import { curioso } from "/curioso.js";
export const cenario = "ruanoite"; export const marca = "Emily Castro"; export const suave = true;
export function montar(M) {
  const { L, P, U } = M, { seg } = U, H = 1920; const C = curioso(M);
  C.rua({ faixa: 3 });
  const eu = M.boneco({ x: -3, z: -.6, gira: 1.57, pele: "#e9c29a", cabelo: "#15100c", roupa: "#f2b632", calca: "#2a3350", tenis: "#ffffff" });
  const chefe = M.boneco({ x: 2.2, z: -.4, gira: -.6, pele: "#e3b98f", cabelo: "#555", roupa: "#4b5568", calca: "#222a38", oculos: true }); M.some(chefe.g, 0);
  // 0 — gancho: de costas andando, tag de dado
  eu.vai(0, -1.2, -.6, 2.6); C.plano(0, [-5.2, 1.5, -.2], [-2, 1.3, -.6]); C.tag(.1, L(1) + .6, "1 homem, 2 bombas", "fato");
  C.plano(P(0, "duas"), [-.4, 1.55, 1.4], [-1.4, 1.45, -.6]); eu.gira(P(0, "duas"), .5).faz(P(0, "duas"), "parado", "susto"); C.foco(P(0, "duas"), L(1), 5);
  // 1 — quem era: close com anel
  C.plano(L(1), [-.9, 1.6, 1.3], [-1.2, 1.55, -.6]); eu.faz(L(1), "acena", "feliz"); C.anel(P(1, "Tsutomu"), L(2), eu); C.tag(P(1, "engenheiro"), L(2), "Engenheiro, 29 anos", "info");
  // 2–3 — data: quebra para o preto com contador
  C.plano(L(2), [2.5, 3.2, 5.5], [-1, 1, -1]); C.tag(L(2), L(3), "Hiroxima, 1945", "fato");
  C.vazio(L(3), L(4) + .2, (c, t, k) => { C.dial(540, 700, 300 * (.7 + .3 * k), seg(t, L(3), P(3, "clarão"))); c.font = "900 140px Montserrat"; c.textAlign = "center"; c.fillStyle = "#ffd21f"; c.fillText("8H15", 540, 745); });
  C.tag(L(3), L(4) + .2, "06/08/1945", "fato"); M.clarao(P(3, "clarão"), .5); M.som(P(3, "clarão"), "trovao", 1);
  // 4–5 — reconstituição na TV
  C.tv(L(4) + .2, L(6), (c, t) => { C.palito(540, 1350, 1.25, t * 7); c.fillStyle = "#ffd21f"; c.font = "900 90px Montserrat"; c.textAlign = "center"; c.fillText("3 KM", 540, 560); });
  C.tag(P(5, "queimaduras"), L(6), "Queimaduras graves", "erro", { y: H * .2 + 70, sub: true });
  // 6–7 — volta pra casa: plano aberto e rosto
  C.plano(L(6), [3.5, 1.4, 2.2], [0, 1.2, -.6]); eu.vai(L(6), 1.5, -.6, 2.5); C.tag(L(6), L(8), "De volta a Nagasaki", "info");
  C.plano(L(7), [2.1, 1.6, 1.2], [1.5, 1.55, -.6]); eu.gira(L(7), .4).faz(L(7), "pensa", "neutro"); C.foco(L(7), L(8), 6);
  // 8–9 — o chefe: celular em primeiro plano + fala
  M.pop(chefe.g, L(8)); chefe.faz(L(8), "cruza", "neutro"); C.plano(L(8), [1.8, 1.6, 2.6], [1.9, 1.4, -.5]);
  C.celular(P(8, "contando"), L(9) + .3, (c, w, h, t) => { c.fillStyle = "#0e1a33"; c.fillRect(0, 0, w, h); c.fillStyle = "#2f7df6"; c.beginPath(); c.arc(w / 2, h * .36, 80, 0, 7); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.font = "900 46px Montserrat"; c.fillText("CHEFE", w / 2, h * .37); c.font = "700 28px Montserrat"; c.fillText("chamando...", w / 2, h * .47); }, { toque: P(8, "chefe") });
  C.plano(L(9) + .3, [2.6, 1.6, 1.1], [2.2, 1.55, -.4]); chefe.faz(L(9) + .3, "ombros", "bravo"); C.tag(P(9, "louco"), L(10), "Ninguém acreditou", "erro");
  // 10–12 — segundo clarão e sobreviveu
  C.vazio(L(10), L(11), (c, t, k) => { C.dial(540, 700, 300, seg(t, L(10), L(11))); c.font = "900 120px Montserrat"; c.textAlign = "center"; c.fillStyle = "#ffd21f"; c.fillText("09/08", 540, 745); });
  M.clarao(P(10, "clarão"), .5); M.som(P(10, "clarão"), "trovao", 1);
  C.plano(L(11), [-1, 3.4, 5], [1.5, 1, -1]); M.some(chefe.g, L(12)); C.tag(P(11, "três"), L(12), "De novo a 3 km", "fato");
  C.plano(L(12), [1.4, 1.55, 1.3], [1.5, 1.5, -.6]); eu.gira(L(12), .1).faz(P(12, "sobreviveu"), "comemora", "feliz"); C.tag(P(12, "sobreviveu"), L(14), "Sobreviveu de novo", "certo"); C.destaca(12, "sobreviveu");
  // 13–15 — final
  C.plano(L(13), [4, 1.3, 1.5], [1.5, 1.3, -.6]); C.voam(P(13, "fim"), L(14), eu, "🕊️", 5);
  C.plano(L(14), [1.1, 1.6, 1.4], [1.5, 1.55, -.6]); C.anel(P(14, "único"), L(15), eu); C.tag(P(14, "único"), L(15) + .3, "Único reconhecido", "fato");
  C.plano(L(15), [2.8, 1.8, 3], [1.5, 1.4, -.6]); eu.faz(L(15), "acena", "feliz"); C.tag(L(15), M.dur, "Manda pra um amigo", "certo");
}
