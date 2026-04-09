# Markdown Preview

A Vue 3 + TypeScript markdown preview application with PWA support, offline caching, and rich features.

## Core Features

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

## URL Parameters

| Parameter | Required | Description |
|-----------|----------|-------------|
| `u` | Yes | File name (document identifier) |
| `token` | Yes | Authentication token |

Example:
```
http://localhost:5173/?u=document.md&token=your_token_here
```

## Architecture: Core / Business Separation

The project follows a **Core/Business** separation pattern:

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
│       ├── api.ts              # API calls ← MODIFY THIS FOR YOUR API
│       └── cache.ts            # IndexedDB caching
│
├── components/               # UI Components
│   └── ...
└── styles/
    └── markdown.css           # Markdown content styles
```

- **`src/core/`** - Pure markdown rendering, no business logic
  - Can be extracted and reused independently
  - Contains only markdown parsing, syntax highlighting, copy functionality

- **`src/business/`** - Business logic layer
  - API calls, caching, document state management
  - Depends on core, not vice versa

---

## Customization Guide

### Modifying the API to Fetch Markdown

To integrate with your own API, modify **`src/business/services/api.ts`**.

#### 1. API Endpoint Configuration

```typescript
// Find this line and change to your API base URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''
```

Or set environment variable:
```env
VITE_API_BASE_URL=https://your-api.com/endpoint
```

#### 2. Request URL Building

```typescript
// Modify this function to match your API URL structure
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
      'Authorization': `Bearer ${token}`,  // Change this if needed
      // Add your custom headers here
    },
    signal: controller.signal
  })
}
```

#### 4. Response Format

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
  // If your API uses different field names, map them here
  // e.g., if your API returns { status: true, content: "...", error: "" }
  // Convert to: { success: status, data: content, message: error }
}
```

#### 5. Cache Key (Optional)

Documents are cached using `fileName` as the key. If you need a different cache strategy, modify `getCachedDocument` and `setCachedDocument` in `cache.ts`.

### Customizing Markdown Rendering

To add new language support in syntax highlighting:

```typescript
// src/core/composables/useMarkdown.ts
const supportedLanguages = [
  'javascript', 'typescript', 'python', 'java', 'go',
  'json', 'html', 'css', 'sql', 'bash', 'ruby',
  'powershell', 'yaml', 'markdown', 'xml', 'rust'  // Add your language
]
```

### Custom CSS Variables

Edit `src/styles/markdown.css`:

```css
:root {
  --mr-bg: #fafbfc;
  --mr-text: #374151;
  --mr-heading: #111827;
  --mr-link: #2563eb;
  --mr-code-bg: #f3f4f6;
  --mr-code-block-bg: #1f2937;
}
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
