import { definePrivacyCompliance } from '../../common/privacyCompliance'

// zk.money Desktop v0.1.33, the reference client.
const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/'
export const zkMoneyV6Compliance = definePrivacyCompliance({
  description:
    'The reference wallet screens withdrawal recipients through Predicate, via zk.money, and stops when screening fails. The relayer screens token movements against OFAC and optionally Predicate. zk.money has no onchain censoring.\n\nA refused withdrawal can still go through an enclave the user [runs and registers](https://oxide.aztec-labs.com/enclave/). It takes another client, since the reference wallet stops before burning.',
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
        url: `${ZKMONEY_REPO}packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L754-L772`,
      },
    },
  ],
})
