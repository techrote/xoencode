# XO-003 — consolidation handover

## Mission and status
Draft/HOLD, bounded documentation and mock simulator only. Candidate provider-neutral local control plane for desktop. No production changes or merge.

## Pinned inputs
techrote/xoencode dev observed ddd0febe31ac516ecf5152c44de5a7807a8895ac, version 2.4.1, branch research/xo-003-universal-harness. Upstream anomalyco/opencode; Codex behavioral reference openai/codex, source analysis assigned XO-001. EVIDENCE.md lists exact source blobs. No common frozen branch observed at initial search; independent lane only.

## Verified findings
Native Session.Service supports parent creation, independent model/agent, prompt/inbox steer/queue, wait/background/resume/interrupt/log/archive; execution service distinguishes interrupt acceptance from actual idle, has durable turn claims; Job and SubagentReport already provide generation/outbox/report-to-parent. Model/provider and native permission schemas exist, but raw permission inheritance can be overridden and last match wins. Native model capability defaults not verification. Electron Desktop consumes app/client/gui-plugins. Use host systems; do not replicate existing runtime.

## Proposed contracts
Local session admission authority, root productive, max three leased children incl. starting/waiting/cancelling/reconciling, queue four, depth one, immutable task/attempt IDs and terminal settlement, root/child ownership and actual permission intersection, explicit integration, native reports and durable events. Model choice heterogeneous; no required external policy. Local-only profile and opt-in cloud/billable fallback, budget reservations and explicit unknown usage. Read REPORT.md, ORCHESTRATION-CONTRACT.md, PROVIDER-CONTRACT.md.

## Dependencies and assumptions
XO-002 must locate all actual native spawn paths, execution/service integration and renderer extension points, determine native enforcement/workspace capabilities, characterize startup network dependencies. XO-001 must distinguish published Codex behavior from proprietary inference; do not presume equivalence. Assumes local host authority can wrap all child paths or selectively disable uncovered ones; verify. No Astra/Terra entitlement or API claims. No remote execution service.

## Acceptance tests
QUALIFICATION.md: 10 executed scripted scenarios, 24 serialized admissions, all PASS in V8. simulation/swarm.mjs + trace.json. Cases cover trivial, cap, reuse/review, heterogeneous capability, local mocks, cancellation/ambiguity, replay, budget/unavailability, ownership/backpressure, mode/depth. Actual thread, host, process restart, offline network and permission tests NOT RUN. Comparative protocol retained. Distinct adversarial self-review identifies mock limitations.

## Open decisions for XO-004
1. Exact common native admission seam, including Code Mode/user/manual/resume and recovery. Can gate native spawn rather than introduce tool?
2. Host job/session ledger reuse vs minimal new metadata table; atomic claim/outbox integration and startup ordering.
3. Permission intersection at native tool invocation and read-only enforcement; actual worktree support or primary sole writer first.
4. Local-only startup/catalog/provider activation and endpoint qualification; capability probe design, primary resource reserve, fair queue/expiry.
5. Desktop event projection via native log/client or GUI plugin, native child lifecycle display; test actual disconnect/reconnect.
6. Policy defaults and explicit delegation UX; task packet size/budget units and model selection. Mock defaults are proposals, not owner-approved implementation.
7. Codex comparative protocol baseline and model matching; don't claim parity.

## Evidence and limitations
Pinned fork source reads and exact blobs; no full checkout/source build. Old paths missing, code search empty, no exhaustive archaeology. V8 script run (not Node/Bun or desktop). Simulation is abstract, no real providers or genuine concurrent threads. No external APIs or costs. No separate reviewer available; distinct adversarial pass in QUALIFICATION.md. No production changes, no other lane touched.

## Recommended next action
XO-004 reconcile XO-001/002/003 at common pinned base, minimize delta against native Job/Session/Tool lifecycle, verify invariant enforcement at a single admission boundary, then prepare narrowly scoped manual-delegation prototype and deterministic host tests before adding automatic policy or UI. Keep Draft/HOLD until owner authorizes implementation.
