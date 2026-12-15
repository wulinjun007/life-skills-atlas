# 对标与验收

## 任务约定

面向中文读者，帮助从日常问题找到可执行的第一步、何时求助及去哪里查询。原对话 72 类顺序作为数据基线。交付可直接运行的 HTML、可编辑源文件及 GitHub Pages。新增费用 0 元，Token 用量未知。首发每类一条，模型可继续扩充。无真实读者试读数据。

## GitHub 检索

2026-12-13（北京时间）检索 `topic:knowledge-base archived:false fork:false`，GitHub Search API 按 Star 降序，返回总命中 10,143，本轮查看前 20。Star 用于取样，质量用真实工作流验收。[原榜](https://github.com/search?q=topic%3Aknowledge-base+archived%3Afalse+fork%3Afalse&type=repositories&s=stars&o=desc)

| 排名 | 仓库 | Star 快照 | 适用性 |
| --- | --- | ---: | --- |
| 1 | [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 96277 | 探索式搜索；代码图谱本身不适用 |
| 2 | [toeverything/AFFiNE](https://github.com/toeverything/AFFiNE) | 82848 | 资料模块与全局搜索 |
| 3 | [siyuan-note/siyuan](https://github.com/siyuan-note/siyuan) | 47673 | 中文知识条目与检索 |
| 4 | [logseq/logseq](https://github.com/logseq/logseq) | 45870 | 双向关联；本站只需分类 |
| 5 | [volcengine/OpenViking](https://github.com/volcengine/OpenViking) | 43589 | 索引分层；无需代理记忆 |
| 6 | [virgiliojr94/book-to-skill](https://github.com/virgiliojr94/book-to-skill) | 40261 | 可重复记录结构 |
| 7 | [TriliumNext/Trilium](https://github.com/TriliumNext/Trilium) | 39435 | 层级目录与稳定 ID |
| 8 | [Tencent/WeKnora](https://github.com/Tencent/WeKnora) | 39398 | 走查检索；无需 RAG |
| 9 | [chatchat-space/Langchain-Chatchat](https://github.com/chatchat-space/Langchain-Chatchat) | 38728 | 中文检索场景；无需聊天后端 |
| 10 | [docmost/docmost](https://github.com/docmost/docmost) | 22649 | 目录、页面和搜索 |
| 11 | [memvid/memvid](https://github.com/memvid/memvid) | 17461 | 单文件便携；无需代理记忆 |
| 12 | [suitenumerique/docs](https://github.com/suitenumerique/docs) | 17029 | 网页文档的分层阅读 |
| 13 | [codexu/note-gen](https://github.com/codexu/note-gen) | 13119 | 可维护文本记录 |
| 14 | [vesoft-inc/nebula](https://github.com/vesoft-inc/nebula) | 12498 | 图关系；当前无需图数据库 |
| 15 | [OffcierCia/DeFi-Developer-Road-Map](https://github.com/OffcierCia/DeFi-Developer-Road-Map) | 10913 | 分主题的来源索引 |
| 16 | [deeplethe/utopia](https://github.com/deeplethe/utopia) | 8722 | 架构参考有限；面向企业 |
| 17 | [xwmx/nb](https://github.com/xwmx/nb) | 8502 | 纯文本、标签和 Git 版本 |
| 18 | [xerrors/Yuxi](https://github.com/xerrors/Yuxi) | 7830 | 架构参考有限；无需企业平台 |
| 19 | [massCodeIO/massCode](https://github.com/massCodeIO/massCode) | 7129 | 本地优先和标签 |
| 20 | [Marker-Inc-Korea/AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) | 6768 | 语义检索可供后续评估 |

## 深读与验收依据

| 原件 | 采用做法 | 检查 |
| --- | --- | --- |
| [Apple 支持](https://support.apple.com/zh-cn) / [HIG](https://developer.apple.com/design/human-interface-guidelines/) | 首屏搜索、节制的蓝色操作色、分段控件、系统字体 | 实页桌面／手机与键盘 |
| [AFFiNE Docs](https://docs.affine.pro/) | 搜索和导航并列 | 全库搜索和分类浏览 |
| [Docmost](https://docmost.com/docs/) | 按空间和层级浏览 | 展开六领域，72 类均可定位 |
| [思源笔记](https://github.com/siyuan-note/siyuan) | 中文条目组织、独立目录 | 分类编号与数据关联 |
| [nb](https://github.com/xwmx/nb) | 标签化、筛选与便携文本 | 组合筛选、站点可脱机打开 |
| [iFixit](https://www.ifixit.com/Guide) | 方法拆成实操步骤、按问题查资料 | 切换解法并打开详情来源 |

重点来源：[WHO 食安](https://www.who.int/publications/i/item/9789241594639)、[IFRC 急救](https://www.ifrc.org/our-work/health-and-care/first-aid)、[NHS 烧烫伤](https://www.nhs.uk/conditions/burns-and-scalds/)、[深圳住建局燃气科普](https://zjj.sz.gov.cn/csml/rqfzybzc_333/zmhd_350/cjwtjd_352/content/post_13035942.html)、[中国法律服务网](https://www.12348.gov.cn/)、[CISA 防护清单](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf)。全量入口见 catalog.mjs。

## 验收记录

| 硬线 | 检查方式 | 状态 |
| --- | --- | --- |
| 拿得到 | 构建并打开静态页 | 通过，Chrome 显示标题、72 条技能和原创图片 |
| 看得懂 | 桌面与手机实际检查，真实读者未试读 | 通过，桌面双列，390px 仿真下为单列且无横向溢出。真实读者未验证 |
| 查得到 | 全记录校验、高风险来源抽查 | 通过结构检查，核对了 IFRC、NHS、深圳住建局、12348 等入口。第三方链接在各地区的实时可达性未全量验证 |
| 接得上 | 72 原始分类覆盖，两个步骤数组和独立来源 | 通过，72 个分类、72 条技能、66 个查询入口与 12 个项目通过构建检查 |
| 验过了 | 桌面浏览器流程与手机仿真 | 通过搜索、三条件组合筛选、空态、分页、分类、详情、模式切换、键盘关闭和资源地区筛选 |
| 公开部署 | GitHub 提交与正式页面进入实测 | 通过，提交 [470b69b](https://github.com/wulinjun007/life-needs/commit/470b69bca68102f0e853860438a52be119278953)。[公开站点](https://wulinjun007.github.io/life-needs/life-skills-atlas/)显示 72 条技能并通过中文搜索、紧急详情和解法切换。GitHub 限制新建仓库，本次使用现有 life-needs 的独立子目录 |

