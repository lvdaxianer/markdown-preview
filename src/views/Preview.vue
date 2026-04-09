<script setup lang="ts">
/**
 * Preview View - Main document preview page
 *
 * Displays markdown document with loading, empty, and error states
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { computed, watch, ref, onMounted, onUnmounted } from 'vue'
import { useDocument } from '@/business/composables/useDocument'
import { useMarkdown } from '@/core/composables/useMarkdown'
import { useSearch } from '@/composables/useSearch'
import { useTypewriter } from '@/composables/useTypewriter'
import { useReadingPosition } from '@/composables/useReadingPosition'
import MarkdownRenderer from '@/core/components/MarkdownRenderer.vue'
import EmptyState from '@/components/EmptyState.vue'
import SkeletonScreen from '@/components/SkeletonScreen.vue'
import TocNav from '@/components/TocNav.vue'
import FontControls from '@/components/FontControls.vue'
import Toolbar from '@/components/Toolbar.vue'
import SearchHighlight from '@/components/SearchHighlight.vue'
import BackToTop from '@/components/BackToTop.vue'
import ReadingProgress from '@/components/ReadingProgress.vue'
import CopyMarkdownBtn from '@/components/CopyMarkdownBtn.vue'
import TouchGestures from '@/components/TouchGestures.vue'
import ImageZoom from '@/components/ImageZoom.vue'

// Document state
const { state, isLoading, isSuccess, isEmpty, isError } = useDocument()

// Markdown parser
const { parse } = useMarkdown()

// Search functionality
const {
  isSearchOpen,
  searchQuery,
  currentMatchIndex,
  matchCount,
  openSearch,
  closeSearch,
  highlightMatches,
  nextMatch,
  prevMatch
} = useSearch()

// Typewriter mode
const { isTypewriterMode, applyTypewriterMode } = useTypewriter()

// Reading position memory
const { setup: setupReadingPosition, cleanup: cleanupReadingPosition } = useReadingPosition()

// Container ref for scroll tracking
const articleRef = ref<HTMLElement | null>(null)

// Parsed HTML content
const renderedContent = computed(() => {
  if (state.value.content) {
    return parse(state.value.content)
  }
  return ''
})

// Error message for display
const errorMessage = computed(() => state.value.error || 'An error occurred')

// Watch for search query changes to highlight matches
watch(searchQuery, (newQuery) => {
  if (newQuery) {
    highlightMatches()
  }
})

// Watch for content changes to re-highlight
watch(renderedContent, () => {
  if (searchQuery.value) {
    highlightMatches()
  }
  // Re-apply typewriter mode when content changes
  if (isTypewriterMode.value) {
    setTimeout(applyTypewriterMode, 100)
  }
})

// Set up reading position tracking when success
onMounted(() => {
  if (articleRef.value) {
    setupReadingPosition(articleRef.value)
  }
})

// Clean up reading position tracking
onUnmounted(() => {
  if (articleRef.value) {
    cleanupReadingPosition(articleRef.value)
  }
})
</script>

<template>
  <div class="preview-wrapper">
    <ReadingProgress />
    <Toolbar />
    <TouchGestures />

    <!-- Loading State -->
    <div v-if="isLoading" class="preview-loading">
      <SkeletonScreen />
    </div>

    <!-- Success State - Markdown Content -->
    <div v-else-if="isSuccess" class="preview-layout" :class="{ 'fullscreen-mode': false }">
      <TocNav :html="renderedContent" />
      <div class="preview-container">
        <article ref="articleRef" class="markdown-article">
          <MarkdownRenderer :html="renderedContent" />
        </article>
      </div>
      <FontControls />
    </div>

    <!-- Empty State -->
    <div v-else-if="isEmpty" class="preview-empty">
      <EmptyState message="无详细的文档" />
    </div>

    <!-- Error State -->
    <div v-else-if="isError" class="preview-error">
      <EmptyState :message="errorMessage" />
    </div>

    <!-- Search Modal -->
    <SearchHighlight
      :is-open="isSearchOpen"
      :query="searchQuery"
      :current-index="currentMatchIndex"
      :total-count="matchCount"
      @update:query="searchQuery = $event"
      @close="closeSearch"
      @next="nextMatch"
      @prev="prevMatch"
    />

    <!-- Search Hint -->
    <div v-if="isSuccess && !isSearchOpen" class="search-hint-bar" @click="openSearch" title="搜索文档 (Ctrl+F)">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <span>搜索</span>
      <kbd>Ctrl+F</kbd>
    </div>

    <!-- Back to Top -->
    <BackToTop />

    <!-- Copy Markdown Button -->
    <CopyMarkdownBtn v-if="isSuccess && state.content" :content="state.content" />

    <!-- Image Zoom -->
    <ImageZoom />
  </div>
</template>

<style scoped>
.preview-wrapper {
  width: 100%;
  min-height: 100vh;
  background-color: var(--page-bg);
  background-image: radial-gradient(var(--dot-color) 1px, transparent 1px);
  background-size: 24px 24px;
  transition: background-color 0.3s ease;
}

.preview-loading,
.preview-content,
.preview-empty,
.preview-error {
  width: 100%;
  min-height: 100vh;
}

.preview-layout {
  display: flex;
  min-height: 100vh;
}

.preview-container {
  flex: 1;
  min-width: 0;
  background-color: var(--container-bg);
  box-shadow: -4px 0 24px var(--container-shadow);
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}

.preview-content {
  overflow-y: auto;
}

.markdown-article {
  background-color: transparent;
  padding: 2rem;
  max-width: 900px;
  transition: background-color 0.3s ease;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .preview-layout {
    flex-direction: column;
  }

  .preview-wrapper :deep(.toc-nav) {
    display: none;
  }
}

@media (max-width: 768px) {
  .preview-wrapper {
    background-image: none;
  }

  .preview-container {
    max-width: 100%;
    box-shadow: none;
  }

  .markdown-article {
    padding: 1rem;
  }

  .markdown-renderer {
    padding: 1.5rem;
    border-radius: 8px;
  }
}

@media (min-width: 769px) {
  .preview-content {
    padding: 0 2rem;
  }
}

/* Search hint bar */
.search-hint-bar {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: var(--container-bg);
  border: 1px solid var(--nav-border);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  color: var(--nav-text);
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 90;
}

.search-hint-bar:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
  transform: translateX(-50%) scale(1.02);
}

.search-hint-bar kbd {
  padding: 0.125rem 0.375rem;
  background-color: var(--page-bg);
  border: 1px solid var(--nav-border);
  border-radius: 4px;
  font-size: 0.75rem;
  font-family: inherit;
}

/* Fullscreen mode styles */
.fullscreen-mode .toc-nav {
  display: none;
}

.fullscreen-mode .preview-container {
  max-width: 800px;
  margin: 0 auto;
  box-shadow: none;
}

.fullscreen-mode .markdown-article {
  padding: 3rem;
}

.fullscreen-mode .font-controls,
.fullscreen-mode .theme-toggle {
  opacity: 0;
  pointer-events: none;
}

.fullscreen-mode .search-hint-bar {
  bottom: 1rem;
}
</style>
