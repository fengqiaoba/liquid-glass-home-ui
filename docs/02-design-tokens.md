# 02 Design Tokens Specification (浅深双模设计令牌规范)

本设计系统提供两份单源令牌文件，分别面向 Web CSS 工程与 Figma / Style Dictionary 工具链：
- CSS 变量文件：`tokens/liquid-glass-tokens.css`
- 机器可读 JSON：`tokens/tokens.json`

## 1. Space-Toggle 单源浅深双模机制

借助标准 CSS 自定义属性的 Space-Toggle 技巧（`--l: initial; --d: ;`），所有 50+ 枚颜色、渐变与阴影令牌无需写两份重复的选择器块，即可在 `:root` 中单源声明浅/深双值，并支持显式 `data-theme="light" | "dark"` 与系统 `prefers-color-scheme: dark` 无缝切换：

```css
:root {
  --l: initial;
  --d: ;
  --ink-primary: var(--l, #111622) var(--d, #F5F7FA);
}

:root[data-theme="dark"] {
  --l: ;
  --d: initial;
}
```

## 2. 文字与中性面色板 (Ink & Neutral Surfaces)

| Token | 浅色模式 (Light) | 深色模式 (Dark) | 使用场景 |
| :--- | :--- | :--- | :--- |
| `--ink-primary` | `#111622` | `#F5F7FA` | 页面标题、设备名称、核心大号读数 |
| `--ink-secondary` | `#475266` | `#B0B8C8` | 副标题、设备状态、辅助说明 |
| `--ink-tertiary` | `#647086` | `#848EA2` | 端点刻度、弱化提示、箭头图标 |
| `--divider` | `rgba(15, 23, 42, 0.08)` | `rgba(255, 255, 255, 0.09)` | 列表行分割线、底栏顶边线 |
| `--control-track` | `rgba(15, 23, 42, 0.065)` | `rgba(255, 255, 255, 0.085)` | 滑块底槽、分段控件底座、关闭态按钮底 |
| `--icon-well-off` | `rgba(15, 23, 42, 0.068)` | `rgba(255, 255, 255, 0.09)` | 关闭态圆形图标槽背景 |

## 3. 智能家居语义色彩体系 (Semantic Accents)

所有语义色均经过 WCAG 对比度校准，深色模式下自动提亮饱和度以保证玻璃底面上的清晰可读性：

| 语义角色 | 主色 Token | Light 值 | Dark 值 | 柔和背景 Token | 适用设备与状态 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 系统蓝 (Blue) | `--accent-blue` | `#007AFF` | `#3898FF` | `--accent-cool-soft` | 导航选中、主按钮、键盘焦点环 |
| 冷蓝 (Cool) | `--accent-cool` | `#0284C7` | `#38BDF8` | `--accent-cool-soft` | 空调制冷、洗衣机/洗碗机运行、窗帘开合环 |
| 暖橙 (Heat) | `--accent-heat` | `#E25312` | `#FB923C` | `--accent-heat-soft` | 空调制热、电辅热、热水器、浴霸暖风 |
| 琥珀 (Amber) | `--accent-amber` | `#DF8800` | `#FBBF24` | `--accent-amber-soft` | 照明开启、暖色温状态、维护类提醒 |
| 青绿 (Teal) | `--accent-teal` | `#0D9488` | `#2DD4BF` | `--accent-teal-soft` | 空气净化、自然新风、长效保管 |
| 柔绿 (Green) | `--accent-green` | `#169040` | `#4ADE80` | `--accent-green-soft` | 在线正常、开关开启 (`--switch-on`)、电量充足 |
| 睡眠紫 (Sleep) | `--accent-sleep` | `#5856D6` | `#A5B4FC` | `--accent-sleep-soft` | 夜间睡眠模式、智能床零重力调节 |
| 警戒红 (Red) | `--accent-red` | `#D92D20` | `#FCA5A5` | `--accent-red-soft` | 紧急告警、缺盐/缺水、电源关闭与破坏性操作 |

## 4. 液态玻璃材质层 (Glass Surface Tokens)

| Token | 层次角色 | 模糊等级 |
| :--- | :--- | :--- |
| `--lg-surface` | 标准设备卡片、通用容器 | `--lg-blur` (`blur(24px) saturate(185%)`) |
| `--lg-surface-strong` | 快捷胶囊、场景按钮、抽屉内分组列表 | 视层级按需禁用嵌套模糊 |
| `--lg-pill` / `--lg-pill-active` | 胶囊按钮默认态 / 选中态 | 与分段控制器配合使用 `--lg-lens-shadow` |
| `--lg-tabbar` | 底部悬浮 Dock 胶囊底座 | `--lg-blur-heavy` (`blur(32px) saturate(195%)`) |
| `--lg-lens` | Dock 弹性滑动透镜滑块 | 搭配 `--lg-lens-shadow` |
| `--lg-sheet` | 设备抽屉、二级浮窗、确认弹窗背景 | 挂在 `::before` 伪元素上并应用 `--lg-blur-heavy` |

## 5. 圆角、动效曲线与 Z-Index 层级

### 圆角体系 (Radii)
- `--radius-xs`: `10px`（分段按钮、紧凑胶囊）
- `--radius-sm`: `14px`（模式方格、次级功能块）
- `--radius-md`: `16px`（折叠区卡片、轻量提醒条）
- `--radius-lg`: `20px`（标准设备卡片、分组列表）
- `--radius-xl`: `28px`（单屏底部抽屉顶角）
- `--radius-duo-sheet`: `30px`（折叠双屏居中浮窗四角）
- `--radius-pill`: `999px`（按钮、开关、滑块、悬浮 Dock）

### iOS 26 动效曲线 (Motion Curves)
- `--ease-ios-sheet`: `cubic-bezier(0.32, 0.72, 0, 1)` — 抽屉进退场、主页面 Cross-Slide、折叠区展开、Dock 透镜滑动
- `--ease-ios-spring`: `cubic-bezier(0.22, 1, 0.36, 1)` — 按压回弹、开关滑珠、滑块跟随、窗口形态变形

### Z-Index 层级规范
| Token | 值 | 层级用途 |
| :--- | :--- | :--- |
| `--z-ambient` | `0` | 环境柔光网格（Ambient Mesh） |
| `--z-base` | `1` | 主滚动内容画布 |
| `--z-tabbar` | `30` | 底部悬浮 Dock 导航栏 |
| `--z-subpage` | `44` | 全屏二级子页 / 双屏居中二级浮窗 |
| `--z-backdrop` | `52` | 抽屉遮罩层（Scrim） |
| `--z-sheet` | `60` | 设备控制抽屉 |
| `--z-modal` | `70` | 确认对话框（Modal） |
| `--z-toast` | `75` | 顶部/底部轻量反馈 Toast |
