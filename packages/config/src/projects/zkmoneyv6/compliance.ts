import { definePrivacyCompliance } from '../../common/privacyCompliance'

// zk.money Desktop v0.1.37, the reference client, as in adversaries.ts.
const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/'
export const zkMoneyV6Compliance = definePrivacyCompliance({
  description:
    "The reference wallet screens a wallet you connect to deposit and each withdrawal recipient through Predicate, via zk.money. It stops when screening fails. zk.money's servers also [refuse](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/internal-docs/architecture/edge-and-network.md?plain=1#L98) [IP addresses](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/iac/modules/lib/geo-policy/main.tf) from the UK, New York, Cuba, Iran, North Korea and six regions of Ukraine. The relayer screens token movements against OFAC and optionally Predicate. The contracts screen no one.\n\nIf the relayer refuses, you can [finish the withdrawal yourself](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/docs/content/trust.md?plain=1#L16). If the wallet refuses, you need a client of your own.",
  privacy: [],
  funds: [
    {
      rung: 1,
      text: 'The portal screens no one: it accepts a withdrawal co-signed by any enclave running the approved image, which anyone can register.',
      source: {
        contract: 'OxidePortal',
        title: 'Anyone can submit a withdrawal signed by an enclave',
      },
    },
    {
      rung: 2,
      layer: 'app',
      holders: [{ role: 'wallet', entity: 'Aztec Labs' }, { role: 'relayer' }],
      text: 'The wallet and relayer can refuse a withdrawal, but the portal accepts one co-signed by any enclave running the approved image, which anyone can register.',
      source: {
        title: 'The wallet screens the recipient before burning',
        url: `${ZKMONEY_REPO}packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L865-L883`,
      },
    },
  ],
})
