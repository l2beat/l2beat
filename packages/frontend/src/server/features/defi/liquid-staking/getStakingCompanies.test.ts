import type { StakingCompaniesSnapshot } from '@l2beat/config/build/liquid-staking/stakingCompanies'
import { expect } from 'earl'
import { getStakingCompanies } from './getStakingCompanies'

const SNAPSHOT: StakingCompaniesSnapshot = {
  source: 'Stakalytics (pintail.xyz/staking)',
  licence: 'CC-BY-4.0',
  epoch: 1,
  timestamp: 1796040023,
  totalEth: 1024,
  validators: 30,
  companies: [
    {
      id: 'bitmine',
      name: 'BitMine',
      kind: 'treasury_company',
      eth: 128,
      validators: 1,
    },
    {
      id: 'coinbase',
      name: 'Coinbase',
      kind: 'exchange',
      eth: 96,
      validators: 3,
    },
    {
      id: 'binance',
      name: 'Binance',
      kind: 'exchange',
      eth: 80,
      validators: 2,
    },
    { id: 'gate', name: 'Gate', kind: 'exchange', eth: 4, validators: 1 },
  ],
}

const token = (id: string, name: string, share: number) => ({
  id,
  name,
  stakedEthShare: { value: share, timestamp: 0 },
})

describe(getStakingCompanies.name, () => {
  it('leaves out the ETH behind a token the bar shows on its own', () => {
    const result = getStakingCompanies(
      [token('cbeth', 'cbETH', 0.03125), token('wbeth', 'wBETH', 0.09375)],
      SNAPSHOT,
    )

    expect(result?.companies).toEqual([
      {
        id: 'bitmine',
        name: 'BitMine',
        kind: 'treasury company',
        eth: 128,
        stakedEthShare: 0.125,
      },
      {
        id: 'coinbase',
        name: 'Coinbase',
        kind: 'exchange',
        eth: 64,
        stakedEthShare: 0.0625,
        withoutToken: 'cbETH',
      },
    ])
  })

  it('keeps a company whole when its token is not on the bar', () => {
    const result = getStakingCompanies([], SNAPSHOT)

    expect(result?.companies.map((company) => company.id)).toEqual([
      'bitmine',
      'coinbase',
      'binance',
    ])
  })

  it('gives nothing before the first snapshot', () => {
    expect(getStakingCompanies([], { ...SNAPSHOT, totalEth: 0 })).toEqual(
      undefined,
    )
  })
})
