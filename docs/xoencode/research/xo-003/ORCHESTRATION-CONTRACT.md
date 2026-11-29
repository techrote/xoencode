# XO-003 — orchestration contract (proposal)

## Identity and state
A swarm ID is stable and maps to exactly one root session ID. Agent ID denotes a reusable logical worker and maps to one native child session (or explicit fresh replacement). Task ID denotes an immutable accepted objective; attempt ID/generation separates executions; command ID idempotency is scoped to swarm + caller + command; event ID scoped to stream and generation. Each task has parent root, child ID when allocated, explicit owner, deadline, immutable packet revision, provider/model selection, permission snapshot and write claim. IDs are not credentials. Native session/job IDs retained in mapping; do not reinterpret native session completion as task success without validation. Root task status separate from child status. Retire worker archives, does not erase provenance. One task per child at a time.

| Current | Command/evidence | Next | Lease |
|---|---|---|---|
| proposed | reject/off/invalid/no value | rejected/skipped | none |
| proposed | validate + reserve budget + queue admission | queued | budget only |
| queued | atomic admission incl. resource and permission recheck | starting | child + budget + write |
| starting | native accepted/start observed | running | hold |
| starting | definite not started | failed | release |
| starting/running/waiting/cancelling | delivery or side-effect outcome ambiguous | reconciling | hold |
| running | waits for dependency/approval/input | waiting | hold |
| waiting | dependency resolved + permission recheck | running | hold |
| running/waiting/starting | cancel/deadline/parent interrupt | cancelling | hold |
| queued | cancel/expire/parent interrupt | cancelled | release budget |
| cancelling | confirmed quiescence and known outcome | cancelled/failed/completed | release once |
| reconciling | authoritative evidence + quiescence | completed/failed/cancelled | release once |
| running/waiting | confirmed terminal outcome + result | completed/failed | release once |
| completed/failed/cancelled/rejected | duplicate/stale event | unchanged | none |
| idle agent | retire | archived agent | none |

Task terminal states immutable; integration has independent disposition pending/accepted/rejected/conflict. No unverified terminal result is integrated. Cancellation request in reconciling records intent, asks native interrupt if safe, but does not resolve ambiguity. A late successful result after cancel can be recorded as completed with cancellation race evidence, not silently applied. Root interruption freezes admissions and propagates to all owned tasks (including queued) but does not declare cleanup done. Root success requires all children terminal or explicitly cancelled and settled; no orphaned workers. Parent wait is a native wait at explicit dependency barrier, never an implicit spawn block.

## Scheduler
Default cap 3 leased children per root (starting/running/waiting/cancelling/reconciling). Root is not counted. Default depth 1; child cannot delegate, including indirect native or Code Mode calls. Queue capacity proposal 4 pending tasks per swarm; idle agents not active. Queue full returns explicit rejection (no unbounded retry). Lower cap allowed by user, cannot lower below outstanding leases except drain. Per-provider max in-flight turns, host/global memory/compute budget and primary capacity reserve; use actual configured/observed model capacity, especially local VRAM and KV cache. Distinguish logical child lease from provider turn permit: waiting child occupies logical lease; release turn permit only after confirmed idle. Queued task reserves budget but not execution slot. Do not start a worker if doing so would starve primary; if one local engine serializes all calls, time-slice and report lack of simultaneous inference rather than fake concurrency. Explicit CPU/RAM/VRAM and wall-time limits are estimates, not guarantees. Multiple roots share provider pool; weighted round-robin across roots, FIFO among eligible within root, skip blocked only with age bound; promote oldest eligible after release, expire or surface prolonged blockage. No permanent deadlock on overlapping paths; reject cyclic task dependency and do not hold child awaiting its own queued successor.

Atomic local transaction/reducer:
```
submit(c):
  lookup(commandKey); if existing return existing disposition
  validate root ownership, mode, depth, packet, scope, permissions, provider, budget
  reserve estimate + persist queued task + emit durable event atomically
  pump()
pump():
  for eligible oldest queued task:
    transaction:
      recheck epoch, parent alive, provider/permission/budget/claim
      if leased(root) >= 3 or resource unavailable: leave queued
      else persist starting + lease + stable native session/attempt IDs
    outside transaction: native create/resume/prompt using stable admission ID
    on definite reject -> settle; on uncertain dispatch -> reconcile
on_native_event(task,attempt,event):
  reject stale generation, dedup event, apply valid transition atomically
  on terminal AND confirmed idle + known outcome:
    settle usage, release exactly once, persist result pointer and event
  pump(); notify parent through existing outbox
```
No await/network call between reading cap and reserving. Use host synchronized service/DB transaction, unique task/lease keys; on crash enumerate native active IDs + claims + pending outbox before reopening gate. If multiple local server processes exist, one owner per project/swarm or shared transactional lock; no in-memory per-renderer counters. Do not infer idle from missing stream or GUI disconnect. Unresolved ambiguity continues consuming lease/write claim until human reconciliation; show blockage and do not admit around it. Native resume may automatically restart a claimed execution: ensure lease reconstruction before it can launch. Preserve native provider retries; avoid double-wrapping. Retry a failed read-only/no-side-effect attempt only with new generation, explicit bounded retry policy and remaining budget; no automatic reissue of ambiguous mutation, native tool call, prompt admission, payment or write. Record intent, native ID, dispatch observation, outcome, and reconcile against native history/diff/outbox. Default timeout is task deadline, independent of model stream silence; timeout initiates cancel, not instant release.

