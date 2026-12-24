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
  const upgradeDelay = `Delay every multisig change by ${v.exitDays + 7} days, 7 more than leaving the escrow takes.`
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
            contract: 'CRISPProgramV4',
            title: 'Inputs carry only a commitment to the ciphertext',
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
          {
            title: 'Ballot fields signed by the voter',
            url:
              GOV + 'app/plugins/crispVoting/utils/ballotDigest.ts#L138-L160',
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
              GOV + 'app/plugins/crispVoting/utils/ballotDigest.ts#L138-L160',
          },
        ],
      },
    },
    servers: {
      who: "Interfold's ballot server and its blockchain read endpoints",
      privacy: {
        sentiment: 'bad',
        text: "Interfold's node gives your browser the key that encrypts your ballot. With a false key Interfold reads your choice. The same node can hide that the ballot failed.",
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
        text: 'Interfold runs both endpoints that the app reads the blockchain from. Using your own node means changing and building the app yourself.',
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
        text: 'Your wallet signs a commitment to the encrypted ballot. The server cannot submit a different one.',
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
      who: `Two ${v.safeA} multisigs with the same signers, ${v.members} ciphernodes per vote`,
      privacy: {
        sentiment: 'bad',
        text: `Any ${v.decryptionThreshold} of the ${v.members} ciphernodes drawn for a vote can decrypt every ballot in it. Either Interfold multisig can shrink the committee of future votes without notice.`,
        improvement: {
          to: 'warning',
          text: 'Accept only ciphernodes that prove they run an enclave image users can rebuild. Publish the tally program and delay changes to it and to committees by 7 days.',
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
        text: 'Every ballot needs a signature from Interfold’s server, even one you submit from your own wallet. Without it you cannot vote.',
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
        text: 'Breaking elliptic curves leaves recorded ballots encrypted. It lets an attacker pass off one ballot per vote as the total, which the ciphernodes then decrypt. The published result would be false.',
        improvement: {
          to: 'good',
          text: 'Have ciphernodes recompute the total before they decrypt it. Accept only ballots with post-quantum signatures and proofs.',
        },
        sources: [
          {
            title: 'Ciphernodes decrypt the total that the contract accepted',
            url: `${INTERFOLD}crates/orchestration/keyshare/src/effects/create_decryption_share.rs#L16-L82`,
          },
          {
            title: 'The ballot verifier is a zero-knowledge Honk verifier',
            url: `${CRISP}packages/crisp-contracts/contracts/verifiers/CRISPOnchainVerifier.sol#L2510`,
          },
          {
            title: 'Each ballot is encrypted with fresh randomness',
            url: `${INTERFOLD}crates/zk/witness/src/threshold/user_data_encryption.rs#L285-L287`,
          },
        ],
      },
      // The ballot and decryption proofs use Aztec Ignition (176 participants).
      // The tally proof uses challenge_0085 of the Perpetual Powers of Tau, so
      // 84 contributions. The weaker setup decides.
      safety: {
        ...setupPower(
          TRUSTED_SETUPS.Halo2KZG,
          'Forging the result of a vote takes the secrets of all 84 contributions to the trusted setup of the tally proof. The escrow checks no proofs.',
        ),
        sources: [
          {
            title: 'OpenVM tally verifier',
            url: 'https://etherscan.io/address/0x75cECF62f1ADe2C7b95d5a93460f450c6885F904#code',
            checked: '2026-12-24',
          },
          {
            title: 'OpenVM uses the setup after contribution 84',
            url: 'https://github.com/openvm-org/openvm/blob/v2.0.2/crates/cli/src/commands/setup.rs#L290-L294',
            checked: '2026-12-24',
          },
          {
            title: 'Contributors to the Perpetual Powers of Tau',
            url: 'https://github.com/privacy-scaling-explorations/perpetualpowersoftau#readme',
            checked: '2026-12-24',
          },
          { section: 'trusted-setups' },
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
