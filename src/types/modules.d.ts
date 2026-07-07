declare module 'markdown-it' {
  interface MarkdownItOptions {
    html?: boolean
    xhtmlOut?: boolean
    breaks?: boolean
    langPrefix?: string
    linkify?: boolean
    typographer?: boolean
    quotes?: string
    highlight?: (str: string, lang?: string) => string
  }

  class MarkdownIt {
    constructor(options?: MarkdownItOptions)
    render(src: string): string
    renderInline(src: string): string
  }

  export default MarkdownIt
}

declare module 'html-docx-js' {
  export function asBlob(html: string): Promise<Blob>
}