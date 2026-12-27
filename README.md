# 分数横线

让 DeepSeek Harness 的助手回复以直观的上下结构显示分数，而不是把分数写成 `3/4` 或用多行横杠拼出来。

## 安装

在 DeepSeek Harness 的 **插件** 页安装并启用 **分数横线**。本仓库的 `package.json` 已声明 `dsh.bundle`，可直接从源码安装。

## 使用

在 **插件** 页启用 **分数横线** 后直接正常提问即可，不需要额外的命令或语法。插件会为主模型请求加入一段简短的分数显示规则，请助手写出 `$\frac{3}{4}$` 这样的 TeX；DSH 自带的公式渲染器会在回复落定后把它排成分子在上、分母在下的带横线分数，例如 $\frac{3}{4}$、$-\frac{3}{4}$、$1\frac{1}{2}$ 与 $\frac{x+1}{2}$。独立的等式可使用展示公式 `$$\frac{a}{b}$$`。

## 边界

- 只影响启用后新生成的助手回复，不会重写已有聊天记录。
- 回复仍在流式输出时，数学源码可能先以文本出现；回复落定后才会排版成分数线。
- 规则要求模型保留非分数的斜杠用法，例如日期、文件路径、网址、版本号、`km/h` 与代码块；遇到代码或用户明确要求纯文本、原始 TeX 时仍以用户要求为准。模型偶尔忽略规则时，回复仍可能显示斜杠。
- 插件只向主模型请求加入一段简短的排版规则，不调用额外的模型、网络或工具，也不读取或上传任何数据。

如需恢复原始写法，在 **插件** 页关闭 **分数横线** 即可。

## English

**Fraction bars** asks the main model to write fractions in TeX, so new DeepSeek Harness replies display the numerator above the denominator with a horizontal fraction bar. It adds one short prompt section to each main-model request and calls no extra models, tools, or network services. Existing replies are unchanged. The model may occasionally still write `3/4`, and TeX source may appear while a reply streams.
