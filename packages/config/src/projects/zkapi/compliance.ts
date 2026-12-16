import { definePrivacyCompliance } from '../../common/privacyCompliance'

const VAULT =
  'https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/protocol/contracts/src/ZkApiVault.sol'

export const zkApiCompliance = definePrivacyCompliance({
  description: `The vault has no onchain screening. The operator can refuse keys or clearance. It can also cancel an escape with the user's request proof, which [publishes that request's link](${VAULT}#L162-L188) onchain.`,
  powers: [
    {
      ladder: 'funds',
      rung: 2,
      holders: [{ role: 'operator', entity: 'Open Anonymity' }],
      text: 'The operator, Open Anonymity, can refuse a cooperative close, but the user can still escape through the vault.',
      sources: [
        {
          title: "A cooperative close needs the operator's clearance",
          url: `${VAULT}#L115-L126`,
        },
      ],
    },
  ],
})
