/**
 * Composable for PWA offline status and service worker management
 *
 * Provides offline detection, cache status, and update notifications
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Offline status
 */
const isOffline = ref(!navigator.onLine)

/**
 * Update available status
 */
const updateAvailable = ref(false)

/**
 * Registration object
 */
let registration: ServiceWorkerRegistration | null = null

/**
 * Handle online event
 */
function handleOnline() {
  isOffline.value = false
}

/**
 * Handle offline event
 */
function handleOffline() {
  isOffline.value = true
}

/**
 * Handle service worker update found
 */
async function handleUpdateFound() {
  updateAvailable.value = true
}

/**
 * Register service worker
 */
async function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    try {
      registration = await navigator.serviceWorker.register('/markdown-preview/sw.js', {
        scope: '/markdown-preview/'
      })

      console.log('[PWA] Service Worker registered:', registration.scope)

      // Check for updates
      registration.addEventListener('updatefound', handleUpdateFound)

      // Handle controller change
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        console.log('[PWA] Service Worker controller changed')
        // Could reload the page here to get the new version
      })
    } catch (error) {
      console.error('[PWA] Service Worker registration failed:', error)
    }
  }
}

/**
 * Apply available update
 */
async function applyUpdate() {
  if (!registration || !registration.waiting) {
    return
  }

  // Post message to skip waiting and activate new SW
  registration.waiting.postMessage({ type: 'SKIP_WAITING' })

  // Reload to get the new version
  window.location.reload()
}

/**
 * Get cache status information
 */
async function getCacheStatus(): Promise<{
  size: number
  items: string[]
} | null> {
  if (!('caches' in window)) {
    return null
  }

  const cacheNames = await caches.keys()
  const appCache = cacheNames.find(name => name.includes('precache'))

  if (!appCache) {
    return null
  }

  const cache = await caches.open(appCache)
  const keys = await cache.keys()

  return {
    size: keys.length,
    items: keys.map(request => request.url.split('/').pop() || request.url)
  }
}

/**
 * Clear all caches
 */
async function clearCaches() {
  if (!('caches' in window)) {
    return
  }

  const cacheNames = await caches.keys()
  await Promise.all(
    cacheNames.map(cacheName => caches.delete(cacheName))
  )

  console.log('[PWA] All caches cleared')
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
  window.addEventListener('online', handleOnline)
  window.addEventListener('offline', handleOffline)
}

/**
 * Cleanup event listeners
 */
function cleanupEventListeners() {
  window.removeEventListener('online', handleOnline)
  window.removeEventListener('offline', handleOffline)
}

// Auto-initialize
onMounted(() => {
  setupEventListeners()
  registerServiceWorker()
})

onUnmounted(() => {
  cleanupEventListeners()
})

/**
 * PWA composable
 */
export function usePWA() {
  return {
    // State
    isOffline,
    updateAvailable,

    // Methods
    applyUpdate,
    getCacheStatus,
    clearCaches,
    registerServiceWorker
  }
}
