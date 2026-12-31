// Writes the files of skills.flisk.si to services/app/skills/dist/, from the skills in src/catalog.generated.json and the
// numbers of Flisk Ranker (docs/adr/0003). Wrangler runs it before every deploy:
//   bun scripts/skills-site.ts
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Entry } from "../src/catalog";
import { CATALOG_URL, type Trends, weeklyGains } from "../src/trends";
import { about, addCommand, home, readSkills } from "./readme";
import { similar } from "./similar";

export const SITE_URL = "https://skills.flisk.si";
const REPO = "https://github.com/flisk-sh/awesome-claude-skills";
const ICON =
	"https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/apps/small/flisk-tools.svg";
const TITLE = "Awesome Claude Skills";
const LEDE = "Teach Claude a job. Paste one line and ask.";
const ADD_URL = `${REPO}/blob/main/listings/README.md`;

type Skill = Entry & { week: number; page?: string };

const esc = (s: unknown) =>
	String(s)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
const byName = (a: Entry, b: Entry) => a.name.localeCompare(b.name, "en");
const aboutOf = (n: number) =>
	`${LEDE} ${n} skills to choose from, each with the line that adds it to Claude Code.`;

/** The repositories that Ranker blocks, in lower case. */
export function blockedIn(catalog: unknown): Set<string> {
	const c = catalog as {
		version?: number;
		items?: { repo?: string; state?: string }[];
	} | null;
	if (c?.version !== 1 || !Array.isArray(c.items))
		throw new Error("not a catalog this code knows");
	return new Set(
		c.items
			.filter((i) => i.state === "blocked")
			.map((i) => String(i.repo).toLowerCase()),
	);
}

/** The skills to show. One from a repository that Ranker blocks is left out. */
export const shown = (
	skills: Entry[],
	blocked: Set<string>,
	trend?: Trends,
): Skill[] =>
	skills
		.filter((s) => !blocked.has(home(s).toLowerCase()))
		.map((s) => {
			const t = trend?.(home(s));
			return { ...s, week: t?.gain ?? 0, page: t?.page };
		})
		.sort(byName);

/** Our own first, then the kinds of work. */
export function groupsOf(skills: Skill[]) {
	const ours = skills.filter((s) => s.author === "flisk-sh");
	const rest = skills.filter((s) => s.author !== "flisk-sh");
	const names = [...new Set(rest.map((s) => s.category))].sort((a, b) =>
		a.localeCompare(b, "en"),
	);
	return [
		{
			title: "Flisk skills",
			id: "flisk-skills",
			note: "Made by us. Most of them build, run and deploy apps.",
			items: ours,
		},
		...names.map((n) => ({
			title: n,
			id: n.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
			note: "",
			items: rest.filter((s) => s.category === n),
		})),
	].filter((g) => g.items.length);
}

const weekLink = (s: Skill) =>
	s.week && s.page
		? `<a href="${esc(s.page)}">+${s.week.toLocaleString("en-US")} stars this week</a>`
		: "";

// Shown by site.js once site.css has a script: GitHub answers with the README of the skill's repository.
const readmeButton = (s: Skill) =>
	`<button type="button" class="readme" data-repo="${esc(home(s))}" data-name="${esc(s.name)}" hidden>README</button>`;

const card = (s: Skill, others: string[] = []) =>
	`<li class="card" id="s-${s.id}"${others.length ? ` data-similar="${others.join(" ")}"` : ""} data-week="${s.week}" data-search="${esc([s.name, about(s), s.category, home(s)].join(" ").toLowerCase())}">
<h3><a href="/listing/${s.id}">${esc(s.name)}</a></h3>
<p>${esc(about(s))}</p>
<p class="facts"><span>${esc(home(s))}</span>${weekLink(s)}${readmeButton(s)}</p>
</li>`;

