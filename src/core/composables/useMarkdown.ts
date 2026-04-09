/**
 * Composable for Markdown parsing and rendering
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { computed } from 'vue'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'
import type { MarkdownConfig } from '../types/markdown'

/**
 * Default markdown-it configuration
 */
const defaultConfig: MarkdownConfig = {
  html: true,
  linkify: true,
  typographer: true,
  breaks: true
}

/**
 * Language detection and alias mapping
 */
const languageAliases: Record<string, string> = {
  js: 'javascript',
  ts: 'typescript',
  py: 'python',
  rb: 'ruby',
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  yml: 'yaml',
  md: 'markdown',
  ml: 'html',
  xhtml: 'html',
  ps1: 'powershell',
  ps: 'powershell'
}

/**
 * Detect language from code content if not specified
 */
function detectLanguage(code: string, lang: string): string {
  // If language is specified, normalize it
  if (lang) {
    const normalized = languageAliases[lang.toLowerCase()] || lang.toLowerCase()
    if (hljs.getLanguage(normalized)) {
      return normalized
    }
  }

  // Auto-detect from content
  const trimmed = code.trim()

  // JSON detection
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      JSON.parse(trimmed)
      return 'json'
    } catch {
      // Not valid JSON
    }
  }

  // Python
  if (trimmed.includes('def ') && trimmed.includes(':') && !trimmed.includes('{')) {
    return 'python'
  }

  // JavaScript/TypeScript
  if (trimmed.includes('function ') || trimmed.includes('=>') || trimmed.includes('const ') || trimmed.includes('let ')) {
    if (trimmed.includes(': ') && (trimmed.includes('interface ') || trimmed.includes('type '))) {
      return 'typescript'
    }
    return 'javascript'
  }

  // Java
  if (trimmed.includes('public class') || trimmed.includes('private void') || trimmed.includes('System.out.println')) {
    return 'java'
  }

  // Go
  if (trimmed.includes('func ') && trimmed.includes('package ')) {
    return 'go'
  }

  // SQL
  if (trimmed.toUpperCase().includes('SELECT ') && trimmed.toUpperCase().includes('FROM ')) {
    return 'sql'
  }

  // HTML/XML
  if (trimmed.startsWith('<') && trimmed.includes('>')) {
    return 'html'
  }

  // CSS
  if (trimmed.includes('{') && (trimmed.includes('color:') || trimmed.includes('margin:') || trimmed.includes('padding:'))) {
    return 'css'
  }

  return 'text'
}

/**
 * Escape HTML helper
 */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

/**
 * Create slug from heading text
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

/**
 * Create and configure markdown-it instance
 */
function createMarkdownIt(config: Partial<MarkdownConfig> = {}): MarkdownIt {
  const options = { ...defaultConfig, ...config }

  const md = new MarkdownIt({
    html: options.html,
    linkify: options.linkify,
    typographer: options.typographer,
    breaks: options.breaks,
    highlight: function (str: string, lang: string): string {
      // Detect language
      const detectedLang = detectLanguage(str, lang)

      // If language is specified and highlight.js supports it
      if (detectedLang && hljs.getLanguage(detectedLang)) {
        try {
          const highlighted = hljs.highlight(str, {
            language: detectedLang,
            ignoreIllegals: true
          }).value
          return `<pre class="code-block-wrapper" data-lang="${detectedLang}" data-code="${escapeHtml(str)}"><button class="copy-btn" aria-label="复制代码"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button><button class="lang-switch-btn" aria-label="切换语言"><span class="lang-switch-label">${detectedLang}</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></button><div class="lang-switch-dropdown"></div><pre class="hljs code-block"><code>${highlighted}</code></pre></pre>`
        } catch (_e) {
          // Fall through to default
        }
      }

      // Default rendering without highlighting
      const defaultCode = `<pre class="code-block-wrapper" data-lang="${detectedLang}" data-code="${escapeHtml(str)}"><button class="copy-btn" aria-label="复制代码"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button><button class="lang-switch-btn" aria-label="切换语言"><span class="lang-switch-label">${detectedLang}</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></button><div class="lang-switch-dropdown"></div><pre class="hljs code-block"><code>${escapeHtml(str)}</code></pre></pre>`
      return defaultCode
    }
  })

  // Add ID to headings for anchor links
  md.core.ruler.push('heading_anchor', (state) => {
    for (let i = 0; i < state.tokens.length; i++) {
      const token = state.tokens[i]
      if (token.type === 'heading_open') {
        const inlineToken = state.tokens[i + 1]
        if (inlineToken && inlineToken.type === 'inline') {
          const text = inlineToken.content
          const id = slugify(text)
          token.attrSet('id', id)
        }
      }
    }
  })

  return md
}

/**
 * Singleton markdown-it instance
 */
let markdownInstance: MarkdownIt | null = null

/**
 * Get or create markdown-it instance
 */
function getMarkdownIt(): MarkdownIt {
  if (!markdownInstance) {
    markdownInstance = createMarkdownIt()
  }
  return markdownInstance
}

/**
 * Composable for markdown parsing
 */
export function useMarkdown() {
  /**
   * Parse markdown content to HTML
   *
   * @param content - Raw markdown string
   * @returns Rendered HTML string
   */
  function parse(content: string): string {
    if (!content) {
      return ''
    }
    const md = getMarkdownIt()
    return md.render(content)
  }

  /**
   * Reactive parsed content
   */
  function useParsedContent(content: () => string | null) {
    return computed(() => {
      const raw = content()
      return raw ? parse(raw) : ''
    })
  }

  return {
    parse,
    useParsedContent
  }
}
