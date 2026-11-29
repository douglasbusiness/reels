import { Legendas } from "./Legendas";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";
const Fade = ({ src, n }) => { const f = useCurrentFrame(); const o = interpolate(f, [0, 8, n - 8, n], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); const s = interpolate(f, [0, 8], [1.08, 1], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: o, transform: `scale(${s})` }}><OffthreadVideo src={staticFile(src)} muted /></AbsoluteFill>; };
// props: dur (s), cenas3d [{src, from, dur}], estilo (legenda), fimLegenda (s: some antes da tela final)
export const Reel = ({ cenas3d, estilo, fimLegenda }) => {
  const f = useCurrentFrame();
  return (
  <AbsoluteFill style={{ background: "#000" }}>
    <OffthreadVideo src={staticFile("base.mp4")} />
    {cenas3d.map((c, i) => { const n = Math.round(c.dur * 30); return <Sequence key={i} from={Math.round(c.from * 30)} durationInFrames={n}><Fade src={c.src} n={n} /></Sequence>; })}
    {(!fimLegenda || f / 30 < fimLegenda) && <Legendas arquivo="legendas.json" estilo={estilo} />}
  </AbsoluteFill>); };
