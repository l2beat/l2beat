import { definePrivacyCompliance } from '../../common/privacyCompliance'

const TERMS = {
  title: '1Click terms: screening, delays, blocks and freezes',
  url: 'https://docs.near-intents.org/security-compliance/terms-of-service',
  checked: '2026-12-31',
}
const FORCE_WITHDRAW = {
  title: 'The multisig can withdraw from any account to any receiver',
  url: 'https://github.com/near/intents/blob/16d04f6ec4401263f8914638710260da50bb46b0/contracts/defuse/src/contract/tokens/nep141/withdraw.rs#L197-L226',
}

export const zcashNearIntentsCompliance = definePrivacyCompliance({
  description:
    'Intents Technology Ltd. (British Virgin Islands) [screens quotes](https://docs.near-intents.org/security-compliance/risk-and-compliance) with its own AML portal, Binance AML, AMLBot and PureFi. TRM Labs adds screening for quotes that are not trial requests (dry runs). Its [terms](https://docs.near-intents.org/security-compliance/terms-of-service) let it delay, block or freeze bridged funds without a time limit and collect IP and wallet addresses. It screens [each deposit](https://docs.near-intents.org/security-compliance/withdrawals-to-exchanges) before it credits it and holds flagged funds apart. In September 2026 it [froze 503,000 dollars](https://cointelegraph.com/news/near-intents-says-it-blocked-50m-tied-to-bitget-hackers) from the Bitget hack. Its [privacy policy](https://near.com/privacy) allows it to share swap data with blockchain analytics companies. Its reach ends at swaps in transit: shielded ZEC in the wallet is outside it. Market makers [pass KYC or KYB](https://docs.near-intents.org/integration/market-makers/quickstart), end users swap without an account.',
  disclosure: {
    tool: {
      name: 'Vizor',
      url: 'https://github.com/chainapsis/vizor-wallet/releases/tag/release/v0.0.75',
    },
    level: 4,
    source: {
      title: 'Vizor v0.0.61 release notes',
      url: 'https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.75/release_notes/v0.0.61.md',
      checked: '2026-12-31',
    },
  },
  privacy: [],
  funds: [
    {
      rung: 4,
      holders: [{ role: 'NEAR Intents multisig' }],
      text: "The NEAR Intents multisig can move the funds in a swap to any account without the user's signature, never shielded ZEC in the wallet.",
      source: FORCE_WITHDRAW,
    },
    {
      rung: 2,
      holders: [{ role: 'quote service', entity: 'Intents Technology Ltd.' }],
      text: 'Intents Technology screens quotes and can refuse a swap before the funds enter it.',
      source: TERMS,
    },
  ],
})
