// The files that never depend on the query string, written out at build time (scripts/static-pages.ts). Cloudflare serves
// a file without running the Worker, so it does not count against the 100,000 free requests a day the account's Workers
// share. The pages are not here any more: they moved (src/redirects.ts, docs/adr/0004). Any other path falls through to
// the Worker, which has the API and the MCP server.
import { createApp } from "./app";
import { securityHeaders } from "./guard";
import { ICONS } from "./seo";

const DESCRIPTIONS = ["/openapi.json", "/api/openapi.json"];
const CRAWLER_FILES = ["/robots.txt", ...DESCRIPTIONS];
const ICON_FILES = Object.values(ICONS).map((name) => `/${name}`);

export function staticPaths(): string[] {
	return [...CRAWLER_FILES, ...ICON_FILES];
}

/** File name (no leading slash) to body, answered by the same app the Worker runs, so a file cannot drift from it. */
export async function* staticFiles(
	publicUrl: string,
): AsyncGenerator<[string, Uint8Array]> {
	const app = createApp({ publicUrl });
	for (const path of staticPaths()) {
		const res = await app.request(new URL(path, publicUrl).href);
		if (res.status !== 200) throw new Error(`${path} answered ${res.status}`);
		yield [path.slice(1), new Uint8Array(await res.arrayBuffer())];
	}
}

/** Cloudflare's `_headers` file: the Worker's security headers and browser cache times, for the files. */
export function headersFile(): string {
	const rule = (path: string, headers: Record<string, string>) =>
		[path, ...Object.entries(headers).map(([k, v]) => `  ${k}: ${v}`)].join(
			"\n",
		);
	const cache = (paths: string[], seconds: number) =>
		paths.map((path) =>
			rule(path, { "cache-control": `public, max-age=${seconds}` }),
		);
	return `${[
		rule("/*", securityHeaders()),
		...cache(CRAWLER_FILES, 3600),
		...DESCRIPTIONS.map((path) =>
			rule(path, { "access-control-allow-origin": "*" }),
		),
		...cache(ICON_FILES, 604800),
	].join("\n\n")}\n`;
}
