// Where each page of tools.flisk.si went (docs/adr/0004), as Cloudflare's `_redirects` file. The rules run before the
// Worker, so an old link costs no Worker request. /api, /mcp and the files of static-pages.ts have no rule: they stay.
import { ENTRIES, type Entry } from "./catalog";
import { LANGS } from "./i18n";

export const SKILLS = "https://skills.flisk.si";
const APPS = "https://apps.flisk.si";
const ROADMAP = "https://roadmap.flisk.si";
const ADD =
	"https://github.com/flisk-sh/awesome-claude-skills/blob/main/listings/README.md";

/** Two apps have another id in awesome-claude-apps. */
const APP_IDS: Record<string, string> = {
	flisk: "flisk-cli",
	"flisk-demos": "personal-demos",
};

/** The new address of a listing. The store itself was an app too, and it became the skills. */
export function movedTo(e: Pick<Entry, "id" | "kind">): string {
	if (e.kind === "skill") return `${SKILLS}/listing/${e.id}`;
	if (e.kind === "tool") return `${ROADMAP}/lab/?compare=${e.id}`;
	return e.id === "flisk-tools"
		? `${SKILLS}/`
		: `${APPS}/#${APP_IDS[e.id] ?? e.id}`;
}

/** The views about developer tools. The roadmap has each of them at the same path. */
const VIEWS = [
	"lab",
	"compass",
	"radar",
	"journeys",
	"roles",
	"portfolio",
	"ask",
];

/** [from, to], in the order that Cloudflare tries them: exact paths before patterns. */
export function redirects(): [string, string][] {
	const languages = LANGS.map((l) => l.prefix).filter(Boolean);
	return [
		["/", `${SKILLS}/`],
		// The zone rewrites a plain "/" to this path (DEPLOY.md).
		["/home", `${SKILLS}/`],
		["/about", `${SKILLS}/`],
		["/rate", `${SKILLS}/`],
		["/skills", `${SKILLS}/`],
		["/publish", ADD],
		["/llms.txt", `${SKILLS}/llms.txt`],
		["/sitemap.xml", `${SKILLS}/sitemap.xml`],
		...VIEWS.map((v): [string, string] => [`/${v}`, `${ROADMAP}/${v}/`]),
		...languages.map((l): [string, string] => [`/${l}`, `${SKILLS}/`]),
		...ENTRIES.filter((e) => e.kind !== "skill").map((e): [string, string] => [
			`/listing/${e.id}`,
			movedTo(e),
		]),
		["/listing/:id", `${SKILLS}/listing/:id`],
		// A page in another language goes to the English address first, which has the rules above.
		...languages.map((l): [string, string] => [`/${l}/*`, "/:splat"]),
	];
}

export const redirectsFile = () =>
	`${redirects()
		.map(([from, to]) => `${from} ${to} 301`)
		.join("\n")}\n`;
