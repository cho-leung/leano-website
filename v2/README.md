# Leano V2 · Human Root Review

在本目录使用 Node 24 或兼容版本。执行 `npm ci`，再执行 `npm run review`。直接打开 review/A.html、B.html、C.html，或运行 `npm run preview` 查看静态站，使用 ?design=B 或 ?design=C 比较。默认 A。只填虚构数据。

测试前执行 `npx playwright install chromium`，再运行 `npm test`。已有 Chrome 可用 CHROME 指定可执行文件。查看 [测试报告](V2_TEST_REPORT.md)、[设计比较](V2_DESIGN_SYSTEM.md) 和 [学习路径](V2_LEARNING_GUIDE.md)。

根目录仍为旧站。V2 的 dist 是独立候选产物。审核范围不包括发布、启用真实提交、合并或改动 Apps Script。
