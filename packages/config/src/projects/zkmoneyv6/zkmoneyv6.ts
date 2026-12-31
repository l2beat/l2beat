import type { ContractValue } from '@l2beat/discovery'
import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  formatSeconds,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { utils } from 'ethers'
import { PRIVACY_ANONYMITY_SET_MINIMUM_AMOUNTS } from '../../common/privacyAnonymitySets'
import { PRIVACY_ATTRIBUTES } from '../../common/privacyAttributes'
import { PRIVACY_CATEGORIES } from '../../common/privacyCategories'
import {
  definePrivacyExitWindow,
  PRIVACY_EXIT_WINDOW,
  PRIVACY_REPRODUCIBILITY,
} from '../../common/privacySummaryValues'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import { generateDiscoveryDrivenContracts } from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import { getTokenByAddress } from '../../tokens/getTokenByAddress'
import type {
  BaseProject,
  ProjectPrivacyOnchainRelayerSource,
  ProjectPrivacyToken,
  ZkMoneyDepositParams,
  ZkMoneyFundingParams,
  ZkMoneySipaFactory,
  ZkMoneyWithdrawalRelayerParams,
} from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import { zkMoneyV6Adversaries } from './adversaries'
import { zkMoneyV6Compliance } from './compliance'
import { zkMoneyV6RiskSummary } from './riskSummary'

const discovery = new ProjectDiscovery('zkmoneyv6')

// Portal events measure credited deposits and payouts, excluding prover tips.
// ERC-20 transfers would also count direct donations.
const DEPOSIT_EVENT =
  '0x8154af7b1b360f500640de68c82af19c52c4ad4189d7a7c7a41506e19a1fdd6c'
const WITHDRAWAL_EVENT =
  '0x0ef2e2e9f18042ca214d1bee833209f28326ffa8f4a6b0dc92172caf71bc5433'

const portal = discovery.getContract('OxidePortal')
assert(portal.sinceTimestamp !== undefined, 'OxidePortal needs sinceTimestamp')
const PORTAL_SINCE = UnixTime(portal.sinceTimestamp)
const susdsPortal = discovery.getContract('OxidePortal_sUSDS')
const underlying = getTokenByAddress(
  ChainSpecificAddress.address(
    discovery.getContractValue<ChainSpecificAddress>(
      'OxidePortal',
      'UNDERLYING',
    ),
  ).toString(),
)
const susdsUnderlying = getTokenByAddress(
  ChainSpecificAddress.address(
    discovery.getContractValue<ChainSpecificAddress>(
      'OxidePortal_sUSDS',
      'UNDERLYING',
    ),
  ).toString(),
)
const wethPortal = discovery.getContract('OxidePortal_WETH')
const wethUnderlying = getTokenByAddress(
  ChainSpecificAddress.address(
    discovery.getContractValue<ChainSpecificAddress>(
      'OxidePortal_WETH',
      'UNDERLYING',
    ),
  ).toString(),
)
const steakUsdcPortal = discovery.getContract('OxidePortal_steakUSDC')
const steakUsdcUnderlying = getTokenByAddress(
  ChainSpecificAddress.address(
    discovery.getContractValue<ChainSpecificAddress>(
      'OxidePortal_steakUSDC',
      'UNDERLYING',
    ),
  ).toString(),
)

for (const name of [
  'OxidePortal',
  'OxidePortal_sUSDS',
  'OxidePortal_steakUSDC',
  'OxidePortal_AZTEC',
  'OxidePortal_WETH',
  'OxidePortal_WBTC',
]) {
  assert(
    !discovery.getContractValue<boolean>(name, '_$frozen'),
    'zk.money v6 portal froze, review the exit and refund texts',
    { portal: name },
  )
}
// keccak256 of PCR0 4d28e5b1…, which scripts/build-enclave.sh rebuilds at
// zkmoney-public f90b3f2.
assert(
  discovery.getContractValue<string>('TeeRegistry', 'PCR0_HASH') ===
    '0xf8c74ed4c30d08100cf653c802123b07a6880f3e2601e23d6bfd498d9db0423a',
  'zk.money approves a new enclave image, review the enclave texts',
)
const resolverOperators = discovery.getContractValue<
  Record<string, ContractValue>
