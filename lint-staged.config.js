/**
 * @filename: lint-staged.config.js
 * @description 用于配置 lint-staged 的配置文件，在 git commit 时自动格式化暂存区内的目标文件。
 * @type {import('lint-staged').Configuration}
 * @see https://github.com/lint-staged/lint-staged/blob/main/README.md#typescript
 */

/**
 * 仅对常见源码、样式、配置和文档文件做预提交格式化，
 * 避免对二进制文件或无关文件触发无意义的扫描。
 */
const formatExtensions = [
	"js",
	"jsx",
	"ts",
	"tsx",
	"cts",
	"mts",
	"cjs",
	"mjs",
	"vue",
	"json",
	"jsonc",
	"json5",
	"toml",
	"code-snippets",
	"[mM][dD]",
	"[mM][aA][rR][kK][dD][oO][wW][nN]",
	"mdx",
	"yml",
	"yaml",
	"css",
	"scss",
	"less",
	"html",
];

/**
 * 使用精确的文件类型匹配，替代 `"*"` 的全量匹配方式，
 * 减少 lint-staged 在提交前的启动和扫描开销。
 */
const formatPattern = `**/*.{${formatExtensions.join(",")}}`;

/**
 * @param {string[]} files
 * @returns {string}
 */
function quoteFiles(files) {
	return files.map((file) => `"${file.replaceAll('"', '\\"')}"`).join(" ");
}

export default {
	[formatPattern]: (files) => {
		/**
		 * 锁文件体积较大、格式稳定，提交前不再交给格式化处理，
		 * 避免它拖慢 pre-commit。
		 */
		const targetFiles = files.filter((file) => !file.replaceAll("\\", "/").endsWith("pnpm-lock.yaml"));

		if (targetFiles.length === 0) {
			return [];
		}

		const markdownFiles = targetFiles.filter((file) => /\.(md|markdown)$/i.test(file));
		const otherFiles = targetFiles.filter((file) => !/\.(md|markdown)$/i.test(file));
		/** 返回给 lint-staged 的命令数组。Markdown 先补间距，再交给 Oxfmt。 */
		const commands = [];

		if (markdownFiles.length > 0) {
			commands.push(`rumdl fmt --no-cache ${quoteFiles(markdownFiles)}`);
			commands.push(`oxfmt --write --no-error-on-unmatched-pattern ${quoteFiles(markdownFiles)}`);
		}

		if (otherFiles.length > 0) {
			commands.push(`oxfmt --write --no-error-on-unmatched-pattern ${quoteFiles(otherFiles)}`);
		}

		return commands;
	},
};
