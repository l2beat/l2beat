/**
 * The WOTS+C target-sum code (`Encoding.lean`, ePrint 2022/778). A 16-byte
 * digest has 64 digits of 2 bits, read most significant first as FIPS 205's
 * `base_2b` reads them, and it is a codeword when they sum to `T = 128`.
 */

import { TARGET_SUM, V } from './constants'

/**
 * The 64 digits of a digest, codeword or not (`Internal.digits`, FIPS 205
 * Algorithm 4 with `b = 2`). Digit `i` is two bits of byte `floor(i / 4)`, the
 * top two bits for `i mod 4 = 0`.
 */
export function codewordDigits(d: Uint8Array): number[] {
  if (d.length * 4 !== V) throw new Error('A digest has 16 bytes')
  const digits: number[] = []
  for (const byte of d) {
    for (let k = 0; k < 4; k++) digits.push((byte >> (6 - 2 * k)) % 4)
  }
  return digits
}

/** The sum of the digits of a word (`Internal.digitSum`). */
export function digitSum(x: readonly number[]): number {
  let sum = 0
  for (const digit of x) sum += digit
  return sum
}

/** `codeword?`: the digits of a digest when they sum to the target, else `null`. */
export function codeword(d: Uint8Array): number[] | null {
  const x = codewordDigits(d)
  return digitSum(x) === TARGET_SUM ? x : null
}