function shell(o: {
	title: string;
	about: string;
	path: string;
	index?: boolean;
	data?: object;
	body: string;
}): string {
	const url = `${SITE_URL}${o.path}`;
	const short = o.about.length > 160 ? `${o.about.slice(0, 157)}...` : o.about;
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(short)}">
${o.index === false ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(short)}">
<meta property="og:url" content="${url}">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://flisk.si/assets/fonts/flisk-sans.css?v=2">
<link rel="stylesheet" href="/site.css" data-flisk-bar-font>${o.data ? `\n<script type="application/ld+json">${JSON.stringify(o.data).replace(/</g, "\\u003c")}</script>` : ""}
<script defer data-domain="skills.flisk.si" src="https://analytics.flisk.si/a.js"></script>
<script src="https://flisk.si/assets/bar.js" data-product="${TITLE}" data-icon="/icon.svg" data-text="${LEDE}" defer></script>
<script src="https://flisk.si/assets/footer.js" defer></script>
<script src="/site.js" defer></script>
<script src="/readme.js" defer></script>
${o.path === "/" ? '<script src="/rising.js" data-kind="agents/skills" defer></script>\n' : ""}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<main id="main">
${o.body}
</main>
</body>
</html>
`;
}

const command = (s: Entry) => {
	const line = addCommand(s);
	return line
		? `<div class="cmd"><code>${esc(line)}</code><button class="copy" type="button" hidden>Copy</button></div>`
		: "";
};

export function homePage(skills: Skill[]): string {
	const groups = groupsOf(skills);
	const first = skills.find((s) => s.name === "flisk-build");
	const alike = skills.map((s) => ({
		id: s.id,
		name: s.name,
		text: about(s),
		group: s.category,
		stars: s.week,
	}));
	const like = similar(alike);
	const others = new Map(alike.map((e) => [e.id, like(e).map((o) => o.id)]));
	return shell({
		title: `${TITLE}: teach Claude a job`,
		about: aboutOf(skills.length),
		path: "/",
		data: {
			"@context": "https://schema.org",
			"@type": "ItemList",
			name: TITLE,
			numberOfItems: skills.length,
		},
		body: `<header class="top"><h1>${TITLE}</h1>
<p class="lede">${LEDE} A skill is a page of instructions, and Claude reads it when your question needs it.</p>
<form class="find" role="search"><label class="hidden" for="q">Search the list</label><input id="q" type="search" autofocus placeholder="Search ${skills.length} skills" autocomplete="off">
<label class="sort"><input id="rising" type="checkbox"> Most stars this week first</label></form>
<p id="count" role="status" class="note"></p>
<ul class="jump">${groups.map((g) => `<li><a href="#${g.id}">${esc(g.title)}</a></li>`).join("")}</ul></header>
${first ? `<section><h2>Start here</h2><p>Paste this in a terminal, inside your project. Then ask Claude Code: <em>"Build me a shop."</em></p>${command(first)}</section>` : ""}
<ol class="cards" id="ranked" hidden></ol>
${groups
	.map(
		(
			g,
		) => `<section class="group" id="${g.id}"><h2>${esc(g.title)}</h2>${g.note ? `<p class="note">${esc(g.note)}</p>` : ""}
<ol class="cards">
${g.items.map((s) => card(s, others.get(s.id))).join("\n")}
</ol></section>`,
	)
	.join("\n")}
