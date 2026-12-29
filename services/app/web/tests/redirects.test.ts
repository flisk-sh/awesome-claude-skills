import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { createApp } from "../src/app";
import { ENTRIES } from "../src/catalog";
import { movedTo, redirects, redirectsFile } from "../src/redirects";
import { staticPaths } from "../src/static-pages";

const rules = redirects();
/** Where a path goes, tried in order, the way Cloudflare does it. */
const go = (path: string): string | undefined => {
	for (const [from, to] of rules) {
		if (from === path) return to;
		const id = /^\/listing\/([^/]+)$/.exec(path)?.[1];
		if (from === "/listing/:id" && id) return to.replace(":id", id);
		if (from.endsWith("/*") && path.startsWith(from.slice(0, -1)))
			return go(`/${path.slice(from.length - 1)}`);
	}
	return undefined;
};

test("every listing goes to its own catalog, in one step", () => {
	for (const e of ENTRIES) expect(go(`/listing/${e.id}`)).toBe(movedTo(e));
	expect(movedTo({ id: "x", kind: "skill" })).toBe(
		"https://skills.flisk.si/listing/x",
	);
	expect(movedTo({ id: "bun", kind: "tool" })).toBe(
		"https://roadmap.flisk.si/lab/?compare=bun",
	);
	expect(movedTo({ id: "flisk", kind: "app" })).toBe(
		"https://apps.flisk.si/#flisk-cli",
	);
	expect(movedTo({ id: "flisk-tools", kind: "app" })).toBe(
		"https://skills.flisk.si/",
	);
	expect(go("/zh/listing/bun")).toBe(go("/listing/bun"));
});

test("every page that was in the sitemap has a new address", async () => {
	const app = createApp({ publicUrl: "https://tools.flisk.si/" });
	const xml = await (await app.request("/sitemap.xml")).text();
	const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
		new URL(m[1] ?? "").pathname.replace(/(.)\/$/, "$1"),
	);
	expect(paths.length).toBeGreaterThan(800);
	for (const path of paths) expect(go(path), path).toStartWith("https://");
});

test("nothing that a program uses is redirected", () => {
	for (const path of [
		"/mcp",
		"/api/tools",
		"/api/tools/bun",
		"/api/count",
		"/health",
		"/.well-known/mcp-server-card.json",
		"/.well-known/security.txt",
		...staticPaths(),
	])
		expect(go(path), path).toBeUndefined();
});

test("the file keeps to Cloudflare's limits: 2,000 exact rules, 100 patterns, 1,000 characters", () => {
	const lines = redirectsFile().trim().split("\n");
	const patterns = lines.filter((l) => /[:*]/.test(l.split(" ")[0] ?? ""));
	expect(patterns.length).toBeLessThanOrEqual(100);
	expect(lines.length - patterns.length).toBeLessThanOrEqual(2000);
	expect(lines.every((l) => l.length <= 1000)).toBe(true);
	expect(new Set(rules.map(([from]) => from)).size).toBe(rules.length);
});

test("the example for a new listing is a file that the catalog takes", async () => {
	const { problem } = await import("../src/catalog");
	const readme = readFileSync(
		new URL("../../../../listings/README.md", import.meta.url),
		"utf8",
	);
	const link = new URL(
		/\((https:\/\/github\.com[^)]+\/new\/main[^)]+)\)/.exec(readme)?.[1] ?? "",
	);
	expect(
		problem(JSON.parse(link.searchParams.get("value") ?? "")),
	).toBeUndefined();
});
