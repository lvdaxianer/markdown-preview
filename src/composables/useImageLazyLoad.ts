/**
 * Composable for image lazy loading with IntersectionObserver
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { onMounted, onUnmounted, nextTick } from 'vue'

/**
 * Initialize lazy loading for images
 */
export function useImageLazyLoad() {
  let observer: IntersectionObserver | null = null

  /**
   * Setup IntersectionObserver for lazy loading
   */
  function setup() {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      // Fallback for browsers without IntersectionObserver
      enableImmediateLoad()
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement
            loadImage(img)
            observer?.unobserve(img)
          }
        })
      },
      {
        rootMargin: '50px 0px', // Start loading 50px before viewport
        threshold: 0.01
      }
    )

    // Observe all images in markdown content
    observeImages()
  }

  /**
   * Enable immediate load for all images (fallback)
   */
  function enableImmediateLoad() {
    const images = document.querySelectorAll('.markdown-renderer img')
    images.forEach((img) => {
      const el = img as HTMLImageElement
      el.src = el.dataset.src || el.src
    })
  }

  /**
   * Load an image
   */
  function loadImage(img: HTMLImageElement) {
    const src = img.dataset.src

    if (!src) return

    // Create a new image to preload
    const preloadImage = new Image()

    preloadImage.onload = () => {
      img.src = src
      img.classList.add('loaded')
      img.removeAttribute('data-src')
    }

    preloadImage.onerror = () => {
      console.error('[图片懒加载] 图片加载失败:', src)
      // Keep original src if available
      if (img.dataset.originalSrc) {
        img.src = img.dataset.originalSrc
      }
    }

    preloadImage.src = src
  }

  /**
   * Observe all images in markdown content
   */
  function observeImages() {
    nextTick(() => {
      const images = document.querySelectorAll('.markdown-renderer img[data-src]')

      images.forEach((img) => {
        const el = img as HTMLImageElement

        // Store original src
        if (!el.dataset.originalSrc) {
          el.dataset.originalSrc = el.src
        }

        // Set placeholder or keep original
        el.classList.add('lazy-loading')

        // Observe for loading
        observer?.observe(el)
      })
    })
  }

  /**
   * Cleanup observer
   */
  function cleanup() {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  /**
   * Re-observe images (call after content changes)
   */
  function reobserve() {
    cleanup()
    setup()
  }

  onMounted(setup)
  onUnmounted(cleanup)

  return {
    setup,
    cleanup,
    reobserve
  }
}
