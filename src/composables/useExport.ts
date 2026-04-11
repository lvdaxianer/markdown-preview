/**
 * Composable for exporting markdown content as PDF or HTML
 *
 * @author lvdaxianerplus
 * @date 2026-04-11
 */

import { ref } from 'vue'

/**
 * Export state
 */
export function useExport() {
  // Loading state
  const isExporting = ref(false)

  /**
   * Export content as PDF
   *
   * @param element - DOM element to export
   * @param filename - Output filename (without extension)
   */
  async function exportToPdf(element: HTMLElement, filename: string = 'document'): Promise<void> {
    if (isExporting.value) return

    isExporting.value = true

    try {
      // Dynamically import html2pdf to reduce initial bundle size
      const html2pdf = (await import('html2pdf.js')).default

      const options = {
        margin: 10,
        filename: `${filename}.pdf`,
        image: { type: 'jpeg' as const, quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          logging: false,
          letterRendering: true
        },
        jsPDF: {
          unit: 'mm' as const,
          format: 'a4' as const,
          orientation: 'portrait' as const
        }
      }

      await html2pdf().set(options).from(element).save()
    } catch (error) {
      console.error('[导出PDF] 导出失败:', error)
      throw error
    } finally {
      isExporting.value = false
    }
  }

  /**
   * Export content as HTML
   *
   * @param element - DOM element to export
   * @param filename - Output filename (without extension)
   */
  async function exportToHtml(element: HTMLElement, filename: string = 'document'): Promise<void> {
    if (isExporting.value) return

    isExporting.value = true

    try {
      // Get the HTML content
      const htmlContent = element.innerHTML

      // Get document title from first h1 or use filename
      const title = element.querySelector('h1')?.textContent || filename

      // Create full HTML document
      const fullHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    /* Inline critical styles */
    :root {
      --page-bg: #f1f5f9;
      --container-bg: #ffffff;
      --page-text: #374151;
      --nav-text: #6b7280;
    }
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: var(--page-text);
      background-color: var(--container-bg);
      max-width: 900px;
      margin: 0 auto;
      padding: 2rem;
    }
    h1, h2, h3, h4, h5, h6 {
      margin-top: 1.5em;
      margin-bottom: 0.5em;
      font-weight: 600;
    }
    h1 { font-size: 2em; border-bottom: 1px solid #e5e7eb; padding-bottom: 0.3em; }
    h2 { font-size: 1.5em; }
    h3 { font-size: 1.25em; }
    p { margin: 1em 0; }
    code {
      background: #f3f4f6;
      padding: 0.2em 0.4em;
      border-radius: 3px;
      font-family: 'SF Mono', Consolas, monospace;
      font-size: 0.9em;
    }
    pre {
      background: #1f2937;
      color: #e5e7eb;
      padding: 1em;
      border-radius: 8px;
      overflow-x: auto;
    }
    pre code { background: none; padding: 0; }
    blockquote {
      border-left: 4px solid #6366f1;
      margin: 1em 0;
      padding-left: 1em;
      color: #6b7280;
    }
    table {
      border-collapse: collapse;
      width: 100%;
      margin: 1em 0;
    }
    th, td {
      border: 1px solid #e5e7eb;
      padding: 0.5em 1em;
      text-align: left;
    }
    th { background: #f9fafb; }
    img { max-width: 100%; height: auto; }
    a { color: #6366f1; }
    hr { border: none; border-top: 1px solid #e5e7eb; margin: 2em 0; }
    .katex-display { overflow-x: auto; }
  </style>
</head>
<body>
${htmlContent}
</body>
</html>`

      // Create blob and download
      const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${filename}.html`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('[导出HTML] 导出失败:', error)
      throw error
    } finally {
      isExporting.value = false
    }
  }

  return {
    isExporting,
    exportToPdf,
    exportToHtml
  }
}
