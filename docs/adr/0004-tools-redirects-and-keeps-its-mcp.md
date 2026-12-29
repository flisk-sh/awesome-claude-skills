# 0004: tools.flisk.si redirects its pages and keeps its API and MCP server

Status: accepted, 2026-12-29

## Context

[ADR 0001](0001-one-repository-for-each-catalog.md) splits the store, and [ADR 0003](0003-skills-has-a-static-site.md) made skills.flisk.si. People have links to about 800 listing pages, and the MCP server's address in the settings of their agents.

## Decision

1. **Every page has a permanent redirect (301) to where it went:** a skill to its page on skills.flisk.si, an app to apps.flisk.si, a developer tool to roadmap.flisk.si, and the views (Compass, Radar, Lab and so on) to the same view on the roadmap. The home page and a search go to skills.flisk.si.
2. **The redirects are Cloudflare's `_redirects` file**, made from the catalog before each deploy (`src/redirects.ts`). They run before the Worker, so an old link or a crawler costs no Worker request.
3. **`/api`, `/mcp`, the server card and the OpenAPI file stay**, for tools, skills and apps, as before.
4. **The publish form is gone.** `listings/README.md` has a link that opens a new file on GitHub with an example in it, as in the other catalogs. New tools, apps and agents go to their own repositories.
5. **The code of the old pages stays for a month**, without a way to reach it. Taking the redirects away brings the pages back, if something important was lost. After that it is removed.

## Alternatives

- **A redirect rule on the zone for the whole host.** It would take `/mcp` with it, and it cannot tell a skill from a tool.
- **Redirect everything to one home page.** Simple, but search engines treat that as a missing page, and a person has to search again.

## Consequences

- The Portuguese, Spanish and Chinese pages lead to English ones. The roadmap has its own in Chinese.
- A 301 stays in a person's browser for a long time, so a target has to keep its address.
