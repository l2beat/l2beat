/*
V2 MessageSent Format for TokenMessenger V2:
- version: uint32
- sourceDomain: uint32. // 3
- destinationDomain: uint32. // 0
- nonce: uint256.   // PLACEHOLDER in Sent message ! (0)
- sender: bytes32 (address padded to 32 bytes).  // 0x00000000000000000000000028b5a0e9c621a5badaa536219b3a228c8168cf5d
- recipient: bytes32 (address padded to 32 bytes). // 0x00000000000000000000000028b5a0e9c621a5badaa536219b3a228c8168cf5d
- destinationCaller: bytes32 (address padded to 32 bytes) // 0x000000000000000000000000047669ebb4ec165d2bd5e78706e9aede04bf095a
- minFinalityThreshold: uint32 (the minimum finality threshold the sender is willing to accept).  // 1000
- finalityThresholdExecuted: uint32 (the finality threshold that was actually executed, set to 0 in the Sent message). // 0
- messageBody: bytes (the actual message payload, e.g., a BurnMessage)
    - version: uint32
    - burnToken: bytes32
    - mintRecipient: bytes32
    - amount: uint256
    - messageSender: bytes32
    - maxFee: uint256
    - feeExecuted: uint256                 // PLACEHOLDER in Sent message !
    - expirationBlock: uint256             // PLACEHOLDER in Sent message !
    - hookData: bytes (optional data for the receiving app)

CIRCLE Validators changes on-the-fly the feeExecuted and expirationBlock that are placeholders in the Sent message.

V2 ReceiveMessage Format for TokenMessenger V2:
- caller. // 0x047669eBB4EC165d2Bd5E78706E9aede04BF095a
- sourceDomain // 1
- nonce // 0xc4944792b9c7d189f56a99c664965118978e307e1287c25e3a259a50020ae6ed
- sender // 0x00000000000000000000000028b5a0e9c621a5badaa536219b3a228c8168cf5d
- finalityThresholdExecuted // 2000
- messageBody (the same BurnMessage as above, but with feeExecuted and expirationBlock properly set)
    - version: uint32
    - burnToken: bytes32
    - mintRecipient: bytes32
    - amount: uint256
    - messageSender: bytes32
    - maxFee: uint256
    - feeExecuted: uint256
    - expirationBlock: uint256
    - hookData: bytes (optional data for the receiving app)

Matching logic:
- sender should be the same in Sent and Received messages
- srcDomain and dstDomain should match
- messageBody except feeExecuted and expirationBlock should match
This has a problem that the same message sent twice will be identical, however considering that the nonce
is set by Circle validators, it's hard to say how this can be solved by the matching logic only.
*/

import {
  Address32,
  assert,
  ChainSpecificAddress,
  EthereumAddress,
} from '@l2beat/shared-pure'
import type { InteropConfigStore } from '../../engine/config/InteropConfigStore'
import {
  findMayanForwardedForSend,
  isMayanCctpForwarded,
  MayanForwarded,
} from '../mayan-forwarder'
import { OrderFulfilled } from '../mayan-mctp-fast'
import { findWrappedMayanWormholeLog } from '../mayan-wormhole'
import {
  createInteropEventType,
  type DataRequest,
  findChain,
  type InteropEvent,
  type InteropEventDb,
  type InteropPluginResyncable,
  type LogToCapture,
  type MatchResult,
  Result,
} from '../types'
import { LogMessagePublished } from '../wormhole/wormhole.plugin'
import { CCTPV2Config } from './cctp.config'
import {
  cctpMessageSentLog,
  cctpTransferLog,
  cctpV2MessageReceivedLog,
  decodeMessageVersion,
  decodeV2Message,
  decodeV2MessageBody,
  hashV2MessageBody,
  parseCctpMessageSent,
  parseCctpV2ReceivedTransfer,
} from './cctp.utils'

// Anybody can send a message that looks like a burn, so we only capture the ones
// from Circle's TokenMessengerV2. That leaves out its CrossChainTokenService (EURC,
// cirBTC, WETH), which uses another format. Most EVM chains share the default
// address, EDGE does not. The others are its `remoteTokenMessengers`, cut to the
// last 20 bytes.
const DEFAULT_TOKEN_MESSENGER = EthereumAddress(
  '0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d',
)
const TOKEN_MESSENGERS: Record<string, EthereumAddress> = {
  solana: EthereumAddress('0x089b0224be8a6687B7Ae49F594C0B9B4d7e93893'),
  sui: EthereumAddress('0x500175A9354D2ECCD94312AA591ec50b9e8657e6'),
  aptos: EthereumAddress('0x978450132772f88277182e12BC431fAa677bE603'),
}

