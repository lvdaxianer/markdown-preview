/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// Type declarations for modules without types
declare module 'markdown-it-katex' {
  import type MarkdownIt from 'markdown-it'
  interface KatexOptions {
    throwOnError?: boolean
    errorColor?: string
    strict?: boolean | ((error: Error) => boolean)
    trust?: boolean
    macros?: Record<string, string>
  }
  function mkatex(md: MarkdownIt, options?: KatexOptions): void
  export default mkatex
}
