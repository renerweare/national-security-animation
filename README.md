# 禁毒动画 - Remotion

基于 Remotion 框架制作的禁毒教育动画短片，使用 TypeScript + React 编程式生成动画。

## 技术栈

- **Remotion** - 代码驱动动画框架
- **React 18** / **TypeScript**
- 1920×1080 @ 30fps

## 项目结构

```
src/
  index.ts          # 入口
  Root.tsx          # Composition 注册
  MainVideo.tsx     # 五幕组装
  components/       # 可复用组件
    Background.tsx
    Character.tsx
    Narrator.tsx
    ParticleEffect.tsx
    SceneTransition.tsx
    Scenery.tsx
    TitleCard.tsx
  scenes/           # 五幕场景
    Act1_Sunshine.tsx
    Act2_Mist.tsx
    Act3_Abyss.tsx
    Act4_Choice.tsx
    Act5_StandUp.tsx
```

## 运行

```bash
npm install
npm start
```

浏览器打开 http://localhost:3000 即可预览。

## License

MIT
