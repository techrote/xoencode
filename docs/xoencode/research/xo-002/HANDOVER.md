# XO-002 — Consolidation handover

## Mission and status

Isolated desktop archaeology lane `research/xo-002-desktop-archaeology`; six documents, source-only, Draft/HOLD. Runtime BLOCKED; no implementation, CI dispatch, TUI change, merge, or upstream write.

## Pinned inputs

Fork `dev` at [ddd0febe31ac516ecf5152c44de5a7807a8895ac](https://github.com/techrote/xoencode/commit/ddd0febe31ac516ecf5152c44de5a7807a8895ac), tree `94605cd6727c9b92e01d3c23ce66328d46e2b085`. Upstream live `dev` reference [e28bdb39e50d3724db70452ba465f5474d1c1f9b](https://github.com/anomalyco/opencode/commit/e28bdb39e50d3724db70452ba465f5474d1c1f9b); upstream reference metadata only, not separately audited. All source citations pinned to the fork.

Live fork default dev verified; XO-001/003 independent. Revalidate if base moves.

## Verified findings

Native background subagent tool returns child handle, parent can continue, reuse/steer and override model; role/depth/ownership permission checks; synthetic result and outstanding-work distinction (E06/E08). Depth one not sibling count; Code Mode 16/script and direct API bypass inspected native tool guard (E07/E09). Electron shell wraps shared app and managed CLI sidecar; experimental GUI panel/header/client; child status bar but no ordinary composer (E01–03/E16–17). Provider-native refs, compatible local endpoints, durable claims, volatile events (E10/E12–13/E18). Bun 1.4.4, Electron 44.9.1; packaging can download upstream CLI if fork target absent (E20/21).

## Proposed contracts

Pure provider-neutral policy/state + thin core adapter at execution claim/wake + GUI plugin. Server task/attempt IDs, leases, queue, revisioned projection. Default cap 3 active children, depth one, one enabled root family/local server. Reuse native session/job/model/tool/approval, no duplicate inference loop. Atomic admission across normal tool, Code Mode, API, recovery; no release at cancel receipt. Native transcript and approval; explicit redirect RPC. Read-only workers initially, primary integrates; explicit role/model preference, no silent provider fallback. Off preserves stock behavior, sustained bounded by useful work. GUI first milestone.

## Dependencies and assumptions

Central admission seam inferred; prove actual coverage and durable lease recovery. GUI experimental, not stable ABI. Native permission checks not OS sandbox. Recovery at least once, reconcile side effects. Tool-capable local model availability varies. No reliance on Codex proprietary runtime or XO-001/003 work.

## Acceptance tests

A01–A10 in DESKTOP-BASELINE.md: async, mixed provider, cap races, GUI responsiveness, cancel/redirect, permission/scope, reconnect/restart, disabled parity, local execution, Windows coexistence. Existing tests inspected only; no pass claim. Owner physical Windows qualification later.

## Open decisions for XO-004

Policy package name, exact core guard, multi-root/server scope, detached background work accounting, default opt-in mode, disable Code Mode delegation until common guard?, write-enabled scope vs read-only first milestone, experimental plugin compatibility, RPC/event and persistence schema, recovery fencing, role/provider budgets, Windows identity/service separation. Default cap three and desktop/provider neutrality fixed.

## Evidence and limitations

REPORT.md architecture and separate adversarial self-review; EVIDENCE.md source ranges and exact blocker; HOST-INTEGRATION-MATRIX.md patch map; DESKTOP-INTERACTION-CONTRACT.md design; DESKTOP-BASELINE.md recipe. No independent agent review, checkout/test/GUI/live provider/build. Some GUI composer/simulation paths and exhaustive bypass/write enforcement unverified. Structural docs check only.

## Recommended next action

XO-004 consolidates XO-001/002/003, selects pinned host adapter and scope, implements smallest native admission + GUI vertical slice with deterministic fake models. Prove races, recovery, cancellation and alternate admission routes before package. Source-bundled isolated Windows evaluator with actual GUI, then physical qualification. Do not start XO-004 in XO-002 lane.
