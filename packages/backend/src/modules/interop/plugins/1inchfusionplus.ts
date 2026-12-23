import { Address32, EthereumAddress } from '@l2beat/shared-pure'
import { keccak256 } from 'viem'
import { findParsedBefore } from './logScan'
import {
  createEventParser,
  createInteropEventType,
  defineNetworks,
  findChain,
  type InteropEvent,
  type InteropEventDb,
  type InteropPlugin,
  type LogToCapture,
  type MatchResult,
  Result,
} from './types'

/**
 * tracks the 1inch Fusion+ HTLC-based intent protocol.
 * a swap counts only once the destination escrow is withdrawn to the user. swaps whose escrows are cancelled
 * and refunded produce no transfer, and their escrow creation events are left to expire.
 * a swap to a one-sided chain counts once the source escrow is withdrawn, which takes the same secret.
 * a swap from a one-sided chain is not counted, because the destination escrow does not tell where it came from.
 * escrow timelocks are minutes (cancellation within ~10 min of creation onchain), well within the default TTL.
 */

// https://business.1inch.com/portal/documentation/overview#supported-chains
// Escrow factories: https://github.com/1inch/cross-chain-swap/blob/master/deployments.md
// v1.1 is what 1inch's SDK uses now; v1.0 still settles older orders
// chainconfeeg
const FACTORY_V1_0 = EthereumAddress(
  '0xa7bCb4EAc8964306F9e3764f67Db6A7af6DdF99A',
)
const FACTORY_V1_1 = EthereumAddress(
  '0x03a25b3215a0e5c15cf23ac4d2e5cf86c0ff7efa',
)
const DEFAULT_FACTORIES = [FACTORY_V1_0, FACTORY_V1_1]
const MONAD_HYPEREVM_FACTORIES = [
  EthereumAddress('0x9e010857ed5aaa4fca6d5404f7c7c54b1bbb8ad2'),
  EthereumAddress('0x8e6c3c2e2631de0a1d4fd46a15f79a1373486fa4'),
]

const ONEINCH_FUSIONPLUS_NETWORKS = defineNetworks('oneinch-fusion-plus', [
  { chain: 'ethereum', chainId: 1, factories: DEFAULT_FACTORIES },
  { chain: 'arbitrum', chainId: 42161, factories: DEFAULT_FACTORIES },
  { chain: 'base', chainId: 8453, factories: DEFAULT_FACTORIES },
  { chain: 'optimism', chainId: 10, factories: DEFAULT_FACTORIES },
  // no apechain
  { chain: 'polygonpos', chainId: 137, factories: DEFAULT_FACTORIES },
  {
    chain: 'zksync2',
    chainId: 324,
    factories: [
      EthereumAddress('0x584aEaB186D81dbB52a8a14820c573480c3d4773'),
      EthereumAddress('0xd9085ac07da21bd6eb003a530a524ab054ca8652'),
    ],
  },
  // no abstract
  // no katana
  { chain: 'bsc', chainId: 56, factories: DEFAULT_FACTORIES },
  { chain: 'gnosis', chainId: 100, factories: DEFAULT_FACTORIES },
  { chain: 'linea', chainId: 59144, factories: DEFAULT_FACTORIES },
  { chain: 'unichain', chainId: 130, factories: DEFAULT_FACTORIES },
  { chain: 'avalanche', chainId: 43114, factories: DEFAULT_FACTORIES },
  {
    chain: 'robinhood',
    chainId: 4663,
    factories: [
      EthereumAddress('0xa02b9cc95094bb27d1d041b9fbf09f65a366f7b3'),
      EthereumAddress('0x50d26ea1e2460b3a42ff47466b955fc6bd906013'),
    ],
  },
  { chain: 'monad', chainId: 143, factories: MONAD_HYPEREVM_FACTORIES },
  { chain: 'hyperevm', chainId: 999, factories: MONAD_HYPEREVM_FACTORIES },
  // tempo unsupported
])

// Not captured, only resolved as swap destinations
const ONEINCH_FUSIONPLUS_ONE_SIDED_NETWORKS = defineNetworks(
  'oneinch-fusion-plus',
  [
    { chain: 'solana', chainId: 501 },
    { chain: 'arc', chainId: 5042 },
  ],
)
const SOLANA_NATIVE =
  0x069bf41084891b53903ce7c55099a26e78d4992837893e85abc93cf800000000n

const parseSrcEscrowCreated = createEventParser(
  'event SrcEscrowCreated((bytes32 orderHash, bytes32 hashlock, uint256 maker, uint256 taker, uint256 token, uint256 amount, uint256 safetyDeposit, uint256 timelocks) srcImmutables, (uint256 maker, uint256 amount, uint256 token, uint256 safetyDeposit, uint256 chainId) dstImmutablesComplement)',
)

