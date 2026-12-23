// Reviewed path:
// stake.lido.fi at ethereum-staking-widget 0.168.0 (commit 51d9629f), read in
// source. The page is hosted and a separate wallet holds the keys. The
// keyholder cells restate the liquid staking risks of this project.

import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

const WIDGET =
  'https://github.com/lidofinance/ethereum-staking-widget/blob/51d9629fa27e4c2d44bff466611bab8d0652bab5/'
const SDK =
  'https://github.com/lidofinance/lido-ethereum-sdk/blob/b18995fc43483234fb17cfb3212e4daea67300e4/packages/sdk/src/'

export function lidoParties(v: {
  upgradeTiming: string
  rageQuitPercent: number
  oracleQuorum: number
  oracleMembers: number
  pause: string
}) {
  return defineParties({
    scope:
      'Stake ETH and redeem stETH through the Ethereum withdrawal queue using stake.lido.fi (widget 0.168.0). We assume your wallet displays the target, spender, recipient and amount independently.',
    public: {
      privacy: {
        sentiment: 'neutral',
        text: 'Stake amounts, withdrawal requests and claims are public.',
      },
    },
    app: {
      safety: {
        sentiment: 'warning',
        text: 'The page can request a different payment or approval. Check the spender on the stETH approval and the owner of the withdrawal request.',
        improvement: {
          to: 'good',
          text: 'Publish each widget release on IPFS, with the values needed to rebuild it.',
        },
        sources: [
          {
            title: 'The widget supplies the staking and withdrawal addresses',
            url: WIDGET + 'modules/web3/web3-provider/lido-sdk.tsx#L45-L62',
          },
          {
            contract: 'WithdrawalQueueERC721',
            title: 'Withdrawal requests and claims',
          },
        ],
      },
    },
    servers: {
      liveness: {
        sentiment: 'warning',
        text: 'The widget can reject your address. You can call the contracts directly to stake, request a withdrawal or claim a finalized request.',
        improvement: {
          to: 'good',
          text: "Publish a version on IPFS that skips the address check and takes the user's own RPC.",
        },
        sources: [
          { contract: 'WithdrawalQueueERC721' },
          { contract: 'LidoLocator' },
          {
            title: 'Address screening and the local fallback list',
            url: WIDGET + 'providers/address-validation-provider.tsx#L188-L224',
          },
          {
            title: 'Direct staking, queue entry and claim on an Ethereum fork',
            url: 'https://github.com/l2beat/l2beat/blob/7687fc0bf651ce8ec9ab8362077e9f412bf7c164/packages/config/src/projects/lido/verificationSteps-recovery.md',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'The widget builds calls locally and supplies the expected contract addresses to the SDK. Queue hints from the node cannot change who receives ETH.',
        sources: [
          {
            title: 'Stake amount and referral',
            url: SDK + 'stake/stake.ts#L227-L254',
          },
          {
            title: 'Withdrawal amount and recipient',
            url: SDK + 'withdraw/request/request.ts#L192-L219',
          },
          {
            title: 'Claim request IDs and queue hints',
            url: SDK + 'withdraw/claim/claim.ts#L99-L121',
          },
          {
            title:
              'The widget supplies the locator and expected addresses to the SDK',
            url: WIDGET + 'modules/web3/web3-provider/lido-sdk.tsx#L115-L125',
          },
        ],
      },
    },
    keyholders: {
      liveness: {
        sentiment: 'bad',
        text: v.pause,
        improvement: {
          to: 'warning',
          text: 'Cap how long the Reseal Committee can extend a pause. This also needs the Safety change below.',
        },
        sources: [
          {
            contract: 'WithdrawalQueueERC721',
            title: 'Queue pause and resume roles',
          },
          { section: 'permissions' },
          {
            contract: 'DualGovernance',
            title: 'resealSealable and the Reseal Committee',
          },
          {
            contract: 'ResealManager',
            title: 'Extension of an existing pause',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        verdict: 'Can block exits',
        text: `Without ${v.oracleQuorum} of ${v.oracleMembers} oracle members, new withdrawals cannot finalize. ${v.upgradeTiming} To force a group exit before an upgrade, holders must lock ${v.rageQuitPercent}% of stETH together.`,
        improvement: {
          to: 'warning',
          text: 'Let withdrawals finalize without the oracle committee. Give each holder 7 days beyond the queue to leave before an upgrade.',
        },
        sources: [
          { contract: 'AccountingOracle' },
          { contract: 'WithdrawalQueueERC721' },
          { contract: 'EmergencyProtectedTimelock' },
          {
            contract: 'ImmutableDualGovernanceConfigProvider',
            title: 'Group exit threshold',
          },
        ],
      },
    },
    codebreaker: {
      safety: NO_TRUSTED_SETUP,
    },
  })
}
