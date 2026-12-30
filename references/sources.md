# 出处与延伸阅读

这份文档只记录「知识从哪来」，不承载具体做法；做法按功能分布在 `forms`、`pages`、`components`、`states`、`flows`、`review` 等文件里。

## 风格与色阶专题的调研来源

这些资料用于本轮设计取舍。默认少线条、留白与色阶分层来自用户偏好，项目模板的色值是可替换示例。

| 维度 | 资料与用途 |
|---|---|
| 风格选择 | [Anthropic Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) 的视觉方向选择，[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) 的风格检索与 [Taste Minimalist](https://github.com/Leonxlnx/taste-skill-classics/blob/main/skills/minimalist-skill/SKILL.md) 的具体约束 |
| 信息分组 | [Impeccable Distill](https://github.com/pbakaus/impeccable/blob/main/plugin/skills/impeccable/reference/distill.md)、[Layout](https://github.com/pbakaus/impeccable/blob/main/skill/reference/layout.md)、[Refactoring UI](https://refactoringui.com/) 与 [Ant Design 亲密性](https://ant.design/docs/spec/proximity-cn/) 的留白、排版及容器判断 |
| 产品与可发现性 | [Linear](https://linear.app/now/behind-the-latest-design-refresh) 的导航与边界调整，[NN/g 眼动研究](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/) 对弱化交互线索的测试 |
| 色阶与边界 | [Radix](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale)、[Carbon](https://carbondesignsystem.com/elements/color/usage/)、[Geist](https://vercel.com/geist/colors) 与 [Fluent Divider](https://fluent2.microsoft.design/components/web/react/core/divider/usage) 的角色、层次和分隔线 |
| 实现与走查 | [UI Polish](https://github.com/lipeiyu898-hub/ui-polish/blob/main/SKILL.md)、[Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md)、[Emil Design Engineering](https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md) 的静态检查与动效取舍。对比度以 [WCAG 2.2](https://www.w3.org/TR/WCAG22/) 为准 |

## 核心来源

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

## 信息架构与布局专项

- [信息架构与页面选择](information-architecture.md) 收录 NN/g 的树测试方法、GOV.UK 导航原则及 Android 与 SAP Fiori 的布局选型资料。
- [空间分配](layout.md) 收录 Ant Design、GOV.UK、Fluent 和 CSS 规范。断点由实际内容推导，参见 [web.dev 响应式设计](https://web.dev/articles/responsive-web-design-basics)。
- [动态布局](responsive.md) 收录面板、焦点、滚动与重排依据。[多组件动效](motion.md#8-多组件动效协同)收录共享元素、反向过渡和动效降级依据。
- 文中的工作台尺寸为演示假设。具体产品的空间优先级和状态恢复规则需依据用户任务确定。

## 工作区索引（可选）

若所在工作区有这些文件，可作为检索目录：

- `01-主题索引.md`：NN/g 交互主题 150 条
- `02-Web-UX-导读.md`：NN/g Web UX 190 条
- `03-GOV.UK-模式清单.md`：30 个模式
- `04-用户研究指南.md`：30 篇研究指南
- `05-AntD-设计规范.md`：5 组 62 节
- `06-IxDF-主题索引.md`：500 个主题

引用时优先给原始链接；本地索引只用于快速定位与中文概要。
