# 生活解法库

面向中文读者的日常问题参考手册。首页支持中文、关键词和别名搜索，提供 72 类生活技能、风险与 DIY 筛选、正常／邪修两套解法、地区查询索引和 GitHub 工具索引。

[在线访问生活解法库](https://wulinjun007.github.io/life-skills-atlas/)

## 使用和扩展

- 双击 `index.html` 可离线浏览与检索。外部参考链接需要联网。
- 修改 `catalog.mjs` 新增技能。每条有稳定 ID、分类 ID、风险、DIY 级别、步骤、关键词、来源 ID 和可选注意事项。来源可独立维护，分页每次渲染 8 条。
- 页面骨架、交互、样式分别位于 `shell.html`、`app.js`、`theme.css`。使用 Node.js 及 npm，运行 `npm ci`、`npm run build`、`npm run check`。
- GitHub Pages 从 `main` 分支根目录直接发布生成的 `index.html`。更新内容时，请同时提交数据或源码与重新生成的页面。
- 内置图标来自 Lucide，见 `LUCIDE-LICENSE.txt`。首屏工具静物为 ImageGen 生成的项目配图。
- 资源的地区标记说明来源适用范围。高风险内容以专业求助和官方指南为主。

查阅 [对标与验收记录](QA.md)。

