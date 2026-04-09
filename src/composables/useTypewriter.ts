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
 * Toggle typewriter mode
 */
function toggleTypewriter() {
  isTypewriterMode.value = !isTypewriterMode.value
  applyTypewriterMode()
}

/**
 * Apply typewriter mode styles to document
 */
function applyTypewriterMode() {
  const container = document.querySelector('.markdown-renderer')
  if (!container) return

  if (isTypewriterMode.value) {
    container.classList.add('typewriter-mode')
  } else {
    container.classList.remove('typewriter-mode')
  }
}

/**
 * Handle keyboard shortcut (Ctrl+T)
 */
function handleKeydown(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key === 't') {
    event.preventDefault()
    toggleTypewriter()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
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
