import type { RpcCallFrame } from '@l2beat/shared'
import {
  CURVE_MODULI,
  PRECOMPILES,
  RSA_MIN_MODULUS_BYTES,
} from './getCurveVerifyingDayQuery'

const TRACKED = new Set(PRECOMPILES)
const MODULI = new Set(CURVE_MODULI)
const MODEXP = 5
const PRECOMPILE_PREFIX = '0x'.padEnd(38, '0')

/** Only internal calls count, even when the transaction itself reverted. */
export function isCurveVerifyingTransaction(root: RpcCallFrame): boolean {
  return root.calls?.some(verifies) ?? false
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

function modexpVerifies(input: string): boolean {
  // A truncated header leaves no significant modulus bytes. Successful calls
  // have at most 1024 bytes per operand since Fusaka (EIP-7823).
  if (input.length < 194) return false
  const length = (at: number) => Number.parseInt(input.slice(at, at + 8), 16)
  const modulusLength = length(186)
  if (modulusLength === 0 || modulusLength > 1024) return false
  const start = 194 + 2 * (length(58) + length(122))
  // EIP-198 right-pads missing input. Strip leading zeros only afterwards.
  const modulus = input
    .slice(start, start + 2 * modulusLength)
    .padEnd(2 * modulusLength, '0')
    .toLowerCase()
    .replace(/^0+/, '')
  return (
    Math.ceil(modulus.length / 2) >= RSA_MIN_MODULUS_BYTES ||
    MODULI.has(modulus)
  )
}
