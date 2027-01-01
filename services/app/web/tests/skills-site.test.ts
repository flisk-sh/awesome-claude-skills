import { expect, test } from "bun:test";
import { readSkills } from "../scripts/readme";
import { groupsOf, shown, siteFiles, skillPage } from "../scripts/skills-site";

const kit = (name: string) => import(`../../skills/kit/${name}.mjs`);
const { readCatalog } = await kit("ranker");
const { fingerprint, stampOf } = await kit("stamp");
const NOW = Date.now();
const ranker = (items: object[]) =>
	readCatalog({ version: 1, updated: new Date(NOW).toISOString(), items }, NOW);
const all = shown(readSkills());
const files = siteFiles(all);
const file = (name: string) => files.get(name) ?? "";

test("every skill has a card, a page at its old path, and a place in the sitemap", () => {
	expect(all.length).toBe(readSkills().length);
	for (const s of all) {
		expect(file("index.html")).toContain(`href="/listing/${s.id}"`);
		expect(file(`listing/${s.id}.html`)).toContain(
			`<link rel="canonical" href="https://skills.flisk.si/listing/${s.id}">`,
		);
		expect(file("sitemap.xml")).toContain(`/listing/${s.id}</loc>`);
	}
	expect(JSON.parse(file("skills.json")).skills).toHaveLength(all.length);
});

test("our own skills come first, and no skill is in two groups", () => {
	const groups = groupsOf(all);
	expect(groups[0]?.title).toBe("Flisk skills");
	expect(groups.flatMap((g) => g.items)).toHaveLength(all.length);
	expect(new Set(groups.map((g) => g.title)).size).toBe(groups.length);
});

test("a repository that Ranker blocks is nowhere on the site", () => {
	const left = shown(
		readSkills(),
		ranker([{ repo: "OpenAI/Skills", state: "blocked" }]),
	);
	expect(left.length).toBeLessThan(all.length);
	for (const [name, body] of siteFiles(left))
		if (!name.startsWith("listing/"))
			expect(body.toLowerCase()).not.toContain("github.com/openai/skills");
});

test("text from other people stays text", () => {
	const [first] = all;
	if (!first) throw new Error("no skills");
	const bad = {
		...first,
		tagline: '<script>x</script>"',
		description: "<img src=x>",
	};
	const html = skillPage(bad, [bad]);
	expect(html).not.toContain("<script>x");
	expect(html).not.toContain("<img");
});

test("a week's stars show with a link to Ranker, and nothing shows without them", () => {
	const [first] = readSkills();
	if (!first) throw new Error("no skills");
	const repo = all.find((s) => s.id === first.id)?.repo ?? "";
	const [s] = shown(
		[first],
		ranker([
			{
				repo,
				stars: 5000,
				gain_week: 1200,
				page: "https://ranker.flisk.si/p/x",
			},
		]),
	);
	if (!s) throw new Error("no skills");
	expect(skillPage(s, [s])).toContain(
		'href="https://ranker.flisk.si/p/x">+1,200 stars this week</a>',
	);
	expect(file("index.html")).not.toContain("stars this week</small>");
});

test("the list sorts and filters like Ranker", () => {
	const repo = all.find((s) => s.repo)?.repo ?? "";
	const index = siteFiles(
		shown(
			readSkills(),
			ranker([
				{
					repo,
					stars: 12000,
					gain_day: 2,
					gain_week: 9,
					gain_month: 30,
					gain_year: 400,
					language: "Python",
					verified: true,
				},
			]),
		),
	).get("index.html") as string;
	for (const control of [
		'data-period="day"',
		'data-period="year"',
		'id="stars"',
		'data-flag="verified"',
		'data-flag="rising"',
		'data-order="name"',
		'id="reset"',
		'src="/look.js"',
	])
		expect(index).toContain(control);
});

test("the kit is the one of the template, unchanged", () => {
	const folder = new URL("../../skills/kit/", import.meta.url);
	expect(fingerprint(folder)).toBe(stampOf(folder));
});
