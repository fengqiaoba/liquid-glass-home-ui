# Liquid Glass Home UI

**Apple iOS 26 Liquid Glass Smart Home Design System, Dual-Mode Design Tokens, 64 SF-Style Smart Home SVG Icons & Accessible React Primitives**

一套专为智能家居中控打造的 **Apple iOS 26 液态玻璃设计系统**：涵盖浅深双模 Design Tokens、64 枚统一重绘的 SF Symbols 6 风格智能家居矢量图标库、零依赖 React 基础玻璃组件、完整设计规范文档，以及零依赖开箱即用的交互式展示台。

[![License: MIT](https://img.shields.io/badge/License-MIT-0284C7.svg)](./LICENSE)
[![Icons: 64 SVGs](https://img.shields.io/badge/Icons-64%20SF--Style%20SVGs-0D9488.svg)](./icons/manifest.json)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-169040.svg)](#quick-start)

> **Live Interactive Showcase (在线交互式展示台)**: [https://fengqiaoba.github.io/liquid-glass-home-ui/](https://fengqiaoba.github.io/liquid-glass-home-ui/)

---

## Preview (浅深双模预览)

| Light Glass (浅色玻璃模式) | Dark Glass (深色玻璃模式) |
| :---: | :---: |
| ![Liquid Glass Light Mode](./docs/assets/preview-light.png) | ![Liquid Glass Dark Mode](./docs/assets/preview-dark.png) |

---

## Core Highlights (核心特性)

- **Optically Neutral Liquid Glass (光学中性液态玻璃)** — Dual-rim specular bevels, decoupled `::before` backdrop blur to eliminate nested-blur flicker, and resting `transform: none` for razor-sharp subpixel typography.
- **Single-Source Light & Dark Tokens (单源浅深双模令牌)** — Standard CSS Space-Toggle variables (`tokens/liquid-glass-tokens.css`) paired with machine-readable `tokens/tokens.json` for Figma & Style Dictionary.
- **64 Redrawn SF-Style Smart Home Icons (64 枚统一几何重绘图标)** — Aligned to a `24×24` optical grid (`stroke-width: 1.75`, round caps & joins), including 7 precision-crafted climate airflow & auxiliary heat icons (`swingV`, `swingH`, `windDir`, `indirectWind`, `breezeless`, `naturalWind`, `auxHeat`). Every `.svg` can be dragged straight into Figma or imported via React.
- **80/20 Drawer Ergonomics & Foldable Duo Layout (80/20 抽屉规范与折叠双屏)** — Sticky `71px` single-row footer, `0px` switch height shift, `44×44px` hit target expansion, and `@container duo (min-width: 620px)` `28px` crease-safe dual-pane layout.
- **Native iOS 26 Cross-Slide Motion (原生微移溶解翻页)** — Direction-aware `±24px` `260ms` `cubic-bezier(0.32, 0.72, 0, 1)` page transitions synced with an elastic glass Dock lens.
- **Zero-Dependency Interactive Showcase (零依赖单页展示台)** — Open `index.html` directly in any modern browser to explore Light/Dark modes, copy CSS token names, search & copy all 64 SVGs, and play with live components.

---

## Repository Structure (仓库结构)

```text
liquid-glass-home-ui/
├── LICENSE                              # MIT License (Copyright 2026 fengqiaoba)
├── README.md                            # Bilingual overview & quick start
├── index.html                           # Zero-dependency interactive Showcase (GitHub Pages entry)
├── docs/
│   ├── 01-liquid-glass-principles.md    # Layered glass, decoupled blur, crisp text & zero-middot rules
│   ├── 02-design-tokens.md              # Complete Light/Dark token tables, radii, motion & z-index
│   ├── 03-drawer-80-20-ergonomics.md    # 80/20 progressive disclosure, 71px footer & 44px touch targets
│   ├── 04-foldable-duo-layout.md        # 28px crease-safe foldable dual-screen adaptive architecture
│   ├── 05-page-transitions.md           # +-24px 260ms Cross-Slide transitions & elastic Dock lens
│   └── assets/                          # Light & Dark mode high-resolution showcase previews
├── tokens/
│   ├── liquid-glass-tokens.css          # Standalone Light/Dark CSS custom properties
│   └── tokens.json                      # Machine-readable Design Tokens JSON
├── icons/
│   ├── manifest.json                    # Structured 64-icon catalog (5 categories, EN/ZH metadata)
│   ├── svg/                             # 64 standalone 24x24 .svg files ready for Figma & web
│   └── react/
│       ├── Icons.tsx                    # Zero-dependency strict TypeScript <Icon name="..." />
│       └── CurtainSvg.tsx               # Live 0-100% motorized curtain SVG + progress ring disc
└── components/
    ├── index.ts                         # Unified TypeScript barrel exports
    ├── styles/
    │   └── liquid-glass-primitives.css  # Clean open-source primitives stylesheet
    ├── LiquidRange.tsx                  # 60fps pointer-capture slider with pointercancel protection
    ├── IosSwitch.tsx                    # WAI-ARIA role="switch" accessible iOS toggle
    ├── CollapsibleSection.tsx           # 80/20 smooth disclosure panel with HTML inert isolation
    └── SheetLayout.tsx                  # Three-part drawer skeleton with sticky 71px footer
```

---

## Quick Start (快速上手)

### 1. Browse Offline or via GitHub Pages (直接浏览展示台)

Open `index.html` directly in your browser, or visit the live showcase at [https://fengqiaoba.github.io/liquid-glass-home-ui/](https://fengqiaoba.github.io/liquid-glass-home-ui/).

### 2. Import Design Tokens & Primitives CSS (引入设计令牌与基础样式)

```css
/* Tokens only */
@import "./tokens/liquid-glass-tokens.css";

/* Or complete component primitives (automatically imports tokens) */
@import "./components/styles/liquid-glass-primitives.css";
```

Switch theme mode anytime via the root attribute (or omit it to follow system preference):

```html
<html data-theme="light"> <!-- or data-theme="dark" -->
```

### 3. Use React Primitives & Icons (使用 React 组件与图标)

```tsx
import { useState } from "react";
import {
  Icon,
  CurtainProgressDisc,
  LiquidRange,
  IosSwitch,
  CollapsibleSection,
  SheetLayout,
} from "./components";

export function ClimateCardExample() {
  const [power, setPower] = useState(true);
  const [brightness, setBrightness] = useState(72);

  return (
    <div className="glass-card on-cool" style={{ padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <Icon name="indirectWind" size={20} />
          <strong>Living Room Climate</strong>
        </span>
        <IosSwitch checked={power} onChange={setPower} label="Toggle climate power" />
      </div>

      <div style={{ marginTop: 14 }}>
        <LiquidRange
          min={0}
          max={100}
          value={brightness}
          className="ios-range has-fill"
          ariaLabel="Fan speed"
          onLiveChange={setBrightness}
          onCommit={setBrightness}
        />
      </div>

      <div style={{ marginTop: 14 }}>
        <CollapsibleSection title="Advanced Airflow" summary="Indirect" defaultOpen={false}>
          <div style={{ display: "flex", gap: 10 }}>
            <Icon name="swingV" />
            <Icon name="swingH" />
            <Icon name="breezeless" />
            <CurtainProgressDisc openPct={brightness} />
          </div>
        </CollapsibleSection>
      </div>
    </div>
  );
}
```

---

## 64-Icon Library Overview (64 枚图标分类总览)

| Category (分类) | Count | Highlights (代表图标) |
| :--- | :---: | :--- |
| Climate & Airflow (气候与风向) | 14 | `snowflake`, `sun`, `fan`, `purifier`, `swingV`, `swingH`, `windDir`, `indirectWind`, `breezeless`, `naturalWind`, `auxHeat` |
| Lighting & Scenes (照明与场景) | 5 | `bulb`, `moon`, `sparkles`, `eye`, `screen` |
| Appliances & Utility (家电与厨卫) | 13 | `robot`, `fridge`, `flame`, `washer`, `dishwasher`, `hood`, `bathHeater`, `curtain`, `hanger`, `speaker`, `lock`, `smartBed`, `claw` |
| Space Navigation (空间导航) | 10 | `home`, `sofa`, `bed`, `kitchen`, `balcony`, `doorOut`, `personOut`, `back`, `chevron`, `chevronDown` |
| Controls & System (交互与系统) | 22 | `gear`, `power`, `play`, `pause`, `stop`, `sliders`, `log`, `shield`, `alert`, `volume`, `refresh`, `wifi` |

---

## License

Released under the [MIT License](./LICENSE). Copyright (c) 2026 fengqiaoba.
