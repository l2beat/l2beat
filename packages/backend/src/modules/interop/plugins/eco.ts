/**
 * Eco Routes: the user locks tokens in the Portal on the source chain, a solver
 * delivers its own tokens through the Portal on the destination chain, and gets
 * the locked ones once a bridge message confirms the delivery. The messages
 * sent over Hyperlane are tracked by `hyperlane-eco`.
 */
import {
  Address32,
  ChainSpecificAddress,
  EthereumAddress,
} from '@l2beat/shared-pure'
import {
  findParsedAround,
  findParsedBefore,
  findTransferLogAfter,
  findTransferLogBefore,
} from './logScan'
import {
  createEventParser,
  createInteropEventType,
  type DataRequest,
  defineNetworks,
  findChain,
  type InteropEvent,
  type InteropEventDb,
  type InteropPluginResyncable,
  type LogToCapture,
  type MatchResult,
  Result,
} from './types'

// Same addresses on every EVM chain
const PORTAL = EthereumAddress('0xEC000769A73b70e16f361a442292500b3BCf4A85')
const EXECUTOR = EthereumAddress('0x8B5D51AF4C4542f241C4e54CFd903CeEd145f082')

// Chain ids from https://github.com/eco/eco-routes/blob/main/release/topology.json
const ECO_NETWORKS = defineNetworks('eco', [
  { chain: 'ethereum', chainId: 1 },
  { chain: 'optimism', chainId: 10 },
  { chain: 'bsc', chainId: 56 },
  { chain: 'unichain', chainId: 130 },
  { chain: 'polygonpos', chainId: 137 },
  { chain: 'monad', chainId: 143 },
  { chain: 'worldchain', chainId: 480 },
  { chain: 'hyperevm', chainId: 999 },
  { chain: 'robinhood', chainId: 4663 },
  { chain: 'base', chainId: 8453 },
  { chain: 'arbitrum', chainId: 42161 },
])

// Not captured. A delivery shows its source only when that is Solana, so
// transfers from the others are missed.
const ECO_ONE_SIDED_NETWORKS = defineNetworks('eco', [
  { chain: 'arc', chainId: 5042 },
  { chain: 'plasma', chainId: 9745 },
  { chain: 'tron', chainId: 728126428 },
  { chain: 'solana', chainId: 1399811149 },
])

const intentPublishedLog =
  'event IntentPublished(bytes32 indexed intentHash, uint64 destination, bytes route, address indexed creator, address indexed prover, uint64 rewardDeadline, uint256 rewardNativeAmount, (address token, uint256 amount)[] rewardTokens)'
const intentFundedLog =
  'event IntentFunded(bytes32 intentHash, address funder, bool complete)'
const intentFulfilledLog =
  'event IntentFulfilled(bytes32 indexed intentHash, bytes32 indexed claimant)'
const intentWithdrawnLog =
  'event IntentWithdrawn(bytes32 intentHash, address indexed claimant)'
const transferLog =
  'event Transfer(address indexed from, address indexed to, uint256 value)'

const parseIntentPublished = createEventParser(intentPublishedLog)
const parseIntentFunded = createEventParser(intentFundedLog)
const parseIntentFulfilled = createEventParser(intentFulfilledLog)
const parseIntentWithdrawn = createEventParser(intentWithdrawnLog)
const parseTransfer = createEventParser(transferLog)

const IntentFunded = createInteropEventType<{
  intentHash: `0x${string}`
  $dstChain?: string
  srcTokenAddress?: Address32
  srcAmount?: bigint
}>('eco.IntentFunded', { direction: 'outgoing' })

const IntentFulfilled = createInteropEventType<{
  intentHash: `0x${string}`
  $srcChain?: string
  dstTokenAddress?: Address32
  dstAmount?: bigint
}>('eco.IntentFulfilled', { direction: 'incoming' })

export class EcoPlugin implements InteropPluginResyncable {
  readonly name = 'eco'

  constructor(private oneSidedChains: string[] = []) {}

  getDataRequests(): DataRequest[] {
    const addresses = ECO_NETWORKS.map((n) =>
      ChainSpecificAddress.fromLong(n.chain, PORTAL),
    )
    return [
      {
        type: 'event',
        signature: intentFundedLog,
        includeTxEvents: [intentPublishedLog, transferLog],
        addresses,
      },
      {
        type: 'event',
        signature: intentFulfilledLog,
        includeTxEvents: [intentWithdrawnLog, transferLog],
        addresses,
      },
    ]
  }

