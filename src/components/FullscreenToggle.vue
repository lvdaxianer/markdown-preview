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
    :title="isFullscreen ? '退出全屏' : '全屏阅读'"
  >
    <!-- Expand icon (when not fullscreen) -->
    <svg
      v-if="!isFullscreen"
      width="18"
      height="18"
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
      width="18"
      height="18"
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
  </button>
</template>

<style scoped>
.fullscreen-toggle {
  position: fixed;
  top: 1.5rem;
  right: calc(1.5rem + 48px);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  background-color: var(--container-bg);
  border: 1px solid var(--nav-border);
  border-radius: 10px;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  z-index: 100;
  animation: slideIn 0.3s ease-out;
}

.fullscreen-toggle:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
  transform: scale(1.05);
}

.fullscreen-toggle.active {
  background-color: var(--nav-link-active-bg);
  color: var(--nav-link-active-text);
  border-color: var(--nav-accent);
}

.fullscreen-toggle.active:hover {
  background-color: var(--nav-link-active-bg);
  transform: scale(1.05);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Fullscreen active styles - applied to preview-layout */
:global(.preview-layout.fullscreen-active) {
  max-width: 900px;
  margin: 0 auto;
}

:global(.preview-layout.fullscreen-active .toc-nav) {
  display: none;
}

:global(.preview-layout.fullscreen-active .preview-container) {
  max-width: 100%;
  box-shadow: none;
}

:global(.preview-layout.fullscreen-active .markdown-article) {
  padding: 3rem;
}

:global(.preview-layout.fullscreen-active .font-controls),
:global(.preview-layout.fullscreen-active .theme-toggle) {
  opacity: 0;
  pointer-events: none;
}

:global(.preview-layout.fullscreen-active .search-hint-bar) {
  bottom: 1rem;
}
</style>
