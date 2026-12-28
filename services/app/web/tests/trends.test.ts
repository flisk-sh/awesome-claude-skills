import { describe, expect, test } from "bun:test";
import { ENTRIES } from "../src/catalog";
import { staticFiles } from "../src/static-pages";
import { CATALOG_URL, weeklyGains } from "../src/trends";

const now = Date.parse("2026-12-28T12:00:00Z");
const page = "https://ranker.flisk.si/p/a-b";
const item = (repo: string, gain_week: number | null, state = "listed") => ({
	repo,
	gain_week,
	state,
	page,
});
const catalog = {
	version: 1,
	updated: "2026-12-28T04:00:00Z",
	items: [
		item("a/b", 1200),
		item("c/d", 0),
		item("e/f", null),
		item("g/h", 5, "blocked"),
		{ ...item("i/j", 9), page: "https://evil.test/" },
	],
};

describe("trends", () => {
	test("the catalog is read where a GitHub runner is let in", () => {
		expect(new URL(CATALOG_URL).host).toBe("raw.githubusercontent.com");
	});

	test("only an unblocked repository that gained has a number", () => {
		const week = weeklyGains(catalog, now);
		expect(week("A/B")).toEqual({ gain: 1200, page });
		for (const repo of ["c/d", "e/f", "g/h", "i/j", "x/y"])
			expect(week(repo)).toBeUndefined();
		expect(() => weeklyGains(catalog, now + 4 * 86_400_000)).toThrow("old");
		expect(() => weeklyGains({ version: 2, items: [] }, now)).toThrow();
	});

	test("the file a visitor gets shows the week's gain in each language, a skill's does not", async () => {
		const tool = ENTRIES.find((e) => e.kind === "tool" && e.repo);
		const skill = ENTRIES.find((e) => e.kind === "skill" && e.repo);
		if (!tool || !skill) throw new Error("the catalog has both");
		const want = [
			`listing/${tool.id}.html`,
			`pt-br/listing/${tool.id}.html`,
			`listing/${skill.id}.html`,
		];
		const got = new Map<string, string>();
		for await (const [name, body] of staticFiles(
			"https://tools.flisk.si/",
			() => ({ gain: 1200, page }),
		))
			if (want.includes(name)) got.set(name, new TextDecoder().decode(body));
		const [en, pt, s] = want.map((n) => got.get(n) ?? "");
		expect(en).toContain("Stars this week");
		expect(en).toContain(`href="${page}"`);
		expect(en).toContain("+1,200");
		expect(pt).toContain("+1,200");
		expect(s).toContain("<h1>");
		expect(s).not.toContain("Stars this week");
	});
});
