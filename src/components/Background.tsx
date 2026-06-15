import React, { useMemo } from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface BgConfig {
  type: "gradient" | "solid" | "radial";
  colors: string[];
  direction?: number;
}

interface BackgroundProps {
  config: BgConfig;
  opacity?: number;
}

export const Background: React.FC<BackgroundProps> = ({ config, opacity = 1 }) => {
  const frame = useCurrentFrame();

  const gradientStyle = useMemo(() => {
    if (config.type === "gradient") {
      const angle = config.direction ?? 180;
      const stops = config.colors
        .map((c, i) => `${c} ${(i / (config.colors.length - 1)) * 100}%`)
        .join(", ");
      return `linear-gradient(${angle}deg, ${stops})`;
    } else if (config.type === "radial") {
      const stops = config.colors
        .map((c, i) => `${c} ${(i / (config.colors.length - 1)) * 100}%`)
        .join(", ");
      return `radial-gradient(circle at center, ${stops})`;
    } else {
      return config.colors[0];
    }
  }, [config]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: gradientStyle,
        opacity,
      }}
    />
  );
};

// Preset backgrounds for this animation
export const SUNNY_BG: BgConfig = {
  type: "gradient",
  colors: ["#87CEEB", "#E0F7FA", "#FFF9C4"],
  direction: 180,
};

export const SUNNY_BG2: BgConfig = {
  type: "gradient",
  colors: ["#4FC3F7", "#81D4FA", "#FFF176"],
  direction: 160,
};

export const DUSK_BG: BgConfig = {
  type: "gradient",
  colors: ["#FF8A65", "#FFCC80", "#FFF9C4"],
  direction: 180,
};

export const DARK_BG: BgConfig = {
  type: "gradient",
  colors: ["#1A1A2E", "#16213E", "#0F3460"],
  direction: 200,
};

export const EVIL_BG: BgConfig = {
  type: "radial",
  colors: ["#2E003E", "#1A0024", "#000000"],
};

export const BLACK_BG: BgConfig = {
  type: "solid",
  colors: ["#0a0a0a"],
};

export const RED_WARN_BG: BgConfig = {
  type: "gradient",
  colors: ["#B71C1C", "#880E4F"],
  direction: 135,
};

export const GREEN_HOPE_BG: BgConfig = {
  type: "gradient",
  colors: ["#A5D6A7", "#C8E6C9", "#FFF9C4"],
  direction: 180,
};
