import { definePrivacyCompliance } from '../../common/privacyCompliance'

// zk.money Desktop v0.13.0, the reference client, as in adversaries.ts.
const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/'
export const zkMoneyV6Compliance = definePrivacyCompliance({
  description:
    'The reference wallet screens withdrawal recipients through Predicate, via zk.money, and stops when screening fails. The relayer screens token movements against OFAC and optionally Predicate. zk.money has no onchain censoring.\n\nA refused withdrawal can still go through an enclave the user runs and registers, though no public tooling for that exists yet.',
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
        url: `${ZKMONEY_REPO}packages/web-wallet/src/features/withdraw/withdrawGateway.ts#L573-L581`,
      },
    },
  ],
})
