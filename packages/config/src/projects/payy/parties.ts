import { defineParties } from '../../common/parties'

const PAYY =
  'https://github.com/polybase/payy/blob/2f95947f12981a838f6f0c9dddace825bf835502/'

export function payyParties(multisig: string) {
  return defineParties({
    scope:
      'Pay USDC to another Payy user and withdraw it to Ethereum. Settlement has been halted since September 2026. The ratings cover past payments and the balances left behind.',
    public: {
      privacy: {
        sentiment: 'bad',
        text: 'Each payment names the notes it spends. Anyone can follow a withdrawal back to its deposits. Where notes never split or merge, this also reveals the hidden amounts.',
        sources: [
          {
            title: 'Each payment publishes the notes it spends and creates',
            url: PAYY + 'noir/utxo/src/main.nr#L9-L15',
          },
          {
            title: 'Explorer that follows the notes from deposit to withdrawal',
            url: 'https://sekuba.github.io/payy-graph/',
            checked: '2026-12-24',
          },
          {
            title:
              'Public amounts fix every note on a path without splits or merges',
            url: 'https://github.com/sekuba/payy-graph/blob/8b41a6b340ab46dde414ed6f8bb7acba970aeacc/src/graph/amounts.ts#L11-L23',
          },
        ],
      },
    },
    app: {
      who: 'Payy, which publishes the closed mobile app',
      privacy: {
        sentiment: 'bad',
        text: 'Payy can read your notes through its closed app. Phones install its updates automatically.',
        sources: [
          {
            title: 'The repository publishes only type definitions of the app',
            url: PAYY.replace('/blob/', '/tree/') + 'app/packages/payy/src',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'The closed app holds your spending key. An update can copy it.',
        sources: [
          { section: 'reference-app', title: 'Closed app and its stores' },
          {
            title: "A spend needs the note's secret key",
            url: PAYY + 'noir/common/src/note.nr#L24-L31',
          },
        ],
      },
    },
    servers: {
      who: "Payy's backend and node, and an analytics service",
      privacy: {
        sentiment: 'bad',
        text: "Payy's backend stores your deposit address, identity check and country. It also learns the owner of every note the app reports.",
        sources: [
          {
            title: 'Wallet table: deposit address, identity check, country',
            url: PAYY + 'pkg/database/src/schema.rs#L464-L481',
          },
          {
            title: 'Note table: hash and owner of each reported note',
            url: PAYY + 'pkg/data/src/wallet_notes.rs#L23-L31',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: "Only Payy's servers deliver notes and accept payments. Its node has been offline since the halt. The backend can also block a single wallet.",
        sources: [
          {
            title: "Payy's node answers every request with an error",
            url: 'https://validators.mainnet.payy.network/v0/stats',
            checked: '2026-12-24',
          },
          {
            title: 'Wallet table: fraud block',
            url: PAYY + 'pkg/database/src/schema.rs#L464-L481',
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: 'Payy holds the private keys of payment links and card top-ups and could take one such payment. Opening a payment link also sends its secret to an analytics service.',
        sources: [
          {
            title: "The backend receives a note's private key",
            url: PAYY + 'pkg/guild-interface/src/notes/create.rs#L36-L45',
          },
          {
            title:
              'Kinds of notes the backend holds: ramp, deposit link, withdraw link',
            url: PAYY + 'pkg/notes-interface/src/data.rs#L123-L142',
          },
          {
            title: "The link's secret is the part after #",
            url: PAYY + 'app/packages/payy-client/src/links.ts#L68-L80',
          },
          {
            title: 'The link page runs analytics with default settings',
            url: PAYY + 'app/packages/link/src/config/posthog.ts#L10-L18',
          },
        ],
      },
    },
    keyholders: {
      who: `Payy's only prover and validator, and the ${multisig} PayyMultisig`,
      privacy: {
        sentiment: 'good',
        text: 'Payments reach the prover as hashes and proofs that hide owner and amount. No key opens a note.',
        sources: [
          {
            title: 'A note enters the chain as a hash',
            url: PAYY + 'noir/common/src/note.nr#L8-L18',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: 'Only Payy can prove payments and withdrawals. It has stopped. Nothing else releases a balance.',
        sources: [
          { contract: 'RollupV1', title: 'Only a prover can update the state' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The ${multisig} multisig can replace the escrow contract at once and take the pooled funds.`,
        sources: [
          { contract: 'RollupV1', title: 'Upgradeable without delay' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'The public record already links withdrawals to deposits. Breaking elliptic curves reveals nothing more, because owners and amounts are hashed.',
        sources: [
          {
            title: 'Notes and owner addresses are Poseidon hashes',
            url: PAYY + 'noir/common/src/note.nr#L8-L22',
          },
          {
            title: 'Each payment carries a zero-knowledge proof',
            url: PAYY + 'noir/agg_utxo/src/main.nr#L98-L112',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'In September 2026 a false proof passed the verifier and paid out almost all the USDC. The contract still uses the same verifier.',
        sources: [
          {
            title: 'A withdrawal of 1,828,589 USDC that spent no note',
            url: 'https://etherscan.io/tx/0xf43abdac5422087f645d77923eb1c825178bff3eb86d17d40fa18d89701e1814',
          },
          { contract: 'RollupV1', title: 'The verifier in use' },
        ],
      },
    },
  })
}
