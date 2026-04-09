# Markdown Preview

[中文版](./README-zh.md) | English

A Vue 3 + TypeScript markdown preview application.

![Markdown Preview](https://minimax-algeng-chat-tts.oss-cn-wulanchabu.aliyuncs.com/ccv2%2F2026-04-09%2FMiniMax-M2.7-highspeed%2F2004458248677105821%2Fda82def1cbeba48fc193fc5d1925a318086a0508b169af735d3b87f96687189d..png?Expires=1775810540&OSSAccessKeyId=LTAI5tGLnRTkBjLuYPjNcKQ8&Signature=tswlQXK0an%2FFhjW0jmCIz7E4gP8%3D)

## Quick Start

```bash
pnpm install
pnpm dev
pnpm build
```

## Customizable Files

To fetch markdown content, modify these files:

| File | Responsibility |
|------|----------------|
| `src/business/services/api.ts` | API calls |
| `src/business/services/cache.ts` | Cache (optional) |
| `src/business/composables/useDocument.ts` | State management |

### API Customization Example

**1. Change API URL**
```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'your-api-url'
```

**2. Modify Request**
```typescript
// buildRequestUrl - change URL structure
function buildRequestUrl(fileName: string): string {
  return `your-api?fileName=${encodeURIComponent(fileName)}`
}

// executeFetch - change headers
headers: {
  'Authorization': 'Bearer ' + token,
  // other headers
}
```

**3. Adapt Response Format**
```typescript
// handleApiSuccess - convert to this format
interface ApiResponse {
  success: boolean
  code: number
  message: string
  data: string | null  // Markdown content
}
```

### Connect to Renderer

After getting markdown string, pass to renderer:

```vue
<script setup>
import MarkdownRenderer from '@/core/components/MarkdownRenderer.vue'
import { useMarkdown } from '@/core/composables/useMarkdown'

const { parse } = useMarkdown()
const htmlContent = parse(markdownString)
</script>

<template>
  <MarkdownRenderer :html="htmlContent" />
</template>
```

## Project Structure

```
src/
├── core/                          # Rendering layer (no modification needed)
│   ├── components/MarkdownRenderer.vue
│   └── composables/useMarkdown.ts
│
├── business/                       # Business layer (customizable)
│   ├── services/api.ts             # ← Main customization file
│   ├── services/cache.ts
│   └── composables/useDocument.ts
│
└── components/                     # UI components
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+F` | Search |
| `Ctrl+T` | Typewriter mode |
| `Esc` | Close |
| `?` | Help |

MIT
