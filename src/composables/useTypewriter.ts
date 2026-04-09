/**
 * Composable for typewriter mode (当前行居中)
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, onMounted, onUnmounted } from 'vue'

// Typewriter mode state
const isTypewriterMode = ref(false)

/**
 * Apply typewriter mode styles to document
 */
function applyTypewriterMode() {
  // Try to find the container, retry if not found (content may not be loaded yet)
  const container = document.querySelector('.markdown-renderer')
  if (!container) {
    // Retry after a short delay if in typewriter mode
    if (isTypewriterMode.value) {
      setTimeout(applyTypewriterMode, 100)
    }
    return
  }

  if (isTypewriterMode.value) {
    container.classList.add('typewriter-mode')
  } else {
    container.classList.remove('typewriter-mode')
  }
}

/**
 * Toggle typewriter mode
 */
function toggleTypewriter() {
  isTypewriterMode.value = !isTypewriterMode.value
  applyTypewriterMode()
}

/**
 * Handle keyboard shortcut (Ctrl+T)
 */
function handleKeydown(event: KeyboardEvent) {
  // Ignore if typing in an input
  const target = event.target as HTMLElement
  if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
    return
  }

  if ((event.ctrlKey || event.metaKey) && event.key === 't') {
    event.preventDefault()
    toggleTypewriter()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
  // Apply current state when mounting (in case content already loaded)
  applyTypewriterMode()
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})

export function useTypewriter() {
  return {
    isTypewriterMode,
    toggleTypewriter,
    applyTypewriterMode
  }
}
