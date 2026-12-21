import type { ProjectZkCatalogInfo } from '@l2beat/config'
import { expect, mockObject } from 'earl'
import type { ProjectDetailsSection } from '~/components/projects/sections/types'
import type { ProjectL2Entry } from '~/server/features/layer2s/project/getL2ProjectEntry'
import type { PrivacyProjectDetails } from '../getPrivacyProjectDetails'
import { addPrivacyToL2Entry } from './addPrivacyToL2Entry'

type TrustedSetups = ProjectZkCatalogInfo['trustedSetups']

describe(addPrivacyToL2Entry.name, () => {
  it('leaves out trusted setups the state validation section names', () => {
    const sections = getSections({ proverSetups: ['sp1'], setups: ['sp1'] })

    expect(sections.map((section) => section.props.id)).not.toInclude(
      'trusted-setups',
    )
    const validation = sections.find(
      (section) => section.type === 'StateValidationSection',
    )
    expect(validation?.props.aliasIds).toEqual(['trusted-setups'])
  })

  it('lists the trusted setups when the prover does not cover them all', () => {
    const ids = getSections({
      proverSetups: ['sp1'],
      setups: ['sp1', 'spend-circuit'],
    }).map((section) => section.props.id)

    expect(ids.slice(ids.indexOf('state-validation'))).toEqual([
      'state-validation',
      'trusted-setups',
      'contracts',
    ])
  })
})

function getSections({
  proverSetups,
  setups,
}: {
  proverSetups: string[]
  setups: string[]
}) {
  const entry = mockObject<ProjectL2Entry>({
    sections: [
      stateValidation(proverSetups),
      {
        type: 'ContractsSection',
        props: { id: 'contracts', title: 'Smart contracts' },
      } as ProjectDetailsSection,
    ],
  })
  const privacy = {
    slug: 'starfish',
    statuses: {},
    adversaries: { adversaries: [], cells: {} },
    assets: [],
    exitWindow: { walkawayTest: { passed: true } },
    trustedSetups: setups.map((id) => ({ id, proofSystem: { id } })),
  } as unknown as PrivacyProjectDetails
  return addPrivacyToL2Entry(entry, privacy).sections
}

function stateValidation(setups: string[]) {
  return {
    type: 'StateValidationSection',
    props: {
      id: 'state-validation',
      title: 'State validation',
      proverInfos: [
        {
          trustedSetups: {
            Groth16: {
              trustedSetups: setups.map((id) => ({ id })) as TrustedSetups,
            },
          },
        },
      ],
    },
  } as unknown as ProjectDetailsSection
}
