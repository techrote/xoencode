# XO-001 — Evidence

**Draft/HOLD — source inspection only, not runtime qualification.**

Delivery: [techrote/xoencode dev @ ddd0febe31ac516ecf5152c44de5a7807a8895ac](https://github.com/techrote/xoencode/commit/ddd0febe31ac516ecf5152c44de5a7807a8895ac); tree 94605cd6727c9b92e01d3c23ce66328d46e2b085.
Reference: [openai/codex main @ 4999d8167b3c3c3204e3fd2c32779740952c5e9c](https://github.com/openai/codex/commit/4999d8167b3c3c3204e3fd2c32779740952c5e9c); tree 960ce9240290980e5e41c78f0e14f2e222e010f7. Read-only. Inspected 2026-11-29 UTC.

## Discovery, execution and confidence

GitHub repository metadata and GET /repos/{repo}/branches/{default} established live branches and pinned commits. GET /repos/openai/codex/git/trees/4999d8167b3c3c3204e3fd2c32779740952c5e9c?recursive=1 returned 11,723 paths, truncated=false. Discovered source paths from tree, then fetched pinned files via repository/path/ref (full SHA); line ranges calculated from returned UTF-8 text. Large files selectively inspected, symbols and supplemental links below. All primary ledger paths are in openai/codex at the full reference SHA. High confidence for direct code/schema; medium for cross-file interpretation, explicitly limited by unexecuted tests.

Initial research branch search and PR list empty; subsequent branch listing found research/xo-003-universal-harness at 55b424c80d68fc4b027b39ca118542930c7707ae. Final precommit branch list: dev and XO-001/XO-002 at ddd0febe31ac516ecf5152c44de5a7807a8895ac; XO-003 at 0370f202e9107cc9ef38528b94acc09844e05689. No other lane edited. GET /repos/techrote/xoencode/contents/docs?ref=ddd0febe31ac516ecf5152c44de5a7807a8895ac returned 404, so exact requested prefix used. No common frozen base discovered beyond matching live default.

Exact local probe: `timeout 8 git ls-remote https://github.com/openai/codex.git HEAD; command -v cargo; command -v markdownlint || true`. Git failed: `fatal: unable to access 'https://github.com/openai/codex.git/': Could not resolve host: github.com`. No cargo/markdownlint path printed. Shell status masked by final true; git failure explicit. No runnable checkout, no Rust or Desktop execution, no paid API, no upstream writes. First publication attempt rejected encoded branch lookup before tree/commit creation; recovered via branch collection.

Precommit documentation validation: exact five allowed files; final newline, whitespace, no conflict markers, balanced fences, evidence and acceptance anchors and relative document references. No markdownlint or external link crawler. Postcommit scope/CI verification is reported separately; do not claim source inspection as runtime pass.

## Primary ledger

### E01

[ codex-rs/core/src/config/mod.rs:284-294 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/config/mod.rs#L284-L294) — 1859-1902; 2967-3007; effective_agent_max_threads / version resolution.

V1 defaults six spawned threads, depth one; V2 four total slots including root, effective non-root cap total minus one. Explicit V2 feature wins, then agents-disabled, then catalog, then feature fallback; legacy maximum converted to total plus one.

### E02

[ codex-rs/features/src/lib.rs:1784-1807 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/features/src/lib.rs#L1784-L1807) — 1844-1849.

Collab/multi_agent deprecated default true; V2 stable toggle default false; dynamic tools off by default; old multi_agent_mode feature removed. Source defaults not deployment.

### E03

[ codex-rs/config/src/config_toml.rs:804-835 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/config/src/config_toml.rs#L804-L835) — AgentsToml.

Configurable max open spawned threads, V1-only depth, role config, default model/effort, interrupt message.

### E04

[ codex-rs/core/src/tools/spec_plan.rs:728-744 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/spec_plan.rs#L728-L744) — 1424-1538; 1547-1568; collab_tools_enabled.

V1 depth gates tool exposure; V2 native-tool flag, child model support, namespace, optional direct message/wait, catalog schema and description overrides. V1 register spawn/send/resume/wait/close.

### E05

[ codex-rs/core/src/session/multi_agents.rs:83-138 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/session/multi_agents.rs#L83-L138) — effective_multi_agent_mode.

V2 configured hint then catalog hint, else effective Ultra selects proactive; other efforts explicit-only. Native-disabled uses bundled text and hosted guidance. Not a Desktop entitlement rule.

### E06

[ codex-rs/prompts/src/model_messages/multi_agent.rs:7-83 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/prompts/src/model_messages/multi_agent.rs#L7-L83) — ResolvedMultiAgentMessages::new.

Public root/child roles, message envelope, proactive and explicit modes, catalog substitutions. Not hidden prompts.

### E07

[ codex-rs/core/src/tools/handlers/multi_agents_spec.rs:748-780 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/handlers/multi_agents_spec.rs#L748-L780) — 172-389; 784-832.

V1 guidance: bounded sidecars, critical-path work local, disjoint writes, continue root work, wait sparingly and review patches. V1 reuse guidance; V2 canonical names, return to parent, fork modes, queue-only/follow-up/interrupt distinctions.

### E08

[ codex-rs/prompts/src/multi_agent_instructions.rs:10-19 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/prompts/src/multi_agent_instructions.rs#L10-L19) — 65-102.

Shared filesystem/cwd, concurrency includes caller, model override and wait guidance; developer-role text, not lock enforcement.

### E09

[ codex-rs/core/src/stream_events_utils.rs:361-423 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/stream_events_utils.rs#L361-L423) — model response item execution.

Builds/persists model tool call, queues cancellable dispatch future, flags follow-up; steered stale tool admission can be suppressed.

### E10

[ codex-rs/core/src/tools/router.rs:286-318 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/router.rs#L286-L318) — 412-467; build_tool_call / dispatch_tool_call_with_code_mode_result_inner.

FunctionCall parsed into name/namespace/arguments/call ID; captured step/session/cancellation/payload passed to registry.

### E11

[ codex-rs/core/src/tools/handlers/multi_agents/spawn.rs:53-160 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/handlers/multi_agents/spawn.rs#L53-L160) — 162-225; handle_spawn_agent V1.

Depth validation, effective child config, optional full fork, parent thread/turn, controller spawn; return identity/status, not completed work.

### E12

[ codex-rs/core/src/tools/handlers/multi_agents_v2/spawn.rs:91-153 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/handlers/multi_agents_v2/spawn.rs#L91-L153) — 201-239; handle_spawn_agent / fork_mode.

Named task, message, child model/effort/tier/role; calls thread_spawn::spawn. fork_turns omitted defaults all; none fresh; positive numeric legacy count means all, not a partial slice. fork_context rejected.

### E13

[ codex-rs/core/src/thread_spawn.rs:103-141 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/thread_spawn.rs#L103-L141) — 143-239; spawn / prepare.

Prepare canonical child path and lineage, TriggerTurn initial input, captured step settings, AgentControl dispatch; backend choice separated.

### E14

[ codex-rs/core/src/agent/api.rs:35-145 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/api.rs#L35-L145) — 219-250; AgentControl / SpawnRequest / SendRequest / DeliveryReceipt.

Local or host backend seam; provisional spawn acceptance boundary; queued not read; wake modes, admission, interruption, usage, completion. Remote ownership/retry/recovery separate.

### E15

[ codex-rs/core/src/agent/control/api.rs:63-109 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/api.rs#L63-L109) — 113-206; 210-239; 314-319; LocalAgentControl.

Local spawn_agent_internal; send resolves target, queue-only may survive unload, trigger-turn can reload, terminal outcome routed to parent.

### E16

[ codex-rs/core/src/agent/control/spawn.rs:667-749 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/spawn.rs#L667-L749) — 910-1087; spawn_agent_internal.

Tree membership, effective version, execution/residency/registry reservation, env/plugins/policy; persist spawn edge, create child thread, submit input, commit reservation, publish created thread. V1 completion watcher separate from V2.

### E17

[ codex-rs/core/src/agent/control/spawn_guard.rs:22-126 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/spawn_guard.rs#L22-L126) — PendingSpawn.

Provisional child cleanup on failed/dropped spawn, close published edge as appropriate. After acceptance caller cancellation does not undo child.

### E18

[ codex-rs/core/src/agent/registry.rs:85-124 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/registry.rs#L85-L124) — 143-186; 235-253; 308-413; AgentRegistry / SpawnReservation.

Depth, slot/path reservation, stable identity, release on drop.

### E19

[ codex-rs/core/src/agent/control/execution.rs:18-88 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/execution.rs#L18-L88) — AgentExecutionLimiter.

V2 active non-root guard increments/decrements count; root and V1 exempt here. Separate capacity check and guard; no race-freedom proof.

### E20

[ codex-rs/core/src/agent/control/residency.rs:37-110 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/residency.rs#L37-L110) — 156-285; 339-358.

V2 residency/pending slots distinct from active turns; idle eviction keeps bindings; capacity can evict unloadable resident or fail.

### E21

[ codex-rs/core/src/agent/control/spawn.rs:249-432 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/spawn.rs#L249-L432) — ensure_v2_agent_loaded.

Owner-validated reload checks parent and recorded lineage, retains child settings and permissions/environment, tests current execution policy; saved model/provider/effort.

### E22

[ codex-rs/core/src/agent/child_config.rs:57-128 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/child_config.rs#L57-L128) — 133-237; 241-340.

Capture live provider/model/effort, developer instructions, context settings; apply requested model/effort then role then reapply runtime approval/cwd/permission policy. Service tier gated by model/provider/feature. V1 full-fork role override rejected, V2 role can apply.

### E23

[ codex-rs/core/src/agent/role.rs:48-75 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/role.rs#L48-L75) — 174-219; 319-385.

Role config layer can change model, effort, instructions, personality, verbosity, tier and disable features; built-in and configured role resolution.

### E24

[ codex-rs/core/src/agent/history.rs:200-239 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/history.rs#L200-L239) — 293-329; 349-587; prepare_forked_history.

Fresh may receive explicitly retained items; full fork sanitizes old role/mode hints and action approvals, compaction checkpoint history, adds new child identity; inherited historical tool calls not live process handles.

### E25

[ codex-rs/core/src/session/turn.rs:1933-1996 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/session/turn.rs#L1933-L1996) — 3185-3199; 3335-3367; 3567-3608.

Remote V2 compaction or local harness compaction selected by provider capability; actual per-turn model sampling and mailbox preemption/stream interruption.

### E26

[ codex-rs/core/src/tools/handlers/multi_agents_v2/message_tool.rs:41-106 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/handlers/multi_agents_v2/message_tool.rs#L41-L106) — handle_message_string_tool.

Nonempty message, target resolve, SendRequest mode and parent/root correlation, accepted result and interaction event.

### E27

[ codex-rs/core/src/agent/control/mailbox.rs:35-125 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/mailbox.rs#L35-L125) — Mailboxes enqueue/take/watch/remove/close.

Ordered local pending mail and watch signal; take transfers ownership; memory queue not durable exactly-once.

### E28

[ codex-rs/core/src/tools/handlers/multi_agents_v2/wait.rs:38-107 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/handlers/multi_agents_v2/wait.rs#L38-L107) — 150-168.

Wait wakes on mailbox or user steer, configurable bounded timeout, summary not final content.

### E29

[ codex-rs/core/src/tools/handlers/multi_agents/wait.rs:53-190 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/handlers/multi_agents/wait.rs#L53-L190) — 319-339.

V1 waits on target status subscriptions, returns final status map or timeout.

### E30

[ codex-rs/core/src/tools/handlers/multi_agents/send_input.rs:34-114 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/handlers/multi_agents/send_input.rs#L34-L114) — V1 send_input.

Optional interruption before input, existing child reuse.

### E31

[ codex-rs/core/src/agent/control/completion.rs:28-154 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/completion.rs#L28-L154) — notify_parent_of_terminal_turn.

Lineage-resolved parent result mail with trigger_turn=false; completion activity and best-effort result queue; queued/failed metrics, no proof model consumed.

### E32

[ codex-rs/core/src/agent/status.rs:4-31 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/status.rs#L4-L31) — agent_status_from_event / is_final.

TurnStarted running, TurnComplete completed(last message) or errored; abort interrupted/budget or error; shutdown. Interrupted not final under is_final.

### E33

[ codex-rs/core/src/agent/control/interrupt.rs:16-52 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/interrupt.rs#L16-L52) — interrupt_spawned_agent.

Rejects self/root, returns previous snapshot, stops current turn retaining identity; tolerates known dead/unloaded target.

### E34

[ codex-rs/core/src/agent/control/legacy.rs:7-47 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/legacy.rs#L7-L47) — 50-126; close_agent / shutdown_agent_tree.

V1 close persists closed edge, stops descendants, flushes history, releases slots/residency/mailbox; teardown failures observable.

### E35

[ codex-rs/core/src/agent/control/resume.rs:22-101 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/resume.rs#L22-L101) — 101-124; load_suspended_child / resume_agent.

Ancestor-first loading; recorded rollout resume; not same as V2 idle reload.

### E36

[ codex-rs/core/src/agent/control/runtime.rs:41-141 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/runtime.rs#L41-L141) — AgentTreeShutdownState / wait_detailed.

TaskTracker tree shutdown/suspend; join members/evicted writers, bounded failure report.

### E37

[ codex-rs/core/src/agent/host/spawn.rs:102-188 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/host/spawn.rs#L102-L188) — create_spawn.

Host-supplied reservation/control, local child creation, identity and lifecycle; not proof of private Desktop scheduler.

### E38

[ codex-rs/core/src/client.rs:2884-2932 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/client.rs#L2884-L2932) — 2256-2285; open_model_response / HTTP executor.

Responses wire API, websocket and HTTP fallback, actual request using configured provider/auth/transport.

### E39

[ codex-rs/model-provider-info/src/lib.rs:475-515 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/model-provider-info/src/lib.rs#L475-L515) — 574-611; 771 onward; to_api_provider.

Override base URL; ChatGPT-like auth selects Codex backend default, otherwise OpenAI API; distinct provider definitions/auth gates.

### E40

[ codex-rs/core/src/tools/handlers/multi_agents_v2.rs:45-67 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/handlers/multi_agents_v2.rs#L45-L67) — agent_message_from_tool / emit_sub_agent_activity.

Plaintext direct/code-mode versus encrypted native message path; started/completed activity. No ciphertext portability assumption.

### E41

[ codex-rs/app-server-protocol/schema/typescript/v2/Thread.ts:14-55 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/app-server-protocol/schema/typescript/v2/Thread.ts#L14-L55) — 65-92; Thread.

Session/tree, parent/fork/thread ID, model/provider/effort, cwd/status/source/role/nickname. Configured model is not actual per-turn telemetry.

### E42

[ codex-rs/app-server-protocol/schema/typescript/v2/ThreadItem.ts:104-149 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/app-server-protocol/schema/typescript/v2/ThreadItem.ts#L104-L149) — collabAgentToolCall / subAgentActivity.

Call ID/type/status/sender/receivers/optional prompt/model/effort/known states, subagent path/id/kind; protocol not renderer.

### E43

[ codex-rs/app-server-protocol/schema/typescript/v2/ThreadStatusChangedNotification.ts:4-6 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/app-server-protocol/schema/typescript/v2/ThreadStatusChangedNotification.ts#L4-L6) — ThreadStatusChangedNotification.

Status change for thread; companion ThreadStatus and ThreadStartedNotification types.

### E44

[ codex-rs/app-server-protocol/schema/typescript/v2/TurnInterruptParams.ts:5-5 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/app-server-protocol/schema/typescript/v2/TurnInterruptParams.ts#L5-L5) — TurnInterruptParams.

User interrupt targets threadId and turnId; approval callback identifiers in supplemental link.

### E45

[ codex-rs/core/src/thread_manager.rs:2447-2472 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/thread_manager.rs#L2447-L2472) — 2601-2606; 2849-2868; spawn_child_thread / spawn_host_child_thread.

Public manager local/host thread paths, control initialization/factory seam.

## Supplemental precise ranges

- [config version and cap](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/config/mod.rs#L1859-L1902)
- [V2 config resolution](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/config/mod.rs#L2967-L3007)
- [V1 registration](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/spec_plan.rs#L1547-L1568)
- [V2 registration](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/spec_plan.rs#L1424-L1538)
- [send/followup schema](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/handlers/multi_agents_spec.rs#L172-L282)
- [wait/close/interrupt schema](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/handlers/multi_agents_spec.rs#L293-L389)
- [V2 spawn fork parser](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/tools/handlers/multi_agents_v2/spawn.rs#L201-L239)
- [spawn publication](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/spawn.rs#L910-L1087)
- [inheritance policy](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/child_config.rs#L133-L237)
- [role application](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/role.rs#L174-L219)
- [sanitized history](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/history.rs#L293-L329)
- [child fork identity](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/history.rs#L527-L587)
- [sampling](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/session/turn.rs#L3185-L3199)
- [HTTP request](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/client.rs#L2264-L2285)
- [send dispatch](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/api.rs#L113-L206)
- [parent lineage and depth](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/app-server-protocol/schema/typescript/SubAgentSource.ts#L7-L7)
- [ThreadStatus](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/app-server-protocol/schema/typescript/v2/ThreadStatus.ts#L6-L6)
- [ThreadStartedNotification](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/app-server-protocol/schema/typescript/v2/ThreadStartedNotification.ts#L6-L6)
- [approval route IDs](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/app-server-protocol/schema/typescript/v2/CommandExecutionRequestApprovalParams.ts#L11-L30)
- [coalescing status watch](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/watch.rs#L14-L44)
- [thread-start docs](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/app-server/README.md#L188-L201)
- [experimental prompt](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/templates/collab/experimental_prompt.md#L1-L16)
- [orchestrator template](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/templates/agents/orchestrator.md#L34-L43)

## Test-source evidence

Every test below INSPECTED, NOT RUN. T01-T07 relevant assertions inspected; T08-T10 partial inspections.

### T01

[ codex-rs/core/src/agent/control/execution_tests.rs:17-64 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/execution_tests.rs#L17-L64) — execution_guards_count_active_v2_subagent_turns / execution_guards_ignore_root_and_v1_turns.

Source asserts second worker exceeds derived cap, guard drop frees slot, root/V1 excluded; root limit cannot be overwritten.

### T02

[ codex-rs/core/tests/suite/agent_execution.rs:124-224 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/tests/suite/agent_execution.rs#L124-L224) — v2_nested_spawn_checks_shared_active_execution_capacity.

Mock Responses child tries nested spawn; root follow-up separately responds; assertion agent thread limit error, two thread IDs.

### T03

[ codex-rs/core/tests/suite/agent_mailbox.rs:192-387 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/tests/suite/agent_mailbox.rs#L192-L387) — idle_mail_survives_eviction_and_preserves_followup_order.

Mock note, eviction, follow-up, later message; assertions ordered MAIL/LATE_MAIL/FOLLOWUP/AFTER_FOLLOWUP and two IDs.

### T04

[ codex-rs/core/tests/suite/multi_agent_mode.rs:132-166 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/tests/suite/multi_agent_mode.rs#L132-L166) — ultra_reasoning_uses_highest_non_ultra_and_proactive_mode; 167-305 additional cases.

Mock captures reasoning/mode; effective Ultra may map to other wire effort; configured/catalog hint precedence and Ultra-only default.

### T05

[ codex-rs/core/tests/suite/bedrock_multi_agent_tests.rs:15-89 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/tests/suite/bedrock_multi_agent_tests.rs#L15-L89) — bedrock_catalog_selects_v2_and_rejects_unadvertised_flex.

Mock Bedrock auth/catalog selects V2 with V2 flag off; spawn/followup declared, unsupported Flex rejected. Not live provider test.

### T06

[ codex-rs/core/tests/suite/agent_control_tests.rs:1105-1155 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/tests/suite/agent_control_tests.rs#L1105-L1155) — collaboration_tools_dispatch_to_the_host_controller.

Mock host spawn/send/list outputs returned to model.

### T07

[ codex-rs/core/tests/suite/agent_control_tests.rs:1157-1225 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/tests/suite/agent_control_tests.rs#L1157-L1225) — host_mailbox_notifies_waiting_agent_and_delivers_once.

Mock injected message wakes wait, request consumes content, mailbox drained. Not cross-process exactly-once.

### T08

[ codex-rs/core/src/agent/control/spawn_publication_tests.rs:207-311 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/src/agent/control/spawn_publication_tests.rs#L207-L311) — cancelled_spawn_edge_publication_cleanup / failed_spawn_edge_publication_cleanup.

Names/setup inspected; cancellation before commit/ack and failure publication cleanup cases.

### T09

[ codex-rs/core/tests/suite/agent_execution.rs:344-353 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/tests/suite/agent_execution.rs#L344-L353) — v2_residency_reload_preserves_inherited_environment_and_tools; 772-992 shutdown cases.

Owner/sender workspace/permission variations; shutdown other roots/startup cancellation/writer failure cases discovered; partial inspection.

### T10

[ codex-rs/core/tests/suite/agent_message_wake.rs:108-113 ](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/codex-rs/core/tests/suite/agent_message_wake.rs#L108-L113) — pending_agent_message_wake_respects_control_changes; 350-474 interrupt during completion.

Enabled/disabled wake and interrupt/plan cases, selective status assertions.

## Adversarial review — distinct pass, same investigator

- Four V2 slots does not mean four workers: E01 subtract-one and E08 inclusive guidance; separate retained IDs and resident/active limits.
- Public proactive mode does not prove it is enabled in Desktop. E01-E06 show gates and overrides. Extra High label cannot be equated with Ultra.
- Fresh is not zero inherited data, full fork not live tool clone. E24 retention/filtering; action-specific approval cannot be inherited as authority. Prompt restrictions on full-fork model override not verified universal rejection by handler (E22).
- E19 capacity check and guard increment distinct; do not claim upstream linearizability or invent a race bug. Host must reserve atomically; stress witness needed.
- Queue acceptance not consumption; mock T07 is not durable exactly-once; child completion not acceptance. E14/E27/E31.
- Interrupt not close; V2 idle eviction not retirement. No claim parent completion instantly cancels all descendants; E33-E36.
- Shared directory not evidence of exclusive lock or worktree. E07/E08 instructions, E21/E22 policy inheritance; scope conflict enforcement proposed.
- Local control not universal inference transport. E38-E40, T05 show provider gates; no ciphertext or proprietary coordinator assumed. Host seam E37 does not prove remote deployment.
- App-server schema not proof of GUI; E41-E44. No independent subagent reviewer available. This separate pass narrowed claims and added explicit tests.

## Licensing

Pinned [LICENSE](https://github.com/openai/codex/blob/4999d8167b3c3c3204e3fd2c32779740952c5e9c/LICENSE) is Apache License 2.0. Original semantic analysis, no production code or bundled prompt copying. For later direct reuse, check individual dependencies/assets and NOTICE status; supply license, retain applicable copyright/patent/trademark/attribution notices, mark modified files, reproduce applicable NOTICE attribution on distribution, observe patent/trademark conditions. Source license does not grant API access or trademark rights. Prefer independent semantic reimplementation.

## Smallest next investigation

Pinned isolated checkout with Rust and mock-server test dependencies: inspect workspace package/test targets, run filtered T01-T07 then T08-T10. No actual cargo invocation was attempted because toolchain and checkout absent; no need for full build or live paid APIs. For a Desktop witness, use a harmless workspace and approved/mock provider; gate a worker, collect timestamped public thread/activity/status/interrupt events and actual effective settings, compare root progress. Inspect app-server consumer only if accessible. Private service deployment and actual catalog text remain unknown.
