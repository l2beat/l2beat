import type { EthLockboxShareAmountFormula } from '@l2beat/config'
import type { LogsProvider } from '@l2beat/shared'
import { EthereumAddress, type Log } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { utils } from 'ethers'
import { EthLockboxShareProvider } from './EthLockboxShareProvider'

describe(EthLockboxShareProvider.name, () => {
  const lockbox = EthereumAddress.random()
  const portal = EthereumAddress.random()
  const otherPortal = EthereumAddress.random()
  const oldLockbox = EthereumAddress.random()
  const otherOldLockbox = EthereumAddress.random()

  const formula: EthLockboxShareAmountFormula = {
    type: 'ethLockboxShare',
    chain: 'ethereum',
    address: 'native',
    decimals: 18,
    escrowAddress: lockbox,
    portalAddress: portal,
    migratedLockboxes: [oldLockbox],
    sinceTimestamp: 0,
    sinceBlock: 100,
  }

  it('sums migrated liquidity and locks, minus unlocks, of its own portal', async () => {
    const logsProvider = mockLogs([
      log('LiquidityReceived(address,uint256)', oldLockbox, 1000n),
      log('LiquidityReceived(address,uint256)', otherOldLockbox, 5000n),
      log('ETHLocked(address,uint256)', portal, 300n),
      log('ETHLocked(address,uint256)', otherPortal, 70n),
      log('ETHUnlocked(address,uint256)', portal, 200n),
      log('ETHUnlocked(address,uint256)', otherPortal, 9n),
      log('PortalAuthorized(address)', portal),
    ])
    const provider = new EthLockboxShareProvider(() => logsProvider)

    expect(await provider.getShare(formula, 150)).toEqual(1100n)
    expect(logsProvider.getLogs).toHaveBeenOnlyCalledWith(
      100,
      150,
      [lockbox],
      [
        [
          utils.id('ETHLocked(address,uint256)'),
          utils.id('ETHUnlocked(address,uint256)'),
          utils.id('LiquidityReceived(address,uint256)'),
        ],
      ],
    )
  })

  it('continues after a known share and reads only the blocks since', async () => {
    const logsProvider = mockLogs([
      log('ETHLocked(address,uint256)', portal, 5n),
    ])
    const provider = new EthLockboxShareProvider(() => logsProvider)

    const share = await provider.getShareAfter(
      formula,
      { amount: 40n, blockNumber: 200 },
      420,
    )

    expect(share).toEqual(45n)
    expect(logsProvider.getLogs.calls.map((c) => c.args.slice(0, 2))).toEqual([
      [201, 420],
    ])
  })

  it('reads nothing when the known share is already at the block', async () => {
    const logsProvider = mockLogs([])
    const provider = new EthLockboxShareProvider(() => logsProvider)

    const share = await provider.getShareAfter(
      formula,
      { amount: 40n, blockNumber: 420 },
      420,
    )

    expect(share).toEqual(40n)
    expect(logsProvider.getLogs).not.toHaveBeenCalled()
  })

  it('is zero before the first block', async () => {
    const provider = new EthLockboxShareProvider(() => mockLogs([]))

    expect(await provider.getShare(formula, 99)).toEqual(0n)
  })

  it('goes below zero when the portal unlocked more than came in through it', async () => {
    const provider = new EthLockboxShareProvider(() =>
      mockLogs([
        log('ETHLocked(address,uint256)', portal, 5n),
        log('ETHUnlocked(address,uint256)', portal, 8n),
      ]),
    )

    expect(await provider.getShare(formula, 150)).toEqual(-3n)
  })

  it('continues a share below zero as a full recount would', async () => {
    const provider = new EthLockboxShareProvider(() =>
      mockLogs([log('ETHLocked(address,uint256)', portal, 2n)]),
    )

    const share = await provider.getShareAfter(
      formula,
      { amount: -3n, blockNumber: 150 },
      200,
    )

    expect(share).toEqual(-1n)
  })

  function mockLogs(logs: Log[]) {
    return mockObject<LogsProvider>({
      getLogs: mockFn().resolvesTo(logs),
    })
  }

  function log(event: string, indexed: EthereumAddress, amount?: bigint): Log {
    return {
      address: lockbox,
      topics: [utils.id(event), utils.hexZeroPad(indexed, 32)],
      data:
        amount === undefined
          ? '0x'
          : utils.hexZeroPad(utils.hexlify(amount), 32),
      blockNumber: 120,
      blockHash: '0x',
      transactionHash: '0x',
      logIndex: 0,
    }
  }
})
