# 0007: The skills site is made by the kit of the lists

Status: accepted, 2027-01-01

## Context

[ADR 0003](0003-skills-has-a-static-site.md) made skills.flisk.si with its own style and a search. The other lists (apps, agents, MCP servers, websites) now look like Flisk Ranker: the same filters, the period tabs Today, This week, This month and This year, the language and stars filters, Verified, Rising, the totals, and the address that keeps what was chosen. Kate asked for the same on the skills site.

## Decision

1. **The site is made by `services/app/skills/kit/`**, a copy of `kit/` in flisk-sh/listing-template, the same as in the other lists. Nobody changes the copy; a change goes to the template first (its ADR 0004 and 0005).
2. **`services/app/skills/kind.mjs` says what is special about skills**: the name, the groups (our own first, then the categories), the line "Add" on each row, and the link to the list of skills.
3. **The skill pages keep their addresses** (`/listing/<id>`) and their line that adds the skill. They use the look of the rest of the site, with `site/skill.css` and `site/copy.js`.
4. **The numbers come from Flisk Ranker's catalog**, as before: the day, week, month and year gains, the language, and Verified. A repository that Ranker blocks is left out, as before.
5. **`scripts/skills-site.ts` still writes the files that the lists do not have**: skills.json, llms.txt, robots.txt, the sitemap, _headers and the 404 page.

## Consequences

- The search and the filters run in the browser, as before: a visit costs no Worker request.
- The script reads the kit from the skills folder, so a change of the kit in one list does not reach another.
- Tests check that the kit is the one of the template (its fingerprint in `kit/LISTING`).
