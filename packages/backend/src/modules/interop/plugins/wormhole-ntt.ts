/*
This version of a plugin assumes that Wormhole Relayer is used. NTT token is burn/mint by sending
a transfer() call on SRC to NTT manager assosciated with a given token. On DST, NTT manager mints the token.
There is one NTT manager per token.

SRC:
- WormholeCore.LogMessagePublished
- WormholeRelayer.RelayingInfo (not captured), but maybe it should as that would clear some Wormhole messages
- WormholeTransceiver.SendTransceiver message
DST:
- WormholeTransceiver.ReceivedRelayedMesssage
- WormholeRelayer.Delivery

Matching algorithm:
- starting from WormholeTransceiver.ReceivedRelayedMesssage on DST, extract digest
- find on DST WormholeRelayer.Delivery with the same digest, extract sequenceId
- find on SRC WormholeCore.LogMessagePublished and WormholeRelayer.SendEvent with the same sequenceId
- find on SRC WormholeTransceiver in the same tx and extract TokenInformation from it

Note that (TODO: )
- some NTTs may not use Wormhole Relayer, but Wormhole Core directly
- some NTTs may not use Wormhole Transceiver, but Axelar Transceiver


*/

import { Address32, EthereumAddress } from '@l2beat/shared-pure'
import { encodePacked, type Hex, keccak256 } from 'viem'
import { BinaryReader } from '../../../tools/BinaryReader'
import type { InteropConfigStore } from '../engine/config/InteropConfigStore'
import { findParsedAfter } from './logScan'
import { getBestEffortBridgeTypeFromPartialSupplyAction } from './partialSupplyActionBridgeType'
import {
  createEventParser,
  createInteropEventType,
  type DataRequest,
  type InteropEvent,
  type InteropEventDb,
  type InteropPluginResyncable,
  type LogToCapture,
  type MatchResult,
  Result,
} from './types'
import { findWormholeChain, WormholeConfig } from './wormhole/wormhole.config'
import { LogMessagePublished } from './wormhole/wormhole.plugin'
import { Delivery } from './wormhole-relayer'

/*

event SendTransceiverMessage(
        uint16 recipientChain, TransceiverStructs.TransceiverMessage message
;
    struct TransceiverMessage {
        /// @notice Address of the NttManager contract that emitted this message.
        bytes32 sourceNttManagerAddress;
        /// @notice Address of the NttManager contract that receives this message.
        bytes32 recipientNttManagerAddress;
        /// @notice Payload provided to the Transceiver contract by the NttManager contract.
        bytes nttManagerPayload;
        /// @notice Optional payload that the transceiver can encode and use for its own message passing purposes.
        bytes transceiverPayload;
    }

  event ReceivedRelayedMessage(bytes32 digest, uint16 emitterChainId, bytes32 emitterAddress);


    */

const sendTransceiverMessageLog =
  'event SendTransceiverMessage(uint16 recipientChain, (bytes32 sourceNttManagerAddress, bytes32 recipientNttManagerAddress, bytes nttManagerPayload, bytes transceiverPayload) message)'
const parseSendTransceiverMessage = createEventParser(sendTransceiverMessageLog)

const transferLog =
  'event Transfer(address indexed from, address indexed to, uint256 value)'
const parseTransfer = createEventParser(transferLog)

const wethWithdrawalLog = 'event Withdrawal(address indexed src, uint256 wad)'
const parseWethWithdrawal = createEventParser(wethWithdrawalLog)

const ZERO_ADDRESS = EthereumAddress(
  '0x0000000000000000000000000000000000000000',
)

const receivedRelayedMessageLog =
  'event ReceivedRelayedMessage(bytes32 digest, uint16 emitterChainId, bytes32 emitterAddress)'
const parseReceivedRelayedMessage = createEventParser(receivedRelayedMessageLog)

const receivedMessageLog =
  'event ReceivedMessage(bytes32 digest, uint16 sourceChainId, bytes32 sourceNttManagerAddress, uint64 sequence)'
const parseReceivedMessage = createEventParser(receivedMessageLog)

const messageAttestedToLog =
  'event MessageAttestedTo(bytes32 digest, address transceiver, uint8 index)'
const parseMessageAttestedTo = createEventParser(messageAttestedToLog)

const transferRedeemedLog = 'event TransferRedeemed(bytes32 indexed digest)'
const parseTransferRedeemed = createEventParser(transferRedeemedLog)

