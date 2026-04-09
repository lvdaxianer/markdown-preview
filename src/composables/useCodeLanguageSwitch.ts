/**
 * Composable for code block language switching
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { onMounted, onUnmounted } from 'vue'
import hljs from 'highlight.js'

/**
 * Supported languages for switching
 */
export const supportedLanguages = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'go', label: 'Go' },
  { value: 'json', label: 'JSON' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
  { value: 'sql', label: 'SQL' },
  { value: 'bash', label: 'Bash' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'powershell', label: 'PowerShell' },
  { value: 'yaml', label: 'YAML' },
  { value: 'markdown', label: 'Markdown' },
  { value: 'xml', label: 'XML' }
]

/**
 * Escape HTML helper
 */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

/**
 * Handle click on code block to show language switcher
 */
function handleCodeBlockClick(event: MouseEvent) {
  const target = event.target as HTMLElement

  // Check if clicked on the language switcher button
  const switcherBtn = target.closest('.lang-switch-btn')
  if (switcherBtn) {
    const wrapper = switcherBtn.closest('.code-block-wrapper')
    if (wrapper) {
      // Toggle dropdown
      const dropdown = wrapper.querySelector('.lang-switch-dropdown')
      if (dropdown) {
        // Close all other dropdowns first
        document.querySelectorAll('.lang-switch-dropdown.active').forEach((d) => {
          if (d !== dropdown) d.classList.remove('active')
        })
        dropdown.classList.toggle('active')
      }
    }
    return
  }

  // Check if clicked on a dropdown item
  const dropdownItem = target.closest('.lang-switch-item')
  if (dropdownItem) {
    const wrapper = dropdownItem.closest('.code-block-wrapper')
    const dropdown = wrapper?.querySelector('.lang-switch-dropdown')
    if (wrapper && dropdown) {
      const newLang = dropdownItem.getAttribute('data-lang')
      const codeElement = wrapper.querySelector('code')
      const code = wrapper.getAttribute('data-code') || ''

      if (newLang && codeElement) {
        // Decode HTML entities
        const textarea = document.createElement('textarea')
        textarea.innerHTML = code
        const decodedCode = textarea.value

        // Re-highlight with new language
        let highlighted: string
        if (hljs.getLanguage(newLang)) {
          try {
            highlighted = hljs.highlight(decodedCode, {
              language: newLang,
              ignoreIllegals: true
            }).value
          } catch {
            highlighted = escapeHtml(decodedCode)
          }
        } else {
          highlighted = escapeHtml(decodedCode)
        }

        // Update the code element
        codeElement.innerHTML = highlighted

        // Update data-lang attribute
        wrapper.setAttribute('data-lang', newLang)

        // Update the button text
        const switcherBtnInWrapper = wrapper.querySelector('.lang-switch-btn')
        const btnText = switcherBtnInWrapper?.querySelector('.lang-switch-label')
        if (btnText) {
          const langObj = supportedLanguages.find(l => l.value === newLang)
          btnText.textContent = langObj ? langObj.label : newLang
        }

        // Close dropdown
        dropdown.classList.remove('active')
      }
    }
    return
  }

  // Close all dropdowns if clicking outside
  document.querySelectorAll('.lang-switch-dropdown.active').forEach((d) => {
    d.classList.remove('active')
  })
}

/**
 * Setup language switch functionality
 */
export function useCodeLanguageSwitch() {
  function setup() {
    document.addEventListener('click', handleCodeBlockClick)
  }

  function cleanup() {
    document.removeEventListener('click', handleCodeBlockClick)
  }

  onMounted(setup)
  onUnmounted(cleanup)

  return {
    setup,
    cleanup,
    supportedLanguages
  }
}
