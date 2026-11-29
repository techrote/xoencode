# XO-002 — Host integration matrix

Fork `dev` at [ddd0febe31ac516ecf5152c44de5a7807a8895ac](https://github.com/techrote/xoencode/commit/ddd0febe31ac516ecf5152c44de5a7807a8895ac), tree `94605cd6727c9b92e01d3c23ce66328d46e2b085`. Upstream live `dev` reference [e28bdb39e50d3724db70452ba465f5474d1c1f9b](https://github.com/anomalyco/opencode/commit/e28bdb39e50d3724db70452ba465f5474d1c1f9b); upstream reference metadata only, not separately audited. All source citations pinned to the fork.

V = existing source; P = proposed; U = runtime unverified. Evidence IDs resolve in EVIDENCE.md.

| Capability | Native mechanism | Gap / integration |
| --- | --- | --- |
| Parent work during child | V E06/E08 asynchronous native tool/job | Reuse; no blocking parent wait. U simultaneous parent + three workers. |
| Spawn, reuse and steer | V E06 existing child ID, ancestry, role/model guard | P logical task/attempt ID separate from sessionID; idempotent dispatch. |
| Strict worker cap | V E07 depth one, Code Mode 16/script, E09 direct API | P central native execution admission, atomic per-root lease; cover tool, Code Mode, API, recovery. |
| Flat ownership | V E07 native depth guard | P enforce ancestry/depth on every enabled route, not caller metadata. |
| Mixed provider | V E12/E13 per-child model ref, catalog/route | P explicit role preferences; validate tool capability, variants, availability; no silent fallback. |
| Automatic/sustained policy | V E15 hooks and experimental idle | P bounded task policy, safe-boundary dispatch, no timers or duplicate inference loop. |
| Completion | V E08 synthetic report with provenance | P project worker task/attempt, result refs, review status, dedupe; idle not always settled. |
| Stop/wait/redirect | V E06/E10/E11 native interrupt, prompt, job cancel, experimental wait | P cancel acknowledgement vs settled; same child steer/queue; no delete. |
| Permission | V E14/E19 native approval and descendant requests | P preserve request/session identity, never auto-approve; surface in panel. |
| Write scope | V E14 resolved target and shell policy; E15 before-tool | P read-only default; canonical path lease and actual mutation guard; deny unchecked shell/MCP or prove worktree isolation. |
| Reconnect/restart | V E10/E18 durable claims/log, volatile SSE | P snapshot+revision, replay/reconcile, rebuild leases before new starts, at-least-once side effects. |
| Desktop presentation | V E16/E17 session panel/slot/client and child bar | P panel+header, explicit redirect because no child composer; no second app/TUI. |
| Local execution | V E12/E13 local-compatible protocols, provider test definitions | P fixture + real local tool-capable models, no required external service. |
| Disabled parity | V stock host | P opt-in policy; no native behaviour change when off. |
| Windows delivery | V E20/E21 Electron Windows build | P unique identities/state/service and bundled fork server, physical acceptance. |

## Dependency direction

```text
app / GUI plugin -> typed projection/control client -> server adapter
core session/job/execution -> admission adapter -> pure swarm policy/state
                          -> existing model/provider/tool/permission services
desktop -> existing app + bundled fork CLI/server
```

Pure package no host/provider/Electron dependency. Server authoritative, renderer projection only, native engine owns inference, tool execution, job/report persistence and transcripts. Exact package name and patches deferred. Preserve host upstream compatibility via adapter contract tests; use public GUI Panel/Slot, not private builtin stability assumptions.

## Admission semantics

One enabled root family in one authoritative local server. Count reservations, running/model/tool/approval waiting, cancelling/settling until authoritative release; parent excluded. Queue and idle/terminal child records do not occupy slot after settlement. Idle child with outstanding shell/descendant work remains visibly outstanding; conservative lease until settle or explicitly classified detached. Default 3, flat depth one. Same active child follow-up uses same lease; atomically serialize distinct starts; max decrease drains rather than kills; no leaked permit on failed create/start. Child records can exist idle; guard execution claim/wake, not merely creation. Restart reconstructs durable lease ownership before admissions. No lock held waiting for model/tool/approval; no claim of cross-process cap without fencing. Disabled family preserves stock behavior.

Native before-tool hook can reject controlled path, but direct API, Code Mode, plugin calls and recovered execution must be covered. Confirm actual central coordinator claim seam by instrumenting all entrypoints; disable or defer uncontrolled paths for enabled MVP until proven. Work ownership server-derived; validate command target by root and attempt. Persist actual model and assignment. Use native background reports rather than polling. Distinguish provider selection from provider-specific inference; no silent fallback.

Acceptance A01–A10 in DESKTOP-BASELINE.md; detailed UI contract in DESKTOP-INTERACTION-CONTRACT.md. No implementation or runtime claims.