export const TransceiverMessage = createInteropEventType<{
  sourceNttManagerAddress: Address32
  recipientNttManagerAddress: Address32
  nttManagerPayload: Hex
  messageDigest?: Hex | undefined
  $dstChain: string
  transferAmount?: bigint | undefined
  transferTokenAddress?: Address32 | undefined
  srcWasBurned?: boolean | undefined
}>('wormhole-ntt.SendTransceiverMessage')

export const ReceivedRelayedMessage = createInteropEventType<{
  digest: `0x${string}`
  emitterAddress: string
  $srcChain: string
  messageDigest?: Hex | undefined
  nttManagerAddress?: Address32 | undefined
}>('wormhole-ntt.ReceivedRelayedMessage')

export const ReceivedMessage = createInteropEventType<{
  digest: `0x${string}`
  sourceChainId: number
  sourceNttManagerAddress: `0x${string}`
  sequence: bigint
  $srcChain: string
  messageDigest?: Hex | undefined
  nttManagerAddress?: Address32 | undefined
}>('wormhole-ntt.ReceivedMessage')

export const NttTransferRedeemed = createInteropEventType<{
  digest: Hex
  nttManagerAddress: Address32
  transferAmount?: bigint | undefined
  transferTokenAddress?: Address32 | undefined
  dstWasMinted?: boolean | undefined
}>('wormhole-ntt.TransferRedeemed')

type ReceivedNttEvent = InteropEvent<{
  $srcChain: string
  messageDigest?: Hex | undefined
  nttManagerAddress?: Address32 | undefined
}>

export class WormholeNTTPlugin implements InteropPluginResyncable {
  readonly name = 'wormhole-ntt'

  constructor(
    private configs: InteropConfigStore,
    private oneSidedChains: string[] = [],
  ) {}

  // NTT transceivers are per-token with many deployments, use wildcard to capture all
  getDataRequests(): DataRequest[] {
    return [
      {
        type: 'event',
        signature: sendTransceiverMessageLog,
        includeTxEvents: [transferLog],
        addresses: '*',
      },
      {
        type: 'event',
        signature: receivedRelayedMessageLog,
        includeTxEvents: [messageAttestedToLog],
        addresses: '*',
      },
      {
        type: 'event',
        signature: receivedMessageLog,
        includeTxEvents: [messageAttestedToLog],
        addresses: '*',
      },
      {
        type: 'event',
        signature: transferRedeemedLog,
        includeTxEvents: [transferLog, wethWithdrawalLog],
        addresses: '*',
      },
    ]
  }

  capture(input: LogToCapture) {
    const wormholeNetworks = this.configs.get(WormholeConfig)
    if (!wormholeNetworks) return

    const send = parseSendTransceiverMessage(input.log, null)
    if (send) {
      const sourceNetwork = wormholeNetworks.find(
        (network) => network.chain === input.chain,
      )
      const decoded = decodeNTTManagerPayload(send.message.nttManagerPayload)
      const sourceToken = decoded?.sourceToken
        ? Address32.cropToEthereumAddress(
            Address32.from(decoded.sourceToken),
          ).toLowerCase()
        : undefined
      // Find the ERC-20 Transfer closest before this event (token burn/lock),
      // filtered by sourceToken from payload to avoid picking unrelated transfers
      const transfers = input.txLogs
        .filter((x) => x.logIndex < input.log.logIndex)
        .map((x) => ({ log: x, parsed: parseTransfer(x, null) }))
        .filter(
          (x) =>
            x.parsed &&
            (!sourceToken || x.log.address.toLowerCase() === sourceToken),
        )
        .sort((a, b) => b.log.logIndex - a.log.logIndex)
      const closest = transfers[0]

      return [
        TransceiverMessage.create(input, {
          sourceNttManagerAddress: Address32.from(
            send.message.sourceNttManagerAddress,
          ),
          recipientNttManagerAddress: Address32.from(
            send.message.recipientNttManagerAddress,
          ),
          nttManagerPayload: send.message.nttManagerPayload,
          messageDigest: sourceNetwork
            ? getNttManagerMessageDigest(
                sourceNetwork.wormholeChainId,
                send.message.nttManagerPayload,
              )
            : undefined,
          $dstChain: findWormholeChain(
            wormholeNetworks,
            Number(send.recipientChain),
          ),
          transferAmount: closest?.parsed?.value,
          transferTokenAddress: closest
            ? Address32.from(closest.log.address)
            : undefined,
          srcWasBurned: closest?.parsed
            ? EthereumAddress(closest.parsed.to) === ZERO_ADDRESS
            : undefined,
        }),
      ]
    }

    const received = parseReceivedRelayedMessage(input.log, null)
    if (received) {
      const attestation = findNttMessageAttestation(input)

      return [
        ReceivedRelayedMessage.create(input, {
          digest: received.digest,
          emitterAddress: received.emitterAddress,
          $srcChain: findWormholeChain(
            wormholeNetworks,
            Number(received.emitterChainId),
          ),
          messageDigest: attestation?.digest,
          nttManagerAddress: attestation?.nttManagerAddress,
        }),
      ]
    }

    const receivedCore = parseReceivedMessage(input.log, null)
    if (receivedCore) {
      const attestation = findNttMessageAttestation(input)

      return [
        ReceivedMessage.create(input, {
          digest: receivedCore.digest,
          sourceChainId: Number(receivedCore.sourceChainId),
          sourceNttManagerAddress: receivedCore.sourceNttManagerAddress,
          sequence: receivedCore.sequence,
          $srcChain: findWormholeChain(
            wormholeNetworks,
            Number(receivedCore.sourceChainId),
          ),
          messageDigest: attestation?.digest,
          nttManagerAddress: attestation?.nttManagerAddress,
        }),
      ]
    }

    const redeemed = parseTransferRedeemed(input.log, null)
    if (redeemed) {
      const nttManagerAddress = Address32.from(input.log.address)
      const payout = findParsedAfter(
        input.txLogs,
        input.log.logIndex ?? -1,
        (log) => parsePayout(log, nttManagerAddress),
      )

      return [
        NttTransferRedeemed.create(input, {
          digest: redeemed.digest,
          nttManagerAddress,
          transferAmount: payout?.amount,
          transferTokenAddress: payout?.tokenAddress,
          dstWasMinted: payout?.wasMinted,
        }),
      ]
    }
  }

