import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

const WEBSITE =
  'https://github.com/0xbow-io/privacy-pools-website/blob/8b3fbf0ce8cf00fbb7461df218dbea3b71a84c76/src/'
const CIRCUITS =
  'https://github.com/0xbow-io/privacy-pools-core/blob/a80836a47451e662f127af17e11430ffa976c234/packages/circuits/circuits/'

export function privacyPoolsParties(multisig: string) {
  return defineParties({
    public: {
      see: {
        sentiment: 'good',
        text: 'A relayed withdrawal of a common amount hides among all approved deposits of its pool.',
        sources: [
          { contract: 'PrivacyPoolsEntrypoint' },
          { title: 'Withdrawal circuit', url: CIRCUITS + 'withdraw.circom' },
          {
            contract: 'PrivacyPoolsEntrypoint',
            title: 'relay: anyone can relay, the fee comes from the withdrawal',
          },
          {
            title:
              'Blockchain Privacy and Regulatory Compliance (design paper)',
            url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4563364',
          },
          {
            title: 'Tutela (arXiv:2201.06811)',
            url: 'https://arxiv.org/abs/2201.06811',
          },
        ],
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: '0xbow can change the hosted page on any visit to read your deposit secrets.',
        sources: [
          {
            title: 'Sign-in with a recovery phrase needs no wallet',
            url: WEBSITE + 'providers/AuthProvider.tsx#L39-L47',
          },
        ],
      },
      take: {
        sentiment: 'bad',
        text: 'The served code derives your recovery phrase and can withdraw every note elsewhere.',
      },
    },
    servers: {
      see: {
        sentiment: 'good',
        text: 'A separate Tor Browser session and a full pool scan keep the withdrawal request from identifying your deposit.',
        sources: [
          {
            title: 'Pools scanned whole from deployment',
            url: WEBSITE + 'utils/dataService.ts#L11-L34',
          },
          {
            title: 'Relayed withdrawals confirmed without naming the hash',
            url: WEBSITE + 'utils/relayedReceipt.ts#L1-L44',
          },
          {
            title:
              'Recipient sent on confirm, or with the first quote where the relayer requires it',
            url: WEBSITE + 'utils/quotePhases.ts#L4-L140',
          },
          {
            title: "Displayed anonymity set counted from 0xbow's amount feed",
            url: WEBSITE + 'hooks/useASP.ts#L63-L75',
          },
        ],
      },
      stop: {
        sentiment: 'warning',
        text: 'You can switch between Fast Relay and Cloaked Relay. If 0xbow stops hosting the app, you need a local build. Without relayers, submit from a wallet funded independently of your deposit.',
        sources: [
          {
            title: "0xbow's v2 app lists Fast Relay as its own relayer",
            url: 'https://github.com/0xbow-io/privacy-pools-website-v2/blob/6fd83a092004ab7123613abff2b0ca319a2106ce/components/withdraw-modal-provider.tsx#L386-L389',
          },
        ],
      },
      take: {
        sentiment: 'good',
        text: 'Relayers cannot change recipient or fee, which the proof binds.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'warning',
        text: 'An ASP postman can restrict the approved list to one real deposit, identifying its next withdrawal.',
        sources: [
          {
            contract: 'PrivacyPoolsEntrypoint',
            title: 'updateRoot: the postman sets a new root with no delay',
          },
        ],
      },
      stop: {
        sentiment: 'bad',
        text: 'Private withdrawals require your deposit on the ASP’s latest list. If the ASP removes it or stops adding deposits, affected users can still ragequit publicly.',
        sources: [
          {
            contract: 'PrivacyPoolETH',
            title: 'validWithdrawal: only the latest ASP root is accepted',
          },
        ],
      },
      take: {
        sentiment: 'warning',
        text: `The ${multisig} multisig can upgrade the Entrypoint immediately and divert new deposits or relayed withdrawals. Ragequit bypasses it.`,
        sources: [
          {
            contract: 'PrivacyPoolETH',
            title: 'ragequit: only the depositing address, in public',
          },
        ],
      },
    },
    codebreaker: {
      see: {
        sentiment: 'good',
        text: 'Recovery phrase accounts publish only hash commitments and nullifiers. An elliptic-curve break reveals no link.',
        sources: [
          {
            title: 'Commitment circuit (Poseidon)',
            url: CIRCUITS + 'commitment.circom',
          },
          {
            title: 'Wallet-signature seed derivation',
            url: WEBSITE + 'utils/walletSeed.ts#L40-L80',
          },
          {
            title: 'Random recovery phrase option',
            url: WEBSITE + 'utils/seedPhrase.ts#L3-L7',
          },
        ],
      },
      take: setupPower(
        TRUSTED_SETUPS.PrivacyPools,
        'A compromised phase of the Groth16 setup could let someone forge withdrawal proofs.',
      ),
    },
  })
}

export const privacyPoolsAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Deposit',
    text: `Create your account from a recovery phrase, not from a wallet signature. ${A.largestPool} Your usual browser and wallet will do, since the deposit is public.`,
  },
  {
    name: 'Wait',
    text: A.wait,

    randomWait: true,
  },
  {
    name: 'Sign in',
    text: `${A.torBrowser} Sign in with your recovery phrase, so no wallet address is queried. Open no explorer links in that session.`,

    outside: true,
  },
  {
    name: 'Check',
    text: 'Before withdrawing, find the latest RootUpdated event of the Entrypoint contract and open the list it names on IPFS. Withdraw only if the list holds many deposits.',

    outside: true,
  },
  {
    name: 'Withdraw',
    text: `${A.relayer('relayer')} ${A.commonAmounts} ${A.freshAddress}`,
  },
  {
    name: 'Ragequit',
    text: 'Ragequit only deposits you never withdrew from, since ragequitting a change note reveals the withdrawal that left it.',
  },
]
