# v0.8 采集账 · 阅读论文面板、中文词界与树表层级

起点为 [67afa79 的审计](BASELINE-v07.md)。本批收录 3 件原作，给 1 条既有记录补实操。选取三种读者需要做比较的任务，分别检查实际发表的论文、排版规范中的图例和可操作的官方收件箱。读图结论只针对所列作品。

|稳定 ID|发现、筛选与看图结果|来源与使用边界|
|---|---|---|
|R8-PLOS-method|承接 [v0.6 候选](2026-12-10-collection-v6.md) 和 [v0.7 的图像缺口](2026-12-11-collection-v7.md)。从期刊 JATS 取得作者、图注、日期和许可，此次实际解码 large PNG，2457 × 1680。上半用虚线分开 A 与 B，下半 C 横向贯通；图例和公式在缩略时难读。|Pathak、Battaglia，2026-09-01。原文第一幅为方法概览。图注未列独立第三方署名或例外，保留原刊原图、作者及 CC BY 4.0 声明。[Fig 1](https://doi.org/10.1371/journal.pbio.3003916.g001)|
|R8-PLOS-heatmaps|沿同一论文跟到实际结果图，2325 × 1468。A–D 共用坐标但有独立色标；后两行按列对齐，横轴变化。选入用来读数和比较。把图 1、图 2 归到同一作者来源。|同文 Fig 2；图注及文章权利声明同上。保留 PNG 原字节，另生成等比缩略 WebP 供首页使用。原始分辨率和色标对读数重要。[Fig 2](https://doi.org/10.1371/journal.pbio.3003916.g002) · [期刊 XML](https://journals.plos.org/plosbiology/article/file?type=manuscript&id=10.1371/journal.pbio.3003916)|
|R8-CLREQ-segmentation|中文排版需求文档中的实际例图。七字排在一行，A、B 括线与竖向字格对齐。绿色与蓝色以外另有字母和不同的分组边界。SVG 520 × 240，已渲染检查。|图 10，W3C 中文排版需求任务组，未改动；工作草案和单图设计年份分开记录。规范图例用途明确，中文杂志版面及实际演示稿仍待补。[发布页](https://www.w3.org/TR/clreq/#fig-segmentation-ambiguity) · [固定源码](https://github.com/w3c/clreq/blob/7408e8568e94f755b0930a1491e91bea6a1fdeb7/images/segmentation-ambiguity.svg) · [上游许可](https://github.com/w3c/clreq/blob/7408e8568e94f755b0930a1491e91bea6a1fdeb7/LICENCE.md)|
|R3-UI-08（更新）|原索引只指向树表模式页，卡片用示意。保留稳定 ID，跟入官方示例，使用桌面 Chromium 156 的默认导航模式。聚焦父行，← 折叠到 1 行，→ 恢复到 4 行，↓ 移到首条回复，← 回到父行。断言了 aria-expanded、可见行数和实际焦点。|收录折叠及展开两张实截，只保留主题和摘要列。键盘范围限定为这一任务。触屏、读屏软件及其他导航模式待测。[官方收件箱](https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/examples/treegrid-1/) · [W3C 许可与改动说明](../docs/media/w3c/NOTICE.txt)|

**文件证据。** 三张入库原图归档于 docs/media/plos-fcd/ 和 docs/media/w3c/。期刊不提供 Git blob；索引记录实际下载字节的 SHA-256，W3C SVG 则对照官方 Git blob。两张实截分别记录采集文件的 SHA-256，浏览器与屏幕条件变化可能改变像素。原文作者、许可、出处与缩略图修改说明随图保存。[论文署名](../docs/media/plos-fcd/NOTICE.txt) · [CC BY 4.0 全文](../docs/media/plos-fcd/CC-BY-4.0.txt)

**取舍。** Fig 1 讲方法，Fig 2 讲结果，各回答不同的问题。同文其余图暂缓，以免继续加重单一作者的比重。Zhao 等人的候选仍需核图内第三方元素；未计入馆藏。CLREQ 以一个短句定位排版边界，本轮不再重复收录同一套字例。旧候选 JSON 的 28 条仍是 v0.5 的历史清单。

**计数。** 从 128 到 131 条，原有 128 个 ID 和相对顺序均保留；其中 127 条字段未变。当代 94、非示意 106、本地上游原图 44、显示来源 56。106 包含 2 张相关图、1 条浏览器实截预览；本地上游原图计数不含实截、首页缩略图和示意。原站 demo 共 47 条，本批把有具体任务证据的条目由 0 增至 1。

复核时运行 python3 tools/audit_catalog.py。重新取 source_file 的两个期刊 PNG 计算 SHA-256；W3C 图使用 git hash-object 并与 upstream_blob 比对。操作记录中的 steps 和两帧路径保存在同一资源 ID 下，便于用原站复现。

## 站点改动与本地验收

首页本轮筛选显示 3 件新增、1 件复核。卡片优先加载两张等比缩略图（合计 59,080 字节）；放大和读图实验使用期刊原 PNG。树表可切换两张实截、阅读任务步骤并直达对应示例。原有 v0.7 书签、画板原型和浏览器收藏继续使用。十二面板阅读器按原图像素坐标显示局部，选择器支持键盘操作，返回全图可再选。首页没有嵌入外站编辑器，也无需引入图表框架。

在 1360 × 900 与 390 × 844 两个 Chromium 视口，检查 4 张本批卡图解码、原图尺寸、两帧状态、12 个面板逐个打开与返回、键盘选择、页面宽度、旧批次、画板两条路线、收藏后刷新。视觉抽查看了手机全图与桌面面板 C，标题、坐标轴、色标和正文可读。窄屏属浏览器视口测试，实体触屏和读屏软件待测。桌面和窄屏共用同一[回归脚本](../tools/check_gallery.py)。目录完整性另用 [audit_catalog.py](../tools/audit_catalog.py) 核验。

在已安装 Python Playwright 和 Chromium 的检查环境执行下列命令。默认站点的运行只需静态 HTTP 服务。

```sh
python3 tools/audit_catalog.py
python3 tools/check_gallery.py http://127.0.0.1:8765/
```

另以 R5-OWID-1 模拟图片请求失败。卡片和放大预览均标为“原图加载失败 · 结构示意”，退出并切回本批后四张卡图成功解码。网络探测记录的 403 与该受控降级测试分别留证。

## 公开发布复核

|审阅阶段|可复核的证据|
|---|---|
|恢复历史与核查资源|[de56a39](https://github.com/zxd20107/design-kit/commit/de56a397dab0f40ca7e14e7f902c2329512aeacd) 固定部署基线与逐 URL 结果|
|图像、权利与原站操作|[eaf92c7](https://github.com/zxd20107/design-kit/commit/eaf92c7) 加入三个原图和两帧实截，保持既有 ID|
|画廊与原图阅读器|[7020fbe](https://github.com/zxd20107/design-kit/commit/7020fbe9897b9438f3f04e6b14bc46bc8f2bbcd1) 增加选区阅读、实截切换、缩略图及回归检查|
|Pages|[运行 48728116873](https://github.com/zxd20107/design-kit/actions/runs/48728116873) 中 build、deploy 成功，Pages API 的构建 SHA 为 7020fbe。逐一请求与 67afa79 相比有变化的 17 个 docs 文件，均返回 200，响应字节与 Git 对象一致|
|线上交互|从公开网址重复运行桌面和窄屏回归，两种视口均通过。首次运行中，测试工具的独立 HTTP 客户端无法连接；改为读取页面在浏览器中实际获得的 catalog.json 后通过。该修订仅涉及验收脚本|

[浏览本轮作品](https://zxd20107.github.io/design-kit/#batch-v08) · [直接操作原图阅读器](https://zxd20107.github.io/design-kit/figure-study.html) · [查阅从上一部署开始的改动](https://github.com/zxd20107/design-kit/compare/67afa79...7020fbe)
