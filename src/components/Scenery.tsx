import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface SunProps {
  x?: number;
  y?: number;
  size?: number;
  startFrame?: number;
}

export const Sun: React.FC<SunProps> = ({
  x = 85,
  y = 12,
  size = 120,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  const pulse = 1 + Math.sin(localFrame * 0.03) * 0.05;
  const rotation = localFrame * 0.1;

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: "50%",
        background: "radial-gradient(circle at 40% 40%, #FFF9C4, #FFD54F, #FF9800)",
        boxShadow: "0 0 80px #FFD54F88, 0 0 160px #FF980044, 0 0 240px #FF980022",
        transform: `translate(-50%, -50%) scale(${pulse}) rotate(${rotation}deg)`,
      }}
    >
      {/* Sun rays */}
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 4,
            height: size * 0.3,
            background: "linear-gradient(to bottom, #FFD54F, transparent)",
            transformOrigin: "top center",
            transform: `rotate(${i * 30 + rotation * 2}deg) translateY(-50%)`,
            borderRadius: 2,
          }}
        />
      ))}
    </div>
  );
};

interface CloudProps {
  x: number;
  y: number;
  size?: number;
  speed?: number;
  opacity?: number;
}

export const Cloud: React.FC<CloudProps> = ({
  x,
  y,
  size = 100,
  speed = 0.05,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const drift = (frame * speed) % 200 - 100;

  return (
    <div
      style={{
        position: "absolute",
        left: `${x + drift * 0.01}%`,
        top: `${y}%`,
        opacity,
        filter: "blur(2px)",
      }}
    >
      <svg width={size * 2.5} height={size} viewBox="0 0 250 100">
        <ellipse cx="80" cy="60" rx="60" ry="35" fill="white" opacity="0.9" />
        <ellipse cx="130" cy="40" rx="70" ry="40" fill="white" opacity="0.95" />
        <ellipse cx="180" cy="55" rx="55" ry="30" fill="white" opacity="0.85" />
      </svg>
    </div>
  );
};

interface TreeProps {
  x: number;
  y: number;
  sway?: boolean;
  scale?: number;
}

export const Tree: React.FC<TreeProps> = ({ x, y, sway = true, scale = 1 }) => {
  const frame = useCurrentFrame();
  const tilt = sway ? Math.sin(frame * 0.02) * 1 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        transform: `translateX(-50%) scale(${scale})`,
        transformOrigin: "bottom center",
      }}
    >
      {/* Trunk */}
      <div
        style={{
          width: 12,
          height: 80,
          background: "#795548",
          borderRadius: "6px 6px 0 0",
          margin: "0 auto",
        }}
      />
      {/* Canopy layers */}
      <div
        style={{
          width: 70,
          height: 70,
          borderRadius: "50%",
          background: "#66BB6A",
          position: "absolute",
          top: -45,
          left: -29,
          transform: `rotate(${tilt}deg)`,
          boxShadow: "inset -10px -10px 20px #388E3C44",
        }}
      />
      <div
        style={{
          width: 55,
          height: 55,
          borderRadius: "50%",
          background: "#81C784",
          position: "absolute",
          top: -55,
          left: -5,
          opacity: 0.8,
        }}
      />
    </div>
  );
};

interface GrassProps {
  bottom?: number;
}

export const Grass: React.FC<GrassProps> = ({ bottom = 0 }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom,
        left: 0,
        right: 0,
        height: 120,
        background: "linear-gradient(to top, #66BB6A, #81C784 60%, transparent)",
      }}
    >
      {/* Grass blades */}
      {Array.from({ length: 40 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: Math.random() * 80,
            left: `${(i / 40) * 100}%`,
            width: 2,
            height: 15 + Math.random() * 25,
            background: `hsl(${100 + Math.random() * 30}, ${60 + Math.random() * 30}%, ${35 + Math.random() * 25}%)`,
            transform: `rotate(${(Math.random() - 0.5) * 30}deg)`,
            transformOrigin: "bottom center",
            borderRadius: "1px 1px 0 0",
          }}
        />
      ))}
    </div>
  );
};

interface RoadProps {
  topY?: number;
}

export const Road: React.FC<RoadProps> = ({ topY = 70 }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: `${topY}%`,
        left: 0,
        right: 0,
        height: 100,
        background: "#8D6E63",
        transform: "perspective(800px) rotateX(5deg)",
      }}
    >
      {/* Road markings */}
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 45,
            left: `${i * 5.5}%`,
            width: 40,
            height: 6,
            background: "#FFD54F",
            borderRadius: 3,
          }}
        />
      ))}
    </div>
  );
};
