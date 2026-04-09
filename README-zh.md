# Markdown 预览

基于 Vue 3 + TypeScript + Vite 的 Markdown 文档预览应用，支持 PWA、离线缓存等功能。

![Markdown Preview](https://minimax-algeng-chat-tts.oss-cn-wulanchabu.aliyuncs.com/ccv2%2F2026-04-09%2FMiniMax-M2.7-highspeed%2F2004458248677105821%2Fda82def1cbeba48fc193fc5d1925a318086a0508b169af735d3b87f96687189d..png?Expires=1775810540&OSSAccessKeyId=LTAI5tGLnRTkBjLuYPjNcKQ8&Signature=tswlQXK0an%2FFhjW0jmCIz7E4gP8%3D)

## 功能特性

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

---

## 核心目标

**获取 Markdown 内容 → 交给渲染器渲染**

本应用采用 **Core / Business** 分离架构：
- **Core 层**：纯 Markdown 渲染，不涉及业务逻辑
- **Business 层**：负责获取 Markdown 内容，可自由定制

---

## 业务定制

### URL 参数

| 参数 | 必填 | 描述 |
|------|------|------|
| `u` | 是 | 文档文件名（作为文档唯一标识） |
| `token` | 是 | 认证令牌 |

访问示例：
```
http://localhost:5173/?u=接口文档.md&token=your_token_here
```

### 可定制文件

获取 Markdown 内容只需修改以下文件：

| 文件 | 职责 | 说明 |
|------|------|------|
| **`src/business/services/api.ts`** | API 调用 | 获取 Markdown 内容的核心文件 |
| **`src/business/services/cache.ts`** | 缓存策略 | 文档缓存逻辑（可选） |
| **`src/business/composables/useDocument.ts`** | 状态管理 | 文档加载状态管理 |

### 修改 API 接口

#### 1. API 端点配置

```typescript
// src/business/services/api.ts
// 修改为你的 API 地址
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''
```

#### 2. 请求 URL 构建

```typescript
function buildRequestUrl(fileName: string): string {
  // 根据你的 API 修改 URL 构建方式
  // 当前实现: GET /endpoint?fileName=xxx
  return `${API_BASE_URL}?fileName=${encodeURIComponent(fileName)}`
}
```

#### 3. 请求头配置

```typescript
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
  code: number       // HTTP 状态码或自定义码
  message: string   // 错误信息（失败时）
  data: string | null // Markdown 内容字符串
}
```

如果你的 API 返回格式不同，修改 `handleApiSuccess` 函数进行转换。

### 缓存策略（可选）

文档缓存使用 `fileName` 作为唯一标识。如需更改，修改 `src/business/services/cache.ts`。

---

## 项目结构

```
src/
├── core/                    # Markdown 渲染核心（与业务无关）
│   ├── components/
│   │   └── MarkdownRenderer.vue  # 渲染组件
│   ├── composables/
│   │   ├── useMarkdown.ts       # Markdown 解析
│   │   └── useCopyCode.ts       # 代码复制功能
│   └── types/
│       └── markdown.ts           # 类型定义
│
├── business/                 # 业务逻辑层（可定制）
│   ├── composables/
│   │   └── useDocument.ts      # 文档状态管理
│   └── services/
│       ├── api.ts              # API 调用 ← 主要定制文件
│       └── cache.ts            # 缓存策略
│
├── components/               # UI 组件
└── styles/
    └── markdown.css           # Markdown 样式
```

## 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl+F` | 打开搜索 |
| `Ctrl+T` | 切换专注模式 |
| `Esc` | 关闭弹窗 / 退出全屏 |
| `?` | 显示快捷键帮助 |

## License

MIT
