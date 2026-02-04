import "./index.css";
import { Composition } from "remotion";
import { VAlphaVideo, vAlphaSchema } from "./VAlpha/VAlphaVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 中文版 */}
      <Composition
        id="VAlpha-CN"
        component={VAlphaVideo}
        durationInFrames={1080}
        fps={30}
        width={1920}
        height={1080}
        schema={vAlphaSchema}
        defaultProps={{ locale: "zh" }}
      />
      
      {/* 英文版 */}
      <Composition
        id="VAlpha-EN"
        component={VAlphaVideo}
        durationInFrames={1080}
        fps={30}
        width={1920}
        height={1080}
        schema={vAlphaSchema}
        defaultProps={{ locale: "en" }}
      />
    </>
  );
};
