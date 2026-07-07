import { useState, useCallback } from 'react'
import Toolbar from '@/components/Toolbar'
import Editor from '@/components/Editor'
import Preview from '@/components/Preview'
import { useEditorStore } from '@/store/editorStore'

export default function App() {
  const [showPreview, setShowPreview] = useState(true)
  const { content, setContent } = useEditorStore()

  const handleFormat = useCallback((format: string, wrap?: boolean) => {
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = content.substring(start, end)

    let newContent: string
    if (wrap) {
      newContent = content.substring(0, start) + format + selectedText + format + content.substring(end)
    } else {
      newContent = content.substring(0, start) + format + content.substring(end)
    }

    setContent(newContent)

    setTimeout(() => {
      if (wrap && selectedText) {
        textarea.selectionStart = start + format.length
        textarea.selectionEnd = end + format.length
      } else {
        textarea.selectionStart = textarea.selectionEnd = start + format.length
      }
      textarea.focus()
    }, 0)
  }, [content, setContent])

  return (
    <div className="h-screen flex flex-col bg-dark-900">
      <Toolbar showPreview={showPreview} onTogglePreview={() => setShowPreview(!showPreview)} />
      <div className="flex-1 flex overflow-hidden">
        <div className={`${showPreview ? 'w-1/2' : 'w-full'} h-full border-r border-dark-700`}>
          <Editor onFormat={handleFormat} />
        </div>
        {showPreview && (
          <div className="w-1/2 h-full">
            <Preview />
          </div>
        )}
      </div>
    </div>
  )
}