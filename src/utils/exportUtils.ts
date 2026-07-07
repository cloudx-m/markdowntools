import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'
import { parseMarkdown } from './markdownParser'

export type ExportFormat = 'html' | 'pdf' | 'docx' | 'txt'

interface ExportOptions {
  content: string
  fileName: string
}

export const exportToHTML = ({ content, fileName }: ExportOptions): void => {
  const htmlContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${fileName.replace('.md', '')}</title>
  <style>
    body { font-family: 'Inter', system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 2rem; line-height: 1.8; }
    h1 { color: #10b981; border-bottom: 1px solid #e5e7eb; padding-bottom: 0.5rem; }
    h2 { color: #059669; }
    h3 { color: #047857; }
    code { background: #f3f4f6; padding: 0.125rem 0.25rem; border-radius: 0.25rem; }
    pre { background: #1f2937; color: #f9fafb; padding: 1rem; border-radius: 0.5rem; overflow-x: auto; }
    pre code { background: none; padding: 0; }
    blockquote { border-left: 4px solid #10b981; padding-left: 1rem; color: #6b7280; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #e5e7eb; padding: 0.5rem; text-align: left; }
    th { background: #f3f4f6; }
    a { color: #3b82f6; }
  </style>
</head>
<body>
${parseMarkdown(content)}
</body>
</html>`

  downloadFile(htmlContent, `${fileName.replace('.md', '')}.html`, 'text/html')
}

export const exportToPDF = async ({ content, fileName }: ExportOptions): Promise<void> => {
  const htmlContent = parseMarkdown(content)
  
  const tempDiv = document.createElement('div')
  tempDiv.innerHTML = htmlContent
  tempDiv.style.cssText = `
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    font-size: 14px;
    line-height: 1.8;
    max-width: 600px;
    color: #000;
    padding: 40px;
    background: #fff;
    margin: 0;
    position: fixed;
    left: -9999px;
    top: 0;
  `
  document.body.appendChild(tempDiv)

  try {
    const canvas = await html2canvas(tempDiv, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
    })

    const imgData = canvas.toDataURL('image/png')
    const imgWidth = 210
    const pageHeight = 297
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    })

    let heightLeft = imgHeight
    let position = 0

    doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight
      doc.addPage()
      doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
    }

    doc.save(`${fileName.replace('.md', '')}.pdf`)
  } catch (error) {
    console.error('PDF export failed:', error)
    
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    })
    
    doc.setFontSize(12)
    const lines = content.substring(0, 5000).split('\n')
    let y = 20
    
    lines.forEach(line => {
      if (y > 280) {
        doc.addPage()
        y = 20
      }
      doc.text(line, 10, y)
      y += 8
    })
    
    doc.save(`${fileName.replace('.md', '')}.pdf`)
  } finally {
    document.body.removeChild(tempDiv)
  }
}

export const exportToDOCX = async ({ content, fileName }: ExportOptions): Promise<void> => {
  const htmlContent = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">
<head>
  <meta charset="UTF-8">
  <title>${fileName.replace('.md', '')}</title>
</head>
<body>
${parseMarkdown(content)}
</body>
</html>`

  downloadFile(htmlContent, `${fileName.replace('.md', '')}.html`, 'application/vnd.ms-word')
}

export const exportToTXT = ({ content, fileName }: ExportOptions): void => {
  downloadFile(content, `${fileName.replace('.md', '')}.txt`, 'text/plain')
}

const downloadFile = (content: string | Blob, fileName: string, mimeType: string): void => {
  const blob = typeof content === 'string' ? new Blob([content], { type: mimeType }) : content
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export const exportMap: Record<ExportFormat, (options: ExportOptions) => void | Promise<void>> = {
  html: exportToHTML,
  pdf: exportToPDF,
  docx: exportToDOCX,
  txt: exportToTXT,
}