import type {
  ZkMoneyStablecoinWithdrawalRelayerParams,
  ZkMoneyWithdrawalRelayerParams,
} from '@l2beat/config'
import type { ReceiptLog } from '@l2beat/shared'
import { EthereumAddress, type Log } from '@l2beat/shared-pure'
import { utils } from 'ethers'
import type {
  PrivacyRelayerActivityExtractResult,
  PrivacyRpcContext,
} from '../types'
import { ERC20_TRANSFER_TOPIC } from '../utils/erc20'
import { zkMoneyInterface } from './abi'
import {
  findOperationWindow,
  parseTransfers,
  type TokenTransfer,
} from './operation'

/** Whom a withdrawal pays, and the tip that names its finalizer. */
interface Payout {
  recipients: EthereumAddress[]
  tip: TokenTransfer | undefined
}

/**
 * Reads the payout from the executor's transfers after its fee, which sum to
 * `amount`, and from the operation's other logs.
 */
type PayoutLocator = (
  transfers: TokenTransfer[],
  amount: bigint,
  logs: ReceiptLog[],
) => Payout | undefined

/**
 * Identifies finalizers of the standard withdrawal executor, excluding
 * recipient-linked self-finalizations per operation. Refunds do not count.
 */
export function extractZkMoneyWithdrawalRelayer(
  portalEvent: Log,
  params: ZkMoneyWithdrawalRelayerParams,
  context: PrivacyRpcContext,
): Promise<PrivacyRelayerActivityExtractResult | undefined> {
  // The principal goes first, followed by a non-zero tip.
  return extractRelayer(portalEvent, params, context, (transfers, amount) => {
    const [principal, tip, ...rest] = transfers
    if (
      principal === undefined ||
      rest.length > 0 ||
      principal.amount + (tip?.amount ?? 0n) !== amount
    )
      return undefined
    return { recipients: [principal.to], tip }
  })
}

/**
 * Identifies finalizers of the stablecoin withdrawal executor like those of
 * the standard one. It can first sell DAI for the recipient's gas, then pays
 * DAI or buys USDC or USDT for the recipient, followed by a non-zero tip.
 */
export function extractZkMoneyStablecoinWithdrawalRelayer(
  portalEvent: Log,
  params: ZkMoneyStablecoinWithdrawalRelayerParams,
  context: PrivacyRpcContext,
): Promise<PrivacyRelayerActivityExtractResult | undefined> {
  return extractRelayer(
    portalEvent,
    params,
    context,
    (transfers, amount, logs) => {
      const gas = transfers[0]?.to === params.gasPair ? transfers[0] : undefined
      const [routed, tip, ...rest] = gas ? transfers.slice(1) : transfers
      if (routed === undefined || rest.length > 0) return undefined

      const paid = (gas?.amount ?? 0n) + routed.amount + (tip?.amount ?? 0n)
      // The USDC route's rounding dust goes out with the tip, so without a
      // tip it stays in the executor.
      const keepsDust =
        routed.to === params.usdcPsm && tip === undefined && paid <= amount
      if (paid !== amount && !keepsDust) return undefined

      const recipient = findStablecoinRecipient(logs, routed, params)
      return recipient && { recipients: [recipient], tip }
    },
  )
}

/**
 * Identifies finalizers of the multi-step withdrawal executor, which pays the
 * tip first and splits the rest between recipients and adapters that swap,
 * bridge or save it. A tip counts only when it goes to the operation executor,
 * since a first transfer elsewhere can also be a payout without a tip.
 * A recipient paid only in ETH leaves no transfer and is not recognized.
 */
export function extractZkMoneyMultiStepWithdrawalRelayer(
  portalEvent: Log,
  params: ZkMoneyWithdrawalRelayerParams,
  context: PrivacyRpcContext,
): Promise<PrivacyRelayerActivityExtractResult | undefined> {
  return extractRelayer(
    portalEvent,
    params,
    context,
    (transfers, amount, logs) => {
      const [first] = transfers
      const paid = transfers.reduce(
        (sum, transfer) => sum + transfer.amount,
        0n,
      )
      if (first === undefined || paid !== amount) return undefined
      const tip = first.to === params.operationExecutor ? first : undefined
      // Earlier logs can still forward the tip of a previous withdrawal.
      const payoutLogs = logs.filter((log) =>
        tip ? log.logIndex > tip.logIndex : log.logIndex >= first.logIndex,
      )
      return { recipients: findTransferRecipients(payoutLogs), tip }
    },
  )
}