<section class="end"><h2>Add a skill</h2>
<p>One small file on GitHub. After we merge it, it is on this page.</p>
<p><a class="b" href="${ADD_URL}">Add a skill</a></p>
<h2>More lists</h2>
<ul><li><a href="https://apps.flisk.si/">Awesome Claude Apps</a>: apps you open and use</li><li><a href="https://agents.flisk.si/">Awesome Claude Agents</a>: workers that finish a job</li><li><a href="https://mcps.flisk.si/">Awesome MCP Servers</a>: tools that Claude can use</li><li><a href="https://skill-news.flisk.si/">Skill News</a>: new skills every week, in Claude Code</li></ul>
<p class="note">A skill can tell Claude to run commands on your computer. Read it before you add it. We list the skills of other people and do not check every change they make.</p>
<p class="note">Stars belong to a skill's whole repository, and are counted by <a href="https://ranker.flisk.si/">Flisk Ranker</a>. For a program: <a href="/skills.json">skills.json</a>, or the MCP server at https://tools.flisk.si/mcp. The typeface, Flisk Sans, loads from GitHub (raw.githubusercontent.com), which receives your IP address. A README that you open is asked from GitHub by your browser, and its pictures may load from the sites its author chose.</p></section>`,
	});
}

export function skillPage(s: Skill, skills: Skill[]): string {
	const from = home(s);
	const more = skills
		.filter((x) => x.id !== s.id && x.category === s.category)
		.sort((a, b) => b.week - a.week || byName(a, b))
		.slice(0, 6);
	const line = command(s);
	const text = about(s);
	return shell({
		title: `${s.name}: a Claude skill by ${s.author ?? from}`,
		about: text,
		path: `/listing/${s.id}`,
		body: `<p class="back"><a href="/">All skills</a></p>
<header class="top"><h1>${esc(s.name)}</h1><p class="lede">${esc(text)}</p>${s.description !== text ? `<p>${esc(s.description)}</p>` : ""}
<p class="facts"><span>${esc(s.category)}</span><a href="https://github.com/${esc(from)}">${esc(from)}</a>${weekLink(s)}${s.license ? `<span>${esc(s.license)}</span>` : ""}</p></header>
<section><h2>Add it to Claude Code</h2>
${line ? `<p>Paste this in a terminal, inside your project. It needs <a href="https://nodejs.org">Node.js</a>.</p>${line}` : "<p>Open the skill and follow the steps of its repository.</p>"}
<p><a class="b" href="${esc(s.url)}">Read the skill</a> ${readmeButton(s)}</p>
<p class="note">${s.author === "flisk-sh" ? "Made by Flisk." : "Made by people outside Flisk, and not reviewed by us."} A skill can tell Claude to run commands on your computer, so read it first.</p></section>
${more.length ? `<section><h2>More: ${esc(s.category)}</h2><ol class="cards">\n${more.map((x) => card(x)).join("\n")}\n</ol></section>` : ""}`,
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
			path: "/",
			index: false,
			body: '<header class="top"><h1>No page here</h1><p class="lede">The address may be old or mistyped.</p><p><a class="b" href="/">See the skills</a></p></header>',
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
				week: s.week,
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
  Content-Security-Policy: default-src 'none'; script-src 'self' https://flisk.si https://analytics.flisk.si; connect-src https://analytics.flisk.si https://api.github.com https://ranker.flisk.si; style-src 'self' 'unsafe-inline' https://flisk.si; font-src https://raw.githubusercontent.com; img-src 'self' https: data:; media-src https:; base-uri 'none'; form-action 'none'; frame-ancestors 'self' https://analytics.flisk.si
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
		get(CATALOG_URL).then((r) => r.json()),
		get(ICON).then((r) => r.text()),
	]);
	let trend: Trends | undefined;
	try {
		trend = weeklyGains(catalog, Date.now());
	} catch {
		console.log("Ranker's numbers are too old: the site shows none");
	}
	const files = siteFiles(shown(readSkills(), blockedIn(catalog), trend));
	files.set("icon.svg", icon);
	const root = join(import.meta.dir, "../../skills");
	const dist = join(root, "dist");
	rmSync(dist, { recursive: true, force: true });
	mkdirSync(join(dist, "listing"), { recursive: true });
	cpSync(join(root, "site"), dist, { recursive: true });
	for (const [name, body] of files) writeFileSync(join(dist, name), body);
	console.log(`services/app/skills/dist: ${files.size} files`);
}
