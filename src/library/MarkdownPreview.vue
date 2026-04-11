<script setup lang="ts">
/**
 * Markdown Preview Component (Library Version)
 *
 * Simplified preview component for UMD/ESM library usage
 * Does not require router - accepts content directly as prop
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { ref, computed, watch, onMounted } from 'vue'
import { useMarkdown } from '@/core/composables/useMarkdown'
import MarkdownRenderer from '@/core/components/MarkdownRenderer.vue'

const props = defineProps<{
  /** Markdown content to render */
  content: string
  /** Initial theme: light | dark | system */
  initialTheme?: 'light' | 'dark' | 'system'
}>()

// Markdown parser
const { parse } = useMarkdown()

// Computed HTML content
const renderedContent = computed(() => {
  if (props.content) {
    return parse(props.content)
  }
  return ''
})

// Theme management
const currentTheme = ref<'light' | 'dark'>(
  props.initialTheme === 'dark' ? 'dark' : 'light'
)

/**
 * Apply theme to document body
 */
function applyTheme(theme: 'light' | 'dark') {
  if (theme === 'dark') {
    document.body.classList.add('dark')
  } else {
    document.body.classList.remove('dark')
  }
}

/**
 * Initialize theme
 */
onMounted(() => {
  if (props.initialTheme === 'system') {
    // Follow system preference
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    currentTheme.value = isDark ? 'dark' : 'light'
  } else if (props.initialTheme === 'dark') {
    currentTheme.value = 'dark'
  } else {
    currentTheme.value = 'light'
  }
  applyTheme(currentTheme.value)

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (props.initialTheme === 'system') {
      currentTheme.value = e.matches ? 'dark' : 'light'
      applyTheme(currentTheme.value)
    }
  })
})

// Watch for content changes
watch(() => props.content, () => {
  // Re-apply theme after content change
  applyTheme(currentTheme.value)
})
</script>

<template>
  <div class="md-preview-wrapper">
    <div class="md-preview-container">
      <article class="markdown-article">
        <MarkdownRenderer :html="renderedContent" />
      </article>
    </div>
  </div>
</template>

<style scoped>
.md-preview-wrapper {
  width: 100%;
  min-height: 100vh;
  background-color: var(--page-bg);
  background-image: radial-gradient(var(--dot-color) 1px, transparent 1px);
  background-size: 24px 24px;
  transition: background-color 0.3s ease;
}

.md-preview-container {
  flex: 1;
  min-width: 0;
  background-color: var(--container-bg);
  box-shadow: -4px 0 24px var(--container-shadow);
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}

.markdown-article {
  background-color: transparent;
  padding: 2rem;
  max-width: 900px;
  transition: background-color 0.3s ease;
}
</style>
