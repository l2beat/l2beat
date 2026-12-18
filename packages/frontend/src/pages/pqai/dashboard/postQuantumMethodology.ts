const REPO_URL = 'https://github.com/l2beat/l2beat/tree/main/packages'
const CONFIG_CODE_URL = `${REPO_URL}/config/src/postQuantum`
const COUNTING_CODE_URL = `${REPO_URL}/backend/src/modules/post-quantum`

/**
 * Where the dashboard's figures come from, shown under it and on the markdown
 * page. Keep it in step with `getPostQuantumInfo` in the config package and
 * with `getCurveVerifyingDayQuery` and `isCurveVerifyingTransaction` in the
 * backend: every sentence here is a claim about what that code does.
 */
export const POST_QUANTUM_METHODOLOGY: { title: string; body: string }[] = [
  {
    title: 'Affected contracts',
    body: [
      'For every project we track on Ethereum, discovery scans each contract’s bytecode for calls to the precompiles that verify elliptic-curve cryptography: `ecrecover`, the BN254 and BLS12-381 precompiles, KZG point evaluation and `P256VERIFY`. A call to `modexp` alone does not list a contract, as hash-based verifiers use it too. A reviewer then corrects the list in the project’s `pq.json`: contracts whose flagged cryptography does not protect user funds or the project’s security are excluded, and contracts the scan cannot see (curves written in plain EVM code, and contracts on other chains) are included. A project is listed only after this review, and only if the review leaves it an affected contract or signer. So a project missing here is not counted as unaffected: it has not been reviewed yet, or its review left nothing to list.',
      'Every Gnosis Safe or recognized Safe-fork multisig that holds a permission in a project, and every EOA that holds one itself rather than as a multisig member, is listed too, on any chain: these multisigs act on their owners’ ECDSA signatures, and an EOA’s key is an ECDSA key. Where the bytecode scan could not explore all of a contract’s code, the project is marked, since a contract missing from its list is then no proof that it is safe.',
      `The [code](${CONFIG_CODE_URL}) and every \`pq.json\` are public.`,
    ].join('\n\n'),
  },
  {
    title: 'Migration paths',
    body: [
      'Each affected contract goes into one of four buckets, from discovery’s mutability analysis. **User migration** when discovery finds it immutable, so users have to move to a new deployment. **Protocol upgrade** when it can be upgraded in place, or swapped out in a contract that points at it, and discovery can name who takes each step. **Signers** for the Gnosis Safes, recognized Safe-fork multisigs, and EOAs that hold permissions. **Unreviewed** when discovery can prove neither of the first two.',
      'A project’s migration path is its highest-friction bucket, in the order user migration, unreviewed, protocol upgrade, signers. A contract shared by several projects is counted once, in the highest-friction bucket any of them puts it in.',
    ].join('\n\n'),
  },
  {
    title: 'Progress',
    body: 'A reviewer marks a project’s milestone when it is a step off the affected cryptography. The step is then listed under Progress and tagged “PQ-related” on the project’s page, along with the discovery update that shows it onchain when there is one. A step does not make a project quantum-safe. The label shown with each step is its project’s state today: “Still quantum-vulnerable” while any affected contract or signer is listed for the project, “Migrated” once none is, and “Migration unconfirmed” when none is listed but the bytecode scan could not explore all of a contract’s code.',
  },
  {
    title: 'Value affected',
    body: 'The value chart adds up the value secured (TVS) of every affected project whose TVS we track, as if its contracts had always been what they are now, and stops counting a project on the day it migrated. Projects without tracked TVS are left out of the sum, and value counted by both an L2 and an L3 on top of it is counted once. Not all of a project’s value necessarily depends on its affected contracts.',
  },
  {
    title: 'Transactions',
    body: [
      'We count Ethereum mainnet transactions by UTC day using Dune’s `ethereum.traces`. The earliest supported day is December 4, 2025, the first full day after Fusaka introduced `P256VERIFY`. The chart shows daily shares. The headline divides the total number of qualifying transactions by all transactions across the same complete days.',
      'A transaction counts once if a contract makes a call that returns without an error to `ecrecover` (`0x01`), BN254 (`0x06`–`0x08`), KZG point evaluation (`0x0a`), BLS12-381 (`0x0b`–`0x11`), `P256VERIFY` (`0x100`) or a qualifying `modexp` call (`0x05`). Invalid signatures can return an empty result without an error. A later revert also leaves the call in the count. We exclude top-level calls, transaction signatures and cryptography implemented without precompiles.',
      'For `modexp`, we apply the EVM’s right-padding rule for missing bytes and ignore leading zeros. We count a known curve field modulus or group order. We also count moduli with at least 128 significant bytes as a proxy for RSA. Other arithmetic can use moduli of that size too.',
      'We check for one header per block, compare transaction gas with header gas and check trace counts and transaction indices. These aggregate checks can miss substitutions within a transaction or errors that cancel out. When node checks are enabled, an Ethereum node supplies up to 100 missing blocks per day. For one block that Dune has, we also compare the transaction count and the hashes of qualifying transactions. If a day still has gaps three days after it ends, we show it as missing and exclude it from the headline.',
      `The [code](${COUNTING_CODE_URL}) is public.`,
    ].join('\n\n'),
  },
  {
    title: 'What the figures miss',
    body: [
      '- Projects we do not track, and tracked projects whose contracts have not been reviewed yet.',
      '- Signatures verified entirely offchain, such as oracle or bridge committee signatures aggregated before they reach Ethereum.',
      '- Most EOAs: every EOA that has signed a transaction has its secp256k1 public key onchain, and the dashboard lists only those that hold a permission in a project.',
      '- Whether whoever can upgrade a contract can be trusted to: the dashboard says only that someone can.',
    ].join('\n'),
  },
]
