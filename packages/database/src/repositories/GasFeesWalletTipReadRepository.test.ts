import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type GasFeesWalletTipReadRecord,
  GasFeesWalletTipReadRepository,
} from './GasFeesWalletTipReadRepository'

describeDatabase(GasFeesWalletTipReadRepository.name, (db) => {
  const repository = db.gasFeesWalletTipRead

  afterEach(async () => {
    await repository.deleteAll()
  })

  it('summarises each option as multiples of our tip, from a time on', async () => {
    await repository.insertMany([
      read(50, 9, 1), // before the period
      read(100, 1, 1),
      read(200, 2, 1),
      read(300, 0.5, 1),
      read(400, 3, 0), // no multiple without our tip
    ])

    const [score] = await repository.getScores(UnixTime(100))

    expect(score).toEqual({
      wallet: 'Rabby',
      option: 'fast',
      tier: 'fast',
      reads: 3,
      firstReadAt: UnixTime(100),
      lastReadAt: UnixTime(300),
      medianMultiple: 1,
      p10Multiple: 0.6,
      p90Multiple: 1.8,
      belowShare: 1 / 3,
    })
  })

  it('deletes old reads', async () => {
    await repository.insertMany([read(100, 1, 1), read(200, 1, 1)])

    expect(await repository.deleteReadBefore(UnixTime(150))).toEqual(1)
  })
})

function read(
  readAt: number,
  tipGwei: number,
  ourTipGwei: number,
): GasFeesWalletTipReadRecord {
  return {
    wallet: 'Rabby',
    option: 'fast',
    tier: 'fast',
    readAt: UnixTime(readAt),
    tipGwei,
    ourTipGwei,
    blockNumber: 1,
  }
}
