import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { PRIVACY_ATTRIBUTES } from '../../common/privacyAttributes'
import { PRIVACY_CATEGORIES } from '../../common/privacyCategories'
import { ZK_CATALOG_TAGS } from '../../common/zkCatalogTags'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import { generateDiscoveryDrivenContracts } from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import { getTokenByAddress } from '../../tokens/getTokenByAddress'
import type { BaseProject, ProjectPrivacyToken } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import { zamaCwCompliance } from './compliance'
import { zamaCwAdvice, zamaCwParties } from './parties'

const discovery = new ProjectDiscovery('zama-cw')

// Flows are the underlying token transfers into and out of each wrapper. The
// wrappers' own events changed when the ones deployed before block 25077611
// (2026-05-12) were upgraded in it: before, wraps emitted no Wrap event and
// UnwrapFinalized had a different signature. Underlying transfers cover both
// implementations and match every nonzero wrap and finalized unwrap. They also
// include a few hundred dust transfers into cUSDT and cUSDC (address
// poisoning, under 2 USD in total) that wrapped nothing.
const ERC20_TRANSFER_EVENT =
  '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef'

// Every registered wrapper. The observer and pauser asserts below cover all
// of them. Only wrappers whose underlying is in the token list are tracked
// for TVS and privacy metrics, the others are skipped in trackedWrappers.
const WRAPPER_NAMES = [
  'ConfidentialUSDCWrapper',
  'ConfidentialUSDTWrapper',
  'ConfidentialWETHWrapper',
  'ConfidentialBRONWrapper',
  'ConfidentialZAMAWrapper',
  'ConfidentialTGBPWrapper',
  'ConfidentialXAUTWrapper',
  'ConfidentialBbqTGBPWrapper',
  'ConfidentialSteakcUSDCWrapper',
  'ConfidentialWBTCWrapper',
  'ConfidentialAUSDWrapper',
  'ConfidentialPENDLEWrapper',
  'ConfidentialSteakUSDTWrapper',
  'ConfidentialBbqUSDTWrapper',
  'ConfidentialBbqUSDCWrapper',
  'ConfidentialArmcWBTCWrapper',
  'ConfidentialArmUSDTsWrapper',
  'ConfidentialArmUSDCsWrapper',
  'ConfidentialArmUSDTpWrapper',
  'ConfidentialArmUSDCpWrapper',
  'ConfidentialPendleUSDCWrapper',
  'ConfidentialFAUSDeWrapper',
  'ConfidentialFcUSDTWrapper',
  'ConfidentialRoxcUSDCWrapper',
  'ConfidentialRoxUSDCyWrapper',
  'ConfidentialPAPYWrapper',
  'ConfidentialYzPRVTWrapper',
  'ConfidentialSatcUSDCWrapper',
  'ConfidentialEEARNWrapper',
  'ConfidentialPPLUSWrapper',
  'ConfidentialNvHOMEWrapper',
  'ConfidentialNOPALWrapper',
  'ConfidentialRe7coUSDCWrapper',
]

const trackedWrappers = WRAPPER_NAMES.flatMap((name) => {
  if (!discovery.hasContract(name)) {
    return []
  }

  const wrapper = discovery.getContract(name)
  const underlyingAddress = EthereumAddress(
    ChainSpecificAddress.address(
      discovery.getContractValue<ChainSpecificAddress>(name, 'underlying'),
    ),
  )

  try {
    const underlyingToken = getTokenByAddress(underlyingAddress.toString())
    return [
      {
        wrapper,
        wrapperSymbol: discovery.getContractValue<string>(name, 'symbol'),
        wrapperSinceTimestamp: UnixTime(wrapper.sinceTimestamp ?? 0),
        underlyingAddress,
        underlyingToken,
      },
    ]
  } catch {
    return []
  }
})

// The privacy and risk texts state that no wrapper has observers (wildcard
// decryption grantees) or an active pauser. Update them if this changes.
for (const name of WRAPPER_NAMES) {
  if (!discovery.hasContract(name)) {
    continue
  }
  const observers = discovery.getContractValue<string[]>(name, 'observers')
  assert(
    observers.length === 0,
    `${name} has observers configured: update the privacy and risk texts.`,
  )
  const pauser = discovery.getContractValue<ChainSpecificAddress>(
    name,
    'pauser',
  )
  assert(
    ChainSpecificAddress.address(pauser) === EthereumAddress.ZERO,
    `${name} has a pauser configured: update the privacy and risk texts.`,
  )
}

