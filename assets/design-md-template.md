# `DESIGN.md` 项目设计契约模板

> 放在项目根目录（`DESIGN.md`），并在 `AGENTS.md` / `CLAUDE.md` 中声明「修改或新增任何 UI 前必须先阅读 `DESIGN.md`」。顶部 YAML 存机器可读 Token，正文 8 节写清楚意图、约束与反「AI 味」红线。

```markdown
---
name: "<项目名称>"
schema: "design-md/v1"
default_mode: "light"
colors:
  light:
    background: "#F4F6F4"
    surface: "#FFFFFF"
    surface_alt: "#F0F2F0"
    foreground: "#111412"
    muted: "#5C6660"
    primary: "#1F4B3B"
    border: "rgba(0, 0, 0, 0.08)"
    danger: "#C83E37"
  dark:
    background: "#0E1110"
    surface: "#161A18"
    surface_alt: "#1E2421"
    foreground: "#F3F5F4"
    muted: "#9AA59F"
    primary: "#4FA882"
    border: "rgba(255, 255, 255, 0.10)"
    danger: "#F06A63"
fonts:
  display: "Inter, PingFang SC, sans-serif"
  body: "Inter, PingFang SC, sans-serif"
  mono: "JetBrains Mono, ui-monospace, monospace"
spacing_base: "4px"
radius:
  sm: "6px"
  md: "10px"
  lg: "16px"
  full: "9999px"
---

## 1. 产品定位与气质（是什么 / 不是什么）
- **是什么**：<一句话写清产品类型与视觉气质，如：轻盈克制的本地桌面控制面板，追求高扫读效率与低视觉噪音>。
- **不是什么**：<显式排除错误方向，如：不是营销落地页或炫彩消费 App；禁止漂浮紫蓝渐变、强发光特效、大面积重投影与无意义圆角胶囊堆砌>。

## 2. 色彩角色与使用边界
- **画布（`background`）vs 卡片（`surface`）**：用明度差与极淡描边（`border`）拉清边界，禁止白卡铺在近白底上无描边。
- **主色（`primary`）**：每屏/每卡最多 **1 个**实心主 CTA 使用主色；次级操作用中性浅灰或轻描边按钮。
- **状态色**：绿=运行中/已接入，黄=警告/待处理，红=高危/失败/删除；不与主色混用，且不只靠颜色传达状态。

## 3. 排版与字体规则
- **字阶**：`12px`（辅助/标签）、`13–14px`（正文）、`16px`（卡片标题）、`18–20px`（页面主标题）。
- **字重**：仅用 `400/500`（常规）与 `600`（标题/强调），禁用 `<400` 细字；主标题字重不轻于副标题。
- **行高与数字**：大标题紧凑（`1.2`），正文宽松（`1.5`）；动态或表格数字统一 `tabular-nums`。

## 4. 间距、留白与布局
- 严格走 `4 / 8 / 12 / 16 / 20 / 24 / 32px` 阶梯，禁止随意像素值。
- 遵循内紧外松：标题与说明 `4px`，控件组内 `8–12px`，区块间 `20–24px`。
- 同一操作行内输入框、下拉与按钮等高（如统一 `h-9`）；滚动容器配 `scrollbar-gutter: stable`。

## 5. 层级、描边与圆角
- **分层顺序**：优先背景色差 + 极淡内描边（`inset-ring`）；物理投影仅留给浮层（弹窗/菜单/悬浮窗）。
- **同心圆角**：嵌套容器满足 `R_outer = R_inner + padding`。
- **聚焦态**：单层清晰焦点环（`outline-none` + 自定义 focus ring），禁止双层叠框。

## 6. 核心组件约定
- **组件基座**：<如 `shadcn/ui` + 项目 `src/components/ui/primitives.tsx`>；新功能优先复用现有组件与 variant，禁止页面 CSS 覆盖共享组件内部。
- **弹窗**：统一白底 Header + 灰底滚动 Body + 白底 Footer；取消按钮统一 `secondary`。
- **空态与错误**：空态先给行动按钮；报错说清「发生了什么 + 怎么恢复」，保留用户输入。

## 7. Do's and Don'ts（反「AI 味」红线）
- **DO**：先做减法（过三问：不看会出问题？重复？当下可操作？）；改动后量测关键间距与对齐。
- **DO**：Hover / Selected 态保持字重不变，装饰层加 `pointer-events: none`。
- **DON'T**：禁止新增未登记的裸 hex 色值、随意 `p-[13px]` 魔法值或 `!important`。
- **DON'T**：禁止写死用户可配置的数值到说明文案中，禁止冒号排比与空洞 AI 腔。

## 8. Agent 协作约束
- 改动任意 UI 前先读本文件与现有组件目录；
- 新建页面前先锁定 1 个样板区块经确认后再扩展，不一次盲写整套复杂后台；
- 每次改动只盯明确目标，改完跑硬编码扫描与视觉自检。
```
