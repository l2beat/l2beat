import { expect } from 'earl'
import { createMarkdown } from './createMarkdown'
import { glossaryPlugin } from './glossaryPlugin'
import { renderLinkIcon } from './linkIcons'
import { linkIconsPlugin } from './linkIconsPlugin'
import { mathPlugin } from './mathPlugin'
import { outLinksPlugin } from './outlinksPlugin'

// Why: articles don't underline links, so the icon has to be on every link that
// leads to another page. It must stay with the link's first word, and the text
// must stay as written, or readers can't find it with their browser's search.
// How: render links the way articles do and compare the HTML.
describe(linkIconsPlugin.name, () => {
  const markdown = createMarkdown().use(outLinksPlugin).use(linkIconsPlugin)
  const render = (text: string) => markdown.renderInline(text)
  const icon = renderLinkIcon('github.com')
  const start = (word: string) =>
    `<span class="article-link-start">${icon}${word}</span>`
  const link = (content: string) =>
    `<a href="https://github.com" target="_blank" rel="noreferrer noopener">${content}</a>`

  it('keeps the icon and the first word together, and lets the rest wrap', () => {
    expect(render('see [two words](https://github.com).')).toEqual(
      `see ${link(`${start('two')} words`)}.`,
    )
    expect(render('**[bold](https://github.com)**')).toEqual(
      `<strong>${link(start('bold'))}</strong>`,
    )
  })

  it('finds the first word inside code and emphasis', () => {
    expect(render('[`a b` c](https://github.com)')).toEqual(
      link(`<code>${start('a')} b</code> c`),
    )
    expect(render('[**a b** c](https://github.com)')).toEqual(
      link(`<strong>${start('a')} b</strong> c`),
    )
    expect(render('[<b>a b</b> c](https://github.com)')).toEqual(
      link(`<b>${start('a')} b</b> c`),
    )
  })

  it('goes before math that the link starts with', () => {
    const html = createMarkdown()
      .use(linkIconsPlugin)
      .use(mathPlugin)
      .renderInline('[$x$ is small](https://github.com)')
    expect(html).toInclude(`>${icon}<span class="katex">`)
    expect(html).toInclude(' is small</a>')
  })

  it('goes after a space that the link starts with', () => {
    expect(render('Karma[ published a post](https://github.com)')).toEqual(
      `Karma${link(` ${start('published')} a post`)}`,
    )
  })

  it('lets a long first word break, as phones are narrow', () => {
    expect(
      render('[ConfirmationResultMessage.scala:31](https://github.com)'),
    ).toEqual(link(`${start('ConfirmationResultMessage.sc')}ala:31`))
  })

  it('adds nothing to the text, visible or not', () => {
    for (const text of ['on [batch 69,081](/a) (first)', '([`x.rs`](/a))']) {
      const plain = createMarkdown().renderInline(text)
      expect(textOf(render(text))).toEqual(textOf(plain))
    }
  })

  it('escapes the text it moves', () => {
    expect(render('[<3 & "more" <](https://github.com)')).toEqual(
      link(`${start('&lt;3')} &amp; “more” &lt;`),
    )
    expect(render('[`<script>` tag](https://github.com)')).toEqual(
      link(`<code>${start('&lt;script&gt;')}</code> tag`),
    )
  })

  it('skips links that lead to no other page', () => {
    for (const href of [
      '#section',
      'mailto:hello@ethbeat.org',
      'tel:+48123456789',
      '',
      'https://',
    ]) {
      expect(render(`[some text](${href})`)).toInclude('>some text</a>')
    }
  })

  it('skips links without text and linked images', () => {
    for (const content of [
      '',
      ' ',
      '&nbsp;',
      '![alt](/a.png)',
      '<img src="/a.png">',
      'text and ![alt](/a.png)',
    ]) {
      const html = render(`[${content}](https://github.com)`)
      expect(html).toInclude('<a href="https://github.com"')
      expect(html).not.toInclude('article-link-icon')
    }
    // but not the links after them
    expect(
      render('[![a](/a.png)](https://github.com) [text](https://github.com)'),
    ).toInclude(link(start('text')))
  })

  it('skips glossary terms, whichever plugin comes first', () => {
    for (const md of [
      createMarkdown().use(linkIconsPlugin).use(glossaryPlugin),
      createMarkdown().use(glossaryPlugin).use(linkIconsPlugin),
    ]) {
      const html = md.renderInline('[blob](/glossary#blob?description=Data)')
      expect(html).toInclude('data-link-role="glossary"')
      expect(html).not.toInclude('article-link-icon')
    }
  })
})

function textOf(html: string) {
  return html.replace(/<[^>]*>/g, '')
}
