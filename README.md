# Liquid Glass Home UI

**Apple iOS 26 Liquid Glass Smart Home Design System v2.0 — Live Single/Duo Interactive Mockup Studio, 6 Playable Component Labs, 64 SF-Style SVG Icons & 7 Zero-Dependency React Primitives**

一套专为智能家居中控打造的 **Apple iOS 26 液态玻璃设计系统 v2.0**：内置高保真「单屏 iPhone ⇄ 双屏 iPhone Duo」实时可交互模拟样机、6 大可玩组件实验室（动态图标、滑动分段控制器、步进器与竖向调光柱、三段式抽屉与确认弹窗、44px 触摸热区透视）、浅深双模 Design Tokens、64 枚统一重绘 SF 风格矢量图标与 7 大零依赖 React 基础原语。

[![License: MIT](https://img.shields.io/badge/License-MIT-0284C7.svg)](./LICENSE)
[![Version: v2.0](https://img.shields.io/badge/Version-v2.0-007AFF.svg)](https://fengqiaoba.github.io/liquid-glass-home-ui/)
[![Icons: 64 SVGs](https://img.shields.io/badge/Icons-64%20SF--Style%20SVGs-0D9488.svg)](./icons/manifest.json)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-169040.svg)](#quick-start)

> **Live Interactive Showcase & Mockup Studio (在线实时体验)**: [https://fengqiaoba.github.io/liquid-glass-home-ui/](https://fengqiaoba.github.io/liquid-glass-home-ui/)

---

## v2.0 Live Preview (双屏模拟样机、动态图标实验室与深色抽屉预览)

| Dual-Screen iPhone Duo Mockup (Light Glass) | Dark Glass AC Drawer + PTC Aux Heat |
| :---: | :---: |
| ![Dual-Screen iPhone Duo Mockup](./docs/assets/preview-duo-mockup.png) | ![Dark Glass AC Drawer](./docs/assets/preview-dark-drawer.png) |

| Dynamic Animated Icons & Micro-Motion Lab | Classic Light & Dark Overview |
| :---: | :---: |
| ![Dynamic Icons Lab](./docs/assets/preview-dynamic-labs.png) | ![Liquid Glass Dark Overview](./docs/assets/preview-dark.png) |

---

## What Is New in v2.0 (v2.0 核心升级亮点)

1. **Built-in Live Interactive Mockup Studio (`#mockup`)**
   - **Single-Screen iPhone ⇄ Dual-Screen iPhone Duo (`28px` Crease-Safe)**: Smoothly expands from `390px` to `792px` with left-pane climate/appliances, right-pane lighting, `28px` hinge crease guide, and centered `420px` floating Liquid Glass Dock.
   - **Apple Native Cross-Slide (`±24px`, `260ms`)**: Direction-aware room tab transitions (`首页 / 客厅 / 卧室 / 厨卫`) synced with an elastic glass Dock lens.
   - **Scheme A 44px Pending Alert Bar + Dual-Tab Center (`待处理 | 进行中`)**: Resolve pending alerts live (`一键关灯`, `重置滤网`) and watch the home alert bar automatically collapse to `0px`; trigger simulated urgent alerts anytime.
   - **3 Drag-to-Dismiss Liquid Glass Device Drawers**:
     - **Air Conditioner Drawer**: `0.5°` Hero Stepper + 5 HVAC modes (switching to `制热` reveals the PTC `电辅热` coil card; `制冷` hides it) + 6-speed sliding fan control + 4 airflow toggles + dual 6-step fixed wind direction controls + 80/20 collapsible section.
     - **Ambient Light Drawer**: Draggable vertical iOS dimmer pillar + `2700K–6500K` color temperature slider + 3 presets + strict `0px` ON/OFF height shift.
     - **Smart Curtain Drawer**: `1%` Hero Stepper + live single-side right-stacking dynamic Curtain SVG + 4 operating modes + sticky 3-button motor controls (`拉开透光 / 暂停 / 拉上遮光`).
2. **6 Playable Component Labs (`#playground`)**
   - **Dynamic Animated Icons Lab**: Live 0-100% single-side Curtain SVG + circular progress ring, multi-speed circulation fan (`0 / 1 / 3 / 6`), 7 clickable redrawn AC airflow & PTC icons, and real-axis appliance micro-motions (robot vacuum radar pulse, dishwasher spray wave, water heater flame halo, washer drum spin).
   - **Liquid Segmented Controls Family**: 3-step, 5-step, 6-step, and dual-tab segmented controls with DOM-measured sliding glass pill indicators (`cubic-bezier(0.32, 0.72, 0, 1)`).
   - **Hero Steppers + Vertical Dimmer + LiquidRange**: `0.5°` & `1%` tabular-numeral steppers paired with a live interactive bulb preview driven by vertical dimming and Kelvin color temperature.
   - **Standalone Drawer, ConfirmDialog (`Escape` key) & High-Z Toast (`z-index: 75`)**: Verify proper elevation layering (`z-60 < z-70 < z-75`) in real time.
   - **Accessibility & 44px Hit-Target Inspector**: Live `role="switch"`, `aria-checked`, `inert` telemetry plus a one-click **"显示 44px 触摸热区轮廓"** visual overlay mode.
   - **Design Tokens & 64 SF-Style Icons Browser**: Click any CSS custom property or SVG icon to copy directly to clipboard.

---

## 7 Zero-Dependency React Primitives (`components/`)

| Component | Description | Key Highlights |
| :--- | :--- | :--- |
| `SegmentedControl.tsx` | Sliding-pill Liquid Glass segmented control | Real DOM-measured pill geometry, `ResizeObserver`, WAI-ARIA `tablist` keyboard nav |
| `HeroStepper.tsx` | Centered `[ − ] Value [ + ]` hero stepper | `0.5°` / `1%` precision stepping, `tnum` numerals, `>= 44×44px` hit targets |
| `AlertBanner.tsx` | Scheme A `44px` layered pending alert bar | Red urgent / Amber maintenance glass tints, auto-collapses to `0px` when `count <= 0` |
| `LiquidRange.tsx` | 60fps pointer-capture slider | `pointercancel` safety, keyboard support, fill & Kelvin gradient track modes |
| `IosSwitch.tsx` | Accessible iOS toggle switch | `role="switch"`, `aria-checked`, spring thumb animation, `0px` layout shift |
| `CollapsibleSection.tsx` | 80/20 smooth progressive disclosure panel | CSS grid `0fr -> 1fr` animation + native HTML `inert` focus isolation |
| `SheetLayout.tsx` | Three-part Liquid Glass drawer skeleton | Decoupled `::before` blur, resting `transform: none`, sticky `71px` single-row footer |

---

## Repository Structure (仓库结构)

```text
liquid-glass-home-ui/
├── LICENSE                              # MIT License (Copyright 2026 fengqiaoba)
├── README.md                            # Bilingual overview & quick start
├── index.html                           # Zero-dependency v2.0 Interactive Mockup Studio & Labs (GitHub Pages)
├── docs/
│   ├── 01-liquid-glass-principles.md    # Layered glass, decoupled blur, crisp text & zero-middot rules
│   ├── 02-design-tokens.md              # Complete Light/Dark token tables, radii, motion & z-index
│   ├── 03-drawer-80-20-ergonomics.md    # 80/20 progressive disclosure, 71px footer & 44px touch targets
│   ├── 04-foldable-duo-layout.md        # 28px crease-safe foldable dual-screen adaptive architecture
│   ├── 05-page-transitions.md           # +-24px 260ms Cross-Slide transitions & elastic Dock lens
│   └── assets/                          # Light, Dark, Duo Mockup & Dynamic Lab high-res previews
├── tokens/
│   ├── liquid-glass-tokens.css          # Standalone Light/Dark CSS custom properties (incl. alert tints)
│   └── tokens.json                      # Machine-readable Design Tokens JSON (v2.0.0)
├── icons/
│   ├── manifest.json                    # Structured 64-icon catalog (5 categories, EN/ZH metadata)
│   ├── svg/                             # 64 standalone 24x24 .svg files ready for Figma & web
│   └── react/
│       ├── Icons.tsx                    # Zero-dependency strict TypeScript <Icon name="..." />
│       └── CurtainSvg.tsx               # Live 0-100% motorized curtain SVG + progress ring disc
└── components/
    ├── index.ts                         # Unified TypeScript barrel exports (7 primitives + icons)
    ├── styles/
    │   └── liquid-glass-primitives.css  # Complete open-source primitives stylesheet
    ├── SegmentedControl.tsx             # Sliding-pill Liquid Glass segmented control
    ├── HeroStepper.tsx                  # Centered [ - ] Value [ + ] tabular stepper
    ├── AlertBanner.tsx                  # 44px red/amber layered pending alert bar (0px when empty)
    ├── LiquidRange.tsx                  # 60fps pointer-capture slider
    ├── IosSwitch.tsx                    # Accessible WAI-ARIA iOS toggle
    ├── CollapsibleSection.tsx           # 80/20 disclosure panel with HTML inert isolation
    └── SheetLayout.tsx                  # Three-part drawer skeleton with sticky 71px footer
```

---

## Quick Start (快速上手)

### 1. Play Online or Offline (直接在线体验)

Visit [https://fengqiaoba.github.io/liquid-glass-home-ui/](https://fengqiaoba.github.io/liquid-glass-home-ui/) or open `index.html` directly in any modern browser with zero external network requests.

### 2. Import Design Tokens & Primitives CSS (引入设计令牌与基础样式)

```css
@import "./components/styles/liquid-glass-primitives.css";
```

Switch theme mode anytime via the root attribute (or omit it to follow system preference):

```html
<html data-theme="light"> <!-- or data-theme="dark" -->
```

### 3. Use React Primitives & Icons (使用 7 大 React 原语与 64 枚图标)

```tsx
import { useState } from "react";
import {
  Icon,
  CurtainProgressDisc,
  SegmentedControl,
  HeroStepper,
  AlertBanner,
  LiquidRange,
  IosSwitch,
  CollapsibleSection,
  SheetLayout,
} from "./components";

export function SmartClimateDemo() {
  const [temp, setTemp] = useState(25.0);
  const [mode, setMode] = useState<"cool" | "heat" | "auto">("cool");
  const [indirectWind, setIndirectWind] = useState(true);

  return (
    <div className="glass-card on-cool" style={{ padding: 16, display: "grid", gap: 14 }}>
      <AlertBanner
        count={1}
        severity="maintenance"
        title="Air Purifier Filter Remaining 8%"
        onClick={() => console.log("Open Alert Center")}
      />

      <HeroStepper
        value={temp}
        min={16}
        max={30}
        step={0.5}
        unit="°"
        onChange={setTemp}
      />

      <SegmentedControl
        ariaLabel="Climate mode"
        value={mode}
        onChange={setMode}
        options={[
          { value: "cool", label: "Cool" },
          { value: "heat", label: "Heat" },
          { value: "auto", label: "Auto" },
        ]}
      />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <Icon name="indirectWind" size={20} />
          <strong>Indirect Airflow</strong>
        </span>
        <IosSwitch checked={indirectWind} onChange={setIndirectWind} label="Indirect airflow" />
      </div>

      <CollapsibleSection title="Curtain Sync" summary="65%">
        <CurtainProgressDisc openPct={65} />
      </CollapsibleSection>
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
