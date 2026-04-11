<script setup lang="ts">
/**
 * Font Controls Component
 *
 * Floating toolbar for typography controls including:
 * - Font size adjustment
 * - Font family selection
 * - Line height control
 * - Content width control
 * - Reading mode toggle
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { ref, onMounted } from 'vue'

// ============ Font Size State ============
const fontSize = ref(15)
const minSize = 12
const maxSize = 24

// ============ Font Family State ============
type FontFamily = 'sans-serif' | 'serif' | 'monospace'
const fontFamily = ref<FontFamily>('sans-serif')
const fontFamilies: { value: FontFamily; label: string }[] = [
  { value: 'sans-serif', label: '无衬线' },
  { value: 'serif', label: '衬线' },
  { value: 'monospace', label: '等宽' }
]

// ============ Line Height State ============
const lineHeight = ref(1.8)
const lineHeights = [1.4, 1.6, 1.8, 2.0, 2.2]

// ============ Content Width State ============
const contentWidth = ref(900)
const widths = [
  { value: 700, label: '窄' },
  { value: 900, label: '中' },
  { value: 1100, label: '宽' },
  { value: 1400, label: '超宽' }
]

// ============ Reading Mode State ============
const isReadingMode = ref(false)

// ============ Panel Visibility ============
const showPanel = ref(false)
const activeTab = ref<'font' | 'layout' | 'mode'>('font')

/**
 * Increase font size
 */
function zoomIn() {
  if (fontSize.value < maxSize) {
    fontSize.value += 1
    updateFontSize()
  }
}

/**
 * Decrease font size
 */
function zoomOut() {
  if (fontSize.value > minSize) {
    fontSize.value -= 1
    updateFontSize()
  }
}

/**
 * Reset font size to default
 */
function resetSize() {
  fontSize.value = 15
  updateFontSize()
}

/**
 * Update font size CSS variable and persist
 */
function updateFontSize() {
  document.documentElement.style.setProperty('--markdown-font-size', `${fontSize.value}px`)
  localStorage.setItem('markdown-font-size', String(fontSize.value))
}

/**
 * Update font family
 */
function updateFontFamily(family: FontFamily) {
  fontFamily.value = family
  const fontValue = getFontFamilyValue(family)
  document.documentElement.style.setProperty('--markdown-font-family', fontValue)
  localStorage.setItem('markdown-font-family', family)
}

/**
 * Get CSS font family value
 */
function getFontFamilyValue(family: FontFamily): string {
  const fonts: Record<FontFamily, string> = {
    'sans-serif': "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    'serif': "Georgia, 'Times New Roman', 'Songti SC', SimSun, serif",
    'monospace': "'SF Mono', 'Fira Code', 'Consolas', 'Monaco', monospace"
  }
  return fonts[family]
}

/**
 * Update line height
 */
function updateLineHeight(height: number) {
  lineHeight.value = height
  document.documentElement.style.setProperty('--markdown-line-height', String(height))
  localStorage.setItem('markdown-line-height', String(height))
}

/**
 * Update content width
 */
function updateWidth(width: number) {
  contentWidth.value = width
  document.documentElement.style.setProperty('--markdown-content-width', `${width}px`)
  localStorage.setItem('markdown-content-width', String(width))
}

/**
 * Toggle reading mode
 */
function toggleReadingMode() {
  isReadingMode.value = !isReadingMode.value
  if (isReadingMode.value) {
    // Enter reading mode: maximize content area, hide distractions
    document.documentElement.classList.add('reading-mode')
    localStorage.setItem('markdown-reading-mode', 'true')
  } else {
    document.documentElement.classList.remove('reading-mode')
    localStorage.setItem('markdown-reading-mode', 'false')
  }
}

/**
 * Reset all typography settings to defaults
 */
function resetAll() {
  fontSize.value = 15
  fontFamily.value = 'sans-serif'
  lineHeight.value = 1.8
  contentWidth.value = 900
  isReadingMode.value = false

  updateFontSize()
  updateFontFamily('sans-serif')
  updateLineHeight(1.8)
  updateWidth(900)
  document.documentElement.classList.remove('reading-mode')

  localStorage.removeItem('markdown-font-size')
  localStorage.removeItem('markdown-font-family')
  localStorage.removeItem('markdown-line-height')
  localStorage.removeItem('markdown-content-width')
  localStorage.removeItem('markdown-reading-mode')
}

/**
 * Load saved settings on mount
 */
