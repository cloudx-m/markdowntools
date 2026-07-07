import {
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Code,
  Code2,
  Link,
  Image,
  Table,
  Minus,
} from 'lucide-react'

interface EditorToolbarProps {
  onFormat: (format: string, wrap?: boolean) => void
}

const formatButtons = [
  { icon: Heading1, format: '# ', label: '标题1' },
  { icon: Heading2, format: '## ', label: '标题2' },
  { icon: Heading3, format: '### ', label: '标题3' },
  { type: 'divider' },
  { icon: Bold, format: '**', wrap: true, label: '粗体' },
  { icon: Italic, format: '*', wrap: true, label: '斜体' },
  { icon: Strikethrough, format: '~~', wrap: true, label: '删除线' },
  { type: 'divider' },
  { icon: Code, format: '`', wrap: true, label: '行内代码' },
  { icon: Code2, format: '\n```\n', wrap: true, label: '代码块' },
  { type: 'divider' },
  { icon: List, format: '- ', label: '无序列表' },
  { icon: ListOrdered, format: '1. ', label: '有序列表' },
  { type: 'divider' },
  { icon: Quote, format: '> ', label: '引用' },
  { icon: Link, format: '[](url)', wrap: true, label: '链接' },
  { icon: Image, format: '![](url)', label: '图片' },
  { icon: Table, format: '\n| 列1 | 列2 | 列3 |\n|-----|-----|-----|\n| 内容 | 内容 | 内容 |\n', label: '表格' },
  { icon: Minus, format: '\n---\n', label: '分隔线' },
]

export default function EditorToolbar({ onFormat }: EditorToolbarProps) {
  return (
    <div className="flex items-center gap-1 p-2 bg-dark-800 border-b border-dark-700 overflow-x-auto">
      {formatButtons.map((btn, index) => {
        if (btn.type === 'divider') {
          return <div key={index} className="w-px h-6 bg-dark-600 mx-1" />
        }
        const Icon = btn.icon!
        return (
          <button
            key={index}
            onClick={() => onFormat(btn.format!, btn.wrap)}
            className="p-2 rounded hover:bg-dark-700 text-dark-300 hover:text-primary-400 transition-colors"
            title={btn.label}
          >
            <Icon size={18} />
          </button>
        )
      })}
    </div>
  )
}