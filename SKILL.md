---
name: frontend-interaction-design
description: 前端交互设计、信息架构、视觉设计、界面微文案和走查。用户要求设计或修改页面、组件、表单、导航、菜单、弹窗、工作台、数据界面或 Agent 产品时使用。涵盖选择页面结构、响应式分栏、容器适配、滚动与焦点恢复、组件状态、加载与错误、触屏与键盘、操作反馈、转场方向和返回路径。用户提到参考图风格提取、去线或轻线、色阶分层、留白、对齐、对比度、界面别扭、不够高级、重复标签、按钮或报错文案、空状态、去翻译腔、去 AI 味时也适用。可根据 PRD、截图或代码给出规格与分级修复方案，做单页或全项目评审。编写前端界面时检查组件复用、主题 Token、样式硬编码和多入口一致性。界面展示值硬编码、展示数据来源、提示与校验不一致、Mock 数据与正式数据混用时也适用。动效任务涉及组件行为、空间关系、状态切换或用户反馈时使用。仅询问动画库的调用写法、框架语法或通用代码报错时无需使用。Interaction design, visual/UI design review, responsive layout, UI styling, UI polish, UX writing, microcopy, UX/usability review, interaction spec, form UX, empty/loading/error states, modal behavior, microinteraction, accessibility of interactions.
---

# 前端交互与设计

> Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.

**根据位置、对齐、留白与排版表达归属和主次。** 用户明确的设计要求优先，其次沿用项目规范和组件，再结合平台与任务调整。其他维度默认采用简单轻盈的界面，以色阶区分区域，减少线条、嵌套容器和重复说明。保留识别操作、理解状态和判断风险所需的线索。

**用户应能判断当前位置、可用操作和操作后果。** 高频低风险操作直接提供入口，完成后明确结果。可逆操作提供撤销，高风险或不可逆操作提前说明影响范围。失败时保留输入，说明恢复方式。同一功能在不同入口保持一致。

本技能覆盖五类任务：**设计规格、写码复用、跨入口统一、交互走查、设计走查**（单页/组件或全项目）。

---

## 一、先定任务类型（路由表）

| 用户给的东西 | 模式 | 先读参考 | 权威输出模板 |
|---|---|---|---|
| 需求、PRD、线框、一句「帮我设计个 X」 | **设计** | 按下文专题选读 + [states.md](references/states.md) | [spec-template.md](assets/spec-template.md) / [component-spec-template.md](assets/component-spec-template.md) |
| 新增/修改前端组件、样式、页面 | **写码** | [consistency.md](references/consistency.md) Part A + [visual-design.md](references/visual-design.md) | `consistency.md` 交付改动说明（新项目可先建 [design-md-template.md](assets/design-md-template.md)） |
| 多入口同一功能不一致、组件梳理、统一 Token | **统一** | [consistency.md](references/consistency.md) Part B | `consistency.md` 最小交付四段 |
| 截图、页面、代码（偏可用性/状态/异步/流程） | **交互走查** | [review.md](references/review.md) + [checklists.md](references/checklists.md) §1–14 | [review-template.md](assets/review-template.md) |
| 截图、页面、代码（偏视觉/排版/间距/「不够高级」） | **设计走查** | [visual-design.md](references/visual-design.md) + [checklists.md](references/checklists.md) §14 | [design-review-template.md](assets/design-review-template.md) |
| 整个项目，或同时看多个页面/入口 | **全项目走查** | 下文「全项目走查」+ [review.md](references/review.md) + [consistency.md](references/consistency.md) Part B | [project-review-template.md](assets/project-review-template.md) |

> 常见混合场景（截图 + 代码 + 抱怨）：先走查定位问题，再对关键部分补规格；同时要「功能 + 设计走查」时，先保交互主链路无 P0，再做视觉减法与统一，合并输出。

---

## 二、专题参考与工具（按需读取）

按任务场景选读参考文件。设计、实现或走查组件状态变化与页面转场时，先阅读 [motion.md](references/motion.md)。逐个组件判断哪些状态变化需要动效，明确组件内哪些元素移动、哪些保持固定，以及用户中断操作后的表现。

