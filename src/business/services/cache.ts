/**
 * Cache service for offline document storage
 *
 * @author lvdaxianerplus
 * @date 2026-04-09
 */

import { cacheLogger } from '@/utils/logger'

/**
 * Default cache expiry time in milliseconds (7 days)
 */
const DEFAULT_CACHE_EXPIRY = 7 * 24 * 60 * 60 * 1000

/**
 * IndexedDB database name
 */
const DB_NAME = 'markdown-preview-cache'

/**
 * IndexedDB store name
 */
const STORE_NAME = 'documents'

/**
 * Cached document structure
 */
interface CachedDocument {
  fileName: string
  content: string
  cachedAt: number
  expiresAt: number
}

/**
 * Open IndexedDB database
 */
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)

    request.onerror = () => {
      cacheLogger.error('Failed to open IndexedDB', { error: request.error })
      reject(request.error)
    }

    request.onsuccess = () => {
      resolve(request.result)
    }

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'fileName' })
      }
    }
  })
}

/**
 * Get cached document by filename
 *
 * @param fileName - Document filename
 * @returns Cached content or null if not found/expired
 */
export async function getCachedDocument(fileName: string): Promise<string | null> {
  try {
    const db = await openDB()
    const transaction = db.transaction(STORE_NAME, 'readonly')
    const store = transaction.objectStore(STORE_NAME)
    const request = store.get(fileName)

    return new Promise((resolve) => {
      request.onsuccess = () => {
        const cached = request.result as CachedDocument | undefined
        if (cached) {
          // Check if expired: if current time is before expiry
          if (Date.now() < cached.expiresAt) {
            cacheLogger.debug('Cache hit', { fileName })
            resolve(cached.content)
          } else {
            // Expired: delete and return null
            cacheLogger.debug('Cache expired', { fileName })
            deleteCachedDocument(fileName)
            resolve(null)
          }
        } else {
          // Not found in cache
          cacheLogger.debug('Cache miss', { fileName })
          resolve(null)
        }
      }

      request.onerror = () => {
        cacheLogger.error('Failed to get cached document', { error: request.error })
        resolve(null)
      }
    })
  } catch (error) {
    cacheLogger.error('Error getting cached document', { error })
    return null
  }
}

/**
 * Cache document content
 *
 * @param fileName - Document filename
 * @param content - Document content
 * @param expiry - Cache expiry time in ms (default 7 days)
 */
export async function setCachedDocument(
  fileName: string,
  content: string,
  expiry: number = DEFAULT_CACHE_EXPIRY
): Promise<void> {
  try {
    const db = await openDB()
    const transaction = db.transaction(STORE_NAME, 'readwrite')
    const store = transaction.objectStore(STORE_NAME)

    const cachedDoc: CachedDocument = {
      fileName,
      content,
      cachedAt: Date.now(),
      expiresAt: Date.now() + expiry
    }

    store.put(cachedDoc)
    cacheLogger.debug('Cached document', { fileName })
  } catch (error) {
    cacheLogger.error('Error caching document', { error })
  }
}

/**
 * Delete cached document
 *
 * @param fileName - Document filename
 */
export async function deleteCachedDocument(fileName: string): Promise<void> {
  try {
    const db = await openDB()
    const transaction = db.transaction(STORE_NAME, 'readwrite')
    const store = transaction.objectStore(STORE_NAME)
    store.delete(fileName)
    cacheLogger.debug('Deleted cached document', { fileName })
  } catch (error) {
    cacheLogger.error('Error deleting cached document', { error })
  }
}

/**
 * Clear all cached documents
 */
export async function clearAllCache(): Promise<void> {
  try {
    const db = await openDB()
    const transaction = db.transaction(STORE_NAME, 'readwrite')
    const store = transaction.objectStore(STORE_NAME)
    store.clear()
    cacheLogger.info('Cleared all cached documents')
  } catch (error) {
    cacheLogger.error('Error clearing cache', { error })
  }
}

/**
 * Clear all expired cached documents
 */
export async function clearExpiredCache(): Promise<void> {
  try {
    const db = await openDB()
    const transaction = db.transaction(STORE_NAME, 'readwrite')
    const store = transaction.objectStore(STORE_NAME)
    const request = store.getAll()

    request.onsuccess = () => {
      const documents = request.result as CachedDocument[]
      const now = Date.now()

      // Delete all expired documents
      documents.forEach((doc) => {
        if (now >= doc.expiresAt) {
          store.delete(doc.fileName)
          cacheLogger.debug('Cleared expired', { fileName: doc.fileName })
        }
      })
    }
  } catch (error) {
    cacheLogger.error('Error clearing expired cache', { error })
  }
}

/**
 * Get cache statistics
 *
 * @returns Object with cache statistics
 */
export async function getCacheStats(): Promise<{ count: number; oldestExpiry: number | null }> {
  try {
    const db = await openDB()
    const transaction = db.transaction(STORE_NAME, 'readonly')
    const store = transaction.objectStore(STORE_NAME)
    const request = store.getAll()

    return new Promise((resolve) => {
      request.onsuccess = () => {
        const documents = request.result as CachedDocument[]
        const now = Date.now()
        // Filter to only valid (non-expired) documents
        const validDocs = documents.filter((doc) => now < doc.expiresAt)

        let oldestExpiry: number | null = null
        if (validDocs.length > 0) {
          oldestExpiry = Math.min(...validDocs.map((doc) => doc.expiresAt))
        }

        resolve({
          count: validDocs.length,
          oldestExpiry
        })
      }

      request.onerror = () => {
        resolve({ count: 0, oldestExpiry: null })
      }
    })
  } catch (error) {
    cacheLogger.error('Error getting cache stats', { error })
    return { count: 0, oldestExpiry: null }
  }
}
