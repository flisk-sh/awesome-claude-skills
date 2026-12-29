# Deploy on Cloudflare Workers

Merging to `main` deploys it: `.github/workflows/deploy.yml` runs the shared `flisk-sh/.github` deploy-worker workflow
(tests, `wrangler deploy` from `services/app/web`, then a check of the live URL). The command below is for a first
deploy or a manual one.

tools.flisk.si is a Cloudflare Worker (`flisk-tools`) running the Hono app in `services/app/web/`. No server, no
database, no keys. It has the API, the MCP server and the redirects.

```bash
cd services/app/web && bunx wrangler@4 deploy
```

`wrangler.toml` holds the settings (`PUBLIC_URL`, `TRUST_PROXY`) and attaches the custom domain `tools.flisk.si`;
Cloudflare creates the DNS record, so no record named `tools` may exist beforehand.

## The old pages

The pages of tools.flisk.si moved to skills.flisk.si, apps.flisk.si and roadmap.flisk.si
([ADR 0004](docs/adr/0004-tools-redirects-and-keeps-its-mcp.md)). `wrangler.toml`'s `[build]` writes the redirects to
`services/app/web/public/_redirects`. Cloudflare answers those, robots.txt, the OpenAPI file and the icons without
running the Worker, so they cost none of the account's 100,000 free requests a day.

The `flisk.si` zone has a **URL rewrite rule** from before, `tools home page to free file`: `/` with an empty query
becomes `/home`. Both paths redirect, so the rule does no harm.

## skills.flisk.si

`services/app/skills` is a second Worker, `flisk-skills-site`, with files only. `.github/workflows/deploy-skills.yml`
deploys it on every merge, and once a day for the stars of the week.

## Check it

```bash
curl -s https://tools.flisk.si/ready
curl -s https://tools.flisk.si/robots.txt
curl -sI https://tools.flisk.si/listing/bun   # 301 to the roadmap
curl -s https://skills.flisk.si/skills.json
curl -s 'https://tools.flisk.si/api/tools'
```

## Search engines

Submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
