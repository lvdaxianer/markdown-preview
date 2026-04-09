/**
 * Core type definitions for Markdown rendering
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

/**
 * Markdown configuration
 */
export interface MarkdownConfig {
  html: boolean
  linkify: boolean
  typographer: boolean
  breaks: boolean
}

/**
 * Table of Contents item
 */
export interface TocItem {
  id: string
  text: string
  level: number
  children: TocItem[]
}