function isTokenMessenger(chain: string, sender: EthereumAddress) {
  // Chains we do not support yet have to stay visible on the coverage page
  if (chain.startsWith('Unknown_')) return true
  return sender === (TOKEN_MESSENGERS[chain] ?? DEFAULT_TOKEN_MESSENGER)
}

// Some HyperEVM system-origin CCTP burns, e.g. Hyperliquid CoreDepositWallet
// withdrawals, are present in transaction/block receipts but missing from
// eth_getLogs. Keep HyperEVM as a received-only fallback for those CCTP legs.
const CCTP_V2_ONE_SIDED_SOURCE_CHAINS = new Set(['hyperevm'])
const HYPERLIQUID_CHAIN = 'hyperliquid'
const HYPEREVM_USDC_TOKEN = Address32.from(
  '0xb88339CB7199b77E23DB6E890353E22632Ba630f',
)
const HYPEREVM_CORE_DEPOSIT_WALLET = Address32.from(
  '0x6B9E773128f453f5c2C60935Ee2DE2CBc5390A24',
)
// Deposits what it mints to HyperCore in the same transaction.
// https://developers.circle.com/cctp/references/hypercore-contract-addresses
const HYPEREVM_CCTP_FORWARDER = EthereumAddress(
  '0xb21D281DEdb17AE5B501F6AA8256fe38C4e45757',
)
const HYPERLIQUID_CCTP_FORWARD_MAGIC =
  '0x636374702d666f7277617264000000000000000000000000'
const HYPERLIQUID_CCTP_ZERO_MAGIC =
  '0x000000000000000000000000000000000000000000000000'
const HYPERLIQUID_CCTP_HOOK_PREFIX_BYTES = 24 + 4 + 4
const HYPERLIQUID_CCTP_HOOK_FIXED_PAYLOAD_BYTES = 20 + 8

type ParsedCctpV2ReceivedTransfer = NonNullable<
  ReturnType<typeof parseCctpV2ReceivedTransfer>
>

export const CCTPv2MessageSent = createInteropEventType<{
  fast: boolean
  app?: string
  hookData?: string
  amount?: bigint
  tokenAddress?: Address32
  messageHash: string
  $dstChain: string
}>('cctp-v2.MessageSent', { direction: 'outgoing' })

export const CCTPv2MessageReceived = createInteropEventType<{
  app?: string
  hookData?: string
  caller: EthereumAddress
  $srcChain: string
  nonce: number
  sender: EthereumAddress
  finalityThresholdExecuted: number
  messageHash: string
  dstTokenAddress?: Address32
  dstAmount?: bigint
}>('cctp-v2.MessageReceived', { direction: 'incoming' })

export class CCTPV2Plugin implements InteropPluginResyncable {
  readonly name = 'cctp-v2'

  constructor(
    private configs: InteropConfigStore,
    private oneSidedChains: string[] = [],
  ) {}

  getDataRequests(): DataRequest[] {
    const networks = this.configs.get(CCTPV2Config)
    if (!networks) return []

    const addresses: ChainSpecificAddress[] = []
    for (const network of networks) {
      if (
        !network.messageTransmitter ||
        this.oneSidedChains.includes(network.chain)
      ) {
        continue
      }
      try {
        addresses.push(
          ChainSpecificAddress.fromLong(
            network.chain,
            network.messageTransmitter,
          ),
        )
      } catch {
        // Chain not supported by ChainSpecificAddress, skip
      }
    }

    return [
      {
        type: 'event',
        signature: cctpMessageSentLog,
        addresses,
      },
      {
        type: 'event',
        signature: cctpV2MessageReceivedLog,
        includeTxEvents: [cctpTransferLog],
        addresses,
      },
    ]
  }

