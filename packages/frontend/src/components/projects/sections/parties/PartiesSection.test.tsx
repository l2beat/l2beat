import {
  defineParties,
  NO_TRUSTED_SETUP,
} from '@l2beat/config/build/common/parties'
import { expect } from 'earl'
import upperFirst from 'lodash/upperFirst'
import { IMPROVEMENTS } from '~/components/parties/partyDetails'
import { renderOnServer } from '~/test/tooltipMarkup'
import { withEmptyGlossary } from '~/test/withEmptyGlossary'
import { PartiesSection } from './PartiesSection'

const low = { sentiment: 'good', text: 'No access.' } as const
const parties = defineParties({
  scope: 'Deposit and withdraw ETH on Ethereum.',
  public: { privacy: low },
  app: {
    privacy: low,
    safety: {
      sentiment: 'bad',
      text: 'Updates can steal keys.',
      improvement: { to: 'good', text: 'Publish a pinned release.' },
    },
  },
  servers: {
    privacy: {
      sentiment: 'bad',
      text: 'The server reads your notes.',
      improvement: { to: 'warning', text: 'Move the notes to the device.' },
    },
    liveness: {
      sentiment: 'warning',
      text: 'You need custom software.',
      improvement: { to: 'good', text: 'Move the notes to the device.' },
    },
    safety: low,
  },
  keyholders: { privacy: low, liveness: low, safety: low },
  codebreaker: { privacy: low, safety: NO_TRUSTED_SETUP },
})

function renderSection(isUnderReview = false) {
  return renderOnServer(
    withEmptyGlossary(
      <PartiesSection
        id="sovereignty"
        title="Sovereignty"
        sectionOrder="2"
        projectName="Example"
        parties={parties}
        isUnderReview={isUnderReview}
      />,
    ),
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
        expect(html).toInclude(`id="${anchor}-${cell.property}"`)
      }
    }
  })

  it('lists each change once with every power it improves', () => {
    const html = renderSection()
    expect(html).toInclude(
      'id="sovereignty-improvements"',
      '2 changes',
      IMPROVEMENTS.after,
    )
    expect(html.split('Move the notes to the device.').length - 1).toEqual(1)
    expect(html).toInclude(
      'title="High risk to Limited risk"',
      'title="Limited risk to Low risk"',
    )
    expect(renderSection(true)).not.toInclude('sovereignty-improvements')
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
    expect(html).not.toInclude('aria-label="App: Safety at risk"')
  })
})
