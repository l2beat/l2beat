import { assert, type Bytes, EthereumAddress } from '@l2beat/shared-pure'
import { hasOnlyPrecompileStaticCalls } from './precompileCalls'

export function codeIsEIP7702(code: Bytes): boolean {
  const startsWithEF = code.slice(0, 1).toString() === '0xef'
  if (startsWithEF) {
    const hasEIP7702Prefix = code.slice(1, 3).toString() === '0x0100'
    assert(
      hasEIP7702Prefix,
      `Code starting with 0xEF must follow EIP-7702 format (0xEF0100...) but got ${code.slice(0, 3).toString()}...`,
    )

    const correctCodeSize = code.length === 23
    assert(
      correctCodeSize,
      `EIP-7702 code must be exactly 23 bytes long but got ${code.length} bytes`,
    )

    return true
  }

  return false
}

export function codeIsEOA(code: Bytes): boolean {
  return codeIsEIP7702(code) || code.length === 0
}

/**
 * Extracts embedded 20-byte address literals from EVM `PUSH20` (`0x73`) and
 * zero-left-padded `PUSH32` (`0x7f`, used for Solidity `immutable` addresses)
 * operands while stepping cleanly over `PUSH1`..`PUSH32` immediates and
 * stripping validated trailing Solidity CBOR metadata.
 *
 * Filters out low sentinel/precompile constants (`< 0x1000`), all-`0xff`
 * address masks, and small numeric constants (`< 2^128`) in `PUSH32` slots.
 */
export function extractBytecodeAddresses(code: Bytes): EthereumAddress[] {
  const buf = code.toBuffer()
  const end = stripSolidityMetadataLength(buf)
  const found = new Set<string>()
  let i = 0
  while (i < end) {
    const op = buf[i]
    if (op === undefined) break
    if (op >= 0x60 && op <= 0x7f) {
      const pushLen = op - 0x5f
      if (op === 0x73 && i + 1 + 20 <= end) {
        const hex = buf.subarray(i + 1, i + 21).toString('hex')
        if (!isSentinelOrMask(hex)) {
          found.add(EthereumAddress('0x' + hex).toString())
        }
      } else if (op === 0x7f && i + 1 + 32 <= end) {
        const prefix = buf.subarray(i + 1, i + 13)
        if (isAllZero(prefix)) {
          const hex = buf.subarray(i + 13, i + 33).toString('hex')
          // Require the top 4 bytes of the 20-byte slice to be non-zero in
          // PUSH32 so numeric constants like timestamps or 1e18 are skipped.
          if (!isSentinelOrMask(hex) && !hex.startsWith('00000000')) {
            found.add(EthereumAddress('0x' + hex).toString())
          }
        }
      }
      i += 1 + pushLen
    } else {
      i += 1
    }
  }
  return [...found].sort() as EthereumAddress[]
}

const STATE_OR_EXTERNAL_EFFECT_OPCODES = new Set([
  0x3b, // EXTCODESIZE
  0x3c, // EXTCODECOPY
  0x3f, // EXTCODEHASH
  0x54, // SLOAD
  0x55, // SSTORE
  0xf0, // CREATE
  0xf1, // CALL
  0xf2, // CALLCODE
  0xf4, // DELEGATECALL
  0xf5, // CREATE2
  0xff, // SELFDESTRUCT
])

const TERMINATOR_OPCODES = new Set([
  0x00, // STOP
  0x56, // JUMP
  0xf3, // RETURN
  0xfd, // REVERT
  0xfe, // INVALID
])

/**
 * Returns true iff the runtime bytecode is non-empty, contains at least one
 * `RETURN` (`0xf3`), contains no storage-reading, state-mutating, external-code
 * inspection, value-transferring, or delegate/create opcodes (`EXTCODESIZE`,
 * `EXTCODECOPY`, `EXTCODEHASH`, `SLOAD`, `SSTORE`, `CALL`, `CALLCODE`,
 * `DELEGATECALL`, `CREATE`, `CREATE2`, `SELFDESTRUCT`), and any `STATICCALL`
 * (`0xfa`) is statically proven to target only Ethereum precompiles.
 *
 * Trailing Solidity CBOR metadata is skipped ONLY when it is provably
 * unreachable under EVM jump rules: the instruction stream ends on a
 * control-flow terminator (`STOP`/`JUMP`/`RETURN`/`REVERT`/`INVALID`)
 * exactly at `metaStart` AND no `JUMPDEST` (`0x5b`) byte exists anywhere
 * in `[metaStart, buf.length)`. Otherwise the entire bytecode is scanned.
 */
