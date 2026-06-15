import React from "react";
import { useCurrentFrame, interpolate, spring } from "remotion";

interface SceneTransitionProps {
  type: "fade" | "wipe" | "flash" | "iris" | "dipToBlack";
  duration?: number;
  color?: string;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({
  type,
  duration = 30,
  color = "#000000",
}) => {
  const frame = useCurrentFrame();

  if (type === "dipToBlack") {
    const opacity = interpolate(
      frame,
      [0, duration * 0.3, duration * 0.7, duration],
      [0, 1, 1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: color,
          opacity,
          zIndex: 999,
        }}
      />
    );
  }

  if (type === "fade") {
    const opacity = interpolate(frame, [0, duration], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: color,
          opacity,
          zIndex: 999,
        }}
      />
    );
  }

  if (type === "flash") {
    const d = Math.max(duration, 10);
    const opacity = interpolate(
      frame,
      [0, d * 0.2, d * 0.7, d],
      [0, 1, 1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#ffffff",
          opacity,
          zIndex: 999,
        }}
      />
    );
  }

  if (type === "iris") {
    const progress = spring({
      frame,
      fps: 30,
      config: { damping: 20, stiffness: 100 },
    });
    const scale = interpolate(progress, [0, 1], [3, 0]);
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 4000,
            height: 4000,
            borderRadius: "50%",
            background: color,
            transform: `scale(${scale})`,
          }}
        />
      </div>
    );
  }

  // wipe
  const wipeProgress = interpolate(frame, [0, duration], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 999,
        background: color,
        clipPath: `inset(0 ${100 - wipeProgress}% 0 0)`,
      }}
    />
  );
};
