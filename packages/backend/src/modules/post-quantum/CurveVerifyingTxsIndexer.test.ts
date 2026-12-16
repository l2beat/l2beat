import { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { mockDatabase } from '../../test/database'
import type { IndexerService } from '../../tools/uif/IndexerService'
import { _TEST_ONLY_resetUniqueIds } from '../../tools/uif/ids'
import { CurveVerifyingTxsIndexer } from './CurveVerifyingTxsIndexer'
import type { CurveVerifyingDayQueryInput } from './getCurveVerifyingDayQuery'
import type { CurveVerifyingDay } from './readCurveVerifyingDay'

describe(CurveVerifyingTxsIndexer.name, () => {
  beforeEach(() => {
    _TEST_ONLY_resetUniqueIds()
  })

  const day = UnixTime.fromDate(new Date('2026-11-13T00:00:00Z'))
  const next = UnixTime(day + UnixTime.DAY)

  it('stores a whole day with its block range', async () => {
    const { indexer, daily, readCurveVerifyingDay } = createIndexer(CURVE)

    expect(await indexer.update(next, day + 3 * UnixTime.DAY)).toEqual(next)
    expect(readCurveVerifyingDay).toHaveBeenOnlyCalledWith({ day, ...BLOCKS })
    expect(daily.upsert).toHaveBeenOnlyCalledWith({
      timestamp: day,
      status: 'complete',
      transactions: 2_099_945,
      curveVerifyingTransactions: 193_566,
      ...BLOCKS,
    })
  })

  it('waits for a day Dune is missing blocks of, reading it again after 6 hours at most', async () => {
    let now = next
    const { indexer, daily, readCurveVerifyingDay } = createIndexer(
      { ...CURVE, whole: false },
      () => now,
    )

    for (const hours of [0, 5, 6]) {
      now = UnixTime(next + hours * UnixTime.HOUR)
      await expect(indexer.update(next, next)).toBeRejectedWith(
        'Curve verifying day incomplete on Dune',
      )
    }
    expect(readCurveVerifyingDay).toHaveBeenCalledTimes(2)
    expect(daily.upsert).not.toHaveBeenCalled()
  })

  it('stores a day still incomplete 3 days after it ends as missing, and moves on', async () => {
    const { indexer, daily } = createIndexer({ ...CURVE, whole: false }, () =>
      UnixTime(next + 3 * UnixTime.DAY),
    )

    expect(await indexer.update(next, next)).toEqual(next)
    expect(daily.upsert).toHaveBeenOnlyCalledWith({
      timestamp: day,
      status: 'missing',
    })
  })

  it('fails on a transaction type it does not know, whole day or not', async () => {
    for (const whole of [true, false]) {
      _TEST_ONLY_resetUniqueIds()
      const { indexer, daily } = createIndexer({
        ...CURVE,
        whole,
        unknownTxTypes: ['EIP-8141'],
      })

      const error = await indexer.update(next, next).catch((e: Error) => e)
      expect(error).toBeA(Error)
      expect((error as Error).message).toEqual('Unknown transaction types')
      expect((error as Error).cause).toEqual({
        day: '2026-11-13',
        types: ['EIP-8141'],
      })
      expect(daily.upsert).not.toHaveBeenCalled()
    }
  })

  it('fails, storing nothing, when the read fails', async () => {
    const { indexer, daily, readCurveVerifyingDay } = createIndexer(CURVE)
    readCurveVerifyingDay.rejectsWith(
      new Error('Curve verifying block differs on the node'),
    )

    await expect(indexer.update(next, next)).toBeRejectedWith(
      'Curve verifying block differs on the node',
    )
    expect(daily.upsert).not.toHaveBeenCalled()
  })

  it('fails, reading nothing, when the block range found is not the day', async () => {
    for (const found of [
      // A lookup answered from an older head: the day cut short
      { ...BLOCKS, lastBlock: BLOCKS.lastBlock - 200 },
      // and one that starts it a block early
      { ...BLOCKS, firstBlock: BLOCKS.firstBlock - 1 },
    ]) {
      _TEST_ONLY_resetUniqueIds()
      const { indexer, daily, readCurveVerifyingDay } = createIndexer(
        CURVE,
        undefined,
        found,
      )

      await expect(indexer.update(next, next)).toBeRejectedWith(
        'Block range is not the day',
      )
      expect(readCurveVerifyingDay).not.toHaveBeenCalled()
      expect(daily.upsert).not.toHaveBeenCalled()
    }
  })

  it('fails, reading nothing, while the node has no block past the day', async () => {
    const { indexer, daily, readCurveVerifyingDay } = createIndexer(
      CURVE,
      undefined,
      BLOCKS,
      BLOCKS.lastBlock,
    )

    await expect(indexer.update(next, next)).toBeRejectedWith('Block not found')
    expect(readCurveVerifyingDay).not.toHaveBeenCalled()
    expect(daily.upsert).not.toHaveBeenCalled()
  })

  it('starts at its first day when called from below it', async () => {
    const { indexer, readCurveVerifyingDay } = createIndexer(CURVE)

    expect(await indexer.update(day - UnixTime.DAY, next)).toEqual(next)
    expect(readCurveVerifyingDay.calls[0]?.args[0].day).toEqual(day)
  })

  it('invalidates the days after its target height', async () => {
    const { indexer, daily } = createIndexer(CURVE)

    expect(await indexer.invalidate(next)).toEqual(next)
    expect(daily.deleteAfter).toHaveBeenOnlyCalledWith(day)
  })

  function createIndexer(
    curve: CurveVerifyingDay,
    now?: () => UnixTime,
    found = BLOCKS,
    /** The node's newest block */
    head = BLOCKS.lastBlock + 300,
  ) {
    const daily = mockObject<Database['curveVerifyingTxsDaily']>({
      upsert: mockFn().resolvesTo(undefined),
      deleteAfter: mockFn().resolvesTo(0),
    })
    const readCurveVerifyingDay =
      mockFn<
        (input: CurveVerifyingDayQueryInput) => Promise<CurveVerifyingDay>
      >().resolvesTo(curve)
    const indexer = new CurveVerifyingTxsIndexer(
      {
        parents: [],
        indexerService: mockObject<IndexerService>(),
        firstDay: day,
        db: mockDatabase({ curveVerifyingTxsDaily: daily }),
        blockFinder: {
          getBlockNumberAtOrBefore: mockFn(async (t: UnixTime) =>
            t < day ? found.firstBlock - 1 : found.lastBlock,
          ),
          // The chain itself: the day's blocks are BLOCKS, 12 seconds apart
          getBlockHeader: mockFn(async (number: number) => {
            if (number > head) throw new Error('Block not found')
            return {
              timestamp:
                number > BLOCKS.lastBlock
                  ? next + (number - BLOCKS.lastBlock - 1) * 12
                  : day + (number - BLOCKS.firstBlock) * 12,
            }
          }),
        },
        readCurveVerifyingDay,
        now,
      },
      Logger.SILENT,
    )
    return { indexer, daily, readCurveVerifyingDay }
  }
})

const BLOCKS = { firstBlock: 26_402_310, lastBlock: 26_409_492 }

const CURVE: CurveVerifyingDay = {
  whole: true,
  check: {
    blocks: 7_183,
    gasMismatchBlocks: 0,
    rootsMismatchBlocks: 0,
    childrenMismatchBlocks: 0,
    incompleteSample: [],
  },
  figures: { transactions: 2_099_945, curveVerifyingTransactions: 193_566 },
  unknownTxTypes: [],
}