  capture(input: LogToCapture) {
    const networks = this.configs.get(CCTPV2Config)
    if (!networks) return

    const network = networks.find((n) => n.chain === input.chain)
    if (!network) return
    assert(
      network.messageTransmitter,
      'We capture only chain with message transmitters',
    )

    const messageSent = parseCctpMessageSent(input.log, [
      network.messageTransmitter,
    ])
    if (messageSent) {
      const version = decodeMessageVersion(messageSent.message)

      if (version === 1) {
        const message = decodeV2Message(messageSent.message)

        if (!message) return
        const sender = EthereumAddress(`0x${message.sender.slice(-40)}`)
        if (!isTokenMessenger(input.chain, sender)) return

        const burnMessage = decodeV2MessageBody(message.messageBody)
        const messageHash = hashV2MessageBody(message.messageBody)
        if (!messageHash) return

        return [
          CCTPv2MessageSent.create(input, {
            // https://developers.circle.com/cctp/technical-guide#messages-and-finality
            fast: message.minFinalityThreshold <= 1000,
            $dstChain: findChain(
              networks,
              (x) => x.domain,
              Number(message.destinationDomain),
            ),
            app: burnMessage ? 'TokenMessengerV2' : undefined,
            hookData: burnMessage?.hookData,
            amount: burnMessage?.amount,
            tokenAddress: burnMessage
              ? Address32.from(burnMessage.burnToken)
              : undefined,
            messageHash,
          }),
        ]
      }
    }

    const v2MessageReceived = parseCctpV2ReceivedTransfer(input, networks)
    if (v2MessageReceived) {
      const srcChain = getCctpV2ReceivedSourceChain(v2MessageReceived)
      if (!isTokenMessenger(srcChain, v2MessageReceived.sender)) return

      return [
        CCTPv2MessageReceived.create(input, {
          app: v2MessageReceived.app,
          hookData: v2MessageReceived.hookData,
          caller: v2MessageReceived.caller,
          $srcChain: srcChain,
          nonce: v2MessageReceived.nonce,
          sender: v2MessageReceived.sender,
          finalityThresholdExecuted:
            v2MessageReceived.finalityThresholdExecuted,
          messageHash: v2MessageReceived.messageHash,
          dstTokenAddress: v2MessageReceived.dstTokenAddress,
          dstAmount: v2MessageReceived.dstAmount,
        }),
      ]
    }
  }

  matchTypes = [CCTPv2MessageSent, CCTPv2MessageReceived]
  match(event: InteropEvent, db: InteropEventDb): MatchResult | undefined {
    if (CCTPv2MessageReceived.checkType(event)) {
      // the sort makes our matching deterministic
      const messageSentMatches = db.findAll(CCTPv2MessageSent, {
        messageHash: event.args.messageHash,
      })
      if (event.args.$srcChain === HYPERLIQUID_CHAIN) {
        // Hyperliquid CoreDepositWallet forwards HyperCore withdrawals through
        // HyperEVM CCTP, but HyperEVM source logs are not reliably available
        // via eth_getLogs. Keep this as one Hyperliquid -> dst CCTP transfer,
        // consuming a visible HyperEVM source event only as extra evidence.
        const messageSent = messageSentMatches.sort(
          (a, b) => a.ctx.timestamp - b.ctx.timestamp,
        )[0]

        return [
          Result.Transfer('cctp-v2.Transfer', {
            srcChain: HYPERLIQUID_CHAIN,
            dstEvent: event,
            dstTokenAddress: event.args.dstTokenAddress,
            dstAmount: event.args.dstAmount,
            srcWasBurned: true,
            dstWasMinted: true,
            bridgeType: 'burnAndMint',
            extraEvents: messageSent ? [messageSent] : [],
          }),
        ]
      }
      if (messageSentMatches.length === 0) {
        const srcChain = event.args.$srcChain
        if (!this.isOneSidedSourceChain(srcChain)) return

        return [
          Result.Transfer('cctp-v2.Transfer', {
            srcChain,
            dstEvent: event,
            dstTokenAddress: event.args.dstTokenAddress,
            dstAmount: event.args.dstAmount,
            srcWasBurned: true,
            dstWasMinted: true,
            bridgeType: 'burnAndMint',
          }),
        ]
      }
      const messageSent = messageSentMatches.sort(
        (a, b) => a.ctx.timestamp - b.ctx.timestamp,
      )[0]

      const wrappers: MatchResult = []
      const mayanForwarded = db
        .findAll(MayanForwarded, { sameTxAfter: messageSent })
        .find(isMayanCctpForwarded)
      const orderFulfilled = db.find(OrderFulfilled, {
        sameTxAfter: event,
      })
      if (mayanForwarded) {
        const mayanWrappedWormholeLog = findWrappedMayanWormholeLog(
          db,
          mayanForwarded,
          LogMessagePublished,
        )
        wrappers.push(
          Result.Message('mayan.Message', {
            app: 'mctp',
            srcEvent: mayanForwarded,
            // Keep Mayan message detection anchored to source forwarder event.
            // Consume only extra events that are confidently part of Mayan wrapping.
            dstEvent: event,
            extraEvents: [
              ...(mayanWrappedWormholeLog ? [mayanWrappedWormholeLog] : []),
              ...(orderFulfilled ? [orderFulfilled] : []),
            ],
          }),
        )
      }

      const isHyperliquidDeposit =
        event.ctx.chain === 'hyperevm' &&
        event.args.caller === HYPEREVM_CCTP_FORWARDER
      const receivedAt = Math.max(
        messageSent.ctx.timestamp,
        event.ctx.timestamp,
      )

      return [
        ...wrappers,
        Result.Message(
          messageSent.args.fast ? 'cctp-v2.FastMessage' : 'cctp-v2.SlowMessage',
          {
            app: 'cctp-v2',
            srcEvent: messageSent,
            dstEvent: event,
          },
        ),
        Result.Transfer('cctp-v2.Transfer', {
          srcEvent: messageSent,
          srcTokenAddress: messageSent.args.tokenAddress,
          srcAmount: messageSent.args.amount,
          ...(isHyperliquidDeposit
            ? {
                dstChain: HYPERLIQUID_CHAIN,
                timestamp: receivedAt,
                duration: receivedAt - messageSent.ctx.timestamp,
                extraEvents: [event],
              }
            : {
                dstEvent: event,
                dstTokenAddress: event.args.dstTokenAddress,
                dstAmount: event.args.dstAmount,
              }),
          srcWasBurned: true,
          dstWasMinted: true,
          bridgeType: 'burnAndMint',
        }),
      ]
    }

    if (CCTPv2MessageSent.checkType(event)) {
      const hasCounterpart =
        db.findAll(CCTPv2MessageReceived, {
          messageHash: event.args.messageHash,
        }).length > 0
      if (hasCounterpart) return

      const dstChain = event.args.$dstChain
      if (!this.oneSidedChains.includes(dstChain)) return

      // Without a destination event there is no mayan.Message, so the
      // Mayan forwarder event is consumed by the transfer instead.
      const mayanForwarded = findMayanForwardedForSend(
        db,
        event,
        [db.find(CCTPv2MessageSent, { sameTxAfter: event })],
        dstChain,
        isMayanCctpForwarded,
      )

      return [
        Result.Transfer('cctp-v2.Transfer', {
          srcEvent: event,
          dstChain,
          srcTokenAddress: event.args.tokenAddress,
          srcAmount: event.args.amount,
          srcWasBurned: true,
          dstWasMinted: true,
          bridgeType: 'burnAndMint',
          extraEvents: mayanForwarded ? [mayanForwarded] : undefined,
        }),
      ]
    }
  }

