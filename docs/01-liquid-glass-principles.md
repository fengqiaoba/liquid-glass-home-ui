# 01 Liquid Glass Material Principles (液态玻璃质感准则)

> Optically Neutral Crystal | Dual-Rim Specular Bevels | Crisp Subpixel Typography | Zero Visual Noise

## 1. 分层毛玻璃与光学中性原则 (Layered Translucent Glass)

Liquid Glass Home UI 采用光学中性（Optically Neutral）的液态玻璃层级，而非高饱和度的炫彩渐变。界面默认处于沉静、克制的玻璃基底上，仅在设备处于活跃运行或告警状态时，透出低饱和度的语义色光晕：

- **常规卡片层 (`--lg-blur`)**：`blur(24px) saturate(185%)`，配合 155° 对角半透明白膜梯度（`--lg-surface`）模拟真实玻璃折射。
- **高阶浮层与底栏 (`--lg-blur-heavy`)**：`blur(32px) saturate(195%)`，用于悬浮 Dock、设备抽屉与二次确认弹窗，确保底层设备卡片文字不干扰前景操作。
- **双沿高光倒角 (Dual-Rim Specular Bevels)**：通过 `inset 0 1px 0` 顶部亮边、`inset 0.5px 0 0` 侧边微光与 `inset 0 -1px 1px` 底部压暗，配合低弥散环境阴影，在浅色与深色模式下都能呈现清晰立体边缘。

## 2. 防嵌套 `backdrop-filter` 闪烁与发糊规范 (Decoupled Blur Layer)

在 Chromium 与 WebKit 渲染引擎中，如果容器本身同时承载 `backdrop-filter`、`transform` 动画以及内部子元素再次叠加 `backdrop-filter`，极易产生以下工程缺陷：
1. 动画帧之间出现毛玻璃闪断（blur popping）或透明穿透。
2. 子容器内文字被强制栅格化为低清合成层，失去原生亚像素抗锯齿。

**标准解决方案（双层解耦）**：

```css
.sheet-container {
  position: absolute;
  background: transparent;
  backdrop-filter: none;
  isolation: isolate;
}

/* 独立的底层毛玻璃伪元素，与前景文字和交互控件彻底解耦 */
.sheet-container::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: var(--lg-sheet);
  backdrop-filter: var(--lg-blur-heavy);
  -webkit-backdrop-filter: var(--lg-blur-heavy);
  pointer-events: none;
}

/* 抽屉与折叠区内部的嵌套列表禁止二次叠加 backdrop-filter */
.sheet-body .grouped-list,
.collapsible-card .grouped-list {
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  background: var(--lg-surface-strong);
}
```

## 3. 静置 `transform: none` 锐利文字原则 (Razor-Sharp Resting Text)

为保证中文与等宽数字在 Retina 与普通显示器上均保持极致锐利，所有可动浮层与页面容器必须遵循 **动静分离合成层策略**：

- **动效进行态 (`entering` / `exiting` / `is-dragging`)**：临时开启 `will-change: transform, opacity` 与 `translate3d(...)`，走 GPU 合成管线保证 60fps。
- **静置可交互态 (`open` / `active`)**：严格回归 `transform: none; will-change: auto;`，立即释放合成层位图缓存，使字体恢复原生清晰度。
- **数值等宽对齐**：全局启用 `font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1;`，确保温度步进、倒计时 `MM:SS` 与百分比滑动时字符水平零抖动。

## 4. 零中点文案排版准则 (Zero Middot Copywriting)

智能家居中控卡片宽度有限，传统使用中点连接符拼接多段信息的写法会显著增加扫描噪音，且容易在窄屏下触发异常折行。本规范强制推行 **零中点结构化信息呈现**：

- **单行状态副标题**：只保留最核心的一项状态（如 `制冷 25°C`、`已开启 80%`、`离线`），避免多段拼接。
- **多指标并列**：使用 `1px` 极细竖线分隔符（`.sep-pipe`）或独立 `18px` 固定高度的原子胶囊（`.meta-pill`）表达并列信息，确保视觉呼吸感与精确行高。
- **去商业品牌前缀**：设备标题直接以「空间 + 设备功能」命名（如 `客厅空调`、`主卧主灯`、`阳台洗衣机`），降低认知负荷。

## 5. 真实物理微动效原则 (Zero Scale-Breathing Motion)

设备运行态图标拒绝生硬的整体缩放闪烁（scale breathing），而是依据真实家电的物理运动轨迹，在 `24×24` 坐标网格内围绕精确枢轴点执行微动效：

| 设备类型 | 物理轨迹 | 精确 `transform-origin` |
| :--- | :--- | :--- |
| 风扇 / 扫拖机器人 | 绕中心轴匀速旋转 | `12px 12px` |
| 制热阳光 | 仅外围光线缓慢旋转，日核静止 | `12px 12px` (`.sun-rays`) |
| 滚筒洗衣机 | 仅内筒波纹旋转，机身外壳静止 | `12px 14.2px` (`.washer-drum`) |
| 智能洗碗机 | 裁切视窗内 `7.6px` 无缝喷淋滚动 | `clipPath` (`.dw-spray-track`) |
| 燃气热水火焰 | 底部锚点双层火焰错频摇曳 | `12px 20px` (`.flame-outer` / `.flame-inner`) |
| 天花浴霸 | 裁切视窗内暖风波浪持续上升 | `clipPath` (`.heat-wave-track`) |
