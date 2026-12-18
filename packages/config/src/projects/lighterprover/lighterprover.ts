import { ChainSpecificAddress, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { ZK_CATALOG_TAGS } from '../../common/zkCatalogTags'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'

export const lighterprover: BaseProject = {
  id: ProjectId('lighterprover'),
  slug: 'lighterprover',
  name: 'Lighter',
  shortName: undefined,
  addedAt: UnixTime.fromDate(new Date('2025-10-08')),
  statuses: {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      'A ZK proving system designed by Lighter for proving their DEX L2 focused on trading perpetuals.',
    links: {
      websites: ['https://lighter.xyz'],
      documentation: ['https://docs.lighter.xyz'],
      repositories: [
        'https://github.com/elliottech/lighter-prover/tree/main',
        'https://github.com/elliottech',
      ],
    },
    badges: [],
  },
  zkCatalogInfo: {
    creator: 'Lighter',
    techStack: {
      snark: [
        ZK_CATALOG_TAGS.Plonk.Plonky2,
        ZK_CATALOG_TAGS.Field.Goldilocks,
        ZK_CATALOG_TAGS.Other.CustomCircuits,
      ],
      // Lighter on Ethereum wraps over BLS12-381 since December 2026,
      // Lighter on Robinhood still wraps over BN254
      finalWrap: [
        ZK_CATALOG_TAGS.Plonk.Gnark,
        ZK_CATALOG_TAGS.curve['BLS12-381'],
        ZK_CATALOG_TAGS.curve.BN254,
      ],
    },
    proofSystemInfo: readProjectMarkdown('lighterprover', 'proofSystemInfo'),
    trustedSetups: [
      {
        proofSystem: ZK_CATALOG_TAGS.Plonk.Lighter_BLS12_381,
        ...TRUSTED_SETUPS.LighterFilecoinKZG,
      },
      {
        proofSystem: ZK_CATALOG_TAGS.Plonk.Lighter_BN254,
        ...TRUSTED_SETUPS.AztecIgnition,
      },
    ],
    projectsForTvs: [
      {
        projectId: ProjectId('lighter'),
        sinceTimestamp: UnixTime(1759356000),
      },
      {
        projectId: ProjectId('lighter-robinhood'),
        sinceTimestamp: UnixTime(1782502424), // first BatchVerification event
      },
    ],
    verifierHashes: [
      {
        hash: '0x245bcf3dfc942f94be1c973e0de8b69e44b04ab479ff0fcc3b11073dbce1d98d',
        name: 'Lighter verifier',
        proofSystem: ZK_CATALOG_TAGS.Plonk.Lighter_BLS12_381,
        knownDeployments: [
          {
            address: ChainSpecificAddress.fromLong(
              'ethereum',
              '0xc3c3fCb808Df22f817261d1F1E60250e0bF79B6C',
            ),
          },
        ],
        verificationStatus: 'notVerified',
        verificationSteps:
          'The sources for the verifier circuits are not published and thus the verifier cannot be independently regenerated.',
        description:
          'Custom verifier ID: SHA256 hash of all VK_... values from the smart contract, abi packed in the same order they are defined. BLS12-381 coordinates count as two values each, _lo before _hi.',
      },
      {
        // DesertVerifier
        hash: '0x550f8b8035a6199db17fedf12118194cb18577b37624772f56af5d3d14ed3a6a',
        name: 'Lighter Desert verifier',
        proofSystem: ZK_CATALOG_TAGS.Plonk.Lighter_BLS12_381,
        knownDeployments: [
          {
            address: ChainSpecificAddress.fromLong(
              'ethereum',
              '0x8F9e35D7d6DAee0b0Abfe3d3a384f8db3071f68C',
            ),
          },
        ],
        verificationStatus: 'notVerified',
        description:
          'Custom verifier ID: SHA256 hash of all VK_... values from the smart contract, abi packed in the same order they are defined. BLS12-381 coordinates count as two values each, _lo before _hi.',
      },
      {
        hash: '0xfad2616cae1388669be9a1a043a5eedee65413296c0bdb23ed26cb562068f94c',
        name: 'Lighter on Robinhood verifier',
        proofSystem: ZK_CATALOG_TAGS.Plonk.Lighter_BN254,
        knownDeployments: [
          {
            address: ChainSpecificAddress.fromLong(
              'robinhood',
              '0xE0B8C532B3E7186d7c1305E396925449024114D8',
            ),
          },
        ],
        verificationStatus: 'notVerified',
        verificationSteps:
          'The sources for the verifier circuits are not published and thus the verifier cannot be independently regenerated.',
        description:
          'Custom verifier ID: SHA256 hash of all VK_... values from the smart contract, abi packed in the same order they are defined.',
      },
      {
        // DesertVerifier
        hash: '0xe519ae1119a83c6ad569daf26ae1d61e9bbdac185aec5fae55c1e0a7c0aa4969',
        name: 'Lighter on Robinhood Desert verifier',
        proofSystem: ZK_CATALOG_TAGS.Plonk.Lighter_BN254,
        knownDeployments: [
          {
            address: ChainSpecificAddress.fromLong(
              'robinhood',
              '0x93c83bdA3A45241729Ce150C1e3677bA7389c0D0',
            ),
          },
        ],
        verificationStatus: 'notVerified',
        description:
          'Custom verifier ID: SHA256 hash of all VK_... values from the smart contract, abi packed in the same order they are defined.',
      },
    ],
  },
}
