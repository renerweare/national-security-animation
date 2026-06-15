import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  spring,
} from "remotion";
import { Background, EVIL_BG, BLACK_BG, DARK_BG } from "../components/Background";
import { Narrator } from "../components/Narrator";
import { ParticleEffect } from "../components/ParticleEffect";
import { Character } from "../components/Character";
import { SceneTransition } from "../components/SceneTransition";

// Sub-scene 1: Swallow pill - body darkens (1:25-1:45, local 0-600)
const SwallowScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Color shift from normal to dark
  const bgShift = interpolate(frame, [0, 80], [0, 1], { extrapolateRight: "clamp" });
  const bgColor1 = `rgb(${Math.round(135 - bgShift * 115)}, ${Math.round(206 - bgShift * 186)}, ${Math.round(235 - bgShift * 215)})`;
  const bgColor2 = `rgb(${Math.round(224 - bgShift * 204)}, ${Math.round(247 - bgShift * 227)}, ${Math.round(250 - bgShift * 230)})`;

  const vineGrowth = spring({ frame: Math.max(0, frame - 60), fps: 30, config: { damping: 10, stiffness: 60 } });

  const charScale = 1 - interpolate(frame, [60, 280], [0, 0.15], { extrapolateRight: "clamp" });
  const charShake = Math.sin(frame * 0.6) * interpolate(frame, [120, 350], [0, 5], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <div style={{
        position: "absolute", inset: 0,
        background: `linear-gradient(180deg, ${bgColor1}, ${bgColor2})`,
      }} />

      {/* Transition circle */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        width: 10, height: 10, borderRadius: "50%",
        background: "#1a0024",
        transform: `translate(-50%, -50%) scale(${interpolate(frame, [0, 130], [0, 200], { extrapolateRight: "clamp" })})`,
        opacity: interpolate(frame, [0, 130], [0, 1], { extrapolateRight: "clamp" }),
      }} />

      {/* Xiao Ming — 放大 */}
      <Character
        x={50}
        y={55}
        mood={frame < 130 ? "neutral" : frame < 250 ? "scared" : "sick"}
        scale={charScale * 1.4}
      />

      {/* 黑色藤蔓 — 从画面顶部垂下，数量加多 */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "60%",
        opacity: vineGrowth,
        overflow: "hidden",
      }}>
        <svg width="1920" height="600" viewBox="0 0 1920 600" preserveAspectRatio="none">
          {/* Vine 1 */}
          <path d="M300,0 C280,80 320,160 290,250 C260,340 310,430 280,500" stroke="#1a1a1a" strokeWidth="8" fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - vineGrowth)} />
          {/* Vine 2 */}
          <path d="M500,0 C530,100 490,200 520,300 C550,400 510,480 530,550" stroke="#2d002d" strokeWidth="7" fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - vineGrowth * 0.85)} />
          {/* Vine 3 */}
          <path d="M700,0 C670,90 710,190 680,280 C650,370 690,450 660,530" stroke="#3d003d" strokeWidth="9" fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - vineGrowth * 0.9)} />
          {/* Vine 4 */}
          <path d="M900,0 C930,80 890,170 920,270 C950,360 910,440 940,520" stroke="#1a0033" strokeWidth="7" fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - vineGrowth * 0.8)} />
          {/* Vine 5 */}
          <path d="M1100,0 C1070,100 1110,200 1080,300 C1050,400 1090,490 1060,560" stroke="#2d003d" strokeWidth="8" fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - vineGrowth * 0.88)} />
          {/* Vine 6 */}
          <path d="M1300,0 C1330,70 1290,150 1320,240 C1350,330 1310,410 1340,500" stroke="#1a1a1a" strokeWidth="6" fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - vineGrowth * 0.82)} />
          {/* Vine 7 */}
          <path d="M1500,0 C1470,90 1510,180 1480,280 C1450,380 1490,470 1460,550" stroke="#3d003d" strokeWidth="7" fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - vineGrowth * 0.92)} />
          {/* Vine 8 */}
          <path d="M1700,0 C1730,80 1690,160 1720,250 C1750,350 1710,440 1740,530" stroke="#1a0033" strokeWidth="6" fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - vineGrowth * 0.78)} />
          {/* 刺 */}
          {[0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map((pos, i) => (
            <circle key={i} cx={450 + i * 200} cy={pos * 520} r={4} fill="#FF1744" opacity={vineGrowth * 0.8} />
          ))}
        </svg>
      </div>

      <Narrator
        text="一旦踏入，等待你的只有一条路——坠落。"
        startFrame={20}
        duration={350}
        color="#E0E0E0"
      />
    </AbsoluteFill>
  );
};

