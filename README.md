# 前端交互设计 / Frontend Interaction Design Skill

一个用于**前端交互设计与走查**的 Agent Skill（Claude Code / Codex / DSH 等兼容目录结构的 Agent 均可使用）。

它把"交互设计"从"好看的界面"拉回到可验证的工程问题：**用户在每个状态下都能预期下一步，出错能回来，且不用为系统的复杂度买单。**

## 能做什么

| 场景 | 产出 |
|---|---|
| 展示数据来源、业务值硬编码、提示与校验不一致 | 追溯字段、配置与计算来源，核对默认值、Mock 隔离和跨入口更新 |
| 页面结构、分栏、侧栏开关、列表与详情切换 | 任务关系、并排条件、组件适配、滚动与焦点恢复 |
| 风格选择、参考图、减轻界面负担、深浅主题 | 继承范围、密度与边界用途、状态色阶、可访问性与核对方法 |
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
SKILL.md                         # 入口：任务类型、五种模式、高风险自检、交付前自检
references/
  review.md                      # 走查方法：取证、运行时动作、分级校准、误报、报告写作
  information-architecture.md    # 对象、导航、结构与返回路径
  layout.md                      # 空间分配、切换条件与组件内部排列
  responsive.md                  # 动态布局、滚动与状态恢复
  design-style.md                # 风格选择、默认偏好与适用例外
  color-system.md                # 背景、控件、状态和对比度
  visual-design.md               # 排版与视觉细节
  motion.md                      # 空间方向、组件状态与多组件协同
  microcopy.md                   # 微文案与操作提示
  ai-ux.md                       # Agent 执行过程与审批
  desktop-ui.md                  # 桌面应用交互
  checklists.md                  # 14 节检查清单（状态/反馈/表单/控件/导航/动效/触屏/数据/AI/无障碍/…）
  components.md                  # 组件交互规格库
  flows.md                       # 流程级交互（登录、支付、上传、权限、错误恢复、通知…）
  states.md                      # 五态、异步状态矩阵、加载策略、空态、错误文案、竞态
  pages.md                       # 页面类型（问题页、确认页、错误页、404、快速离开…）
  forms.md                       # 表单与校验
  display-data.md                # 展示数据来源与一致性、异常值和演示数据隔离
  data-ui.md                     # 数据界面：口径、时间、权限、对比、核对成本、导出
  consistency.md                 # 实现一致性：写码约束 + 按功能统一多入口
  product-context.md             # 值不值得做：场景、需求翻译、首发范围、指标
  research.md                    # 用户研究方法
  sources.md                     # 出处与延伸阅读
assets/
  spec-template.md               # 交互规格模板
  component-spec-template.md     # 单组件规格模板
  review-template.md             # 单页/组件走查模板
  design-md-template.md          # 可替换的项目规范示例
  design-review-template.md      # 设计走查模板
  project-review-template.md     # 全项目/多入口走查模板
scripts/
  measure_ui.js                  # 浏览器量测对比度、溢出和焦点线索
  scan_ui.py                     # 扫描 HTML/JSX/TSX/Vue，输出待确认的交互线索（线索不是判决）
  check_display_data.py          # 展示业务值、可疑回退和 Mock 引用的静态线索
  check_hardcodes.py             # 扫描裸颜色/px/字体/z-index/圆角线索（写后自检）
evals/                           # 技能触发与输出的评测用例
```

## 方法要点

- **[展示数据来源与一致性](references/display-data.md)**。前端展示的业务数据、配置参数、运行状态及派生结果均应具有明确的数据来源，禁止在页面、组件或展示文案中硬编码。相同业务含义的展示值与执行逻辑应共享同一数据来源。
- **适用范围**。固定按钮文案可以静态维护，枚举文案统一映射，样式继续使用 Design Token。演示数据独立维护，正式环境不得使用模拟结果掩盖请求失败。
- **先定主任务**：这个界面为谁完成什么，用户最可能在哪一步失败或放弃；优先级围绕它排。
- **证据分四级**：运行时 > 代码 > 截图 > 口述；只有代码时声明静态走查，运行时结论进「需确认」。
- **四段式问题**：证据（位置/行号/操作路径）→ 影响（谁、什么条件下）→ 修法（最小可行 → 重构）→ 验证（怎么确认改好了）。
- **统一分级**：P0 阻断/数据丢失/无法恢复；P1 明显摩擦或误解；P2 打磨。频率不自动降级，数字/时间/口径错误按 P1 起。
- **高风险自检 10 项**：状态复位、重复提交、超时与结果未知、竞态、错误恢复、键盘焦点、破坏性操作、未保存离开、三态区分、成功判定。
- **全项目走查**：按用户旅程切分 → 同口径分册 → 合并去重并重新校准分级 → 主报告 + 分册附录 + 截图。

## 脚本

```sh
python3 scripts/scan_ui.py <项目源码目录>
python3 scripts/check_hardcodes.py <改动路径...> [--json] [--fail]
python3 scripts/check_display_data.py <文件或目录...> [--json]
```

**扫描结果需要人工核实。** `check_display_data.py` 辅助检查组件属性、提示中的固定业务数值、可疑的默认回退和 Mock 引用。它与样式扫描分开运行，不改变已有命令的行为。命中后沿调用方核对实际来源，未命中也不能证明展示与执行一致。

脚本支持 JavaScript、TypeScript、JSX、TSX、Vue、Svelte、Astro、HTML 和 JSON。遍历目录时默认跳过依赖、构建产物及常见测试和演示目录。使用 `--json` 可查看已扫描文件数、线索及读取错误。发现线索时退出码仍为 0，路径或读取出错时为 2。

## 评测

`evals/` 提供任务与触发样例，包含页面与组件规格、走查、布局、风格、动效、复用和展示数据一致性。实际预测应与预期分开记录。

运行 `python3 -B evals/test_display_data.py` 可验证扫描脚本。测试使用临时文件，覆盖固定值、有效动态值、模拟数据引用和异常路径。

## GitHub 同步

每次修改本 Skill 后，Agent 应询问用户是否将本次修改同步到 GitHub。用户已明确要求同步时，无需重复询问。未经确认，Agent 仅保留本地修改，不自动拉取、提交或推送。

## License

MIT
