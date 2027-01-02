import { DatabaseClient, type DatabaseConfig } from './kysely'
import { ActivityRepository } from './repositories/ActivityRepository'
import { AggregatedInteropDeployedTokenRepository } from './repositories/AggregatedInteropDeployedTokenRepository'
import { AggregatedInteropTokenRepository } from './repositories/AggregatedInteropTokenRepository'
import { AggregatedInteropTokensPairRepository } from './repositories/AggregatedInteropTokensPairRepository'
import { AggregatedInteropTransferRepository } from './repositories/AggregatedInteropTransferRepository'
import { AggregatedL2CostRepository } from './repositories/AggregatedL2CostRepository'
import { AggregatedLivenessRepository } from './repositories/AggregatedLivenessRepository'
import { AnomaliesRepository } from './repositories/AnomaliesRepository'
import { AnomalyStatsRepository } from './repositories/AnomalyStatsRepository'
import { AppStateRepository } from './repositories/AppStateRepository'
import { BlobFeeHourlyRepository } from './repositories/BlobFeeHourlyRepository'
import { BlobFeeRepository } from './repositories/BlobFeeRepository'
import { BlobsRepository } from './repositories/BlobsRepository'
import { CountedUopsRepository } from './repositories/CountedUopsRepository'
import { CropAttestationRepository } from './repositories/CropAttestationRepository'
import { CurrentPriceRepository } from './repositories/CurrentPriceRepository'
import { CurveVerifyingTxsDailyRepository } from './repositories/CurveVerifyingTxsDailyRepository'
import { DaBeatStatsRepository } from './repositories/DaBeatStatsRepository'
import { DataAvailabilityRepository } from './repositories/DataAvailabilityRepository'
import { DefiTvlRepository } from './repositories/DefiTvlRepository'
import { DiscoveryCacheRepository } from './repositories/DiscoveryCacheRepository'
import { EthereumStakingCompaniesDailyRepository } from './repositories/EthereumStakingCompaniesDailyRepository'
import { EthereumStakingCompaniesHistoryRepository } from './repositories/EthereumStakingCompaniesHistoryRepository'
import { EthereumStakingDailyRepository } from './repositories/EthereumStakingDailyRepository'
import { EthereumSupplyDailyRepository } from './repositories/EthereumSupplyDailyRepository'
import { FlatSourcesRepository } from './repositories/FlatSourcesRepository'
import { GasFeesDailyRepository } from './repositories/GasFeesDailyRepository'
import { GasFeesLiveTipsRepository } from './repositories/GasFeesLiveTipsRepository'
import { GasFeesMempoolRepository } from './repositories/GasFeesMempoolRepository'
import { GasFeesTipHourlyRepository } from './repositories/GasFeesTipHourlyRepository'
import { GasFeesTipPayersDailyRepository } from './repositories/GasFeesTipPayersDailyRepository'
import { GasFeesWalletTipRepository } from './repositories/GasFeesWalletTipRepository'
import { HourlyActivityRepository } from './repositories/HourlyActivityRepository'
import { IndexerConfigurationRepository } from './repositories/IndexerConfigurationRepository'
import { IndexerStateRepository } from './repositories/IndexerStateRepository'
import { InteropAggregateStatusRepository } from './repositories/InteropAggregateStatusRepository'
import { InteropConfigRepository } from './repositories/InteropConfigRepository'
import { InteropEventRepository } from './repositories/InteropEventRepository'
import { InteropMessageRepository } from './repositories/InteropMessageRepository'
import { InteropPluginSyncedRangeRepository } from './repositories/InteropPluginSyncedRangeRepository'
import { InteropPluginSyncStateRepository } from './repositories/InteropPluginSyncStateRepository'
import { InteropRecentPricesRepository } from './repositories/InteropRecentPricesRepository'
import { InteropTransferRepository } from './repositories/InteropTransferRepository'
import { L2CostPriceRepository } from './repositories/L2CostPriceRepository'
import { L2CostRepository } from './repositories/L2CostRepository'
import { LiquidStakingSnapshotRepository } from './repositories/LiquidStakingSnapshotRepository'
import { LiveActivityBlockRepository } from './repositories/LiveActivityBlockRepository'
import { LiveBlobBatchRepository } from './repositories/LiveBlobBatchRepository'
import { LiveBlockRepository } from './repositories/LiveBlockRepository'
import { LivenessRepository } from './repositories/LivenessRepository'
import { NotificationsRepository } from './repositories/NotificationsRepository'
import { PrivacyAnonymitySetEventRepository } from './repositories/PrivacyAnonymitySetEventRepository'
import { PrivacyApprovedListUpdateRepository } from './repositories/PrivacyApprovedListUpdateRepository'
import { PrivacyBlockTimestampRepository } from './repositories/PrivacyBlockTimestampRepository'
import { PrivacyFlowEventRepository } from './repositories/PrivacyFlowEventRepository'
import { PrivacyPriceRepository } from './repositories/PrivacyPriceRepository'
import { PrivacyRelayerActivityRepository } from './repositories/PrivacyRelayerActivityRepository'
import { PrivacyRelayerSampleRepository } from './repositories/PrivacyRelayerSampleRepository'
import { RealTimeAnomaliesRepository } from './repositories/RealTimeAnomaliesRepository'
import { RealTimeLivenessRepository } from './repositories/RealTimeLivenessRepository'
import { SyncMetadataRepository } from './repositories/SyncMetadataRepository'
import { TokenFactInputRepository } from './repositories/TokenFactInputRepository'
import { TokenMetadataRepository } from './repositories/TokenMetadataRepository'
import { TokenValueRepository } from './repositories/TokenValueRepository'
import { TvsAmountRepository } from './repositories/TvsAmountRepository'
import { TvsBlockTimestampRepository } from './repositories/TvsBlockTimestampRepository'
import { TvsEscrowValueRepository } from './repositories/TvsEscrowValueRepository'
import { TvsPriceRepository } from './repositories/TvsPriceRepository'
import { UnreadUopsRepository } from './repositories/UnreadUopsRepository'
import { UopsBackfillCheckpointRepository } from './repositories/UopsBackfillCheckpointRepository'
import { UopsGapRepository } from './repositories/UopsGapRepository'
import { UpdateDiffRepository } from './repositories/UpdateDiffRepository'
import { UpdateMessageRepository } from './repositories/UpdateMessageRepository'
import { UpdateMonitorRepository } from './repositories/UpdateMonitorRepository'
import { UpdateNotifierRepository } from './repositories/UpdateNotifierRepository'
import { WatchMonitorRepository } from './repositories/WatchMonitorRepository'
import { getDatabaseStats } from './utils/getDatabaseStats'

