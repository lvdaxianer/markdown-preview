<script setup lang="ts">
/**
 * Search Highlight Component
 *
 * In-page search modal with keyword highlighting
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { watch, nextTick } from 'vue'

const props = defineProps<{
  /** Whether search is open */
  isOpen: boolean
  /** Search query */
  query: string
  /** Current match index */
  currentIndex: number
  /** Total match count */
  totalCount: number
}>()

const emit = defineEmits<{
  /** Update query */
  'update:query': [value: string]
  /** Close search */
  close: []
  /** Navigate to next */
  next: []
  /** Navigate to previous */
  prev: []
}>()

/**
 * Handle input change
 */
function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:query', target.value)
}

/**
 * Handle keyboard in input
 */
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    if (event.shiftKey) {
      emit('prev')
    } else {
      emit('next')
    }
  }
}

/**
 * Focus input when modal opens
 */
watch(() => props.isOpen, async (isOpen) => {
  if (isOpen) {
    await nextTick()
    const input = document.querySelector('.search-input') as HTMLInputElement
    input?.focus()
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="search-fade">
      <div v-if="isOpen" class="search-overlay" @click.self="emit('close')">
        <div class="search-modal">
          <div class="search-header">
            <div class="search-input-wrapper">
              <svg
                class="search-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                class="search-input"
                :value="query"
                @input="onInput"
                @keydown="onKeydown"
                placeholder="搜索文档内容..."
                autocomplete="off"
                aria-label="搜索文档内容"
                role="searchbox"
              />
              <button
                v-if="query"
                class="search-clear"
                @click="emit('update:query', '')"
                title="清除"
                aria-label="清除搜索内容"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <button class="search-close" @click="emit('close')" title="关闭 (Esc)" aria-label="关闭搜索">
              <span>ESC</span>
            </button>
          </div>

          <div v-if="query" class="search-results">
            <span class="search-count">
              <template v-if="totalCount > 0">
                {{ currentIndex }} / {{ totalCount }}
              </template>
              <template v-else>
                无匹配
              </template>
            </span>
            <div class="search-nav">
              <button
                class="search-nav-btn"
                @click="emit('prev')"
                :disabled="totalCount === 0"
                title="上一个 (Shift+Enter)"
                aria-label="上一个搜索结果"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="18 15 12 9 6 15"></polyline>
                </svg>
              </button>
              <button
                class="search-nav-btn"
                @click="emit('next')"
                :disabled="totalCount === 0"
                title="下一个 (Enter)"
                aria-label="下一个搜索结果"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
            </div>
          </div>

          <div v-if="!query" class="search-hint">
            <span>输入关键词搜索</span>
            <span class="search-shortcut">
              <kbd>Enter</kbd> 下一个
              <kbd>Shift</kbd>+<kbd>Enter</kbd> 上一个
            </span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.search-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 15vh;
  z-index: 1000;
}

.search-modal {
  width: 100%;
  max-width: 560px;
  background-color: var(--container-bg, #ffffff);
  border-radius: 12px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  overflow: hidden;
}

.search-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  border-bottom: 1px solid var(--nav-border, #e5e7eb);
}

.search-input-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--page-bg, #f9fafb);
  border-radius: 8px;
  padding: 0 0.75rem;
}

.search-icon {
  color: var(--nav-text, #6b7280);
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 1rem;
  color: var(--page-text, #374151);
  padding: 0.75rem 0;
  outline: none;
}

.search-input::placeholder {
  color: var(--nav-text, #9ca3af);
}

.search-clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  color: var(--nav-text, #6b7280);
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s;
}

.search-clear:hover {
  background-color: var(--nav-border, #e5e7eb);
  color: var(--page-text, #374151);
}

.search-close {
  padding: 0.375rem 0.625rem;
  border: 1px solid var(--nav-border, #e5e7eb);
  background: transparent;
  color: var(--nav-text, #6b7280);
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.search-close:hover {
  background-color: var(--nav-border, #e5e7eb);
  color: var(--page-text, #374151);
}

.search-results {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  background-color: var(--page-bg, #f9fafb);
}

.search-count {
  font-size: 0.875rem;
  color: var(--nav-text, #6b7280);
}

.search-nav {
  display: flex;
  gap: 0.25rem;
}

.search-nav-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--nav-border, #e5e7eb);
  background: var(--container-bg, #ffffff);
  color: var(--nav-text, #6b7280);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.search-nav-btn:hover:not(:disabled) {
  background-color: var(--nav-border, #e5e7eb);
  color: var(--page-text, #374151);
}

.search-nav-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.search-hint {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  color: var(--nav-text, #9ca3af);
}

.search-shortcut {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.search-shortcut kbd {
  display: inline-block;
  padding: 0.125rem 0.375rem;
  background-color: var(--page-bg, #f3f4f6);
  border: 1px solid var(--nav-border, #e5e7eb);
  border-radius: 4px;
  font-size: 0.75rem;
  font-family: inherit;
}

/* Transition */
.search-fade-enter-active,
.search-fade-leave-active {
  transition: opacity 0.2s ease;
}

.search-fade-enter-active .search-modal,
.search-fade-leave-active .search-modal {
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.search-fade-enter-from,
.search-fade-leave-to {
  opacity: 0;
}

.search-fade-enter-from .search-modal,
.search-fade-leave-to .search-modal {
  transform: scale(0.95) translateY(-10px);
  opacity: 0;
}
</style>
