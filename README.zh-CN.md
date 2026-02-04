# Remotion 产品发布视频

<p align="center">
  <img src="./demo/demo.gif" alt="Demo" width="800">
</p>

<p align="center">
  <em>Demo 视频仅供演示，不构成投资建议。</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Remotion-4.0-blue?style=flat-square" alt="Remotion">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/TailwindCSS-4.0-38B2AC?style=flat-square&logo=tailwind-css" alt="TailwindCSS">
  <img src="https://img.shields.io/badge/License-Apache%202.0-green?style=flat-square" alt="License">
</p>

<p align="center">
  <a href="./README.md">English</a> | <strong>中文</strong>
</p>

使用 [Remotion](https://remotion.dev) + React 创建产品发布视频的示例项目。本项目展示了如何用代码生成高质量的营销视频，支持中英文双语版本。

## 功能特点

- **多场景动画序列** - 7 个精心设计的场景，包括开场、功能展示、结尾等
- **中英文双语版本** - `VAlpha-CN` (中文) 和 `VAlpha-EN` (英文)
- **现代科技风 UI** - 量子粒子背景、全息 HUD 容器、赛博解码文字效果
- **流畅转场动画** - 使用 Remotion 的 spring 动画和 interpolate 实现
- **完全可定制** - 基于 React 组件，易于修改和扩展

## 预览

视频包含以下场景：

1. **Inspiration** - 品牌开场，展示核心价值主张
2. **Insights** - 实时资讯流展示
3. **Strategy** - AI 策略生成演示
4. **Backtest** - 回测数据可视化
5. **Arena** - 多智能体竞技场
6. **Avatar** - 数字分身展示
7. **Outro** - 结尾 CTA

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动预览

```bash
npm run dev
```

浏览器访问 http://localhost:3000 查看 Remotion Studio。

### 渲染视频

```bash
# 渲染中文版
npm run render:cn

# 渲染英文版
npm run render:en

# 渲染全部版本
npm run render:all
```

### 升级 Remotion

```bash
npm run upgrade
```

## 项目结构

```
src/
├── VAlpha/
│   └── VAlphaVideo.tsx   # 统一的视频组件 (支持国际化)
├── i18n/
│   └── translations.ts   # 国际化翻译配置
├── Root.tsx              # Composition 入口 (VAlpha-CN / VAlpha-EN)
├── index.ts              # Remotion 入口
└── index.css             # 全局样式 (TailwindCSS)

public/
├── assets/               # 静态图片资源
└── audio/                # 背景音乐
```

## 自定义配置

### 切换语言版本

项目支持中英文双语，在 Remotion Studio 左侧边栏选择：
- `VAlpha-CN` - 中文版
- `VAlpha-EN` - 英文版

或通过命令行渲染：

```bash
npm run render:cn    # 渲染中文版
npm run render:en    # 渲染英文版
```

### 添加新语言

编辑 `src/i18n/translations.ts`，添加新的语言配置，然后在 `Root.tsx` 中注册新的 Composition。

### 修改主题配色

编辑 `src/VAlpha/VAlphaVideo.tsx` 中的 `theme` 对象：

```tsx
const theme = {
  bg: '#050505',           // 背景色
  primary: '#2563EB',      // 主色调
  accent: '#F59E0B',       // 强调色
  success: '#10B981',      // 成功/上涨色
  danger: '#EF4444',       // 危险/下跌色
  // ...
};
```

### 调整视频时长

编辑 `src/Root.tsx` 中的 Composition 配置：

```tsx
<Composition
  id="VAlpha-CN"
  durationInFrames={1080}  // 总帧数 (30fps = 36秒)
  fps={30}
  width={1920}
  height={1080}
/>
```

### 添加/修改场景

每个场景都是独立的 React 组件，使用 `<Series.Sequence>` 编排：

```tsx
<Series>
  <Series.Sequence durationInFrames={120}>
    <SceneInspiration t={t} />
  </Series.Sequence>
  {/* 添加更多场景... */}
</Series>
```

## 技术栈

- **[Remotion](https://remotion.dev)** - React 视频渲染框架
- **[React 19](https://react.dev)** - UI 组件库
- **[TypeScript](https://typescriptlang.org)** - 类型安全
- **[TailwindCSS 4](https://tailwindcss.com)** - 样式框架
- **[Zod](https://zod.dev)** - Schema 验证
- **[Cursor](https://cursor.com)** - AI 编程 IDE，Vibe Coding 工具
- **Nano Banana Pro** - Gemini AI 图片生成与编辑

## 音频版权

背景音乐来自 [SoundHelix](https://soundhelix.com)，使用请遵守其许可条款。

## 相关资源

- [Remotion 文档](https://www.remotion.dev/docs/the-fundamentals)
- [Remotion Discord](https://discord.gg/6VzzNDwUwV)
- [Remotion GitHub](https://github.com/remotion-dev/remotion)

## 开源协议

本项目采用 [Apache License 2.0](./LICENSE) 开源协议。

注意：Remotion 本身对于某些商业用途可能需要企业许可证，详见 [Remotion License](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md)。

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/vibealpha-ai">VibeAlphaAi Team</a>
</p>
