import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  spring,
} from "remotion";
import { Background, SUNNY_BG2, SUNNY_BG, EVIL_BG, GREEN_HOPE_BG } from "../components/Background";
import { Narrator } from "../components/Narrator";
import { ParticleEffect } from "../components/ParticleEffect";
import { Character } from "../components/Character";
import { Sun, Cloud, Tree, Grass } from "../components/Scenery";
import { SceneTransition } from "../components/SceneTransition";

// Sub-scene 1: Rewind to fork (2:45-3:00, local 0-450)
const RewindScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Rewind visual - RGB split and backwards motion
  const rewindProgress = interpolate(frame, [0, 300], [0, 1], { extrapolateRight: "clamp" });
  const reverseLines = Math.floor(frame * 4);

  return (
    <AbsoluteFill>
      <Background config={{ type: "gradient", colors: ["#1a1a2e", "#16213E", "#0F3460"], direction: 180 }} />

      {/* Rewind scanlines */}
      <div style={{
        position: "absolute", inset: 0,
        background: `repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.03) 3px, rgba(255,255,255,0.03) 6px)`,
      }} />

      {/* Reverse VHS-like lines */}
      <div style={{
        position: "absolute", inset: 0,
        background: `repeating-linear-gradient(0deg, rgba(255,255,255,0.02), rgba(255,255,255,0.02) 1px, transparent 1px, transparent ${Math.max(2, 20 - rewindProgress * 18)}px)`,
      }} />

      {/* Fast-moving timeline indicator */}
      <div style={{
        position: "absolute", top: `${(frame * 5) % 100}%`, left: 0, right: 0,
        height: 3, background: "#4FC3F7",
        opacity: 0.6,
      }} />

      {/* Rewind symbol */}
      <div style={{
        position: "absolute", top: "15%", left: "50%",
        transform: `translateX(-50%) scale(${spring({ frame, fps: 30, config: { damping: 10, stiffness: 100 } })})`,
        fontSize: 80,
      }}>
        ⏪
      </div>

      {/* Text */}
      <div style={{
        position: "absolute", top: "45%", left: "50%",
        transform: "translate(-50%, -50%)",
        textAlign: "center",
      }}>
        <div style={{
          fontSize: 64,
          fontWeight: "bold",
          color: "white",
          fontFamily: '"Microsoft YaHei", sans-serif',
          textShadow: "0 0 30px rgba(100,181,246,0.5)",
        }}>
          时光倒流
        </div>
      </div>

      <Narrator
        text="但如果，当初的选择不一样呢？"
        startFrame={200}
        duration={220}
        color="#B3E5FC"
      />
    </AbsoluteFill>
  );
};

// Sub-scene 2: Split screen - good vs bad (3:00-3:15, local 450-900)
const SplitScreenGood: React.FC = () => {
  const frame = useCurrentFrame();

  const sceneProgress = interpolate(frame, [0, 100], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      clipPath: `inset(0 ${100 - interpolate(frame, [0, 150], [50, 0], { extrapolateRight: "clamp" })}% 0 0)`,
    }}>
      <Background config={SUNNY_BG2} />
      <Cloud x={30} y={5} size={80} speed={0.03} opacity={0.7} />
      <Sun x={75} y={10} size={90} />
      <Tree x={15} y={40} />
      <Tree x={85} y={42} />
      <Grass bottom={0} />

      {/* Xiao Ming refuses, walks toward bright future — 放大，在左半屏 */}
      <Character
        x={interpolate(frame, [50, 350], [35, 25])}
        y={55}
        mood="confident"
        walking
        direction="left"
        scale={1.3}
      />

      {/* Bright path indicator */}
      <div style={{
        position: "absolute", bottom: "20%", left: "15%", right: "40%", height: 80,
        background: "linear-gradient(to top, #FFF9C4, #FFECB3 40%, transparent)",
        borderRadius: "40% 40% 0 0",
        opacity: sceneProgress * 0.6,
      }} />

      <ParticleEffect
        count={15}
        colors={["#FFF9C4", "#FFFFFF"]}
        minSize={2}
        maxSize={4}
        speed={0.5}
        type="float"
        seed={44}
      />
    </AbsoluteFill>
  );
};

