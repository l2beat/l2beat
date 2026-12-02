import { definePrivacyCompliance } from '../../common/privacyCompliance'

// zk.money Desktop v0.13.0, the reference client, as in adversaries.ts.
const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/'
const OXIDE = `${ZKMONEY_REPO}vendor/oxide/`

const RELAYER_SCREENING = {
  title: 'The relayer blocks operations that touch a listed address',
  url: `${OXIDE}yarn-project/oxide-relayer/src/l1_operations/submitter.ts#L213-L221`,
}

export const zkMoneyV6Compliance = definePrivacyCompliance({
  description:
    "The assessed wallet screens withdrawal recipients through Predicate, via zk.money, and stops when screening fails. The relayer screens token movements against OFAC and optionally Predicate, and self-submitted sweeps and withdrawals skip it.\n\nThe name resolver screens deposit addresses and funders against OFAC before notifying the recipient on L2. A blocked payment leaves funds at an address unknown to the wallet. Recovery requires the recipient's own tooling to re-derive it and authorization from their L1 account. Screening happens only in these offchain services. A refused withdrawal can still go through an enclave the user runs and registers, though no public tooling for that exists yet. Aztec Labs' default resolver also learns the recipient of a payment made through a name, which a user avoids with another resolver or a deposit address from their own wallet.",
  entryScreening: true,
  powers: [
    {
      ladder: 'funds',
      rung: 2,
      text: 'The wallet and relayer can refuse a withdrawal, but the portal accepts one co-signed by any enclave running the approved image, which anyone can register.',
      sources: [
        {
          contract: 'OxidePortal',
          title: 'withdraw: any caller, with an enclave signature',
        },
        {
          contract: 'TeeRegistry',
          title: 'registerTee: open to anyone with the approved image',
        },
        {
          title: 'The wallet screens the recipient before burning',
          url: `${ZKMONEY_REPO}packages/web-wallet/src/features/withdraw/withdrawGateway.ts#L573-L581`,
        },
        RELAYER_SCREENING,
      ],
    },
  ],
})
