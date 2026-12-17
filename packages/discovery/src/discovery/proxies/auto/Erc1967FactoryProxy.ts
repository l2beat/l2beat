import {
  Bytes,
  ChainSpecificAddress,
  EthereumAddress,
} from '@l2beat/shared-pure'
import { utils } from 'ethers'
import type { ContractValue } from '../../output/types'
import type { IProvider } from '../../provider/IProvider'
import { getPastUpgradesSingleEvent } from '../pastUpgrades'
import type { ProxyDetails } from '../types'
import { getImplementation } from './Eip1967Proxy'

// Canonical Solady ERC1967Factory deterministic deployment address.
// Only `adminOf(proxy)` can upgrade or change the admin of a proxy deployed by it.
// Non-canonical factories are intentionally ignored here so EIP1967 detection takes
// over instead of hiding an arbitrary factory behind `ignoredAddresses`.
export const CANONICAL_ERC1967_FACTORY = EthereumAddress(
  '0x0000000000006396FF2a80c067f99B3d2Ab4Df24',
)

// Exact 121-byte PUSH14 runtime proxy bytecode emitted by the canonical Solady
// ERC1967Factory (which has 6 leading zero bytes).
const CANONICAL_PROXY_BYTECODE = Bytes.fromHex(
  '0x3d3d336d6396ff2a80c067f99b3d2ab4df2414605157363d3d37363d7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc545af43d6000803e604c573d6000fd5b3d6000f35b3d3560203555604080361115604c5736038060403d373d3d355af43d6000803e604c573d6000fd',
)

export function isCanonicalErc1967FactoryProxy(bytecode: Bytes): boolean {
  return bytecode.equals(CANONICAL_PROXY_BYTECODE)
}

async function getAdminOf(
  provider: IProvider,
  factory: ChainSpecificAddress,
  proxy: ChainSpecificAddress,
): Promise<ChainSpecificAddress | undefined> {
  const rawAdmin = await provider.callMethod<EthereumAddress>(
    factory,
    'function adminOf(address proxy) view returns (address)',
    [ChainSpecificAddress.address(proxy)],
  )
  if (rawAdmin === undefined) {
    return undefined
  }
  return ChainSpecificAddress.fromLong(provider.chain, rawAdmin)
}

export async function detectErc1967FactoryProxy(
  provider: IProvider,
  address: ChainSpecificAddress,
): Promise<ProxyDetails | undefined> {
  const bytecode = await provider.getBytecode(address)
  if (!isCanonicalErc1967FactoryProxy(bytecode)) {
    return undefined
  }

  const implementation = await getImplementation(provider, address)
  if (implementation === ChainSpecificAddress.ZERO(provider.chain)) {
    return undefined
  }

  const factory = ChainSpecificAddress.fromLong(
    provider.chain,
    CANONICAL_ERC1967_FACTORY,
  )
  const admin = await getAdminOf(provider, factory, address)
  if (admin === undefined) {
    return undefined
  }

  const paddedProxy = utils.hexZeroPad(
    ChainSpecificAddress.address(address).toString().toLowerCase(),
    32,
  )
  const pastUpgrades = await getPastUpgradesSingleEvent(
    provider,
    factory,
    [
      'event Deployed(address indexed proxy, address indexed implementation, address indexed admin)',
      'event Upgraded(address indexed proxy, address indexed implementation)',
    ],
    undefined,
    [paddedProxy],
  )

  return {
    type: 'ERC1967Factory proxy',
    values: {
      $admin: admin.toString(),
      $implementation: implementation.toString(),
      $factory: factory.toString(),
      $pastUpgrades: pastUpgrades as ContractValue,
      $upgradeCount: pastUpgrades.length,
    },
  }
}
