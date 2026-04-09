<script setup lang="ts">
/**
 * Theme Toggle Component
 *
 * Switch between light and dark themes
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, onMounted } from 'vue'

// Theme state
const isDark = ref(false)

/**
 * Toggle theme
 */
function toggleTheme() {
  isDark.value = !isDark.value
  applyTheme()
  localStorage.setItem('markdown-theme', isDark.value ? 'dark' : 'light')
}

/**
 * Apply theme to document
 */
function applyTheme() {
  if (isDark.value) {
    document.body.classList.add('dark')
  } else {
    document.body.classList.remove('dark')
  }
}

// Load saved theme on mount
onMounted(() => {
  const saved = localStorage.getItem('markdown-theme')
  if (saved === 'dark') {
    isDark.value = true
  }
  applyTheme()
})

defineExpose({
  toggleTheme
})
</script>

<template>
  <button
    class="theme-toggle"
    @click="toggleTheme"
    :title="isDark ? '切换到浅色主题' : '切换到深色主题'"
  >
    <!-- Sun icon (shown in dark mode) -->
    <svg
      v-if="isDark"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
    <!-- Moon icon (shown in light mode) -->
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
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
    <span class="btn-label">{{ isDark ? '浅色' : '深色' }}</span>
  </button>
</template>

<style scoped>
.theme-toggle {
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

.theme-toggle:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
}

.btn-label {
  font-size: 0.8125rem;
  font-weight: 500;
}
</style>
