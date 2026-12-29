// Writes the files that never change between deploys, and the redirects of the old pages, to public/, where wrangler.toml's [assets] serves them without
// running the Worker. wrangler.toml's [build] runs this before every deploy, so a deploy cannot leave the files out.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { redirectsFile } from "../src/redirects";
import { headersFile, staticFiles } from "../src/static-pages";

const web = join(import.meta.dir, "..");
const out = join(web, "public");
const config = Bun.TOML.parse(
	await Bun.file(join(web, "wrangler.toml")).text(),
) as { vars: { PUBLIC_URL: string } };

rmSync(out, { recursive: true, force: true });
let count = 0;
for await (const [name, body] of staticFiles(config.vars.PUBLIC_URL)) {
	const file = join(out, name);
	mkdirSync(dirname(file), { recursive: true });
	writeFileSync(file, body);
	count++;
}
writeFileSync(join(out, "_headers"), headersFile());
writeFileSync(join(out, "_redirects"), redirectsFile());
console.log(`public/: ${count} files`);
