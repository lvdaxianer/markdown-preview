# Markdown Preview

[中文版](./README-zh.md) | English

A Vue 3 + TypeScript markdown preview application with UMD/ESM library support.

## UMD Library Usage

### Browser Script Tag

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
        content: '# Hello World\n\nThis is **markdown**',
        theme: 'light',
        language: 'en-US'
      }
    )
  </script>
</body>
</html>
```

### ES Module

```javascript
import { renderMarkdownPreview } from 'markdown-preview/markdown-preview.es.js'

renderMarkdownPreview(element, {
  content: '# Hello',
  theme: 'dark',
  language: 'zh-CN'
})
```

## API

| Parameter | Type | Description |
|-----------|------|-------------|
| `container` | `HTMLElement` | Target DOM element |
| `options.content` | `string` | Markdown content |
| `options.theme` | `'light' \| 'dark' \| 'system'` | Theme (default: `'light'`) |
| `options.language` | `'en-US' \| 'zh-CN'` | Language (default: `'zh-CN'`) |

Returns a destroy function `() => void`.

## Features

| Feature | Description |
|---------|-------------|
| Syntax Highlighting | Code blocks with 15+ language support |
| Math Rendering | KaTeX for `$math$` and `$$math$$` |
| Task Lists | Interactive GFM task list checkboxes |
| Table Export | Copy table data as JSON |
| Code Actions | Copy code, copy line, copy link, language switch |
| Image Lazy Load | IntersectionObserver based lazy loading |

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+F` | Search |
| `Ctrl+T` | Typewriter mode |
| `Esc` | Close |
| `?` | Help |

MIT