| 专题 | 参考文件 |
|---|---|
| **展示数据来源与一致性** | 展示业务数据、配置、状态或派生结果时阅读 [display-data.md](references/display-data.md)。核对数据来源、作用范围、展示与执行规则、异常处理和 Mock 隔离。 |
| **风格选择与色阶** | 新建界面、提取参考风格、比较方案或精简界面时阅读 [design-style.md](references/design-style.md)。涉及明暗主题、交互状态或必要边界时阅读 [color-system.md](references/color-system.md)。 |
| **信息架构与布局** | 导航层级、页面选型与返回路径见 [information-architecture.md](references/information-architecture.md)。区域比例、尺寸下限与组件内部排列见 [layout.md](references/layout.md)。分栏切换、滚动、焦点和状态恢复见 [responsive.md](references/responsive.md)。 |
| **基础交互** | 组件选型与状态：[components.md](references/components.md) · 表单与校验：[forms.md](references/forms.md) · 页面类型：[pages.md](references/pages.md) · 典型流程：[flows.md](references/flows.md) · 状态与错误：[states.md](references/states.md) |
| **视觉与文案** | 视觉原则与打磨（CRAP/降噪/排版/形色字构质）：[visual-design.md](references/visual-design.md) · 动效与微交互工程：[motion.md](references/motion.md) · 微文案与引导语（语气/去翻译腔/文行一致）：[microcopy.md](references/microcopy.md) |
| **专项场景** | 数据看板/口径/导出：[data-ui.md](references/data-ui.md) · AI / Agent 交互：[ai-ux.md](references/ai-ux.md) · 桌面端原生（macOS/Tauri/Electron）：[desktop-ui.md](references/desktop-ui.md) |
| **工程与治理** | 复用/组合式 API/Token/组件库治理：[consistency.md](references/consistency.md) · 14 节总检查清单：[checklists.md](references/checklists.md) · 走查取证与定级：[review.md](references/review.md) |
| **上游与出处** | 需求价值与指标：[product-context.md](references/product-context.md) · 用户研究方法：[research.md](references/research.md) · 权威来源链接：[sources.md](references/sources.md) |

**工具脚本**位于 `scripts/` 目录。静态扫描时指定目标文件或目录，运行时量测在页面中执行。结果均需结合实际行为核实。
- [scan_ui.py](scripts/scan_ui.py)：静态扫描 HTML/JSX/TSX/Vue 的语义与交互线索；
- [check_hardcodes.py](scripts/check_hardcodes.py)：静态扫描裸色值/px/字体/Tailwind 任意值/`!important`/`hover:font-*` 抖动/重阴影/AI 味渐变；
- [check_display_data.py](scripts/check_display_data.py) 用于定位可疑的固定业务值、默认回退和 Mock 引用，需结合实际数据流核对。
- [measure_ui.js](scripts/measure_ui.js)：零依赖浏览器/Playwright 运行时量测脚本，输出透明合成 WCAG 对比度、横向溢出、同行控件高度差与焦点遮挡线索。

**证据优先级**：能跑通/能读代码 > 截图 > 用户口述。截图看不出 hover、loading、键盘与请求失败态，拿不到证据一律写「需确认：… ‹确认方法›」。

---

## 三、模式执行规则

### 1. 设计模式：从任务到状态机
1. **定主任务与成功信号**：写清谁、在什么场景、完成什么、成功后看到什么；需求未验证时先看 [product-context.md](references/product-context.md)。
   - **涉及风格时**，说明用户指定、项目继承与本次推导的范围，交代信息密度、边界用途和关键状态。只对用户要求比较的方案做并列设计。
   - **涉及展示数据时**，明确业务字段、规则或状态来源，列出共享该值的展示与执行入口。只有样例时标注待确认的来源。
   - **涉及布局时**，根据任务关系选择页面结构，分别说明窗口和组件可用空间变化时保留、收纳和恢复的内容。明确断点的测量依据，无法实测时标注假设。
2. **列全状态**：异步操作覆盖初始 / 加载 / 空 / 部分成功 / 成功 / 失败 / 超时 / 无权限；操作型定五态（默认/悬停/聚焦/按下/禁用 + 进行中），数据型与容器型定各自状态集。
3. **闭环反馈与错误恢复**：按下即响应 → 进行中可见 → 结果与下一步；错误能防则防，防不住则保留输入、指明字段、给可重试路径；破坏性操作优先可撤销，必须确认时写清后果。
4. **输入与无障碍**：Tab 顺序、Enter/Esc、弹窗焦点管理、触屏热区（参考 WCAG 2.2 AA 24×24px，触屏目标参考 44×44px）、读屏语义。
5. **视觉层级与必要引导**。按任务确定主要操作和信息分组，在用户需要时明确必要的前置步骤，详见 [visual-design.md](references/visual-design.md)。
6. **表格交付**：用「元素 | 状态 | 触发 | 反馈 | 文案 | 边界与禁用条件」交付，不用散文。

