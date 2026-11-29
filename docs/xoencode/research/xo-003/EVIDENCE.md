# XO-003 — pinned evidence
Observed 2026-11-29 via authenticated GitHub connector. Repository metadata: public, dev default, push permission true. Fetch commit dev returned ddd0febe31ac516ecf5152c44de5a7807a8895ac (same as historical). Research branch search research/xo- and PR search is:pr returned empty initially; not proof no concurrent work later. Created research/xo-003-universal-harness at exact base. No modifications outside lane. Source links below point at fork's pinned public upstream-derived code, not moving dev. Upstream references anomalyco/opencode, openai/codex read-only; XO-001 owns Codex source conclusions. No proprietary implementation claims.

## Source reads (path, pinned blob, inspected facts)
Base URL: https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/

| Path | Blob SHA | Observation |
|---|---|---|
| package.json | fab45a885bc995efc8aa5ab7fe2cebfda7329602 | 2.4.1; separate core/server/protocol; desktop dev script |
| README.md | f7be989e80daa7ba7eac859c072583e604267ae4 | desktop beta incl Windows, built-in build/plan/general |
| packages/desktop/package.json | 02c471475ddcc9112054470f0f2e0e77178e2beb | Electron, app/gui-plugins/client dependencies |
| packages/core/src/session.ts | f7468e1e04c920d5dfaf5b553b31ec0b0961d025 | lines 95–103 create; 132–259 native interface; 308–331 inheritance; 353 cwd |
| packages/core/src/session/execution.ts | 4e577ddb89d5afe4fbc1dd2e5cd8e33ac0cdb514 | lines 20–42 process-local ownership and interrupt vs idle; 78–85 claim; 134–170 terminal/outbox and shutdown continuity |
| packages/core/src/job.ts | 2274afb2f5d73a5ed897aea5d7f7d6af20e449dd | lines 169–188 background and cancel/settlement API, 277–289 recovery row, 310–351 generation-aware settlement |
| packages/core/src/session/execution/subagent-report.ts | 14b808ba98ff8a818dc487b0f0285034e9155f96 | lines 75–128 steer delivery, conflict retention; 137–199 generation/outbox settlement |
| packages/core/src/session/prompt.ts | acfd7acded30817dce6953df2b4bfa162d89896f | lines 25–76 prompt input/hook, native inbox default steer |
| packages/core/src/session/session.ts | 5c7e7ca32c14d5fb4a1d0dd7bec42064edb802fe | lines 162–194 accepted handoff checkpoint; 293–302 resume/interrupt |
| packages/core/src/tool.ts | 2ff0f08648917ab953d78d80150be2fd6f00b5eb | lines 64–100 policy, Code Mode agent support; 111–124 cancellation; 346–361 permission filter |
| packages/core/src/permission.ts | 5cd3ed656c0f5663beab5205e8db5bad2e954b39 | lines 111–124 policy evaluation; 191–195 agent+session evaluation |
| packages/core/src/provider.ts | a5a757648c428209e40fbf990c0f38a481c7b33a | lines 32–99 multi-provider loader; 215–274 dynamic package/timeouts/settings |
| packages/core/src/session/model-transport.ts | 81c4a4b6cba967fd00c0963ed66bab7a95372236 | lines 35–37 delivery status; 416–436 ambiguous vs accepted timeout |
| packages/schema/src/session.ts | b03d42cf29656393254843dd70eb68dc8caf4029 | lines 32–61 parent/model/outcome/permissions |
| packages/schema/src/session-inbox.ts | 90a87ee5f460266491478ac8405bd3f4ff1b0c5d | lines 11–16 steer/queue semantics |
| packages/schema/src/session-event.ts | ee3a2393f757623e53e82a6a3be51d13b547e319 | lines 39–80 created/agent/model; 160–180 usage; 244–265 execution terminal |
| packages/schema/src/model.ts | 89daa7ca8a753f4b74b73d46484dac5e38b97732 | lines 20–45 model ref; 81–110 cap/cost; 134–180 limits/defaults |
| packages/schema/src/model-compatibility.ts | e55b5d2c38d91f5d71941cb87a4df7aaf8253d9a | compatibility, effort/stream usage overrides |
| packages/schema/src/agent.ts | 4ee2c93a542b05fc9aeb4c7daa34c9f82323e40d | lines 23–43 model, mode, permissions |
| packages/schema/src/permission.ts | 41887ed9ea640cacba355eabda2d54561747afbc | lines 42–67 reply/rules/effects |
| packages/schema/src/token-usage.ts | b8ce1d2ec9c866d6662a0bc4060d4257028da906 | lines 6–17 input/output/reasoning/cache usage |

Reproducible read equivalent (not run shell commands): git show ddd0febe31ac516ecf5152c44de5a7807a8895ac:packages/core/src/session.ts ; git show <same SHA>:packages/core/src/session/execution/subagent-report.ts ; repeat for above paths. Actual commands were connector get_repo, fetch_commit(dev), search_branches(research/xo-), search_prs(is:pr), fetch_file(path, ref=exact base, selected line ranges), create_branch(sha=base), create_file for lane. Initial older packages/opencode/src paths 404; core services are top-level .ts files rather than old package layout. Connector directory read not supported; code search returned empty. No claim exhaustive tree search or native spawn tool archaeology.

## Execution
Actual V8 run() invoked with assertions; returned PASS, 10 scenarios and 24 admission orderings. Generated .mjs from executed function and exact JSON output. Committed simulator 0df22e3abe929ac7df583db0e3dca0638a2bafd5, trace 55b424c80d68fc4b027b39ca118542930c7707ae. See QUALIFICATION.md for case summary and exact future Node commands. No model/API calls, no physical qualification, no hosted CI/build. No external eligibility claims about Astra/Terra. Native source findings are verified reads, not host runtime tests; full offline boot and architecture seams require XO-002 and XO-004. Distinct self-review recorded in QUALIFICATION.md.
