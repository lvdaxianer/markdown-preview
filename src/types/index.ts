/**
 * Type definitions for Markdown Preview
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

/**
 * Document entity
 */
export interface Document {
  fileName: string
  content: string
}

/**
 * API Request structure
 */
export interface ApiRequest {
  url: string
  fileName: string
  token: string
}

/**
 * API Response structure
 */
export interface ApiResponse {
  success: boolean
  code: number
  message: string
  data: string | null
  version?: string
}

/**
 * Preview state enum
 */
export type PreviewStatus = 'loading' | 'success' | 'empty' | 'error'

/**
 * Preview state
 */
export interface PreviewState {
  status: PreviewStatus
  content: string | null
  error: string | null
  fileName: string
}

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
