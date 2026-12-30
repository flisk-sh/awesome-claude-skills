<!-- Made by services/app/web/scripts/readme.ts. Do not change it here: run `bun run readme` in services/app/web -->
<div align="center">

<img src="https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/apps/small/flisk-tools.svg" width="88" height="88" alt="">

# Awesome Claude Skills

**Teach Claude a job. Paste one line and ask.**

48 skills by [Flisk](https://flisk.si), then 356 from 40 other repositories.

**[skills.flisk.si](https://skills.flisk.si/)**: search the list · **[Add a skill](https://github.com/flisk-sh/awesome-claude-skills/blob/main/listings/README.md)**

[Start here](#start-here) · [Flisk skills](#flisk-skills) · [Trending](#trending) · [Agent workflow](#agent-workflow) · [Data and AI](#data-and-ai) · [Debug](#debug) · [Docs and writing](#docs-and-writing) · [Frontend and design](#frontend-and-design) · [Git and PRs](#git-and-prs) · [Ops and infra](#ops-and-infra) · [Plan and design](#plan-and-design) · [Review](#review) · [Security](#security) · [Test](#test) · [Write code](#write-code)

</div>

---

## Start here

Paste this in a terminal, inside your project. Then ask Claude Code: *"Build me a shop."*

```sh
npx skills add flisk-sh/flisk-cli --skill flisk-build -a claude-code
```

A skill is a page of instructions that teaches Claude how to do one job. Claude reads it when your question needs it. It needs [Node.js](https://nodejs.org), and you can remove the skill at any time with `npx skills remove`.

**For any other skill here**, open it, then use its repository and its name:

```sh
npx skills add OWNER/REPOSITORY --skill NAME -a claude-code
```

## Flisk skills

Made by us. Most of them build, run and deploy apps with the [Flisk CLI](https://github.com/flisk-sh/flisk-cli).

| Skill | What Claude learns | Add to Claude Code |
| --- | --- | --- |
| **[flisk-agent-ops](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-agent-ops/SKILL.md)** | Tell coding agents to scaffold and run services through Flisk CLI and MCP, not hand-made Dockerfiles. | `npx skills add flisk-sh/flisk-cli --skill flisk-agent-ops -a claude-code` |
| **[flisk-agents](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-agents/SKILL.md)** | Build an AI agent in a local Flisk stack: agent plus MCP tools, database and queue, with durable sessions and its process contract. | `npx skills add flisk-sh/flisk-skills --skill flisk-agents -a claude-code` |
| **[flisk-benchmark](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-benchmark/SKILL.md)** | Measure how many Flisk services fit on a machine: idle memory from the Docker VM, start time, image disk use and health. | `npx skills add flisk-sh/flisk-skills --skill flisk-benchmark -a claude-code` |
| **[flisk-build](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-build/SKILL.md)** | Turn 'build me a shop or SaaS or agent' into Flisk resources, write app code, check every URL is healthy. | `npx skills add flisk-sh/flisk-cli --skill flisk-build -a claude-code` |
| **[flisk-build-runtimes](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-build-runtimes/SKILL.md)** | Pick the language and framework of a new Flisk service: Bun, Python (FastAPI), Go, Rust or Node backends; React, Vue, Svelte and more for frontends. | `npx skills add flisk-sh/flisk-skills --skill flisk-build-runtimes -a claude-code` |
| **[flisk-byo](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-byo/SKILL.md)** | Wrap any existing Dockerfile, registry image or source tree in a Flisk stack as a bring-your-own resource, including one-shot jobs like migrations. | `npx skills add flisk-sh/flisk-skills --skill flisk-byo -a claude-code` |
| **[flisk-contributing](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-contributing/SKILL.md)** | Contribute to the flisk CLI repo itself: nested AGENTS.md rules, rebuilding cli/dist, make test, skills sync and signed-off commits. | `npx skills add flisk-sh/flisk-skills --skill flisk-contributing -a claude-code` |
| **[flisk-data](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-data/SKILL.md)** | Reset, seed, snapshot and restore the data in a Flisk project's shared local Postgres. | `npx skills add flisk-sh/flisk-skills --skill flisk-data -a claude-code` |
| **[flisk-databases](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-databases/SKILL.md)** | Give a Flisk service a database and migrations: Prisma or Drizzle, or Atlas, Dbmate and TypeORM as a one-shot migrator job. | `npx skills add flisk-sh/flisk-skills --skill flisk-databases -a claude-code` |
| **[flisk-demo-bubbles](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-demo-bubbles/SKILL.md)** | Hand out a personalised Flisk demo for a person from what they build | `npx skills add flisk-sh/flisk-skills --skill flisk-demo-bubbles -a claude-code` |
| **[flisk-deploy-aws](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-deploy-aws/SKILL.md)** | Take a working Flisk stack to AWS (ECS/Fargate, EKS, App Runner, Lambda) by mapping service.json to production artifacts. | `npx skills add flisk-sh/flisk-skills --skill flisk-deploy-aws -a claude-code` |
| **[flisk-deploy-azure](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-deploy-azure/SKILL.md)** | Take a working Flisk stack to Azure (Container Apps, AKS) with images in ACR and secrets in Key Vault. | `npx skills add flisk-sh/flisk-skills --skill flisk-deploy-azure -a claude-code` |
| **[flisk-deploy-cloudflare](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-deploy-cloudflare/SKILL.md)** | Deploy the frontend or edge parts of a Flisk project to Cloudflare Pages or Workers. | `npx skills add flisk-sh/flisk-skills --skill flisk-deploy-cloudflare -a claude-code` |
| **[flisk-deploy-digitalocean](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-deploy-digitalocean/SKILL.md)** | Take a working Flisk stack to DigitalOcean App Platform, Droplets or Kubernetes. | `npx skills add flisk-sh/flisk-skills --skill flisk-deploy-digitalocean -a claude-code` |
| **[flisk-deploy-fly](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-deploy-fly/SKILL.md)** | Take a working Flisk stack to Fly.io with a fly.toml per service, fly secrets set and fly deploy. | `npx skills add flisk-sh/flisk-skills --skill flisk-deploy-fly -a claude-code` |
| **[flisk-deploy-gcp](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-deploy-gcp/SKILL.md)** | Take a working Flisk stack to Google Cloud (Cloud Run, GKE) with Artifact Registry images and Secret Manager. | `npx skills add flisk-sh/flisk-skills --skill flisk-deploy-gcp -a claude-code` |
| **[flisk-deploy-heroku](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-deploy-heroku/SKILL.md)** | Take a working Flisk stack to Heroku with config vars and a Procfile or the container registry. | `npx skills add flisk-sh/flisk-skills --skill flisk-deploy-heroku -a claude-code` |
| **[flisk-deploy-railway](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-deploy-railway/SKILL.md)** | Take a working Flisk stack to Railway through the Railway CLI or a connected repo. | `npx skills add flisk-sh/flisk-skills --skill flisk-deploy-railway -a claude-code` |
| **[flisk-deploy-render](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-deploy-render/SKILL.md)** | Take a working Flisk stack to Render with a render.yaml blueprint or dashboard services. | `npx skills add flisk-sh/flisk-skills --skill flisk-deploy-render -a claude-code` |
| **[flisk-deploy-vercel](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-deploy-vercel/SKILL.md)** | Deploy the frontend or serverless parts of a Flisk project to Vercel and point it at the production API. | `npx skills add flisk-sh/flisk-skills --skill flisk-deploy-vercel -a claude-code` |
| **[flisk-doctor](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-doctor/SKILL.md)** | Check or repair the Flisk environment and project config with flisk doctor: --all, --json, --fix, and freeing Docker networks. | `npx skills add flisk-sh/flisk-skills --skill flisk-doctor -a claude-code` |
| **[flisk-dry-run](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-dry-run/SKILL.md)** | Preview what a Flisk command would do without changing anything: flisk up --dry-run, its JSON form for CI, and the down, import, doctor and upgrade dry runs. | `npx skills add flisk-sh/flisk-skills --skill flisk-dry-run -a claude-code` |
| **[flisk-e2e-author](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-e2e-author/SKILL.md)** | Add or change a Flisk end-to-end test: decide if needed, scaffold from the agent suite, show pass and break. | `npx skills add flisk-sh/flisk-cli --skill flisk-e2e-author -a claude-code` |
| **[flisk-frontend](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-frontend/SKILL.md)** | Add and run a frontend in a Flisk stack and use what Flisk generates for it: nginx, Vite, env.ts and a typed api-client. | `npx skills add flisk-sh/flisk-skills --skill flisk-frontend -a claude-code` |
| **[flisk-generated-files](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-generated-files/SKILL.md)** | Know which files Flisk owns, check them for drift with flisk config verify and explain, and regenerate them instead of hand-editing. | `npx skills add flisk-sh/flisk-skills --skill flisk-generated-files -a claude-code` |
| **[flisk-helm](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-helm/SKILL.md)** | Use Flisk for the local loop while Helm, Argo CD or Kustomize own production: import a chart's service as BYO, map fields by hand, run alongside Helm. | `npx skills add flisk-sh/flisk-skills --skill flisk-helm -a claude-code` |
| **[flisk-import-compose](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-import-compose/SKILL.md)** | Import a root docker-compose.yml into Flisk with flisk import: one bring-your-own service per Compose service. | `npx skills add flisk-sh/flisk-skills --skill flisk-import-compose -a claude-code` |
| **[flisk-import-procfile](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-import-procfile/SKILL.md)** | Turn Procfile processes (web, worker, release) into Flisk bring-your-own resources, one small Dockerfile each. | `npx skills add flisk-sh/flisk-skills --skill flisk-import-procfile -a claude-code` |
| **[flisk-layout](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-layout/SKILL.md)** | Decide where a Flisk project lives across repos and teams, and handle name and port clashes, CODEOWNERS and layouts for 5, 20 and 50 services. | `npx skills add flisk-sh/flisk-skills --skill flisk-layout -a claude-code` |
| **[flisk-ports](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-ports/SKILL.md)** | Find and fix the URLs of a Flisk stack: flisk networks, Traefik routing on &#42;.localhost, host port selection and the FLISK&#95;&#42;&#95;PORT overrides. | `npx skills add flisk-sh/flisk-skills --skill flisk-ports -a claude-code` |
| **[flisk-recipe-ai-agent](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-recipe-ai-agent/SKILL.md)** | Recipe: agent with sessions, MCP tools and a notes API with Postgres in one stack, then check each URL. | `npx skills add flisk-sh/flisk-cli --skill flisk-recipe-ai-agent -a claude-code` |
| **[flisk-recipe-blog](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-recipe-blog/SKILL.md)** | Recipe: public blog site plus posts API with Postgres and token-protected admin routes in one stack. | `npx skills add flisk-sh/flisk-cli --skill flisk-recipe-blog -a claude-code` |
| **[flisk-recipe-saas](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-recipe-saas/SKILL.md)** | Recipe: web app, accounts API for signup and login, billing API for plans, all with Postgres in one stack. | `npx skills add flisk-sh/flisk-cli --skill flisk-recipe-saas -a claude-code` |
| **[flisk-recipe-shop](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-recipe-shop/SKILL.md)** | Recipe: storefront site plus orders API with products and orders tables, started and checked URL by URL. | `npx skills add flisk-sh/flisk-cli --skill flisk-recipe-shop -a claude-code` |
| **[flisk-recipe-starters](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-recipe-starters/SKILL.md)** | Clone a ready-made Flisk starter (restaurant, SaaS, store, agent stack, user mgmt) not a blank project. | `npx skills add flisk-sh/flisk-cli --skill flisk-recipe-starters -a claude-code` |
| **[flisk-release](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-release/SKILL.md)** | Cut a Flisk CLI release: candidate run, release workflow, npm, GitHub releases, verify and repair channels. | `npx skills add flisk-sh/flisk-cli --skill flisk-release -a claude-code` |
| **[flisk-resource](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-resource/SKILL.md)** | Create a Flisk service with flisk resource --type agent, backend, worker or mcp, or register an existing one. | `npx skills add flisk-sh/flisk-cli --skill flisk-resource -a claude-code` |
| **[flisk-scaffold](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-scaffold/SKILL.md)** | Start a Flisk project (blank or from a starter) and generate new backend, frontend, worker, agent or MCP services in it. | `npx skills add flisk-sh/flisk-skills --skill flisk-scaffold -a claude-code` |
| **[flisk-secrets](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-secrets/SKILL.md)** | Give Flisk services configuration and secrets: params, secrets.required and the gitignored .env, flisk up --env-file and Infisical. | `npx skills add flisk-sh/flisk-skills --skill flisk-secrets -a claude-code` |
| **[flisk-service-json](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-service-json/SKILL.md)** | Read, edit and validate a service.json: required fields, port, health check, dependsOn, features, params, secrets and routes. | `npx skills add flisk-sh/flisk-skills --skill flisk-service-json -a claude-code` |
| **[flisk-starlark-perf](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-starlark-perf/SKILL.md)** | Find and cut the time Flisk spends before containers run: discovery, Tiltfile evaluation, config generation and golden image builds. | `npx skills add flisk-sh/flisk-skills --skill flisk-starlark-perf -a claude-code` |
| **[flisk-status](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-status/SKILL.md)** | Report which Flisk stacks and services run and are healthy, from flisk status --json, not from guesses. | `npx skills add flisk-sh/flisk-cli --skill flisk-status -a claude-code` |
| **[flisk-troubleshoot](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-troubleshoot/SKILL.md)** | Diagnose a Flisk stack that fails after flisk up: red Tilt resources, Postgres crash loops, unhealthy services, hung up or down. | `npx skills add flisk-sh/flisk-skills --skill flisk-troubleshoot -a claude-code` |
| **[flisk-ui](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-ui/SKILL.md)** | Open the flisk ui terminal dashboard to browse stacks, services, Tilt events and generated files by keyboard. | `npx skills add flisk-sh/flisk-skills --skill flisk-ui -a claude-code` |
| **[flisk-unfollowers](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-unfollowers/SKILL.md)** | Who unfollowed an X account in the last 10 minutes, hour or day | `npx skills add flisk-sh/flisk-skills --skill flisk-unfollowers -a claude-code` |
| **[flisk-up](https://github.com/flisk-sh/flisk-cli/blob/HEAD/.claude/skills/flisk-up/SKILL.md)** | Start a Flisk stack: doctor, dry-run preview, flisk up, confirm health. Also runs services without Docker. | `npx skills add flisk-sh/flisk-cli --skill flisk-up -a claude-code` |
| **[flisk-upgrade](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/flisk-upgrade/SKILL.md)** | Upgrade the Flisk CLI, keep a team on a minimum version with minFliskVersion, and regenerate files after an upgrade. | `npx skills add flisk-sh/flisk-skills --skill flisk-upgrade -a claude-code` |
| **[layer-autoresearch](https://github.com/flisk-sh/flisk-skills/blob/HEAD/skills/layer-autoresearch/SKILL.md)** | Contributor loop of change, measure, keep or discard on Flisk's Docker layer generators to cut idle memory per service. | `npx skills add flisk-sh/flisk-skills --skill layer-autoresearch -a claude-code` |

## Trending

The repositories behind these skills that [Flisk Ranker](https://ranker.flisk.si/?skills=1) follows. Each badge is live: it shows the place of the repository this week, by GitHub stars gained.

| Repository | Skills here | This week |
| --- | --- | --- |
| **[garrytan/gstack](https://github.com/garrytan/gstack)** | 59 | [![Flisk Ranker](https://ranker.flisk.si/badge/garrytan-gstack.svg?period=weekly&size=small)](https://ranker.flisk.si/p/garrytan-gstack) |
| **[mattpocock/skills](https://github.com/mattpocock/skills)** | 28 | [![Flisk Ranker](https://ranker.flisk.si/badge/mattpocock-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/mattpocock-skills) |
| **[obra/superpowers](https://github.com/obra/superpowers)** | 15 | [![Flisk Ranker](https://ranker.flisk.si/badge/obra-superpowers.svg?period=weekly&size=small)](https://ranker.flisk.si/p/obra-superpowers) |
| **[getsentry/skills](https://github.com/getsentry/skills)** | 14 | [![Flisk Ranker](https://ranker.flisk.si/badge/getsentry-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/getsentry-skills) |
| **[odykyi/gh-skills](https://github.com/odykyi/gh-skills)** | 14 | [![Flisk Ranker](https://ranker.flisk.si/badge/odykyi-gh-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/odykyi-gh-skills) |
| **[NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit)** | 11 | [![Flisk Ranker](https://ranker.flisk.si/badge/neolabhq-context-engineering-kit.svg?period=weekly&size=small)](https://ranker.flisk.si/p/neolabhq-context-engineering-kit) |
| **[hashicorp/agent-skills](https://github.com/hashicorp/agent-skills)** | 9 | [![Flisk Ranker](https://ranker.flisk.si/badge/hashicorp-agent-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/hashicorp-agent-skills) |
| **[openai/skills](https://github.com/openai/skills)** | 9 | [![Flisk Ranker](https://ranker.flisk.si/badge/openai-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/openai-skills) |
| **[anthropics/skills](https://github.com/anthropics/skills)** | 7 | [![Flisk Ranker](https://ranker.flisk.si/badge/anthropics-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/anthropics-skills) |
| **[vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)** | 7 | [![Flisk Ranker](https://ranker.flisk.si/badge/vercel-labs-agent-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/vercel-labs-agent-skills) |
| **[cloudflare/skills](https://github.com/cloudflare/skills)** | 6 | [![Flisk Ranker](https://ranker.flisk.si/badge/cloudflare-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/cloudflare-skills) |
| **[mrgoonie/claudekit-skills](https://github.com/mrgoonie/claudekit-skills)** | 6 | [![Flisk Ranker](https://ranker.flisk.si/badge/mrgoonie-claudekit-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/mrgoonie-claudekit-skills) |
| **[callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills)** | 5 | [![Flisk Ranker](https://ranker.flisk.si/badge/callstackincubator-agent-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/callstackincubator-agent-skills) |
| **[firebase/agent-skills](https://github.com/firebase/agent-skills)** | 4 | [![Flisk Ranker](https://ranker.flisk.si/badge/firebase-agent-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/firebase-agent-skills) |
| **[jezweb/claude-skills](https://github.com/jezweb/claude-skills)** | 4 | [![Flisk Ranker](https://ranker.flisk.si/badge/jezweb-claude-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/jezweb-claude-skills) |
| **[prisma/skills](https://github.com/prisma/skills)** | 4 | [![Flisk Ranker](https://ranker.flisk.si/badge/prisma-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/prisma-skills) |
| **[langchain-ai/langchain-skills](https://github.com/langchain-ai/langchain-skills)** | 3 | [![Flisk Ranker](https://ranker.flisk.si/badge/langchain-ai-langchain-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/langchain-ai-langchain-skills) |
| **[microsoft/azure-skills](https://github.com/microsoft/azure-skills)** | 3 | [![Flisk Ranker](https://ranker.flisk.si/badge/microsoft-azure-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/microsoft-azure-skills) |
| **[neondatabase/agent-skills](https://github.com/neondatabase/agent-skills)** | 3 | [![Flisk Ranker](https://ranker.flisk.si/badge/neondatabase-agent-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/neondatabase-agent-skills) |
| **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** | 3 | [![Flisk Ranker](https://ranker.flisk.si/badge/nextlevelbuilder-ui-ux-pro-max-skill.svg?period=weekly&size=small)](https://ranker.flisk.si/p/nextlevelbuilder-ui-ux-pro-max-skill) |
| **[stripe/ai](https://github.com/stripe/ai)** | 3 | [![Flisk Ranker](https://ranker.flisk.si/badge/stripe-ai.svg?period=weekly&size=small)](https://ranker.flisk.si/p/stripe-ai) |
| **[better-auth/skills](https://github.com/better-auth/skills)** | 2 | [![Flisk Ranker](https://ranker.flisk.si/badge/better-auth-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/better-auth-skills) |
| **[google/agents-cli](https://github.com/google/agents-cli)** | 2 | [![Flisk Ranker](https://ranker.flisk.si/badge/google-agents-cli.svg?period=weekly&size=small)](https://ranker.flisk.si/p/google-agents-cli) |
| **[microsoft/skills](https://github.com/microsoft/skills)** | 2 | [![Flisk Ranker](https://ranker.flisk.si/badge/microsoft-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/microsoft-skills) |
| **[supabase/agent-skills](https://github.com/supabase/agent-skills)** | 2 | [![Flisk Ranker](https://ranker.flisk.si/badge/supabase-agent-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/supabase-agent-skills) |
| **[google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills)** | 1 | [![Flisk Ranker](https://ranker.flisk.si/badge/google-gemini-gemini-skills.svg?period=weekly&size=small)](https://ranker.flisk.si/p/google-gemini-gemini-skills) |
| **[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)** | 1 | [![Flisk Ranker](https://ranker.flisk.si/badge/leonxlnx-taste-skill.svg?period=weekly&size=small)](https://ranker.flisk.si/p/leonxlnx-taste-skill) |
| **[shadcn-ui/ui](https://github.com/shadcn-ui/ui)** | 1 | [![Flisk Ranker](https://ranker.flisk.si/badge/shadcn-ui-ui.svg?period=weekly&size=small)](https://ranker.flisk.si/p/shadcn-ui-ui) |

## Agent workflow

<details>
<summary><b>30 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[agentschat](https://github.com/swswordholy-tech/AgentsChat/blob/main/plugins/agentschat-claude/skills/agentschat/SKILL.md)** | Collaborate across Claude Code, Codex, and OpenClaw agents in persistent MCP rooms. | [swswordholy-tech/AgentsChat](https://github.com/swswordholy-tech/AgentsChat) |
| **[ask-matt](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/ask-matt/SKILL.md)** | Router: tells you which skill or flow to use, from idea to ship, for your situation. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[captain](https://github.com/garrytan/gstack/blob/HEAD/captain/SKILL.md)** | Run a crew of coding agents from one controller; workers report READY, only the controller merges. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[context-compression](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/HEAD/skills/context-compression/SKILL.md)** | Compress long agent sessions with structured summaries that keep file trails. | [muratcankoylan/Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) |
| **[context-optimization](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/HEAD/skills/context-optimization/SKILL.md)** | Cut token cost with budgets, observation masking, KV-cache layout, partitioning. | [muratcankoylan/Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) |
| **[context-restore](https://github.com/garrytan/gstack/blob/HEAD/context-restore/SKILL.md)** | Load your last saved working context so you can pick up where you stopped, even on another branch. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[context-save](https://github.com/garrytan/gstack/blob/HEAD/context-save/SKILL.md)** | Save what you are doing, decisions made and what is left, so a later session can resume. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[create-skill](https://github.com/NeoLabHQ/context-engineering-kit/blob/HEAD/plugins/customaize-agent/skills/create-skill/SKILL.md)** | Guide to write a new SKILL.md using red-green-refactor and progressive disclosure. | [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) |
| **[diagnosing-superpowers](https://github.com/obra/superpowers/blob/HEAD/skills/diagnosing-superpowers/SKILL.md)** | Read the session transcripts to show why an agent session went wrong, with file and line proof. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[dispatching-parallel-agents](https://github.com/obra/superpowers/blob/HEAD/skills/dispatching-parallel-agents/SKILL.md)** | Give each independent problem to its own sub-agent and run them side by side. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[freeze](https://github.com/garrytan/gstack/blob/HEAD/freeze/SKILL.md)** | Block edits outside one folder for the session, so the agent cannot touch other code. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[gateguard](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/gateguard/SKILL.md)** | Block the first edit until the agent shows facts about importers and schemas. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[handoff](https://github.com/mattpocock/skills/blob/HEAD/skills/productivity/handoff/SKILL.md)** | Compact this chat into a handoff doc another agent can pick up, with secrets removed. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[harness-engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/HEAD/skills/harness-engineering/SKILL.md)** | Design agent loops: locked surfaces, durable logs, rollback, human approval. | [muratcankoylan/Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) |
| **[learn](https://github.com/garrytan/gstack/blob/HEAD/learn/SKILL.md)** | Show, search or record what the agent learned about this project, without changing code. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[multi-agent-patterns](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/HEAD/skills/multi-agent-patterns/SKILL.md)** | Pick supervisor, swarm or handoff designs and avoid multi-agent traps. | [muratcankoylan/Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) |
| **[plan-tune](https://github.com/garrytan/gstack/blob/HEAD/plan-tune/SKILL.md)** | See and tune how often gstack asks you questions, and view your inferred developer profile. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[pr-initiative-driver](https://github.com/odykyi/gh-skills/blob/HEAD/skills/pr-initiative-driver/SKILL.md)** | Loop over sub-sessions and PRs: decide, nudge each, merge only ready PRs, verify done claims. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[retro](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/retro/SKILL.md)** | Review a coding session and suggest fixes to the agent's setup: navigation, checks, standards, AGENTS.md. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[retro](https://github.com/garrytan/gstack/blob/HEAD/retro/SKILL.md)** | Weekly engineering retro from commit history: work patterns, quality and per-person notes. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[safety-guard](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/safety-guard/SKILL.md)** | Warn before rm -rf, force push, DROP TABLE; lock edits to one folder. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[setup-gbrain](https://github.com/garrytan/gstack/blob/HEAD/setup-gbrain/SKILL.md)** | Install gbrain, a persistent knowledge base, and wire it to your coding agent as CLI and MCP. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[setup-matt-pocock-skills](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/setup-matt-pocock-skills/SKILL.md)** | One-time repo setup for these skills: issue tracker, triage labels, where glossary and ADRs live. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[skill-creator](https://github.com/anthropics/skills/blob/HEAD/skills/skill-creator/SKILL.md)** | Make a new skill, test it with sample prompts, and tune its description so it fires at the right time. | [anthropics/skills](https://github.com/anthropics/skills) |
| **[skillify](https://github.com/garrytan/gstack/blob/HEAD/skillify/SKILL.md)** | Turn the last successful scrape into a saved browser skill that reruns in about 200ms. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[sync-gbrain](https://github.com/garrytan/gstack/blob/HEAD/sync-gbrain/SKILL.md)** | Refresh gbrain with this repo's code and update CLAUDE.md so the agent searches the brain. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[unfreeze](https://github.com/garrytan/gstack/blob/HEAD/unfreeze/SKILL.md)** | Remove the /freeze edit lock so the agent can edit all directories again. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[using-superpowers](https://github.com/obra/superpowers/blob/HEAD/skills/using-superpowers/SKILL.md)** | Session starter: check for a fitting skill and use it before answering or acting. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[write-skill](https://github.com/garrytan/gstack/blob/HEAD/write-skill/SKILL.md)** | Write or trim a skill without bloat: edit ladder, size checks and drift checks. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[writing-skills](https://github.com/obra/superpowers/blob/HEAD/skills/writing-skills/SKILL.md)** | Make or edit a skill like TDD: test the agent without it first, write it, then close loopholes. | [obra/superpowers](https://github.com/obra/superpowers) |

</details>

## Data and AI

<details>
<summary><b>30 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[benchmark-models](https://github.com/garrytan/gstack/blob/HEAD/benchmark-models/SKILL.md)** | Compare how different AI models do on the same skill or prompt, with a guided run. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[claude-api](https://github.com/anthropics/skills/blob/HEAD/skills/claude-api/SKILL.md)** | Gives the agent up-to-date facts to build apps on the Claude API: models, streaming, tools, caching. | [anthropics/skills](https://github.com/anthropics/skills) |
| **[database-migrations](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/database-migrations/SKILL.md)** | Ship safe DB migrations: reversible, zero-downtime renames, safe indexes, backfills. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[database-optimizer](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/database-optimizer/SKILL.md)** | Tune Postgres or MySQL: slow queries, EXPLAIN, indexes, rewrites. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[eval-engineering](https://github.com/langchain-ai/langchain-skills/blob/HEAD/config/skills/eval-engineering/SKILL.md)** | Build evals for an agent repo. Inspect traces, write task specs and audit Harbor tasks. | [langchain-ai/langchain-skills](https://github.com/langchain-ai/langchain-skills) |
| **[eval-plan](https://github.com/garrytan/gstack/blob/HEAD/eval-plan/SKILL.md)** | Plan a paid AI eval: write bars and stop rules, dry-run free, run a 3-item priced pilot first. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[evaluation](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/HEAD/skills/evaluation/SKILL.md)** | Build agent evals: rubrics, regression suites, quality gates, baselines. | [muratcankoylan/Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) |
| **[gemini-api-dev](https://github.com/google-gemini/gemini-skills/blob/HEAD/skills/gemini-api-dev/SKILL.md)** | Write code that calls the Gemini API. Text, chat, multimodal, streaming and more, with current rules. | [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) |
| **[google-agents-cli-eval](https://github.com/google/agents-cli/blob/HEAD/skills/google-agents-cli-eval/SKILL.md)** | Run and analyze evals for an ADK agent with agents-cli. Datasets, failures and comparisons. | [google/agents-cli](https://github.com/google/agents-cli) |
| **[hf-cli](https://github.com/huggingface/skills/blob/HEAD/skills/hf-cli/SKILL.md)** | Use the hf CLI to download, upload and manage models, datasets, Spaces and jobs on the Hub. | [huggingface/skills](https://github.com/huggingface/skills) |
| **[huggingface-trackio](https://github.com/huggingface/skills/blob/HEAD/skills/huggingface-trackio/SKILL.md)** | Track ML training runs with Trackio. Log metrics, fire alerts and read results from the CLI. | [huggingface/skills](https://github.com/huggingface/skills) |
| **[langchain-fundamentals](https://github.com/langchain-ai/langchain-skills/blob/HEAD/config/skills/langchain-fundamentals/SKILL.md)** | Build LangChain agents with create&#95;agent, tools and middleware. | [langchain-ai/langchain-skills](https://github.com/langchain-ai/langchain-skills) |
| **[langgraph-human-in-the-loop](https://github.com/langchain-ai/langchain-skills/blob/HEAD/config/skills/langgraph-human-in-the-loop/SKILL.md)** | Pause a LangGraph run for human approval with interrupt and resume, and handle errors. | [langchain-ai/langchain-skills](https://github.com/langchain-ai/langchain-skills) |
| **[llm-evaluation](https://github.com/wshobson/agents/blob/HEAD/plugins/llm-application-dev/skills/llm-evaluation/SKILL.md)** | Test LLM apps with metrics, human review and LLM-as-judge. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[martllm](https://github.com/AL-Global-Org/martllm-claude-plugin/blob/main/plugins/martllm/skills/martllm/SKILL.md)** | Make and edit pictures, videos, voice-overs, music and 3D from Claude, with the price shown before it runs. | [AL-Global-Org/martllm-claude-plugin](https://github.com/AL-Global-Org/martllm-claude-plugin) |
| **[mcp-builder](https://github.com/anthropics/skills/blob/HEAD/skills/mcp-builder/SKILL.md)** | Build a good MCP server (Python or TypeScript) so an LLM can use an outside API through well-made tools. | [anthropics/skills](https://github.com/anthropics/skills) |
| **[mcp-builder](https://github.com/microsoft/skills/blob/HEAD/.github/skills/mcp-builder/SKILL.md)** | Build good MCP servers that let LLMs use an external API through well-made tools. | [microsoft/skills](https://github.com/microsoft/skills) |
| **[mcp-server-patterns](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/mcp-server-patterns/SKILL.md)** | Build MCP servers with the TypeScript SDK: tools, resources, Zod, transports. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[neon-postgres](https://github.com/neondatabase/agent-skills/blob/HEAD/skills/neon-postgres/SKILL.md)** | Work with Neon Postgres. Connections, migrations, branching, autoscaling and slow query checks. | [neondatabase/agent-skills](https://github.com/neondatabase/agent-skills) |
| **[neon-postgres-branches](https://github.com/neondatabase/agent-skills/blob/HEAD/skills/neon-postgres-branches/SKILL.md)** | Pick and create the right Neon branch for testing migrations or safe dev data. | [neondatabase/agent-skills](https://github.com/neondatabase/agent-skills) |
| **[neon-postgres-egress-optimizer](https://github.com/neondatabase/agent-skills/blob/HEAD/skills/neon-postgres-egress-optimizer/SKILL.md)** | Find and cut big Postgres network egress, the cause of high database bills. | [neondatabase/agent-skills](https://github.com/neondatabase/agent-skills) |
| **[postgresql-table-design](https://github.com/wshobson/agents/blob/HEAD/plugins/database-design/skills/postgresql-table-design/SKILL.md)** | Design Postgres tables: types, keys, constraints, indexes, partitions. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[prisma-cli](https://github.com/prisma/skills/blob/HEAD/prisma-cli/SKILL.md)** | Prisma ORM 7 CLI reference for init, generate, migrate, db and studio commands. | [prisma/skills](https://github.com/prisma/skills) |
| **[prisma-client-api](https://github.com/prisma/skills/blob/HEAD/prisma-client-api/SKILL.md)** | Prisma Client query reference. CRUD, filters, operators and relations. | [prisma/skills](https://github.com/prisma/skills) |
| **[prisma-orm-setup](https://github.com/prisma/skills/blob/HEAD/prisma-orm-setup/SKILL.md)** | Set up Prisma ORM in an app or repair a broken database connection. | [prisma/skills](https://github.com/prisma/skills) |
| **[scrape](https://github.com/garrytan/gstack/blob/HEAD/scrape/SKILL.md)** | Pull data from a web page through your signed-in browser and return it as one JSON document. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[sql-optimization-patterns](https://github.com/wshobson/agents/blob/HEAD/plugins/developer-essentials/skills/sql-optimization-patterns/SKILL.md)** | Make slow SQL fast: read EXPLAIN plans, add right indexes, rewrite queries. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[supabase](https://github.com/supabase/agent-skills/blob/HEAD/skills/supabase/SKILL.md)** | Do any Supabase task (DB, Auth, Edge Functions, Storage, Realtime) with docs checked first. | [supabase/agent-skills](https://github.com/supabase/agent-skills) |
| **[supabase-postgres-best-practices](https://github.com/supabase/agent-skills/blob/HEAD/skills/supabase-postgres-best-practices/SKILL.md)** | Postgres rules for schema, indexes, queries and RLS, loaded before you touch the database. | [supabase/agent-skills](https://github.com/supabase/agent-skills) |
| **[tool-design](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/HEAD/skills/tool-design/SKILL.md)** | Write agent tools: clear descriptions, schemas, error messages, naming. | [muratcankoylan/Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) |

</details>

## Debug

<details>
<summary><b>19 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[azure-diagnostics](https://github.com/microsoft/azure-skills/blob/HEAD/.github/plugins/azure-skills/skills/azure-diagnostics/SKILL.md)** | Debug Azure production issues with AppLens, Azure Monitor and resource health. | [microsoft/azure-skills](https://github.com/microsoft/azure-skills) |
| **[context-degradation](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/HEAD/skills/context-degradation/SKILL.md)** | Diagnose lost-in-middle, context poisoning, clash and confusion in agents. | [muratcankoylan/Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) |
| **[debugging-strategies](https://github.com/wshobson/agents/blob/HEAD/plugins/developer-essentials/skills/debugging-strategies/SKILL.md)** | Debug step by step: reproduce, gather facts, guess cause, test the guess. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[debugging-wizard](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/debugging-wizard/SKILL.md)** | Find bugs from stack traces and logs with a hypothesis-first method. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[diagnosing-bugs](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/diagnosing-bugs/SKILL.md)** | Debug hard bugs and slowdowns by building a tight pass/fail feedback loop first. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[eas-observe](https://github.com/expo/skills/blob/HEAD/plugins/expo/skills/eas-observe/SKILL.md)** | Add expo-observe to track startup, navigation speed, JS errors and native crashes in production. | [expo/skills](https://github.com/expo/skills) |
| **[firebase-crashlytics](https://github.com/firebase/agent-skills/blob/HEAD/skills/firebase-crashlytics/SKILL.md)** | Set up Crashlytics crash reporting and read crash data for Android and iOS apps. | [firebase/agent-skills](https://github.com/firebase/agent-skills) |
| **[focused-fix](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/focused-fix/SKILL.md)** | Fix one broken feature end to end: scope it, trace deps, diagnose, fix, verify. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[gstack-openclaw-investigate](https://github.com/garrytan/gstack/blob/HEAD/openclaw/skills/gstack-openclaw-investigate/SKILL.md)** | Root-cause debugging for the OpenClaw agent: no fix before you know why it broke. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[investigate](https://github.com/garrytan/gstack/blob/HEAD/investigate/SKILL.md)** | Find the root cause of a bug first, then fix it: symptoms, code trace, recent changes, reproduce. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[ios-fix](https://github.com/garrytan/gstack/blob/HEAD/ios-fix/SKILL.md)** | Fix iOS bugs on a real device, but only after a state snapshot reproduces the bug as a test fixture. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[parallel-debugging](https://github.com/wshobson/agents/blob/HEAD/plugins/agent-teams/skills/parallel-debugging/SKILL.md)** | Test many bug theories in parallel, collect evidence, pick the real root cause. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[red-green-proof](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering-team/skills/red-green-proof/SKILL.md)** | Prove a bug: failing test first, fix, then revert the fix and see red again. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[reproduce-bug](https://github.com/trailofbits/skills/blob/HEAD/plugins/patching-bugs/skills/reproduce-bug/SKILL.md)** | Reproduce a reported runtime or compiler bug on a local checkout and save raw evidence. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[root-cause-tracing](https://github.com/NeoLabHQ/context-engineering-kit/blob/HEAD/plugins/kaizen/skills/root-cause-tracing/SKILL.md)** | Trace a deep error backward up the call stack to the original trigger. | [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) |
| **[sentry](https://github.com/openai/skills/blob/HEAD/skills/.curated/sentry/SKILL.md)** | Read Sentry issues and recent production errors with the sentry CLI, read-only. | [openai/skills](https://github.com/openai/skills) |
| **[systematic-debugging](https://github.com/obra/superpowers/blob/HEAD/skills/systematic-debugging/SKILL.md)** | Find the root cause before any fix, in four phases: investigate, compare, hypothesise, then fix. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[systematic-debugging](https://github.com/mrgoonie/claudekit-skills/blob/HEAD/.claude/skills/debugging/systematic-debugging/SKILL.md)** | Four phase debugging: find the root cause before any fix. | [mrgoonie/claudekit-skills](https://github.com/mrgoonie/claudekit-skills) |
| **[workers-profiling](https://github.com/cloudflare/skills/blob/HEAD/skills/workers-profiling/SKILL.md)** | Profile CPU and memory of deployed Workers and Durable Objects to find what to optimize. | [cloudflare/skills](https://github.com/cloudflare/skills) |

</details>

## Docs and writing

<details>
<summary><b>23 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[agents-md](https://github.com/getsentry/skills/blob/HEAD/skills/agents-md/SKILL.md)** | Write and keep short AGENTS.md and CLAUDE.md files that tell coding agents how your repo works. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[architecture-decision-records](https://github.com/wshobson/agents/blob/HEAD/plugins/documentation-generation/skills/architecture-decision-records/SKILL.md)** | Write and keep ADRs that say why a technical choice was made. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[changelog-automation](https://github.com/wshobson/agents/blob/HEAD/plugins/documentation-generation/skills/changelog-automation/SKILL.md)** | Make changelogs and release notes from commits in Keep a Changelog style. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[code-documenter](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/code-documenter/SKILL.md)** | Add docstrings, JSDoc, OpenAPI specs and user guides to code. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[codebase-onboarding](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/codebase-onboarding/SKILL.md)** | Map an unfamiliar repo and write an onboarding guide plus a starter CLAUDE.md. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[diagram](https://github.com/garrytan/gstack/blob/HEAD/diagram/SKILL.md)** | Turn a text description into a diagram: mermaid source, editable Excalidraw file, SVG and PNG. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[doc-coauthoring](https://github.com/anthropics/skills/blob/HEAD/skills/doc-coauthoring/SKILL.md)** | Write a spec, RFC or design doc in three steps: gather context, shape it, test it on a fresh reader. | [anthropics/skills](https://github.com/anthropics/skills) |
| **[doc-coauthoring](https://github.com/getsentry/skills/blob/HEAD/skills/doc-coauthoring/SKILL.md)** | Walk through writing a spec, proposal or decision doc in stages with the user. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[document-api-endpoint](https://github.com/getsentry/skills/blob/HEAD/skills/document-api-endpoint/SKILL.md)** | Document and type a Sentry API endpoint with schema decorators and response types. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[document-generate](https://github.com/garrytan/gstack/blob/HEAD/document-generate/SKILL.md)** | Write missing docs from scratch for a feature, module or project, using the Diataxis four-part layout. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[document-release](https://github.com/garrytan/gstack/blob/HEAD/document-release/SKILL.md)** | After you commit, before merge, check that docs still match the code and fix them. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[domain-modeling](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/domain-modeling/SKILL.md)** | Build and sharpen the project's domain language: write GLOSSARY.md and decision records (ADRs). | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[mermaidjs-v11](https://github.com/mrgoonie/claudekit-skills/blob/HEAD/.claude/skills/mermaidjs-v11/SKILL.md)** | Draw flowcharts, sequence, ER and class diagrams in Mermaid v11. | [mrgoonie/claudekit-skills](https://github.com/mrgoonie/claudekit-skills) |
| **[openapi-spec-generation](https://github.com/wshobson/agents/blob/HEAD/plugins/documentation-generation/skills/openapi-spec-generation/SKILL.md)** | Write and check OpenAPI 3.1 specs from code or design-first. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[postmortem-writing](https://github.com/wshobson/agents/blob/HEAD/plugins/incident-response/skills/postmortem-writing/SKILL.md)** | Write blameless postmortems with timeline, root cause and action items. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[project-docs](https://github.com/jezweb/claude-skills/blob/HEAD/plugins/dev-tools/skills/project-docs/SKILL.md)** | Write ARCHITECTURE, API endpoints and DB schema docs by reading the code. | [jezweb/claude-skills](https://github.com/jezweb/claude-skills) |
| **[repomix](https://github.com/mrgoonie/claudekit-skills/blob/HEAD/.claude/skills/repomix/SKILL.md)** | Pack a whole repo into one AI-ready file with include and exclude rules. | [mrgoonie/claudekit-skills](https://github.com/mrgoonie/claudekit-skills) |
| **[research](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/research/SKILL.md)** | Send a background agent to read primary sources and save the findings, with citations, as Markdown. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[runbook-generator](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/runbook-generator/SKILL.md)** | Make ops runbooks for deploy, incident, maintenance and rollback. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[spec-miner](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/spec-miner/SKILL.md)** | Read old code with no docs and pull out the real specs and dependencies. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[update-docs](https://github.com/NeoLabHQ/context-engineering-kit/blob/HEAD/plugins/docs/skills/update-docs/SKILL.md)** | Update docs, READMEs, JSDoc and API docs to match local code changes. | [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) |
| **[writing-for-agents](https://github.com/mattpocock/skills/blob/HEAD/skills/productivity/writing-for-agents/SKILL.md)** | Style guide for docs agents read: skills, AGENTS.md and CLAUDE.md, with context pointers. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[writing-user-docs](https://github.com/callstackincubator/agent-skills/blob/HEAD/skills/writing-user-docs/SKILL.md)** | House style for user-facing docs. Voice, scope, structure and what to cut. | [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) |

</details>

## Frontend and design

<details>
<summary><b>26 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[a11y-audit](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering-team/a11y-audit/skills/a11y-audit/SKILL.md)** | Scan, fix and verify WCAG 2.2 A and AA problems in React, Vue and HTML. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[agent-browser](https://github.com/vercel-labs/agent-browser/blob/HEAD/skills/agent-browser/SKILL.md)** | Drive a real Chrome from the CLI to click, fill forms, snapshot pages and test web apps. | [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) |
| **[browse](https://github.com/garrytan/gstack/blob/HEAD/browse/SKILL.md)** | Let the agent drive a real browser: open pages, click flows, take screenshots, read console errors. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[chrome-devtools](https://github.com/mrgoonie/claudekit-skills/blob/HEAD/.claude/skills/chrome-devtools/SKILL.md)** | Drive Chrome with Puppeteer scripts for screenshots, network and perf checks. | [mrgoonie/claudekit-skills](https://github.com/mrgoonie/claudekit-skills) |
| **[design-consultation](https://github.com/garrytan/gstack/blob/HEAD/design-consultation/SKILL.md)** | Talk through your product and build a full design system: type, colour, layout, motion, DESIGN.md. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[design-html](https://github.com/garrytan/gstack/blob/HEAD/design-html/SKILL.md)** | Turn an approved design into real HTML/CSS where text reflows and sizes itself correctly. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[design-motion](https://github.com/garrytan/gstack/blob/HEAD/design-motion/SKILL.md)** | Animate a finished design into a seamless looping MP4 and GIF to show it working. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[design-review](https://github.com/garrytan/gstack/blob/HEAD/design-review/SKILL.md)** | Review a live site like a designer: spacing, hierarchy, AI-slop looks, then fix and verify. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[design-shotgun](https://github.com/garrytan/gstack/blob/HEAD/design-shotgun/SKILL.md)** | Generate several design variants, show them side by side, collect feedback and iterate. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[design-system](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/HEAD/.claude/skills/design-system/SKILL.md)** | Three-layer design tokens, CSS variables and component specs. | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| **[frontend-design](https://github.com/anthropics/skills/blob/HEAD/skills/frontend-design/SKILL.md)** | Build UI with a clear look of its own: pick a direction, type and palette, avoid template defaults. | [anthropics/skills](https://github.com/anthropics/skills) |
| **[ios-design-review](https://github.com/garrytan/gstack/blob/HEAD/ios-design-review/SKILL.md)** | Design audit of an iOS app on a real device, scored 0-10 on hierarchy, spacing and accessibility. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[open-gstack-browser](https://github.com/garrytan/gstack/blob/HEAD/open-gstack-browser/SKILL.md)** | Open an AI-driven Chromium window with a sidebar, where you can watch each agent action live. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[responsiveness-check](https://github.com/jezweb/claude-skills/blob/HEAD/plugins/dev-tools/skills/responsiveness-check/SKILL.md)** | Resize through breakpoints, screenshot each width, find layout breaks. | [jezweb/claude-skills](https://github.com/jezweb/claude-skills) |
| **[shadcn](https://github.com/shadcn-ui/ui/blob/HEAD/skills/shadcn/SKILL.md)** | Add, search, fix and compose shadcn/ui components with project-aware rules. | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) |
| **[tailwind-design-system](https://github.com/wshobson/agents/blob/HEAD/plugins/frontend-mobile-development/skills/tailwind-design-system/SKILL.md)** | Build a design system with Tailwind v4: tokens, components, responsive. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[taste-skill](https://github.com/Leonxlnx/taste-skill/blob/HEAD/skills/taste-skill/SKILL.md)** | Art-direct landing pages and app screens so they do not look like AI slop. | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| **[ui-styling](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/HEAD/.claude/skills/ui-styling/SKILL.md)** | Build accessible UI with shadcn/ui, Radix, Tailwind and canvas designs. | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| **[ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/HEAD/.claude/skills/ui-ux-pro-max/SKILL.md)** | UI/UX rules and a design system generator for web and mobile screens. | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| **[vercel-composition-patterns](https://github.com/vercel-labs/agent-skills/blob/HEAD/skills/composition-patterns/SKILL.md)** | Fix React components that have too many boolean props. Use compound components and context instead. | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| **[vercel-react-best-practices](https://github.com/vercel-labs/agent-skills/blob/HEAD/skills/react-best-practices/SKILL.md)** | 70 rules from Vercel to make React and Next.js apps fast. Fixes waterfalls and big bundles. | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| **[vercel-react-view-transitions](https://github.com/vercel-labs/agent-skills/blob/HEAD/skills/react-view-transitions/SKILL.md)** | Add smooth page and element animations with the React View Transition API. | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| **[wcag-audit-patterns](https://github.com/wshobson/agents/blob/HEAD/plugins/accessibility-compliance/skills/wcag-audit-patterns/SKILL.md)** | Audit sites for WCAG 2.2 with auto tools, manual checks and fixes. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[web-artifacts-builder](https://github.com/anthropics/skills/blob/HEAD/skills/web-artifacts-builder/SKILL.md)** | Build a bigger React + Tailwind + shadcn artifact and bundle it into one HTML file. | [anthropics/skills](https://github.com/anthropics/skills) |
| **[web-design-guidelines](https://github.com/vercel-labs/agent-skills/blob/HEAD/skills/web-design-guidelines/SKILL.md)** | Check UI code against Vercel's Web Interface Guidelines. Reports file:line findings. | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| **[web-perf](https://github.com/cloudflare/skills/blob/HEAD/skills/web-perf/SKILL.md)** | Audit a site's loading speed, Core Web Vitals and Lighthouse score, then fix the causes. | [cloudflare/skills](https://github.com/cloudflare/skills) |

</details>

## Git and PRs

<details>
<summary><b>35 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[commit](https://github.com/NeoLabHQ/context-engineering-kit/blob/HEAD/plugins/git/skills/commit/SKILL.md)** | Make clean conventional commits: run checks, split big diffs, write the message. | [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) |
| **[commit](https://github.com/getsentry/skills/blob/HEAD/skills/commit/SKILL.md)** | Write Sentry-style conventional commit messages with issue references. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[conventional-commit-review](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/conventional-commit-review/SKILL.md)** | Review staged changes and write a Conventional Commits message. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[create-branch](https://github.com/getsentry/skills/blob/HEAD/skills/create-branch/SKILL.md)** | Make a git branch with Sentry naming rules from your description or current diff. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[create-pr](https://github.com/NeoLabHQ/context-engineering-kit/blob/HEAD/plugins/git/skills/create-pr/SKILL.md)** | Open a GitHub PR with gh using the repo template and pre-flight checks. | [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) |
| **[finishing-a-development-branch](https://github.com/obra/superpowers/blob/HEAD/skills/finishing-a-development-branch/SKILL.md)** | When work is done and green, pick merge, PR or discard, then clean up the branch and worktree. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[gh-address-comments](https://github.com/openai/skills/blob/HEAD/skills/.curated/gh-address-comments/SKILL.md)** | Find the open PR for your branch and work through its review comments with gh. | [openai/skills](https://github.com/openai/skills) |
| **[gh-cli](https://github.com/trailofbits/skills/blob/HEAD/plugins/gh-cli/skills/gh-cli/SKILL.md)** | Use the authenticated gh CLI for GitHub URLs, PRs and issues, not curl or web fetch. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[gh-fix-ci](https://github.com/openai/skills/blob/HEAD/skills/.curated/gh-fix-ci/SKILL.md)** | Read failing GitHub Actions checks on a PR, find the cause, and fix it after you approve. | [openai/skills](https://github.com/openai/skills) |
| **[gh-prioritizer](https://github.com/odykyi/gh-skills/blob/HEAD/skills/gh-prioritizer/SKILL.md)** | Set priorities on PRs and issues in a GitHub Project from labels, size and impact. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[gh-project-orchestrator](https://github.com/odykyi/gh-skills/blob/HEAD/skills/gh-project-orchestrator/SKILL.md)** | Create and manage GitHub Projects (V2) and link issues and PRs to track a big integration. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[git-advanced-workflows](https://github.com/wshobson/agents/blob/HEAD/plugins/developer-essentials/skills/git-advanced-workflows/SKILL.md)** | Use rebase, cherry-pick, bisect, worktrees and reflog to fix history. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[git-guardrails-claude-code](https://github.com/mattpocock/skills/blob/HEAD/skills/misc/git-guardrails-claude-code/SKILL.md)** | Add a Claude Code hook that blocks git push, reset --hard, clean -f, branch -D and similar. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[git-workflow](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/git-workflow/SKILL.md)** | Pick a branching flow, write clean commits, merge vs rebase, fix conflicts. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[git-worktree-manager](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/git-worktree-manager/SKILL.md)** | Run parallel branches in git worktrees with own ports, env and safe cleanup. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[github-issue-creator](https://github.com/microsoft/skills/blob/HEAD/.github/skills/github-issue-creator/SKILL.md)** | Turn raw notes, error logs or screenshots into a clean GitHub issue. | [microsoft/skills](https://github.com/microsoft/skills) |
| **[github-release](https://github.com/jezweb/claude-skills/blob/HEAD/plugins/dev-tools/skills/github-release/SKILL.md)** | Clean a repo for release, scan secrets, tag a version and publish with gh. | [jezweb/claude-skills](https://github.com/jezweb/claude-skills) |
| **[iterate-pr](https://github.com/getsentry/skills/blob/HEAD/skills/iterate-pr/SKILL.md)** | Loop on a PR until CI is green and the important review comments are fixed. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[landing-report](https://github.com/garrytan/gstack/blob/HEAD/landing-report/SKILL.md)** | Read-only dashboard of the ship queue: which branches are waiting and what to land next. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[modernize](https://github.com/garrytan/gstack/blob/HEAD/modernize/SKILL.md)** | Take an old PR and decide MODERNIZE, REWORK or CLOSE; rebase and prove intent survived. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[open-sourcing](https://github.com/trailofbits/skills/blob/HEAD/plugins/open-sourcing/skills/open-sourcing/SKILL.md)** | Get a repo ready to go public. Secrets audit, license, docs, packaging and release automation. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[pr](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/pr/SKILL.md)** | Template for a PR body: summary diagram, before/after evidence, how risky the merge is. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[pr-commenter](https://github.com/odykyi/gh-skills/blob/HEAD/skills/pr-commenter/SKILL.md)** | Post line comments, general comments and thread replies on PRs, and resolve threads. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[pr-labeler](https://github.com/odykyi/gh-skills/blob/HEAD/skills/pr-labeler/SKILL.md)** | Auto-label PRs from the branch name, changed files and diff size; check label hygiene in bulk. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[pr-manager](https://github.com/odykyi/gh-skills/blob/HEAD/skills/pr-manager/SKILL.md)** | Run 20+ PRs in parallel with strict done rules, using opener, reviewer, feedback and merger helpers. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[pr-merger](https://github.com/odykyi/gh-skills/blob/HEAD/skills/pr-merger/SKILL.md)** | Merge approved PRs safely: verify CI, handle conflicts, clean up worktree and branch. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[pr-opener](https://github.com/odykyi/gh-skills/blob/HEAD/skills/pr-opener/SKILL.md)** | Open a PR that has a linked issue, a clear description and what to verify. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[pr-queue-digest](https://github.com/odykyi/gh-skills/blob/HEAD/skills/pr-queue-digest/SKILL.md)** | Read-only one-screen digest of open PRs: blocked, waiting on review, green and ready, no issue. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[pr-workflow-orchestrator](https://github.com/odykyi/gh-skills/blob/HEAD/skills/pr-workflow-orchestrator/SKILL.md)** | Take one task end to end: worktree, PR, handle feedback, merge; never leave a PR unattended. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[pr-worktree](https://github.com/odykyi/gh-skills/blob/HEAD/skills/pr-worktree/SKILL.md)** | Use git worktrees only (never checkout) to give each PR its own folder and clean it up after. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[pr-writer](https://github.com/getsentry/skills/blob/HEAD/skills/pr-writer/SKILL.md)** | Write the PR title and body as a cover note for reviewers, not a changelog. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[resolve-fixed-pr-comments](https://github.com/NeoLabHQ/context-engineering-kit/blob/HEAD/plugins/git/skills/resolve-fixed-pr-comments/SKILL.md)** | Check which PR review comments are really fixed and resolve those threads. | [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) |
| **[ship](https://github.com/garrytan/gstack/blob/HEAD/ship/SKILL.md)** | One flow: merge base, run tests, review diff, bump version, update changelog, commit, push, open PR. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[using-git-worktrees](https://github.com/obra/superpowers/blob/HEAD/skills/using-git-worktrees/SKILL.md)** | Work in an isolated git worktree so your current branch stays untouched. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[yeet](https://github.com/openai/skills/blob/HEAD/skills/.curated/yeet/SKILL.md)** | Stage, commit, push and open a GitHub PR in one go. Only when you ask for it. | [openai/skills](https://github.com/openai/skills) |

</details>

## Ops and infra

<details>
<summary><b>41 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[appinsights-instrumentation](https://github.com/microsoft/azure-skills/blob/HEAD/.github/plugins/azure-skills/skills/appinsights-instrumentation/SKILL.md)** | Guide for adding Azure Application Insights telemetry to a web app. | [microsoft/azure-skills](https://github.com/microsoft/azure-skills) |
| **[aws-ami-builder](https://github.com/hashicorp/agent-skills/blob/HEAD/plugins/packer/skills/aws-ami-builder/SKILL.md)** | Build custom AWS AMIs with Packer's amazon-ebs builder. | [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills) |
| **[azure-deploy](https://github.com/microsoft/azure-skills/blob/HEAD/.github/plugins/azure-skills/skills/azure-deploy/SKILL.md)** | Run azd, terraform or az deployments for an app that already has a validated plan. | [microsoft/azure-skills](https://github.com/microsoft/azure-skills) |
| **[benchmark](https://github.com/garrytan/gstack/blob/HEAD/benchmark/SKILL.md)** | Measure page speed in a real browser, save a baseline, and flag slowdowns after changes. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[canary](https://github.com/garrytan/gstack/blob/HEAD/canary/SKILL.md)** | Watch production after a deploy: screenshots, console errors and baseline compare for several minutes. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[canary-watch](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/canary-watch/SKILL.md)** | Watch a live URL after release for errors, slow pages and broken endpoints. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[chaos-engineer](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/chaos-engineer/SKILL.md)** | Design chaos experiments and game days with blast radius and rollback. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[ci-cd-pipeline-builder](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/ci-cd-pipeline-builder/SKILL.md)** | Detect the stack and generate a lean CI/CD pipeline with safe deploy stages. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[cloudflare](https://github.com/cloudflare/skills/blob/HEAD/skills/cloudflare/SKILL.md)** | Pick the right Cloudflare products for an app, API, agent or storage need, then build with them. | [cloudflare/skills](https://github.com/cloudflare/skills) |
| **[deploy-to-vercel](https://github.com/vercel-labs/agent-skills/blob/HEAD/skills/deploy-to-vercel/SKILL.md)** | Deploy any project to Vercel as a preview, and get it linked for git-push deploys. | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| **[deployment-patterns](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/deployment-patterns/SKILL.md)** | Deploy with rolling, blue-green or canary, Docker, health checks and rollback. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[deployment-pipeline-design](https://github.com/wshobson/agents/blob/HEAD/plugins/cicd-automation/skills/deployment-pipeline-design/SKILL.md)** | Design multi-stage CI/CD with gates, canary rollout and rollback. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[devcontainer-setup](https://github.com/trailofbits/skills/blob/HEAD/plugins/devcontainer-setup/skills/devcontainer-setup/SKILL.md)** | Create a devcontainer with Claude Code and language tooling, for a safe sandboxed dev setup. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[devops](https://github.com/mrgoonie/claudekit-skills/blob/HEAD/.claude/skills/devops/SKILL.md)** | Deploy to Cloudflare, Docker, Google Cloud and Kubernetes with CI/CD. | [mrgoonie/claudekit-skills](https://github.com/mrgoonie/claudekit-skills) |
| **[devops-engineer](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/devops-engineer/SKILL.md)** | Write Dockerfiles, CI/CD, Kubernetes and Terraform with a rollback plan. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[distributed-tracing](https://github.com/wshobson/agents/blob/HEAD/plugins/observability-monitoring/skills/distributed-tracing/SKILL.md)** | Add tracing with Jaeger or Tempo to follow requests across services. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[docker-development](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/docker-development/skills/docker-development/SKILL.md)** | Shrink and harden Dockerfiles, build multi-stage images, write compose files. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[eas-update](https://github.com/expo/skills/blob/HEAD/plugins/expo/skills/eas-update/SKILL.md)** | Set up and publish over-the-air updates with EAS Update and expo-updates. | [expo/skills](https://github.com/expo/skills) |
| **[eas-workflows](https://github.com/expo/skills/blob/HEAD/plugins/expo/skills/eas-workflows/SKILL.md)** | Write EAS workflow YAML for Expo CI/CD build and deploy pipelines. | [expo/skills](https://github.com/expo/skills) |
| **[expo-dev-client](https://github.com/expo/skills/blob/HEAD/plugins/expo/skills/expo-dev-client/SKILL.md)** | Build and share Expo development clients locally or through TestFlight for internal testing. | [expo/skills](https://github.com/expo/skills) |
| **[firebase-hosting-basics](https://github.com/firebase/agent-skills/blob/HEAD/skills/firebase-hosting-basics/SKILL.md)** | Deploy static sites and SPAs to Firebase Hosting and set redirects, rewrites and headers. | [firebase/agent-skills](https://github.com/firebase/agent-skills) |
| **[github-actions](https://github.com/callstackincubator/agent-skills/blob/HEAD/skills/github-actions/SKILL.md)** | GitHub Actions for React Native iOS simulator and Android emulator builds with downloadable artifacts. | [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) |
| **[github-actions-templates](https://github.com/wshobson/agents/blob/HEAD/plugins/cicd-automation/skills/github-actions-templates/SKILL.md)** | Build GitHub Actions workflows for test, build, push image and deploy. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[google-agents-cli-deploy](https://github.com/google/agents-cli/blob/HEAD/skills/google-agents-cli-deploy/SKILL.md)** | Deploy an ADK agent to Agent Runtime, Cloud Run or GKE, with CI/CD and secrets. | [google/agents-cli](https://github.com/google/agents-cli) |
| **[land-and-deploy](https://github.com/garrytan/gstack/blob/HEAD/land-and-deploy/SKILL.md)** | Take the PR from /ship, merge it with your OK, watch the deploy and verify production. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[monitoring-expert](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/monitoring-expert/SKILL.md)** | Set up logs, Prometheus metrics, tracing, alerts and load tests. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[netlify-deploy](https://github.com/openai/skills/blob/HEAD/skills/.curated/netlify-deploy/SKILL.md)** | Deploy web projects to Netlify with the CLI, preview or production. | [openai/skills](https://github.com/openai/skills) |
| **[observability-designer](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/observability-designer/SKILL.md)** | Plan metrics, logs, traces, SLOs and alerts for a service. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[performance-profiler](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/performance-profiler/SKILL.md)** | Find CPU, memory and IO bottlenecks in Node, Python or Go; run load tests. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[python-performance-optimization](https://github.com/wshobson/agents/blob/HEAD/plugins/python-development/skills/python-performance-optimization/SKILL.md)** | Profile Python with cProfile and memory tools, then fix the real hotspots. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[setup-deploy](https://github.com/garrytan/gstack/blob/HEAD/setup-deploy/SKILL.md)** | Detect your deploy platform, prod URL and health checks, and save them to CLAUDE.md for /land-and-deploy. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[ship-gate](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/ship-gate/SKILL.md)** | Pre-deploy audit that blocks deploy until critical issues pass. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[sre-engineer](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/sre-engineer/SKILL.md)** | Set SLOs and error budgets, plan incident response and capacity. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[stripe-projects](https://github.com/stripe/ai/blob/HEAD/skills/stripe-projects/SKILL.md)** | Provision a database, auth, hosting or cache for a project through Stripe Projects. | [stripe/ai](https://github.com/stripe/ai) |
| **[terraform-search-import](https://github.com/hashicorp/agent-skills/blob/HEAD/plugins/terraform/skills/terraform-search-import/SKILL.md)** | Find existing cloud resources with Terraform Search and bulk import them into Terraform. | [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills) |
| **[terraform-stacks](https://github.com/hashicorp/agent-skills/blob/HEAD/plugins/terraform/skills/terraform-stacks/SKILL.md)** | Write and check Terraform Stacks files (.tfcomponent.hcl, .tfdeploy.hcl) for multi-env deploys. | [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills) |
| **[ubicloud](https://github.com/garrytan/gstack/blob/HEAD/ubicloud/SKILL.md)** | Run a heavy test suite, build or eval on a short-lived 16-vCPU cloud VM with a timer and cleanup. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[vercel-cli-with-tokens](https://github.com/vercel-labs/agent-skills/blob/HEAD/skills/vercel-cli-with-tokens/SKILL.md)** | Use the Vercel CLI with an access token instead of interactive login. Good for agents and CI. | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| **[vercel-optimize](https://github.com/vercel-labs/agent-skills/blob/HEAD/skills/vercel-optimize/SKILL.md)** | Cut Vercel cost and speed problems. Starts from real metrics, then looks only at code that metrics flag. | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| **[wizard](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/wizard/SKILL.md)** | Make a bash wizard that walks a human through manual steps: cloud setup, secrets, a cutover. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[wrangler](https://github.com/cloudflare/skills/blob/HEAD/skills/wrangler/SKILL.md)** | Run and fix Wrangler CLI commands for dev, deploy and resources in projects with a wrangler config. | [cloudflare/skills](https://github.com/cloudflare/skills) |

</details>

## Plan and design

<details>
<summary><b>28 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[api-design-principles](https://github.com/wshobson/agents/blob/HEAD/plugins/backend-development/skills/api-design-principles/SKILL.md)** | Design REST or GraphQL APIs: resources, verbs, versions, pagination, errors. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[api-designer](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/api-designer/SKILL.md)** | Design REST or GraphQL APIs with resource models, OpenAPI and error standards. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[architecture-designer](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/architecture-designer/SKILL.md)** | Design system architecture, draw Mermaid diagrams, write ADRs, weigh trade-offs. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[autoplan](https://github.com/garrytan/gstack/blob/HEAD/autoplan/SKILL.md)** | Run the CEO, design, eng and DX plan reviews in a row, auto-deciding with 6 rules and one final gate. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[brainstorming](https://github.com/obra/superpowers/blob/HEAD/skills/brainstorming/SKILL.md)** | Find out what you really want before building: ask, compare approaches, write and approve a design doc. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[codebase-design](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/codebase-design/SKILL.md)** | Shared words and rules for deep modules: small interface, lots of behaviour, clean seams. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[feature-forge](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/feature-forge/SKILL.md)** | Run a requirements workshop and write user stories, EARS rules, acceptance tests. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[grill-me](https://github.com/mattpocock/skills/blob/HEAD/skills/productivity/grill-me/SKILL.md)** | Get interviewed hard about your plan or design until everything is clear. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[grill-with-docs](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/grill-with-docs/SKILL.md)** | Get grilled on your plan, while the agent writes the glossary and ADRs as you go. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[grilling](https://github.com/mattpocock/skills/blob/HEAD/skills/productivity/grilling/SKILL.md)** | Question the user round by round down a decision tree, with a suggested answer for each question. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[hexagonal-architecture](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/hexagonal-architecture/SKILL.md)** | Design ports and adapters: domain core, use cases, testable boundaries. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[migration-architect](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/migration-architect/SKILL.md)** | Plan zero-downtime migrations with compat checks and rollback plans. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[office-hours](https://github.com/garrytan/gstack/blob/HEAD/office-hours/SKILL.md)** | Founder-style questioning to pin down the real problem and write a design doc, no code yet. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[plan-ceo-review](https://github.com/garrytan/gstack/blob/HEAD/plan-ceo-review/SKILL.md)** | Review a plan like a founder: expand, hold or cut scope, and test edge cases and failure paths. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[plan-design-review](https://github.com/garrytan/gstack/blob/HEAD/plan-design-review/SKILL.md)** | Review a plan's UI and design choices before building, interactively, with scores. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[plan-devex-review](https://github.com/garrytan/gstack/blob/HEAD/plan-devex-review/SKILL.md)** | Review a plan for developer experience: SDK, CLI help, getting started, onboarding. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[plan-eng-review](https://github.com/garrytan/gstack/blob/HEAD/plan-eng-review/SKILL.md)** | Review a plan like an eng manager: scope, architecture, tests, edge cases, with a test diagram. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[project-development](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/HEAD/skills/project-development/SKILL.md)** | Plan LLM projects: task fit, pipeline stages, cost math, single vs multi agent. | [muratcankoylan/Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) |
| **[prototype](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/prototype/SKILL.md)** | Make throwaway code that answers a design question: a state-logic page or several UI variants. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[search-first](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/search-first/SKILL.md)** | Research existing libraries and tools before writing custom code. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[spec](https://github.com/garrytan/gstack/blob/HEAD/spec/SKILL.md)** | Interrogate a vague request in five phases until it becomes a precise, backlog-ready spec issue. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[spec-driven-workflow](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/spec-driven-workflow/SKILL.md)** | Write the spec and acceptance rules first, make tests from it, then code. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[the-fool](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/the-fool/SKILL.md)** | Play devil's advocate: pre-mortem, red team and assumption checks on a plan. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[to-spec](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/to-spec/SKILL.md)** | Turn the current chat into a spec and publish it to the issue tracker, no more interview. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[to-tickets](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/to-tickets/SKILL.md)** | Split a plan or spec into thin vertical tickets, each saying which tickets block it. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[triage](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/triage/SKILL.md)** | Move issues and outside PRs through triage states, check them, and write briefs agents can follow. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[wayfinder](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/wayfinder/SKILL.md)** | Plan a job too big for one session as a map of decision tickets, settled one by one. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[writing-plans](https://github.com/obra/superpowers/blob/HEAD/skills/writing-plans/SKILL.md)** | Turn a spec into a step-by-step plan with exact files, tests and commands for a new engineer. | [obra/superpowers](https://github.com/obra/superpowers) |

</details>

## Review

<details>
<summary><b>25 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[adversarial-reviewer](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering-team/skills/adversarial-reviewer/SKILL.md)** | Hard code review with three hostile personas to beat agreeable self-review. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[api-design-reviewer](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/api-design-reviewer/SKILL.md)** | Lint REST APIs for naming, versions and breaking changes; score the design. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[code-review](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/code-review/SKILL.md)** | Review changes since a commit two ways at once: coding standards and does it match the spec. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[code-review](https://github.com/mrgoonie/claudekit-skills/blob/HEAD/.claude/skills/code-review/SKILL.md)** | Handle review feedback with checks, request reviews, and verify before claiming done. | [mrgoonie/claudekit-skills](https://github.com/mrgoonie/claudekit-skills) |
| **[code-review](https://github.com/getsentry/skills/blob/HEAD/skills/code-review/SKILL.md)** | Review pull requests the Sentry way. Checks security, performance, tests and design. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[code-review-excellence](https://github.com/wshobson/agents/blob/HEAD/plugins/developer-essentials/skills/code-review-excellence/SKILL.md)** | Review PRs with clear, kind feedback: context, big picture, then line by line. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[code-reviewer](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/code-reviewer/SKILL.md)** | Review diffs for bugs, security, N+1 queries and smells; give a report. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[codex](https://github.com/garrytan/gstack/blob/HEAD/codex/SKILL.md)** | Ask the OpenAI Codex CLI for an independent second opinion on your code or plan. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[devex-review](https://github.com/garrytan/gstack/blob/HEAD/devex-review/SKILL.md)** | Test the real developer experience of a live product: docs, quickstart and CLI, with timings. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[django-perf-review](https://github.com/getsentry/skills/blob/HEAD/skills/django-perf-review/SKILL.md)** | Review Django code for N+1 queries and other slow ORM patterns. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[find-bugs](https://github.com/getsentry/skills/blob/HEAD/skills/find-bugs/SKILL.md)** | Hunt bugs, security holes and quality issues in the changes on the current branch. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[gh-pr-review-buttons](https://github.com/odykyi/gh-skills/blob/HEAD/skills/gh-pr-review-buttons/SKILL.md)** | Add 'Review this PR in' Grok, Claude and Codex buttons to PR descriptions through a GitHub Action. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[health](https://github.com/garrytan/gstack/blob/HEAD/health/SKILL.md)** | Score code quality from types, lint, tests, dead code and scripts, and track the trend. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[multi-reviewer-patterns](https://github.com/wshobson/agents/blob/HEAD/plugins/agent-teams/skills/multi-reviewer-patterns/SKILL.md)** | Run several review angles at once, merge duplicate findings, set severity. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[pr-feedback-handler](https://github.com/odykyi/gh-skills/blob/HEAD/skills/pr-feedback-handler/SKILL.md)** | Go through PR review comments and either fix each one or reply with the reason you won't. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[pr-review-expert](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/pr-review-expert/SKILL.md)** | Review a PR for blast radius, security, test gaps and breaking changes. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[pr-reviewer](https://github.com/odykyi/gh-skills/blob/HEAD/skills/pr-reviewer/SKILL.md)** | Review a PR for quality, security and performance, and post structured findings through gh. | [odykyi/gh-skills](https://github.com/odykyi/gh-skills) |
| **[receiving-code-review](https://github.com/obra/superpowers/blob/HEAD/skills/receiving-code-review/SKILL.md)** | Handle review comments with checks, not blind yes: understand, verify, then fix or push back. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[requesting-code-review](https://github.com/obra/superpowers/blob/HEAD/skills/requesting-code-review/SKILL.md)** | Hand your finished work to a fresh reviewer sub-agent with the right context before it merges. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[review](https://github.com/garrytan/gstack/blob/HEAD/review/SKILL.md)** | Pre-merge review of your branch diff for structural bugs that tests miss. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[review-local-changes](https://github.com/NeoLabHQ/context-engineering-kit/blob/HEAD/plugins/review/skills/review-local-changes/SKILL.md)** | Review uncommitted work before commit and suggest fixes. | [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) |
| **[review-pr](https://github.com/NeoLabHQ/context-engineering-kit/blob/HEAD/plugins/review/skills/review-pr/SKILL.md)** | Review an open GitHub PR and post inline comments on the diff. | [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) |
| **[review-walkthrough](https://github.com/trailofbits/skills/blob/HEAD/plugins/review-walkthrough/skills/review-walkthrough/SKILL.md)** | Turn the current branch into an HTML walkthrough, split in logical steps with review findings. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[sharp-edges](https://github.com/trailofbits/skills/blob/HEAD/plugins/sharp-edges/skills/sharp-edges/SKILL.md)** | Spot error-prone APIs, risky config options and footgun designs that invite security mistakes. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[verification-loop](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/verification-loop/SKILL.md)** | Check finished work: build, types, lint, tests, security grep, diff review. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |

</details>

## Security

<details>
<summary><b>34 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[agentic-actions-auditor](https://github.com/trailofbits/skills/blob/HEAD/plugins/agentic-actions-auditor/skills/agentic-actions-auditor/SKILL.md)** | Audit GitHub Actions workflows that run AI agents for prompt injection and unsafe inputs. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[auth-implementation-patterns](https://github.com/wshobson/agents/blob/HEAD/plugins/developer-essentials/skills/auth-implementation-patterns/SKILL.md)** | Build login right: JWT, OAuth2, sessions and RBAC done safely. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[better-auth-security-best-practices](https://github.com/better-auth/skills/blob/HEAD/security/SKILL.md)** | Harden Better Auth. Rate limits, secrets, CSRF, trusted origins, cookies and audit logs. | [better-auth/skills](https://github.com/better-auth/skills) |
| **[careful](https://github.com/garrytan/gstack/blob/HEAD/careful/SKILL.md)** | Warn before risky shell commands like rm -rf, DROP TABLE and force-push, so you can stop them. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[codeql](https://github.com/trailofbits/skills/blob/HEAD/plugins/static-analysis/skills/codeql/SKILL.md)** | Scan a repo with CodeQL data-flow and taint analysis, with checks that the database is good. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[cso](https://github.com/garrytan/gstack/blob/HEAD/cso/SKILL.md)** | Security audit in chief-security-officer mode: attack surface, OWASP, supply chain, with evidence. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[dependency-auditor](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/dependency-auditor/SKILL.md)** | Audit packages for CVEs, license clashes and risky upgrades across languages. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[differential-review](https://github.com/trailofbits/skills/blob/HEAD/plugins/differential-review/skills/differential-review/SKILL.md)** | Security review of a PR or diff. Uses git history and caller count, and writes a markdown report. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[django-access-review](https://github.com/getsentry/skills/blob/HEAD/skills/django-access-review/SKILL.md)** | Review Django views and DRF viewsets for broken access control and IDOR. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[env-secrets-manager](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/env-secrets-manager/SKILL.md)** | Check .env files for leaked secrets, drift and rotation readiness. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[firebase-security-rules-auditor](https://github.com/firebase/agent-skills/blob/HEAD/skills/firebase-security-rules-auditor/SKILL.md)** | Audit Firestore and Storage rules for privilege escalation, update bypass and missing checks. | [firebase/agent-skills](https://github.com/firebase/agent-skills) |
| **[firestore-rules-creation](https://github.com/firebase/agent-skills/blob/HEAD/skills/firestore-rules-creation/SKILL.md)** | Design and harden production Cloud Firestore security rules from your codebase. | [firebase/agent-skills](https://github.com/firebase/agent-skills) |
| **[fp-check](https://github.com/trailofbits/skills/blob/HEAD/plugins/fp-check/skills/fp-check/SKILL.md)** | Check if a suspected security bug is real. Gives true or false positive with evidence. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[gha-security-review](https://github.com/getsentry/skills/blob/HEAD/skills/gha-security-review/SKILL.md)** | Review GitHub Actions workflows for exploit paths like injection and token theft. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[guard](https://github.com/garrytan/gstack/blob/HEAD/guard/SKILL.md)** | Full safety mode: warn on destructive commands and lock edits to one directory, in one go. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[k8s-security-policies](https://github.com/wshobson/agents/blob/HEAD/plugins/kubernetes-operations/skills/k8s-security-policies/SKILL.md)** | Lock down Kubernetes with NetworkPolicy, pod security and RBAC. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[sarif-parsing](https://github.com/trailofbits/skills/blob/HEAD/plugins/static-analysis/skills/sarif-parsing/SKILL.md)** | Read, dedupe and summarize SARIF files from CodeQL, Semgrep and other scanners. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[sast-configuration](https://github.com/wshobson/agents/blob/HEAD/plugins/security-scanning/skills/sast-configuration/SKILL.md)** | Set up Semgrep, CodeQL or SonarQube static security scans in CI. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[secrets-management](https://github.com/wshobson/agents/blob/HEAD/plugins/cicd-automation/skills/secrets-management/SKILL.md)** | Keep CI/CD secrets safe with Vault, cloud secret managers and rotation. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[secure-code-guardian](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/secure-code-guardian/SKILL.md)** | Write secure code: safe auth, input checks, hashing, OWASP Top 10 fixes. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[security-best-practices](https://github.com/openai/skills/blob/HEAD/skills/.curated/security-best-practices/SKILL.md)** | Language and framework specific security review with fixes, when you ask for a secure-by-default pass. | [openai/skills](https://github.com/openai/skills) |
| **[security-pen-testing](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering-team/skills/security-pen-testing/SKILL.md)** | Do an OWASP Top 10 audit: static scan, deps, secrets, API and auth tests. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[security-review](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/security-review/SKILL.md)** | Security checklist for auth, user input, secrets, endpoints and payments. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[security-review](https://github.com/getsentry/skills/blob/HEAD/skills/security-review/SKILL.md)** | Review code for OWASP-style holes like injection, XSS, auth and authorization flaws. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[security-reviewer](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/security-reviewer/SKILL.md)** | Audit code or infra for vulnerabilities and write a report with fixes. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[security-scan](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/security-scan/SKILL.md)** | Scan the .claude folder, hooks and MCP servers for bad config and injection. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[security-threat-model](https://github.com/openai/skills/blob/HEAD/skills/.curated/security-threat-model/SKILL.md)** | Write a threat model for a repo. Trust boundaries, assets, attacker paths and mitigations. | [openai/skills](https://github.com/openai/skills) |
| **[semgrep](https://github.com/trailofbits/skills/blob/HEAD/plugins/static-analysis/skills/semgrep/SKILL.md)** | Run a Semgrep scan with auto-picked rulesets, an approval gate and merged SARIF output. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[semgrep-rule-creator](https://github.com/trailofbits/skills/blob/HEAD/plugins/semgrep-rule-creator/skills/semgrep-rule-creator/SKILL.md)** | Write Semgrep rules that catch a bug pattern across your code, with tests for hits and misses. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[skill-security-auditor](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/skill-security-auditor/SKILL.md)** | Scan an agent skill for bad scripts and prompt injection before installing. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[stride-analysis-patterns](https://github.com/wshobson/agents/blob/HEAD/plugins/security-scanning/skills/stride-analysis-patterns/SKILL.md)** | Threat model with STRIDE: spoofing, tampering, repudiation, leaks, DoS, privilege. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[supply-chain-risk-auditor](https://github.com/trailofbits/skills/blob/HEAD/plugins/supply-chain-risk-auditor/skills/supply-chain-risk-auditor/SKILL.md)** | Audit dependencies for advisories, dead upstreams, single maintainers and install scripts. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[terraform-policy](https://github.com/hashicorp/agent-skills/blob/HEAD/plugins/terraform/skills/terraform-policy/SKILL.md)** | Write, test and convert Terraform Policy files (.policy.hcl), including Sentinel to tfpolicy. | [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills) |
| **[variant-analysis](https://github.com/trailofbits/skills/blob/HEAD/plugins/variant-analysis/skills/variant-analysis/SKILL.md)** | After finding one bug, hunt for every other place the same root cause hides in the codebase. | [trailofbits/skills](https://github.com/trailofbits/skills) |

</details>

## Test

<details>
<summary><b>33 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[ai-regression-testing](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/ai-regression-testing/SKILL.md)** | Catch repeat AI coding bugs with sandbox API tests and a bug-check flow. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[api-test-suite-builder](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/api-test-suite-builder/SKILL.md)** | Scan routes and generate REST integration and contract tests. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[bats-testing-patterns](https://github.com/wshobson/agents/blob/HEAD/plugins/shell-scripting/skills/bats-testing-patterns/SKILL.md)** | Test shell scripts with Bats, helpers, fixtures and CI wiring. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[browser-qa](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/browser-qa/SKILL.md)** | Run post-deploy UI checks in a real browser: console errors, flows, screenshots. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[dev-browser](https://github.com/SawyerHood/dev-browser/blob/HEAD/skills/dev-browser/SKILL.md)** | Control a real Chrome with short scripts and named pages to test web apps. | [SawyerHood/dev-browser](https://github.com/SawyerHood/dev-browser) |
| **[dogfood](https://github.com/vercel-labs/agent-browser/blob/HEAD/skill-data/dogfood/SKILL.md)** | Explore a web app like a user, find bugs and UX issues, and write a report with repro evidence. | [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) |
| **[e2e-testing-patterns](https://github.com/wshobson/agents/blob/HEAD/plugins/developer-essentials/skills/e2e-testing-patterns/SKILL.md)** | Build stable Playwright or Cypress E2E tests and fix flaky ones. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[fix-tests](https://github.com/NeoLabHQ/context-engineering-kit/blob/HEAD/plugins/tdd/skills/fix-tests/SKILL.md)** | Fix failing tests after refactors or business logic changes, one by one. | [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) |
| **[ios-qa](https://github.com/garrytan/gstack/blob/HEAD/ios-qa/SKILL.md)** | QA a SwiftUI app live on a USB iPhone: find, fix and verify bugs through a debug bridge. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[javascript-testing-patterns](https://github.com/wshobson/agents/blob/HEAD/plugins/javascript-typescript/skills/javascript-testing-patterns/SKILL.md)** | Set up Jest or Vitest tests with mocks, fixtures and Testing Library. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[migrate-to-shoehorn](https://github.com/mattpocock/skills/blob/HEAD/skills/misc/migrate-to-shoehorn/SKILL.md)** | Swap &#96;as&#96; type casts in tests for @total-typescript/shoehorn so partial test data stays type-safe. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[mutation-testing](https://github.com/trailofbits/skills/blob/HEAD/plugins/mutation-testing/skills/mutation-testing/SKILL.md)** | Set up mewt or muton mutation runs and study surviving mutants to find test gaps and bugs. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[playwright](https://github.com/openai/skills/blob/HEAD/skills/.curated/playwright/SKILL.md)** | Automate a real browser from the terminal with playwright-cli to click, snapshot and debug UI flows. | [openai/skills](https://github.com/openai/skills) |
| **[playwright-expert](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/playwright-expert/SKILL.md)** | Write Playwright E2E tests with page objects, fixtures and CI. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[property-based-testing](https://github.com/trailofbits/skills/blob/HEAD/plugins/property-based-testing/skills/property-based-testing/SKILL.md)** | Write property-based tests (Hypothesis, fast-check, proptest) that check rules over all inputs. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[provider-test-patterns](https://github.com/hashicorp/agent-skills/blob/HEAD/plugins/terraform/skills/provider-test-patterns/SKILL.md)** | Write Terraform provider acceptance tests with terraform-plugin-testing and state checks. | [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills) |
| **[python-testing-patterns](https://github.com/wshobson/agents/blob/HEAD/plugins/python-development/skills/python-testing-patterns/SKILL.md)** | Write good pytest tests with fixtures, mocks, parametrize and coverage. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[qa](https://github.com/garrytan/gstack/blob/HEAD/qa/SKILL.md)** | Test the app (browser, API, CLI, jobs, webhooks), fix the bugs found, and verify the fixes. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[qa-only](https://github.com/garrytan/gstack/blob/HEAD/qa-only/SKILL.md)** | Same QA, report only: reproducible bugs with evidence, and no code or test changes. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[react-native-testing](https://github.com/callstackincubator/agent-skills/blob/HEAD/plugins/vendored/.agents/skills/react-native-testing/SKILL.md)** | Write and fix React Native component tests with React Native Testing Library v13 and v14. | [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) |
| **[run-acceptance-tests](https://github.com/hashicorp/agent-skills/blob/HEAD/plugins/terraform/skills/run-acceptance-tests/SKILL.md)** | Run acceptance tests for a Terraform provider and debug missing env vars and failures. | [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills) |
| **[setup-browser-cookies](https://github.com/garrytan/gstack/blob/HEAD/setup-browser-cookies/SKILL.md)** | Import your real browser cookies into the headless browser so it can test pages behind login. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[tdd](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/tdd/SKILL.md)** | Red-green TDD with tests at agreed seams that check behaviour through public interfaces. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[tdd-workflow](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/tdd-workflow/SKILL.md)** | TDD loop: failing test first, smallest fix to green, refactor, 80% coverage. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[terraform-test](https://github.com/hashicorp/agent-skills/blob/HEAD/plugins/terraform/skills/terraform-test/SKILL.md)** | Write and run Terraform tests (.tftest.hcl) with run blocks, assertions and mock providers. | [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills) |
| **[test-audit](https://github.com/garrytan/gstack/blob/HEAD/test-audit/SKILL.md)** | Find low-value or duplicate tests across the repo, prove it, and retire them in approved batches. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[test-driven-development](https://github.com/obra/superpowers/blob/HEAD/skills/test-driven-development/SKILL.md)** | Write the failing test first, watch it fail, write the least code to pass, then clean up. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[test-driven-development](https://github.com/NeoLabHQ/context-engineering-kit/blob/HEAD/plugins/tdd/skills/test-driven-development/SKILL.md)** | Strict red-green-refactor: no code without a failing test first. | [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) |
| **[test-master](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/test-master/SKILL.md)** | Make test plans, mocks and coverage checks across unit, e2e and perf tests. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[verification-before-completion](https://github.com/obra/superpowers/blob/HEAD/skills/verification-before-completion/SKILL.md)** | No saying done until you ran the check and read the output: tests, lint, build. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[vitest](https://github.com/jezweb/claude-skills/blob/HEAD/plugins/dev-tools/skills/vitest/SKILL.md)** | Set up Vitest in any project: config, setup file, scripts, sample test. | [jezweb/claude-skills](https://github.com/jezweb/claude-skills) |
| **[webapp-testing](https://github.com/anthropics/skills/blob/HEAD/skills/webapp-testing/SKILL.md)** | Drive a local web app with Playwright scripts: check flows, take screenshots, read browser logs. | [anthropics/skills](https://github.com/anthropics/skills) |
| **[write-tests](https://github.com/NeoLabHQ/context-engineering-kit/blob/HEAD/plugins/tdd/skills/write-tests/SKILL.md)** | Add missing tests for your local changes using review and developer agents. | [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) |

</details>

## Write code

<details>
<summary><b>32 skills</b></summary>

| Skill | What Claude learns | From |
| --- | --- | --- |
| **[bash-defensive-patterns](https://github.com/wshobson/agents/blob/HEAD/plugins/shell-scripting/skills/bash-defensive-patterns/SKILL.md)** | Write safer bash: strict mode, traps, quoting, cleanup, argument checks. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[better-auth-best-practices](https://github.com/better-auth/skills/blob/HEAD/better-auth/best-practices/SKILL.md)** | Set up Better Auth server and client, DB adapters, sessions and plugins in TypeScript apps. | [better-auth/skills](https://github.com/better-auth/skills) |
| **[cli-creator](https://github.com/openai/skills/blob/HEAD/skills/.curated/cli-creator/SKILL.md)** | Build a composable CLI from API docs, OpenAPI, curl examples or a script. | [openai/skills](https://github.com/openai/skills) |
| **[cli-developer](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/cli-developer/SKILL.md)** | Build CLI tools: commands, flags, prompts, progress bars, shell completions. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[code-simplifier](https://github.com/getsentry/skills/blob/HEAD/skills/code-simplifier/SKILL.md)** | Clean up recently changed code for clarity and consistency without changing what it does. | [getsentry/skills](https://github.com/getsentry/skills) |
| **[coding-standards](https://github.com/affaan-m/everything-claude-code/blob/HEAD/skills/coding-standards/SKILL.md)** | Baseline coding rules: clear names, immutability, KISS, DRY, YAGNI. | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) |
| **[dependency-upgrade](https://github.com/wshobson/agents/blob/HEAD/plugins/framework-migration/skills/dependency-upgrade/SKILL.md)** | Upgrade major dependencies in stages: audit, compat check, test each step. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[deslop-shared-libs](https://github.com/garrytan/gstack/blob/HEAD/deslop-shared-libs/SKILL.md)** | Scan recent work for copied code worth moving into a shared library; read-only, up to three picks. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[durable-objects](https://github.com/cloudflare/skills/blob/HEAD/skills/durable-objects/SKILL.md)** | Build, debug or review Cloudflare Durable Objects for state and coordination. | [cloudflare/skills](https://github.com/cloudflare/skills) |
| **[error-handling-patterns](https://github.com/wshobson/agents/blob/HEAD/plugins/developer-essentials/skills/error-handling-patterns/SKILL.md)** | Handle errors well: exceptions, Result types, retries, graceful fallback. | [wshobson/agents](https://github.com/wshobson/agents) |
| **[executing-plans](https://github.com/obra/superpowers/blob/HEAD/skills/executing-plans/SKILL.md)** | Carry out a written plan yourself, task by task, with test proof and a ledger, then one final review. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[expo-upgrade](https://github.com/expo/skills/blob/HEAD/plugins/expo/skills/expo-upgrade/SKILL.md)** | Upgrade the Expo SDK version and fix dependency issues that follow. | [expo/skills](https://github.com/expo/skills) |
| **[implement](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/implement/SKILL.md)** | Build one ticket or spec with TDD, typecheck often, then run code review and commit. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[implement-spec](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/implement-spec/SKILL.md)** | Implement a whole spec and its tickets on one integration branch, with sub-agents on the ready tickets. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[improve-codebase-architecture](https://github.com/mattpocock/skills/blob/HEAD/skills/engineering/improve-codebase-architecture/SKILL.md)** | Find shallow modules worth deepening, show them in an HTML report, then talk through the one you pick. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[ios-clean](https://github.com/garrytan/gstack/blob/HEAD/ios-clean/SKILL.md)** | Remove the DebugBridge package and its #if DEBUG code from an iOS app. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[ios-sync](https://github.com/garrytan/gstack/blob/HEAD/ios-sync/SKILL.md)** | Regenerate the iOS debug bridge after you add observable state or upgrade gstack. | [garrytan/gstack](https://github.com/garrytan/gstack) |
| **[legacy-modernizer](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/legacy-modernizer/SKILL.md)** | Plan step-by-step legacy migration with strangler facades and char tests. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[modern-python](https://github.com/trailofbits/skills/blob/HEAD/plugins/modern-python/skills/modern-python/SKILL.md)** | Set up Python projects with uv, ruff and ty. Move off pip, Poetry, mypy and black. | [trailofbits/skills](https://github.com/trailofbits/skills) |
| **[prisma-upgrade-v7](https://github.com/prisma/skills/blob/HEAD/prisma-upgrade-v7/SKILL.md)** | Migrate from Prisma ORM 6 to 7 and fix every breaking change. | [prisma/skills](https://github.com/prisma/skills) |
| **[react-native-best-practices](https://github.com/callstackincubator/agent-skills/blob/HEAD/skills/react-native-best-practices/SKILL.md)** | Fix React Native speed issues. FPS, startup, bundle size, memory leaks and re-renders. | [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) |
| **[refactor-module](https://github.com/hashicorp/agent-skills/blob/HEAD/plugins/terraform/skills/refactor-module/SKILL.md)** | Break one huge Terraform config into clean reusable modules. | [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills) |
| **[setup-pre-commit](https://github.com/mattpocock/skills/blob/HEAD/skills/misc/setup-pre-commit/SKILL.md)** | Set up Husky pre-commit with lint-staged Prettier, typecheck and tests. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[setup-ts-deep-modules](https://github.com/mattpocock/skills/blob/HEAD/skills/in-progress/setup-ts-deep-modules/SKILL.md)** | Wire dependency-cruiser into a TypeScript repo so each package hides its insides behind entry points. | [mattpocock/skills](https://github.com/mattpocock/skills) |
| **[stripe-best-practices](https://github.com/stripe/ai/blob/HEAD/skills/stripe-best-practices/SKILL.md)** | Make good Stripe integration choices. API picks, sandboxes, Connect setup, latest SDK versions. | [stripe/ai](https://github.com/stripe/ai) |
| **[subagent-driven-development](https://github.com/obra/superpowers/blob/HEAD/skills/subagent-driven-development/SKILL.md)** | Run a plan with a fresh sub-agent per task, a review after each, and a broad review at the end. | [obra/superpowers](https://github.com/obra/superpowers) |
| **[tech-debt-tracker](https://github.com/alirezarezvani/claude-skills/blob/HEAD/engineering/skills/tech-debt-tracker/SKILL.md)** | Scan for tech debt, score it, track trends, plan cleanup. | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) |
| **[terraform-style-guide](https://github.com/hashicorp/agent-skills/blob/HEAD/plugins/terraform/skills/terraform-style-guide/SKILL.md)** | Write or review Terraform HCL following HashiCorp's own style rules. | [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills) |
| **[typescript-pro](https://github.com/Jeffallan/claude-skills/blob/HEAD/skills/typescript-pro/SKILL.md)** | Write advanced TypeScript types: generics, guards, branded types, tsconfig. | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) |
| **[upgrade-stripe](https://github.com/stripe/ai/blob/HEAD/skills/upgrade-stripe/SKILL.md)** | Upgrade Stripe API version, webhooks and SDKs step by step. | [stripe/ai](https://github.com/stripe/ai) |
| **[upgrading-react-native](https://github.com/callstackincubator/agent-skills/blob/HEAD/skills/upgrading-react-native/SKILL.md)** | Upgrade a React Native app using template diffs, native config changes and breaking-change fixes. | [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) |
| **[workers-best-practices](https://github.com/cloudflare/skills/blob/HEAD/skills/workers-best-practices/SKILL.md)** | Write and review Cloudflare Workers code for production, using fresh docs instead of memory. | [cloudflare/skills](https://github.com/cloudflare/skills) |

</details>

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

One small file, by pull request: **[add a skill](https://github.com/flisk-sh/awesome-claude-skills/blob/main/listings/README.md)**. After it is merged, it is on [skills.flisk.si](https://skills.flisk.si/).

## The website

skills.flisk.si is built from this repository too. For a program there is an API (`https://tools.flisk.si/api/tools?q=review`) and an MCP server (`https://tools.flisk.si/mcp`), both without a key. [DEPLOY.md](DEPLOY.md) has the details, [docs/usability.md](docs/usability.md) says how we test it, and [CONTRIBUTING.md](CONTRIBUTING.md) how to run it.

[MIT](LICENSE)
