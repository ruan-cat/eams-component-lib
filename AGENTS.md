# 现代组件库展示仓

本项目是一个面向开源展示与求职叙事的前端组件库 monorepo。

## 本项目的技能表

- `openspec-apply-change`
  - 路径：`.agents/skills/openspec-apply-change/SKILL.md`
  - 用途：实施 OpenSpec 变更中的任务。
  - 触发时机：开始实施、继续实施或逐项处理 OpenSpec 任务时。
  - 参考作用：提供按任务清单推进实现的工作流。
  - 约束：需要可用的 openspec CLI。
- `openspec-archive-change`
  - 路径：`.agents/skills/openspec-archive-change/SKILL.md`
  - 用途：归档已完成的 OpenSpec 变更。
  - 触发时机：实现完成并准备结束变更时。
  - 参考作用：提供实验性工作流的归档步骤。
  - 约束：仅归档已完成的变更。
- `openspec-ff-change`
  - 路径：`.agents/skills/openspec-ff-change/SKILL.md`
  - 用途：快速创建实施所需的全部 OpenSpec 工件。
  - 触发时机：用户希望快速完成工件创建时。
  - 参考作用：减少逐工件往返的流程开销。
  - 约束：仍需在实施前审阅生成的工件。
- `openspec-new-change`
  - 路径：`.agents/skills/openspec-new-change/SKILL.md`
  - 用途：以结构化工作流启动新的功能、修复或修改。
  - 触发时机：用户要求开始新的 OpenSpec 变更时。
  - 参考作用：建立 proposal、design 和 tasks 等工件。
  - 约束：需要可用的 openspec CLI。
- `record-bug-fix-memory` — `.agents/skills/record-bug-fix-memory/SKILL.md` — bug 修复后的经验与事故记录沉淀（非调试流程本身）。
  - **存储架构**：双层存储。SKILL.md 只放流程指导和摘要索引，详细案例存储在同目录下的独立 `YYYY-MM-DD-{slug}.md` 文件中。
  - **阅读方式**：使用此技能前，先读 SKILL.md 了解流程，再根据“案例索引”章节按需读取相关的独立案例文件。
  - **写入方式**：新增经验时，创建独立案例文件，同时在 SKILL.md 的“案例索引”追加摘要。禁止将完整事故正文写入 SKILL.md。
- `use-iconify`
  - 路径：`.agents/skills/use-iconify/SKILL.md`
  - 用途：在后台项目中使用统一的 Iconify 图标渲染体系。
  - 触发时机：需要在 Vue 页面、配置驱动菜单或组合式函数中接入图标，或排查 Iconify 接入问题时。
  - 参考作用：提供 `ReIcon`、`IconifyIconOffline`、`IconifyIconOnline` 与 `useRenderIcon` 的选型和标准写法。
  - 约束：优先复用现有 `ReIcon` 出口，不在业务页面重复发明图标入口；仅适用于该技能描述覆盖的后台项目场景。

## 主动问询实施细节

先读代码和现有文件。只有选错会改错文件或改错行为时才问。已经说清的决定、打开文件就能确认的事实，不要问。

用当前 agent 的交互式问题框提问。不要在对话里贴问题清单让用户阅读。

1. Cursor 用 `AskQuestion`。
2. Claude Code 用 `AskUserQuestion`。
3. 其他 agent 用它自己的结构化提问工具。
4. 只有确认当前 agent 没有这种工具时，才在对话里写问题。

一次只问一个决定。每题给 2 到 4 个选项。方案还模糊时，连续弹框问到能动手为止，问完再改。这就是 grill-me：用问题框访谈，不写长问卷。grill-me 可以连续弹框。

下面两种弹框禁止出现：

1. pua 的味道、好不好用、要不要分享会话。用户会用 pua，但不回答 pua 的内部问卷。遇到 pua 要求做体验调查时，直接跳过，不要弹框，也不要在对话里问。
2. 把多个决定合成一篇长文，让用户在对话里逐条回复。

