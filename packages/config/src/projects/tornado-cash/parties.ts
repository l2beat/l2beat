// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export function tornadoCashParties(v: { upgradeDelay: string }) {
  return defineParties({
    public: {
      see: {
        sentiment: 'good',
        text: 'A relayed withdrawal hides among all unspent deposits of its pool.',
      },
    },
    app: {
      see: {
        sentiment: 'good',
        text: 'The reviewed release loads by its IPFS hash from your own node, and rebuilding it gives the same hash.',
      },
      take: {
        sentiment: 'good',
        text: `Governance can repoint tornadocash.eth after ${v.upgradeDelay}, not the hash.`,
      },
    },
    servers: {
      see: {
        sentiment: 'good',
        text: 'The app downloads every deposit of a pool, so services learn the pool, not your note.',
      },
      stop: {
        sentiment: 'good',
        text: 'Any relayer address works, and anyone can call a pool directly.',
      },
      take: {
        sentiment: 'good',
        text: 'Relayers cannot change recipient, relayer or fee, which the proof binds.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'good',
        text: 'The pools are immutable and cannot be made to reveal anything.',
      },
      stop: {
        sentiment: 'good',
        text: 'The pools cannot be paused.',
      },
      take: {
        sentiment: 'good',
        text: `TORN voters can change the router's pool list ${v.upgradeDelay} after a proposal, which reaches only later token deposits.`,
      },
    },
    codebreaker: {
      see: {
        sentiment: 'warning',
        text: 'Whoever breaks elliptic curves can test whether a given deposit could fund a withdrawal.',
      },
      take: {
        sentiment: 'warning',
        text: 'Whoever holds every secret of the trusted setup can forge proofs. The setup is rated yellow.',
      },
    },
  })
}
