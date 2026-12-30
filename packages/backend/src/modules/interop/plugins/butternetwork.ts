import {
  Address32,
  ChainSpecificAddress,
  EthereumAddress,
  type KnownInteropBridgeType,
  UnixTime,
} from '@l2beat/shared-pure'
import { decodeAbiParameters, parseAbiParameters } from 'viem'
import {
  findParsedBefore,
  findTransferLogAround,
  findTransferLogBefore,
} from './logScan'
import {
  createEventParser,
  createInteropEventType,
  type DataRequest,
  defineNetworks,
  type InteropEvent,
  type InteropEventDb,
  type InteropPluginResyncable,
  type LogToCapture,
  type MatchResult,
  Result,
} from './types'

const messageOutLog =
  'event MessageOut(bytes32 indexed orderId, uint256 indexed chainAndGasLimit, bytes payload)'
const messageInLog =
  'event MessageIn(bytes32 indexed orderId, uint256 indexed chainAndGasLimit, address token, uint256 amount, address to, bytes from, bytes payload, bool result, bytes reason)'
const paidLog =
  'event Paid(bytes32 indexed id, address indexed token, uint256 amount, address recipient, bool toFailedReceiver)'
const transferLog =
  'event Transfer(address indexed from, address indexed to, uint256 value)'
const nativeDepositLog = 'event Deposit(address indexed dst, uint256 wad)'

const parseMessageOut = createEventParser(messageOutLog)
const parseMessageIn = createEventParser(messageInLog)
const parsePaid = createEventParser(paidLog)
const parseTransfer = createEventParser(transferLog)
const parseNativeDeposit = createEventParser(nativeDepositLog)

const MESSAGE_OUT_PAYLOAD = parseAbiParameters(
  'uint256, address, address, uint256, address, address, bytes, bytes',
)

const UINT64_MASK = (1n << 64n) - 1n

const BRIDGE_MESSAGE_TYPE = 3

type ButterNetwork = {
  chain: string
  chainId: number
}

// https://github.com/butternetwork/butter-mos-contracts/blob/main/evmv3/constants/chains.json
// https://github.com/butternetwork/butter-mos-contracts/blob/main/evmv3/deployments/deploy.json
const BUTTER_BRIDGE = EthereumAddress(
  '0x0000317Bec33Af037b5fAb2028f52d14658F6A56',
)
const BUTTER_ZKSYNC_BRIDGE = EthereumAddress(
  '0xdeF84C4B412361E3A98A5277C108D7F0Df02fA3d',
)

const BUTTER_NETWORKS = defineNetworks<ButterNetwork>('butternetwork', [
  { chain: 'ethereum', chainId: 1 },
  { chain: 'arbitrum', chainId: 42161 },
  { chain: 'base', chainId: 8453 },
  { chain: 'optimism', chainId: 10 },
  { chain: 'polygonpos', chainId: 137 },
  { chain: 'zksync2', chainId: 324 },
  { chain: 'bsc', chainId: 56 },
  { chain: 'linea', chainId: 59144 },
  { chain: 'xlayer', chainId: 196 },
  { chain: 'unichain', chainId: 130 },
  { chain: 'avalanche', chainId: 43114 },
  { chain: 'robinhood', chainId: 4663 },
])

// Not captured, only resolved from routes.
const BUTTER_ONE_SIDED_NETWORKS = defineNetworks<ButterNetwork>(
  'butternetwork',
  [{ chain: 'tron', chainId: 728126428 }],
)
const ROUTE_NETWORKS = [...BUTTER_NETWORKS, ...BUTTER_ONE_SIDED_NETWORKS]

function getBridgeAddress(network: ButterNetwork) {
  return network.chain === 'zksync2' ? BUTTER_ZKSYNC_BRIDGE : BUTTER_BRIDGE
}

const BUTTER_BRIDGES = [BUTTER_BRIDGE, BUTTER_ZKSYNC_BRIDGE]

type MessageOutPayload = {
  messageType: number
  token: Address32
  amount: bigint
}

function toTokenAddress(token: EthereumAddress): Address32 {
  const address = Address32.from(token)
  return address === Address32.ZERO ? Address32.NATIVE : address
}

