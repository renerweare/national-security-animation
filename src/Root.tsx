import { Composition } from "remotion";
import { MainVideo } from "./MainVideo";

export const Root = () => {
  return (
    <>
      <Composition
        id="AntiDrugAnimation"
        component={MainVideo}
        durationInFrames={6726}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
