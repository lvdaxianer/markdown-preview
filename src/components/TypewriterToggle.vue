<script setup lang="ts">
/**
 * Typewriter Toggle Component
 *
 * Toggle typewriter mode (current line centered)
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { useTypewriter } from '@/composables/useTypewriter'

const { isTypewriterMode, toggleTypewriter } = useTypewriter()
</script>

<template>
  <button
    class="typewriter-toggle"
    :class="{ active: isTypewriterMode }"
    @click="toggleTypewriter"
    :title="isTypewriterMode ? '退出专注模式' : '专注模式'"
    :aria-pressed="isTypewriterMode"
    aria-label="切换专注模式"
  >
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <!-- Center dot -->
      <circle cx="12" cy="12" r="3"></circle>
      <!-- Horizontal lines -->
      <line x1="3" y1="12" x2="7" y2="12"></line>
      <line x1="17" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="6" x2="7" y2="6"></line>
      <line x1="17" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="18" x2="7" y2="18"></line>
      <line x1="17" y1="18" x2="21" y2="18"></line>
    </svg>
  </button>
</template>

<style scoped>
.typewriter-toggle {
  position: fixed;
  top: 1.5rem;
  right: calc(1.5rem + 144px);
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
}

.typewriter-toggle:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
}

.typewriter-toggle.active {
  background-color: var(--nav-link-active-bg);
  color: var(--nav-link-active-text);
  border-color: var(--nav-accent);
}

/* Hide on mobile */
@media (max-width: 768px) {
  .typewriter-toggle {
    display: none;
  }
}
</style>
