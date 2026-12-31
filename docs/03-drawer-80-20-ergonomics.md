# 03 Smart Home Drawer 80/20 Ergonomics (智能家居抽屉 80/20 渐进披露规范)

智能家居设备（尤其是空调、洗碗机、扫拖机器人与多温区冰箱）往往拥有 10 到 20 项可调参数。如果全部平铺在抽屉内，用户每次打开都需要长距离滚动并迷失在低频选项中。本规范确立了面向高频触控的 **80/20 渐进披露与人体工学标准**。

## 1. 80/20 信息分层原则 (Progressive Disclosure)

- **80% 高频直达区（默认展开、首屏可见）**：
  - 核心状态读数与顶部居中步进器（如目标温度 `25°C`、亮度百分比、剩余倒计时）。
  - 最常用的模式切换与主力参数（如制冷/制热/除湿、风速挡位、扫风开关、洗涤程序选择）。
  - 任何需要用户立刻注意的异常告警横幅（如缺盐、滤网耗尽、水箱异常）**绝不折叠**，必须置顶直出。
- **20% 低频进阶区（默认收起于 `CollapsibleSection`）**：
  - 辅助开关（如屏显、提示音、童锁、预约延迟）、固定风向微调、耗材复位等。
  - 收起状态下，在折叠栏右侧通过 `summary` 摘要或 `badge` 告警徽章呈现关键状态，避免黑盒盲猜。
  - 折叠面板收起时设置 HTML 原生 `inert` 与 `aria-hidden="true"`，防止键盘 Tab 焦点掉入不可见区域，展开/收起采用 CSS `grid-template-rows: 0fr -> 1fr`（`260ms cubic-bezier(0.32, 0.72, 0, 1)`）平滑过渡。

## 2. 三段式骨架与 71px 粘性单行底栏 (Sticky 71px Footer)

所有设备控制抽屉统一采用 `SheetLayout` 三段式垂直弹性结构（`flex-direction: column`）：

1. **顶部拖拽头（固定不滚动）**：居中 `38×4px` 手柄 + 设备标题 + 关闭按钮。
2. **中部内容区（`.sheet-body`）**：`flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain;`，仅此处滚动，阻断滚动链穿透底层画布。
3. **底部操作栏（`.sheet-footer`）**：固定吸底、严格单行不折行（`flex-wrap: nowrap`），标准总高约 **71px**（`1px` 顶分割线 + `10px` 上内边距 + `48px` 主 CTA 胶囊按钮 + `16px` 下内边距含安全区适配）。

```tsx
<SheetLayout
  footer={
    <>
      <button className="sheet-icon-cta" aria-label="快捷辅助">...</button>
      <button className="sheet-primary-cta cool">开启设备</button>
    </>
  }
>
  {/* 80% 高频直达控制区 */}
  {/* 20% CollapsibleSection 折叠进阶区 */}
</SheetLayout>
```

## 3. 0px 开关定高与零布局抖动规范 (0px Height Jump)

设备从「关闭」切换到「开启」时，严禁出现卡片突然增高或文字行高突变导致的页面抖动：

- 紧凑设备卡片（`.compact-tile` / `.device-tile`）统一锁定 `height: 92px; min-height: 92px;`，内部上下两区采用 `justify-content: space-between`。
- 标题行锁定 `height: 18px`（紧凑卡）或 `24px`（通栏卡），状态徽章高度 `20px <= 24px`，副标题行锁定 `height: 18px`。
- 无论设备处于关闭、运行还是告警态，状态变化仅通过玻璃色温微调与文案更新完成，布局高度变化严格等于 **0px**。

## 4. 44×44px 触摸热区扩展准则 (Ergonomic Hit Targets)

视觉上克制精致的微控件（如 `24px` 步进圆钮、`32px` 关闭按钮、`28px` 静音胶囊），全部通过透明伪元素 `::after` 扩展真实点击热区，确保所有交互控件满足 Apple HIG 最低 **44×44px** 手指触摸标准：

```css
.compact-step-btn {
  position: relative;
  width: 24px;
  height: 24px;
}

/* 视觉保持 24px 精巧比例，真实热区无缝扩展至 44x44px */
.compact-step-btn::after {
  content: "";
  position: absolute;
  inset: -10px;
}
```

## 5. 顶部居中步进器与防误触滑块 (Centered Stepper & LiquidRange)

- **顶部居中步进器（`.sheet-hero-temp`）**：左右 `42×42px` 独立圆钮夹持 `42px` 大号等宽数字（`min-width: 118px; text-align: center;`），单手拇指无需跨屏即可精确按 0.5°C 或 1°C 步进。
- **防误触液态滑块（`LiquidRange`）**：
  - 视觉轨道 `8-12px`，整体触控高度 `34px`，圆珠 `24×24px`；
  - 拖拽期间启用 `setPointerCapture` 并关闭 CSS 过渡实现 60fps 零延迟跟手；
  - 监听 `pointercancel` 事件自动回滚未提交草稿值，杜绝手势中断导致的设备误触发。
