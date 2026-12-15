import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

export const fluidkeyParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Claims of Fluidkey’s score token show thousands of possible owners for a fresh Safe.',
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
      text: "Name lookups, new addresses and sends run on Fluidkey's servers. You can withdraw through the recovery app and Eternal Safe.",
    },
    take: {
      sentiment: 'bad',
      text: 'Fluidkey builds the transactions for a send. One confirmation can move funds from every Safe in your account.',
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
      text: 'A resolver signer can redirect a payment by name. Auto-earn relayers can move tokens only into vaults your Safe enabled.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'good',
      text: 'No announcement links a Safe to your account. Use a fresh sign-in wallet that never sends a transaction.',
    },
    take: NO_TRUSTED_SETUP,
  },
})
