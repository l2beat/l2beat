import type { Logger } from '@l2beat/backend-tools'
import type { TvsToken } from '@l2beat/config'
import type { TokenValueRecord, TvsEscrowValueRecord } from '@l2beat/database'
import { assert, type UnixTime } from '@l2beat/shared-pure'
import { Indexer } from '../../../tools/uif/Indexer'
import { INDEXER_NAMES } from '../../../tools/uif/indexerIdentity'
import { ManagedMultiIndexer } from '../../../tools/uif/multi/ManagedMultiIndexer'
import type { ConfigurationsDiff } from '../../../tools/uif/multi/mergeConfigurations'
import type {
  Configuration,
  ManagedMultiIndexerOptions,
  TrimRemovalConfiguration,
  WipeRemovalConfiguration,
} from '../../../tools/uif/multi/types'
import type { ValueService } from '../services/ValueService'
import type { DBStorage } from '../tools/DBStorage'
import {
  createAmountConfig,
  createPriceConfigId,
  extractPricesAndAmounts,
  generateConfigurationId,
} from '../tools/extractPricesAndAmounts'
import { getSummedEscrowBalances } from '../tools/getSummedEscrowBalances'
import type { SyncOptimizer } from '../tools/SyncOptimizer'
import { touchTokenValues } from '../tools/touchTokenValues'

interface TokenValueIndexerDeps
  extends Omit<ManagedMultiIndexerOptions<TvsToken>, 'name'> {
  syncOptimizer: SyncOptimizer
  dbStorage: DBStorage
  valueService: ValueService
  project: string
  /** Also store the value of each escrow balance a token sums. */
  storeEscrowValues: boolean
  maxTimestampsToProcessAtOnce: number
}

export class TokenValueIndexer extends ManagedMultiIndexer<TvsToken> {
  constructor(
    private readonly $: TokenValueIndexerDeps,
    logger: Logger,
  ) {
    super(
      {
        ...$,
        name: INDEXER_NAMES.TVS_TOKEN_VALUE,
        tags: {
          tag: $.project,
          project: $.project,
        },
        updateRetryStrategy: Indexer.getInfiniteRetryStrategy(),
      },
      logger,
    )
  }

  override async multiUpdate(
    from: number,
    to: number,
    configurations: Configuration<TvsToken>[],
  ) {
    const tokenIds = configurations.map((c) => c.properties.id)
    const timestamps = this.$.syncOptimizer.getTimestampsToSync(
      from,
      to,
      this.$.maxTimestampsToProcessAtOnce,
    )

    if (timestamps.length === 0) {
      this.logger.info('Timestamp out of range', {
        from,
        to,
      })
      return () => Promise.resolve(to)
    }

    const { prices, amounts } = extractPricesAndAmounts(
      configurations.map((c) => c.properties),
    )

    await this.$.dbStorage.preloadPrices(
      prices.map((p) => p.id),
      timestamps,
    )
    await this.$.dbStorage.preloadAmounts(
      amounts.map((a) => a.id),
      timestamps,
    )

    const { records, escrowRecords } = await calculateTokenValueRecords(
      this.$.valueService,
      {
        projectId: this.$.project,
        tokens: configurations.map((c) => c.properties),
        storeEscrowValues: this.$.storeEscrowValues,
      },
      timestamps,
    )

    return async () => {
      const syncedUntil = timestamps[timestamps.length - 1]
      // Nothing waits for the first state to be saved, so try again if it is not
      assert(
        await touchTokenValues(this.$.db, this.$.project),
        'Indexer state not saved yet',
      )
      await this.$.db.syncMetadata.updateSyncedUntil(
        'tvs',
        tokenIds,
        syncedUntil,
      )
      await this.$.db.tvsTokenValue.upsertMany(records)
      await this.$.db.tvsEscrowValue.upsertMany(escrowRecords)
      this.logger.info('Saved token values into DB', {
        timestamps: timestamps.length,
        tokens: records.length,
      })

      return syncedUntil
    }
  }

  /**
   * Wipes and trims run in here. Touches before the first write, like a save,
   * so that an instance still running during a deploy cannot deadlock with it.
   */
  override async updateSavedConfigurations(diff: ConfigurationsDiff<TvsToken>) {
    await this.$.db.transaction(async () => {
      await touchTokenValues(this.$.db, this.$.project)
      await super.updateSavedConfigurations(diff)
    })
  }

  override async wipeData(configurations: WipeRemovalConfiguration[]) {
    const ids = configurations.map((c) => c.id)
    const deletedRecords = await this.$.db.tvsTokenValue.deleteByConfigIds(ids)
    await this.$.db.tvsEscrowValue.deleteByConfigIds(ids)
    if (deletedRecords > 0) {
      this.logger.info('Wiped records for configurations', {
        configurations: configurations.length,
        deletedRecords,
      })
    }
  }

  override async trimData(configurations: TrimRemovalConfiguration[]) {
    for (const configuration of configurations) {
      const [from, to] = configuration.range
      const deletedRecords =
        await this.$.db.tvsTokenValue.deleteByConfigInTimeRange(
          configuration.id,
          from,
          to,
        )
      await this.$.db.tvsEscrowValue.deleteByConfigInTimeRange(
        configuration.id,
        from,
        to,
      )

      if (deletedRecords > 0) {
        this.logger.info('Trimmed records for configuration', {
          id: configuration.id,
          from,
          to,
          deletedRecords,
        })
      }
    }
  }

  /**
   * Opting a token into escrow values changes its id, so the indexer wipes
   * and recomputes its history from stored amounts and prices, filling the
   * escrow values on the way.
   */
  static idToConfigurationId = (
    token: TvsToken,
    storeEscrowValues: boolean,
  ) => {
    const { amounts, prices } = extractPricesAndAmounts([token])
    const hasEscrowValues =
      storeEscrowValues && getSummedEscrowBalances(token).length > 0

    return generateConfigurationId([
      token.id,
      token.source,
      token.category,
      String(token.isAssociated),
      ...amounts.map((a) => createAmountConfig(a).id),
      ...prices.map((p) => createPriceConfigId(p.id)),
      ...(hasEscrowValues ? ['escrowValues'] : []),
    ])
  }
}

export async function calculateTokenValueRecords(
  valueService: ValueService,
  project: {
    projectId: string
    tokens: TvsToken[]
    storeEscrowValues: boolean
  },
  timestamps: UnixTime[],
): Promise<{
  records: TokenValueRecord[]
  escrowRecords: TvsEscrowValueRecord[]
}> {
  const configurationIds = new Map<string, string>(
    project.tokens.map((token) => [
      token.id,
      TokenValueIndexer.idToConfigurationId(token, project.storeEscrowValues),
    ]),
  )
  const toConfigurationId = (tokenId: string) => {
    const configurationId = configurationIds.get(tokenId)
    assert(configurationId, `${tokenId}: no token found`)
    return configurationId
  }

  const config = { projectId: project.projectId, tokens: project.tokens }
  const tvs = await valueService.calculate(config, timestamps)
  const escrowValues = project.storeEscrowValues
    ? await valueService.calculateEscrowValues(config, timestamps)
    : []

  return {
    records: tvs.map((t) => ({
      ...t,
      configurationId: toConfigurationId(t.tokenId),
    })),
    escrowRecords: escrowValues.map((e) => ({
      ...e,
      configurationId: toConfigurationId(e.tokenId),
    })),
  }
}
