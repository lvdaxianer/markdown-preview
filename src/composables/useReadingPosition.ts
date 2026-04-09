/**
 * Composable for reading position memory
 *
 * Saves and restores scroll position for each document
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { onMounted, onUnmounted, ref } from 'vue'
import { useDocument } from '@/business/composables/useDocument'

/**
 * Storage key prefix for reading positions
 */
const STORAGE_KEY_PREFIX = 'markdown-reading-position-'

/**
 * Debounce delay for saving position (ms)
 */
const SAVE_DEBOUNCE_MS = 500

/**
 * Composable for managing reading position memory
 */
export function useReadingPosition() {
  // Get current document info
  const { state } = useDocument()

  // Track if position has been restored
  const positionRestored = ref(false)

  // Timeout reference for debounced save
  let saveTimeout: ReturnType<typeof setTimeout> | null = null

  /**
   * Get storage key for current document
   */
  function getStorageKey(): string {
    const fileName = state.value.fileName || 'default'
    return `${STORAGE_KEY_PREFIX}${fileName}`
  }

  /**
   * Save current scroll position to localStorage
   *
   * @param scrollTop - Current scroll top position
   * @param scrollHeight - Total scroll height
   */
  function savePosition(scrollTop: number, scrollHeight: number): void {
    // Clear pending save
    if (saveTimeout) {
      clearTimeout(saveTimeout)
    }

    // Debounce save operation
    saveTimeout = setTimeout(() => {
      const data = {
        scrollTop,
        scrollHeight,
        timestamp: Date.now()
      }
      localStorage.setItem(getStorageKey(), JSON.stringify(data))
    }, SAVE_DEBOUNCE_MS)
  }

  /**
   * Get saved position for current document
   *
   * @returns Saved position data or null
   */
  function getSavedPosition(): { scrollTop: number; scrollHeight: number } | null {
    const stored = localStorage.getItem(getStorageKey())
    if (!stored) return null

    try {
      const data = JSON.parse(stored)
      // Check if data is valid
      if (typeof data.scrollTop === 'number' && typeof data.scrollHeight === 'number') {
        return data
      }
    } catch {
      // Invalid data, ignore
    }
    return null
  }

  /**
   * Restore scroll position from localStorage
   *
   * @param container - Scrollable container element
   * @returns True if position was restored
   */
  function restorePosition(container: HTMLElement): boolean {
    if (positionRestored.value) return false

    const saved = getSavedPosition()
    if (!saved) return false

    // Calculate actual position based on saved ratio
    const scrollRatio = saved.scrollTop / Math.max(saved.scrollHeight, 1)
    const targetScrollTop = scrollRatio * Math.max(container.scrollHeight, 1)

    // Smooth scroll to position
    container.scrollTo({
      top: targetScrollTop,
      behavior: 'smooth'
    })

    positionRestored.value = true
    return true
  }

  /**
   * Clear saved position for current document
   */
  function clearPosition(): void {
    localStorage.removeItem(getStorageKey())
  }

  /**
   * Handle scroll event
   */
  function handleScroll(event: Event): void {
    const target = event.target as HTMLElement
    savePosition(target.scrollTop, target.scrollHeight)
  }

  /**
   * Set up scroll listener
   */
  function setup(container: HTMLElement): void {
    // Restore position after a short delay to allow content to render
    setTimeout(() => {
      restorePosition(container)
    }, 300)

    // Listen for scroll events
    container.addEventListener('scroll', handleScroll)
  }

  /**
   * Clean up scroll listener
   */
  function cleanup(container: HTMLElement): void {
    if (saveTimeout) {
      clearTimeout(saveTimeout)
    }
    container.removeEventListener('scroll', handleScroll)
  }

  onMounted(() => {
    // Will be called by component
  })

  onUnmounted(() => {
    if (saveTimeout) {
      clearTimeout(saveTimeout)
    }
  })

  return {
    positionRestored,
    savePosition,
    getSavedPosition,
    restorePosition,
    clearPosition,
    setup,
    cleanup
  }
}
