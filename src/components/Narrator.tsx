import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";

interface NarratorProps {
  text: string;
  startFrame?: number;
  duration?: number;
  fontSize?: number;
  color?: string;
  position?: "top" | "center" | "bottom";
  shadow?: boolean;
}

export const Narrator: React.FC<NarratorProps> = ({
  text,
  startFrame = 0,
  duration = 60,
  fontSize = 48,
  color = "#ffffff",
  position = "bottom",
  shadow = true,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const opacity = interpolate(localFrame, [0, 10, duration - 10, duration], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = spring({
    frame: localFrame,
    fps: 30,
    config: { damping: 15, stiffness: 80 },
  });

  const topOffset =
    position === "top" ? "8%" : position === "center" ? "50%" : "85%";

  return (
    <div
      style={{
        position: "absolute",
        top: topOffset,
        left: "50%",
        transform:
          position === "center"
            ? `translate(-50%, -50%) translateY(${(1 - translateY) * 20}px)`
            : `translateX(-50%) translateY(${(1 - translateY) * 10}px)`,
        opacity,
        fontSize,
        fontWeight: "bold",
        color,
        textAlign: "center",
        width: "80%",
        textShadow: shadow
          ? "0 4px 20px rgba(0,0,0,0.5), 0 2px 4px rgba(0,0,0,0.8)"
          : "none",
        fontFamily: '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif',
        lineHeight: 1.5,
        letterSpacing: 2,
        zIndex: 100,
      }}
    >
      {text}
    </div>
  );
};
