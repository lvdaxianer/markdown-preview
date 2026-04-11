/**
 * Composable for search and highlight functionality
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, onMounted, onUnmounted, nextTick } from 'vue'

/**
 * Performance threshold for batch processing
 * Documents with more than this many text nodes will use batched processing
 */
const BATCH_SIZE = 50

/**
 * Search state and operations
 */
export function useSearch() {
  // Search state
  const isSearchOpen = ref(false)
  const searchQuery = ref('')
  const currentMatchIndex = ref(0)
  const matchCount = ref(0)

  // All match elements
  let matchElements: HTMLElement[] = []

  /**
   * Open search modal
   */
  async function openSearch() {
    isSearchOpen.value = true
    searchQuery.value = ''
    currentMatchIndex.value = 0
    matchCount.value = 0
    // Wait for DOM update then clear
    await nextTick()
    clearHighlights()
  }

  /**
   * Close search modal
   */
  function closeSearch() {
    isSearchOpen.value = false
    searchQuery.value = ''
    currentMatchIndex.value = 0
    matchCount.value = 0
    clearHighlights()
  }

  /**
   * Clear all search highlights
   */
  function clearHighlights() {
    const container = document.querySelector('.markdown-renderer')
    if (!container) return

    // Remove all highlight spans
    const highlights = container.querySelectorAll('.search-highlight')
    highlights.forEach((el) => {
      const parent = el.parentNode
      if (parent) {
        parent.replaceChild(document.createTextNode(el.textContent || ''), el)
        parent.normalize()
      }
    })
  }

  /**
   * Escape regex special characters
   */
  function escapeRegex(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }

  /**
   * Process a batch of text nodes using requestAnimationFrame
   */
  function processBatch(
    textNodes: Text[],
    query: string,
    batchStart: number,
    batchEnd: number
  ): Promise<void> {
    return new Promise((resolve) => {
      requestAnimationFrame(() => {
        const regex = new RegExp(`(${query})`, 'gi')

        for (let i = batchStart; i < batchEnd && i < textNodes.length; i++) {
          const textNode = textNodes[i]
          const text = textNode.textContent || ''
          if (!regex.test(text)) continue

          regex.lastIndex = 0
          const fragment = document.createDocumentFragment()
          let lastIndex = 0
          let match

          while ((match = regex.exec(text)) !== null) {
            // Add text before match
            if (match.index > lastIndex) {
              fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)))
            }

            // Add highlight span
            const span = document.createElement('span')
            span.className = 'search-highlight'
            span.textContent = match[0]
            fragment.appendChild(span)

            lastIndex = regex.lastIndex
          }

          // Add remaining text
          if (lastIndex < text.length) {
            fragment.appendChild(document.createTextNode(text.slice(lastIndex)))
          }

          // Replace text node with fragment
          if (fragment.childNodes.length > 0) {
            textNode.parentNode?.replaceChild(fragment, textNode)
          }
        }

        resolve()
      })
    })
  }

  /**
   * Find and highlight all matches with batched processing
   */
  async function highlightMatches() {
    // Wait for DOM to be ready
    await nextTick()

    const container = document.querySelector('.markdown-renderer')
    if (!container || !searchQuery.value.trim()) {
      matchElements = []
      matchCount.value = 0
      return
    }

    // Clear previous highlights
    clearHighlights()

    const query = escapeRegex(searchQuery.value.trim())

    // Collect all text nodes first
    const textNodes: Text[] = []
    const walker = document.createTreeWalker(
      container,
      NodeFilter.SHOW_TEXT,
      null
    )

    let node: Text | null
    while ((node = walker.nextNode() as Text)) {
      const parent = node.parentElement
      if (!parent) continue
      // Skip code blocks, script, style, and already highlighted elements
      if (parent.tagName === 'PRE' || parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE') continue
      if (parent.classList.contains('search-highlight')) continue
      textNodes.push(node)
    }

    // For small documents, process immediately
    if (textNodes.length <= BATCH_SIZE) {
      await processBatch(textNodes, query, 0, textNodes.length)
    } else {
      // For large documents, batch process
      for (let i = 0; i < textNodes.length; i += BATCH_SIZE) {
        const batchEnd = Math.min(i + BATCH_SIZE, textNodes.length)
        await processBatch(textNodes, query, i, batchEnd)
      }
    }

    // Collect all highlight elements
    matchElements = Array.from(container.querySelectorAll('.search-highlight'))
    matchCount.value = matchElements.length
    currentMatchIndex.value = matchElements.length > 0 ? 1 : 0

    // Scroll to first match
    if (matchElements.length > 0) {
      scrollToMatch(0)
    }
  }

  /**
   * Scroll to a specific match
   */
  function scrollToMatch(index: number) {
    if (matchElements.length === 0) return

    const normalizedIndex = Math.max(0, Math.min(index, matchElements.length - 1))
    const element = matchElements[normalizedIndex]
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' })
      currentMatchIndex.value = normalizedIndex + 1
    }
  }

  /**
   * Navigate to next match
   */
  function nextMatch() {
    if (currentMatchIndex.value < matchElements.length) {
      scrollToMatch(currentMatchIndex.value)
    } else if (matchElements.length > 0) {
      scrollToMatch(0)
    }
  }

  /**
   * Navigate to previous match
   */
  function prevMatch() {
    if (currentMatchIndex.value > 1) {
      scrollToMatch(currentMatchIndex.value - 2)
    } else if (matchElements.length > 0) {
      scrollToMatch(matchElements.length - 1)
    }
  }

  /**
   * Handle keyboard events
   */
  function handleKeydown(event: KeyboardEvent) {
    // Open search: Ctrl+F or Cmd+F
    if ((event.ctrlKey || event.metaKey) && event.key === 'f') {
      event.preventDefault()
      openSearch()
      return
    }

    // Close search: Escape
    if (event.key === 'Escape' && isSearchOpen.value) {
      event.preventDefault()
      closeSearch()
      return
    }

    // Navigate results: Enter, ArrowUp, ArrowDown
    if (isSearchOpen.value) {
      if (event.key === 'Enter') {
        event.preventDefault()
        if (event.shiftKey) {
          prevMatch()
        } else {
          nextMatch()
        }
      } else if (event.key === 'ArrowDown') {
        event.preventDefault()
        nextMatch()
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        prevMatch()
      }
    }
  }

  // Set up keyboard listener
  onMounted(() => {
    document.addEventListener('keydown', handleKeydown)
  })

  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
  })

  return {
    isSearchOpen,
    searchQuery,
    currentMatchIndex,
    matchCount,
    openSearch,
    closeSearch,
    highlightMatches,
    nextMatch,
    prevMatch
  }
}
