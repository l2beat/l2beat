// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const cloakedParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'An address hides among all stealth addresses Cloaked has ever spent.',
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Cloaked, or whoever controls its hosted vault, can change the code that derives your keys at any visit.',
    },
    take: {
      sentiment: 'bad',
      text: 'The same served vault can export the keys it derives.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "Cloaked's servers hold each account's viewing key and create every receiving address.",
    },
    stop: {
      sentiment: 'warning',
      text: 'Cloaked can refuse quotes or relays per IP, jurisdiction or token. Only the open recovery tool goes around it.',
    },
    take: {
      sentiment: 'warning',
      text: "For a typed ENS name, Cloaked's API picks the address you pay, and the vault checks only the name.",
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'No contract role reads which account an address belongs to.',
    },
    stop: {
      sentiment: 'good',
      text: 'No contract role stands between an address and its key.',
    },
    take: {
      sentiment: 'warning',
      text: "The resolver's sole signer, or the owner of clkd.eth, can answer a name lookup with another address at once. The payer's payment goes there.",
    },
  },
  codebreaker: {
    see: {
      sentiment: 'good',
      text: 'No announcement is published, so nothing can be replayed from the chain.',
    },
    take: {
      sentiment: 'good',
      text: 'No trusted setup.',
    },
  },
})
