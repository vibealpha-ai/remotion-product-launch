# Remotion Product Launch Video

<p align="center">
  <img src="./demo/demo.gif" alt="Demo" width="800">
</p>

<p align="center">
  <em>Demo video for illustration purposes only, not investment advice.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Remotion-4.0-blue?style=flat-square" alt="Remotion">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/TailwindCSS-4.0-38B2AC?style=flat-square&logo=tailwind-css" alt="TailwindCSS">
  <img src="https://img.shields.io/badge/License-Apache%202.0-green?style=flat-square" alt="License">
</p>

<p align="center">
  <strong>English</strong> | <a href="./README.zh-CN.md">中文</a>
</p>

A sample project for creating product launch videos using [Remotion](https://remotion.dev) + React. This project demonstrates how to generate high-quality marketing videos with code, supporting both Chinese and English versions.

## Features

- **Multi-scene Animation Sequence** - 7 carefully designed scenes including intro, feature showcase, and outro
- **Bilingual Support** - `VAlpha-CN` (Chinese) and `VAlpha-EN` (English)
- **Modern Tech UI** - Quantum particle background, holographic HUD containers, cyber decode text effects
- **Smooth Transitions** - Built with Remotion's spring animations and interpolate
- **Fully Customizable** - Based on React components, easy to modify and extend

## Preview

The video contains the following scenes:

1. **Inspiration** - Brand intro, showcasing core value proposition
2. **Insights** - Real-time news feed display
3. **Strategy** - AI strategy generation demo
4. **Backtest** - Backtest data visualization
5. **Arena** - Multi-agent trading arena
6. **Avatar** - Digital avatar showcase
7. **Outro** - Closing CTA

## Quick Start

### Install Dependencies

```bash
npm install
```

### Start Preview

```bash
npm run dev
```

Visit http://localhost:3000 to view Remotion Studio.

### Render Video

```bash
# Render Chinese version
npm run render:cn

# Render English version
npm run render:en

# Render all versions
npm run render:all
```

### Upgrade Remotion

```bash
npm run upgrade
```

## Project Structure

```
src/
├── VAlpha/
│   └── VAlphaVideo.tsx   # Unified video component (supports i18n)
├── i18n/
│   └── translations.ts   # Internationalization config
├── Root.tsx              # Composition entry (VAlpha-CN / VAlpha-EN)
├── index.ts              # Remotion entry
└── index.css             # Global styles (TailwindCSS)

public/
├── assets/               # Static image assets
└── audio/                # Background music
```

## Customization

### Switch Language Version

The project supports Chinese and English. In Remotion Studio sidebar, select:
- `VAlpha-CN` - Chinese version
- `VAlpha-EN` - English version

Or render via command line:

```bash
npm run render:cn    # Render Chinese
npm run render:en    # Render English
```

### Add New Language

Edit `src/i18n/translations.ts` to add new language config, then register a new Composition in `Root.tsx`.

### Modify Theme Colors

Edit the `theme` object in `src/VAlpha/VAlphaVideo.tsx`:

```tsx
const theme = {
  bg: '#050505',           // Background
  primary: '#2563EB',      // Primary color
  accent: '#F59E0B',       // Accent color
  success: '#10B981',      // Success/gain color
  danger: '#EF4444',       // Danger/loss color
  // ...
};
```

### Adjust Video Duration

Edit the Composition config in `src/Root.tsx`:

```tsx
<Composition
  id="VAlpha-CN"
  durationInFrames={1080}  // Total frames (30fps = 36 seconds)
  fps={30}
  width={1920}
  height={1080}
/>
```

### Add/Modify Scenes

Each scene is an independent React component, arranged with `<Series.Sequence>`:

```tsx
<Series>
  <Series.Sequence durationInFrames={120}>
    <SceneInspiration t={t} />
  </Series.Sequence>
  {/* Add more scenes... */}
</Series>
```

## Tech Stack

- **[Remotion](https://remotion.dev)** - React video rendering framework
- **[React 19](https://react.dev)** - UI component library
- **[TypeScript](https://typescriptlang.org)** - Type safety
- **[TailwindCSS 4](https://tailwindcss.com)** - Styling framework
- **[Zod](https://zod.dev)** - Schema validation
- **[Cursor](https://cursor.com)** - AI-powered IDE for vibe coding
- **Nano Banana Pro** - Gemini AI image generator & photo editor

## Audio Credits

Background music from [SoundHelix](https://soundhelix.com). Please refer to their licensing terms for usage.

## Resources

- [Remotion Documentation](https://www.remotion.dev/docs/the-fundamentals)
- [Remotion Discord](https://discord.gg/6VzzNDwUwV)
- [Remotion GitHub](https://github.com/remotion-dev/remotion)

## License

This project is licensed under [Apache License 2.0](./LICENSE).

Note: Remotion itself may require an enterprise license for certain commercial uses. See [Remotion License](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md) for details.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/vibealpha-ai">VibeAlphaAi Team</a>
</p>
