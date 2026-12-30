import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { EIP_8141_SPEC, eip, type Source } from './sources'
import type { TableData } from './table'

/**
 * What a post-quantum signature costs without aggregation, measured against
 * mainnet block 26,613,440 using EIP-8141 (30 Dec 2026) with merged 160-bit
 * leanSPHINCS parameters and SSZ fixed-byte frame floor (PR #12845).
 * The inputs are below, and the totals are worked out from them so each
 * figure can be checked by hand.
 */
const MEASURED_AT_BLOCK = 26613440

/** EIP-7976's calldata floor under Glamsterdam, per byte. */
const FLOOR_GAS_PER_BYTE = 64
/** EIP-8141's reduced floor rate for protocol-verifier proof bytes (PR #12919). */
const PROOF_FLOOR_GAS_PER_BYTE = 48
/** Fixed non-data bytes priced per frame by EIP-8141's BasicFrame floor (1 mode + 1 flags + 20 target + 8 exec + 8 state + 32 value). */
const FRAME_FIXED_FLOOR_BYTES = 70
/** The gas target Sepolia runs with under Glamsterdam. */
const GAS_TARGET = 100_000_000
/** A plain ETH transfer today, the most common gas use in the measured block. */
const PLAIN_TRANSFER_GAS = 21_000

const SIGNATURE_BYTES = { secp256k1: 65, leanSphincs: 6_772 }

/** A plain 1 ETH transfer from a minimal leanSPHINCS account: the transaction
 *  pays its frame-byte floor (70 fixed bytes per frame plus frame data), which
 *  exceeds its standard gas even at the public mempool's 100,000-gas validation
 *  cap (228,609 standard gas). */
const PQ_TRANSFER = {
  baseGas: 9_000,
  /** Proof frame claim length (2-byte length prefix + 40-byte pk + 40-byte msg). */
  proofClaimBytes: 82,
  /** Verify and sender frames carry empty data: 70 fixed bytes each. */
  verifyAndSenderFrameBytes: FRAME_FIXED_FLOOR_BYTES * 2,
  verificationGas: 23_500,
  /** What it would pay without the floor: 16,425 overhead + 109,184 data + 23,600 proof + 167 minimal VERIFY (100 warm + 67 opcodes/mem for MSTORE, HASCLAIM(0x81a3, 0, 82), APPROVE) + 3,000 cold recipient. */
  standardGas: 152_376,
}

export const COSTS_NOTE =
  'Based on EIP-8141 as of 30 Dec 2026 with merged 160-bit leanSPHINCS and SSZ fixed-byte frame floor, still subject to Bogotá spec freeze and audit.'

export interface CostTerm {
  label: string
  gas: number
}

const PQ_PROOF_NON_SIGNATURE_BYTES =
  FRAME_FIXED_FLOOR_BYTES + PQ_TRANSFER.proofClaimBytes

/** What the transfer's proof frame, the signature in it, pays at the floor. */
export const PQ_PROOF_FRAME_GAS =
  PQ_PROOF_NON_SIGNATURE_BYTES * FLOOR_GAS_PER_BYTE +
  SIGNATURE_BYTES.leanSphincs * PROOF_FLOOR_GAS_PER_BYTE

export const PQ_TRANSFER_TERMS: CostTerm[] = [
  { label: 'Frame transaction base cost', gas: PQ_TRANSFER.baseGas },
  {
    label: `Proof frame, ${formatNumberWithCommas(PQ_PROOF_NON_SIGNATURE_BYTES + SIGNATURE_BYTES.leanSphincs)} floor bytes (${PROOF_FLOOR_GAS_PER_BYTE} gas/B for the ${formatNumberWithCommas(SIGNATURE_BYTES.leanSphincs)} B signature)`,
    gas: PQ_PROOF_FRAME_GAS,
  },
  {
    label: `Verify and sender frames, ${PQ_TRANSFER.verifyAndSenderFrameBytes} fixed bytes at ${FLOOR_GAS_PER_BYTE} gas/B`,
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
  sources: [EIP_8141_SPEC],
}

export const COST_FIGURES: CostFigure[] = [
  SIGNATURE_SIZE,
  {
    label: 'Gas for a plain ETH transfer',
    today: PLAIN_TRANSFER_GAS,
    withPq: PQ_TRANSFER_GAS,
    note: `Sending 1 ETH from a minimal smart account. Carrying ${formatNumberWithCommas(SIGNATURE_BYTES.leanSphincs)} bytes of signature triggers the frame-byte gas floor, so verifying it adds no gas on top even up to the public mempool’s 100,000-gas validation cap.`,
    sources: [EIP_8141_SPEC, eip(7976), MEASURED_BLOCK],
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
export const PQ_TRANSFER_EXPLAINER = `A plain 1 ETH transfer from a minimal leanSPHINCS account uses three frames (proof, verify, sender) and pays the larger of standard gas (${formatNumberWithCommas(PQ_TRANSFER.standardGas)}, including ${formatNumberWithCommas(PQ_TRANSFER.verificationGas)} for verification) and the frame-byte floor. The floor prices ${FRAME_FIXED_FLOOR_BYTES} fixed bytes per frame plus frame data at ${FLOOR_GAS_PER_BYTE} gas/byte under EIP-7976, with protocol-verifier proofs discounted to ${PROOF_FLOOR_GAS_PER_BYTE} gas/byte, and sets the cost here. Figures use EIP-8141’s ${formatNumberWithCommas(SIGNATURE_BYTES.leanSphincs)}-byte 160-bit leanSPHINCS signature, assuming a key with no zero bytes and a cold existing recipient.`
