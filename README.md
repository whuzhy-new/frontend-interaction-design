# 前端交互设计 / Frontend Interaction Design Skill

一个用于**前端交互设计与走查**的 Agent Skill（Claude Code / Codex / DSH 等兼容目录结构的 Agent 均可使用）。

**用户应能识别当前状态、判断下一步并在出错后继续任务。** 设计、开发与走查从同一份组件规则出发，按任务选择需要的章节。

## 能做什么

| 场景 | 产出 |
|---|---|
| 日常开发输入框、下拉菜单、对话页等交互界面 | 默认设计并实现组件内部的状态过渡，实际检查操作过程、反向切换与中断 |
| 展开与收起、上下左右切换、页面切换与返回 | 在实际变化的内容组件上实现动画，核对方向、相邻内容和返回路径 |
| 展示数据来源、业务值硬编码、提示与校验不一致 | 追溯字段、配置与计算来源，核对默认值、Mock 隔离和跨入口更新 |
| 页面结构、分栏、侧栏开关、列表与详情切换 | 任务关系、并排条件、组件适配、滚动与焦点恢复 |
| 风格选择、参考图、减轻界面负担、深浅主题 | 继承范围、密度与边界用途、状态色阶、可访问性与核对方法 |
| 新建首屏、比较方向、还原设计稿 | 从主任务推导构图，比较同一批内容在不同布局下的操作代价，按逻辑视口复核还原效果 |
| 给需求、PRD、线框或一句"帮我设计个 X" | 交互规格 + 验收清单（状态机、五态、异步与错误、键盘与无障碍） |
| 截图、线上页面、组件代码、Figma 稿 | 分级走查报告（P0/P1/P2、逐条证据→影响→修法→验证、需确认、验收动作） |
| 整个项目、多个页面或入口一起看 | 主线报告 + 分册附录：按用户旅程切分、同一口径走查、合并去重后重新校准分级 |
| 新增/修改前端组件、样式、页面 | 复用检查 + token 约束 + 自检与回归记录 |
| 多个入口同一功能不一致、全站组件梳理、统一 Token | 功能组件地图 + 重复差异清单 + 统一规则 + 入口验收 |

## 安装

把本仓库整个目录放到 Agent 的 skills 目录下，目录名保持 `frontend-interaction-design`：

```sh
git clone https://github.com/whuzhy-new/frontend-interaction-design ~/.dsh/skills/frontend-interaction-design   # DeepSeek Harness
# 或
git clone https://github.com/whuzhy-new/frontend-interaction-design ~/.codex/skills/frontend-interaction-design # Codex
# 或
git clone https://github.com/whuzhy-new/frontend-interaction-design ~/.claude/skills/frontend-interaction-design # Claude Code
```

安装后在对话里描述任务即可触发，例如：

- 「这个设置页的保存按钮感觉怪怪的，帮我看看有没有交互问题」
- 「给电商结账流程写一份交互规格」
- 「review 整个项目的前端交互」
- 「首页和栏目页的新闻卡片样式不一致，帮我统一一下」
- 「这个按钮颜色写死成 #2563EB 了，怎么改成 token」
- 「上传上限已调整到 50 MB，为什么页面还提示 20 MB？帮我核对各入口。」

## 目录结构