onMounted(() => {
  // Load font size
  const savedSize = localStorage.getItem('markdown-font-size')
  if (savedSize) {
    const parsed = parseInt(savedSize, 10)
    if (parsed >= minSize && parsed <= maxSize) {
      fontSize.value = parsed
    }
  }

  // Load font family
  const savedFamily = localStorage.getItem('markdown-font-family') as FontFamily | null
  if (savedFamily && ['sans-serif', 'serif', 'monospace'].includes(savedFamily)) {
    fontFamily.value = savedFamily
  }

  // Load line height
  const savedLineHeight = localStorage.getItem('markdown-line-height')
  if (savedLineHeight) {
    const parsed = parseFloat(savedLineHeight)
    if (lineHeights.includes(parsed)) {
      lineHeight.value = parsed
    }
  }

  // Load content width
  const savedWidth = localStorage.getItem('markdown-content-width')
  if (savedWidth) {
    const parsed = parseInt(savedWidth, 10)
    if (widths.some(w => w.value === parsed)) {
      contentWidth.value = parsed
    }
  }

  // Load reading mode
  const savedReadingMode = localStorage.getItem('markdown-reading-mode')
  if (savedReadingMode === 'true') {
    isReadingMode.value = true
    document.documentElement.classList.add('reading-mode')
  }

  // Apply all settings
  updateFontSize()
  updateFontFamily(fontFamily.value)
  updateLineHeight(lineHeight.value)
  updateWidth(contentWidth.value)
})

defineExpose({
  zoomIn,
  zoomOut,
  resetSize,
  toggleReadingMode
})
</script>

<template>
  <div class="font-controls" :class="{ 'panel-open': showPanel }">
    <!-- Main Controls Bar -->
    <div class="controls-bar">
      <!-- Font Size Controls -->
      <button
        class="font-btn"
        @click="zoomOut"
        :disabled="fontSize <= minSize"
        title="缩小字体"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          <line x1="8" y1="11" x2="14" y2="11"></line>
        </svg>
      </button>

      <span class="font-size-display" @click="resetSize" title="点击重置">
        {{ fontSize }}
      </span>

      <button
        class="font-btn"
        @click="zoomIn"
        :disabled="fontSize >= maxSize"
        title="放大字体"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          <line x1="11" y1="8" x2="11" y2="14"></line>
          <line x1="8" y1="11" x2="14" y2="11"></line>
        </svg>
      </button>

      <!-- Divider -->
      <span class="divider"></span>

      <!-- Expand Button -->
      <button
        class="font-btn expand-btn"
        @click="showPanel = !showPanel"
        :class="{ active: showPanel }"
        title="更多设置"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="4 14 10 14 10 20"></polyline>
          <polyline points="20 10 14 10 14 4"></polyline>
          <line x1="10" y1="14" x2="21" y2="3"></line>
          <line x1="3" y1="21" x2="14" y2="10"></line>
        </svg>
      </button>
    </div>

    <!-- Expanded Panel -->
    <Transition name="slide">
      <div v-if="showPanel" class="controls-panel">
        <!-- Tab Headers -->
        <div class="panel-tabs">
          <button
            class="tab-btn"
            :class="{ active: activeTab === 'font' }"
            @click="activeTab = 'font'"
          >
            字体
          </button>
          <button
            class="tab-btn"
            :class="{ active: activeTab === 'layout' }"
            @click="activeTab = 'layout'"
          >
            布局
          </button>
          <button
            class="tab-btn"
            :class="{ active: activeTab === 'mode' }"
            @click="activeTab = 'mode'"
          >
            模式
          </button>
        </div>

        <!-- Tab Content -->
        <div class="panel-content">
          <!-- Font Tab -->
          <div v-if="activeTab === 'font'" class="tab-pane">
            <!-- Font Family -->
            <div class="control-group">
              <label class="control-label">字体</label>
              <div class="button-group font-family-group">
                <button
                  v-for="font in fontFamilies"
                  :key="font.value"
                  class="option-btn"
                  :class="{ active: fontFamily === font.value }"
                  @click="updateFontFamily(font.value)"
                >
                  {{ font.label }}
                </button>
              </div>
            </div>

            <!-- Line Height -->
            <div class="control-group">
              <label class="control-label">行高</label>
              <div class="button-group line-height-group">
                <button
                  v-for="lh in lineHeights"
                  :key="lh"
                  class="option-btn"
                  :class="{ active: lineHeight === lh }"
                  @click="updateLineHeight(lh)"
                >
                  {{ lh }}
                </button>
              </div>
            </div>
          </div>

          <!-- Layout Tab -->
          <div v-if="activeTab === 'layout'" class="tab-pane">
            <!-- Content Width -->
            <div class="control-group">
              <label class="control-label">内容宽度</label>
              <div class="button-group width-group">
                <button
                  v-for="w in widths"
                  :key="w.value"
                  class="option-btn"
                  :class="{ active: contentWidth === w.value }"
                  @click="updateWidth(w.value)"
                >
                  {{ w.label }}
                </button>
              </div>
            </div>
          </div>

          <!-- Mode Tab -->
          <div v-if="activeTab === 'mode'" class="tab-pane">
            <!-- Reading Mode Toggle -->
            <div class="control-group">
              <button
                class="reading-mode-btn"
                :class="{ active: isReadingMode }"
                @click="toggleReadingMode"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                </svg>
                <span>{{ isReadingMode ? '退出阅读模式' : '进入阅读模式' }}</span>
              </button>
              <p class="mode-hint">阅读模式将隐藏侧边栏和工具栏，提供沉浸式阅读体验</p>
            </div>
          </div>
        </div>

        <!-- Panel Footer -->
        <div class="panel-footer">
          <button class="reset-btn" @click="resetAll">
            重置全部
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.font-controls {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
  z-index: 100;
}

