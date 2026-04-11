<script setup lang="ts">
/**
 * Language Switch Component
 *
 * Dropdown for switching between languages
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { availableLocales, setLocale, type LocaleCode } from '@/i18n'

const { locale } = useI18n()

const isOpen = ref(false)

// Current locale value for template use
const currentLocale = computed(() => locale.value)

/**
 * Toggle dropdown
 */
function toggleDropdown() {
  isOpen.value = !isOpen.value
}

/**
 * Select locale
 */
function selectLocale(code: LocaleCode) {
  setLocale(code)
  isOpen.value = false
}

/**
 * Get current locale name
 */
function getCurrentLocaleName() {
  const current = availableLocales.find(l => l.code === locale.value)
  return current?.name || '中文'
}

/**
 * Close dropdown on outside click
 */
function handleClickOutside(event: MouseEvent) {
  const target = event.target as HTMLElement
  if (!target.closest('.language-switch')) {
    isOpen.value = false
  }
}

/**
 * Handle document click for outside detection
 */
function handleDocumentClick(event: MouseEvent) {
  handleClickOutside(event)
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
})

onUnmounted(() => {
  document.removeEventListener('click', handleDocumentClick)
})
</script>

<template>
  <div class="language-switch">
    <button
      class="language-btn"
      :class="{ active: isOpen }"
      @click="toggleDropdown"
      :title="$t('toolbar.language')"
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
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
      <span class="locale-name">{{ getCurrentLocaleName() }}</span>
    </button>

    <Transition name="dropdown">
      <div v-if="isOpen" class="dropdown-menu">
        <button
          v-for="loc in availableLocales"
          :key="loc.code"
          class="dropdown-item"
          :class="{ active: currentLocale === loc.code }"
          @click="selectLocale(loc.code)"
        >
          <span class="locale-code">{{ loc.code }}</span>
          <span class="locale-label">{{ loc.name }}</span>
          <svg
            v-if="currentLocale === loc.code"
            class="check-icon"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.language-switch {
  position: relative;
}

.language-btn {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.5rem;
  background: transparent;
  border: 1px solid var(--nav-border);
  border-radius: 6px;
  color: var(--nav-text);
  font-size: 0.8125rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.language-btn:hover {
  background-color: var(--nav-link-hover-bg);
  border-color: var(--nav-link-hover-text);
}

.language-btn.active {
  background-color: var(--nav-link-hover-bg);
}

.locale-name {
  font-weight: 500;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  min-width: 140px;
  background-color: var(--container-bg);
  border: 1px solid var(--nav-border);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  z-index: 1000;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.5rem 0.75rem;
  background: transparent;
  border: none;
  font-size: 0.8125rem;
  color: var(--nav-text);
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.dropdown-item:hover {
  background-color: var(--nav-link-hover-bg);
}

.dropdown-item.active {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-active-text);
}

.locale-code {
  font-family: monospace;
  font-size: 0.75rem;
  opacity: 0.7;
}

.locale-label {
  flex: 1;
  text-align: left;
}

.check-icon {
  color: var(--nav-link-active-text);
}

/* Dropdown transition */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.15s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

/* Mobile adjustments */
@media (max-width: 768px) {
  .locale-name {
    display: none;
  }

  .dropdown-menu {
    right: -4px;
  }
}
</style>
