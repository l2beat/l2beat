import { InMemoryCache } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { ProjectDetailsSection } from '~/components/projects/sections/types'
import { env } from '~/env'
import { fetchFromRouter } from '~/test/fetchFromRouter'
import { manifest } from '~/utils/Manifest'
import { createProjectRouter } from './ProjectRouter'

// Method: build the real pages of the projects that are in two sections, on
// mock data, and read the sections each page lists. Which projects those are
// comes from the real project database.
describe('sections of project pages', function () {
  this.timeout(20_000)

  const original = { mock: env.MOCK, interopChains: env.INTEROP_CHAINS }

  before(() => {
    env.MOCK = true
    env.INTEROP_CHAINS = ['ethereum', 'arbitrum', 'avalanche']
  })

  after(() => {
    env.MOCK = original.mock
    env.INTEROP_CHAINS = original.interopChains
  })

  it('lists the privacy sections on the page of a scaling project', async () => {
    const sections = await getSections('payy')
    const ids: string[] = sections.map((section) => section.props.id)

    // One value section: the privacy page's is the same TVS config.
    expect(aliasIdsOf(sections, 'tvs')).toEqual(['privacy-tvl'])
    // Opens with what the protocol is and hides, then follows the L2 page.
    expect(ids.filter((id) => PAYY_ORDER.includes(id))).toEqual(PAYY_ORDER)
    expect(ids).not.toInclude('privacy-tvl')
    expectUnique(ids)
  })

  it('adds the privacy risks to the scaling risk summary', async () => {
    const sections = await getSections('payy')
    const riskSummary = sections.find(
      (section) => section.type === 'RiskSummarySection',
    )

    expect(
      riskSummary?.props.riskGroups.map((group) => group.name) ?? [],
    ).toInclude('Privacy can be lost if')
    const items =
      riskSummary?.props.riskGroups.flatMap((group) => group.items) ?? []
    expect(
      items.filter((item) => item.isCritical).map((item) => item.referencedId),
    ).toEqual(['contracts', 'data-availability'])
    expect(
      items.filter((item) => item.text.includes('becomes unavailable')).length,
    ).toEqual(1)
  })

  for (const [slug, extractor] of [
    ['privacy-pools', 'privacyPoolsRootUpdated'],
    ['privacy-pools-v2', 'privacyPoolsV2AspRootUpdated'],
  ] as const) {
    it(`keeps the correct approved list on the merged ${slug} page`, async () => {
      const sections = await getSections(slug)
      const list = sections.find((s) => s.type === 'PrivacyApprovedListSection')
      expect(list?.props.extractor).toEqual(extractor)
      const ids = sections.map((section) => section.props.id)
      expect(ids).toInclude('privacy-approved-list', 'verifiers')
      expectUnique(ids)
    })
  }

  it('lists the ZK Catalog sections on the page of a privacy protocol', async () => {
    const sections = await getSections('tornado-cash')
    const ids = sections.map((section) => section.props.id)

    expect(ids).toInclude('privacy-adversaries', 'verifiers')
    const flows = sections.find((s) => s.type === 'PrivacyFlowsSection')
    expect(
      flows?.props.assets.some((asset) => asset.buckets.length > 1),
    ).toEqual(true)
    // The catalog's trusted setups, which name the verifiers of each.
    expect(
      sections.find((section) => section.props.id === 'trusted-setups')?.props
        .title,
    ).toEqual('Trusted setups')
    expect(ids.indexOf('upgrades-and-governance')).toBeLessThan(
      ids.indexOf('trusted-setups'),
    )
    // One value section: the catalog's is the same value.
    expect(ids).not.toInclude('tvs')
    expect(aliasIdsOf(sections, 'privacy-tvl')).toEqual(['tvs'])
    expectUnique(ids)
  })

  it('warns about a single participant setup on a privacy page too', async () => {
    const { zkCatalog } = await getProps('zkapi')
    expect(zkCatalog.trustedSetupWarnings.length).toEqual(1)
  })

  it('keeps Avalanche network flows separate from Avalanche Bridge', async () => {
    const { entry } = await getProps('avalanche')
    expect(entry.name).toEqual('Avalanche')
    expect(entry.canonicalBridge?.name).toEqual('Avalanche Bridge')
    expect(entry.canonicalBridge?.slug).toEqual('avalanche-bridge')
    expect(
      entry.sections.map((s: ProjectDetailsSection) => s.props.id),
    ).toEqual(['interop-flows'])
    expect(entry.sections[0].props.canonicalProtocolId).toEqual('avalanche')

    const { projectEntry } = await getProps('avalanche-bridge')
    expect(projectEntry.id).toEqual('avalanche')
    expect(projectEntry.name).toEqual('Avalanche Bridge')
    expect(
      projectEntry.sections.map((s: ProjectDetailsSection) => s.props.id),
    ).toInclude('interop-volume')
  })
})

const PAYY_ORDER = [
  'detailed-description',
  'privacy-adversaries',
  'tvs',
  'risk-summary',
  'risk-analysis',
  'exit-window',
  'da-layer',
  'state-validation',
  'trusted-setups',
  'upgrades-and-governance',
  'operator',
  'contracts',
]

async function getSections(slug: string): Promise<ProjectDetailsSection[]> {
  const props = await getProps(slug)
  return (props.projectEntry ?? props.entry).sections
}

async function getProps(slug: string) {
  const router = createProjectRouter(
    manifest,
    async (data) => JSON.stringify(data.ssr.props),
    new InMemoryCache({ enabled: false }),
  )
  const response = await fetchFromRouter(router, `/projects/${slug}`, {
    headers: { Accept: 'text/html' },
  })
  expect(response.status).toEqual(200)
  return response.json()
}

function aliasIdsOf(sections: ProjectDetailsSection[], id: string) {
  const section = sections.find((section) => section.props.id === id)
  return (section?.props as { aliasIds?: string[] } | undefined)?.aliasIds
}

function expectUnique(ids: string[]) {
  expect(ids).toEqual([...new Set(ids)])
}
