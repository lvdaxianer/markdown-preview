<script setup lang="ts">
/**
 * Table of Contents Navigation Component
 *
 * Displays document headings as a navigable sidebar
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import type { TocItem } from '@/types'

const props = defineProps<{
  /** HTML content to extract headings from */
  html: string
}>()

// Active heading ID
const activeId = ref<string>('')

/**
 * Extract headings from HTML content
 */
function extractHeadings(html: string): TocItem[] {
  const tempDiv = document.createElement('div')
  tempDiv.innerHTML = html
  const headings = tempDiv.querySelectorAll('h1, h2, h3, h4, h5, h6')

  const toc: TocItem[] = []

  headings.forEach((heading, index) => {
    const text = heading.textContent || ''
    const level = parseInt(heading.tagName.charAt(1), 10)

    // Try to get existing ID, or generate one
    let id = heading.id
    if (!id || id.trim() === '') {
      id = `toc-heading-${index}`
    }

    toc.push({
      id,
      text,
      level,
      children: []
    })
  })

  return toc
}

/**
 * Build nested TOC from flat heading list
 */
function buildNestedToc(headings: TocItem[]): TocItem[] {
  const result: TocItem[] = []
  const stack: TocItem[] = []

  headings.forEach((heading) => {
    const item: TocItem = { ...heading, children: [] }

    // Pop items from stack that are at same or higher level
    while (stack.length > 0 && stack[stack.length - 1].level >= item.level) {
      stack.pop()
    }

    if (stack.length === 0) {
      result.push(item)
    } else {
      stack[stack.length - 1].children.push(item)
    }

    stack.push(item)
  })

  return result
}

// Computed nested TOC
const toc = computed(() => {
  const headings = extractHeadings(props.html)
  return buildNestedToc(headings)
})

// Intersection Observer for active section
let observer: IntersectionObserver | null = null

function setupObserver() {
  if (observer) {
    observer.disconnect()
  }

  // Get all heading IDs in order, inject IDs if missing
  const headingIds: string[] = []
  const headings = document.querySelectorAll('.markdown-renderer h1, .markdown-renderer h2, .markdown-renderer h3, .markdown-renderer h4, .markdown-renderer h5, .markdown-renderer h6')

  headings.forEach((heading, index) => {
    if (!heading.id) {
      heading.id = `toc-heading-${index}`
    }
    headingIds.push(heading.id)
  })

  function updateActiveId() {
    // Find the first heading that is visible in the viewport
    const viewportTop = window.scrollY + 100 // 100px from top

    let currentId = ''
    for (const id of headingIds) {
      const element = document.getElementById(id)
      if (element) {
        const rect = element.getBoundingClientRect()
        const elementTop = rect.top + window.scrollY
        if (elementTop <= viewportTop) {
          currentId = id
        } else {
          break
        }
      }
    }

    if (currentId && currentId !== activeId.value) {
      activeId.value = currentId
    }
  }

  // Use scroll event with passive flag for better performance
  window.addEventListener('scroll', updateActiveId, { passive: true })
  updateActiveId() // Initial call

  // Store cleanup function
  observer = {
    disconnect: () => {
      window.removeEventListener('scroll', updateActiveId)
    }
  } as IntersectionObserver
}

function scrollToHeading(id: string) {
  let element = document.getElementById(id)

  // If not found by ID, find by text content
  if (!element) {
    const tocItem = findTocItemById(id)
    if (tocItem) {
      const headings = document.querySelectorAll('.markdown-renderer h1, .markdown-renderer h2, .markdown-renderer h3, .markdown-renderer h4, .markdown-renderer h5, .markdown-renderer h6')
      for (const heading of headings) {
        if (heading.textContent === tocItem.text) {
          // Assign ID to heading if missing
          if (!heading.id) {
            heading.id = id
          }
          element = heading as HTMLElement
          break
        }
      }
    }
  }

  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeId.value = id
  }
}

/**
 * Find TOC item by ID or text
 */
