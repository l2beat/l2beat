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
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tornado-cash/verificationSteps-app.md'
const APP =
  'https://github.com/torndao777-eng/classic-ui/blob/4b1fbc421fbee5b9450e61f455c47686d70bb18a/'

export function tornadoCashParties(governanceDelay: number) {
  const notice = formatSeconds(governanceDelay, { fullUnit: true })
  return defineParties({
    public: {
      see: {
        sentiment: 'good',
        text: 'A relayed withdrawal hides among all unspent deposits of its pool.',
        sources: [
          { contract: 'Pool_1_ETH', title: '1 ETH pool' },
          { title: 'Withdrawal circuit', url: CIRCUITS + 'withdraw.circom' },
          {
            contract: 'Pool_1_ETH',
            title: 'withdraw: any relayer, paid from the withdrawn amount',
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
      see: {
        sentiment: 'good',
        text: 'The reviewed release loads by its IPFS hash from your own node, and rebuilding it gives the same hash.',
        sources: [
          {
            title: "Build recipe that recomputes the pinned app's IPFS hash",
            url: RECIPE,
          },
        ],
      },
      take: {
        sentiment: 'good',
        text: `Governance can change tornadocash.eth after ${notice}. The pinned hash keeps your signing code fixed.`,
      },
    },
    servers: {
      see: {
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
      stop: {
        sentiment: 'good',
        text: 'You can switch relayers in settings. The switch can take a minute. If all disappear, any wallet can submit, but paying gas from your deposit wallet links it to the withdrawal.',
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
      take: {
        sentiment: 'good',
        text: 'Relayers cannot change recipient, relayer or fee, which the proof binds.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'good',
        text: 'The pools are immutable. No admin can change what withdrawals reveal.',
      },
      stop: {
        sentiment: 'good',
        text: 'The pools cannot be paused.',
      },
      take: {
        sentiment: noticeSentiment(governanceDelay, 'action'),
        text: `With approvals capped per deposit, a registry change reaches only later deposits and requires ${notice} of notice.`,
        sources: [
          { contract: 'Pool_0.1_ETH', title: '0.1 ETH pool (no operator)' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      see: {
        sentiment: 'warning',
        text: 'An elliptic-curve break rules out many candidate deposits for each withdrawal, even without an onchain note backup.',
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
      take: setupPower(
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