function hasNativeDeposit(
  input: LogToCapture,
  token: Address32,
  amount: bigint,
): boolean {
  if (token === Address32.ZERO || token === Address32.NATIVE) return false

  // Butter emits the wrapped token after native input is wrapped. A router or
  // smart account may be the Deposit recipient, so correlate it with the
  // subsequent transfer into Butter instead of relying on tx.value.
  const bridge = Address32.from(input.log.address)
  const logIndex = input.log.logIndex ?? -1
  const deposit = findParsedBefore(input.txLogs, logIndex, (log) => {
    const event = parseNativeDeposit(log, null)
    if (!event) return

    if (event.wad < amount || Address32.from(log.address) !== token) {
      return
    }

    return {
      dst: Address32.from(event.dst),
      index: log.logIndex ?? -1,
    }
  })

  if (!deposit) return false
  if (deposit.dst === bridge) return true

  const transfer = findParsedBefore(input.txLogs, logIndex, (log) => {
    if ((log.logIndex ?? -1) <= deposit.index) return

    const event = parseTransfer(log, null)
    if (!event) return

    if (
      Address32.from(log.address) !== token ||
      event.value !== amount ||
      Address32.from(event.from) !== deposit.dst ||
      Address32.from(event.to) !== bridge
    ) {
      return
    }

    return event
  })

  return transfer !== undefined
}

function decodeMessageOutPayload(
  payload: `0x${string}`,
): MessageOutPayload | undefined {
  try {
    const [header, , token, amount] = decodeAbiParameters(
      MESSAGE_OUT_PAYLOAD,
      payload,
    )

    return {
      messageType: Number(header & 0xffn),
      token: toTokenAddress(EthereumAddress(token)),
      amount,
    }
  } catch {
    return undefined
  }
}

function decodeRoute(chainAndGasLimit: bigint) {
  const srcChainId = Number(chainAndGasLimit >> 192n)
  const dstChainId = Number((chainAndGasLimit >> 128n) & UINT64_MASK)

  const srcNetwork = ROUTE_NETWORKS.find(
    (network) => network.chainId === srcChainId,
  )
  const dstNetwork = ROUTE_NETWORKS.find(
    (network) => network.chainId === dstChainId,
  )

  if (!srcNetwork || !dstNetwork) return undefined

  return { srcNetwork, dstNetwork }
}

function resolveSourceBurn(
  input: LogToCapture,
  token: Address32,
  amount: bigint,
): boolean | undefined {
  const bridge = Address32.from(input.log.address)
  const logIndex = input.log.logIndex ?? -1

  const burn = findTransferLogBefore(
    input.txLogs,
    logIndex,
    (log) => parseTransfer(log, null),
    (transfer) =>
      transfer.logAddress.toLowerCase() === token.toLowerCase() &&
      transfer.value === amount &&
      transfer.from === bridge &&
      transfer.to === Address32.ZERO,
  )
  if (burn.transfer) return true

  const lock = findTransferLogBefore(
    input.txLogs,
    logIndex,
    (log) => parseTransfer(log, null),
    (transfer) =>
      transfer.logAddress.toLowerCase() === token.toLowerCase() &&
      transfer.value === amount &&
      transfer.to === bridge,
  )
  if (lock.transfer) return false

  return undefined
}

function resolveDestinationMint(
  input: LogToCapture,
  token: Address32,
  amount: bigint,
): boolean | undefined {
  if (token === Address32.NATIVE) return false

  const bridge = Address32.from(input.log.address)
  const logIndex = input.log.logIndex ?? -1
  const mint = findTransferLogAround(
    input.txLogs,
    logIndex,
    (log) => parseTransfer(log, null),
    (transfer) =>
      transfer.logAddress.toLowerCase() === token.toLowerCase() &&
      transfer.value === amount &&
      transfer.from === Address32.ZERO &&
      transfer.to === bridge,
  )

  if (mint.transfer) return true

  const release = findTransferLogAround(
    input.txLogs,
    logIndex,
    (log) => parseTransfer(log, null),
    (transfer) =>
      transfer.logAddress.toLowerCase() === token.toLowerCase() &&
      transfer.value === amount &&
      transfer.from === bridge,
  )
  return release.transfer ? false : undefined
}

export const ButterMessageOut = createInteropEventType<{
  orderId: `0x${string}`
  $dstChain: string
  messageType: number
  token: Address32
  amount: bigint
  srcWasBurned?: boolean
}>('butternetwork.MessageOut', {
  direction: 'outgoing',
  ttl: 30 * UnixTime.DAY,
})

export const ButterMessageIn = createInteropEventType<{
  orderId: `0x${string}`
  $srcChain: string
}>('butternetwork.MessageIn', {
  direction: 'incoming',
  ttl: 30 * UnixTime.DAY,
})

export const ButterPaid = createInteropEventType<{
  orderId: `0x${string}`
  token: Address32
  amount: bigint
  dstWasMinted?: boolean
}>('butternetwork.Paid', {
  direction: 'incoming',
  ttl: 30 * UnixTime.DAY,
})

// Butter either burns and mints a token, or locks and releases it
function getOneSidedBridgeType(
  supplyChanged: boolean | undefined,
): KnownInteropBridgeType | undefined {
  if (supplyChanged === undefined) return
  return supplyChanged ? 'burnAndMint' : 'nonMinting'
}

export class ButterNetworkPlugin implements InteropPluginResyncable {
  readonly name = 'butternetwork'