  capture(input: LogToCapture) {
    const network = ECO_NETWORKS.find((n) => n.chain === input.chain)
    if (!network) return

    // Filling the vault with a plain token transfer emits no event, so intents
    // paid that way are missed
    const funded = parseIntentFunded(input.log, [PORTAL])
    if (funded?.complete) {
      // Publishing is optional, and only it names the destination
      const published = findParsedBefore(
        input.txLogs,
        input.log.logIndex,
        (log) => {
          const parsed = parseIntentPublished(log, [PORTAL])
          return parsed?.intentHash === funded.intentHash ? parsed : undefined
        },
      )
      const destination = published && Number(published.destination)
      if (destination === network.chainId) return

      const { transfer } = findTransferLogBefore(
        input.txLogs,
        input.log.logIndex,
        (log) => parseTransfer(log, null),
        (transfer) => transfer.from === Address32.from(funded.funder),
      )

      return [
        IntentFunded.create(input, {
          intentHash: funded.intentHash,
          $dstChain:
            destination === undefined
              ? undefined
              : findChain(
                  [...ECO_NETWORKS, ...ECO_ONE_SIDED_NETWORKS],
                  (n) => n.chainId,
                  destination,
                ),
          srcTokenAddress: transfer?.logAddress,
          srcAmount: transfer?.value,
        }),
      ]
    }

    const fulfilled = parseIntentFulfilled(input.log, [PORTAL])
    if (fulfilled) {
      // Same-chain intents are steps of a longer route, like a swap or a burn of
      // USDC through CCTP, where it is counted. The solver is paid in the same
      // transaction.
      const isSameChain = findParsedAround(
        input.txLogs,
        input.log.logIndex,
        (log) =>
          parseIntentWithdrawn(log, [PORTAL])?.intentHash ===
          fulfilled.intentHash,
      )
      if (isSameChain) return

      const { transfer } = findTransferLogAfter(
        input.txLogs,
        input.log.logIndex,
        (log) => parseTransfer(log, null),
        (transfer) => transfer.to === Address32.from(EXECUTOR),
      )

      return [
        IntentFulfilled.create(input, {
          intentHash: fulfilled.intentHash,
          $srcChain: isSolanaAccount(fulfilled.claimant) ? 'solana' : undefined,
          dstTokenAddress: transfer?.logAddress,
          dstAmount: transfer?.value,
        }),
      ]
    }
  }

  matchTypes = [IntentFulfilled, IntentFunded]
  match(event: InteropEvent, db: InteropEventDb): MatchResult | undefined {
    if (IntentFulfilled.checkType(event)) {
      const destination = {
        dstEvent: event,
        dstTokenAddress: event.args.dstTokenAddress,
        dstAmount: event.args.dstAmount,
        dstWasMinted: false,
      }

      const funded = db.find(IntentFunded, {
        intentHash: event.args.intentHash,
      })
      if (funded && funded.ctx.chain !== event.ctx.chain) {
        return [
          Result.Message('eco.Message', {
            app: 'eco',
            srcEvent: funded,
            dstEvent: event,
          }),
          Result.Transfer('eco.Transfer', {
            srcEvent: funded,
            srcTokenAddress: funded.args.srcTokenAddress,
            srcAmount: funded.args.srcAmount,
            srcWasBurned: false,
            ...destination,
            bridgeType: 'nonMinting',
          }),
        ]
      }

      const srcChain = event.args.$srcChain
      if (!srcChain || !this.oneSidedChains.includes(srcChain)) return
      // Some intents deliver no tokens
      if (!event.args.dstTokenAddress) return
      return [
        Result.Transfer('eco.Transfer', {
          srcChain,
          ...destination,
          bridgeType: 'nonMinting',
        }),
      ]
    }

    if (IntentFunded.checkType(event)) {
      const dstChain = event.args.$dstChain
      if (!dstChain || !this.oneSidedChains.includes(dstChain)) return
      return [
        Result.Transfer('eco.Transfer', {
          srcEvent: event,
          srcTokenAddress: event.args.srcTokenAddress,
          srcAmount: event.args.srcAmount,
          srcWasBurned: false,
          dstChain,
          bridgeType: 'nonMinting',
        }),
      ]
    }
  }
}

// The claimant is the solver's account on the source chain. EVM addresses only
// fill 20 of its 32 bytes.
function isSolanaAccount(claimant: `0x${string}`): boolean {
  return BigInt(claimant) >> 160n !== 0n
}
