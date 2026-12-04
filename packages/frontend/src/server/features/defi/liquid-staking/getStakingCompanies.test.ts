import type {
  EthereumStakingCompaniesDailyRecord,
  StakingCompanyRecord,
} from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  type StakingCompaniesEntry,
  toStakingCompanies,
} from './getStakingCompanies'

const { DAY } = UnixTime
const EPOCH_TIME = UnixTime.fromDate(new Date('2026-12-03T12:00:23Z'))
const NOW = EPOCH_TIME + DAY

describe(toStakingCompanies.name, () => {
  it('lists the companies from half a percent, the largest first', () => {
    const result = toStakingCompanies(
      snapshot([
        company('okx', 'exchange', 30),
        company('bitmine', 'treasury_company', 121),
        company('gemini', 'exchange', 5),
        company('kiln', 'staking_provider', 4.9),
      ]),
      [],
      NOW,
    )

    expect(result).toEqual({
      timestamp: EPOCH_TIME,
      companies: [
        {
          id: 'bitmine',
          name: 'bitmine name',
          kind: 'treasury company',
          eth: 121,
          stakedEthShare: 0.121,
        },
        {
          id: 'okx',
          name: 'okx name',
          kind: 'exchange',
          eth: 30,
          stakedEthShare: 0.03,
        },
        {
          id: 'gemini',
          name: 'gemini name',
          kind: 'exchange',
          eth: 5,
          stakedEthShare: 0.005,
        },
      ],
    })
  })

  it('leaves out protocols, listed by their tokens or not', () => {
    const result = toStakingCompanies(
      snapshot([
        company('liquid-collective', 'liquid_staking_protocol', 6),
        company('kelp', 'liquid_restaking_protocol', 6),
        company('obol', 'protocol', 6),
        company('okx', 'exchange', 6),
      ]),
      [],
      NOW,
    )

    expect(result?.companies.map((c) => c.id)).toEqual(['okx'])
  })

  it("subtracts the share of a token the page lists from its issuer's", () => {
    const result = toStakingCompanies(
      snapshot([company('coinbase', 'exchange', 88)]),
      [entry('cbeth', 'cbETH', 0.01)],
      NOW,
    )

    expect(result?.companies).toEqual([
      {
        id: 'coinbase',
        name: 'coinbase name',
        kind: 'exchange',
        eth: 78,
        stakedEthShare: 0.078,
        withoutToken: 'cbETH',
      },
    ])
  })

  it('drops an issuer whose token is larger than its attributed stake', () => {
    const result = toStakingCompanies(
      snapshot([
        company('binance', 'exchange', 74),
        company('okx', 'exchange', 18),
      ]),
      [entry('wbeth', 'wBETH', 0.083)],
      NOW,
    )

    expect(result?.companies.map((c) => c.id)).toEqual(['okx'])
  })

  it('keeps the whole share when the token is not listed', () => {
    const result = toStakingCompanies(
      snapshot([company('coinbase', 'exchange', 88)]),
      [],
      NOW,
    )

    expect(result?.companies[0]?.stakedEthShare).toEqual(0.088)
    expect(result?.companies[0]?.withoutToken).toEqual(undefined)
  })

  it('leaves out the issuer when its listed token has no share', () => {
    const result = toStakingCompanies(
      snapshot([
        company('coinbase', 'exchange', 88),
        company('okx', 'exchange', 30),
      ]),
      [entry('cbeth', 'cbETH', undefined)],
      NOW,
    )

    expect(result?.companies.map((c) => c.id)).toEqual(['okx'])
  })

  it('leaves the kind out when it is not known', () => {
    const result = toStakingCompanies(
      snapshot([company('okx', '', 30)]),
      [],
      NOW,
    )

    expect(result?.companies[0]).toEqual({
      id: 'okx',
      name: 'okx name',
      eth: 30,
      stakedEthShare: 0.03,
    })
  })

  it('shows data up to 7 days old', () => {
    const data = snapshot([company('okx', 'exchange', 30)])

    expect(toStakingCompanies(data, [], EPOCH_TIME + 7 * DAY)).not.toEqual(
      undefined,
    )
    expect(toStakingCompanies(data, [], EPOCH_TIME + 7 * DAY + 1)).toEqual(
      undefined,
    )
  })

  it('shows nothing without data, a total or a company to show', () => {
    expect(toStakingCompanies(undefined, [], NOW)).toEqual(undefined)
    expect(
      toStakingCompanies(
        { ...snapshot([company('okx', 'exchange', 30)]), totalEth: 0 },
        [],
        NOW,
      ),
    ).toEqual(undefined)
    expect(
      toStakingCompanies(snapshot([company('a', 'exchange', 1)]), [], NOW),
    ).toEqual(undefined)
  })
})

/** 1000 ETH staked. */
function snapshot(
  companies: StakingCompanyRecord[],
): EthereumStakingCompaniesDailyRecord {
  return {
    timestamp: UnixTime.toStartOf(EPOCH_TIME, 'day'),
    epoch: 493_425,
    epochTimestamp: EPOCH_TIME,
    totalEth: 1000,
    attributedEth: 400,
    companies,
  }
}

function company(id: string, kind: string, eth: number): StakingCompanyRecord {
  return { id, name: `${id} name`, kind, eth, validators: 1 }
}

function entry(
  id: string,
  shortName: string,
  share: number | undefined,
): StakingCompaniesEntry {
  return {
    id,
    name: `${shortName} protocol`,
    shortName,
    stakedEthShare:
      share === undefined ? undefined : { value: share, timestamp: NOW },
  }
}
