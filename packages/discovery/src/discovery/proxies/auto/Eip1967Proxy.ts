import {
  Bytes,
  ChainSpecificAddress,
  EthereumAddress,
} from '@l2beat/shared-pure'
import type { ContractValue } from '../../output/types'
import type { IProvider } from '../../provider/IProvider'
import { getPastUpgradesSingleEvent } from '../pastUpgrades'
import type { ProxyDetails } from '../types'

// keccak256('eip1967.proxy.implementation') - 1)
export const IMPLEMENTATION_SLOT = Bytes.fromHex(
  '0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc',
)

export function getImplementation(
  provider: IProvider,
  address: ChainSpecificAddress,
): Promise<ChainSpecificAddress> {
  return provider.getStorageAsAddress(address, IMPLEMENTATION_SLOT)
}

// keccak256('eip1967.proxy.admin') - 1)
export const ADMIN_SLOT = Bytes.fromHex(
  '0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103',
)

export function getAdmin(
  provider: IProvider,
  address: ChainSpecificAddress,
): Promise<ChainSpecificAddress> {
  return provider.getStorageAsAddress(address, ADMIN_SLOT)
}

export async function getOwner(
  provider: IProvider,
  address: ChainSpecificAddress,
): Promise<ChainSpecificAddress> {
  const rawAddress = await provider.callMethod<EthereumAddress>(
    address,
    'function owner() view returns (address)',
    [],
  )
  return ChainSpecificAddress.fromLong(
    provider.chain,
    rawAddress ?? EthereumAddress.ZERO,
  )
}

export async function detectEip1967Proxy(
  provider: IProvider,
  address: ChainSpecificAddress,
): Promise<ProxyDetails | undefined> {
  const implementation = await getImplementation(provider, address)
  if (implementation === ChainSpecificAddress.ZERO(provider.chain)) {
    return
  }
  const pastUpgrades = await getPastUpgradesSingleEvent(
    provider,
    address,
    'event Upgraded(address indexed implementation)',
  )
  const slotAdmin = await getAdmin(provider, address)
  let admin = slotAdmin
  let adminProvenance: 'slot' | 'ownerFallback' | 'zero' = 'slot'
  // TODO: (sz-piotr) potential for errors
  if (admin === ChainSpecificAddress.ZERO(provider.chain)) {
    const ownerAdmin = await getOwner(provider, address)
    if (ownerAdmin !== ChainSpecificAddress.ZERO(provider.chain)) {
      admin = ownerAdmin
      adminProvenance = 'ownerFallback'
    } else {
      adminProvenance = 'zero'
    }
  }
  return {
    type: 'EIP1967 proxy',
    values: {
      $admin: admin.toString(),
      $adminProvenance: adminProvenance,
      $implementation: implementation.toString(),
      $pastUpgrades: pastUpgrades as ContractValue,
      $upgradeCount: pastUpgrades.length,
    },
  }
}
