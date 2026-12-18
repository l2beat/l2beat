import { assert, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { ZK_CATALOG_TAGS } from '../../common/zkCatalogTags'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'

const TACIT_COMMIT = 'f08f0319cce87b83621a0d6d9c3aaaea5764eb2b'
const TACIT_TREE = `https://github.com/z0r0z/tacit/tree/${TACIT_COMMIT}`
const TACIT_BLOB = `https://github.com/z0r0z/tacit/blob/${TACIT_COMMIT}`

const discovery = new ProjectDiscovery('tacit-starfish')
const CHAIN = discovery.getContract('TacitBlocksV2')
const ZIREN_VERIFIER = discovery.getContract('ZirenShrinkVerifier')
const SP1_VERIFIER = discovery.getContract('SP1VerifierPraxis')
assert(
  CHAIN.sinceTimestamp !== undefined,
  'The chain must have a sinceTimestamp',
)

export const starfishprover: BaseProject = {
  id: ProjectId('starfishprover'),
  slug: 'starfishprover',
  name: 'Starfish',
  shortName: undefined,
  addedAt: UnixTime.fromDate(new Date('2026-12-17')),
  statuses: {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      'Proof system of Tacit Starfish. Every block is proven twice, with Ziren and with SP1 Hypercube.',
    links: {
      websites: ['https://tacit.finance/starfish/'],
      documentation: [`${TACIT_BLOB}/docs/V2-README.md`],
      repositories: [
        `${TACIT_TREE}/contracts/starfish`,
        'https://github.com/z0r0z/Ziren',
      ],
    },
    badges: [],
  },
  zkCatalogInfo: {
    creator: 'Tacit',
    techStack: {
      zkVM: [
        ZK_CATALOG_TAGS.STARK.Ziren,
        ZK_CATALOG_TAGS.STARK.Plonky3,
        ZK_CATALOG_TAGS.ISA.RISCV64,
        ZK_CATALOG_TAGS.Field.KoalaBear,
        ZK_CATALOG_TAGS.Other.CustomCircuits,
      ],
      finalWrap: [
        ZK_CATALOG_TAGS.Groth16.SP1_v6_1_0,
        ZK_CATALOG_TAGS.curve.BN254,
      ],
    },
    proofSystemInfo: readProjectMarkdown('starfishprover', 'proofSystemInfo'),
    trustedSetups: [
      {
        proofSystem: ZK_CATALOG_TAGS.Groth16.SP1_v6_1_0,
        ...TRUSTED_SETUPS.TacitPraxis,
      },
      {
        proofSystem: ZK_CATALOG_TAGS.STARK.Ziren,
        ...TRUSTED_SETUPS.TransparentSetup,
      },
    ],
    projectsForTvs: [
      {
        projectId: ProjectId('tacit-starfish'),
        sinceTimestamp: UnixTime(CHAIN.sinceTimestamp),
      },
    ],
    verifierHashes: [
      {
        hash: discovery.getContractValue<string>(
          'SP1VerifierPraxis',
          'VERIFIER_HASH',
        ),
        name: 'SP1 Hypercube Groth16 v6.1.0 with the Tacit Praxis key',
        sourceLink: `${TACIT_TREE}/ceremony-phase2/final`,
        proofSystem: ZK_CATALOG_TAGS.Groth16.SP1_v6_1_0,
        knownDeployments: [{ address: SP1_VERIFIER.address }],
        verificationStatus: 'notVerified',
        description:
          'SHA256 hash of the verifying key that the ceremony published. The constants in the deployed verifier equal those in the published one. The key was not rebuilt from the ceremony files.',
      },
      {
        hash: discovery.getContractValue<string>(
          'ZirenBlockVerifier',
          'SHRINK_CODEHASH',
        ),
        name: 'Ziren shrink verifier of the Starfish block program',
        sourceLink: `${TACIT_BLOB}/contracts/starfish/programs/pins.json`,
        proofSystem: ZK_CATALOG_TAGS.STARK.Ziren,
        knownDeployments: [{ address: ZIREN_VERIFIER.address }],
        verificationStatus: 'notVerified',
        verificationSteps:
          'Not regenerated. Its inputs are published: the [Ziren fork](https://github.com/z0r0z/Ziren/tree/starfish-beta) at `9dad0989406fb25943e8ffd2945a7abc8e5b321f` and the [generator](https://github.com/z0r0z/OPSuccinct/tree/49c8fdf9dcfafc6ca54eb07b13b45f1baee706a0). But the build script `contracts/starfish/programs/ziren-entry.sh` starts from the recursion output of a proven block, which is not published.',
        description:
          'Custom verifier ID: code hash of the generated verifier contract, which fixes the block program it accepts.',
      },
    ],
  },
}