export type Database = ReturnType<typeof createDatabase>
export function createDatabase(
  config: DatabaseConfig & { connectionString: string },
) {
  const db = new DatabaseClient({ ...config })

  return {
    transaction: db.transaction.bind(db),
    close: db.close.bind(db),
    url: config.connectionString,

    // #region Activity
    activity: new ActivityRepository(db),
    hourlyActivity: new HourlyActivityRepository(db),
    liveActivityBlock: new LiveActivityBlockRepository(db),
    unreadUops: new UnreadUopsRepository(db),
    countedUops: new CountedUopsRepository(db),
    uopsBackfillCheckpoint: new UopsBackfillCheckpointRepository(db),
    uopsGaps: new UopsGapRepository(db),
    // #endregion

    // #region Interop
    interopConfig: new InteropConfigRepository(db),
    interopEvent: new InteropEventRepository(db),
    interopMessage: new InteropMessageRepository(db),
    interopTransfer: new InteropTransferRepository(db),
    aggregatedInteropTransfer: new AggregatedInteropTransferRepository(db),
    interopAggregateStatus: new InteropAggregateStatusRepository(db),
    aggregatedInteropToken: new AggregatedInteropTokenRepository(db),
    aggregatedInteropDeployedToken:
      new AggregatedInteropDeployedTokenRepository(db),
    aggregatedInteropTokensPair: new AggregatedInteropTokensPairRepository(db),
    interopRecentPrices: new InteropRecentPricesRepository(db),
    interopPluginSyncState: new InteropPluginSyncStateRepository(db),
    interopPluginSyncedRange: new InteropPluginSyncedRangeRepository(db),
    // #endregion

    // #region DA BEAT
    currentPrice: new CurrentPriceRepository(db),
    daBeatStats: new DaBeatStatsRepository(db),
    dataAvailability: new DataAvailabilityRepository(db),
    blobs: new BlobsRepository(db),
    blobFee: new BlobFeeRepository(db),
    blobFeeHourly: new BlobFeeHourlyRepository(db),
    liveBlock: new LiveBlockRepository(db),
    liveBlobBatch: new LiveBlobBatchRepository(db),
    // #endregion

    // #region Discovery
    discoveryCache: new DiscoveryCacheRepository(db),
    updateDiff: new UpdateDiffRepository(db),
    updateMonitor: new UpdateMonitorRepository(db),
    updateNotifier: new UpdateNotifierRepository(db),
    updateMessage: new UpdateMessageRepository(db),
    flatSources: new FlatSourcesRepository(db),
    watchMonitor: new WatchMonitorRepository(db),
    // #endregion

    // #region CROPS
    cropAttestation: new CropAttestationRepository(db),
    // #endregion

    // #region DeFi
    defiTvl: new DefiTvlRepository(db),
    liquidStakingSnapshot: new LiquidStakingSnapshotRepository(db),
    ethereumStakingDaily: new EthereumStakingDailyRepository(db),
    ethereumStakingCompaniesDaily: new EthereumStakingCompaniesDailyRepository(
      db,
    ),
    ethereumStakingCompaniesHistory:
      new EthereumStakingCompaniesHistoryRepository(db),
    ethereumSupplyDaily: new EthereumSupplyDailyRepository(db),
    // #endregion

    // #region Gas fees
    gasFeesDaily: new GasFeesDailyRepository(db),
    gasFeesTipHourly: new GasFeesTipHourlyRepository(db),
    gasFeesLiveTips: new GasFeesLiveTipsRepository(db),
    gasFeesWalletTip: new GasFeesWalletTipRepository(db),
    gasFeesMempool: new GasFeesMempoolRepository(db),
    gasFeesTipPayersDaily: new GasFeesTipPayersDailyRepository(db),
    // #endregion

    // #region Post-quantum
    curveVerifyingTxsDaily: new CurveVerifyingTxsDailyRepository(db),
    // #endregion

    // #region UIF
    indexerConfiguration: new IndexerConfigurationRepository(db),
    indexerState: new IndexerStateRepository(db),
    // #endregion

    // #region Other
    aggregatedL2Cost: new AggregatedL2CostRepository(db),
    aggregatedLiveness: new AggregatedLivenessRepository(db),
    anomalies: new AnomaliesRepository(db),
    realTimeAnomalies: new RealTimeAnomaliesRepository(db),
    anomalyStats: new AnomalyStatsRepository(db),
    l2Cost: new L2CostRepository(db),
    l2CostPrice: new L2CostPriceRepository(db),
    liveness: new LivenessRepository(db),
    realTimeLiveness: new RealTimeLivenessRepository(db),
    syncMetadata: new SyncMetadataRepository(db),
    notifications: new NotificationsRepository(db),
    appState: new AppStateRepository(db),
    // #endregion

    // #region Privacy
    privacyAnonymitySetEvent: new PrivacyAnonymitySetEventRepository(db),
    privacyApprovedListUpdate: new PrivacyApprovedListUpdateRepository(db),
    privacyBlockTimestamp: new PrivacyBlockTimestampRepository(db),
    privacyFlowEvent: new PrivacyFlowEventRepository(db),
    privacyPrice: new PrivacyPriceRepository(db),
    privacyRelayerActivity: new PrivacyRelayerActivityRepository(db),
    privacyRelayerSample: new PrivacyRelayerSampleRepository(db),
    // #endregion

    // #region Token Knowledge
    tokenFactInput: new TokenFactInputRepository(db),
    // #endregion

    // #region Tvs
    tvsPrice: new TvsPriceRepository(db),
    tvsAmount: new TvsAmountRepository(db),
    tvsEscrowValue: new TvsEscrowValueRepository(db),
    tvsBlockTimestamp: new TvsBlockTimestampRepository(db),
    tvsTokenValue: new TokenValueRepository(db),
    tvsTokenMetadata: new TokenMetadataRepository(db),
    // #endregion

    // #region
    stats: () => getDatabaseStats(db),
    // #endregion
  }
}