  matchTypes = [
    ReceivedRelayedMessage,
    ReceivedMessage,
    NttTransferRedeemed,
    TransceiverMessage,
  ]
  match(received: InteropEvent, db: InteropEventDb): MatchResult | undefined {
    if (TransceiverMessage.checkType(received)) {
      return this.matchSent(received, db)
    }

    // Relayer path
    if (ReceivedRelayedMessage.checkType(received)) {
      const delivery = db.find(Delivery, {
        deliveryVaaHash: received.args.digest,
      })
      const wormholeNetworks = this.configs.get(WormholeConfig)
      if (wormholeNetworks && delivery) {
        // find on SRC WormholeCore.LogMessagePublished and WormholeRelayer.SendEvent with the same sequenceId
        const srcNetwork = wormholeNetworks.find(
          (n) => n.wormholeChainId === delivery.args.sourceChain,
        )
        if (srcNetwork?.relayer) {
          const logMessagePublished = db.find(LogMessagePublished, {
            sequence: delivery.args.sequence,
            wormholeChainId: delivery.args.sourceChain,
            sender: srcNetwork.relayer,
          })
          if (logMessagePublished) {
            const sentTransceiverMessage = db.find(TransceiverMessage, {
              sameTxAfter: logMessagePublished,
            })
            if (!sentTransceiverMessage) return

            // Check if this is an M^0 Protocol index propagation message (not a token transfer)
            const payloadPrefix = getPayloadPrefix(
              sentTransceiverMessage.args.nttManagerPayload,
            )
            if (payloadPrefix === M0IT_PREFIX) {
              // M^0 Index messages are system state updates, not token transfers
              return [
                Result.Message('wormhole.Message', {
                  app: 'm0-index',
                  srcEvent: logMessagePublished,
                  dstEvent: delivery,
                  extraEvents: [sentTransceiverMessage],
                }),
              ]
            }

            return [
              Result.Message('wormhole.Message', {
                app: 'wormhole-ntt-relayer',
                srcEvent: logMessagePublished,
                dstEvent: delivery,
              }),
            ]
          }
        }
      }

      return
    }

    // Core path (without Wormhole Relayer)
    if (ReceivedMessage.checkType(received)) {
      const logMessagePublished = db.find(LogMessagePublished, {
        sequence: received.args.sequence,
        wormholeChainId: received.args.sourceChainId,
      })
      if (logMessagePublished) {
        const sentTransceiverMessage = db.find(TransceiverMessage, {
          sameTxAfter: logMessagePublished,
        })
        if (!sentTransceiverMessage) return

        // sourceNttManagerAddress in ReceivedMessage is actually the Transceiver address
        const receivedTransceiverAddress = Address32.cropToEthereumAddress(
          Address32.from(received.args.sourceNttManagerAddress),
        ).toLowerCase()
        const logMessageSender = logMessagePublished.args.sender.toLowerCase()
        if (receivedTransceiverAddress !== logMessageSender) return

        const payloadPrefix = getPayloadPrefix(
          sentTransceiverMessage.args.nttManagerPayload,
        )
        if (payloadPrefix === M0IT_PREFIX) {
          return [
            Result.Message('wormhole.Message', {
              app: 'm0-index',
              srcEvent: logMessagePublished,
              dstEvent: received,
              extraEvents: [sentTransceiverMessage],
            }),
          ]
        }

        return [
          Result.Message('wormhole.Message', {
            app: 'wormhole-ntt-core',
            srcEvent: logMessagePublished,
            dstEvent: received,
          }),
        ]
      }

      return
    }

    if (NttTransferRedeemed.checkType(received)) {
      return this.matchTransferRedeemed(received, db)
    }
  }

