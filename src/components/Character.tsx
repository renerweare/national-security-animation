import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface CharacterProps {
  x: number;
  y: number;
  mood?: "happy" | "sad" | "scared" | "neutral" | "sick" | "confident";
  direction?: "left" | "right";
  walking?: boolean;
  scale?: number;
  opacity?: number;
  color?: string;
  bodyColor?: string;
  hairColor?: string;
  legColor?: string;
  showBag?: boolean;
}

export const Character: React.FC<CharacterProps> = ({
  x,
  y,
  mood = "neutral",
  direction = "right",
  walking = false,
  scale = 1,
  opacity = 1,
  color = "#FFCC80",
  bodyColor = "#42A5F5",
  hairColor = "#3E2723",
  legColor = "#1565C0",
  showBag = true,
}) => {
  const frame = useCurrentFrame();
  const bounce = walking ? Math.sin(frame * 0.25) * 3 : 0;

  const faceColor = mood === "sick" ? "#C8E6C9" : mood === "sad" ? "#B0BEC5" : color;
  const blush =
    mood === "happy" ? "#FF8A80" : mood === "sad" ? "transparent" : "#FFAB9188";

  // Eyes based on mood
  const renderEyes = () => {
    if (mood === "sad") {
      return (
        <>
          <ellipse cx="-8" cy="-30" rx="4" ry="4" fill="white" />
          <ellipse cx="8" cy="-30" rx="4" ry="4" fill="white" />
          <circle cx="-8" cy="-28" r="2.5" fill="#333" />
          <circle cx="8" cy="-28" r="2.5" fill="#333" />
          <line x1="-14" y1="-40" x2="-5" y2="-37" stroke="#555" strokeWidth="1.5" />
          <line x1="5" y1="-37" x2="14" y2="-40" stroke="#555" strokeWidth="1.5" />
        </>
      );
    }
    if (mood === "scared") {
      return (
        <>
          <circle cx="-8" cy="-30" r="6" fill="white" />
          <circle cx="8" cy="-30" r="6" fill="white" />
          <circle cx="-8" cy="-30" r="3" fill="#333" />
          <circle cx="8" cy="-30" r="3" fill="#333" />
          <line x1="-14" y1="-39" x2="-4" y2="-36" stroke="#555" strokeWidth="1.5" />
          <line x1="4" y1="-36" x2="14" y2="-39" stroke="#555" strokeWidth="1.5" />
        </>
      );
    }
    return (
      <>
        <ellipse cx="-8" cy="-30" rx="5" ry="5.5" fill="white" />
        <ellipse cx="8" cy="-30" rx="5" ry="5.5" fill="white" />
        <circle cx="-7" cy="-30" r="3" fill="#333" />
        <circle cx="9" cy="-30" r="3" fill="#333" />
        <circle cx="-6" cy="-32" r="1.2" fill="white" />
        <circle cx="10" cy="-32" r="1.2" fill="white" />
      </>
    );
  };

  const renderMouth = () => {
    if (mood === "happy" || mood === "confident") {
      return <path d="M-6,-26 Q0,-18 6,-26" stroke="#D84315" strokeWidth="2" fill="none" strokeLinecap="round" />;
    }
    if (mood === "sad") {
      return <path d="M-5,-22 Q0,-27 5,-22" stroke="#666" strokeWidth="2" fill="none" strokeLinecap="round" />;
    }
    if (mood === "scared") {
      return <ellipse cx="0" cy="-22" rx="4" ry="3" fill="#333" />;
    }
    if (mood === "sick") {
      return <path d="M-4,-25 L4,-25" stroke="#666" strokeWidth="2" strokeLinecap="round" />;
    }
    return <path d="M-4,-26 Q0,-23 4,-26" stroke="#D84315" strokeWidth="1.5" fill="none" strokeLinecap="round" />;
  };

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
      }}
    >
      <svg
        width="80"
        height="140"
        viewBox="-40 -80 80 140"
        style={{ transform: `rotateY(${direction === "left" ? 180 : 0}deg) translateY(${bounce}px)` }}
      >
        {/* Body */}
        <rect x="-15" y="-10" width="30" height="45" rx="8" fill={bodyColor} />
        {/* Arms */}
        <rect
          x="-25"
          y="-5"
          width="10"
          height="30"
          rx="5"
          fill={faceColor}
          transform={`rotate(${walking ? Math.sin(frame * 0.25) * 10 : 0}, -20, -5)`}
        />
        <rect
          x="15"
          y="-5"
          width="10"
          height="30"
          rx="5"
          fill={faceColor}
          transform={`rotate(${walking ? Math.sin(frame * 0.25 + Math.PI) * 10 : 0}, 20, -5)`}
        />
        {/* Legs */}
        <rect x="-12" y="35" width="10" height="35" rx="4" fill={legColor} />
        <rect x="2" y="35" width="10" height="35" rx="4" fill={legColor} />
        {/* Shoes */}
        <ellipse cx="-7" cy="72" rx="8" ry="4" fill="#424242" />
        <ellipse cx="7" cy="72" rx="8" ry="4" fill="#424242" />
        {/* Bag strap */}
        {showBag && <line x1="-15" y1="-5" x2="10" y2="30" stroke="#795548" strokeWidth="3" />}

        {/* Head */}
        <circle cx="0" cy="-30" r="22" fill={faceColor} />
        {/* Hair */}
        <ellipse cx="0" cy="-42" rx="22" ry="14" fill={hairColor} />
        <ellipse cx="-15" cy="-35" rx="8" ry="12" fill={hairColor} />
        <ellipse cx="15" cy="-35" rx="8" ry="12" fill={hairColor} />

        {/* Face */}
        {renderEyes()}
        {renderMouth()}

        {/* Blush */}
        <ellipse cx="-14" cy="-31" rx="5" ry="3" fill={blush} opacity="0.5" />
        <ellipse cx="14" cy="-31" rx="5" ry="3" fill={blush} opacity="0.5" />

        {/* Bag */}
        {showBag && <rect x="5" y="0" width="18" height="22" rx="5" fill="#D84315" />}
      </svg>
    </div>
  );
};

