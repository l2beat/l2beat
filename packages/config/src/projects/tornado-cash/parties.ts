import { formatSeconds } from '@l2beat/shared-pure'
import { defineParties, getForgingCost, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

const CIRCUITS =
  'https://github.com/tornadocash/tornado-core/blob/a533ad9ffb62163a42d4fa9a09984c5dd4e5c41d/circuits/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tornado-cash/'
export const RECIPE =
  'https://github.com/l2beat/l2beat/blob/83a6c60b4c865197aca0fac4ed4476e9d955498e/packages/config/src/projects/tornado-cash/verificationSteps-app.md'
const APP =
  'https://github.com/tornado-dao/classic-ui/blob/4b1fbc421fbee5b9450e61f455c47686d70bb18a/'

const REBUILD = {
  title: 'Build recipe that gives the same IPFS hash',
  url: RECIPE,
}

export function tornadoCashParties(governanceDelay: number) {
  const notice = formatSeconds(governanceDelay, { fullUnit: true })
  return defineParties({
    scope:
      'Deposit 0.1 ETH on Ethereum and withdraw it to a fresh address through a relayer. The note stays with you, without an onchain backup.',
    public: {
      privacy: {
        sentiment: 'good',
        text: 'About 26,000 addresses could have made the same 0.1 ETH withdrawal. Pools for tokens have far smaller crowds.',
        sources: [
          {
            title: 'Depositors per pool to block 26,696,515',
            checked: '2026-12-24',
            url: VERIFICATION + 'verificationSteps-anonymity.md',
          },
          {
            title: 'A withdrawal proves one deposit without naming it',
            url: CIRCUITS + 'withdraw.circom',
          },
        ],
      },
    },
    app: {
      who: 'TORN voters, who choose the app on tornadocash.eth',
      privacy: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source.',
        sources: [REBUILD],
      },
      safety: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. TORN voters can point tornadocash.eth at another app, which leaves your copy unchanged.',
        sources: [REBUILD, { section: 'upgrades-and-governance' }],
      },
    },
    servers: {
      who: 'Registered relayers, The Graph and the listed RPC endpoints',
      privacy: {
        sentiment: 'warning',
        text: 'The app builds the proof on your device and takes the deposit list from The Graph. The Graph can leave out one deposit to test whether it is yours. If so, you see an error before you withdraw.',
        improvement: {
          to: 'good',
          text: "Read the deposits from the user's own Ethereum node when one is set.",
        },
        sources: [
          {
            title: 'Deposits are fetched per pool and matched on your device',
            url: APP + 'services/events.js#L90-L115',
          },
          {
            title: 'A missing deposit under test, and what servers see',
            url: VERIFICATION + 'verificationSteps-network.md',
            checked: '2026-12-24',
          },
        ],
      },
      liveness: {
        sentiment: 'good',
        text: 'You can pick another relayer in the settings. Without any relayer you can send the withdrawal from your own wallet, which must have no link to the deposit.',
        sources: [
          {
            title: 'Choosing a listed or custom relayer',
            url: APP + 'store/relayer.js#L323-L393',
          },
          {
            contract: 'Pool_0.1_ETH',
            title: 'withdraw accepts a proof from any sender',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'Your proof fixes recipient, relayer and fee. The pool fixes the amount.',
        sources: [
          {
            title: 'Public inputs of the proof',
            url: CIRCUITS + 'withdraw.circom',
          },
        ],
      },
    },
    keyholders: {
      who: 'TORN voters',
      privacy: {
        sentiment: 'good',
        text: 'No key opens a deposit. Voters cannot change what a withdrawal shows.',
        sources: [{ contract: 'Pool_0.1_ETH' }],
      },
      liveness: {
        sentiment: 'warning',
        text: `No one can pause the pools. Voters can close the app's route to them after ${notice}. The website tacit.finance still reaches them, but its host can copy a note you paste.`,
        improvement: {
          to: 'good',
          text: 'Let the app pay out of the pools directly when the router refuses.',
        },
        sources: [
          {
            contract: 'InstanceRegistry',
            title: 'The router refuses a pool that voters remove',
          },
          {
            title: 'Withdrawal with the router closed',
            checked: '2026-12-24',
            url: VERIFICATION + 'verificationSteps-recovery.md',
          },
          {
            title: 'tacit.finance deposits straight into the pool',
            url: 'https://github.com/src-company/tacit/blob/6f7a3da0775742a85771ea8c8340b7cabb61f5cb/dapp/fixed-pool-notes.js#L264-L267',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'ETH goes straight into a pool that no one can change.',
        sources: [
          {
            contract: 'TornadoRouter',
            title: 'deposit forwards ETH to the pool you name',
          },
          { contract: 'Pool_0.1_ETH' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'good',
        text: 'Breaking elliptic curves rules out most deposits for a given withdrawal. About 4,000 of the 26,000 addresses remain. A note backup stored onchain opens completely.',
        sources: [
          {
            title: 'Share of deposits that still fit',
            checked: '2026-12-24',
            url:
              VERIFICATION +
              'verificationSteps-anonymity.md#after-a-break-of-elliptic-curves',
          },
          {
            title: 'Deposits are Pedersen hashes on an elliptic curve',
            url: 'https://github.com/tornadocash/circomlib/blob/c372f14d324d57339c88451834bf2824e73bbdbc/circuits/pedersen.circom',
          },
          { contract: 'TornadoRouter', title: 'Onchain note backups' },
        ],
      },
      safety: setupPower(
        TRUSTED_SETUPS.TornadoCash,
        getForgingCost(TRUSTED_SETUPS.TornadoCash, 'withdrawals'),
        { immutable: true },
      ),
    },
  })
}

export function tornadoCashAdvice(appCid: string): PrivacyAdviceStep[] {
  const address = `http://localhost:8080/ipfs/${appCid}`
  return [
    {
      name: 'Load',
      text: `Set up ${toolLink('ipfsDesktop')} as its entry says. Under Files, import \`${appCid}\` from IPFS and set its pinning to the local node. A [rebuild](${RECIPE}) from the reviewed source gives the same hash.`,
      outside: true,
    },
    {
      name: 'Block other servers',
      text: `Install ${toolLink('ublockOrigin')} in Firefox and add \`*$3p,from=localhost,to=~ethereum-rpc.publicnode.com\` under My filters. Otherwise each server sees that you run a local copy, which few people do. That can tie your withdrawal to your deposit.`,
      outside: true,
    },
    {
      name: 'Deposit',
      text: `Open \`${address}\` in Firefox, choose Custom under RPC endpoint in the settings and paste \`https://ethereum-rpc.publicnode.com\`. Connect your wallet and use the pool with the most depositors. Save the note yourself and leave the onchain backup off.`,
    },
    {
      name: 'Wait',
      text: A.wait,
      randomWait: true,
    },
    {
      name: 'Connect Tor',
      text: `In ${toolLink('torBrowser')} open \`about:config\` and set \`network.proxy.no_proxies_on\` to \`localhost:8080, .localhost:8080\`. This lets it read your local copy, while everything else goes through Tor. Clear the setting after your withdrawal, since any website can use it to detect your IPFS node.`,
      outside: true,
    },
    {
      name: 'Withdraw',
      text: `Open the address from the Deposit step in ${toolLink('torBrowser')} without a wallet and paste one note. If the app finds no deposit for it, stop and wait again. Otherwise choose a relayer, withdraw to a fresh address and spend from it with a separate wallet.`,
      outside: true,
    },
  ]
}
