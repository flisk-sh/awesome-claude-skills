// Writes the files of skills.flisk.si to services/app/skills/dist/, from the skills in src/catalog.generated.json and the
// numbers of Flisk Ranker (docs/adr/0003). The list looks, sorts and filters as the other lists of Flisk do: it is made by
// skills/kit/, a copy of the one in flisk-sh/listing-template (docs/adr/0007). Wrangler runs it before every deploy:
//   bun scripts/skills-site.ts
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Entry } from "../src/catalog";
import { about, addCommand, home, readSkills } from "./readme";

// The kit is plain JavaScript, the same in every list. A name made here keeps the type check out of it.
const skillsFile = (name: string) => import(`../../skills/${name}.mjs`);
const { loadCatalog, withNumbers } = await skillsFile("kit/ranker");
const { page, shell } = await skillsFile("kit/site");
const { KIND, OURS } = await skillsFile("kind");

export const SITE_URL: string = KIND.site;
const REPO = `https://github.com/${KIND.repo}`;
const ICON =
	"https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/apps/small/flisk-tools.svg";
const TITLE: string = KIND.title;

/** A skill with Ranker's numbers of its repository. A number that Ranker did not give is missing. */
type Skill = Entry & {
	slug?: string;
	day?: number;
	week?: number;
	month?: number;
	year?: number;
	language?: string;
	verified?: boolean;
};

const esc = (s: unknown) =>
	String(s)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
const byName = (a: Entry, b: Entry) => a.name.localeCompare(b.name, "en");
const aboutOf = (n: number) =>
	`${KIND.headline} ${KIND.lede} ${n} skills to choose from, each with the line that adds it to Claude Code.`;

/** The skills to show, each with its numbers. One from a repository that Ranker blocks is left out. */
export const shown = (
	skills: Entry[],
	catalog: Map<string, object> = new Map(),
): Skill[] =>
	(
		withNumbers(
			skills.map((s) => ({ ...s, repo: home(s) })),
			catalog,
		) as Skill[]
	).sort(byName);

const groupOf = (s: Skill): string =>
	s.author === "flisk-sh" ? OURS : s.category;

/** Our own first, then the kinds of work. */
export function groupsOf(skills: Skill[]) {
	return (KIND.groups as { title: string }[])
		.map(({ title }) => ({
			title,
			items: skills.filter((s) => groupOf(s) === title),
		}))
		.filter((g) => g.items.length);
}

/** What the kit draws a row from. The name of a skill leads to its own page here. */
const rowOf = (s: Skill) => ({
	id: s.id,
	name: s.name,
	text: about(s),
	site: `/listing/${s.id}`,
	repo: home(s),
	group: groupOf(s),
	stars: s.stars,
	slug: s.slug,
	day: s.day,
	week: s.week,
	month: s.month,
	year: s.year,
	language: s.language,
	verified: s.verified,
});

const weekLink = (s: Skill) =>
	s.week && s.slug
		? `<a class="pill" href="https://ranker.flisk.si/p/${esc(s.slug)}">+${s.week.toLocaleString("en-US")} stars this week</a>`
		: "";

// Shown by readme.js: GitHub answers with the README of the skill's repository.
const readmeButton = (s: Skill) =>
	`<button type="button" class="pill readme" data-repo="${esc(home(s))}" data-name="${esc(s.name)}" hidden>README</button>`;

const OWN_HEAD =
	'\n<link rel="stylesheet" href="/skill.css">\n<script src="/copy.js" defer></script>';

const command = (s: Entry) => {
	const line = addCommand(s);
	return line
		? `<div class="cmd"><code>${esc(line)}</code><button class="btn copy" type="button" hidden>Copy</button></div>`
		: "";
};

export function homePage(skills: Skill[]): string {
	const first = skills.find((s) => s.name === "flisk-build");
	const start = first
		? `<section class="box start"><h2 class="lbl">Start here</h2><p>Paste this in a terminal, inside your project. Then ask Claude Code: <em>"Build me a shop."</em></p>${command(first)}</section>\n`
		: "";
	const html: string = page(skills.map(rowOf));
	return html
		.replace('<div class="cols">', () => `${start}<div class="cols">`)
		.replace("</head>", () => `${OWN_HEAD.slice(1)}\n</head>`);
}

