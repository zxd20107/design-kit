# Design Kit

视觉与交互设计知识库。按任务看作品、对照原图、体验操作，再选择适合读者和媒介的设计。

[打开画廊](https://zxd20107.github.io/design-kit/) · [Nature × Science 论文原图对照](https://zxd20107.github.io/design-kit/journal-figures.html) · [本轮七幅论文图](https://zxd20107.github.io/design-kit/#batch-v09)

## v0.9 · 2026-12-11

新增四篇主刊论文中的七幅图，均已逐图查看。《Nature》四幅归档自出版社正式版，《Science》三幅归档自 PMC 作者接收稿。可以对照预报路径与估计区间、地区时间趋势、跨面板标记，也可以独立换图、放大局部、回查原图和图注。完整作者署名与版本随原图保存。[逐图采集账](research/2026-12-11-collection-v9.md) · [原图来源与许可](docs/media/journal-figures/NOTICE.txt)

馆藏现有 138 条资源、101 条当代参考、19 条科研绘图。113 条提供非示意预览，含 2 条同项目相关图和 1 条浏览器实截；51 条保存了可校验的上游原图，共 60 个显示来源。

## 审阅与复算

- [历史基线](research/BASELINE-v07.md)记录需求、用户反馈、Git 差异、部署与证据缺口；[v0.8](research/2026-12-11-collection-v8.md)、[v0.7](research/2026-12-11-collection-v7.md)、[v0.6](research/2026-12-10-collection-v6.md)保留历轮取舍与验收。
- [机器索引](docs/catalog.json)保留稳定 ID、原图地址、摘要与权利说明。运行 `python3 tools/audit_catalog.py` 核对馆藏和原图。按[本地预览说明](PAGES.md)启动服务后，用 `python3 tools/check_gallery.py` 复查画廊、对照阅读和旧原型。
- [v0.8 四个案例](https://zxd20107.github.io/design-kit/#batch-v08) · [十二幅热图的读法](https://zxd20107.github.io/design-kit/figure-study.html) · [画板跳转原型](https://zxd20107.github.io/design-kit/board-study.html) · [早期对照实验室](https://zxd20107.github.io/design-kit/studies-v0.2.html)。个人反馈保存在浏览器，支持导出。
- [Agent 工作规范](AGENTS.md) · [采集计划](research/COLLECTION-PLAN.md) · [旧版链接逐项核验](research/v07-link-check.tsv)。
