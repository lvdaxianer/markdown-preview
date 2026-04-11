/**
 * Composable for history navigation (undo/redo)
 *
 * Tracks document viewing history with undo/redo support
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { ref, computed, onMounted, onUnmounted } from 'vue'

/**
 * History entry structure
 */
interface HistoryEntry {
  /** Document URL or identifier */
  url: string
  /** Document title */
  title: string
  /** Timestamp when visited */
  timestamp: number
}

/**
 * Maximum history entries to store
 */
const MAX_HISTORY_SIZE = 50

/**
 * History state
 */
const historyList = ref<HistoryEntry[]>([])
const currentIndex = ref(-1)
const isUndoRedo = ref(false)

/**
 * Check if undo is available
 */
const canUndo = computed(() => currentIndex.value > 0)

/**
 * Check if redo is available
 */
const canRedo = computed(() => currentIndex.value < historyList.value.length - 1)

/**
 * Get current history entry
 */
const currentEntry = computed(() => {
  if (currentIndex.value >= 0 && currentIndex.value < historyList.value.length) {
    return historyList.value[currentIndex.value]
  }
  return null
})

/**
 * Load history from localStorage
 */
function loadHistory() {
  try {
    const saved = localStorage.getItem('markdown-history')
    if (saved) {
      const parsed = JSON.parse(saved)
      historyList.value = parsed.history || []
      currentIndex.value = parsed.currentIndex ?? -1

      // Validate current index
      if (currentIndex.value >= historyList.value.length) {
        currentIndex.value = historyList.value.length - 1
      }
    }
  } catch (error) {
    console.error('[历史记录] 加载历史记录失败:', error)
  }
}

/**
 * Save history to localStorage
 */
function saveHistory() {
  try {
    localStorage.setItem(
      'markdown-history',
      JSON.stringify({
        history: historyList.value,
        currentIndex: currentIndex.value
      })
    )
  } catch (error) {
    console.error('[历史记录] 保存历史记录失败:', error)
  }
}

/**
 * Add new entry to history
 *
 * @param url - Document URL
 * @param title - Document title
 */
function pushHistory(url: string, title: string) {
  // Skip if this is undo/redo operation
  if (isUndoRedo.value) {
    isUndoRedo.value = false
    return
  }

  // If current index is not at the end, truncate forward history
  if (currentIndex.value < historyList.value.length - 1) {
    historyList.value = historyList.value.slice(0, currentIndex.value + 1)
  }

  // Check if same as last entry
  const lastEntry = historyList.value[historyList.value.length - 1]
  if (lastEntry && lastEntry.url === url) {
    // Update timestamp but don't create new entry
    lastEntry.timestamp = Date.now()
    saveHistory()
    return
  }

  // Add new entry
  const entry: HistoryEntry = {
    url,
    title,
    timestamp: Date.now()
  }

  historyList.value.push(entry)

  // Trim history if too long
  if (historyList.value.length > MAX_HISTORY_SIZE) {
    historyList.value = historyList.value.slice(-MAX_HISTORY_SIZE)
  }

  currentIndex.value = historyList.value.length - 1
  saveHistory()
}

/**
 * Undo - go to previous history entry
 *
 * @returns Previous history entry or null
 */
function undo(): HistoryEntry | null {
  if (!canUndo.value) {
    return null
  }

  isUndoRedo.value = true
  currentIndex.value--
  saveHistory()

  return currentEntry.value
}

/**
 * Redo - go to next history entry
 *
 * @returns Next history entry or null
 */
function redo(): HistoryEntry | null {
  if (!canRedo.value) {
    return null
  }

  isUndoRedo.value = true
  currentIndex.value++
  saveHistory()

  return currentEntry.value
}

/**
 * Clear all history
 */
function clearHistory() {
  historyList.value = []
  currentIndex.value = -1
  saveHistory()
}

/**
 * Handle keyboard shortcuts
 */
function handleKeyDown(event: KeyboardEvent) {
  // Ctrl/Cmd + Z: Undo
  if ((event.ctrlKey || event.metaKey) && event.key === 'z' && !event.shiftKey) {
    event.preventDefault()
    const entry = undo()
    if (entry) {
      window.location.href = entry.url
    }
  }

  // Ctrl/Cmd + Y or Ctrl/Cmd + Shift + Z: Redo
  if ((event.ctrlKey || event.metaKey) && (event.key === 'y' || (event.key === 'z' && event.shiftKey))) {
    event.preventDefault()
    const entry = redo()
    if (entry) {
      window.location.href = entry.url
    }
  }
}

/**
 * Setup keyboard listeners
 */
function setupKeyboardListeners() {
  window.addEventListener('keydown', handleKeyDown)
}

/**
 * Cleanup keyboard listeners
 */
function cleanupKeyboardListeners() {
  window.removeEventListener('keydown', handleKeyDown)
}

// Initialize on mount
onMounted(() => {
  loadHistory()
  setupKeyboardListeners()
})

// Cleanup on unmount
onUnmounted(() => {
  cleanupKeyboardListeners()
})

/**
 * History composable
 */
export function useHistory() {
  return {
    // State
    historyList,
    currentIndex,
    currentEntry,

    // Computed
    canUndo,
    canRedo,

    // Methods
    pushHistory,
    undo,
    redo,
    clearHistory,
    loadHistory
  }
}
