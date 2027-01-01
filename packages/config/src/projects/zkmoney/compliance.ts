import { definePrivacyCompliance } from '../../common/privacyCompliance'

// zk.money Desktop 0.1.37, which holds the refund of v5.
const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/'
export const zkMoneyCompliance = definePrivacyCompliance({
  description:
    "Desktop [screens the recipient of a refund](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet/src/ui/withdraw/OldVersionWithdrawScreen/OldVersionWithdrawScreen.tsx#L220-L233) through zk.money and the company Predicate, even if you pay the gas. zk.money's servers also [refuse](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/internal-docs/architecture/edge-and-network.md?plain=1#L98) [IP addresses](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/iac/modules/lib/geo-policy/main.tf) from the UK, New York, Cuba, Iran, North Korea and six regions of Ukraine. The portals screen no one. Without zk.money's servers a refund needs the [v5 archive](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md), a trusted contract list and a client of their own. An sUSDS refund also needs Aztec Labs' signers.",
  privacy: [],
  funds: [
    {
      rung: 3,
      holders: [{ role: 'sUSDS enclave signers', entity: 'Aztec Labs' }],
      text: 'Only the three registered signers, which Aztec Labs runs, can co-sign an sUSDS refund. The approved enclave image is unpublished.',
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
