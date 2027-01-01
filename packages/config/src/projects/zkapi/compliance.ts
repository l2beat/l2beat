import { definePrivacyCompliance } from '../../common/privacyCompliance'

const VAULT =
  'https://github.com/ethereum/zkapi/blob/045b444ea1b52538d1b40273c7cb6ed09468a052/protocol/contracts/src/ZkApiVault.sol'

export const zkApiCompliance = definePrivacyCompliance({
  description: `The vault has no onchain screening. The operator can refuse keys or clearance. It can also cancel an escape with the user's request proof, which [publishes that request's link](${VAULT}#L162-L188) onchain. After a request it can withhold the new signed balance. It can then cancel every escape that starts from the old balance.`,
  privacy: [],
  funds: [
    {
      rung: 3,
      holders: [{ role: 'operator', entity: 'Open Anonymity' }],
      text: 'The operator, Open Anonymity, can refuse a cooperative close and, by withholding a signed update, cancel an escape from a balance already spent from. After the expiry anyone can send that deposit to the treasury.',
      source: {
        title: 'Any request proof for the withdrawn balance cancels an escape',
        url: `${VAULT}#L162-L188`,
      },
    },
  ],
})
