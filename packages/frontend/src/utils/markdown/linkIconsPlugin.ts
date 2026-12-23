import type MarkdownIt from 'markdown-it'
import type Token from 'markdown-it/lib/token.mjs'
import { getLinkHostname, renderLinkIcon } from './linkIcons'

/** A longer first word has to be able to break on the narrowest phones. */
const LONGEST_KEPT_WHOLE = 28
const FIRST_WORD = new RegExp(
  `^(\\s*)(\\S{1,${LONGEST_KEPT_WHOLE}})(.*)$`,
  'su',
)

/**
 * Puts the icon of the site a link leads to in front of its text.
 *
 * Links within ETHBEAT get its icon too, relative or not. Links that lead to no
 * other page (#section, mailto:, tel:) get none, and neither do glossary terms,
 * linked images and links without text. article.css underlines those instead.
 */
export function linkIconsPlugin(md: MarkdownIt) {
  const defaultRender =
    md.renderer.rules.link_open ??
    ((tokens, index, options, _env, self) =>
      self.renderToken(tokens, index, options))

  md.renderer.rules.link_open = (tokens, index, options, env, self) => {
    // First, since the glossary plugin marks its links while rendering them
    const link = defaultRender(tokens, index, options, env, self)
    const hostname = getLinkHostname(tokens[index]?.attrGet('href'))
    const text = findText(tokens, index)
    if (
      !hostname ||
      !text ||
      tokens[index]?.attrGet('data-link-role') === 'glossary'
    ) {
      return link
    }

    const icon = renderLinkIcon(hostname)
    if (text.type !== 'text' && text.type !== 'code_inline') return link + icon

    // The icon shares an element that doesn't wrap with the first word, so a
    // line never ends between the two. The rest of the link wraps as usual.
    const [, space = '', word = '', rest = ''] =
      FIRST_WORD.exec(text.content) ?? []
    const { escapeHtml } = md.utils
    const html = `${space}<span class="article-link-start">${icon}${escapeHtml(word)}</span>${escapeHtml(rest)}`
    text.content = text.type === 'code_inline' ? `<code>${html}</code>` : html
    text.type = 'html_inline'
    return link
  }
}

/** Where the link's text starts, unless it has none or wraps an image. */
function findText(tokens: Token[], openIndex: number) {
  const closeIndex = tokens.findIndex(
    (token, index) => index > openIndex && token.type === 'link_close',
  )
  if (closeIndex === -1) return undefined
  const content = tokens.slice(openIndex + 1, closeIndex)
  const hasImage = content.some(
    (token) =>
      token.type === 'image' ||
      (token.type === 'html_inline' && /^<img\b/i.test(token.content)),
  )
  if (hasImage) return undefined
  return content.find(
    (token) => token.type !== 'html_inline' && token.content.trim() !== '',
  )
}
