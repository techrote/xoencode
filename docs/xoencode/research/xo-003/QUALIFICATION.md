# XO-003 — qualification and later comparative evaluation

Status: mock executable evidence only; Draft/HOLD. Source under simulation/swarm.mjs, retained exact returned trace under simulation/trace.json. Dependency-free JS. Executed run() in the session's JavaScript V8 isolate; the committed .mjs was constructed from that same function's toString() plus a console JSON printer. No Node/Bun checkout execution, no production build, no CI claim. Reproduce with Node 18+:
```sh
cd docs/xoencode/research/xo-003/simulation
node swarm.mjs > actual.json
node -e "const a=require('./actual.json'),b=require('./trace.json');if(JSON.stringify(a)!==JSON.stringify(b))process.exit(1);console.log(a.status,a.scenarios,a.admissionOrderings)"
```
Expected PASS 10 24 (reproduction command itself unexecuted here; actual V8 execution passed). No network, provider SDK, real inference or credentials.

| Case | Actual result | Peak leased children | Evidence |
|---|---|---:|---|
| 01 trivial | PASS | 0 | no unnecessary task |
| 02 concurrent logical admissions | PASS | 3 | fourth queued, waiting holds lease, parent/children progress, release starts queued |
| 03 reuse + independent review | PASS | 2 | compatible reused, fresh incompatible role, read-only review rejection, oversized context rejection, integrate evidence, retire |
| 04 heterogeneous capability | PASS | 2 | explicit optional degradation and required tool rejection |
| 05 local-only | PASS | 2 | no cloud mock, unknown OpenAI route rejected |
| 06 cancellation/failure | PASS | 3 | ambiguous held, duplicate ignored, interrupt freezes admissions, acknowledged settlement releases all reservations |
| 07 reconnect | PASS | 1 | cursor replay reconstructs visible state |
| 08 budget/provider | PASS | 1 | budget/unavailable/cloud denied, missing usage conservatively accounted |
| 09 ownership/backpressure | PASS | 1 | overlap queues, bounded queue rejection, invalid scope rejected |
| 10 mode/depth | PASS | 2 | request/off/depth guards, sustained value accepted |
| four simultaneous logical commands | PASS | 3 | all 24 serial orderings of 4 distinct request IDs; fourth queued |

Script uses synchronous single-authority admission; order permutations are not real concurrent threads or proof of transactional integration. Progress is scripted event, not model work. Cases 02–05, 09–10 intentionally end mid-run; nonzero reservations reflect live tasks, not orphan assertion. Case 06 ends with zero reservation and all terminal. Simulation covers a subset: no native asynchronous start ack, retries/generation, durable storage, actual path normalization/permission enforcement, real provider streaming, actual primary write claims, real model capability or cost estimation. All-local mock doesn't establish offline OpenCode startup. Event replay uses in-memory trace; durable execution and restart are untested. Simulator deliberately tiny; not production reference implementation.

## Adversarial review (distinct reasoning pass, no independent reviewer available)
- A cap based on active model streams is unsafe: startup, waiting, cancel cleanup and unknown effects must retain leases. Contract includes starting and reconciliation; mock collapses start to running.
- Native interrupt returns acceptance before cleanup. Need native awaitIdle + authoritative outcome; no release on ack. Existing host execution claims/outbox may resume across server restart; reconstruct leases before wake. Test race of recovery vs new spawn.
- Native permission creation accepts overrides and last-rule precedence; inherited raw rules alone do not guarantee monotonic restriction. Mock exact path allowlist is a toy, not sandbox. Prohibit hidden native delegation path and nested Code Mode bypass; gate all invocations.
- Simulator's ambiguous result accepts nonempty evidence string as proof, and dedup uses single event-ID set with no attempt generation. Real reconciliation needs typed authoritative outcome and generation correlation, independent from free text. No retry in mock; contract covers new generation.
- Mock queue scan may skip blocked entries indefinitely, does not recheck config/permissions after queue admission, does not model runtime capacity drift. Production require age/expiry, revalidation, global resource authority and atomic state. Mock estimates are synthetic and assumes usage within reservation; real overage must be accounted rather than assertion. Mock write ownership excludes primary; production requires root claim and enforced scope or serialized writes.
- No actual thread race, crash, billing, host offline network or GUI test. No PASS for those. No independent source checkout. No implication of Codex equivalence.

## Later host qualification gates (NOT RUN)
Use injected fake adapters and native host harness at pinned integration head. Test simultaneous native spawn paths incl. user/Code Mode with barrier, three leases including starting/waiting/cancelling, fourth queue and explicit queue-full, duplicated event and late stale attempt; per-provider capacity and global multiple-root fairness; root continues productive non-overlapping tool steps; child cannot delegate or escalate; reviewer cannot edit via shell or another native path; parent interrupts queued and running, await actual idle, ambiguous mutation never blindly repeated, kill host at pre-admission/dispatch/outbox/settlement windows and reconstruct; ensure no orphan nor double budget release. Test local-only with OpenAI/other internet denied, cached host and local model, record egress, offline cold boot and unavailable endpoint. Test per-model streaming absent, required tool absent, context overflow, unknown usage/price, cost overage, no billable fallback. Exercise desktop reconnect via durable replay, distinguish actual execution from stale presentation. Owner Windows evaluation before any acceptance. Need stock baseline evidence from XO-002; no production work here.

## Comparative evaluation
Use identical bounded repositories/revisions, tasks, acceptance tests, tools, permission scope and time/token caps. Tasks: tiny one-file fix, independent investigation+implementation, disjoint changes, adversarial review planted defect, tightly coupled task, interrupted side-effectful operation. Randomize run order, ≥5 repetitions per cell initially; retain raw event traces, model/provider versions, settings and seed where available; same models for stock OpenCode vs xoencode when possible. Codex comparison is ecological if model cannot be matched, not causal claim. Compare off/on-request/automatic/sustained; policy assist disabled baseline then controlled ablation. Human judges blinded to harness for correctness, review defects/false positives, patch/test quality. Report wall-clock including waiting/integration, leased vs actually executing concurrency/time, parent productive steps during child work, peak resources, token counts/cost (unknown distinct), independent defect discovery, merge conflicts, manual interventions, cancellation/recovery behavior and failures. Stratify model/route/task, report median/spread and failures not only successes. Same acceptance criteria across cells. No behavioral equivalence claim without empirical evidence.
