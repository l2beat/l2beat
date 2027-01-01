import { defineParties } from '@l2beat/config/build/common/parties'
import { expect } from 'earl'
import upperFirst from 'lodash/upperFirst'
import {
  getPartyImprovements,
  IMPROVEMENTS,
} from '~/components/parties/partyDetails'
import { renderOnServer } from '~/test/tooltipMarkup'
import { withEmptyGlossary } from '~/test/withEmptyGlossary'
import { PartiesSection } from './PartiesSection'

const low = { sentiment: 'good', text: 'No access.' } as const
const parties = defineParties({
  scope: 'Deposit and withdraw ETH on Ethereum.',
  public: { privacy: low },
  app: {
    who: 'App',
    privacy: low,
    safety: {
      sentiment: 'bad',
      text: 'Updates can steal keys.',
      improvement: { to: 'good', text: 'Publish a pinned release.' },
    },
  },
  servers: {
    who: 'Server',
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
  keyholders: { who: 'Multisig', privacy: low, liveness: low, safety: low },
  codebreaker: { privacy: low, safety: low },
})

function renderSection(isUnderReview = false) {
  return renderOnServer(
    withEmptyGlossary(
      <PartiesSection
        id="sovereignty"
        title="Sovereignty"
        sectionOrder="2"
        parties={parties}
        isUnderReview={isUnderReview}
        hideChildrenIfUnderReview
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

  it('puts the changes that move a slice before the others', () => {
    const [app, servers] = getPartyImprovements(parties)
    expect([app?.from, app?.to]).toEqual(['bad', 'good'])
    expect([servers?.from, servers?.to]).toEqual(['bad', 'warning'])
    expect(servers?.next.map((c) => c.text)).toEqual([
      'Move the notes to the device.',
    ])
    expect(servers?.later).toEqual([])
  })

  it('starts with the change that the project names', () => {
    const red = (text: string) =>
      ({
        sentiment: 'bad',
        text: 'Harm.',
        improvement: { to: 'good', text },
      }) as const
    const milestones = getPartyImprovements(
      defineParties({
        scope: 'Deposit and withdraw ETH on Ethereum.',
        start: { party: 'servers', property: 'safety' },
        public: { privacy: low },
        app: { who: 'App', privacy: low, safety: red('One.') },
        servers: {
          who: 'Server',
          privacy: red('Two.'),
          liveness: low,
          safety: red('Three.'),
        },
        keyholders: { who: 'None', privacy: low, liveness: low, safety: low },
        codebreaker: { privacy: low, safety: low },
      }),
    )
    expect(
      milestones.flatMap(({ next }) => next.map(({ text }) => text)),
    ).toEqual(['Three.', 'Two.', 'One.'])
  })

  it('moves a slice by everything that one change improves', () => {
    const text = 'Move the notes to the device.'
    const improvement = { to: 'good', text } as const
    const [app] = getPartyImprovements({
      ...parties,
      slices: parties.slices.slice(1, 2).map((slice) => ({
        ...slice,
        cells: [
          { ...low, property: 'privacy', sentiment: 'bad', improvement },
          { ...low, property: 'safety', sentiment: 'warning', improvement },
        ],
      })),
    })
    expect([app?.from, app?.to]).toEqual(['bad', 'good'])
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
  })

  it('omits the privacy assumption for projects without privacy steps', () => {
    expect(renderSection()).not.toInclude('We assume', '#stay-private')
  })

  it('hides preliminary ratings during a review', () => {
    expect(renderSection()).toInclude('Can take funds')
    expect(renderSection(true)).not.toInclude('Can take funds')
  })
})
