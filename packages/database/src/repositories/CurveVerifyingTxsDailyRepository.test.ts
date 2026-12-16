import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import {
  type CurveVerifyingTxsDailyRecord,
  CurveVerifyingTxsDailyRepository,
} from './CurveVerifyingTxsDailyRepository'

describeDatabase(CurveVerifyingTxsDailyRepository.name, (db) => {
  const repository = db.curveVerifyingTxsDaily

  afterEach(async () => {
    await repository.deleteAll()
  })

  it('upserts by day and reads complete and missing days back', async () => {
    await repository.upsert(record(1, 600))
    await repository.upsert(record(1, 700))
    await repository.upsert(record(2, 600))
    await repository.upsert(missing(2))

    expect(
      await repository.getInRange(UnixTime(0), UnixTime(10 * UnixTime.DAY)),
    ).toEqual([record(1, 700), missing(2)])
  })

  it('refuses a day whose status it does not know', async () => {
    // A status only a later version of the code could have written
    await repository.upsert({
      timestamp: UnixTime(UnixTime.DAY),
      status: 'partial',
    } as unknown as CurveVerifyingTxsDailyRecord)

    await expect(
      repository.getInRange(UnixTime(0), UnixTime(10 * UnixTime.DAY)),
    ).toBeRejectedWith('Unknown curve verifying day status')
  })

  it('deletes only the days after the given one', async () => {
    await repository.upsert(record(1, 600))
    await repository.upsert(record(2, 600))
    await repository.upsert(record(3, 600))

    expect(await repository.deleteAfter(UnixTime(2 * UnixTime.DAY))).toEqual(1)
    expect(
      await repository.getInRange(UnixTime(0), UnixTime(10 * UnixTime.DAY)),
    ).toEqual([record(1, 600), record(2, 600)])
  })
})

function record(
  day: number,
  curveVerifyingTransactions: number,
): CurveVerifyingTxsDailyRecord {
  return {
    timestamp: UnixTime(day * UnixTime.DAY),
    status: 'complete',
    transactions: 1_500_000,
    curveVerifyingTransactions,
    firstBlock: day * 7200,
    lastBlock: day * 7200 + 7199,
  }
}

function missing(day: number): CurveVerifyingTxsDailyRecord {
  return { timestamp: UnixTime(day * UnixTime.DAY), status: 'missing' }
}
