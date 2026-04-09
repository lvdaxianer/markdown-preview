/**
 * API service for document fetching
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import type { ApiResponse } from '@/types'
import { getCachedDocument, setCachedDocument, clearExpiredCache } from './cache'
import { apiLogger } from '@/utils/logger'

/**
 * Default API base URL from environment
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

/**
 * Request timeout in milliseconds
 */
const REQUEST_TIMEOUT = 30000

/**
 * Validate fetch document inputs
 *
 * @param fileName - The file name to validate
 * @param token - The token to validate
 * @returns Validation result with error response if invalid
 */
function validateInputs(fileName: string, token: string): ApiResponse | null {
  // Validate fileName: must not be empty
  if (!fileName || fileName.trim() === '') {
    apiLogger.warn('Invalid fileName: empty or whitespace only')
    return {
      success: false,
      code: 400,
      message: 'fileName is required',
      data: null
    }
  }

  // Validate token: must not be empty
  if (!token || token.trim() === '') {
    apiLogger.warn('Invalid token: empty or whitespace only')
    return {
      success: false,
      code: 401,
      message: 'token is required',
      data: null
    }
  }

  return null
}

/**
 * Try to get content from cache
 *
 * @param fileName - The file name to look up
 * @param useCache - Whether cache lookup is enabled
 * @returns Cached content or null if not found/disabled
 */
async function tryGetFromCache(fileName: string, useCache: boolean): Promise<string | null> {
  // Skip cache if disabled
  if (!useCache) {
    return null
  }

  const cachedContent = await getCachedDocument(fileName)
  if (cachedContent !== null) {
    apiLogger.info('Cache hit, returning cached content', { fileName })
    return cachedContent
  }

  return null
}

/**
 * Build the API request URL
 *
 * @param fileName - The file name to include in URL
 * @returns Complete URL string
 */
function buildRequestUrl(fileName: string): string {
  return `${API_BASE_URL}?fileName=${encodeURIComponent(fileName)}`
}

/**
 * Execute the fetch request with timeout
 *
 * @param url - The URL to fetch
 * @param token - The auth token
 * @returns Response if successful
 * @throws Error on timeout or network failure
 */
async function executeFetch(url: string, token: string): Promise<Response> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT)

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'token': token
      },
      signal: controller.signal
    })
    clearTimeout(timeoutId)
    return response
  } catch (error) {
    clearTimeout(timeoutId)
    throw error
  }
}

/**
 * Handle successful API response
 *
 * @param result - The API response
 * @param fileName - The file name (for caching)
 * @param useCache - Whether to cache the result
 * @returns Processed API response
 */
async function handleApiSuccess(
  result: ApiResponse,
  fileName: string,
  useCache: boolean
): Promise<ApiResponse> {
  // Cache successful response with data
  if (useCache && result.success && result.data !== null) {
    await setCachedDocument(fileName, result.data)
    clearExpiredCache()
  }

  // Check for empty document
  if (result.success && (result.data === null || result.data === '')) {
    apiLogger.info('Document is empty', { fileName })
    return {
      ...result,
      success: true,
      data: null
    }
  }

  return result
}

/**
 * Handle fetch error with cache fallback
 *
 * @param error - The error that occurred
 * @param fileName - The file name
 * @param useCache - Whether cache fallback is enabled
 * @returns Error response or cached content
 */
async function handleFetchError(
  error: Error,
  fileName: string,
  useCache: boolean
): Promise<ApiResponse> {
  // Network error: try cache fallback
  if (useCache) {
    const cachedContent = await getCachedDocument(fileName)
    if (cachedContent !== null) {
      apiLogger.warn('Network error, returning cached content', { fileName })
      return {
        success: true,
        code: 200,
        message: 'Loaded from cache (offline)',
        data: cachedContent
      }
    }
  }

  // Handle timeout specifically
  if (error.name === 'AbortError') {
    apiLogger.error('Request timeout')
    return {
      success: false,
      code: 408,
      message: 'Request timeout',
      data: null
    }
  }

  // Generic error
  apiLogger.error('Network error', { message: error.message })
  return {
    success: false,
    code: 500,
    message: error.message || 'Network error',
    data: null
  }
}

/**
 * Fetch document from API with caching
 *
 * @param fileName - The file name to fetch
 * @param token - The authentication token
 * @param useCache - Whether to use cache (default true)
 * @returns Promise resolving to API response
 */
export async function fetchDocument(
  fileName: string,
  token: string,
  useCache: boolean = true
): Promise<ApiResponse> {
  apiLogger.info('fetchDocument called', { fileName, useCache })

  // Validate inputs
  const validationError = validateInputs(fileName, token)
  if (validationError) {
    return validationError
  }

  // Try cache first
  const cachedContent = await tryGetFromCache(fileName, useCache)
  if (cachedContent !== null) {
    return {
      success: true,
      code: 200,
      message: 'Loaded from cache',
      data: cachedContent
    }
  }

  // Build URL and execute request
  const url = buildRequestUrl(fileName)
  apiLogger.debug('Request URL', { url })

  try {
    const response = await executeFetch(url, token)
    apiLogger.debug('Response status', { status: response.status })

    // Check HTTP status
    if (!response.ok) {
      apiLogger.warn('HTTP error', { status: response.status })
      return {
        success: false,
        code: response.status,
        message: `HTTP error: ${response.status}`,
        data: null
      }
    }

    const result: ApiResponse = await response.json()
    return await handleApiSuccess(result, fileName, useCache)
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error))
    return await handleFetchError(err, fileName, useCache)
  }
}
