import { expect } from 'earl'
import { ERC20_TRANSFER_TOPIC } from '../utils/erc20'
import { ReceiptLogCache } from '../utils/ReceiptLogCache'
import {
  extractZkMoneyMultiStepWithdrawalRelayer,
  extractZkMoneyStablecoinWithdrawalRelayer,
  extractZkMoneyWithdrawalRelayer,
} from './relayers'
import {
  ADAPTER,
  ALICE,
  BOB,
  CURVE_3POOL,
  FEE_BENEFICIARY,
  GAS_PAIR,
  mockZkMoneyRpc,
  OPERATION_EXECUTOR,
  PORTAL,
  PSM_POCKET,
  SIPA,
  STABLECOIN_RELAYER_PARAMS,
  transfer,
  USDC,
  USDC_PSM,
  USDT,
  WITHDRAWAL_EXECUTOR,
  WITHDRAWAL_RELAYER_PARAMS,
  withdrawal,
} from './test/fixtures'

describe(extractZkMoneyWithdrawalRelayer.name, () => {
  const portalEvent = withdrawal(1, { logIndex: 3 })

  it('counts a paid withdrawal finalized by another address', async () => {
    const rpc = mockZkMoneyRpc({
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, BOB, 10n, { logIndex: 2 }),
        portalEvent,
      ],
    })

    expect(await extract(portalEvent, rpc)).toEqual({
      relayerAddress: BOB,
    })
  })

  it('skips the fee an executor pays before the principal', async () => {
    const rpc = mockZkMoneyRpc({
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, FEE_BENEFICIARY, 1n, { logIndex: 0 }),
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 89n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, BOB, 10n, { logIndex: 2 }),
        portalEvent,
      ],
    })

    expect(await extract(portalEvent, rpc, FEE_PARAMS)).toEqual({
      relayerAddress: BOB,
    })
  })

  it('rejects a fee-charging payout whose first transfer misses the fee beneficiary', async () => {
    const rpc = mockZkMoneyRpc({
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, BOB, 10n, { logIndex: 2 }),
        portalEvent,
      ],
    })

    expect(await extract(portalEvent, rpc, FEE_PARAMS)).toEqual(undefined)
  })

  it('excludes a recipient collecting its own tip even when someone else submits', async () => {
    const rpc = mockZkMoneyRpc({
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 10n, { logIndex: 2 }),
        portalEvent,
      ],
    })

    expect(await extract(portalEvent, rpc)).toEqual(undefined)
  })

  it('excludes a recipient submitting its own withdrawal even when the tip goes elsewhere', async () => {
    const rpc = mockZkMoneyRpc({
      submitter: ALICE,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, BOB, 10n, { logIndex: 2 }),
        portalEvent,
      ],
    })

    expect(await extract(portalEvent, rpc)).toEqual(undefined)
  })

  it('recognizes self-finalization through fee forwarding', async () => {
    const rpc = mockZkMoneyRpc({
      target: OPERATION_EXECUTOR,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, OPERATION_EXECUTOR, 10n, { logIndex: 2 }),
        portalEvent,
        transfer(OPERATION_EXECUTOR, ALICE, 15n, { logIndex: 4 }),
      ],
    })

    expect(await extract(portalEvent, rpc)).toEqual(undefined)
  })

  it('counts a tip forwarded to another address, including subsidies', async () => {
    const rpc = mockZkMoneyRpc({
      target: OPERATION_EXECUTOR,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, OPERATION_EXECUTOR, 10n, { logIndex: 2 }),
        portalEvent,
        transfer(OPERATION_EXECUTOR, BOB, 15n, { logIndex: 4 }),
      ],
    })

    expect(await extract(portalEvent, rpc)).toEqual({
      relayerAddress: BOB,
    })
  })

  it('counts a zero-tip withdrawal sent directly to the portal by another address', async () => {
    const rpc = mockZkMoneyRpc({
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 100n, { logIndex: 1 }),
        portalEvent,
      ],
    })

    expect(await extract(portalEvent, rpc)).toEqual({
      relayerAddress: BOB,
    })
  })

  it('excludes a recipient sending its own zero-tip withdrawal', async () => {
    const rpc = mockZkMoneyRpc({
      submitter: ALICE,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 100n, { logIndex: 1 }),
        portalEvent,
      ],
    })

    expect(await extract(portalEvent, rpc)).toEqual(undefined)
  })

  it('leaves a zero-tip withdrawal through an unknown helper unattributed', async () => {
    const rpc = mockZkMoneyRpc({
      target: SIPA,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 100n, { logIndex: 1 }),
        portalEvent,
      ],
    })

    expect(await extract(portalEvent, rpc)).toEqual(undefined)
  })

  it('leaves ambiguous forwarding unattributed instead of falling back to the sender', async () => {
    const rpc = mockZkMoneyRpc({
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, OPERATION_EXECUTOR, 10n, { logIndex: 2 }),
        portalEvent,
        transfer(OPERATION_EXECUTOR, ALICE, 10n, { logIndex: 4 }),
        transfer(OPERATION_EXECUTOR, BOB, 10n, { logIndex: 5 }),
      ],
    })

    expect(await extract(portalEvent, rpc)).toEqual(undefined)
  })

  it('ignores unsupported withdrawal executors', async () => {
    const custom = withdrawal(1, { logIndex: 3 }, SIPA)
    const rpc = mockZkMoneyRpc({ receipt: [custom] })

    expect(await extract(custom, rpc)).toEqual(undefined)
    expect(rpc.getTransaction).not.toHaveBeenCalled()
  })

  it('ignores a tip emitted by another token', async () => {
    const rpc = mockZkMoneyRpc({
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, BOB, 10n, { logIndex: 2 }, USDC),
        portalEvent,
      ],
    })

    expect(await extract(portalEvent, rpc)).toEqual(undefined)
  })

  it('rejects transfers that do not account for the portal execution amount', async () => {
    const rpc = mockZkMoneyRpc({
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, BOB, 11n, { logIndex: 2 }),
        portalEvent,
      ],
    })

    expect(await extract(portalEvent, rpc)).toEqual(undefined)
  })

  it('excludes each refund flow without fetching a receipt', async () => {
    const rpc = mockZkMoneyRpc({})
    for (const flow of [1, 2, 3]) {
      const refund = withdrawal(1, { logIndex: 3 }, WITHDRAWAL_EXECUTOR, flow)
      expect(await extract(refund, rpc)).toEqual(undefined)
    }
    expect(rpc.getTransactionReceipt).not.toHaveBeenCalled()
  })

  it('filters operations independently and fetches a batched transaction only once', async () => {
    const first = withdrawal(1, { logIndex: 3 })
    const second = withdrawal(2, { logIndex: 6 })
    const rpc = mockZkMoneyRpc({
      submitter: BOB,
      target: PORTAL,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, BOB, 90n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, BOB, 10n, { logIndex: 2 }),
        first,
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 4 }),
        transfer(WITHDRAWAL_EXECUTOR, BOB, 10n, { logIndex: 5 }),
        second,
      ],
    })
    const context = { rpc, receipts: new ReceiptLogCache(rpc) }

    const results = await Promise.all(
      [first, second].map((event) =>
        extractZkMoneyWithdrawalRelayer(
          event,
          WITHDRAWAL_RELAYER_PARAMS,
          context,
        ),
      ),
    )

    expect(results).toEqual([undefined, { relayerAddress: BOB }])
    expect(rpc.getTransactionReceipt).toHaveBeenCalledTimes(1)
    expect(rpc.getTransaction).toHaveBeenCalledTimes(1)
  })
})

