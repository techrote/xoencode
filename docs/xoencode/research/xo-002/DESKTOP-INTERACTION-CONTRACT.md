# XO-002 — Desktop interaction contract (design only)

Fork `dev` at [ddd0febe31ac516ecf5152c44de5a7807a8895ac](https://github.com/techrote/xoencode/commit/ddd0febe31ac516ecf5152c44de5a7807a8895ac), tree `94605cd6727c9b92e01d3c23ce66328d46e2b085`. Upstream live `dev` reference [e28bdb39e50d3724db70452ba465f5474d1c1f9b](https://github.com/anomalyco/opencode/commit/e28bdb39e50d3724db70452ba465f5474d1c1f9b); upstream reference metadata only, not separately audited. All source citations pinned to the fork.

Existing OpenCode session timeline and composer retained. Native child status strip has model/status/back-to-parent but no composer (E17). Use experimental GUI Panel and session.header Slot and session.panel menu (E16); authenticated server client and scoped RPC, no separate Electron main process plugin unless necessary.

## Textual mockup

```text
Parent session header                              Swarm 2/3 [Open]
+---------------------------+----------------------------------------+
| Native parent timeline    | SWARM 2 active / 3 max   Automatic    |
| User request              | Primary local-a/build: editing        |
| Parent tool events        | W1 scout  local-b/research: tool wait  |
| Native child receipts     |    Inspect API seams [Open] [Stop]    |
|                           | W2 review local-a/review: approval    |
|                           |    Review changes [Open] [Review]     |
|                           | W3 test local-b/test: queued          |
| Existing composer         | Prior tasks: completed/failed/cancel  |
| [send/steer/queue/stop]    | [Assign] [Settings] [Drain/Cancel]    |
+---------------------------+----------------------------------------+
```

Fictional example identifiers and states, not observed live. Collapsible resizable panel, native navigation, preserve parent draft, focus, scroll and route. Inspect native child transcript, explicit redirect instead of child composer. Keyboard access; no modal blocking the parent; no percentages or hidden reasoning.

## Proposed authoritative state and commands

Root projection: serverID, rootSessionID, policyRevision, mode, configuredMax, occupied, queued, freshness, worker list, primary status, approval references, reconciliation status. Worker: taskID, logical workerID, attempt, childSessionID (nullable until created), parentID, role, task summary, requested/actual provider/model/variant, status, public activity event, timestamps, pending native approval ID, scope/lease, result references, integrationStatus, error/reason. Server persists; GUI stores layout only. Key by server+session, never bare session ID.

Commands: setPolicy(expectedRevision), assign(idempotencyKey, role, model, task, scope), redirect(workerID, expectedAttempt, text, steer|queue), cancel(workerID, attempt), drain (no new work), cancelAll (explicit confirmation), inspect child, native approve/reject with session/request ID. Server validates ancestry, scope, model, state and revision; stale request returns conflict and refresh. Cancel receipt is not terminal; never auto-approve or blindly retry ambiguous side effects. Model switch applies next safe step/run. Show explicit unavailable state, no hidden fallback.

Mode off = stock; on request = user dispatch; automatic = task-driven model delegation under policy; sustained = bounded useful follow-up via safe idle/completion, not perpetual loop. Default max 3 children; 0 blocks new admissions; decrease drains. On disabling with active workers ask drain or cancel, then preserve normal UX. Available tool-capable chat model selection per role, explicitly user-authorized. No required OpenAI account.

| UI state | Source / mapping |
| --- | --- |
| queued | P durable task, no lease. |
| admitting | P reserved lease, count occupied. |
| running / model wait | Native execution and request/step boundaries; if absent show unknown. |
| tool wait | Native Tool.Called/progress until result; visible tool name. |
| approval/question wait | Native descendant permission/form; existing dock. |
| redirect pending | Native message ID accepted; show until delivered/promoted. |
| cancelling | Native cancel accepted but active cleanup pending. |
| idle + background work | Native idle with outstanding jobs; do not misreport completed. |
| completed | Native settled result + relevant work settled; separate review/integration status. |
| failed/cancelled | Native terminal error/interruption/job status and evidence. |
| disconnected/restoring | Stale snapshot labelled; no false idle or destructive command. |

Native anchors E05/E08/E10/E11/E19, exact wire event names to map in implementation. Proposed states are not native event IDs.

```mermaid
sequenceDiagram
    participant U as User / parent GUI
    participant S as Server adapter
    participant P as Native parent
    participant C as Native child/job
    U->>S: Enable mode and cap
    P->>S: Delegate task
    S->>S: Validate and reserve lease
    S->>C: Admit and start or steer
    S-->>P: Child handle
    P->>P: Continue independent work
    C-->>S: Native activity and result
    S-->>U: Revisioned projection
    C-->>P: Background result
    S->>S: Settle lease / dispatch queue
    U->>S: Redirect or cancel
    S->>C: Native prompt or interrupt
```

Reconnect: buffer events during authoritative snapshot, compare revisions, re-fetch on gap, follow durable session logs where needed. Global event SSE misses disconnected events (E18). Keep-running GUI close distinct from server restart; reconstruct leases from claims/jobs before dispatch. Multiple windows see same authoritative state. Preserve stale/unknown status during disconnect.

Acceptance: show real 0–3 active workers, queued fourth, actual model/provider labels, native child transcript and request dock, redirect visible, cancellation settling, parent interaction during work, reconnect same child IDs, no false count, disabled parity. Test rapid session switches, two windows, resize, keyboard focus, stale revision conflicts, disconnected control. Fixture mockups are not physical evidence; see A01–A10 in DESKTOP-BASELINE.md.
