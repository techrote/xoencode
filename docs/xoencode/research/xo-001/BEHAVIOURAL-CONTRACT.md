# XO-001 — Minimal behavioural contract

**Draft/HOLD — source inspection only, not runtime qualification.**

Delivery: [techrote/xoencode dev @ ddd0febe31ac516ecf5152c44de5a7807a8895ac](https://github.com/techrote/xoencode/commit/ddd0febe31ac516ecf5152c44de5a7807a8895ac); tree 94605cd6727c9b92e01d3c23ce66328d46e2b085.
Reference: [openai/codex main @ 4999d8167b3c3c3204e3fd2c32779740952c5e9c](https://github.com/openai/codex/commit/4999d8167b3c3c3204e3fd2c32779740952c5e9c); tree 960ce9240290980e5e41c78f0e14f2e222e010f7. Read-only. Inspected 2026-11-29 UTC.

PROPOSED semantics, not upstream API or architecture mandate. One root owns mission, critical path, review, integration and final answer. Worker stable agent_id/root_id/parent_id/canonical task path/role/capabilities; each assignment new task_id/turn_id/generation, dependencies, scope, context mode and expected output. Distinguish logical identity, loaded residency and active task. Default root + zero to three active workers; depth one and bounded retained pool proposed, not upstream V2 parity. Trivial tasks need no worker. Disjoint write scopes, generation fencing and atomic admission are proposed deterministic guards.

| Command | Observable semantics |
|---|---|
| spawn(task, role, context, scope) | Admit and start child; accepted identity or rejection, not final result. |
| message(agent, envelope) | Queue-only, no idle wake. |
| followup(agent, task) | New generation; starts idle turn or reaches running worker at documented boundary. |
| wait(dependency, deadline) | Event-driven wake/timeout/user steer. |
| interrupt(agent, generation) | Request stop, return receipt and prior state; settlement separately observed. |
| retire(agent) | Release identity after safe cleanup; not completion. |
| list/snapshot(root) | Relationships, status, slots, tasks, unresolved operations. |
| stop_tree(root) | Close admission, interrupt/join owned tasks, report cleanup failure. |

V1 close/resume and V2 interrupt/eviction differ; retire is xoencode abstraction, not a claimed V2 native tool. Adapters may project V1 status waits or V2 mailbox wait. No nesting or remote controller required.

## State and event vocabulary

Agent allocated, idle, running, interrupting, interrupted, error, retiring, retired; optional unloaded residency flag. Task requested, accepted, running, completed, failed, cancelled; request can reject pre-allocation. Approval pending orthogonal. Events: spawn_requested, spawn_accepted, spawn_rejected, agent_state_changed, task_started, task_finished, message_accepted, message_consumed (when observable), result_available, wait_woken, wait_timeout, interrupt_requested, interrupt_settled, approval_requested, approval_resolved, agent_retired, tree_stop_requested, tree_stop_settled, cleanup_failed.

Envelope: event_id/root_id/agent_id/optional parent_id/task_id/generation/sequence/timestamp/kind/correlation_id/payload, actual resolved provider/model/effort and scope, errors, evidence paths and result disposition as appropriate. No hidden reasoning required. Distinguish acknowledgement from observed state; no global order or exactly-once cross-process claim. Reconcile ambiguous delivery instead of blind retry. Obsolete generation cannot mutate current task state.

## Representative traces

- Productive root: spawn A for read-only investigation; A starts; root implements independent fixture while A blocked; A result queued; root reviews and integrates.
- Fan-out: A/B/C independent scopes active; D denied/queued; root proceeds; B completes, slot released; reuse B or admit D.
- Independent review: root patch -> reviewer gets pinned diff and criteria -> reports evidence/defects -> root fixes and reruns checks; self-approval not independent.
- Reuse: A completes task1 -> idle -> queue note without wake -> followup task2 same ID/new generation -> result -> optionally retire.
- Interrupt: request stop A:task1 -> acknowledgement -> settle tool/inference -> cancelled -> late task1 result stale -> followup or retire. User steer wakes waiting root.
- Failure: spawn reserve -> startup fails -> cleanup pending slot/edge -> rejected receipt; child error -> error result -> choose retry/new task after reconciliation. Tree stop joins or reports unresolved cleanup.

## Candidate acceptance

Not run; use fake providers/barriers, assert event order and identity, retain logs and scope evidence. Separate model quality from deterministic tests.

### A01

**Typed dispatch.** Mock valid and invalid tool calls; only allowed compatible tools accepted, unknown/disabled returns explicit error, no child; no vendor auth.

### A02

**Productive root and policy.** Barrier holds worker; root completes unrelated local tool step before release. Independent fixture delegates when proactive enabled; explicit-only does not absent authorization. Only wait if dependency blocks next step. Separate model-quality test later.

### A03

**Creation and lineage.** Accepted spawn returns stable agent ID, parent, task/path and status before result; duplicate invalid ID fails; interruption before acceptance leaves no ghost.

### A04

**Bounded fan-out.** Root + three gated worker turns overlap; simultaneous fourth worker denied/queued, never fourth active. Release/interrupt one admits next. Nested call cannot evade tree cap; optional depth-one reject; root remains runnable.

### A05

**Effective config.** Role and model/effort selection records actual settings; unsupported override returns error or defined fallback; cannot broaden parent permissions.

### A06

**Context/compaction.** Mark retained/unretained facts, ancestor role and action approval. Fresh sees allowed retained context+task; snapshot sanitized; no live handle or old approvals. Compaction preserves task identity and authority.

### A07

**Write scope.** Root/workers edit disjoint files concurrently; overlapping request blocked/reconciled before edits. Reviewer receives immutable diff/evidence; root resolves integration.

### A08

**Delivery.** Queue-only idle message does not wake; follow-up starts new task on same ID, running target receives at defined boundary. Maintain provenance/order, distinguish accepted/consumed; reconcile duplicate request IDs.

### A09

**Wait.** Wait wakes on message/result or user steer, bounded timeout distinct; barrier test no lost wake or busy-poll. Wake summary separate from payload.

### A10

**Review.** Result attributed to exact generation, evidence and changed paths; root verifies and records independent review disposition. Completed is not accepted.

### A11

**Reuse/retirement.** Complete releases active slot; same agent follow-up new generation retains allowed context. Retire releases identity resources; optional eviction preserves ID/config, does not replay task.

### A12

**Interruption.** Request interrupt, confirm settlement or report incomplete; fence stale late output; retain ID, then new task. Root stop joins owned work and blocks new writes.

### A13

**Failures.** Inject spawn/provider/tool/delivery/shutdown failure. Explicit errors, preserve evidence, release reservations once where safe, no absent result marked success; reconcile before retry.

### A14

**Provider neutrality.** Fake providers A/B with different wire shapes same host semantics; capability mismatch has defined fallback/denial; no mandatory ChatGPT/Codex credential or equal-quality claim.

### A15

**Permissions.** Worker cannot exceed approved scope; approval targets correct agent/turn/action; denial and interruption observable; no inherited grants.

### A16

**GUI projection.** Replay root/three worker events into Desktop host; correct lineage/activity/error/idle/interrupt/pending approval. User action routes selected agent/turn; reconnect snapshot reconciles, no pixel parity.

### A17

**Resources and shutdown.** Fake usage/limits; distinguish active, retained, resident and provider usage. Stop one tree while other root continues; join and report unresolved failures.

Non-goals: Codex Rust transplant, mandatory Codex login, hidden inference/service reconstruction, paid API, proprietary GUI clone, unbounded recursion, broad OpenCode redesign or exact-once remote guarantee. Optional model classification/summary only if measured valuable.
