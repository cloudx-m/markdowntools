# Markdown Tools

一款功能丰富的Markdown工具，提供实时预览、编辑、格式转换等核心功能，帮助用户高效编写和管理Markdown文档。

![Markdown Tools Preview](https://raw.githubusercontent.com/shelee/markdown-tools/main/docs/screenshot.png)

## ✨ 功能特性

### 📝 编辑器
- 实时Markdown编辑，支持语法高亮代码块
- 行号显示，滚动同步
- 格式化工具栏（标题、粗体、斜体、列表、引用、代码块等）
- Tab键支持，自动缩进

### 👁️ 实时预览
- 同步渲染Markdown为HTML
- 支持代码高亮（highlight.js）
- 支持表格、引用、链接等所有Markdown语法

### 📤 文件管理
- 新建文档
- 打开本地Markdown文件
- 保存到本地

### 📦 格式转换
- 导出为HTML
- 导出为PDF（支持中文）
- 导出为Word
- 导出为纯文本

## 🛠️ 技术栈

- **React 18** + **TypeScript**
- **TailwindCSS 3** - 深色主题设计
- **Markdown-it** - Markdown解析
- **Highlight.js** - 代码高亮
- **jsPDF** + **html2canvas** - PDF导出
- **Lucide React** - 图标库
- **Zustand** - 状态管理
- **Vite** - 构建工具

## 📦 安装与运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 🚀 使用指南

### 基本操作
1. 在左侧编辑器中编写Markdown内容
2. 右侧实时显示渲染效果
3. 使用顶部工具栏进行文件操作和格式转换

### 快捷键
- `Tab` - 插入缩进
- `Shift + Enter` - 换行

### 工具栏按钮
- **新建** - 创建新文档
- **打开** - 打开本地.md文件
- **保存** - 保存为.md文件
- **导出** - 选择格式导出（HTML/PDF/Word/TXT）
- **预览** - 切换预览显示

## 📁 项目结构

```
src/
├── components/          # 组件目录
│   ├── Editor/         # 编辑器组件
│   │   ├── index.tsx   # 主编辑器
│   │   └── Toolbar.tsx # 格式化工具栏
│   ├── Preview/        # 预览组件
│   ├── Toolbar/        # 顶部工具栏
│   └── ExportModal/    # 导出弹窗
├── store/              # 状态管理
│   └── editorStore.ts  # Zustand store
├── utils/              # 工具函数
│   ├── markdownParser.ts # Markdown解析器
│   └── exportUtils.ts    # 导出工具
├── types/              # 类型声明
│   └── modules.d.ts    # 模块类型定义
├── App.tsx             # 主应用组件
├── main.tsx            # 入口文件
└── index.css           # 全局样式
```

## 📄 示例文档

默认提供了一份示例文档，展示了各种Markdown语法：

```markdown
# 一级标题

## 二级标题

**粗体文本**
*斜体文本*

```javascript
function hello() {
  console.log('Hello, Markdown!');
}
```

- 列表项1
- 列表项2

> 引用文本
```

## 📝 许可证

MIT License

## 🤝 贡献

欢迎提交Issue和Pull Request！

---

⭐ 如果觉得这个项目对你有帮助，请给个Star！