import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type EthereumStakingCompaniesDailyRecord,
  EthereumStakingCompaniesDailyRepository,
} from './EthereumStakingCompaniesDailyRepository'

describeDatabase(EthereumStakingCompaniesDailyRepository.name, (db) => {
  const repository = db.ethereumStakingCompaniesDaily

  afterEach(async () => {
    await repository.deleteAll()
  })

  it('upserts by day, replacing an earlier release', async () => {
    await repository.upsert(record(1))
    await repository.upsert(record(2))
    const later: EthereumStakingCompaniesDailyRecord = {
      ...record(1),
      epoch: record(1).epoch + 1,
      epochTimestamp: UnixTime(record(1).epochTimestamp + 6 * 60),
      attributedEth: 17_000_000.5,
      companies: [
        {
          id: 'okx',
          name: 'OKX',
          kind: 'exchange',
          eth: 0,
          validators: 0,
          inferredEth: 800_000,
          inferredValidators: 9,
        },
      ],
    }
    await repository.upsert(later)

    expect(await repository.getAll()).toEqual([later, record(2)])
  })

  it('finds the latest day', async () => {
    expect(await repository.findLatest()).toEqual(undefined)

    await repository.upsert(record(3))
    await repository.upsert(record(1))

    expect(await repository.findLatest()).toEqual(record(3))
  })
})

function record(day: number): EthereumStakingCompaniesDailyRecord {
  return {
    timestamp: UnixTime(day * UnixTime.DAY),
    epoch: day * 225 + 112,
    epochTimestamp: UnixTime(day * UnixTime.DAY + 12 * UnixTime.HOUR),
    totalEth: 44_392_198,
    attributedEth: 17_200_000,
    companies: [
      {
        id: 'bitmine',
        name: 'BitMine',
        kind: 'treasury_company',
        eth: 5_385_709,
        validators: 2_895,
        inferredEth: 0,
        inferredValidators: 0,
      },
      {
        id: 'coinbase',
        name: 'Coinbase',
        kind: 'exchange',
        eth: 3_893_424.25,
        validators: 115_455,
        inferredEth: 860_000.5,
        inferredValidators: 26_875,
      },
    ],
  }
}
