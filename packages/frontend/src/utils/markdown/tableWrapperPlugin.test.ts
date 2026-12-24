import { expect } from 'earl'
import { createMarkdown } from './createMarkdown'
import { tableWrapperPlugin } from './tableWrapperPlugin'

describe(tableWrapperPlugin.name, () => {
  const md = createMarkdown().use(tableWrapperPlugin)

  it('wraps rendered tables in a scrollable container', () => {
    const html = md.render(
      ['| View | Source |', '| --- | --- |', '| Preconfirmed | RPC |'].join(
        '\n',
      ),
    )

    expect(html).toEqual(
      '<div class="article-table"><table>\n<thead>\n<tr>\n<th>View</th>\n<th>Source</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Preconfirmed</td>\n<td>RPC</td>\n</tr>\n</tbody>\n</table>\n</div>',
    )
  })
})
