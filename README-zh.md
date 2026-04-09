# Markdown 预览

基于 Vue 3 + TypeScript + Vite 的 Markdown 文档预览应用，支持 PWA、离线缓存等功能。

## 功能特性

- **Markdown 渲染** - 解析并渲染 Markdown 内容，支持语法高亮
- **代码块增强** - 复制按钮、语言标签、语言切换下拉框、行号显示
- **表格增强** - 一键复制表格内容为 JSON 格式
- **图片放大** - 点击图片全屏查看
- **离线支持** - IndexedDB 缓存，离线可查看已访问文档
- **阅读位置记忆** - 自动记住阅读位置，返回时恢复
- **主题切换** - 浅色/深色模式
- **全屏阅读** - 无干扰阅读模式
- **专注模式** - 当前行居中
- **文档搜索** - Ctrl+F 在文档内搜索
- **响应式设计** - 适配不同屏幕尺寸

## 快速开始

```bash
# 安装依赖
pnpm install

# 开发模式
pnpm dev

# 构建生产版本
pnpm build

# 预览生产构建
pnpm preview
```

## URL 参数

| 参数 | 必填 | 描述 |
|------|------|------|
| `u` | 是 | 文档文件名（作为文档唯一标识） |
| `token` | 是 | 认证令牌 |

访问示例：
```
http://localhost:5173/?u=接口文档.md&token=your_token_here
```

## 项目结构

```
src/
├── core/                    # Markdown 渲染核心（与业务无关）
│   ├── components/
│   │   └── MarkdownRenderer.vue  # 核心渲染组件
│   ├── composables/
│   │   ├── useMarkdown.ts       # Markdown 解析
│   │   └── useCopyCode.ts       # 代码复制功能
│   └── types/
│       └── markdown.ts           # 核心类型定义
│
├── business/                 # 业务逻辑层
│   ├── composables/
│   │   └── useDocument.ts      # 文档获取与状态管理
│   └── services/
│       ├── api.ts              # API 调用
│       └── cache.ts            # IndexedDB 缓存
│
├── components/               # UI 组件
│   ├── Toolbar.vue            # 右侧工具栏
│   ├── ThemeToggle.vue         # 主题切换
│   ├── FullscreenToggle.vue   # 全屏切换
│   ├── TypewriterToggle.vue   # 专注模式
│   ├── KeyboardHelp.vue       # 快捷键帮助
│   ├── ImageZoom.vue          # 图片放大
│   ├── BackToTop.vue          # 返回顶部
│   ├── SearchHighlight.vue    # 搜索弹窗
│   ├── EmptyState.vue         # 空状态/错误状态
│   └── SkeletonScreen.vue     # 加载骨架屏
│
├── composables/              # 公共组合式函数
│   ├── useSearch.ts           # 搜索功能
│   ├── useTypewriter.ts       # 专注模式
│   └── useReadingPosition.ts  # 阅读位置记忆
│
└── styles/
    └── markdown.css           # Markdown 内容样式
```

## 核心 / 业务分离架构

项目采用 **Core/Business** 分离模式：

- **`src/core/`** - 纯 Markdown 渲染层，无业务逻辑
  - 可独立提取和复用
  - 仅包含 Markdown 解析、语法高亮、复制功能

- **`src/business/`** - 业务逻辑层
  - API 调用、缓存、文档状态管理
  - 依赖 core 层，反之不依赖

这种架构确保 **Markdown 渲染逻辑可以被复用**，不与具体业务耦合。

## 接入指南

### 方式一：使用完整应用

部署构建后的应用，配置 API 地址：

```env
VITE_API_BASE_URL=https://your-api.com/endpoint
```

### 方式二：抽取核心模块复用

将 Markdown 渲染能力集成到其他 Vue 3 项目：

**1. 复制核心模块：**
```
src/core/
├── components/MarkdownRenderer.vue
├── composables/useMarkdown.ts
├── composables/useCopyCode.ts
└── types/markdown.ts
```

**2. 安装依赖：**
```bash
pnpm add markdown-it highlight.js
```

**3. 在组件中使用：**

```vue
<script setup lang="ts">
import { ref } from 'vue'
import MarkdownRenderer from './MarkdownRenderer.vue'
import { useMarkdown } from './composables/useMarkdown'

const { parse } = useMarkdown()
const htmlContent = ref('')

function renderMarkdown(markdown: string) {
  htmlContent.value = parse(markdown)
}
</script>

<template>
  <MarkdownRenderer :html="htmlContent" />
</template>
```

**4. 引入样式：**
```css
@import './core/styles/markdown.css';
```

### 方式三：作为独立库使用

将核心模块构建为独立库：

```typescript
// markdown-core.ts
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'

export function createMarkdownParser() {
  return new MarkdownIt({
    html: true,
    linkify: true,
    typographer: true,
    highlight: function(str, lang) {
      // 你自己的语法高亮实现
    }
  })
}
```

## 自定义配置

### 添加新的代码语言支持

编辑 `src/core/composables/useMarkdown.ts`：

```typescript
// 在 supportedLanguages 数组中添加
const supportedLanguages = [
  // ... 现有语言
  'rust',    // 添加新语言
  'kotlin'   // 再加一个
]

// 在 detectLanguage 函数中添加检测逻辑
if (trimmed.includes('fn ') && trimmed.includes('->')) {
  return 'rust'
}
```

### 自定义 CSS 变量

编辑 `src/styles/markdown.css` 修改颜色主题：

```css
:root {
  --mr-bg: #fafbfc;           /* 背景色 */
  --mr-text: #374151;           /* 文本色 */
  --mr-heading: #111827;       /* 标题色 */
  --mr-link: #2563eb;          /* 链接色 */
  --mr-code-bg: #f3f4f6;       /* 内联代码背景 */
  --mr-code-block-bg: #1f2937; /* 代码块背景 */
}
```

### 修改 API 地址

在 `vite.config.ts` 或设置环境变量：

```env
VITE_API_BASE_URL=https://your-domain.com/api/doc/get
```

## 快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl+F` | 打开搜索 |
| `Ctrl+T` | 切换专注模式 |
| `Esc` | 关闭弹窗 / 退出全屏 |
| `?` | 显示快捷键帮助 |

## 核心模块导出 (src/core/index.ts)

```typescript
// 组合式函数
export { useMarkdown } from './composables/useMarkdown'
export { useCopyCode } from './composables/useCopyCode'

// 组件
export { default as MarkdownRenderer } from './components/MarkdownRenderer.vue'

// 类型
export type { MarkdownConfig, TocItem } from './types/markdown'
```

## 注意事项

1. **业务逻辑隔离** - `src/core/` 目录下不应包含任何业务相关代码
2. **缓存 Key** - 文档缓存使用 `fileName` 作为唯一标识
3. **API 响应格式** - 应用期望 `{ success: boolean, data: string | null, message: string }`

## License

MIT
