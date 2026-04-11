<script setup lang="ts">
/**
 * Empty State Component
 *
 * Displays when no document is available
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineProps<{
  /** Optional message to display */
  message?: string
}>()

const defaultMessage = t('app.empty')
</script>

<template>
  <div class="empty-state">
    <div class="empty-state-card">
      <div class="empty-state-icon">
        <svg
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="9" y1="15" x2="15" y2="15"></line>
        </svg>
      </div>
      <h3 class="empty-state-title">{{ t('app.empty') }}</h3>
      <p class="empty-state-text">{{ message || defaultMessage }}</p>
    </div>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  width: 100%;
  padding: 2rem;
  box-sizing: border-box;
  background-color: var(--page-bg);
  transition: background-color 0.3s ease;
}

.empty-state-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 3rem 4rem;
  background-color: var(--container-bg);
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid var(--nav-border);
  text-align: center;
  max-width: 400px;
  transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.empty-state-icon {
  color: var(--nav-accent);
  margin-bottom: 1.5rem;
  padding: 1.5rem;
  background-color: var(--nav-bg);
  border-radius: 50%;
  border: 2px dashed var(--nav-border);
  transition: all 0.3s ease;
}

.empty-state-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--nav-link-hover-text);
  margin: 0 0 0.5rem 0;
  transition: color 0.3s ease;
}

.empty-state-text {
  font-size: 0.9375rem;
  color: var(--nav-text);
  margin: 0;
  line-height: 1.6;
  transition: color 0.3s ease;
}
</style>
