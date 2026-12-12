/**
 * The WOTS+C target-sum code (`digits` in `formal/Scheme/Spec.lean`, ePrint
 * 2022/778). The first 18 bytes (144 bits) of a Keccak-256 encoding hash give
 * 36 digits of 4 bits (0..15), read most significant nibble first, and it is a
 * codeword when they sum to `T = 340`.
 */

import { N, TARGET_SUM, V } from './constants'

/**
 * The 36 4-bit digits of an 18-byte (or 32-byte) encoding hash, most
 * significant nibble first (`digits` in `Spec.lean`).
 */
export function codewordDigits(d: Uint8Array): number[] {
  if (d.length < N)
    throw new Error(`An encoding hash needs at least ${N} bytes`)
  const digits: number[] = []
  for (let i = 0; i < N; i++) {
    const byte = d[i] ?? 0
    digits.push((byte >> 4) & 0x0f, byte & 0x0f)
  }
  if (digits.length !== V) throw new Error(`Expected ${V} digits`)
  return digits
}

/** The sum of the digits of a word. */
export function digitSum(x: readonly number[]): number {
  let sum = 0
  for (const digit of x) sum += digit
  return sum
}

/** The 36 digits of an encoding hash when they sum to `TARGET_SUM`, else `null`. */
export function codeword(d: Uint8Array): number[] | null {
  const x = codewordDigits(d)
  return digitSum(x) === TARGET_SUM ? x : null
}
