import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

const PAYY =
  'https://github.com/polybase/payy/blob/2f95947f12981a838f6f0c9dddace825bf835502/'
const BB =
  'https://github.com/polybase/aztec-packages/blob/14afe4c5e350ca8a650f8e5929385a27a0294275/barretenberg/cpp/src/barretenberg/'
const HONK_README =
  'https://github.com/AztecProtocol/aztec-packages/blob/58bf73a289f7da78c8920c9c73604a8e5d105025/barretenberg/cpp/src/barretenberg/ultra_honk/README.md'

export function payyParties(multisig: string) {
  return defineParties({
    scope:
      'Payy has halted settlement. These ratings cover historical transfers and whether holders can recover USDC on Ethereum.',
    public: {
      privacy: {
        sentiment: 'bad',
        text: 'The public note graph links deposits to withdrawals and fixes amounts along paths without splits or merges.',
        sources: [
          {
            title: 'Spend graph explorer built from Payy blocks',
            url: 'https://sekuba.github.io/payy-graph/',
            checked: '2026-12-19',
          },
          {
            title:
              'UTXO circuit: spent and created commitments are public, no nullifier',
            url: PAYY + 'noir/utxo/src/main.nr#L9-L15',
          },
          {
            title:
              'Note commitment: a Poseidon hash over kind, value, owner address and psi',
            url: PAYY + 'noir/common/src/note.nr#L8-L18',
          },
          {
            title: 'A new note draws psi at random',
            url: PAYY + 'pkg/zk-primitives/src/note.rs#L30-L40',
          },
          {
            title:
              'Public amounts fix every note along a path without splits or merges',
            url: 'https://github.com/sekuba/payy-graph/blob/8b41a6b340ab46dde414ed6f8bb7acba970aeacc/src/graph/amounts.ts#L11-L23',
          },
          {
            title: 'One deposit address stored per wallet',
            url: PAYY + 'pkg/database/src/schema.rs#L464-L481',
          },
          {
            title:
              'Deposit relayed from the deposit address with a signed USDC authorization',
            url: PAYY + 'pkg/guild-interface/src/mint.rs#L56-L90',
          },
          {
            title: 'The wallet forwards deposits to the bridge',
            url: 'https://docs.payy.network/payy-wallet/payy-wallet-faq',
            checked: '2026-12-19',
          },
        ],
      },
    },
    app: {
      privacy: {
        sentiment: 'bad',
        text: 'Payy distributes a closed wallet that knows the owner and amount of each note it receives.',
        sources: [
          {
            title: 'The repository publishes only type bindings of the app',
            url: PAYY.replace('/blob/', '/tree/') + 'app/packages/payy/src',
          },
          {
            title: 'The open TypeScript client knows only dev and testnet',
            url: PAYY + 'app/packages/payy-client/src/network.ts#L6-L17',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'The closed Payy wallet holds your spending key. A malicious update could copy it.',
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
        ],
      },
    },
    servers: {
      privacy: {
        sentiment: 'bad',
        text: "Payy's backend stores per wallet the deposit address, KYC record and the owner of every note the app reports.",
        sources: [
          {
            title: 'Analytics with default settings on the link website',
            url: PAYY + 'app/packages/link/src/config/posthog.ts#L10-L18',
          },
          {
            title: 'Send links carry the secret in the URL fragment',
            url: PAYY + 'pkg/parse-link/src/lib.rs#L50-L56',
          },
          {
            title: 'Session bound to a wallet address by signature',
            url: PAYY + 'pkg/guild-interface/src/auth.rs#L1-L16',
          },
          {
            title:
              'Link and ramp notes are created with their private key on the backend',
            url: PAYY + 'pkg/guild-interface/src/notes/create.rs#L36-L45',
          },
          {
            title: 'Wallet table: deposit address, KYC, country, IP country',
            url: PAYY + 'pkg/database/src/schema.rs#L464-L481',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: 'The backend can deny access by wallet or IP. Switching endpoints cannot restore settlement.',
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
          { contract: 'RollupV1' },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: 'Payy holds keys to payment links and ramp notes. Opening a payment link also exposes its secret to analytics.',
        sources: [
          {
            title: 'Payment link secret',
            url: PAYY + 'pkg/parse-link/src/lib.rs#L50-L56',
          },
          {
            title: 'Link analytics',
            url: PAYY + 'app/packages/link/src/config/posthog.ts#L10-L18',
          },
        ],
      },
    },
    keyholders: {
      privacy: {
        sentiment: 'good',
        text: 'Batch proofs contain commitments. Payy learns note owners separately when the app reports notes to its backend.',
        sources: [
          {
            title: 'Notes reported to Payy',
            url: PAYY + 'pkg/guild-interface/src/notes/create.rs#L36-L45',
          },
          { contract: 'RollupV1' },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: 'Only Payy can prove new batches. Settlement has halted.',
        sources: [
          { contract: 'RollupV1', title: 'Who can submit state updates' },
          { section: 'upgrades-and-governance' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The ${multisig} Payy multisig can upgrade the escrow immediately. Without a proven update from Payy, you cannot withdraw on Ethereum.`,
        sources: [
          {
            contract: 'RollupV1',
            title: 'setRoot, provers, validators, burn substitutors',
          },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'The public spend graph already reveals amounts along paths without splits or merges. Breaking elliptic curves leaves the note hashes intact.',
        sources: [
          {
            title: 'Inferring amounts from the spend graph',
            url: 'https://sekuba.github.io/payy-graph/',
            checked: '2026-12-19',
          },
          {
            title: 'Note commitment and owner address are Poseidon hashes',
            url: PAYY + 'noir/common/src/note.nr#L8-L22',
          },
          {
            title: 'The aggregation circuit verifies client proofs as type 7',
            url: PAYY + 'noir/agg_utxo/src/main.nr#L98-L112',
          },
          {
            title: 'Type 7 is the zero-knowledge Honk proof',
            url: BB + 'dsl/acir_format/recursion_constraint.hpp#L20',
          },
          {
            title:
              'Honk docs: zero-knowledge flavors make every prover message statistically independent of the witness',
            url: HONK_README + '#zero-knowledge',
          },
        ],
      },
      safety: setupPower(
        TRUSTED_SETUPS.AztecIgnition,
        'The proofs rely on the public Aztec Ignition ceremony.',
      ),
    },
  })
}
