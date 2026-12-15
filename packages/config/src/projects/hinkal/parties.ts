import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

export function hinkalParties(v: { upgradeDelay: string }) {
  return defineParties({
    public: {
      see: {
        sentiment: 'warning',
        text: 'A withdrawal hides among fewer than 1,000 depositors of its token.',
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: 'Hinkal can read your notes through extension updates that Chrome installs automatically.',
      },
      take: {
        sentiment: 'bad',
        text: 'New code gets the recovery phrase at the next unlock.',
      },
    },
    servers: {
      see: {
        sentiment: 'bad',
        text: 'Hinkal’s enclave key opens every note. Its relayers also learn which notes each payment spends.',
      },
      stop: {
        sentiment: 'warning',
        text: 'Hinkal’s relayers can refuse a spend. The extension offers no other route.',
      },
      take: {
        sentiment: 'warning',
        text: "A NEAR Intents bridge pays the deposit address Hinkal's quote returns, unchecked.",
      },
    },
    keyholders: {
      see: {
        sentiment: 'good',
        text: 'No contract role reads a note.',
      },
      stop: {
        sentiment: 'warning',
        text: `The multisig can remove all relayers after ${v.upgradeDelay}. The SDK supports direct submission.`,
      },
      take: {
        sentiment: 'bad',
        text: `One Safe signer can spend leftover approvals or upgrade the deposit address factory immediately. Verifier changes take ${v.upgradeDelay}.`,
      },
    },
    codebreaker: {
      see: {
        sentiment: 'bad',
        text: "Whoever breaks elliptic curves recovers the enclave's note key and opens every note.",
      },
      take: setupPower(
        TRUSTED_SETUPS.Hinkal,
        'Each circuit has a single final contribution. Its maker could retain the secret and forge proofs.',
      ),
    },
  })
}
