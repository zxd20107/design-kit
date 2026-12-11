# v0.9 · Nature 与 Science 主刊论文图

## 采集起点

2026-12-11 从 109162a 接续。工作区、远端 main 与 Pages 的 built SHA 一致。审计得到 131 条资源、44 条本地上游原图；12 条科研绘图中有 4 条本地原图。《Nature》的两条既有记录指向制图指南，使用示意预览。《Science》主刊论文图仍是空缺。[上一批](2026-12-11-collection-v8.md) · [起点版本](https://github.com/zxd20107/design-kit/tree/109162a)

本批限定期刊全名 Nature 与 Science。先按实际阅读任务查找论文，再核对 DOI、期刊、图号、完整图注及逐图权利。单独记录原图地址、字节摘要、作者署名和本站制作的缩略图。优先让不同作者的图回答同一个设计问题，兼顾地图、时间、统计或过程说明等表达手法。来源或授权待确认的候选不计入本地原图。

## 入库证据

四篇论文共七幅图，四个作者团队。Nature 的图取自出版社 Figure 页面所指向的 full PNG，图注和权利段落中未见对所选图的单独许可例外。Science 的图从 PubMed Central 开放数据集的指定版本 .1 取回，按 JATS 的 fig → graphic 映射核对，使用权限来自作者接收稿的 CC BY 4.0 声明。接收稿的文字及排版可能与最终出版版有差异。两刊均保留原始字节，网页另用等比 WebP 缩略图。逐文件原图地址、完整作者署名随站点提供。[署名与来源清单](../docs/media/journal-figures/NOTICE.txt)

|论文与版本|入选图和可直接看到的设计取舍|原始出处|
|---|---|---|
|The GlaMBIE Team，Nature，2025-02-19 在线发表，出版社正式版|Fig. 1 地区编号连接世界地图与圆形图，扇区表示比例、圆面积表示基期冰量，下面另排时间带。Fig. 2 用黑线与红蓝柱叠加累计和年度变化，纵轴的可比范围要分别读。|[Fig. 1](https://www.nature.com/articles/s41586-024-08545-z/figures/1) · [Fig. 2](https://www.nature.com/articles/s41586-024-08545-z/figures/2) · [文章许可](https://www.nature.com/articles/s41586-024-08545-z#rightslink)|
|Price 等，Nature，2024-12-04 在线发表，2025 年卷期，出版社正式版|Fig. 1 把一步中的反复更新竖排，将预报的推进横排。Fig. 2 的湿度场与路径图使用不同编码；底行四幅地图中的蓝色路径束共同展示提前期变化。|[Fig. 1](https://www.nature.com/articles/s41586-024-08252-9/figures/1) · [Fig. 2](https://www.nature.com/articles/s41586-024-08252-9/figures/2) · [文章许可](https://www.nature.com/articles/s41586-024-08252-9#rightslink)|
|Henneman 等，Science，2023-11-23 在线发表，PMC 作者接收稿|Fig. 2 用三种纹理重叠比较估计，灰底标示估计基线另作假设的年份。Fig. 4 在灰色背景轨迹中突出蓝绿两条线，星形和圆点落在对应年度。保留两张较小的 JPEG；放大后的精细度仍受源文件限制。|[论文 DOI](https://doi.org/10.1126/science.adf4915) · [Fig. 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC10870829/#F2) · [Fig. 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC10870829/#F4) · [版本及许可 XML](https://pmc-oa-opendata.s3.amazonaws.com/PMC10870829.1/PMC10870829.1.xml)|
|Bedbrook 等，Science，2026-03-12 在线发表，PMC 作者接收稿|Fig. 6 以同一日龄纵轴和粉色变化点对齐 B–D 的热图、曲线与矩阵。E 转为四个个体，其寿命跨度不同。已查看全图，核对面板 M 及图注；XML 明确将 Fig. 6 指向 f0007.jpg。|[论文 DOI](https://doi.org/10.1126/science.aea9795) · [Fig. 6](https://pmc.ncbi.nlm.nih.gov/articles/PMC13165398/#F6) · [版本及许可 XML](https://pmc-oa-opendata.s3.amazonaws.com/PMC13165398.1/PMC13165398.1.xml)|

**候选取舍。** GenCast Fig. 3 的色块评分表与既有 PLOS 热图案例有重叠，本批优先补方法示意和路径集合。Henneman Fig. 1、3 的图注引用外部地理边界数据，暂缓逐项核查。Santorini 地震研究的 Zenodo 条目标为已发表，文件却明确标作 author version，未用它充当出版社正式版。AAAS 的所试文章网页本次返回 403；两篇已收录的 Science 作者接收稿分别核对 DOI、期刊及开放版本，未镜像出版商 PDF。[GenCast Fig. 3](https://www.nature.com/articles/s41586-024-08252-9/figures/3) · [Santorini 存档](https://zenodo.org/records/19732911)

## 复核口径

在 docs/catalog.json 中按 batch 等于 v0.9 过滤。每条的 paper 保存期刊、论文题名、DOI、在线发表日期、图号及材料版本；source_file 与 source_sha256 标识上游字节；reading 附有宽高、放大选区和阅读边界。采集日为 2026-12-11。运行 `python3 tools/audit_catalog.py` 可复算计数和归档图像。七个新 ID 在原 131 条之前，旧记录的字段和相对顺序保持一致。当前 138 条、101 条当代参考、113 条非示意预览、51 条本地上游原图，科研绘图从 12 条增至 19 条。

## 站点与验收

本批入口保留旧画廊的搜索、稳定 ID 和收藏。新增对照页从同一索引读取作品、图号、版本和出处。按“预报与估计范围”“各地的时间趋势”“跨面板定位”可选三组配对，也可分别选择左侧 4 幅与右侧 3 幅中的任一作品。网址保留当前配对，局部观察选区直接读取归档原图。七张预览合计 297,612 字节，七幅原图合计 3,320,443 字节，默认每栏只请求所选图的 WebP 预览。

在 1360 × 900 与 390 × 844 两种 Chromium 视口复核了首页入口、7 张卡图、DOI 搜索、从单件作品进入对照、版本和图注链接、键盘放大与返回、刷新复现、旧版画板与热图原型。另逐个操作 12 种组合，确认 URL 对应所选作品。截图复查时修正了台风七日预报的上沿、地区趋势的共享坐标轴以及行为图的面板字母。正式版图和作者接收稿各自保留其来源清晰度。首次窄屏测试曾在懒加载设置 src 之前尝试解码，已改为等待目标缩略图 URL 后再检验真实像素。

复现命令如下。先按 [PAGES.md](../PAGES.md) 启动静态服务。

```sh
python3 tools/audit_catalog.py
python3 tools/check_gallery.py http://127.0.0.1:8765/
```

## 公开部署

|阶段|审阅入口|
|---|---|
|核对上一部署与选材范围|[631526a](https://github.com/zxd20107/design-kit/commit/631526a)|
|论文图、原文件、缩略图及署名|[8ea559e](https://github.com/zxd20107/design-kit/commit/8ea559e)|
|对照页、馆藏入口及回归脚本|[d6b4347](https://github.com/zxd20107/design-kit/commit/d6b4347)|
|Pages 与在线验证|[构建 48732720263](https://github.com/zxd20107/design-kit/actions/runs/48732720263) 成功，Pages API 报告 d6b4347 已发布。与 v0.8 相比，22 个改动的 docs/ 文件从公开站点读取均为 HTTP 200，逐字节匹配该提交。在线运行同一回归脚本，桌面及窄屏均通过。|

[在线论文图版](https://zxd20107.github.io/design-kit/journal-figures.html) · [七个馆藏条目](https://zxd20107.github.io/design-kit/#batch-v09) · [完整站点差异](https://github.com/zxd20107/design-kit/compare/109162a...d6b4347)
