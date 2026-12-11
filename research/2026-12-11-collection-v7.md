# 五个样例的采集记录

本批固定上游版本后逐图查看。两件正式出版的手册插画增加现有本地图的表达方式；一件字体样张展示受控的视觉对比；两件软件案例分别研究连线导航和直接测量。它们对应基线指出的来源集中、缩略图缺乏实际状态、技术排版案例不足三个问题。

|条目|如何筛选及核对|原始语境和证据|
|---|---|---|
|R7-PENPOT-boards|从 v0.6 候选 Penpot 跟入当前主仓库。官方图将热点、连线、目的地与属性面板放在一张图上。对齐教程及配套录像的路径。|[当前版本教程源码](https://github.com/penpot/penpot/blob/318f1e0fecb37aa1a1962985e60ce5d75bffab4e/docs/user-guide/prototyping-testing/prototyping.njk)|
|R7-PENPOT-measure|量距浮标直接标在对象四周；与连线案例是不同的操作任务。已查看录像封面并核对 MP4 文件对象，未据此标记为已操作原站。|[设计交付教程源码](https://github.com/penpot/penpot/blob/318f1e0fecb37aa1a1962985e60ce5d75bffab4e/docs/user-guide/dev-tools/index.njk)|
|R7-MONASPACE-texture|使用同一词、固定字格和相同背景比较功能开关；优于仅展示一行美术字的封面。引用官方原图。|[字体项目及样张](https://github.com/githubnext/monaspace/blob/f31794b6e9e65698a062262e2f826f679dcb7070/README.md#texture-healing)|
|R7-TURING-chapter|实际章节开篇插画。气泡连到书脊，人物、话语、形成的作品都能在一帧中辨认。|[该图图注及作者、许可](https://github.com/the-turing-way/the-turing-way/blob/c87d68e7b345958453d5752fa01740d7222a1fd4/book/website/community-handbook/contributing-chapters.md)|
|R7-TURING-grid|实际研究手册的解释图。四格保持构图，仅改变输入和方法。归入基础集合，保留原作者的术语语境；不是期刊结果图。|[章节及逐图许可](https://github.com/the-turing-way/the-turing-way/blob/c87d68e7b345958453d5752fa01740d7222a1fd4/book/website/reproducible-research/overview/overview-definitions.md)|

两个 JPEG 与上游 Git blob 一致。作者为 Scriberia for The Turing Way community，使用 CC BY 4.0，未改动。[原插画集 DOI](https://doi.org/10.5281/zenodo.3332807) · [许可](https://creativecommons.org/licenses/by/4.0/)。Penpot 与 Monaspace 的官方预览按不可变提交地址引用。文件路径、blob、图像标签和局限性可按 ID 在 catalog.json 中查到。检查日期只表示本批核对时间。

**本轮未收录**。penpot/penpot-docs 的 README 已指向当前主仓库，故舍弃旧版链接。已在 PLOS 原文核对 Pathak & Battaglia 及 Zhao 等人的 Fig. 1 图题、文章日期和图像入口；尚未取得可核验的图像字节及逐图检查，保留为候选。后者亦需核对图内第三方元素。[Pathak & Battaglia](https://doi.org/10.1371/journal.pbio.3003916.g001) · [Zhao et al.](https://doi.org/10.1371/journal.pbio.3003927.g001)。

**复核结果**。原有 123 条按 ID 保留，新增 5 条、3 个显示来源、2 个本地原图、3 个固定版本上游预览和 2 个官方录像入口。总量 128，当代集合 92，非示意图 102，本地 41，显示来源 54。两件手册图优先作为表达方法参考。工具核验本地字节身份及索引字段，不能替代审美或原站操作评审。中文出版物、完整演示文稿和论文正式结果图仍待补。

## 发布与操作验证

|阶段|证据|
|---|---|
|基线、采集、网站|[基线提交](https://github.com/zxd20107/design-kit/commit/49736d739a288e6208b6744ff564dfd38d32af94) · [采集提交](https://github.com/zxd20107/design-kit/commit/ba5dba4dac020c7990d8b16c902017c6a6327612) · [站点和原型](https://github.com/zxd20107/design-kit/commit/a48b4b56bd9c720f8051007c59f8edfbc622f9dc)|
|部署|[Pages 运行 48716510218](https://github.com/zxd20107/design-kit/actions/runs/48716510218) 的 build、deploy 均成功。打开公开网站显示 v0.7，首页进入本轮后显示 5 个匹配 / 128 个条目。|
|五张新图|在公开画廊逐一打开详情。按上方五件作品的采集表顺序，图像解码尺寸分别为 970×630、647×488、1058×814、1400×935、841×616。均显示上游原图，无加载失败的示意替代。|
|本站原型|选中热点 → 改目的地为唱片内页 → 运行 → 到达内页 → 返回封面 → 返回编辑；目的地保持选中。改为曲目表并运行，能看到三首曲目。脚本另测取消选择、禁用态、回到编辑及焦点恢复。原站 Penpot 编辑任务仍未独立执行。|
|完整性|比对历史索引，原 123 条的字段及顺序相同；41 份本地图像全部匹配记录的 Git blob。另核 v0.6 的 6 条 GitHub 图像，当前上游字节标识均匹配；其余两张 Grafana 外链未做相同的字节校验。|
|实测发现|v0.7 初版页尾研究记录日期误指 12 月 10 日；返回编辑聚焦按钮时，封面可产生约 102 px 的内部滚动并裁掉标题。改为实际文件日期，并将唱片封面的裁切方式改为不可滚动的 overflow: clip。|

复测方式：在画廊打开本轮研究记录，核对本文标题。进入原型分别走两条路径，回到编辑后确认完整标题可见且目的地不变。旧版 47 个原站入口没有随本次站内验收升级为“已验证”。

回访同一浏览器时，公开首页的新版本已提供正确的研究记录链接，但原型仍加载缓存中的旧 CSS。给变更的样式和画廊脚本增加版本参数，使已有访客也能取到对应版本。

**最终线上复测通过**。在 [10e0e4a 的成功部署](https://github.com/zxd20107/design-kit/actions/runs/48717045672) 后重新打开原型，浏览器读取到 clip 样式。分别选择曲目表、唱片内页，运行预览并打开对应画板，两个目标标题均可见；从各自画板返回封面再返回编辑，对应单选项仍被选中。两次测得封面内部滚动均为 0 px，标题上缘均在封面内。首页页尾指向本文件，改版前的链接错误和封面裁切均已复测。此次为桌面浏览器操作检查，移动设备、键盘全流程与原站编辑器仍待独立验收。
