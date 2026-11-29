# XO-004 — consolidated acceptance matrix
**Source and abstract fixture evidence only. Host runtime qualification not performed.** Earlier lanes share base ddd0febe31ac516ecf5152c44de5a7807a8895ac. No real providers, GUI, OS process restart, host build or CI dispatched.

## Prior evidence reconciled
XO-001 17 candidate behavioral tests (A01–A17), upstream source tests inspected not executed. XO-002 10 desktop tests (A01–A10), existing native test definitions inspected not executed. XO-003 10 scripted PASS and 24 serial admission orderings in V8; verified trace blob e5a09de63a906cd5aabd0d26bf463b9c5175d688. XO-004 independently replayed the retained 93 events: contiguous per-scenario sequence, recomputed peak held lease count matching all 10 recorded peaks, no count >3. This checks trace consistency, not re-execution of XO-003 or concurrency proof.

## Unified gates (not run on host)
| ID | Scenario and required observation | Prior mapping | Stage |
|---|---|---|---|
| G01 | Feature off stock native session/model/tool/permission behavior unchanged, scoped flag; trivial on-request no child; unauthorized/invalid typed dispatch rejected | 001 A01/A02; 002 A08; 003 01/10 | M0/M1 |
| G02 | Native parent does unrelated real tool step while three child mock-provider requests held at barriers; accepted handles before completion; native result inbox/outbox | 001 A02/A03/A04; 002 A01; 003 02 | M1 |
| G03 | Race distinct spawn commands via native tool, manual API, Code Mode, direct resume, internal late wake; <=3 leased incl starting/waiting/cancelling; fourth typed reject initially; nested denied; no native admission for rejected work | 001 A04; 002 A03; 003 02/09/10 | M1 |
| G04 | Actual role/provider/model/variant recorded; incompatible required tool/route rejected; optional effort degradation explicit; no hidden paid fallback | 001 A05/A14; 002 A02; 003 04/05/08 | M1/M4 |
| G05 | Bounded fresh packet, compatible idle reuse new generation, stale event ignored, old approvals/handles not copied; independent review fresh; native archive, no destructive delete | 001 A06/A11; 002 A03; 003 03 | M1/M2 |
| G06 | Effective read-only intersection enforced at actual tool invocation; direct shell/MCP/edit/rename, switch role/permissions, nested agent, symlink/case scope tests; correct native approval ID; primary only writer | 001 A07/A15; 002 A06; 003 03/09 | M1 |
| G07 | Native steer/queue receipt vs consumption, queue-only no idle wake when supported; explicit follow-up, wait bounded on dependency/user steer; no duplicate or lost message | 001 A08/A09; 002 A05; 003 02/07 | M1/M2 |
| G08 | Child result envelope exact attempt/evidence, native report outstanding != final, root integration explicit, reviewer cannot mutate | 001 A10; 002 A01/A06; 003 03 | M1 |
| G09 | Cancel acknowledgement retains lease; terminal hook before native idle; late doorbell starts same attempt or parked/fenced after stop; background/persistent process unknown held; root stop joins or reports unresolved | 001 A12/A13/A17; 002 A05; 003 06 | M1/M2 |
| G10 | Inject death at reserve/create/admit/wake/claim/terminal/outbox/release; restart reconstruct before managed recovery; recover known safe or quarantine, no over-cap/double release/side-effect replay; other root stock | 001 A13/A17; 002 A07; 003 06/07 | M2 |
| G11 | Four queued task proposals max, FIFO eligible + expiry, primary resource headroom, route capacity, unknown usage/price and overage honest, explicit cloud opt-in; unavailable provider no fallback | 001 A17; 002 A02/A03; 003 08/09 | M2/M4 |
| G12 | GUI authoritative snapshot, stale/unknown, reconnect/replay, native transcript and approval, stop settling, queued fourth, two windows, primary composer unaffected, measured latency | 001 A16; 002 A04/A07; 003 07 | M3 |
| G13 | OpenAI-free operation with OpenAI blocked and approved other provider, all-local cold launch cached dependencies and local endpoints only with denied remote egress; real LM Studio/tool compatibility; no subscription/API entitlement inference | 001 A14; 002 A09; 003 05/08 | M4 |
| G14 | Off/on request/automatic/sustained comparative task fixtures: trivial no delegation, useful parallel tasks, no unconditional supervisor/slot fill, sustained stops at criteria/deadline/budget | 001 A02; 002 A01/A08; 003 01/02/10 | M4 |
| G15 | Windows packaged evaluator exact fork CLI digest, distinct app/service/profile, install alongside stock, owner physical GUI/actual model acceptance | 002 A10 | M5 |
| G16 | Later stock OpenCode/Codex/xoencode same bounded repos/tasks, matched models where possible, correctness/defect discovery/actual concurrency/wall time/cost/conflict/intervention | 001 comparative limits; 003 protocol | M5 |

