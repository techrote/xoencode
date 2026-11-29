# XO-002 — Native desktop architecture and extension decision

29 November 2026. **Source investigation; runtime qualification BLOCKED; Draft/HOLD.** No production code.

Fork `dev` at [ddd0febe31ac516ecf5152c44de5a7807a8895ac](https://github.com/techrote/xoencode/commit/ddd0febe31ac516ecf5152c44de5a7807a8895ac), tree `94605cd6727c9b92e01d3c23ce66328d46e2b085`. Upstream live `dev` reference [e28bdb39e50d3724db70452ba465f5474d1c1f9b](https://github.com/anomalyco/opencode/commit/e28bdb39e50d3724db70452ba465f5474d1c1f9b); upstream reference metadata only, not separately audited. All source citations pinned to the fork.

## Conclusion

OpenCode 2 already provides independently running native child sessions, asynchronous result delivery, follow-up steering, per-child provider/model selection and an Electron GUI with session extension contracts. The critical missing layer is *policy*, not another inference runner. Select an isolated provider-neutral orchestration/admission package, a thin native execution adapter and a session-integrated GUI plugin. Plugin-only is a useful controlled-path prototype, not yet a strict family-wide cap. XO-004 decides the concrete integration; XO-001/003 are independent lanes.

## Repository and package map

Live fork dev matched supplied historical baseline. Recursive tree returned 17,422 entries, truncated=false. Git commit object recorded tree above. Open PR collection empty at discovery; XO-001 branch at base, XO-003 at `55b424c80d68fc4b027b39ca118542930c7707ae`. No cross-lane edits; upstream read-only.

| Package | Role / seam |
| --- | --- |
| desktop | Electron main/preload/renderer, local service, IPC, lifecycle and packaging; E01–03/E20. |
| app | Shared Solid GUI, session routing/composer, sync, request docks, extension host; E03–04/E16–19. |
| gui-plugins | Built-in header and panel examples, desktop integrations; E16. |
| session-ui | Conversation/timeline and progress UI used by app; [packages/session-ui/src/timeline/session-timeline.tsx](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/session-ui/src/timeline/session-timeline.tsx), E17. Timeline file tree-confirmed, not exhaustive projection review. |
| core | Native session, inbox, runner, job, provider/model and permission services; E04–15. |
| ai/schema | Provider protocols, transport, common model and tool identity; E12–13. |
| plugin | Effect/promise server domain and experimental GUI SDK; E15–17. |
| protocol/server/client | Typed API, server handlers and GUI client; E04/E09/E11/E18. |
| simulation/tui | Both manifests in tree; simulation potential fixture dependency, not audited API; distinct terminal surface, not required delivery seam. [packages/simulation/package.json](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/simulation/package.json), [packages/tui/package.json](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/tui/package.json). |

## Desktop and native loop

Electron configures identity, single-instance lock and renderer scheme, opens early window at ready, imports desktop layers, starts main GUI plugins and waits for will-quit (E01). BackgroundService adopts/starts CLI sidecar, emits SidecarChanged, normally outlives GUI unless keep-running disabled; reused dev service has different ownership. Isolated development service may bind 0.0.0.0; do not assume local-only from dev smoke (E02). DesktopApp maintains sidecar ServerConnection for window lifetime and renders shared AppInterface; web platform chooses origin/configured server, lacks Electron main IPC. TUI separately defined (E03).

Composer contract distinguishes send, steer at next step, queue until idle. POST /api/session/:sessionID/prompt durably admits input and returns before completion; optional message ID is idempotency key. Handler delegates to Session.prompt, inbox reconcile/admit/wake (E04). Exact GUI composer-to-client callsite not independently traced; linkage inferred from host contract. SessionExecution uses process-local run coordinator; runner builds transcript, model request and tool set, streams calls and executes local tool fibers before step settlement (E05). Observe hooks/step boundaries; do not duplicate model loop. Experimental idle hook can admit new input before idle, and native child notices wake parent; it excludes failures/interruption/control-only drains (E15).

Server SSE is volatile, disconnected events missed. GUI sync listens and refetches on connection; durable per-session log supports after sequence/follow (E18). Snapshot/replay necessary, not a polling renderer.

## Native subagent semantics

Native SubagentTool checks role, permission, depth, parent relationship; explicit model override wins over agent config then parent model; creates child or switches existing role/model. Initial prompt admitted with resume:false when child not running; SubagentJob.start launches background job keyed by child ID and returns immediately. Follow-up to already running child joins run; new child fresh conversation, needs explicit task brief. Native session create inherits location, metadata, permissions and cwd if omitted. Fork API copies history separately (E06/E09). Shared location is not isolated workspace.

Global job outlives launching plugin, resumes native execution, only explicit cancel interrupts child rather than server shutdown. Synthetic result carries child ID, agent, status and notification ID, and may represent idle child with background descendants still running. Parent instructed to continue non-overlapping work rather than poll. Model can invoke tool where available/permitted; effective automatic/sustained task decomposition remains unverified (E08).

Depth default 1 generation, configurable; not sibling count. No sibling cap in inspected normal tool. Code Mode agent() differs: script waits, per-script 16 agents concurrent, 100 total, child interrupted if script stops; no shared three-worker limit. Direct REST session.create with parentID calls core directly without explicit tool depth/role guard in inspected handler (E07/E09). Session coordinator controls same-session drains, not demonstrated family cap. Strict policy must cover native tool, Code Mode, direct create+prompt/resume and restart. No claim of exhaustive bypass audit.

Experimental wait is process-local idle; interrupt returns before cleanup. Experimental Job.cancel targets background job. Release only after native settlement, not receipt or text idle. Session.remove interrupts and recursively removes descendants, so retire logically and preserve transcript (E10/E11).

Shutdown preserves claim/running Job row; restart resumes orphaned execution at least once and limits attempts. Ambiguous non-idempotent side effects may replay; no exactly-once promises. GUI disconnect vs server restart separately tested (E10).

## Provider neutrality and workspace safety

Model.Ref = providerID/id/optional variant; override validated against available chat models and variants, non-chat rejected; stock tool description allows explicit user-requested override only. Saved role selection must be explicit authorization, not silent provider changes. Session switch can apply to future safe steps, not guaranteed mid-stream. Native catalog/resolver/request build transport and tool definitions. OpenAI-compatible chat is wire compatibility, not account dependency; Anthropic implementation exists. LM Studio/Ollama tests demonstrate configurable baseURL including /v1 and config updates (E12–13). Tool-capable chat model required; validate endpoint/auth, tool streaming, capability, context, variant and cancellation. No proprietary supervisor; no forced paid or OpenAI fallback. Actual mixed-provider runtime unverified.

Inherited session permission rules, configured denies, per-session/agent/resource checks, resolved write-target authorization and shell parser/policy exist (E14). They are not process sandbox; shell/MCP/subprocesses may bypass simplistic prompt/path restrictions. Use read-only specialists initially; primary integrates. Write-enabled tasks need canonical path leases and enforcement at actual mutation boundary, deny unchecked shell/MCP or prove worktree/process isolation. Approval routing traverses descendants (E19); retain native approval and user identity, never grant auto-approval because delegated.

## Extension assessment

| Alternative | Coverage and maintenance | Windows / testing | Verdict |
| --- | --- | --- | --- |
| GUI + server plugin | Panel, Slot, session client, RPC, session/tool hooks; minimal drift but experimental APIs; per-location plugin lifetime and bypass paths | Existing Electron packaging; controlled fake tests | Useful restricted prototype; not proven universal admission. |
| Thin core patch + GUI plugin | Central guard at execution claim/wake and recovery; avoid duplicating native jobs/runner; small reviewed upstream diff | Bundle matching CLI, deterministic host tests + physical GUI | Viable and selected. |
| Isolated policy package + native adapter | Pure state/leases/queue, no provider SDK or GUI dependency; adapter owns host lifecycle | Unit tests independent of host; same desktop build | Selected combined with thin patch. |
| Deep fork/new runner | Duplicated model/tool/permissions/persistence; high upstream drift | Expensive and regression-prone | Reject absent demonstrated blocker. |

Server plugin domains expose agent/model/session/event/RPC/permission/tool/worktree and before-tool hook can fail; session.idle experimental (E15). GUI Definition explicitly `gui-experimental`, synchronous window setup and optional async main. Real details/context renderer registers header slots and panels, session.panel menu contract exists; authenticated ServerRef client avoids leaking sidecar creds (E16–17). BuiltinPanel is not stable third-party ABI. Existing child bar shows status/model/back-to-parent but no child composer: explicit redirect command through scoped adapter, using native prompt steer/queue and interrupt. Not a new renderer.

## Implementation direction (proposed)

Pure policy receives opaque IDs, user mode, role/model preferences, assignment, leases, queue, state/events and injected clock/store; no Effect/provider SDK/Electron/cloud dependency. Core adapter invokes Session.create/prompt/switchAgent/switchModel, SubagentJob.start, Job.cancel and native execution events. Atomic server-owned per-root admission before child execution claim/wake; same active child re-entry not extra slot, queue/reject excess, release on settled cleanup, reconstruct durable claims before recovery. Deny or defer uncontrolled routes for enabled families until covered. No global cap across unrelated roots/server processes without fencing. Persist task/attempt ID distinct from reusable sessionID; validate actual ancestry and permissions. Scope policies at actual enforcement boundary. No global lock held during model/tool/approval.

Use native hooks for policy at safe boundaries; off stock, on request explicit, automatic task-driven, sustained bounded useful continuation at idle/reports, no timer/no endless loop. Default max 3, depth one, proposed opt-in mode. Server RPC snapshot+revision and controls; GUI only projection/layout state. Native approval, transcript, primary composer unchanged. See HOST-INTEGRATION-MATRIX.md and DESKTOP-INTERACTION-CONTRACT.md.

## Review

Separate adversarial self-review (no independent reviewer): checked Code Mode and REST bypass, restart claims, volatile SSE, outstanding descendant work, missing child composer, non-loopback dev sidecar, stock app identity collision. These defeat GUI-only cap, cap-on-spawn-only, poll-only, and downloaded upstream server qualification. Revised recommendation above. Remaining U: exact central hook/lease persistence implementation, complete admission/write-route audit, cross-process fencing, plugin stability, provider live streaming, Windows physical/evaluator. No runtime tests run. EVIDENCE.md contains pinned ledger and environment blocker; DESKTOP-BASELINE.md gives recipe.
