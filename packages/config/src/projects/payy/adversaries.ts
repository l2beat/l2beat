import { definePrivacyAdversaries } from '../../common/privacyAdversaries'

const PAYY =
  'https://github.com/polybase/payy/blob/2f95947f12981a838f6f0c9dddace825bf835502/'
// Barretenberg fork that Payy's Cargo.toml pins as bb_rs.
const BB =
  'https://github.com/polybase/aztec-packages/blob/14afe4c5e350ca8a650f8e5929385a27a0294275/barretenberg/cpp/src/barretenberg/'
const HONK_README =
  'https://github.com/AztecProtocol/aztec-packages/blob/58bf73a289f7da78c8920c9c73604a8e5d105025/barretenberg/cpp/src/barretenberg/ultra_honk/README.md'

export const payyAdversaries = definePrivacyAdversaries({
  promise: {
    protects: 'linkage',
    text: 'Hides note amounts and owners. Which notes fund which, and every deposit and withdrawal, are public.',
  },
  cells: {
    publicObserver: {
      sentiment: 'bad',
      exposureShort:
        'Every transaction names the notes it spends and creates, so which notes fund which is public.',
      exposureContinued:
        'Empty padding notes have a zero commitment, so single-input and single-output transactions are recognizable. Each deposit or withdrawal shows address and amount and points at one node of that graph.',
      interior: {
        sender: {
          verdict: 'private',
          note: 'The owner key is hidden, but the spent note is a public graph node.',
        },
        recipient: {
          verdict: 'private',
          note: 'Recipient and change outputs are indistinguishable.',
        },
        amount: {
          verdict: 'private',
          note: 'Hidden inside the note commitment, a hash that includes a random value.',
        },
        asset: 'exposed',
        linkage: 'exposed',
      },
      sources: [
        {
          title: 'Spend graph explorer built from Payy blocks',
          url: 'https://sekuba.github.io/payy-graph/',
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
            "Payy's pinned prover makes client proofs with the zero-knowledge prover",
          url: BB + 'dsl/acir_proofs/c_bind.cpp#L141-L147',
        },
      ],
    },
    chainAnalyst: {
      sentiment: 'bad',
      exposureShort:
        'Along a path without splits or merges, the deposit and withdrawal amounts fix every amount in between.',
      exposureContinued:
        'Each wallet has one fixed deposit address, so all its deposits link to each other and to whoever funded them.',
      interior: {
        sender: {
          verdict: 'atRisk',
          note: 'Nodes are labelled by their terminal deposit and withdrawal addresses.',
        },
        recipient: 'atRisk',
        amount: {
          verdict: 'atRisk',
          note: 'Inferable along a linear path from a deposit to a withdrawal.',
        },
        asset: 'exposed',
        linkage: 'exposed',
      },
      sources: [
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
          title: 'Wallet FAQ: the deposit address forwards to the bridge',
          url: 'https://docs.payy.network/payy-wallet/payy-wallet-faq',
        },
      ],
    },
    networkObserver: {
      sentiment: 'bad',
      exposureShort:
        "The payment-link website hands each link's redeem secret to PostHog analytics, which records the full page URL.",
      exposureContinued:
        'PostHog also records the session with inputs unmasked, and the download page passes the full link to Framer. The mobile app is untraced.',
      interior: {
        sender: 'unverifiable',
        recipient: 'unverifiable',
        amount: {
          verdict: 'atRisk',
          note: 'A link opened in a browser hands its redeem secret to the analytics provider.',
        },
        asset: 'exposed',
        linkage: 'exposed',
      },
      sources: [
        {
          title: 'The repository publishes only type bindings of the app',
          url: PAYY + 'app/packages/payy/src',
        },
        {
          title: 'The open TypeScript client knows only dev and testnet',
          url: PAYY + 'app/packages/payy-client/src/network.ts#L6-L17',
        },
        {
          title: 'Analytics with default settings on the link website',
          url: PAYY + 'app/packages/link/src/config/posthog.ts#L10-L18',
        },
        {
          title: 'Send links carry the secret in the URL fragment',
          url: PAYY + 'pkg/parse-link/src/lib.rs#L50-L56',
        },
      ],
    },
    privilegedInsider: {
      sentiment: 'bad',
      exposureShort:
        'One company runs the only validator and prover, the node, the note registry, the deposit relayer and the KYC checks.',
      exposureContinued:
        "Its backend ties each session to a wallet address and keeps, per wallet, the deposit address, KYC record, country, IP country and the commitment and owner of every note the app reports. For payment links and fiat ramps it holds the notes' private keys and can read and spend them. Its registry sees which wallet delivers a note to which recipient key, and in which block.",
      interior: {
        sender: 'exposed',
        recipient: 'exposed',
        amount: {
          verdict: 'atRisk',
          note: 'The backend holds the keys of link and ramp notes.',
        },
        asset: 'exposed',
        linkage: 'exposed',
      },
      sources: [
        {
          contract: 'RollupV1',
          title: 'setRoot, provers, validators, burn substitutors',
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
    futureAdversary: {
      sentiment: 'bad',
      exposureShort:
        'Which notes fund which is public without any break, so whoever breaks elliptic-curve cryptography follows it like everyone else.',
      exposureContinued:
        'What stays hidden does not rest on elliptic curves. Amounts and owners sit inside Poseidon hash commitments, and an owner address is a hash of its key. The per-transaction proofs use the zero-knowledge flavor, which masks the witness with random values, and its authors document that masking as holding against any amount of computation. What a chain analyst infers from public amounts still applies.',
      interior: {
        sender: 'atRisk',
        recipient: 'atRisk',
        amount: 'atRisk',
        asset: 'exposed',
        linkage: 'exposed',
      },
      sources: [
        {
          title: 'Note commitment and owner address are Poseidon hashes',
          url: PAYY + 'noir/common/src/note.nr#L8-L22',
        },
        {
          title: "Client proofs call the prover's default entry point",
          url: PAYY + 'pkg/barretenberg-rs/src/binding.rs#L109-L118',
        },
        {
          title:
            "In Payy's pinned prover, that entry point runs the zero-knowledge prover",
          url: BB + 'dsl/acir_proofs/c_bind.cpp#L141-L147',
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
        { contract: 'HonkVerifier', title: 'Onchain verifier (ZK flavor)' },
      ],
    },
  },
})
