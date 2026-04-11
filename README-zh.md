# Markdown 预览

[English](./README.md) | 中文版

基于 Vue 3 + TypeScript + Vite 的 Markdown 文档预览应用，支持 UMD/ESM 库打包。

## UMD 库使用方式

### 浏览器 script 标签引入

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="markdown-preview/style.css">
</head>
<body>
  <div id="preview"></div>

  <script src="markdown-preview/markdown-preview.umd.js"></script>
  <script>
    const destroy = MarkdownPreview.renderMarkdownPreview(
      document.getElementById('preview'),
      {
        content: '# 你好世界\n\n这是 **Markdown** 内容',
        theme: 'light',
        language: 'zh-CN'
      }
    )
  </script>
</body>
</html>
```

### ES Module 引入

```javascript
import { renderMarkdownPreview } from 'markdown-preview/markdown-preview.es.js'

renderMarkdownPreview(element, {
  content: '# 你好',
  theme: 'dark',
  language: 'zh-CN'
})
```

## API

| 参数 | 类型 | 说明 |
|------|------|------|
| `container` | `HTMLElement` | 目标 DOM 元素 |
| `options.content` | `string` | Markdown 内容 |
| `options.theme` | `'light' \| 'dark' \| 'system'` | 主题（默认：`'light'`） |
| `options.language` | `'en-US' \| 'zh-CN'` | 语言（默认：`'zh-CN'`） |

返回销毁函数 `() => void`。

## 功能特性

| 功能 | 说明 |
|------|------|
| 语法高亮 | 代码块支持 15+ 种语言 |
| 数学公式 | KaTeX 渲染 `$行内公式$` 和 `$$块级公式$$` |
| 任务列表 | 可交互的 GFM 任务列表复选框 |
| 表格导出 | 复制表格数据为 JSON |
| 代码操作 | 复制代码、复制行、复制链接、切换语言 |
| 图片懒加载 | 基于 IntersectionObserver 的懒加载 |

## 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl+F` | 搜索 |
| `Ctrl+T` | 专注模式 |
| `Esc` | 关闭 |
| `?` | 帮助 |

MIT
