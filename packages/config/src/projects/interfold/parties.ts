import { BN254_ADVISORY_SOURCE } from '../../common/bn254Advisory'
import { curvePower, defineParties } from '../../common/parties'
import type { PrivacyAdviceStep } from '../../types'

const GOV =
  'https://github.com/theinterfold/the-interfold-governance/blob/5a348e8be148c2963a6f3ffd21615b424b2fd246/'
const CRISP =
  'https://github.com/theinterfold/CRISP/blob/5f3ddfd895fa968a46df8928039c913a9f62a754/'
const INTERFOLD =
  'https://github.com/theinterfold/interfold/blob/a2d7e854570e45655111a879179e3813c0202ba5/'

const RELEASE = {
  to: 'good',
  text: 'Put each release on IPFS with a build recipe that gives the same hash.',
} as const

export function interfoldParties(v: {
  decryptionThreshold: number
  members: number
  safeA: string
  exitDays: number
}) {
  const exitDelay = v.exitDays + 7
  return defineParties({
    scope:
      'Lock FOLD on Ethereum, cast a secret ballot in an Interfold governance vote and withdraw the FOLD.',
    start: { party: 'app', property: 'safety' },
    public: {
      privacy: {
        sentiment: 'bad',
        text: 'The total of each option is public. A unanimous vote reveals every choice, as in two of the three votes of October 2026.',
        improvement: {
          to: 'good',
          text: 'Prove the winning option without publishing the total of each option. Reach 1,000 voters per vote.',
        },
        sources: [
          {
            title: 'Totals and addresses per vote',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/interfold/verificationSteps-tallySetup.md#addresses-per-vote',
            checked: '2026-12-24',
          },
        ],
      },
    },
    app: {
      who: 'Interfold, which hosts the governance app and was built by Gnosis Guild',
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
        verdict: 'change your vote',
        text: 'A changed page can encrypt a different choice. Your wallet shows only a commitment, which does not reveal the change.',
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
      who: "Interfold's CRISP server and blockchain read endpoints",
      privacy: {
        sentiment: 'bad',
        text: "Interfold's server can give your browser a false encryption key and read your choice. The same server answers the app's check of that key.",
        improvement: {
          to: 'good',
          text: "Read the committee key through the user's wallet, or add a setting for the user's own node.",
        },
        sources: [
          {
            title: 'The key is checked against a value from the same endpoint',
            url: `${GOV}app/plugins/crispVoting/hooks/useCommitteeKeyCheck.ts#L84-L118`,
          },
          {
            title: 'Chain reads go to the CRISP server first',
            url: `${GOV}app/constants.ts#L73-L85`,
          },
          {
            title: 'The contract accepts a ballot only for the real key',
            url:
              CRISP +
              'packages/crisp-contracts/contracts/CRISPProgram.sol#L879-L884',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: "Interfold's two endpoints can void your ballot with a false key and hide the failure. The app reads the blockchain only through them. To use your own node you have to build the app yourself, which the steps leave out.",
        improvement: {
          to: 'good',
          text: "Publish a release on IPFS that reads proposals and vote data from the user's own node. Let it pay for storing the ballot on Avail and post the receipt on Ethereum without Interfold's server.",
        },
        sources: [
          {
            title:
              'The app reads from the CRISP server, then from its own relay',
            url: GOV + 'app/constants.ts#L73-L102',
          },
          {
            title: 'The key is checked against a value from the same endpoints',
            url:
              GOV +
              'app/plugins/crispVoting/hooks/useCommitteeKeyCheck.ts#L84-L118',
          },
          {
            title: 'The contract rejects a ballot for a false key',
            url:
              CRISP +
              'packages/crisp-contracts/contracts/CRISPProgram.sol#L879-L884',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        verdict: 'change your vote',
        text: "Interfold's server picks the file with the proposal text and the option names, unchecked against Ethereum. With swapped names your Yes counts as No.",
        improvement: {
          to: 'good',
          text: "Show the contract's fixed options Yes, No and Abstain. Check the proposal text against its onchain hash, read from the user's own node.",
        },
        sources: [
          {
            title: "The server's index names the proposal file",
            url: GOV + 'app/plugins/spp/hooks/useSppProposal.ts#L135-L138',
          },
          {
            title: 'The option names come from that file',
            url: GOV + 'app/plugins/crispVoting/hooks/useProposal.ts#L283-L286',
          },
          {
            title: 'The contract counts option 0 as yes and option 1 as no',
            url: GOV + 'contracts/src/crisp/CrispVoting.sol#L57',
          },
        ],
      },
    },
    keyholders: {
      who: `Two ${v.safeA} multisigs with the same signers, Interfold's ballot signer, ${v.members} ciphernodes, Chainlink, Avail's relayers`,
      privacy: {
        sentiment: 'bad',
        text: `Any ${v.decryptionThreshold} of the ${v.members} ciphernodes drawn for a vote can decrypt every ballot in it. Either Interfold multisig can at once shrink the committee of future votes or replace the program that adds up the ballots.`,

        improvement: {
          to: 'warning',
          text: 'Accept only ciphernodes that prove they run an enclave whose code anyone can rebuild. Delay every change by 7 days, also those passed by a vote, and publish a build recipe for the program that adds up the ballots.',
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
        verdict: 'lock funds',
        text: "Every ballot needs a signature from Interfold's server, even one you submit from your own wallet. Either Interfold multisig can also stop new votes and lock your FOLD by a pause or upgrade of the escrow. Each vote also needs Avail's bridge and a random number from Chainlink.",

        improvement: {
          to: 'warning',
          text: `Accept each ballot and the total with a proof that Ethereum stores it, and draw committees without Chainlink if it stays silent. Delay changes to the contracts behind a withdrawal by ${exitDelay} days, others by 7, also those passed by a vote, and allow one 30-day pause that leaves withdrawals open.`,
        },
        sources: [
          {
            contract: 'CiphernodeRegistry',
            title: 'The registry asks Chainlink for a random number per vote',
          },
          { contract: 'AvailVectorXDataAvailabilityVerifier' },
          {
            title: 'Required input availability signature',
            url:
              CRISP +
              'packages/crisp-contracts/contracts/CRISPProgram.sol#L723-L733',
          },
          { section: 'upgrades-and-governance' },
          {
            title: 'What each pause blocks, tested on a fork',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/interfold/verificationSteps-recovery.md#pauses',
            checked: '2026-12-31',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'Either Interfold multisig can upgrade the escrow at once and take your locked FOLD. It can also raise the exit fee to the entire amount.',

        improvement: {
          to: 'warning',
          text: `Delay every change to the contracts behind a withdrawal by ${exitDelay} days, 7 more than it takes, and every other change by 7, also those passed by a vote. Let no pause stop a withdrawal.`,
        },
        sources: [
          { contract: 'VotingEscrowExitQueue' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'The proofs rest on the BN254 curve, which counts as insecure. With a forged proof the ciphernodes decrypt one ballot instead of the total. The encryption itself rests on lattices.',

        improvement: {
          to: 'good',
          text: 'Let ciphernodes recompute the total before they decrypt it and accept only ballots whose proofs avoid BN254 and need no trusted setup.',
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
      safety: {
        ...curvePower(
          'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge ballots in your name and the result of a vote. A forged proof cannot touch your locked FOLD.',
        ),
        // The shared second check fails here: an enclave that checks the total
        // leaves forged ballots, one that checks signatures tells votes from masks.
        improvement: {
          to: 'good',
          text: 'Prove keys, ballots, totals and decryptions without BN254 and without a trusted setup.',
        },
        sources: [
          BN254_ADVISORY_SOURCE,
          { section: 'trusted-setups' },
          { contract: 'VotingEscrow', title: 'The escrow checks no proofs' },
        ],
        verdict: 'change your vote',
      },
    },
  })
}

export const interfoldAdvice = (v: {
  minimumVotes: number
  exitDays: number
}): PrivacyAdviceStep[] => [
  {
    name: 'Lock',
    text: `Lock FOLD in the app and activate its voting power before a proposal is created. FOLD you activate later does not count in that vote. You need at least ${v.minimumVotes} FOLD of voting power to vote.`,
  },
  {
    name: 'Find the proposal',
    text: "Once a vote is open, open the newest ProposalCreated event of the [proposal contract](https://etherscan.io/address/0x39c19c224a7B3F444a3C117605096ca9F1FC82ed#events) on Etherscan. Its proposalId must equal the last number in the app's address. If it differs, do not vote there.",
  },
  {
    name: 'Compare the text',
    text: "In the data of the event, switch the row that starts with 6970 and the two rows below it to Text. Together they give an address that starts with ipfs://. Open the part after it at `https://gateway.pinata.cloud/ipfs/` and vote only if the text matches the page. Interfold's server could show you swapped options.",
  },
  {
    name: 'Vote',
    text: 'The first option counts as Yes, the second as No and the third as Abstain, whatever the page calls them. Leave "Adjust voting power" on Random. It blurs your exact voting power in the totals.',
  },
  {
    name: 'Take FOLD back',
    text: `Choose "Start withdrawal", which stops your voting power at once, and "Withdraw FOLD" ${v.exitDays} days later. If the app is gone, make calls 3 to 5 of [our recovery guide](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/interfold/verificationSteps-recovery.md#lock-and-withdraw) from your wallet.`,
  },
]
