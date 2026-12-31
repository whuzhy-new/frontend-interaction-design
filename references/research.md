# 需求判断、用户研究与来源

- 目标和价值尚未明确时，查阅[需求与价值判断](#需求与价值判断)、[首发范围](#首发范围)及[指标与数据产品](#指标与数据产品)。
- 需要设计研究时，查阅[用户研究](#用户研究)、[研究计划](#计划一轮研究)及[伦理边界](#伦理与边界)。
- 查询设计依据时，直接使用[来源索引](#来源索引)，其中保留了[风格与色阶](#风格与色阶专题的调研来源)、[核心来源](#核心来源)、[信息架构与布局](#信息架构与布局专项)和可选工作区目录。

## 需求与价值判断

### 现状与方案比较

在任务未确定时，先判断现有做法的成本、替代方案能带来的改善、迁移成本和覆盖范围。已经明确要实现的需求直接进入交互设计。

| 判断项 | 要写什么 | 常见错误 |
|---|---|---|
| 旧体验 | 用户现在怎么解决：竞品、Excel、线下、放弃 | 默认用户没有替代方案 |
| 新体验差 | 具体好多少：步骤、时间、成功率、错误率 | 只写功能清单，不写差多少 |
| 迁移成本 | 认知、获取、使用三类成本 | 只算开发成本，不算用户重学 |
| 覆盖 | 多少用户、多高频、是否关键场景 | 只数人头，不看频次 |

两个公式只做相对比较，不做财务测算：

- 产品价值 =（新体验 − 旧体验）− 迁移成本
- 规模价值 = 平均用户价值 × 覆盖用户数

安全、资金和数据丢失等高影响问题，即使涉及人数较少也要单独判断。调查替代方案时既要覆盖受影响最明显的用户，也要记录典型用户和迁移受阻的情况。区分认知、获取和使用成本，避免用退出障碍代替体验改善。

**继续与停止条件**。写清出现哪些数据或反馈时应当继续、调整或停止方案。

### 将需求转化为可测规格

- **需求分类**。区分用户明示的目标、行业隐含的基本要求和设计、合规或技术约束。出现冲突时，记录选择及其影响。
- **核对真实任务**。先确认用户在什么场景中需要解决哪个问题，再确定功能。例如用户提出增加导出按钮，可能是为了将筛选后的数据交给另一位同事核对。
- **原话 → 可测规格**：把「要酷、要时尚」翻译成可验收的参数（字号、对比度、动效时长、信息密度），并写验收方式。
- **需求记录**。已有 PRD 时可核对编号、版本与变更日志、分类、来源及预期满足方式。需要签署的项目记录相关方与结论。

### 发现与验证

在投入完整实现前，先通过用户任务与原型确认需求。产品发现阶段重点判断哪些问题值得解决，执行阶段持续核对真实交互是否达到预期。方法参考[核心来源](#核心来源)中的《Inspired》。

**分阶段判断**。例如，假设 3,000 个创意中 14 个进入开发，最后有 1 个实现商业化。进入开发的比例约为 0.47%，进入开发后实现商业化的比例约为 7.14%。两个比例分母不同。此例仅用于说明计算方法，不能作为行业基准。

| 验证 | 问题 | 做法 |
|---|---|---|
| 可行性 | 建得出吗？时间与架构够吗？ | 架构师从设计第一天参与评成本 |
| 可用性 | 用得了吗？能完成任务吗？ | 高保真、可抛弃原型 + 5 人测试 |
| 价值 | 用户在乎吗？没有它怎么办？ | 同一原型，先问「你现在怎么解决」 |

- 在展示新原型前，请参与者先演示现有做法，记录如何查找入口、从何处获取信息、在哪一步需要协助。
- 设计可以提前一个迭代准备关键路径，具体节奏取决于不确定性与工程依赖。内部评审与公测反馈只能覆盖各自可观察的情况。
- 确定首发范围时注明必须完成的主路径和可延后内容，记录变更对用户任务的影响。

### 首发范围

- **版本目标与产能**。先按可投入的团队产能估算，再规划结果和里程碑。例如一个版本集中验证 1–2 个目标，预估 3–5 个迭代并保留 10%–20% 缓冲。数字是排期示例，采用项目前提和历史数据修正。
- **必要性判断**。只保留完成一个真实任务所需的首发能力。假设服务临时降级时只能保留三项功能，检查哪些环节仍需优先保障。其他需求列入后续范围。
- **投入决策**。阶段评审根据用户效果与约束判断是否扩大、保持或减少投入。
- **工程余量**。提前核算性能、日志、运维、扩展、重构和依赖迁移成本。例如可预留约 20% 的工程时间，技术债务较重时评估是否需要提高到 30% 以上。避免与排期缓冲重复计算。

### 指标与数据产品

指标分层：

| 层级 | 例子 | 作用 |
|---|---|---|
| 北极星 | 每周完成核心任务的用户数 | 对齐方向，不直接考核 |
| 过程指标 | 漏斗各步转化、任务成功率 | 定位卡点 |
| 护栏 | 投诉率、退款率、任务时长、错误率 | 防止局部优化伤大盘 |

- 指标三要件：有公式、有承接人、有目标与评价方式。
- 虚荣指标 vs 可行动指标：注册总数会饱和，任务完成量才说明价值。
- KPI 反噬：为冲页面浏览量把一页拆成多页，指标达成、体验变差。
- 实验前确定主指标、保护性指标与停止条件。

**数据产品**。优先确定准确性、及时性和覆盖范围，再检查用户能否方便地核对口径、来源、更新时间、权限和样本。具体方法见[看板与导出](consistency.md#看板与导出)。

### 与交互交付的接口

- 规格必须包含「边界与分支」和「非功能要求」，否则开发会在实现时自己猜。
- **推导条件分支**。可选择角色×状态矩阵、决策表、状态迁移表、边界值、失败模式。每条分支写触发条件与期望结果。
- **非功能要写成可验收的**：阈值 + 口径 + 验证方式 + 承担人 + 不达标怎么处理（降级/告警/回滚）。
- **用户验收**。邀请实际业务用户使用适合验收的样本数据完成典型场景，分别核对需求文档和业务结果。审批与发布遵循项目已有流程。
- 走查前先确认价值假设：如果一个功能本身不值得做，界面再顺也只是把错的事做快。
- 评审时区分三类决策依据：数据、逻辑、主观判断。每条结论标注依据类型与置信度，清单只做检查，不做总分。

### 验收清单

- [ ] 已记录现有做法、改善、迁移成本与覆盖范围
- [ ] go / no-go 条件可观察
- [ ] 需求已翻译成可测规格，含内部约束
- [ ] 可行性、可用性、价值三类验证都有计划
- [ ] 首发范围能独立完成一个真实任务
- [ ] 指标有公式、承接人、目标与护栏
- [ ] 规格含边界与分支、非功能要求

## 用户研究

根据待验证的假设选择研究方法。参考 [GOV.UK 用户研究指南](https://www.gov.uk/service-manual/user-research)。研究资料齐备时，可查阅[可选工作区索引](#工作区索引可选)中的 30 篇指南目录。

### 什么时候需要研究

| 情况 | 建议方法 | 产出 |
|---|---|---|
| 不清楚用户是谁、任务怎么完成 | 情境访谈 / 观察 | 任务清单、痛点、现有绕行方式 |
| 有方案，想验证能不能用 | 有主持的可用性测试（5–8 人/轮） | 卡点、误解、失败路径 |
| 想比较两个方案 | 可用性测试 A/B 或并行设计 + 测试 | 成功率、完成时间、偏好 |
| 上线后想知道真实分布 | 埋点/分析、支持工单、搜索日志 | 漏斗、流失点、高频问题 |
| 想验证某个交互假设 | 原型测试（低保真即可） | 假设是否成立 |

人数是形成性研究的规划示例。不同角色、使用环境和无障碍需求会改变招募规模。对比成功率或人群占比时另行设计抽样方式，避免把少量访谈结果直接外推。

### 30 篇指南地图（按阶段）

- **入门与阶段**：用户研究如何改进服务设计、了解用户与需求、理解不使用数字服务的用户、发现/Alpha/Beta/上线后各阶段的研究。
- **计划与招募**：为服务规划研究、规划一轮研究、选地点、招募参与者、写招募说明。
- **方法与执行**：提炼研究问题、情境研究与观察、研究用户体验、体验地图、小组工作坊、深度访谈、有主持的可用性测试、记录与录音、弹出式研究、远程研究。
- **伦理与隐私**：知情同意、研究数据与参与者隐私、敏感话题、争议话题/选举期、疫情期间的研究、与残障人士开展研究。
- **分析与分享**：分析一次研究、分享研究发现。

### 计划一轮研究

1. **写研究问题**：不是「验证设计好不好」，而是「用户能否在不看说明的情况下完成退款？」这种可观察的问题。
2. **选参与者**：按行为与场景招募，不只按人口属性。覆盖极端用户（新手、专家、无障碍用户）。
3. **准备任务**：真实任务、真实数据、不引导。先做预测试。
4. **同意与隐私**：说明目的、录制范围、数据保存方式与退出权利。敏感话题要额外保护。
5. **记录**：事实与引语分开记。不要只记「用户喜欢/不喜欢」。
6. **分析**：按任务而非按人聚合。找模式与反例。区分「用户说的」与「用户做的」。
7. **分享**：结论 + 证据片段 + 建议，控制在一页内，附原始记录入口。

### 常见方法（GOV.UK 分类）

- **情境研究/观察**：去用户真实环境看任务怎么完成，适合发现「没被说出来的工作」。
- **深度访谈**：理解动机、心智模型、决策依据。不用于验证界面可用性。
- **有主持的可用性测试**：观察真实操作，追问「为什么这样点」。主持人不引导。
- **弹出式研究（pop-up）**：在真实场景拦截用户做短测试，样本偏便利，结论要谨慎。
- **远程研究**：电话/视频进行，覆盖地域广，但缺少环境信息。
- **体验地图/旅程图**：把多角色、多触点的发现组织成一张图，适合对齐团队认知。

### 伦理与边界

- 知情同意、可随时退出、数据最小化。录制与共享范围要提前说明。
- 弱势群体（残障、老年人、敏感处境）需要额外时间、无障碍支持与保护措施。
- 不要用研究伪装销售或收集线索。参与者不是流量。
- 研究结论要说明样本与局限，不要把 5 个人的偏好写成「用户都想要」。

### 与走查的关系

- 走查（专家评审）快、便宜，能发现规范性问题，但**不能替代真实用户测试**。
- 研究能发现走查看不到的问题（心智模型、环境干扰、信任），但慢、成本高。
- 实践顺序：先走查清掉明显问题，再用 5 人测试验证关键流程，最后用数据看长期表现。

### 理论与延伸阅读（IxDF）

| 主题 | 用途 |
|---|---|
| [Design Thinking](https://ixdf.org/literature/topics/design-thinking) | 五阶段与问题定义 |
| [UX Research](https://ixdf.org/literature/topics/ux-research) | 方法总览 |
| [User Centered Design](https://ixdf.org/literature/topics/user-centered-design) | 以用户为中心的流程 |
| [Prototypes](https://ixdf.org/literature/topics/prototypes) | 原型类型与保真度 |
| [Accessibility](https://ixdf.org/literature/topics/accessibility) | 无障碍基础 |
| [Gestalt Principles](https://ixdf.org/literature/topics/gestalt-principles) | 视觉组织原则 |
| [Human-Computer Interaction](https://ixdf.org/literature/topics/human-computer-interaction) | 人机交互 |
| [Web Design](https://ixdf.org/literature/topics/web-design) | 网页设计 |

如工作区已有 `06-IxDF-主题索引.md`，可按主题进一步查阅。

## 来源索引

按问题查找出处。下列链接用于说明方法来源和适用范围，行为规则由对应专题维护。项目示例、个人偏好与标准要求应分别标明。

### 风格与色阶专题的调研来源

视觉方向、参照图用途、首屏方案比较和结果复核参考了 Oil UI 0.39.0 的[设计方向](https://github.com/oil-oil/oil-ui/blob/38950fa93346c9f60abde8e774b3a67da6fb3332/references/design-direction.md)、[方案比较](https://github.com/oil-oil/oil-ui/blob/38950fa93346c9f60abde8e774b3a67da6fb3332/references/task-explore.md)与[实际操作验证](https://github.com/oil-oil/oil-ui/blob/38950fa93346c9f60abde8e774b3a67da6fb3332/references/light-path.md#L44-L48)。这些是工作方法，具体取舍由产品任务决定。

这些资料用于本轮设计取舍。默认少线条、留白与色阶分层来自用户偏好，项目模板的色值是可替换示例。

| 维度 | 资料与用途 |
|---|---|
| 风格选择 | [Anthropic Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) 的视觉方向选择，[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) 的风格检索与 [Taste Minimalist](https://github.com/Leonxlnx/taste-skill-classics/blob/main/skills/minimalist-skill/SKILL.md) 的具体约束 |
| 信息分组 | [Impeccable Distill](https://github.com/pbakaus/impeccable/blob/main/plugin/skills/impeccable/reference/distill.md)、[Layout](https://github.com/pbakaus/impeccable/blob/main/skill/reference/layout.md)、[Refactoring UI](https://refactoringui.com/) 与 [Ant Design 亲密性](https://ant.design/docs/spec/proximity-cn/) 的留白、排版及容器判断 |
| 产品与可发现性 | [Linear](https://linear.app/now/behind-the-latest-design-refresh) 的导航与边界调整，[NN/g 眼动研究](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/) 对弱化交互线索的测试 |
| 色阶与边界 | [Radix](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale)、[Carbon](https://carbondesignsystem.com/elements/color/usage/)、[Geist](https://vercel.com/geist/colors) 与 [Fluent Divider](https://fluent2.microsoft.design/components/web/react/core/divider/usage) 的角色、层次和分隔线 |
| 实现与走查 | [UI Polish](https://github.com/lipeiyu898-hub/ui-polish/blob/main/SKILL.md)、[Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md)、[Emil Design Engineering](https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md) 的静态检查与动效取舍。对比度以 [WCAG 2.2](https://www.w3.org/TR/WCAG22/) 为准 |

### 核心来源

| 来源 | 用途 | 链接 |
|---|---|---|
| NN/g · Interaction Design 主题 | 交互原则、状态、控件、走查方法 | https://www.nngroup.com/topic/interaction-design/ |
| NN/g · Web UX Study Guide | 网页 UX 的系统阅读清单 | https://www.nngroup.com/articles/web-ux-study-guide/ |
| GOV.UK Design System · Patterns | 表单、错误、页面类型、身份字段的成熟模式 | https://design-system.service.gov.uk/patterns/ |
| GOV.UK Service Manual · User research | 研究方法、计划、伦理与分析 | https://www.gov.uk/service-manual/user-research |
| Ant Design · 设计规范 | 反馈、录入、展示、导航、数据格式的组件语义 | https://ant.design/docs/spec/feedback-cn/ |
| IxDF Literature | 1,700+ 篇免费 UX 文章，按主题补理论 | https://ixdf.org/literature |
| 《数据产品经理：实战进阶》杨楠楠等，机械工业出版社 2020 | 指标口径、埋点与数据质量、数据服务与权限、标签与画像 | ISBN 978-7-111-66239-6 |
| 《Inspired》Marty Cagan | 产品发现、三类验证、原型测试、Charter 客户 | https://www.svpg.com/inspired-how-to-create-products-customers-love/ |
| 《写给大家看的设计书》/《视觉设计基础：四个设计原则》 | 视觉设计四原则（亲密、对齐含物理与视觉对齐、重复、对比）与走查口径 | https://www.woshipm.com/pd/917990.html |
| *Refactoring UI*（Adam Wathan & Steve Schoger） | 视觉层级三杠杆、降噪、先灰阶后上色、4/8px 间距阶梯、行高反比、边框与阴影 | https://www.refactoringui.com/ |
| Apple Human Interface Guidelines | 清晰/退让/深度原则、桌面端信息密度、语义色阶与窗口适配 | https://developer.apple.com/design/human-interface-guidelines/ |
| Material Design 3 | Tonal Surface 色阶分层、State Layers 交互状态层透明度、浮层阴影约束 | https://m3.material.io/ |
| Laws of UX（Jon Yablonski） | Hick / Jakob / Miller / Prägnanz / Von Restorff / Doherty 认知心理学护栏 | https://lawsofux.com/ |
| Web Interface Guidelines（Rauno Freiberg / Vercel） | 同心圆角、光学对齐、`tabular-nums` 等现代 UI 工程微细节 | https://interfaces.rauno.me/ |
| `ui-polish`（lipeiyu898-hub） | 三问减法、先删后加、反 AI 味、关键步骤前置、`scrollbar-gutter`、量出来再交 | https://github.com/lipeiyu898-hub/ui-polish |
| Nathan Curtis（EightShapes）/ Brad Frost（*Atomic Design*） | 组件库分层治理、先业务验证再上收、生命周期与废弃迁移、分级贡献流程 | https://atomicdesign.bradfrost.com/ |
| Radix UI / shadcn/ui / Shopify Polaris | 组合优于配置（Compound Components / Slot / `asChild`）、防 Prop 爆炸、Open Code | https://www.radix-ui.com/ |
| Emil Kowalski（*Animations on the Web*） | 动效曲线（`ease-out`/`ease-in-out`/Spring）、`transform-origin`、缩放起幅与可中断手势 | https://animations.dev/ |
| Dan Saffer（*Microinteractions*） | 微交互四要素（触发、规则、反馈、循环与模式） | https://microinteractions.com/ |
| Shape of AI / NN/g Agentic UX | AI 与 Agent 交互范式（分级审批、Inline Diff、后台任务可观测、自主权旋钮） | https://www.shapeof.ai/ |
| Raycast / Linear / Zed 桌面端实践 | 命令面板（`⌘K`）、键盘优先、快捷键就地可见与高密度桌面交互 | https://www.raycast.com/ |
| Don Norman（*The Design of Everyday Things*） | 可供性与能指、约束、自然映射、防呆（Poka-Yoke）与有意阻力 | https://jnd.org/ |
| Steve Krug（*Don't Make Me Think*） | 扫读与 Satisficing 原则、自明导航与信息架构减负 | https://sensible.com/dont-make-me-think/ |
| Kinneret Yifrah（*Microcopy*）/ Torrey Podmajersky | 对称按钮文案、报错两段式、空状态三段式等 UX 微文案法则 | https://www.microcopybook.com/ |
| Shopify Polaris / Atlassian / Mailchimp Content Guides | Voice & Tone 语气矩阵、语境化按钮文案、警报与空态内容规范 | https://polaris.shopify.com/content/product-content |
| Ant Design / TDesign / 飞书中文界面文案规范 | 中文去翻译腔、主动语态、标点与中英文混排规范 | https://ant.design/docs/spec/copywriting-cn |
| Pencil & Paper（Enterprise UX Patterns） | 现代数据表格、筛选胶囊、渐进批量操作条与行内编辑范式 | https://www.pencilandpaper.io/articles/ux-pattern-analysis-enterprise-data-tables |

### 信息架构与布局专项

- [信息架构与页面选择](layout.md#信息架构与返回路径) 收录 NN/g 的树测试方法、GOV.UK 导航原则及 Android 与 SAP Fiori 的布局选型资料。
- [空间分配](layout.md#空间分配) 收录 Ant Design、GOV.UK、Fluent 和 CSS 规范。断点由实际内容推导，参见 [web.dev 响应式设计](https://web.dev/articles/responsive-web-design-basics)。
- [动态布局](layout.md#响应式布局与状态恢复) 收录面板、焦点、滚动与重排依据。[多组件动效](motion.md#8-多组件动效协同)收录共享元素、反向过渡和动效降级依据。
- 文中的工作台尺寸为演示假设。具体产品的空间优先级和状态恢复规则需依据用户任务确定。

### 工作区索引（可选）

若所在工作区有这些文件，可作为检索目录：

- `01-主题索引.md`：NN/g 交互主题 150 条
- `02-Web-UX-导读.md`：NN/g Web UX 190 条
- `03-GOV.UK-模式清单.md`：30 个模式
- `04-用户研究指南.md`：30 篇研究指南
- `05-AntD-设计规范.md`：5 组 62 节
- `06-IxDF-主题索引.md`：500 个主题

引用时优先给原始链接。本地索引只用于快速定位与中文概要。
