/**
 * Composable for document fetching and state management
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { ref, onMounted, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fetchDocument } from '@/business/services/api'
import type { PreviewState } from '@/types'

/**
 * Composable for managing document state
 */
export function useDocument() {
  const route = useRoute()

  // State
  const state = ref<PreviewState>({
    status: 'loading',
    content: null,
    error: null,
    fileName: ''
  })

  /**
   * Current loading state
   */
  const isLoading = computed(() => state.value.status === 'loading')

  /**
   * Current error state
   */
  const isError = computed(() => state.value.status === 'error')

  /**
   * Current empty state
   */
  const isEmpty = computed(() => state.value.status === 'empty')

  /**
   * Current success state
   */
  const isSuccess = computed(() => state.value.status === 'success')

  /**
   * Fetch document from API
   */
  async function loadDocument() {
    // Get fileName from URL param 'u'
    const fileName = route.query.u as string | undefined

    // Get token from URL param 'token'
    const token = route.query.token as string | undefined

    console.log('[useDocument] URL params:', { fileName, token, query: route.query })

    // Validate fileName
    if (!fileName || fileName.trim() === '') {
      state.value = {
        status: 'error',
        content: null,
        error: 'Missing fileName parameter (u)',
        fileName: ''
      }
      return
    }

    // Set loading state
    state.value = {
      status: 'loading',
      content: null,
      error: null,
      fileName
    }

    // Validate token
    if (!token || token.trim() === '') {
      state.value = {
        status: 'error',
        content: null,
        error: 'Missing token parameter',
        fileName
      }
      return
    }

    console.log('[useDocument] Fetching document:', fileName)

    // Fetch document
    const response = await fetchDocument(fileName, token)

    console.log('[useDocument] Response:', response)

    if (response.success && response.data !== null) {
      state.value = {
        status: 'success',
        content: response.data,
        error: null,
        fileName
      }
    } else if (response.success && response.data === null) {
      state.value = {
        status: 'empty',
        content: null,
        error: null,
        fileName
      }
    } else {
      state.value = {
        status: 'error',
        content: null,
        error: response.message || 'Failed to load document',
        fileName
      }
    }
  }

  // Load on mount and when route changes
  onMounted(() => {
    console.log('[useDocument] Mounted, route:', route.fullPath)
    loadDocument()
  })

  // Watch for route changes
  watch(
    () => route.query,
    () => {
      console.log('[useDocument] Route query changed:', route.query)
      loadDocument()
    }
  )

  return {
    state,
    isLoading,
    isError,
    isEmpty,
    isSuccess,
    loadDocument
  }
}
