import { definePrivacyRisks } from '../../common/privacyRisks'

export const tacitStarfishRiskSummary = definePrivacyRisks({
  stolen: [
    'the block program or the spend program has a bug, or both proof systems are broken, one of which rests on a [trusted setup](#trusted-setups).',
    'a user opens a changed copy of the app, such as one from tacit.wei.limo after Tacit points the name elsewhere.',
    'a user signs the Tacit v2 wallet message on another site, which can then spend their notes.',
  ],
  lost: [
    'a user loses the 24 words, or the wallet whose signature derives their keys.',
    'the Tacit Operations Multisig replaces TAC inside the chain with a new token, which all 5 owners can do immediately.',
  ],
  stopped: [
    "Tacit's leader stops landing blocks and no one else runs one, which leaves only the public exodus, 30 days or more after a forced spend.",
  ],
  privacy: [
    {
      text: 'few people deposit an asset, so timing and amounts can pair a withdrawal with its deposit.',
      see: ['chainAnalyst'],
    },
    {
      text: 'the leader leaves a spend out and the user forces it through Ethereum, which publishes it whole with the posting address.',
      see: ['publicObserver'],
    },
    {
      text: 'a user withdraws into another token and finishes the swap from the depositing wallet.',
      see: ['publicObserver'],
    },
    {
      text: 'a user withdraws from an account opened with the depositing wallet, whose RPC provider sees its address online at that time.',
      see: ['networkObserver'],
    },
    {
      text: 'a user withdraws ETH from the IP they deposited from, so an Ethereum endpoint can tie the recipient to the depositing address.',
      see: ['networkObserver'],
    },
    {
      text: "Tacit ties a spend to its deposit by the IP its forwarders see, or reads the lookup of a payee's name.",
      see: ['privilegedInsider'],
    },
    {
      text: 'elliptic-curve cryptography is broken, which opens every account made from the signature of a wallet that has sent a transaction.',
      see: ['futureAdversary'],
    },
  ],
})
