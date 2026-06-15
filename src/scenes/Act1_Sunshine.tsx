import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { Background, SUNNY_BG, SUNNY_BG2 } from "../components/Background";
import { Narrator } from "../components/Narrator";
import { ParticleEffect } from "../components/ParticleEffect";
import { Sun, Cloud, Tree, Grass, Road } from "../components/Scenery";
import { Character } from "../components/Character";

// ============ 片段A：林荫道 (0:00-0:12) ============
const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const sunX = interpolate(frame, [0, 60], [-20, 85], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Background config={SUNNY_BG} />
      <Cloud x={18} y={4} size={140} speed={0.03} opacity={0.9} />
      <Cloud x={60} y={3} size={110} speed={0.05} opacity={0.7} />
      <Cloud x={88} y={7} size={100} speed={0.04} opacity={0.8} />
      <Sun x={sunX} y={10} size={160} startFrame={0} />

      {/* 左侧行道树 */}
      <Tree x={3} y={52} sway scale={1.8} />
      <Tree x={10} y={50} sway scale={1.8} />
      <Tree x={17} y={51} sway scale={1.8} />
      <Tree x={24} y={49} sway scale={1.8} />

      {/* 教学楼远景 */}
      <div
        style={{
          position: "absolute", right: "5%", top: "22%",
          width: 180, height: 260, background: "#FFF9C4",
          borderRadius: "8px 8px 0 0", border: "3px solid #E0E0E0", opacity: 0.85,
        }}
      >
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2].map((col) => (
            <div key={`${row}-${col}`} style={{
              position: "absolute", top: 15 + row * 65, left: 20 + col * 55,
              width: 30, height: 35, background: "#81D4FA",
              border: "2px solid #90A4AE", borderRadius: 2,
            }} />
          ))
        )}
        <div style={{
          position: "absolute", top: -20, left: -20,
          width: 220, height: 22, background: "#8D6E63", borderRadius: "4px 4px 0 0",
        }} />
      </div>

      <Road topY={68} />
      <Grass bottom={0} />
      <ParticleEffect count={25} colors={["#FFF9C4", "#FFECB3", "#FFFFFF"]}
        minSize={3} maxSize={6} speed={0.5} spread={5} type="float" seed={10} />

      <Character x={interpolate(frame, [0, 280], [5, 58])} y={62} mood="happy"
        walking direction="right" scale={1.1} />
    </AbsoluteFill>
  );
};

// ============ 片段C：操场 (0:15-0:18) ============
const SportsScene: React.FC = () => {
  const frame = useCurrentFrame();
  // 篮球在两人手部高度左右弹跳
  const ballX = 32 + Math.abs(Math.sin(frame * 0.08)) * 32;
  const ballTop = 62 + Math.sin(frame * 0.15) * 4;


  return (
    <AbsoluteFill>
      <Background config={{ type: "gradient", colors: ["#81D4FA", "#BBDEFB", "#E3F2FD"], direction: 180 }} />
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "55%",
        background: "#E8E8E8", border: "4px solid #BDBDBD",
      }} />
      {[0, 1, 2, 3].map((lane) => (
        <div key={`runway-${lane}`} style={{
          position: "absolute", bottom: `${8 + lane * 12}%`, left: "8%", right: "8%",
          height: 2, background: "white", opacity: 0.7,
        }} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={`rv-${i}`} style={{
          position: "absolute", bottom: "8%", left: `${14 + i * 15}%`,
          width: 2, height: "35%", background: "white", opacity: 0.5,
        }} />
      ))}
      <div style={{
        position: "absolute", top: "10%", right: "10%",
        width: 100, height: 12, background: "#FF5722",
        borderRadius: 6, boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
      }} />
      <div style={{
        position: "absolute", top: "4%", right: "14%",
        width: 6, height: 140, background: "#78909C", borderRadius: 3,
      }} />

      {/* 篮球 — 两人手部高度来回弹跳 */}
      <div style={{
        position: "absolute", left: `${ballX}%`, top: `${ballTop}%`,
        width: 55, height: 55, borderRadius: "50%",
        background: "radial-gradient(circle at 35% 35%, #FF8A65, #E64A19)",
        border: "3px solid #BF360C",
        transform: "translate(-50%, -50%)",
      }}>
        <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 3, background: "#BF360C" }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: 3, background: "#BF360C" }} />
      </div>

      <div style={{
        position: "absolute", left: "2%", top: "14%",
        width: 130, height: 200, background: "#CFD8DC",
        borderRadius: "8px 8px 0 0", border: "3px solid #90A4AE", opacity: 0.85,
      }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={`step-${i}`} style={{
            position: "absolute", bottom: i * 30 + 10, left: 5, right: 5,
            height: 8, background: "#90A4AE", borderRadius: 2,
          }} />
        ))}
      </div>

      <Character x={32} y={71} mood="happy" scale={1.0} bodyColor="#42A5F5" legColor="#1565C0" hairColor="#3E2723" />
      <Character x={64} y={71} mood="happy" scale={1.0} direction="left" bodyColor="#FF7043" legColor="#D84315" hairColor="#1A1A1A" />

      <div style={{
        position: "absolute", bottom: "10%", left: "50%", transform: "translateX(-50%)",
        fontSize: 32, fontWeight: "bold", color: "#0D47A1",
        fontFamily: '"Microsoft YaHei", sans-serif', letterSpacing: 6,
        textShadow: "0 1px 4px rgba(0,0,0,0.15)",
      }}>
        ▸ 操场 · 挥洒汗水 ◂
      </div>
    </AbsoluteFill>
  );
};

