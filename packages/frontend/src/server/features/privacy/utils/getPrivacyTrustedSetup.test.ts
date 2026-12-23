import type { TrustedSetup, ZkCatalogTag } from '@l2beat/config'
import { expect } from 'earl'
import {
  getPrivacyTrustedSetup,
  type PrivacyTrustedSetup,
  toTrustedSetupSummaryValue,
} from './getPrivacyTrustedSetup'

describe(getPrivacyTrustedSetup.name, () => {
  const proofSystem: ZkCatalogTag = {
    id: 'proof-system-id',
    type: 'STARK',
    name: 'Proof system',
    description: 'Proof system description.',
  }
  const trustedSetup: TrustedSetup = {
    id: 'trusted-setup-id',
    name: 'Trusted setup name',
    risk: 'red',
    shortDescription: 'Trusted setup description.',
    longDescription: 'Long trusted setup description.',
  }

  it('returns the trusted setup without the proof system, labelled with its participants', () => {
    expect(
      getPrivacyTrustedSetup([
        { ...trustedSetup, participantCount: 123, proofSystem },
      ]),
    ).toEqual({
      ...trustedSetup,
      participantCount: 123,
      label: '123 participants',
    })
  })

  it('labels a single participant in the singular', () => {
    expect(
      getPrivacyTrustedSetup([
        { ...trustedSetup, participantCount: 1, proofSystem },
      ]).label,
    ).toEqual('1 participant')
  })

  it('leaves a ceremony without a participant count unlabelled', () => {
    expect(
      getPrivacyTrustedSetup([{ ...trustedSetup, proofSystem }]).label,
    ).toEqual(undefined)
  })

  it('labels repeated-participant updates as contributions', () => {
    const result = getPrivacyTrustedSetup([
      { ...trustedSetup, contributionCount: 54, proofSystem },
    ])

    expect(result.label).toEqual('54 contributions')
    expect(toTrustedSetupSummaryValue(result).value).toEqual('54 contributions')
  })

  it('uses a published participant total when both metrics are available', () => {
    expect(
      getPrivacyTrustedSetup([
        {
          ...trustedSetup,
          participantCount: 52,
          contributionCount: 54,
          proofSystem,
        },
      ]).label,
    ).toEqual('52 participants')
  })

  it('names a transparent setup', () => {
    expect(
      getPrivacyTrustedSetup([{ ...trustedSetup, risk: 'N/A', proofSystem }])
        .label,
    ).toEqual('Trusted setup name')
  })

  it('falls back to a named No setup when there are no trusted setups', () => {
    const noSetup = getPrivacyTrustedSetup([])
    expect(noSetup.id).toEqual('NoSetup')
    expect(noSetup.risk).toEqual('None')
    expect(noSetup.label).toEqual('No setup')
  })

  describe('with several proof systems', () => {
    const ziren = {
      ...trustedSetup,
      name: 'Transparent setup',
      risk: 'N/A' as const,
      proofSystem: { ...proofSystem, id: 'ziren', name: 'Ziren' },
    }
    const sp1 = {
      ...trustedSetup,
      name: 'SP1 ceremony',
      risk: 'yellow' as const,
      proofSystem: { ...proofSystem, id: 'sp1', name: 'SP1' },
    }
    const risc0 = {
      ...trustedSetup,
      name: 'Risc0 ceremony',
      risk: 'red' as const,
      proofSystem: { ...proofSystem, id: 'risc0', name: 'Risc0' },
    }

    it('takes the weakest setup when one proof is enough (1-of-2)', () => {
      for (const setups of [
        [ziren, sp1],
        [sp1, ziren],
      ]) {
        const result = getPrivacyTrustedSetup(setups)
        expect(result.name).toEqual('SP1 ceremony')
        expect(result.risk).toEqual('yellow')
        expect(result.shortDescription).toEqual(sp1.shortDescription)
      }
    })

    it('takes the strongest setup when both proofs are required (2-of-2), and says why', () => {
      for (const setups of [
        [ziren, sp1],
        [sp1, ziren],
      ]) {
        const result = getPrivacyTrustedSetup(setups, true)
        expect(result.name).toEqual('Transparent setup')
        expect(result.risk).toEqual('N/A')
        expect(result.shortDescription).toEqual(
          'Ziren and SP1 proofs are both required. Forging one is not enough, so the strongest setup counts. SP1 alone would be rated yellow.',
        )
      }
    })

    it('names every weaker proof system when more than two are required', () => {
      expect(
        getPrivacyTrustedSetup([sp1, ziren, risc0], true).shortDescription,
      ).toEqual(
        'Ziren, SP1, and Risc0 proofs are all required. Forging one is not enough, so the strongest setup counts. Risc0 alone would be rated red. SP1 alone would be rated yellow.',
      )
    })

    it('rates a proof system by its weakest setup even when every proof is required', () => {
      const zirenWrapped = {
        ...ziren,
        name: 'Wrap ceremony',
        risk: 'red' as const,
      }
      expect(
        getPrivacyTrustedSetup([ziren, zirenWrapped, sp1], true).name,
      ).toEqual('SP1 ceremony')
    })
  })
})

describe(toTrustedSetupSummaryValue.name, () => {
  const trustedSetup: PrivacyTrustedSetup = {
    id: 'trusted-setup-id',
    name: 'Trusted setup name',
    risk: 'green',
    shortDescription: 'Trusted setup description.',
    longDescription: 'Long trusted setup description.',
    participantCount: 123,
    label: '123 participants',
  }

  it('formats the trusted setup as a privacy summary value', () => {
    expect(toTrustedSetupSummaryValue(trustedSetup)).toEqual({
      value: '123 participants',
      sentiment: 'good',
      description: 'Trusted setup name: Trusted setup description.',
      risk: 'green',
      label: '123 participants',
    })
  })

  it('falls back to the trusted setup name without a label', () => {
    expect(
      toTrustedSetupSummaryValue({ ...trustedSetup, label: undefined }).value,
    ).toEqual('Trusted setup name')
  })

  for (const [risk, sentiment] of [
    ['green', 'good'],
    ['yellow', 'warning'],
    ['red', 'bad'],
    ['N/A', 'neutral'],
    ['None', 'neutral'],
  ] as const) {
    it(`maps ${risk} risk to ${sentiment} sentiment`, () => {
      expect(
        toTrustedSetupSummaryValue({ ...trustedSetup, risk }).sentiment,
      ).toEqual(sentiment)
    })
  }
})
