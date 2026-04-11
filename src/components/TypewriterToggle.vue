<script setup lang="ts">
/**
 * Typewriter Toggle Component
 *
 * Toggle typewriter mode (current line centered)
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { useI18n } from 'vue-i18n'
import { useTypewriter } from '@/composables/useTypewriter'

const { t } = useI18n()
const { isTypewriterMode, toggleTypewriter } = useTypewriter()
</script>

<template>
  <button
    class="typewriter-toggle"
    :class="{ active: isTypewriterMode }"
    @click="toggleTypewriter"
    :title="isTypewriterMode ? t('typewriter.exit') : t('typewriter.enter')"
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
    <span class="btn-label">{{ t('typewriter.label') }}</span>
  </button>
</template>

<style scoped>
.typewriter-toggle {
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

.typewriter-toggle:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
}

.typewriter-toggle.active {
  background-color: var(--nav-link-active-bg);
  color: var(--nav-link-active-text);
}

.btn-label {
  font-size: 0.8125rem;
  font-weight: 500;
}

/* Hide on mobile */
@media (max-width: 768px) {
  .typewriter-toggle {
    display: none;
  }
}
</style>