// ============ 片段D：家 (0:18-0:22) ============
const FamilyScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <Background config={{ type: "radial", colors: ["#FFF8E1", "#FFECB3", "#FFCC80"] }} />

      {/* 温暖灯光 */}
      <div style={{
        position: "absolute", top: "5%", left: "50%",
        transform: "translateX(-50%)",
        width: 80, height: 40,
        background: "radial-gradient(ellipse at center, #FFD54F 20%, transparent 100%)",
        opacity: 0.6,
      }} />

      {/* 一家三口并排 */}
      <Character x={30} y={55} mood="happy" scale={0.9}
        bodyColor="#1565C0" legColor="#0D47A1" hairColor="#1A1A1A" showBag={false} />
      <Character x={50} y={54} mood="happy" scale={0.85}
        bodyColor="#E91E63" legColor="#AD1457" hairColor="#5D4037" showBag={false} />
      <Character x={70} y={55} mood="happy" scale={0.78} direction="left"
        bodyColor="#42A5F5" legColor="#1565C0" hairColor="#3E2723" showBag />

      {/* 餐桌剪影 — 简单横条 */}
      <div style={{
        position: "absolute", bottom: "20%", left: "15%", right: "15%",
        height: 16, background: "#5D4037", borderRadius: 8,
        boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
      }} />

      {/* 简单饭菜文字 */}
      <div style={{
        position: "absolute", bottom: "26%", left: "50%",
        transform: "translateX(-50%)",
        fontSize: 60,
      }}>
        🍚
      </div>

      <div style={{
        position: "absolute", bottom: "14%", left: "50%", transform: "translateX(-50%)",
        fontSize: 24, fontWeight: "bold", color: "#4E342E",
        fontFamily: '"Microsoft YaHei", sans-serif', letterSpacing: 4,
      }}>
        一家人 · 在一起
      </div>
    </AbsoluteFill>
  );
};

// ============ 片段E：回顾 (0:22-0:25) ============
const ReviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const sunX = interpolate(frame, [0, 50], [60, 85], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Background config={SUNNY_BG2} />
      <Cloud x={25} y={5} size={130} speed={0.02} opacity={0.85} />
      <Cloud x={72} y={4} size={100} speed={0.04} opacity={0.7} />
      <Sun x={sunX} y={10} size={150} startFrame={0} />
      <Tree x={4} y={54} sway scale={1.7} />
      <Tree x={12} y={52} sway scale={1.7} />
      <Tree x={20} y={53} sway scale={1.7} />
      <div style={{
        position: "absolute", right: "4%", top: "20%",
        width: 160, height: 240, background: "#FFF9C4",
        borderRadius: "8px 8px 0 0", border: "3px solid #E0E0E0", opacity: 0.8,
      }}>
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <div key={`${row}-${col}`} style={{
              position: "absolute", top: 15 + row * 65, left: 20 + col * 45,
              width: 25, height: 30, background: "#81D4FA",
              border: "2px solid #90A4AE", borderRadius: 2,
            }} />
          ))
        )}
        <div style={{
          position: "absolute", top: -18, left: -15,
          width: 190, height: 20, background: "#8D6E63", borderRadius: "3px 3px 0 0",
        }} />
      </div>
      <Road topY={68} />
      <Grass bottom={0} />
      <ParticleEffect count={20} colors={["#FFF9C4", "#FFFFFF"]}
        minSize={2} maxSize={5} speed={0.5} type="float" seed={20} />
      <Character x={interpolate(frame, [0, 100], [20, 50])} y={62} mood="happy"
        walking direction="right" scale={1.1} />
    </AbsoluteFill>
  );
};