>('AccountMetadataRegistry', 'resolverOperators')
assert(
  Object.keys(resolverOperators).length === 1 &&
    'eth:0x4748f1359c4dFf0cfB7A36968C05cc314016b664' in resolverOperators,
  'Resolver operators changed, review the operator trust assumptions',
)

// Each type of deposit address has its own factory, with one immutable
// implementation and ForwardingTable.
for (const [factory, implementation] of [
  ['DepositSIPAFactory', 'DepositSIPA'],
  ['RegistrationSIPAFactory', 'RegistrationSIPA'],
  ['AddPasskeySIPAFactory', 'AddPasskeySIPA'],
]) {
  assert(
    discovery.getContractValue<ChainSpecificAddress>(
      factory,
      'IMPLEMENTATION',
    ) === discovery.getContract(implementation).address &&
      discovery.getContractValue<ChainSpecificAddress>(
        factory,
        'FORWARDING_TABLE',
      ) === discovery.getContract('ForwardingTable').address,
    'zk.money deployed new deposit address code, review the deposit texts',
    { factory },
  )
}
// Names resolve through the reviewed Resolver and register through the
// reviewed controller and factory. The NameRegistry and ENS owner can replace
// them at once.
const resolver = discovery.getContract('Resolver')
const registrationController = discovery.getContract('RegistrationController')
const registrationFactories = discovery.getContractValue<
  ChainSpecificAddress[]
>('RegistrationController', 'registrationFactories')
assert(
  discovery.getContractValue('NameRegistry', 'resolver') === resolver.address &&
    discovery.getContractValue('Resolver', 'ensResolver') ===
      resolver.address &&
    discovery.getContractValue('Resolver', 'DEPOSIT_SIPA_FACTORY') ===
      discovery.getContract('DepositSIPAFactory').address &&
    discovery.getContractValue('NameRegistry', 'registrationController') ===
      registrationController.address &&
    registrationFactories.length === 1 &&
    registrationFactories[0] ===
      discovery.getContract('RegistrationSIPAFactory').address,
  'zk.money replaced its Resolver, RegistrationController or registration factories, review the deposit and name texts',
)

// Current implementation per intent of the replaced factories: 1 Deposit,
// 2 Registration, 3 UserOp, 4 AddPasskey.
function implementations(factory: string) {
  return discovery.getContractValue<Record<string, ChainSpecificAddress>>(
    factory,
    'implementations',
  )
}
// Its deposit addresses can still be swept, and its owner can still bless new
// code for the addresses it clones.
const previous = implementations('PreviousSIPAFactory')
assert(
  Object.keys(previous).length === 3 &&
    previous['1'] === discovery.getContract('PreviousDepositSIPA').address &&
    previous['2'] ===
      discovery.getContract('PreviousRegistrationSIPA').address &&
    previous['4'] === discovery.getContract('PreviousAddPasskeySIPA').address,
  'PreviousSIPAFactory blessed a new deposit address implementation, review the deposit texts',
)

