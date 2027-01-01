import { PARTY_ORDER } from '@l2beat/config/build/common/parties'
import { expect } from 'earl'
import { renderToStaticMarkup } from 'react-dom/server'
import { RedSlices } from './PrivacyProjectPage'

describe(RedSlices.name, () => {
  const values = PARTY_ORDER.map((id) => ({
    id,
    name: id,
    value: `Can harm as ${id}`,
    sentiment: id === 'app' ? ('bad' as const) : ('warning' as const),
    href: `#sovereignty-${id}`,
    powers: {},
  }))
  const render = (slices: typeof values, isUnderReview = false) =>
    renderToStaticMarkup(
      <RedSlices values={slices} isUnderReview={isUnderReview} />,
    )

  it('names only the red slices and links each to its ratings', () => {
    const html = render(values)
    expect(html.match(/href="[^"]+"/g)).toEqual(['href="#sovereignty-app"'])
    expect(html.split(/<[^>]+>/).join('')).toEqual('app can harm as app')
  })

  it('renders nothing without a red slice or during a review', () => {
    expect(render(values.filter((v) => v.sentiment !== 'bad'))).toEqual('')
    expect(render(values, true)).toEqual('')
  })
})
