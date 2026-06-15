import React from "react";
import { AbsoluteFill, Sequence, Audio, useVideoConfig } from "remotion";
import { Act1_Sunshine } from "./scenes/Act1_Sunshine";
import { Act2_Mist } from "./scenes/Act2_Mist";
import { Act3_Abyss } from "./scenes/Act3_Abyss";
import { Act4_Choice } from "./scenes/Act4_Choice";
import { Act5_StandUp } from "./scenes/Act5_StandUp";

// Frame mapping:
// Act 1: 0:00 - 0:27  → frames 0 - 829 (830 frames)
// Act 2: 0:27 - 1:12  → frames 830 - 2179 (1350 frames)
// Act 3: 1:12 - 2:26  → frames 2180 - 4379 (2200 frames)
// Act 4: 2:26 - 2:56  → frames 4380 - 5285 (906 frames)
// Act 5: 2:56 - 3:44  → frames 5286 - 6725 (1440 frames)
// Total: 6726 frames = 224s = 3m44s

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Sequence from={0} durationInFrames={830}>
        <Act1_Sunshine />
      </Sequence>
      <Sequence from={830} durationInFrames={1350}>
        <Act2_Mist />
      </Sequence>
      <Sequence from={2180} durationInFrames={2200}>
        <Act3_Abyss />
      </Sequence>
      <Sequence from={4380} durationInFrames={906}>
        <Act4_Choice />
      </Sequence>
      <Sequence from={5286} durationInFrames={1440}>
        <Act5_StandUp />
      </Sequence>
    </AbsoluteFill>
  );
};
