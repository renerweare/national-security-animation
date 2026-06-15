import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  spring,
} from "remotion";
import { Background, EVIL_BG, DARK_BG, RED_WARN_BG } from "../components/Background";
import { Narrator } from "../components/Narrator";
import { TitleCard } from "../components/TitleCard";
import { ParticleEffect } from "../components/ParticleEffect";
import { ShadowFigure } from "../components/Character";
import { SceneTransition } from "../components/SceneTransition";

// Sub-scene 1: Mysterious figure with pill (0:40-0:55, local 0-450)
const PillScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Figure approaches
  const figureX = interpolate(frame, [0, 200], [120, 45], { extrapolateRight: "clamp" });
  const figureOpacity = interpolate(frame, [0, 60], [0, 1], { extrapolateRight: "clamp" });
  const pillScale = spring({
    frame: Math.max(0, frame - 250),
    fps: 30,
    config: { damping: 10, stiffness: 120 },
  });
  const pillRotate = (frame - 250) * 2;
  const skullOpacity = interpolate(frame, [300, 400], [0, 0.8], { extrapolateRight: "clamp" });
  const vignetteOpacity = interpolate(frame, [200, 400], [0, 0.7], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Background config={DARK_BG} />
      {/* Street atmosphere */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "30%",
        background: "linear-gradient(to top, #1a1a2e, transparent)",
      }} />

      <ParticleEffect
        count={20}
        colors={["#9C27B0", "#673AB7", "#616161"]}
        minSize={3}
        maxSize={12}
        speed={0.4}
        type="smoke"
        seed={42}
      />

      {/* Dark vignette */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at center, transparent 40%, #000000cc 100%)",
        opacity: vignetteOpacity,
      }} />

      {/* Shadow figure — 放大 */}
      <ShadowFigure x={figureX} y={53} size={100} opacity={figureOpacity} />

      {/* Glowing pill — 放大 */}
      <div style={{
        position: "absolute",
        left: `${figureX + 3}%`,
        top: "40%",
        width: 80,
        height: 80,
        transform: `scale(${pillScale}) rotate(${pillRotate}deg)`,
        opacity: figureOpacity,
      }}>
        {/* Pill glow */}
        <div style={{
          position: "absolute", inset: -20,
          borderRadius: "50%",
          background: "radial-gradient(circle, #FF174488, #FF174422, transparent)",
          boxShadow: "0 0 60px #FF174466, 0 0 120px #FF174433",
        }} />
        {/* Pill shape */}
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: "conic-gradient(from 0deg, #FF1744, #FF6D00, #FFD600, #00E676, #2979FF, #D500F9, #FF1744)",
          boxShadow: "0 0 50px #FF174488, inset 0 0 15px rgba(255,255,255,0.3)",
        }} />
        {/* Skull overlay */}
        <div style={{
          position: "absolute", inset: 0, display: "flex",
          alignItems: "center", justifyContent: "center",
          fontSize: 40, opacity: skullOpacity,
        }}>
          ☠️
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Sub-scene 2: Drug disguise montage (0:55-1:10, local 450-900)
const DrugCard: React.FC<{ name: string; emoji: string; color: string; delay: number }> = ({
  name, emoji, color, delay,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - delay);
  const scale = spring({ frame: localFrame, fps: 30, config: { damping: 12, stiffness: 120 } });
  const opacity = interpolate(localFrame, [0, 10, 100, 120], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <div style={{
      position: "absolute",
      top: "35%",
      left: "50%",
      transform: `translate(-50%, -50%) scale(${scale})`,
      opacity,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 20,
    }}>
      <div style={{
        width: 240,
        height: 240,
        borderRadius: 32,
        background: `linear-gradient(135deg, ${color}44, ${color}22)`,
        border: `4px solid ${color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 100,
        boxShadow: `0 0 60px ${color}44`,
      }}>
        {emoji}
      </div>
      <div style={{
        fontSize: 48,
        fontWeight: "bold",
        color,
        fontFamily: '"Microsoft YaHei", sans-serif',
        textShadow: `0 0 30px ${color}66`,
        letterSpacing: 6,
      }}>
        {name}
      </div>
    </div>
  );
};

const DrugMontage: React.FC = () => {
  const frame = useCurrentFrame();

  const drugs = [
    { name: "摇头丸", emoji: "🍬", color: "#FF1744", delay: 0 },
    { name: "LSD邮票", emoji: "🏷️", color: "#D500F9", delay: 80 },
    { name: "奶茶粉", emoji: "🧋", color: "#FF6D00", delay: 160 },
    { name: "彩虹烟", emoji: "🌈", color: "#00E676", delay: 240 },
    { name: "笑气", emoji: "💨", color: "#2979FF", delay: 320 },
  ];

  return (
    <AbsoluteFill>
      <Background config={EVIL_BG} />
      <ParticleEffect
        count={30}
        colors={["#9C27B0", "#E91E63", "#FF5722", "#673AB7"]}
        minSize={2}
        maxSize={6}
        speed={0.5}
        type="float"
        seed={77}
      />
      {drugs.map((drug, i) => (
        <DrugCard key={i} {...drug} />
      ))}
    </AbsoluteFill>
  );
};

// Sub-scene 3: Warning text (1:10-1:25, local 900-1350)
const WarningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame * 0.5) * Math.exp(-frame * 0.003) * 8;

  return (
    <AbsoluteFill>
      <Background config={RED_WARN_BG} />
      {/* Flashing effect */}
      <div style={{
        position: "absolute", inset: 0,
        background: `rgba(255,0,0,${0.08 + Math.sin(frame * 0.15) * 0.05})`,
      }} />
      {/* Warning stripes */}
      <div style={{
        position: "absolute", inset: 0,
        background: `repeating-linear-gradient(-45deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 80px)`,
      }} />
      {/* Siren lights */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 8,
        display: "flex",
      }}>
        {Array.from({ length: 60 }, (_, i) => (
          <div key={i} style={{
            flex: 1, height: "100%",
            background: i % 2 === Math.floor(frame / 8) % 2 ? "#FF1744" : "#2979FF",
          }} />
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 8, display: "flex" }}>
        {Array.from({ length: 60 }, (_, i) => (
          <div key={i} style={{
            flex: 1, height: "100%",
            background: i % 2 === Math.floor(frame / 8) % 2 ? "#2979FF" : "#FF1744",
          }} />
        ))}
      </div>

      <div style={{
        position: "absolute", top: "30%", left: "50%",
        transform: `translate(-50%, -50%) translateX(${shake}px)`,
        textAlign: "center",
      }}>
        <div style={{
          fontSize: 120,
          fontWeight: 900,
          color: "#FFD54F",
          fontFamily: '"Microsoft YaHei", sans-serif',
          textShadow: "0 0 40px #FF1744, 0 4px 20px rgba(0,0,0,0.8)",
          letterSpacing: 16,
          lineHeight: 1.3,
        }}>
          毒品
        </div>
        <div style={{
          fontSize: 72,
          fontWeight: 900,
          color: "#FFFFFF",
          fontFamily: '"Microsoft YaHei", sans-serif',
          textShadow: "0 0 30px #FF174488, 0 4px 20px rgba(0,0,0,0.8)",
          letterSpacing: 24,
          marginTop: 10,
        }}>
          一次都不能碰
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Main Act 2
export const Act2_Mist: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* 0:40-0:55 */}
      <Sequence from={0} durationInFrames={450}>
        <PillScene />
        <Narrator
          text="当'朋友'递来一颗'糖果'，当好奇心遇上了伪装……"
          startFrame={60}
          duration={350}
          color="#E0E0E0"
        />
      </Sequence>
      {/* 0:55-1:10 */}
      <Sequence from={450} durationInFrames={450}>
        <SceneTransition type="dipToBlack" duration={20} color="#1A0024" />
        <DrugMontage />
        <Narrator
          text="它们披着'潮流'、'减压'的外衣，却藏着一副狰狞的面孔。"
          startFrame={20}
          duration={400}
          color="#CE93D8"
          fontSize={42}
        />
      </Sequence>
      {/* 1:10-1:25 */}
      <Sequence from={905} durationInFrames={450}>
        <SceneTransition type="flash" duration={20} />
        <WarningScene />
        <Narrator
          text="毒品，一次都不能碰。因为没有人，能只碰一次。"
          startFrame={30}
          duration={400}
          color="#FFD54F"
          fontSize={42}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
