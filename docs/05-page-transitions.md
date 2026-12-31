# 05 Page Transitions & Elastic Dock Lens (微移溶解翻页与 Dock 滑块规范)

主导航切换（如 首页 / 客厅 / 卧室 / 厨卫 / 阳台）如果采用整屏硬推（100% 宽度滑动），在高频切房场景下会造成强烈的视觉疲劳；而纯淡入淡出又缺少空间方位感。本设计系统采用 **苹果原生微移溶解 (Cross-Slide)** 与 **Dock 弹性玻璃透镜** 协同方案。

## 1. 微移溶解 (Cross-Slide) 物理参数

| 参数项 | 规范值 | 说明 |
| :--- | :--- | :--- |
| 位移距离 | `±24px` (`translate3d`) | 克制的微移距离，既清晰传达左右方位感，又不引起眩晕 |
| 动效时长 | `260ms` | 精准对齐底部 Dock 透镜滑块的飞行时长，体感浑然一体 |
| 缓动曲线 | `cubic-bezier(0.32, 0.72, 0, 1)` | 苹果原生迅捷起步、丝滑落定的非对称减速曲线 |
| 叠加方式 | 进场层与退场层同步交错 | 新页面 `0 -> 1` 淡入微移，旧页面 `1 -> 0` 淡出微移 |
| 静置态清理 | `transform: none; will-change: auto;` | 动画结束立即卸载退场层并释放合成层，保证文字零发糊 |

## 2. 方向感知逻辑 (Direction-Aware Transitions)

根据目标 Tab 索引与当前 Tab 索引的相对顺序，自动推导 `forward` 与 `backward`：

- **向右切换 (`nextIdx >= prevIdx`, `dir-forward`)**：
  - 新页面：`translate3d(24px, 0, 0), opacity: 0` -> `translate3d(0, 0, 0), opacity: 1`
  - 旧页面：`translate3d(0, 0, 0), opacity: 1` -> `translate3d(-24px, 0, 0), opacity: 0`
- **向左切换 (`nextIdx < prevIdx`, `dir-backward`)**：
  - 新页面：`translate3d(-24px, 0, 0), opacity: 0` -> `translate3d(0, 0, 0), opacity: 1`
  - 旧页面：`translate3d(0, 0, 0), opacity: 1` -> `translate3d(24px, 0, 0), opacity: 0`

## 3. 退场滚动位置保持与超时兜底

- 切换瞬间记录旧页面当前的 `scrollTop`，将其以负偏移 `top: -exitScrollTop` 应用在 `.page-pane-exit` 上，同时将主滚动容器归零到顶部。如此旧页面会在用户当前阅读的位置自然滑出，而新页面从顶部优雅滑入，彻底杜绝闪烁跳帧。
- 同时监听 `onAnimationEnd` 与 `280ms` 安全定时器双重清理退场快照，确保用户连续极速点按 Tab 时不会出现页面残留。

## 4. Dock 弹性液态玻璃透镜 (Elastic Glass Lens)

底部悬浮导航栏（`.tabbar`）内放置单一独立透镜节点 `.tab-lens`，通过 CSS 自定义属性 `--active-idx` 驱动纯 GPU 位移：

```css
.tab-lens {
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: 5px;
  width: calc((100% - 10px) / var(--tab-count, 5));
  border-radius: 999px;
  background: var(--lg-lens);
  border: 1px solid var(--lg-border);
  box-shadow: var(--lg-lens-shadow);
  transform: translate3d(calc(var(--active-idx, 0) * 100%), 0, 0);
  transition: transform 260ms cubic-bezier(0.32, 0.72, 0, 1);
}
```

## 5. 无障碍减动效降级 (`prefers-reduced-motion`)

当系统开启「减弱动态效果」时，自动降级为 `140ms ease` 纯透明度淡入淡出（`page-fade-in` / `page-fade-out`），移除一切水平位移与背景景深缩放，兼顾前庭敏感用户的舒适体验。
