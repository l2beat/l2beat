// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const privacyPoolsParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'A relayed withdrawal of a common amount hides among all approved deposits of its pool.',
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: '0xbow, or whoever controls its Vercel project, serves the site at each visit and can change it.',
    },
    take: {
      sentiment: 'bad',
      text: 'The served code derives your recovery phrase and can withdraw every note elsewhere.',
    },
  },
  servers: {
    see: {
      sentiment: 'good',
      text: 'The site works in Tor Browser and scans every pool whole, so no server learns your deposit.',
    },
    stop: {
      sentiment: 'good',
      text: 'No finding in the powers table.',
    },
    take: {
      sentiment: 'good',
      text: 'Relayers cannot change recipient or fee, which the proof binds.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'warning',
      text: 'An ASP postman can post a list holding only a few deposits at once, which points a withdrawal at them.',
    },
    stop: {
      sentiment: 'warning',
      text: 'A list without your deposit blocks its private withdrawal at once. Ragequit stays, in public.',
    },
    take: {
      sentiment: 'warning',
      text: 'The Privacy Pools multisig can upgrade the Entrypoint at once, which reaches new deposits and relayed withdrawals.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'good',
      text: 'Nothing encrypted is onchain, and commitments are hashes.',
    },
    take: {
      sentiment: 'warning',
      text: 'Whoever holds every secret of the trusted setup can forge proofs. The setup is rated yellow.',
    },
  },
})
