import React from "react";
import { useCurrentFrame, interpolate, spring } from "remotion";

interface TitleCardProps {
  text: string;
  subtext?: string;
  startFrame?: number;
  color?: string;
  accentColor?: string;
  size?: "large" | "medium";
  shake?: boolean;
}

export const TitleCard: React.FC<TitleCardProps> = ({
  text,
  subtext,
  startFrame = 0,
  color = "#ffffff",
  accentColor = "#FFD54F",
  size = "large",
  shake = false,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const scale = spring({
    frame: localFrame,
    fps: 30,
    config: { damping: 12, stiffness: 100 },
  });

  const opacity = interpolate(localFrame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shakeX = shake
    ? Math.sin(localFrame * 0.8) * Math.max(0, 1 - localFrame / 60) * 5
    : 0;

  const fontSize = size === "large" ? 96 : 64;

  return (
    <div
      style={{
        position: "absolute",
        top: "35%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${scale}) translateX(${shakeX}px)`,
        opacity,
        textAlign: "center",
        zIndex: 50,
      }}
    >
      <div
        style={{
          fontSize,
          fontWeight: 900,
          color,
          fontFamily: '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif',
          textShadow: `0 0 40px ${accentColor}66, 0 4px 20px rgba(0,0,0,0.5)`,
          letterSpacing: 8,
          lineHeight: 1.2,
        }}
      >
        {text}
      </div>
      {subtext && (
        <div
          style={{
            fontSize: 36,
            color: accentColor,
            marginTop: 20,
            fontWeight: 600,
            textShadow: "0 2px 10px rgba(0,0,0,0.5)",
            letterSpacing: 4,
          }}
        >
          {subtext}
        </div>
      )}
    </div>
  );
};