.controls-bar {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem;
  background-color: var(--container-bg);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border: 1px solid var(--nav-border);
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.font-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  background-color: transparent;
  border: none;
  border-radius: 6px;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s ease;
}

.font-btn:hover:not(:disabled) {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-hover-text);
}

.font-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.font-btn.active {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-active-text);
}

.divider {
  width: 1px;
  height: 20px;
  background-color: var(--nav-border);
  margin: 0 0.25rem;
}

.font-size-display {
  min-width: 2.5rem;
  text-align: center;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--nav-link-hover-text);
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.font-size-display:hover {
  background-color: var(--nav-link-hover-bg);
  color: var(--nav-link-active-text);
}

/* Expanded Panel */
.controls-panel {
  width: 280px;
  background-color: var(--container-bg);
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  border: 1px solid var(--nav-border);
  overflow: hidden;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.panel-tabs {
  display: flex;
  border-bottom: 1px solid var(--nav-border);
}

.tab-btn {
  flex: 1;
  padding: 0.75rem 0.5rem;
  background: none;
  border: none;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  background-color: var(--nav-link-hover-bg);
}

.tab-btn.active {
  color: var(--nav-link-active-text);
  background-color: var(--nav-link-hover-bg);
  border-bottom: 2px solid var(--nav-link-active-text);
  margin-bottom: -1px;
}

.panel-content {
  padding: 1rem;
}

.tab-pane {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.control-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--nav-text);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.button-group {
  display: flex;
  gap: 0.25rem;
}

.option-btn {
  flex: 1;
  padding: 0.5rem 0.25rem;
  background-color: var(--page-bg);
  border: 1px solid var(--nav-border);
  border-radius: 6px;
  font-size: 0.75rem;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s ease;
}

.option-btn:hover {
  border-color: var(--nav-link-active-text);
}

.option-btn.active {
  background-color: var(--nav-link-active-text);
  border-color: var(--nav-link-active-text);
  color: white;
}

.font-family-group .option-btn {
  font-family: inherit;
}

.reading-mode-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.75rem 1rem;
  background-color: var(--page-bg);
  border: 1px solid var(--nav-border);
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s ease;
}

.reading-mode-btn:hover {
  border-color: var(--nav-link-active-text);
  background-color: var(--nav-link-hover-bg);
}

.reading-mode-btn.active {
  background-color: var(--nav-link-active-text);
  border-color: var(--nav-link-active-text);
  color: white;
}

.mode-hint {
  margin: 0;
  font-size: 0.6875rem;
  color: var(--nav-text);
  opacity: 0.7;
  line-height: 1.4;
}

.panel-footer {
  padding: 0.75rem 1rem;
  border-top: 1px solid var(--nav-border);
  background-color: var(--page-bg);
}

.reset-btn {
  width: 100%;
  padding: 0.5rem;
  background: none;
  border: 1px solid var(--nav-border);
  border-radius: 6px;
  font-size: 0.75rem;
  color: var(--nav-text);
  cursor: pointer;
  transition: all 0.2s ease;
}

.reset-btn:hover {
  background-color: var(--nav-link-hover-bg);
  border-color: var(--nav-link-active-text);
}

/* Transition animations */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.2s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

/* Responsive */
@media (max-width: 768px) {
  .font-controls {
    bottom: 5rem;
    right: 1rem;
  }

  .controls-panel {
    width: calc(100vw - 2rem);
    max-width: 300px;
  }
}
</style>
