import { expect } from 'earl'
import type { OverpayHourlyTip } from '~/server/features/gas-fees/overpay/getOverpayHourlyTips'
import { compareTips, hoursToRead, type SentTx } from './compareTips'

const HOUR = 3600
const NO_BLOCKS = new Set<number>()
const hourly: [OverpayHourlyTip, OverpayHourlyTip] = [
  {
    timestamp: 10 * HOUR,
    slowTipGwei: 0.01,
    mediumTipGwei: 0.05,
    fastTipGwei: 0.1,
    ethUsd: 2000,
  },
  {
    timestamp: 11 * HOUR,
    slowTipGwei: 0.02,
    mediumTipGwei: 0.2,
    fastTipGwei: 0.3,
    ethUsd: 3000,
  },
]

function tx(overrides: Partial<SentTx>): SentTx {
  return {
    hash: '0x1',
    blockNumber: 1,
    timestamp: 10 * HOUR + 600,
    to: '0x0000000000000000000000000000000000000001',
    tipGwei: 1,
    gasUsed: 1_000_000,
    ...overrides,
  }
}

describe(compareTips.name, () => {
  it('holds a tip to the later reading when it is the higher, priced at the earlier', () => {
    const result = compareTips([tx({ tipGwei: 1 })], NO_BLOCKS, hourly, 'fast')
    // 0.7 gwei above 0.3, on a million gas: 0.0007 ETH at $2,000
    expect(result.txs[0]?.ourTipGwei).toEqual(0.3)
    expect(result.aboveUsd).toBeCloseTo(1.4, 1e-9)
    expect(result.tipUsd).toBeCloseTo(2, 1e-9)
  })

  it('holds a tip to the earlier reading when it is the higher', () => {
    const falling = [hourly[0], { ...hourly[1], fastTipGwei: 0.05 }]
    const result = compareTips([tx({ tipGwei: 1 })], NO_BLOCKS, falling, 'fast')
    expect(result.txs[0]?.ourTipGwei).toEqual(0.1)
  })

  it('leaves out a transaction whose hour has no reading after it yet', () => {
    const result = compareTips(
      [tx({ tipGwei: 1 })],
      NO_BLOCKS,
      [hourly[0]],
      'fast',
    )
    expect(result.txs).toEqual([])
    expect(result.skipped.noEstimate).toEqual(1)
  })

  it("reads the chosen tier's tips", () => {
    const result = compareTips(
      [tx({ tipGwei: 1 })],
      NO_BLOCKS,
      hourly,
      'medium',
    )
    expect(result.txs[0]?.ourTipGwei).toEqual(0.2)
    // 0.8 gwei above 0.2, on a million gas: 0.0008 ETH at $2,000
    expect(result.aboveUsd).toBeCloseTo(1.6, 1e-9)
  })

  it('counts nothing above when the tip is at our tip', () => {
    const result = compareTips(
      [tx({ tipGwei: 0.3 })],
      NO_BLOCKS,
      hourly,
      'fast',
    )
    expect(result.aboveUsd).toEqual(0)
    expect(result.txs).toHaveLength(1)
  })

  it('leaves out what the yearly figure leaves out, and hours without an estimate', () => {
    const result = compareTips(
      [
        tx({ tipGwei: 2.5 }),
        tx({ to: '0xFeeeeee44046C3F61a8cC081e0918eF0de0A7fFc' }),
        tx({ timestamp: 3 * HOUR }),
        tx({ blockNumber: 77 }),
      ],
      new Set([77]),
      hourly,
      'fast',
    )
    expect(result.txs).toHaveLength(0)
    expect(result.skipped).toEqual({
      highTip: 1,
      forwarder: 1,
      ownBlock: 1,
      noEstimate: 1,
    })
  })
})

describe(hoursToRead.name, () => {
  it("asks for each transaction's hour and the next, once each, oldest first", () => {
    const hours = hoursToRead([
      tx({ timestamp: 11 * HOUR + 5 }),
      tx({ timestamp: 10 * HOUR + 600 }),
      tx({ timestamp: 10 * HOUR + 700 }),
    ])
    expect(hours).toEqual([10 * HOUR, 11 * HOUR, 12 * HOUR])
  })
})
