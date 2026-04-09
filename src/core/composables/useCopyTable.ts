/**
 * Composable for table copy functionality
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { onMounted, onUnmounted } from 'vue'

/**
 * Convert table to JSON format
 *
 * @param table - HTMLTableElement
 * @returns JSON string
 */
function tableToJson(table: HTMLTableElement): string {
  const rows: Record<string, string>[] = []

  // Get headers
  const headers: string[] = []
  const headerCells = table.querySelectorAll('thead th')
  headerCells.forEach((th) => {
    headers.push(th.textContent?.trim() || '')
  })

  // If no headers, use first row as headers
  if (headers.length === 0) {
    const firstRowCells = table.querySelectorAll('tbody tr:first-child td')
    firstRowCells.forEach((_td, index) => {
      headers.push(`column${index}`)
    })
  }

  // Get data rows
  const dataRows = table.querySelectorAll('tbody tr')
  dataRows.forEach((tr) => {
    const cells = tr.querySelectorAll('td')
    const row: Record<string, string> = {}
    cells.forEach((td, index) => {
      const key = headers[index] || `column${index}`
      row[key] = td.textContent?.trim() || ''
    })
    rows.push(row)
  })

  return JSON.stringify(rows, null, 2)
}

/**
 * Show copied feedback on button
 *
 * @param button - The button element
 */
function showCopiedFeedback(button: HTMLButtonElement) {
  const originalHtml = button.innerHTML
  button.classList.add('copied')
  button.innerHTML = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  `

  setTimeout(() => {
    button.classList.remove('copied')
    button.innerHTML = originalHtml
  }, 2000)
}

/**
 * Handle table copy button click
 *
 * @param event - Mouse event
 */
function handleTableCopy(event: MouseEvent) {
  const target = event.target as HTMLElement
  const button = target.closest('.table-copy-btn') as HTMLButtonElement | null

  if (!button) return

  const wrapper = button.closest('.table-wrapper') as HTMLElement | null
  if (!wrapper) return

  const table = wrapper.querySelector('table')
  if (!table) return

  const json = tableToJson(table)

  navigator.clipboard.writeText(json).then(() => {
    showCopiedFeedback(button)
  }).catch((err) => {
    console.error('[CopyTable] Failed to copy:', err)
  })
}

/**
 * Initialize table copy functionality
 */
export function useCopyTable() {
  /**
   * Set up event delegation
   */
  function setup() {
    document.addEventListener('click', handleTableCopy)
  }

  /**
   * Clean up event listeners
   */
  function cleanup() {
    document.removeEventListener('click', handleTableCopy)
  }

  onMounted(setup)
  onUnmounted(cleanup)

  return {
    setup,
    cleanup
  }
}
