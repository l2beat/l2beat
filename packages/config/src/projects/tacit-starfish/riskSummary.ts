import { definePrivacyRisks } from '../../common/privacyRisks'

export const tacitStarfishRiskSummary = definePrivacyRisks({
  stolen: [
    'the block program or the spend program has a bug, or both proof systems are broken, one of which rests on a [trusted setup](#trusted-setups).',
    'Tacit, or whoever controls tacit.finance, serves a changed app, which reads the Starfish key at the next visit.',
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
      text: "the RPC provider of the user's wallet sees its address online minutes before a withdrawal made without a gift link.",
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
