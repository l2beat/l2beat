import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

export const cloakedParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Cloaked’s relayers identify its users as a group, without naming the account behind each address.',
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Cloaked serves a vault that derives your viewing key on each visit, including inside the extension.',
    },
    take: {
      sentiment: 'bad',
      text: 'A changed vault can export your spending keys at unlock.',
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
      text: 'For a typed name, Cloaked’s API picks the destination and the vault checks only the name.',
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
      text: 'The resolver signer or the owner of clkd.eth can redirect a payment made by name. Sharing a fresh address bypasses both.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'good',
      text: 'With passkey signup, the chain publishes neither address announcements nor the secret that derives your addresses.',
    },
    take: NO_TRUSTED_SETUP,
  },
})
