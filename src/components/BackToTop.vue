<script setup lang="ts">
/**
 * Back to Top Component
 *
 * Scroll back to top of document
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, onMounted, onUnmounted } from 'vue'

// Visibility state
const isVisible = ref(false)

/**
 * Scroll to top with smooth animation
 */
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

/**
 * Handle scroll event to show/hide button
 */
function handleScroll() {
  // Show button when scrolled more than 300px
  isVisible.value = window.scrollY > 300
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <Transition name="fade">
    <button
      v-if="isVisible"
      class="back-to-top"
      @click="scrollToTop"
      title="回到顶部"
      aria-label="回到顶部"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>
  </Transition>
</template>

<style scoped>
.back-to-top {
  position: fixed;
  bottom: 6rem;
  right: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  background-color: var(--container-bg);
  border: 1px solid var(--nav-border);
  border-radius: 50%;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 95;
}

.back-to-top:hover {
  background-color: var(--nav-link-active-bg);
  color: var(--nav-link-active-text);
  border-color: var(--nav-accent);
  transform: translateY(-2px);
}

.back-to-top:active {
  transform: translateY(0);
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

/* Responsive */
@media (max-width: 768px) {
  .back-to-top {
    bottom: 5rem;
    right: 1rem;
    width: 40px;
    height: 40px;
  }
}
</style>