const legacy = implementations('LegacySIPAFactory')
assert(
  Object.keys(legacy).length === 3 &&
    legacy['1'] === discovery.getContract('LegacyDepositSIPA').address &&
    legacy['2'] === discovery.getContract('LegacyRegistrationSIPA').address &&
    legacy['3'] === discovery.getContract('LegacyUserOpSIPA').address,
  'LegacySIPAFactory blessed a new deposit address implementation, review the funding attribution',
)
// The deposit texts and the funding and relayer attribution rest on these
// verified sources and the addresses hardcoded in them.
const SOURCE_HASHES: Record<string, string> = {
  LegacyDepositSIPA:
    '0x53b4469d59472a86285da196c2e9315df903b89c1ade8e0bef2a811f291b7283',
  LegacyRegistrationSIPA:
    '0x81098092c2a870fb7e6279307b64c9f0ab5f0825fe4836220f45fd386897180f',
  LegacyUserOpSIPA:
    '0x7f0245d02572bcde1dea028603deb3de7c116680a2c8915d29072105c1e8dcf8',
  PreviousDepositSIPA:
    '0x42aa511846ad1d9686f81b9f8018cdf2256cee954942846bf028f3db910ca0a3',
  PreviousRegistrationSIPA:
    '0x3b83c9f605bdfe979740118d41dc1311237d61bd872034b727a34a395314ee14',
  PreviousAddPasskeySIPA:
    '0xcd6664b1f038002bf81cc662f4d45b9a6566b2f543c177761df78407e5695723',
  DepositSIPA:
    '0x8d3a3aa67f0c1b45cb2fe06b0f3adf9af43c221f98048e16c94e584df0baecf7',
  RegistrationSIPA:
    '0xd1e9e3be720f6c43a8eebd679e022832ac6fdef02d04899deed04f2e52a5fbac',
  AddPasskeySIPA:
    '0x19f4a454582348e9c03edb785d0bf63d9c32d3a0526afbe32b1255d48f0b9958',
  OperationExecutor:
    '0x37951947292f98cb2e0d8e7f0ed54cfae10a62185fb2436fe251346ee75b6601',
  PlainWithdrawalExecutor:
    '0x557fd23f0fa02460a25d8aaf0bf6c04e809f799d3defe2fae4ddd084dee51e2a',
  PreviousPlainWithdrawalExecutor:
    '0x557fd23f0fa02460a25d8aaf0bf6c04e809f799d3defe2fae4ddd084dee51e2a',
  StablecoinWithdrawalExecutor:
    '0x555ba4da47b09e95d431afc282a6e44f675dce5a3219350277df3d4ea8bf612b',
  PreviousStablecoinWithdrawalExecutor:
    '0x555ba4da47b09e95d431afc282a6e44f675dce5a3219350277df3d4ea8bf612b',
}
for (const [name, sourceHash] of Object.entries(SOURCE_HASHES)) {
  assert(
    discovery.getContract(name).sourceHashes?.includes(sourceHash),
    'zk.money source changed, recheck funding and relayer attribution',
    { contract: name },
  )
}

function formatToken(
  amount: bigint,
  token: ReturnType<typeof getTokenByAddress> = underlying,
): string {
  const value = Number(utils.formatUnits(amount, token.decimals))
  const digits = value.toLocaleString('en-US', {
    maximumFractionDigits: token.decimals,
  })
  return `${digits} ${token.symbol}`
}

const transactionAmountCap = discovery.getContractValueBigInt(
  'OxidePortal',
  'TX_AMOUNT_CAP',
)
const depositLimit = discovery.getContractValueBigInt(
  'OxidePortal',
  'GLOBAL_LIMIT',
)
const depositRate = discovery.getContractValueBigInt('OxidePortal', 'RATE')
const susdsDepositLimit = discovery.getContractValueBigInt(
  'OxidePortal_sUSDS',
  'GLOBAL_LIMIT',
)
const susdsDepositRate = discovery.getContractValueBigInt(
  'OxidePortal_sUSDS',
  'RATE',
)
const wethDepositLimit = discovery.getContractValueBigInt(
  'OxidePortal_WETH',
  'GLOBAL_LIMIT',
)
const wethDepositRate = discovery.getContractValueBigInt(
  'OxidePortal_WETH',
  'RATE',
)

/** [deposit address factory, beneficiary fee, sweep tip] */
type FactoryFees = [ChainSpecificAddress, string | number, string | number]
type ForwardingRow = {
  token: ChainSpecificAddress
  portal: ChainSpecificAddress
  factories: FactoryFees[]
}
const forwardingRows = discovery.getContractValue<ForwardingRow[]>(
  'ForwardingTable',
  'rows',
)
const addedFactories = discovery.getContractValue<
  { token: ChainSpecificAddress; factories: FactoryFees[] }[]