const FEE_PARAMS = {
  ...WITHDRAWAL_RELAYER_PARAMS,
  feeBeneficiary: FEE_BENEFICIARY,
}

function extract(
  event: ReturnType<typeof withdrawal>,
  rpc: ReturnType<typeof mockZkMoneyRpc>,
  params = WITHDRAWAL_RELAYER_PARAMS,
) {
  return extractZkMoneyWithdrawalRelayer(event, params, {
    rpc,
    receipts: new ReceiptLogCache(rpc),
  })
}

describe(extractZkMoneyStablecoinWithdrawalRelayer.name, () => {
  const portalEvent = withdrawal(1, { logIndex: 9 })

  it('counts a forwarded tip on the DAI route', async () => {
    const rpc = mockZkMoneyRpc({
      target: OPERATION_EXECUTOR,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, FEE_BENEFICIARY, 1n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 89n, { logIndex: 2 }),
        transfer(WITHDRAWAL_EXECUTOR, OPERATION_EXECUTOR, 10n, { logIndex: 3 }),
        portalEvent,
        transfer(OPERATION_EXECUTOR, BOB, 15n, { logIndex: 10 }),
      ],
    })

    expect(await extractStablecoin(portalEvent, rpc)).toEqual({
      relayerAddress: BOB,
    })
  })

  it('excludes a USDC recipient finalizing its own payout after a gas share', async () => {
    const rpc = mockZkMoneyRpc({
      target: OPERATION_EXECUTOR,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, FEE_BENEFICIARY, 1n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, GAS_PAIR, 5n, { logIndex: 2 }),
        transfer(WITHDRAWAL_EXECUTOR, USDC_PSM, 84n, { logIndex: 3 }),
        transfer(PSM_POCKET, ALICE, 84n, { logIndex: 4 }, USDC),
        transfer(WITHDRAWAL_EXECUTOR, OPERATION_EXECUTOR, 10n, { logIndex: 5 }),
        portalEvent,
        transfer(OPERATION_EXECUTOR, ALICE, 15n, { logIndex: 10 }),
      ],
    })

    expect(await extractStablecoin(portalEvent, rpc)).toEqual(undefined)
  })

  it('reads the USDT recipient the executor forwards to', async () => {
    const rpc = mockZkMoneyRpc({
      target: OPERATION_EXECUTOR,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, FEE_BENEFICIARY, 1n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, CURVE_3POOL, 89n, { logIndex: 2 }),
        transfer(CURVE_3POOL, WITHDRAWAL_EXECUTOR, 89n, { logIndex: 3 }, USDT),
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 89n, { logIndex: 4 }, USDT),
        transfer(WITHDRAWAL_EXECUTOR, OPERATION_EXECUTOR, 10n, { logIndex: 5 }),
        portalEvent,
        transfer(OPERATION_EXECUTOR, BOB, 15n, { logIndex: 10 }),
      ],
    })

    expect(await extractStablecoin(portalEvent, rpc)).toEqual({
      relayerAddress: BOB,
    })
  })

  it('accepts the USDC dust an untipped payout leaves in the executor', async () => {
    const rpc = mockZkMoneyRpc({
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, FEE_BENEFICIARY, 1n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, USDC_PSM, 98n, { logIndex: 2 }),
        transfer(PSM_POCKET, ALICE, 98n, { logIndex: 3 }, USDC),
        portalEvent,
      ],
    })

    expect(await extractStablecoin(portalEvent, rpc)).toEqual({
      relayerAddress: BOB,
    })
  })

  it('rejects transfers that do not account for the portal execution amount', async () => {
    const rpc = mockZkMoneyRpc({
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, FEE_BENEFICIARY, 1n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 88n, { logIndex: 2 }),
        transfer(WITHDRAWAL_EXECUTOR, BOB, 10n, { logIndex: 3 }),
        portalEvent,
      ],
    })

    expect(await extractStablecoin(portalEvent, rpc)).toEqual(undefined)
  })

  it('leaves a recovery through the executor unattributed', async () => {
    const rpc = mockZkMoneyRpc({
      target: WITHDRAWAL_EXECUTOR,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, FEE_BENEFICIARY, 1n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 99n, { logIndex: 2 }),
        portalEvent,
      ],
    })

    expect(await extractStablecoin(portalEvent, rpc)).toEqual(undefined)
  })
})

