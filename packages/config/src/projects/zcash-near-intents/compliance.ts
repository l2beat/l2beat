import { definePrivacyCompliance } from '../../common/privacyCompliance'

const TERMS = {
  title: '1Click terms: screening, delays, blocks and freezes',
  url: 'https://docs.near-intents.org/security-compliance/terms-of-service',
  checked: '2026-11-27',
}
const FORCE_LOCK = {
  title: 'Accounts holding a swap can be locked by the multisig or a locker',
  url: 'https://github.com/near/intents/blob/fa44ede9e874931c39a6c4246de82bc40f4f8d99/defuse/src/contract/accounts/force.rs#L19-L33',
}
const FORCE_WITHDRAW = {
  title: 'The multisig can withdraw from any account to any receiver',
  url: 'https://github.com/near/intents/blob/fa44ede9e874931c39a6c4246de82bc40f4f8d99/defuse/src/contract/tokens/nep141/withdraw.rs#L200-L229',
}

export const zcashNearIntentsCompliance = definePrivacyCompliance({
  description:
    'Intents Technology Ltd. (British Virgin Islands) screens every quote against the NEAR Intents AML portal, Binance AML, AMLBot, PureFi and TRM Labs. Its [terms](https://docs.near-intents.org/security-compliance/terms-of-service) let it delay, block or freeze bridged funds and collect IP and wallet addresses. Its reach ends at swaps in transit: shielded ZEC in the wallet is outside it. Market makers pass KYB, end users swap without an account.',
  disclosure: {
    level: 4,
    text: "Vizor exports a viewing key that reveals the account's whole past and future activity and cannot be revoked.",
    verifiableWithoutOperator: true,
    singleVerifier: true,
    sources: [
      {
        title: 'Vizor v0.0.61 release notes',
        url: 'https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.66/release_notes/v0.0.61.md',
        checked: '2026-11-27',
      },
    ],
  },
  entryScreening: true,
  powers: [
    {
      ladder: 'funds',
      rung: 4,
      text: "The NEAR Intents multisig can move the funds in a swap to any account without the user's signature, never shielded ZEC in the wallet.",
      sources: [
        TERMS,
        FORCE_LOCK,
        FORCE_WITHDRAW,
        { section: 'upgrades-and-governance' },
      ],
    },
  ],
})
