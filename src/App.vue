<script setup lang="ts">
/**
 * App Root Component
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { onMounted } from 'vue'
import Preview from './views/Preview.vue'

// Apply saved theme on mount
onMounted(() => {
  const saved = localStorage.getItem('markdown-theme')
  if (saved === 'dark') {
    document.body.classList.add('dark')
  }
})
</script>

<template>
  <Preview />
</template>

<style>
html, body, #app {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
}

/* CSS Variables for theming - Refined White */
:root {
  --page-bg: #f1f5f9;
  --container-bg: #ffffff;
  --container-shadow: rgba(0, 0, 0, 0.06);
  --dot-color: #e2e8f0;
  --nav-bg: #ffffff;
  --nav-border: #e5e7eb;
  --nav-text: #6b7280;
  --nav-link: #4b5563;
  --nav-link-hover-bg: #f9fafb;
  --nav-link-hover-text: #111827;
  --nav-link-active-bg: #eef2ff;
  --nav-link-active-text: #4f46e5;
  --nav-accent: #6366f1;
  --page-text: #374151;
}

body.dark {
  --page-bg: #0f172a;
  --container-bg: #1e293b;
  --container-shadow: none;
  --dot-color: #334155;
  --nav-bg: #1e293b;
  --nav-border: #374151;
  --nav-text: #9ca3af;
  --nav-link: #d1d5db;
  --nav-link-hover-bg: #374151;
  --nav-link-hover-text: #f9fafb;
  --nav-link-active-bg: rgba(99, 102, 241, 0.15);
  --nav-link-active-text: #818cf8;
  --nav-accent: #6366f1;
  --page-text: #e5e7eb;
}

body {
  background-color: var(--page-bg);
  color: var(--page-text);
}

/* TOC scrollbar styling */
.toc-nav::-webkit-scrollbar {
  width: 4px;
}

.toc-nav::-webkit-scrollbar-track {
  background: transparent;
}

.toc-nav::-webkit-scrollbar-thumb {
  background-color: var(--nav-border);
  border-radius: 2px;
}

.toc-nav::-webkit-scrollbar-thumb:hover {
  background-color: var(--nav-text);
}
</style>