>('ForwardingTable', 'addedFactories')
function factoryFees(portalAddress: ChainSpecificAddress, factory: string) {
  const row = forwardingRows.find((r) => r.portal === portalAddress)
  const sipaFactory = discovery.getContract(factory).address
  const fees = [
    ...(row?.factories ?? []),
    ...addedFactories
      .filter((added) => added.token === row?.token)
      .flatMap((added) => added.factories),
  ].find(([listed]) => listed === sipaFactory)
  assert(
    fees !== undefined,
    'ForwardingTable is missing a reviewed deposit address factory',
    { portal: portalAddress, factory },
  )
  return { beneficiaryFee: BigInt(fees[1]), sweepTip: BigInt(fees[2]) }
}
const daiDeposit = factoryFees(portal.address, 'DepositSIPAFactory')
const daiRegistration = factoryFees(portal.address, 'RegistrationSIPAFactory')
const susdsDeposit = factoryFees(susdsPortal.address, 'DepositSIPAFactory')
const wethDeposit = factoryFees(wethPortal.address, 'DepositSIPAFactory')

const descriptionValues = {
  transactionAmountCap: formatToken(transactionAmountCap),
  susdsTransactionAmountCap: formatToken(
    discovery.getContractValueBigInt('OxidePortal_sUSDS', 'TX_AMOUNT_CAP'),
    susdsUnderlying,
  ),
  depositLimit: formatToken(depositLimit),
  depositRefillTime: formatSeconds(Number(depositLimit / depositRate), {
    fullUnit: true,
  }),
  susdsDepositLimit: formatToken(susdsDepositLimit, susdsUnderlying),
  susdsDepositRefillTime: formatSeconds(
    Number(susdsDepositLimit / susdsDepositRate),
    { fullUnit: true },
  ),
  wethTransactionAmountCap: formatToken(
    discovery.getContractValueBigInt('OxidePortal_WETH', 'TX_AMOUNT_CAP'),
    wethUnderlying,
  ),
  wethDepositLimit: formatToken(wethDepositLimit, wethUnderlying),
  wethDepositRefillTime: formatSeconds(
    Number(wethDepositLimit / wethDepositRate),
    { fullUnit: true },
  ),
  wethDepositFee: formatToken(
    wethDeposit.beneficiaryFee + wethDeposit.sweepTip,
    wethUnderlying,
  ),
  depositFee: formatToken(daiDeposit.beneficiaryFee + daiDeposit.sweepTip),
  registrationSweepFee: formatToken(
    daiRegistration.beneficiaryFee + daiRegistration.sweepTip,
  ),
  susdsDepositFee: formatToken(
    susdsDeposit.beneficiaryFee + susdsDeposit.sweepTip,
    susdsUnderlying,
  ),
  registrationFee: formatToken(
    discovery.getContractValueBigInt(
      'RegistrationController',
      'REGISTRATION_FEE',
    ),
  ),
}

const governanceValues = {
  attestationMaxAge: formatSeconds(
    discovery.getContractValue<number>(
      'TeeRegistry',
      'TEE_ATTESTATION_MAX_AGE',
    ),
    { fullUnit: true },
  ),
  teeSignerCount: discovery.getContractValue<ChainSpecificAddress[]>(
    'TeeRegistry',
    'teeSigners',
  ).length,
}

