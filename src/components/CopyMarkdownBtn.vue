<script setup lang="ts">
/**
 * Copy Markdown Button Component
 *
 * Copy original markdown content to clipboard
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref } from 'vue'

defineProps<{
  /** Original markdown content */
  content: string
}>()

// Copy state
const isCopied = ref(false)

/**
 * Copy markdown to clipboard
 */
async function copyMarkdown(content: string) {
  try {
    await navigator.clipboard.writeText(content)
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2000)
  } catch (err) {
    console.error('[CopyMarkdown] Failed to copy:', err)
  }
}
</script>

<template>
  <button
    class="copy-md-btn"
    :class="{ copied: isCopied }"
    @click="copyMarkdown(content)"
    :title="isCopied ? '已复制!' : '复制原文'"
    :aria-label="isCopied ? '已复制原文' : '复制原文'"
  >
    <!-- Copy icon -->
    <svg
      v-if="!isCopied"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
    <!-- Check icon -->
    <svg
      v-else
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
    <span class="btn-text">{{ isCopied ? '已复制' : '复制原文' }}</span>
  </button>
</template>

<style scoped>
.copy-md-btn {
  position: fixed;
  bottom: 2rem;
  left: calc(260px + 2rem);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: var(--container-bg);
  border: 1px solid var(--nav-border);
  border-radius: 8px;
  color: var(--nav-text);
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.copy-md-btn:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
  transform: translateY(-2px);
}

.copy-md-btn.copied {
  background-color: #22c55e;
  border-color: #22c55e;
  color: #ffffff;
}

.copy-md-btn.copied:hover {
  background-color: #16a34a;
  border-color: #16a34a;
}

.btn-text {
  font-weight: 500;
}

/* Responsive - hide on mobile and when TOC is hidden */
@media (max-width: 1024px) {
  .copy-md-btn {
    left: auto;
    right: 2rem;
    bottom: 5rem;
  }
}

@media (max-width: 768px) {
  .copy-md-btn {
    display: none;
  }
}
</style>
