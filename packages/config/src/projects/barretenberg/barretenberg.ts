import {
  assert,
  ChainSpecificAddress,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { ZK_CATALOG_ATTESTERS } from '../../common/zkCatalogAttesters'
import { ZK_CATALOG_TAGS } from '../../common/zkCatalogTags'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'

const ZK_MONEY_CIRCUITS =
  'https://github.com/aztec-labs-eng/zkmoney-public/tree/68425f9cf408ac803eade04d10318fcf345444a0/vendor/oxide/noir-projects/'

const ZK_MONEY_V6_CIRCUITS =
  'https://github.com/aztec-labs-eng/zkmoney-public/tree/8fd198412a956f214639b5782d3a86e3d47ca60e/vendor/oxide/noir-projects/'

// The commit whose pinned resolver verifier matches the deployed v6 one.
const ZK_MONEY_V6_RESOLVER_CIRCUIT =
  'https://github.com/aztec-labs-eng/zkmoney-public/tree/7a72b6b47219c1a7d4a089d93a2b2ad57d294cd2/vendor/oxide/noir-projects/resolver_circuit'

const zkMoneyDiscovery = new ProjectDiscovery('zkmoney')
const zkMoneyV6Discovery = new ProjectDiscovery('zkmoneyv6')
const aztecV5Discovery = new ProjectDiscovery('aztecnetwork')
const aztecDiscovery = new ProjectDiscovery('aztecnetworkv6')
const ZK_MONEY_RELATIONS_LIB_HASH =
  '0x017e9069df063e1170d13ae9d49ca3f3ad737d4ca9db5ec30562e21faed3d334'
const ZK_MONEY_TRANSCRIPT_LIB_HASH =
  '0x608ffafa2dbec7cdd253ebe199e43765948e017a6bfcc141acfbed57e95394d8'

// The verifier keys have no getters. Discovery exposes their internal
// constants through source-matched templates, so reject stale annotations.
function getVerifierKeyHash(
  discovery: ProjectDiscovery,
  names: [string, ...string[]],
  expectedKeyHash: string,
  expectedSourceHash: string,
  expectedLibraryHashes: string[] = [],
): string {
  const keyHash = discovery.getContractValue<string>(
    names[0],
    'verificationKeyHash',
  )
  for (const name of names) {
    const contract = discovery.getContract(name)
    assert(
      contract.sourceHashes?.length === 1 &&
        contract.sourceHashes[0] === expectedSourceHash,
      'Verifier source changed, reproduce its circuit before updating the catalog',
      { verifier: name },
    )
    assert(
      discovery.getContractValue<string>(name, 'verificationKeyHash') ===
        expectedKeyHash,
      'Discovered verifier key differs from the reproduced key',
      { verifier: name },
    )
    const libraries =
      discovery.getContractValueOrUndefined<ChainSpecificAddress[]>(
        name,
        '$libraries',
      ) ?? []
    const libraryHashes = libraries.map((address) => {
      const library = discovery.getContract(address)
      assert(
        library.sourceHashes?.length === 1,
        'Verifier library needs a single verified source',
        { verifier: name, library: address },
      )
      return library.sourceHashes[0]
    })
    assert(
      libraryHashes.sort().join(',') ===
        [...expectedLibraryHashes].sort().join(','),
      'Verifier library sources changed, recheck the reproduced verifier',
      { verifier: name },
    )
  }
  return keyHash
}
// The v5 resolver verifier, built with Barretenberg 5.2.0.
function getResolverVerifierKeyHash(): string {
  return getVerifierKeyHash(
    zkMoneyDiscovery,
    ['ResolverVerifier'],
    '0x279d6dad93155d6c03ddd050359fb4675a66c08812b5306f6dfc9754e42827b7',
    '0x4037936aa34f65195d0dc7ef3c98cc82e4f969470558a15ede8590867175baf2',
    [ZK_MONEY_RELATIONS_LIB_HASH, ZK_MONEY_TRANSCRIPT_LIB_HASH],
  )
}

export const barretenberg: BaseProject = {
  id: ProjectId('barretenberg'),
  slug: 'barretenberg',
  name: 'Barretenberg',
  shortName: undefined,
  aliases: ['Aztec'],
  addedAt: UnixTime.fromDate(new Date('2026-03-17')),
  statuses: {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      'Barretenberg includes several zk-SNARK proof systems built by Aztec, including UltraHonk and CHONK.',
    links: {
      websites: ['https://aztec.network'],
      documentation: [
        'https://barretenberg.aztec.network/docs/',
        'https://eprint.iacr.org/2022/1355',
      ],
      repositories: [
        'https://github.com/AztecProtocol/aztec-packages/tree/next/barretenberg',
      ],
      socialMedia: ['https://x.com/aztecnetwork'],
    },
    badges: [],
  },
  milestones: [
    {
      // Found by Consensys Diligence and TU Wien, fixed in
      // v5.0.0-nightly.20260324. The post names no affected versions and does
      // not describe the bug.
      title: 'Barretenberg bug critical for Noir',
      url: 'https://aztec.network/blog/critical-vulnerability-in-alpha-v4',
      date: '2026-03-27T00:00:00Z',
      description:
        'Aztec discloses a Barretenberg bug rated critical for Noir, fixed in v5.0.0-nightly.20260324.',
      type: 'incident',
    },
    {
      // GHSA-2hc8-mq24-76v2: a recursive pairing accumulator with exactly one
      // point at infinity is dropped, so invalid inner proofs pass. Affects
      // bb.js and barretenberg-rs from 4.0.0-devnet.2 up to 5.2.1. Generated
      // Solidity verifiers are not affected.
      title: 'Native verifier accepts invalid recursive proofs',
      url: 'https://github.com/AztecProtocol/aztec-packages/security/advisories/GHSA-2hc8-mq24-76v2',
      date: '2026-10-08T00:00:00Z',
      description:
        'The native verifier can skip the deferred pairing check of recursive proofs. Fixed in 5.2.1.',
      type: 'incident',
    },
  ],
  zkCatalogInfo: {
    creator: 'Aztec',
    techStack: {
      zkVM: [
        ZK_CATALOG_TAGS.Plonk.UltraHonk,
        ZK_CATALOG_TAGS.Plonk.CHONK,
        ZK_CATALOG_TAGS.curve.BN254,
        ZK_CATALOG_TAGS.curve.Grumpkin,
        ZK_CATALOG_TAGS.ISA.AVM,
      ],
    },
    proofSystemInfo: readProjectMarkdown('barretenberg', 'proofSystemInfo'),
    trustedSetups: [
      {
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        ...TRUSTED_SETUPS.AztecIgnition,
      },
    ],
    projectsForTvs: [
      {
        projectId: ProjectId('aztecnetwork'),
        sinceTimestamp: UnixTime(1774821600), //  Monday, 30. March 2026 at 04:52, aztec launch according to Basti
        untilTimestamp: UnixTime(1793001623), // v6 becomes canonical
      },
      {
        projectId: ProjectId('aztecnetworkv6'),
        sinceTimestamp: UnixTime(1793001623), // v6 becomes canonical
      },
      {
        projectId: ProjectId('payy'),
        sinceTimestamp: UnixTime(1771324355), // 2026-02-17T10:32:35Z, payy rollup deployment on Ethereum
      },
      {
        projectId: ProjectId('zkmoney'),
        sinceTimestamp: UnixTime(1790298635), // 2026-09-25T01:10:35Z, ZkMoneyPortal deployment
      },
      {
        projectId: ProjectId('zkmoneyv6'),
        sinceTimestamp: UnixTime(1793015927), // 2026-10-26T12:38:47Z, OxidePortal deployment
      },
    ],
    verifierHashes: [
      // {
      //   hash: '0x059ad02b037fcfd4df2b9db771777d067a400f06fc55cf45fa601511e58e2c3e',
      //   name: 'Barretenberg Aztec verifier v4',
      //   sourceLink:
      //     'https://github.com/AztecProtocol/aztec-packages/tree/v4/noir-projects/noir-protocol-circuits',
      //   proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
      //   knownDeployments: [
      //     {
      //       address: ChainSpecificAddress.fromLong(
      //         'ethereum',
      //         '0x70aEDda427f26480D240bc0f4308ceDec8d31348',
      //       ),
      //     },
      //   ],
      //   verificationStatus: 'successful',
      //   attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
      //   verificationSteps: readProjectMarkdown(
      //     'barretenberg',
      //     'verificationSteps-0x059ad02b',
      //   ),
      // },
      {
        hash: '0x0f8581a994b714ef6fcffeaea9777e69e6bc7c0140a039a23afc764d8e863328',
        name: 'Payy aggregate verifier',
        sourceLink:
          'https://github.com/polybase/payy/tree/dcd5d96ee15664a59bc24ed0dc2bb78b73ac5e36/noir/agg_final',
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        knownDeployments: [
          {
            address: ChainSpecificAddress.fromLong(
              'ethereum',
              '0x14DACD534ddc676601B27f41Eb541a7951524a2F',
            ),
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'barretenberg',
          'verificationSteps-0x0f8581a9',
        ),
        description:
          'UltraHonk verifier generated with Barretenberg from the final proof aggregation Noir circuit (agg_final) of Payy. The hash is the verification key hash hardcoded in the deployed verifier contract. The verifier accepted a false proof in September 2026. Our check covers only that it matches its source.',
      },
      {
        hash: getVerifierKeyHash(
          aztecV5Discovery,
          ['HonkVerifier'],
          '0x2f0ca3e610369fc41f7fb8a69995a96428fbf69d7dffd2b576e63ba4d9511ee1',
          '0x571cb1ad009254f2861d4e9f714fd96b9650ac98914a54037baa51a782d166b3',
        ),
        name: 'Barretenberg Aztec verifier v5',
        sourceLink:
          'https://github.com/AztecProtocol/aztec-packages/tree/v5.0.0/noir-projects/noir-protocol-circuits',
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        knownDeployments: [
          {
            address: aztecV5Discovery.getContract('HonkVerifier').address,
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'barretenberg',
          'verificationSteps-0x2f0ca3e6',
        ),
      },
      {
        hash: getVerifierKeyHash(
          aztecDiscovery,
          ['HonkVerifier'],
          '0x1fd4eb1d14be45e05dc78c448eb4f29d7f63e4de95129c4a5e1058cd9837f8a6',
          '0x458c5f940b838d19c83bc7146d24a5a51542f5160bcbae396fb923efa4736cf7',
        ),
        name: 'Barretenberg Aztec verifier v6',
        sourceLink:
          'https://github.com/AztecProtocol/aztec-packages/tree/v6.0.0/noir-projects/noir-protocol-circuits',
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        knownDeployments: [
          {
            address: aztecDiscovery.getContract('HonkVerifier').address,
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'barretenberg',
          'verificationSteps-0x1fd4eb1d',
        ),
      },
      {
        hash: getVerifierKeyHash(
          zkMoneyDiscovery,
          ['FrozenNotesRefundVerifier', 'FrozenNotesRefundVerifier_sUSDS'],
          '0x05ea6d9d0a0b1b837f081862dd77aae6bc047fb822b9cf7055ef68719b04198e',
          '0x5d55267ee005d05d45a308ff6053276ff510b8c1b1cb98729e0e7702c9679d1e',
          [ZK_MONEY_RELATIONS_LIB_HASH],
        ),
        name: 'zk.money frozen notes refund verifier',
        description:
          'Verifies refunds of notes that were unspent when the zk.money portal was frozen. Generated without the zero-knowledge option.',
        sourceLink: `${ZK_MONEY_CIRCUITS}frozen_notes_refund`,
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        knownDeployments: [
          {
            address: zkMoneyDiscovery.getContract('FrozenNotesRefundVerifier')
              .address,
          },
          {
            address: zkMoneyDiscovery.getContract(
              'FrozenNotesRefundVerifier_sUSDS',
            ).address,
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'barretenberg',
          'verificationSteps-zkmoney',
        ),
      },
      {
        hash: getVerifierKeyHash(
          zkMoneyDiscovery,
          ['FrozenDepositRefundVerifier', 'FrozenDepositRefundVerifier_sUSDS'],
          '0x2290cfb58dea33c485e0ac33581c1c8d358ac3dd9f434470b6cf87da12b5fd43',
          '0x2599443408cdb65c811611ef0f6b0aa4ac75624823fca394f22f8898c1440d5d',
          [ZK_MONEY_RELATIONS_LIB_HASH],
        ),
        name: 'zk.money frozen deposit refund verifier',
        description:
          'Verifies refunds of deposits that reached Aztec but were unspent when the zk.money portal was frozen. Generated without the zero-knowledge option.',
        sourceLink: `${ZK_MONEY_CIRCUITS}frozen_deposit_refund`,
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        knownDeployments: [
          {
            address: zkMoneyDiscovery.getContract('FrozenDepositRefundVerifier')
              .address,
          },
          {
            address: zkMoneyDiscovery.getContract(
              'FrozenDepositRefundVerifier_sUSDS',
            ).address,
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'barretenberg',
          'verificationSteps-zkmoney',
        ),
      },
      {
        hash: getVerifierKeyHash(
          zkMoneyDiscovery,
          [
            'UnprocessedDepositRefundVerifier',
            'UnprocessedDepositRefundVerifier_sUSDS',
          ],
          '0x080b44509f327b7b0ee935247a069be5def58e0edf1b52721d9c42f5918c390c',
          '0x3ea198cde16f8721f12298a5e60de6838d18cc87753fa9a9481c6292e4a94f09',
          [ZK_MONEY_RELATIONS_LIB_HASH],
        ),
        name: 'zk.money unprocessed deposit refund verifier',
        description:
          'Verifies refunds of deposits that had not reached Aztec when the zk.money portal was frozen. Generated without the zero-knowledge option.',
        sourceLink: `${ZK_MONEY_CIRCUITS}unprocessed_deposit_refund`,
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        knownDeployments: [
          {
            address: zkMoneyDiscovery.getContract(
              'UnprocessedDepositRefundVerifier',
            ).address,
          },
          {
            address: zkMoneyDiscovery.getContract(
              'UnprocessedDepositRefundVerifier_sUSDS',
            ).address,
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'barretenberg',
          'verificationSteps-zkmoney',
        ),
      },
      {
        hash: getVerifierKeyHash(
          zkMoneyV6Discovery,
          ['FrozenNotesRefundVerifier'],
          '0x2249c28908d7fb322c39421e6c030c96dddbd364163e5b41f378a21953a58135',
          '0x548185f9efc19f851980ec0328bd9cf4e8e7bd7faa823bda8aec68ccde700fc3',
        ),
        name: 'zk.money v6 frozen notes refund verifier',
        description:
          'Verifies refunds of notes that were unspent when a zk.money v6 portal froze. Generated with the zero-knowledge option.',
        sourceLink: `${ZK_MONEY_V6_CIRCUITS}frozen_notes_refund`,
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        knownDeployments: [
          {
            address: zkMoneyV6Discovery.getContract('FrozenNotesRefundVerifier')
              .address,
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'barretenberg',
          'verificationSteps-zkmoneyv6',
        ),
      },
      {
        hash: getVerifierKeyHash(
          zkMoneyV6Discovery,
          ['FrozenDepositsRefundVerifier'],
          '0x2710bacfccd5568bb732fc67370c3ce2ac817002ea02a099baa47ea42586544f',
          '0x8b474ade271d50ce657dc9992d426db5fd8eea042803080355cb2291be45432b',
        ),
        name: 'zk.money v6 frozen deposits refund verifier',
        description:
          'Verifies refunds of deposits that reached Aztec but were unspent when a zk.money v6 portal froze. Generated with the zero-knowledge option.',
        sourceLink: `${ZK_MONEY_V6_CIRCUITS}frozen_deposits_refund`,
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        knownDeployments: [
          {
            address: zkMoneyV6Discovery.getContract(
              'FrozenDepositsRefundVerifier',
            ).address,
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'barretenberg',
          'verificationSteps-zkmoneyv6',
        ),
      },
      {
        hash: getVerifierKeyHash(
          zkMoneyV6Discovery,
          ['UnprocessedDepositRefundVerifier'],
          '0x1597ef3e1caf60ec4a7d845d676b580e64933bce926ff8cef4f1a80ac000ccec',
          '0xcfacecd08ff16303f5000fccf609cf80c51363678d1b1acd51d9476de9cfdc89',
        ),
        name: 'zk.money v6 unprocessed deposit refund verifier',
        description:
          'Verifies refunds of deposits that had not reached Aztec when a zk.money v6 portal froze. Generated with the zero-knowledge option.',
        sourceLink: `${ZK_MONEY_V6_CIRCUITS}unprocessed_deposit_refund`,
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        knownDeployments: [
          {
            address: zkMoneyV6Discovery.getContract(
              'UnprocessedDepositRefundVerifier',
            ).address,
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'barretenberg',
          'verificationSteps-zkmoneyv6',
        ),
      },
      {
        hash: getVerifierKeyHash(
          zkMoneyV6Discovery,
          ['ResolverVerifier'],
          '0x012486c74ac5045c0bd91bde9cbbf5f815d2d4761eb54601f0b0c5840dac28ff',
          '0xf09fea5d02f2348a9e442aaf846a7b9805f4b15264ceb4d3ba4bd1ed09f3d27d',
          [
            '0x828f194959938caf18480eccaf0b72a4be00471ef1e49f9c1577ac6182315210',
            '0xcac36305f0ae33c6dccd29ba11c4715f64459cebb27085a02ccf8edfbdf9941e',
          ],
        ),
        name: 'zk.money v6 resolver verifier',
        description:
          'Verifies that the secret behind a deposit address returned for a zk.money name was derived from the registered user and resolver operator keys, and binds the address to the registered Aztec address. Compiled with the Aztec 6.0.0 toolchain and generated with the zero-knowledge option.',
        sourceLink: ZK_MONEY_V6_RESOLVER_CIRCUIT,
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        knownDeployments: [
          {
            address: zkMoneyV6Discovery.getContract('ResolverVerifier').address,
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'barretenberg',
          'verificationSteps-zkmoneyv6-resolver',
        ),
      },
      {
        hash: getResolverVerifierKeyHash(),
        name: 'zk.money resolver verifier',
        description:
          'Verifies that the secret behind a deposit address returned for a zk.money name was derived from the registered user and resolver operator keys, and binds the address to the registered Aztec address. Generated with the zero-knowledge option.',
        sourceLink: `${ZK_MONEY_CIRCUITS}resolver_circuit`,
        proofSystem: ZK_CATALOG_TAGS.Plonk.UltraHonk,
        knownDeployments: [
          {
            address: zkMoneyDiscovery.getContract('ResolverVerifier').address,
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'barretenberg',
          'verificationSteps-zkmoney',
        ),
      },
    ],
  },
}
