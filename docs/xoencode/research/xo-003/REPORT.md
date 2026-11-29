# XO-003 — locally owned orchestration
Status: **Draft/HOLD — research proposal**, 2026-11-29. Pinned base: ddd0febe31ac516ecf5152c44de5a7807a8895ac. Host 2.4.1. No production changes. Read EVIDENCE.md for source facts and QUALIFICATION.md for executed mock evidence.

## Recommendation
Implement the smallest local session admission/policy coordinator, not a new agent runtime. Put authority beside the host session/job execution service, not in Electron renderer state. Keep primary normal build session productive. A swarm is the root and 0–3 concurrent child execution leases, not four permanently running LLMs. Use host Code Mode/agent tools and existing session/job reporting if their admissions can be intercepted at a common boundary. Extend only missing invariants; do not fork provider transports, duplicate model catalogs or build a second inbox. Candidate data path:

```
Desktop commands + event projection
               | local host API
primary model -> delegation proposal -> local admission gate -> host child session/job
               |                      |                           |
               |                     ledger                     native provider
               <---- typed result / native report outbox <--------+
optional policy model -> proposal only (no direct admission)
```

### Native reuse (verified at pinned fork revision)
- packages/core/src/session.ts: Session.Service offers create (parentID, agent, model, permissions), get/list, context, fork, prompt, wait, background, resume, interrupt, log, diff, archive and inbox operations. Create inherits location, metadata, permission rules and cwd when omitted. This is NOT proof of permission intersection; callers may override permissions. 
- packages/core/src/session/execution.ts: process-local execution ownership, awaitIdle; interrupt acknowledges before asynchronous cleanup. Write-ahead turn claim and shutdown continuity exist. Do not release an orchestration lease on interrupt acknowledgement.
- packages/core/src/job.ts and session/execution/subagent-report.ts: native job generation, background work, child-to-parent completion outbox, recovery references and steer delivery. Reuse rather than invent an independent completion transport. Need actual spawn path/coverage from XO-002; no claim native cap or fully durable exactly-once side effects.
- packages/core/src/tool.ts: tool execution/snapshot with permission filtering and Code Mode agent service. packages/core/src/permission.ts: evaluates agent/session rule sets; native schema says last matching rule wins. Require effective parent-policy restriction, not concatenation of rule lists. Verify the actual tool executor boundary.
- packages/schema/src/model.ts: provider/model refs, capabilities, cost, limits and variants. Defaults can be optimistic (tools true); explicitly qualify. packages/core/src/provider.ts dynamically loads provider implementations; use host configuration. session/model-transport.ts distinguishes ambiguous/accepted exchanges.
- Session log supports cursor replay and Synced marker. Desktop manifest uses Electron, app/client/gui-plugins. Exact extension points, offline boot behavior and native child tool path remain XO-002 questions.

## Capability ownership
| Deterministic local control | Model behavior | Optional policy inference | Provider optimization |
|---|---|---|---|
| task IDs, permissions, cap/depth, admission, resource and budget ledger, lifecycle, reconciliation, event projection | primary decomposition, useful independent engineering, role choice proposals, synthesis and review | rank bounded candidate tasks, suggest split/role/model, identify potential overlap | streaming, caching, native tools, reasoning effort, context limits, request formats |
| enforced independent of prompts | cannot allocate resources directly | defaults off; schema validated and timeout/failure returns to deterministic path | never a prerequisite for admission or result semantics |

Prefer an explicit delegation tool accepting a bounded task proposal, immediately returning task ID/admission outcome (not awaiting completion); use native background/steer machinery. Separate wait tool only on real critical path. No model can bypass gate by calling underlying native spawn directly. Audit manual, nested, resume, retry and Code Mode paths; route through same authority or disable uncovered paths. Existing user-facing single-agent sessions must still work when swarm off. Primary can continue code edits in its owned scope while reviewers investigate. A reviewer has read-only effective tools, not merely a prompt.

## Alternatives
| Option | Strength | Cost/risk | Verdict |
|---|---|---|---|
| Local deterministic coordinator + native tools | small, testable, offline, reusable | integrate with native lifecycle; needs explicit proposal quality | baseline |
| Optional policy model behind same gate | better role/task suggestions for weaker primary | latency, tokens, unreliable output; budget and permission cost | opt-in experiment after baseline |
| Separate supervisor as mandatory LLM | adaptable plan | model dependence, double context, single point of failure, primary becomes dispatcher | reject |
| External orchestration service | multi-machine coordination | remote dependency, secrets, network and recovery complexity | out of MVP |

Policy cannot promise Codex quality. Behavior is observable (productive parent, selective parallelism, evidence-based integration); Codex hidden prompts/inference are out of scope. Compare with XO-001 source archaeology during XO-004. No dependency on Astra/Terra or OpenAI; see PROVIDER-CONTRACT.md.

## Proposed implementation order for consolidation
1. Confirm native spawn/resume/job/permission paths; write characterization tests for stock host; choose one atomic admission seam.
2. Add bounded local ledger and admission gate wrapping existing session/job machinery. First manual and off modes, no new UI runtime.
3. Add delegation tool/policy and native events projection. Reuse existing child-session UX where possible.
4. Add local-only startup profile, conservative capability/budget checks, cancel/reconnect reconciliation. Qualify real Windows desktop with local mocks then actual local model.
5. Compare quality/cost; only then consider optional inference-assisted policy.

All choices are proposals, not approved production architecture. No remote orchestration, distributed locks, new universal SDK, new UI, telemetry requirement or broad hardening program.
