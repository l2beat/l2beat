import {
  defineParties,
  NO_TRUSTED_SETUP,
} from '@l2beat/config/build/common/parties'
import { expect } from 'earl'
import upperFirst from 'lodash/upperFirst'
import { renderOnServer } from '~/test/tooltipMarkup'
import { PartiesSection } from './PartiesSection'

const low = { sentiment: 'good', text: 'No access.' } as const
const parties = defineParties({
  scope: 'Deposit and withdraw ETH on Ethereum.',
  public: { see: low },
  app: {
    see: low,
    take: { sentiment: 'bad', text: 'Updates can steal keys.' },
  },
  servers: { see: low, stop: low, take: low },
  keyholders: { see: low, stop: low, take: low },
  codebreaker: { see: low, take: NO_TRUSTED_SETUP },
})

function renderSection(isUnderReview = false) {
  return renderOnServer(
    <PartiesSection
      id="sovereignty"
      title="Sovereignty"
      sectionOrder="2"
      parties={parties}
      isUnderReview={isUnderReview}
    />,
  )
}

describe(PartiesSection.name, () => {
  it('links each slice and label to the same detail with a single tab stop', () => {
    const html = renderSection()
    const links =
      html.match(/<a [^>]*href="#sovereignty-[^"]+"[^>]*>.*?<\/a>/g) ?? []
    expect(links.length).toEqual(5)
    for (const [i, slice] of parties.slices.entries()) {
      const anchor = `sovereignty-${slice.id}`
      expect(links[i] ?? '').toInclude(
        `href="#${anchor}"`,
        `aria-label="${slice.label}: ${slice.value}"`,
        `<title>${upperFirst(slice.description)}</title>`,
        '<path',
        `>${slice.label}</text>`,
      )
      expect(html).toInclude(`id="${anchor}"`, parties.scope)
      for (const cell of slice.cells) {
        expect(html).toInclude(`id="${anchor}-${cell.verb}"`)
      }
    }
  })

  it('omits the privacy assumption for projects without privacy steps', () => {
    expect(renderSection()).not.toInclude('We assume', '#stay-private')
  })

  it('keeps navigation available without announcing preliminary ratings', () => {
    const html = renderSection(true)
    expect(html).toInclude(
      'href="#sovereignty-app"',
      'aria-label="App: Under review"',
    )
    expect(html).not.toInclude('aria-label="App: Can take"')
  })
})
