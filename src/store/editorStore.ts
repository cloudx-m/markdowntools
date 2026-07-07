import { create } from 'zustand'

interface EditorStore {
  content: string
  fileName: string
  isModified: boolean
  setContent: (content: string) => void
  setFileName: (fileName: string) => void
  setModified: (modified: boolean) => void
  reset: () => void
}

const defaultContent = `# Welcome to Markdown Tools

一款功能丰富的Markdown工具，支持实时预览、编辑和格式转换。

## 功能特性

- ✨ **实时预览** - 所见即所得的编辑体验
- 📝 **格式工具栏** - 快捷添加格式
- 📤 **多格式导出** - 支持HTML、PDF、Word等格式
- 🎨 **代码高亮** - 支持多种编程语言

## 语法示例

### 标题

# 一级标题
## 二级标题
### 三级标题

### 文本格式

**粗体文本**
*斜体文本*
~~删除线~~

### 代码

\`\`\`javascript
function hello() {
  console.log('Hello, Markdown!');
}
\`\`\`

### 列表

- 无序列表项 1
- 无序列表项 2
  - 嵌套列表项

1. 有序列表项 1
2. 有序列表项 2

### 引用

> 这是一段引用文本
> 可以有多行

### 表格

| 功能 | 描述 | 状态 |
|------|------|------|
| 编辑 | Markdown编辑器 | ✅ |
| 预览 | 实时渲染预览 | ✅ |
| 导出 | 多种格式导出 | ✅ |

### 链接和图片

[访问官网](https://example.com)

---

开始编写你的Markdown文档吧！`

export const useEditorStore = create<EditorStore>((set) => ({
  content: defaultContent,
  fileName: 'untitled.md',
  isModified: false,
  setContent: (content) => set({ content, isModified: true }),
  setFileName: (fileName) => set({ fileName }),
  setModified: (modified) => set({ isModified: modified }),
  reset: () => set({ content: defaultContent, fileName: 'untitled.md', isModified: false }),
}))