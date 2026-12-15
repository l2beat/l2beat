import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

export function privacyPoolsParties(multisig: string) {
  return defineParties({
    public: {
      see: {
        sentiment: 'good',
        text: 'A relayed withdrawal of a common amount hides among all approved deposits of its pool.',
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: '0xbow can change the hosted page on any visit to read your deposit secrets.',
      },
      take: {
        sentiment: 'bad',
        text: 'The served code derives your recovery phrase and can withdraw every note elsewhere.',
      },
    },
    servers: {
      see: {
        sentiment: 'good',
        text: 'A separate Tor Browser session and a full pool scan keep the withdrawal request from identifying your deposit.',
      },
      stop: {
        sentiment: 'warning',
        text: 'The app needs either Fast Relay or Cloaked Relay. It cannot submit a withdrawal itself.',
      },
      take: {
        sentiment: 'good',
        text: 'Relayers cannot change recipient or fee, which the proof binds.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'warning',
        text: 'An ASP postman can restrict the approved list to one real deposit, identifying its next withdrawal.',
      },
      stop: {
        sentiment: 'warning',
        text: 'Removing your deposit from the list blocks a private withdrawal. You can still use ragequit publicly.',
      },
      take: {
        sentiment: 'warning',
        text: `The ${multisig} multisig can upgrade the Entrypoint immediately and divert new deposits or relayed withdrawals. Ragequit bypasses it.`,
      },
    },
    codebreaker: {
      see: {
        sentiment: 'good',
        text: 'Recovery phrase accounts publish only hash commitments and nullifiers. An elliptic-curve break reveals no link.',
      },
      take: setupPower(
        TRUSTED_SETUPS.PrivacyPools,
        'A compromised phase of the Groth16 setup could let someone forge withdrawal proofs.',
      ),
    },
  })
}
