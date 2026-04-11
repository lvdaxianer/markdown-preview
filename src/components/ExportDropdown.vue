<script setup lang="ts">
/**
 * Export Dropdown Component
 *
 * Dropdown menu for exporting document as PDF or HTML
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useExport } from '@/composables/useExport'

const { t } = useI18n()

const props = defineProps<{
  /** Target element to export */
  targetElement: HTMLElement | null
}>()

const { isExporting, exportToPdf, exportToHtml } = useExport()

// Dropdown visibility
const isOpen = ref(false)

/**
 * Toggle dropdown visibility
 */
function toggleDropdown() {
  isOpen.value = !isOpen.value
}

/**
 * Close dropdown
 */
function closeDropdown() {
  isOpen.value = false
}

/**
 * Handle PDF export
 */
async function handleExportPdf() {
  if (!props.targetElement) return
  closeDropdown()

  try {
    const title = props.targetElement.querySelector('h1')?.textContent || 'document'
    await exportToPdf(props.targetElement, title)
  } catch {
    // Error handled in composable
  }
}

/**
 * Handle HTML export
 */
async function handleExportHtml() {
  if (!props.targetElement) return
  closeDropdown()

  try {
    const title = props.targetElement.querySelector('h1')?.textContent || 'document'
    await exportToHtml(props.targetElement, title)
  } catch {
    // Error handled in composable
  }
}

/**
 * Handle click outside
 */
function handleClickOutside(event: MouseEvent) {
  const target = event.target as HTMLElement
  if (!target.closest('.export-dropdown')) {
    closeDropdown()
  }
}

/**
 * Handle escape key
 */
function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isOpen.value) {
    closeDropdown()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="export-dropdown">
    <button
      class="export-btn"
      :class="{ loading: isExporting }"
      @click="toggleDropdown"
      :aria-expanded="isOpen"
      aria-haspopup="true"
      :disabled="!targetElement || isExporting"
      :title="t('toolbar.export')"
    >
      <svg
        v-if="!isExporting"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
      <svg
        v-else
        class="spinner"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="12"></circle>
      </svg>
      <span>{{ t('toolbar.export') }}</span>
      <svg
        class="chevron"
        :class="{ open: isOpen }"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>

    <Transition name="dropdown">
      <div v-if="isOpen" class="dropdown-menu" role="menu">
        <button class="dropdown-item" role="menuitem" @click="handleExportPdf">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          <span>{{ t('toolbar.exportPdf') }}</span>
        </button>
        <button class="dropdown-item" role="menuitem" @click="handleExportHtml">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="16 18 22 12 16 6"></polyline>
            <polyline points="8 6 2 12 8 18"></polyline>
          </svg>
          <span>{{ t('toolbar.exportHtml') }}</span>
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.export-dropdown {
  position: relative;
}

.export-btn {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.625rem 0.75rem;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: var(--nav-text);
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.export-btn:hover:not(:disabled) {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
}

.export-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.export-btn.loading {
  pointer-events: none;
}

.chevron {
  transition: transform 0.2s ease;
}

.chevron.open {
  transform: rotate(180deg);
}

.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 0.25rem;
  min-width: 160px;
  background-color: var(--container-bg);
  border: 1px solid var(--nav-border);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 100;
  overflow: hidden;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.625rem 0.875rem;
  background: transparent;
  border: none;
  color: var(--nav-text);
  font-size: 0.875rem;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.dropdown-item:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
}

.dropdown-item svg {
  flex-shrink: 0;
  opacity: 0.7;
}

.dropdown-item:hover svg {
  opacity: 1;
}

/* Transition */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
