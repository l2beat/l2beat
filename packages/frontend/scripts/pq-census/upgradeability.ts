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
  if (code.startsWith(CLONE_PREFIX)) {
    const implementation = `0x${code.slice(22, 62)}`
    const target: string = await node.call('eth_getCode', [
      implementation,
      node.block,
    ])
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
  // The metadata is a CBOR map whose length is the code's last two bytes.
  const metadata =
    bytes.length >= 2 ? bytes.readUInt16BE(bytes.length - 2) + 2 : 0
  const isMetadata =
    metadata < bytes.length &&
    [0xa1, 0xa2, 0xa3].includes(bytes[bytes.length - metadata] as number)
  const end = isMetadata ? bytes.length - metadata : bytes.length
  for (let i = 0; i < end; i++) {
    const op = bytes[i] as number
    if (op === 0xf4 || op === 0xf2) return true
    if (op >= 0x60 && op <= 0x7f) i += op - 0x5f
  }
  return false
}
