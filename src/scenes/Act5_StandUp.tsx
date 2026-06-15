import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  spring,
} from "remotion";
import { Background, SUNNY_BG, RED_WARN_BG, GREEN_HOPE_BG } from "../components/Background";
import { Narrator } from "../components/Narrator";
import { TitleCard } from "../components/TitleCard";
import { ParticleEffect } from "../components/ParticleEffect";
import { Character, StickFigure } from "../components/Character";
import { Sun, Cloud, Tree, Grass, Road } from "../components/Scenery";
import { SceneTransition } from "../components/SceneTransition";

// Sub-scene 1: Action guide icons (3:30-3:50, local 0-600)
const ActionItem: React.FC<{
  icon: string;
  text: string;
  color: string;
  index: number;
}> = ({ icon, text, color, index }) => {
  const frame = useCurrentFrame();
  const delay = index * 80;
  const localFrame = Math.max(0, frame - delay);
  const scale = spring({ frame: localFrame, fps: 30, config: { damping: 12, stiffness: 100 } });
  const opacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 30,
      marginBottom: 40,
      transform: `scale(${scale})`,
      opacity,
    }}>
      <div style={{
        width: 100,
        height: 100,
        borderRadius: 24,
        background: `linear-gradient(135deg, ${color}44, ${color}22)`,
        border: `3px solid ${color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 48,
        boxShadow: `0 0 30px ${color}44`,
      }}>
        {icon}
      </div>
      <div style={{
        fontSize: 48,
        fontWeight: "bold",
        color: "white",
        fontFamily: '"Microsoft YaHei", sans-serif',
        textShadow: "0 2px 10px rgba(0,0,0,0.5)",
      }}>
        {text}
      </div>
    </div>
  );
};

const ActionGuide: React.FC = () => {
  const actions = [
    { icon: "🛑", text: '勇敢说"不"', color: "#FF1744" },
    { icon: "📞", text: "拨打110举报", color: "#2979FF" },
    { icon: "👨‍🏫", text: "向老师家长求助", color: "#00E676" },
    { icon: "🏥", text: "寻求正规戒毒帮助", color: "#FFD54F" },
  ];

  return (
    <AbsoluteFill>
      <Background config={{ type: "gradient", colors: ["#1B5E20", "#2E7D32", "#388E3C"], direction: 180 }} />
      <ParticleEffect
        count={25}
        colors={["#A5D6A7", "#C8E6C9", "#E8F5E9"]}
        minSize={2}
        maxSize={5}
        speed={0.4}
        type="float"
        seed={55}
      />
      {/* Shield icon */}
      <div style={{
        position: "absolute", top: "8%", left: "50%",
        transform: `translateX(-50%) scale(${spring({ frame: useCurrentFrame(), fps: 30, config: { damping: 10, stiffness: 100 } })})`,
        fontSize: 60,
      }}>
        🛡️
      </div>
      <div style={{
        position: "absolute", top: "25%", left: "50%",
        transform: "translateX(-50%)",
        display: "flex", flexDirection: "column",
      }}>
        {actions.map((action, i) => (
          <ActionItem key={i} {...action} index={i} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Sub-scene 2: Unity wall - people joining (3:50-4:05, local 600-1050)
const UnityWall: React.FC = () => {
  const frame = useCurrentFrame();

  const numPeople = Math.min(20, Math.floor(interpolate(frame, [0, 400], [1, 20], { extrapolateRight: "clamp" })));
  const wallProgress = interpolate(frame, [200, 400], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Background config={{ type: "gradient", colors: ["#1565C0", "#1976D2", "#42A5F5"], direction: 180 }} />
      <ParticleEffect
        count={40}
        colors={["#FFD54F", "#FFF176", "#FFFFFF"]}
        minSize={2}
        maxSize={4}
        speed={0.5}
        type="float"
        seed={66}
      />

      {/* 中间轮换图标 */}
      <div style={{
        position: "absolute", top: "28%", left: "50%",
        transform: `translate(-50%, -50%) scale(${spring({ frame: frame, fps: 30, config: { damping: 10, stiffness: 80 } })})`,
        fontSize: 90,
        opacity: 0.9,
        filter: "drop-shadow(0 0 30px rgba(255,255,255,0.5))",
      }}>
        {["🛡️", "✊", "🤝", "❤️", "🏛️"][Math.floor((frame / 90) % 5)]}
      </div>

      {/* People standing together forming a wall */}
      <div style={{
        position: "absolute", bottom: "15%", left: "5%", right: "5%",
        display: "flex", justifyContent: "space-around",
        alignItems: "flex-end",
      }}>
        {Array.from({ length: numPeople }, (_, i) => (
          <div key={i} style={{
            opacity: interpolate(frame, [i * 20, i * 20 + 20], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${(1 - interpolate(frame, [i * 20, i * 20 + 20], [0, 1], { extrapolateRight: "clamp" })) * 30}px)`,
          }}>
            <StickFigure x={0} y={0} size={45} color="#FFF" />
          </div>
        ))}
      </div>

      {/* Shield/barrier animation */}
      <div style={{
        position: "absolute", bottom: "8%", left: "5%", right: "5%",
        height: 8,
        background: `linear-gradient(to right, transparent, #FFD54F, #FFD54F, transparent)`,
        borderRadius: 4,
        transform: `scaleX(${wallProgress})`,
        boxShadow: "0 0 40px #FFD54F88",
        opacity: wallProgress,
      }} />

      {/* Flag */}
      <div style={{
        position: "absolute", top: "8%", left: "50%",
        transform: `translateX(-50%)`,
        opacity: interpolate(frame, [350, 400], [0, 1], { extrapolateRight: "clamp" }),
      }}>
        {/* Flag pole */}
        <div style={{ width: 6, height: 120, background: "#B0BEC5", margin: "0 auto", borderRadius: 3 }} />
        {/* Flag */}
        <div style={{
          width: 80, height: 55, background: "#D32F2F",
          position: "absolute", top: 10, left: 0,
          animation: "none",
        }}>
          {/* Stars */}
          <div style={{
            position: "absolute", top: 8, left: 8,
            fontSize: 10, color: "#FFD54F",
          }}>★</div>
          {[0, 1, 2, 3].map(j => (
            <div key={j} style={{
              position: "absolute", top: 5 + j * 12, right: 10,
              fontSize: 7, color: "#FFD54F",
            }}>★</div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 片段R — 禁毒呼吁 (3:50-4:05, local 1050-1200? No... let's put this between Q and Final)
// Actually, let's rewrite Final as 片段R with anti-drug message, then add 片段S
const FinalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - 1050);

  return (
    <AbsoluteFill>
      <Background config={SUNNY_BG} />
      <Cloud x={10} y={6} size={120} speed={0.03} opacity={0.9} />
      <Cloud x={55} y={4} size={100} speed={0.05} opacity={0.7} />
      <Cloud x={82} y={8} size={90} speed={0.04} opacity={0.8} />
      <Sun x={85} y={10} size={140} />
      <Tree x={12} y={44} scale={1.5} />
      <Tree x={25} y={42} scale={1.5} />
      <Tree x={75} y={43} scale={1.5} />
      <Tree x={89} y={45} scale={1.5} />
      <Road topY={65} />
      <Grass bottom={0} />

      {/* 爸爸 — 左 */}
      <Character x={35} y={58} mood="confident" scale={0.95}
        bodyColor="#1565C0" legColor="#0D47A1" hairColor="#1A1A1A" showBag={false} />
      {/* 小明 — 居中 */}
      <Character x={50} y={57} mood="confident" scale={1.0}
        bodyColor="#42A5F5" legColor="#1565C0" hairColor="#3E2723" />
      {/* 妈妈 — 右 */}
      <Character x={65} y={58} mood="happy" scale={0.9} direction="left"
        bodyColor="#E91E63" legColor="#AD1457" hairColor="#5D4037" showBag={false} />

      <ParticleEffect count={30} colors={["#FFF9C4", "#FFFFFF"]}
        minSize={2} maxSize={5} speed={0.5} type="float" seed={88} />

      {/* 禁毒呼唤 */}
      <div style={{
        position: "absolute", top: "22%", left: "50%",
        transform: `translate(-50%, -50%) scale(${spring({ frame: Math.max(0, frame - 20), fps: 30, config: { damping: 12, stiffness: 80 } })})`,
        opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateRight: "clamp" }),
        textAlign: "center",
      }}>
        <div style={{
          fontSize: 52, fontWeight: 900, color: "#FFFFFF",
          fontFamily: '"Microsoft YaHei", sans-serif',
          textShadow: "0 0 30px rgba(255,213,79,0.5), 0 4px 20px rgba(0,0,0,0.3)",
          letterSpacing: 10, lineHeight: 1.5,
        }}>
          拒绝毒品 · 从我做起
        </div>
        <div style={{
          fontSize: 38, fontWeight: 700, color: "#FFD54F",
          fontFamily: '"Microsoft YaHei", sans-serif',
          textShadow: "0 0 20px rgba(255,213,79,0.4), 0 2px 10px rgba(0,0,0,0.3)",
          letterSpacing: 14, marginTop: 12,
        }}>
          守护青春 · 守护家园
        </div>
        <div style={{
          fontSize: 40, fontWeight: 900, color: "#FFFFFF",
          fontFamily: '"Microsoft YaHei", sans-serif',
          textShadow: "0 0 25px rgba(255,255,255,0.5), 0 2px 10px rgba(0,0,0,0.3)",
          letterSpacing: 12, marginTop: 12,
        }}>
          维护国家安全
        </div>
        <div style={{
          fontSize: 36, fontWeight: 700, color: "#FFD54F",
          fontFamily: '"Microsoft YaHei", sans-serif',
          textShadow: "0 0 20px rgba(255,213,79,0.4), 0 2px 6px rgba(0,0,0,0.3)",
          letterSpacing: 8, marginTop: 10,
        }}>
          人人有责
        </div>
      </div>

    </AbsoluteFill>
  );
};

