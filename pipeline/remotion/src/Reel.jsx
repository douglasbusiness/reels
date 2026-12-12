import { Legendas } from "./Legendas";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";
const Fade = ({ src, n }) => { const f = useCurrentFrame(); const o = interpolate(f, [0, 8, n - 8, n], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); const s = interpolate(f, [0, 8], [1.08, 1], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: o, transform: `scale(${s})` }}><OffthreadVideo src={staticFile(src)} muted /></AbsoluteFill>; };
// props: dur (s), cenas3d [{src, from, dur}], estilo (legenda), fimLegenda (s: some antes da tela final)
// topoFaixas: [{de, ate, topo}] → muda a altura da legenda só nesse trecho (ex.: cena 'erro' da Fábrica, que tem texto embaixo)
// gancho: {l1, l2, cor, ate} → promessa escrita grande desde o 1º quadro (regra de retenção)
const Gancho = ({ g }) => { const f = useCurrentFrame(); const n = Math.round(g.ate * 30); const o = interpolate(f, [n - 8, n], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); const s = 1 + f / n * .06;
  const st = { fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, textTransform: "uppercase", textAlign: "center", lineHeight: 1.05, WebkitTextStroke: "12px #000", paintOrder: "stroke fill", textShadow: "0 10px 0 rgba(0,0,0,.6)" };
  return <AbsoluteFill style={{ opacity: o, background: `rgba(0,0,0,${g.fundo ?? .45})`, justifyContent: "center", alignItems: "center", paddingBottom: 380 }}>
    <div style={{ transform: `scale(${s})`, width: "88%" }}><div style={{ ...st, fontSize: 96, color: "#fff" }}>{g.l1}</div><div style={{ ...st, fontSize: 124, color: g.cor, marginTop: 14 }}>{g.l2}</div></div></AbsoluteFill>; };
export const Reel = ({ cenas3d, estilo, fimLegenda, gancho, topoLegenda, topoFaixas }) => {
  const f = useCurrentFrame(); const fx = (topoFaixas || []).find(x => f / 30 >= x.de && f / 30 < x.ate);
  return (
  <AbsoluteFill style={{ background: "#000" }}>
    <OffthreadVideo src={staticFile("base.mp4")} />
    {cenas3d.map((c, i) => { const n = Math.round(c.dur * 30); return <Sequence key={i} from={Math.round(c.from * 30)} durationInFrames={n}><Fade src={c.src} n={n} /></Sequence>; })}
    {gancho && f < gancho.ate * 30 && <Gancho g={gancho} />}
    {(!fimLegenda || f / 30 < fimLegenda) && <Legendas arquivo="legendas.json" estilo={estilo} topo={fx ? fx.topo : topoLegenda} />}
  </AbsoluteFill>); };
