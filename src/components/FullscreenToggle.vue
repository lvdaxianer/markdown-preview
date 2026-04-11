<script setup lang="ts">
/**
 * Fullscreen Toggle Component
 *
 * Toggle fullscreen reading mode
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// Fullscreen state
const isFullscreen = ref(false)

/**
 * Toggle fullscreen mode
 */
function toggleFullscreen() {
  isFullscreen.value = !isFullscreen.value
  applyFullscreen()
}

/**
 * Apply fullscreen state to layout
 */
function applyFullscreen() {
  const layout = document.querySelector('.preview-layout')
  if (!layout) return

  if (isFullscreen.value) {
    layout.classList.add('fullscreen-active')
  } else {
    layout.classList.remove('fullscreen-active')
  }
}

/**
 * Handle ESC key to exit fullscreen
 */
function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isFullscreen.value) {
    event.preventDefault()
    isFullscreen.value = false
    applyFullscreen()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <button
    class="fullscreen-toggle"
    :class="{ active: isFullscreen }"
    @click="toggleFullscreen"
    :title="isFullscreen ? t('fullscreen.exit') : t('fullscreen.enter')"
  >
    <!-- Expand icon (when not fullscreen) -->
    <svg
      v-if="!isFullscreen"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <polyline points="15 3 21 3 21 9"></polyline>
      <polyline points="9 21 3 21 3 15"></polyline>
      <line x1="21" y1="3" x2="14" y2="10"></line>
      <line x1="3" y1="21" x2="10" y2="14"></line>
    </svg>
    <!-- Compress icon (when fullscreen) -->
    <svg
      v-else
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <polyline points="4 14 10 14 10 20"></polyline>
      <polyline points="20 10 14 10 14 4"></polyline>
      <line x1="14" y1="10" x2="21" y2="3"></line>
      <line x1="3" y1="21" x2="10" y2="14"></line>
    </svg>
    <span class="btn-label">{{ isFullscreen ? t('fullscreen.exit') : t('fullscreen.enter') }}</span>
  </button>
</template>

<style scoped>
.fullscreen-toggle {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 0.75rem;
  background-color: transparent;
  border: none;
  border-radius: 8px;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s ease;
}

.fullscreen-toggle:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
}

.fullscreen-toggle.active {
  background-color: var(--nav-link-active-bg);
  color: var(--nav-link-active-text);
}

.btn-label {
  font-size: 0.8125rem;
  font-weight: 500;
}
</style>
