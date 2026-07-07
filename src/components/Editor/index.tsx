import { useRef, useEffect, useCallback } from 'react'
import { useEditorStore } from '@/store/editorStore'
import { getLineCount } from '@/utils/markdownParser'
import EditorToolbar from './Toolbar'

interface EditorProps {
  onFormat: (format: string, wrap?: boolean) => void
}

export default function Editor({ onFormat }: EditorProps) {
  const { content, setContent } = useEditorStore()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const lineNumbersRef = useRef<HTMLDivElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      const textarea = e.currentTarget
      const start = textarea.selectionStart
      const end = textarea.selectionEnd
      const newValue = content.substring(0, start) + '  ' + content.substring(end)
      setContent(newValue)
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2
      }, 0)
    }
    if (e.key === 'Enter' && e.shiftKey) {
      e.preventDefault()
      const textarea = e.currentTarget
      const start = textarea.selectionStart
      const end = textarea.selectionEnd
      const newValue = content.substring(0, start) + '\n' + content.substring(end)
      setContent(newValue)
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 1
      }, 0)
    }
  }

  const syncScroll = useCallback(() => {
    if (textareaRef.current && lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop
    }
  }, [])

  useEffect(() => {
    syncScroll()
  }, [content, syncScroll])

  const lineCount = getLineCount(content)
  const lines = Array.from({ length: lineCount }, (_, i) => i + 1)

  return (
    <div className="flex h-full bg-dark-900">
      <div 
        ref={lineNumbersRef}
        className="line-numbers py-4 px-2 bg-dark-800 border-r border-dark-700 overflow-hidden select-none"
      >
        {lines.map((line) => (
          <div key={line} className="h-6 leading-6">
            {line}
          </div>
        ))}
      </div>
      <div className="flex-1 flex flex-col">
        <EditorToolbar onFormat={onFormat} />
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onScroll={syncScroll}
          className="editor-textarea flex-1 w-full p-4 bg-dark-900 text-dark-100 resize-none"
          placeholder="开始编写Markdown..."
          spellCheck={false}
        />
      </div>
    </div>
  )
}