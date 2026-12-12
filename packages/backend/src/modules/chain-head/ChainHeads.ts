import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import type { IRpcClient } from '@l2beat/shared'
import { assert } from '@l2beat/shared-pure'
import { ChainTargetIndexer } from './ChainTargetIndexer'

export class ChainHeads {
  private readonly targets = new Map<string, ChainTargetIndexer>()

  constructor(
    private readonly db: Database,
    private readonly logger: Logger,
  ) {}

  get(rpc: IRpcClient) {
    let target = this.targets.get(rpc.chain)
    if (!target) {
      target = new ChainTargetIndexer(rpc, this.db, this.logger)
      this.targets.set(rpc.chain, target)
    }
    assert(target.rpc === rpc, 'Incompatible live RPCs on the same chain')
    return target
  }

  async start() {
    await Promise.all(
      [...this.targets.values()].map((target) => target.start()),
    )
  }
}