  private matchTransferRedeemed(
    redeemed: InteropEvent<{
      digest: Hex
      nttManagerAddress: Address32
      transferAmount?: bigint | undefined
      transferTokenAddress?: Address32 | undefined
      dstWasMinted?: boolean | undefined
    }>,
    db: InteropEventDb,
  ): MatchResult | undefined {
    const sentTransceiverMessage = db.find(TransceiverMessage, {
      messageDigest: redeemed.args.digest,
      recipientNttManagerAddress: redeemed.args.nttManagerAddress,
    })

    if (sentTransceiverMessage) {
      const payloadPrefix = getPayloadPrefix(
        sentTransceiverMessage.args.nttManagerPayload,
      )
      if (payloadPrefix === M0IT_PREFIX) return

      const decoded = decodeNTTManagerPayload(
        sentTransceiverMessage.args.nttManagerPayload,
      )
      const srcAmount =
        sentTransceiverMessage.args.transferAmount ?? decoded?.amount
      const srcTokenAddress =
        sentTransceiverMessage.args.transferTokenAddress ??
        (decoded?.sourceToken ? Address32.from(decoded.sourceToken) : undefined)

      return [
        Result.Transfer('wormhole-ntt.Transfer', {
          srcEvent: sentTransceiverMessage,
          dstEvent: redeemed,
          srcTokenAddress,
          srcAmount,
          srcWasBurned: sentTransceiverMessage.args.srcWasBurned,
          dstTokenAddress: redeemed.args.transferTokenAddress,
          dstAmount: redeemed.args.transferAmount ?? srcAmount,
          dstWasMinted: redeemed.args.dstWasMinted,
        }),
      ]
    }

    const received =
      db.find(ReceivedRelayedMessage, {
        messageDigest: redeemed.args.digest,
        nttManagerAddress: redeemed.args.nttManagerAddress,
      }) ??
      db.find(ReceivedMessage, {
        messageDigest: redeemed.args.digest,
        nttManagerAddress: redeemed.args.nttManagerAddress,
      })
    if (!received) return

    return this.matchOneSidedRedemption(received, redeemed)
  }