const factory = discovery.getContract('LegacySIPAFactory')
assert(factory.sinceBlock !== undefined, 'LegacySIPAFactory needs sinceBlock')
// Hardcoded in the verified SIPA and executor sources, which the hashes above
// pin.
const USDC = EthereumAddress('0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48')
const USDT = EthereumAddress('0xdAC17F958D2ee523a2206206994597C13D831ec7')
const CURVE_3POOL = EthereumAddress(
  '0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7',
)
const UNISWAP_V2_DAI_WETH = EthereumAddress(
  '0xA478c2975Ab1Ea89e8196811F51A7B7Ade33eB11',
)
const LITE_PSM_USDC = EthereumAddress(
  '0xf6e72Db5454dd049d0788e411b06CfAF16853042',
)
// `pocket` of the PSM, immutable: USDC goes there, DAI comes from the PSM.
const LITE_PSM_USDC_POCKET = EthereumAddress(
  '0x37305B1cD40574E4C5Ce33f8e8306Be057fD7341',
)
const underlyingAddress = ChainSpecificAddress.address(
  discovery.getContractValue<ChainSpecificAddress>('OxidePortal', 'UNDERLYING'),
)
function sipaFactory(
  factory: string,
  authentication: ZkMoneySipaFactory['authentication'],
  implementations: string[],
): ZkMoneySipaFactory {
  const address = (name: string) =>
    ChainSpecificAddress.address(discovery.getContract(name).address)
  return {
    address: address(factory),
    implementations: implementations.map(address),
    authentication,
  }
}
// The v6 portal credits the full transferred amount.
const depositLocation: ZkMoneyDepositParams = {
  tokenAddress: underlyingAddress,
  fundingCut: '0',
  sipaFactories: [
    sipaFactory('LegacySIPAFactory', 'sipaIntentOf', [
      'LegacyDepositSIPA',
      'LegacyRegistrationSIPA',
      'LegacyUserOpSIPA',
    ]),
    sipaFactory('PreviousSIPAFactory', 'sipaIntentOf', [
      'PreviousDepositSIPA',
      'PreviousRegistrationSIPA',
      'PreviousAddPasskeySIPA',
    ]),
    sipaFactory('DepositSIPAFactory', 'isSIPA', ['DepositSIPA']),
    sipaFactory('RegistrationSIPAFactory', 'isSIPA', ['RegistrationSIPA']),
    sipaFactory('AddPasskeySIPAFactory', 'isSIPA', ['AddPasskeySIPA']),
  ],
}
const funderTracing: ZkMoneyFundingParams = {
  ...depositLocation,
  fundingTokens: [underlyingAddress, USDC, USDT],
  exchangeAddresses: [CURVE_3POOL, LITE_PSM_USDC, LITE_PSM_USDC_POCKET],
  historyFromBlock: factory.sinceBlock,
  migrationExecutors: [
    ChainSpecificAddress.address(
      discovery.getContract('MigrationExecutor').address,
    ),
  ],
  internalEscrowFactories: [
    ChainSpecificAddress.address(
      discovery.getContract('SkyEscrowFactory').address,
    ),
  ],
}
const minimumAmounts = (
  PRIVACY_ANONYMITY_SET_MINIMUM_AMOUNTS[underlying.symbol] ?? []
).filter((amount) => BigInt(amount) <= transactionAmountCap)
assert(
  minimumAmounts.length > 0,
  'zk.money needs an applicable funding-address threshold',
)

const privacyTokens: ProjectPrivacyToken[] = [
  {
    token: {
      address: underlyingAddress.toString(),
      iconUrl: underlying.iconUrl,
      symbol: underlying.symbol,
      decimals: underlying.decimals,
      priceId: underlying.coingeckoId,
      sinceTimestamp: PORTAL_SINCE,
    },
    buckets: [
      {
        id: `zkmoneyv6-${underlying.symbol}`,
        type: 'pool',
        label: underlying.symbol,
        address: portal.address,
        sinceTimestamp: PORTAL_SINCE,
        anonymitySet: { minimumAmounts },
        deposit: {
          event: DEPOSIT_EVENT,
          extractor: 'zkMoneyDeposit',
          params: funderTracing,
        },
        withdrawal: {
          event: WITHDRAWAL_EVENT,
          extractor: 'zkMoneyWithdrawal',
          params: {},
        },
      },
    ],
  },
]

