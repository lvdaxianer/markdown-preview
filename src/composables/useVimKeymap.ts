/**
 * Composable for Vim-style keyboard navigation
 *
 * Provides keyboard shortcuts for efficient navigation:
 * - j/k: Scroll down/up by line
 * - gg: Go to top
 * - G: Go to bottom
 * - Ctrl+U: Scroll up half page
 * - Ctrl+D: Scroll down half page
 * - 0: Go to start of line
 * - $: Go to end of line
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Scroll amount for line-by-line scrolling (in pixels)
 */
const LINE_SCROLL_AMOUNT = 30

/**
 * Page scroll amount (half page)
 */
const PAGE_SCROLL_AMOUNT = 500

/**
 * Vim mode state
 */
const isVimModeEnabled = ref(false)

/**
 * Check if currently in normal input element
 */
function isInInputElement(): boolean {
  const activeElement = document.activeElement
  if (!activeElement) return false

  const tagName = activeElement.tagName.toLowerCase()
  return (
    tagName === 'input' ||
    tagName === 'textarea' ||
    tagName === 'select' ||
    (activeElement as HTMLElement).isContentEditable
  )
}

/**
 * Scroll to top of page
 */
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

/**
 * Scroll to bottom of page
 */
function scrollToBottom() {
  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: 'smooth'
  })
}

/**
 * Scroll down by one line
 */
function scrollDown() {
  window.scrollBy({
    top: LINE_SCROLL_AMOUNT,
    behavior: 'smooth'
  })
}

/**
 * Scroll up by one line
 */
function scrollUp() {
  window.scrollBy({
    top: -LINE_SCROLL_AMOUNT,
    behavior: 'smooth'
  })
}

/**
 * Scroll down by half page
 */
function scrollPageDown() {
  window.scrollBy({
    top: PAGE_SCROLL_AMOUNT,
    behavior: 'smooth'
  })
}

/**
 * Scroll up by half page
 */
function scrollPageUp() {
  window.scrollBy({
    top: -PAGE_SCROLL_AMOUNT,
    behavior: 'smooth'
  })
}

/**
 * Go to start of line (scroll to left)
 */
function scrollToLineStart() {
  window.scrollTo({
    left: 0,
    behavior: 'smooth'
  })
}

/**
 * Go to end of line (scroll to right)
 */
function scrollToLineEnd() {
  window.scrollTo({
    left: document.body.scrollWidth,
    behavior: 'smooth'
  })
}

/**
 * Handle keydown event
 */
function handleKeyDown(event: KeyboardEvent) {
  // Don't handle if in input element
  if (isInInputElement()) {
    return
  }

  // Don't handle if search modal is open
  if (event.ctrlKey && event.key === 'f') {
    return
  }

  // Don't handle if vim mode is disabled
  if (!isVimModeEnabled.value) {
    return
  }

  const key = event.key
  const ctrl = event.ctrlKey || event.metaKey

  // gg: Go to top (double press g)
  if (key === 'g' && !ctrl) {
    // We'll handle double g in a timeout
    return
  }

  // j: Scroll down
  if (key === 'j' && !ctrl) {
    event.preventDefault()
    scrollDown()
    return
  }

  // k: Scroll up
  if (key === 'k' && !ctrl) {
    event.preventDefault()
    scrollUp()
    return
  }

  // G: Go to bottom (Shift+g)
  if (key === 'G' && !ctrl) {
    event.preventDefault()
    scrollToBottom()
    return
  }

  // Ctrl+D: Scroll down half page
  if (key === 'd' && ctrl) {
    event.preventDefault()
    scrollPageDown()
    return
  }

  // Ctrl+U: Scroll up half page
  if (key === 'u' && ctrl) {
    event.preventDefault()
    scrollPageUp()
    return
  }

  // 0: Go to start of line
  if (key === '0' && !ctrl) {
    event.preventDefault()
    scrollToLineStart()
    return
  }

  // $: Go to end of line
  if (key === '$' && !ctrl) {
    event.preventDefault()
    scrollToLineEnd()
    return
  }
}

// Track last key for double-g detection
let lastKey = ''
let lastKeyTime = 0
const DOUBLE_G_DELAY = 300

/**
 * Handle keypress for double-g detection
 */
function handleKeyPress(event: KeyboardEvent) {
  if (isInInputElement()) return
  if (!isVimModeEnabled.value) return

  const now = Date.now()
  const key = event.key

  // Detect gg (double g within delay)
  if (lastKey === 'g' && key === 'g' && now - lastKeyTime < DOUBLE_G_DELAY) {
    event.preventDefault()
    scrollToTop()
    lastKey = ''
    lastKeyTime = 0
    return
  }

  lastKey = key
  lastKeyTime = now
}

/**
 * Toggle Vim mode
 */
function toggleVimMode() {
  isVimModeEnabled.value = !isVimModeEnabled.value
  localStorage.setItem('vim-mode', String(isVimModeEnabled.value))
}

/**
 * Enable Vim mode
 */
function enableVimMode() {
  isVimModeEnabled.value = true
  localStorage.setItem('vim-mode', 'true')
}

/**
 * Disable Vim mode
 */
function disableVimMode() {
  isVimModeEnabled.value = false
  localStorage.setItem('vim-mode', 'false')
}

/**
 * Setup keyboard listeners
 */
function setupKeyboardListeners() {
  window.addEventListener('keydown', handleKeyDown)
  window.addEventListener('keypress', handleKeyPress)
}

/**
 * Cleanup keyboard listeners
 */
function cleanupKeyboardListeners() {
  window.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('keypress', handleKeyPress)
}

/**
 * Load saved Vim mode state
 */
function loadVimModeState() {
  const saved = localStorage.getItem('vim-mode')
  if (saved === 'true') {
    isVimModeEnabled.value = true
  }
}

/**
 * Initialize Vim mode
 */
function init() {
  loadVimModeState()
  setupKeyboardListeners()
}

/**
 * Cleanup on unmount
 */
function cleanup() {
  cleanupKeyboardListeners()
}

// Auto-initialize
onMounted(init)
onUnmounted(cleanup)

/**
 * Vim keyboard navigation composable
 */
export function useVimKeymap() {
  return {
    // State
    isVimModeEnabled,

    // Methods
    toggleVimMode,
    enableVimMode,
    disableVimMode,
    scrollToTop,
    scrollToBottom,
    scrollDown,
    scrollUp
  }
}