  private matchSent(
    sentTransceiverMessage: InteropEvent<{
      sourceNttManagerAddress: Address32
      recipientNttManagerAddress: Address32
      nttManagerPayload: Hex
      messageDigest?: Hex | undefined
      $dstChain: string
      transferAmount?: bigint | undefined
      transferTokenAddress?: Address32 | undefined
      srcWasBurned?: boolean | undefined
    }>,
    db: InteropEventDb,
  ): MatchResult | undefined {
    const dstChain = sentTransceiverMessage.args.$dstChain
    if (!this.oneSidedChains.includes(dstChain)) return

    const payloadPrefix = getPayloadPrefix(
      sentTransceiverMessage.args.nttManagerPayload,
    )
    if (payloadPrefix === M0IT_PREFIX) return

    const logMessagePublished = db.find(LogMessagePublished, {
      sameTxBefore: sentTransceiverMessage,
    })
    if (!logMessagePublished) return

    const hasReceivedCore = db.find(ReceivedMessage, {
      sequence: logMessagePublished.args.sequence,
      sourceChainId: logMessagePublished.args.wormholeChainId,
      sourceNttManagerAddress: Address32.from(
        logMessagePublished.args.sender,
      ) as `0x${string}`,
    })
    if (hasReceivedCore) return

    const delivery = db.find(Delivery, {
      sequence: logMessagePublished.args.sequence,
      sourceChain: logMessagePublished.args.wormholeChainId,
    })
    if (
      delivery &&
      db.find(ReceivedRelayedMessage, {
        digest: delivery.args.deliveryVaaHash,
      })
    ) {
      return
    }

    const decoded = decodeNTTManagerPayload(
      sentTransceiverMessage.args.nttManagerPayload,
    )
    const srcAmount =
      sentTransceiverMessage.args.transferAmount ?? decoded?.amount
    const srcTokenAddress =
      sentTransceiverMessage.args.transferTokenAddress ??
      (decoded?.sourceToken ? Address32.from(decoded.sourceToken) : undefined)
    if (srcAmount === undefined && srcTokenAddress === undefined) return

    return [
      Result.Transfer('wormhole-ntt.Transfer', {
        srcEvent: sentTransceiverMessage,
        dstChain,
        srcTokenAddress,
        srcAmount,
        srcWasBurned: sentTransceiverMessage.args.srcWasBurned,
        bridgeType: getBestEffortBridgeTypeFromPartialSupplyAction({
          srcWasBurned: sentTransceiverMessage.args.srcWasBurned,
          dstWasMinted: undefined,
        }),
        extraEvents: [logMessagePublished],
      }),
    ]
  }

  private matchOneSidedRedemption(
    received: ReceivedNttEvent,
    redeemed: InteropEvent<{
      digest: Hex
      nttManagerAddress: Address32
      transferAmount?: bigint | undefined
      transferTokenAddress?: Address32 | undefined
      dstWasMinted?: boolean | undefined
    }>,
  ): MatchResult | undefined {
    const srcChain = received.args.$srcChain
    if (!this.oneSidedChains.includes(srcChain)) return

    if (
      redeemed.args.transferAmount === undefined &&
      redeemed.args.transferTokenAddress === undefined
    ) {
      return
    }

    return [
      Result.Transfer('wormhole-ntt.Transfer', {
        srcChain,
        dstEvent: redeemed,
        dstTokenAddress: redeemed.args.transferTokenAddress,
        dstAmount: redeemed.args.transferAmount,
        dstWasMinted: redeemed.args.dstWasMinted,
        bridgeType: getBestEffortBridgeTypeFromPartialSupplyAction({
          srcWasBurned: undefined,
          dstWasMinted: redeemed.args.dstWasMinted,
        }),
        extraEvents: [received],
      }),
    ]
  }
}

function findNttMessageAttestation(input: LogToCapture) {
  const transceiverAddress = Address32.from(input.log.address)

  return findParsedAfter(input.txLogs, input.log.logIndex ?? -1, (log) => {
    const attestation = parseMessageAttestedTo(log, null)
    if (!attestation) return
    if (Address32.from(attestation.transceiver) !== transceiverAddress) return

    return {
      digest: attestation.digest,
      nttManagerAddress: Address32.from(log.address),
    }
  })
}

// A manager of a wrapped native token unwraps it to pay out the native token,
// which leaves a Withdrawal and no Transfer. Any contract can emit a Withdrawal,
// so it counts as the token that emitted it and not as the native token.
function parsePayout(
  log: LogToCapture['txLogs'][number],
  nttManagerAddress: Address32,
) {
  const tokenAddress = Address32.from(log.address)

  const withdrawal = parseWethWithdrawal(log, null)
  if (withdrawal) {
    if (Address32.from(withdrawal.src) !== nttManagerAddress) return
    return { tokenAddress, amount: withdrawal.wad, wasMinted: false }
  }

  const transfer = parseTransfer(log, null)
  if (!transfer) return
  const from = Address32.from(transfer.from)
  if (from !== Address32.ZERO && from !== nttManagerAddress) return
  return {
    tokenAddress,
    amount: transfer.value,
    wasMinted: from === Address32.ZERO,
  }
}

function getNttManagerMessageDigest(sourceChainId: number, payload: Hex): Hex {
  return keccak256(encodePacked(['uint16', 'bytes'], [sourceChainId, payload]))
}

// M^0 Protocol uses the same Wormhole Transceiver to broadcast M Earning Index updates.
// These have a different payload format (M0IT prefix) and are not token transfers.
// See: https://docs.m0.org/home/technical-documentations/m-portal/overview/
const M0IT_PREFIX = '4d304954' // "M0IT" in hex

