<script setup lang="ts">
/**
 * Image Zoom Component
 *
 * Click image to view full screen
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Zoom state
 */
const isZoomed = ref(false)

/**
 * Current zoomed image URL
 */
const zoomedUrl = ref('')

/**
 * Current zoomed image alt text
 */
const zoomedAlt = ref('')

/**
 * Handle image click to zoom
 */
function handleImageClick(event: MouseEvent): void {
  const target = event.target as HTMLImageElement
  if (target.tagName !== 'IMG') return

  // Skip if clicking on a link
  if (target.closest('a')) return

  zoomedUrl.value = target.src
  zoomedAlt.value = target.alt || ''
  isZoomed.value = true
  document.body.style.overflow = 'hidden'
}

/**
 * Close zoom view
 */
function closeZoom(): void {
  isZoomed.value = false
  zoomedUrl.value = ''
  zoomedAlt.value = ''
  document.body.style.overflow = ''
}

/**
 * Handle keyboard events
 */
function handleKeydown(event: KeyboardEvent): void {
  if (isZoomed.value && (event.key === 'Escape' || event.key === 'q')) {
    closeZoom()
  }
}

/**
 * Handle click outside image to close
 */
function handleOverlayClick(event: MouseEvent): void {
  if ((event.target as HTMLElement).classList.contains('image-zoom-overlay')) {
    closeZoom()
  }
}

/**
 * Set up event delegation
 */
function setup(): void {
  document.addEventListener('click', handleImageClick)
  document.addEventListener('keydown', handleKeydown)
}

/**
 * Clean up event listeners
 */
function cleanup(): void {
  document.removeEventListener('click', handleImageClick)
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
}

onMounted(setup)
onUnmounted(cleanup)
</script>

<template>
  <Teleport to="body">
    <Transition name="zoom-fade">
      <div
        v-if="isZoomed"
        class="image-zoom-overlay"
        @click="handleOverlayClick"
      >
        <button class="zoom-close-btn" @click="closeZoom" aria-label="关闭">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <img
          :src="zoomedUrl"
          :alt="zoomedAlt"
          class="zoomed-image"
        />
        <div v-if="zoomedAlt" class="zoom-caption">{{ zoomedAlt }}</div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.image-zoom-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  cursor: zoom-out;
  padding: 2rem;
}

.zoom-close-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  background-color: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 50%;
  color: #ffffff;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 10;
}

.zoom-close-btn:hover {
  background-color: rgba(255, 255, 255, 0.2);
  transform: scale(1.1);
}

.zoomed-image {
  max-width: 100%;
  max-height: calc(100vh - 6rem);
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  cursor: default;
}

.zoom-caption {
  margin-top: 1rem;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.875rem;
  text-align: center;
  max-width: 80%;
}

/* Transition */
.zoom-fade-enter-active,
.zoom-fade-leave-active {
  transition: opacity 0.2s ease;
}

.zoom-fade-enter-active .zoomed-image,
.zoom-fade-leave-active .zoomed-image {
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.zoom-fade-enter-from,
.zoom-fade-leave-to {
  opacity: 0;
}

.zoom-fade-enter-from .zoomed-image,
.zoom-fade-leave-to .zoomed-image {
  transform: scale(0.9);
  opacity: 0;
}

/* Hide on mobile to avoid accidental triggers */
@media (max-width: 768px) {
  .image-zoom-overlay {
    display: none;
  }
}
</style>
