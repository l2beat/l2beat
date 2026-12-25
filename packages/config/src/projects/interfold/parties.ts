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
  text: 'Publish each release on IPFS with a build recipe that gives the same hash.',
} as const

export function interfoldParties(v: {
  decryptionThreshold: number
  members: number
  safeA: string
  exitDays: number
}) {
  const upgradeDelay = `Delay every change to the escrow and its exit fee by ${v.exitDays + 7} days, 7 more than leaving takes.`
  return defineParties({
    scope:
      'Lock FOLD on Ethereum, cast a secret ballot in an Interfold governance vote and withdraw the FOLD.',
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'The total of each option is public and can reveal how a voter with outsized weight voted. The latest vote, in October 2026, had ballots for 52 addresses.',
        improvement: {
          to: 'good',
          text: 'Prove the winning option without publishing the total of each option.',
        },
        sources: [
          {
            title: 'Addresses per vote',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/interfold/verificationSteps-tallySetup.md#count-the-addresses-in-a-vote',
            checked: '2026-12-24',
          },
          {
            title: 'Random weight against subset-sum matching',
            url: GOV + 'app/plugins/crispVoting/utils/ballotWeight.ts#L38-L65',
          },
          {
            title: 'Interfold: the public result can show how a voter voted',
            url: INTERFOLD + 'docs/pages/governance.mdx?plain=1#L246-L248',
          },
        ],
      },
    },
    app: {
      who: 'Interfold, built by Gnosis Guild, which hosts the governance app',
      privacy: {
        sentiment: 'bad',
        text: 'Interfold can change the page at any visit and read your choice before encryption.',
        improvement: RELEASE,
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        verdict: 'Can change vote',
        text: 'The same page can encrypt a different choice. Your wallet shows only a commitment, which does not reveal the change.',
        improvement: RELEASE,
        sources: [
          {
            title: 'Ballot fields signed by the voter',
            url:
              GOV + 'app/plugins/crispVoting/utils/ballotDigest.ts#L138-L162',
          },
        ],
      },
    },
    servers: {
      who: "Interfold's ballot server and its blockchain read endpoints",
      privacy: {
        sentiment: 'bad',
        text: "Interfold's node gives your browser the key that encrypts your ballot. With a false key Interfold can read your choice. Your ballot then does not count, which the same node can hide from you.",
        improvement: {
          to: 'good',
          text: "Publish a release with a setting for the user's own node.",
        },
        sources: [
          {
            title: 'The key is checked against a value from the same endpoint',
            url: `${GOV}app/plugins/crispVoting/hooks/useCommitteeKeyCheck.ts#L68-L90`,
          },
          {
            title: 'Chain reads go to the CRISP server first',
            url: `${GOV}app/constants.ts#L73-L85`,
          },
        ],
      },
      liveness: {
        sentiment: 'warning',
        text: "The app reads the blockchain only through Interfold's two endpoints. Your own node replaces them only in a build you make yourself.",
        improvement: {
          to: 'good',
          text: "Publish a release with a setting for the user's own node.",
        },
        sources: [
          {
            title:
              'The app reads from the CRISP server, then from its own relay',
            url: GOV + 'app/constants.ts#L73-L102',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'Your wallet signs a commitment to the encrypted ballot. The server cannot submit a different one.',
        sources: [
          {
            title: 'Ballot fields signed by the voter',
            url:
              GOV + 'app/plugins/crispVoting/utils/ballotDigest.ts#L138-L162',
          },
          {
            title: "The circuit accepts a vote only with the voter's signature",
            url: CRISP + 'circuits/bin/crisp_onchain/src/main.nr#L160-L176',
          },
        ],
      },
    },
    keyholders: {
      who: `Two ${v.safeA} multisigs with the same signers, Interfold's ballot signer, ${v.members} ciphernodes`,
      privacy: {
        sentiment: 'bad',
        text: `Any ${v.decryptionThreshold} of the ${v.members} ciphernodes drawn for a vote can decrypt every ballot in it. Either Interfold multisig can shrink the committee of future votes or replace the program that adds up the ballots without notice.`,

        improvement: {
          to: 'warning',
          text: 'Publish a build recipe for the program that adds up the ballots and for an enclave image that every ciphernode proves it runs. Delay changes to the program and the committee size by 7 days.',
        },
        sources: [
          {
            title:
              'Interfold: T + 1 colluding members decrypt individual ballots',
            url: INTERFOLD + 'docs/pages/governance.mdx?plain=1#L244-L245',
          },
          {
            title: 'Committee sizes and decryption thresholds (T + 1)',
            url:
              INTERFOLD +
              'packages/interfold-contracts/contracts/lib/BfvProtocol.sol#L51-L64',
          },
          { section: 'upgrades-and-governance' },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: "Every ballot needs a signature from Interfold's server, even one you submit from your own wallet. Without it you cannot vote. Either Interfold multisig can also lock your FOLD by upgrading the escrow.",

        improvement: {
          to: 'warning',
          text: `Accept ballots onchain without Interfold's signature. ${upgradeDelay}`,
        },
        sources: [
          {
            title: 'Required input availability signature',
            url:
              CRISP +
              'packages/crisp-contracts/contracts/CRISPProgram.sol#L723-L733',
          },
          { section: 'upgrades-and-governance' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `Either Interfold multisig, both ${v.safeA} with the same signers, can upgrade the escrow without notice and take your locked FOLD.`,

        improvement: {
          to: 'warning',
          text: upgradeDelay,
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
        text: 'Breaking elliptic curves opens no recorded ballot directly. An attacker can pass off one ballot per vote as the total, which the ciphernodes then decrypt and publish.',

        improvement: {
          to: 'good',
          text: 'Prove the winning option without publishing the total of each option. Have ciphernodes recompute that total before they decrypt it and accept only ballots with post-quantum signatures and proofs.',
        },
        sources: [
          {
            title: 'Ciphernodes decrypt the total that the contract accepted',
            url:
              INTERFOLD +
              'crates/orchestration/keyshare/src/effects/create_decryption_share.rs#L16-L82',
          },
          {
            title: 'The ballot verifier is a zero-knowledge Honk verifier',
            url:
              CRISP +
              'packages/crisp-contracts/contracts/verifiers/CRISPOnchainVerifier.sol#L2510',
          },
          {
            title:
              'Ballots are encrypted with BFV, whose security rests on lattices (RLWE)',
            url: INTERFOLD + 'crates/bfv/params/README.md?plain=1#L130-L132',
          },
        ],
      },
      // The ballot and decryption proofs use Aztec Ignition (176 participants).
      // The tally proof uses challenge_0085 of the Perpetual Powers of Tau, so
      // 84 contributions. The weaker setup decides.
      safety: {
        ...setupPower(
          TRUSTED_SETUPS.Halo2KZG,
          'Whoever holds the secrets of all 84 contributions to the trusted setup of the tally proof can forge the result of a vote. A forged proof cannot touch your locked FOLD.',
        ),
        sources: [
          {
            title:
              'The tally verifier holds the setup point after contribution 84',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/interfold/verificationSteps-tallySetup.md#match-the-tally-verifier-to-its-trusted-setup',
            checked: '2026-12-24',
          },
        ],
      },
    },
  })
}

export const interfoldAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Vote',
    text: 'Keep the random weight on, which blurs your exact voting power in the totals.',
  },
]
