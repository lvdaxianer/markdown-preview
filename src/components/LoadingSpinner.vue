<script setup lang="ts">
/**
 * Loading Spinner Component
 *
 * Simple loading indicator for secondary loading states
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

defineProps<{
  size?: 'small' | 'medium' | 'large'
}>()

const sizeMap = {
  small: '1.5rem',
  medium: '2.5rem',
  large: '3.5rem'
}
</script>

<template>
  <div
    class="loading-spinner"
    :style="{ width: sizeMap[size || 'medium'], height: sizeMap[size || 'medium'] }"
  >
    <svg viewBox="0 0 24 24" fill="none">
      <circle
        class="spinner-track"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="2"
      />
      <circle
        class="spinner-indicator"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      />
    </svg>
  </div>
</template>

<style scoped>
.loading-spinner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #3b82f6;
}

.loading-spinner svg {
  width: 100%;
  height: 100%;
  animation: spinner-rotate 1s linear infinite;
}

.spinner-track {
  opacity: 0.25;
}

.spinner-indicator {
  opacity: 1;
  stroke-dasharray: 60;
  stroke-dashoffset: 45;
  animation: spinner-dash 1.5s ease-in-out infinite;
}

@keyframes spinner-rotate {
  100% {
    transform: rotate(360deg);
  }
}

@keyframes spinner-dash {
  0% {
    stroke-dasharray: 1, 60;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 30, 60;
    stroke-dashoffset: -15;
  }
  100% {
    stroke-dasharray: 1, 60;
    stroke-dashoffset: -45;
  }
}
</style>
