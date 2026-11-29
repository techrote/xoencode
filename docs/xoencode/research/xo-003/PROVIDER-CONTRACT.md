# XO-003 — provider-neutral session boundary (proposal)

Do not implement an inference SDK. Wrap host Session.Service/Job/Provider/Model/Tool abstractions and project normalized execution events. A provider is a configured model route, not a scheduler. Each root and child may select a different providerID/modelID/variant. Native model and agent schemas already represent these; host provider loader selects packages and handles transport. Optional local endpoints including LM Studio use host supported compatible provider routes after actual tool/capability probes; OpenAI-compatible protocol is not OpenAI endpoint dependence.

```ts
type Capability = "yes" | "no" | "unknown";
type Route = {
  modelRef:string; endpointClass:"local"|"remote"; available:Capability;
  tools:Capability; structuredOutput:Capability; streaming:Capability;
  reasoningControl:Capability; cancellable:Capability; usage:Capability;
  modalities:string[]; contextLimit?:number; outputLimit?:number;
  maxInflight?:number; pricing?:{source:string; observedAt:string; currency:"USD"; tiers:unknown[]};
  evidence:{source:"host-catalog"|"user-config"|"probe"; ref:string; at:string}[];
}
interface SessionAdapter {
  describe(modelRef:string): Promise<Route>;
  createChild(input:{id:string; parent:string; agent:string; modelRef:string; packetRef:string; permissionRef:string}): Promise<{sessionID:string}>;
  admit(input:{sessionID:string; messageID:string; packetRef:string; delivery:"steer"|"queue"}): Promise<Admission>;
  startOrResume(sessionID:string): Promise<Admission>;
  interrupt(sessionID:string): Promise<{accepted:boolean}>;
  inspect(sessionID:string): Promise<{active:"yes"|"no"|"unknown"; outcome?:string; usageRef?:string}>;
  awaitIdle(sessionID:string): Promise<void>;
  events(sessionID:string,after?:number): AsyncIterable<HostEvent>;
  archive(sessionID:string): Promise<void>;
}
type Admission = {kind:"accepted"|"definite_reject"|"ambiguous"; nativeRef?:string; error?:NormalizedError};
type NormalizedError = {kind:"unavailable"|"rate_limited"|"auth"|"capability"|"context"|"budget"|"cancelled"|"timeout"|"transport"|"tool"|"unknown"; retryAfter?:number; delivery:"not_sent"|"accepted"|"ambiguous"; evidenceRef?:string};
```
Sketch only; actual host uses Effect, native prompt/inbox and job API; prefer that over this pseudo-Promise wrapper. Adapter must not create raw tool privileges or own credentials. Preserve host event IDs/generation, not raw provider stream frames. Native session prompt onAccepted hook may be useful for durability. Use native model transport's ambiguity semantics and native report outbox. Validate upstream APIs in XO-002; avoid coupling to provisional symbols.

## Capability negotiation
Required tools/structured output/modality/context limit unknown => deny or choose explicit compatible route; optional capability may degrade with reason event and user-visible indicator. Text-only worker may investigate supplied material without tools; no improvised insecure parser that executes arbitrary text as tool call. Structured model calls remain host-mediated schema-validated tools; structured output optional only for advisory policy (reject malformed). Streaming optional: record real start/end; no fabricated token increments. Reasoning controls map via host variant settings where supported, unsupported request explicitly omitted if optional; do not compare nominal effort as equal across vendors. No hidden reasoning demanded, rendered or transferred. Host schema defaults optimistic capabilities and limits (tools true, default context 200k); these are not verified runtime guarantees. Record declared vs tested capability, version/profile; probe only on authorized local or user-approved remote route and retain results. Cancellation accepted vs confirmed idle distinct; even local disconnect may not terminate tool process. Usage unknown remains unknown; never report zero for missing data. Context fit includes system prompt/tools/history/summaries, input/output reserve and tokenizer uncertainty; compact or fresh context before submission, fail if cannot fit, no silent truncation of requirements. Different providers' native tools and reasoning semantics not assumed equivalent.

## Configuration and offline invariant
Proposed config logical example (not real host config syntax):
```json
{
 "orchestration": {"mode":"automatic","maxChildren":3,"maxDepth":1,"queueCapacity":4},
 "routing": {"localOnly":true,"allowedRoutes":["lm-local-a","lm-local-b"],"cloudFallback":false},
 "roles": {"primary":"lm-local-a","review":"lm-local-b"},
 "policy": {"inferenceAssist":false},
 "budget": {"cloudOptIn":false,"maxCostUSD":0,"maxTurns":30}
}
```
Local = explicit trusted local endpoint/embedded engine, not just compatible API. Profile pins already-installed provider plugins/models, local config/model catalog snapshot and local host service; no online discovery, download, auth, updates, telemetry, optional policy, cloud fallback or external coordinator required for operation. Must audit stock startup (catalog, plugin activation, remote calls, updater, auth) and disable/bypass nonessential network paths via existing configuration; actual offline boot not verified here. Keep explicit allowlist; OpenAI-free profile can use other approved remote routes, all-local permits only loopback/authorized local engines and excludes remote inference even when local fails. For later physical test deny internet egress including OpenAI, permit local service and model endpoint; exercise offline launch, root, child, steer, cancel, result and GUI reconnect with network observation. Mock simulation proves no dependency in its scheduler only.

Astra and Terra are potential user-configured aliases, not hard-coded IDs. They could be optional workers (review/decomposition) or advisory policy model if exposed by an authorized provider with appropriate capabilities. No verified API model names, prices, free quota, access entitlement or availability asserted. ChatGPT subscription does not itself establish API entitlement; do not scrape/chat UI or assume complimentary quota. Validate current official provider docs and account eligibility at implementation/configuration time, with dated evidence; no paid or unapproved API invocation here. Anthropic, Google/Gemini, OpenAI and compatible endpoints remain optional. Local inference may be slower and support fewer tool modes; select on capability not branding. No mandatory remote control plane.

## Budget admission and accounting
User explicitly opts in to remote and separately billable routes (provider/model scope, cap, expiry); no silent retry or fallback to paid model. Default deny unknown price unless user explicitly sets a bounded authorized policy; even free quota may be exhausted. Use host cost metadata with dated pricing and tier/cache rules. Estimate conservative input/output/optional reasoning and cache charges before each request; integer minor units or fixed-point currency; token/turn/time and resource caps independent. Root reserved capacity before child admission; separate per-swarm and per-route global ledgers. Atomic spent + outstanding reserved + next upper bound <= cap; reserve for queued, reconcile on terminal, release unused only with reliable evidence. Bound generated tokens where supported; if provider lacks hard limit or pricing uncertain, disallow strict cost-bound route or require explicit uncertain-spend authorization. Model usage reports may arrive late, incomplete or differ from actual invoice. Unknown usage: hold liability or conservatively charge reserved maximum, display estimate not actual. If provider exceeds reservation, record overage truthfully, block further work, notify; never truncate accounting to fake invariant. Local budget still limits time/turns/tokens, memory/capacity, not monetary API. Estimator cannot guarantee final external bill. Host secret storage, credential resolution, approvals and sandbox remain host responsibilities. No credentials or raw endpoint secrets in evidence. Provider failures normalize and stop; switch only if explicitly approved compatible fallback and re-admission under new attempt, never silent billable fallback.
