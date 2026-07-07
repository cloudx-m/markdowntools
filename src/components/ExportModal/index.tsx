import { X, FileCode, FileText, FileSpreadsheet, File } from 'lucide-react'
import { useEditorStore } from '@/store/editorStore'
import { ExportFormat, exportMap } from '@/utils/exportUtils'

interface ExportModalProps {
  isOpen: boolean
  onClose: () => void
}

const formatOptions: { format: ExportFormat; label: string; icon: typeof FileCode; color: string }[] = [
  { format: 'html', label: 'HTML', icon: FileCode, color: 'text-orange-400' },
  { format: 'pdf', label: 'PDF', icon: FileText, color: 'text-red-400' },
  { format: 'docx', label: 'Word', icon: FileSpreadsheet, color: 'text-blue-400' },
  { format: 'txt', label: '纯文本', icon: File, color: 'text-gray-400' },
]

export default function ExportModal({ isOpen, onClose }: ExportModalProps) {
  const { content, fileName } = useEditorStore()

  const handleExport = async (format: ExportFormat) => {
    try {
      await exportMap[format]({ content, fileName })
      onClose()
    } catch (error) {
      console.error('导出失败:', error)
      alert('导出失败，请重试')
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-dark-800 rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-700">
          <h2 className="text-lg font-semibold text-dark-100">导出文档</h2>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-dark-700 text-dark-400 hover:text-dark-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <p className="text-dark-400 text-sm mb-4">选择导出格式：</p>
          <div className="grid grid-cols-2 gap-4">
            {formatOptions.map((option) => {
              const Icon = option.icon
              return (
                <button
                  key={option.format}
                  onClick={() => handleExport(option.format)}
                  className="flex flex-col items-center gap-3 p-4 rounded-lg bg-dark-700 hover:bg-dark-600 hover:border-primary-500 border border-transparent transition-all group"
                >
                  <Icon size={32} className={`${option.color} group-hover:scale-110 transition-transform`} />
                  <span className="text-dark-200 font-medium">{option.label}</span>
                  <span className="text-dark-500 text-xs">.{option.format}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="px-6 py-4 bg-dark-900 border-t border-dark-700">
          <button
            onClick={onClose}
            className="w-full py-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-dark-200 transition-colors"
          >
            取消
          </button>
        </div>
      </div>
    </div>
  )
}