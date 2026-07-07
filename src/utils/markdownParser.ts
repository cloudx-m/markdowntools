import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight: function (str: string, lang?: string) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(str, { language: lang }).value
      } catch (__) {
        // ignore
      }
    }
    return hljs.highlightAuto(str).value
  },
})

export const parseMarkdown = (content: string): string => {
  return md.render(content)
}

export const getLineCount = (content: string): number => {
  return content.split('\n').length
}