// ============ 片段F：岔路口 (0:25-0:40) ============
const ForkScene: React.FC = () => {
  const frame = useCurrentFrame();

  const darken = interpolate(frame, [30, 180], [0, 1], { extrapolateRight: "clamp" });
  const characterScale = interpolate(frame, [0, 50], [0.9, 1.0], { extrapolateRight: "clamp" });
  const charX = interpolate(frame, [0, 90], [25, 50], { extrapolateRight: "clamp" });

  // 天空从亮渐变到暗
  const skyR = Math.round(79 + darken * 40);
  const skyG = Math.round(195 - darken * 100);
  const skyB = Math.round(247 - darken * 130);
  const botR = Math.round(255 - darken * 80);
  const botG = Math.round(241 - darken * 100);
  const botB = Math.round(118 - darken * 80);

  return (
    <AbsoluteFill>
      <div style={{
        position: "absolute", inset: 0,
        background: `linear-gradient(180deg, rgb(${skyR},${skyG},${skyB}), rgb(${botR},${botG},${botB}))`,
      }} />
      <Cloud x={22} y={5} size={120} speed={0.02} opacity={0.5 - darken * 0.3} />
      <Cloud x={75} y={7} size={100} speed={0.03} opacity={0.45 - darken * 0.25} />
      {/* 太阳下落 */}
      <div style={{
        position: "absolute",
        left: "78%",
        top: `${12 + darken * 30}%`,
        width: 130,
        height: 130,
        borderRadius: "50%",
        background: `radial-gradient(circle at 40% 40%, #FFAB91, #FF7043)`,
        boxShadow: `0 0 ${60 + darken * 60}px #FF704366`,
        transform: "translate(-50%, -50%)",
        opacity: 1 - darken * 0.5,
      }} />

      <Tree x={3} y={55} sway scale={1.6} />
      <Tree x={14} y={53} sway scale={1.6} />
      <Tree x={25} y={54} sway scale={1.6} />

      {/* 简单马路 */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "18%" }}>
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "100%",
          background: `rgb(${Math.round(141 - darken * 60)},${Math.round(110 - darken * 50)},${Math.round(99 - darken * 50)})`,
        }} />
        {Array.from({ length: 14 }, (_, i) => (
          <div key={`mid-${i}`} style={{
            position: "absolute", bottom: "50%", left: `${i * 7 + 2}%`,
            width: 35, height: 6, background: "#FFD54F", borderRadius: 3,
          }} />
        ))}
      </div>

      {/* 暗雾覆盖全屏 */}
      <div style={{
        position: "absolute", inset: 0,
        background: `rgba(0,0,0,${darken * 0.5})`,
      }} />

      <Grass bottom={0} />
      <Character x={charX} y={61} mood="neutral" scale={characterScale} />

      <ParticleEffect count={15} colors={["#9C27B0", "#424242"]}
        minSize={10} maxSize={30} speed={0.25} spread={3} type="smoke" seed={99} />

    </AbsoluteFill>
  );
};

// ============ 主合成 ============
export const Act1_Sunshine: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* 片段A 0:00-0:08 — 林荫道 */}
      <Sequence from={0} durationInFrames={240}>
        <OpeningScene />
        <Narrator text="每个人的青春，都该像阳光一样灿烂。" startFrame={0} duration={220} />
      </Sequence>
      {/* 片段C 0:08-0:12 — 操场 */}
      <Sequence from={240} durationInFrames={120}>
        <SportsScene />
      </Sequence>
      {/* 片段D 0:12-0:17 — 家 */}
      <Sequence from={360} durationInFrames={150}>
        <FamilyScene />
      </Sequence>
      {/* 片段E 0:17-0:21 — 回顾 */}
      <Sequence from={510} durationInFrames={120}>
        <ReviewScene />
        <Narrator text="我们努力学习，追逐梦想，家人对我们满怀期待。" startFrame={0} duration={110} />
      </Sequence>
      {/* 片段F 0:21-0:27 — 岔路口 */}
      <Sequence from={630} durationInFrames={200}>
        <ForkScene />
        <Narrator text="可人生的岔路口，往往就在一念之间。" startFrame={60} duration={130} />
      </Sequence>
    </AbsoluteFill>
  );
};
