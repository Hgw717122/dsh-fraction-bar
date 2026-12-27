# 分数横线 · 精简排版

让 DeepSeek Harness 的助手回复更清爽：分数显示为带分数线的上下结构，同时引导助手先给结论、少说废话、少堆无关代码，并使用规范的 Markdown。

## 安装

在 DeepSeek Harness 的 **插件** 页安装并启用 **分数横线 · 精简排版**。公开发布版的 `package.json` 已声明 `dsh.bundle`，可直接从源码安装。

## v1.1.0 更新内容

- **精简回答，目标是省 token**：先给结论，删除空洞铺垫、重复说明和“为了显得完整”而罗列的整段代码。只保留与问题相关的最小代码片段或改动，不重复没有变化的代码。
- **保留必要信息**：规则明确要求保留关键事实、限制条件和能正常工作的代码；用户要求详细解释、完整示例或完整代码时仍应提供，不是硬性截断。
- **规范 Markdown**：短段落；并列信息用列表；标题只在有帮助时使用；块级内容前后留空行；代码围栏标注语言；非用户要求不加装饰性 emoji。
- **分数排版**：主模型用 TeX 写分数，DSH 自带渲染器会把 $\frac{3}{4}$、$-\frac{1}{2}$、$1\frac{1}{4}$ 和 $\frac{x+1}{2}$ 排成分子在上、分母在下的横线分数。独立等式可用 `$$\frac{a}{b}$$`。

## 边界

- 只影响启用后新生成的助手回复，不会重写已有聊天记录。
- 这是对主模型的规则引导，不保证每次都遵守。模型偶尔仍可能写出 `3/4` 或冗长代码；流式输出时也可能先看到 TeX 源码，回复落定后再排版。
- 插件每次主模型请求会增加一段固定提示词。v1.1.0 的规则约 1008 个字符，比 v1.0.0 的 1040 个字符略短；它可能减少冗余输出带来的 token，但实际总用量取决于模型和任务，不能保证净节省。
- 非分数的斜杠用法（日期、文件路径、网址、版本号、`km/h` 与代码）保持原样；用户明确要求原始 TeX、纯文本或完整源码时以用户要求为准。
- 插件不调用额外的模型、工具或网络，也不读取或上传任何数据。在 **插件** 页关闭 **分数横线 · 精简排版** 即可停用。

## English

**Fraction bars · concise formatting** adds one short reply-style rule to each main-model request. It asks the assistant to answer first, cut filler and repetition, avoid dumping unnecessary or unchanged code, and use clean Markdown with language-tagged fences. When the user asks for detail or full code, it should still be provided. The same prompt asks for fractions in TeX so DeepSeek Harness displays them as stacked fractions with a horizontal bar. This is guidance, not a hard token limit or a guarantee; total token use varies by task. The plugin reads or uploads no data and calls no additional models, tools, or network services.
