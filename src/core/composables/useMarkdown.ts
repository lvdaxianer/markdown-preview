/**
 * Composable for Markdown parsing and rendering
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { computed } from 'vue'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'
import mkatex from 'markdown-it-katex'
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

  // JSON detection: starts with { or [
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      JSON.parse(trimmed)
      return 'json'
    } catch {
      // Not valid JSON, continue detection
    }
  }

  // Python detection: contains def keyword and colons but no braces
  if (trimmed.includes('def ') && trimmed.includes(':') && !trimmed.includes('{')) {
    return 'python'
  }

  // JavaScript/TypeScript detection: contains function keywords or ES6 syntax
  if (trimmed.includes('function ') || trimmed.includes('=>') || trimmed.includes('const ') || trimmed.includes('let ')) {
    // TypeScript detection: contains type annotations
    if (trimmed.includes(': ') && (trimmed.includes('interface ') || trimmed.includes('type '))) {
      return 'typescript'
    }
    return 'javascript'
  }

  // Java detection: contains Java-specific keywords
  if (trimmed.includes('public class') || trimmed.includes('private void') || trimmed.includes('System.out.println')) {
    return 'java'
  }

  // Go detection: contains func keyword and package
  if (trimmed.includes('func ') && trimmed.includes('package ')) {
    return 'go'
  }

  // SQL detection: contains SELECT and FROM keywords
  if (trimmed.toUpperCase().includes('SELECT ') && trimmed.toUpperCase().includes('FROM ')) {
    return 'sql'
  }

  // HTML/XML detection: starts with < tag
  if (trimmed.startsWith('<') && trimmed.includes('>')) {
    return 'html'
  }

  // CSS detection: contains CSS property patterns
  if (trimmed.includes('{') && (trimmed.includes('color:') || trimmed.includes('margin:') || trimmed.includes('padding:'))) {
    return 'css'
  }

  // Default to plain text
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
 * Add line numbers to highlighted code
 *
 * @param code - Escaped code string
 * @returns HTML with line numbers
 */
function addLineNumbers(code: string): string {
  const lines = code.split('\n')
  const totalLines = lines.length

  if (totalLines <= 1) {
    return code
  }

  const lineNumbers = lines
    .map((_, index) => {
      const lineNum = index + 1
      return `<span class="line-number">${lineNum}</span>`
    })
    .join('')

  return `<span class="line-numbers">${lineNumbers}</span>${code}`
}

/**
 * Supported languages for language switch dropdown
 */
const supportedLanguages = [
  'javascript', 'typescript', 'python', 'java', 'go', 'json',
  'html', 'css', 'sql', 'bash', 'ruby', 'powershell', 'yaml', 'markdown', 'xml'
]

/**
 * Generate language switch dropdown HTML
 *
 * @param currentLang - Currently selected language
 * @returns HTML for language dropdown
 */
function generateLangSwitchDropdown(currentLang: string): string {
  const items = supportedLanguages
    .map(lang => {
      const isActive = lang === currentLang ? ' active' : ''
      const label = lang.charAt(0).toUpperCase() + lang.slice(1)
      return `<button class="lang-switch-item${isActive}" data-lang="${lang}">${label}</button>`
    })
    .join('')

  return `<div class="lang-switch-dropdown">${items}</div>`
}

/**
 * Generate copy button SVG icon HTML
 *
 * @returns SVG icon HTML string
 */
function getCopyButtonSvg(): string {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>`
}

/**
 * Generate code block wrapper HTML
 *
 * @param detectedLang - Detected language
 * @param code - Raw code content
 * @param highlightedCode - Highlighted code HTML
 * @returns Complete code block HTML
 */
function generateCodeBlockHtml(detectedLang: string, code: string, highlightedCode: string): string {
  const dropdown = generateLangSwitchDropdown(detectedLang)
  const codeWithLines = addLineNumbers(highlightedCode)

  return `<pre class="code-block-wrapper" data-lang="${detectedLang}" data-code="${escapeHtml(code)}">
    <div class="code-actions">
      <button class="copy-btn" aria-label="复制代码">${getCopyButtonSvg()}</button>
      <button class="lang-switch-btn" aria-label="切换语言">
        <span class="lang-switch-label">${detectedLang}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      ${dropdown}
    </div>
    <pre class="hljs code-block"><code>${codeWithLines}</code></pre>
  </pre>`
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
 * Highlight code block for markdown-it
 *
 * @param str - Raw code string
 * @param lang - Language hint
 * @returns HTML string for code block
 */
function highlightCode(str: string, lang: string): string {
  // Detect language from hint or content
  const detectedLang = detectLanguage(str, lang)

  // If highlight.js supports the language, use it
  if (detectedLang && hljs.getLanguage(detectedLang)) {
    try {
      const highlighted = hljs.highlight(str, {
        language: detectedLang,
        ignoreIllegals: true
      }).value
      return generateCodeBlockHtml(detectedLang, str, highlighted)
    } catch {
      // Fall through to default rendering
    }
  }

  // Default: render as plain text with escaping
  const escapedCode = escapeHtml(str)
  return generateCodeBlockHtml(detectedLang, str, escapedCode)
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
    highlight: highlightCode
  })

  // Use KaTeX for math rendering
  md.use(mkatex, {
    throwOnError: false,
    errorColor: '#cc0000',
    strict: false,
    trust: true,
    macros: {
      '\\f': '#1f(#2)'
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
 * Wrap tables with copy button
 *
 * @param html - HTML string with tables
 * @returns HTML with wrapped tables
 */
function wrapTables(html: string): string {
  // Match table elements and wrap them
  let result = html.replace(
    /<table>/g,
    '<div class="table-wrapper"><button class="table-copy-btn" aria-label="复制表格为JSON"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button><table>'
  ).replace(
    /<\/table>/g,
    '</table></div>'
  )

  // Add lazy loading for images - use data-src instead of src
  result = result.replace(
    /<img([^>]+)src="([^"]+)"([^>]+)>/g,
    '<img$1data-src="$2" src="$2"$3>'
  )

  return result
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
    const html = md.render(content)
    return wrapTables(html)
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
