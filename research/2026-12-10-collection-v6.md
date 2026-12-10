# Design Kit v0.6 · 2026-12-10

从 v0.5 的实际远端目录继续，不删除原有条目。本轮目标是补充真实软件、专业信息表达和可比较的设计证据，而非以数量替代质量。

## 已入库

123 条目录（+8），89 条当代参考，97 条具有非示意预览，39 条本地归档图像，51 个显示来源。新增 8 项均直接观察过上游图像；其中 5 项归入当代集合（含 1 张明确标注的官方宣传合成图），3 项归入交互与基础。新增图像均链接上游，未新增本地镜像。

| ID | 任务 | 可迁移设计 | 不能直接照搬 |
|---|---|---|---|
| R6-SIGNOZ-trace | 请求耗时诊断 | 共享时间轴、嵌套层级和颜色一致性 | 长标签截断、颜色需辅助编码 |
| R6-OPENOBSERVE-pipeline | 编辑数据流 | 来源/转换/目标的工具与画布语义对应 | 大画布拥挤时需要缩略图、定位及折叠 |
| R6-TWENTY-composite | 产品功能介绍 | 局部放大、裁切叠层、轻边框和视觉焦点 | 宣传图不代表真实界面布局 |
| R6-SIGNOZ-llm | 历史指标监控 | 固定时间窗口、多指标并读 | 数值与环图面积过大，削弱趋势信息 |
| R6-OPENOBSERVE-graph | 服务拓扑诊断 | 健康状态、依赖关系与量值共存 | 大规模拓扑需验证布局和颜色辨识 |
| R6-GRAFANA-split | 事件和指标的历史对照 | 分屏、独立/同步时间范围 | 旧版截图仅用于交互结构研究 |
| R6-GRAFANA-critical | 关键路径辨识 | 原时间条内局部强调，悬停说明 | 未独立操作验证 |
| R6-ACTUAL-budget | 相邻月份预算比较 | 类别对齐、同字段跨期比较 | 旧版截图不是审美标杆 |

## 任务化观察计划（尚未执行独立原站操作）

1. [Grafana Explore](https://grafana.com/docs/grafana/latest/visualizations/explore/get-started-with-explore/) / [Grafana Play](https://play.grafana.org/)：由单视图选定时间范围→分屏比较→同步时间→缩放→返回整体。观察时间状态是否保留以及错误状态的处理。
2. [SigNoz Trace Explorer](https://signoz.io/docs/userguide/traces/)：由时间范围/过滤器查找异常请求→定位 Span→查看耗时及属性→比较同类请求。观察火焰图、瀑布图、查询条件的关联。
3. [OpenObserve](https://openobserve.ai/docs/)：拓扑导航→节点/服务细节→回到全局；另观察节点编辑器的新增、连接、选中与撤销。当前未完成实际操作。
4. [Rerun Viewer](https://rerun.io/docs/reference/viewer/overview)：以视图、选择、全局时间轴和空间数据的联动为研究任务；待核实原图。

## 本轮未入库的候选与原因

- [Metabase dashboard filters](https://www.metabase.com/docs/latest/dashboards/filters) 与 [drill-through](https://www.metabase.com/docs/latest/questions/visualizations/drill-through)：官方仓库文档中的 CDN 原图地址已找到，但当前工具无法读取图像；保留候选，不计入正式索引。
- [Penpot interface tour](https://help.penpot.app/user-guide/first-steps/the-interface/)：真实工作区、原型与 Inspect 模式；待逐项核对截图。
- [Rerun](https://github.com/rerun-io/rerun)：原仓库 README 的点云图地址已找到；当前工具无法读取 CDN 原图。
- [Immich](https://github.com/immich-app/immich)：官方截图文件已核对存在与 PNG 文件头，尚未完成图像内容与权利边界核查。
- [AppFlowy](https://github.com/appflowy-io/AppFlowy) / [Plane](https://github.com/makeplane/plane)：数据库、项目工作台及移动端素材；尚未逐张审核。
- [Zhao et al., 2026, PLOS Biology Fig. 1](https://doi.org/10.1371/journal.pbio.3003927.g001)：实际发表的研究工作流，适合队列、方法和研究问题的多面板叙事；论文为 CC BY，当前 PNG 地址无法读取。
- [Pathak & Battaglia, 2026, PLOS Biology Fig. 1](https://doi.org/10.1371/journal.pbio.3003916.g001)：两类计算模型和参数拟合的比较；论文为 CC BY，当前 PNG 地址无法读取。
- [Sederberg, 2026, PLOS Biology Fig. 1](https://doi.org/10.1371/journal.pbio.3003950.g001)：由时间序列到连接矩阵与机制示意的科学视觉叙事；论文为 CC BY，当前 PNG 地址无法读取。
- 一张原项目会话回放截图出现不适合二次展示的日志字段，因此不纳入图库。
- 其他经文件头核查但尚未逐张观察的图像不因数量目标而入库。

## 质量与未完成事项

不将“2026 年的产品”直接等同于优秀审美；原站图片仅是研究证据。官方宣传合成图与真实界面必须区分；不以代码许可代替截图和第三方素材许可。没有为填充卡片生成替代原图，没有镜像新增素材。仍未完成逐项交互实测、审美人工校准、科研出版原图归档、中文编辑排版及演示文档补充。原有 v0.5 候选箱保持不变，本轮未审核候选单独记录于此，不计入原候选箱计数。

## 下轮优先级

先解决合法原图可取得性和实际操作证据，优先研究近期公开的真实产品及可操作工作区；科研图按 CC BY/公共领域且无第三方限制逐图核对；演示与编辑设计补充真实发布成品而非继续扩大模板主题数量。以任务、实际视觉质量、差异性、可迁移性作为筛选条件。