function getPayloadPrefix(payload: string): string | undefined {
  try {
    const reader = new BinaryReader(payload)
    reader.readBytes(32) // id
    reader.readBytes(32) // sender
    const payloadLength = reader.readUint16()
    if (payloadLength < 4) return undefined
    const payloadData = reader.readBytes(payloadLength)
    // First 4 bytes of inner payload is the prefix
    return payloadData.slice(2, 10) // skip "0x", take 8 hex chars (4 bytes)
  } catch {
    return undefined
  }
}

// https://arbiscan.io/address/0xe8336298d9439f0ca523b515525aa9ea0f377990#code#F20#L65
function decodeNTTManagerPayload(payload: string) {
  try {
    const reader = new BinaryReader(payload)
    const id = reader.readBytes(32)
    const sender = reader.readBytes(32)
    const payloadLength = reader.readUint16()
    const payloadData = reader.readBytes(payloadLength)
    const reader2 = new BinaryReader(payloadData)
    const prefix = reader2.readBytes(4)
    const decimals = reader2.readBytes(1)
    const amount = reader2.readUint64()
    const sourceToken = reader2.readBytes(32)
    const toAddress = reader2.readBytes(32)
    const toChain = reader2.readBytes(2)
    return {
      id,
      sender,
      payloadData,
      prefix,
      decimals,
      amount,
      sourceToken,
      toAddress,
      toChain,
    }
  } catch {
    return undefined
  }
}

/*

On Source: 0xd8cec5a2163774b308d382442a59f3558f0e7d6ebf9817bc5953c27c3d98b671 (Arbitrum)

000000000000000000000000bc51f76178a56811fdfe95d3897e6ac2b11dbb62 // NTT Manager on dst

sendPayloadToEvm:
0x9945ff10
000000000000000000000000bc51f76178a56811fdfe95d3897e6ac2b11dbb62
000000000000000000000000bc51f76178a56811fdfe95d3897e6ac2b11dbb62
0091
00000000000000000000000000000000000000000000000000000000000007e6
000000000000000000000000023fa838682c115c2cfba96ef3791cb5bd931fc7
004f994e545408000000028a3d178c00000000000000000000000046777c76db
be40fabb2aab99e33ce20058e76c590000000000000000000000000f8d3248a3
df3a6ffd486f79e5c283e37a75a6b5001e

0000


LogMessagePublished:
0x01001e0000000000000000000000008d77ac62a6571a408e5c9655ff5de90d537c3045000000d99945ff10
000000000000000000000000bc51f76178a56811fdfe95d3897e6ac2b11dbb62  // src NNT Manager
000000000000000000000000bc51f76178a56811fdfe95d3897e6ac2b11dbb62  // dst NNT Manager
0091

00000000000000000000000000000000000000000000000000000000000007e6  // NTTManagerPayload
000000000000000000000000023fa838682c115c2cfba96ef3791cb5bd931fc7
004f994e545408000000028a3d178c
00000000000000000000000046777c76dbbe40fabb2aab99e33ce20058e76c59
0000000000000000000000000f8d3248a3
df3a6ffd486f79e5c283e37a75a6b5001e

000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000600000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000007a1200000000000000000000000000000000000000000000000000000000000117049001e0000000000000000000000000f8d3248a3df3a6ffd486f79e5c283e37a75a6b500000000000000000000000070b4a48f482956983d8c69d3ae18fe229888638d0000000000000000000000007a0a53847776f7e94cc35742971acb2217b0db810000000000000000000000008d77ac62a6571a408e5c9655ff5de90d537c304500

SendTransceiverMessage.NTTManagerPayload:  (encodedPacked)
0x
00000000000000000000000000000000000000000000000000000000000007e6    // ID
000000000000000000000000023fa838682c115c2cfba96ef3791cb5bd931fc7    // Sender
004f                                                                // palyload length
994e545408000000028a3d178c                                          // payload
00000000000000000000000046777c76dbbe40fabb2aab99e33ce20058e76c59         // L3 token on dst
0000000000000000000000000f8d3248a3df3a6ffd486f79e5c283e37a75a6b5001e



On DST: 0xed7885b062d7b42ec332ffc035410686128103db9a38c6d4842276f95ed68539 (Base)

digest:
keccak256(abi.encodePacked(sourceChainId, abi.encodePacked(m.id, m.sender, payloadLength, m.payload);

*/