```
SKILL.md                         # 三层路由、执行与交付
references/
  layout.md                      # 信息架构、页面类型、空间分配、响应式、桌面应用
  visual-design.md               # 风格选择、边界与排版、主题色阶、对比度、视觉量测
  components.md                  # 控件与表单、校验、批量操作、界面微文案
  states.md                      # 状态与恢复、典型任务流程、Agent 交互
  motion.md                      # 组件级动效、空间关系、多组件协同与过程验收
  consistency.md                 # 实现复用、多入口统一、展示数据、看板与导出
  review.md                      # 走查范围、证据、分级、十项自检和 14 组检查项
  research.md                    # 需求判断、用户研究、依据与来源索引
assets/
  spec-template.md               # 交互规格模板
  component-spec-template.md     # 单组件规格模板
  review-template.md             # 单页/组件走查模板
  design-md-template.md          # 可替换的项目规范示例
  design-review-template.md      # 设计走查模板
  project-review-template.md     # 全项目/多入口走查模板
scripts/
  measure_ui.js                  # 浏览器量测对比度、溢出、焦点、弹窗裁切与图片异常
  trace_motion.js                # 浏览器逐帧记录组件、固定参照和相邻内容的变化
  scan_ui.py                     # 扫描 HTML/JSX/TSX/Vue，输出待确认的交互线索（线索不是判决）
  check_display_data.py          # 展示业务值、可疑回退和 Mock 引用的静态线索
  check_hardcodes.py             # 扫描裸颜色/px/字体/z-index/圆角线索（写后自检）
evals/                           # 技能触发与输出的评测用例
```

## 按任务查阅

同一个 [Skill 入口](SKILL.md)按三层路由选择章节。各层可以同时生效，具体规则只在所属专题维护。

