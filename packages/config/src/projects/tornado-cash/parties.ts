import { formatSeconds } from '@l2beat/shared-pure'
import { defineParties, setupPower } from '../../common/parties'
import { PRIVACY_EXIT_WINDOW } from '../../common/privacySummaryValues'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

export function tornadoCashParties(governanceDelay: number) {
  const notice = formatSeconds(governanceDelay, { fullUnit: true })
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
        text: `Governance can change tornadocash.eth after ${notice}. The pinned hash keeps your signing code fixed.`,
      },
    },
    servers: {
      see: {
        sentiment: 'good',
        text: 'The app downloads every deposit of a pool, so services learn the pool, not your note.',
      },
      stop: {
        sentiment: 'good',
        text: 'You can choose another relayer or run one yourself. The pools accept withdrawals from any address.',
      },
      take: {
        sentiment: 'good',
        text: 'Relayers cannot change recipient, relayer or fee, which the proof binds.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'good',
        text: 'The pools are immutable. No admin can change what withdrawals reveal.',
      },
      stop: {
        sentiment: 'good',
        text: 'The pools cannot be paused.',
      },
      take: {
        sentiment: PRIVACY_EXIT_WINDOW.delayOnAction(governanceDelay).sentiment,
        text: `With approvals capped per deposit, a registry change reaches only later deposits and requires ${notice} of notice.`,
      },
    },
    codebreaker: {
      see: {
        sentiment: 'warning',
        text: 'An elliptic-curve break rules out many candidate deposits for each withdrawal, even without an onchain note backup.',
      },
      take: setupPower(
        TRUSTED_SETUPS.TornadoCash,
        'A compromised phase of the Groth16 setup could let someone forge withdrawal proofs.',
      ),
    },
  })
}