const kmsThreshold = discovery.getContractValue<number>(
  'KMSVerifier',
  'getThreshold',
)
const userDecryptionThreshold = discovery.getContractValue<number>(
  'ProtocolConfig',
  'getUserDecryptionThreshold',
)
const kmsSignerCount = discovery.getContractValue<string[]>(
  'KMSVerifier',
  'getKmsSigners',
).length
const coprocessorThreshold = discovery.getContractValue<number>(
  'InputVerifier',
  'getThreshold',
)
const coprocessorSignerCount = discovery.getContractValue<string[]>(
  'InputVerifier',
  'getCoprocessorSigners',
).length
const gatewayCoprocessorCount = discovery.getContractValue<string[]>(
  'GatewayConfig',
  'getCoprocessorTxSenders',
).length
const priorityCoprocessorTxSender =
  discovery.getContractValue<ChainSpecificAddress>(
    'GatewayConfig',
    'getPriorityCoprocessorTxSender',
  )
// The texts describe the coprocessors as a threshold set. A priority
// coprocessor finalizes Gateway results alone: describe it if one is set.
assert(
  ChainSpecificAddress.address(priorityCoprocessorTxSender) ===
    EthereumAddress.ZERO,
  'A priority coprocessor is set: update the coprocessor texts.',
)
// The description names the five coprocessor operators of the protocol
// registry. Update the names if the signer set changes.
assert(
  coprocessorSignerCount === 5 && gatewayCoprocessorCount === 5,
  'Coprocessor set changed: update the operator names in the description.',
)
// Shamir sharing of degree t: t + 1 operators reconstruct the FHE key.
const kmsKeyThreshold =
  discovery.getContractValue<number>('ProtocolConfig', 'getMpcThreshold') + 1
// The trusted setup entry describes the reference string with ID 0x05…01.
assert(
  BigInt(
    discovery.getContractValue<string>(
      'eth:0xf102cC9A9D2174630c394f5b7B7D63104E348daa',
      'getActiveCrsId',
    ),
  ) ===
    (5n << 248n) + 1n,
  'A new reference string is active: update the trusted setup entry.',
)
const multisigAStats = discovery.getMultisigStats('ZamaGovMultisigA')
const multisigBStats = discovery.getMultisigStats('ZamaGovMultisigB')
const defiMultisigStats = discovery.getMultisigStats('ZamaDeFiMultisig')

const coreSigners = discovery.getContractValue<string[]>(
  'ZamaGovMultisigB',
  '$members',
)
const defiSigners = discovery.getContractValue<string[]>(
  'ZamaDeFiMultisig',
  '$members',
)
assert(
  coreSigners.length === defiSigners.length &&
    coreSigners.every((signer) => defiSigners.includes(signer)) &&
    multisigBStats === defiMultisigStats,
  'Zama core and DeFi signers or thresholds diverged. Review governance.',
)
// Batchers of retired generations carry a V1 or V2 suffix and stay paused.
const batcherMinAges = discovery
  .getContracts()
  .filter(
    (contract) =>
      contract.template === 'zama/VaultBatcherConfidential' &&
      !/V\d$/.test(contract.name ?? ''),
  )
  .map((batcher) =>
    discovery.getContractValue<number>(batcher.address, 'minBatchAge'),
  )
assert(
  batcherMinAges.length > 0 &&
    batcherMinAges.every((age) => age === batcherMinAges[0]),
  'Vault batchers differ in minimum batch age: update the vaults text.',
)
const minBatchAgeHours = Math.round(batcherMinAges[0] / 3600)
assert(
  discovery.getContractValue<string[]>('ConfidentialSwap', 'marketMakerAC')
    .length === 1,
  'The number of approved market makers changed: update the swaps text.',
)
const gatewaySafeStats = discovery.getMultisigStats('SafeL2')
const [aclPausers, gatewayPausers] = ['PauserSet', 'GatewayPauserSet'].map(
  (name) =>
    discovery
      .getContractValue<ChainSpecificAddress[]>(name, 'pausers')
      .map((pauser) => ChainSpecificAddress.address(pauser))
      .sort(),
)
assert(
  aclPausers.join() === gatewayPausers.join(),
  'The Ethereum and Gateway pausers differ: update the pauser texts.',
)

function formatZama(wei: string): string {
  return (Number(BigInt(wei) / 10n ** 14n) / 10_000).toString()
}
const inputPrice = formatZama(
  discovery.getContractValue<string>(
    'ProtocolPayment',
    'getInputVerificationPrice',
  ),
)
const decryptionPrice = formatZama(
  discovery.getContractValue<string>(
    'ProtocolPayment',
    'getPublicDecryptionPrice',
  ),
)
assert(
  decryptionPrice ===
    formatZama(
      discovery.getContractValue<string>(
        'ProtocolPayment',
        'getUserDecryptionPrice',
      ),
    ),
  'Public and user decryption prices differ: update the fees text.',
)

