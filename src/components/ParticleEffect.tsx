import React, { useMemo } from "react";
import { useCurrentFrame, random, interpolate } from "remotion";

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  delay: number;
  opacity: number;
  color: string;
  driftX: number;
}

interface ParticleEffectProps {
  count?: number;
  colors?: string[];
  minSize?: number;
  maxSize?: number;
  spread?: number;
  speed?: number;
  type?: "float" | "rain" | "burst" | "smoke";
  seed?: number;
}

export const ParticleEffect: React.FC<ParticleEffectProps> = ({
  count = 30,
  colors = ["#ffffff"],
  minSize = 2,
  maxSize = 8,
  spread = 1,
  speed = 1,
  type = "float",
  seed = 42,
}) => {
  const frame = useCurrentFrame();

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: random(seed + i * 137) * 100,
      y: type === "rain" ? random(seed + i * 251) * -50 : random(seed + i * 73) * 100,
      size: minSize + random(seed + i * 337) * (maxSize - minSize),
      speed: 0.3 + random(seed + i * 449) * speed,
      delay: random(seed + i * 521) * 100,
      opacity: 0.3 + random(seed + i * 613) * 0.7,
      color: colors[Math.floor(random(seed + i * 797) * colors.length)],
      driftX: (random(seed + i * 881) - 0.5) * 2 * spread,
      rotation: random(seed + i * 953) * 360,
    }));
  }, [count, colors, minSize, maxSize, speed, type, spread, seed]);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {particles.map((p) => {
        let x: number, y: number, opacity: number;
        const t = frame * 0.5 * p.speed;

        if (type === "float") {
          x = p.x + Math.sin((t + p.delay) * 0.01 + p.id) * 3 * spread;
          y = p.y - ((t * 0.03 + p.delay * 0.1) % 110);
          opacity = p.opacity * (0.5 + 0.5 * Math.sin(t * 0.02 + p.id));
        } else if (type === "rain") {
          x = p.x + Math.sin(t * 0.005 + p.id) * 1;
          y = ((t * 0.8 + p.delay * 0.5) % 120) - 10;
          opacity = p.opacity * 0.6;
        } else if (type === "burst") {
          const burstT = Math.max(0, t - p.delay);
          const radius = burstT * 3 * spread;
          const angle = (p.id / count) * Math.PI * 2 + burstT * 0.01;
          x = 50 + Math.cos(angle) * radius;
          y = 50 + Math.sin(angle) * radius;
          opacity = Math.max(0, p.opacity - burstT * 0.01);
        } else {
          // smoke
          x = p.x + p.driftX * t * 0.02;
          y = p.y - t * 0.02;
          opacity = Math.max(0, p.opacity - t * 0.003);
        }

        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: p.color,
              opacity,
              transform: `rotate(${p.rotation + t * 0.5}deg)`,
            }}
          />
        );
      })}
    </div>
  );
};
