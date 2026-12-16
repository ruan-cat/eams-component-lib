# 项目事故索引

按日期和文件名排列。查阅时直接打开案例，记录已验证的修复时使用全局 `record-bug-fix-memory` 技能，在本目录保存独立案例并更新索引。

## 案例

### `::demo-playground` MDC 容器语法错误（2026-03）

- 详细案例：[2026-03-01-demo-playground-mdc.md](./2026-03-01-demo-playground-mdc.md)
- 适用场景：页面出现容器标记、`title:` 或 `#preview` 裸文本与 hydration mismatch。
- 关键约束：严格保持 `::demo-playground`、frontmatter 与 `::` 闭合顺序。

### `.gitattributes` 的 CRLF/LF 幽灵差异（2026-03）

- 详细案例：[2026-03-01-gitattributes-eol-ghost-diff.md](./2026-03-01-gitattributes-eol-ghost-diff.md)
- 适用场景：切换分支后文本文件持续显示已修改但无实质 diff。
- 关键约束：优先核对行尾与 `git add --renormalize`，并保持提交信息符合规范。

### PowerShell Git 批量合并误报（2026-03）

- 详细案例：[2026-03-01-powershell-git-batch-merge.md](./2026-03-01-powershell-git-batch-merge.md)
- 适用场景：合并成功却被 stderr 管道误判为失败，随后错误执行 `merge --abort`。
- 关键约束：不要用 `2>&1 |` 包裹 git merge/push，直接检查 `$LASTEXITCODE` 与 `MERGE_HEAD`。

### Windows Nitro trace 构建假卡死（2026-03）

- 详细案例：[2026-03-01-windows-nitro-trace-build-stall.md](./2026-03-01-windows-nitro-trace-build-stall.md)
- 适用场景：PowerShell 构建停在 Nitro 收尾且旧子进程叠加。
- 关键约束：先清理进程再判断卡点；本地绕行不能直接推导 Vercel 生产策略。

### CuiDialog 遮罩被堆叠上下文困住（2026-04）

- 详细案例：[2026-04-01-cuidialog-overlay-stacking.md](./2026-04-01-cuidialog-overlay-stacking.md)
- 适用场景：Dialog 显示但遮罩不覆盖页面，CSS 属性看似正常。
- 关键约束：先检查 overlay 是否挂到 `body`，并在隔离堆叠上下文中显式开启 Teleport。

### Nuxt Content 生产环境连锁故障总复盘（2026-04）

- 详细案例：[2026-04-01-nuxt-content-vercel-cascade.md](./2026-04-01-nuxt-content-vercel-cascade.md)
- 适用场景：Windows 本地构建补丁在 Vercel Linux 触发依赖与预渲染连锁故障。
- 关键约束：本地 build 不能替代生产验证，禁止无条件 `trace: false`、`inline: [/.*/]` 与清空预渲染路由。

### Vercel `entities/decode` 云函数崩溃（2026-04）

- 详细案例：[2026-04-01-vercel-entities-decode.md](./2026-04-01-vercel-entities-decode.md)
- 适用场景：Vercel 返回 `FUNCTION_INVOCATION_FAILED` 与 `entities/decode` 缺失。
- 关键约束：统一 `entities` 版本、恢复默认 trace，并以实际 Vercel URL 验证。

### Vercel `@vueuse/core` 外部化缺失（2026-04）

- 详细案例：[2026-04-01-vercel-vueuse-core-missing.md](./2026-04-01-vercel-vueuse-core-missing.md)
- 适用场景：workspace 包经 Element Plus 链路在云函数中找不到 `@vueuse/core`。
- 关键约束：SSR 优先检查 `vite.ssr.noExternal` 及完整运行时依赖树。

### Cursor 锁定原生 `.node` 导致 pnpm install 失败（2026-09-01）

- 详细案例：[2026-09-01-cursor-node-lock-pnpm.md](./2026-09-01-cursor-node-lock-pnpm.md)
- 适用场景：更新 Oxc、esbuild、SWC 等原生依赖时出现 `EPERM unlink`。
- 关键约束：改用 Cursor 外部终端执行安装并复核锁文件。

