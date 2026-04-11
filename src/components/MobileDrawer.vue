<script setup lang="ts">
/**
 * Mobile Drawer Component
 *
 * Slide-in drawer for mobile TOC navigation
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { ref, computed, watch } from 'vue'
import type { TocItem } from '@/core/types/markdown'

const props = defineProps<{
  /** Whether the drawer is open */
  isOpen: boolean
  /** HTML content to extract headings from */
  html: string
}>()

const emit = defineEmits<{
  /** Close the drawer */
  close: []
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

/**
 * Scroll to heading and close drawer
 */
function scrollToHeading(id: string) {
  let element = document.getElementById(id)

  if (!element) {
    const headings = document.querySelectorAll('.markdown-renderer h1, .markdown-renderer h2, .markdown-renderer h3, .markdown-renderer h4, .markdown-renderer h5, .markdown-renderer h6')
    for (const heading of headings) {
      if (heading.textContent === id) {
        if (!heading.id) {
          heading.id = id
        }
        element = heading as HTMLElement
        break
      }
    }
  }

  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeId.value = id
  }

  emit('close')
}

/**
 * Handle backdrop click
 */
function handleBackdropClick() {
  emit('close')
}

/**
 * Handle escape key
 */
function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.isOpen) {
    emit('close')
  }
}

// Setup keyboard listener
watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    document.addEventListener('keydown', handleKeydown)
    document.body.style.overflow = 'hidden'
  } else {
    document.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition name="fade">
      <div
        v-if="isOpen"
        class="drawer-backdrop"
        @click="handleBackdropClick"
        aria-hidden="true"
      />
    </Transition>

    <!-- Drawer -->
    <Transition name="slide">
      <nav
        v-if="isOpen"
        class="mobile-drawer"
        aria-label="移动端目录导航"
      >
        <!-- Header -->
        <div class="drawer-header">
          <div class="drawer-title">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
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
          <button
            class="drawer-close"
            @click="emit('close')"
            aria-label="关闭目录"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <!-- TOC Content -->
        <div class="drawer-content">
          <ul v-if="toc.length > 0" class="drawer-toc-list">
            <template v-for="item in toc" :key="item.id">
              <li class="drawer-toc-item">
                <a
                  :href="`#${item.id}`"
                  :class="['drawer-toc-link', { active: activeId === item.id }]"
                  @click.prevent="scrollToHeading(item.id)"
                >
                  {{ item.text }}
                </a>
                <ul v-if="item.children.length > 0" class="drawer-toc-sublist">
                  <li v-for="child in item.children" :key="child.id" class="drawer-toc-item">
                    <a
                      :href="`#${child.id}`"
                      :class="['drawer-toc-link', 'drawer-toc-link-sub', { active: activeId === child.id }]"
                      @click.prevent="scrollToHeading(child.id)"
                    >
                      {{ child.text }}
                    </a>
                  </li>
                </ul>
              </li>
            </template>
          </ul>
          <p v-else class="drawer-empty">暂无目录</p>
        </div>
      </nav>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 200;
}

.mobile-drawer {
  position: fixed;
  top: 0;
  left: 0;
  width: 280px;
  max-width: 85vw;
  height: 100vh;
  background-color: var(--nav-bg);
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.15);
  z-index: 201;
  display: flex;
  flex-direction: column;
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--nav-border);
  flex-shrink: 0;
}

.drawer-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: var(--page-text);
}

.drawer-title svg {
  color: var(--nav-accent);
}

.drawer-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: var(--nav-text);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.drawer-close:hover {
  background-color: var(--nav-link-hover-bg);
}

.drawer-content {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 0;
}

.drawer-toc-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.drawer-toc-sublist {
  list-style: none;
  margin: 0;
  padding: 0;
}

.drawer-toc-link {
  display: block;
  padding: 0.625rem 1.25rem;
  font-size: 0.9375rem;
  color: var(--nav-link);
  text-decoration: none;
  transition: all 0.2s ease;
}

.drawer-toc-link:hover {
  color: var(--nav-link-hover-text);
  background-color: var(--nav-link-hover-bg);
}

.drawer-toc-link-sub {
  padding-left: 2rem;
  font-size: 0.875rem;
}

.drawer-toc-link.active {
  color: var(--nav-link-active-text);
  background-color: var(--nav-link-active-bg);
  font-weight: 500;
  border-left: 2px solid var(--nav-accent);
}

.drawer-empty {
  padding: 1.25rem;
  font-size: 0.875rem;
  color: var(--nav-text);
  opacity: 0.6;
  font-style: italic;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}
</style>