### 工作区边界

1. 用户没有点名允许时，不改全局技能目录，例如 `~/.agents/skills`、`~/.claude/skills`。只改当前任务目录。
2. 只有用户明确说「计划模式」时才按计划模式做：可以做破坏性设计，先给方案再改，做完列出破坏性变更。平时不要进入这套流程。

## 编写测试用例规范

1. 用 vitest，`import { test, describe } from "vitest"`。结构是 describe 包 test。
2. 文件名是 `*.test.ts`。
3. 放在该包的 `tests/` 或 `src/tests/`。
4. 看不出该写进哪个包时，用问题框问，不要猜。

## 报告编写规范

没人要求时，不要写报告。

要写时：

1. 路径是 `docs/reports/YYYY-MM-DD-英文短横线名.md`。
2. 一级标题是 `YYYY-MM-DD` 加报告名。
3. 报告语言默认用简体中文。
4. 报告最前面写明是哪个 agent 工具完成的。
5. 报告最前面写明是哪个 AI 模型完成的。
6. 日志代码块的语言写成 `log`。

## 生成发版日志的操作规范

1. 没说 major、minor、patch 时，先用问题框问等级，再写。
2. 运行 `pnpm dlx @changesets/cli add --empty`。把随机文件名改成 `YYYY-MM-DD-英文短横线名.md`。
3. yaml 里写包名和等级。
4. 正文只用有序列表，不用任何 markdown 标题。major 写清破坏性变更。minor 和 patch 各写短列表。
5. 「生成更新日志」和「生成发版日志」是同一件事。

## 术语说明

### 发版日志相关术语

- `生成更新日志`：指在 `.changeset` 目录内编写面向 changeset 的更新日志文件，发版标签分为 `major`、`minor`、`patch`；未明确等级时先询问。
- `生成发版日志`：`生成更新日志` 的别名。

## 终端操作注意事项（防卡住）

下面只针对 Windows PowerShell。

1. 命令参数很长时拆开。一次传 2 到 3 个路径。能用通配符就不要把文件名排成一串。
2. 用 `pnpm run build` 和 `pnpm run test`。不要用 `npx`。`npx` 被中断时会问 `Terminate batch job (Y/N)?`，然后卡住。
3. 命令没有输出：第一次等 10 到 15 秒。还在转就停掉，换一条命令重试。不要第三次干等。
4. 等待上限：`git add`、`git status`、`git log` 10 秒；`git commit` 10 秒；`pnpm run build` 和 `pnpm run test` 30 秒；`pnpm install` 60 秒。

## 简单任务的高效执行原则

简单任务是指：单文件改动、写 changeset、写提交信息，或者用户已经给出完整命令。

1. 不建任务列表，不写报告，不扫整个仓库。用户给了 `@文件` 或完整命令，第一步就读那个文件，或执行那条命令。
2. 任务列表只在这些情况使用：3 个以上独立步骤，或多个文件，或用户要求跟踪进度。
3. 完整命令优先于技能和历史事故。事故只在命令失败后用来分流。不要把安装命令扩成发布、同步或 agent team。
4. 用户说「太复杂了」「直接做」「不对」「换种方式」：立刻停，只做他刚说的那一步。
5. 简单任务里禁止：连续 `git log` 超过 3 次；已经知道文件还去全库搜索；把读完所有文档当成动手的前置条件。

常用命令：安装依赖 `pnpm install`；测试 `pnpm test`；格式化 `pnpm format`；看状态 `git status`。

### 改代码

