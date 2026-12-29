// Writes the README of this repository from the skills in src/catalog.generated.json. Run it after `bun run catalog`:
//   bun run readme            writes README.md; a merge to main that changes a listing does it too
//   bun run readme --ranker   also asks Flisk Ranker which of the repositories it follows (docs/ranker.json)
// The numbers are not in the README: the badges of Flisk Ranker are pictures that stay up to date (docs/adr/0002).
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Entry } from "../src/catalog";
import { CATALOG_URL } from "../src/trends";

const root = join(import.meta.dir, "../../../..");
const REPO = "https://github.com/flisk-sh/awesome-claude-skills";
const RAW =
	"https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/apps/small/";
const ADD_URL = `${REPO}/blob/main/listings/README.md`;

export type Skill = Pick<
	Entry,
	"name" | "tagline" | "description" | "category" | "url" | "repo" | "author"
>;
/** Repository in lower case -> its page name on Ranker. */
export type Ranked = Record<string, string>;

/** Text from other people, safe in a table cell of a README. */
export const cell = (s: string) =>
	s
		.replace(/[\r\n]+/g, " ")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/\\/g, "&#92;")
		.replace(/[|[\]`*_]/g, (c) => `&#${c.charCodeAt(0)};`)
		.trim();

/** The repository a skill's file is in. Some skills moved, so the address of the file wins over `repo`. */
export const home = (s: Skill) =>
	/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)(?:\/|$)/.exec(s.url)?.[1] ??
	s.repo ??
	"";

/** A tagline that the import cut off in the middle of a sentence is its description's first words: then show all of it. */
export const about = (s: Skill) =>
	s.description.startsWith(s.tagline) ? s.description : s.tagline;

/** The line that adds a skill, or nothing when a name holds a character that means something to a shell. */
export function addCommand(s: Skill): string | undefined {
	const repo = home(s);
	if (!/^\w[\w.-]*\/\w[\w.-]*$/.test(repo) || !/^\w[\w.-]*$/.test(s.name))
		return undefined;
	return `npx skills add ${repo} --skill ${s.name} -a claude-code`;
}

const anchor = (t: string) =>
	t
		.toLowerCase()
		.replace(/[^a-z0-9 -]/g, "")
		.replace(/ /g, "-");
const byName = (a: string, b: string) =>
	a.toLowerCase() < b.toLowerCase() ? -1 : 1;

function groupBy(skills: Skill[], key: (s: Skill) => string) {
	const by = new Map<string, Skill[]>();
	for (const s of skills) {
		const k = key(s);
		by.set(k, [...(by.get(k) ?? []), s]);
	}
	return by;
}

const badge = (slug: string) =>
	`[![Flisk Ranker](https://ranker.flisk.si/badge/${slug}.svg?period=weekly&size=small)](https://ranker.flisk.si/p/${slug})`;

export function render(skills: Skill[], ranked: Ranked): string {
	const ours = skills
		.filter((s) => s.author === "flisk-sh")
		.sort((a, b) => byName(a.name, b.name));
	const rest = skills.filter((s) => s.author !== "flisk-sh");
	const groups = [...groupBy(rest, (s) => s.category)].sort(([a], [b]) =>
		byName(a, b),
	);
	const repos = [...groupBy(rest, home)].sort(
		([a, x], [b, y]) => y.length - x.length || byName(a, b),
	);
	const followed = repos.filter(([r]) => ranked[r.toLowerCase()]);
	const first = ours.find((s) => s.name === "flisk-build") ?? ours[0];
	const start = first && addCommand(first);
	return `<!-- Made by services/app/web/scripts/readme.ts. Do not change it here: run \`bun run readme\` in services/app/web -->
<div align="center">

<img src="${RAW}flisk-tools.svg" width="88" height="88" alt="">

# Awesome Claude Skills

**Teach Claude a job. Paste one line and ask.**

${ours.length} skills by [Flisk](https://flisk.si), then ${rest.length} from ${repos.length} other repositories.

**[skills.flisk.si](https://skills.flisk.si/)**: search the list · **[Add a skill](${ADD_URL})**

[Start here](#start-here) · [Flisk skills](#flisk-skills) · [Trending](#trending) · ${groups.map(([g]) => `[${g}](#${anchor(g)})`).join(" · ")}

</div>

---

## Start here

Paste this in a terminal, inside your project. Then ask Claude Code: *"Build me a shop."*

\`\`\`sh
${start}
\`\`\`

A skill is a page of instructions that teaches Claude how to do one job. Claude reads it when your question needs it. It needs [Node.js](https://nodejs.org), and you can remove the skill at any time with \`npx skills remove\`.

**For any other skill here**, open it, then use its repository and its name:

\`\`\`sh
npx skills add OWNER/REPOSITORY --skill NAME -a claude-code
\`\`\`

## Flisk skills

Made by us. Most of them build, run and deploy apps with the [Flisk CLI](https://github.com/flisk-sh/flisk-cli).

| Skill | What Claude learns | Add to Claude Code |
| --- | --- | --- |
${ours.map((s) => `| **[${cell(s.name)}](${s.url})** | ${cell(about(s))} | ${addCommand(s) ? `\`${addCommand(s)}\`` : ""} |`).join("\n")}

## Trending

The repositories behind these skills that [Flisk Ranker](https://ranker.flisk.si/?skills=1) follows. Each badge is live: it shows the place of the repository this week, by GitHub stars gained.

| Repository | Skills here | This week |
| --- | --- | --- |
${followed.map(([r, s]) => `| **[${r}](https://github.com/${r})** | ${s.length} | ${badge(ranked[r.toLowerCase()] ?? "")} |`).join("\n")}

${groups
	.map(
		([g, items]) => `## ${g}

<details>
<summary><b>${items.length} skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
${items
	.sort((a, b) => byName(a.name, b.name))
	.map(
		(s) =>
			`| **[${cell(s.name)}](${s.url})** | ${cell(about(s))} | [${home(s)}](https://github.com/${home(s)}) |`,
	)
	.join("\n")}

</details>`,
	)
	.join("\n\n")}

## More lists

| List | What is in it |
| --- | --- |
| [Awesome Claude Apps](https://github.com/flisk-sh/awesome-claude-apps) | Apps you open and use |
| [Awesome Claude Agents](https://github.com/flisk-sh/awesome-claude-agents) | Workers that finish a job |
| [Awesome MCP Servers](https://github.com/flisk-sh/awesome-mcp-servers) | Tools that Claude can use |
| [DevEx Roadmap](https://roadmap.flisk.si) | Tools for developers, side by side |

## Before you use a skill

A skill can tell Claude to run commands on your computer. Read its page before you add it, and add only skills from people you trust. We list the skills of other people and do not check every change they make.

## Add a skill

One small file, by pull request: **[add a skill](${ADD_URL})**. After it is merged, it is on [skills.flisk.si](https://skills.flisk.si/).

## The website

skills.flisk.si is built from this repository too. For a program there is an API (\`https://tools.flisk.si/api/tools?q=review\`) and an MCP server (\`https://tools.flisk.si/mcp\`), both without a key. [DEPLOY.md](DEPLOY.md) has the details, [docs/usability.md](docs/usability.md) says how we test it, and [CONTRIBUTING.md](CONTRIBUTING.md) how to run it.

[MIT](LICENSE)
`;
}

/** Which repositories Ranker follows, from its catalog. A blocked one gets no badge. */
export function rankedFrom(catalog: unknown, repos: Set<string>): Ranked {
	const c = catalog as {
		version?: number;
		items?: { repo?: string; state?: string; page?: string }[];
	} | null;
	if (c?.version !== 1 || !Array.isArray(c.items))
		throw new Error("not a catalog this code knows");
	const found: [string, string][] = [];
	for (const i of c.items) {
		const repo = String(i.repo).toLowerCase();
		const slug = /^https:\/\/ranker\.flisk\.si\/p\/([a-z0-9._-]+)$/i.exec(
			String(i.page),
		)?.[1];
		if (repos.has(repo) && slug && i.state !== "blocked")
			found.push([repo, slug]);
	}
	return Object.fromEntries(found.sort(([a], [b]) => byName(a, b)));
}

const json = (path: string) =>
	JSON.parse(readFileSync(join(root, path), "utf8"));
export const readSkills = (): Entry[] =>
	(json("services/app/web/src/catalog.generated.json") as Entry[]).filter(
		(e) => e.kind === "skill",
	);
export const readRanked = (): Ranked => json("docs/ranker.json");

if (import.meta.main) {
	const skills = readSkills();
	if (process.argv.includes("--ranker")) {
		const res = await fetch(CATALOG_URL);
		if (!res.ok) throw new Error(`Ranker's catalog answered ${res.status}`);
		const ranked = rankedFrom(
			await res.json(),
			new Set(skills.map((s) => home(s).toLowerCase())),
		);
		writeFileSync(
			join(root, "docs/ranker.json"),
			`${JSON.stringify(ranked, null, "\t")}\n`,
		);
	}
	writeFileSync(join(root, "README.md"), render(skills, readRanked()));
}
