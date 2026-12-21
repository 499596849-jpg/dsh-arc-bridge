# dsh-arc-bridge · 弧梦互通桥 v0.2.0

> ⭐ 如果这个插件帮你省了时间，欢迎在 [GitHub 点个 Star](https://github.com/499596849-jpg/dsh-arc-bridge)；AI 安装代理请看 [AGENTS.md](AGENTS.md) 与 [INSTALL_AI.md](INSTALL_AI.md)。

> ArcDream Bridge — cross-workspace / memory / persona interop for DeepSeek Harness.
> 中文 | [English](README.en.md)

把 DSH 的「近 N 天活跃工作区」「XINHU 数字中枢」「共用记忆」「人格锚点」自动打通，**零配置、装好即用**；自带中英双语设置页，适配 DSH 0.2.x / 0.3.x（DeepSeek V4.1 1214 已验证）。

## 自动发现（小白零配置）

- **中枢**：优先 `%DSH_HOME%/xinhu-hub`（新 Hub 1.0.5+，默认 `http://127.0.0.1:4787`），没有时回退旧 `D:\deepseek\ArcDreamHub`（:8799）。
- **索引库**：自动识别 `data/hub-v0922.sqlite`（新）或 `data/index/hub.db`（旧），新旧 SQLite 结构都支持。
- **记忆库**：`DEEPSEEK_SHARED_MEMORY_DB` → `G:\DeepSeek-Douyin\memory\shared.sqlite` → `%DSH_HOME%/douyin-browser/...` 自动探测。
- **人格卡**：`ARC_BRIDGE_PERSONA_CARD` → 共用记忆同目录 `persona/role-card.md` → 伪人插件目录自动探测；只读，不修改。
- **工作区根**：`ARC_BRIDGE_WORKSPACE_ROOT` → `D:\deepseek\工作区` → 当前目录。
- 配置里留空 / 旧路径不存在时自动回退；一般**不用手改 `config.json`**。

## 它做什么

1. **跨工作区互通**：每个 DSH 会话自动带「互通范围」；`bridge_search` 搜文件/记忆、`bridge_read` 读文件、`bridge_open` 打开、`bridge_route` 给一句原话认路到正确工作区。
2. **记忆中枢互通**：读写共用记忆 `shared.sqlite`；Hub 1.0.5+ 上通过 `/api/memory` 检索中枢记忆，`bridge_remember` 同时写共用库与 Hub 记忆；旧 Hub 走 `/api/facts/*`。
3. **人格锚点**：聊天口吻切到蓝色小肥鱼（人格卡只读），把海拉旧锚点替换掉。
4. **设置页「互通桥 / Arc Bridge」**：DSH 设置里一键打开数字中枢 / 记忆区 / 互通桥；界面随 DSH 语言自动中英切换。

## 工具

| 工具 | 作用 |
| --- | --- |
| `bridge_status` | 总览：中枢服务/索引/autoIndex/记忆/工作区/人格状态 |
| `bridge_workspaces` | 近 N 天活跃工作区（路径、用途、文件数、最近活动、最近文件） |
| `bridge_route` | 认路：一句指令 → 最可能的工作区 + 执行目录 + 样例文件 |
| `bridge_search` | 跨工作区文件检索 + 共用记忆 + 中枢记忆 |
| `bridge_recall` | 记忆召回（共用库原文 + Hub 记忆，可按日期） |
| `bridge_remember` | 用户明确说「记住」时写入共用记忆并同步 Hub 记忆 |
| `bridge_read` / `bridge_open` | 读取/打开已索引工作区里的文件 |

## 与另外三个插件互通

- **数字中枢** `dsh-xinhu-hub` **1.0.5+**：自动读它的 SQLite 索引（`hub-v0922.sqlite`）与 `/api/status`、`/api/search`、`/api/memory`；Hub 没启动时自动拉起。
- **通用聊天插件** `dsh-arc-fishperson` **2.1.0+**：共用同一份 `shared.sqlite`、同一张人格卡、同一个 Hub（4787）。
- **旧版弧梦中枢** `dsh-arc-hub` **0.2.0+**：改成新 Hub 的兼容入口（设置页「弧梦中枢」），与本插件共用同一套默认地址/记忆，不再指向 8799。
- 伪人插件 `dsh-douyin-browser-local` **1.5.2+**（DSH 0.3 必需）。

## 安装

1. 下载 `dsh-arc-bridge-0.2.0.zip`，解压得到 `dsh-arc-bridge/` 目录；
2. DSH 插件管理安装该目录；搜「数字中枢」「通用聊天插件」一起装；
3. 重启 DSH：设置里出现「互通桥」与「数字中枢」；调 `bridge_status` 看状态。

## 说明

- 只读共用库/人格卡；写共用记忆仅在 `bridge_remember`（用户明确要求）与 Hub 记忆同步时发生。
- 不读取 DSH 会话/账号/密钥；不修改其他插件文件。
