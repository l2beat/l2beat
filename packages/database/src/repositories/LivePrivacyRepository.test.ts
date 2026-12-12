import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import { LivePrivacyRepository } from './LivePrivacyRepository'

describeDatabase(LivePrivacyRepository.name, (db) => {
  const repository = db.livePrivacy
  const start = UnixTime(1700000000)
  beforeEach(async () => {
    await repository.rewind(0)
  })

  it('keeps coverage across empty ranges and rewinds to the last complete range', async () => {
    await repository.append(end(10), [event(8)])
    await repository.append(end(12), [])
    await repository.append(end(20), [event(13), event(18)])
    expect(await repository.checkpoint(9)).toEqual(undefined)
    expect(await repository.checkpoint(12)).toEqual(end(12))
    expect(await repository.checkpoint(15)).toEqual(end(12))
    await repository.rewind(15)
    expect(await repository.checkpoint()).toEqual(end(12))
    expect(await repository.events(start, 20)).toEqual([event(8)])
    await repository.append(end(16), [event(13)])
    expect(await repository.events(start, 16)).toEqual([event(8), event(13)])
  })

  it('rolls back event inserts and expiry if checkpoint insertion fails', async () => {
    await repository.append(end(10), [event(8)])
    await expect(
      repository.append({ ...end(10), windowFrom: start + 9 }, [event(9)]),
    ).toBeRejected()
    expect(await repository.events(start, 10)).toEqual([event(8)])
    expect(await repository.checkpoint()).toEqual(end(10))
  })

  it('expires old windows and filters by timestamp and block inclusively', async () => {
    await repository.append(end(10), [event(8)])
    await repository.append({ ...end(20), windowFrom: start + 12 }, [
      event(12),
      event(16),
    ])
    expect(await repository.events(start, 12)).toEqual([event(12)])
    expect(await repository.events(start + 16, 20)).toEqual([event(16)])
    await repository.rewind(11)
    expect(await repository.checkpoint()).toEqual(undefined)
    expect(await repository.events(start, 20)).toEqual([])
  })

  function end(number: number) {
    return {
      number,
      timestamp: start + number,
      hash: 'h' + number,
      parentHash: 'h' + (number - 1),
      windowFrom: start,
    }
  }
  function event(number: number) {
    return {
      configurationId: 'trial',
      blockNumber: number,
      blockHash: 'h' + number,
      timestamp: start + number,
      txHash: 'tx' + number,
      logIndex: 1,
      count: 1,
      amount: 10n ** 70n,
    }
  }
})
