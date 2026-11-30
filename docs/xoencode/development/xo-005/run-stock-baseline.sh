#!/usr/bin/env bash
# Execute the unmodified stock host tests in an isolated checkout.
set -euo pipefail
BASE=ddd0febe31ac516ecf5152c44de5a7807a8895ac
TREE=94605cd6727c9b92e01d3c23ce66328d46e2b085
if [[ $# != 2 ]]; then
  echo "Usage: bash run-stock-baseline.sh STOCK_CHECKOUT NEW_LOG_DIRECTORY" >&2
  exit 2
fi
checkout="$(cd "$1" && pwd -P)"
mkdir -p "$2"
logs="$(cd "$2" && pwd -P)"
if [[ "$logs" == "$checkout" || "$logs" == "$checkout/"* ]]; then
  echo "Log directory must be outside the stock checkout" >&2
  exit 2
fi
if [[ -e "$logs/results.tsv" ]]; then
  echo "Use a fresh log directory" >&2
  exit 2
fi
cd "$checkout"
printf 'group\toutcome\texit\n' > "$logs/results.tsv"
{
  git rev-parse HEAD
  git rev-parse 'HEAD^{tree}'
  git --version
  node --version
  bun --version
} > "$logs/provenance.txt" 2>&1
cat "$logs/provenance.txt"
[[ "$(git rev-parse HEAD)" == "$BASE" ]]
[[ "$(git rev-parse 'HEAD^{tree}')" == "$TREE" ]]
[[ -z "$(git status --porcelain)" ]]
[[ "$(bun --version)" == "1.4.4" ]]
[[ "$(node -p 'process.versions.node.split(".")[0]')" == "24" ]]
# The native core runner strips credentials and creates an isolated test home.
# Never opt in to recorded/live provider requests.
export RECORD=false
export GITHUB_ACTIONS=false
run_group() {
  local group="$1"
  shift
  local rc=0
  (
    printf 'Command:'
    printf ' %q' "$@"
    printf '\n'
    "$@"
  ) 2>&1 | tee "$logs/$group.log" || rc=$?
  if [[ "$rc" == 0 ]]; then
    printf '%s\tPASS\t0\n' "$group" >> "$logs/results.tsv"
  else
    printf '%s\tFAIL\t%s\n' "$group" "$rc" >> "$logs/results.tsv"
  fi
  return "$rc"
}
if ! run_group install bun install --frozen-lockfile; then
  printf 'native-tests\tNOT-RUN\t-\n' >> "$logs/results.tsv"
  exit 1
fi
[[ -z "$(git status --porcelain --untracked-files=no)" ]]
cd packages/core
status=0
run_group subagent bun run test test/tool-subagent.test.ts test/subagent-idle-e2e.test.ts test/subagent-lifetime.test.ts test/subagent-completion.test.ts test/subagent-report.test.ts || status=1
run_group execution bun run test test/session-run-coordinator.test.ts test/session-execution.test.ts test/session-wait.test.ts test/permission.test.ts || status=1
run_group codemode bun run test test/codemode-agents-e2e.test.ts test/codemode/agents.test.ts || status=1
run_group providers bun run test test/plugin/provider-lmstudio.test.ts test/plugin/provider-ollama.test.ts || status=1
cd "$checkout"
if [[ -n "$(git status --porcelain --untracked-files=no)" ]]; then
  printf 'tracked-source-parity\tFAIL\t1\n' >> "$logs/results.tsv"
  status=1
else
  printf 'tracked-source-parity\tPASS\t0\n' >> "$logs/results.tsv"
fi
cat "$logs/results.tsv"
exit "$status"