// Sub-scene 2: Body deterioration (1:45-2:05, local 600-1200)
const BodyDeterioration: React.FC = () => {
  const frame = useCurrentFrame();
  const decay = interpolate(frame, [0, 400], [0, 1], { extrapolateRight: "clamp" });

  const bgR = Math.round(255 - decay * 140);
  const bgG = Math.round(255 - decay * 220);
  const bgB = Math.round(255 - decay * 220);

  const sickColor = `rgb(${Math.round(255 - decay * 80)},${Math.round(204 - decay * 120)},${Math.round(128 - decay * 100)})`;

  const shakeX = Math.sin(frame * 1.5) * decay * 6;
  const shakeY = Math.cos(frame * 0.8) * decay * 3;

  return (
    <AbsoluteFill>
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(circle at center, rgb(${bgR},${bgG},${bgB}), rgb(${Math.round(100 + decay * 60)},${Math.round(5)},${Math.round(5)}))`,
      }} />
      <ParticleEffect count={45} colors={["#FF1744", "#B71C1C"]}
        minSize={8} maxSize={25} speed={0.35} type="smoke" seed={111} />

      {/* Character 逐渐恶化 — 居中放大 */}
      <div style={{
        position: "absolute", top: "45%", left: "50%",
        transform: `translate(-50%, -50%) translateX(${shakeX}px) translateY(${shakeY}px) scale(${1.5 + decay * 0.3})`,
      }}>
        <Character x={0} y={0} mood={decay > 0.3 ? "sick" : decay > 0.1 ? "scared" : "sad"}
          scale={1.0} color={sickColor} />
      </div>

      {/* 文字标注 */}
      <div style={{
        position: "absolute", top: "72%", left: "50%", transform: "translateX(-50%)",
        opacity: interpolate(frame, [60, 110], [0, 1], { extrapolateRight: "clamp" }),
      }}>
        <div style={{ display: "flex", gap: 60 }}>
          <div style={{ fontSize: 40, fontWeight: 900, color: "#FF5252", textAlign: "center" }}>器官衰竭</div>
          <div style={{ fontSize: 40, fontWeight: 900, color: "#FFD54F", textAlign: "center" }}>免疫崩溃</div>
          <div style={{ fontSize: 40, fontWeight: 900, color: "#FF8A80", textAlign: "center" }}>戒断反应</div>
        </div>
      </div>

      <Narrator text="摧毁的首先是你的身体。器官衰竭、免疫崩溃……" startFrame={30} duration={220} color="#FFCDD2" fontSize={38} />
      <Narrator text="你以为的'快感'，短暂如烟火；代价，漫长如地狱。" startFrame={250} duration={300} color="#FF5252" fontSize={38} />
    </AbsoluteFill>
  );
};

// Sub-scene 3: Family breaking (2:05-2:25, local 1200-1800)
const FamilyBreaking: React.FC = () => {
  const frame = useCurrentFrame();

  const photoCrack = interpolate(frame, [250, 350], [0, 1], { extrapolateRight: "clamp" });
  const photoSplit = interpolate(frame, [350, 450], [0, 100], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Background config={{ type: "gradient", colors: ["#263238", "#37474F", "#455A64"], direction: 180 }} />
      <ParticleEffect
        count={15}
        colors={["#757575", "#9E9E9E"]}
        minSize={3}
        maxSize={8}
        speed={0.2}
        type="rain"
        seed={222}
      />

      {/* 相册 — 居中 */}
      <div style={{
        position: "absolute", top: "15%", left: "50%",
        transform: `translateX(-50%)`,
        width: 500, height: 350,
        background: "#FFF8E1",
        borderRadius: 12,
        border: "10px solid #795548",
        boxShadow: "0 8px 40px rgba(0,0,0,0.6)",
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden",
      }}>
        <svg width="480" height="330" viewBox="0 0 480 330">
          <rect width="480" height="330" fill="#C8E6C9" />
          <rect y="250" width="480" height="80" fill="#81C784" />
          <circle cx="400" cy="60" r="40" fill="#FFD54F" />
          <circle cx="140" cy="110" r="25" fill="#FFCC80" />
          <rect x="125" y="135" width="30" height="80" rx="10" fill="#E91E63" />
          <circle cx="250" cy="100" r="28" fill="#FFCC80" />
          <rect x="234" y="128" width="32" height="90" rx="10" fill="#1565C0" />
          <circle cx="340" cy="130" r="20" fill="#FFCC80" />
          <rect x="330" y="150" width="20" height="50" rx="8" fill="#42A5F5" />
          <path d="M130,120 Q140,130 150,120" stroke="#D84315" strokeWidth="2" fill="none" />
          <path d="M240,110 Q250,120 260,110" stroke="#D84315" strokeWidth="2" fill="none" />
          <path d="M333,138 Q340,145 347,138" stroke="#D84315" strokeWidth="1.5" fill="none" />
          {/* 裂纹 — 从顶部逐渐碎裂 */}
          {photoCrack > 0 && (
            <>
              <path d="M250,0 L230,80 L270,130 L200,200 L220,270 L170,330" stroke="rgba(0,0,0,0.8)" strokeWidth="4" fill="none" opacity={photoCrack} />
              <path d="M230,80 L380,130" stroke="rgba(0,0,0,0.6)" strokeWidth="2.5" fill="none" opacity={photoCrack * 0.8} />
              <path d="M270,130 L340,200 L400,280" stroke="rgba(0,0,0,0.6)" strokeWidth="2" fill="none" opacity={photoCrack * 0.7} />
              <path d="M200,200 L140,260 L90,330" stroke="rgba(0,0,0,0.5)" strokeWidth="2" fill="none" opacity={photoCrack * 0.6} />
              <path d="M170,330 L220,330" stroke="rgba(0,0,0,0.7)" strokeWidth="3" fill="none" opacity={photoCrack} />
            </>
          )}
        </svg>

        {/* 分裂效果 */}
        {photoSplit > 0 && (
          <div style={{
            position: "absolute", inset: 0,
            background: "transparent",
            boxShadow: `inset ${photoSplit * 0.5}px 0 20px rgba(0,0,0,0.8)`,
            transform: `translateX(${photoSplit * 0.3}px)`,
            opacity: Math.max(0, 1 - photoSplit * 0.008),
          }} />
        )}
      </div>

      <Narrator
        text="然后是你的家庭。信任在欺骗中崩塌，亲人在痛苦中绝望。"
        startFrame={30}
        duration={500}
        color="#B0BEC5"
        fontSize={40}
      />
    </AbsoluteFill>
  );
};

// Sub-scene 4: Legal consequences (2:25-2:45, local 1800-2400)
const LegalConsequences: React.FC = () => {
  const frame = useCurrentFrame();

  // 警车从左向右行驶 — 持续时间更长
  const carX = interpolate(frame, [0, 400], [-25, 100], { extrapolateRight: "clamp" });
  // 手铐从上掉到中间
  const cuffY = spring({ frame: Math.max(0, frame - 180), fps: 30, config: { damping: 8, stiffness: 80 } });
  // 铁窗从中间放大
  const barsScale = spring({ frame: Math.max(0, frame - 360), fps: 30, config: { damping: 10, stiffness: 60 } });

  return (
    <AbsoluteFill>
      <Background config={BLACK_BG} />

      {/* 警灯闪烁 — 顶部+底边 */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 16, display: "flex" }}>
        {Array.from({ length: 60 }, (_, i) => (
          <div key={`top-${i}`} style={{ flex: 1, height: "100%",
            background: i % 2 === Math.floor(frame / 10) % 2 ? "#FF1744" : "#2979FF" }} />
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 16, display: "flex" }}>
        {Array.from({ length: 60 }, (_, i) => (
          <div key={`bot-${i}`} style={{ flex: 1, height: "100%",
            background: i % 2 === Math.floor(frame / 10) % 2 ? "#2979FF" : "#FF1744" }} />
        ))}
      </div>

      {/* 警车 — 大型，从左开到右 */}
      <div style={{
        position: "absolute", top: "45%", left: `${carX}%`,
        transform: "translate(-50%, -50%)",
        opacity: interpolate(frame, [0, 30, 420, 450], [0, 1, 1, 0], { extrapolateRight: "clamp" }),
      }}>
        <svg width="360" height="140" viewBox="0 0 360 140">
          <rect x="20" y="30" width="320" height="70" rx="14" fill="#FFFFFF" stroke="#333" strokeWidth="3" />
          <rect x="70" y="5" width="160" height="32" rx="8" fill="#FFFFFF" stroke="#333" strokeWidth="3" />
          <rect x="95" y="0" width="40" height="6" rx="3" fill={Math.floor(frame / 6) % 2 === 0 ? "#FF1744" : "#2979FF"} />
          <rect x="145" y="0" width="40" height="6" rx="3" fill={Math.floor(frame / 6) % 2 === 0 ? "#2979FF" : "#FF1744"} />
          <rect x="80" y="10" width="60" height="22" rx="4" fill="#81D4FA" />
          <rect x="160" y="10" width="60" height="22" rx="4" fill="#81D4FA" />
          <text x="180" y="78" textAnchor="middle" fontSize="28" fill="#D32F2F" fontWeight="bold" fontFamily="sans-serif">POLICE</text>
          <circle cx="80" cy="108" r="20" fill="#424242" stroke="#212121" strokeWidth="4" />
          <circle cx="280" cy="108" r="20" fill="#424242" stroke="#212121" strokeWidth="4" />
        </svg>
      </div>

      {/* 手铐 — 从上掉到中间 */}
      <div style={{
        position: "absolute",
        top: `${interpolate(cuffY, [0, 1], [-15, 42])}%`,
        left: "50%",
        transform: `translate(-50%, -50%)`,
        opacity: interpolate(frame, [180, 210, 500, 530], [0, 1, 1, 0], { extrapolateRight: "clamp" }),
        fontSize: 140,
        filter: "drop-shadow(0 0 30px rgba(255,0,0,0.6))",
      }}>
        ⛓️
      </div>

      {/* 铁窗 — 从中间放大覆盖手铐 */}
      <div style={{
        position: "absolute", top: "42%", left: "50%",
        transform: `translate(-50%, -50%) scale(${barsScale})`,
        opacity: interpolate(frame, [360, 390], [0, 1], { extrapolateRight: "clamp" }),
      }}>
        <div style={{ width: 340, height: 240, display: "flex", justifyContent: "space-around", position: "relative" }}>
          {Array.from({ length: 16 }, (_, i) => (
            <div key={i} style={{ width: 10, height: "100%", background: "linear-gradient(to bottom, #78909C, #455A64)", borderRadius: 5 }} />
          ))}
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 16, background: "#546E7A", borderRadius: 8 }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 16, background: "#546E7A", borderRadius: 8 }} />
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 12, background: "#546E7A", borderRadius: 6 }} />
        </div>
      </div>

      {/* 统计数字 — 移到上方避免与旁白重叠 */}
      {frame > 420 && (
        <div style={{
          position: "absolute", top: "62%", left: "50%", transform: "translateX(-50%)",
          display: "flex", gap: 100,
          opacity: interpolate(frame, [420, 450], [0, 1], { extrapolateRight: "clamp" }),
        }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 72, fontWeight: 900, color: "#FF1744", fontFamily: "'Courier New', monospace" }}>
              {Math.round(interpolate(frame, [420, 520], [0, 83], { extrapolateRight: "clamp" }))}%
            </div>
            <div style={{ fontSize: 28, color: "#B0BEC5", marginTop: 8 }}>走向犯罪</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 72, fontWeight: 900, color: "#FFD54F", fontFamily: "'Courier New', monospace" }}>
              {Math.round(interpolate(frame, [460, 560], [0, 56], { extrapolateRight: "clamp" }))}%
            </div>
            <div style={{ fontSize: 28, color: "#B0BEC5", marginTop: 8 }}>失去生命</div>
          </div>
        </div>
      )}

      <Narrator text="警车、手铐、铁窗……" startFrame={30} duration={250} color="#EF5350" />
      <Narrator text="更严重的是，法律的红线一旦触碰，人生的轨迹就再也无法回头。" startFrame={300} duration={280} color="#FFD54F" fontSize={38} />
    </AbsoluteFill>
  );
};

// Main Act 3
export const Act3_Abyss: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* 1:25-1:38 */}
      <Sequence from={0} durationInFrames={400}>
        <SwallowScene />
      </Sequence>

      {/* 1:38-1:58 */}
      <Sequence from={400} durationInFrames={600}>
        <SceneTransition type="dipToBlack" duration={15} />
        <BodyDeterioration />
      </Sequence>

      {/* 1:58-2:18 */}
      <Sequence from={1000} durationInFrames={600}>
        <FamilyBreaking />
      </Sequence>

      {/* 2:18-2:38 */}
      <Sequence from={1600} durationInFrames={600}>
        <LegalConsequences />
      </Sequence>
    </AbsoluteFill>
  );
};
