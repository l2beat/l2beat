// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const fluidkeyParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: "A fresh Safe hides among every account that claimed Fluidkey's score token.",
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Fluidkey, or whoever controls app.fluidkey.com, serves closed code at each visit that reads every address.',
    },
    take: {
      sentiment: 'bad',
      text: 'The same code holds the spending key and can export it.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "Fluidkey's server gets the viewing key at signup and regenerates every Safe of the account.",
    },
    stop: {
      sentiment: 'warning',
      text: "Name lookups, new addresses and sends run on Fluidkey's servers. The open recovery app and Eternal Safe still withdraw.",
    },
    take: {
      sentiment: 'bad',
      text: "Fluidkey's server builds every send, and one confirmed send can move every Safe, with no notice.",
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'No contract role reads which account a Safe belongs to.',
    },
    stop: {
      sentiment: 'good',
      text: 'No contract role stands between a Safe and its owner.',
    },
    take: {
      sentiment: 'warning',
      text: "A resolver signer can answer a name lookup with another address at once. With auto-earn on, relayers a multisig names move a Safe's tokens.",
    },
  },
  codebreaker: {
    see: {
      sentiment: 'good',
      text: 'No announcement is published, and the sign-in step uses a wallet that never sent a transaction.',
    },
    take: {
      sentiment: 'good',
      text: 'No trusted setup.',
    },
  },
})
