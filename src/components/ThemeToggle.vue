<script setup lang="ts">
/**
 * Theme Toggle Component
 *
 * Switch between light, dark, and system themes
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

/**
 * Theme mode enum
 */
type ThemeMode = 'light' | 'dark' | 'system'

// Theme state
const themeMode = ref<ThemeMode>('system')

/**
 * Computed current effective theme (considering system preference)
 */
const effectiveTheme = computed(() => {
  if (themeMode.value === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return themeMode.value
})

/**
 * Check if currently in dark mode
 */
const isDark = computed(() => effectiveTheme.value === 'dark')

/**
 * Set theme mode
 */
function setTheme(mode: ThemeMode) {
  themeMode.value = mode
  applyTheme()
  localStorage.setItem('markdown-theme-mode', mode)
}

/**
 * Toggle between light and dark (when not in system mode)
 */
function toggleTheme() {
  if (themeMode.value === 'system') {
    // If system, switch to light/dark based on current effective
    setTheme(effectiveTheme.value === 'dark' ? 'light' : 'dark')
  } else {
    setTheme(themeMode.value === 'dark' ? 'light' : 'dark')
  }
}

/**
 * Apply theme to document
 */
function applyTheme() {
  const isDarkMode = effectiveTheme.value === 'dark'
  if (isDarkMode) {
    document.body.classList.add('dark')
  } else {
    document.body.classList.remove('dark')
  }
  // Also set color-scheme for native elements
  document.documentElement.style.colorScheme = effectiveTheme.value
}

/**
 * Handle system theme change
 */
function handleSystemChange() {
  if (themeMode.value === 'system') {
    applyTheme()
  }
}

// Listen for system theme changes
onMounted(() => {
  // Load saved theme mode
  const saved = localStorage.getItem('markdown-theme-mode') as ThemeMode | null
  if (saved && ['light', 'dark', 'system'].includes(saved)) {
    themeMode.value = saved
  } else {
    // Default to system
    themeMode.value = 'system'
  }
  applyTheme()

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', handleSystemChange)
})

onUnmounted(() => {
  window.matchMedia('(prefers-color-scheme: dark)').removeEventListener('change', handleSystemChange)
})

defineExpose({
  toggleTheme,
  setTheme
})
</script>

<template>
  <div class="theme-toggle-wrapper">
    <button
      class="theme-toggle"
      @click="toggleTheme"
      :title="isDark ? t('theme.light') : t('theme.dark')"
      :aria-label="t('theme.light') + ' / ' + t('theme.dark') + ' / ' + t('theme.system')"
    >
      <!-- Sun icon (shown in dark mode) -->
      <svg
        v-if="isDark"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
      <!-- Moon icon (shown in light mode) -->
      <svg
        v-else
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
      <span class="btn-label">
        {{ themeMode === 'system' ? t('theme.system') : isDark ? t('theme.light') : t('theme.dark') }}
      </span>
    </button>

    <!-- Theme mode dropdown -->
    <div class="theme-dropdown">
      <button
        class="dropdown-item"
        :class="{ active: themeMode === 'light' }"
        @click="setTheme('light')"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
        <span>{{ t('theme.light') }}</span>
      </button>
      <button
        class="dropdown-item"
        :class="{ active: themeMode === 'dark' }"
        @click="setTheme('dark')"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
        <span>{{ t('theme.dark') }}</span>
      </button>
      <button
        class="dropdown-item"
        :class="{ active: themeMode === 'system' }"
        @click="setTheme('system')"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
        <span>{{ t('theme.system') }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.theme-toggle-wrapper {
  position: relative;
}

.theme-toggle {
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

.theme-toggle:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
}

.btn-label {
  font-size: 0.8125rem;
  font-weight: 500;
}

/* Dropdown */
.theme-dropdown {
  display: none;
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 0.25rem;
  min-width: 140px;
  background-color: var(--container-bg);
  border: 1px solid var(--nav-border);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 100;
  overflow: hidden;
}

.theme-toggle-wrapper:hover .theme-dropdown,
.theme-toggle:focus + .theme-dropdown,
.theme-dropdown:hover {
  display: block;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.5rem 0.75rem;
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

.dropdown-item.active {
  color: var(--nav-link-active-text);
  background-color: var(--nav-link-active-bg);
}

.dropdown-item svg {
  flex-shrink: 0;
  opacity: 0.7;
}

.dropdown-item.active svg {
  opacity: 1;
}
</style>