1. [全局原则](SKILL.md#第一层-全局原则)适用于每次任务，包括设计风格、减少重复说明、组件复用和组件级反馈。
2. [条件触发](SKILL.md#第二层-条件触发)根据实际操作逐项执行。即使需求只写了“切换到下一页”，也要处理内容组件的过渡。涉及业务数据和异步请求时，同步核对来源与失败恢复。
3. [专项能力](SKILL.md#第三层-专项能力)按任务目标选用，例如全项目走查、用户研究或组件库治理。普通开发无需额外交付专项报告。

| 任务 | 查阅位置 |
|---|---|
| 设计工作台、表单页或多栏界面 | [结构与返回](references/layout.md#信息架构与返回路径)、[页面类型](references/layout.md#页面类型)、[窄屏与状态恢复](references/layout.md#响应式布局与状态恢复) |
| 提取参考图风格，减少卡片或分割线 | [风格选择与边界](references/visual-design.md#风格选择与边界)、[色阶与对比度](references/visual-design.md#色阶与对比度) |
| 选择首屏构图、对比多个方向或忠实还原 | [按任务安排首屏](references/layout.md#按任务安排首屏)、[方案比较](references/visual-design.md#如何比较方案)、[参考图的用途与还原](references/visual-design.md#参考图的用途与还原) |
| 检查操作后页面与实际结果 | [浏览器取证与复测](references/review.md#浏览器取证与复测)、[复核操作结果](references/review.md#复核操作结果) |
| 调整输入、校验与错误反馈 | [校验时机](references/components.md#校验时机)、[微文案](references/components.md#界面微文案)、[错误信息与恢复路径](references/states.md#错误信息与恢复路径) |
| 处理查询、审批与执行状态 | [分页与视图恢复](references/states.md#分页与视图恢复)、[Agent 交互](references/states.md#agent-交互) |
| 实现按钮、输入框、折叠面板或对话页 | 默认按[组件级动效](references/motion.md#2-组件级动效)处理内部状态和空间变化。按[过程验收](references/motion.md#9-动效过程验收)核对反向、中断与连续操作 |
| 展开收起、切换标签、滑动翻页或进入详情再返回 | [必需的组件级动画](references/motion.md#必需的组件级动画)、[各方向的进退](references/motion.md#根据操作确定方向)、[过程证据](references/motion.md#按动作核对过程证据) |
| 统一共享组件与数据 | [实现与复用](references/consistency.md#实现与复用)、[展示数据来源与一致性](references/consistency.md#展示数据来源与一致性)、[看板与导出](references/consistency.md#看板与导出) |
| 评审交互和视觉 | 依据[走查范围](references/review.md#走查范围)选择检查项，按[证据](references/review.md#取证)与[问题定级](references/review.md#问题定级)交付。完整交互走查包含[高风险十项](references/review.md#高风险十项自检) |
| 查阅需求、研究方法与依据 | [需求与价值判断](references/research.md#需求与价值判断)、[用户研究](references/research.md#用户研究)、[来源索引](references/research.md#来源索引) |

## 维护规则

- **具体规则在所属专题维护一份。** 例如首次校验和远程校验由表单章节定义。组件表链接到该章节，走查清单核对实际触发行为，报告模板记录证据和结论。
- **更新规则时保留判断依据**。说明适用条件、例外、操作过程、可观察的结果与复测方法。阈值注明是项目约束、外部标准还是经验示例。重要反例和跨组件示例随规则一同维护。
- **修改章节名称时更新引用**。同步调整入口、专题间链接、输出模板和对应评测。模板保留输出字段，避免再维护一套判据。

## 脚本

```sh
python3 scripts/scan_ui.py <项目源码目录>
python3 scripts/check_hardcodes.py <改动路径...> [--json] [--fail]
python3 scripts/check_display_data.py <文件或目录...> [--json]
```

**扫描结果需要人工核实。** `check_display_data.py` 辅助检查组件属性、提示中的固定业务数值、可疑的默认回退和 Mock 引用。它与样式扫描分开运行，不改变已有命令的行为。命中后沿调用方核对实际来源，未命中也不能证明展示与执行一致。

脚本支持 JavaScript、TypeScript、JSX、TSX、Vue、Svelte、Astro、HTML 和 JSON。遍历目录时默认跳过依赖、构建产物及常见测试和演示目录。使用 `--json` 可查看已扫描文件数、线索及读取错误。发现线索时退出码仍为 0，路径或读取出错时为 2。

[动效采样脚本](scripts/trace_motion.js)在浏览器页面中运行，文件开头提供 Playwright 示例。操作前指定要观察的元素，操作结束后读取逐帧数据。脚本不触发业务操作，也不自动判定动效是否合适。验收方法见 [动效过程验收](references/motion.md#9-动效过程验收)。

[界面量测脚本](scripts/measure_ui.js)可以在浏览器控制台直接运行，也可在项目的 Playwright 测试中调用。打开弹窗后执行脚本，用 Tab 切换焦点后再调用 `window.__measureUI()`。比较 `dialogActions` 与 `activeFocus`，观察按钮是否进入视野。脚本不点击、不滚动、不保存截图。

## 评测

`evals/` 提供任务与触发样例，包含页面与组件规格、走查、布局、风格、动效、复用和展示数据一致性。实际预测应与预期分开记录。

[组件动效评测](evals/evals.json)包含未提及动效的普通开发请求。评测时仅提供用户请求和必要材料，检查生成的组件与实际操作过程。触发了 Skill、出现了动画声明或列出了设计计划，都无法单独证明实现通过。没有可运行页面时，将对应的过程验证列为待验证。

运行 `python3 -B evals/test_display_data.py` 可验证扫描脚本。测试使用临时文件，覆盖固定值、有效动态值、模拟数据引用和异常路径。

浏览器回归测试使用 Python Playwright 和 Chromium，运行 `python3 -B evals/test_measure_ui.py`。已安装 Chrome 时也可指定 `PLAYWRIGHT_CHANNEL=chrome`。这些依赖仅供测试使用。用例中的 `files` 路径相对于技能根目录。[配送通知样例](evals/fixtures/delivery-dialog.html)可直接打开，分别在地址末尾加上 `?mode=fit`、`?mode=scroll` 或 `?mode=clip`，在窄屏对照正常显示、可滚动与完全裁切。样例模拟了刷新后丢失修改的情形。

## GitHub 同步

每次修改本 Skill 后，Agent 应询问用户是否将本次修改同步到 GitHub。用户已明确要求同步时，无需重复询问。未经确认，Agent 仅保留本地修改，不自动拉取、提交或推送。

## License

MIT
