// Writes the pages that never change between deploys to public/, where wrangler.toml's [assets] serves them without
// running the Worker. wrangler.toml's [build] runs this before every deploy, so a deploy cannot leave the files out.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { headersFile, staticFiles } from "../src/static-pages";
import { CATALOG_URL, type Trends, weeklyGains } from "../src/trends";

const web = join(import.meta.dir, "..");
const out = join(web, "public");
const config = Bun.TOML.parse(
	await Bun.file(join(web, "wrangler.toml")).text(),
) as { vars: { PUBLIC_URL: string } };

// The week's stars are an extra: Ranker being away must not stop a deploy.
let trend: Trends | undefined;
try {
	const r = await fetch(CATALOG_URL, { signal: AbortSignal.timeout(20_000) });
	if (!r.ok) throw new Error(`it answered ${r.status}`);
	trend = weeklyGains(await r.json(), Date.now());
} catch (e) {
	console.warn(`::warning::No weekly stars from ${CATALOG_URL}: ${e}`);
}

rmSync(out, { recursive: true, force: true });
let count = 0;
for await (const [name, body] of staticFiles(config.vars.PUBLIC_URL, trend)) {
	const file = join(out, name);
	mkdirSync(dirname(file), { recursive: true });
	writeFileSync(file, body);
	count++;
}
writeFileSync(join(out, "_headers"), headersFile());
console.log(`public/: ${count} files`);
