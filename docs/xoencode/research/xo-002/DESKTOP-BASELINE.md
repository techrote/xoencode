# XO-002 — Desktop baseline and qualification recipe

Fork `dev` at [ddd0febe31ac516ecf5152c44de5a7807a8895ac](https://github.com/techrote/xoencode/commit/ddd0febe31ac516ecf5152c44de5a7807a8895ac), tree `94605cd6727c9b92e01d3c23ce66328d46e2b085`. Upstream live `dev` reference [e28bdb39e50d3724db70452ba465f5474d1c1f9b](https://github.com/anomalyco/opencode/commit/e28bdb39e50d3724db70452ba465f5474d1c1f9b); upstream reference metadata only, not separately audited. All source citations pinned to the fork.

## Environment and prerequisite status

Runtime BLOCKED. Linux container Git 2.47.3, Node v22.16.0 at /opt/nvm/versions/node/v22.16.0/bin/node; Bun/Rust/Cargo absent. Actual `git ls-remote https://github.com/techrote/xoencode.git refs/heads/dev` exit 128, Could not resolve host: github.com. Connector can retrieve source, not execute checkout. No Windows desktop. No existing tests, build or smoke executed; no paid providers. Below commands are proposed reproducible recipe, not attempted results.

Pinned root Bun 1.4.4, Electron 44.9.1, electron-builder 26.15.7, electron-vite 6.0.0-beta.1; CI Node 24 for tests, separate release Node build 26.4.0. Bun lockfile present. Root test deliberately exits 1. [package.json:8–34](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/package.json#L8-L34), [packages/desktop/package.json:12–20](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/package.json#L12-L20), [packages/desktop/package.json:47–53](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/package.json#L47-L53), [.github/workflows/check-test.yml:103–109](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/.github/workflows/check-test.yml#L103-L109), [.github/workflows/release.yml:228–239](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/.github/workflows/release.yml#L228-L239). Windows x64 host, Git, Bun/Node, network for dependencies/Electron/build resources, GUI desktop, spare disk, isolated test account/profile. MSVC/SDK or other native build prerequisites beyond inspected manifests/workflows U; follow actual workflow setup/build errors, do not assume Tauri/Rust required.

PowerShell, fresh workspace:

```powershell
git clone https://github.com/techrote/xoencode.git xoencode-xo002
Set-Location xoencode-xo002
git checkout --detach ddd0febe31ac516ecf5152c44de5a7807a8895ac
git rev-parse HEAD
git status --short
bun --version
node --version
bun install --frozen-lockfile
```

Verify exact SHA/Bun version. Do not use stock live credentials/profile; close stock dev app, dev script can reuse running service ([packages/desktop/script/dev.ts:226–229](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/script/dev.ts#L226-L229)). Isolated dev sidecar may bind all interfaces ([packages/desktop/src/main/service/background-service.ts:84–93](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/src/main/service/background-service.ts#L84-L93)); use isolated network, verify bind/auth before claiming local-only.

## Existing targeted test recipe

```powershell
Push-Location packages/core
bun run test test/tool-subagent.test.ts test/subagent-idle-e2e.test.ts test/subagent-lifetime.test.ts test/subagent-completion.test.ts
bun run test test/session-run-coordinator.test.ts test/session-execution.test.ts test/session-wait.test.ts test/permission.test.ts
bun run test test/codemode-agents-e2e.test.ts test/codemode/agents.test.ts
bun run test test/plugin/provider-lmstudio.test.ts test/plugin/provider-ollama.test.ts
Pop-Location
Push-Location packages/desktop
bun test --timeout 30000 electron-builder.config.test.ts src/main/service/background-service-machine.test.ts
Pop-Location
Push-Location packages/app
bun run test:unit
bun run test:browser
bun run test:components -- component-tests/plugin-host.spec.ts
Pop-Location
```

Core test runner strips provider credentials, temp home and forwards args ([packages/core/script/test.ts:12–39](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/core/script/test.ts#L12-L39), [packages/core/package.json:18–28](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/core/package.json#L18-L28)); app unit/browser/Playwright commands ([packages/app/package.json:23–35](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/app/package.json#L23-L35)). Component selector proposed, verify forwarding/Playwright browser install. CI Windows watcher flag OPENCODE_EXPERIMENTAL_DISABLE_FILEWATCHER=true; record failures rather than hide. Root lint and typecheck:tsc available; PR fast tier Linux, Windows full on dev/beta/nightly/manual; release separate gates ([.github/workflows/check.yml:27–43](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/.github/workflows/check.yml#L27-L43), [.github/workflows/check-test.yml:1–5](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/.github/workflows/check-test.yml#L1-L5), [.github/workflows/check-test.yml:87–134](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/.github/workflows/check-test.yml#L87-L134)). No CI dispatch in research.

## Dev GUI and packaging

```powershell
bun run dev:desktop
```

Source CLI default, not --download-server. Record startup logs, GUI session, local fixture prompt, child transcript and restart. [packages/desktop/README.md:5–36](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/README.md#L5-L36), [packages/desktop/script/dev.ts:24–84](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/script/dev.ts#L24-L84).

```powershell
$env:OPENCODE_TARGET = "windows-x64"
$env:OPENCODE_CHANNEL = "dev"
Push-Location packages/cli
bun run build
Pop-Location
# Confirm matching local CLI in packages/cli/dist; STOP if absent.
Push-Location packages/desktop
bun run build
bun run pack
Pop-Location
```

Release CLI compile and Windows desktop jobs [.github/workflows/release.yml:176–210](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/.github/workflows/release.yml#L176-L210), [.github/workflows/release.yml:322–416](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/.github/workflows/release.yml#L322-L416); may require workflow catalog snapshot/build env; untested. Desktop script otherwise downloads upstream dev/beta CLI, invalidating patched runtime evidence; prod fails without matching CLI ([packages/desktop/script/build.ts:8–32](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/script/build.ts#L8-L32)). Unsigned pack output root dist/desktop, Windows unpacked app; separate release installer/signing. Record app SHA, bundled CLI digest/version, target, lock, logs, package manifest. No downloaded stock server as fork acceptance.

## Separate installability

Identity/packaging: [packages/desktop/electron-builder.config.ts:63–69](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/electron-builder.config.ts#L63-L69), [packages/desktop/electron-builder.config.ts:199–209](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/electron-builder.config.ts#L199-L209), [packages/desktop/electron-builder.config.ts:236–295](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/electron-builder.config.ts#L236-L295), [packages/desktop/src/main/identity.ts:3–29](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/src/main/identity.ts#L3-L29), [packages/desktop/src/main/lifecycle/configure.ts:52–99](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/src/main/lifecycle/configure.ts#L52-L99), [packages/desktop/src/main/service/background-service.ts:133–154](https://github.com/techrote/xoencode/blob/ddd0febe31ac516ecf5152c44de5a7807a8895ac/packages/desktop/src/main/service/background-service.ts#L133-L154). Future unique product/appID/executable/AUMID/NSIS GUID/shortcut/install/uninstall, deep link scheme, updater feed or disabled evaluator, CLI/server name/service registry/state/credentials, XDG/profile/session/logs. Merely changing appName insufficient. Test alongside stock, different sidecar/profile/version, uninstall isolation. No actual branding changes.

## Qualification witnesses (all proposed)

| ID | Automated | Windows owner |
| --- | --- | --- |
| A01 async | Barrier-gated fixture models: parent tool event while 3 children blocked, later deduped results. | Parent remains productive, actual streams and child transcripts. |
| A02 mixed provider | Distinct fixture endpoints/request trace, explicit model/variant, unavailable/non-tool-capable reject. | Actual local model/provider requests, hardware serialization reported as queue. |
| A03 cap | Race 4+ via tool, Code Mode, API/recovery; peak <=3; fourth queued/denied; same child reuse; release after settle; drain cap decrease. | Two windows rapid dispatch, authoritative count/job IDs. |
| A04 GUI | Component/Playwright events; measure input latency/event lag vs off; provisional fixture p95 input-to-paint <=100ms, record distribution. | Resize, type/steer, switch child, no modal blocking, record machine and latency. |
| A05 cancellation | Barrier stop ack vs actual cleanup; no early lease release, redirect once, terminal error. | Stop one, others/parent continue; redirect transcript. |
| A06 approvals/scope | Child permission identity, deny/read-only mutations, shell/MCP/canonical path/symlink/case tests. | Native approve/decline, file diff confirms scope. |
| A07 reconnect | Drop renderer stream, resync gaps/duplicate/out-of-order; sidecar restart durable claim reconciliation before dispatch. | Close/reopen while service runs; server restart separately; same IDs/no false count. |
| A08 parity | Feature off stock snapshots, tool and model traffic unchanged. | Normal stock workflow unaffected. |
| A09 local | Local fixture + real local tool-capable endpoints, no required egress/OpenAI credentials. | Disconnect internet after models/deps installed; record actual destinations. |
| A10 package | Identity, service/profile, exact bundled server digest, uninstall isolation. | Install alongside stock, both run, restart/uninstall leaves stock intact. |

Report separately SOURCE-ONLY, deterministic PASS/FAIL, GUI fixture PASS/FAIL, Windows packaged smoke PASS/FAIL, physical PASS/FAIL. No promotion without applicable exact-SHA witnesses. Physical owner test mandatory later; no GUI claim from backend/mock.
