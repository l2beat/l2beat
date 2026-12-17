import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type EthereumStakingCompaniesHistoryRecord,
  EthereumStakingCompaniesHistoryRepository,
} from './EthereumStakingCompaniesHistoryRepository'

describeDatabase(EthereumStakingCompaniesHistoryRepository.name, (db) => {
  const repository = db.ethereumStakingCompaniesHistory

  afterEach(async () => {
    await repository.deleteAll()
  })

  it('replaces every frame with those of the next release', async () => {
    await repository.replaceAll([frame(1), frame(2), frame(3)])
    // The next release drops a frame and recomputes the others.
    const recomputed = { ...frame(1), companies: { coinbase: 1_000.5 } }
    await repository.replaceAll([frame(4), recomputed])

    expect(await repository.getAll()).toEqual([recomputed, frame(4)])
  })

  it('stores more frames than fit in one batch', async () => {
    const frames = Array.from({ length: 1_500 }, (_, i) => frame(i))
    await repository.replaceAll(frames)

    expect(await repository.getAll()).toEqual(frames)
  })

  it('keeps the stored frames when a replacement fails', async () => {
    await repository.replaceAll([frame(1), frame(2)])
    // The second batch repeats a timestamp, after the first is inserted.
    const frames = Array.from({ length: 1_500 }, (_, i) => frame(i))
    frames.push(frame(1_200))

    await expect(repository.replaceAll(frames)).toBeRejected()

    expect(await repository.getAll()).toEqual([frame(1), frame(2)])
  })

  it('keeps the stored frames when the release is not newer', async () => {
    await repository.replaceAll([frame(1), frame(2), frame(3)])

    await repository.replaceAll([frame(0), frame(2)])
    await repository.replaceAll([frame(2), frame(3)])

    expect(await repository.getAll()).toEqual([frame(1), frame(2), frame(3)])
  })

  it('finds the latest frame', async () => {
    expect(await repository.findLatest()).toEqual(undefined)

    await repository.replaceAll([frame(3), frame(1)])

    expect(await repository.findLatest()).toEqual(frame(3))
  })
})

function frame(week: number): EthereumStakingCompaniesHistoryRecord {
  return {
    timestamp: UnixTime(week * 7 * UnixTime.DAY + 12 * UnixTime.HOUR + 23),
    epoch: week * 1_575,
    totalEth: 44_392_198 + week,
    companies: week === 1 ? {} : { bitmine: 5_385_709, coinbase: 4_753_424 },
  }
}
