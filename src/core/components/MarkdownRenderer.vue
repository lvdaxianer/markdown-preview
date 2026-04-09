<script setup lang="ts">
/**
 * Markdown Renderer Component
 *
 * Renders markdown content as HTML with syntax highlighting
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { useCopyCode } from '@/core/composables/useCopyCode'
import { useCopyTable } from '@/core/composables/useCopyTable'
import { useCodeLanguageSwitch } from '@/composables/useCodeLanguageSwitch'

defineProps<{
  /** HTML content to render */
  html: string
}>()

// Initialize copy code functionality
useCopyCode()

// Initialize table copy functionality
useCopyTable()

// Initialize language switch functionality
useCodeLanguageSwitch()
</script>

<template>
  <div class="markdown-renderer" v-html="html"></div>
</template>

<style scoped>
.markdown-renderer {
  width: 100%;
  height: 100%;
  overflow-y: auto;
}
</style>
