<script setup lang="ts">
/**
 * Font Controls Component
 *
 * Floating toolbar for font size adjustment
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, onMounted } from 'vue'

// Font size state
const fontSize = ref(15)
const minSize = 12
const maxSize = 24

/**
 * Increase font size
 */
function zoomIn() {
  if (fontSize.value < maxSize) {
    fontSize.value += 1
    updateFontSize()
  }
}

/**
 * Decrease font size
 */
function zoomOut() {
  if (fontSize.value > minSize) {
    fontSize.value -= 1
    updateFontSize()
  }
}

/**
 * Reset font size to default
 */
function resetSize() {
  fontSize.value = 15
  updateFontSize()
}

/**
 * Update font size CSS variable and persist
 */
function updateFontSize() {
  document.documentElement.style.setProperty('--markdown-font-size', `${fontSize.value}px`)
  localStorage.setItem('markdown-font-size', String(fontSize.value))
}

// Load saved font size on mount
onMounted(() => {
  const saved = localStorage.getItem('markdown-font-size')
  if (saved) {
    fontSize.value = parseInt(saved, 10)
    if (fontSize.value < minSize || fontSize.value > maxSize) {
      fontSize.value = 15
    }
  }
  updateFontSize()
})

defineExpose({
  zoomIn,
  zoomOut,
  resetSize
})
</script>

<template>
  <div class="font-controls">
    <button
      class="font-btn"
      @click="zoomOut"
      :disabled="fontSize <= minSize"
      title="缩小字体"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        <line x1="8" y1="11" x2="14" y2="11"></line>
      </svg>
    </button>

    <span class="font-size-display" @click="resetSize" title="点击重置">
      {{ fontSize }}
    </span>

    <button
      class="font-btn"
      @click="zoomIn"
      :disabled="fontSize >= maxSize"
      title="放大字体"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        <line x1="11" y1="8" x2="11" y2="14"></line>
        <line x1="8" y1="11" x2="14" y2="11"></line>
      </svg>
    </button>
  </div>
</template>

<style scoped>
.font-controls {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem;
  background-color: var(--container-bg);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border: 1px solid var(--nav-border);
  z-index: 100;
  animation: slideUp 0.3s ease-out;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.font-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  background-color: transparent;
  border: none;
  border-radius: 6px;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s ease;
}

.font-btn:hover:not(:disabled) {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
}

.font-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.font-size-display {
  min-width: 2.5rem;
  text-align: center;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--nav-link-hover-text);
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.font-size-display:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-active-text);
}
</style>