function extractStablecoin(
  event: ReturnType<typeof withdrawal>,
  rpc: ReturnType<typeof mockZkMoneyRpc>,
) {
  return extractZkMoneyStablecoinWithdrawalRelayer(
    event,
    STABLECOIN_RELAYER_PARAMS,
    { rpc, receipts: new ReceiptLogCache(rpc) },
  )
}

describe(extractZkMoneyMultiStepWithdrawalRelayer.name, () => {
  const MAX_WORD = `0x${'ff'.repeat(32)}`
  const portalEvent = withdrawal(1, { logIndex: 9 })
  const payout = [
    transfer(PORTAL, WITHDRAWAL_EXECUTOR, 100n, { logIndex: 1 }),
    transfer(WITHDRAWAL_EXECUTOR, OPERATION_EXECUTOR, 10n, { logIndex: 2 }),
    transfer(WITHDRAWAL_EXECUTOR, FEE_BENEFICIARY, 1n, { logIndex: 3 }),
    transfer(WITHDRAWAL_EXECUTOR, ADAPTER, 89n, { logIndex: 4 }),
    transfer(PSM_POCKET, ALICE, 89n, { logIndex: 5 }, USDC),
    portalEvent,
  ]

  it('counts a forwarded tip when an adapter pays the recipient', async () => {
    const rpc = mockZkMoneyRpc({
      target: OPERATION_EXECUTOR,
      receipt: [
        ...payout,
        transfer(OPERATION_EXECUTOR, BOB, 10n, { logIndex: 10 }),
      ],
    })

    expect(await extractMultiStep(portalEvent, rpc)).toEqual({
      relayerAddress: BOB,
    })
  })

  it('excludes a recipient of another token finalizing its own payout', async () => {
    const rpc = mockZkMoneyRpc({
      target: OPERATION_EXECUTOR,
      receipt: [
        ...payout,
        transfer(OPERATION_EXECUTOR, ALICE, 10n, { logIndex: 10 }),
      ],
    })

    expect(await extractMultiStep(portalEvent, rpc)).toEqual(undefined)
  })

  it('ignores the tip a batched withdrawal before it forwards', async () => {
    const second = withdrawal(2, { logIndex: 14 })
    const rpc = mockZkMoneyRpc({
      target: ADAPTER,
      receipt: [
        ...payout,
        transfer(OPERATION_EXECUTOR, BOB, 10n, { logIndex: 10 }),
        transfer(PORTAL, WITHDRAWAL_EXECUTOR, 100n, { logIndex: 11 }),
        transfer(WITHDRAWAL_EXECUTOR, OPERATION_EXECUTOR, 10n, {
          logIndex: 12,
        }),
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 13 }),
        second,
        transfer(OPERATION_EXECUTOR, BOB, 10n, { logIndex: 15 }),
      ],
    })

    expect(await extractMultiStep(second, rpc)).toEqual({ relayerAddress: BOB })
  })

  it('does not decode transfer logs of unknown contracts', async () => {
    const malformed = {
      ...transfer(PSM_POCKET, ALICE, 1n, { logIndex: 6 }, ADAPTER),
      topics: [ERC20_TRANSFER_TOPIC, MAX_WORD, MAX_WORD],
      data: '0x',
    }
    const rpc = mockZkMoneyRpc({
      target: OPERATION_EXECUTOR,
      receipt: [
        ...payout.slice(0, -1),
        malformed,
        portalEvent,
        transfer(OPERATION_EXECUTOR, BOB, 10n, { logIndex: 10 }),
      ],
    })

    expect(await extractMultiStep(portalEvent, rpc)).toEqual({
      relayerAddress: BOB,
    })
  })

  it('leaves a first transfer to another address unattributed', async () => {
    const rpc = mockZkMoneyRpc({
      target: ADAPTER,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, ADAPTER, 10n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 90n, { logIndex: 2 }),
        portalEvent,
      ],
    })

    expect(await extractMultiStep(portalEvent, rpc)).toEqual(undefined)
  })

  it('rejects transfers that do not account for the portal execution amount', async () => {
    const rpc = mockZkMoneyRpc({
      target: OPERATION_EXECUTOR,
      receipt: [
        transfer(WITHDRAWAL_EXECUTOR, OPERATION_EXECUTOR, 10n, { logIndex: 1 }),
        transfer(WITHDRAWAL_EXECUTOR, ALICE, 89n, { logIndex: 2 }),
        portalEvent,
        transfer(OPERATION_EXECUTOR, BOB, 10n, { logIndex: 10 }),
      ],
    })

    expect(await extractMultiStep(portalEvent, rpc)).toEqual(undefined)
  })
})

function extractMultiStep(
  event: ReturnType<typeof withdrawal>,
  rpc: ReturnType<typeof mockZkMoneyRpc>,
) {
  return extractZkMoneyMultiStepWithdrawalRelayer(
    event,
    WITHDRAWAL_RELAYER_PARAMS,
    { rpc, receipts: new ReceiptLogCache(rpc) },
  )
}
