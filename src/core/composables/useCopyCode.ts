/**
 * Composable for copy code functionality and code block enhancements
 *
 * Features: copy code, copy line, line highlighting, expand/collapse
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { onMounted, onUnmounted } from 'vue'

/**
 * Threshold for collapsed state (lines)
 */
const COLLAPSE_THRESHOLD = 15

/**
 * Initialize copy button handlers and code block enhancements
 */
export function useCopyCode() {
  /**
   * Handle copy button click
   */
  function handleCopy(event: MouseEvent) {
    const target = event.target as HTMLElement
    const button = target.closest('.copy-btn') as HTMLButtonElement | null

    if (!button) return

    const wrapper = button.closest('.code-block-wrapper') as HTMLElement | null
    if (!wrapper) return

    const code = wrapper.dataset.code
    if (!code) return

    // Decode HTML entities
    const textarea = document.createElement('textarea')
    textarea.innerHTML = code
    const decodedCode = textarea.value

    navigator.clipboard.writeText(decodedCode).then(() => {
      // Show copied state
      button.classList.add('copied')
      button.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      `

      // Reset after 2 seconds
      setTimeout(() => {
        button.classList.remove('copied')
        button.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
        `
      }, 2000)
    })
  }

  /**
   * Handle copy line button click
   */
  function handleCopyLine(event: MouseEvent) {
    const target = event.target as HTMLElement
    const button = target.closest('.copy-line-btn') as HTMLButtonElement | null

    if (!button) return

    const lineNumber = button.dataset.line
    if (!lineNumber) return

    const wrapper = button.closest('.code-block-wrapper') as HTMLElement | null
    if (!wrapper) return

    const code = wrapper.dataset.code
    if (!code) return

    // Decode HTML entities
    const textarea = document.createElement('textarea')
    textarea.innerHTML = code
    const decodedCode = textarea.value
    const lines = decodedCode.split('\n')
    const lineContent = lines[parseInt(lineNumber, 10) - 1] || ''

    navigator.clipboard.writeText(lineContent).then(() => {
      // Show copied state
      button.classList.add('copied')
      const originalHtml = button.innerHTML
      button.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      `

      setTimeout(() => {
        button.classList.remove('copied')
        button.innerHTML = originalHtml
      }, 1500)
    })
  }

  /**
   * Handle line number click for highlighting
   */
  function handleLineClick(event: MouseEvent) {
    const target = event.target as HTMLElement
    const lineNumber = target.closest('.line-number') as HTMLElement | null

    if (!lineNumber) return

    const wrapper = lineNumber.closest('.code-block-wrapper') as HTMLElement | null
    if (!wrapper) return

    const lineIndex = parseInt(lineNumber.dataset.line || '0', 10)
    const codeLines = wrapper.querySelectorAll('.code-line')
    const targetLine = codeLines[lineIndex]

    if (!targetLine) return

    // Toggle highlight
    const isHighlighted = targetLine.classList.contains('highlighted')

    // Remove all highlights
    codeLines.forEach(line => line.classList.remove('highlighted'))
    lineNumber.classList.remove('active')

    // If wasn't highlighted, add highlight
    if (!isHighlighted) {
      targetLine.classList.add('highlighted')
      lineNumber.classList.add('active')
    }
  }

  /**
   * Handle expand/collapse button click
   */
  function handleExpandCollapse(event: MouseEvent) {
    const target = event.target as HTMLElement
    const button = target.closest('.expand-btn') as HTMLButtonElement | null

    if (!button) return

    const wrapper = button.closest('.code-block-wrapper') as HTMLElement | null
    if (!wrapper) return

    wrapper.classList.toggle('collapsed')
    const isCollapsed = wrapper.classList.contains('collapsed')

    button.innerHTML = isCollapsed ? `
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
      <span>展开</span>
    ` : `
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
      <span>折叠</span>
    `
  }

  /**
   * Handle copy link to line
   */
  function handleCopyLink(event: MouseEvent) {
    const target = event.target as HTMLElement
    const button = target.closest('.copy-link-btn') as HTMLButtonElement | null

    if (!button) return

    const wrapper = button.closest('.code-block-wrapper') as HTMLElement | null
    if (!wrapper) return

    const lang = wrapper.dataset.lang || 'text'
    const lineNumber = button.dataset.line

    // Create URL with hash
    const url = new URL(window.location.href)
    url.hash = `#${lang}-L${lineNumber}`

    navigator.clipboard.writeText(url.toString()).then(() => {
      button.classList.add('copied')
      const originalHtml = button.innerHTML
      button.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      `

      setTimeout(() => {
        button.classList.remove('copied')
        button.innerHTML = originalHtml
      }, 1500)
    })
  }

  /**
   * Enhance code blocks with additional features
   */
  function enhanceCodeBlocks() {
    const wrappers = document.querySelectorAll('.code-block-wrapper')

    wrappers.forEach((wrapper) => {
      const el = wrapper as HTMLElement
      const code = el.querySelector('code')
      if (!code) return

      // Check if already enhanced
      if (el.dataset.enhanced) return
      el.dataset.enhanced = 'true'

      // Count lines
      const lines = code.innerHTML.split('\n')
      const lineCount = lines.length

      // Add expand button if over threshold
      if (lineCount > COLLAPSE_THRESHOLD) {
        const actionsDiv = el.querySelector('.code-actions') as HTMLElement
        if (actionsDiv) {
          const expandBtn = document.createElement('button')
          expandBtn.className = 'expand-btn'
          expandBtn.innerHTML = `
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
            <span>折叠</span>
          `
          expandBtn.addEventListener('click', handleExpandCollapse)
          actionsDiv.appendChild(expandBtn)
        }
      }

      // Add line numbers and buttons
      const pre = el.querySelector('pre.code-block')
      if (!pre) return

      // Get existing line numbers
      const lineNumbersDiv = el.querySelector('.line-numbers')
      if (lineNumbersDiv) {
        const lineNumberSpans = lineNumbersDiv.querySelectorAll('.line-number')
        lineNumberSpans.forEach((span, index) => {
          const lineSpan = span as HTMLElement
          lineSpan.dataset.line = String(index + 1)
          lineSpan.addEventListener('click', handleLineClick)

          // Add copy line and copy link buttons
          const lineBtnWrapper = document.createElement('span')
          lineBtnWrapper.className = 'line-actions'
          lineBtnWrapper.innerHTML = `
            <button class="copy-line-btn" data-line="${index + 1}" title="复制第${index + 1}行">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
            </button>
            <button class="copy-link-btn" data-line="${index + 1}" title="复制链接到第${index + 1}行">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
              </svg>
            </button>
          `
          lineSpan.appendChild(lineBtnWrapper)

          // Add code-line class for highlighting
          lineSpan.classList.add('code-line')
        })
      }
    })
  }

  /**
   * Set up event delegation
   */
  function setup() {
    document.addEventListener('click', handleCopy)
    document.addEventListener('click', handleCopyLine)
    document.addEventListener('click', handleCopyLink)
  }

  /**
   * Clean up event listeners
   */
  function cleanup() {
    document.removeEventListener('click', handleCopy)
    document.removeEventListener('click', handleCopyLine)
    document.removeEventListener('click', handleCopyLink)
  }

  onMounted(setup)
  onUnmounted(cleanup)

  return {
    setup,
    cleanup,
    enhanceCodeBlocks
  }
}