## Policy
- off: no child admissions; drain/cancel existing only explicitly.
- on request: user asks for delegates or approves explicit plan; still guarded.
- automatic: primary proposes when independent work yields value (parallel investigations, disjoint implementation, independent review, costly test analysis); single agent for trivial edits, tightly coupled work, small context or constrained provider. Native tool return records admission/denial. No worker just because slot idle.
- sustained: explicit user mode, longer bounded workstream horizon, reuse compatible specialists, reevaluate after each result, stop at acceptance, no value, deadline or budget. Still no quota to fill.
Optional policy model may rank finite proposals; validate JSON schema, limits, roles, cost, fallback and no mutations; no remote model required. Time out to primary/native heuristic; abstain is valid. Role examples: implementation, investigation, reviewer, test/evidence. Select on capability, independence, cost, context and workload rather than vendor. Reuse only same workspace, compatible role/model/scope/permissions, idle session and task continuity; reset packet and bound retained context, fresh context for independent review or incompatible model/role/security domain. No privilege upgrade by reuse. Retire idle after mission or user request, retain transcript.

## Packet and result
```ts
type TaskPacket = {
 swarmID:string; taskID:string; parentSessionID:string; attemptID:string;
 objective:string; acceptance:string[]; role:string;
 context:{summary:string; refs:{path:string; revision:string; digest?:string; range?:string}[]};
 baseRevision:string; readScope:string[]; writeScope:string[];
 effectivePermissionsRef:string; providerModelRef:string; requiredCaps:string[];
 deadline:string; budgetReservationID:string; dependencies:string[];
 resultSchemaVersion:1; packetVersion:number
}
type Result = { taskID:string; attemptID:string; status:"succeeded"|"failed"|"cancelled"|"ambiguous";
 summary:string; evidence:{ref:string; digest?:string; observedAt:string}[];
 changes:{path:string; baseDigest?:string; resultDigest?:string}[];
 tests:{command:string; outcome:string; artifact?:string}[];
 blockers:string[]; usageRef?:string; provenance:{sessionID:string; modelRef:string} }
```
Packet limit proposal 16 KiB serialized AND model context fit after system/tool/history/output reserve (lower wins); trim refs selectively, never remove acceptance or permissions to fit. Mock 128-character limit is intentionally synthetic. Fresh child gets task and references, not entire parent conversation; inherited/forked context only where needed and allowed. Summaries carry source ref/hash, generation, omissions; no hidden reasoning. Distinguish direct observation from model assertion. Explicitly ask for tests and dissent; no fabricated progress.

## Mutation ownership
Prefer primary as sole writer, read-only specialists for MVP. When authorized disjoint writes, assign canonical normalized path sets including rename/delete targets, generated files and command side effects. Scope claims advisory unless native permission/sandbox checks enforce; claim gate prevents concurrent declared overlap, does not prove shell safety. Default read-only reviewer needs enforced read-only tool allowlist (including shell restrictions, network/MCP side effects as applicable). Parent claims its own writes too; no simultaneous same-scope writes. Shared working tree cannot guarantee isolation merely by naming files; use existing native worktree/workspace isolation if needed and confirmed; otherwise serialize writes or return patch suggestions. Require base digest/revision and explicit parent application; reject conflicts, rerun tests after integration; no auto-merge. Effective permission = intersection(parent effective policy, child role, task scope, current user grants). Deny dominates; ask remains ask unless authorized by host, never child self-grant. Last-match host rules require actual enforcement at invocation; do not append allow override. No delegation grants extra filesystem, shell, network or secrets access; host owns credential storage and approvals. Parent must not wait for child to acquire resource parent holds.

## Observability and GUI
Native session log replay + swarm metadata/ledger events; monotonic local stream seq, event ID, schema version, timestamp, swarm/root/task/attempt/agent/session IDs, causal command or native event ref, event kind, old/new state, reason, model ref, usage status, evidence ref. Durable: admitted, queued, leased, started, waited, resumed, message admitted, cancellation requested/ack/quiescent, ambiguous, settled, integrated, retired, budget reserved/reconciled. Ephemeral: verified stream/activity (not percent-complete invention). User sees primary and up to 3 leased workers, queued and unresolved states, model names, ownership, progress based on real activity, outcome/usage unknown, cancel controls. Snapshot at watermark + replay after watermark, dedup, detect gaps and reload; native log sequence has shared aggregate gaps, respect Synced marker rather than assuming consecutive native seq. GUI disconnect doesn't cancel; durable presentation is not a promise of durable execution, recover claims and native sessions before resuming; display unknown when process gone. Keep local, opt-in telemetry only. No reasoning traces required.

## Trace examples
Trivial: root progress -> no proposal accepted -> root completes. Parallel: admit A/B/C -> root progress and child activity -> D queued -> A waits (slot retained) -> B terminal/idle -> D starts. Failure: C cancel requested -> native interrupt accepted -> lease held -> idle + known outcome -> settle once. Unknown: tool dispatch -> transport loss -> reconcile, no automatic retry -> evidence + idle -> settle. Native outbox can deliver completion independently of GUI; parent explicitly integrates only once. Simulator is abstract subset; see QUALIFICATION.md.
