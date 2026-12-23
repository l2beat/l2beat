import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

const GOV =
  'https://github.com/theinterfold/the-interfold-governance/blob/79c39e5c24d082b8556f15298236d98ed4cfcff4/'
const CRISP =
  'https://github.com/theinterfold/CRISP/blob/5f3ddfd895fa968a46df8928039c913a9f62a754/'
const INTERFOLD =
  'https://github.com/theinterfold/interfold/blob/a2d7e854570e45655111a879179e3813c0202ba5/'

const RELEASE = {
  to: 'good',
  text: 'Publish a release that users can rebuild and load by its hash.',
} as const

export function interfoldParties(v: {
  decryptionThreshold: number
  members: number
  safeA: string
  safeB: string
}) {
  return defineParties({
    scope:
      'Cast a private Interfold governance ballot on Ethereum before voting closes and recover the locked FOLD.',
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'Totals per option can reveal how a voter with outsized weight voted.',
        improvement: {
          to: 'good',
          text: 'Prove the winning option without publishing the total of each option.',
        },
        sources: [
          {
            contract: 'CRISPProgramV4',
            title: 'Inputs carry only a commitment to the ciphertext',
          },
          {
            title: 'Votes, updates and masks share one circuit',
            url: `${CRISP}circuits/bin/crisp_onchain/src/main.nr#L28-L58`,
          },
          {
            title: 'Random weight against subset-sum matching',
            url: `${GOV}app/plugins/crispVoting/utils/ballotWeight.ts#L38-L65`,
          },
          {
            title: 'Interfold: the public result can show how a voter voted',
            url: `${INTERFOLD}docs/pages/governance.mdx#L246-L248`,
          },
        ],
      },
    },
    app: {
      privacy: {
        sentiment: 'bad',
        text: 'Interfold can change the page to read your choice before encryption.',
        improvement: RELEASE,
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
          {
            title: 'Ballot fields signed by the voter',
            url:
              GOV + 'app/plugins/crispVoting/utils/ballotDigest.ts#L138-L160',
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        verdict: 'Can change vote',
        text: 'The page can encrypt a different choice. Your wallet shows a commitment that conceals the vote.',
        improvement: RELEASE,
        sources: [
          {
            title: 'Ballot fields signed by the voter',
            url:
              GOV + 'app/plugins/crispVoting/utils/ballotDigest.ts#L138-L160',
          },
        ],
      },
    },
    servers: {
      privacy: {
        sentiment: 'good',
        text: 'The ballot leaves the browser only as ciphertext with its proof.',
        sources: [
          {
            title: 'Chain reads go to the CRISP server first',
            url: `${GOV}app/constants.ts#L73-L85`,
          },
          {
            title: 'Ballots are sent to the CRISP server',
            url: `${GOV}app/plugins/crispVoting/utils/pendingSubmission.ts#L188-L202`,
          },
        ],
      },
      liveness: {
        sentiment: 'warning',
        text: 'Both read endpoints belong to Interfold. Using your own node requires modifying the app. You still need Interfold’s ballot signature.',
        improvement: {
          to: 'good',
          text: "Publish a release with a setting for the user's own node.",
        },
        sources: [
          {
            title: 'Chain read endpoints',
            url: GOV + 'app/constants.ts#L73-L85',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'The voter signs a commitment to the encrypted ballot. The server cannot substitute another ballot after signing.',
        sources: [
          {
            title: 'Ballot fields signed by the voter',
            url:
              GOV + 'app/plugins/crispVoting/utils/ballotDigest.ts#L138-L160',
          },
          {
            title: 'Ballot circuit',
            url: CRISP + 'circuits/bin/crisp_onchain/src/main.nr#L28-L58',
          },
        ],
      },
    },
    keyholders: {
      privacy: {
        sentiment: 'bad',
        text: `Any ${v.decryptionThreshold} of ${v.members} ciphernodes can decrypt a round’s ballots. Either Interfold multisig can shrink future committees immediately.`,
        improvement: {
          to: 'warning',
          text: 'Accept only ciphernodes that prove they run a reproducible enclave image. Announce changes to committees and programs 7 days ahead.',
        },
        sources: [
          {
            title:
              'Interfold: T + 1 colluding members decrypt individual ballots',
            url: `${INTERFOLD}docs/pages/governance.mdx#L244-L245`,
          },
          {
            title: 'Committee sizes and decryption thresholds (T + 1)',
            url: `${INTERFOLD}packages/interfold-contracts/contracts/lib/BfvProtocol.sol#L51-L64`,
          },
          {
            contract: 'CiphernodeRegistry',
            title: 'One seat per bond owner',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: 'Interfold can withhold the CRISP signature a ballot needs, even if you submit it yourself.',
        improvement: {
          to: 'warning',
          text: "Accept ballots onchain without Interfold's signature. This also needs the Safety change below.",
        },
        sources: [
          {
            title: 'Required input availability signature',
            url:
              CRISP +
              'packages/crisp-contracts/contracts/CRISPProgram.sol#L723-L733',
          },
          { contract: 'CRISPProgramV4' },
          {
            title: 'Ballot submission',
            url:
              GOV +
              'app/plugins/crispVoting/utils/pendingSubmission.ts#L188-L202',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The same people control Safe A (${v.safeA}) and Safe B (${v.safeB}). Either can upgrade the escrow immediately or charge the entire locked amount on new exit requests.`,
        improvement: {
          to: 'warning',
          text: "Give notice of upgrades and exit fee changes that outlasts the escrow's exit by at least 7 days.",
        },
        sources: [
          { contract: 'VotingEscrow' },
          { contract: 'VotingEscrowExitQueue' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'warning',
        text: 'An elliptic-curve break leaves the lattice encryption intact. Vote totals still expose some large voters.',
        improvement: {
          to: 'good',
          text: 'The Public change above covers this too.',
        },
        sources: [
          {
            title: 'Key shares are BFV-encrypted to each recipient',
            url: `${INTERFOLD}docs/pages/internals/dkg.mdx#L54`,
          },
          {
            title: 'The ballot verifier is a zero-knowledge Honk verifier',
            url: `${CRISP}packages/crisp-contracts/contracts/verifiers/CRISPOnchainVerifier.sol#L2510`,
          },
          {
            title: 'The prover masks each witness with three random rows',
            url: 'https://github.com/AztecProtocol/aztec-packages/blob/0219f11d8133970df3974fe5ae65e006bf8c193a/barretenberg/cpp/src/barretenberg/constants.hpp#L39-L44',
          },
          {
            title: 'Each ballot is encrypted with fresh randomness',
            url: `${INTERFOLD}crates/zk/witness/src/threshold/user_data_encryption.rs#L285-L287`,
          },
        ],
      },
      safety: setupPower(
        TRUSTED_SETUPS.AztecIgnition,
        'The proofs rely on the public Aztec Ignition ceremony.',
      ),
    },
  })
}

export const interfoldAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Vote',
    text: 'Keep the random weight on, which blurs your exact voting power in the totals.',
  },
]