/**
 * Adapters pay out in any token, so whoever receives one is a recipient. Any
 * contract can emit such a log, so this reads the topic and decodes nothing.
 */
function findTransferRecipients(logs: ReceiptLog[]): EthereumAddress[] {
  return logs.flatMap(({ topics: [topic, , to] }) =>
    topic === ERC20_TRANSFER_TOPIC && to !== undefined
      ? [EthereumAddress(utils.hexDataSlice(to, 12))]
      : [],
  )
}

function findStablecoinRecipient(
  logs: ReceiptLog[],
  routed: TokenTransfer,
  params: ZkMoneyStablecoinWithdrawalRelayerParams,
): EthereumAddress | undefined {
  const bought = (token: EthereumAddress) =>
    parseTransfers(logs, token).filter(
      (transfer) => transfer.logIndex > routed.logIndex,
    )
  if (routed.to === params.usdcPsm) {
    const usdc = bought(params.usdcAddress)
    return usdc.length === 1 ? usdc[0]?.to : undefined
  }
  if (routed.to === params.usdtPool) {
    const usdt = bought(params.usdtAddress).filter(
      (transfer) => transfer.from === params.executorAddress,
    )
    return usdt.length === 1 ? usdt[0]?.to : undefined
  }
  return routed.to
}

async function extractRelayer(
  portalEvent: Log,
  params: ZkMoneyWithdrawalRelayerParams,
  context: PrivacyRpcContext,
  locatePayout: PayoutLocator,
): Promise<PrivacyRelayerActivityExtractResult | undefined> {
  const args = zkMoneyInterface.parseLog(portalEvent).args
  if (
    args.flow !== 0 ||
    EthereumAddress(args.executor) !== params.executorAddress
  )
    return undefined

  const receipt = await context.receipts.get(portalEvent.transactionHash)
  const { before, after } = findOperationWindow(receipt, portalEvent)
  const outgoing = parseTransfers(before, params.tokenAddress).filter(
    (transfer) => transfer.from === params.executorAddress,
  )
  // The executor transfers its fee first, if it charges one.
  const charged = params.feeBeneficiary !== undefined
  const fee = charged ? outgoing[0] : undefined
  if (charged && fee?.to !== params.feeBeneficiary) return undefined
  const payout = locatePayout(
    charged ? outgoing.slice(1) : outgoing,
    BigInt(args.executionAmount.toString()) - (fee?.amount ?? 0n),
    before,
  )
  if (payout === undefined || payout.recipients[0] === EthereumAddress.ZERO)
    return undefined
  const { recipients, tip } = payout

  const finalizer = tip && resolveTipRecipient(after, tip, params)
  if (tip && finalizer === undefined) return undefined

  const transaction = await context.receipts.getTransaction(
    portalEvent.transactionHash,
  )
  const submitter = EthereumAddress(transaction.from)
  if (
    recipients.includes(submitter) ||
    (finalizer !== undefined && recipients.includes(finalizer))
  ) {
    return undefined
  }

  if (finalizer !== undefined) {
    return { relayerAddress: finalizer }
  }

  // Without a tip, only a direct portal call identifies the finalizer.
  // A transaction sent to a wallet, bundler or other helper does not establish
  // who called the portal. Ambiguous tipped payouts also stay unattributed.
  if (
    !tip &&
    transaction.to?.toLowerCase() === portalEvent.address.toLowerCase()
  ) {
    return { relayerAddress: submitter }
  }
  return undefined
}

/** Follows the known OperationExecutor's fee and subsidy forwarding to its caller. */
function resolveTipRecipient(
  after: ReceiptLog[],
  tip: TokenTransfer,
  params: ZkMoneyWithdrawalRelayerParams,
): EthereumAddress | undefined {
  if (tip.to === EthereumAddress.ZERO || tip.amount === 0n) return undefined
  if (tip.to !== params.operationExecutor) return tip.to

  const forwarded = parseTransfers(after, params.tokenAddress).filter(
    (transfer) =>
      transfer.from === tip.to &&
      transfer.amount >= tip.amount &&
      transfer.to !== tip.to &&
      transfer.to !== EthereumAddress.ZERO,
  )
  return forwarded.length === 1 ? forwarded[0]?.to : undefined
}
