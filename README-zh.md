# Markdown 预览

[English](./README.md) | 中文版

基于 Vue 3 + TypeScript + Vite 的 Markdown 文档预览应用。

![Markdown Preview](https://minimax-algeng-chat-tts.oss-cn-wulanchabu.aliyuncs.com/ccv2%2F2026-04-09%2FMiniMax-M2.7-highspeed%2F2004458248677105821%2Fda82def1cbeba48fc193fc5d1925a318086a0508b169af735d3b87f96687189d..png?Expires=1775810540&OSSAccessKeyId=LTAI5tGLnRTkBjLuYPjNcKQ8&Signature=tswlQXK0an%2FFhjW0jmCIz7E4gP8%3D)

## 快速开始

```bash
pnpm install
pnpm dev
pnpm build
```

## 可定制文件

获取 Markdown 内容只需修改以下文件：

| 文件 | 职责 |
|------|------|
| `src/business/services/api.ts` | API 调用 |
| `src/business/services/cache.ts` | 缓存策略（可选） |
| `src/business/composables/useDocument.ts` | 状态管理 |

### API 定制示例

**1. 修改 API 地址**
```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '你的API地址'
```

**2. 修改请求方式**
```typescript
// buildRequestUrl - 修改 URL 构建逻辑
function buildRequestUrl(fileName: string): string {
  return `你的API?fileName=${encodeURIComponent(fileName)}`
}

// executeFetch - 修改请求头
headers: {
  'Authorization': 'Bearer ' + token,
  // 其他请求头
}
```

**3. 适配响应格式**
```typescript
// handleApiSuccess - 转换为以下格式
interface ApiResponse {
  success: boolean
  code: number
  message: string
  data: string | null  // Markdown 内容
}
```

### 接入渲染器

获取到 Markdown 字符串后，传入渲染器：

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

## 项目结构

```
src/
├── core/                          # 渲染层（无需修改）
│   ├── components/MarkdownRenderer.vue
│   └── composables/useMarkdown.ts
│
├── business/                       # 业务层（可定制）
│   ├── services/api.ts             # ← 主要定制文件
│   ├── services/cache.ts
│   └── composables/useDocument.ts
│
└── components/                     # UI 组件
```

## 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl+F` | 搜索 |
| `Ctrl+T` | 专注模式 |
| `Esc` | 关闭 |
| `?` | 帮助 |

MIT
