import { UnixTime } from '@l2beat/shared-pure'
import type { HourlyTip, SentTx } from './compareTips'
import type { SentTxs } from './readSentTxs'

/** A wallet's year: mostly tips at a wallet's round suggestion, some lower */
export function getMockOverpayInputs(since: number): {
  sent: SentTxs
  hourly: HourlyTip[]
} {
  const random = seeded(7)
  const now = UnixTime.toStartOf(UnixTime.now(), 'hour')
  const hourly: HourlyTip[] = []
  for (let hour = now; hour >= since - UnixTime.HOUR; hour -= UnixTime.HOUR) {
    const fastTipGwei = 0.02 + random() * 0.2
    hourly.push({
      timestamp: hour,
      slowTipGwei: fastTipGwei / 10,
      mediumTipGwei: fastTipGwei / 2,
      fastTipGwei,
      ethUsd: 2_800 + random() * 900,
    })
  }
  const txs: SentTx[] = []
  for (let i = 0; i < 64; i++) {
    const timestamp = Math.floor(now - random() * (now - since))
    const tipGwei =
      [2, 1.5, 1, 1, 0.5, 0.05, 0.01, 3][Math.floor(random() * 8)] ?? 1
    txs.push({
      hash: `0x${hex(random)}`,
      blockNumber: 23_000_000 + i,
      timestamp,
      to: '0x0000000000000000000000000000000000000001',
      tipGwei,
      gasUsed:
        [21_000, 46_109, 123_119, 180_000][Math.floor(random() * 4)] ?? 21_000,
    })
  }
  txs.sort((a, b) => b.timestamp - a.timestamp)
  return { sent: { txs, more: false, isBlockProducer: false }, hourly }
}

function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 1_103_515_245 + 12_345) % 2 ** 31
    return state / 2 ** 31
  }
}

function hex(random: () => number) {
  return Array.from({ length: 64 }, () =>
    Math.floor(random() * 16).toString(16),
  ).join('')
}
