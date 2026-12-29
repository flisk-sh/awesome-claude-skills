import { expect, test } from "bun:test";
import { readSkills } from "../scripts/readme";
import {
	blockedIn,
	groupsOf,
	shown,
	siteFiles,
	skillPage,
} from "../scripts/skills-site";

const none = new Set<string>();
const all = shown(readSkills(), none);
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
	expect(new Set(groups.map((g) => g.id)).size).toBe(groups.length);
});

test("a repository that Ranker blocks is nowhere on the site", () => {
	const blocked = blockedIn({
		version: 1,
		items: [
			{ repo: "OpenAI/Skills", state: "blocked" },
			{ repo: "a/b", state: "listed" },
		],
	});
	expect([...blocked]).toEqual(["openai/skills"]);
	const left = shown(readSkills(), blocked);
	expect(left.length).toBeLessThan(all.length);
	for (const [name, body] of siteFiles(left))
		if (!name.startsWith("listing/"))
			expect(body.toLowerCase()).not.toContain("github.com/openai/skills");
	expect(() => blockedIn({ version: 2 })).toThrow();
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
	const page = "https://ranker.flisk.si/p/x";
	const [s] = shown(readSkills().slice(0, 1), none, () => ({
		gain: 1200,
		page,
	}));
	if (!s) throw new Error("no skills");
	expect(skillPage(s, [s])).toContain(
		`<a href="${page}">+1,200 stars this week</a>`,
	);
	expect(file("index.html")).not.toContain("stars this week</a>");
});
