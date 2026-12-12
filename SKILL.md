---
name: frontend-interaction-design
description: 前端交互、视觉设计、界面微文案与走查：把需求变成可实现的交互与视觉规格（状态、反馈、错误、层级、对齐、留白、微文案、键盘与触屏），对已有页面/组件/前端代码做交互可用性走查或视觉设计走查（CRAP 四原则、形色字构质、先删后加、去 AI 味）并给出分级修改方案。当用户提到交互设计、设计走查、视觉走查、交互走查、优化 UI/界面、看着不舒服、不够高级、对齐/间距/留白/层级/对比度、按钮该写什么、报错文案、空状态引导、微文案、引导词、文案评审、去翻译腔、这句太像 AI 写的、组件状态、表单体验、弹窗、导航、微交互、可用性评审、前端体验优化，或给出截图/前端代码让你判断「用得顺不顺、别扭在哪」时使用；即使用户没说「交互」两个字，只要在讨论按钮、表单、布局、文案、流程、状态的行为与视觉反馈，也应使用本技能。英文触发词还包括 interaction design, visual/UI design review, UI polish, UX writing, microcopy, UX/usability review, interaction spec, form UX, empty/loading/error states, modal behavior, microinteraction, accessibility of interactions. 也用于写或修改前端代码时约束组件复用、统一组件样式、禁止硬编码设计 token；按功能盘点并统一多入口的组件与行为；以及整个项目、多个页面或多个入口的整体走查。
---

# 前端交互与设计

交互设计说到底只围绕一件事：**让用户不费脑就能顺着直觉把事办成，且全程有安全感。** 界面只留当下需要的东西，靠清晰的层级和线索让人一眼看懂「现在是什么状态、能点哪里、点了会发生什么」；高频、低风险、符合预期的操作一步直达、尽量不打扰，同时给出「已收到 → 进行中 → 结果如何」的确定回执；能提前防呆防住的错就不事后训斥，可逆的事直接做完并留好「撤销」，只有不可逆或高风险操作才刻意拦下来讲清后果；全站长得一样就行为一样，万一出错也不丢用户输入、直接说清怎么改，让人随时进得去、退得出、心里有底。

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

不必一次加载全部文件，按手上的场景挑读：

| 专题 | 参考文件 |
|---|---|
| **基础交互** | 组件选型与状态：[components.md](references/components.md) · 表单与校验：[forms.md](references/forms.md) · 页面类型：[pages.md](references/pages.md) · 典型流程：[flows.md](references/flows.md) · 状态与错误：[states.md](references/states.md) |
| **视觉与文案** | 视觉原则与打磨（CRAP/降噪/排版/形色字构质）：[visual-design.md](references/visual-design.md) · 动效与微交互工程：[motion.md](references/motion.md) · 微文案与引导语（语气/去翻译腔/文行一致）：[microcopy.md](references/microcopy.md) |
| **专项场景** | 数据看板/口径/导出：[data-ui.md](references/data-ui.md) · AI / Agent 交互：[ai-ux.md](references/ai-ux.md) · 桌面端原生（macOS/Tauri/Electron）：[desktop-ui.md](references/desktop-ui.md) |
| **工程与治理** | 复用/组合式 API/Token/组件库治理：[consistency.md](references/consistency.md) · 14 节总检查清单：[checklists.md](references/checklists.md) · 走查取证与定级：[review.md](references/review.md) |
| **上游与出处** | 需求价值与指标：[product-context.md](references/product-context.md) · 用户研究方法：[research.md](references/research.md) · 权威来源链接：[sources.md](references/sources.md) |

**工具脚本（都在 `scripts/` 下，参数传目标项目路径，仅输出线索、以人工核对为准）**：
- [scan_ui.py](scripts/scan_ui.py)：静态扫描 HTML/JSX/TSX/Vue 的语义与交互线索；
- [check_hardcodes.py](scripts/check_hardcodes.py)：静态扫描裸色值/px/字体/Tailwind 任意值/`!important`/`hover:font-*` 抖动/重阴影/AI 味渐变；
- [measure_ui.js](scripts/measure_ui.js)：零依赖浏览器/Playwright 运行时量测脚本，输出透明合成 WCAG 对比度、横向溢出、同行控件高度差与焦点遮挡线索。

**证据优先级**：能跑通/能读代码 > 截图 > 用户口述。截图看不出 hover、loading、键盘与请求失败态，拿不到证据一律写「需确认：… ‹确认方法›」。

---

## 三、模式执行规则

