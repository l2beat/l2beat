import { type Block, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  MAX_EXAMPLE_CALLDATA_LENGTH,
  UopsCoverageBuffer,
} from './UopsCoverageBuffer'

const DAY = 1_700_006_400
const NOW = () => DAY + UnixTime.DAY
const block = (number: number, timestamp = DAY + 60) =>
  ({ number, timestamp }) as Block
const LONG = `0xdeadbeef${'0'.repeat(MAX_EXAMPLE_CALLDATA_LENGTH)}`

describe(UopsCoverageBuffer.name, () => {
  // Why: an example too long to keep is stored without calldata, and the
  // back office needs calldata to suggest a rule.
  it('replaces an example without calldata by a later one with it', () => {
    const buffer = new UopsCoverageBuffer(NOW)
    const observer = buffer.observer('base')
    const call = (calldata: string) =>
      ({
        kind: 'account',
        to: '0xa',
        selector: '0xdeadbeef',
        calldata,
      }) as const

    observer.onAnalyzed(block(1), 5, [
      { tx: { hash: '0x1' }, call: call(LONG) },
    ])
    observer.onAnalyzed(block(2), 3, [
      { tx: { hash: '0x2' }, call: call('0xdeadbeef00') },
    ])

    const { unread, counted } = buffer.take()
    expect(unread).toEqual([
      {
        chain: 'base',
        timestamp: 1_700_006_400 as never,
        kind: 'account',
        contract: '',
        selector: '0xdeadbeef',
        count: 2,
        entries: 0,
        exampleTxHash: '0x2',
        exampleBlockNumber: 2,
        exampleAccount: '0xa',
        exampleCalldata: '0xdeadbeef00',
      },
    ])
    expect(counted).toEqual([
      { chain: 'base', timestamp: 1_700_006_400 as never, count: 8 },
    ])
    expect(buffer.take()).toEqual({ unread: [], counted: [] })
  })

  // Why: only the last days are read, so a backfill from genesis must not
  // fill the tables.
  it('ignores blocks older than the days the page reads', () => {
    const buffer = new UopsCoverageBuffer(NOW)
    const observer = buffer.observer('base')
    const old = block(1, DAY - 30 * UnixTime.DAY)

    observer.onAnalyzed(old, 5, [
      {
        tx: { hash: '0x1' },
        call: {
          kind: 'account',
          to: '0xa',
          selector: '0xdeadbeef',
          calldata: '0x',
        },
      },
    ])

    expect(buffer.take()).toEqual({ unread: [], counted: [] })
  })

  // Why: activity subtracts each block's system transaction on many chains,
  // and the shares must not count it either.
  it("applies the chain's count adjustment to what was counted", () => {
    const buffer = new UopsCoverageBuffer(NOW)
    buffer.setAdjustment('base', (count) => count - 1)
    const observer = buffer.observer('base')

    observer.onAnalyzed(block(1), 5, [])
    observer.onAnalyzed(block(2), 0, [])

    expect(buffer.take().counted.map((record) => record.count)).toEqual([4])
  })

  // Why: the head follower and the indexer can both analyse a block, and a
  // replayed stretch need not have the week's gap rate.
  it('counts a block analysed twice once', () => {
    const buffer = new UopsCoverageBuffer(NOW)
    const recent = block(1, NOW() - 60)
    const observer = buffer.observer('base')
    const call = {
      kind: 'account',
      to: '0xa',
      selector: '0xdeadbeef',
      calldata: '0xdeadbeef',
    } as const

    for (let i = 0; i < 2; i++) {
      observer.onAnalyzed(recent, 5, [{ tx: { hash: '0x1' }, call }])
    }

    const { unread, counted } = buffer.take()
    expect(unread.map((record) => record.count)).toEqual([1])
    expect(counted.map((record) => record.count)).toEqual([5])
  })
})
