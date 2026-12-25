import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { TimeLoop } from '../../../../tools/TimeLoop'
import type { InteropEventStore } from '../capture/InteropEventStore'
import type {
  InteropEventSyncer,
  ResyncablePluginCluster,
} from './InteropEventSyncer'

export class InteropDataCleaner extends TimeLoop {
  constructor(
    private readonly cluster: ResyncablePluginCluster,
    private readonly syncers: InteropEventSyncer[],
    private readonly store: InteropEventStore,
    private readonly db: Database,
    protected logger: Logger,
    intervalMs = 10000,
  ) {
    super({ intervalMs })
    this.logger = logger.for(this)
  }

  async run() {
    // Syncers wait only when there is a wipe to do, so usually there is nothing
    // to ask the database for.
    if (this.syncers.length === 0 || !this.areAllWaitingForWipe()) {
      return
    }

    const syncStates = await this.db.interopPluginSyncState.findByPluginName(
      this.cluster.name,
    )
    if (syncStates.length === 0) {
      return
    }

    const statesByChain = new Map(
      syncStates.map((state) => [state.chain, state]),
    )

    const allWipeRequired = this.syncers.every(
      (syncer) => statesByChain.get(syncer.chain)?.wipeRequired === true,
    )

    // Asked again, because a syncer may have moved on during the query above.
    if (!this.areAllWaitingForWipe() || !allWipeRequired) {
      return
    }

    const isRestartFromNow = this.syncers.every(
      (syncer) => statesByChain.get(syncer.chain)?.resyncRequestedFrom === null,
    )

    await this.db.transaction(async () => {
      await this.wipeClusterData()
      if (isRestartFromNow) {
        await this.db.interopPluginSyncedRange.deleteByPluginName(
          this.cluster.name,
        )
      }
      await this.db.interopPluginSyncState.updateByPluginName(
        this.cluster.name,
        {
          wipeRequired: false,
        },
      )
    })

    this.logger.info(
      isRestartFromNow
        ? 'Cluster data wiped for restart from now'
        : 'Cluster data wiped for resync',
      { pluginName: this.cluster.name },
    )
  }

  private areAllWaitingForWipe(): boolean {
    return this.syncers.every((syncer) => syncer.waitingForWipe)
  }

  private async wipeClusterData() {
    for (const plugin of this.cluster.plugins) {
      await this.db.interopMessage.deleteForPlugin(plugin.name)
      await this.db.interopTransfer.deleteForPlugin(plugin.name)
      await this.store.deleteAllForPlugin(plugin.name)
    }
  }
}
