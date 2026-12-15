import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

export function interfoldParties(v: {
  decryptionThreshold: number
  members: number
}) {
  return defineParties({
    public: {
      see: {
        sentiment: 'warning',
        text: 'Totals per option can reveal how a voter with outsized weight voted.',
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: 'Interfold, or whoever controls its governance site, serves code at each visit that can send the choice before encryption.',
      },
      take: {
        sentiment: 'warning',
        text: 'A changed page can encrypt a different vote. Your wallet shows a commitment that conceals the choice.',
      },
    },
    servers: {
      see: {
        sentiment: 'good',
        text: 'The ballot leaves the browser only as ciphertext with its proof.',
      },
      stop: {
        sentiment: 'warning',
        text: 'Interfold hosts both the main and fallback endpoints the app uses to read the chain.',
      },
      take: {
        sentiment: 'good',
        text: 'The voter signs the encrypted ballot commitment before the server submits it. The signature moves no funds.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'bad',
        text: `Any ${v.decryptionThreshold} of ${v.members} ciphernodes can decrypt a round’s ballots. Either Interfold multisig can shrink future committees immediately.`,
      },
      stop: {
        sentiment: 'warning',
        text: 'The CRISP signer fixed in the contract can refuse the attestation every ballot needs.',
      },
      take: {
        sentiment: 'bad',
        text: 'Either Interfold multisig can upgrade VotingEscrow or raise the fee on new exit requests to the full locked amount immediately.',
      },
    },
    codebreaker: {
      see: {
        sentiment: 'warning',
        text: 'An elliptic-curve break leaves the lattice encryption intact. Vote totals still expose some large voters.',
      },
      take: setupPower(
        TRUSTED_SETUPS.AztecIgnition,
        'The proofs rely on the public Aztec Ignition ceremony.',
      ),
    },
  })
}