// v1.1 adds `bytes parameters` to both structs
const parseSrcEscrowCreatedV1_1 = createEventParser(
  'event SrcEscrowCreated((bytes32 orderHash, bytes32 hashlock, uint256 maker, uint256 taker, uint256 token, uint256 amount, uint256 safetyDeposit, uint256 timelocks, bytes parameters) srcImmutables, (uint256 maker, uint256 amount, uint256 token, uint256 safetyDeposit, uint256 chainId, bytes parameters) dstImmutablesComplement)',
)

const parseDstEscrowCreated = createEventParser(
  'event DstEscrowCreated(address escrow, bytes32 hashlock, uint256 taker)',
)

// emitted by the per-swap escrow clones, in a later tx than the escrow creation
const parseEscrowWithdrawal = createEventParser(
  'event EscrowWithdrawal(bytes32 secret)',
)

const parseTransfer = createEventParser(
  'event Transfer(address indexed from, address indexed to, uint256 value)',
)

const DstEscrowCreated = createInteropEventType<{
  escrow: EthereumAddress
  hashlock: `0x${string}`
}>('oneinch-fusion-plus.DstEscrowCreated')

const EscrowWithdrawal = createInteropEventType<{
  escrow: EthereumAddress
  hashlock: `0x${string}`
}>('oneinch-fusion-plus.EscrowWithdrawal', { direction: 'incoming' })

const SrcEscrowCreated = createInteropEventType<{
  escrow?: EthereumAddress
  hashlock: `0x${string}`
  srcTokenAddress: Address32
  srcAmount: bigint
  dstTokenAddress: Address32
  dstAmount: bigint
  $dstChain: string
}>('oneinch-fusion-plus.SrcEscrowCreated', { direction: 'outgoing' })

// 1inch `Address` values keep the address in the low 160 bits, and the zero address stands for the native token
function toTokenAddress(value: bigint): Address32 {
  const address = value & ((1n << 160n) - 1n)
  if (address === 0n) return Address32.NATIVE
  return Address32.from(`0x${address.toString(16).padStart(40, '0')}`)
}

// Solana addresses take all 256 bits, and SoNative11111111111111111111111111111111111 stands for native SOL
function toSolanaAddress(value: bigint): Address32 {
  if (value === SOLANA_NATIVE) return Address32.NATIVE
  return Address32.from(`0x${value.toString(16)}`)
}

// A v1.1 destination escrow pays the protocol fee (word 0 of `parameters`)
// and the integrator fee (word 1) out of `amount`, and the maker gets the rest
function getMakerAmount(complement: {
  amount: bigint
  parameters?: `0x${string}`
}): bigint {
  const parameters = complement.parameters
  if (parameters === undefined || parameters.length < 2 + 128) {
    return complement.amount
  }
  const fees =
    BigInt(`0x${parameters.slice(2, 66)}`) +
    BigInt(`0x${parameters.slice(66, 130)}`)
  return fees <= complement.amount
    ? complement.amount - fees
    : complement.amount
}

export class OneinchFusionPlusPlugin implements InteropPlugin {
  readonly name = 'oneinch-fusion-plus'

  constructor(private oneSidedChains: string[] = []) {}

  capture(input: LogToCapture) {
    const network = ONEINCH_FUSIONPLUS_NETWORKS.find(
      (n) => n.chain === input.chain,
    )
    if (!network) return

    const dstEscrowCreated = parseDstEscrowCreated(input.log, network.factories)
    if (dstEscrowCreated) {
      return [
        DstEscrowCreated.create(input, {
          escrow: EthereumAddress(dstEscrowCreated.escrow),
          hashlock: dstEscrowCreated.hashlock,
        }),
      ]
    }

    const escrowWithdrawal = parseEscrowWithdrawal(input.log, null)
    if (escrowWithdrawal) {
      return [
        EscrowWithdrawal.create(input, {
          escrow: EthereumAddress(input.log.address),
          hashlock: keccak256(escrowWithdrawal.secret),
        }),
      ]
    }

    const srcEscrowCreated =
      parseSrcEscrowCreated(input.log, network.factories) ??
      parseSrcEscrowCreatedV1_1(input.log, network.factories)
    if (srcEscrowCreated) {
      const { srcImmutables, dstImmutablesComplement } = srcEscrowCreated
      const $dstChain = findChain(
        [
          ...ONEINCH_FUSIONPLUS_NETWORKS,
          ...ONEINCH_FUSIONPLUS_ONE_SIDED_NETWORKS,
        ],
        (n) => n.chainId,
        Number(dstImmutablesComplement.chainId),
      )
      return [
        SrcEscrowCreated.create(input, {
          // the event does not name the escrow, but the deposit goes there right before it
          escrow: findParsedBefore(
            input.txLogs,
            input.log.logIndex ?? -1,
            (log) => {
              const transfer = parseTransfer(log, null)
              return transfer && EthereumAddress(transfer.to)
            },
          ),
          hashlock: srcImmutables.hashlock,
          srcTokenAddress: toTokenAddress(srcImmutables.token),
          srcAmount: srcImmutables.amount,
          dstTokenAddress:
            $dstChain === 'solana'
              ? toSolanaAddress(dstImmutablesComplement.token)
              : toTokenAddress(dstImmutablesComplement.token),
          dstAmount: getMakerAmount(dstImmutablesComplement),
          $dstChain,
        }),
      ]
    }
  }

