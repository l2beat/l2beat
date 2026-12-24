import type { InteropPluginName } from '@l2beat/config'
import type { InteropEventContext } from '@l2beat/database'
import {
  type Address32,
  assert,
  type Block,
  type ChainSpecificAddress,
  EthereumAddress,
  type KnownInteropBridgeType,
  UnixTime,
} from '@l2beat/shared-pure'
import {
  type Abi,
  type ContractEventName,
  type DecodeEventLogReturnType,
  decodeEventLog,
  encodeEventTopics,
  type Log,
  type ParseAbiItem,
  parseAbi,
} from 'viem'
import type { InteropTransaction } from '../dto/interopTransaction'
import type { TokenMap } from '../engine/match/TokenMap'

export interface InteropEvent<T = unknown> {
  plugin: string
  eventId: string
  type: string
  direction?: 'incoming' | 'outgoing'
  expiresAt: UnixTime
  ctx: InteropEventContext
  args: T
}

export interface InteropMessage {
  plugin: string
  kind: 'InteropMessage'
  app: string
  type: string
  events: InteropEvent[]
  src: InteropEvent
  dst: InteropEvent
}

type TransferSideSource =
  | {
      event: InteropEvent
      chain: undefined
    }
  | {
      event: undefined
      chain: string
    }

export type TransferSide = TransferSideSource & {
  tokenAddress?: Address32
  tokenAmount?: bigint
  wasBurned?: boolean
  wasMinted?: boolean
}

export type InteropTransfer = {
  kind: 'InteropTransfer'
  plugin: string
  type: string
  bridgeType?: KnownInteropBridgeType
  events: InteropEvent[]
  src: TransferSide
  dst: TransferSide
  // When the transfer is counted, if not when its latest side happened.
  timestamp?: UnixTime
  // How long it took, if a side without an event has a known time.
  duration?: number
}

export interface InteropIgnore {
  kind: 'InteropIgnore'
  events: InteropEvent[]
}

const ABC = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
function randomId() {
  let id = ''
  for (let i = 0; i < 10; i++) {
    id += ABC[Math.floor(Math.random() * ABC.length)]
  }
  return id
}

export function generateId(type: string) {
  return `${type}-${randomId()}`
}

export interface InteropEventType<T> {
  type: string
  create(capture: LogToCapture, payload: T): Omit<InteropEvent<T>, 'plugin'>
  createTx(capture: TxToCapture, payload: T): Omit<InteropEvent<T>, 'plugin'>
  createCtx(
    ctx: InteropEventContext,
    payload: T,
  ): Omit<InteropEvent<T>, 'plugin'>
  mock(args: T, expiresAt?: UnixTime): InteropEvent<T>
  checkType(action: InteropEvent): action is InteropEvent<T>
}

// For source events of transfers the user finalizes on the destination, which
// they can do at any time
export const SLOW_WITHDRAWAL_TTL = 180 * UnixTime.DAY

export function createInteropEventType<T>(
  type: string,
  options?: { ttl?: number; direction?: 'incoming' | 'outgoing' },
): InteropEventType<T> {
  if (!/\w+\.\w+/.test(type)) {
    throw new Error(
      'InteropEventType must have the format: "protocol-name.EventName"',
    )
  }
  if (type.length > 64) {
    throw new Error('InteropEventType cannot be longer than 64')
  }

  const ttl = options?.ttl ?? UnixTime.DAY

  return {
    type,
    create(capture: LogToCapture, args: T): Omit<InteropEvent<T>, 'plugin'> {
      return this.createCtx(
        {
          chain: capture.chain,
          logIndex: capture.log.logIndex,
          timestamp: capture.block.timestamp,
          txHash: capture.tx.hash ?? '', // tx.hash being null should never happen!
        },
        args,
      )
    },
    createTx(capture: TxToCapture, args: T): Omit<InteropEvent<T>, 'plugin'> {
      return this.createCtx(
        {
          chain: capture.chain,
          logIndex: -1,
          timestamp: capture.block.timestamp,
          txHash: capture.tx.hash ?? '', // tx.hash being null should never happen!
        },
        args,
      )
    },
    createCtx(
      ctx: InteropEventContext,
      args: T,
    ): Omit<InteropEvent<T>, 'plugin'> {
      return {
        eventId: generateId('evt'),
        type,
        ...(options?.direction ? { direction: options.direction } : {}),
        expiresAt: ctx.timestamp + ttl,
        ctx,
        args,
      }
    },
    mock(args: T, expiresAt?: UnixTime): InteropEvent<T> {
      return {
        eventId: generateId('evt'),
        type,
        expiresAt: expiresAt ?? UnixTime.now() + ttl,
        plugin: '',
        args,
        ctx: { chain: '', logIndex: -1, timestamp: 0, txHash: '' },
      }
    },
    checkType(action: InteropEvent): action is InteropEvent<T> {
      return action.type === type
    },
  }
}

