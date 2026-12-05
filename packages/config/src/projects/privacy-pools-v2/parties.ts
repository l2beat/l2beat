// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const privacyPoolsV2Parties = defineParties({
  public: {
    see: {
      sentiment: 'warning',
      text: 'Every later payee of a note learns its label and can find the deposit, and the largest pool has under 1,000 depositors.',
    },
  },
  app: {
    see: {
      sentiment: 'good',
      text: 'Nobody can change the code: the bundle loads by its hash and rebuilds byte for byte from public source.',
    },
    take: {
      sentiment: 'good',
      text: 'No publisher or host can swap code under the reviewed hash.',
    },
  },
  servers: {
    see: {
      sentiment: 'warning',
      text: "0xbow's key feed can return another viewing key for a recipient and read that send, at once. A reshield first keeps the deposit out of the note.",
    },
    stop: {
      sentiment: 'warning',
      text: "0xbow's relayer, the only one the app offers, can refuse any private spend at once. A public ragequit stays.",
    },
    take: {
      sentiment: 'warning',
      text: 'LI.FI can redirect the output of a reshield or cross-chain swap you start. Plain withdrawals and sends avoid it.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'warning',
      text: 'The ASP postman can post a list of few labels at once, which points the next spend at them.',
    },
    stop: {
      sentiment: 'warning',
      text: 'The admin Safe can pause deposits and spends, and the postman can drop any label, both at once. Public ragequit stays.',
    },
    take: {
      sentiment: 'bad',
      text: 'The admin Safe can upgrade the vault that holds every asset, or cap the tree to block ragequit, with no notice. Aave can pause the reserves behind the yield shares the app deposits into.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'Whoever breaks elliptic curves decrypts every onchain note from the viewing keys published in the Keystore.',
    },
    take: {
      sentiment: 'warning',
      text: 'Whoever holds every secret of the trusted setup can forge proofs. The setup is rated yellow.',
    },
  },
})
