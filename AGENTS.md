# 现代组件库展示仓

本仓是前端组件库 pnpm monorepo，用于开源展示。Git 根目录也是唯一的 pnpm workspace 根目录。

- **组件库**指 [packages/vue-element-cui](packages/vue-element-cui/)，是现代 Vue 3 组件库。
- **组件库文档站**指 [packages/vue-element-cui-nuxt](packages/vue-element-cui-nuxt/)，是展示与文档站。
- **旧组件库**指 [old/vue-element-cui](old/vue-element-cui/)，是 Vue 2 历史实现，必须保留作为迁移对照，不参与当前主链路开发。

## 日常命令

- 安装依赖 `pnpm install`，开发 `pnpm dev`，构建 `pnpm build`，文档构建 `pnpm build:docs`。
- 测试 `pnpm test`，代码检查 `pnpm lint`，格式化 `pnpm format`。Vitest 用 `describe` 包 `test`，文件为 `*.test.ts`，放所属包的 `tests/` 或 `src/tests/`。
- 发版以 [package.json](package.json) 的脚本为准，先用 `pnpm release:dry` 检查。生成更新日志或发版日志时，确认等级后用 `pnpm changeset:add --empty`，文件命名 `YYYY-MM-DD-英文短横线名.md`，YAML 记录包名和等级，正文用有序列表，major 写明破坏性变更。

## 保护范围

- 本地只维护 `main`。旧云效 remote 已断开，保留已有 Git tag。接入新的 GitHub remote 时，显式同步已有 tag。
- 需求边界、实现路径或删除范围不清时，先澄清。优先保护已有 tag、`old/vue-element-cui/`、`packages/vue-element-cui/` 和 `packages/vue-element-cui-nuxt/`。
- [lint-staged.config.js](lint-staged.config.js) 保持精细过滤。[simple-git-hooks.mjs](simple-git-hooks.mjs) 保持根目录简模式，禁止切入旧嵌套目录。

## 仓内入口

- 后台项目接入 Iconify 时优先复用 `ReIcon`，选型见 [use-iconify](.agents/skills/use-iconify/SKILL.md)。
- 事故记录见 [record-bug-fix-memory](.agents/skills/record-bug-fix-memory/SKILL.md)，案例单独存档，技能页只追加索引。
- OpenSpec 使用全局 `openspec` 技能，仓内不复制 `openspec-*`。受命编写的报告放 [docs/reports](docs/reports/)，文件名为 `YYYY-MM-DD-英文短横线名.md`，标题含日期，开头注明 Agent 与模型，日志代码块标记 `log`。
