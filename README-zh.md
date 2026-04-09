# Markdown 预览

基于 Vue 3 + TypeScript + Vite 的 Markdown 文档预览应用，支持 PWA、离线缓存等功能。

## 核心功能

| 功能 | 描述 |
|------|------|
| **Markdown 渲染** | 解析并渲染 Markdown 内容，支持语法高亮 |
| **代码块增强** | 复制按钮、语言标签、语言切换下拉框、行号显示 |
| **表格增强** | 一键复制表格内容为 JSON 格式 |
| **图片放大** | 点击图片全屏查看 |
| **离线支持** | IndexedDB 缓存，离线可查看已访问文档 |
| **阅读位置记忆** | 自动记住阅读位置，返回时恢复 |
| **主题切换** | 浅色/深色模式 |
| **全屏阅读** | 无干扰阅读模式 |
| **专注模式** | 当前行居中 |
| **文档搜索** | Ctrl+F 在文档内搜索 |
| **响应式设计** | 适配不同屏幕尺寸 |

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

## 架构设计：Core / Business 分离

项目采用 **Core/Business** 分离模式：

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
│       ├── api.ts              # API 调用 ← 修改此文件适配你的接口
│       └── cache.ts            # IndexedDB 缓存
│
├── components/               # UI 组件
│   └── ...
└── styles/
    └── markdown.css           # Markdown 内容样式
```

- **`src/core/`** - 纯 Markdown 渲染层，无业务逻辑
  - 可独立提取和复用
  - 仅包含 Markdown 解析、语法高亮、复制功能

- **`src/business/`** - 业务逻辑层
  - API 调用、缓存、文档状态管理
  - 依赖 core 层，反之不依赖

这种架构确保 **Markdown 渲染逻辑可以被复用**，不与具体业务耦合。

---

## 接入指南

### 如何修改 API 以获取 Markdown

集成自己的 API，只需修改 **`src/business/services/api.ts`** 文件。

#### 1. API 端点配置

```typescript
// 修改为你的 API 地址
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''
```

或设置环境变量：
```env
VITE_API_BASE_URL=https://your-api.com/endpoint
```

#### 2. 请求 URL 构建

```typescript
// 根据你的 API 修改 URL 构建方式
function buildRequestUrl(fileName: string): string {
  // 当前实现: GET /endpoint?fileName=xxx
  return `${API_BASE_URL}?fileName=${encodeURIComponent(fileName)}`
}
```

#### 3. 请求头配置

```typescript
// 在 executeFetch 函数中修改请求头
async function executeFetch(url: string, token: string): Promise<Response> {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,  // 根据需要修改
      // 添加你需要的自定义请求头
    },
    signal: controller.signal
  })
}
```

#### 4. 响应格式适配

应用期望以下响应格式：

```typescript
interface ApiResponse {
  success: boolean   // 请求是否成功
  code: number        // HTTP 状态码或自定义码
  message: string     // 错误信息（失败时）
  data: string | null // Markdown 内容字符串
}
```

如果你的 API 返回格式不同，修改 `handleApiSuccess` 函数：

```typescript
async function handleApiSuccess(
  result: ApiResponse,
  fileName: string,
  useCache: boolean
): Promise<ApiResponse> {
  // 如果你的 API 使用不同字段名，在此进行转换
  // 例如: { status: true, content: "...", error: "" }
  // 转换为: { success: status, data: content, message: error }
}
```

#### 5. 缓存策略（可选）

文档缓存使用 `fileName` 作为唯一标识。如需更改缓存策略，修改 `cache.ts` 中的 `getCachedDocument` 和 `setCachedDocument` 函数。

### 自定义 Markdown 渲染

添加新的代码语言支持：

```typescript
// src/core/composables/useMarkdown.ts
const supportedLanguages = [
  'javascript', 'typescript', 'python', 'java', 'go',
  'json', 'html', 'css', 'sql', 'bash', 'ruby',
  'powershell', 'yaml', 'markdown', 'xml', 'rust'  // 添加新语言
]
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

## 快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl+F` | 打开搜索 |
| `Ctrl+T` | 切换专注模式 |
| `Esc` | 关闭弹窗 / 退出全屏 |
| `?` | 显示快捷键帮助 |

## License

MIT
