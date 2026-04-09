/**
 * Composable for copy code functionality
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { onMounted, onUnmounted } from 'vue'

/**
 * Initialize copy button handlers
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
   * Set up event delegation
   */
  function setup() {
    document.addEventListener('click', handleCopy)
  }

  /**
   * Clean up event listeners
   */
  function cleanup() {
    document.removeEventListener('click', handleCopy)
  }

  onMounted(setup)
  onUnmounted(cleanup)

  return {
    setup,
    cleanup
  }
}
