# 源码地图

|从问题进入|阅读位置|要守住的条件|
|---|---|---|
|品牌在哪里|src/brand.ts、src/Art.tsx|名称和域名与装饰图形分开|
|能力排序怎么变|src/content.ts 的 capabilities、src/copy.json|每个键有五语文本|
|旧文案在哪里|src/forms.json、src/proof.json|流程与真实证据分别核对|
|谁决定显示语言|src/App.tsx、src/main.tsx|首次渲染与静态 HTML 一致|
|表单为什么不发送|src/backend.ts、src/Rfq.tsx|默认关闭，禁用态和提交事件双重保护|
|字段如何映射|src/contract.ts|九个可见字段和六个元数据键|
|部署产物从哪来|index.html、src/render.tsx、build.mjs|检查 dist 的实际页面源代码|
|怎样离线比较|review.mjs、src/style.css|只内联禁用提交的构建|
|如何防止测试外发|test.mjs 的 context.route|所有请求本地响应或中止|
|云端如何复验|仓库 .github/workflows/leano-v2.yml|只读权限，仅上传审阅产物|

## 跟踪一个字段

从 requirement 开始。contract.ts 规定必填、上限 4000 和翻译键。Rfq.tsx 生成 textarea，切换语言只改标签和提示。提交时浏览器以原字段名编码。test.mjs 使用含中文、加号和 & 的值，解码后逐字比较。继续只读查看根目录 apps-script/Code.gs 和 tests/backend.test.cjs，区分浏览器校验和后端校验。