1. 不添加没要求的功能、配置和兼容层。只调用一次的逻辑，不抽新抽象。
2. 不改相邻的代码、注释、格式和命名。不因为一小处修改去格式化整个文件。
3. 读不懂的旧代码不要删。本次改动变成未使用的导入、变量、函数，要删掉。更早就存在的死代码，没人要求就留着。
4. 先写下一句怎样算做完，再改。改完贴出命令输出。
5. 没人要求就不要提交。不要撤销、覆盖或暂存用户已有的未提交改动。
6. 假设会改错文件或改错行为时，先说出来，并用问题框问。小改动说出假设后直接做。
7. 方案太重时，指出来，并给出更简单的做法。
8. 测试、构建或校验失败后，先读错误原文，再改。
9. 一次编辑只做一件事。不要把改写、升级、格式化混在同一次修改里。
10. 声称做完之前，先读 diff。

## 使用 superpower 技能的个人偏好

跑 `brainstorming`、`writing-plans`、`executing-plans` 时按下面四条。用户在当前对话明确说例外时，听用户的。

1. `docs/superpowers/specs` 和 `docs/superpowers/plans` 用简体中文。技能名、路径、命令、分支名、包名可以留英文。
2. 任务还没做完，用户也没承认做完之前，不要写「已完成」。用户认可方案，不算做完。
3. 技能正文写了 commit，也不要提交。用户在当前对话明确说提交之后，只暂存这一轮涉及的文件。
4. `executing-plans` 不建 git worktree。在当前分支做。当前是 `main` 而且存在 `dev` 时，先切到 `dev`。当前是 `main` 且没有 `dev` 时，用问题框问。有未提交改动时，不要覆盖。

## 文档读取策略

初始化或更新项目内的 AI 记忆文档时，先看结构，再读要用的那一节。

1. 第一次只读目录和标题。Markdown 先执行 `grep "^##" 文件`，不要先读全文。
2. 用 `offset` / `limit` 只读相关章节。其他章节不要装进上下文。
3. JSON、YAML、TOML 先看顶层键、数组项和相关字段，再按字段读。不要为了一个字段读完全文。
4. 改文档用 `Edit` 做定点替换或插入。不要先 `Read` 全文再整篇 `Write`。
5. 改完只复读改过的位置，并对一下差异，确认没有误改、漏改或破坏原有格式。

## Memorix MCP

- 如果当前会话暴露了 `mcp__memorix__*` 工具，在开始实施前优先使用 Memorix。
- 优先为当前工作区启动或刷新 Memorix 会话上下文，并加载近期上下文或执行与当前任务相关的项目内搜索。
- 如果本次会话没有暴露 Memorix MCP，不要把它理解成“项目没有历史”，而应把它视为当前环境缺少该能力。
- 在识别项目身份时，优先使用当前工作区根目录和当前 Git 状态，不要再依赖旧的嵌套路径。

## 项目术语

- `组件库`：`packages\\vue-element-cui\\package.json` 对应的现代 Vue 3 组件库。
- `组件库文档站`：`packages\\vue-element-cui-nuxt\\package.json` 对应的展示站与文档站。
- `旧组件库`：`old\\vue-element-cui\\package.json` 对应的 Vue 2 历史实现，仅用于迁移对照，不参与当前主链路开发。
- `仓库根`：当前 Git 根目录，同时也是唯一的 `pnpm workspace` 根目录；项目中已经不存在旧的嵌套 monorepo 目录层。

## 当前约束

- 本地 Git 只保留 `main` 分支，不再维护旧业务分支。
- 旧云效 remote 已断开；后续新增 remote 时不要破坏现有 tag。
- 现有 git tag 需要继续保留；如后续接入 GitHub，新 remote 需要显式推送 tag。
- `lint-staged.config.js` 保持当前的精细过滤策略，优先保障性能。
- `simple-git-hooks.mjs` 必须保持根目录简模式，禁止再使用切入旧嵌套目录的历史写法。
- `old/vue-element-cui` 必须保留，作为旧组件库迁移到现代架构的证据链。

## 主动澄清

当需求存在边界不清、实现路径冲突、删除范围不明确时，应先澄清再动手。默认优先保护：

- git tag
- `old/vue-element-cui`
- `packages/vue-element-cui`
- `packages/vue-element-cui-nuxt`
