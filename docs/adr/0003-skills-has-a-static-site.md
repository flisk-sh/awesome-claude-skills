# 0003: skills.flisk.si is a static site, made from the catalog

Status: accepted, 2026-12-29

## Context

[ADR 0001](0001-one-repository-for-each-catalog.md) gives the skills an address of their own. The app at tools.flisk.si was made for three kinds of things. Most of its pages (Compass, Radar, Lab, Journeys, Roles, Portfolio, Ask) are about developer tools, and roadmap.flisk.si has all of them too. Its search runs a Worker, and all Workers of the account share 100,000 free requests a day.

## Decision

1. **skills.flisk.si is a second Worker, `flisk-skills-site`, with files only.** `services/app/web/scripts/skills-site.ts` makes them from the same catalog as the README. Search runs in the browser, so a visit costs no Worker request.
2. **It looks like apps.flisk.si and agents.flisk.si**, with the same style and search.
3. **Each skill has a page at the path it had before**, `/listing/<id>`, with the line that adds it. An old link then needs only another host.
4. **The stars of the week come from Ranker**, and a skill from a repository that Ranker blocks is not shown.
5. **The API and the MCP server stay at tools.flisk.si/api and /mcp**, with tools and apps too. People have that address in their settings.
6. **The Worker is on a route, `skills.flisk.si/*`, not on a custom domain.** The name has a DNS record from the time Skill News was there on GitHub Pages. Cloudflare refuses a custom domain on such a name, and nothing in our repositories may delete a DNS record (flisk-sh/secrets, ADR 0038).

## Alternatives

- **Change the host of the app and remove the tools from it.** Less new code, but seven of its views would be empty.
- **Move the MCP server to skills.flisk.si.** The old address would have to answer anyway.
- **Delete the old DNS record, then use a custom domain.** Cleaner, but it is a step by hand in Cloudflare, and the site is down in between. It can still be done later.

## Consequences

- The site is in English only. The app had its own pages in Portuguese, Spanish and Chinese, but the text of a skill was English there as well.
- Until the pages of tools.flisk.si redirect, both sites show the skills. The canonical address of a skill is not the same on both.
