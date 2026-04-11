<script setup lang="ts">
/**
 * Offline Indicator Component
 *
 * Shows offline status and PWA update notifications
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { usePWA } from '@/composables/usePWA'

const { isOffline, updateAvailable, applyUpdate } = usePWA()

/**
 * Handle update button click
 */
function handleUpdate() {
  applyUpdate()
}
</script>

<template>
  <Transition name="slide">
    <!-- Offline Banner -->
    <div v-if="isOffline" class="offline-indicator">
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
        <line x1="1" y1="1" x2="23" y2="23"></line>
        <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"></path>
        <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"></path>
        <path d="M10.71 5.05A16 16 0 0 1 22.58 9"></path>
        <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"></path>
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
        <line x1="12" y1="20" x2="12.01" y2="20"></line>
      </svg>
      <span>离线模式 - 部分功能可能不可用</span>
    </div>
  </Transition>

  <Transition name="slide">
    <!-- Update Available Banner -->
    <div v-if="updateAvailable" class="update-indicator">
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
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="17 8 12 3 7 8"></polyline>
        <line x1="12" y1="3" x2="12" y2="15"></line>
      </svg>
      <span>有新版本可用</span>
      <button class="update-btn" @click="handleUpdate">
        更新
      </button>
    </div>
  </Transition>
</template>

<style scoped>
.offline-indicator,
.update-indicator {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  z-index: 9999;
}

.offline-indicator {
  background-color: #f59e0b;
  color: #1f2937;
}

.update-indicator {
  background-color: #10b981;
  color: white;
}

.update-btn {
  padding: 0.25rem 0.75rem;
  background-color: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  color: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.update-btn:hover {
  background-color: rgba(255, 255, 255, 0.3);
}

/* Transition animations */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateY(-100%);
}
</style>
