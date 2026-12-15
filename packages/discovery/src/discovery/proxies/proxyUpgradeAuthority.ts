import { ChainSpecificAddress } from '@l2beat/shared-pure'
import type { StructureEntry } from '../output/types'
import { get$Admins, get$Factories } from '../utils/extractors'
import { CANONICAL_ERC1967_FACTORY } from './auto/Erc1967FactoryProxy'

const NON_PROXY_TYPES = new Set([
  'immutable',
  'EIP1167 proxy',
  'EOA',
  'EIP7702 EOA',
  'gnosis safe zodiac module',
])

/**
 * Proxy detectors whose `$admin` is read directly from a dedicated proxy-admin
 * storage or governance slot rather than an `owner()` heuristic fallback.
 *
 * `Beacon proxy`, `ZkLink proxy`, and `new Arbitrum proxy` are excluded
 * because their detectors can fall back to `owner()` / `getOwner()` without
 * admin-slot provenance. `EIP1967 proxy` and `Railgun proxy` emit
 * `$adminProvenance` and are verified only when `$adminProvenance === 'slot'`.
 */
const VERIFIED_ADMIN_SLOT_PROXIES = new Set([
  'resolved delegate proxy',
  'Arbitrum proxy',
  'ZeppelinOS proxy',
  'Polygon proxy',
  'Polygon Extension proxy',
  'Eternal Storage proxy',
  'StarkWare proxy',
  'StarkWare diamond',
  'UpgradeGatekeeper proxy',
  'zkLighter proxy',
  'LightLink proxy',
])

export function isDetectedProxyType(proxyType: string | undefined): boolean {
  return proxyType !== undefined && !NON_PROXY_TYPES.has(proxyType)
}

export type ProxyAdminAuthority =
  | { kind: 'verified'; admins: ReturnType<typeof get$Admins> }
  | { kind: 'unverified' }
  | { kind: 'none' }

/**
 * Maps a detected proxy's `$admin`, `$adminProvenance`, and `$immutable`
 * values to general upgrade authority.
 *
 * Any detected proxy without `$immutable: true` and without a verified admin
 * slot resolves to `{ kind: 'unverified' }` so it is never falsely proved
 * non-upgradeable.
 */
export function getProxyAdminUpgradeAuthority(
  entry: StructureEntry,
): ProxyAdminAuthority {
  if (!isDetectedProxyType(entry.proxyType)) {
    return { kind: 'none' }
  }
  if (entry.values?.['$immutable'] === true) {
    return { kind: 'none' }
  }

  const admins = get$Admins(entry.values)

  if (
    entry.proxyType === 'EIP1967 proxy' ||
    entry.proxyType === 'Railgun proxy'
  ) {
    const provenance = entry.values?.['$adminProvenance']
    if (provenance === 'slot' && admins.length > 0) {
      return { kind: 'verified', admins }
    }
    return { kind: 'unverified' }
  }

  if (entry.proxyType === 'ERC1967Factory proxy') {
    const factories = get$Factories(entry.values)
    const isCanonicalFactory =
      factories.length === 1 &&
      factories[0] !== undefined &&
      ChainSpecificAddress.address(factories[0]) === CANONICAL_ERC1967_FACTORY
    if (isCanonicalFactory && admins.length > 0) {
      return { kind: 'verified', admins }
    }
    return { kind: 'unverified' }
  }

  if (
    entry.proxyType !== undefined &&
    VERIFIED_ADMIN_SLOT_PROXIES.has(entry.proxyType) &&
    admins.length > 0
  ) {
    return { kind: 'verified', admins }
  }

  return { kind: 'unverified' }
}
