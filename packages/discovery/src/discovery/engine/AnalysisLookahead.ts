import { assert, ChainSpecificAddress } from '@l2beat/shared-pure'
import type { Analysis } from '../analysis/AddressAnalyzer'
import type { StructureConfig } from '../config/StructureConfig'
import { makeEntryStructureConfig } from '../config/structureUtils'

export type AnalyzeAddress = (
  address: ChainSpecificAddress,
  templates: Set<string>,
) => Promise<Analysis>

/**
 * Analyzes addresses before their level reaches them. A level of discovery
 * waits for its slowest address, and most of that wait is the network: the
 * relatives of an address analyzed early would otherwise sit idle until
 * the whole level is done. Here they start as soon as their referrer is
 * analyzed, and their relatives as soon as they are, and so on.
 *
 * The engine still decides, level by level, what it analyzes and with which
 * templates; it only takes an analysis made ahead when it asks for the same
 * address with the same templates, in the same order. An analysis depends on
 * nothing else: every one in a discovery reads the same block, and
 * templates do not change while it runs (the engine uses no lookahead when
 * something writes them between levels). So the result is the one the
 * engine would have made itself.
 *
 * An analysis made ahead that fails is forgotten, and the engine makes its
 * own: a failure the engine never asks about must not fail discovery, and
 * one it asks about it reports itself.
 */
export class AnalysisLookahead {
  private readonly started = new Map<string, Promise<Analysis | undefined>>()
  private readonly addressesAhead = new Set<string>()

  constructor(
    private readonly config: StructureConfig,
    private readonly analyze: AnalyzeAddress,
  ) {}

  /** The analysis the engine asked for at its level. */
  async analysisOf(
    address: ChainSpecificAddress,
    templates: Set<string>,
  ): Promise<Analysis> {
    const key = analysisKey(address, templates)
    const ahead = await this.started.get(key)
    if (ahead !== undefined) {
      assert(ahead.address === address, 'Analysis of another address')
      return ahead
    }
    const analysis = this.analyze(address, templates)
    this.started.set(key, forgetFailure(analysis))
    return analysis
  }

  /**
   * Starts analyzing the relatives of `analysis`, which the engine would
   * reach at `depth`, unless the engine would skip them there.
   */
  followAhead(analysis: Analysis, depth: number): void {
    if (analysis.type !== 'Contract') {
      return
    }
    if (depth > this.config.maxDepth) {
      return
    }
    for (const [relative, templates] of Object.entries(analysis.relatives)) {
      const address = ChainSpecificAddress(relative)
      const key = analysisKey(address, templates)
      if (this.started.has(key)) {
        continue
      }
      if (this.addressesAhead.size >= this.config.maxAddresses) {
        return
      }
      if (this.engineSkips(address)) {
        continue
      }
      this.addressesAhead.add(relative)
      const ahead = forgetFailure(this.analyze(address, templates))
      this.started.set(key, ahead)
      void ahead.then((result) => {
        if (result !== undefined) {
          this.followAhead(result, depth + 1)
        }
      })
    }
  }

  private engineSkips(address: ChainSpecificAddress): boolean {
    const entrypoint = this.config.entrypoints?.[address]
    if (entrypoint !== undefined && entrypoint.project !== this.config.name) {
      return true
    }
    return (
      makeEntryStructureConfig(this.config, address).ignoreDiscovery === true
    )
  }
}

/**
 * The analyzer extends the first suggested template only, so the order of
 * the templates is part of the key.
 */
function analysisKey(
  address: ChainSpecificAddress,
  templates: Set<string>,
): string {
  return JSON.stringify([address, ...templates])
}

function forgetFailure(
  analysis: Promise<Analysis>,
): Promise<Analysis | undefined> {
  return analysis.catch(() => undefined)
}