### 2. 写码模式：组件复用、数据来源与样式约束
1. **先读契约与项目**：先看根目录 `DESIGN.md`（新项目或风格易漂移时先用 [design-md-template.md](assets/design-md-template.md) 沉淀并锁定 1 个样板区块再扩展），再查组件目录与 Token 文件。
2. **先找再写（复用连同交互一起复用）**：按职责搜现有组件，复用顺序：现有组件 → variant/prop/slot → 组合 → 新建变体 → 新建组件。**新建组件必须写明「为什么现有组件不够」**；复杂结构优先复合子组件/Slot 防 Prop 爆炸。
   - **风格随组件复用**。界面复用已有主题与组件。分别核对必要边界、辅助分隔线和选中标记在实际背景上的可辨性。
   - **动效随组件复用**：共享组件统一实现状态切换动效，页面通过组件参数传入状态和布局信息，具体规则见 [consistency.md](references/consistency.md#组件动效复用)。
   - **涉及响应式布局时**，页面负责区域组合，组件按实际获得的空间调整内部元素。分别改变视口与父容器宽度，复测临界尺寸、键盘路径和状态恢复。
   - **业务展示值禁止硬编码**。通过组件参数或统一数据层获取实际值，提示、校验与执行共享生效规则。固定文案可以静态维护，演示数据独立管理。
3. **样式只走 Token，禁页面覆盖**：不写裸色值/魔法 px/字体/`z-index`，不用页面 CSS 选中共享组件内部或 `!important`。
4. **验证视觉细节**。按 [visual-design.md](references/visual-design.md) 核对分组、对齐、可见焦点与浮层边界。检查悬停、数值更新和滚动条出现时的布局稳定性。
5. **写后自检与交付**。检查重复实现，使用 `check_hardcodes.py` 核对样式，对受影响的入口进行回归验证。涉及业务展示值时，使用 `check_display_data.py` 辅助排查，并在测试环境或独立样例中修改数据来源，验证各入口的行为。按 `consistency.md` 交付改动说明。

### 3. 统一模式：按功能盘点，先定规则再合
1. **定范围并按功能盘点**：从用户任务出发，记录各入口的组件、参数、容器、页面 CSS 与状态逻辑。
2. **四类分级**：真重复（合）、名义复用但偏差（改用法或补 variant）、假重复（不合）、合法差异（保留并写理由）。
3. **修改前明确统一范围和实现方式**。核对对象、权限、筛选和时间范围，记录共同职责、交互行为和应保留的差异。业务字段复用数据来源，交互逻辑复用共享模块，结构复用组件，样式复用 Token。
4. **沿真实入口验收**：覆盖入口 × 状态 × 端（含 URL 变体成对截图），交付 `consistency.md` 最小四段。

### 4. 交互走查模式：按影响排序，不按规则排序
1. **先定主任务与取证**：结合代码与运行态（桌面 + 移动视口、键盘-only、URL 变体成对、返回/刷新/断网/失败恢复）收集证据；仅读代码时开头声明「静态走查，未运行」，运行时结论进「需确认」。
2. **按 [checklists.md](references/checklists.md) 14 节扫描**，不另拟维度漏节；数据驱动页先记数据形态。追溯展示值与执行逻辑，证据不足时明确待验证的来源。
3. **统一口径定级**（见 [review.md §2](references/review.md)）：P0 阻断/丢数据/不可恢复；P1 明显摩擦或误解；P2 打磨。
4. **四段写法 + 合并克制**：每条写「证据 → 影响 → 修法 → 验证」，缺一不写；同根因合并，证据不足进「需确认」。
5. **完整交付**：必须包含结论、分级清单、逐条证据、**高风险十项自检表**、需确认、3–5 步验收动作。

### 5. 设计走查模式：先删后加，量出来再交
1. **窄目标切入**：对照 `DESIGN.md`（如有），优先一次盯 **1 个组件或区块**，从 6 个视角切入（减法 / 降噪 / 提层次 / 排版 / 加固 / 改文案）。
2. **核对内容和边界的用途**。检查重复标签与无用容器，也检查精简后缺失的输入范围、焦点、风险和恢复路径。以用户能否识别归属与操作为依据。
3. **四原则 + 形色字构质扫查**：对照 [visual-design.md](references/visual-design.md) 与 [checklists.md §14](references/checklists.md) 查亲密、物理/视觉对齐、重复、对比与现代工艺细节。
4. **量出来再交**：运行态配合 `measure_ui.js` 或 DevTools 读真实像素、对齐偏差与对比度，不凭肉眼估算；改后前后截图对照。
5. **分级与边界**：影响辨认/归组/易误触按 **P1**，局部对齐与工艺微调按 **P2**，纯主观审美不报；需改后端接口/数据/权限单独列出移交。

### 6. 全项目走查：先切分，再合并
1. **按用户旅程分片**（外壳导航、核心任务、检索数据、详情流程、后台接入、横切），跨片基础能力只在一处报。
2. **同口径分片**：每片用同一套 14 节清单与 P0/P1/P2，单片聚焦全 P0 + 关键 P1/P2，跨片重复标「合并目标」。
3. **按根因合并与再校准**：去重后重校分级，正文控制在 30 条内，分册与截图进附录，按 [project-review-template.md](assets/project-review-template.md) 交付。

---

## 四、通用底线

### 高风险覆盖下限（走查报告必填自检表）
1. **状态复位**：成功或失败后能否再次执行同一操作？
2. **重复提交与幂等**：请求中能否连点？服务端是否幂等？
3. **超时与结果未知**：超时是否说明「可能已提交」，避免引导重复提交？
4. **竞态与陈旧数据**：过期响应是否会覆盖新结果？有无取消机制？
5. **错误恢复**：是否保留输入、指出字段、提供重试？
6. **键盘与焦点**：主任务能否纯键盘完成？弹窗焦点是否进入并归还？
7. **破坏性操作**：可撤销，还是写清后果的确认？默认焦点是否在安全项？
8. **未保存离开**：刷新/返回/关闭时如何提示？
9. **三态区分**：空、加载、失败是否可区分，而不是都写「暂无数据」？
10. **成功判定**：是否把 HTTP 200 + 业务错误码误当成功？

### 4 步交互判断 Rubric（设计与走查共用一把尺）

按用户完成任务的时间线依次核对 4 步，0/1/2 分直接对齐 P0/P1/P2（任意一维 0 分即先修 P0，四维全 2 分再切视觉细节打磨）：

| 维度 | 0 分 · 不通过（P0 阻断） | 1 分 · 有摩擦（P1 优先改） | 2 分 · 过关（达标，细节归 P2） |
|---|---|---|---|
| **1. 看得懂**（清晰与可发现） | 主入口找不到、状态与真实结果相反、关键前置缺失导致功能假生效 | 要猜才能点、主次按钮打架、弱对比难辨、术语晦涩 | 一眼分清主次与状态，可点线索明确，前置条件首屏可见 |
| **2. 做得顺**（低成本与一致） | 主任务无法完成（按钮卡死、键盘完全不可达、弹窗关不掉） | 低风险动作多弹确认、操作远离对象、跨页同类交互不统一 | 高频一步直达、零多余打扰、跨入口行为与快捷键一致 |
| **3. 心里有底**（反馈闭环） | 失败却提示成功、耗时无状态导致重复提交引发不可逆副作用 | 点完没回执、长任务只转圈、空/错/加载混写、超时无倒计时 | 「接受 → 进行中 → 结果」闭环清晰，真实状态随时可核对 |
| **4. 兜得住**（防呆与可逆） | 不可逆高危操作无拦截、报错清空用户输入、失败后无法恢复或重试 | 可逆删除弹生硬「确定吗」、报错只说「失败」不给修法、危险键紧贴高频开关 | 提前防呆、可逆给撤销、不可逆讲清后果，出错保输入且一键可重试 |

### 交付前自检
- 异步操作是否覆盖加载、失败、重试？可点元素五态齐全、键盘可达？
- 破坏性操作可撤销或写清后果？空状态给了下一步？报错说清「发生了什么 + 怎么办」？
- 状态是否不只靠颜色传达？跨页返回与刷新后位置/焦点/状态是否恢复？
- 业务值能否追溯到来源？相同条件下，页面、组件、校验与导出的数值、时间和统计口径是否一致？零值、缺失、失败和无权限是否分别处理？
- 所有结论是否有证据，未验证的内容是否说明核对方式？
