/**
 * i18n configuration and setup
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { createI18n } from 'vue-i18n'
import zhCN from './zh-CN'
import enUS from './en-US'

/**
 * Available locales
 */
export const availableLocales = [
  {
    code: 'zh-CN',
    name: '中文',
    file: zhCN
  },
  {
    code: 'en-US',
    name: 'English',
    file: enUS
  }
] as const

export type LocaleCode = typeof availableLocales[number]['code']

/**
 * Get saved locale from localStorage
 */
function getSavedLocale(): LocaleCode {
  const saved = localStorage.getItem('locale')
  if (saved && availableLocales.some(locale => locale.code === saved)) {
    return saved as LocaleCode
  }

  // Try to detect browser language
  const browserLang = navigator.language
  if (browserLang.startsWith('zh')) {
    return 'zh-CN'
  }
  if (browserLang.startsWith('en')) {
    return 'en-US'
  }

  return 'zh-CN'
}

/**
 * Create i18n instance
 */
const i18n = createI18n({
  legacy: false, // Use Composition API mode
  locale: getSavedLocale(),
  fallbackLocale: 'zh-CN',
  messages: {
    'zh-CN': zhCN,
    'en-US': enUS
  }
})

/**
 * Set locale and persist to localStorage
 */
export function setLocale(locale: LocaleCode) {
  i18n.global.locale.value = locale
  localStorage.setItem('locale', locale)
  document.documentElement.setAttribute('lang', locale)
}

/**
 * Get current locale
 */
export function getLocale(): LocaleCode {
  return i18n.global.locale.value as LocaleCode
}

export default i18n
