// src/openapi.json says what the API answers.
import { expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { createApp } from "../src/app";
import { ENTRIES } from "../src/catalog";
import { doc, expectDescribed } from "./described";

const app = createApp({
	publicUrl: "https://tool.test/",
	callsPerMinute: 1000,
	totalCalls: async () => 7,
});

it("describes every address under /api", () => {
	const source = readFileSync(
		new URL("../src/app.ts", import.meta.url),
		"utf8",
	);
	const routes = [...source.matchAll(/app\.get\("(\/api\/[^"]+)"/g)].map((m) =>
		m[1].replace(/:(\w+)/g, "{$1}"),
	);
	expect(routes.sort()).toEqual(Object.keys(doc.paths).sort());
});

it("is served at both addresses, and llms.txt links it", async () => {
	for (const path of ["/openapi.json", "/api/openapi.json"])
		expect(await (await app.request(path)).json()).toEqual(doc);
	expect(await (await app.request("/llms.txt")).text()).toContain(
		"https://tool.test/api/openapi.json",
	);
});

it("answers as described, for every listing", async () => {
	for (const e of ENTRIES)
		await expectDescribed(
			await app.request(`/api/tools/${e.id}`),
			"/api/tools/{id}",
			200,
		);
	await expectDescribed(
		await app.request("/api/tools?q=docker"),
		"/api/tools",
		200,
	);
	await expectDescribed(
		await app.request("/api/tools/none"),
		"/api/tools/{id}",
		404,
	);
	await expectDescribed(await app.request("/api/count"), "/api/count", 200);
	await expectDescribed(
		await createApp().request("/api/count"),
		"/api/count",
		503,
	);
	const strict = createApp({ callsPerMinute: 1 });
	await strict.request("/api/tools");
	await expectDescribed(await strict.request("/api/tools"), "/api/tools", 429);
});
