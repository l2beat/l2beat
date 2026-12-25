import type { InteropTokenRouteRecord } from '@l2beat/database'
import {
  buildInteropTransferIndex,
  type InteropTransferIndex,
} from './tokenIngestionUtils'

// Serial ids are assigned on insert but become visible on commit, so a row can
// appear below the highest id already read. Re-reading this many ids (about an
// hour of transfers) picks such rows up.
const LATE_COMMIT_SERIAL_IDS = 10_000n

/**
 * A full read of the transfer routes, kept current by adding the routes of
 * newer transfers. It may still hold routes whose transfers were deleted, and
 * its counts and samples may be outdated, so it can only answer questions that
 * extra routes cannot change (see `TokenIngestionProcessor.planIfSettled`).
 */
export class KnownTransferRoutes {
  private readonly routes = new Map<string, InteropTokenRouteRecord>()
  private latestSerialId = 0n

  constructor(
    routes: InteropTokenRouteRecord[],
    readonly fullReadAtMs: number,
  ) {
    this.add(routes)
  }

  add(routes: InteropTokenRouteRecord[]) {
    for (const route of routes) {
      this.routes.set(routeKey(route), route)
      const serialId = BigInt(route.latestSerialId)
      if (serialId > this.latestSerialId) this.latestSerialId = serialId
    }
  }

  get nextReadAfterSerialId(): string {
    const serialId = this.latestSerialId - LATE_COMMIT_SERIAL_IDS
    return (serialId > 0n ? serialId : 0n).toString()
  }

  buildIndex(): InteropTransferIndex {
    return buildInteropTransferIndex(Array.from(this.routes.values()))
  }
}

function routeKey(route: InteropTokenRouteRecord): string {
  return [
    route.plugin,
    route.srcChain,
    route.srcTokenAddress,
    route.dstChain,
    route.dstTokenAddress,
    route.bridgeType,
    route.srcWasBurned,
    route.dstWasMinted,
  ].join('|')
}
