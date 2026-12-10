/**
 * Whether a contract's code can change. Since EIP-6780 a deployed contract
 * can't be destroyed and redeployed, so its code changes only by delegating to
 * other code: a proxy slot that is set means yes, code with no DELEGATECALL or
 * CALLCODE means no. Anything else needs reading, and its answer goes in
 * keys.ts as `upgrade`.
 */
import type { CensusUpgradeability } from '../../src/pages/pqai/census/types'

export interface StateReader {
  readonly block: string
  // biome-ignore lint/suspicious/noExplicitAny: JSON-RPC results are untyped
  call(method: string, params: unknown[]): Promise<any>
}

export const EIP1967_IMPLEMENTATION_SLOT =
  '0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc'

const PROXY_SLOTS: [slot: string, proxy: string][] = [
  [EIP1967_IMPLEMENTATION_SLOT, 'an EIP-1967 proxy'],
  [
    '0xa3f0ad74e5423aebfd80d3ef4346578335a9a72aeaee59ff6cb3582b35133d50',
    'an EIP-1967 beacon proxy',
  ],
  [
    '0xc5f16f0fcc639fa48a6947836d9850f504798523bf8c9a3a87d5876cf622bcf7',
    'an EIP-1822 proxy',
  ],
  // "org.zeppelinos.proxy.implementation", OpenZeppelin's slot before EIP-1967.
  [
    '0x7050c9e0f4ca769c69bd3a8ef740bc37934f8e2c036e5a723fd8ee048ed3f8c3',
    'a ZeppelinOS proxy',
  ],
]

const CLONE_PREFIX = '0x363d3d373d3d3d363d73'
// EIP-7702: an account delegated to other code, which its owner can change.
const DELEGATION_PREFIX = '0xef0100'

export async function upgradeability(
  node: StateReader,
  address: string,
): Promise<CensusUpgradeability> {
  for (const [slot, proxy] of PROXY_SLOTS) {
    const value: string = await node.call('eth_getStorageAt', [
      address,
      slot,
      node.block,
    ])
    if (BigInt(value) !== 0n) {
      return {
        upgradeable: true,
        basis: `It sits behind ${proxy}, so its code can be replaced.`,
      }
    }
  }
  const code: string = await node.call('eth_getCode', [address, node.block])
  if (code.startsWith(DELEGATION_PREFIX)) {
    return {
      upgradeable: true,
      basis:
        'It is an EIP-7702 account, whose owner can delegate it to other code.',
    }
  }
  if (code.startsWith(CLONE_PREFIX)) {
    const implementation = `0x${code.slice(22, 62)}`
    const target: string = await node.call('eth_getCode', [
      implementation,
      node.block,
    ])
    if (target.startsWith(DELEGATION_PREFIX)) {
      return {
        upgradeable: true,
        basis:
          'A minimal proxy (EIP-1167) of an EIP-7702 account, whose owner can delegate it to other code.',
      }
    }
    // An address with no code can still get some, from a deployment or a delegation
    if (target === '0x') return {}
    return delegates(target)
      ? {}
      : {
          upgradeable: false,
          basis:
            'A minimal proxy (EIP-1167) of code that makes no delegatecall, so its code can never change.',
        }
  }
  return delegates(code)
    ? {}
    : {
        upgradeable: false,
        basis: 'Its code makes no delegatecall, so it can never change.',
      }
}

/** DELEGATECALL or CALLCODE anywhere in the code, skipping push data and the Solidity metadata. */
function delegates(code: string) {
  const bytes = Buffer.from(code.slice(2), 'hex')
  const end = bytes.length - solidityMetadataLength(bytes)
  for (let i = 0; i < end; i++) {
    const op = bytes[i] as number
    if (op === 0xf4 || op === 0xf2) return true
    if (op >= 0x60 && op <= 0x7f) i += op - 0x5f
  }
  return false
}

const METADATA_KEYS = new Set([
  'ipfs',
  'bzzr0',
  'bzzr1',
  'solc',
  'experimental',
])

/**
 * The length of the Solidity metadata at the end of the code, with its 2-byte
 * length, or 0 unless it parses as one: a CBOR map whose keys are the ones solc
 * writes and whose values are byte strings, text strings or booleans, filling
 * exactly the length the last two bytes give. Anything else stays in the scan.
 */
export function solidityMetadataLength(bytes: Uint8Array): number {
  if (bytes.length < 2) return 0
  const length =
    ((bytes[bytes.length - 2] as number) << 8) |
    (bytes[bytes.length - 1] as number)
  const start = bytes.length - 2 - length
  if (length === 0 || start < 0) return 0
  const end = bytes.length - 2
  let i = start

  /** A CBOR head of `major` type, giving its length, or undefined. */
  const head = (major: number) => {
    const byte = bytes[i]
    if (byte === undefined || byte >> 5 !== major) return undefined
    const info = byte & 0x1f
    i++
    if (info < 24) return info
    if (info === 24 && i < end) return bytes[i++] as number
    if (info === 25 && i + 1 < end) {
      const value = ((bytes[i] as number) << 8) | (bytes[i + 1] as number)
      i += 2
      return value
    }
    return undefined
  }

  const pairs = head(5)
  if (pairs === undefined || pairs === 0) return 0
  for (let pair = 0; pair < pairs; pair++) {
    const keyLength = head(3)
    if (keyLength === undefined || i + keyLength > end) return 0
    const key = Buffer.from(bytes.subarray(i, i + keyLength)).toString('latin1')
    if (!METADATA_KEYS.has(key)) return 0
    i += keyLength
    const value = bytes[i]
    if (value === 0xf4 || value === 0xf5) {
      i++
      continue
    }
    const valueLength =
      value !== undefined && value >> 5 === 3 ? head(3) : head(2)
    if (valueLength === undefined || i + valueLength > end) return 0
    i += valueLength
  }
  return i === end ? length + 2 : 0
}
