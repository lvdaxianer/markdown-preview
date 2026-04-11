<script setup lang="ts">
/**
 * Mobile Toolbar Component
 *
 * Bottom toolbar for mobile devices with essential actions
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { ref } from 'vue'

const emit = defineEmits<{
  /** Open TOC drawer */
  openToc: []
  /** Open search */
  openSearch: []
}>()

// Theme toggle state
const isDark = ref(document.documentElement.classList.contains('dark'))

/**
 * Toggle theme
 */
function toggleTheme() {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

/**
 * Check if fullscreen is active
 */
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
  } else {
    document.exitFullscreen()
  }
}
</script>

<template>
  <div class="mobile-toolbar">
    <!-- TOC Button -->
    <button
      class="toolbar-btn"
      @click="emit('openToc')"
      aria-label="打开目录"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <line x1="8" y1="6" x2="21" y2="6"></line>
        <line x1="8" y1="12" x2="21" y2="12"></line>
        <line x1="8" y1="18" x2="21" y2="18"></line>
        <line x1="3" y1="6" x2="3.01" y2="6"></line>
        <line x1="3" y1="12" x2="3.01" y2="12"></line>
        <line x1="3" y1="18" x2="3.01" y2="18"></line>
      </svg>
      <span>目录</span>
    </button>

    <!-- Search Button -->
    <button
      class="toolbar-btn"
      @click="emit('openSearch')"
      aria-label="搜索"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <span>搜索</span>
    </button>

    <!-- Theme Toggle -->
    <button
      class="toolbar-btn"
      @click="toggleTheme"
      aria-label="切换主题"
    >
      <!-- Sun icon (shown in dark mode) -->
      <svg
        v-if="isDark"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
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
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
      <span>{{ isDark ? '浅色' : '深色' }}</span>
    </button>

    <!-- Fullscreen Toggle -->
    <button
      class="toolbar-btn"
      @click="toggleFullscreen"
      aria-label="全屏"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <polyline points="15 3 21 3 21 9"></polyline>
        <polyline points="9 21 3 21 3 15"></polyline>
        <line x1="21" y1="3" x2="14" y2="10"></line>
        <line x1="3" y1="21" x2="10" y2="14"></line>
      </svg>
      <span>全屏</span>
    </button>
  </div>
</template>

<style scoped>
.mobile-toolbar {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: var(--container-bg);
  border-top: 1px solid var(--nav-border);
  padding: 0.5rem 1rem;
  padding-bottom: calc(0.5rem + env(safe-area-inset-bottom));
  z-index: 100;
  justify-content: space-around;
  align-items: center;
  gap: 0.25rem;
}

.toolbar-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.5rem 0.75rem;
  min-width: 56px;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s ease;
}

.toolbar-btn:active {
  transform: scale(0.95);
  background-color: var(--nav-link-hover-bg);
}

.toolbar-btn svg {
  flex-shrink: 0;
}

.toolbar-btn span {
  font-size: 0.6875rem;
  font-weight: 500;
  white-space: nowrap;
}

/* Show only on mobile */
@media (max-width: 1024px) {
  .mobile-toolbar {
    display: flex;
  }
}
</style>
