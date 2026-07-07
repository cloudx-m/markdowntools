import { useState } from 'react'
import {
  FileText,
  FolderOpen,
  Save,
  Download,
  FilePlus,
  Eye,
  EyeOff,
  Github,
} from 'lucide-react'
import { useEditorStore } from '@/store/editorStore'
import ExportModal from '../ExportModal'

interface ToolbarProps {
  showPreview: boolean
  onTogglePreview: () => void
}

export default function Toolbar({ showPreview, onTogglePreview }: ToolbarProps) {
  const { content, fileName, setContent, setFileName, setModified, reset } = useEditorStore()
  const [showExportModal, setShowExportModal] = useState(false)

  const handleNew = () => {
    if (confirm('确定要新建文档吗？当前内容将丢失。')) {
      reset()
    }
  }

  const handleOpen = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.md,.txt'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (event) => {
          setContent(event.target?.result as string)
          setFileName(file.name)
          setModified(false)
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  const handleSave = () => {
    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    setModified(false)
  }

  return (
    <>
      <div className="flex items-center justify-between px-4 py-3 bg-dark-800 border-b border-dark-700">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-primary-400">
            <FileText size={24} />
            <span className="font-semibold text-lg">Markdown Tools</span>
          </div>
          <div className="h-6 w-px bg-dark-600 mx-2" />
          <span className="text-dark-400 text-sm truncate max-w-xs">
            {fileName}{' '}
            <span className="text-dark-500">{content.length} 字符</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleNew}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-dark-200 transition-colors"
            title="新建文档"
          >
            <FilePlus size={18} />
            <span className="hidden sm:inline">新建</span>
          </button>

          <button
            onClick={handleOpen}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-dark-200 transition-colors"
            title="打开文件"
          >
            <FolderOpen size={18} />
            <span className="hidden sm:inline">打开</span>
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white transition-colors"
            title="保存文件"
          >
            <Save size={18} />
            <span className="hidden sm:inline">保存</span>
          </button>

          <button
            onClick={() => setShowExportModal(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-dark-200 transition-colors"
            title="导出文件"
          >
            <Download size={18} />
            <span className="hidden sm:inline">导出</span>
          </button>

          <div className="h-6 w-px bg-dark-600 mx-2" />

          <button
            onClick={onTogglePreview}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              showPreview
                ? 'bg-primary-600 text-white'
                : 'bg-dark-700 text-dark-200 hover:bg-dark-600'
            }`}
            title="切换预览"
          >
            {showPreview ? <Eye size={18} /> : <EyeOff size={18} />}
            <span className="hidden sm:inline">预览</span>
          </button>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-dark-200 transition-colors"
            title="GitHub"
          >
            <Github size={18} />
          </a>
        </div>
      </div>

      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
      />
    </>
  )
}

