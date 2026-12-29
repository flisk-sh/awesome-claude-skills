# Contributing to Awesome Claude Skills

## Run and check the store

Install [Bun](https://bun.sh/). From the repository root, run:

```sh
cd services/app/web
bun install
bun run dev
```

Open `http://localhost:4000`. Run the same checks as the Web CI job from
`services/app/web`:

```sh
bun test
bun run typecheck
bun run lint
```

## Change the catalog

To add one skill, follow [listings/README.md](listings/README.md). For the rest, run these from `services/app/web`:

```sh
bun run catalog                                   # rebuild src/catalog.generated.json from catalog/ and listings/
bun run readme                                    # rebuild README.md from it; never edit README.md by hand
bun run readme --ranker                           # also ask Flisk Ranker which repositories it follows
bun scripts/import-roadmap.ts ../path/to/roadmap  # refresh catalog/roadmap.json from a flisk-sh/awesome-devtools checkout
bun scripts/fetch-repo-meta.ts                    # refresh repository age and archived status (needs gh)
```

## Open a pull request

Open one pull request per change. Explain what changed, link the relevant
issue, and list the checks you ran. Sign off commits with
`git commit -s -m "Describe the change"`.

Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md).
