import { definePrivacyCompliance } from '../../common/privacyCompliance'
import { REFERENCE_APP } from './parties'

// @hinkal/common 0.4.1, the SDK the extension bundles.
const SDK = 'https://unpkg.com/@hinkal/common@0.4.1/common/src/'

export const hinkalCompliance = definePrivacyCompliance({
  description:
    "There is no onchain screening. Hinkal's [documentation](https://hinkal-team.gitbook.io/hinkal/security-and-compliance/compliance) says it screens every deposit with Merkle Science and keeps re-screening depositors. It says a flagged depositor can then withdraw only in public, to the depositing address. Hinkal's [privacy policy](https://hinkal.io/privacy-policy) names another screening company, Chainalysis. The documentation also describes a zero-knowledge screening proof, which the [published circuits](https://github.com/Hinkal-Protocol/Hinkal-Contracts-Circuits) do not contain. The contracts accept any spend the user submits. The reference app sends every spend through Hinkal's relayers. You can withdraw without them and their screening, for example with [our script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/hinkal/verificationSteps-recovery.md#withdraw).",
  privacy: [
    {
      rung: 1,
      text: "The contracts check no addresses and store each note's ciphertext unread, so a client can seal notes to the recipient alone.",
      source: {
        contract: 'HinkalHelper',
        title: 'Encrypted outputs only need to be present',
      },
    },
    {
      rung: 3,
      layer: 'app',
      holders: [{ role: 'enclave', entity: 'Hinkal' }],
      text: "Hinkal can decrypt every note with its enclave key and group each account's notes, with no record the user can check.",
      source: {
        title: 'Every note is sealed to the recipient and to ENCLAVE_PUBKEY',
        url: `${SDK}data-structures/crypto-keys/encryptDecryptUtxo.mjs`,
        checked: '2026-11-24',
      },
    },
  ],
  funds: [
    {
      rung: 1,
      text: "The contracts check no addresses and accept a spend its signer submits directly, so no one can block a single user's spend.",
      source: {
        contract: 'HinkalHelper',
        title: 'Accepts a spend sent by its own signer, without a relayer',
      },
    },
    {
      rung: 2,
      layer: 'app',
      holders: [{ role: 'relayers', entity: 'Hinkal' }],
      text: "Hinkal's relayers can refuse a spend, but the contract accepts one that users submit themselves in public, for example with our script.",
      source: {
        title: 'Hinkal Wallet 0.0.66 sends every transaction to a relayer',
        url: REFERENCE_APP.url,
        checked: '2026-12-29',
      },
    },
  ],
})
