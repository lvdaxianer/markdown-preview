<script setup lang="ts">
/**
 * Touch Gestures Component
 *
 * Handle mobile swipe gestures
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, onMounted, onUnmounted } from 'vue'

// Touch state
const touchStartX = ref(0)
const touchStartY = ref(0)
const touchEndX = ref(0)
const touchEndY = ref(0)

// Emit events
const emit = defineEmits<{
  swipeLeft: []
  swipeRight: []
}>()

// Minimum swipe distance (px)
const MIN_SWIPE_DISTANCE = 50

/**
 * Handle touch start
 */
function handleTouchStart(event: TouchEvent) {
  touchStartX.value = event.touches[0].clientX
  touchStartY.value = event.touches[0].clientY
}

/**
 * Handle touch move
 */
function handleTouchMove(event: TouchEvent) {
  touchEndX.value = event.touches[0].clientX
  touchEndY.value = event.touches[0].clientY
}

/**
 * Handle touch end - determine swipe direction
 */
function handleTouchEnd() {
  const deltaX = touchEndX.value - touchStartX.value
  const deltaY = touchEndY.value - touchStartY.value

  // Check if horizontal swipe is longer than vertical
  const absDeltaX = Math.abs(deltaX)
  const absDeltaY = Math.abs(deltaY)

  if (absDeltaX > absDeltaY && absDeltaX > MIN_SWIPE_DISTANCE) {
    // Horizontal swipe
    if (deltaX > 0) {
      // Swipe right - show TOC
      emit('swipeRight')
    } else {
      // Swipe left - hide TOC
      emit('swipeLeft')
    }
  }
}

onMounted(() => {
  document.addEventListener('touchstart', handleTouchStart, { passive: true })
  document.addEventListener('touchmove', handleTouchMove, { passive: true })
  document.addEventListener('touchend', handleTouchEnd, { passive: true })
})

onUnmounted(() => {
  document.removeEventListener('touchstart', handleTouchStart)
  document.removeEventListener('touchmove', handleTouchMove)
  document.removeEventListener('touchend', handleTouchEnd)
})
</script>

<template>
  <!-- Invisible component that handles touch events -->
  <div class="touch-gesture-handler" aria-hidden="true"></div>
</template>

<style scoped>
.touch-gesture-handler {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 1;
}
</style>
