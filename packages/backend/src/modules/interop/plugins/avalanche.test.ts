import { type Block, UnixTime } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import type { InteropTransaction } from '../dto/interopTransaction'
import {
  AvalancheDeposit,
  AvalanchePlugin,
  AvalancheWithdrawal,
} from './avalanche'
import type { CapturedLog } from './types'

describe(AvalanchePlugin.name, () => {
  const bridge = '8EB8a3b98659Cce290402893d0123abb75E3ab28'
  const user = '0x' + '0'.repeat(24) + '1'.repeat(40)

  it('recognizes the bridge in either indexed address', () => {
    const recipient = '0x' + '0'.repeat(24) + bridge.toLowerCase()
    // The decoder reads only the low 20 bytes, even with nonzero padding.
    const sender = '0x' + 'f'.repeat(24) + bridge
    expect(capture(user, recipient)?.[0]?.type).toEqual(AvalancheDeposit.type)
    expect(capture(sender, user)?.[0]?.type).toEqual(AvalancheWithdrawal.type)
  })

  it('skips decoding transfers unrelated to the bridge', () => {
    let reads = 0
    const result = capture(user, user, () => {
      reads++
    })
    expect(result).toEqual(undefined)
    expect(reads).toEqual(0)
  })
})

function capture(from: string, to: string, onRead?: () => void) {
  const log: CapturedLog = {
    ...mockObject<CapturedLog>(),
    address: '0x1111111111111111111111111111111111111111',
    topics: [
      '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef',
      from as `0x${string}`,
      to as `0x${string}`,
    ],
    get data() {
      onRead?.()
      return `0x${'1'.padStart(64, '0')}` as const
    },
    logIndex: 0,
  }
  return new AvalanchePlugin().capture({
    chain: 'ethereum',
    block: mockObject<Block>({ timestamp: UnixTime(1_790_000_000) }),
    tx: mockObject<InteropTransaction>({ hash: '0x1234' }),
    txLogs: [log],
    log,
  })
}