### Nuxt 客户端 hydration 被依赖入口打断（2026-09-01）

- 详细案例：[2026-09-01-nuxt-client-hydration.md](./2026-09-01-nuxt-client-hydration.md)
- 适用场景：暗黑模式、侧栏等交互失效且 Chrome console 出现 ESM/CJS 导入错误。
- 关键约束：先查 console 与依赖入口，再处理样式。

### Nuxt 文档站启动前置缺失（2026-09-01）

- 详细案例：[2026-09-01-nuxt-dev-startup.md](./2026-09-01-nuxt-dev-startup.md)
- 适用场景：开发态缺少 `.nuxt`、组件库样式产物或 `#app-manifest`。
- 关键约束：`dev/build` 必须准备 Nuxt 产物，文档站应能直接消费 workspace 源码。

### Nuxt dev warning 清理基线（2026-09-01）

- 详细案例：[2026-09-01-nuxt-dev-warning-cleanup.md](./2026-09-01-nuxt-dev-warning-cleanup.md)
- 适用场景：页面可打开但 fresh dev 仍有 i18n、OG Image、Icon、Sass 警告。
- 关键约束：只以 fresh 进程日志、HTTP 状态和 Chrome console 作为证据。

### Prettier 破坏 Nuxt MDC 图标 props（2026-09-01）

- 详细案例：[2026-09-01-nuxt-mdc-prettier-icons.md](./2026-09-01-nuxt-mdc-prettier-icons.md)
- 适用场景：MDC `::card` 的 YAML props 被当成纯文本渲染。
- 关键约束：Nuxt Content Markdown 必须被 `.prettierignore` 与 `requirePragma` 双重保护。

### 单语文档站误用多语言运行路径（2026-09-01）

- 详细案例：[2026-09-01-nuxt-single-language-i18n.md](./2026-09-01-nuxt-single-language-i18n.md)
- 适用场景：单语站点出现 locale 路径或 i18n 模板继承导致的 500。
- 关键约束：记录并区分 compat 覆盖与显式单语配置，不把历史修法混为一谈。

### Nuxt SSR i18n 多版本依赖冲突（2026-09-01）

- 详细案例：[2026-09-01-nuxt-ssr-i18n-version-conflict.md](./2026-09-01-nuxt-ssr-i18n-version-conflict.md)
- 适用场景：`registerMessageResolver` 等 SSR 运行时函数缺失。
- 关键约束：先用 `pnpm why` 找多版本，再用 workspace overrides 统一版本。

### Nuxt 文档站稳定启动基线（2026-09-01）

- 详细案例：[2026-09-01-nuxt-stable-startup-baseline.md](./2026-09-01-nuxt-stable-startup-baseline.md)
- 适用场景：已验证可运行的文档站又被后续配置修改破坏。
- 关键约束：把用户确认的最小配置当作基线，禁止扩散式改动。

### simple-git-hooks 写入假 `.git` 目录（2026-09-01）

- 详细案例：[2026-09-01-simple-git-hooks-fake-git.md](./2026-09-01-simple-git-hooks-fake-git.md)
- 适用场景：提交时 lint-staged 与 commitlint 从未触发。
- 关键约束：核对真实 `git-dir`、`core.hooksPath` 与钩子实际落点。

### vite@8 构建产物缺少文件名兜底（2026-09-01）

- 详细案例：[2026-09-01-vite8-build-fallback.md](./2026-09-01-vite8-build-fallback.md)
- 适用场景：Vite/Rollup CSS 产物处理时报 `path` 类型错误。
- 关键约束：先检查 `assetFileNames` 的空值回退，不要先降级工具链。

## 项目例外

只有用户明确要求同步根指令时才更新 `AGENTS.md`、`CLAUDE.md` 或 `GEMINI.md`。

[历史案例审计原文](./2026-09-01-legacy-cases-source.md) 仅供追溯，新增事故请单独记录。

## 中断后如何续做

先按日期和文件名核对原文。已有案例只缺入口时补链接和摘要。内容不一致时保留双方，查明差异后再继续。
