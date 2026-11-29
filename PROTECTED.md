# 关键补丁保护清单

以下记录已上线验证的关键补丁。位置以代码标识为准，行号是添加保护注释后的参考位置。维护时须保留这些代码及其保护注释。

| 文件与位置 | 作用与必须保留的内容 | 改坏的后果 |
| --- | --- | --- |
| `_worker.js`：第 77 行注释下方，上游 `fetchImpl` 的 `redirect: "manual"` | 保持 Cloudflare Workers 支持的手动重定向模式，禁止改为 `redirect: "error"`。2026-11-29 已实测踩过。 | 改回 `"error"` 会使 `/api/yfamily/*` 请求全部返回 502。 |
| `upstream.js`：`JSDELIVR_BASE`（第 14 行注释下方）；`fetchProxyRuleCatalog`、`fetchCatalog`、`fetchEgernCatalog`、`fetchMihomoCatalog` 内的通道循环（第 129、296、552、676 行注释下方）；Surge、Egern、Mihomo 的 `mirrorUrl`（第 488、604、746 行注释下方） | 保留源站 → jsDelivr → 本站快照的三通道兜底，以及指向 `data/mirror/` 的本站镜像。 | 删除 jsDelivr 会失去源站暂时失效时的第二通道；删除本站快照或 `mirrorUrl` 会失去上游失效、删库时的目录或规则备用来源。 |
| `app.js`：第 1236 行注释下方，`dialog-mirror-link` 链接块 | 保留详情页「本站镜像」链接入口，通过 `resource.mirrorUrl` 提供备用访问链接。 | 删除后，详情页无法从此入口访问本站镜像，上游链接失效时用户失去备用入口。 |
| `index.html`：第 12 行注释下方的 `og:*` 分享标签；第 96 行注释下方的 Sing-box 图标 | 保留分享预览标签；Sing-box 图标必须引用 `assets/clients/singbox.png`。 | 删除分享标签后，Telegram／微信分享预览会变回旧图；图标换回 SVG 后，在 iPhone 上不显示。 |

本清单与源码注释用于提醒维护者，不包含运行时逻辑。
