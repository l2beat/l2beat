import type { RpcCallFrame } from '@l2beat/shared'
import {
  CURVE_MODULI,
  PRECOMPILES,
  RSA_MIN_MODULUS_BYTES,
} from './getCurveVerifyingDayQuery'

export interface BlockFigures {
  transactions: number
  curveVerifyingTransactions: number
}

const TRACKED = new Set(PRECOMPILES)
const MODULI = new Set(CURVE_MODULI)
const MODEXP = 5
const PRECOMPILE_PREFIX = '0x'.padEnd(38, '0')

/**
 * A block's transactions, one root frame each, and those that verified
 * elliptic-curve or RSA cryptography, by the rules of the Dune query, which
 * are research's (pq-census scan.ts and aggregate.ts) but for self-destructs:
 * a frame below the root that called a tracked precompile and has no error of
 * its own.
 */
export function countCurveVerifyingBlock(
  transactions: RpcCallFrame[],
): BlockFigures {
  return {
    transactions: transactions.length,
    curveVerifyingTransactions: transactions.filter(
      (root) => root.calls?.some(verifies) ?? false,
    ).length,
  }
}

function verifies(frame: RpcCallFrame): boolean {
  return verifiesItself(frame) || (frame.calls?.some(verifies) ?? false)
}

function verifiesItself(frame: RpcCallFrame): boolean {
  // A SELFDESTRUCT frame names its beneficiary in `to` without calling it
  if (frame.type === 'SELFDESTRUCT') return false
  if (frame.error || !frame.to?.startsWith(PRECOMPILE_PREFIX)) return false
  const precompile = Number.parseInt(frame.to.slice(38), 16)
  if (!TRACKED.has(precompile)) return false
  return precompile !== MODEXP || modexpVerifies(frame.input)
}

/** Lengths are the low 4 bytes of each 32-byte word, and a short input is not zero-padded: as research's scan.ts */
function modexpVerifies(input: string): boolean {
  const length = (at: number) => Number.parseInt(input.slice(at, at + 8), 16)
  const modulusLength = length(186)
  if (!(modulusLength <= 64)) return modulusLength >= RSA_MIN_MODULUS_BYTES
  const start = 194 + 2 * (length(58) + length(122))
  const modulus = input.slice(start, start + 2 * modulusLength)
  return MODULI.has(modulus.toLowerCase().replace(/^0+/, ''))
}
