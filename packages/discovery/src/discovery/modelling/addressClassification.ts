import type { ChainSpecificAddress } from '@l2beat/shared-pure'

const L1_TO_L2_ALIAS_OFFSET = 0x1111000000000000000000000000000000001111n
const MOD = 2n ** 160n

const KNOWN_BURN_HEX = new Set([
  '0000000000000000000000000000000000000000',
  '000000000000000000000000000000000000dead',
  '0000000000000000000000000000000000000001',
])

export function isZeroAddress(address: ChainSpecificAddress): boolean {
  const hexAddr = address.split(':0x')[1]
  return hexAddr !== undefined && BigInt('0x' + hexAddr) === 0n
}

export function isBurnAddress(address: ChainSpecificAddress): boolean {
  const hexAddr = address.split(':0x')[1]?.toLowerCase()
  return hexAddr !== undefined && KNOWN_BURN_HEX.has(hexAddr)
}

/**
 * Returns true if `address` is a non-Ethereum address equal to a known
 * Ethereum address in `allAddresses` shifted by the standard OP Stack /
 * Arbitrum / ZK Stack L1->L2 alias offset (`0x1111...1111`).
 */
export function isAlias(
  address: ChainSpecificAddress,
  allAddresses: Set<string>,
): boolean {
  const parts = address.split(':0x')
  const chain = parts[0]
  const hexAddr = parts[1]
  if (chain === undefined || hexAddr === undefined || chain === 'eth') {
    return false
  }

  const addressBig = BigInt('0x' + hexAddr)
  const originalBig = (addressBig - L1_TO_L2_ALIAS_OFFSET + MOD) % MOD
  const originalHex = originalBig.toString(16).padStart(40, '0')
  const originalEth = `eth:0x${originalHex}`

  for (const knownAddr of allAddresses) {
    if (knownAddr.toLowerCase() === originalEth) {
      return true
    }
  }
  return false
}
