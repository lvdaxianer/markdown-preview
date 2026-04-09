/**
 * API service for document fetching
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import type { ApiResponse } from '@/types'

/**
 * Default API base URL from environment
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

/**
 * Request timeout in milliseconds
 */
const REQUEST_TIMEOUT = 30000

/**
 * Fetch document from API
 *
 * @param fileName - The file name to fetch
 * @param token - The authentication token
 * @returns Promise resolving to API response
 * @throws Error when network fails or request times out
 */
export async function fetchDocument(
  fileName: string,
  token: string
): Promise<ApiResponse> {
  console.log('[api] fetchDocument called:', { fileName, token })

  // Validate inputs
  if (!fileName || fileName.trim() === '') {
    console.log('[api] Invalid fileName')
    return {
      success: false,
      code: 400,
      message: 'fileName is required',
      data: null
    }
  }

  if (!token || token.trim() === '') {
    console.log('[api] Invalid token')
    return {
      success: false,
      code: 401,
      message: 'token is required',
      data: null
    }
  }

  // Validate fileName for path traversal
  if (fileName.includes('../') || fileName.includes('..\\')) {
    console.log('[api] fileName contains path traversal')
    return {
      success: false,
      code: 400,
      message: 'Invalid fileName',
      data: null
    }
  }

  // Build URL - using fileName parameter as per original API spec
  const url = `${API_BASE_URL}?fileName=${encodeURIComponent(fileName)}`
  console.log('[api] Request URL:', url)
  console.log('[api] Request token:', token)

  // Create abort controller for timeout
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT)

  try {
    console.log('[api] Sending request...')
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'token': token
      },
      signal: controller.signal
    })

    clearTimeout(timeoutId)
    console.log('[api] Response status:', response.status)

    if (!response.ok) {
      console.log('[api] HTTP error:', response.status)
      return {
        success: false,
        code: response.status,
        message: `HTTP error: ${response.status}`,
        data: null
      }
    }

    const result: ApiResponse = await response.json()
    console.log('[api] Response result:', result)

    // Determine if data indicates empty document
    if (result.success && (result.data === null || result.data === '')) {
      console.log('[api] Empty document')
      return {
        ...result,
        success: true,
        data: null
      }
    }

    return result
  } catch (error) {
    clearTimeout(timeoutId)
    console.log('[api] Error:', error)

    if (error instanceof Error && error.name === 'AbortError') {
      console.log('[api] Request timeout')
      return {
        success: false,
        code: 408,
        message: 'Request timeout',
        data: null
      }
    }

    return {
      success: false,
      code: 500,
      message: error instanceof Error ? error.message : 'Network error',
      data: null
    }
  }
}