  matchTypes = [EscrowWithdrawal]
  match(
    escrowWithdrawal: InteropEvent,
    db: InteropEventDb,
  ): MatchResult | undefined {
    if (EscrowWithdrawal.checkType(escrowWithdrawal)) {
      // source escrows and other factories' clones emit EscrowWithdrawal too. only a destination escrow that the
      // factory created earlier on the same chain counts, or the source escrow of a swap to a one-sided chain,
      // so anything else will never match
      const dstEscrowCreated = db.find(DstEscrowCreated, {
        escrow: escrowWithdrawal.args.escrow,
        hashlock: escrowWithdrawal.args.hashlock,
        ctx: { chain: escrowWithdrawal.ctx.chain },
      })
      if (!dstEscrowCreated) {
        return (
          this.matchOneSidedSwap(escrowWithdrawal, db) ?? [
            Result.Ignore([escrowWithdrawal]),
          ]
        )
      }

      const srcEscrowCreated = db.find(SrcEscrowCreated, {
        hashlock: escrowWithdrawal.args.hashlock,
        $dstChain: escrowWithdrawal.ctx.chain,
      })
      if (!srcEscrowCreated) return

      return [
        Result.Message('oneinch-fusion-plus.Message', {
          app: 'oneinch-fusion-plus',
          srcEvent: srcEscrowCreated,
          dstEvent: dstEscrowCreated,
        }),
        Result.Transfer('oneinch-fusion-plus.Transfer', {
          srcEvent: srcEscrowCreated,
          srcTokenAddress: srcEscrowCreated.args.srcTokenAddress,
          srcAmount: srcEscrowCreated.args.srcAmount,
          srcWasBurned: false,
          dstEvent: escrowWithdrawal,
          dstTokenAddress: srcEscrowCreated.args.dstTokenAddress,
          dstAmount: srcEscrowCreated.args.dstAmount,
          dstWasMinted: false,
          extraEvents: [dstEscrowCreated],
        }),
      ]
    }
  }

  private matchOneSidedSwap(
    escrowWithdrawal: InteropEvent<{
      escrow: EthereumAddress
      hashlock: `0x${string}`
    }>,
    db: InteropEventDb,
  ): MatchResult | undefined {
    const srcEscrowCreated = db.find(SrcEscrowCreated, {
      escrow: escrowWithdrawal.args.escrow,
      hashlock: escrowWithdrawal.args.hashlock,
      ctx: { chain: escrowWithdrawal.ctx.chain },
    })
    if (!srcEscrowCreated) return

    const dstChain = srcEscrowCreated.args.$dstChain
    if (!this.oneSidedChains.includes(dstChain)) return

    // in one transaction, somebody could swap borrowed tokens with themselves
    if (srcEscrowCreated.ctx.txHash === escrowWithdrawal.ctx.txHash) {
      return [Result.Ignore([srcEscrowCreated, escrowWithdrawal])]
    }

    return [
      Result.Transfer('oneinch-fusion-plus.Transfer', {
        srcEvent: srcEscrowCreated,
        srcTokenAddress: srcEscrowCreated.args.srcTokenAddress,
        srcAmount: srcEscrowCreated.args.srcAmount,
        srcWasBurned: false,
        dstChain,
        dstTokenAddress: srcEscrowCreated.args.dstTokenAddress,
        dstAmount: srcEscrowCreated.args.dstAmount,
        dstWasMinted: false,
        bridgeType: 'nonMinting',
        timestamp: escrowWithdrawal.ctx.timestamp,
        extraEvents: [escrowWithdrawal],
      }),
    ]
  }
}
