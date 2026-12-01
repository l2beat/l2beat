import { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { mockDatabase } from '../../../test/database'
import type { FetchText } from '../fetchText'
import { WalletTipsLoop } from './WalletTipsLoop'

describe(WalletTipsLoop.name, () => {
  it('stores the good reads and deletes those over 30 minutes old', async () => {
    const { loop, walletTips, fetchText } = createLoop(true)
    fetchText.resolvesTo({ status: 503, text: '' })

    await loop.run()

    const stored = walletTips.upsertMany.calls[0]?.args[0] ?? []
    // The fee services failed, and the mocked node has too few blocks for Brave's and Enkrypt's rules
    expect([...new Set(stored.map((t) => t.wallet))]).toEqual([
      'Ambire',
      'Taho',
    ])
    const cutoff = walletTips.deleteReadBefore.calls[0]?.args[0] ?? 0
    // The loop reads the clock itself, a moment before this line does
    expect(UnixTime.now() - cutoff).toBeGreaterThanOrEqual(30 * 60)
    expect(UnixTime.now() - cutoff).toBeLessThanOrEqual(30 * 60 + 1)
  })

  it('asks a fee service that answered 429 again only after 30 minutes', async () => {
    const { loop, fetchText } = createLoop(true)
    fetchText.resolvesTo({ status: 429, text: '' })

    await loop.run()
    await loop.run()

    // Once per fee service: MetaMask, Rabby, Rainbow, Ledger
    expect(fetchText).toHaveBeenCalledTimes(4)
  })

  it('keeps each read beside our tip for its tier, when ours is fresh', async () => {
    const { loop, walletTipReads } = createLoop(false, UnixTime.now() - 10)

    await loop.run()

    const kept = (walletTipReads.insertMany.calls[0]?.args[0] ?? []).filter(
      (r) => r.wallet === 'Ambire',
    )
    expect(kept.map((r) => [r.tier, r.ourTipGwei, r.blockNumber])).toEqual([
      ['slow', 0.001, 99],
      ['medium', 0.01, 99],
      ['fast', 0.1, 99],
    ])
  })

  it('keeps no read for the scorecard beside a stale tip of ours', async () => {
    const { loop, walletTipReads } = createLoop(false, UnixTime.now() - 600)

    await loop.run()

    expect(walletTipReads.insertMany).not.toHaveBeenCalled()
    expect(walletTipReads.deleteReadBefore).toHaveBeenCalled()
  })

  it('polls no fee service when they are switched off', async () => {
    const { loop, fetchText } = createLoop(false)

    await loop.run()

    expect(fetchText).not.toHaveBeenCalled()
  })
})

function createLoop(walletServices: boolean, ourTipsAt?: UnixTime) {
  const walletTips = mockObject<Database['gasFeesWalletTip']>({
    upsertMany: mockFn().resolvesTo(0),
    deleteReadBefore: mockFn().resolvesTo(0),
  })
  const walletTipReads = mockObject<Database['gasFeesWalletTipRead']>({
    insertMany: mockFn().resolvesTo(0),
    deleteReadBefore: mockFn().resolvesTo(0),
  })
  const liveTips = mockObject<Database['gasFeesLiveTips']>({
    find: mockFn().resolvesTo(
      ourTipsAt === undefined
        ? undefined
        : {
            blockNumber: 99,
            slowTipGwei: 0.001,
            mediumTipGwei: 0.01,
            fastTipGwei: 0.1,
            ethUsd: 3000,
            updatedAt: ourTipsAt,
          },
    ),
  })
  const fetchText = mockFn<FetchText>().resolvesTo({ status: 200, text: '{}' })
  const rpc = {
    getLatestBlockNumber: mockFn().resolvesTo(100),
    getFeeHistory: mockFn().resolvesTo({
      oldestBlock: 98,
      baseFeePerGas: [],
      gasUsedRatio: [],
      baseFeePerBlobGas: [],
      blobGasUsedRatio: [],
      reward: [
        [1n, 2n, 3n],
        [1n, 2n, 3n],
        [1n, 2n, 3n],
      ],
    }),
    getMaxPriorityFeePerGas: mockFn().resolvesTo(1n),
  }
  const loop = new WalletTipsLoop(
    {
      db: mockDatabase({
        gasFeesWalletTip: walletTips,
        gasFeesWalletTipRead: walletTipReads,
        gasFeesLiveTips: liveTips,
      }),
      rpc,
      walletServices,
      fetchText,
    },
    Logger.SILENT,
  )
  return { loop, walletTips, walletTipReads, fetchText }
}