// Withdrawals pay out through the executor their message commits to, so the
// replaced DAI executors keep paying those committed before their replacement.
function executorSince(name: string) {
  const { sinceTimestamp } = discovery.getContract(name)
  assert(sinceTimestamp !== undefined, `${name} needs sinceTimestamp`)
  return UnixTime(sinceTimestamp)
}
function executorParams(name: string): ZkMoneyWithdrawalRelayerParams {
  const feeBeneficiary =
    discovery.getContractValueOrUndefined<ChainSpecificAddress>(
      name,
      'BENEFICIARY',
    )
  return {
    tokenAddress: underlyingAddress,
    executorAddress: ChainSpecificAddress.address(
      discovery.getContract(name).address,
    ),
    operationExecutor: ChainSpecificAddress.address(
      discovery.getContract('OperationExecutor').address,
    ),
    feeBeneficiary:
      feeBeneficiary && ChainSpecificAddress.address(feeBeneficiary),
  }
}
const relayerSources: ProjectPrivacyOnchainRelayerSource[] = [
  {
    address: portal.address,
    sinceTimestamp: PORTAL_SINCE,
    extractor: 'zkMoneyWithdrawalRelayer',
    params: executorParams('PreviousPlainWithdrawalExecutor'),
  },
  {
    address: portal.address,
    sinceTimestamp: executorSince('PlainWithdrawalExecutor'),
    extractor: 'zkMoneyWithdrawalRelayer',
    params: executorParams('PlainWithdrawalExecutor'),
  },
  ...[
    'PreviousStablecoinWithdrawalExecutor',
    'StablecoinWithdrawalExecutor',
  ].map(
    (name): ProjectPrivacyOnchainRelayerSource => ({
      address: portal.address,
      sinceTimestamp: executorSince(name),
      extractor: 'zkMoneyStablecoinWithdrawalRelayer',
      params: {
        ...executorParams(name),
        gasPair: UNISWAP_V2_DAI_WETH,
        usdcPsm: LITE_PSM_USDC,
        usdcAddress: USDC,
        usdtPool: CURVE_3POOL,
        usdtAddress: USDT,
      },
    }),
  ),
  {
    address: portal.address,
    sinceTimestamp: executorSince('MultiStepExecutor'),
    extractor: 'zkMoneyMultiStepWithdrawalRelayer',
    params: executorParams('MultiStepExecutor'),
  },
]

