import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

export function privacyPoolsV2Parties(multisig: string) {
  return defineParties({
    public: {
      see: {
        sentiment: 'warning',
        text: 'Later payees inherit the note’s label. The first update listing it often points to a single deposit, even among decoys.',
      },
    },
    app: {
      see: {
        sentiment: 'good',
        text: 'Loading the rebuilt release by its IPFS hash prevents 0xbow from silently changing which secrets it reads.',
      },
      take: {
        sentiment: 'good',
        text: 'The same hash fixes the signing code and proving files.',
      },
    },
    servers: {
      see: {
        sentiment: 'warning',
        text: '0xbow can substitute a recipient’s viewing key and read that payment. Reshielding first separates its label from the original deposit.',
      },
      stop: {
        sentiment: 'warning',
        text: '0xbow runs the only relayer the app offers and can refuse any private spend.',
      },
      take: {
        sentiment: 'warning',
        text: 'LI.FI can redirect the output of a reshield or cross-chain swap. The app checks only its own deposit.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'warning',
        text: 'The ASP postman can narrow the next spend to one real label, even in a long list.',
      },
      stop: {
        sentiment: 'warning',
        text: 'The admin Safe can pause spending and the postman can remove a label. Both leave a public ragequit.',
      },
      take: {
        sentiment: 'bad',
        text: `The ${multisig} Safe can upgrade the vault or block ragequit immediately. Aave can freeze redemption of the yield shares ragequit returns.`,
      },
    },
    codebreaker: {
      see: {
        sentiment: 'bad',
        text: 'An elliptic-curve break recovers viewing keys from the Keystore, revealing registered accounts’ notes and their deposit history.',
      },
      take: setupPower(
        TRUSTED_SETUPS.PrivacyPoolsV2,
        'A compromised phase of the Groth16 setup could let someone forge withdrawal proofs.',
      ),
    },
  })
}