const SplitScreenBad: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{
      clipPath: `inset(0 0 0 ${interpolate(frame, [0, 150], [50, 0], { extrapolateRight: "clamp" })}%)`,
      opacity: interpolate(frame, [300, 420], [1, 0], { extrapolateRight: "clamp" }),
    }}>
      <Background config={EVIL_BG} />
      <ParticleEffect
        count={20}
        colors={["#9C27B0", "#4A148C", "#000000"]}
        minSize={5}
        maxSize={15}
        speed={0.3}
        type="smoke"
        seed={33}
      />

      {/* Xiao Ming sinking — 在右半屏，放大 */}
      <Character
        x={60}
        y={interpolate(frame, [0, 200], [55, 75]) as number}
        mood="scared"
        scale={interpolate(frame, [0, 400], [1.3, 0.6], { extrapolateRight: "clamp" })}
      />

      {/* Dark vines pulling down */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translateX(-50%)" }}>
        <svg width="200" height="200" viewBox="-100 -100 200 200">
          {[0, 1, 2, 3, 4].map(i => (
            <path
              key={i}
              d={`M0,0 C${-20 + i * 10},${30 + i * 15} ${20 - i * 10},${50 + i * 20} 0,${80 + i * 15}`}
              stroke="#1a001a"
              strokeWidth="4"
              fill="none"
              opacity={spring({
                frame: frame - i * 30,
                fps: 30,
                config: { damping: 15, stiffness: 80 },
              })}
            />
          ))}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// Sub-scene 3: Future montage - good path (3:15-3:30) - but let's connect it
const GoodFuture: React.FC = () => {
  const frame = useCurrentFrame();

  // Graduation, job, marriage, family
  const stage = Math.floor(frame / 100);

  return (
    <AbsoluteFill style={{
      // Only show after bad side fades
      clipPath: `inset(0 ${Math.max(0, 100 - interpolate(frame, [300, 400], [0, 100]))}% 0 0)`,
    }}>
      <Background config={GREEN_HOPE_BG} />
      <Sun x={80} y={8} size={100} />
      <Cloud x={20} y={6} size={80} speed={0.02} opacity={0.6} />
      <Grass bottom={0} />

      {/* Graduation cap */}
      {frame < 120 && (
        <div style={{
          position: "absolute", top: "25%", left: "50%",
          transform: `translate(-50%, ${interpolate(frame, [0, 30], [-50, 0], { extrapolateRight: "clamp" })}px)`,
          opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" }),
        }}>
          <div style={{
            fontSize: 100, filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.3))",
          }}>
            🎓
          </div>
        </div>
      )}

      {/* Job - briefcase */}
      {frame >= 100 && frame < 200 && (
        <div style={{
          position: "absolute", top: "30%", left: "50%",
          transform: `translate(-50%, 0) scale(${spring({ frame: frame - 100, fps: 30, config: { damping: 12, stiffness: 100 } })})`,
        }}>
          <div style={{ fontSize: 100 }}>💼</div>
        </div>
      )}

      {/* Wedding rings */}
      {frame >= 200 && frame < 300 && (
        <div style={{
          position: "absolute", top: "30%", left: "50%",
          transform: `translate(-50%, 0)`,
          opacity: interpolate(frame, [200, 220], [0, 1], { extrapolateRight: "clamp" }),
        }}>
          <div style={{ fontSize: 100 }}>💍</div>
        </div>
      )}

      {/* Family with child */}
      {frame >= 300 && (
        <div style={{
          position: "absolute", top: "30%", left: "50%",
          transform: `translate(-50%, 0)`,
          opacity: interpolate(frame, [300, 320], [0, 1], { extrapolateRight: "clamp" }),
        }}>
          <div style={{ fontSize: 100 }}>👨‍👩‍👧</div>
        </div>
      )}

      {/* Xiao Ming walking on */}
      <Character
        x={interpolate(frame, [0, 350], [20, 60])}
        y={70}
        mood="confident"
        walking
        direction="right"
        scale={0.8}
      />
    </AbsoluteFill>
  );
};

// Main Act 4
export const Act4_Choice: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* 2:45-3:00: Rewind */}
      <Sequence from={0} durationInFrames={450}>
        <SceneTransition type="flash" duration={10} />
        <RewindScene />
      </Sequence>

      {/* 3:00-3:30: Split screen */}
      <Sequence from={450} durationInFrames={450}>
        <SplitScreenGood />
        <SplitScreenBad />
        <GoodFuture />
        <Narrator
          text="沉沦，终将让你失去一切。"
          startFrame={30}
          duration={200}
          color="#EF5350"
          fontSize={38}
        />
        <Narrator
          text="拒绝，意味着守住底线，拥抱未来。"
          startFrame={280}
          duration={180}
          color="#FFF9C4"
          fontSize={38}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
