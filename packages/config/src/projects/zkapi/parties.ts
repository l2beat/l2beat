import { defineParties, setupPower } from '../../common/parties'
import type { TrustedSetup } from '../../types'

export function zkapiParties(setup: TrustedSetup) {
  return defineParties({
    public: {
      see: {
        sentiment: 'good',
        text: 'Ordinary requests stay offchain. Challenging an escape links one request to its deposit.',
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: 'Open Anonymity can change the hosted chat app at any visit to link your requests to your deposit.',
      },
      take: {
        sentiment: 'bad',
        text: 'The served code reads the note secret and the funding key from browser storage.',
      },
    },
    servers: {
      see: {
        sentiment: 'bad',
        text: "The operator ties a request to its deposit, since few active notes cover the default model's tier.",
      },
      stop: {
        sentiment: 'warning',
        text: 'Open Anonymity can refuse to issue an API key, cutting off access to the models.',
      },
      take: {
        sentiment: 'good',
        text: 'The app signs only the one vault call each button authorizes.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'good',
        text: 'No contract role reads a note.',
      },
      stop: {
        sentiment: 'warning',
        text: 'The vault owner can immediately halt new deposits. Escapes already started can still finish.',
      },
      take: {
        sentiment: 'bad',
        text: 'The owner can block new escapes until deposits expire to its treasury. Withholding a signed balance lets the operator cancel an escape after spending.',
      },
    },
    codebreaker: {
      see: {
        sentiment: 'good',
        text: 'Notes and nullifiers are hashes, and nothing encrypted is onchain.',
      },
      take: setupPower(
        setup,
        'One party generated the keys. Retaining the setup secrets would let it forge withdrawal proofs.',
      ),
    },
  })
}
