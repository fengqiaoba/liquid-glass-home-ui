# 04 Foldable Dual-Screen Adaptive Layout (折叠双屏避折痕布局规范)

面向书本式折叠屏设备（Foldable / iPhone Duo 展开态），本规范通过单一 CSS Container Query（`@container duo (min-width: 620px)`）统一驱动 **桌面双屏样机预览** 与 **真机折叠屏展开态 PWA**，零代码重复、零折痕压字。

## 1. 容器查询单源响应式架构 (Container-Driven Adaptation)

外层视口声明为尺寸查询容器 `container: duo / inline-size;`，将单双屏布局解耦于浏览器窗口宽度：

- **单屏模式 (`< 620px`)**：`.duo-split`、`.duo-pane-left`、`.duo-pane-right` 保持 `display: block`，维持原生单栏纵向流，对 390×844 手机端 0px 影响。
- **双屏展开模式 (`>= 620px`)**：自动激活 1:1 对称双栏网格，所有卡片与浮层自动重排为折叠屏桌面级体验。
- **真机硬件区间 (`620px - 1080px`)**：自动隐藏桌面预览栏、外框圆角与虚拟状态栏，全出血铺满屏幕并严格遵守 `env(safe-area-inset-*)`。

## 2. 28px 中轴避折痕通道 (Crease-Safe Hinge Gap)

```css
@container duo (min-width: 620px) {
  .duo-split {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: var(--duo-hinge-gap); /* 标准 28px，620-700px 窄内屏 26px */
    align-items: start;
  }
}
```

- 标准折叠展开宽度下，中轴保留精确 **28px** 的安全留白通道（窄内屏 620-700px 保持 26px）。
- 几何结构上保证 **0 张设备卡片、0 行文字、0 枚交互按钮** 跨越屏幕物理折痕。

## 3. 左设备 / 右照明双栏信息架构 (Left Appliances / Right Lighting)

房间级页面在折叠双屏下遵循符合右手拇指与双眼扫视习惯的自然功能分区：

| 页面场景 | 左屏 (`.duo-pane-left`) | 右屏 (`.duo-pane-right`) | 顶栏处理 |
| :--- | :--- | :--- | :--- |
| 全屋首页 (Home) | 顶栏 + 环境摘要 + 实况条 + 快捷分类 + 常用场景 | 常用设备 2 列网格（高频卡片直达） | 顶栏归属左屏，右屏标题光学齐平 |
| 客厅 (Living Room) | 客厅气候、窗帘与主力家电设备 | 客厅主灯、氛围灯与餐厅照明矩阵 | `.duo-header-split` 左标题右快捷胶囊 |
| 卧室 (Bedroom) | 卧室空调、空气净化、智能床与睡眠场景 | 卧室主灯、床头阅读灯与灯带矩阵 | 多分区时用 `.duo-zone-split` 上下分组并避开中轴 |
| 厨卫 (Kitchen & Bath) | 冰箱、热水器、洗碗机、烟机、浴霸 | 厨房照明与卫浴照明矩阵 | `.duo-header-split` 对齐双栏 |

## 4. 居中悬浮组件几何规范 (Centered Floating Overlays)

展开态下如果让底栏与抽屉拉伸至 760px+ 全宽，会导致手指跨距过长、按钮过度拉扁。本规范将悬浮层收敛到黄金握持宽度：

| 悬浮层级 | 展开态最大宽度 | 定位与圆角 | 设计考量 |
| :--- | :--- | :--- | :--- |
| 底部悬浮 Dock (`.tabbar-wrap`) | `420px` | 水平居中，底部留白 `18px` | 5 枚导航图标紧凑易触达，弹性透镜比例不变形 |
| Toast 轻提示 (`.toast`) | `max-width: 420px` | 水平居中于 Dock 上方 `94px` | 避免跨折痕长条视觉割裂 |
| 设备控制抽屉 (`.sheet-container`) | `460px` | `inset: 0; margin: auto;` 四角 `30px` 圆角 | 居中浮窗保留 `71px` 粘性底栏，且不占用 `transform` |
| 全屏二级子页 (`.subpage-layer`) | `560px` | 居中玻璃卡片，背景柔和景深遮罩 | 灯光总控子页自动升级为 3 列网格保持卡片比例 |
| 确认对话框 (`.ios-modal`) | `340px` | 居中浮现 | 视觉聚焦，操作路径最短 |