/** A mined log: viem types `logIndex` as nullable only for pending logs. */
export type CapturedLog = Log & { logIndex: number }

export interface LogToCapture {
  log: CapturedLog
  txLogs: CapturedLog[]
  tx: InteropTransaction
  block: Block
  chain: string
}

export interface TxToCapture {
  txLogs: CapturedLog[]
  tx: InteropTransaction
  block: Block
  chain: string
}

export type MatchResult = (
  | Omit<InteropMessage, 'plugin'>
  | Omit<InteropTransfer, 'plugin'>
  | InteropIgnore
)[]

export interface SameTxAtOffsetQuery {
  event: InteropEvent
  offset: number
}

export type InteropEventQuery<T> = Partial<T> & {
  ctx?: Partial<InteropEventContext>
  sameTxBefore?: InteropEvent
  sameTxAfter?: InteropEvent
  sameTxAtOffset?: SameTxAtOffsetQuery
}

export interface InteropApproximateQuery<T> {
  key: keyof T
  valueBigInt: bigint
  toleranceUp?: number
  toleranceDown?: number
}

export interface InteropEventDb {
  find<T>(
    type: InteropEventType<T>,
    query: InteropEventQuery<T>,
  ): InteropEvent<T> | undefined
  findAll<T>(
    type: InteropEventType<T>,
    query: InteropEventQuery<T>,
  ): InteropEvent<T>[]
  findApproximate<T>(
    type: InteropEventType<T>,
    query: InteropEventQuery<T>,
    approximate: InteropApproximateQuery<T>,
  ): InteropEvent<T>[]
}

export type DataRequest = EventDataRequest | TxFromEventRequest

interface EventDataRequest {
  type: 'event'
  signature: string
  includeTxEvents?: string[]
  includeTx?: boolean
  addresses: ChainSpecificAddress[] | '*'
}

export interface TxFromEventRequest<
  TArgs extends Record<string, unknown> = Record<string, unknown>,
> {
  type: 'txFromEvent'
  creatorEvent: InteropEventType<TArgs>
  txHashArg: Extract<keyof TArgs, string>
  chainArg: Extract<keyof TArgs, string>
}

export function txFromEvent<TArgs extends Record<string, unknown>>(
  request: Omit<TxFromEventRequest<TArgs>, 'type'>,
): TxFromEventRequest<TArgs> {
  return {
    type: 'txFromEvent',
    ...request,
  }
}

export interface InteropPlugin {
  readonly name: InteropPluginName
  capture?: (input: LogToCapture) => Omit<InteropEvent, 'plugin'>[] | undefined
  captureTx?: (
    input: TxToCapture,
    creatorEvents?: InteropEvent[],
  ) => Omit<InteropEvent, 'plugin'>[] | undefined
  matchTypes?: InteropEventType<unknown>[]
  match?: (
    event: InteropEvent,
    db: InteropEventDb,
    deployedToAbstractMap: TokenMap,
  ) => MatchResult | undefined | Promise<MatchResult | undefined>
}

export interface InteropPluginResyncable extends InteropPlugin {
  getDataRequests: () => DataRequest[]
  capture: (input: LogToCapture) => Omit<InteropEvent, 'plugin'>[] | undefined
}

export function isPluginResyncable(
  plugin: InteropPlugin,
): plugin is InteropPluginResyncable {
  return 'getDataRequests' in plugin
}

export type ParsedEvent<T extends Abi[number]> = DecodeEventLogReturnType<
  [T],
  ContractEventName<[T]>
>['args']

// EIP-7708 logs every ETH transfer from this address as an ERC-20 Transfer.
// Parsers without a whitelist skip it, so amount-matched Transfer scans
// don't record it as a token.
const ETH_TRANSFER_LOG_EMITTER = '0xfffffffffffffffffffffffffffffffffffffffe'

function isEthTransferLog(log: Log): boolean {
  return log.address.toLowerCase() === ETH_TRANSFER_LOG_EMITTER
}