export function skillPage(s: Skill, skills: Skill[]): string {
	const from = home(s);
	const more = skills
		.filter((x) => x.id !== s.id && x.category === s.category)
		.sort((a, b) => (b.week ?? 0) - (a.week ?? 0) || byName(a, b))
		.slice(0, 6);
	const line = command(s);
	const text = about(s);
	return shell({
		title: `${s.name}: a Claude skill by ${s.author ?? from}`,
		about: text,
		path: `/listing/${s.id}`,
		facts: OWN_HEAD,
		body: `<div class="one">
<header class="hero"><div class="t"><p class="lbl"><a href="/">All skills</a> &middot; ${esc(s.category)}</p><h1>${esc(s.name)}</h1><p class="sub">${esc(text)}</p></div></header>
${s.description !== text ? `<p>${esc(s.description)}</p>` : ""}
<div class="tags"><a class="pill" href="https://github.com/${esc(from)}">${esc(from)}</a>${s.stars ? `<span class="pill">&#9733; ${s.stars.toLocaleString("en-US")}</span>` : ""}${weekLink(s)}${s.license ? `<span class="pill">${esc(s.license)}</span>` : ""}</div>
<section class="box"><h2 class="lbl">Add it to Claude Code</h2>
${line ? `<p>Paste this in a terminal, inside your project. It needs <a href="https://nodejs.org">Node.js</a>.</p>${line}` : "<p>Open the skill and follow the steps of its repository.</p>"}
<div class="acts"><a class="btn p" href="${esc(s.url)}">Read the skill</a> ${readmeButton(s)}</div>
<p class="note">${s.author === "flisk-sh" ? "Made by Flisk." : "Made by people outside Flisk, and not reviewed by us."} A skill can tell Claude to run commands on your computer, so read it first.</p></section>
${more.length ? `<section class="box"><h2 class="lbl">More: ${esc(s.category)}</h2><ul>${more.map((x) => `<li><a href="/listing/${x.id}">${esc(x.name)}</a> ${esc(about(x))}</li>`).join("")}</ul></section>` : ""}
</div>`,
	});
}
/** File name -> its text. */
export function siteFiles(skills: Skill[]): Map<string, string> {
	const files = new Map<string, string>();
	files.set("index.html", homePage(skills));
	for (const s of skills)
		files.set(`listing/${s.id}.html`, skillPage(s, skills));
	files.set(
		"404.html",
		shell({
			title: `Page not found: ${TITLE}`,
			about: "There is no page at this address.",
			index: false,
			body: '<header class="hero"><div class="t"><h1>No page here</h1><p class="sub">The address may be old or mistyped.</p><p class="acts"><a class="btn p" href="/">See the skills</a></p></div></header>',
		}),
	);
	files.set(
		"skills.json",
		JSON.stringify({
			skills: skills.map((s) => ({
				id: s.id,
				name: s.name,
				text: about(s),
				group: s.category,
				url: s.url,
				repo: home(s),
				add: addCommand(s),
				week: s.week ?? 0,
			})),
		}),
	);
	files.set(
		"llms.txt",
		`# ${TITLE}\n\n> ${aboutOf(skills.length)}\n\nThe whole list as JSON: ${SITE_URL}/skills.json\nMCP server: https://tools.flisk.si/mcp\n\n${groupsOf(
			skills,
		)
			.map(
				(g) =>
					`## ${g.title}\n\n${g.items.map((s) => `- [${s.name}](${SITE_URL}/listing/${s.id}): ${about(s).replace(/\s+/g, " ")}`).join("\n")}`,
			)
			.join("\n\n")}\n\n## Links\n\n- Source: ${REPO}\n`,
	);
	files.set(
		"robots.txt",
		`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
	);
	files.set(
		"sitemap.xml",
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["/", ...skills.map((s) => `/listing/${s.id}`)].map((p) => `<url><loc>${SITE_URL}${p}</loc></url>`).join("")}</urlset>\n`,
	);
	files.set(
		"_headers",
		`/*
  Content-Security-Policy: default-src 'none'; script-src 'self' https://flisk.si https://analytics.flisk.si; connect-src https://analytics.flisk.si https://api.github.com https://ranker.flisk.si; style-src 'self' 'unsafe-inline' https://flisk.si; font-src 'self' https://raw.githubusercontent.com; img-src 'self' https: data:; media-src https:; base-uri 'none'; form-action 'none'; frame-ancestors 'self' https://analytics.flisk.si
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Strict-Transport-Security: max-age=31536000; includeSubDomains

/llms.txt
  Content-Type: text/plain; charset=utf-8

/skills.json
  Access-Control-Allow-Origin: *
`,
	);
	return files;
}

const get = async (url: string) => {
	const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
	if (!res.ok) throw new Error(`${url} answered ${res.status}`);
	return res;
};

if (import.meta.main) {
	const [catalog, icon] = await Promise.all([
		loadCatalog(),
		get(ICON).then((r) => r.text()),
	]);
	const files = siteFiles(shown(readSkills(), catalog));
	files.set("icon.svg", icon);
	const root = join(import.meta.dir, "../../skills");
	const dist = join(root, "dist");
	rmSync(dist, { recursive: true, force: true });
	mkdirSync(join(dist, "listing"), { recursive: true });
	cpSync(join(root, "kit/site"), dist, { recursive: true });
	cpSync(join(root, "site"), dist, { recursive: true });
	for (const [name, body] of files) writeFileSync(join(dist, name), body);
	console.log(`services/app/skills/dist: ${files.size} files`);
}
