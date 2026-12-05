// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const payyParties = defineParties({
  public: {
    see: {
      sentiment: 'bad',
      text: 'Which notes fund which is public.',
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Payy, or whoever controls its store releases, ships updates of a closed app.',
    },
    take: {
      sentiment: 'bad',
      text: 'That app holds the spending key.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "Payy's backend stores per wallet the deposit address, KYC record and the owner of every note the app reports.",
    },
    stop: {
      sentiment: 'warning',
      text: "Payy's backend can block a wallet or IP from its services.",
    },
    take: {
      sentiment: 'warning',
      text: 'Payy holds the key of every payment link and ramp note it creates.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'What Payy reads comes through its backend, which counts under Servers.',
    },
    stop: {
      sentiment: 'good',
      text: 'A halt blocks the exit, so it counts as take.',
    },
    take: {
      sentiment: 'bad',
      text: 'The PayyMultisig can upgrade the rollup at once, and nothing settles without the sole prover. It has no forced exit.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'Whoever breaks elliptic curves learns at least what the public already sees.',
    },
    take: {
      sentiment: 'good',
      text: 'The trusted setup is rated green.',
    },
  },
})
