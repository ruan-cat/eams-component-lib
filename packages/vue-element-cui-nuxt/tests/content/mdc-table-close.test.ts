import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, test } from "vitest";

const contentRoot = join(dirname(fileURLToPath(import.meta.url)), "../../content");

function markdownFiles(directory: string): string[] {
	return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
		const path = join(directory, entry.name);
		return entry.isDirectory() ? markdownFiles(path) : entry.name.endsWith(".md") ? [path] : [];
	});
}

function isFence(line: string): boolean {
	return /^\s*(```|~~~)/.test(line);
}

function isTableRow(line: string): boolean {
	return /^\s*\|/.test(line);
}

function isStandaloneCloser(line: string): boolean {
	return line.trim() === "::";
}

function isTableCloserRow(line: string): boolean {
	if (!isTableRow(line)) {
		return false;
	}
	return line
		.split("|")
		.slice(1)
		.some((cell) => cell.trim() === "::");
}

export function collectMdcTableCloseViolations(markdown: string, label = "inline"): string[] {
	const lines = markdown.split(/\r?\n/);
	const violations: string[] = [];
	let inFence = false;

	for (let index = 0; index < lines.length; index += 1) {
		const line = lines[index];
		if (isFence(line)) {
			inFence = !inFence;
			continue;
		}
		if (inFence) {
			continue;
		}
		if (isTableCloserRow(line)) {
			violations.push(`${label}:${index + 1}: closer formatted as table row`);
		}
		if (index + 1 < lines.length && isTableRow(line) && isStandaloneCloser(lines[index + 1])) {
			violations.push(`${label}:${index + 2}: closer stuck to table`);
		}
	}

	return violations;
}

describe("content MDC table close", () => {
	test("keeps production closers off tables and out of table rows", () => {
		const files = markdownFiles(contentRoot);
		const violations = files.flatMap((file) =>
			collectMdcTableCloseViolations(readFileSync(file, "utf8"), relative(contentRoot, file).replaceAll("\\", "/")),
		);

		expect(files.length).toBeGreaterThan(0);
		expect(violations).toEqual([]);
	});

	test("flags stuck closers and formatted table-row closers, ignoring fenced examples", () => {
		expect(collectMdcTableCloseViolations("| a | b |\n| --- | --- |\n| 1 | 2 |\n::\n")).toEqual([
			"inline:4: closer stuck to table",
		]);
		expect(collectMdcTableCloseViolations("| a | b |\n| --- | --- |\n| 1 | 2 |\n| :: |\n")).toEqual([
			"inline:4: closer formatted as table row",
		]);
		expect(collectMdcTableCloseViolations("| a | b |\n| --- | --- |\n| 1 | 2 |\n\n::\n")).toEqual([]);
		expect(collectMdcTableCloseViolations("```md\n| a | b |\n| --- | --- |\n| 1 | 2 |\n::\n```\n")).toEqual([]);
	});
});
