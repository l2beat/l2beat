import { definePrivacyCompliance } from '../../common/privacyCompliance'

// zk.money Desktop v0.5.0, the client from before the freeze.
const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/'
export const zkMoneyCompliance = definePrivacyCompliance({
  description:
    "Desktop [screens the recipient of a refund](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet/src/ui/withdraw/OldVersionWithdrawScreen/OldVersionWithdrawScreen.tsx#L220-L233) through zk.money and the company Predicate, even if you pay the gas. The portals screen no one. A refused user needs the [v5 archive](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md), a trusted contract list and a client of their own. An sUSDS refund also needs Aztec Labs' signers.",
  privacy: [],
  funds: [
    {
      rung: 3,
      holders: [{ role: 'sUSDS enclave signers', entity: 'Aztec Labs' }],
      text: "Only Aztec Labs' three signers can co-sign an sUSDS withdrawal, since the approved enclave image is unpublished.",
      source: {
        title: 'The image of the sUSDS portal is unpublished',
        url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-enclave.md',
        checked: '2026-12-29',
      },
    },
    {
      rung: 2,
      layer: 'app',
      holders: [{ role: 'wallet', entity: 'Aztec Labs' }, { role: 'relayer' }],
      text: 'The wallet and relayer can refuse a refund, but the DAI portal accepts one co-signed by an enclave anyone can run and register.',
      source: {
        title: 'Desktop refunds only to a cleared address',
        url: `${ZKMONEY_REPO}packages/web-wallet/src/ui/withdraw/OldVersionWithdrawScreen/OldVersionWithdrawScreen.tsx#L220-L233`,
      },
    },
  ],
})
