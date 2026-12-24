import { EthereumAddress } from '@l2beat/shared-pure'
import { utils } from 'ethers'
import type { PrivacyFlowExtractResult, PrivacyRpcLog } from '../types'

const starfishInterface = new utils.Interface([
  'event Deposited(bytes32 indexed asset, uint256 shares, uint256 amount, bytes32 body, address refund, address indexed from)',
  'event Published(uint256 indexed height, bytes publicValues, tuple(bytes leaves, bytes memos, bytes32[] nullifiers, bytes32[] anchors, bytes deposits, bytes exits, address[] refunds, bytes migrations, bytes migrationTotals) lists)',
])

export const STARFISH_DEPOSITED_TOPIC =
  starfishInterface.getEventTopic('Deposited')
export const STARFISH_PUBLISHED_TOPIC =
  starfishInterface.getEventTopic('Published')

// TacitBlocksV2 counts every asset in value units of 1e-8 of a token. Its
// four assets all have 18 decimals.
const UNIT = 10_000_000_000n
// Bytes of one exit in a block's list: asset, amount and address, a word each.
const EXIT_BYTES = 96
// Word 12 of a block's public values: entries passed over (4 bytes), the tip
// recipient (20) and the block time (8).
const TIP_WORD = 12

interface StarfishDeposit {
  asset: number
  /** The amount sent, in the token's base units. */
  amount: bigint
  /**
   * The address the deposit goes back to if no block takes it in. The wallet
   * sets it to the depositor, also when a zap contract sends the deposit.
   */
  refund: EthereumAddress
}

export function extractStarfishDeposit(log: PrivacyRpcLog): StarfishDeposit {
  const { args } = starfishInterface.parseLog(log)
  return {
    asset: Number(BigInt(args.asset)),
    amount: BigInt(args.amount.toString()) * UNIT,
    refund: EthereumAddress(args.refund),
  }
}

export function extractStarfishDepositFlow(
  log: PrivacyRpcLog,
  asset: number,
): PrivacyFlowExtractResult | undefined {
  const deposit = extractStarfishDeposit(log)
  if (deposit.asset !== asset || deposit.amount === 0n) return undefined
  return { count: 1, amount: deposit.amount }
}

// A block pays every exit of its spends in one list, which also holds the
// leader's tips: one exit per asset to the address the block names. Tips come
// out of spends that stay inside, so they are no withdrawals. The block
// program sorts the list after adding the tips, so a user's exit to the tip
// address looks like a tip and is left out too. The contract's own Withdrawn
// event cannot serve here, since it also fires for the part of a deposit that
// the block hands back.
export function extractStarfishWithdrawalFlow(
  log: PrivacyRpcLog,
  asset: number,
): PrivacyFlowExtractResult | undefined {
  const { args } = starfishInterface.parseLog(log)
  const words = utils.arrayify(args.publicValues)
  const tipWord = words.slice(TIP_WORD * 32, (TIP_WORD + 1) * 32)
  const tipRecipient = utils.hexlify(tipWord.slice(4, 24))
  const exits = utils.arrayify(args.lists.exits)

  let count = 0
  let amount = 0n
  for (
    let offset = 0;
    offset + EXIT_BYTES <= exits.length;
    offset += EXIT_BYTES
  ) {
    const exitAsset = BigInt(utils.hexlify(exits.slice(offset, offset + 32)))
    const units = BigInt(utils.hexlify(exits.slice(offset + 32, offset + 64)))
    const to = utils.hexlify(exits.slice(offset + 76, offset + 96))
    if (exitAsset !== BigInt(asset) || to === tipRecipient || units === 0n) {
      continue
    }
    count += 1
    amount += units * UNIT
  }
  return count === 0 ? undefined : { count, amount }
}
