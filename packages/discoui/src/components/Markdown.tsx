import MarkdownIt from 'markdown-it'
import { cn } from '../utils/cn'

interface MarkdownProps {
  children: string
  inline?: boolean
  className?: string
  allowHtml?: boolean
}

function highlightDiff(str: string, escapeHtml: (s: string) => string): string {
  const lines = str.split('\n').map((line) => {
    const escaped = escapeHtml(line)
    // File markers (+++ / ---) are not add/remove lines; check first.
    if (line.startsWith('+++') || line.startsWith('---')) {
      return `<span class="mdc-diff-meta">${escaped}</span>`
    }
    if (line.startsWith('+')) {
      return `<span class="mdc-diff-add">${escaped}</span>`
    }
    if (line.startsWith('-')) {
      return `<span class="mdc-diff-del">${escaped}</span>`
    }
    if (line.startsWith('@@')) {
      return `<span class="mdc-diff-hunk">${escaped}</span>`
    }
    return escaped
  })
  return `<pre class="mdc-diff"><code>${lines.join('\n')}</code></pre>`
}

function isFileUrl(url: string): boolean {
  return /^file:/i.test(url.trim())
}

// Browsers block file:// links from http:// pages, and markdown-it normally
// leaves them as raw `[label](file:///...)` text. Parse them and drop the
// anchor tokens so only the readable label remains.
function stripFileLinks(markdown: MarkdownIt) {
  const defaultValidateLink = markdown.validateLink.bind(markdown)
  markdown.validateLink = (url) => isFileUrl(url) || defaultValidateLink(url)

  markdown.core.ruler.push('strip_file_links', (state) => {
    for (const token of state.tokens) {
      if (token.type !== 'inline' || token.children === null) {
        continue
      }
      const stack: boolean[] = []
      token.children = token.children.filter((child) => {
        if (child.type === 'link_open') {
          const href = child.attrGet('href') ?? ''
          const drop = isFileUrl(href)
          stack.push(drop)
          return !drop
        }
        if (child.type === 'link_close') {
          return !(stack.pop() ?? false)
        }
        return true
      })
    }
  })
}

function createMarkdown(options: { allowHtml: boolean }): MarkdownIt {
  const markdown: MarkdownIt = MarkdownIt({
    html: options.allowHtml,
    linkify: true,
    typographer: true,
    highlight: (str, lang) =>
      lang === 'diff' ? highlightDiff(str, markdown.utils.escapeHtml) : '',
  })

  stripFileLinks(markdown)

  // Render every markdown anchor as a safe external link (new tab, no referrer).
  const defaultLinkOpen =
    markdown.renderer.rules.link_open ??
    ((tokens, idx, options, _env, self) =>
      self.renderToken(tokens, idx, options))

  markdown.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    if (token) {
      const setAttr = (name: string, value: string) => {
        const i = token.attrIndex(name)
        if (i < 0) {
          token.attrPush([name, value])
        } else {
          const attr = token.attrs?.[i]
          if (attr) {
            attr[1] = value
          }
        }
      }
      setAttr('target', '_blank')
      setAttr('rel', 'noopener noreferrer')
    }
    return defaultLinkOpen(tokens, idx, options, env, self)
  }

  return markdown
}

const markdownWithHtml = createMarkdown({ allowHtml: true })
const markdownWithoutHtml = createMarkdown({ allowHtml: false })

export function renderMarkdown(
  text: string,
  options?: { inline?: boolean; allowHtml?: boolean },
) {
  const markdown =
    options?.allowHtml === false ? markdownWithoutHtml : markdownWithHtml
  return options?.inline ? markdown.renderInline(text) : markdown.render(text)
}

export function Markdown(props: MarkdownProps) {
  const Comp = props.inline ? 'span' : 'div'
  const rendered = renderMarkdown(props.children, {
    inline: props.inline,
    allowHtml: props.allowHtml,
  })

  return (
    <Comp
      className={cn('mdc', props.className)}
      dangerouslySetInnerHTML={{ __html: rendered }}
    />
  )
}