export function isStatelessBytecode(code: Bytes): boolean {
  const buf = code.toBuffer()
  if (buf.length === 0) return false
  const candidateMetaStart = stripSolidityMetadataLength(buf)
  const canSkipMeta =
    candidateMetaStart < buf.length &&
    !buf.subarray(candidateMetaStart).includes(0x5b)

  let hasReturn = false
  let hasStaticCall = false
  let lastOp: number | undefined
  let i = 0
  while (i < buf.length) {
    if (
      canSkipMeta &&
      i === candidateMetaStart &&
      lastOp !== undefined &&
      TERMINATOR_OPCODES.has(lastOp)
    ) {
      break
    }
    const op = buf[i]
    if (op === undefined) break
    lastOp = op
    if (op >= 0x60 && op <= 0x7f) {
      i += 1 + (op - 0x5f)
    } else {
      if (STATE_OR_EXTERNAL_EFFECT_OPCODES.has(op)) {
        return false
      }
      if (op === 0xf3) {
        hasReturn = true
      }
      if (op === 0xfa) {
        hasStaticCall = true
      }
      i += 1
    }
  }
  if (!hasReturn) return false
  if (hasStaticCall && !hasOnlyPrecompileStaticCalls(code)) {
    return false
  }
  return true
}

function isAllZero(buf: Buffer): boolean {
  for (const byte of buf) {
    if (byte !== 0) return false
  }
  return true
}

const KNOWN_SOLIDITY_METADATA_KEYS = new Set([
  'ipfs',
  'bzzr0',
  'bzzr1',
  'solc',
  'experimental',
])

function stripSolidityMetadataLength(buf: Buffer): number {
  if (buf.length < 8) return buf.length
  const metaLen = buf.readUInt16BE(buf.length - 2)
  const metaStart = buf.length - 2 - metaLen
  const metaEnd = buf.length - 2
  if (metaLen >= 6 && metaStart >= 0) {
    if (isValidSolidityCborMap(buf, metaStart, metaEnd)) {
      return metaStart
    }
  }
  return buf.length
}

/**
 * Strictly validates that `buf[start..end]` is a complete CBOR map whose every
 * top-level key is a known Solidity compiler metadata key and whose encoded
 * items consume `start..end` with zero trailing bytes.
 */
function isValidSolidityCborMap(
  buf: Buffer,
  start: number,
  end: number,
): boolean {
  const head = readCborHeader(buf, start, end)
  if (!head || head.major !== 5 || head.count === 0 || head.count > 8) {
    return false
  }
  let pos = head.next
  let hasRecognizedKey = false
  for (let i = 0; i < head.count; i++) {
    const keyHead = readCborHeader(buf, pos, end)
    if (!keyHead || keyHead.major !== 3) return false
    const keyEnd = keyHead.next + keyHead.count
    if (keyEnd > end) return false
    const key = buf.subarray(keyHead.next, keyEnd).toString('utf8')
    if (!KNOWN_SOLIDITY_METADATA_KEYS.has(key)) return false
    hasRecognizedKey = true

    const valNext = skipCborValue(buf, keyEnd, end, 0)
    if (valNext === undefined) return false
    pos = valNext
  }
  return hasRecognizedKey && pos === end
}

function readCborHeader(
  buf: Buffer,
  pos: number,
  end: number,
): { major: number; count: number; next: number } | undefined {
  if (pos >= end) return undefined
  const byte = buf[pos]
  if (byte === undefined) return undefined
  const major = byte >> 5
  const ai = byte & 0x1f
  if (ai < 24) return { major, count: ai, next: pos + 1 }
  if (ai === 24 && pos + 2 <= end) {
    return { major, count: buf[pos + 1] ?? 0, next: pos + 2 }
  }
  if (ai === 25 && pos + 3 <= end) {
    return { major, count: buf.readUInt16BE(pos + 1), next: pos + 3 }
  }
  return undefined
}

function skipCborValue(
  buf: Buffer,
  pos: number,
  end: number,
  depth: number,
): number | undefined {
  if (depth > 4) return undefined
  const head = readCborHeader(buf, pos, end)
  if (!head) return undefined
  switch (head.major) {
    case 0: // unsigned int
    case 1: // negative int
      return head.next
    case 2: // byte string
    case 3: // text string
      return head.next + head.count <= end ? head.next + head.count : undefined
    case 4: {
      // array
      let cur = head.next
      for (let i = 0; i < head.count; i++) {
        const next = skipCborValue(buf, cur, end, depth + 1)
        if (next === undefined) return undefined
        cur = next
      }
      return cur
    }
    case 5: {
      // map
      let cur = head.next
      for (let i = 0; i < head.count; i++) {
        const kNext = skipCborValue(buf, cur, end, depth + 1)
        if (kNext === undefined) return undefined
        const vNext = skipCborValue(buf, kNext, end, depth + 1)
        if (vNext === undefined) return undefined
        cur = vNext
      }
      return cur
    }
    case 7: // simple value (bool / null)
      return head.count >= 20 && head.count <= 23 ? head.next : undefined
    default:
      return undefined
  }
}

function isSentinelOrMask(hex40: string): boolean {
  if (hex40 === 'ffffffffffffffffffffffffffffffffffffffff') return true
  // Skip tiny constants (< 0x1000, e.g. precompile addresses 0x01..0x11 and 0x0)
  return hex40.startsWith('0000000000000000000000000000000000000')
}
