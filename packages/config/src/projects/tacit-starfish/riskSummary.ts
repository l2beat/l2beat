import { definePrivacyRisks } from '../../common/privacyRisks'

export const tacitStarfishRiskSummary = definePrivacyRisks({
  stolen: [
    'the block program is broken, or both proof systems are, one of which rests on a [trusted setup](#trusted-setups), allowing invalid spends or withdrawals.',
    'Tacit, or whoever controls tacit.finance, serves a changed app, which gets the wallet key at the next visit.',
    'a user signs the Tacit v2 wallet message on another site, which can then spend their notes.',
  ],
  lost: [
    'a user loses the wallet whose signature derives their keys.',
    'the Tacit Operations Multisig replaces TAC inside the chain with a new token, which all 5 owners can do immediately.',
  ],
  stopped: [
    "Tacit's leader stops landing blocks, which leaves only the public exodus, 30 days or more after a forced spend.",
  ],
  privacy: [
    {
      text: 'few people deposit an asset, so timing and amounts can pair a withdrawal with its deposit.',
      see: ['chainAnalyst'],
    },
    {
      text: 'the leader leaves a spend out, so the user must force it through Ethereum, which publishes the whole spend with their address.',
      see: ['publicObserver'],
    },
    {
      text: "the provider behind the user's wallet watches when its address is online, which is needed for every withdrawal.",
      see: ['networkObserver'],
    },
    {
      text: 'Tacit matches the client tokens of a deposit and a withdrawal, reads payee lookups or serves a changed app.',
      see: ['privilegedInsider'],
    },
    {
      text: 'elliptic-curve cryptography is broken, which opens every account whose sign-in wallet has sent a transaction.',
      see: ['futureAdversary'],
    },
  ],
})
