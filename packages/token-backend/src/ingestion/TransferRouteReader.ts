import type {
  Database,
  InteropTokenRouteRecord,
  InteropTransferReadMark,
} from '@l2beat/database'
import {
  buildInteropTransferIndex,
  type InteropTransferIndex,
} from './tokenIngestionUtils'

const FULL_READ_MAX_AGE_MS = 60 * 60_000

type Routes = Map<string, InteropTokenRouteRecord>

/** Routes of every transfer up to a serial id below which none can appear. */
interface Baseline {
  routes: Routes
  mark: InteropTransferReadMark
  fullReadAtMs: number
}

/**
 * Reads the transfer routes without aggregating all retained transfers each
 * time, which takes seconds: while nothing was deleted, the routes of new
 * transfers added to the previous ones equal a full read.
 */
export class TransferRouteReader {
  private baseline: Baseline | undefined

  constructor(
    private readonly db: Database,
    private readonly nowMs: () => number,
  ) {}

  async read(): Promise<{ index: InteropTransferIndex; isFullRead: boolean }> {
    // Must come before the mark: an overlapping read can replace the baseline
    // with one ahead of this mark, whose transfers would then be added twice.
    const baseline = this.baseline
    // Must come before the routes: only then does the read below see every
    // transfer up to the mark, and a later deletion show up as a new count.
    const mark = await this.db.interopTransfer.getReadMark()
    if (!baseline || !this.canExtend(baseline, mark)) {
      return { index: await this.readAll(mark), isFullRead: true }
    }

    const added = await this.db.interopTransfer.getTokenRoutes(
      baseline.mark.settledSerialId,
    )
    const routes = mergeRoutes(baseline.routes, added)
    this.keepIfSettled(
      { routes, mark, fullReadAtMs: baseline.fullReadAtMs },
      added,
    )
    return { index: toIndex(routes), isFullRead: false }
  }

  async readFully(): Promise<InteropTransferIndex> {
    return this.readAll(await this.db.interopTransfer.getReadMark())
  }

  private async readAll(
    mark: InteropTransferReadMark,
  ): Promise<InteropTransferIndex> {
    const fullReadAtMs = this.nowMs()
    const all = await this.db.interopTransfer.getTokenRoutes()
    const routes = mergeRoutes(new Map(), all)
    this.keepIfSettled({ routes, mark, fullReadAtMs }, all)
    return toIndex(routes)
  }

  // While a writer is active, or when a transfer above the mark committed before
  // the routes were read, the routes are current but have no serial id to
  // continue from, so the previous baseline stays. Reading only up to the mark
  // instead could show half of a transaction and lead to a wrong assignment.
  private keepIfSettled(baseline: Baseline, read: InteropTokenRouteRecord[]) {
    const { settledSerialId } = baseline.mark
    if (settledSerialId === undefined) return
    const settled = BigInt(settledSerialId)
    if (read.every((route) => BigInt(route.latestSerialId) <= settled)) {
      this.baseline = baseline
    }
  }

  private canExtend(baseline: Baseline, mark: InteropTransferReadMark) {
    return (
      mark.deletedCount !== undefined &&
      mark.deletedCount === baseline.mark.deletedCount &&
      this.nowMs() - baseline.fullReadAtMs < FULL_READ_MAX_AGE_MS
    )
  }
}

function toIndex(routes: Routes): InteropTransferIndex {
  return buildInteropTransferIndex(Array.from(routes.values()))
}

function mergeRoutes(base: Routes, added: InteropTokenRouteRecord[]): Routes {
  const merged = new Map(base)
  for (const route of added) {
    const key = routeKey(route)
    const known = merged.get(key)
    merged.set(
      key,
      known
        ? {
            ...pickSample(known, route),
            transferCount: known.transferCount + route.transferCount,
            latestSerialId: route.latestSerialId,
          }
        : route,
    )
  }
  return merged
}

/** Prefers the sample `getTokenRoutes` would: with more hashes, then higher id. */
function pickSample(a: InteropTokenRouteRecord, b: InteropTokenRouteRecord) {
  const difference = countHashes(b) - countHashes(a)
  if (difference !== 0) return difference > 0 ? b : a
  return b.sampleTransferId > a.sampleTransferId ? b : a
}

function countHashes(route: InteropTokenRouteRecord): number {
  return (
    (route.sampleSrcTxHash !== undefined ? 1 : 0) +
    (route.sampleDstTxHash !== undefined ? 1 : 0)
  )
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
