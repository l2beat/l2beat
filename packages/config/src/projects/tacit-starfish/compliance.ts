import { definePrivacyCompliance } from '../../common/privacyCompliance'
import { TACIT_COMMIT, TACIT_REPOSITORY } from './parties'

export const tacitStarfishCompliance = definePrivacyCompliance({
  description:
    "The contracts, the published leader software and the app check no one against a list.\n\nA leader can leave out a deposit or a spend. The user can then run a leader on a large server or add someone else's by its URL. They can also force a spend through Ethereum, which publishes it.",
  privacy: [
    {
      rung: 1,
      text: "Only a note's recipient can open its encrypted memo, and no contract or app holds a view key.",
      source: {
        title: "A memo is sealed to the recipient's keys alone",
        url: `${TACIT_REPOSITORY}/blob/${TACIT_COMMIT}/contracts/starfish/wallet/src/memo.rs#L82-L100`,
      },
    },
  ],
  funds: [
    {
      rung: 1,
      text: 'Anyone can take a seat by locking TAC and land blocks as a leader, with their own withdrawal inside.',
      source: {
        contract: 'TacitSeatsV2',
        title: 'Taking a seat is permissionless',
      },
    },
  ],
})
