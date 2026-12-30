import { definePrivacyCompliance } from '../../common/privacyCompliance'

// zk.money Desktop v0.5.0, the reference client, as in adversaries.ts.
const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney-public/blob/00e54087526d6d89f1755958eb027e077184cd9a/'
export const zkMoneyCompliance = definePrivacyCompliance({
  description:
    "The assessed wallet sends Ethereum addresses to Predicate through zk.money for screening. Funding a deposit SIPA directly sends none. The relayer screens token movements against OFAC and optionally Predicate, and self-submitted sweeps and withdrawals skip it.\n\nThe name resolver [stopped screening deposit funders against OFAC](https://github.com/aztec-labs-eng/oxide/pull/1539) in November 2026, when it stopped sweeping deposit addresses. Screening happens only in these offchain services. A refused DAI withdrawal can still go through an enclave the user [runs and registers](https://oxide.aztec-labs.com/enclave/). An sUSDS withdrawal cannot, since the approved image for its portal is unpublished. Aztec Labs' default resolver also learns the recipient of a payment made through a name, which a user avoids with another resolver or a deposit address from their own wallet.",
  privacy: [],
  funds: [
    {
      rung: 3,
      holders: [{ role: 'sUSDS enclave signers', entity: 'Aztec Labs' }],
      text: "Only Aztec Labs' three signers can co-sign an sUSDS withdrawal, since the approved enclave image is unpublished.",
      source: {
        title: 'The image list has no download for the sUSDS image',
        url: 'https://cdn.oxide.zk.money/enclaves/',
        checked: '2026-12-29',
      },
    },
    {
      rung: 2,
      layer: 'app',
      holders: [{ role: 'wallet', entity: 'Aztec Labs' }, { role: 'relayer' }],
      text: 'The wallet and relayer can refuse a withdrawal, but the DAI portal accepts one co-signed by an enclave anyone can run and register.',
      source: {
        title: 'The wallet screens the recipient before burning',
        url: `${ZKMONEY_REPO}packages/web-wallet/src/features/withdraw/withdrawGateway.ts#L545-L553`,
      },
    },
  ],
})