// 片段S — 感谢观看
const CreditsScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <Background config={{ type: "gradient", colors: ["#1B5E20", "#2E7D32", "#388E3C"], direction: 180 }} />
      <ParticleEffect count={30} colors={["#A5D6A7", "#FFF9C4"]}
        minSize={3} maxSize={7} speed={0.4} type="float" seed={99} />

      <div style={{
        position: "absolute", top: "40%", left: "50%",
        transform: `translate(-50%, -50%) scale(${spring({ frame: frame, fps: 30, config: { damping: 12, stiffness: 80 } })})`,
        opacity: interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" }),
        textAlign: "center",
      }}>
        <div style={{
          fontSize: 80, fontWeight: 900, color: "#FFD54F",
          fontFamily: '"Microsoft YaHei", sans-serif',
          textShadow: "0 0 40px rgba(255,213,79,0.6), 0 4px 20px rgba(0,0,0,0.5)",
          letterSpacing: 24,
        }}>
          感谢观看
        </div>
        <div style={{
          fontSize: 36, fontWeight: 600, color: "#C8E6C9",
          fontFamily: '"Microsoft YaHei", sans-serif',
          textShadow: "0 2px 10px rgba(0,0,0,0.3)",
          letterSpacing: 12, marginTop: 20,
        }}>
          远离毒品 · 珍爱生命
        </div>
      </div>

    </AbsoluteFill>
  );
};

// Main Act 5
export const Act5_StandUp: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* 3:30-3:50: Action guide */}
      <Sequence from={0} durationInFrames={600}>
        <SceneTransition type="dipToBlack" duration={15} />
        <ActionGuide />
        <Narrator
          text="面对毒品，我们要大声说——不！"
          startFrame={30}
          duration={250}
          color="#A5D6A7"
        />
        <Narrator
          text="发现涉毒行为，请立即拨打110。"
          startFrame={250}
          duration={320}
          color="#FFD54F"
          fontSize={42}
        />
      </Sequence>

      {/* 3:50-4:05: Unity wall */}
      <Sequence from={600} durationInFrames={450}>
        <UnityWall />
        <Narrator
          text="禁毒，是每一个公民的责任，更是国家安全的重要屏障。"
          startFrame={50}
          duration={380}
          color="#FFF9C4"
          fontSize={38}
        />
      </Sequence>

      {/* 4:05-4:12: 禁毒呼唤 */}
      <Sequence from={1050} durationInFrames={240}>
        <FinalScene />
      </Sequence>

      {/* 4:12-4:17: 感谢观看 */}
      <Sequence from={1290} durationInFrames={150}>
        <CreditsScene />
      </Sequence>
    </AbsoluteFill>
  );
};
