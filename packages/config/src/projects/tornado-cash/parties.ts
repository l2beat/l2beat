import { formatSeconds } from '@l2beat/shared-pure'
import { curvePower, defineParties } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const CIRCUITS =
  'https://github.com/tornadocash/tornado-core/blob/a533ad9ffb62163a42d4fa9a09984c5dd4e5c41d/circuits/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tornado-cash/'
export const RECIPE = VERIFICATION + 'verificationSteps-app.md'
// The commit governance pinned on tornadocash.eth (proposal 77).
const APP =
  'https://github.com/tornado-dao/classic-ui/blob/1d258f8ecdbe0c5240207233086a1a81c1cd499b/'

const REBUILD = {
  title: 'Build recipe that gives the same IPFS hash',
  url: RECIPE,
}

export function tornadoCashParties(governanceDelay: number) {
  const notice = formatSeconds(governanceDelay, { fullUnit: true })
  return defineParties({
    scope:
      'Deposit 0.1 ETH on Ethereum and withdraw it to a fresh address through a relayer. The note stays with you, without an onchain backup.',
    start: { party: 'servers', power: 'privacy' },
    public: {
      privacy: {
        sentiment: 'good',
        text: 'About 26,000 addresses could have made the same 0.1 ETH withdrawal. Pools for tokens have far smaller crowds.',
        sources: [
          {
            title: 'Depositors per pool to block 26,752,000',
            checked: '2026-12-31',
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
        text: 'You run a fixed release that matches its public source. TORN voters can point tornadocash.eth at another app. Your copy stays the same.',
        sources: [REBUILD, { section: 'upgrades-and-governance' }],
      },
    },
    servers: {
      who: 'Registered relayers, The Graph and the listed RPC endpoints',
      privacy: {
        sentiment: 'warning',
        text: 'The indexing service The Graph can test whether a certain deposit is yours. It serves all deposits since December 2025 and can leave that one out. If it is yours, the app shows you an error before you withdraw.',
        improvement: {
          to: 'good',
          text: "Read the deposits from the user's own Ethereum node when one is set. End that search at the newest block, since nodes reject requests beyond it.",
        },
        sources: [
          {
            title: 'Test with a missing deposit',
            url: VERIFICATION + 'verificationSteps-network.md#missing-deposit',
            checked: '2026-12-31',
          },
        ],
      },
      liveness: {
        sentiment: 'warning',
        text: 'If The Graph hides newer deposits, the app cannot withdraw any note. You then need the command line tool Tornado CLI and an Ethereum node that serves old logs. If a relayer refuses, you can pick another or withdraw from a wallet with no link to the deposit.',
        improvement: {
          to: 'good',
          text: "Read the deposits from the user's own Ethereum node when one is set. End that search at the newest block, since nodes reject requests beyond it, and count each deposit once.",
        },
        sources: [
          {
            title: 'App and Tornado CLI without The Graph',
            url:
              VERIFICATION +
              'verificationSteps-network.md#newer-deposits-without-the-graph',
            checked: '2026-12-31',
          },
          {
            title: 'Withdrawal with Tornado CLI and a node alone',
            checked: '2026-12-31',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#with-tornado-cli-and-an-ethereum-node',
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
        text: `No one can pause the pools. Voters can cut them off from the router, the contract the app goes through, ${notice} after a proposal. You then have to send the app's proof to the pool yourself.`,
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
            checked: '2026-12-31',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#withdrawal-without-the-router',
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
        text: 'Whoever breaks Baby Jubjub, the curve behind the deposits, can rule out most deposits as the source of a withdrawal. At least 3,800 of the 26,000 depositing addresses remain. A note backup stored onchain opens completely.',
        sources: [
          {
            title: 'Share of deposits that still fit',
            checked: '2026-12-31',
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
  // A note holder leaves with the first steps. A new deposit starts below them.
  return [
    {
      name: 'Load',
      text: `Set up ${toolLink('ipfsDesktop')} as its entry says. Under Files choose Import, From IPFS and enter \`${appCid}\`. In the menu of the new entry choose Set pinning, Local node and Apply.`,
      outside: true,
    },
    {
      name: 'Connect Tor',
      text: `In ${toolLink('torBrowser')} open \`about:config\` and set \`network.proxy.no_proxies_on\` to \`localhost:8080, .localhost:8080\`. This lets it read your local copy, while everything else goes through Tor. Clear the setting after your last withdrawal, since any website can use it to detect your IPFS node.`,
      outside: true,
    },
    {
      name: 'Withdraw',
      text: `Open \`${address}\` in ${toolLink('torBrowser')} without a wallet, choose Withdraw and paste one note. If the app says "There is no related deposit", stop and try again another day with the same note. Otherwise withdraw to a fresh address in a separate wallet.`,
    },
    {
      name: 'Switch relayer',
      text: `If the relayer picked by the app refuses, open the settings icon above the note, pick another and save. Clear the note field and paste the note again, since the app updates the fee only then. If all listed relayers refuse, withdraw with [Tornado CLI](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tornado-cash/verificationSteps-recovery.md#with-tornado-cli-and-an-ethereum-node) and your own ${toolLink('ethereumNode')}, since the tool shows any other node your IP address. The receiving address then pays the gas, which must come from a source without a link to you.`,
    },
    {
      name: 'More notes',
      text: `Send each note to its own fresh address. Choose New Identity in ${toolLink('torBrowser')} and leave a few hours before the next one. Ten withdrawals in a row point to an address that made ten deposits.`,
    },
    {
      name: 'New deposit',
      text: `For a new deposit, continue here after Load. Install ${toolLink('ublockOrigin')} in Firefox and add \`*$3p,from=localhost,to=~ethereum-rpc.publicnode.com\` under My filters, then choose Apply changes. Otherwise each server sees that you run a local copy, which can tie your withdrawal to your deposit.`,
      outside: true,
    },
    {
      name: 'Set the endpoint',
      text: `Open \`${address}\` in Firefox. Choose Settings, then Change RPC. Choose Custom under RPC endpoint, paste \`https://ethereum-rpc.publicnode.com\` and save it once the app shows "RPC status: OK".`,
      outside: true,
    },
    {
      name: 'Deposit',
      text: 'Connect a wallet extension and choose an ETH pool, since token pools have far fewer depositors. Save the note yourself. If the app offers an onchain backup of the note, untick it. After the wait, start again at Connect Tor.',
    },
    {
      name: 'Wait',
      text: A.wait,
      randomWait: true,
    },
  ]
}
