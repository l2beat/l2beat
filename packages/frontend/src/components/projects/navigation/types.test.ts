import { expect } from 'earl'
import type { ProjectDetailsSection } from '../sections/types'
import { projectDetailsToNavigationSections } from './types'

describe(projectDetailsToNavigationSections.name, () => {
  const section = (id: string, title = id) =>
    ({
      type: 'MarkdownSection',
      props: { id, title, content: '' },
    }) as unknown as ProjectDetailsSection

  it('groups an L2 + Privacy page without placing description or governance in wrong groups', () => {
    const nav = projectDetailsToNavigationSections([
      section('tvs', 'Value secured'),
      section('onchain-costs', 'Onchain costs'),
      section('liveness', 'Liveness'),
      section('milestones-and-incidents', 'Milestones & incidents'),
      section('detailed-description', 'Protocol description'),
      section('risk-summary', 'Risk summary'),
      section('risk-analysis', 'Scaling risks'),
      section('privacy-adversaries', 'Privacy risks'),
      section('exit-window', 'Privacy exit window'),
      section('trusted-setups', 'Trusted setup'),
      section('da-layer', 'Data availability'),
      section('state-validation', 'State validation'),
      section('operator', 'Operator'),
      section('upgrades-and-governance', 'Upgrades & governance'),
      section('updates', 'Updates'),
      section('permissions', 'Permissions'),
      section('contracts', 'Smart contracts'),
    ])

    expect(
      nav
        .filter((item) => item.groupTitle)
        .map((item) => [item.groupTitle, item.id]),
    ).toEqual([
      ['Metrics', 'tvs'],
      ['Overview', 'detailed-description'],
      ['Risks', 'risk-summary'],
      ['Technology', 'trusted-setups'],
      ['Governance & onchain', 'upgrades-and-governance'],
    ])
  })

  it('groups a Privacy + ZK Catalog page cleanly across overview, privacy, metrics, risks, tech and governance', () => {
    const nav = projectDetailsToNavigationSections([
      section('detailed-description', 'Protocol description'),
      section('privacy-adversaries', 'Privacy'),
      section('stay-private', 'How to stay private'),
      section('privacy-tvl', 'Value locked'),
      section('privacy-anonymity-set', 'Anonymity sets'),
      section('privacy-flows', 'Flows'),
      section('privacy-assets-breakdown', 'Assets breakdown'),
      section('milestones-and-incidents', 'Milestones & incidents'),
      section('risk-summary', 'Risk summary'),
      section('exit-window', 'Exit window'),
      section('trusted-setups', 'Trusted setups'),
      section('verifiers', 'Verifier IDs'),
      section('upgrades-and-governance', 'Upgrades & governance'),
      section('updates', 'Ossification & updates'),
      section('permissions', 'Permissions'),
      section('contracts', 'Smart contracts'),
    ])

    expect(
      nav
        .filter((item) => item.groupTitle)
        .map((item) => [item.groupTitle, item.id]),
    ).toEqual([
      ['Overview', 'detailed-description'],
      ['Privacy', 'privacy-adversaries'],
      ['Metrics', 'privacy-tvl'],
      ['Risks', 'risk-summary'],
      ['Technology', 'trusted-setups'],
      ['Governance & onchain', 'upgrades-and-governance'],
    ])
  })
})