const privacyTokens: ProjectPrivacyToken[] = trackedWrappers.map(
  ({
    wrapper,
    wrapperSymbol,
    wrapperSinceTimestamp,
    underlyingAddress,
    underlyingToken,
  }) => ({
    token: {
      address: underlyingAddress,
      iconUrl: underlyingToken.iconUrl,
      symbol: underlyingToken.symbol,
      decimals: underlyingToken.decimals,
      priceId: underlyingToken.coingeckoId,
      sinceTimestamp: wrapperSinceTimestamp,
    },
    buckets: [
      {
        id: `zama-cw-${wrapperSymbol}`,
        type: 'pool',
        label: `${wrapperSymbol} token`,
        address: wrapper.address,
        sinceTimestamp: wrapperSinceTimestamp,
        deposit: {
          event: ERC20_TRANSFER_EVENT,
          extractor: 'erc20Transfer',
          params: {
            to: EthereumAddress(ChainSpecificAddress.address(wrapper.address)),
          },
        },
        withdrawal: {
          event: ERC20_TRANSFER_EVENT,
          extractor: 'erc20Transfer',
          params: {
            from: EthereumAddress(
              ChainSpecificAddress.address(wrapper.address),
            ),
          },
        },
      },
    ],
  }),
)

export const zamaCw: BaseProject = {
  id: ProjectId('zama-cw'),
  slug: 'zama-confidential-tokens',
  name: 'Zama Confidential Tokens',
  shortName: 'Zama Conf. Tokens',
  addedAt: UnixTime.fromDate(new Date('2026-06-24')),
  discoveryInfo: getDiscoveryInfo([discovery]),
  statuses: {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description: `Wrap ERC-20 tokens on Ethereum to hide your balance and payment amounts. Any ${kmsKeyThreshold} of ${kmsSignerCount} operators together can decrypt them.`,
    detailedDescription: readProjectMarkdown('zama-cw', 'detailedDescription', {
      kmsThreshold,
      kmsSignerCount,
      kmsKeyThreshold,
      userDecryptionThreshold,
      coprocessorThreshold,
      coprocessorSignerCount,
      minBatchAgeHours,
      inputPrice,
      decryptionPrice,
    }),
    links: {
      websites: ['https://www.zama.org'],
      documentation: ['https://docs.zama.org/protocol'],
      repositories: ['https://github.com/zama-ai'],
    },
    badges: [],
  },
  milestones: [
    {
      title: 'Zama Protocol live on Ethereum',
      url: 'https://cryptoast.fr/?p=199633',
      date: '2025-12-30T00:00:00Z',
      description:
        'Zama launches its mainnet with a first confidential stablecoin transfer, in cUSDT.',
      type: 'general',
    },
    {
      // ACL 0xcA2E…ffb6: Paused by 0x9436…d827 at 14:17:59 UTC (tx
      // 0x1fe5bf2c…), Unpaused by 0xb6d6…1ef3 at 15:41:47 UTC (tx
      // 0x2a4de4df…). No public explanation found.
      title: 'ACL paused, every token halted',
      url: 'https://etherscan.io/tx/0x1fe5bf2c4c59b4c0034167e8eea979e3a8fa700d590c73ca7587712bb43359b2',
      date: '2026-01-06T00:00:00Z',
      description:
        'A pauser halts the ACL, and with it every confidential token, for 84 minutes.',
      type: 'incident',
    },
    {
      // USDC Blacklisted(ConfidentialUSDCWrapper 0xe978…72B2) at 2026-05-30
      // 01:08 UTC, UnBlacklisted 2026-06-01 18:58 UTC. Zama: a temporary
      // restraining order (N.D. Cal., Overnight Finance dispute, Zama not a
      // party) targeted one deposit of about $12.5M, over 99% of the wrapper.
      // The deposit had passed Zama's sanctions screening. The court lifted
      // the order at its June 1 review. Press names the case Newton AC/DC Fund
      // v. Ermilov.
      title: 'Circle freezes the cUSDC escrow',
      url: 'https://www.zama.org/post/the-freeze-on-zamas-cusdc-contract-has-been-lifted-and-all-systems-are-back-to-normal',
      date: '2026-05-30T00:00:00Z',
      description:
        'Circle blacklists the cUSDC wrapper for almost three days, blocking every unwrap.',
      type: 'incident',
    },
    {
      // ConfidentialSwap proxy deployed 2026-09-12 (block 25960480, tx
      // 0xa698f4d5…). Current vault batchers deployed 2026-09-14 from block
      // 25976034, the first Steakhouse batcher on 2026-06-22.
      title: 'Confidential vaults and swaps launch',
      url: 'https://www.zama.org/post/confidential-defi-at-scale',
      date: '2026-09-15T00:00:00Z',
      description:
        'Confidential deposits expand to 16 Morpho vaults, and swaps between confidential tokens go live.',
      type: 'general',
    },
    {
      // InputVerifier signers 1 -> 5, threshold 1 -> 3, executed through
      // ZamaGovMultisigB at block 26247156. The Gateway majority rose to 3 of
      // 5 on 2026-10-12 and its priority coprocessor was switched off after
      // 2026-10-19.
      title: 'Inputs need 3 of 5 coprocessors',
      url: 'https://etherscan.io/tx/0xa34128b9039f5050e18ff0e6131e7ae5e174dcc61da00679dc462494ae204660',
      date: '2026-10-22T00:00:00Z',
      description:
        'Encrypted inputs need signatures from 3 of 5 coprocessors instead of one.',
      type: 'general',
    },
  ],
  escrows: trackedWrappers.map(
    ({ wrapper, wrapperSinceTimestamp, underlyingToken }) => ({
      address: ChainSpecificAddress.address(wrapper.address),
      chain: ChainSpecificAddress.longChain(wrapper.address),
      sinceTimestamp: wrapperSinceTimestamp,
      tokens: [underlyingToken.symbol],
    }),
  ),
  tvsInfo: {
    associatedTokens: [],
    warnings: [],
  },
  parties: zamaCwParties({
    kmsKeyThreshold,
    kmsThreshold,
    kmsSignerCount,
    coprocessorThreshold,
    coprocessorSignerCount,
    pauserCount: aclPausers.length,
    multisigA: multisigAStats,
    multisigB: multisigBStats,
    gatewayMultisig: gatewaySafeStats,
  }),
  privacyInfo: {
    category: PRIVACY_CATEGORIES.confidentialAmounts,
    referenceApp: {
      name: 'Zama app',
      url: 'https://app.zama.org',
      since: '2026-10-09',
      delivery: { type: 'hosted' },
      // Vercel deployment id of the served app, the data-dpl-id of its served HTML.
      build: 'dpl_2oruv9hf4Y9RAWtRWL1Z2Ra7Wskp',
      checked: '2026-12-31',
      checkedApps: [
        {
          name: 'Zerion',
          icon: 'zerion',
          finding:
            "Decrypts your confidential balances on Zerion's servers. Zerion sees every amount you reveal.",
          fix: 'Decrypt balances on the device under a key only the device holds.',
          source:
            'https://github.com/zeriontech/zerion-wallet-extension/blob/f6d7b5bd0326fb641e5d4a0f8609e1c2346a5910/docs/adr/0007-signed-permits-live-in-storage-session.md?plain=1#L5',
        },
        {
          name: 'Bron',
          icon: 'bron',
          finding:
            'Ties your wallet to a Bron account with your name and email. Its store listing says that Bron shares them with other companies.',
          fix: 'Let users create and use a wallet without giving a name or email.',
          source:
            'https://play.google.com/store/apps/datasafety?id=org.bron.mobile',
          checked: '2026-12-29',
        },
      ],
    },
    trackedOn: ['ethereum'],
    tokens: privacyTokens,
    anonymitySet: {
      type: 'not-applicable',
      description:
        'Only amounts are hidden. Every transfer names its sender and recipient.',
    },
    software:
      "Zama's app is closed source. The software of the coprocessors and the decryption operators is not public.",
    attributes: [
      PRIVACY_ATTRIBUTES.fhe,
      PRIVACY_ATTRIBUTES.privateAmounts,
      PRIVACY_ATTRIBUTES.anyAmount,
      {
        ...PRIVACY_ATTRIBUTES.defi,
        description:
          'Deposits into Morpho vaults and swaps between confidential tokens, with encrypted amounts.',
      },
    ],
    promise: {
      protects: 'amount',
      text: 'Hides your balance and the amounts you send. Senders, recipients and every wrap and unwrap amount are public.',
    },
    advice: zamaCwAdvice,
    compliance: zamaCwCompliance,
    upgradesAndGovernance: {
      content: readProjectMarkdown('zama-cw', 'upgradesAndGovernance', {
        multisigAStats,
        multisigBStats,
        defiMultisigStats,
        gatewaySafeStats,
        pauserCount: aclPausers.length,
      }),
    },
  },
  zkCatalogInfo: {
    creator: 'Zama',
    techStack: {
      zkVM: [
        ZK_CATALOG_TAGS.Other.TfheZkPok,
        ZK_CATALOG_TAGS.curve['BLS12-446'],
      ],
    },
    proofSystemInfo: readProjectMarkdown('zama-cw', 'proofSystemInfo', {
      coprocessorThreshold,
      coprocessorSignerCount,
    }),
    trustedSetups: [
      {
        proofSystem: ZK_CATALOG_TAGS.Other.TfheZkPok,
        ...TRUSTED_SETUPS.ZamaInputProofs,
      },
    ],
    // Coprocessors check the proofs offchain.
    verifierHashes: [],
  },
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
  },
}