  private isOneSidedSourceChain(chain: string) {
    return (
      this.oneSidedChains.includes(chain) ||
      CCTP_V2_ONE_SIDED_SOURCE_CHAINS.has(chain)
    )
  }
}

function getCctpV2ReceivedSourceChain(received: ParsedCctpV2ReceivedTransfer) {
  if (!isHyperliquidCctpWithdrawal(received)) {
    return received.srcChain
  }

  return HYPERLIQUID_CHAIN
}

function isHyperliquidCctpWithdrawal(received: ParsedCctpV2ReceivedTransfer) {
  const burnMessage = received.burnMessage
  if (!burnMessage) return false
  if (received.srcChain !== 'hyperevm') return false
  if (Address32.from(burnMessage.burnToken) !== HYPEREVM_USDC_TOKEN) {
    return false
  }
  if (
    Address32.from(burnMessage.messageSender) !== HYPEREVM_CORE_DEPOSIT_WALLET
  ) {
    return false
  }

  return isHyperliquidCctpHookData(burnMessage.hookData)
}

function isHyperliquidCctpHookData(hookData: string | undefined) {
  if (!hookData?.startsWith('0x')) return false

  const bytes = hookData.slice(2)
  const byteLength = bytes.length / 2
  if (
    bytes.length % 2 !== 0 ||
    byteLength <
      HYPERLIQUID_CCTP_HOOK_PREFIX_BYTES +
        HYPERLIQUID_CCTP_HOOK_FIXED_PAYLOAD_BYTES
  ) {
    return false
  }

  const magic = `0x${bytes.slice(0, 48)}`
  if (
    magic !== HYPERLIQUID_CCTP_FORWARD_MAGIC &&
    magic !== HYPERLIQUID_CCTP_ZERO_MAGIC
  ) {
    return false
  }

  const version = Number.parseInt(bytes.slice(48, 56), 16)
  if (version !== 0) return false

  const payloadLength = Number.parseInt(bytes.slice(56, 64), 16)
  const expectedByteLength = HYPERLIQUID_CCTP_HOOK_PREFIX_BYTES + payloadLength

  return (
    payloadLength >= HYPERLIQUID_CCTP_HOOK_FIXED_PAYLOAD_BYTES &&
    byteLength === expectedByteLength
  )
}
