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
export const CANONICAL_ERC1967_FACTORY = EthereumAddress(
  '0x0000000000006396FF2a80c067f99B3d2Ab4Df24',
)

// Solady ERC1967Factory runtime proxy layout:
// 3d3d33 (PUSH1..PUSH20 <factory>) 14 60<adminDest> 57 ...
// Standard deployments emit PUSH14 (0x6d, 121 bytes) when the factory has >= 6
// leading zero bytes, and PUSH20 (0x73, 127 bytes) otherwise.
const LEADING_PREFIX = Bytes.fromHex('0x3d3d33')
const PUSH1_OPCODE = 0x60
const PUSH20_OPCODE = 0x73
const FIXED_BYTES_WITHOUT_FACTORY = 107

export function parseErc1967FactoryAddress(
  bytecode: Bytes,
): EthereumAddress | undefined {
  if (bytecode.length < FIXED_BYTES_WITHOUT_FACTORY + 1) {
    return undefined
  }
  if (!bytecode.slice(0, LEADING_PREFIX.length).equals(LEADING_PREFIX)) {
    return undefined
  }

  const pushOpcode = bytecode.get(3)
  if (pushOpcode < PUSH1_OPCODE || pushOpcode > PUSH20_OPCODE) {
    return undefined
  }

  const addrLen = pushOpcode - (PUSH1_OPCODE - 1)
  if (bytecode.length !== FIXED_BYTES_WITHOUT_FACTORY + addrLen) {
    return undefined
  }

  const retDest = (0x3e + addrLen).toString(16).padStart(2, '0')
  const adminDest = (0x43 + addrLen).toString(16).padStart(2, '0')
  const expectedTail = Bytes.fromHex(
    '0x1460' +
      adminDest +
      '57363d3d37363d7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc545af43d6000803e60' +
      retDest +
      '573d6000fd5b3d6000f35b3d356020355560408036111560' +
      retDest +
      '5736038060403d373d3d355af43d6000803e60' +
      retDest +
      '573d6000fd',
  )

  const actualTail = bytecode.slice(4 + addrLen, bytecode.length)
  if (!actualTail.equals(expectedTail)) {
    return undefined
  }

  const rawAddrHex = bytecode
    .slice(4, 4 + addrLen)
    .toString()
    .slice(2)
    .padStart(40, '0')
  return EthereumAddress(`0x${rawAddrHex}`)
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
  const rawFactory = parseErc1967FactoryAddress(bytecode)
  if (rawFactory === undefined) {
    return undefined
  }

  const implementation = await getImplementation(provider, address)
  if (implementation === ChainSpecificAddress.ZERO(provider.chain)) {
    return undefined
  }

  const factory = ChainSpecificAddress.fromLong(provider.chain, rawFactory)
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
