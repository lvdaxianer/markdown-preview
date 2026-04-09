/**
 * Core module exports
 * Markdown rendering functionality - can be reused independently
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

export { useMarkdown } from './composables/useMarkdown'
export { useCopyCode } from './composables/useCopyCode'
export { default as MarkdownRenderer } from './components/MarkdownRenderer.vue'
export type { MarkdownConfig, TocItem } from './types/markdown'
