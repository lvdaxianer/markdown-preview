<script setup lang="ts">
/**
 * Toolbar Component
 *
 * Top toolbar with labeled action buttons
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, watch } from 'vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
import FullscreenToggle from '@/components/FullscreenToggle.vue'
import TypewriterToggle from '@/components/TypewriterToggle.vue'
import KeyboardHelp from '@/components/KeyboardHelp.vue'
import ExportDropdown from '@/components/ExportDropdown.vue'
import LanguageSwitch from '@/components/LanguageSwitch.vue'

// Target element ref for export
const props = defineProps<{
  /** Ref to the target element for export */
  targetRef?: HTMLElement | null
}>()

// Current target element
const targetElement = ref<HTMLElement | null>(null)

// Watch for targetRef changes
watch(
  () => props.targetRef,
  (el) => {
    targetElement.value = el || null
  },
  { immediate: true }
)
</script>

<template>
  <div class="toolbar">
    <LanguageSwitch />
    <ThemeToggle />
    <FullscreenToggle />
    <TypewriterToggle />
    <ExportDropdown :target-element="targetElement" />
    <KeyboardHelp />
  </div>
</template>

<style scoped>
.toolbar {
  position: fixed;
  top: 50%;
  right: 1rem;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem;
  background-color: var(--container-bg);
  border: 1px solid var(--nav-border);
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 100;
  animation: slideRight 0.3s ease-out;
}

@keyframes slideRight {
  from {
    opacity: 0;
    transform: translateY(-50%) translateX(10px);
  }
  to {
    opacity: 1;
    transform: translateY(-50%) translateX(0);
  }
}

/* Override individual button styles for toolbar integration */
.toolbar :deep(.theme-toggle),
.toolbar :deep(.fullscreen-toggle),
.toolbar :deep(.typewriter-toggle),
.toolbar :deep(.keyboard-help-btn),
.toolbar :deep(.export-btn),
.toolbar :deep(.language-btn) {
  position: static;
  width: auto;
  height: auto;
  padding: 0.625rem 0.75rem;
  border-radius: 8px;
  gap: 0.375rem;
  font-size: 0.8125rem;
  font-weight: 500;
  white-space: nowrap;
}

.toolbar :deep(.theme-toggle svg),
.toolbar :deep(.fullscreen-toggle svg),
.toolbar :deep(.typewriter-toggle svg),
.toolbar :deep(.keyboard-help-btn svg),
.toolbar :deep(.export-btn svg),
.toolbar :deep(.language-btn svg) {
  width: 16px;
  height: 16px;
}

.toolbar :deep(.theme-toggle:hover),
.toolbar :deep(.fullscreen-toggle:hover),
.toolbar :deep(.typewriter-toggle:hover),
.toolbar :deep(.keyboard-help-btn:hover),
.toolbar :deep(.export-btn:hover),
.toolbar :deep(.language-btn:hover) {
  transform: none;
}

/* Hide on very small screens */
@media (max-width: 768px) {
  .toolbar {
    display: none;
  }
}
</style>
