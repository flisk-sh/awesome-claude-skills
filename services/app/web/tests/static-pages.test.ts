import { expect, test } from "bun:test";
import { createApp } from "../src/app";
import { headersFile, staticFiles, staticPaths } from "../src/static-pages";

const URL_ = "https://tools.flisk.si/";

test("every file is exactly what the Worker answers", async () => {
	const app = createApp({ publicUrl: URL_ });
	let count = 0;
	for await (const [name, body] of staticFiles(URL_)) {
		count++;
		const live = await (await app.request(`${URL_}${name}`)).arrayBuffer();
		expect(Buffer.from(body).equals(Buffer.from(live)), name).toBe(true);
	}
	expect(count).toBe(staticPaths().length);
});

test("no page is a file: they moved, and a file would hide its redirect after a change of the rules", () => {
	for (const path of ["/", "/home", "/about", "/publish", "/listing/bun"])
		expect(staticPaths()).not.toContain(path);
});

test("_headers keeps to Cloudflare's limits and carries the security headers", () => {
	const file = headersFile();
	expect(file).toContain("  content-security-policy: default-src 'none'");
	expect(file.split("\n").every((line) => line.length <= 2000)).toBe(true);
	expect(file.split("\n").filter((l) => l.startsWith("/")).length).toBeLessThan(
		100,
	);
});
