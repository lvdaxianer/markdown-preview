/**
 * Markdown Preview Library Entry
 *
 * 暴露 renderMarkdownPreview 方法，允许通过 UMD/ESM 方式引入并渲染 Markdown 预览
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { createApp, type App } from 'vue'
import { createI18n } from 'vue-i18n'
import MarkdownPreviewComponent from './MarkdownPreview.vue'
import enUS from '../i18n/en-US'
import zhCN from '../i18n/zh-CN'
import '../styles/markdown.css'
import 'katex/dist/katex.min.css'

/**
 * Markdown Preview 渲染选项
 */
export interface RenderOptions {
  /** Markdown 内容 */
  content: string
  /** 主题：light | dark | system */
  theme?: 'light' | 'dark' | 'system'
  /** 语言：en-US | zh-CN */
  language?: 'en-US' | 'zh-CN'
}

/**
 * 渲染 Markdown 预览到指定 DOM 元素
 *
 * @param container - 目标 DOM 元素
 * @param options - 渲染配置选项
 * @returns 销毁函数，调用后可卸载预览实例
 * @author lvdaxianerplus
 * @date 2026-04-11
 */
export function renderMarkdownPreview(
  container: HTMLElement,
  options: RenderOptions
): () => void {
  // 创建 i18n 实例
  const i18n = createI18n({
    legacy: false,
    locale: options.language || 'zh-CN',
    fallbackLocale: 'en-US',
    messages: {
      'en-US': enUS,
      'zh-CN': zhCN
    }
  })

  // 创建 Vue app
  const app: App = createApp(MarkdownPreviewComponent, {
    content: options.content,
    initialTheme: options.theme || 'light'
  })

  // 使用 i18n 插件
  app.use(i18n)

  // 挂载到容器
  app.mount(container)

  // 返回销毁函数
  return () => {
    app.unmount()
  }
}

/**
 * 默认导出
 */
export default {
  render: renderMarkdownPreview
}