### 1. 设计模式：从任务到状态机
1. **定主任务与成功信号**：写清谁、在什么场景、完成什么、成功后看到什么；需求未验证时先看 [product-context.md](references/product-context.md)。
2. **列全状态**：异步操作覆盖初始 / 加载 / 空 / 部分成功 / 成功 / 失败 / 超时 / 无权限；操作型定五态（默认/悬停/聚焦/按下/禁用 + 进行中），数据型与容器型定各自状态集。
3. **闭环反馈与错误恢复**：按下即响应 → 进行中可见 → 结果与下一步；错误能防则防，防不住则保留输入、指明字段、给可重试路径；破坏性操作优先可撤销，必须确认时写清后果。
4. **输入与无障碍**：Tab 顺序、Enter/Esc、弹窗焦点管理、触屏热区（参考 WCAG 2.2 AA 24×24px，触屏目标参考 44×44px）、读屏语义。
5. **兼顾视觉层级与前置引导**：定清一屏唯一主 CTA、内紧外松分组、关键前置步骤首屏提示，详见 [visual-design.md](references/visual-design.md)。
6. **表格交付**：用「元素 | 状态 | 触发 | 反馈 | 文案 | 边界与禁用条件」交付，不用散文。

### 2. 写码模式：优先复用，统一交互，只走 Token
1. **先读契约与项目**：先看根目录 `DESIGN.md`（新项目或风格易漂移时先用 [design-md-template.md](assets/design-md-template.md) 沉淀并锁定 1 个样板区块再扩展），再查组件目录与 Token 文件。
2. **先找再写（复用连同交互一起复用）**：按职责搜现有组件，复用顺序：现有组件 → variant/prop/slot → 组合 → 新建变体 → 新建组件。**新建组件必须写明「为什么现有组件不够」**；复杂结构优先复合子组件/Slot 防 Prop 爆炸。
3. **样式只走 Token，禁页面覆盖**：不写裸色值/魔法 px/字体/`z-index`，不用页面 CSS 选中共享组件内部或 `!important`。
4. **守住视觉工艺底线**：按 [visual-design.md](references/visual-design.md) 核对间距阶梯、同心圆角、色阶分层 vs 浮层阴影、`tabular-nums`、`scrollbar-gutter`、Hover 不改字重与视觉对齐。
5. **写后自检与交付**：跑 `check_hardcodes.py`，检查重复与受影响入口回归，按 `consistency.md` 交付改动说明。

### 3. 统一模式：按功能盘点，先定规则再合
1. **定范围并按功能盘点**：从用户任务出发，记录各入口的组件、参数、容器、页面 CSS 与状态逻辑。
2. **四类分级**：真重复（合）、名义复用但偏差（改用法或补 variant）、假重复（不合）、合法差异（保留并写理由）。
3. **先写统一规则再改码**：定共同职责、统一行为、允许变化、采用实现；按重复位置收敛（结构→组件，逻辑→hook，样式→Token）。
4. **沿真实入口验收**：覆盖入口 × 状态 × 端（含 URL 变体成对截图），交付 `consistency.md` 最小四段。

### 4. 交互走查模式：按影响排序，不按规则排序
1. **先定主任务与取证**：结合代码与运行态（桌面 + 移动视口、键盘-only、URL 变体成对、返回/刷新/断网/失败恢复）收集证据；仅读代码时开头声明「静态走查，未运行」，运行时结论进「需确认」。
2. **按 [checklists.md](references/checklists.md) 14 节扫描**，不另拟维度漏节；数据驱动页先记数据形态。
3. **统一口径定级**（见 [review.md §2](references/review.md)）：P0 阻断/丢数据/不可恢复；P1 明显摩擦或误解；P2 打磨。
4. **四段写法 + 合并克制**：每条写「证据 → 影响 → 修法 → 验证」，缺一不写；同根因合并，证据不足进「需确认」。
5. **完整交付**：必须包含结论、分级清单、逐条证据、**高风险十项自检表**、需确认、3–5 步验收动作。

### 5. 设计走查模式：先删后加，量出来再交
1. **窄目标切入**：对照 `DESIGN.md`（如有），优先一次盯 **1 个组件或区块**，从 6 个视角切入（减法 / 降噪 / 提层次 / 排版 / 加固 / 改文案）。
2. **三问减法**：每个元素过三问——不看会出问题吗？重复吗？当下能操作吗？过不了优先删（灰字说明、重复标签、无用嵌套卡片）。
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
- 数字、时间与口径在页面与导出间是否一致？所有结论是否均有证据、无猜测？
