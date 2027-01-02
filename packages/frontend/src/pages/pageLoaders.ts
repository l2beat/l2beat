export const pageLoaders = {
  IconPreviewPage: async () => {
    // The static condition lets both bundlers drop the page from production
    // builds; it relies on import.meta.glob, which exists only under Vite.
    if (process.env.NODE_ENV === 'development') {
      return (await import('./dev/icons/IconPreviewPage')).IconPreviewPage
    }
    throw new Error('IconPreviewPage is available only in development')
  },
  HomePage: async () => (await import('./home/HomePage')).HomePage,
  L2SummaryPage: async () =>
    (await import('./layer2s/summary/L2SummaryPage')).L2SummaryPage,
  L2RiskPage: async () =>
    (await import('./layer2s/risk/L2RiskPage')).L2RiskPage,
  L2TvsPage: async () => (await import('./layer2s/tvs/L2TvsPage')).L2TvsPage,
  L2ActivityPage: async () =>
    (await import('./layer2s/activity/L2ActivityPage')).L2ActivityPage,
  L2ComparePage: async () =>
    (await import('./layer2s/compare/L2ComparePage')).L2ComparePage,
  L2RiskDataAvailabilityPage: async () =>
    (
      await import(
        './layer2s/risk/data-availability/L2RiskDataAvailabilityPage'
      )
    ).L2RiskDataAvailabilityPage,
  L2RiskSequencingPage: async () =>
    (await import('./layer2s/risk/sequencing/L2RiskSequencingPage'))
      .L2RiskSequencingPage,
  L2LivenessPage: async () =>
    (await import('./layer2s/liveness/L2LivenessPage')).L2LivenessPage,
  L2CostsPage: async () =>
    (await import('./layer2s/costs/L2CostsPage')).L2CostsPage,
  L2ArchivedPage: async () =>
    (await import('./layer2s/archived/L2ArchivedPage')).L2ArchivedPage,
  L2ProjectPage: async () =>
    (await import('./layer2s/project/L2ProjectPage')).L2ProjectPage,
  L2ProjectTvsBreakdownPage: async () =>
    (await import('./layer2s/project/tvs-breakdown/L2ProjectTvsBreakdownPage'))
      .L2ProjectTvsBreakdownPage,
  L2RiskStateValidationPage: async () =>
    (await import('./layer2s/risk/state-validation/L2RiskStateValidationPage'))
      .L2RiskStateValidationPage,
  InteropSummaryPage: async () =>
    (await import('./interop/summary/InteropSummaryPage')).InteropSummaryPage,
  InteropNonMintingPage: async () =>
    (await import('./interop/non-minting/InteropNonMintingPage'))
      .InteropNonMintingPage,
  InteropLockAndMintPage: async () =>
    (await import('./interop/lock-and-mint/InteropLockAndMintPage'))
      .InteropLockAndMintPage,
  InteropBurnAndMintPage: async () =>
    (await import('./interop/burn-and-mint/InteropBurnAndMintPage'))
      .InteropBurnAndMintPage,
  InteropProtocolPage: async () =>
    (await import('./interop/protocol/InteropProtocolPage'))
      .InteropProtocolPage,
  InteropTokenPage: async () =>
    (await import('./interop/token/InteropTokenPage')).InteropTokenPage,
  InteropTokenFrameworksPage: async () =>
    (await import('./interop/token-frameworks/InteropTokenFrameworksPage'))
      .InteropTokenFrameworksPage,
  InteropIntentBridgesPage: async () =>
    (await import('./interop/intent-bridges/InteropIntentBridgesPage'))
      .InteropIntentBridgesPage,
  EthereumProjectPage: async () =>
    (await import('./ethereum/EthereumProjectPage')).EthereumProjectPage,
  ChainProjectPage: async () =>
    (await import('./chain/ChainProjectPage')).ChainProjectPage,
  BlobsPage: async () => (await import('./blobs/BlobsPage')).BlobsPage,
  GasFeesPage: async () => (await import('./gas-fees/GasFeesPage')).GasFeesPage,
  OverpayPage: async () =>
    (await import('./gas-fees/overpay/OverpayPage')).OverpayPage,
  PrivacySummaryPage: async () =>
    (await import('./privacy/summary/PrivacySummaryPage')).PrivacySummaryPage,
  Bn254FlowsPage: async () =>
    (await import('./privacy/bn254-flows/Bn254FlowsPage')).Bn254FlowsPage,
  PrivacyArchivedPage: async () =>
    (await import('./privacy/archived/PrivacyArchivedPage'))
      .PrivacyArchivedPage,
  PrivacyProjectPage: async () =>
    (await import('./privacy/project/PrivacyProjectPage')).PrivacyProjectPage,
  TokensPage: async () => (await import('./tokens/TokensPage')).TokensPage,
  AuditsSummaryPage: async () =>
    (await import('./audits/summary/AuditsSummaryPage')).AuditsSummaryPage,
  AuditsProjectPage: async () =>
    (await import('./audits/project/AuditsProjectPage')).AuditsProjectPage,
  LiquidStakingPage: async () =>
    (await import('./defi/liquid-staking/LiquidStakingPage')).LiquidStakingPage,
  DefiProjectPage: async () =>
    (await import('./defi/project/DefiProjectPage')).DefiProjectPage,
  OssificationPage: async () =>
    (await import('./ossification/OssificationPage')).OssificationPage,
  ZkCatalogPage: async () =>
    (await import('./zk-catalog/v2/ZkCatalogPage')).ZkCatalogPage,
  ZkCatalogProjectPage: async () =>
    (await import('./zk-catalog/v2/project/ZkCatalogProjectPage'))
      .ZkCatalogProjectPage,
  GovernancePage: async () =>
    (await import('./governance/GovernancePage')).GovernancePage,
  NativeRollupsPage: async () =>
    (await import('./native-rollups/NativeRollupsPage')).NativeRollupsPage,
  PqaiPage: async () => (await import('./pqai/PqaiPage')).PqaiPage,
  FrameTransactionsPage: async () =>
    (await import('./pqai/frame-transactions/FrameTransactionsPage'))
      .FrameTransactionsPage,
  LeanSphincsPage: async () =>
    (await import('./pqai/leansphincs/LeanSphincsPage')).LeanSphincsPage,
  EthereumConnectPage: async () =>
    (await import('./governance/ethereum-connect/EthereumConnectPage'))
      .EthereumConnectPage,
  PublicationPage: async () =>
    (await import('./publications/PublicationPage')).PublicationPage,
  FaqPage: async () => (await import('./faq/FaqPage')).FaqPage,
  GardenPage: async () => (await import('./garden/GardenPage')).GardenPage,
  SubmitProtocolPage: async () =>
    (await import('./garden/submit/SubmitProtocolPage')).SubmitProtocolPage,
  IntegrateCropsPage: async () =>
    (await import('./garden/integrate/IntegrateCropsPage')).IntegrateCropsPage,
  GlossaryPage: async () =>
    (await import('./glossary/GlossaryPage')).GlossaryPage,
  AboutUsPage: async () => (await import('./about/AboutUsPage')).AboutUsPage,
  BrandKitPage: async () =>
    (await import('./brand-kit/BrandKitPage')).BrandKitPage,
  ChangelogPage: async () =>
    (await import('./changelog/ChangelogPage')).ChangelogPage,
  DonatePage: async () => (await import('./donate/DonatePage')).DonatePage,
  MultisigReportPage: async () =>
    (await import('./multisig-report/MultisigReportPage')).MultisigReportPage,
  MandatePage: async () => (await import('./mandate/MandatePage')).MandatePage,
  ApiMigrationPage: async () =>
    (await import('./api-migration/ApiMigrationPage')).ApiMigrationPage,
  NewNamePage: async () => (await import('./new-name/NewNamePage')).NewNamePage,
  TermsOfServicePage: async () =>
    (await import('./terms-of-service/TermsOfServicePage')).TermsOfServicePage,
  NotFoundPage: async () =>
    (await import('./not-found/NotFoundPage')).NotFoundPage,
  PrivacyMethodologyPage: async () =>
    (await import('./privacy/methodology/PrivacyMethodologyPage'))
      .PrivacyMethodologyPage,
  StagesPage: async () => (await import('./stages/StagesPage')).StagesPage,
  MonthlyUpdatePage: async () =>
    (await import('./publications/monthly-updates/MonthlyUpdatePage'))
      .MonthlyUpdatePage,
  RidingThePrivateLinePage: async () =>
    (
      await import(
        './publications/riding-the-private-line/RidingThePrivateLinePage'
      )
    ).RidingThePrivateLinePage,
  PublicationsPage: async () =>
    (await import('./publications/PublicationsPage')).PublicationsPage,
}

export async function getPage<K extends keyof typeof pageLoaders>(
  page: K,
): Promise<Awaited<ReturnType<(typeof pageLoaders)[K]>>> {
  const loadPage = pageLoaders[page] as () => Promise<
    Awaited<ReturnType<(typeof pageLoaders)[K]>>
  >

  return await loadPage()
}
