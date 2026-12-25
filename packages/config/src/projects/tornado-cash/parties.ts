import { formatSeconds } from '@l2beat/shared-pure'
import { curvePower, defineParties } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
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
        text: 'You run a fixed release that matches its public source. Its publisher cannot change your copy.',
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
        text: 'The Graph serves newer deposits and can leave one out to test whether it is yours. If it is, you see an error before you withdraw. The Graph then knows when you tried, not which later withdrawal is yours.',
        improvement: {
          to: 'good',
          text: "Read the deposits from the user's own Ethereum node when one is set. End that search at the newest block, since nodes reject requests beyond it.",
        },
        sources: [
          {
            title: 'Test with a missing deposit',
            url: VERIFICATION + 'verificationSteps-network.md#missing-deposit',
            checked: '2026-12-24',
          },
        ],
      },
      liveness: {
        sentiment: 'warning',
        text: 'If The Graph hides newer deposits, the app does not find yours. You then need the command line tool Tornado CLI and an Ethereum node that serves old logs. If a relayer refuses, you can pick another or withdraw from a wallet with no link to the deposit.',
        improvement: {
          to: 'good',
          text: "Read the deposits from the user's own Ethereum node when one is set. End that search at the newest block, since nodes reject requests beyond it.",
        },
        sources: [
          {
            title: 'App and Tornado CLI without The Graph',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tornado-cash/verificationSteps-network.md',
            checked: '2026-12-25',
          },
          {
            title: 'Choosing a listed or custom relayer',
            url: APP + 'store/relayer.js#L343-L401',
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
          {
            contract: 'Pool_0.1_ETH',
            title: 'withdraw pays the fixed denomination',
          },
        ],
      },
    },
    keyholders: {
      who: 'TORN voters',
      privacy: {
        sentiment: 'good',
        text: 'No key opens a deposit. Voters cannot change what a withdrawal shows.',
        sources: [
          { contract: 'Pool_0.1_ETH', title: 'Immutable, no operator is left' },
        ],
      },
      liveness: {
        sentiment: 'warning',
        text: `No one can pause the pools. Voters can close the app's route to the pools ${notice} after a proposal. The website tacit.finance still reaches the pools, but its host can copy your note and take the deposit.`,
        improvement: {
          to: 'good',
          text: 'Let the app deposit into the pools and withdraw from them directly when the router refuses.',
        },
        sources: [
          {
            contract: 'TornadoRouter',
            title: 'The router refuses a pool that is off the list',
          },
          {
            title: 'Withdrawal with the router closed',
            checked: '2026-12-24',
            url: VERIFICATION + 'verificationSteps-recovery.md',
          },
          {
            title: 'tacit.finance takes the full note',
            url: 'https://github.com/src-company/tacit/blob/6f7a3da0775742a85771ea8c8340b7cabb61f5cb/dapp/fixed-pool-pay.js#L615-L634',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'The router forwards your ETH in the same transaction to a pool that no one can change.',
        sources: [
          {
            contract: 'TornadoRouter',
            title: 'deposit forwards ETH to the pool you name',
          },
          { contract: 'Pool_0.1_ETH', title: 'Immutable, no operator is left' },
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
            title: 'Note backups are encrypted with X25519',
            url:
              APP + 'modules/account/store/actions/getEncryptedNote.js#L5-L15',
          },
        ],
      },
      safety: curvePower(
        'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the pools.',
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
      text: `Set up ${toolLink('ipfsDesktop')} as its entry says. Under Files, import \`${appCid}\` from IPFS and set its pinning to the local node. If you already hold a note, continue with Connect Tor.`,
      outside: true,
    },
    {
      name: 'Block other servers',
      text: `Install ${toolLink('ublockOrigin')} in Firefox and add \`*$3p,from=localhost,to=~ethereum-rpc.publicnode.com\` under My filters, then choose Apply changes. Otherwise each server sees that you run a local copy, which few people do. That can tie your withdrawal to your deposit.`,
      outside: true,
    },
    {
      name: 'Set the endpoint',
      text: `Open \`${address}\` in Firefox. In the settings choose Custom under RPC endpoint, paste \`https://ethereum-rpc.publicnode.com\` and save it once the app shows "RPC status: OK".`,
      outside: true,
    },
    {
      name: 'Deposit',
      text: 'Connect a wallet extension and choose an ETH pool, since token pools have far fewer depositors. Save the note yourself. If the app offers an onchain backup of the note, untick it.',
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
      text: `Open \`${address}\` in ${toolLink('torBrowser')} without a wallet and paste one note. If the app says "There is no related deposit", stop and wait again. Otherwise pick a relayer with the settings icon above the note and withdraw to a fresh address in a separate wallet.`,
    },
  ]
}
