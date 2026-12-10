import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, staticFile, delayRender, continueRender } from "remotion";
import { useEffect, useState } from "react";
// Estilos de legenda dinâmica (estilo CapCut). Varie o estilo a cada vídeo para não repetir.
export const ESTILOS = {
  verde:   { fonte: "Arial Black, Arial, sans-serif", tam: 92, base: "#FFFFFF", ativa: "#2BFF88", chave: "#FFD400", contorno: "#000", topo: "62%", caixa: null, anim: "pulo" },
  amarelo: { fonte: "Impact, Arial Black, sans-serif", tam: 104, base: "#FFFFFF", ativa: "#FFE600", chave: "#FF3B3B", contorno: "#000", topo: "68%", caixa: null, anim: "zoom" },
  caixa:   { fonte: "Arial Black, Arial, sans-serif", tam: 82, base: "#FFFFFF", ativa: "#111111", chave: "#111111", contorno: "transparent", topo: "66%", caixa: "#FFD400", anim: "pulo" },
  rosa:    { fonte: "Arial Black, Arial, sans-serif", tam: 90, base: "#FFFFFF", ativa: "#FF5FA2", chave: "#FFE45C", contorno: "#2A0016", topo: "68%", caixa: null, anim: "zoom" },
  fogo:    { fonte: "Impact, Arial Black, sans-serif", tam: 98, base: "#FFF3E0", ativa: "#FFFFFF", chave: "#FFFFFF", contorno: "#3A1300", topo: "68%", caixa: "#FF6A13", anim: "balanco" },
  neon:    { fonte: "Verdana, Arial Black, sans-serif", tam: 86, base: "#E9E3FF", ativa: "#00E5FF", chave: "#FF4FD8", contorno: "#1A0B33", topo: "60%", caixa: null, anim: "balanco" },
};
const DESTAQUES = /^(r\$|verba|venda|vendas|escala|método|lucro|criativo|criativos|funil|oferta|cpa|ctr|ticket|dinheiro|prejuízo|segue|salva|erro|regra)/i;
export const Legendas = ({ arquivo, estilo = "verde", topo }) => {
  const E = { ...(ESTILOS[estilo] || ESTILOS.verde), ...(topo ? { topo } : {}) };
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps;
  const [g, setG] = useState(null); const [h] = useState(() => delayRender());
  useEffect(() => { fetch(staticFile(arquivo)).then(r => r.json()).then(d => { setG(d); continueRender(h); }); }, []);
  if (!g) return null;
  const grupo = g.find((x, i) => t >= x[0].s - .05 && t < (g[i + 1] ? g[i + 1][0].s - .05 : x[x.length - 1].e + .4));
  if (!grupo) return null;
  const pop = spring({ frame: f - Math.round(grupo[0].s * fps), fps, config: { damping: 12, stiffness: 220 } });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", top: E.topo }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 52px", width: "86%", transform: `scale(${0.75 + 0.25 * pop})` }}>
        {grupo.map((w, i) => {
          const ativa = t >= w.s && t < w.e + .02, dita = t >= w.s, chave = DESTAQUES.test(w.w.replace(/[^\wÀ-ú$-]/g, ""));
          const ws = spring({ frame: f - Math.round(w.s * fps), fps, config: { damping: 10, stiffness: 300 } });
          const tr = !ativa ? "none" : E.anim === "zoom" ? `scale(${1 + .12 * ws})` : E.anim === "balanco" ? `translateY(${-10 * ws}px) rotate(${(i % 2 ? 3 : -3) * ws}deg)` : `scale(${1 + .08 * ws}) rotate(${(i % 2 ? 1 : -1) * 2 * ws}deg)`;
          return <span key={i} style={{
            fontFamily: E.fonte, fontWeight: 900, fontSize: E.tam, lineHeight: 1.15, textTransform: "uppercase", letterSpacing: -1,
            color: ativa ? (chave ? E.chave : E.ativa) : E.base, opacity: dita ? 1 : .55,
            WebkitTextStroke: `10px ${E.contorno}`, paintOrder: "stroke fill", textShadow: "0 8px 0 rgba(0,0,0,.55)",
            display: "inline-block", transform: tr, padding: E.caixa ? "0 14px" : 0, borderRadius: 14,
            background: E.caixa && ativa ? E.caixa : "transparent",
          }}>{w.w}</span>;
        })}
      </div>
    </AbsoluteFill>);
};
