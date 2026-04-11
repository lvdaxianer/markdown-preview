/**
 * Composable for interactive task list functionality
 *
 * Makes GFM task list checkboxes clickable and persists state
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { onMounted, watch } from 'vue'

/**
 * Storage key for task list state
 */
const STORAGE_KEY = 'markdown-tasklist-state'

/**
 * Task list state interface
 */
interface TaskListState {
  [documentKey: string]: {
    [checkboxId: string]: boolean
  }
}

/**
 * Get stored task list state
 */
function getStoredState(): TaskListState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch {
    return {}
  }
}

/**
 * Save task list state to storage
 */
function saveState(state: TaskListState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage errors
  }
}

/**
 * Generate a unique key for the current document
 * Uses the first heading or a hash of the content
 */
function getDocumentKey(): string {
  // Try to get the first h1 as document identifier
  const h1 = document.querySelector('.markdown-renderer h1')
  if (h1 && h1.textContent) {
    return h1.textContent.trim().substring(0, 50)
  }
  // Fallback to timestamp-based key (less stable but works)
  return `doc-${Date.now()}`
}

/**
 * Initialize task list interactivity
 */
export function useTaskList() {
  /**
   * Make all task list checkboxes interactive
   */
  function initTaskList(): void {
    const checkboxes = document.querySelectorAll('.markdown-renderer input[type="checkbox"]')

    if (checkboxes.length === 0) {
      return
    }

    const docKey = getDocumentKey()
    const storedState = getStoredState()
    const docState = storedState[docKey] || {}

    checkboxes.forEach((checkbox, index) => {
      const input = checkbox as HTMLInputElement
      const checkboxId = `task-${index}`

      // Set initial state from storage
      if (docState[checkboxId] !== undefined) {
        input.checked = docState[checkboxId]
        updateCheckboxStyle(input, docState[checkboxId])
      }

      // Add click handler
      input.addEventListener('change', () => {
        handleCheckboxChange(input, checkboxId, docKey)
      })

      // Make checkbox more visible and cursor pointer
      input.style.cursor = 'pointer'
      input.style.width = '16px'
      input.style.height = '16px'
      input.style.marginRight = '8px'
    })
  }

  /**
   * Handle checkbox change
   */
  function handleCheckboxChange(input: HTMLInputElement, checkboxId: string, docKey: string): void {
    const isChecked = input.checked

    // Update visual style
    updateCheckboxStyle(input, isChecked)

    // Save to storage
    const storedState = getStoredState()
    if (!storedState[docKey]) {
      storedState[docKey] = {}
    }
    storedState[docKey][checkboxId] = isChecked
    saveState(storedState)
  }

  /**
   * Update checkbox visual style based on checked state
   */
  function updateCheckboxStyle(input: HTMLInputElement, isChecked: boolean): void {
    const label = input.closest('label')
    const li = input.closest('li')

    if (isChecked) {
      input.setAttribute('checked', 'checked')
      if (label) {
        label.style.textDecoration = 'line-through'
        label.style.opacity = '0.6'
      }
      if (li) {
        li.style.opacity = '0.7'
      }
    } else {
      input.removeAttribute('checked')
      if (label) {
        label.style.textDecoration = 'none'
        label.style.opacity = '1'
      }
      if (li) {
        li.style.opacity = '1'
      }
    }
  }

  /**
   * Set up task list interactivity when content changes
   */
  onMounted(() => {
    // Small delay to ensure DOM is ready
    setTimeout(initTaskList, 100)
  })

  /**
   * Watch for content changes and re-initialize
   */
  watch(() => {
    // This is a placeholder - actual watching happens via the parent
    return null
  }, () => {
    setTimeout(initTaskList, 100)
  })

  return {
    initTaskList
  }
}
