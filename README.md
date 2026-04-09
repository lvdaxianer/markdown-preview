# Markdown Preview

A Vue 3 + TypeScript markdown preview application with PWA support, offline caching, and rich features.

![Markdown Preview](https://minimax-algeng-chat-tts.oss-cn-wulanchabu.aliyuncs.com/ccv2%2F2026-04-09%2FMiniMax-M2.7-highspeed%2F2004458248677105821%2Fda82def1cbeba48fc193fc5d1925a318086a0508b169af735d3b87f96687189d..png?Expires=1775810540&OSSAccessKeyId=LTAI5tGLnRTkBjLuYPjNcKQ8&Signature=tswlQXK0an%2FFhjW0jmCIz7E4gP8%3D)

## Features

| Feature | Description |
|---------|-------------|
| **Markdown Rendering** | Parse and render markdown with syntax highlighting |
| **Code Block Enhancements** | Copy button, language label, language switch dropdown, line numbers |
| **Table Enhancements** | Copy table as JSON |
| **Image Zoom** | Click image to view fullscreen |
| **Offline Support** | IndexedDB caching for offline document access |
| **Reading Position Memory** | Auto restore scroll position when returning |
| **Theme Toggle** | Light/Dark mode |
| **Fullscreen Mode** | Distraction-free reading |
| **Typewriter Mode** | Focus on current line |
| **Search** | Ctrl+F to search within document |
| **Responsive Design** | Adapts to different screen sizes |

## Quick Start

```bash
# Install dependencies
pnpm install

# Development
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

---

## Business Customization

This application uses a **Core / Business** separation architecture, decoupling core rendering logic from business logic for flexible customization.

### URL Parameters

| Parameter | Required | Description |
|-----------|----------|-------------|
| `u` | Yes | File name (document identifier) |
| `token` | Yes | Authentication token |

Example:
```
http://localhost:5173/?u=document.md&token=your_token_here
```

### Customizing the API

This app supports custom API integration by modifying **`src/business/services/api.ts`**.

#### 1. API Endpoint Configuration

```typescript
// Change to your API base URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''
```

Or set environment variable:
```env
VITE_API_BASE_URL=https://your-api.com/endpoint
```

#### 2. Request URL Building

```typescript
// Modify to match your API URL structure
function buildRequestUrl(fileName: string): string {
  // Current: GET /endpoint?fileName=xxx
  return `${API_BASE_URL}?fileName=${encodeURIComponent(fileName)}`
}
```

#### 3. Request Headers

```typescript
// Modify headers in executeFetch function
async function executeFetch(url: string, token: string): Promise<Response> {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,  // Change as needed
      // Add your custom headers here
    },
    signal: controller.signal
  })
}
```

#### 4. Response Format Adaptation

The app expects this response format:

```typescript
interface ApiResponse {
  success: boolean   // Whether the request succeeded
  code: number       // HTTP status or custom code
  message: string    // Error message if failed
  data: string | null  // Markdown content as string
}
```

If your API returns a different format, modify `handleApiSuccess` function:

```typescript
async function handleApiSuccess(
  result: ApiResponse,
  fileName: string,
  useCache: boolean
): Promise<ApiResponse> {
  // Map your API fields to expected format
  // e.g., { status: true, content: "...", error: "" }
  // To: { success: status, data: content, message: error }
}
```

### Cache Strategy (Optional)

Documents are cached using `fileName` as the key. To change cache strategy, modify `src/business/services/cache.ts`.

---

## Project Structure

```
src/
├── core/                    # Markdown rendering core (business-agnostic)
│   ├── components/
│   │   └── MarkdownRenderer.vue  # Main renderer component
│   ├── composables/
│   │   ├── useMarkdown.ts       # Markdown parsing
│   │   └── useCopyCode.ts       # Code copy functionality
│   └── types/
│       └── markdown.ts         # Core types
│
├── business/                 # Business logic layer
│   ├── composables/
│   │   └── useDocument.ts      # Document fetching & state
│   └── services/
│       ├── api.ts              # API calls
│       └── cache.ts            # IndexedDB caching
│
├── components/               # UI Components
│   └── ...
└── styles/
    └── markdown.css           # Markdown content styles
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+F` | Open search |
| `Ctrl+T` | Toggle typewriter mode |
| `Esc` | Close modal / Exit fullscreen |
| `?` | Show shortcuts help |

## License

MIT