function findTocItemById(id: string): { id: string; text: string; level: number } | null {
  function search(items: typeof toc.value): { id: string; text: string; level: number } | null {
    for (const item of items) {
      if (item.id === id || item.text === id) {
        return item
      }
      if (item.children.length > 0) {
        const found = search(item.children)
        if (found) return found
      }
    }
    return null
  }
  return search(toc.value)
}

// Watch for HTML changes
watch(
  () => props.html,
  () => {
    setTimeout(setupObserver, 100)
  }
)

onMounted(() => {
  setTimeout(setupObserver, 100)
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
})
</script>

<template>
  <nav class="toc-nav" aria-label="Table of contents">
    <!-- Logo -->
    <div class="toc-logo">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="32" height="32" rx="4" fill="#3b82f6"/>
        <text x="16" y="22" font-family="Arial" font-size="18" font-weight="bold" fill="white" text-anchor="middle">M</text>
      </svg>
      <span class="logo-text">MD Preview</span>
    </div>

    <div class="toc-header">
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
        <line x1="8" y1="6" x2="21" y2="6"></line>
        <line x1="8" y1="12" x2="21" y2="12"></line>
        <line x1="8" y1="18" x2="21" y2="18"></line>
        <line x1="3" y1="6" x2="3.01" y2="6"></line>
        <line x1="3" y1="12" x2="3.01" y2="12"></line>
        <line x1="3" y1="18" x2="3.01" y2="18"></line>
      </svg>
      <span>目录</span>
    </div>
    <ul class="toc-list" v-if="toc.length > 0">
      <template v-for="item in toc" :key="item.id">
        <li class="toc-item">
          <a
            :href="`#${item.id}`"
            :class="['toc-link', { active: activeId === item.id }]"
            @click.prevent="scrollToHeading(item.id)"
          >
            {{ item.text }}
          </a>
          <ul v-if="item.children.length > 0" class="toc-sublist">
            <li v-for="child in item.children" :key="child.id" class="toc-item">
              <a
                :href="`#${child.id}`"
                :class="['toc-link', 'toc-link-sub', { active: activeId === child.id }]"
                @click.prevent="scrollToHeading(child.id)"
              >
                {{ child.text }}
              </a>
            </li>
          </ul>
        </li>
      </template>
    </ul>
    <p v-else class="toc-empty">暂无目录</p>
  </nav>
</template>

<style scoped>
.toc-nav {
  width: 260px;
  background-color: var(--nav-bg);
  border-right: 1px solid var(--nav-border);
  padding: 1.5rem 0;
  height: 100vh;
  position: sticky;
  top: 0;
  overflow-y: auto;
  flex-shrink: 0;
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Logo styles */
.toc-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  margin-bottom: 0.5rem;
  border-bottom: 1px solid var(--nav-border);
}

.toc-logo svg {
  flex-shrink: 0;
}

.logo-text {
  font-size: 1rem;
  font-weight: 700;
  color: var(--page-text);
  letter-spacing: -0.02em;
}

.toc-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 1.25rem;
  margin-bottom: 1rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--nav-text);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.toc-header svg {
  color: var(--nav-accent);
  opacity: 0.8;
}

.toc-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.toc-sublist {
  list-style: none;
  margin: 0;
  padding: 0;
}

.toc-item {
  margin: 0;
}

.toc-link {
  display: block;
  padding: 0.5rem 1.25rem;
  font-size: 0.875rem;
  color: var(--nav-link);
  text-decoration: none;
  border-left: 2px solid transparent;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
}

.toc-link::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 0;
  background-color: var(--nav-accent);
  transition: width 0.2s ease;
}

.toc-link:hover {
  color: var(--nav-link-hover-text);
  background-color: var(--nav-link-hover-bg);
}

.toc-link-sub {
  padding-left: 2rem;
  font-size: 0.8125rem;
}

.toc-link.active {
  color: var(--nav-link-active-text);
  background-color: var(--nav-link-active-bg);
  font-weight: 500;
  border-left-color: var(--nav-accent);
}

.toc-link.active::before {
  width: 0;
}

.toc-empty {
  padding: 0 1.25rem;
  font-size: 0.875rem;
  color: var(--nav-text);
  opacity: 0.6;
  font-style: italic;
}
</style>
