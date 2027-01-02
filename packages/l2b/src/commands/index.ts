import { AddShape } from './AddShape'
import { Analyze } from './Analyze'
import { AuditCoverage } from './AuditCoverage'
import { BlobSenders } from './BlobSenders'
import { CheckRpc } from './CheckRpc'
import { ClientDrift } from './ClientDrift'
import { Colorize } from './Colorize'
import { CountUserOperations } from './CountUserOperations'
import { DeploymentTimestamp } from './DeploymentTimestamp'
import { Discover } from './Discover'
import { DownloadAllShapes, DownloadShapes } from './DownloadShapes'
import { Events } from './Events'
import { FetchAgglayer } from './FetchAggLayer'
import { FetchDiscoveryCache } from './FetchDiscoveryCache'
import { FetchFlatSources } from './FetchFlatSources'
import { FetchZkStack } from './FetchZkStack'
import { FindUnusedShapes } from './FindUnusedShapes'
import { Flatten } from './Flatten'
import { FlattenerValidator } from './FlattenerValidator'
import { FormatClingo } from './FormatClingo'
import { GenerateEntrypoints } from './GenerateEntrypoints'
import { GetConfig } from './GetConfig'
import { GetStakeDistrib } from './GetStakeDistrib'
import { GetTokenMinters } from './GetTokenMinters'
import { Init } from './Init'
import { InitTemplate } from './InitTemplate'
import { Inspect } from './Inspect'
import { Leaks } from './Leaks'
import { MatchFlat } from './MatchFlat'
import { Minters } from './Minters'
import { ModelPermissions } from './ModelPermissions'
import { OPConfigs } from './OPConfigs'
import { Ossification } from './Ossification'
import { PostQuantum } from './PostQuantum'
import { Precompiles } from './Precompiles'
import { DetectProxy } from './Proxy'
import { RefreshDiscovery } from './RefreshDiscovery'
import { RegenerateShapeHashes } from './RegenerateShapeHashes'
import { ScanKintoAm } from './ScanKintoAm'
import { ShowPermissions } from './ShowPermissions'
import { StarknetAccessControl } from './StarknetAccessControl'
import { StarknetProgramHashes } from './StarknetProgramHashes'
import { TVL } from './TVL'
import { UI } from './UI'
import { Watch } from './Watch'
import { Why } from './Why'
import { Xref } from './Xref'
import { ZkGovProposal } from './ZkGovProposal'

export function getSubcommands() {
  return [
    AddShape,
    Analyze,
    AuditCoverage,
    BlobSenders,
    CheckRpc,
    ClientDrift,
    Colorize,
    CountUserOperations,
    DeploymentTimestamp,
    DetectProxy,
    Discover,
    DownloadAllShapes,
    DownloadShapes,
    Events,
    FetchAgglayer,
    FetchDiscoveryCache,
    FetchFlatSources,
    FetchZkStack,
    FindUnusedShapes,
    Flatten,
    FlattenerValidator,
    FormatClingo,
    GenerateEntrypoints,
    GetConfig,
    GetStakeDistrib,
    GetTokenMinters,
    Init,
    InitTemplate,
    Inspect,
    Leaks,
    MatchFlat,
    Minters,
    ModelPermissions,
    Ossification,
    PostQuantum,
    Precompiles,
    OPConfigs,
    RefreshDiscovery,
    RegenerateShapeHashes,
    ScanKintoAm,
    ShowPermissions,
    StarknetAccessControl,
    StarknetProgramHashes,
    TVL,
    UI,
    Watch,
    Why,
    Xref,
    ZkGovProposal,
  ]
}
