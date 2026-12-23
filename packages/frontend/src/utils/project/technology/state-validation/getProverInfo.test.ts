import { expect } from 'earl'
import type { TrustedSetupsByProofSystem } from '~/server/features/zk-catalog/utils/getTrustedSetupsWithVerifiersAndAttesters'
import { needsNoTrustedSetup } from './getProverInfo'

describe(needsNoTrustedSetup.name, () => {
  it('is true when every used proof system has a transparent setup', () => {
    expect(needsNoTrustedSetup(setups('TransparentSetup'))).toEqual(true)
  })

  it('is false when the project uses a SNARK wrap with a ceremony', () => {
    expect(needsNoTrustedSetup(setups('AztecIgnition'))).toEqual(false)
    expect(
      needsNoTrustedSetup(setups('TransparentSetup', 'AztecIgnition')),
    ).toEqual(false)
  })
})

function setups(...ids: string[]): TrustedSetupsByProofSystem {
  return Object.fromEntries(
    ids.map((id) => [
      `system-${id}`,
      {
        trustedSetups: [
          {
            id,
            name: id,
            risk: 'N/A',
            shortDescription: '',
            proofSystem: { id, type: 'STARK', name: id, description: '' },
          },
        ],
        verifiers: {},
        projectsUsedIn: [],
        projectsUsedInByStatus: {},
      },
    ]),
  )
}
