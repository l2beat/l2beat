import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { EIP_8141_SPEC, eip, pr, type Source } from './sources'
import type { TableData } from './table'

/**
 * What a post-quantum signature costs without aggregation, measured against
 * mainnet block 26,613,440 using EIP-8141 (19 Dec 2026) with the 160-bit
 * leanSPHINCS parameters scheduled for hegota-devnet-1 (open PR #12932).
 * The inputs are below, and the totals are worked out from them so each
 * figure can be checked by hand.
 */
const MEASURED_AT_BLOCK = 26613440

/** EIP-7976's calldata floor under Glamsterdam, per byte. */
const FLOOR_GAS_PER_BYTE = 64
/** EIP-8141's reduced floor rate for protocol-verifier proof bytes (PR #12919). */
const PROOF_FLOOR_GAS_PER_BYTE = 48
/** The gas target Sepolia runs with under Glamsterdam. */
const GAS_TARGET = 100_000_000
/** A plain ETH transfer today, the most common gas use in the measured block. */
const PLAIN_TRANSFER_GAS = 21_000

const SIGNATURE_BYTES = { secp256k1: 65, leanSphincs: 6_772 }

/** A plain 1 ETH transfer from a minimal leanSPHINCS account: the transaction
 *  pays its frame-byte floor, which is more than its standard gas. The amount
 *  sets the width of the sender frame's value, so it moves the floor slightly. */
const PQ_TRANSFER = {
  baseGas: 9_000,
  /** The proof frame (82-byte claim + 6,772-byte signature), RLP-encoded. */
  proofFrameBytes: 6_889,
  verifyAndSenderFrameBytes: 49,
  verificationGas: 23_500,
  /** What it would pay without the floor: 16,425 overhead + 109,184 data + 23,600 proof + 167 minimal VERIFY (100 warm + 67 opcodes/mem for MSTORE, HASCLAIM(0x81a3, 0, 82), APPROVE) + 3,000 cold recipient. */
  standardGas: 152_376,
  /** The floor with the account's check at the public mempool's cap, as a
   *  higher execution limit lengthens the verify frame's encoding. */
  maxInMempool: 344_808,
}

export const COSTS_NOTE =
  'Based on EIP-8141 as of 19 Dec 2026 (including the 9,000 base cost from PR #12966 and 48 gas per protocol-verifier proof byte from PR #12919) with the 160-bit, 6,772-byte leanSPHINCS parameters scheduled for hegota-devnet-1 (open PR #12932, 23,500 verification gas proposed). All of it remains subject to Hegotá spec freeze and audit.'

export interface CostTerm {
  label: string
  gas: number
}

/** What the transfer's proof frame, the signature in it, pays at the floor. */
export const PQ_PROOF_FRAME_GAS =
  (PQ_TRANSFER.proofFrameBytes - SIGNATURE_BYTES.leanSphincs) *
    FLOOR_GAS_PER_BYTE +
  SIGNATURE_BYTES.leanSphincs * PROOF_FLOOR_GAS_PER_BYTE

export const PQ_TRANSFER_TERMS: CostTerm[] = [
  { label: 'Frame transaction base cost', gas: PQ_TRANSFER.baseGas },
  {
    label: `Proof frame, ${formatNumberWithCommas(PQ_TRANSFER.proofFrameBytes)} RLP bytes (${PROOF_FLOOR_GAS_PER_BYTE} gas/B for the ${formatNumberWithCommas(SIGNATURE_BYTES.leanSphincs)} B signature)`,
    gas: PQ_PROOF_FRAME_GAS,
  },
  {
    label: `Verify and sender frames, ${PQ_TRANSFER.verifyAndSenderFrameBytes} RLP bytes at ${FLOOR_GAS_PER_BYTE} gas/B`,
    gas: PQ_TRANSFER.verifyAndSenderFrameBytes * FLOOR_GAS_PER_BYTE,
  },
]

export const PQ_TRANSFER_GAS = PQ_TRANSFER_TERMS.reduce(
  (sum, term) => sum + term.gas,
  0,
)

/** The transfer's gas by term, each with its share, then the total. */
export const PQ_TRANSFER_TABLE: TableData = {
  headers: ['Term', 'Gas', 'Share'],
  rows: [
    ...PQ_TRANSFER_TERMS.map((term) => [
      term.label,
      formatNumberWithCommas(term.gas),
      `${((term.gas / PQ_TRANSFER_GAS) * 100).toFixed(1)}%`,
    ]),
    ['**Total**', `**${formatNumberWithCommas(PQ_TRANSFER_GAS)}**`, '**100%**'],
  ],
}

export interface CostFigure {
  label: string
  today: number
  withPq: number
  unit?: string
  note?: string
  sources: Source[]
}

const MEASURED_BLOCK: Source = {
  label: `Block ${MEASURED_AT_BLOCK}`,
  href: `https://etherscan.io/block/${MEASURED_AT_BLOCK}`,
}

const SEPOLIA_CONFIG: Source = {
  label: 'Sepolia config',
  href: 'https://github.com/eth-clients/sepolia/blob/237ad0dcfa4b93921fbfb178b2317b52d3c3e767/metadata/config.yaml#L223-L225',
}

export const SIGNATURE_SIZE: CostFigure = {
  label: 'Signature size',
  today: SIGNATURE_BYTES.secp256k1,
  withPq: SIGNATURE_BYTES.leanSphincs,
  unit: 'B',
  sources: [pr(12932)],
}

export const COST_FIGURES: CostFigure[] = [
  SIGNATURE_SIZE,
  {
    label: 'Gas for a plain ETH transfer',
    today: PLAIN_TRANSFER_GAS,
    withPq: PQ_TRANSFER_GAS,
    note: `Sending 1 ETH from a minimal smart account. Carrying ${formatNumberWithCommas(SIGNATURE_BYTES.leanSphincs)} bytes of signature triggers the frame-byte gas floor, so verifying it adds no gas on top (up to ${formatNumberWithCommas(PQ_TRANSFER.maxInMempool)} gas at the public mempool’s cap on validation).`,
    sources: [EIP_8141_SPEC, pr(12932), eip(7976), MEASURED_BLOCK],
  },
  {
    label: 'Plain transfers per block',
    today: Math.floor(GAS_TARGET / PLAIN_TRANSFER_GAS),
    withPq: Math.floor(GAS_TARGET / PQ_TRANSFER_GAS),
    note: `At the ${formatNumberWithCommas(GAS_TARGET)} gas target Sepolia uses under Glamsterdam.`,
    sources: [SEPOLIA_CONFIG, eip(1559)],
  },
]

/** The transfer's breakdown, for the markdown page. */
export const PQ_TRANSFER_EXPLAINER = `A plain ETH transfer from a minimal leanSPHINCS account uses three frames: a proof frame, a verify frame and a sender frame. A transaction pays the larger of its standard gas and its frame-byte floor (${FLOOR_GAS_PER_BYTE} gas a byte under EIP-7976, lowered to ${PROOF_FLOOR_GAS_PER_BYTE} gas a byte for protocol-verifier proofs). Its standard gas, the ${formatNumberWithCommas(PQ_TRANSFER.verificationGas)} gas leanSPHINCS check included, comes to ${formatNumberWithCommas(PQ_TRANSFER.standardGas)}, so the floor sets the cost. These figures use the ${formatNumberWithCommas(SIGNATURE_BYTES.leanSphincs)}-byte signature and verification gas proposed in open EIP-8141 PR #12932, not yet the merged spec. They assume a 1 ETH transfer, a public key with no zero bytes and a recipient that exists but was not yet touched.`
