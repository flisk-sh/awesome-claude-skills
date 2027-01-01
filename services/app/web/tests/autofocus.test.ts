import { expect, test } from "bun:test";
import { readSkills } from "../scripts/readme";
import { shown, siteFiles } from "../scripts/skills-site";
import { createApp } from "../src/app";

// A visitor can type as soon as the page opens. One input a page, or the page would jump.
const focused = (html: string) => html.match(/<[^>]*\sautofocus[\s>]/g) ?? [];

test("the search box of the list has the cursor when the page opens", () => {
	const html = siteFiles(shown(readSkills())).get("index.html") ?? "";
	expect(focused(html)).toHaveLength(1);
	expect(html).toContain('<input id="q" type="search" autofocus ');
});

test("so do the store and the compare page, until something was asked", async () => {
	const app = createApp({ publicUrl: "https://tools.flisk.si/" });
	const page = async (path: string) =>
		(await app.request(`https://tools.flisk.si${path}`)).text();
	for (const path of ["/", "/ask"])
		expect(focused(await page(path)), path).toHaveLength(1);
	for (const path of ["/?q=docker", "/ask?q=yarn+vs+npm"])
		expect(focused(await page(path)), path).toHaveLength(0);
});
