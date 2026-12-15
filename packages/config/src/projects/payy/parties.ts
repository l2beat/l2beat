import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

export function payyParties(multisig: string) {
  return defineParties({
    public: {
      see: {
        sentiment: 'bad',
        text: 'The public note graph links deposits to withdrawals and fixes amounts along paths without splits or merges.',
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: 'Payy distributes a closed wallet that knows the owner and amount of each note it receives.',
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
        text: 'Payy holds the keys to payment links and ramp notes. Opening a payment link also sends its redeem secret to analytics.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'good',
        text: 'Proving a batch requires note commitments and the public spend graph. Payy learns the owners through its separate registry.',
      },
      stop: {
        sentiment: 'warning',
        text: 'Payy’s sole prover can exclude individual payments. Settlement has halted.',
      },
      take: {
        sentiment: 'bad',
        text: `The ${multisig} Payy multisig can upgrade the escrow immediately. Without the prover there is no forced exit.`,
      },
    },
    codebreaker: {
      see: {
        sentiment: 'bad',
        text: 'An elliptic-curve break adds nothing to the public spend graph. The graph already links notes.',
      },
      take: setupPower(
        TRUSTED_SETUPS.AztecIgnition,
        'The proofs rely on the public Aztec Ignition ceremony.',
      ),
    },
  })
}
