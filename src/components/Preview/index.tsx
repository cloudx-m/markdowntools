import { useEditorStore } from '@/store/editorStore'
import { parseMarkdown } from '@/utils/markdownParser'

export default function Preview() {
  const { content } = useEditorStore()
  const htmlContent = parseMarkdown(content)

  return (
    <div className="h-full bg-dark-900 overflow-auto">
      <div className="markdown-preview p-6">
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      </div>
    </div>
  )
}