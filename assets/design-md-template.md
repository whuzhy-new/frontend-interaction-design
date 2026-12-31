# 项目 DESIGN.md 模板

已有项目规范时沿用其命名和主题，只补充缺少的决定。以下 YAML 中的颜色、字体、间距和圆角仅用于演示，项目可替换。填写正文时按实际使用场景删减。参考 [设计风格](../references/visual-design.md#风格选择与边界) 与[色阶验证](../references/visual-design.md#对比度核对)。填写组件动效时核对[必需的组件级动画](../references/motion.md#必需的组件级动画)与[状态转换](../references/motion.md#2-组件级动效)。业务字段按[数据来源](../references/consistency.md#展示数据来源与一致性)记录。

```markdown
---
name: "<项目名称>"
schema: "design-md/v1"
default_mode: "light"
colors:
  light:
    background: "#FFFFFF"
    surface: "#FFFFFF"
    surface_alt: "#F6F7F8"
    surface_subtle: "#F6F7F8"
    surface_hover: "#EEF0F2"
    surface_selected: "#E8EFFC"
    selection_indicator: "#245FC7"
    foreground: "#202327"
    muted: "#59616B"
    primary: "#245FC7"
    on_primary: "#FFFFFF"
    border: "#DDE1E5"
    divider: "#DDE1E5"
    border_control: "#808791"
    focus: "#245FC7"
    danger: "#9E381D"
  dark:
    background: "#181A1D"
    surface: "#181A1D"
    surface_alt: "#202327"
    surface_subtle: "#202327"
    surface_hover: "#2A2E33"
    surface_selected: "#223853"
    selection_indicator: "#8BB8FF"
    foreground: "#F1F3F5"
    muted: "#ADB5BF"
    primary: "#8BB8FF"
    on_primary: "#181A1D"
    border: "#373C42"
    divider: "#373C42"
    border_control: "#87919D"
    focus: "#8BB8FF"
    danger: "#FFB199"
fonts:
  display: "system-ui, PingFang SC, sans-serif"
  body: "system-ui, PingFang SC, sans-serif"
  mono: "ui-monospace, monospace"
spacing_base: "4px"
radius:
  sm: "6px"
  md: "10px"
  lg: "16px"
  full: "9999px"
---

## 1. 产品定位与风格依据

> Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.

- <主要用户、核心任务和使用频率>
- <用户指定的风格范围、项目继承的规则及平台要求>
- 未指定的部分使用留白、对齐、排版和色阶分层。减少线条与反复说明，保证操作和状态可辨。

## 2. 色彩角色与实际背景

- `background` 和 `surface` 可共用底色。辅助区域使用 `surface_subtle`，旧变量 `surface_alt` 在本例中承担同一职责。
- `surface_hover` 表示临时反馈。选中项使用 `surface_selected` 和形状可见的 `selection_indicator`，移开指针后仍可识别。
- `divider` 和旧变量 `border` 仅用于辅助分组。控件依赖边界识别时使用 `border_control`，逐一测量相邻背景。
- 实色按钮使用 `primary` 与 `on_primary`，风险使用 `danger` 和明确文字。记录正文、次要文字、焦点与选中的实际背景及对比度。

## 3. 排版与字体

- <标题、正文、标签、数据的字体、字重、行高，以及长文本和页面缩放时的处理>
- 动态数值需要对齐时使用 `tabular-nums`。高频核对任务记录同屏可见数量。

## 4. 留白、密度与布局

- 工作区依据主任务确定并排区域、最小可用尺寸、间距和伸缩顺序。
- 组件根据分配到的空间安排主要动作、次要入口和长内容的访问路径。
- <组内、组间和页面间距，紧凑与常规模式的适用范围，点击区域>
- <各区滚动范围、固定栏、面板偏好、当前对象与键盘焦点的恢复方式>

## 5. 容器、边界和焦点

- 普通信息先用位置和间距分组。仍难分辨时，依次考虑色阶、局部细线或必要轮廓。同一条共享边界只绘制一次。
- 单独选择、比较或拖动的对象可以独立成组。菜单、弹窗可用阴影表达覆盖关系。圆角按组件大小与嵌套关系选择。
- 保留可见焦点。使用自定义焦点样式时，验证键盘路径、滚动遮挡、深浅主题和强制颜色模式。

## 6. 核心组件与动效

- <可复用的组件与主题变量、允许的变体、例外及原因>
- 弹窗沿用当前主题，标题、滚动正文与操作区根据内容分隔。空状态提供下一步，报错保留输入和恢复方式。
- 记录各交互组件的状态转换、运动元素与固定参照、方向与时序、相邻内容、中断和减少动态效果时的反馈。
- 展开与收起、上下与左右切换、页面进入与返回均实现组件级动画。分别注明负责过渡的内容组件、保留原位的区域以及复用的项目动效变量。

## 7. 文案与风险

- 业务值由实际数据或生效规则提供。说明、校验与执行使用同一来源，固定文案按项目约定维护。演示数据与正式入口分离。
- 删除已经由位置或标题说明的内容。保留字段名、可访问名称、限制、权限、费用、风险与错误信息。
- 操作移入菜单或确认框时重新核对作用对象。审批与异常保持可发现，普通过程按需展开。

## 8. 实现与验收

- 修改前核对现有组件和变量。页面通过组件参数传入状态，避免覆盖共享组件内部。
- 用一个实际区块验证默认、悬停、聚焦、选中与失败，再扩展到其他页面。核对窄容器、触控与长内容。
- <实际测试的主题、设备、尺寸、状态、组件变化过程、量测结果和暂未验证的部分>
```
