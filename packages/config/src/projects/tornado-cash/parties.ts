import { formatSeconds } from '@l2beat/shared-pure'
import {
  defineParties,
  noticeSentiment,
  setupPower,
} from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

const CIRCUITS =
  'https://github.com/tornadocash/tornado-core/blob/a533ad9ffb62163a42d4fa9a09984c5dd4e5c41d/circuits/'
export const RECIPE =
  'https://github.com/l2beat/l2beat/blob/83a6c60b4c865197aca0fac4ed4476e9d955498e/packages/config/src/projects/tornado-cash/verificationSteps-app.md'
const APP =
  'https://github.com/tornado-dao/classic-ui/blob/4b1fbc421fbee5b9450e61f455c47686d70bb18a/'

export function tornadoCashParties(governanceDelay: number) {
  const notice = formatSeconds(governanceDelay, { fullUnit: true })
  return defineParties({
    scope:
      'Deposit a fixed denomination on Ethereum and withdraw to a fresh address without an onchain note backup.',
    public: {
      privacy: {
        sentiment: 'good',
        text: 'A relayed withdrawal hides among all unspent deposits of its pool.',
        sources: [
          { title: 'Withdrawal circuit', url: CIRCUITS + 'withdraw.circom' },
          {
            contract: 'Pool_1_ETH',
            title: 'The 1 ETH pool pays the chosen relayer from the withdrawal',
          },
          {
            title: 'Tutela (arXiv:2201.06811)',
            url: 'https://arxiv.org/abs/2201.06811',
          },
          {
            title: 'Blockchain is Watching You (arXiv:2005.14051)',
            url: 'https://arxiv.org/abs/2005.14051',
          },
        ],
      },
    },
    app: {
      privacy: {
        sentiment: 'good',
        text: 'The reviewed release loads by its IPFS hash from your own node, and rebuilding it gives the same hash.',
        sources: [
          {
            title: "Build recipe that recomputes the pinned app's IPFS hash",
            url: RECIPE,
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: `Governance can redirect tornadocash.eth after ${notice}. Loading the reviewed IPFS hash directly keeps your signing code fixed.`,
        sources: [
          { title: 'Build and IPFS hash verification', url: RECIPE },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    servers: {
      privacy: {
        sentiment: 'good',
        text: 'The app downloads every deposit of a pool, so services learn the pool, not your note.',
        sources: [
          {
            title: 'Deposits fetched per pool and matched locally',
            url: APP + 'services/events.js#L90-L115',
          },
          {
            title:
              "Tree slices download newest first and stop at the note's slice",
            url: APP + 'services/merkleTree.js#L66-L102',
          },
          {
            title: 'The relayer receives only the finished withdrawal',
            url: APP + 'store/relayer.js#L430-L460',
          },
          {
            title: 'Only withdrawals without a relayer need a wallet',
            url: APP + 'components/withdraw/Withdraw.vue#L224-L226',
          },
        ],
      },
      liveness: {
        sentiment: 'good',
        text: 'You can switch relayers in settings. If all disappear, submit the withdrawal yourself. Paying gas from an address linked to your deposit breaks privacy.',
        sources: [
          {
            title: 'Choosing a registered or custom relayer',
            url: APP + 'store/relayer.js#L323-L393',
          },
          {
            title: 'Relayer lookups share a one-minute cache',
            url: APP + 'services/registry/index.js#L213-L220',
          },
          {
            contract: 'Pool_1_ETH',
            title: 'withdraw accepts proofs from any sender',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'Relayers cannot change recipient, relayer or fee, which the proof binds.',
        sources: [
          {
            title: 'Public inputs bound to the proof',
            url: CIRCUITS + 'withdraw.circom',
          },
          { contract: 'Pool_0.1_ETH', title: '0.1 ETH pool' },
        ],
      },
    },
    keyholders: {
      privacy: {
        sentiment: 'good',
        text: 'The deployed pools have no upgrade mechanism. No administrator can change what a withdrawal reveals.',
        sources: [
          { contract: 'Pool_0.1_ETH', title: '0.1 ETH pool' },
          { contract: 'WithdrawVerifier' },
        ],
      },
      liveness: {
        sentiment: 'good',
        text: 'Anyone can withdraw with a valid proof. The pools have no pause function.',
        sources: [{ contract: 'Pool_0.1_ETH', title: '0.1 ETH pool' }],
      },
      safety: {
        sentiment: noticeSentiment(governanceDelay, 'action'),
        text: `With approvals capped per deposit, a registry change reaches only later deposits and requires ${notice} of notice.`,
        sources: [
          { contract: 'Pool_0.1_ETH', title: '0.1 ETH pool (no operator)' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'warning',
        text: 'An elliptic-curve break rules out many candidate deposits for each withdrawal, even without an onchain note backup.',
        improvement: {
          to: 'good',
          text: 'Deploy pools whose commitments use a hash that does not rely on elliptic curves.',
        },
        sources: [
          {
            title: 'Pedersen hash circuit (pinned circomlib fork)',
            url: 'https://github.com/tornadocash/circomlib/blob/c372f14d324d57339c88451834bf2824e73bbdbc/circuits/pedersen.circom',
          },
          {
            title: 'Commitment and nullifier hashing',
            url: CIRCUITS + 'withdraw.circom',
          },
          { contract: 'TornadoRouter', title: 'Onchain note backups' },
        ],
      },
      safety: setupPower(
        TRUSTED_SETUPS.TornadoCash,
        'A compromised phase of the Groth16 setup could let someone forge withdrawal proofs.',
      ),
    },
  })
}

export function tornadoCashAdvice(appCid: string): PrivacyAdviceStep[] {
  return [
    {
      name: 'Load',
      text: `Turn on ${toolLink('nymVpn')} with the Random profile, an IP-hiding route for all of the computer's traffic. Install ${toolLink('ipfsDesktop')}, set it up as its entry says, and open the reviewed release at \`http://localhost:8080/ipfs/${appCid}\`. A [rebuild](${RECIPE}) from the reviewed source gives the same hash.`,

      outside: true,
    },
    {
      name: 'Deposit',
      text: `${A.largestPool} Deposit several notes at different times, not in one batch, capping each token approval at the deposit's amount. Save each note yourself and leave the onchain backup off.`,
    },
    {
      name: 'Wait',
      text: A.wait,

      randomWait: true,
    },
    {
      name: 'Exit',
      text: `${A.relayer('relayer')} Pick a popular one, connect no wallet and withdraw each note on its own. ${A.freshAddress}`,
    },
  ]
}
