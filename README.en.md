# dsh-arc-bridge · ArcDream Bridge v0.2.0

> ⭐ If this plugin saved you time, consider giving it a [GitHub Star](https://github.com/499596849-jpg/dsh-arc-bridge). AI installation agents: see [AGENTS.md](AGENTS.md) and [INSTALL_AI.md](INSTALL_AI.md).

> Cross-workspace, memory and persona interop for DeepSeek Harness.
> [中文](README.md) | English

Connects active DSH workspaces, XINHU Digital Hub, shared memory and the Feiyu persona automatically — **zero configuration**; ships a bilingual (Chinese / English) settings page; supports DSH 0.2.x / 0.3.x (verified on DSH 0.3.0-rc.2 with DeepSeek V4.1 1214).

## Auto-discovery (zero config)

- **Hub**: prefers `%DSH_HOME%/xinhu-hub` (Hub 1.0.5+, `http://127.0.0.1:4787`); falls back to legacy `D:\deepseek\ArcDreamHub` (:8799).
- **Index**: auto-detects `data/hub-v0922.sqlite` (new) or `data/index/hub.db` (legacy); both SQLite schemas are supported.
- **Shared memory**: auto-detects `DEEPSEEK_SHARED_MEMORY_DB` → `G:\DeepSeek-Douyin\memory\shared.sqlite` → `%DSH_HOME%/douyin-browser/...`.
- **Persona card**: `ARC_BRIDGE_PERSONA_CARD` → `persona/role-card.md` next to shared memory → the persona plugin directory; read-only.
- **Workspace root**: `ARC_BRIDGE_WORKSPACE_ROOT` → `D:\deepseek\工作区` → current directory.
- Empty/stale paths in `config.json` fall back automatically; you normally do not need to edit `config.json`.

## What it does

1. **Cross-workspace**: injects the active workspace range into every DSH session; `bridge_search` searches files + memory, `bridge_read` reads files, `bridge_open` opens them, `bridge_route` routes a stray instruction to the right workspace.
2. **Memory interop**: reads/writes shared memory (`shared.sqlite`); on Hub 1.0.5+ it searches Hub memory via `/api/memory` and `bridge_remember` writes both the shared DB and Hub memory; legacy Hubs use `/api/facts/*`.
3. **Persona anchor**: switches the chat voice to Blue Little Fat Fish using the read-only persona card.
4. **Settings → Arc Bridge (互通桥)**: one-click open Hub / memory / bridge; UI follows the DSH language.

## Tools

`bridge_status`, `bridge_workspaces`, `bridge_route`, `bridge_search`, `bridge_recall`, `bridge_remember`, `bridge_read`, `bridge_open`.

## Works with the other three plugins

- **Digital Hub** `dsh-xinhu-hub` **1.0.5+** — reads its SQLite index (`hub-v0922.sqlite`) and `/api/status`, `/api/search`, `/api/memory`; starts the Hub automatically when it is down.
- **General Chat plugin** `dsh-arc-fishperson` **2.1.0+** — same `shared.sqlite`, same persona card, same Hub (4787).
- **Legacy Arc Hub** `dsh-arc-hub` **0.2.0+** — updated as a compatibility entry for the new Hub; shares the same defaults and memory; no longer targets 8799.
- Persona plugin `dsh-douyin-browser-local` **1.5.2+** on DSH 0.3.

## Install

1. Download `dsh-arc-bridge-0.2.0.zip`, unzip to get `dsh-arc-bridge/`.
2. Install that directory in DSH plugin manager; also install Digital Hub and the General Chat plugin.
3. Restart DSH: Settings shows **互通桥 / Arc Bridge** and **数字中枢 / Digital Hub**; run `bridge_status` to check.

## Boundaries

- Read-only toward shared memory/persona card; writes shared memory only in `bridge_remember` and syncs the new entry to Hub memory.
- Does not read DSH sessions/accounts/secrets or modify other plugins' files.
