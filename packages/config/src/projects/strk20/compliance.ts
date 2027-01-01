import { definePrivacyCompliance } from '../../common/privacyCompliance'

// PRIVACY-0.14.3-RC.8. The deployed pool and shadow account anonymizer rebuild from it.
const SNP =
  'https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/'

export const strk20Compliance = definePrivacyCompliance({
  description:
    "Every deposit from a Starknet address needs a fresh signature from the pool's screener key. The wallet's prover requests it from a [screening service](https://github.com/starkware-libs/starknet-privacy/tree/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/elliptic-proxy), which checks the address with Elliptic and serves only its credentialed partners. Governance sets a screening policy per helper contract. Five helpers are exempt, among them the CCTP bridge, so USDC bridged in from other chains skips screening. The admin view key (auditor key) is one public key in the pool's storage. [StarkWare's code](https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/elliptic-proxy/README.md?plain=1#L61) says that Financial Privacy Inc manages the screener key. [Starknet's blog](https://www.starknet.io/blog/compliance-layer-onchain-privacy-strk20/) says that the company also holds the auditor key and two multisigs keep backups. Governance can replace either key at once.",
  privacy: [
    {
      rung: 3,
      holders: [{ role: 'auditor key', entity: 'Financial Privacy Inc' }],
      text: "The holder of the auditor key can decrypt every user's viewing key, and governance can replace it at once.",
      source: {
        title: 'Viewing key escrowed to the auditor key onchain',
        url: SNP + 'packages/privacy/src/objects.cairo#L43-L53',
      },
    },
  ],
  funds: [
    {
      rung: 2,
      holders: [{ role: 'screener key', entity: 'Financial Privacy Inc' }],
      text: 'The holder of the screener key must sign every deposit from a Starknet address, there are no screening checks at withdrawal.',
      source: {
        title: 'Deposits require a screening attestation',
        url: SNP + 'packages/privacy/src/interface.cairo#L530-L545',
      },
    },
  ],
})
