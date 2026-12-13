import type { StructureEntry } from '../output/types'
import { get$Admins } from '../utils/extractors'

const NON_PROXY_TYPES = new Set([
  'immutable',
  'EIP1167 proxy',
  'EOA',
  'EIP7702 EOA',
  'gnosis safe',
  'gnosis safe zodiac module',
])

/**
 * Proxy detectors whose `$admin` is read directly from a dedicated proxy-admin
 * storage or governance slot rather than an `owner()` heuristic fallback.
 *
 * `Beacon proxy` is deliberately excluded because `detectBeaconProxy` falls
 * back to `beacon.owner()` and substitutes `0x0` when the call reverts.
 */
const VERIFIED_ADMIN_SLOT_PROXIES = new Set([
  'resolved delegate proxy',
  'Arbitrum proxy',
  'new Arbitrum proxy',
  'ZeppelinOS proxy',
  'Polygon proxy',
  'Polygon Extension proxy',
  'Eternal Storage proxy',
  'StarkWare proxy',
  'StarkWare diamond',
  'UpgradeGatekeeper proxy',
  'zkLighter proxy',
  'ZkLink proxy',
  'Railgun proxy',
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
 * Single source of truth mapping a detected proxy's `$admin` /
 * `$adminProvenance` / `$immutable` values to general upgrade authority.
 *
 * Any detected proxy without `$immutable: true` and without a verified admin
 * slot fails closed to `{ kind: 'unverified' }` so it is never falsely proved
 * `dead`.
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

  if (entry.proxyType === 'EIP1967 proxy') {
    const provenance = entry.values?.['$adminProvenance']
    if (provenance === 'slot' && admins.length > 0) {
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
