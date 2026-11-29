import { registerRoot, Composition } from "remotion";
import { Reel } from "./Reel";
const Root = () => <Composition id="Reel" component={Reel} fps={30} width={1080} height={1920} durationInFrames={1}
  calculateMetadata={({ props }) => ({ durationInFrames: Math.ceil(props.dur * 30) })}
  defaultProps={{ dur: 60, cenas3d: [], estilo: "verde", fimLegenda: 0 }} />;
registerRoot(Root);
