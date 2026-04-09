# Markdown Preview

A Vue 3 + TypeScript markdown preview application with PWA support, offline caching, and rich features.

## Features

- **Markdown Rendering** - Parse and render markdown with syntax highlighting
- **Code Block Features** - Copy button, language label, language switch dropdown, line numbers
- **Table Features** - Copy table as JSON
- **Image Zoom** - Click image to view full screen
- **Offline Support** - IndexedDB caching for documents
- **Reading Position Memory** - Auto restore scroll position when returning
- **Theme Toggle** - Light/Dark mode
- **Fullscreen Mode** - Distraction-free reading
- **Typewriter Mode** - Focus on current line
- **Search** - Ctrl+F to search within document
- **Responsive** - Adapts to different screen sizes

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
│   ├── Toolbar.vue            # Right-side toolbar
│   ├── ThemeToggle.vue         # Theme switcher
│   ├── FullscreenToggle.vue   # Fullscreen toggle
│   ├── TypewriterToggle.vue   # Typewriter mode
│   ├── KeyboardHelp.vue       # Shortcuts help
│   ├── ImageZoom.vue          # Image fullscreen viewer
│   ├── BackToTop.vue           # Back to top button
│   ├── SearchHighlight.vue    # Search modal
│   ├── EmptyState.vue          # Empty/error states
│   └── SkeletonScreen.vue     # Loading skeleton
│
├── composables/              # Shared composables
│   ├── useSearch.ts           # Search functionality
│   ├── useTypewriter.ts       # Typewriter mode
│   └── useReadingPosition.ts  # Position memory
│
└── styles/
    └── markdown.css           # Markdown content styles
```

## Architecture

### Core / Business Separation

The project follows a **Core/Business** separation pattern:

- **`src/core/`** - Pure markdown rendering, no business logic
  - Can be extracted and reused independently
  - Contains only markdown parsing, syntax highlighting, copy functionality

- **`src/business/`** - Business logic layer
  - API calls, caching, document state management
  - Depends on core, not vice versa

This ensures **markdown rendering can be reused** without coupling to specific business logic.

## Integration Guide

### Option 1: Use the Complete Application

Simply deploy the built application and configure your API:

```env
VITE_API_BASE_URL=https://your-api.com/endpoint
```

### Option 2: Extract Core Module

To use markdown rendering in another Vue 3 project:

**1. Copy the core module:**
```
src/core/
├── components/MarkdownRenderer.vue
├── composables/useMarkdown.ts
├── composables/useCopyCode.ts
└── types/markdown.ts
```

**2. Install dependencies:**
```bash
pnpm add markdown-it highlight.js
```

**3. Use in your Vue component:**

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

**4. Add styles:**
```css
@import './core/styles/markdown.css';
```

### Option 3: Use as a Library

Create a standalone build of the core module:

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
      // Your highlight implementation
    }
  })
}
```

## Customization

### Adding New Code Language Support

Edit `src/core/composables/useMarkdown.ts`:

```typescript
// Add to supportedLanguages array
const supportedLanguages = [
  // ... existing languages
  'rust',    // Add new language
  'kotlin'   // Another language
]

// Add language detection in detectLanguage function
if (trimmed.includes('fn ') && trimmed.includes('->')) {
  return 'rust'
}
```

### Custom CSS Variables

Edit `src/styles/markdown.css` to customize colors:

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

### Changing API Endpoint

Edit `vite.config.ts` or set environment variable:

```env
VITE_API_BASE_URL=https://your-domain.com/api/doc/get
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
