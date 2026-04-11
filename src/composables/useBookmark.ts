/**
 * Composable for bookmark and heading navigation functionality
 *
 * Features: URL hash tracking, direct navigation to headings, copy heading link
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Bookmark state and operations
 */
export function useBookmark() {
  // Current active heading ID
  const activeHeadingId = ref<string>('')

  /**
   * Extract heading ID from URL hash
   */
  function getHeadingIdFromHash(): string {
    const hash = window.location.hash
    if (hash && hash.startsWith('#')) {
      return hash.slice(1)
    }
    return ''
  }

  /**
   * Update URL hash without scrolling
   */
  function updateHash(headingId: string) {
    if (!headingId) {
      history.replaceState(null, '', window.location.pathname)
      return
    }

    const newUrl = `${window.location.pathname}#${headingId}`
    history.replaceState(null, '', newUrl)
  }

  /**
   * Navigate to a heading by ID
   */
  function navigateToHeading(headingId: string) {
    let element = document.getElementById(headingId)

    if (!element) {
      // Try with toc-heading prefix
      const headings = document.querySelectorAll('.markdown-renderer h1, .markdown-renderer h2, .markdown-renderer h3, .markdown-renderer h4, .markdown-renderer h5, .markdown-renderer h6')
      for (const heading of headings) {
        if (heading.textContent === headingId || heading.id === headingId) {
          element = heading as HTMLElement
          break
        }
      }
    }

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      activeHeadingId.value = headingId
      updateHash(headingId)
    }
  }

  /**
   * Copy link to heading
   */
  function copyHeadingLink(headingId: string) {
    const url = new URL(window.location.href)
    url.hash = headingId

    navigator.clipboard.writeText(url.toString()).then(() => {
      // Could show a toast notification here
      console.log('[书签] 已复制链接:', url.toString())
    })
  }

  /**
   * Setup intersection observer for active heading tracking
   */
  function setupObserver() {
    const headingIds: string[] = []
    const headings = document.querySelectorAll('.markdown-renderer h1, .markdown-renderer h2, .markdown-renderer h3, .markdown-renderer h4, .markdown-renderer h5, .markdown-renderer h6')

    headings.forEach((heading, index) => {
      // Assign ID if missing
      if (!heading.id) {
        heading.id = `toc-heading-${index}`
      }
      headingIds.push(heading.id)
    })

    // Update active heading on scroll
    function updateActiveHeading() {
      const viewportTop = window.scrollY + 150 // Offset for header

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

      if (currentId && currentId !== activeHeadingId.value) {
        activeHeadingId.value = currentId
        updateHash(currentId)
      }
    }

    window.addEventListener('scroll', updateActiveHeading, { passive: true })
    updateActiveHeading()

    return () => {
      window.removeEventListener('scroll', updateActiveHeading)
    }
  }

  /**
   * Handle initial hash navigation
   */
  function handleInitialHash() {
    const headingId = getHeadingIdFromHash()
    if (headingId) {
      // Wait for content to render
      setTimeout(() => {
        navigateToHeading(headingId)
      }, 500)
    }
  }

  /**
   * Handle hashchange event
   */
  function handleHashChange() {
    const headingId = getHeadingIdFromHash()
    if (headingId) {
      navigateToHeading(headingId)
    }
  }

  let cleanupObserver: (() => void) | null = null

  onMounted(() => {
    // Handle initial hash
    handleInitialHash()

    // Setup scroll observer
    cleanupObserver = setupObserver()

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange)
  })

  onUnmounted(() => {
    if (cleanupObserver) {
      cleanupObserver()
    }
    window.removeEventListener('hashchange', handleHashChange)
  })

  return {
    activeHeadingId,
    navigateToHeading,
    copyHeadingLink,
    getHeadingIdFromHash
  }
}