export const zkmoneyv6: BaseProject = {
  id: ProjectId('zkmoneyv6'),
  slug: 'zkmoneyv6',
  name: 'zk.money',
  shortName: undefined,
  addedAt: UnixTime.fromDate(new Date('2026-10-28')),
  discoveryInfo: getDiscoveryInfo([discovery]),
  // Shared registries deployed for v5 count from the v6 portal deployment.
  ossificationHistory: discovery.getOssificationHistory(PORTAL_SINCE),
  statuses: {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      'A shielded ledger on Aztec Network for DAI payments, sUSDS savings and ETH holdings, with funds escrowed on Ethereum.',
    detailedDescription: readProjectMarkdown(
      'zkmoneyv6',
      'detailedDescription',
      descriptionValues,
    ),
    links: {
      websites: ['https://zk.money'],
      documentation: ['https://docs.zk.money/docs'],
      repositories: [
        'https://github.com/aztec-labs-eng/zkmoney',
        'https://github.com/aztec-labs-eng/oxide',
        'https://github.com/aztec-labs-eng/zkmoney-public',
      ],
      explorers: [
        `https://aztecscan.xyz/contracts/instances/${discovery.getContractValue<string>('OxidePortal', 'L2_TOKEN')}`,
      ],
    },
    badges: [],
  },
  milestones: [
    {
      // OxidePortal deployed 2026-10-26 12:38 UTC, first deposit 16:57 UTC.
      title: 'zk.money moves to Aztec v6',
      url: 'https://etherscan.io/tx/0xb63523f6de8ab744acb279878b8f0bdccd759af3af2adf344479239c4567a0db',
      date: '2026-10-26T00:00:00Z',
      description:
        'New portals on Aztec v6 take their first deposits, and v5 balances migrate into them.',
      type: 'general',
    },
  ],
  escrows: [
    discovery.getEscrowDetails({
      address: portal.address,
      tokens: [underlying.symbol],
    }),
    discovery.getEscrowDetails({
      address: susdsPortal.address,
      tokens: [susdsUnderlying.symbol],
    }),
    discovery.getEscrowDetails({
      address: steakUsdcPortal.address,
      tokens: [steakUsdcUnderlying.symbol],
    }),
    discovery.getEscrowDetails({
      address: wethPortal.address,
      tokens: [wethUnderlying.symbol],
    }),
  ],
  tvsInfo: {
    associatedTokens: [],
    warnings: [],
  },
  privacyInfo: {
    category: PRIVACY_CATEGORIES.shieldedLedger,
    referenceApp: {
      name: 'zk.money Desktop',
      url: 'https://github.com/aztec-labs-eng/zkmoney/releases/tag/v0.1.37',
      since: '2026-10-28',
      delivery: {
        type: 'pinned',
        pin: {
          type: 'sha256',
          file: 'zkmoney-desktop-linux-x86_64.AppImage',
          hash: '853362e0a89af98c421ac69f3185b1a4ebce33da91edd34f673e2dbc8aab592f',
        },
        rebuild:
          'https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/.github/workflows/release-web-wallet-desktop.yml',
      },
      version: '0.1.37',
      source: {
        repository: 'https://github.com/aztec-labs-eng/zkmoney',
        commit: '68246549410ec9b3a631207c8a2efc1176776363',
      },
      checkedApps: [
        {
          name: 'zk.money web wallet',
          icon: 'zkmoney',
          finding:
            "Runs whatever code Aztec Labs' server sends on each visit, so a changed build could read the user's viewing keys.",
          fix: 'Serve each build under an onchain pin, such as an ENS contenthash, so every code change shows onchain.',
          source: 'https://wallet.zk.money',
          checked: '2026-12-30',
        },
      ],
    },
    anonymitySet: { type: 'partially-attributed' },
    relayerTracking: { type: 'onchainEvents', sources: relayerSources },
    trackedOn: ['ethereum'],
    runsOn: [ProjectId('aztecnetworkv6')],
    tokens: privacyTokens,
    zkCatalogId: ProjectId('barretenberg'),
    exitWindow: definePrivacyExitWindow({
      channels: {
        onchain: {
          ...PRIVACY_EXIT_WINDOW.noneOnAction,
          description:
            "Aztec Labs' deployer EOA can at once swap the resolver or registration code and bless code for the previous factory, which reaches only later payments.",
        },
        app: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description:
            'The Desktop release has no updater, so its code changes only when the user installs another.',
        },
        servers: {
          ...PRIVACY_EXIT_WINDOW.noneOnAction,
          description:
            'The app takes the portal and deposit factory from a manifest Aztec Labs serves unsigned.',
        },
      },
      walkawayTest: {
        passed: false,
        reason:
          'Withdrawals and refunds need a live AWS Nitro enclave running the approved image. With Aztec Labs gone, a user has to host and register one themselves.',
      },
    }),
    reproducibility: {
      ...PRIVACY_REPRODUCIBILITY.full,
      description:
        'The Ethereum contracts, the wallet, the enclave and the circuit sources are public. The refund and resolver verifiers, the L2 contracts, the approved enclave image and the Desktop app reproduce from them.',
    },
    attributes: [
      PRIVACY_ATTRIBUTES.zk,
      PRIVACY_ATTRIBUTES.tee,
      PRIVACY_ATTRIBUTES.transfers,
      PRIVACY_ATTRIBUTES.anyAmount,
    ],
    adversaries: zkMoneyV6Adversaries,
    riskSummary: zkMoneyV6RiskSummary,
    compliance: zkMoneyV6Compliance,
    upgradesAndGovernance: {
      content: readProjectMarkdown(
        'zkmoneyv6',
        'upgradesAndGovernance',
        governanceValues,
      ),
    },
  },
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
    zkVerifiers: [
      discovery.getContract('FrozenNotesRefundVerifier').address,
      discovery.getContract('FrozenDepositsRefundVerifier').address,
      discovery.getContract('UnprocessedDepositRefundVerifier').address,
    ],
  },
}