// Simplified figure for crowds or background
export const StickFigure: React.FC<{
  x: number;
  y: number;
  size?: number;
  color?: string;
}> = ({ x, y, size = 40, color = "#555" }) => (
  <div
    style={{
      position: "absolute",
      left: `${x}%`,
      top: `${y}%`,
      transform: "translate(-50%, -50%)",
    }}
  >
    <svg width={size} height={size * 1.5} viewBox="-15 -10 30 45">
      <circle cx="0" cy="-2" r="6" fill={color} />
      <line x1="0" y1="4" x2="0" y2="18" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="0" y1="8" x2="-7" y2="2" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="0" y1="8" x2="7" y2="2" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="0" y1="18" x2="-6" y2="28" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="0" y1="18" x2="6" y2="28" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  </div>
);

// Shadow figure for mysterious character
export const ShadowFigure: React.FC<{
  x: number;
  y: number;
  size?: number;
  opacity?: number;
}> = ({ x, y, size = 60, opacity = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: `${x}%`,
      top: `${y}%`,
      transform: "translate(-50%, -50%)",
      opacity,
    }}
  >
    <svg width={size * 1.2} height={size * 2} viewBox="-20 -30 40 70">
      {/* Shadow body */}
      <ellipse cx="0" cy="-2" rx="16" ry="20" fill="#1a1a2e" />
      {/* Hat */}
      <rect x="-18" y="-20" width="36" height="10" rx="3" fill="#1a1a2e" />
      <rect x="-12" y="-28" width="24" height="12" rx="4" fill="#1a1a2e" />
      {/* Eyes (glowing) */}
      <ellipse cx="-6" cy="-4" rx="3" ry="3.5" fill="#FF1744" opacity="0.8" />
      <ellipse cx="6" cy="-4" rx="3" ry="3.5" fill="#FF1744" opacity="0.8" />
      {/* Body */}
      <rect x="-14" y="18" width="28" height="35" rx="8" fill="#1a1a2e" />
      {/* Coat */}
      <path d="M-14,18 L-22,52 L14,52 L22,18 Z" fill="#1a1a2e" opacity="0.8" />
    </svg>
  </div>
);
