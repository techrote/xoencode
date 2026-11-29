# XO-004 — FOUNDATIONS-CONSOLIDATION
**Draft/HOLD — architectural consolidation, not production implementation.** 2026-11-29. Common base ddd0febe31ac516ecf5152c44de5a7807a8895ac, tree 94605cd6727c9b92e01d3c23ce66328d46e2b085. All three lane heads are based on precisely this revision; their changes are documentation/isolated research. No merges or changes to other lanes.

## Decision
Adopt OpenCode 2 as the execution engine. xoencode adds collaboration governance and a session-integrated projection, not a second multi-agent engine. Public Codex is a behavioral comparator, not a dependency or code donor. Source-level discovery establishes independent native sessions, asynchronous child jobs, per-child model overrides, follow-up, interruption, structured Code Mode agent output, durable inboxes/claims/reports, permissions and a desktop extension seam. The unresolved work is a strict family-wide admission and settlement boundary, task-level coordination and policy, safe scoped authority, and useful presentation. Reuse native execution, context, model protocols, transcript, approvals, job registry, event logs and recovery wherever safe. Do not write another provider SDK, runner, job queue for model turns, event transport, persistence system or Electron app.

## Reconciliation
- XO-001: [report](https://github.com/techrote/xoencode/blob/ab973909f1fcebed0a1c0699d56d733e0c1f206e/docs/xoencode/research/xo-001/REPORT.md), [transfer matrix](https://github.com/techrote/xoencode/blob/ab973909f1fcebed0a1c0699d56d733e0c1f206e/docs/xoencode/research/xo-001/TRANSFER-MATRIX.md), [behavioral contract](https://github.com/techrote/xoencode/blob/ab973909f1fcebed0a1c0699d56d733e0c1f206e/docs/xoencode/research/xo-001/BEHAVIOURAL-CONTRACT.md). Public Codex V2 default is four total slots including root, unlike V1 six spawned threads. Distinguish identities, active turns and residency. Transfer observable behavior, not private model identity, effort mapping, entitlement or hidden prompts. Primary productive, selective parallelism, bounded task packets, reuse, review, wait only on dependencies.
- XO-002: [report](https://github.com/techrote/xoencode/blob/50f814018192bd5b433adf2ec6b07bb1e889bea8/docs/xoencode/research/xo-002/REPORT.md), [integration matrix](https://github.com/techrote/xoencode/blob/50f814018192bd5b433adf2ec6b07bb1e889bea8/docs/xoencode/research/xo-002/HOST-INTEGRATION-MATRIX.md), [desktop contract](https://github.com/techrote/xoencode/blob/50f814018192bd5b433adf2ec6b07bb1e889bea8/docs/xoencode/research/xo-002/DESKTOP-INTERACTION-CONTRACT.md). Native SubagentTool already launches global background job and returns handle; code mode path waits, separate capacity; direct session API bypasses the tool. Existing child status and native approval UI reused; experimental Panel/Slot and authenticated RPC candidate.
- XO-003: [report](https://github.com/techrote/xoencode/blob/0370f202e9107cc9ef38528b94acc09844e05689/docs/xoencode/research/xo-003/REPORT.md), [orchestration contract](https://github.com/techrote/xoencode/blob/0370f202e9107cc9ef38528b94acc09844e05689/docs/xoencode/research/xo-003/ORCHESTRATION-CONTRACT.md), [provider contract](https://github.com/techrote/xoencode/blob/0370f202e9107cc9ef38528b94acc09844e05689/docs/xoencode/research/xo-003/PROVIDER-CONTRACT.md), [qualification](https://github.com/techrote/xoencode/blob/0370f202e9107cc9ef38528b94acc09844e05689/docs/xoencode/research/xo-003/QUALIFICATION.md). Deterministic local admission, no paid/remote dependency, capability/usage uncertainty. Simulator establishes only abstract control behavior; native host must be qualified. No mandatory inference supervisor.

## Consolidated design decisions (proposals for owner approval)
| Topic | Selected | Reason / boundary |
|---|---|---|
| Engine | Native Session/Job/Tool/Provider/Model | No duplicate model loop; native role/model and execution machinery. |
| Control authority | Single managed local server, one enabled root family initially; pure policy module + thin core adapter | Renderer not authority. Multiple roots preserved stock; multi-process/global orchestration deferred. |
| Admission | Three child leases including starting, waiting, cancelling, reconciling; root exempt; depth one | Native depth is not sibling cap. Lease tied to task/attempt and child session, not stream. |
| Backpressure | First executable witness rejects excess explicitly (no native input admitted); full MVP bounded queue 4, expiry/eligibility | Native per-session inbox is not family queue. No silent parked native work. |
| Policy | Feature opt-in, off = stock; first slice on request; automatic then sustained | Neither idle-slot pressure nor effort label triggers delegation. Native primary productive. |
| Mutations | Primary sole writer first; workers allowlisted read-only; no shell/MCP/unchecked plugins | Native permissions are not process sandbox; scope enforcement must be verified before writes. |
| Context | Fresh child + bounded packet; compatible idle reuse only for continuing work; fresh independent review | Native create, reuse, context/compaction, no hidden traces; fork/snapshot transfer deferred. |
| Provider | Native routes, explicit model/variant, local-first fixture; no unapproved remote use | Capability declarations may be optimistic; no silent fallback. Astra/Terra optional aliases, no availability claims. |
| Messaging | Native admitted prompt/report IDs, steer at safe step; true queue-only with resume:false only if tested; follow-up separately gated | Native queue delivery alone may still wake idle session. No invented mailbox. |
| Recovery | Reconcile native claims/jobs/outbox before enabling admission; quarantine unknown/over-cap; no blind side-effect replay | Native shutdown retains claims, resume is at-least-once. |
| GUI | Native session header/panel via experimental GUI extension, server revisioned snapshot/RPC | Existing transcript/approval and primary composer retained; UI displays authoritative occupied count. |
| Packaging | Distinct product/service/profile identity, exact bundled fork CLI; Windows owner qualification | Avoid stock service contamination and downloaded upstream runtime. |

## Architecture
```
Native primary session -- native delegation intent --> typed task/lease admission
        |                                  |             (local server authority)
        |                                  v
        |                        native child session + job
        |                                  |
        +<---- native inbox/report outbox --+
                           |
                 native logs + minimal task ledger
                           |
              authenticated projection / desktop panel
```
Native sessions can exist idle without occupying a lease. Root normal turn completion/idle is not mission closure: child reports may legitimately wake parent. Explicit stop-tree freezes managed admissions and cancels/drains children; distinguish ordinary root steering from mission stop. One active attempt per child. Follow-up on active same task may coalesce only with valid generation; new task requires settled predecessor and new reservation. Release only after terminal evidence + verified idle + no outstanding owned work/wake + reconciliation. A terminal event alone cannot authorize release.

## Principal new finding from XO-004
Native run coordinator owns one busy period per key (session); it sets its execution map before asynchronously invoking started hook, and its settle function can start a successor directly if a late pending wake survived. Native started/settled hooks have infallible typed Effect signatures; neither a before-tool hook nor an observer of started events is an adequate rejection boundary. Native Session.prompt admits input before wake; onAccepted runs after wake. Thus placing a guard only at SubagentTool or onAccepted is insufficient. Select typed pre-admission at managed intent boundary PLUS a lease-validation fence covering every new native drain including internal successor, and validate that all other paths cannot execute or mutate managed children outside policy. Do not implement queueing as a hidden native wake failure. See NATIVE-MATRIX and IMPLEMENTATION-PLAN.

Separate direct generation and shell paths exist outside session drain. Strict mode must deny unapproved direct actions and bypasses, not simply count drains. Exact patch design needs real checkout characterization and native tests; do not imply completed integration.

## Next implementation
Start XO-005 — NATIVE-ADMISSION-VERTICAL-SLICE only with owner approval. Build narrow controlled-path, feature-gated, fake-provider native root + three workers, typed fourth rejection, productive primary, actual native completion/reuse/stop, route audit and no unguarded alternative starts. Desktop panel consumes same server snapshot in a subsequent part of the vertical slice, not a separate runtime. Do not claim full MVP until queue/recovery/permissions/offline/Windows gates pass. See IMPLEMENTATION-PLAN for ordered milestones and QUALIFICATION for acceptance crosswalk. No production changes in this mission.
