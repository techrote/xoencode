# XO-004 — consolidation handover

## Mission and status
Draft/HOLD. Reconcile three completed research lanes; documentation and isolated counterexample fixture only. No production implementation, merge, shared docs or other lane changes.

## Pinned inputs
Common dev ddd0febe31ac516ecf5152c44de5a7807a8895ac; tree 94605cd6727c9b92e01d3c23ce66328d46e2b085. XO-001 ab973909f1fcebed0a1c0699d56d733e0c1f206e; XO-002 50f814018192bd5b433adf2ec6b07bb1e889bea8; XO-003 0370f202e9107cc9ef38528b94acc09844e05689. All compare behind 0, identical merge-base. Links in EVIDENCE.md. No cross-lane merge required; pinned evidence references remain valid.

## Verified findings
OpenCode has native asynchronous child execution, stable child sessions, model override, native tool/inbox, job generations, completion outbox, execution claims, recovery, provider metadata and GUI extensions. Native depth limit not sibling cap. Direct API and Code Mode separate paths, direct shell/generate outside drain. Run coordinator inserts execution before started hook and starts successor from settle on late wake. Terminal report not quiescence. Recovery may resume claimed children; at-least-once. Native permissions can be overridden; no assumed isolation. Source-only.

## Proposed contracts
Pure local policy + thin core adapter, reuse native engine. Opt-in one managed root/server, max 3 child leases, depth one, typed pre-admission plus native start/successor fence, read-only specialists and primary writer, native result integration, explicit stop-tree. First witness rejects fourth; full MVP four-entry bounded task queue. Default off, on request first, later auto/sustained. Fresh packet, compatible reuse with generation, conservative budget, no mandatory policy model or remote inference. Native panel/slot + server projection, distinct Windows packaging. See REPORT, NATIVE-MATRIX, IMPLEMENTATION-PLAN.

## Dependencies and assumptions
Need actual native build/characterization, complete route audit, exact Effect-compatible atomic guard, capability probes and permission enforcement, native startup reconciliation, GUI extension stability and local-only profile. No distributed authority or provider SDK. One managed root initially; other roots unaffected, global resource fairness later. No assumed paid API access.

## Acceptance tests
Unified G01–G16 in QUALIFICATION.md; 001 A01–17, 002 A01–10, 003 10 scenarios mapped. Replayed XO-003 retained 93 events/10 traces PASS (not rerun). XO-004 counterexample function PASS 4/4 abstract cases. Native tests NOT RUN; no real concurrency, host, recovery, offline, GUI, Windows or quality claim.

## Open decisions for XO-005
Confirm exact native guard and permit/fence placement before any patch; typed reject/park semantics for infallible wake; durable ledger minimal schema and startup gate; exhaustive direct route denial and read-only allowlist; stock parity. No feature enablement if unguarded route remains. GUI plugin contract/packaging later. Proposed defaults subject to owner review.

## Evidence and limitations
EVIDENCE.md exact pins, direct source blob identities, commands and scope. Distinct self-review; independent reviewer unavailable. Prior environment blockers documented in lanes. No checkout or host CI in this mission. Pure fixture uses trusted observations, no actual native race proof. No paid API calls.

## Recommended next action
XO-005 — NATIVE-ADMISSION-VERTICAL-SLICE, explicitly authorized implementation mission on single lane: M0 characterization, M1 minimal guarded native root + 3 fake-provider child jobs, productive primary, typed fourth rejection, safe read-only child, generation/reuse/stop/quiescence and alternate-path denial, restart quarantine, off parity. Retain exact host test evidence and Draft/HOLD. Proceed to M2 queue/recovery and M3 desktop only on verified foundation; do not implement a second runtime.