export function createEventParser<T extends `event ${string}(${string}`>(
  eventSignature: T,
): (
  log: Log,
  addressWhitelist: EthereumAddress[] | null,
) => ParsedEvent<ParseAbiItem<T>> | undefined {
  const eventName = eventSignature.slice(
    'event '.length,
    eventSignature.indexOf('('),
  )
  const abi = parseAbi([eventSignature as string])
  // biome-ignore lint/suspicious/noExplicitAny: Viem types are hell
  const topic0 = encodeEventTopics({ abi, eventName } as any)[0]

  return function parseEvent(
    log: Log,
    addressWhitelist: EthereumAddress[] | null,
  ): ParsedEvent<ParseAbiItem<T>> | undefined {
    if (!topic0 || log.topics?.[0] !== topic0) return undefined
    if (addressWhitelist) {
      if (!addressWhitelist.includes(EthereumAddress(log.address))) return
    } else if (isEthTransferLog(log)) {
      return
    }

    try {
      const { args } = decodeEventLog({
        abi,
        eventName,
        data: log.data,
        topics: log.topics,
      })
      return args as ParsedEvent<ParseAbiItem<T>>
    } catch {
      return undefined
    }
  }
}

export const Result = { Ignore, Message, Transfer }

interface InteropMessageOptions {
  app: string
  srcEvent: InteropEvent
  dstEvent: InteropEvent
  extraEvents?: InteropEvent[]
}

function Ignore(events: InteropEvent[]): InteropIgnore {
  return {
    kind: 'InteropIgnore',
    events,
  }
}

function Message(
  type: string,
  options: InteropMessageOptions,
): Omit<InteropMessage, 'plugin'> {
  if (!/\w+\.\w+(\.\w+)?/.test(type)) {
    throw new Error(
      'InteropMessage type must have the format: "protocol-name.MessageName" or "protocol-name.MessageName.app-name"',
    )
  }
  return {
    kind: 'InteropMessage',
    type,
    app: options.app,
    src: options.srcEvent,
    dst: options.dstEvent,
    events: [
      options.srcEvent,
      options.dstEvent,
      ...(options.extraEvents ?? []),
    ],
  }
}

export type InteropTransferOptions = {
  srcTokenAddress?: Address32
  srcAmount?: bigint
  srcWasBurned?: boolean

  dstTokenAddress?: Address32
  dstAmount?: bigint
  dstWasMinted?: boolean

  bridgeType?: KnownInteropBridgeType
  extraEvents?: InteropEvent[]
  timestamp?: UnixTime
  duration?: number
} & (
  | {
      srcEvent: InteropEvent
      dstEvent: InteropEvent
    }
  | {
      srcEvent: InteropEvent
      dstChain: string
    }
  | {
      srcChain: string
      dstEvent: InteropEvent
    }
)

function Transfer(
  type: string,
  options: InteropTransferOptions,
): Omit<InteropTransfer, 'plugin'> {
  if (!/\w+\.\w+(\.\w+)?/.test(type)) {
    throw new Error(
      'InteropTransfer type must have the format: "app-name.Transfer" or "app-name.Transfer.app-name"',
    )
  }

  const src = {
    tokenAddress: options.srcTokenAddress,
    tokenAmount: options.srcAmount,
    wasBurned: options.srcWasBurned,
    ...('srcEvent' in options
      ? { event: options.srcEvent, chain: undefined }
      : { event: undefined, chain: options.srcChain }),
  } satisfies TransferSide

  const dst = {
    tokenAddress: options.dstTokenAddress,
    tokenAmount: options.dstAmount,
    wasMinted: options.dstWasMinted,
    ...('dstEvent' in options
      ? { event: options.dstEvent, chain: undefined }
      : { event: undefined, chain: options.dstChain }),
  } satisfies TransferSide

  const events = [
    ...(src.event ? [src.event] : []),
    ...(dst.event ? [dst.event] : []),
    ...(options.extraEvents ?? []),
  ]

  assert(
    src.event !== undefined || src.chain !== undefined,
    'Transfer requires either srcEvent or srcChain',
  )
  assert(
    dst.event !== undefined || dst.chain !== undefined,
    'Transfer requires either dstEvent or dstChain',
  )
  assert(
    events.length > 0,
    'Transfer requires at least single event - either srcEvent or dstEvent',
  )

  return {
    kind: 'InteropTransfer',
    type,
    bridgeType: options.bridgeType,
    events,
    src,
    dst,
    timestamp: options.timestamp,
    duration: options.duration,
  }
}

export const definedNetworks: { protocol: string; chains: string[] }[] = []
export function defineNetworks<T extends { chain: string }>(
  protocol: string,
  networks: T[],
): T[] {
  definedNetworks.push({
    protocol,
    chains: networks.map((x) => x.chain),
  })
  return networks
}

export function findChain<C extends { chain: string }, P>(
  networks: C[],
  getProperty: (network: C) => P,
  propertyValue: P,
): string {
  return (
    networks.find((n) => getProperty(n) === propertyValue)?.chain ??
    `Unknown_${propertyValue}`
  )
}
