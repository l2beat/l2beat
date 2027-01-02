import { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { mockDatabase } from '../../../test/database'
import { readStoredBlocks } from './readStoredBlocks'

describe(readStoredBlocks.name, () => {
  const HOUR = UnixTime(UnixTime.HOUR)

  // A wrong block would put a wrong rate on the site for good, so only the
  // block the search itself would return may pass. Blocks here are 12 s apart.
  it('keeps only the last block at or before the hour', async () => {
    const exact = HOUR / 12
    for (const [blockNumber, kept] of [
      [exact - 1, false],
      [exact, true],
      [exact + 1, false],
    ] as const) {
      const blocks = await read([{ timestamp: HOUR, blockNumber }])
      expect(blocks).toEqual(new Map(kept ? [[HOUR, blockNumber]] : []))
    }
  })

  it('picks the right block where the projects disagree', async () => {
    const right = { timestamp: HOUR, blockNumber: HOUR / 12 }
    const wrong = { timestamp: HOUR, blockNumber: HOUR / 12 - 5 }

    const expected = new Map([[HOUR, right.blockNumber]])
    expect(await read([right, wrong])).toEqual(expected)
    expect(await read([wrong, right])).toEqual(expected)
  })

  it('makes no RPC call when nothing is stored', async () => {
    const getBlockTimestamps = mockFn()

    expect(await read([], getBlockTimestamps)).toEqual(new Map())
    expect(getBlockTimestamps).not.toHaveBeenCalled()
  })

  // Reuse is only a shortcut: a stored block past the chain's end, or an RPC
  // that cannot serve batches, must leave the search working.
  it('returns nothing when the chain cannot confirm the blocks', async () => {
    const blocks = await read(
      [{ timestamp: HOUR, blockNumber: 300 }],
      mockFn().rejectsWith(new Error('Block not found')),
    )

    expect(blocks).toEqual(new Map())
  })

  it('returns nothing when the database fails', async () => {
    const blocks = await readStoredBlocks(
      mockDatabase({
        liquidStakingSnapshot: mockObject<Database['liquidStakingSnapshot']>({
          getBlockNumbersInRange: mockFn().rejectsWith(new Error('DB down')),
        }),
      }),
      { getBlockTimestamps: mockFn() },
      Logger.SILENT,
      [ProjectId('wbeth')],
      HOUR,
      HOUR,
    )

    expect(blocks).toEqual(new Map())
  })

  function read(
    stored: { timestamp: UnixTime; blockNumber: number }[],
    getBlockTimestamps = async (blockNumbers: number[]) =>
      new Map(blockNumbers.map((n) => [n, UnixTime(n * 12)])),
  ) {
    return readStoredBlocks(
      mockDatabase({
        liquidStakingSnapshot: mockObject<Database['liquidStakingSnapshot']>({
          getBlockNumbersInRange: mockFn().resolvesTo(stored),
        }),
      }),
      { getBlockTimestamps },
      Logger.SILENT,
      [ProjectId('wbeth')],
      HOUR,
      HOUR,
    )
  }
})
