# 0006. The catalog refresh passes the required checks before it reaches main

Status: Accepted (2026-12-30).

## Context

After a listing is merged, the **Listings** workflow builds `catalog.generated.json` and `README.md` and pushed the result straight to `main`. The ruleset of `main` now asks for three checks (`gel / GEL guards`, `Web`, `Worker bundle`), which a new commit does not have, so the push was refused and new listings reached neither the site nor the README.

## Decision

`scripts/push-refresh.sh` pushes the commit to a branch of its own, starts `ci.yml` and `gel.yml` on it, waits for the three checks, and pushes the same commit to `main`. It then starts both deploys, because a push made with the workflow's token starts none.

## Other options

- Let the workflow skip the ruleset. That loosens the rules for every workflow that can write.
- Open a pull request from the workflow. A pull request opened with the workflow's token starts no checks, so it would need a new secret.

## Consequences

- A listing reaches the site some minutes after its merge, when the checks are done.
- When the ruleset asks for other checks, the list in the script changes with it.
