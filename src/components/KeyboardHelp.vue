<script setup lang="ts">
/**
 * Keyboard Help Component
 *
 * Display keyboard shortcuts help modal
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, onMounted, onUnmounted } from 'vue'

// Show/hide state
const isOpen = ref(false)

/**
 * Toggle help panel
 */
function toggle() {
  isOpen.value = !isOpen.value
}

/**
 * Close help panel
 */
function close() {
  isOpen.value = false
}

/**
 * Handle keyboard shortcut (?)
 */
function handleKeydown(event: KeyboardEvent) {
  // Open help: ? key (without input focus)
  if (event.key === '?' && !isInputFocused()) {
    event.preventDefault()
    toggle()
    return
  }

  // Close help: Escape or ?
  if ((event.key === 'Escape' || event.key === '?') && isOpen.value) {
    event.preventDefault()
    close()
  }
}

/**
 * Check if an input element is focused
 */
function isInputFocused(): boolean {
  const active = document.activeElement
  return active instanceof HTMLInputElement ||
         active instanceof HTMLTextAreaElement ||
         active instanceof HTMLSelectElement
}

// Keyboard shortcuts data
const shortcuts = [
  { keys: ['Ctrl', 'F'], description: '搜索文档' },
  { keys: ['Ctrl', '?'], description: '显示快捷键' },
  { keys: ['Esc'], description: '关闭弹窗/退出全屏' },
  { keys: ['Enter'], description: '下一个搜索结果' },
  { keys: ['Shift', 'Enter'], description: '上一个搜索结果' },
  { keys: ['F11'], description: '切换全屏' }
]

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <button
    class="keyboard-help-btn"
    @click="toggle"
    title="快捷键 (?)"
    aria-label="显示快捷键帮助"
  >
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
      <path d="M6 8h.01"></path>
      <path d="M10 8h.01"></path>
      <path d="M14 8h.01"></path>
      <path d="M18 8h.01"></path>
      <path d="M6 12h.01"></path>
      <path d="M18 12h.01"></path>
      <path d="M8 16h8"></path>
    </svg>
  </button>

  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="isOpen" class="keyboard-help-overlay" @click.self="close">
        <div class="keyboard-help-modal">
          <div class="keyboard-help-header">
            <h3>快捷键</h3>
            <button class="close-btn" @click="close" aria-label="关闭">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <div class="keyboard-help-content">
            <table class="shortcuts-table">
              <tbody>
                <tr v-for="(shortcut, index) in shortcuts" :key="index">
                  <td class="keys-cell">
                    <kbd v-for="(key, keyIndex) in shortcut.keys" :key="keyIndex">
                      {{ key }}
                    </kbd>
                  </td>
                  <td class="desc-cell">{{ shortcut.description }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="keyboard-help-footer">
            <span>按 <kbd>?</kbd> 或 <kbd>Esc</kbd> 关闭</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.keyboard-help-btn {
  position: fixed;
  top: 1.5rem;
  right: calc(1.5rem + 96px);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  background-color: var(--container-bg);
  border: 1px solid var(--nav-border);
  border-radius: 10px;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  z-index: 100;
}

.keyboard-help-btn:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
}

.keyboard-help-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.keyboard-help-modal {
  width: 100%;
  max-width: 420px;
  background-color: var(--container-bg);
  border-radius: 12px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  overflow: hidden;
}

.keyboard-help-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--nav-border);
}

.keyboard-help-header h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--page-text);
}

.close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: 6px;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s;
}

.close-btn:hover {
  background-color: var(--nav-border);
  color: var(--page-text);
}

.keyboard-help-content {
  padding: 1rem 1.25rem;
}

.shortcuts-table {
  width: 100%;
  border-collapse: collapse;
}

.shortcuts-table tr {
  border-bottom: 1px solid var(--border-light);
}

.shortcuts-table tr:last-child {
  border-bottom: none;
}

.keys-cell {
  padding: 0.625rem 0;
  white-space: nowrap;
}

.keys-cell kbd {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  margin-right: 0.25rem;
  background-color: var(--page-bg);
  border: 1px solid var(--nav-border);
  border-radius: 4px;
  font-size: 0.75rem;
  font-family: inherit;
  color: var(--page-text);
}

.desc-cell {
  padding: 0.625rem 0;
  padding-left: 1rem;
  color: var(--nav-text);
  font-size: 0.875rem;
}

.keyboard-help-footer {
  padding: 0.75rem 1.25rem;
  background-color: var(--page-bg);
  text-align: center;
  font-size: 0.8125rem;
  color: var(--nav-text);
}

.keyboard-help-footer kbd {
  display: inline-block;
  padding: 0.125rem 0.375rem;
  background-color: var(--container-bg);
  border: 1px solid var(--nav-border);
  border-radius: 4px;
  font-size: 0.75rem;
  font-family: inherit;
}

/* Modal transition */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}

.modal-fade-enter-active .keyboard-help-modal,
.modal-fade-leave-active .keyboard-help-modal {
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-from .keyboard-help-modal,
.modal-fade-leave-to .keyboard-help-modal {
  transform: scale(0.95);
  opacity: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .keyboard-help-btn {
    top: auto;
    bottom: 5rem;
    right: 1rem;
    display: none;
  }
}
</style>
