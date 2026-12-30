#!/usr/bin/env bash
# Builds the catalog and the README from the latest main and pushes them there. The branch rules of main refuse a
# commit until the required checks have passed on it, so the commit goes to a branch of its own first, the checks
# are started on that branch, and the same commit is then pushed to main (docs/adr/0006).
set -euo pipefail

files=(services/app/web/src/catalog.generated.json README.md)
required=("gel / GEL guards" "Web" "Worker bundle") # the checks the ruleset of main asks for

# 0 when every required check of commit $1 has passed, 1 when one failed or time ran out.
checks_pass() {
  local runs name results waiting
  for _ in $(seq 1 "${TRIES:-60}"); do
    runs="$(gh api "repos/$GITHUB_REPOSITORY/commits/$1/check-runs?per_page=100" \
      --jq '.check_runs[] | "\(.name)\t\(.conclusion // "waiting")"')"
    waiting=0
    for name in "${required[@]}"; do
      results="$(awk -F '\t' -v name="$name" '$1 == name { print $2 }' <<<"$runs")"
      if grep -qE '^(failure|cancelled|timed_out|action_required)$' <<<"$results"; then
        echo "::error::The check \"$name\" did not pass on $1."
        return 1
      fi
      grep -qx success <<<"$results" || waiting=1
    done
    [[ "$waiting" == 0 ]] && return 0
    sleep "${PAUSE:-10}"
  done
  echo "::error::The required checks did not finish on $1."
  return 1
}

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"

# A second and third try, for a merge that moved main while the checks ran.
for attempt in 1 2 3; do
  git fetch --quiet --depth=1 origin main
  git reset --quiet --hard FETCH_HEAD
  (cd services/app/web && bun run catalog && bun run readme)
  git diff --quiet -- "${files[@]}" && exit 0
  git add -- "${files[@]}"
  git commit --quiet -m "chore(catalog): rebuild from listings"

  branch="bot/catalog-$GITHUB_RUN_ID-$attempt"
  git push --quiet origin "HEAD:refs/heads/$branch"
  trap 'git push --quiet origin --delete "$branch" || true' EXIT
  gh workflow run ci.yml --ref "$branch"
  gh workflow run gel.yml --ref "$branch"
  checks_pass "$(git rev-parse HEAD)"

  if git push origin HEAD:main; then
    # A push made with the workflow's token starts no other workflow, so ask for the deploys.
    gh workflow run deploy.yml --ref main
    gh workflow run deploy-skills.yml --ref main
    exit 0
  fi
  git push --quiet origin --delete "$branch" || true
  trap - EXIT
done
echo "::error::main kept moving, so the catalog was not pushed. Run this workflow again."
exit 1