  constructor(private oneSidedChains: string[] = []) {}

  getDataRequests(): DataRequest[] {
    const addresses = BUTTER_NETWORKS.filter(
      (network) => !this.oneSidedChains.includes(network.chain),
    ).map((network) =>
      ChainSpecificAddress.fromLong(network.chain, getBridgeAddress(network)),
    )

    return [
      {
        type: 'event',
        signature: messageOutLog,
        includeTxEvents: [transferLog, nativeDepositLog],
        addresses,
      },
      {
        type: 'event',
        signature: messageInLog,
        addresses,
      },
      {
        type: 'event',
        signature: paidLog,
        includeTxEvents: [transferLog],
        addresses,
      },
    ]
  }

  capture(input: LogToCapture) {
    const messageOut = parseMessageOut(input.log, BUTTER_BRIDGES)
    if (messageOut) {
      const route = decodeRoute(messageOut.chainAndGasLimit)
      const payload = decodeMessageOutPayload(messageOut.payload)
      if (!route || !payload || route.srcNetwork.chain !== input.chain) {
        return
      }

      const nativeInput = hasNativeDeposit(input, payload.token, payload.amount)

      return [
        ButterMessageOut.create(input, {
          orderId: messageOut.orderId,
          $dstChain: route.dstNetwork.chain,
          messageType: payload.messageType,
          token: nativeInput ? Address32.NATIVE : payload.token,
          amount: payload.amount,
          srcWasBurned: nativeInput
            ? false
            : resolveSourceBurn(input, payload.token, payload.amount),
        }),
      ]
    }

    const messageIn = parseMessageIn(input.log, BUTTER_BRIDGES)
    if (messageIn) {
      const route = decodeRoute(messageIn.chainAndGasLimit)
      if (!route || route.dstNetwork.chain !== input.chain) {
        return
      }

      return [
        ButterMessageIn.create(input, {
          orderId: messageIn.orderId,
          $srcChain: route.srcNetwork.chain,
        }),
      ]
    }

    const paid = parsePaid(input.log, BUTTER_BRIDGES)
    if (paid && !paid.toFailedReceiver) {
      const token = toTokenAddress(EthereumAddress(paid.token))
      return [
        ButterPaid.create(input, {
          orderId: paid.id,
          token,
          amount: paid.amount,
          dstWasMinted: resolveDestinationMint(input, token, paid.amount),
        }),
      ]
    }
  }

  matchTypes = [ButterPaid, ButterMessageOut]

  match(event: InteropEvent, db: InteropEventDb): MatchResult | undefined {
    if (ButterMessageOut.checkType(event)) {
      const dstChain = event.args.$dstChain
      if (
        event.args.messageType !== BRIDGE_MESSAGE_TYPE ||
        !this.oneSidedChains.includes(dstChain)
      ) {
        return
      }

      return [
        Result.Transfer('butternetwork.Transfer', {
          srcEvent: event,
          srcTokenAddress: event.args.token,
          srcAmount: event.args.amount,
          srcWasBurned: event.args.srcWasBurned,
          dstChain,
          bridgeType: getOneSidedBridgeType(event.args.srcWasBurned),
        }),
      ]
    }

    if (!ButterPaid.checkType(event)) return

    // The relayer first delivers the message. The payout is a later transaction
    const messageIn = db.find(ButterMessageIn, {
      orderId: event.args.orderId,
      ctx: { chain: event.ctx.chain },
    })
    if (!messageIn) return

    const srcChain = messageIn.args.$srcChain
    const messageOut = db.find(ButterMessageOut, {
      orderId: event.args.orderId,
      ctx: { chain: srcChain },
      $dstChain: event.ctx.chain,
    })
    if (messageOut) {
      return [
        Result.Message('butternetwork.Message', {
          app: 'butternetwork',
          srcEvent: messageOut,
          dstEvent: messageIn,
        }),
        Result.Transfer('butternetwork.Transfer', {
          srcEvent: messageOut,
          srcTokenAddress: messageOut.args.token,
          srcAmount: messageOut.args.amount,
          srcWasBurned: messageOut.args.srcWasBurned,
          dstEvent: event,
          dstTokenAddress: event.args.token,
          dstAmount: event.args.amount,
          dstWasMinted: event.args.dstWasMinted,
        }),
      ]
    }

    if (!this.oneSidedChains.includes(srcChain)) return

    return [
      Result.Transfer('butternetwork.Transfer', {
        srcChain,
        dstEvent: event,
        dstTokenAddress: event.args.token,
        dstAmount: event.args.amount,
        dstWasMinted: event.args.dstWasMinted,
        bridgeType: getOneSidedBridgeType(event.args.dstWasMinted),
        extraEvents: [messageIn],
      }),
    ]
  }
}
