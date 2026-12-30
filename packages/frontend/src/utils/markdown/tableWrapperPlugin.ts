import type MarkdownIt from 'markdown-it'

export function tableWrapperPlugin(md: MarkdownIt) {
  const defaultOpen =
    md.renderer.rules.table_open ??
    ((tokens, idx, options, _env, self) =>
      self.renderToken(tokens, idx, options))

  const defaultClose =
    md.renderer.rules.table_close ??
    ((tokens, idx, options, _env, self) =>
      self.renderToken(tokens, idx, options))

  md.renderer.rules.table_open = (tokens, idx, options, env, self) =>
    `<div class="article-table">${defaultOpen(tokens, idx, options, env, self)}`

  md.renderer.rules.table_close = (tokens, idx, options, env, self) =>
    `${defaultClose(tokens, idx, options, env, self)}</div>`
}