All gates must retain exact source SHA, native evidence, reproducible commands and actual failures. G03/G06/G09 are release-critical for any enabled managed mode; do not ship claimed universal enforcement if paths untested. First M1 controlled fixture may quarantine restart rather than resume, but must prove no unsafe automatic restart of managed children. Native tests from XO-002 baseline commands [here](https://github.com/techrote/xoencode/blob/50f814018192bd5b433adf2ec6b07bb1e889bea8/docs/xoencode/research/xo-002/DESKTOP-BASELINE.md); run pinned Bun/Node as required, not assumed. Owner Windows/TITAN RTX evaluation later, no live access assumed.

## Executed counterexample fixture
`fixtures/lease-counterexamples.mjs`: small pure contract illustration, executed same function in V8 and retained JSON. PASS 4/4. Tests (1) terminal report is not idle, late doorbell retains lease; (2) background/ambiguous holds despite apparent terminal/idle; (3) stale generation cannot release reused child; (4) stop freezes successor and retains unresolved leases. Peaks 3, 3, 1, 1; 10, 10, 9, 7 events respectively. This intentionally rejects over-cap rather than queues; matches first slice, not complete MVP. Reproduce using Node:
```sh
cd docs/xoencode/research/xo-004/fixtures
node lease-counterexamples.mjs > actual.json
node -e "const a=require('./actual.json'),b=require('./lease-counterexamples.json');if(JSON.stringify(a)!==JSON.stringify(b))process.exit(1);console.log(a.status,a.cases)"
```
Node command itself not run. Fixture assumes trusted typed observations and a synchronous single authority; no real host, thread concurrency, native recovery, permissions, actual budget or provider calls. It illustrates why native completion/interrupt receipt is not release permission. Native tests still mandatory.

## Comparative protocol
Retain XO-003 comparative protocol: same revision, bounded tasks and tests, matched model/provider/effort/tool policy where possible, randomized repetitions (initial >=5 per cell), off/on-request/auto/sustained and optional policy ablation. Measure actual overlap not just logical leases; primary productive steps during child work; correctness and independent defect detection via blinded review, wall time including integration, token/cost/unknown usage, resource utilization, conflicts and human intervention. Codex ecological comparison where models not matched, no inference-quality equivalence from scheduler. Preserve failures and provenance.

## Adversarial review
Distinct same-investigator pass (no independent subagent available). Checked normal native tool vs direct REST and Code Mode, direct shell/generate bypass, private coordinator wake and successor, terminal hook before active map clear, cancelled job omitted from outstanding snapshot, startup sweep unbounded direct resumes, permission overrides and feature-off escape, root normal idle vs stop. Contract revised to typed pre-admission plus start fence, no release on native report, generation fences, single-root conservative read-only first, queue separate from native inbox, restart quarantine. Remaining blockers: exact safe typed native seam, exhaustive path audit, real atomicity and host tests, offline startup and GUI/packaging. No claim of pass for unexecuted tests.
