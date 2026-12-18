import { ChainSpecificAddress, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { ZK_CATALOG_TAGS } from '../../common/zkCatalogTags'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'

export const risc0: BaseProject = {
  id: ProjectId('risc0'),
  slug: 'risc0',
  name: 'RISC Zero',
  shortName: undefined,
  aliases: ['Risc0'],
  addedAt: UnixTime.fromDate(new Date('2025-07-21')),
  statuses: {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      'RISC Zero (Risc0) is a zkVM proving system for RISC-V programs.',
    links: {
      websites: ['https://risczero.com'],
      documentation: ['https://dev.risczero.com/'],
      repositories: ['https://github.com/risc0/risc0'],
      socialMedia: [
        'https://x.com/RiscZero',
        'https://youtube.com/@risczero',
        'https://discord.com/invite/risczero',
      ],
    },
    badges: [],
  },
  milestones: [
    {
      title: 'rv32im circuit soundness vulnerability',
      url: 'https://x.com/RiscZero/status/1935404812146725042',
      date: '2025-06-18T00:00:00Z',
      description:
        'risc0-zkVM 2.1.0 fixes a missing rv32im constraint that affected any 3-register RISC-V instruction.',
      type: 'incident',
    },
    {
      title: 'Underconstrained division vulnerability',
      url: 'https://x.com/RiscZero/status/1952503598056882225',
      date: '2025-08-05T00:00:00Z',
      description:
        'Release of risc0-zkVM 2.2.0 with a fix of a signed integer division soundness vulnerability.',
      type: 'incident',
    },
    {
      title: 'Critical malicious host vulnerability',
      url: 'https://x.com/RiscZero/status/1973490104883990791',
      date: '2025-10-02T00:00:00Z',
      description:
        'risc0-zkvm 2.3.2 and 3.0.3 fix a bug letting a malicious host write anywhere in guest memory.',
      type: 'incident',
    },
    {
      title: 'Groth16 claim substitution vulnerability',
      url: 'https://github.com/risc0/risc0-ethereum/security/advisories/GHSA-mm6c-35cm-g4x2',
      date: '2026-11-11T00:00:00Z',
      description:
        'risc0-zkvm 3.1.0 fixes a bug that let one valid Groth16 receipt prove any claim.',
      type: 'incident',
    },
    {
      title: 'Under-constrained circuits allow forged receipts',
      url: 'https://github.com/risc0/risc0-ethereum/security/advisories/GHSA-q269-jqj2-29mg',
      date: '2026-12-15T00:00:00Z',
      description:
        'risc0-zkvm 3.2.0 fixes three circuit bugs that let a prover forge receipts that v3.1.0 accepts.',
      type: 'incident',
    },
  ],
  zkCatalogInfo: {
    creator: 'RISC Zero',
    techStack: {
      zkVM: [
        ZK_CATALOG_TAGS.STARK.RISC0,
        ZK_CATALOG_TAGS.ISA.RISCV32,
        // ZK_CATALOG_TAGS.Arithmetization.AIR,
        ZK_CATALOG_TAGS.Field.BabyBear,
      ],
      finalWrap: [
        ZK_CATALOG_TAGS.Groth16.Risc0_v3_2_0,
        ZK_CATALOG_TAGS.Groth16.Risc0_v3_1_0,
        ZK_CATALOG_TAGS.curve.BN254,
        // ZK_CATALOG_TAGS.Arithmetization.R1CS,
        // ZK_CATALOG_TAGS.PCS.KZG,
      ],
    },
    proofSystemInfo: readProjectMarkdown('risc0', 'proofSystemInfo'),
    trustedSetups: [
      {
        proofSystem: ZK_CATALOG_TAGS.Groth16.Risc0_v3_2_0,
        ...TRUSTED_SETUPS.Risc0Groth16_v3_2_0,
      },
      {
        proofSystem: ZK_CATALOG_TAGS.Groth16.Risc0_v3_1_0,
        ...TRUSTED_SETUPS.Risc0Groth16_v3_1_0,
      },
      // 2024 setup of the verifiers up to v3.0.0, all estopped after GHSA-mm6c-35cm-g4x2
      // {
      //   proofSystem: ZK_CATALOG_TAGS.Groth16.Snarkjs,
      //   ...TRUSTED_SETUPS.Risc0,
      // },
    ],
    projectsForTvs: [
      {
        projectId: ProjectId('taiko'),
        sinceTimestamp: UnixTime(1730452800),
      },
      {
        projectId: ProjectId('bob'),
        sinceTimestamp: UnixTime(1752703200),
        untilTimestamp: UnixTime(1789547003), // 2026-09-16 respected game type back to PermissionedDisputeGame
      },
      {
        projectId: ProjectId('megaeth'),
        sinceTimestamp: UnixTime(1763954183),
        untilTimestamp: UnixTime(1795583015), // 2026-11-25 its router's last route was removed
      },
      {
        projectId: ProjectId('soon'),
        sinceTimestamp: UnixTime(1765180787),
        untilTimestamp: UnixTime(1785292451), // 2026-07-29 OptimismPortal reads the permissioned L2OutputOracle
      },
      {
        projectId: ProjectId('base'),
        sinceTimestamp: UnixTime(1779825599), // 2026-05-26 AggregateVerifier upgrade
        untilTimestamp: UnixTime(1790627891), // 2026-09-28 Cobalt upgrade, TEE signer registration no longer uses RISC Zero
      },
      {
        projectId: ProjectId('roninnetwork'),
        sinceTimestamp: UnixTime(1780557929), // Kailua KailuaTreasury deployed (not yet active)
        untilTimestamp: UnixTime(1788777107), // 2026-09-07 respected game type back to PermissionedDisputeGame
      },
    ],
    verifierHashes: [
      // {
      //   hash: '0xa42b7a9c647b7bea4f92660bfd9cd3c5afc91b4c40773f9fb410eb55c8402e40',
      //   name: 'RiscZero v2.2.0',
      //   sourceLink: 'https://github.com/risc0/risc0/tree/v2.2.0/risc0',
      //   proofSystem: ZK_CATALOG_TAGS.Groth16.Snarkjs,
      //   knownDeployments: [
      //     {
      //       address: ChainSpecificAddress.fromLong(
      //         'ethereum',
      //         '0xafB31f5b70623CDF4b20Ada3f7230916A5A79df9',
      //       ),
      //       // estopped after GHSA-mm6c-35cm-g4x2, so no project can reach it
      //       overrideUsedIn: [],
      //     },
      //   ],
      //   verificationStatus: 'successful',
      //   attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
      //   verificationSteps: readProjectMarkdown(
      //     'risc0',
      //     'verificationSteps-0xa42b7a9c',
      //   ),
      //   description:
      //     'Custom verifier ID: SHA256 hash of the following values abi packed together: the bytes32 value of internal pure function verifier_key_digest() of the RiscZeroGroth16Verifier.sol, bytes32 value of `control_root` and bytes32 value of `bn254_control_id` of contract constructor values.',
      // },
      // {
      //   hash: '0x10ab33bc472e3e9024d89e512d33781519ba9b1621e4fe0ffd80cd20523062a8',
      //   name: 'RiscZero v3.0.0',
      //   sourceLink: 'https://github.com/risc0/risc0/tree/v3.0.0/risc0',
      //   proofSystem: ZK_CATALOG_TAGS.Groth16.Snarkjs,
      //   knownDeployments: [
      //     {
      //       address: ChainSpecificAddress.fromLong(
      //         'ethereum',
      //         '0x2a098988600d87650Fb061FfAff08B97149Fa84D',
      //       ),
      //       // estopped after GHSA-mm6c-35cm-g4x2, so no project can reach it
      //       overrideUsedIn: [],
      //     },
      //     // {
      //     //   address: ChainSpecificAddress.fromLong(
      //     //     'ethereum',
      //     //     '0x7CCA385bdC790c25924333F5ADb7F4967F5d1599',
      //     //   ),
      //     // },
      //     {
      //       address: ChainSpecificAddress.fromLong(
      //         'ethereum',
      //         '0x411e56a890c5fe0712f6F345977815Ba8E7785C3',
      //       ),
      //     },
      //   ],
      //   verificationStatus: 'successful',
      //   attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
      //   verificationSteps: readProjectMarkdown(
      //     'risc0',
      //     'verificationSteps-0x10ab33bc',
      //   ),
      //   description:
      //     'Custom verifier ID: SHA256 hash of the following values abi packed together: the bytes32 value of internal pure function verifier_key_digest() of the RiscZeroGroth16Verifier.sol, bytes32 value of `control_root` and bytes32 value of `bn254_control_id` of contract constructor values.',
      // },
      // {
      //   hash: '0xf5904d2c6c6ecb457efb46a01d9ae0a11c666ad6c70668ce3df9b6b28604da3b',
      //   name: 'RiscZero v3.1.0',
      //   proofSystem: ZK_CATALOG_TAGS.Groth16.Risc0_v3_1_0,
      //   knownDeployments: [
      //     {
      //       address: ChainSpecificAddress.fromLong(
      //         'ethereum',
      //         '0x953814e6dfC46d007557B511Dc4F2954dAaf2c9e',
      //       ),
      //       // its only route, 0x8b38038c, is estopped, so no project can reach it
      //       overrideUsedIn: [],
      //     },
      //   ],
      //   verificationStatus: 'notVerified',
      //   description:
      //     'Custom verifier ID: SHA256 hash of the following values abi packed together: the bytes32 value of internal pure function verifier_key_digest() of the RiscZeroGroth16Verifier.sol, bytes32 value of `control_root` and bytes32 value of `bn254_control_id` of contract constructor values. The contract code equals v3.0.0. Its Groth16 verifying key and `bn254_control_id` match risc0 v3.1.0, its `control_root` matches no release. The verifying key comes from trusted setup 2026-10-20.1, whose phase 2 has a single contribution.',
      // },
      {
        hash: '0x92247cd0d76d60c5e24e4060de2028647c1688087b2e1e4513ebddf045551c0a',
        name: 'RiscZero v3.2.0',
        sourceLink: 'https://github.com/risc0/risc0/tree/v3.2.0/risc0',
        proofSystem: ZK_CATALOG_TAGS.Groth16.Risc0_v3_2_0,
        knownDeployments: [
          {
            address: ChainSpecificAddress.fromLong(
              'ethereum',
              '0x1C41Bfb0C782a517B68ac7aD6e737aFE3f85d7d3',
            ),
          },
        ],
        verificationStatus: 'notVerified',
        description:
          'Custom verifier ID: SHA256 hash of the following values abi packed together: the bytes32 value of internal pure function verifier_key_digest() of the RiscZeroGroth16Verifier.sol, bytes32 value of `control_root` and bytes32 value of `bn254_control_id` of contract constructor values. The verifying key, `control_root` and `bn254_control_id` match risc0-ethereum v3.2.0. The verifying key comes from trusted setup 2026-12-01.1, whose phase 2 has a single contribution.',
      },
      {
        hash: '0x88492a617f432f3c03449951b7cdaf0db75b27058a52ef935ac06c01d5d4b384',
        name: 'RiscZero v3.1.0 (control root 0xe6feef13)',
        sourceLink: 'https://github.com/risc0/risc0/tree/v3.1.0/risc0',
        proofSystem: ZK_CATALOG_TAGS.Groth16.Risc0_v3_1_0,
        knownDeployments: [
          {
            address: ChainSpecificAddress.fromLong(
              'ethereum',
              '0x8c915b5071206C6E328BC18529586c513408aB3b',
            ),
          },
        ],
        verificationStatus: 'notVerified',
        description:
          'Custom verifier ID: SHA256 hash of the following values abi packed together: the bytes32 value of internal pure function verifier_key_digest() of the RiscZeroGroth16Verifier.sol, bytes32 value of `control_root` and bytes32 value of `bn254_control_id` of contract constructor values. The verifying key, `control_root` and `bn254_control_id` match risc0 v3.1.0. The verifying key comes from trusted setup 2026-10-20.1, whose phase 2 has a single contribution. It accepts forged receipts (GHSA-q269-jqj2-29mg) until RISC Zero stops it.',
      },
      // {
      //   hash: '0x79325d9dc09af1afcea4dbf04db9fada7a71846045ad56daa1996bbebf9468d8',
      //   name: 'RiscZero v1.0.0',
      //   sourceLink: 'https://github.com/risc0/risc0/tree/v1.0.0/risc0',
      //   proofSystem: ZK_CATALOG_TAGS.Groth16.Snarkjs,
      //   knownDeployments: [
      //     {
      //       address: ChainSpecificAddress.fromLong(
      //         'ethereum',
      //         '0xf70aBAb028Eb6F4100A24B203E113D94E87DE93C',
      //       ),
      //       // route 0x310fe598 is estopped, so no project can reach it
      //       overrideUsedIn: [],
      //     },
      //   ],
      //   verificationStatus: 'successful',
      //   attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
      //   verificationSteps: readProjectMarkdown(
      //     'risc0',
      //     'verificationSteps-0x79325d9d',
      //   ),
      //   description:
      //     'Custom verifier ID: SHA256 hash of the following values abi packed together: the bytes32 value of internal pure function verifier_key_digest() of the RiscZeroGroth16Verifier.sol, bytes32 value of `control_root` and bytes32 value of `bn254_control_id` of contract constructor values.',
      // },
      // {
      //   hash: '0x0000000000000000000000000000000000000000000000000000000000000000',
      //   name: 'Kailua v1.2.0 verifier',
      //   sourceLink:
      //     'https://github.com/boundless-xyz/kailua/tree/v1.2.0/crates/contracts',
      //   proofSystem: ZK_CATALOG_TAGS.Groth16.Snarkjs,
      //   knownDeployments: [
      //     {
      //       address: ChainSpecificAddress.fromLong(
      //         'ethereum',
      //         '0xa23bf38299bbCbAA01b9ea8a1d3412D9f405b97d',
      //       ),
      //       // BOB's Kailua game is no longer respected
      //       overrideUsedIn: [],
      //     },
      //   ],
      //   verificationStatus: 'notVerified',
      //   attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
      //   description:
      //     'Kailua v1.2.0 introduces a dedicated KailuaVerifier wrapper contract (deployed behind a proxy) that gates proof verification with optional fault-proof permits before delegating to the underlying RISC Zero verifier at `RISC_ZERO_VERIFIER`.',
      // },
      // {
      //   hash: '0x55c1a9d623f4b589ad496bf8fde885abfafbcbf0129c67f1dbc78c8430b69eaf',
      //   name: 'RiscZero v2.0.0-rc.3',
      //   sourceLink: 'https://github.com/risc0/risc0/tree/v2.0.0-rc.3/risc0',
      //   proofSystem: ZK_CATALOG_TAGS.Groth16.Snarkjs,
      //   knownDeployments: [
      //     {
      //       address: ChainSpecificAddress.fromLong(
      //         'ethereum',
      //         '0x20ff7C2Cf391a5F096A2Cc181cb41916680f8E97',
      //       ),
      //       // route 0x9f39696c is estopped, so no project can reach it
      //       overrideUsedIn: [],
      //     },
      //   ],
      //   verificationStatus: 'successful',
      //   attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
      //   verificationSteps: readProjectMarkdown(
      //     'risc0',
      //     'verificationSteps-0x55c1a9d6',
      //   ),
      //   description:
      //     'Custom verifier ID: SHA256 hash of the following values abi packed together: the bytes32 value of internal pure function verifier_key_digest() of the RiscZeroGroth16Verifier.sol, bytes32 value of `control_root` and bytes32 value of `bn254_control_id` of contract constructor values.',
      // },
      // {
      //   hash: '0x23aae7a460d8470faa11d2b75a9005eee1d3e0bce0e88ac2288f1ada4e4664df',
      //   name: 'RiscZero v2.1.0',
      //   sourceLink: 'https://github.com/risc0/risc0/tree/v2.1.0/risc0',
      //   proofSystem: ZK_CATALOG_TAGS.Groth16.Snarkjs,
      //   knownDeployments: [
      //     {
      //       address: ChainSpecificAddress.fromLong(
      //         'ethereum',
      //         '0x54aCE3ED46529B4d4F3770C8Bad5dDC48717B9bF',
      //       ),
      //       // route 0xf536085a is estopped, so no project can reach it
      //       overrideUsedIn: [],
      //     },
      //   ],
      //   verificationStatus: 'successful',
      //   attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
      //   verificationSteps: readProjectMarkdown(
      //     'risc0',
      //     'verificationSteps-0x23aae7a4',
      //   ),
      //   description:
      //     'Custom verifier ID: SHA256 hash of the following values abi packed together: the bytes32 value of internal pure function verifier_key_digest() of the RiscZeroGroth16Verifier.sol, bytes32 value of `control_root` and bytes32 value of `bn254_control_id` of contract constructor values.',
      // },
    ],
  },
}
