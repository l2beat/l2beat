import { definePrivacyCompliance } from '../../common/privacyCompliance'

const PROTOCOL =
  'https://github.com/sunnyside-io/privacy-boost-protocol/blob/5792c139b9529ed80643262d75b5489055be11b0/'

/** @param auditorCount number of auditors the AuditGateway lists */
export function privacyBoostCompliance(auditorCount: number) {
  return definePrivacyCompliance({
    description: `Sunnyside Labs [screens with TRM Labs](https://docs.privacyboost.io/product/auditability#compliance-screening) at registration, at deposit and on every transfer and withdrawal. A withdrawal also screens the address that receives the funds. The depositor can reclaim a blocked deposit after a delay. Auditors appointed by the admin multisig can query the TEE's [Audit API](https://docs.privacyboost.io/sdk/guides/audit) for the balance and history of any address, without the user's consent. The AuditGateway lists ${auditorCount} auditors. The TEE is meant to record each access on that contract, but with its code unpublished this is unverifiable. The [terms](https://privacyboost.io/terms) let Sunnyside Labs itself decrypt payments with a viewing key for a business, compliance, security or legal need. The operator's TEE can stop serving a user, effectively forcing them to do a public [forced withdrawal](${PROTOCOL}contracts/src/interfaces/IPrivacyBoost.sol#L582-L591).`,
    privacy: [
      {
        rung: 3,
        holders: [{ role: 'admin multisig' }],
        text: "The admin multisig can appoint auditors at once. They can query any address's balance and history, and the access log is unverifiable.",
        source: { contract: 'AuditGateway' },
      },
    ],
    funds: [
      {
        rung: 2,
        holders: [
          { role: 'TEE', entity: 'Sunnyside Labs' },
          { role: 'relay', entity: 'Sunnyside Labs' },
        ],
        text: "The operator's TEE and relay can refuse a private exit. A forced withdrawal takes a fixed delay and a proof that no released tool builds.",
        source: {
          contract: 'PrivacyBoost',
          title: 'requestForcedWithdrawal and executeForcedWithdrawal',
        },
      },
    ],
  })
}
